import type { CSSProperties, ReactNode } from 'react';
import { useTheme } from './Layout';
import { linkPreviews } from '../data/linkPreviews';

/** "m2pfintech.com/micro-finance" from "https://m2pfintech.com/micro-finance/" */
function displayAddress(href: string) {
  const url = new URL(href);
  return (url.hostname.replace(/^www\./, '') + url.pathname).replace(/\/$/, '');
}

/**
 * External text link: every link that leaves the site uses this, so they all share one
 * underline style and show a small preview card (title, description, address)
 * on hover or keyboard focus. Only on devices with real hover; on touch the link
 * just opens. The card is decorative (aria-hidden); the link text carries the meaning.
 * Previews come from src/data/linkPreviews.ts; links without an entry show no card.
 */
export function PreviewLink({ href, className, style, children }: {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const { theme, darkMode } = useTheme();
  const preview = linkPreviews[href];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/preview relative underline decoration-1 underline-offset-[3px] transition-[text-decoration-thickness] duration-200 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm ${className ?? ''}`}
      style={{ outlineColor: theme.primary, ...style }}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
      {preview && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-full z-30 mt-2 hidden w-72 max-w-[80vw] rounded-xl border px-3.5 py-3 text-left text-small font-normal leading-snug opacity-0 translate-y-1 transition duration-150 [@media(hover:hover)]:block group-hover/preview:opacity-100 group-hover/preview:translate-y-0 group-hover/preview:delay-200 group-focus-visible/preview:opacity-100 group-focus-visible/preview:translate-y-0 motion-reduce:transition-none"
          style={{
            backgroundColor: theme.cardBg,
            borderColor: theme.border,
            color: theme.textSecondary,
            boxShadow: darkMode ? '0 8px 24px rgba(0,0,0,0.45)' : '0 8px 24px rgba(0,0,0,0.12)',
          }}
        >
          <span className="block text-small font-semibold mb-0.5" style={{ color: theme.text }}>
            {preview.title}
          </span>
          <span className="block">{preview.description}</span>
          <span className="block mt-1.5 text-caption" style={{ color: theme.textMuted }}>
            {displayAddress(href)}
          </span>
        </span>
      )}
    </a>
  );
}
