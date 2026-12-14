import { useState, useEffect, useMemo, useCallback, createContext, useContext } from 'react';
import { flushSync } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { NameTag } from './NameTag';
import { WireframeOverlay } from './WireframeOverlay';

type ThemeContextType = {
  darkMode: boolean;
  toggleDarkMode: (origin: { x: number; y: number }) => void;
  /** Easter egg: triple-tap the home photo. Lasts until toggled again or the page reloads. */
  wireframe: boolean;
  toggleWireframe: (origin: { x: number; y: number }) => void;
  theme: {
    bg: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    cardBg: string;
    border: string;
    surface: string;
    primary: string;
    onPrimary: string;
  };
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => void;
};

const ThemeContext = createContext<ThemeContextType>(null!);

/**
 * Wireframe mode palette: white on blue, nothing else; globals.css turns the page
 * into outlines on top of this. Blue on purpose: grey or white would read as the
 * light or dark theme, while blue marks it as an experimental view.
 * All text colours clear 4.5:1 on bg.
 */
const WIREFRAME: ThemeContextType['theme'] = {
  bg: '#0b4f8a',
  text: '#ffffff',
  textSecondary: '#dbe9f6',
  textMuted: '#b9d3ec',
  cardBg: '#0b4f8a',
  border: 'rgba(255, 255, 255, 0.45)',
  surface: '#0e5a9b',
  primary: '#ffffff',
  onPrimary: '#0b4f8a',
};

const SITE_URL = 'https://saisravan.netlify.app';

/**
 * Keeps <link rel="canonical"> pointing at the current page (without query or
 * trailing slash). Not static in index.html: Netlify serves that file for every
 * route, so a static tag would claim every page is the home page.
 */
function useCanonicalLink() {
  const { pathname } = useLocation();
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    const path = pathname === '/' ? '' : pathname.replace(/\/+$/, '');
    link.href = SITE_URL + path;
  }, [pathname]);
}
export const useTheme = () => useContext(ThemeContext);

// True until Layout has mounted: lets a page tell the first load (fade in) from
// moving between pages (where shared elements such as the profile photo morph instead).
let firstLoad = true;
export const isFirstLoad = () => firstLoad;

/**
 * Runs a theme change as a circle that grows from `origin` (View Transitions API),
 * or instantly where unsupported or under prefers-reduced-motion.
 */
function revealFrom({ x, y }: { x: number; y: number }, update: () => void) {
  const startViewTransition = (document as ViewTransitionDocument).startViewTransition;
  if (!startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }
  document.documentElement.style.setProperty('--theme-transition-x', `${x}px`);
  document.documentElement.style.setProperty('--theme-transition-y', `${y}px`);
  startViewTransition.call(document, () => flushSync(update));
}

export function Layout({ children }: { children: React.ReactNode }) {
  useCanonicalLink();
  useEffect(() => { firstLoad = false; }, []);

  // A saved choice wins; otherwise follow the system setting. Read synchronously
  // so the first render already has the right theme (index.html sets the
  // `.dark` class even earlier, before React loads).
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleDarkMode = useCallback((origin: { x: number; y: number }) => {
    // Only an explicit toggle is saved, so visitors who never touch it keep following their system setting.
    revealFrom(origin, () =>
      setDarkMode(current => {
        localStorage.setItem('theme', current ? 'light' : 'dark');
        return !current;
      }),
    );
  }, []);

  // Never saved: a reload always brings the normal site back.
  const [wireframe, setWireframe] = useState(false);
  const toggleWireframe = useCallback((origin: { x: number; y: number }) => {
    revealFrom(origin, () => setWireframe(on => !on));
  }, []);

  // Follow system theme changes until the visitor picks one with the toggle
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem('theme') === null) setDarkMode(e.matches);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Apply the theme to <html> and the browser chrome
  useEffect(() => {
    // Wireframe is a dark ground, so it keeps Tailwind's dark: variants on too
    document.documentElement.classList.toggle('dark', darkMode || wireframe);
    document.documentElement.classList.toggle('wireframe', wireframe);

    let themeColorMeta = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement;
    if (!themeColorMeta) {
      themeColorMeta = document.createElement('meta');
      themeColorMeta.name = 'theme-color';
      document.head.appendChild(themeColorMeta);
    }
    themeColorMeta.content = wireframe ? WIREFRAME.bg : darkMode ? '#0a0a0a' : '#ffffff';
  }, [darkMode, wireframe]);

  // Memoized so context consumers re-render only when the theme actually changes
  const theme = useMemo(() => wireframe ? WIREFRAME : ({
    bg: darkMode ? '#1a1a1a' : '#ffffff',
    text: darkMode ? '#f5f5f5' : '#1a1a1a',
    textSecondary: darkMode ? '#b0b0b0' : '#3a3a3a',
    textMuted: darkMode ? '#888888' : '#666666',
    cardBg: darkMode ? '#242424' : '#ffffff',
    border: darkMode ? '#333333' : '#e5e5e5',
    // Neutral backdrop behind screenshots (thumbnails, case-study images)
    surface: darkMode ? '#2a2a2a' : '#f0f0f0',
    // Brand primary: one orange in both themes, for fills, borders, icons and markers.
    // It clears 3:1 for non-text UI on every background (white 3.6:1, dark 4.4:1+) but
    // not 4.5:1 for small text on white, so don't use it for body/small text; use
    // onPrimary (5.1:1) for text on an orange fill.
    primary: '#ea580c',
    onPrimary: '#2a0c03',
  }), [darkMode, wireframe]);
  const contextValue = useMemo(
    () => ({ darkMode, toggleDarkMode, wireframe, toggleWireframe, theme }),
    [darkMode, toggleDarkMode, wireframe, toggleWireframe, theme],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <div className={`min-h-screen relative font-['Inter',sans-serif] ${wireframe ? 'wireframe-mode' : ''}`} style={{ backgroundColor: theme.bg, color: theme.text }}>
        {wireframe && <WireframeOverlay />}

        <NameTag />
        {children}
        <BottomNav />
      </div>
    </ThemeContext.Provider>
  );
}
