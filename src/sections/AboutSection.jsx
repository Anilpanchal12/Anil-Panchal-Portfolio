import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import { siteConfig } from '../config/site';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SectionHeader from '../components/SectionHeader';
import GlassCrystalCanvas from '../components/three/GlassCrystalCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const resumeHref = siteConfig.resumeUrl || profile.resumeUrl;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="editorial-section"
    >
      <div className="editorial-container">
        <SectionHeader
          id="about-heading"
          index="01"
          eyebrow="About"
          title="Clarity first,"
          serifAccent="models second."
          description="Grounded in computer engineering, analytical thinking, and practical decision support."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Editorial Biography */}
          <div className="about-reveal editorial-card flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
            <div>
              {profile.avatar && (
                <div className="mb-6 h-24 w-24 overflow-hidden border border-line">
                  <img
                    src={profile.avatar}
                    alt={profile.fullName}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
                {profile.focusLine}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink sm:text-[1.22rem] sm:leading-[1.65]">
                {profile.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              {profile.careerInterests && profile.careerInterests.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {profile.careerInterests.map((role) => (
                    <span
                      key={role}
                      className="editorial-tag px-2.5 py-1 font-mono text-[11px]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              )}

              {resumeHref && (
                <a
                  href={resumeHref}
                  download={profile.resumeFileName || 'Resume.pdf'}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-signal transition hover:text-ink"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume PDF
                </a>
              )}
            </div>
          </div>

          {/* Right column: Interactive 3D Laptop */}
          <div className="about-reveal editorial-card relative flex flex-col overflow-hidden lg:col-span-5">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                Fig. 02 — 3D Laptop
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
                Interactive 3D
              </span>
            </div>
            <div className="flex-1 bg-paper/40">
              <GlassCrystalCanvas className="h-64 sm:h-72 lg:h-full lg:min-h-[290px]" />
            </div>
          </div>
        </div>

        {/* Working pillars + Soft skills row */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {profile.pillars && profile.pillars.length > 0 && (
            <div className="about-reveal editorial-card grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-span-9">
              {profile.pillars.map((pillar) => (
                <div key={pillar.title} className="p-6">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold text-signal">
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-base font-bold text-ink">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {profile.softSkills && profile.softSkills.length > 0 && (
            <div className="about-reveal editorial-card p-6 lg:col-span-3">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                Working Style
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.softSkills.map((item) => (
                  <span key={item} className="editorial-tag px-2.5 py-1 text-xs text-ink">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
