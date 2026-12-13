import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { useTheme } from '../components/Layout';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { projects } from '../data/projects';
import { products, skills, RESUME_PDF } from '../data/resume';
import { usePageTitle } from '../hooks/usePageTitle';

type Role = { title: string; dates: string };

type Company = {
  company: string;
  logo: string;
  url: string;
  /** Overall span at the company; shown next to the company name for single-role companies. */
  dates: string;
  /** Most recent first. A single role is shown without its own dates. */
  roles: Role[];
  current?: boolean;
};

const experience: Company[] = [
  {
    company: 'Bread Financial',
    logo: '/images/company-logos/bread-financial.svg',
    url: 'https://www.breadfinancial.com/',
    dates: 'Mar 2026 – Present',
    roles: [{ title: 'Senior Product Designer', dates: 'Mar 2026 – Present' }],
    current: true,
  },
  {
    company: 'M2P Fintech',
    logo: '/images/company-logos/m2p.svg',
    url: 'https://m2pfintech.com/',
    dates: 'Jun 2022 – Mar 2026',
    roles: [
      { title: 'Specialist – Product Design', dates: 'Sep 2024 – Mar 2026' },
      { title: 'Associate Manager – Product Design', dates: 'Jun 2022 – Aug 2024' },
    ],
  },
  {
    company: 'Finflux (an M2P company)',
    logo: '/images/company-logos/finflux-icon.png',
    url: 'https://m2pfintech.com/loan-management-system/',
    dates: 'Jan 2021 – Jun 2022',
    roles: [{ title: 'Product Designer', dates: 'Jan 2021 – Jun 2022' }],
  },
  {
    company: 'Amazon – Alexa',
    logo: '/images/company-logos/amazon.png',
    url: 'https://www.amazon.com/',
    dates: 'Jul 2018 – Jan 2021',
    roles: [{ title: 'ML Data Associate', dates: 'Jul 2018 – Jan 2021' }],
  },
];

export default function Projects() {
  const { theme } = useTheme();
  usePageTitle('Work');

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-32 sm:pb-36">
      <motion.h1
        className="page-title text-3xl mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Work
      </motion.h1>
      <motion.p
        className="mb-6 leading-relaxed"
        style={{ color: theme.textMuted }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        I'm a Senior Product Designer at Bread Financial. Before that, I spent five years designing
        lending products for banks, NBFCs and fintechs, from loan origination and business-rules tools
        to back-office portals and field-officer apps.
      </motion.p>
      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <a
          href={RESUME_PDF}
          download="SaiSravan_CV.pdf"
          className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ backgroundColor: theme.primary, color: theme.onPrimary, outlineColor: theme.primary }}
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Download resume
          <span className="sr-only">(PDF)</span>
        </a>
      </motion.div>

      {/* Projects */}
      <section aria-labelledby="projects-heading" className="mb-14">
        <h2 id="projects-heading" className="text-xl font-semibold mb-4">
          Work samples
        </h2>
        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <Link
                to={`/work/${project.id}`}
                className="group block rounded-xl border overflow-hidden transition-all duration-200 hover:-translate-y-1"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.border,
                  color: theme.text,
                }}
              >
                <ProjectThumbnail project={project} />
                <div className="p-4 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold">{project.title}</h3>
                    <p className="text-sm mt-1" style={{ color: theme.textMuted }}>
                      {project.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: theme.textMuted }}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <motion.section
        aria-labelledby="experience-heading"
        className="mb-14"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 id="experience-heading" className="text-xl font-semibold mb-4">
          Experience
        </h2>
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[3px] top-2 border-l-2"
            style={{ borderColor: theme.border }}
          />
          <ol>
          {experience.map((job) => {
            const multiRole = job.roles.length > 1;
            return (
              <li key={job.company} className="relative pb-5 pl-5 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: job.current
                      ? theme.primary
                      : `color-mix(in srgb, ${theme.border} 70%, ${theme.textMuted} 30%)`,
                  }}
                />
                <div className="flex items-start gap-3">
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="mt-0.5 h-8 w-8 shrink-0"
                  >
                    <img src={job.logo} alt="" className="h-full w-full object-contain" loading="lazy" />
                  </a>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="text-[15px] font-semibold leading-6">
                        <a
                          href={job.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline hover:underline-offset-2"
                        >
                          {job.company}
                        </a>
                      </h3>
                      {/* Multi-role companies show dates per role instead of an overall span */}
                      {!multiRole && (
                        <p className="text-[13px] leading-5 whitespace-nowrap" style={{ color: theme.textMuted }}>
                          {job.dates}
                        </p>
                      )}
                    </div>
                    {multiRole ? (
                      <ul className="mt-1 space-y-0.5">
                        {job.roles.map((role) => (
                          <li
                            key={role.title}
                            className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 text-sm leading-5"
                          >
                            <span style={{ color: theme.textSecondary }}>{role.title}</span>
                            <span className="text-[13px] whitespace-nowrap" style={{ color: theme.textMuted }}>
                              {role.dates}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm leading-5" style={{ color: theme.textSecondary }}>
                        {job.roles[0].title}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
          </ol>
        </div>
      </motion.section>

      {/* Products designed */}
      <section aria-labelledby="products-heading" className="mb-14">
        <h2 id="products-heading" className="text-xl font-semibold mb-4">
          Products designed
        </h2>
        <ol className="space-y-5">
          {products.map((product, i) => (
            <li key={product.name} className="grid grid-cols-[1.75rem_1fr]">
              {/* Visual number; the <ol> already gives screen readers the position */}
              <span
                aria-hidden="true"
                className="text-[15px] leading-6 tabular-nums"
                style={{ color: theme.textMuted }}
              >
                {i + 1}.
              </span>
              <div>
              <h3 className="text-[15px] font-semibold leading-6">
                {product.url ? (
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-1 underline-offset-2 transition-[text-decoration-thickness] duration-200 hover:decoration-2"
                  >
                    {product.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  product.name
                )}
                {product.platform && (
                  <span className="font-normal" style={{ color: theme.textMuted }}> · {product.platform}</span>
                )}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: theme.textSecondary }}>{product.summary}</p>
              {(product.outcome || product.details) && (
                <ul className="mt-1.5 space-y-1 list-disc pl-5 text-sm leading-relaxed" style={{ color: theme.textMuted }}>
                  {product.outcome && (
                    <li className="font-semibold" style={{ color: theme.text }}>{product.outcome}</li>
                  )}
                  {product.details?.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="text-xl font-semibold mb-4">
          Skills
        </h2>
        <dl className="space-y-3">
          {skills.map(([group, items]) => (
            <div key={group} className="grid gap-0.5 sm:grid-cols-[180px_1fr] sm:gap-6">
              <dt className="text-[15px] font-semibold leading-6">{group}</dt>
              <dd className="text-sm leading-6" style={{ color: theme.textSecondary }}>{items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Closing CTA: repeats the download for readers who reach the end of the page */}
      <div className="mt-14 pt-10 border-t flex justify-center" style={{ borderColor: theme.border }}>
        <a
          href={RESUME_PDF}
          download="SaiSravan_CV.pdf"
          className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ backgroundColor: theme.primary, color: theme.onPrimary, outlineColor: theme.primary }}
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Download resume
          <span className="sr-only">(PDF)</span>
        </a>
      </div>
    </div>
  );
}
