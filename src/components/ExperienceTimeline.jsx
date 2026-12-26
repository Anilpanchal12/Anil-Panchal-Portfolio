import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline({ items = [] }) {
  const containerRef = useRef(null);
  const railFillRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !railFillRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.3,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, items.length]);

  if (items.length === 0) return null;

  return (
    <div ref={containerRef} className="relative space-y-6">
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-5 top-4 hidden w-[2px] rounded-full bg-line md:block"
      />
      <div
        ref={railFillRef}
        aria-hidden="true"
        className="absolute bottom-4 left-5 top-4 hidden w-[2px] origin-top rounded-full bg-gradient-to-b from-signal to-cobalt md:block"
      />

      {items.map((item, idx) => (
        <motion.article
          key={item.id || `${item.role}-${idx}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:pl-16"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-7 hidden h-10 w-10 items-center justify-center rounded-xl border border-signal/40 bg-surface text-signal shadow-studio md:flex theme-surface"
          >
            <Briefcase className="h-4 w-4" />
          </span>

          <div className="studio-card grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between border-b border-line pb-5 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  {item.index && <span className="font-semibold text-cobalt">{item.index}</span>}
                  {item.type && (
                    <span className="rounded-md bg-accent-soft px-2 py-0.5 text-signal">
                      {item.type}
                    </span>
                  )}
                </div>
                {item.period && (
                  <p className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                    {item.period}
                  </p>
                )}
                {item.duration && (
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <Calendar className="h-3.5 w-3.5 text-signal" />
                    {item.duration}
                  </p>
                )}
              </div>

              {item.location && (
                <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5 text-signal" />
                  {item.location}
                </p>
              )}
            </div>

            <div className="lg:col-span-8">
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {item.role}
              </h3>
              <p className="mt-1 font-mono text-xs font-medium text-signal">
                {item.organization}
              </p>

              {item.description && (
                <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
                  {item.description}
                </p>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-ink">
                  {item.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.skills && item.skills.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span key={skill} className="studio-tag px-2.5 py-1 font-mono text-[11px]">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
