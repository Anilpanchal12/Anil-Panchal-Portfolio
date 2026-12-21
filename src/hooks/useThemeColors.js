import { useTheme } from './useTheme';

/**
 * Convenience hook returning live resolved hex tokens for Three.js / SVG visuals.
 * Stays automatically synchronized with Light/Dark theme switching.
 */
export function useThemeColors() {
  const { colors } = useTheme();
  return colors;
}
