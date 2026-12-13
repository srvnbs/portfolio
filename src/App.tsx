import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { useTheme } from './components/Layout';
import { usePageTitle } from './hooks/usePageTitle';
import profileImage from 'figma:asset/81f683565768878cc7a4a6d9706864377017a4e4.png';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
});

export default function App() {
  const { theme } = useTheme();
  usePageTitle();

  // Favicon and canonical link. Description, Open Graph, Twitter and JSON-LD
  // tags are static in index.html so link-preview crawlers (which don't run JS) see them.
  useEffect(() => {
    document.documentElement.lang = 'en';

    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!element) {
        element = document.createElement('link');
        element.rel = rel;
        document.head.appendChild(element);
      }
      element.href = href;
    };

    setLinkTag('icon', profileImage);
    setLinkTag('apple-touch-icon', profileImage);
    setLinkTag('canonical', 'https://saisravan.netlify.app');
  }, []);

  return (
    <div>
      <main className="container mx-auto px-6 sm:px-8 max-w-[1200px] min-h-svh flex flex-col justify-center pt-12 pb-32 sm:pb-36">
        {/* Hero */}
        <section className="flex flex-col items-center">
          <div className="max-w-[800px] w-full text-center">
            <motion.div {...fadeUp(0)} className="mb-8">
              <div className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] md:w-[150px] md:h-[150px] mx-auto rounded-full overflow-hidden">
                <ImageWithFallback
                  src={profileImage}
                  alt="Sai Sravan Biyyapu - Product Designer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="page-title mb-4 leading-[1.1] text-[2.5rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem]"
              style={{ color: theme.text }}
            >
              Hello, I'm Sai.
            </motion.h1>

            <motion.div {...fadeUp(0.15)} className="max-w-[750px] mx-auto text-center">
              <p className="text-[17px] sm:text-[18px] md:text-[20px]" style={{ color: theme.text }}>
                Senior Product Designer at <a href="https://www.breadfinancial.com/" target="_blank" rel="noopener noreferrer" className="relative inline-block underline decoration-1 underline-offset-2 decoration-from-left transition-[text-decoration-thickness] duration-300 hover:decoration-[1.5px]">Bread Financial</a>, Bengaluru.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="mt-10">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"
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
