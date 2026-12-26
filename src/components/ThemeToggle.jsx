import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

/**
 * Minimal single-button Light / Dark Theme Switcher.
 * Smoothly morphs between Sun and Moon icons and passes click coordinates
 * to ThemeContext so the View Transitions API circular reveal radiates
 * directly from the button.
 */
export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`group relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-line-strong bg-surface text-ink transition-colors duration-200 hover:border-signal hover:bg-accent-soft hover:text-signal theme-surface ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ opacity: 0, rotate: -65, scale: 0.55 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 65, scale: 0.55 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Moon className="h-4 w-4" strokeWidth={2} />
          ) : (
            <Sun className="h-4 w-4" strokeWidth={2} />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
