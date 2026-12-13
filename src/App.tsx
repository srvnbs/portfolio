import { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { PreviewLink } from './components/PreviewLink';
import { PillButton } from './components/PillButton';
import { useTheme } from './components/Layout';
import { usePageTitle } from './hooks/usePageTitle';
import profileImage from './assets/profile.jpg';
// The same shot with the lights down, for dark mode (lines up pixel for pixel with profile.jpg)
import profileImageDark from './assets/profile-dark.jpg';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
});

export default function App() {
  const { theme, darkMode, toggleWireframe } = useTheme();
  usePageTitle();

  // Easter egg: three taps on the photo within 900ms toggle wireframe mode (see Layout)
  const taps = useRef<number[]>([]);
  const onPhotoTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = performance.now();
    taps.current = [...taps.current.filter(t => now - t < 900), now].slice(-3);
    if (taps.current.length === 3 && now - taps.current[0] < 900) {
      taps.current = [];
      const r = e.currentTarget.getBoundingClientRect();
      toggleWireframe({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    }
  };

  return (
    <div>
      <main className="container mx-auto px-6 sm:px-8 max-w-[1200px] min-h-svh flex flex-col justify-center pt-12 pb-32 sm:pb-36">
        {/* Hero */}
        <section className="flex flex-col items-center">
          <div className="max-w-[800px] w-full text-center">
            <motion.div {...fadeUp(0)} className="mb-8">
              <motion.div
                data-wf="photo"
                onClick={onPhotoTap}
                whileTap={{ scale: 0.96 }}
                data-lights={darkMode ? 'off' : 'on'}
                className="profile-photo relative w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[184px] md:h-[184px] mx-auto rounded-full overflow-hidden select-none touch-manipulation"
              >
                {/* Lights down for dark mode: the dark shot sits underneath and the lit one
                    hides on top (globals.css, .profile-photo). They line up exactly, so the
                    theme toggle's circle reveal reads as the room dimming, not a new photo. */}
                <ImageWithFallback
                  src={profileImageDark}
                  alt={darkMode ? 'Sai Sravan Biyyapu - Product Designer' : ''}
                  aria-hidden={!darkMode || undefined}
                  className="profile-photo-dark absolute inset-0 w-full h-full object-cover object-center"
                  draggable={false}
                />
                <ImageWithFallback
                  src={profileImage}
                  alt={darkMode ? '' : 'Sai Sravan Biyyapu - Product Designer'}
                  aria-hidden={darkMode || undefined}
                  className="profile-photo-lit absolute inset-0 w-full h-full object-cover object-center"
                  draggable={false}
                />
              </motion.div>
            </motion.div>

            <motion.h1
              data-wf="headline"
              {...fadeUp(0.1)}
              className="page-title mb-3 leading-[1.1] text-display text-balance"
              style={{ color: theme.text }}
            >
              Designing for both sides of the counter.
            </motion.h1>

            <motion.div {...fadeUp(0.15)} className="max-w-[750px] mx-auto text-center">
              <p data-wf="subline" className="text-lead" style={{ color: theme.textSecondary }}>
                Consumer products, and the business tools behind them.
              </p>
              <p className="text-small mt-6 text-balance" style={{ color: theme.textSecondary }}>
                I'm Sai, a Senior Product Designer with six years of experience.
              </p>
              <p data-wf="facts" className="text-small mt-1" style={{ color: theme.textSecondary }}>
                Now at{' '}
                <PreviewLink href="https://www.breadfinancial.com/" className="inline-block">Bread Financial</PreviewLink>
                <span className="sr-only">,</span>{' '}
                <span className="whitespace-nowrap ml-1"><span aria-hidden="true">📍</span> Bengaluru, India</span>
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="mt-9">
              <PillButton data-wf="cta" to="/work" icon={<ArrowRight className="w-4 h-4" />}>
                Explore my work
              </PillButton>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
