import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function CompareModal({
  open,
  onClose,
  title = 'Selected Comparison',
  items = [],
  type = 'project',
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-line-strong bg-surface p-6 shadow-studio-hover sm:p-9 theme-surface"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison view"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-paper text-ink transition hover:border-signal hover:text-signal"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs text-signal">
              &lt;Compare count={items.length} /&gt;
            </p>
            <h3
              id="compare-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {title}
            </h3>

            <div className={`mt-6 grid gap-5 ${items.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
              {items.map((item) => (
                <article
                  key={item.id || item.title}
                  className="rounded-xl border border-line bg-paper p-5 sm:p-6"
                >
                  <p className="font-mono text-[11px] font-medium text-cobalt">
                    {item.index ? `${item.index} · ` : ''}
                    {type === 'project' ? item.category : item.type}
                  </p>
                  <h4 className="mt-2 font-display text-xl font-bold text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-stone">
                    {type === 'project' ? item.subtitle : `${item.issuer} · ${item.date}`}
                  </p>
                  {item.description && (
                    <p className="mt-4 text-sm leading-relaxed text-stone">
                      {item.description}
                    </p>
                  )}

                  {type === 'project' && item.technologies && item.technologies.length > 0 && (
                    <div className="mt-4 border-t border-line pt-4">
                      <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-stone">
                        Stack ({item.technologies.length})
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span key={tech} className="studio-tag px-2 py-0.5 font-mono text-[11px]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {type === 'certificate' && item.tags && item.tags.length > 0 && (
                    <div className="mt-4 border-t border-line pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span key={tag} className="studio-tag px-2 py-0.5 font-mono text-[11px]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
