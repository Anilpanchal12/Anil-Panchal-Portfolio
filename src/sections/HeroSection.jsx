import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import GlassCrystalCanvas from '../components/three/GlassCrystalCanvas';
import MagneticButton from '../components/MagneticButton';
import ShaderMetalBackground from '../components/ui/ShaderMetalBackground';

const HERO_LAPTOP_CAMERA = { position: [0, 2.3, 7.09], fov: 36 };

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
      className="relative flex min-h-screen flex-col justify-center overflow-x-clip bg-transparent pb-14 pt-24 lg:pt-24"
    >
      {/* Original animated liquid-metal wave, strictly scoped and clipped to Hero only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ transform: 'translateZ(0)' }}
      >
        <ShaderMetalBackground ribbons={3} speed={0.18} interactive />
      </div>

      {/* Original Hero ambient horizon washes & subtle dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 z-0 h-72 w-72 rounded-full bg-signal/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-12 z-0 h-80 w-80 rounded-full bg-cobalt/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="studio-dot-grid pointer-events-none absolute inset-0 z-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_20%,transparent_78%)]"
      />

      {/* Seamless eased blend from Hero wave into solid post-Hero background */}
      <div
        aria-hidden="true"
        className="hero-bottom-fade pointer-events-none absolute inset-x-0 -bottom-px z-[1] h-32 sm:h-40 md:h-48 lg:h-56"
      />

      <div className="studio-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Left Editorial Typography */}
        <div className="order-2 min-w-0 max-w-full lg:order-1 lg:col-span-6 xl:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2.5 font-mono text-[11px] font-medium"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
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
            className="font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.25rem] xl:text-[4.85rem]"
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
            className="mt-6 max-w-xl text-base font-medium leading-relaxed text-ink sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink"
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
                  className="bg-transparent p-1 sm:p-1.5"
                >
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {fact.value}
                  </dd>
                  {fact.note && (
                    <p className="mt-0.5 text-xs font-medium text-ink">{fact.note}</p>
                  )}
                </div>
              ))}
            </motion.dl>
          )}
        </div>

        {/* Right 3D Laptop — completely frameless & transparent background */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 min-w-0 max-w-full bg-transparent lg:order-2 lg:col-span-6 xl:col-span-7"
        >
          <div
            className="relative h-[300px] w-full bg-transparent sm:h-[380px] md:h-[420px] lg:h-[500px] xl:h-[540px]"
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0)`,
                    transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }
            }
          >
            <GlassCrystalCanvas
              className="h-full w-full"
              camera={HERO_LAPTOP_CAMERA}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="relative z-10 mt-10 hidden items-center justify-center gap-2 self-center font-mono text-xs font-medium text-ink transition hover:text-signal md:flex lg:absolute lg:bottom-6 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
      >
        <span>scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </button>
    </section>
  );
}
