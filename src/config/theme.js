/**
 * Centralized Theme Configuration
 * ---------------------------------------------------------------------------
 * Change any hex value below (or switch `activePalette`) to re-theme the
 * entire website — HTML, Tailwind classes, CSS borders/surfaces/hover states,
 * and Three.js 3D materials — without touching a single component file.
 */

export const palettes = {
  // Default: Minimalist Editorial
  editorial: {
    name: 'Editorial Paper',
    colors: {
      background: '#F4F4F1', // Paper white
      text: '#181818',       // Ink black
      secondary: '#62625E',  // Stone grey
      accent: '#C8371D',     // Signal red
    },
  },
  // Alternate ready-to-use palettes (switch `activePalette` below to preview)
  slate: {
    name: 'Editorial Slate',
    colors: {
      background: '#F2F4F7',
      text: '#111827',
      secondary: '#525B6B',
      accent: '#1D4ED8',
    },
  },
  noir: {
    name: 'Editorial Noir',
    colors: {
      background: '#111110',
      text: '#F4F4F1',
      secondary: '#A1A19A',
      accent: '#E04F33',
    },
  },
};

// Change this key to switch palettes globally
export const activePalette = 'editorial';

// Direct mutable export matching the requested schema
export const theme = {
  id: activePalette,
  name: palettes[activePalette].name,
  colors: {
    ...palettes[activePalette].colors,
  },
};

/**
 * Helper to convert a hex color into an "R G B" triplet for Tailwind opacity
 * support (e.g., `rgb(var(--color-ink-rgb) / 0.12)`).
 */
function hexToRgbTriplet(hex) {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3
    ? clean
        .split('')
        .map((ch) => ch + ch)
        .join('')
    : clean;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r} ${g} ${b}`;
}

/**
 * Lightly mix two hex colors (amount: 0 = colorA, 1 = colorB) for Three.js /
 * canvas consumers that require a concrete hex string.
 */
export function mixHex(hexA, hexB, amount = 0.5) {
  const parse = (h) => {
    const clean = h.replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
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

/**
 * Apply a theme object to document.documentElement as CSS custom properties.
 * Derived tokens (surface, border, subtle tint, hover states) update
 * automatically from the 4 base colors.
 */
export function applyTheme(nextTheme = theme) {
  if (typeof document === 'undefined') return nextTheme;
  const root = document.documentElement;
  const { background, text, secondary, accent } = nextTheme.colors;

  root.style.setProperty('--color-bg', background);
  root.style.setProperty('--color-text', text);
  root.style.setProperty('--color-secondary', secondary);
  root.style.setProperty('--color-accent', accent);

  // RGB triplets enable Tailwind alpha modifiers (e.g., bg-ink/5, border-ink/15)
  root.style.setProperty('--color-bg-rgb', hexToRgbTriplet(background));
  root.style.setProperty('--color-text-rgb', hexToRgbTriplet(text));
  root.style.setProperty('--color-secondary-rgb', hexToRgbTriplet(secondary));
  root.style.setProperty('--color-accent-rgb', hexToRgbTriplet(accent));

  // Derived editorial tokens computed purely from the 4 base colors
  const surface = mixHex(background, text, 0.032);
  const surfaceElevated = mixHex(background, '#FFFFFF', 0.58);
  const border = mixHex(background, text, 0.14);
  const borderStrong = mixHex(background, text, 0.28);
  const accentHover = mixHex(accent, text, 0.16);
  const accentSoft = mixHex(background, accent, 0.09);

  // Detect luminance to pick readable text color on top of accent fills
  const [ar, ag, ab] = hexToRgbTriplet(accent).split(' ').map(Number);
  const luminance = (0.299 * ar + 0.587 * ag + 0.114 * ab) / 255;
  const accentContrast = luminance > 0.62 ? text : '#FAF9F6';

  root.style.setProperty('--color-surface', surface);
  root.style.setProperty('--color-surface-elevated', surfaceElevated);
  root.style.setProperty('--color-border', border);
  root.style.setProperty('--color-border-strong', borderStrong);
  root.style.setProperty('--color-accent-hover', accentHover);
  root.style.setProperty('--color-accent-soft', accentSoft);
  root.style.setProperty('--color-accent-contrast', accentContrast);

  // Update browser UI theme color meta tag
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', background);

  return nextTheme;
}

/**
 * Retrieve resolved hex colors for WebGL/Three.js scenes so 3D graphics stay
 * synchronized with CSS variables at runtime.
 */
export function getActiveColors() {
  if (typeof window === 'undefined') {
    return {
      ...theme.colors,
      border: mixHex(theme.colors.background, theme.colors.text, 0.18),
      surface: mixHex(theme.colors.background, theme.colors.text, 0.05),
    };
  }
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
  return {
    background: read('--color-bg', theme.colors.background),
    text: read('--color-text', theme.colors.text),
    secondary: read('--color-secondary', theme.colors.secondary),
    accent: read('--color-accent', theme.colors.accent),
    border: read('--color-border-strong', mixHex(theme.colors.background, theme.colors.text, 0.25)),
    surface: read('--color-surface-elevated', theme.colors.background),
  };
}
