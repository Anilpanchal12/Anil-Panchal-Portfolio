import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, ImageOff, X } from 'lucide-react';
import MediaWithSkeleton from './MediaWithSkeleton';

/**
 * Normalizes a project's cover image and optional screenshots array into a
 * deduplicated list of `{ src, alt, caption }` items.
 * Accepts either plain imported asset strings or `{ src, alt, caption }` objects.
 */
export function getProjectMedia(project) {
  if (!project) return [];
  const items = [];
  const seen = new Set();

  const pushEntry = (entry, fallbackAlt, fallbackCaption = '') => {
    if (!entry) return;
    const isObj = typeof entry === 'object';
    const src = (isObj ? entry.src : entry) || '';
    if (!src || typeof src !== 'string' || seen.has(src)) return;
    seen.add(src);
    items.push({
      src,
      alt: (isObj && entry.alt) || fallbackAlt,
      caption: (isObj && entry.caption) || fallbackCaption,
    });
  };

  pushEntry(
    project.image,
    project.imageAlt || `${project.title} cover preview`,
    project.imageCaption || ''
  );

  if (Array.isArray(project.screenshots)) {
    project.screenshots.forEach((shot, idx) => {
      pushEntry(shot, `${project.title} screenshot ${idx + 1}`, '');
    });
  }

  return items;
}

function MissingImageNotice({ title }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-paper-alt p-6 text-center text-stone theme-surface">
      <ImageOff className="h-6 w-6 opacity-60" aria-hidden="true" />
      <p className="font-mono text-[11px]">Could not load image for {title}</p>
    </div>
  );
}

/**
 * Responsive, keyboard-accessible screenshot gallery with captions,
 * thumbnails, prev/next navigation, and a full-size Lightbox viewer.
 */
export default function ProjectGallery({
  project,
  onLightboxChange,
}) {
  const items = useMemo(() => getProjectMedia(project), [project]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    onLightboxChange?.(lightboxOpen);
  }, [lightboxOpen, onLightboxChange]);

  const count = items.length;
  const goPrev = useCallback(() => {
    if (count < 2) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    if (count < 2) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (count === 0) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Escape' && lightboxOpen) {
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [count, goPrev, goNext, lightboxOpen]);

  if (count === 0) return null;

  const current = items[activeIndex] || items[0];

  return (
    <div className="mt-6" aria-label={`${project.title} screenshots gallery`}>
      {/* Main preview frame */}
      <div className="group/gallery relative overflow-hidden rounded-xl border border-line bg-paper-alt theme-surface">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`View larger image: ${current.alt}`}
          className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.src}
              initial={{ opacity: 0.2 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.22 }}
              className="aspect-[16/10] w-full"
            >
              <MediaWithSkeleton
                src={current.src}
                alt={current.alt}
                loading="eager"
                wrapperClassName="h-full w-full !bg-paper-alt p-2 sm:p-3"
                className="h-full w-full rounded-md object-contain object-center"
                fallback={<MissingImageNotice title={project.title} />}
              />
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Top-right expand button & slide counter (solid opaque surfaces, zero blur) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-3">
          {count > 1 ? (
            <span className="rounded-full border border-line-strong bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink shadow-sm">
              {activeIndex + 1} / {count}
            </span>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-size screenshot"
            className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink shadow-sm transition hover:border-signal hover:text-signal"
          >
            <Expand className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Prev / Next navigation arrows */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface text-ink shadow-sm transition hover:border-signal hover:text-signal"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface text-ink shadow-sm transition hover:border-signal hover:text-signal"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Optional caption */}
      {current.caption && (
        <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-stone">
          {current.caption}
        </p>
      )}

      {/* Thumbnail strip */}
      {count > 1 && (
        <div
          role="tablist"
          aria-label="Select screenshot"
          className="mt-3 flex gap-2 overflow-x-auto pb-1"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show screenshot ${idx + 1}: ${item.alt}`}
                onClick={() => setActiveIndex(idx)}
                className={`relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:w-24 ${
                  isActive
                    ? 'border-signal ring-2 ring-signal/25'
                    : 'border-line opacity-70 hover:border-line-strong hover:opacity-100'
                }`}
              >
                <MediaWithSkeleton
                  src={item.src}
                  alt=""
                  wrapperClassName="h-full w-full !bg-paper-alt p-0.5"
                  className="h-full w-full object-contain object-center"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Full-size Lightbox Overlay */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Full-size view: ${current.alt}`}
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(false);
            }}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink/88 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(false);
              }}
              aria-label="Close full-size view"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition hover:border-signal hover:text-signal sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[82vh] w-full max-w-5xl items-center justify-center"
            >
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[80vh] w-auto max-w-full rounded-xl border border-line-strong bg-surface object-contain shadow-studio-hover"
              />

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous screenshot"
                    className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface text-ink shadow-md transition hover:border-signal hover:text-signal sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next screenshot"
                    className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface text-ink shadow-md transition hover:border-signal hover:text-signal sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-3 text-center"
            >
              {count > 1 && (
                <span className="rounded-full bg-surface px-3 py-0.5 font-mono text-[11px] font-medium text-ink">
                  {activeIndex + 1} / {count}
                </span>
              )}
              {(current.caption || current.alt) && (
                <p className="font-mono text-xs text-paper">
                  {current.caption || current.alt}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
