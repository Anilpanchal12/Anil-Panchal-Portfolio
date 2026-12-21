import { motion } from 'framer-motion';

export default function SectionHeader({ index, eyebrow, title, serifAccent, description, id }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 grid gap-5 border-b border-line pb-8 md:mb-14 md:grid-cols-12 md:items-end"
    >
      <div className="md:col-span-8">
        <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-stone">
          {index && <span className="font-semibold text-signal">{index}</span>}
          {index && <span className="h-px w-6 bg-line-strong" aria-hidden="true" />}
          <span>{eyebrow}</span>
        </div>
        <h2
          id={id}
          className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[2.85rem]"
        >
          {title}{' '}
          {serifAccent && (
            <span className="font-serif font-normal italic text-signal">
              {serifAccent}
            </span>
          )}
        </h2>
      </div>
      {description && (
        <p className="text-sm leading-relaxed text-stone sm:text-base md:col-span-4">
          {description}
        </p>
      )}
    </motion.div>
  );
}
