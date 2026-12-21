import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { contactInfo, socials } from '../data/socials';
import SectionHeader from '../components/SectionHeader';
import ContactForm from '../components/ContactForm';

const iconMap = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  phone: Phone,
};

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="contact-heading"
          index="07"
          eyebrow="Contact"
          title="Start a"
          serifAccent="conversation."
          description="Available for Data Scientist, Data Analyst, and internship opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left direct contact column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="editorial-card p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
                Reach Out
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                Direct Channels
              </h3>

              {/* Primary email row with copy action */}
              <div className="mt-6 flex items-center justify-between gap-3 border border-line bg-paper p-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="block truncate text-sm font-semibold text-ink transition hover:text-signal"
                  >
                    {contactInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center border border-line-strong text-ink transition hover:border-signal hover:text-signal"
                >
                  {copied ? <Check className="h-4 w-4 text-signal" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              {contactInfo.location && (
                <div className="mt-3 flex items-center gap-3 border border-line bg-paper p-4">
                  <MapPin className="h-4 w-4 shrink-0 text-signal" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                      Location
                    </p>
                    <p className="text-sm font-medium text-ink">{contactInfo.location}</p>
                  </div>
                </div>
              )}

              {/* Social links rendered dynamically from src/data/socials.js */}
              <div className="mt-6 border-t border-line pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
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
                          className="flex items-center justify-between border border-line-strong bg-paper px-3.5 py-2.5 text-sm font-medium text-ink transition hover:border-signal hover:text-signal"
                        >
                          <span className="flex items-center gap-2">
                            <Icon className="h-4 w-4 text-signal" />
                            {item.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                        </a>
                      );
                    }
                    return (
                      <span
                        key={item.id}
                        title={item.configHint || 'Configure URL in src/data/socials.js'}
                        className="flex items-center gap-2 border border-dashed border-line-strong px-3.5 py-2.5 font-mono text-xs text-stone"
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

          {/* Right contact form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
