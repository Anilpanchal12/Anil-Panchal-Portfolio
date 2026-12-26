/**
 * Centralized Theme Configuration — "Mineral Teal & Cobalt Studio"
 * Light (default), Dark, and System preference support.
 * Keeps property keys compatible with existing Three.js scenes without
 * modifying any internal 3D scene files.
 */

export const THEME_STORAGE_KEY = 'portfolio-theme';
export const THEME_MODES = ['light', 'dark', 'system'];

export const palettes = {
  light: {
    id: 'light',
    name: 'Mineral Light',
    isDark: false,
    colors: {
      background: '#F3F5F7',        // Main background
      backgroundAlt: '#E8EDF2',     // Secondary background
      surface: '#FFFFFF',           // Surface / card
      surfaceElevated: '#FFFFFF',   // Elevated surface
      text: '#0E1726',              // Primary text
      secondary: '#475569',         // Secondary text
      muted: '#64748B',             // Muted text
      accent: '#0F766E',            // Primary accent (Deep Teal)
      accentSecondary: '#1D4ED8',   // Secondary accent (Cobalt Blue)
      border: '#D1DAE3',            // Hairline border
      borderStrong: '#AEBCCB',      // Emphasized border
      success: '#15803D',           // Success state
      error: '#B91C1C',             // Error state
      laptopBody: '#CECFD3',        // Compatible aluminum chassis (Light)
      laptopKeyboard: '#181818',    // Compatible deck & keyboard
    },
  },
  dark: {
    id: 'dark',
    name: 'Deep Slate Dark',
    isDark: true,
    colors: {
      background: '#0B1117',        // Main background
      backgroundAlt: '#111A24',     // Secondary background
      surface: '#15202B',           // Surface / card
      surfaceElevated: '#1C2A38',   // Elevated surface
      text: '#F1F5F9',              // Primary text
      secondary: '#94A3B8',         // Secondary text
      muted: '#74869B',             // Muted text
      accent: '#2DD4BF',            // Primary accent (Luminous Teal)
      accentSecondary: '#60A5FA',   // Secondary accent (Sky Cobalt)
      border: '#243445',            // Hairline border
      borderStrong: '#374B61',      // Emphasized border
      success: '#4ADE80',           // Success state
      error: '#F87171',             // Error state
      laptopBody: '#AEB2B8',        // Compatible aluminum chassis (Dark)
      laptopKeyboard: '#181818',    // Compatible deck & keyboard
    },
  },
};

export const activePalette = 'light';
export const theme = palettes[activePalette];

function hexToRgbTriplet(hex) {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255} ${(num >> 8) & 255} ${num & 255}`;
}

export function mixHex(hexA, hexB, amount = 0.5) {
  const parse = (h) => {
    const clean = h.replace('#', '').trim();
    const full =
      clean.length === 3
        ? clean
            .split('')
            .map((c) => c + c)
            .join('')
        : clean;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const [r1, g1, b1] = parse(hexA);
  const [r2, g2, b2] = parse(hexB);
  const mix = (a, b) => Math.round(a + (b - a) * amount);
  return `#${[mix(r1, r2), mix(g1, g2), mix(b1, b2)]
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')}`;
}

export function getSystemPrefersDark() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function resolveThemeMode(preference = 'light') {
  if (preference === 'dark') return 'dark';
  if (preference === 'system') return getSystemPrefersDark() ? 'dark' : 'light';
  return 'light';
}

export function resolvePalette(modeOrPreference = 'light') {
  const resolved = resolveThemeMode(modeOrPreference);
  return palettes[resolved] || palettes.light;
}

export function applyTheme(modeOrPalette = 'light') {
  if (typeof document === 'undefined') return resolvePalette('light');
  const palette =
    typeof modeOrPalette === 'string'
      ? resolvePalette(modeOrPalette)
      : modeOrPalette?.colors
        ? modeOrPalette
        : resolvePalette('light');

  const root = document.documentElement;
  const c = palette.colors;
  const isDark = Boolean(palette.isDark);

  const accentHover = isDark ? mixHex(c.accent, '#FFFFFF', 0.14) : mixHex(c.accent, c.text, 0.16);
  const accentSoft = mixHex(c.background, c.accent, isDark ? 0.16 : 0.1);
  const accentSecondarySoft = mixHex(c.background, c.accentSecondary, isDark ? 0.16 : 0.09);
  const successSoft = mixHex(c.background, c.success, isDark ? 0.16 : 0.1);
  const errorSoft = mixHex(c.background, c.error, isDark ? 0.16 : 0.09);
  const shimmerBase = mixHex(c.background, c.text, isDark ? 0.08 : 0.055);
  const shimmerHighlight = mixHex(c.background, c.text, isDark ? 0.16 : 0.11);

  // Pick high-contrast ink on top of primary accent fills (WCAG AA+)
  const [ar, ag, ab] = hexToRgbTriplet(c.accent).split(' ').map(Number);
  const luminance = (0.299 * ar + 0.587 * ag + 0.114 * ab) / 255;
  const accentContrast = luminance > 0.55 ? '#0B1117' : '#F8FAFC';

  root.setAttribute('data-theme', palette.id || (isDark ? 'dark' : 'light'));
  if (typeof modeOrPalette === 'string') {
    root.setAttribute('data-theme-preference', modeOrPalette);
  }
  root.classList.toggle('dark', isDark);
  root.style.colorScheme = isDark ? 'dark' : 'light';
  root.style.backgroundColor = '';

  root.style.setProperty('--color-bg', c.background);
  root.style.setProperty('--color-bg-alt', c.backgroundAlt);
  root.style.setProperty('--color-surface', c.surface);
  root.style.setProperty('--color-surface-elevated', c.surfaceElevated);
  root.style.setProperty('--color-text', c.text);
  root.style.setProperty('--color-secondary', c.secondary);
  root.style.setProperty('--color-muted', c.muted);
  root.style.setProperty('--color-accent', c.accent);
  root.style.setProperty('--color-accent-2', c.accentSecondary);
  root.style.setProperty('--color-border', c.border);
  root.style.setProperty('--color-border-strong', c.borderStrong);
  root.style.setProperty('--color-success', c.success);
  root.style.setProperty('--color-error', c.error);

  root.style.setProperty('--color-bg-rgb', hexToRgbTriplet(c.background));
  root.style.setProperty('--color-bg-alt-rgb', hexToRgbTriplet(c.backgroundAlt));
  root.style.setProperty('--color-text-rgb', hexToRgbTriplet(c.text));
  root.style.setProperty('--color-secondary-rgb', hexToRgbTriplet(c.secondary));
  root.style.setProperty('--color-accent-rgb', hexToRgbTriplet(c.accent));
  root.style.setProperty('--color-accent-2-rgb', hexToRgbTriplet(c.accentSecondary));
  root.style.setProperty('--color-success-rgb', hexToRgbTriplet(c.success));
  root.style.setProperty('--color-error-rgb', hexToRgbTriplet(c.error));

  root.style.setProperty('--color-accent-hover', accentHover);
  root.style.setProperty('--color-accent-soft', accentSoft);
  root.style.setProperty('--color-accent-2-soft', accentSecondarySoft);
  root.style.setProperty('--color-accent-contrast', accentContrast);
  root.style.setProperty('--color-success-soft', successSoft);
  root.style.setProperty('--color-error-soft', errorSoft);
  root.style.setProperty('--color-shimmer-base', shimmerBase);
  root.style.setProperty('--color-shimmer-highlight', shimmerHighlight);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', c.background);

  return palette;
}

export function getActiveColors(mode) {
  const palette = mode ? resolvePalette(mode) : resolvePalette('light');
  if (typeof window === 'undefined') {
    return {
      ...palette.colors,
      isDark: palette.isDark,
    };
  }
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
  return {
    isDark: document.documentElement.getAttribute('data-theme') === 'dark',
    background: read('--color-bg', palette.colors.background),
    surface: read('--color-surface', palette.colors.surface),
    surfaceElevated: read('--color-surface-elevated', palette.colors.surfaceElevated),
    text: read('--color-text', palette.colors.text),
    secondary: read('--color-secondary', palette.colors.secondary),
    accent: read('--color-accent', palette.colors.accent),
    accentSecondary: read('--color-accent-2', palette.colors.accentSecondary),
    border: read('--color-border-strong', palette.colors.borderStrong),
    laptopBody: palette.colors.laptopBody,
    laptopKeyboard: palette.colors.laptopKeyboard,
  };
}
