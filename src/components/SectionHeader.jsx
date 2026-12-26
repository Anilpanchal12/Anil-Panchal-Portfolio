import { motion } from 'framer-motion';

/**
 * Code-Tag Editorial Section Heading inspired by developer studio portfolios.
 * Example output: `<About />` in mono accent + bold display headline + optional meta pill.
 */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  serifAccent,
  description,
  id,
  meta,
  align = 'left',
}) {
  const accentWord = highlight || serifAccent;
  const tagName = (eyebrow || 'Section').replace(/[^a-zA-Z0-9]/g, '');
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 flex flex-col gap-4 md:mb-16 ${
        isCenter ? 'mx-auto max-w-2xl items-center text-center' : 'lg:flex-row lg:items-end lg:justify-between'
      }`}
    >
      <div className={isCenter ? '' : 'max-w-2xl'}>
        <div
          className={`mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs ${
            isCenter ? '' : ''
          }`}
        >
          {index && <span className="font-semibold text-cobalt">{index}</span>}
          <span className="text-signal">
            &lt;{tagName} /&gt;
          </span>
        </div>

        <h2
          id={id}
          className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.9rem]"
        >
          {title}{' '}
          {accentWord && (
            <span className="studio-gradient-text">{accentWord}</span>
          )}
        </h2>
      </div>

      <div
        className={`flex flex-col gap-2.5 ${
          isCenter ? 'items-center' : 'lg:max-w-sm lg:items-end lg:text-right'
        }`}
      >
        {description && (
          <p className="text-sm leading-relaxed text-stone sm:text-[15px]">
            {description}
          </p>
        )}
        {meta && (
          <span className="inline-flex items-center rounded-md border border-line bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-signal">
            {meta}
          </span>
        )}
      </div>
    </motion.div>
  );
}
