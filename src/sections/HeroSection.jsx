import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import HeroSculptureCanvas from '../components/three/HeroSculptureCanvas';

export default function HeroSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden bg-paper pb-16 pt-28 lg:pb-20 lg:pt-24"
    >
      {/* Subtle architectural hairline backdrop */}
      <div
        aria-hidden="true"
        className="editorial-grid-lines pointer-events-none absolute inset-0 opacity-65"
      />

      <div className="editorial-container relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial typography */}
        <div className="order-2 min-w-0 max-w-full lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex max-w-full items-center gap-2.5 border border-line-strong bg-surface-elevated px-3.5 py-1.5"
          >
            <span className="h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.03em] text-ink sm:text-6xl xl:text-[4.85rem]"
          >
            {profile.firstName}{' '}
            <span className="font-serif font-normal italic text-signal">
              {profile.lastName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-stone sm:text-sm"
          >
            {profile.title} — {profile.location}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="editorial-btn-primary group inline-flex items-center gap-2 rounded-editorial px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="editorial-btn-secondary inline-flex items-center gap-2 rounded-editorial px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider"
            >
              Contact Me
              <ArrowUpRight className="h-4 w-4 text-signal" />
            </button>
          </motion.div>

          {/* Editorial factual strip */}
          {profile.heroFacts && profile.heroFacts.length > 0 && (
            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6"
            >
              {profile.heroFacts.map((fact) => (
                <div key={fact.label} className="min-w-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
                    {fact.value}
                  </dd>
                  {fact.note && (
                    <p className="mt-0.5 font-mono text-[10px] text-stone sm:text-[11px]">
                      {fact.note}
                    </p>
                  )}
                </div>
              ))}
            </motion.dl>
          )}
        </div>

        {/* Right 3D Editorial Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative h-[320px] w-full min-w-0 max-w-full border border-line bg-surface-elevated/60 sm:h-[420px] lg:order-2 lg:col-span-6 lg:h-[560px]"
        >
          {/* Minimal architectural corner labels */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
          >
            Fig. 01 — Data Manifold
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
          >
            Drag to rotate
          </span>
          <HeroSculptureCanvas />
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-stone transition hover:text-signal md:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}
