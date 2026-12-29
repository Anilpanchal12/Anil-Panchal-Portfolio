import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '../data/navigation';
import { profile } from '../data/profile';
import { siteConfig } from '../config/site';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ activeSectionId = '', scrollProgress = 0, onSelectSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = useMemo(
    () => navigation.filter((item) => item.showInNav !== false),
    []
  );
  const resumeHref = siteConfig.resumeUrl || profile.resumeUrl;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNav = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onSelectSection?.(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="studio-container">
        <nav
          aria-label="Primary navigation"
          className={`relative flex h-14 items-center justify-between gap-4 rounded-2xl border px-4 transition-all duration-200 sm:px-5 ${
            scrolled
              ? 'border-line-strong bg-paper/95 shadow-studio backdrop-blur-md'
              : 'border-line bg-paper/85 backdrop-blur-sm'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => handleNav(e, 'home')}
            className="group flex shrink-0 items-center gap-2.5 text-ink"
            aria-label={`${profile.fullName} — Home`}
          >
            <span className="studio-btn-primary flex h-8 w-8 items-center justify-center !rounded-lg font-display text-xs font-bold tracking-tight">
              {profile.initials}
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-ink sm:text-base">
              {profile.firstName}
              <span className="text-signal">.</span>
            </span>
          </a>

          {/* Desktop Navigation Pills */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNav(e, item.id)}
                    className={`relative block rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                      isActive ? 'text-signal' : 'text-stone hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navPillActive"
                        transition={{ type: 'spring', stiffness: 620, damping: 42 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-accent-soft"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            {resumeHref && (
              <a
                href={resumeHref}
                download={profile.resumeFileName || 'Resume.pdf'}
                className="studio-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-paper text-ink transition hover:border-signal hover:text-signal"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Subtle scroll progress bar integrated on bottom edge of navbar capsule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-signal to-cobalt transition-transform duration-75"
              style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress)).toFixed(4)})` }}
            />
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden rounded-2xl border border-line-strong bg-surface p-4 shadow-studio-hover lg:hidden theme-surface"
            >
              <div className="divide-y divide-line">
                {navItems.map((item, idx) => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNav(e, item.id)}
                      className={`flex items-center justify-between py-3 text-sm font-medium transition ${
                        isActive ? 'text-signal' : 'text-ink'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] font-medium text-stone">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-stone" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <ThemeToggle />
                {resumeHref && (
                  <a
                    href={resumeHref}
                    download={profile.resumeFileName || 'Resume.pdf'}
                    className="studio-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
                  >
                    Download Resume
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
