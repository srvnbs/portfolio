import { Link, useLocation } from 'react-router-dom';
import { useTheme } from './Layout';
import { ProfilePhoto } from './ProfilePhoto';

/**
 * Name and role in the top-left of every main page. On Home it's the name alone, as
 * plain text (the role sits under the headline, the photo is right there); elsewhere
 * it gains the small photo and the role, and links home.
 * Hidden inside the games under /experiments/… and the dev playground, which have
 * their own full-bleed looks.
 */
export function NameTag() {
  const { pathname } = useLocation();
  const { theme } = useTheme();

  if (/^\/(experiments|playground)\/./.test(pathname)) return null;
  const isHome = pathname === '/';

  const content = (
    <>
      {!isHome && <ProfilePhoto className="w-8 h-8 shrink-0" />}
      <span>
        <span className="font-semibold" style={{ color: theme.text }}>Sai Sravan Biyyapu</span>
        {/* On Home the role sits with the location under the headline instead */}
        {!isHome && <span className="hidden sm:inline" style={{ color: theme.textSecondary }}>
          <span aria-hidden="true" className="mx-2" style={{ color: theme.textMuted }}>·</span>
          <span className="sr-only">, </span>
          Senior Product Designer
        </span>}
      </span>
    </>
  );
  const className = 'flex items-center gap-3 text-small';

  return (
    <header data-wf-component="NameTag" className="absolute top-0 left-0 z-30 px-6 sm:px-8 py-5 sm:py-6">
      {isHome ? (
        <p className={className}>{content}</p>
      ) : (
        <Link
          to="/"
          className={`${className} rounded-full focus-visible:outline-2 focus-visible:outline-offset-4`}
          style={{ outlineColor: theme.text }}
          aria-label="Sai Sravan Biyyapu, Senior Product Designer: home"
        >
          {content}
        </Link>
      )}
    </header>
  );
}
