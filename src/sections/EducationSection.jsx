import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/education';
import SectionHeader from '../components/SectionHeader';

export default function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-heading" className="studio-section">
      <div className="studio-container">
        <SectionHeader
          id="education-heading"
          index="06"
          eyebrow="Education"
          title="Academic"
          highlight="foundation."
          description="Computer engineering coursework supporting analytical and software work."
        />

        <div className="space-y-6">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id || edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="studio-card grid grid-cols-1 overflow-hidden lg:grid-cols-12"
            >
              {edu.scoreValue && (
                <div className="flex flex-col justify-between border-b border-line bg-accent-soft/60 p-7 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r theme-surface">
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-xs font-medium text-signal">
                      {edu.index ? `${edu.index} · ` : ''}
                      {edu.scoreLabel || 'Score'}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-signal shadow-sm">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="my-6 lg:my-9">
                    <p className="studio-gradient-text font-display text-6xl font-extrabold leading-none tracking-[-0.04em] sm:text-7xl">
                      {edu.scoreValue}
                    </p>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-stone">
                      Cumulative Grade Point Average
                    </p>
                  </div>

                  {edu.period && (
                    <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink">
                      <Calendar className="h-3.5 w-3.5 text-signal" />
                      {edu.period}
                    </span>
                  )}
                </div>
              )}

              <div className={`p-7 sm:p-10 ${edu.scoreValue ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  {edu.university && (
                    <span className="rounded-md bg-accent-2-soft px-2.5 py-1 font-medium text-cobalt">
                      {edu.university}
                    </span>
                  )}
                  {edu.location && (
                    <span className="inline-flex items-center gap-1 text-muted">
                      <MapPin className="h-3.5 w-3.5 text-signal" />
                      {edu.location}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-lg font-medium text-ink/90">
                  {edu.institution}
                </p>

                {edu.details && edu.details.length > 0 && (
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm leading-relaxed text-stone sm:text-base">
                    {edu.details.map((line, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
