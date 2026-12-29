import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Compass, Mail, X } from 'lucide-react';
import { navigation } from '../data/navigation';

/**
 * Contextual Floating Capsule Toolbar.
 * Appears politely after the Hero, hides near the footer, and surfaces
 * section navigation (with progress readout), Contact shortcut, and Back-to-Top.
 * (Theme toggle stays cleanly in the main Navbar to avoid cluttering duplicates.)
 */
export default function FloatingToolbar({ activeSectionId = '', scrollProgress = 0 }) {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = navigation.filter((item) => item.showInNav !== false);
  const activeIdx = navItems.findIndex((i) => i.id === activeSectionId);
  const activeLabel = activeIdx >= 0 ? navItems[activeIdx].label : 'Explore';

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nearBottom = docHeight > 0 && y > docHeight - 180;
      setVisible(y > 460 && !nearBottom);
      if (y <= 460 || nearBottom) setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Quick navigation toolbar"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.95 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-4 z-40 sm:bottom-6 sm:right-6"
        >
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="mb-2.5 w-56 rounded-2xl border border-line-strong bg-surface p-2 shadow-studio-hover theme-surface"
                role="menu"
                aria-label="Jump to section"
              >
                <div className="mb-1.5 flex items-center justify-between border-b border-line px-2.5 pb-2 font-mono text-[11px] font-medium text-stone">
                  <span>JUMP TO</span>
                  <span className="font-semibold text-signal">
                    {Math.round(scrollProgress * 100)}%
                  </span>
                </div>
                {navItems.map((item, idx) => {
                  const isCurrent = item.id === activeSectionId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => jumpTo(item.id)}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                        isCurrent
                          ? 'bg-accent-soft text-signal'
                          : 'text-ink hover:bg-paper-alt'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-stone">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-1 rounded-full border border-line-strong bg-surface p-1.5 shadow-studio-hover theme-surface">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle quick section jump menu"
              className="flex h-9 items-center gap-2 rounded-full px-3.5 font-mono text-[11px] font-medium text-ink transition hover:bg-paper-alt hover:text-signal"
            >
              {menuOpen ? (
                <X className="h-3.5 w-3.5 text-signal" />
              ) : (
                <Compass className="h-3.5 w-3.5 text-signal" />
              )}
              <span className="hidden sm:inline">{activeLabel}</span>
              <span className="text-[11px] font-medium text-stone">
                {Math.round(scrollProgress * 100)}%
              </span>
            </button>

            <span className="h-5 w-px bg-line" aria-hidden="true" />

            <button
              type="button"
              onClick={() => jumpTo('contact')}
              aria-label="Jump to contact section"
              title="Contact"
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition hover:bg-paper-alt hover:text-signal"
            >
              <Mail className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="studio-btn-primary flex h-9 w-9 items-center justify-center !rounded-full"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
