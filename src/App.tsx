import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PreviewLink } from './components/PreviewLink';
import { PillButton } from './components/PillButton';
import { useTheme, isFirstLoad } from './components/Layout';
import { ProfilePhoto } from './components/ProfilePhoto';
import { usePageTitle } from './hooks/usePageTitle';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
});

/** Separator in the facts line: a dot on screen, a comma for screen readers */
const Dot = ({ color }: { color: string }) => (
  <>
    <span aria-hidden="true" className="mx-2" style={{ color }}>·</span>
    <span className="sr-only">, </span>
  </>
);

export default function App() {
  const { theme, toggleWireframe } = useTheme();
  usePageTitle();
  // Fade the photo in on the first load only; coming from another page it grows
  // out of the NameTag avatar instead (shared layoutId in ProfilePhoto)
  const [photoFadesIn] = useState(isFirstLoad);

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
            <motion.div {...(photoFadesIn ? fadeUp(0) : {})} className="mb-8">
              <ProfilePhoto
                data-wf="photo"
                onClick={onPhotoTap}
                whileTap={{ scale: 0.96 }}
                alt="Sai Sravan Biyyapu - Product Designer"
                className="w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[184px] md:h-[184px] mx-auto touch-manipulation"
              />
            </motion.div>

            <motion.h1
              data-wf="headline"
              {...fadeUp(0.1)}
              className="page-title mb-3 leading-[1.1] text-display text-balance max-w-[12em] mx-auto"
              style={{ color: theme.text }}
            >
              Designing for both sides of the counter.
            </motion.h1>

            <motion.div {...fadeUp(0.15)} className="max-w-[750px] mx-auto text-center">
              <p data-wf="subline" className="text-body" style={{ color: theme.textSecondary }}>
                Consumer products, and the business tools behind them.
              </p>
              <p data-wf="facts" className="text-small mt-6" style={{ color: theme.textSecondary }}>
                6 years<Dot color={theme.textMuted} />
                Now at{' '}
                <PreviewLink href="https://www.breadfinancial.com/" className="inline-block">Bread Financial</PreviewLink>
                <span className="sr-only">, </span>
                <span className="block mt-1"><span aria-hidden="true">📍</span> Bengaluru, India</span>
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
