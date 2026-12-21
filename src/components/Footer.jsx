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

export default function Footer() {
  const footerLinks = navigation.filter((item) => item.showInFooter !== false);
  const activeSocials = socials.filter((s) => Boolean(s.url));

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-line bg-paper py-12">
      <div className="editorial-container">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-tight text-ink">
              {profile.fullName}
              <span className="text-signal">.</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone">
              {profile.title} — {profile.location}
            </p>
            {profile.footerNote && (
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-stone">
                {profile.footerNote}
              </p>
            )}
          </div>

          <div className="md:col-span-4">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {footerLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-ink transition hover:text-signal"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:col-span-3 md:items-end">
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
                    className="flex h-9 w-9 items-center justify-center border border-line text-ink transition hover:border-signal hover:text-signal"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
              <button
                type="button"
                onClick={scrollTop}
                aria-label="Back to top"
                className="flex h-9 w-9 items-center justify-center border border-ink bg-ink text-paper transition hover:border-signal hover:bg-signal hover:text-accent-contrast"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-wider text-stone sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <span>Data-Driven Portfolio Architecture</span>
        </div>
      </div>
    </footer>
  );
}
