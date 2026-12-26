import { AnimatePresence, motion } from 'framer-motion';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const OPTIONS = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
];

/**
 * Light / Dark / System Theme Switcher passing click coordinates to
 * ThemeContext so the View Transitions API circular reveal radiates
 * directly from the toggle button.
 */
export default function ThemeToggle({ compact = false, className = '' }) {
  const { preference, resolvedMode, setTheme, cycleTheme } = useTheme();
  const activeOption = OPTIONS.find((o) => o.id === preference) || OPTIONS[0];
  const ActiveIcon = activeOption.icon;

  if (compact) {
    return (
      <button
        type="button"
        onClick={(e) => cycleTheme(e)}
        aria-label={`Theme: ${activeOption.label} (${resolvedMode} active). Click to switch.`}
        title={`Theme: ${activeOption.label} (${resolvedMode})`}
        className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-line-strong bg-surface text-ink transition-colors duration-200 hover:border-signal hover:text-signal ${className}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={preference}
            initial={{ opacity: 0, rotate: -55, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 55, scale: 0.6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <ActiveIcon
              className={`h-4 w-4 ${preference === 'system' ? 'text-signal' : ''}`}
              strokeWidth={1.9}
            />
          </motion.span>
        </AnimatePresence>
      </button>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={`inline-flex items-center rounded-xl border border-line bg-paper-alt p-1 theme-surface ${className}`}
    >
      {OPTIONS.map(({ id, label, icon: Icon }) => {
        const isActive = preference === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={`${label} theme`}
            title={
              id === 'system'
                ? `System preference (currently ${resolvedMode})`
                : `${label} theme`
            }
            onClick={(e) => setTheme(id, e)}
            className={`relative flex h-7 w-7 items-center justify-center rounded-lg transition-colors duration-150 ${
              isActive ? 'text-paper' : 'text-stone hover:text-ink'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="themeModeIndicator"
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-lg bg-ink"
                aria-hidden="true"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}
