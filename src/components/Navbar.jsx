import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '../data/navigation';
import { profile } from '../data/profile';
import { siteConfig } from '../config/site';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = useMemo(
    () => navigation.filter((item) => item.showInNav !== false),
    []
  );
  const resumeHref = siteConfig.resumeUrl || profile.resumeUrl;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      if (window.scrollY < 160) setActiveId('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navItems]);

  const handleNav = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-line bg-paper/95 py-3 backdrop-blur-sm'
          : 'border-b border-transparent bg-paper/80 py-5 backdrop-blur-[2px]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="editorial-container flex items-center justify-between gap-4"
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, 'home')}
          className="group flex items-center gap-2.5 text-ink"
          aria-label={`${profile.fullName} — Home`}
        >
          <span className="flex h-8 w-8 items-center justify-center border border-ink font-display text-xs font-bold tracking-tight transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-accent-contrast">
            {profile.initials}
          </span>
          <span className="font-display text-base font-bold tracking-tight">
            {profile.fullName}
            <span className="text-signal">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNav(e, item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-stone hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-signal"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Theme Toggle + Resume CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          {resumeHref && (
            <a
              href={resumeHref}
              download={profile.resumeFileName || 'Resume.pdf'}
              className="editorial-btn-secondary inline-flex items-center gap-1.5 rounded-editorial px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-wider"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5 text-signal" />
            </a>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center border border-line-strong bg-surface-elevated text-ink transition hover:border-ink"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-line bg-paper lg:hidden"
          >
            <div className="editorial-container flex flex-col gap-1 py-4">
              {navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNav(e, item.id)}
                    className={`flex items-center justify-between border-b border-line py-3 text-sm font-medium last:border-b-0 ${
                      isActive ? 'text-signal' : 'text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-stone">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </a>
                );
              })}
              {resumeHref && (
                <a
                  href={resumeHref}
                  download={profile.resumeFileName || 'Resume.pdf'}
                  className="editorial-btn-primary mt-3 inline-flex items-center justify-center gap-2 rounded-editorial px-4 py-3 font-mono text-xs font-medium uppercase tracking-wider"
                >
                  Download Resume
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
