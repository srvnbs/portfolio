import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Briefcase, FlaskConical, House, Mail, Moon, Sparkle, Sun, type LucideIcon } from 'lucide-react';
import { useTheme } from './Layout';
import { BriefcaseSolid, FlaskSolid, HouseSolid, MailSolid, SparkleSolid, type SolidIcon } from './SolidNavIcons';

/**
 * Outline icon at rest; the selected item switches to the solid icon and expands to
 * show its label beside it, in orange
 * on a soft neutral pill (the same grey family as hover). Orange only marks the icon,
 * as it does in PillButton; the label stays in theme.text, so it keeps full contrast.
 */
function NavItem({ to, label, icon: Icon, solidIcon: Solid, active }: {
  to: string;
  label: string;
  icon: LucideIcon;
  solidIcon: SolidIcon;
  active: boolean;
}) {
  const { theme, wireframe } = useTheme();

  return (
    <Link
      to={to}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      className="h-11 min-w-11 flex items-center justify-center rounded-full text-small font-semibold whitespace-nowrap transition-colors duration-200 hover:bg-[var(--hover)] focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        color: theme.text,
        backgroundColor: active ? `color-mix(in srgb, ${theme.text} 9%, transparent)` : undefined,
        paddingInline: active ? '12px 16px' : undefined,
        outlineColor: theme.primary,
        '--hover': active ? undefined : `color-mix(in srgb, ${theme.text} 7%, transparent)`,
      } as React.CSSProperties}
    >
      {/* Wireframe mode draws everything as outlines, so the selected tab keeps its outline icon there */}
      {active && !wireframe
        ? <Solid className="w-5 h-5 shrink-0" style={{ color: theme.primary }} />
        : <Icon strokeWidth={1.5} className="w-5 h-5 shrink-0" style={{ color: theme.text }} aria-hidden="true" />}
      <AnimatePresence initial={false}>
        {active && (
          <motion.span
            aria-hidden="true"
            className="overflow-hidden"
            initial={{ width: 0, opacity: 0, marginLeft: 0 }}
            animate={{ width: 'auto', opacity: 1, marginLeft: 6 }}
            exit={{ width: 0, opacity: 0, marginLeft: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
}

export function BottomNav() {
  const { pathname } = useLocation();
  const { darkMode, toggleDarkMode, theme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <nav aria-label="Main" data-wf-component="BottomNav" className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)]">
        <div
          // Frosted glass: the page shows through faintly, so the bar stays lighter than the ink buttons
          className="flex items-center gap-1 p-2 rounded-full backdrop-blur-lg"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.cardBg} 70%, transparent)`,
            boxShadow: darkMode ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 32px rgba(0,0,0,0.12)',
          }}
        >
          <NavItem to="/" label="Home" icon={House} solidIcon={HouseSolid} active={pathname === '/'} />
          <NavItem to="/work" label="Work" icon={Briefcase} solidIcon={BriefcaseSolid} active={pathname.startsWith('/work')} />
          <NavItem to="/experiments" label="Experiments" icon={FlaskConical} solidIcon={FlaskSolid} active={pathname.startsWith('/experiments')} />
          {import.meta.env.DEV && (
            <NavItem to="/playground" label="Playground" icon={Sparkle} solidIcon={SparkleSolid} active={pathname.startsWith('/playground')} />
          )}
          <NavItem to="/contact" label="Contact" icon={Mail} solidIcon={MailSolid} active={pathname === '/contact'} />

          {/* Divider: the theme toggle is a setting, not a destination */}
          <span aria-hidden="true" className="w-px h-6 mx-1" style={{ backgroundColor: theme.border }} />

          <button
            onClick={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              toggleDarkMode({
                x: bounds.left + bounds.width / 2,
                y: bounds.top + bounds.height / 2,
              });
            }}
            className="w-11 h-11 flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-[var(--hover)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              color: theme.text,
              outlineColor: theme.primary,
              '--hover': `color-mix(in srgb, ${theme.text} 7%, transparent)`,
            } as React.CSSProperties}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun strokeWidth={1.5} className="w-5 h-5" /> : <Moon strokeWidth={1.5} className="w-5 h-5" />}
          </button>
        </div>
      </nav>
    </MotionConfig>
  );
}
