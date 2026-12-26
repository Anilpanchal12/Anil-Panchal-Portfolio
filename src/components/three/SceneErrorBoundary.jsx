import React from 'react';
import { useThemeColors } from '../../hooks/useThemeColors';

export function EditorialFallbackVisual({ variant = 'neural', transparent = false }) {
  const colors = useThemeColors();

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${
        transparent ? 'bg-transparent' : 'theme-surface'
      }`}
      style={transparent ? undefined : { backgroundColor: colors.surfaceElevated }}
      aria-hidden="true"
    >
      {variant === 'developer' ? (
        <svg viewBox="0 0 280 260" className="h-48 w-52 sm:h-56 sm:w-60" fill="none">
          {/* Minimalist pedestal */}
          <ellipse cx="140" cy="218" rx="92" ry="14" fill={colors.backgroundAlt} stroke={colors.border} strokeWidth="1.2" />
          {/* Desk */}
          <rect x="128" y="138" width="96" height="8" rx="2" fill={colors.surface} stroke={colors.text} strokeWidth="1.3" />
          <line x1="142" y1="146" x2="142" y2="212" stroke={colors.text} strokeWidth="1.4" />
          <line x1="210" y1="146" x2="210" y2="212" stroke={colors.text} strokeWidth="1.4" />
          {/* Laptop on desk */}
          <line x1="150" y1="138" x2="188" y2="138" stroke={colors.text} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="186" y1="138" x2="196" y2="108" stroke={colors.accent} strokeWidth="2.8" strokeLinecap="round" />
          {/* Seated developer silhouette */}
          <circle cx="96" cy="86" r="16" fill={colors.surface} stroke={colors.text} strokeWidth="1.5" />
          <path d="M76 146 C76 116 114 114 120 132 L152 134" stroke={colors.accent} strokeWidth="10" strokeLinecap="round" />
          <path d="M84 150 L118 150 L126 206" stroke={colors.text} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="66" y1="120" x2="66" y2="164" stroke={colors.secondary} strokeWidth="3" strokeLinecap="round" />
          <line x1="66" y1="164" x2="102" y2="164" stroke={colors.secondary} strokeWidth="3" strokeLinecap="round" />
          <line x1="84" y1="164" x2="84" y2="212" stroke={colors.secondary} strokeWidth="2.4" />
        </svg>
      ) : variant === 'laptop' ? (
        <svg viewBox="0 0 300 220" className="h-44 w-56 sm:h-52 sm:w-64" fill="none">
          {/* Screen lid */}
          <rect
            x="62"
            y="36"
            width="176"
            height="112"
            rx="4"
            fill={colors.surface}
            stroke={colors.text}
            strokeWidth="1.5"
          />
          {/* Inner bezel */}
          <rect
            x="70"
            y="44"
            width="160"
            height="96"
            fill={colors.background}
            stroke={colors.border}
            strokeWidth="1"
          />
          {/* Minimal symbolic analytics chart */}
          <path
            d="M84 118 L112 96 L138 106 L168 74 L212 58"
            stroke={colors.accent}
            strokeWidth="2"
          />
          <circle cx="168" cy="74" r="3" fill={colors.accent} />
          <circle cx="212" cy="58" r="3" fill={colors.accent} />
          <line x1="84" y1="126" x2="214" y2="126" stroke={colors.border} strokeWidth="1" />
          {/* Keyboard base */}
          <polygon
            points="36,154 264,154 248,176 52,176"
            fill={colors.surface}
            stroke={colors.text}
            strokeWidth="1.5"
          />
          <line x1="126" y1="164" x2="174" y2="164" stroke={colors.secondary} strokeWidth="1.2" />
        </svg>
      ) : (
        <svg viewBox="0 0 280 280" className="h-48 w-48 sm:h-56 sm:w-56" fill="none">
          <ellipse
            cx="140"
            cy="140"
            rx="102"
            ry="40"
            transform="rotate(-24 140 140)"
            stroke={colors.accent}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <ellipse
            cx="140"
            cy="140"
            rx="94"
            ry="46"
            transform="rotate(36 140 140)"
            stroke={colors.accentSecondary || colors.secondary}
            strokeOpacity="0.42"
            strokeWidth="1.1"
            strokeDasharray="5 4"
          />
          <line x1="140" y1="140" x2="72" y2="96" stroke={colors.secondary} strokeOpacity="0.45" />
          <line x1="140" y1="140" x2="208" y2="104" stroke={colors.secondary} strokeOpacity="0.45" />
          <line x1="140" y1="140" x2="94" y2="204" stroke={colors.secondary} strokeOpacity="0.45" />
          <line x1="140" y1="140" x2="196" y2="196" stroke={colors.secondary} strokeOpacity="0.45" />
          <polygon points="140,104 170,122 170,158 140,176 110,158 110,122" fill={colors.surface} stroke={colors.accent} strokeWidth="1.4" />
          <circle cx="140" cy="140" r="12" fill={colors.accent} />
          <circle cx="72" cy="96" r="5" fill={colors.accent} />
          <circle cx="208" cy="104" r="5" fill={colors.accentSecondary || colors.secondary} />
          <circle cx="94" cy="204" r="4.5" fill={colors.accentSecondary || colors.secondary} />
          <circle cx="196" cy="196" r="4.5" fill={colors.text} />
        </svg>
      )}
    </div>
  );
}

export class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully show static theme-aware editorial SVG
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <EditorialFallbackVisual variant={this.props.variant} />;
    }
    return this.props.children;
  }
}
