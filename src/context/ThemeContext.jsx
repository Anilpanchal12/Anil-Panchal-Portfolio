import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  THEME_STORAGE_KEY,
  applyTheme,
  resolvePalette,
} from '../config/theme';

export const ThemeContext = createContext(null);

function readInitialMode() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(readInitialMode);

  useEffect(() => {
    applyTheme(themeMode);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors (private browsing / restricted storage)
    }
  }, [themeMode]);

  const setTheme = useCallback((mode) => {
    setThemeMode(mode === 'dark' ? 'dark' : 'light');
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(() => {
    const palette = resolvePalette(themeMode);
    const colors = {
      ...palette.colors,
      isDark: palette.isDark,
      border: palette.colors.borderStrong || palette.colors.border,
    };
    return {
      themeMode,
      isDark: palette.isDark,
      palette,
      colors,
      setTheme,
      toggleTheme,
    };
  }, [themeMode, setTheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
