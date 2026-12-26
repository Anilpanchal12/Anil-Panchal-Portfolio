import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { navigation } from '../data/navigation';
import { profile } from '../data/profile';
import { socials } from '../data/socials';

const iconMap = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  phone: Phone,
};

/**
 * Layered Wave Footer inspired by modern studio developer portfolios.
 * Seamlessly transitions out of the Contact section using live CSS variables.
 */
export default function Footer() {
  const footerLinks = navigation.filter((item) => item.showInFooter !== false);
  const activeSocials = socials.filter((s) => Boolean(s.url));

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden bg-paper-alt theme-surface">
      {/* Layered Wave Divider */}
      <div className="relative -mb-px w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 lg:h-24"
        >
          <path
            d="M0,48 C240,108 480,12 720,56 C960,100 1200,24 1440,60 L1440,120 L0,120 Z"
            fill="var(--color-accent)"
            fillOpacity="0.14"
          />
          <path
            d="M0,70 C300,24 620,114 960,62 C1180,28 1320,52 1440,76 L1440,120 L0,120 Z"
            fill="var(--color-accent-2)"
            fillOpacity="0.14"
          />
          <path
            d="M0,84 C320,42 740,122 1080,74 C1260,48 1370,66 1440,80 L1440,120 L0,120 Z"
            fill="var(--color-surface)"
          />
        </svg>
      </div>

      {/* Main Footer Surface */}
      <div className="bg-surface theme-surface">
        <div className="studio-container py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="font-mono text-xs text-signal">&lt;Footer /&gt;</p>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink">
                {profile.firstName}{' '}
                <span className="studio-gradient-text">{profile.lastName}</span>
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone">
                {profile.title} · {profile.location}
              </p>
              {profile.footerNote && (
                <p className="mt-3 font-mono text-[11px] text-muted">
                  {profile.footerNote}
                </p>
              )}
            </div>

            <div className="md:col-span-4">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                Quick Links
              </p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {footerLinks.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-stone transition hover:text-signal"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start gap-5 md:col-span-3 md:items-end">
              <div className="flex flex-wrap items-center gap-2">
                {activeSocials.map((item) => {
                  const Icon = iconMap[item.icon] || Mail;
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-paper text-ink transition hover:border-signal hover:text-signal"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={scrollTop}
                  aria-label="Back to top"
                  className="studio-btn-primary flex h-10 items-center gap-1.5 px-4 text-xs font-semibold"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  Top
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} {profile.fullName}.</span>
            <span>React · Vite · Tailwind · Three.js · Framer Motion · GSAP</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
