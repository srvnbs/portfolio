import { useEffect, useState, useCallback } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ExternalLink, X } from 'lucide-react';
import { useTheme } from '../components/Layout';
import { PreviewLink } from '../components/PreviewLink';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { theme } = useTheme();

  const project = projects.find(p => p.id === id);
  const projectIndex = projects.findIndex(p => p.id === id);
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  usePageTitle(project?.title);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const closeLightbox = useCallback(() => setLightboxImg(null), []);

  useEffect(() => {
    if (!lightboxImg) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', handleKey); };
  }, [lightboxImg, closeLightbox]);

  if (!project) return <Navigate to="/work" replace />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-32 sm:pb-36">
      <Link
        to="/work"
        className="inline-flex items-center gap-2 mb-8 text-small transition-opacity hover:opacity-70"
        style={{ color: theme.textMuted }}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to work
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 data-wf="project-title" className="page-title text-title mb-3">{project.title}</h1>
        <p data-wf="project-summary" className="text-lead" style={{ color: theme.textSecondary }}>{project.description}</p>
        {project.date && (
          <p data-wf="project-date" className="text-caption mt-2" style={{ color: theme.textMuted }}>{project.date}</p>
        )}
      </motion.div>

      {!project.caseStudy && (
        <motion.div
          className="rounded-xl overflow-hidden border mb-8 cursor-pointer"
          style={{ borderColor: theme.border }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => setLightboxImg(project.image)}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full"
          />
        </motion.div>
      )}

      {project.caseStudy && (
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {!project.caseStudy.hideCover && (
          <div
            className="mb-10 rounded-2xl overflow-hidden p-3 sm:p-6 cursor-pointer"
            style={{ backgroundColor: theme.surface }}
            onClick={() => setLightboxImg(project.image)}
          >
            <img
              src={project.image}
              alt={`${project.title} thumbnail`}
              className="mx-auto max-h-[420px] w-auto rounded-lg object-contain"
              loading="lazy"
            />
          </div>
          )}

          <p className="text-body leading-relaxed mb-10" style={{ color: theme.textSecondary }}>
            {project.caseStudy.overview}
          </p>

          <div className="flex flex-col gap-12">
            {project.caseStudy.sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <h2 className="text-heading font-semibold mb-4">{section.title}</h2>
                <div className="flex flex-col gap-3">
                  {section.content.map((paragraph, j) => (
                    <p key={j} className="text-body leading-relaxed" style={{ color: theme.textSecondary }}>
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.links && (
                  <ol className="list-decimal pl-5 flex flex-col gap-2" style={{ color: theme.textSecondary }}>
                    {section.links.map(link => (
                      <li key={link.href}>
                        <PreviewLink href={link.href}>{link.label}</PreviewLink>
                      </li>
                    ))}
                  </ol>
                )}
                {section.images && (
                  <div className="flex flex-wrap gap-3 sm:gap-4 mt-6 justify-center">
                    {section.images.map((img, j) => (
                      <div
                        key={j}
                        className="rounded-2xl overflow-hidden p-3 sm:p-6 cursor-pointer"
                        style={{ backgroundColor: theme.surface }}
                        onClick={() => setLightboxImg(img)}
                      >
                        <img
                          src={img}
                          alt={`${section.title} illustration ${j + 1}`}
                          className="max-w-full rounded-lg object-contain"
                          style={{ maxHeight: '400px' }}
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Only projects flagged in src/data/projects.ts link out to Behance */}
      {project.showBehanceButton && (
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-body font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ backgroundColor: theme.primary, color: theme.onPrimary, outlineColor: theme.primary }}
        >
          View full case study on Behance
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </motion.div>
      )}

      {/* Prev / Next navigation */}
      <motion.div
        className="flex justify-between items-center pt-8 border-t"
        style={{ borderColor: theme.border }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        {prevProject ? (
          <Link
            to={`/work/${prevProject.id}`}
            className="flex flex-col gap-1 transition-opacity hover:opacity-70"
          >
            <span className="text-caption" style={{ color: theme.textMuted }}>Previous</span>
            <span className="text-small font-medium">{prevProject.title}</span>
          </Link>
        ) : <div />}
        {nextProject ? (
          <Link
            to={`/work/${nextProject.id}`}
            className="flex flex-col gap-1 items-end transition-opacity hover:opacity-70"
          >
            <span className="text-caption" style={{ color: theme.textMuted }}>Next</span>
            <span className="text-small font-medium">{nextProject.title}</span>
          </Link>
        ) : <div />}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              src={lightboxImg}
              alt="Enlarged view"
              className="max-w-[90vw] max-h-[90vh] rounded-xl object-contain"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
