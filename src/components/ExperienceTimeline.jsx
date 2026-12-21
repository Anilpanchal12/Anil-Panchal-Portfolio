import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

/**
 * Reusable editorial timeline driven by src/data/experience.js.
 */
export default function ExperienceTimeline({ items = [] }) {
  if (items.length === 0) {
    return (
      <p className="border border-dashed border-line-strong p-6 text-sm text-stone">
        No experience entries configured yet. Add items in <code>src/data/experience.js</code>.
      </p>
    );
  }

  return (
    <div className="relative space-y-6">
      <div
        aria-hidden="true"
        className="absolute bottom-3 left-5 top-3 hidden w-px bg-line-strong md:block"
      />

      {items.map((item, idx) => (
        <motion.article
          key={item.id || `${item.role}-${idx}`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: idx * 0.06 }}
          className="relative md:pl-14"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-7 hidden h-10 w-10 items-center justify-center border border-ink bg-paper text-signal md:flex"
          >
            <Briefcase className="h-4 w-4" />
          </span>

          <div className="editorial-card p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-start">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  {item.index && <span className="font-semibold text-signal">{item.index}</span>}
                  {item.type && <span className="text-stone">{item.type}</span>}
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                  {item.role}
                </h3>
                <p className="mt-1 text-base font-medium text-ink/90">
                  {item.organization}
                </p>
              </div>

              <div className="flex flex-col gap-1 font-mono text-xs text-stone sm:items-end">
                {item.period && (
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <Calendar className="h-3.5 w-3.5 text-signal" />
                    {item.period}
                  </span>
                )}
                {item.duration && <span>Duration: {item.duration}</span>}
                {item.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-signal" />
                    {item.location}
                  </span>
                )}
              </div>
            </div>

            {item.description && (
              <p className="mt-5 text-sm leading-relaxed text-stone sm:text-base">
                {item.description}
              </p>
            )}

            {item.highlights && item.highlights.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {item.highlights.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {item.skills && item.skills.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <span key={skill} className="editorial-tag px-2.5 py-1 font-mono text-[11px]">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}
