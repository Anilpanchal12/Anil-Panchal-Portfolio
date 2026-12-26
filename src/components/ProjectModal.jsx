import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, Github, X } from 'lucide-react';
import MediaWithSkeleton from './MediaWithSkeleton';
import TechIcon from './TechIcon';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line-strong bg-surface p-6 shadow-studio-hover sm:p-9 theme-surface"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-paper text-ink transition hover:border-signal hover:text-signal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-signal">
                  {project.index ? `${project.index} · ` : ''}
                  {project.category || 'Project'}
                </span>
                {project.status && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-0.5 font-medium text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                    {project.status}
                  </span>
                )}
              </div>

              <h3
                id="project-dialog-title"
                className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                {project.title}
              </h3>
              {project.subtitle && (
                <p className="mt-1 text-sm font-medium text-stone">{project.subtitle}</p>
              )}
            </div>

            {project.image && (
              <div className="mt-6 overflow-hidden rounded-xl border border-line">
                <MediaWithSkeleton
                  src={project.image}
                  alt={project.title}
                  wrapperClassName="max-h-72 w-full"
                />
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-ink/90 sm:text-base">
              {project.description}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Implementation Notes
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.architecture && project.architecture.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  System Flow
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.architecture.map((node) => (
                    <div
                      key={node.step}
                      className="rounded-xl border border-line bg-paper p-4"
                    >
                      <p className="font-mono text-[11px] font-semibold text-signal">
                        {node.step} · {node.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-stone">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Tech Stack
                </h4>
                <ul
                  className="flex flex-wrap items-start gap-x-3 gap-y-4"
                  aria-label={`${project.title} technology stack`}
                >
                  {project.technologies.map((tech) => (
                    <li key={tech}>
                      <TechIcon name={tech} size="md" />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold"
                >
                  <Github className="h-4 w-4" />
                  View Repository
                </a>
              ) : (
                <span className="rounded-lg border border-dashed border-line-strong px-3.5 py-2 font-mono text-[11px] text-muted">
                  Repository URL configurable in src/data/projects.js or .env
                </span>
              )}

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
