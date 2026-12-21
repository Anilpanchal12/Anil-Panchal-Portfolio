/**
 * Centralized Theme Configuration — Light (default) & Dark Palettes
 * ---------------------------------------------------------------------------
 * Change any hex value below to update the entire site — HTML, CSS variables,
 * Tailwind utilities, SVG diagrams, and all Three.js 3D materials/lighting.
 */

export const THEME_STORAGE_KEY = 'portfolio-theme';

export const palettes = {
  // Default: Paper White Editorial
  light: {
    id: 'light',
    name: 'Paper White',
    isDark: false,
    colors: {
      background: '#F4F4F1',      // Paper white
      surface: '#EAEAE6',         // Subtle tinted surface
      surfaceElevated: '#FAFAF8', // Crisp card paper
      text: '#181818',            // Ink black
      secondary: '#62625E',       // Stone grey
      accent: '#C8371D',          // Signal red
      border: '#D5D5D0',          // Hairline rule
      borderStrong: '#B4B4AD',    // Emphasized rule
      laptopBody: '#CECFD3',      // Aluminum chassis (Light theme)
      laptopKeyboard: '#181818',  // Anodized deck & keyboard
    },
  },
  // Complementary Dark Editorial Palette
  dark: {
    id: 'dark',
    name: 'Ink Dark',
    isDark: true,
    colors: {
      background: '#121212',      // Deep charcoal paper
      surface: '#1E1E1E',         // Card / elevated surface
      surfaceElevated: '#1E1E1E', // Card surface
      text: '#F4F4F1',            // Warm paper white
      secondary: '#B5B5AF',       // Soft stone grey
      accent: '#F05A40',          // Luminous signal coral-red
      border: '#343434',          // Crisp dark hairline
      borderStrong: '#4D4D49',    // Emphasized dark rule
      laptopBody: '#AEB2B8',      // Brushed aluminum chassis (Dark theme)
      laptopKeyboard: '#181818',  // Anodized deck & keyboard
    },
  },
};

// Backwards-compatible default export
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

export function resolvePalette(mode = 'light') {
  return palettes[mode] || palettes.light;
}

/**
 * Apply the chosen theme mode ('light' | 'dark') or palette object to <html>.
 */
export function applyTheme(modeOrPalette = 'light') {
  if (typeof document === 'undefined') return resolvePalette('light');
  const palette =
    typeof modeOrPalette === 'string'
      ? resolvePalette(modeOrPalette)
      : modeOrPalette?.colors
        ? modeOrPalette
        : resolvePalette('light');

  const root = document.documentElement;
  const { background, text, secondary, accent } = palette.colors;
  const isDark = Boolean(palette.isDark);

  const surface = palette.colors.surface || mixHex(background, text, isDark ? 0.06 : 0.032);
  const surfaceElevated =
    palette.colors.surfaceElevated || (isDark ? surface : mixHex(background, '#FFFFFF', 0.58));
  const border = palette.colors.border || mixHex(background, text, 0.16);
  const borderStrong = palette.colors.borderStrong || mixHex(background, text, 0.28);
  const accentHover = isDark ? mixHex(accent, '#FFFFFF', 0.12) : mixHex(accent, text, 0.16);
  const accentSoft = mixHex(background, accent, isDark ? 0.18 : 0.09);

  const [ar, ag, ab] = hexToRgbTriplet(accent).split(' ').map(Number);
  const luminance = (0.299 * ar + 0.587 * ag + 0.114 * ab) / 255;
  const accentContrast = luminance > 0.62 ? '#121212' : '#FAF9F6';

  root.setAttribute('data-theme', palette.id || (isDark ? 'dark' : 'light'));
  root.classList.toggle('dark', isDark);
  root.style.colorScheme = isDark ? 'dark' : 'light';
  // Clear any inline backgroundColor written by the pre-paint anti-flash script
  root.style.backgroundColor = '';

  root.style.setProperty('--color-bg', background);
  root.style.setProperty('--color-text', text);
  root.style.setProperty('--color-secondary', secondary);
  root.style.setProperty('--color-accent', accent);

  root.style.setProperty('--color-bg-rgb', hexToRgbTriplet(background));
  root.style.setProperty('--color-text-rgb', hexToRgbTriplet(text));
  root.style.setProperty('--color-secondary-rgb', hexToRgbTriplet(secondary));
  root.style.setProperty('--color-accent-rgb', hexToRgbTriplet(accent));

  root.style.setProperty('--color-surface', surface);
  root.style.setProperty('--color-surface-elevated', surfaceElevated);
  root.style.setProperty('--color-border', border);
  root.style.setProperty('--color-border-strong', borderStrong);
  root.style.setProperty('--color-accent-hover', accentHover);
  root.style.setProperty('--color-accent-soft', accentSoft);
  root.style.setProperty('--color-accent-contrast', accentContrast);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', background);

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
    border: read('--color-border-strong', palette.colors.borderStrong),
    laptopBody: palette.colors.laptopBody,
    laptopKeyboard: palette.colors.laptopKeyboard,
  };
}
