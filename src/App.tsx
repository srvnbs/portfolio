import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { PreviewLink } from './components/PreviewLink';
import { useTheme } from './components/Layout';
import { usePageTitle } from './hooks/usePageTitle';
import profileImage from 'figma:asset/81f683565768878cc7a4a6d9706864377017a4e4.png';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
});

export default function App() {
  const { theme, toggleWireframe } = useTheme();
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
                className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] md:w-[150px] md:h-[150px] mx-auto rounded-full overflow-hidden select-none touch-manipulation"
              >
                <ImageWithFallback
                  src={profileImage}
                  alt="Sai Sravan Biyyapu - Product Designer"
                  className="w-full h-full object-cover object-center"
                  draggable={false}
                />
              </motion.div>
            </motion.div>

            <motion.h1
              data-wf="headline"
              {...fadeUp(0.1)}
              className="page-title mb-4 leading-[1.1] text-display"
              style={{ color: theme.text }}
            >
              Hello, I'm Sai.
            </motion.h1>

            <motion.div {...fadeUp(0.15)} className="max-w-[750px] mx-auto text-center">
              <p className="text-lead" style={{ color: theme.text }}>
                Senior Product Designer at <PreviewLink href="https://www.breadfinancial.com/" className="inline-block">Bread Financial</PreviewLink>, Bengaluru.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="mt-10">
              <Link
                data-wf="cta"
                to="/work"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-body font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{ backgroundColor: theme.primary, color: theme.onPrimary, outlineColor: theme.primary }}
              >
                View work samples
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
