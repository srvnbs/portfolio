// Visitor totals for the Android Home screen widget, served at /.netlify/functions/stats.
// Reads Cloudflare Web Analytics with a read-only API token kept in Netlify's environment
// variables (CF_API_TOKEN, CF_ACCOUNT_ID, CF_SITE_TAG), and returns only counts: no
// visitor-level data, and the token never leaves the server.

const TIME_ZONE = 'Asia/Kolkata';
const OFFSET_MS = 5.5 * 3600 * 1000; // IST has no daylight saving

const QUERY = `query ($account: string, $site: string, $hourStart: Time, $dayStart: Date, $end: Time) {
  viewer {
    accounts(filter: { accountTag: $account }) {
      hours: rumPageloadEventsAdaptiveGroups(
        limit: 48
        filter: { AND: [{ siteTag: $site }, { datetime_geq: $hourStart }, { datetime_lt: $end }] }
        orderBy: [datetimeHour_ASC]
      ) { count sum { visits } dimensions { datetimeHour } }
      days: rumPageloadEventsAdaptiveGroups(
        limit: 10
        filter: { AND: [{ siteTag: $site }, { date_geq: $dayStart }, { datetime_lt: $end }] }
        orderBy: [date_ASC]
      ) { count sum { visits } dimensions { date } }
      countries: rumPageloadEventsAdaptiveGroups(
        limit: 8
        filter: { AND: [{ siteTag: $site }, { date_geq: $dayStart }, { datetime_lt: $end }] }
        orderBy: [count_DESC]
      ) { count sum { visits } dimensions { countryName } }
    }
  }
}`;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=300' },
  });

export default async () => {
  const { CF_API_TOKEN, CF_ACCOUNT_ID, CF_SITE_TAG } = process.env;
  if (!CF_API_TOKEN || !CF_ACCOUNT_ID || !CF_SITE_TAG) return json({ error: 'not configured' }, 503);

  const now = Date.now();
  const hourStart = new Date(Math.floor(now / 3600e3) * 3600e3 - 23 * 3600e3).toISOString();
  // Cloudflare groups `date` in UTC; 8 days back covers the last 7 IST days
  const dayStart = new Date(now - 8 * 86400e3).toISOString().slice(0, 10);

  const res = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${CF_API_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      query: QUERY,
      variables: { account: CF_ACCOUNT_ID, site: CF_SITE_TAG, hourStart, dayStart, end: new Date(now).toISOString() },
    }),
  });
  const data = await res.json().catch(() => null);
  const acct = data?.data?.viewer?.accounts?.[0];
  if (!res.ok || !acct) return json({ error: 'analytics unavailable' }, 502);

  // Last 24 hours, one entry per hour (zero-filled), in IST
  const byHour = new Map(acct.hours.map((g) => [Date.parse(g.dimensions.datetimeHour), g]));
  const hours = [];
  for (let i = 23; i >= 0; i--) {
    const t = Math.floor(now / 3600e3) * 3600e3 - i * 3600e3;
    const g = byHour.get(t);
    hours.push({ at: new Date(t).toISOString(), visits: g?.sum.visits ?? 0, views: g?.count ?? 0 });
  }

  // Today since midnight IST, from the hourly data (the 24-hour window always covers it)
  const midnight = Math.floor((now + OFFSET_MS) / 86400e3) * 86400e3 - OFFSET_MS;
  const today = acct.hours
    .filter((g) => Date.parse(g.dimensions.datetimeHour) >= midnight)
    .reduce((a, g) => ({ visits: a.visits + g.sum.visits, views: a.views + g.count }), { visits: 0, views: 0 });

  return json({
    updated: new Date(now).toISOString(),
    timeZone: TIME_ZONE,
    today,
    hours,
    days: acct.days.slice(-7).map((g) => ({ date: g.dimensions.date, visits: g.sum.visits, views: g.count })),
    countries: acct.countries.map((g) => ({ name: g.dimensions.countryName, visits: g.sum.visits, views: g.count })),
  });
};
