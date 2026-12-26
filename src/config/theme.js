/**
 * Centralized Dynamic Theme Configuration
 *
 * Edit Light / Dark palette values here to re-theme the entire website
 * and all interactive 3D scenes seamlessly via CSS custom properties
 * and ThemeContext.
 *
 * Identity: Mineral Light & Deep Slate Dark.
 */

export const THEME_STORAGE_KEY = 'portfolio-theme';
export const THEME_MODES = ['light', 'dark', 'system'];

export const palettes = {
  light: {
    id: 'light',
    name: 'Mineral Light',
    isDark: false,
    colors: {
      background: '#F3F5F7',
      backgroundAlt: '#E8EDF2',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFFFF',
      text: '#0E1726',
      secondary: '#475569',
      muted: '#64748B',
      accent: '#0F766E',
      accentSecondary: '#1D4ED8',
      border: '#D1DAE3',
      borderStrong: '#AEBCCB',
      success: '#15803D',
      error: '#B91C1C',
      laptopBody: '#CECFD3',
      laptopKeyboard: '#181818',
    },
  },
  dark: {
    id: 'dark',
    name: 'Deep Slate Dark',
    isDark: true,
    colors: {
      background: '#0B1117',
      backgroundAlt: '#111A24',
      surface: '#15202B',
      surfaceElevated: '#1C2A38',
      text: '#F1F5F9',
      secondary: '#94A3B8',
      muted: '#74869B',
      accent: '#2DD4BF',
      accentSecondary: '#60A5FA',
      border: '#243445',
      borderStrong: '#374B61',
      success: '#4ADE80',
      error: '#F87171',
      laptopBody: '#AEB2B8',
      laptopKeyboard: '#181818',
    },
  },
};

export const theme = palettes.light;

function normalizeHex(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (clean.length === 3) {
    return clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  return clean.slice(0, 6);
}

export function hexToRgbTriplet(hex) {
  const n = parseInt(normalizeHex(hex), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `${r} ${g} ${b}`;
}

export function mixHex(hexA, hexB, weight = 0.5) {
  const a = parseInt(normalizeHex(hexA), 16);
  const b = parseInt(normalizeHex(hexB), 16);
  const r = Math.round(((a >> 16) & 255) * (1 - weight) + ((b >> 16) & 255) * weight);
  const g = Math.round(((a >> 8) & 255) * (1 - weight) + ((b >> 8) & 255) * weight);
  const bl = Math.round((a & 255) * (1 - weight) + (b & 255) * weight);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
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

export function getActiveColors(modeOrPreference = 'light') {
  return resolvePalette(modeOrPreference).colors;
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
  const accentSoft = mixHex(c.background, c.accent, isDark ? 0.18 : 0.1);
  const accentSecondarySoft = mixHex(c.background, c.accentSecondary, isDark ? 0.18 : 0.11);
  const successSoft = mixHex(c.background, c.success, isDark ? 0.16 : 0.1);
  const errorSoft = mixHex(c.background, c.error, isDark ? 0.16 : 0.09);
  const shimmerBase = mixHex(c.background, c.text, isDark ? 0.08 : 0.055);
  const shimmerHighlight = mixHex(c.background, c.text, isDark ? 0.16 : 0.11);

  const [ar, ag, ab] = hexToRgbTriplet(c.accent).split(' ').map(Number);
  const luminance = (0.299 * ar + 0.587 * ag + 0.114 * ab) / 255;
  const accentContrast = luminance > 0.55 ? '#0B1117' : '#FFFFFF';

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
  root.style.setProperty('--color-accent-btn-a', c.accent);
  root.style.setProperty(
    '--color-accent-btn-b',
    isDark ? mixHex(c.accent, c.accentSecondary, 0.24) : mixHex(c.accent, c.text, 0.14)
  );

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', c.background);

  return palette;
}
