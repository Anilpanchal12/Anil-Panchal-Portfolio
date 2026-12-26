import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import { siteConfig } from '../config/site';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SectionHeader from '../components/SectionHeader';
import MediaWithSkeleton from '../components/MediaWithSkeleton';
import HeroSculptureCanvas from '../components/three/HeroSculptureCanvas';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_SCULPTURE_CAMERA = { position: [0, 0.25, 7.1], fov: 42 };

export default function AboutSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const resumeHref = siteConfig.resumeUrl || profile.resumeUrl;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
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
      className="studio-section studio-section-alt"
    >
      <div className="studio-container">
        <SectionHeader
          id="about-heading"
          index="01"
          eyebrow="About"
          title="Turning data into"
          highlight="clear decisions."
          description="Grounded in computer engineering, analytical thinking, and practical problem solving."
          meta={profile.location}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative Card */}
          <div className="about-reveal studio-card flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
            <div>
              {profile.avatar && (
                <MediaWithSkeleton
                  src={profile.avatar}
                  alt={profile.fullName}
                  wrapperClassName="mb-6 h-24 w-24 rounded-2xl border border-line"
                />
              )}

              <p className="font-mono text-xs font-medium text-signal">
                // {profile.focusLine}
              </p>

              <p className="mt-5 font-display text-xl font-semibold leading-[1.45] tracking-[-0.01em] text-ink sm:text-2xl lg:text-[1.68rem]">
                {profile.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              {profile.careerInterests && profile.careerInterests.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {profile.careerInterests.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-line bg-accent-2-soft px-3 py-1 font-mono text-[11px] font-medium text-cobalt"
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
                  className="studio-btn-secondary inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-medium"
                >
                  <Download className="h-3.5 w-3.5 text-signal" />
                  Resume PDF
                </a>
              )}
            </div>
          </div>

          {/* Right Orbital Data Sphere (preserved exact implementation) */}
          <div className="about-reveal studio-card flex flex-col overflow-hidden lg:col-span-5">
            <div className="flex items-center justify-between border-b border-line bg-paper-alt/70 px-5 py-3 font-mono text-[11px] text-muted">
              <span>orbital_data_sphere.3d</span>
              <span className="font-medium text-signal">Interactive</span>
            </div>
            <div className="flex-1 bg-gradient-to-b from-surface to-paper-alt">
              <HeroSculptureCanvas
                className="h-64 sm:h-72 lg:h-full lg:min-h-[340px]"
                camera={ABOUT_SCULPTURE_CAMERA}
              />
            </div>
          </div>
        </div>

        {/* 3-Column Pillars Grid */}
        {profile.pillars && profile.pillars.length > 0 && (
          <div className="about-reveal mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {profile.pillars.map((pillar) => (
              <div key={pillar.title} className="studio-card p-6 sm:p-7">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft font-mono text-xs font-semibold text-signal">
                  {pillar.index}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Working Style Row */}
        {profile.softSkills && profile.softSkills.length > 0 && (
          <div className="about-reveal mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="shrink-0 font-mono text-xs font-medium text-muted">
              working_style[]
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.softSkills.map((item) => (
                <span
                  key={item}
                  className="studio-tag px-3 py-1 text-xs font-medium text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
