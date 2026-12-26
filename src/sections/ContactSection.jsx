import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { contactInfo, socials } from '../data/socials';
import SectionHeader from '../components/SectionHeader';
import ContactForm from '../components/ContactForm';
import MagneticButton from '../components/MagneticButton';

const iconMap = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  phone: Phone,
};

export default function ContactSection({ onParticleBurst }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      onParticleBurst?.(e, 10);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="studio-section studio-section-alt border-b-0"
    >
      <div className="studio-container">
        <SectionHeader
          id="contact-heading"
          index="07"
          eyebrow="Contact"
          title="Let's build"
          highlight="with data."
          description="Open to Data Scientist, Data Analyst, and internship opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="studio-card p-6 sm:p-8">
              <p className="font-mono text-xs font-medium text-signal">
                // direct_channels
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
                Ready for real business{' '}
                <span className="studio-gradient-text">data problems.</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                Reach out directly via email or phone, or leave a message using the form.
              </p>

              {/* Email copy row */}
              <div className="mt-7 flex items-center justify-between gap-3 rounded-xl border border-line bg-paper p-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="mt-0.5 block truncate font-display text-sm font-bold text-ink transition hover:text-signal sm:text-base"
                  >
                    {contactInfo.email}
                  </a>
                </div>
                <MagneticButton
                  type="button"
                  strength={0.18}
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 font-mono text-[11px] font-medium text-ink transition hover:border-signal hover:text-signal"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </MagneticButton>
              </div>

              {contactInfo.location && (
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-paper p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-signal">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Location
                    </p>
                    <p className="text-sm font-medium text-ink">{contactInfo.location}</p>
                  </div>
                </div>
              )}

              {/* Social Links */}
              <div className="mt-6 border-t border-line pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted">
                  Profiles &amp; Links
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {socials.map((item) => {
                    const Icon = iconMap[item.icon] || Mail;
                    if (item.url) {
                      return (
                        <a
                          key={item.id}
                          href={item.url}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="group flex items-center justify-between rounded-xl border border-line-strong bg-paper px-4 py-3 text-sm font-medium text-ink transition hover:border-signal hover:text-signal"
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-signal" />
                            {item.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      );
                    }
                    return (
                      <span
                        key={item.id}
                        title={item.configHint || 'Configure URL in src/data/socials.js'}
                        className="flex items-center gap-2 rounded-xl border border-dashed border-line-strong px-4 py-3 font-mono text-xs text-muted"
                      >
                        <Icon className="h-3.5 w-3.5 opacity-60" />
                        {item.label} (pending)
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <ContactForm onSuccessBurst={(e) => onParticleBurst?.(e, 14)} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
