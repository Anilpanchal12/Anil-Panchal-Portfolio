import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { getActiveColors, resolvePalette } from '../config/theme';

/**
 * Reusable hook to access and control global Light/Dark theme state.
 * Safe fallback if used outside ThemeProvider.
 */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx;

  const palette = resolvePalette('light');
  return {
    themeMode: 'light',
    preference: 'light',
    resolvedMode: 'light',
    isDark: false,
    palette,
    colors: { ...getActiveColors('light'), isDark: false },
    setTheme: () => {},
    toggleTheme: () => {},
    cycleTheme: () => {},
  };
}
