/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Dynamic CSS-variable color tokens from src/config/theme.js
        paper: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
        'paper-alt': 'rgb(var(--color-bg-alt-rgb) / <alpha-value>)',
        ink: 'rgb(var(--color-text-rgb) / <alpha-value>)',
        stone: 'rgb(var(--color-secondary-rgb) / <alpha-value>)',
        muted: 'var(--color-muted)',
        signal: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        cobalt: 'rgb(var(--color-accent-2-rgb) / <alpha-value>)',
        surface: 'var(--color-surface)',
        'surface-elevated': 'var(--color-surface-elevated)',
        line: 'var(--color-border)',
        'line-strong': 'var(--color-border-strong)',
        'accent-hover': 'var(--color-accent-hover)',
        'accent-soft': 'var(--color-accent-soft)',
        'accent-2-soft': 'var(--color-accent-2-soft)',
        'accent-contrast': 'var(--color-accent-contrast)',
        success: 'rgb(var(--color-success-rgb) / <alpha-value>)',
        'success-soft': 'var(--color-success-soft)',
        danger: 'rgb(var(--color-error-rgb) / <alpha-value>)',
        'danger-soft': 'var(--color-error-soft)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'DM Sans', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        studio: '0 10px 30px -18px rgb(var(--color-text-rgb) / 0.14)',
        'studio-hover': '0 22px 48px -20px rgb(var(--color-text-rgb) / 0.18)',
        accent: '0 12px 32px -12px rgb(var(--color-accent-rgb) / 0.35)',
      },
    },
  },
  plugins: [],
};
