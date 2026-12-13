import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from './Layout';

type PillButtonProps = {
  children: ReactNode;
  /** Icon inside the orange dot (decorative), e.g. <ArrowRight className="w-4 h-4" /> */
  icon: ReactNode;
  /** In-site route (React Router Link) */
  to?: string;
  /** Plain link: a file to download, or an external page */
  href?: string;
  /** File name for a download link */
  download?: string;
  /** Opens in a new tab and says so to screen readers */
  external?: boolean;
  className?: string;
  'data-wf'?: string;
};

/**
 * The site's one primary button: a neutral pill in the page's text colour
 * (15:1+ in both themes) with the brand orange only as the dot around its icon.
 * The icon matches the label colour (3.6:1 on the dot in light mode, 4.9:1 in dark;
 * icons need 3:1).
 * Use for every primary action so they stay in sync.
 */
export function PillButton({ children, icon, to, href, download, external, className, ...rest }: PillButtonProps) {
  const { theme } = useTheme();
  const props = {
    ...rest,
    'data-wf-component': 'PillButton', // its name label in wireframe mode
    className: `group inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2 text-body font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 ${className ?? ''}`,
    style: { backgroundColor: theme.text, color: theme.bg, outlineColor: theme.text },
  };
  const content = (
    <>
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
      <span
        className="inline-flex items-center justify-center w-8 h-8 rounded-full transition-transform duration-200 group-hover:translate-x-0.5"
        style={{ backgroundColor: theme.primary, color: theme.bg }}
        aria-hidden="true"
      >
        {icon}
      </span>
    </>
  );

  if (to) return <Link to={to} {...props}>{content}</Link>;
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {content}
    </a>
  );
}
