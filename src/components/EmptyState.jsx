import { motion } from 'framer-motion';

export default function EmptyState({
  code = '00',
  title = 'No matching items',
  description = 'Try clearing your filter or search query.',
  actions = null,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.99 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-surface/70 px-6 py-16 text-center theme-surface"
    >
      <div
        aria-hidden="true"
        className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-accent-soft font-mono text-sm font-semibold text-signal"
      >
        {code}
      </div>
      <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-stone">
        {description}
      </p>
      {actions && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {actions}
        </div>
      )}
    </motion.div>
  );
}
