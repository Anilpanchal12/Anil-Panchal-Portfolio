import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/education';
import SectionHeader from '../components/SectionHeader';

export default function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="education-heading"
          index="06"
          eyebrow="Academic Background"
          title="Education"
          serifAccent="& record."
          description="Academic qualifications managed from src/data/education.js."
        />

        <div className="space-y-6">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id || edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="editorial-card p-7 sm:p-10"
            >
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
                <div className="max-w-2xl">
                  <div className="mb-3 flex flex-wrap items-center gap-4 font-mono text-xs text-stone">
                    {edu.index && (
                      <span className="font-semibold text-signal">{edu.index}</span>
                    )}
                    {edu.period && (
                      <span className="inline-flex items-center gap-1.5 text-ink">
                        <Calendar className="h-3.5 w-3.5 text-signal" />
                        {edu.period}
                      </span>
                    )}
                    {edu.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-signal" />
                        {edu.location}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-ink">
                    {edu.institution}
                  </p>
                  {edu.university && (
                    <p className="mt-0.5 text-sm text-stone">{edu.university}</p>
                  )}

                  {edu.details && edu.details.length > 0 && (
                    <ul className="mt-5 space-y-2 text-sm leading-relaxed text-stone">
                      {edu.details.map((line, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {edu.scoreValue && (
                  <div className="flex shrink-0 items-center gap-4 border border-ink bg-paper px-6 py-5 lg:flex-col lg:gap-1 lg:text-center">
                    <GraduationCap className="h-5 w-5 text-signal" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                        {edu.scoreLabel || 'Score'}
                      </p>
                      <p className="font-display text-4xl font-bold tracking-tight text-signal">
                        {edu.scoreValue}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
