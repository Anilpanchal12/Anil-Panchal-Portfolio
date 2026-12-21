import React from 'react';
import { useThemeColors } from '../../hooks/useThemeColors';

export function EditorialFallbackVisual({ variant = 'sphere' }) {
  const colors = useThemeColors();

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden theme-surface"
      style={{ backgroundColor: colors.surfaceElevated }}
      aria-hidden="true"
    >
      {variant === 'cube' ? (
        <svg viewBox="0 0 260 260" className="h-44 w-44 sm:h-52 sm:w-52" fill="none">
          <polygon
            points="130,36 212,84 212,176 130,224 48,176 48,84"
            fill={colors.surface}
            stroke={colors.text}
            strokeWidth="1.2"
          />
          <polyline points="48,84 130,132 212,84" stroke={colors.text} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="130" y1="132" x2="130" y2="224" stroke={colors.text} strokeWidth="1" strokeOpacity="0.6" />
          <polygon points="130,84 170,108 130,132 90,108" fill={colors.accent} fillOpacity="0.9" />
          <circle cx="212" cy="84" r="4" fill={colors.accent} />
          <circle cx="48" cy="176" r="3.5" fill={colors.text} />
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
      ) : variant === 'crystal' ? (
        <svg viewBox="0 0 260 260" className="h-44 w-44 sm:h-52 sm:w-52" fill="none">
          <polygon
            points="130,28 202,118 130,232 58,118"
            fill={colors.surface}
            stroke={colors.text}
            strokeWidth="1.2"
          />
          <polyline points="58,118 130,142 202,118" stroke={colors.secondary} strokeWidth="1" />
          <line x1="130" y1="28" x2="130" y2="232" stroke={colors.text} strokeWidth="0.9" strokeOpacity="0.45" />
          <circle cx="130" cy="126" r="14" fill={colors.accent} />
          <ellipse
            cx="130"
            cy="126"
            rx="94"
            ry="32"
            transform="rotate(-22 130 126)"
            stroke={colors.secondary}
            strokeDasharray="4 4"
            strokeWidth="1"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 380 380" className="h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96" fill="none">
          <line x1="40" y1="190" x2="340" y2="190" stroke={colors.border} strokeWidth="1" strokeDasharray="4 4" />
          <line x1="190" y1="40" x2="190" y2="340" stroke={colors.border} strokeWidth="1" strokeDasharray="4 4" />
          <ellipse
            cx="190"
            cy="190"
            rx="132"
            ry="52"
            transform="rotate(-24 190 190)"
            stroke={colors.text}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <ellipse
            cx="190"
            cy="190"
            rx="116"
            ry="68"
            transform="rotate(32 190 190)"
            stroke={colors.secondary}
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <polygon points="190,82 284,136 190,190 96,136" fill={colors.surface} stroke={colors.text} strokeWidth="1.2" />
          <polygon points="190,136 284,190 190,244 96,190" fill="none" stroke={colors.secondary} strokeWidth="1" />
          <polygon points="190,190 284,244 190,298 96,244" fill={colors.surface} stroke={colors.text} strokeWidth="1.2" />
          <circle cx="190" cy="190" r="14" fill={colors.accent} />
          <circle cx="284" cy="136" r="5" fill={colors.accent} />
          <circle cx="96" cy="244" r="4.5" fill={colors.text} />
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
