import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  THEME_MODES,
  THEME_STORAGE_KEY,
  applyTheme,
  getSystemPrefersDark,
  resolvePalette,
} from '../config/theme';

export const ThemeContext = createContext(null);

function readInitialPreference() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return THEME_MODES.includes(saved) ? saved : 'light';
  } catch {
    return 'light';
  }
}

function getTransitionOrigin(origin) {
  if (origin && typeof origin.x === 'number' && typeof origin.y === 'number') {
    return { x: origin.x, y: origin.y };
  }
  if (origin?.currentTarget?.getBoundingClientRect) {
    const rect = origin.currentTarget.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  if (typeof origin?.clientX === 'number' && typeof origin?.clientY === 'number') {
    return { x: origin.clientX, y: origin.clientY };
  }
  return { x: window.innerWidth / 2, y: 40 };
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(readInitialPreference);
  const [systemDark, setSystemDark] = useState(getSystemPrefersDark);
  const isTransitioningRef = useRef(false);

  // Follow live OS preference changes when `system` mode is selected
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => setSystemDark(e.matches);
    setSystemDark(mq.matches);

    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
    mq.addListener(handleChange);
    return () => mq.removeListener(handleChange);
  }, []);

  const resolvedMode = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;

  useEffect(() => {
    applyTheme(preference);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // Ignore storage access errors
    }
  }, [preference, resolvedMode]);

  const commitThemeWithReveal = useCallback((nextPref, origin) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canViewTransition =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      !prefersReduced &&
      !isTransitioningRef.current;

    if (!canViewTransition) {
      setPreference(nextPref);
      return;
    }

    const { x, y } = getTransitionOrigin(origin);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    isTransitioningRef.current = true;
    document.documentElement.classList.add('theme-view-transition');

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setPreference(nextPref);
      });
      applyTheme(nextPref);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 1600,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Fallback silently if browser aborts transition
      });

    transition.finished
      .finally(() => {
        isTransitioningRef.current = false;
        document.documentElement.classList.remove('theme-view-transition');
      });
  }, []);

  const setTheme = useCallback(
    (nextMode, origin) => {
      const normalized = THEME_MODES.includes(nextMode) ? nextMode : 'light';
      if (normalized === preference) return;
      commitThemeWithReveal(normalized, origin);
    },
    [preference, commitThemeWithReveal]
  );

  const cycleTheme = useCallback(
    (origin) => {
      const idx = THEME_MODES.indexOf(preference);
      const next = THEME_MODES[(idx + 1) % THEME_MODES.length];
      commitThemeWithReveal(next, origin);
    },
    [preference, commitThemeWithReveal]
  );

  const toggleTheme = useCallback(
    (origin) => {
      const active = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;
      commitThemeWithReveal(active === 'dark' ? 'light' : 'dark', origin);
    },
    [preference, systemDark, commitThemeWithReveal]
  );

  const value = useMemo(() => {
    const palette = resolvePalette(resolvedMode);
    const colors = {
      ...palette.colors,
      isDark: palette.isDark,
      border: palette.colors.borderStrong || palette.colors.border,
    };
    return {
      themeMode: resolvedMode,
      preference,
      resolvedMode,
      isDark: palette.isDark,
      palette,
      colors,
      setTheme,
      toggleTheme,
      cycleTheme,
    };
  }, [resolvedMode, preference, setTheme, toggleTheme, cycleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
