import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import { siteConfig } from '../config/site';
import SectionHeader from '../components/SectionHeader';

export default function AboutSection() {
  const resumeHref = siteConfig.resumeUrl || profile.resumeUrl;

  return (
    <section id="about" aria-labelledby="about-heading" className="editorial-section">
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
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="editorial-card flex flex-col justify-between p-7 sm:p-10 lg:col-span-7"
          >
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
          </motion.div>

          {/* Right column: Soft skills + Working principles */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {profile.pillars && profile.pillars.length > 0 && (
              <div className="editorial-card divide-y divide-line">
                {profile.pillars.map((pillar, idx) => (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="p-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-signal">
                        {pillar.index}
                      </span>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-7 text-sm leading-relaxed text-stone">
                      {pillar.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}

            {profile.softSkills && profile.softSkills.length > 0 && (
              <div className="editorial-card p-6">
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
      </div>
    </section>
  );
}
