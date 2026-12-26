import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import GlassCrystalCanvas from '../components/three/GlassCrystalCanvas';
import MagneticButton from '../components/MagneticButton';

const HERO_LAPTOP_CAMERA = { position: [0, 0.38, 5.55], fov: 38 };

export default function HeroSection({ onParticleBurst }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleMouseMove = (e) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 12, y: ny * 10 });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-paper pb-16 pt-28 lg:pt-28 theme-surface"
    >
      {/* Subtle layered studio dot-grid & soft directional glow */}
      <div
        aria-hidden="true"
        className="studio-dot-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full opacity-[0.14] blur-[110px]"
        style={{ background: 'var(--color-accent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full opacity-[0.13] blur-[120px]"
        style={{ background: 'var(--color-accent-2)' }}
      />

      <div className="studio-container relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Oversized Name & Editorial Intro */}
        <div className="order-2 min-w-0 max-w-full lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 shadow-studio"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium text-ink">
              {profile.availability}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mb-2 font-mono text-xs font-medium text-signal sm:text-sm"
          >
            &lt;{profile.title} /&gt;
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] text-ink sm:text-6xl xl:text-[5.25rem]"
          >
            {profile.firstName}{' '}
            <span className="studio-gradient-text block sm:inline">
              {profile.lastName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-stone sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-muted"
          >
            <MapPin className="h-3.5 w-3.5 text-signal" />
            <span>{profile.location}</span>
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              type="button"
              onClick={(e) => {
                onParticleBurst?.(e, 10);
                scrollTo('projects');
              }}
              className="studio-btn-primary group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={() => scrollTo('contact')}
              className="studio-btn-secondary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
            >
              Contact Me
              <ArrowUpRight className="h-4 w-4 text-signal" />
            </MagneticButton>
          </motion.div>

          {/* Verified Fact Cards */}
          {profile.heroFacts && profile.heroFacts.length > 0 && (
            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-3 sm:gap-4"
            >
              {profile.heroFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-line bg-surface p-3.5 shadow-studio theme-surface"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {fact.value}
                  </dd>
                  {fact.note && (
                    <p className="mt-0.5 text-[11px] text-stone">{fact.note}</p>
                  )}
                </div>
              ))}
            </motion.dl>
          )}
        </div>

        {/* Right 3D Laptop Stage (preserved exact implementation) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 min-w-0 max-w-full lg:order-2 lg:col-span-6"
        >
          <div
            className="studio-card relative overflow-hidden"
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0)`,
                    transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }
            }
          >
            {/* Minimal studio viewport chrome */}
            <div className="flex items-center justify-between border-b border-line bg-paper-alt/80 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-signal/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-cobalt/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              </div>
              <span className="font-mono text-[10px] text-muted">
                workspace.3d — interactive
              </span>
              <span className="font-mono text-[10px] font-medium text-signal">
                3D
              </span>
            </div>

            <div className="relative h-[320px] w-full bg-gradient-to-b from-surface to-paper-alt sm:h-[420px] lg:h-[520px]">
              <GlassCrystalCanvas
                className="h-full w-full"
                camera={HERO_LAPTOP_CAMERA}
              />
            </div>

            <div className="flex items-center justify-between border-t border-line bg-surface px-4 py-2 font-mono text-[10px] text-muted">
              <span className="truncate">{profile.focusLine}</span>
              <span className="shrink-0 text-stone">Drag to orbit</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="mt-10 hidden items-center justify-center gap-2 self-center font-mono text-[11px] text-muted transition hover:text-signal md:flex lg:absolute lg:bottom-6 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
      >
        <span>scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </button>
    </section>
  );
}
