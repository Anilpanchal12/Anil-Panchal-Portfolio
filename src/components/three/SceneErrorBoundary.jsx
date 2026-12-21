import React from 'react';
import { useThemeColors } from '../../hooks/useThemeColors';

export function EditorialFallbackVisual() {
  const colors = useThemeColors();

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: colors.background }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 380 380"
        className="h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96"
        fill="none"
      >
        {/* Architectural grid lines */}
        <line x1="40" y1="190" x2="340" y2="190" stroke={colors.border} strokeWidth="1" strokeDasharray="4 4" />
        <line x1="190" y1="40" x2="190" y2="340" stroke={colors.border} strokeWidth="1" strokeDasharray="4 4" />
        {/* Orbital rings */}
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
        {/* Layered geometric data plates */}
        <polygon points="190,82 284,136 190,190 96,136" fill={colors.surface} stroke={colors.text} strokeWidth="1.2" />
        <polygon points="190,136 284,190 190,244 96,190" fill="none" stroke={colors.secondary} strokeWidth="1" />
        <polygon points="190,190 284,244 190,298 96,244" fill={colors.surface} stroke={colors.text} strokeWidth="1.2" />
        {/* Vertical data spine */}
        <line x1="190" y1="68" x2="190" y2="312" stroke={colors.text} strokeWidth="1" strokeOpacity="0.35" />
        {/* Signal accent focal nodes */}
        <circle cx="190" cy="190" r="14" fill={colors.accent} />
        <circle cx="284" cy="136" r="5" fill={colors.accent} />
        <circle cx="96" cy="244" r="4.5" fill={colors.text} />
        <circle cx="190" cy="82" r="4" fill={colors.text} />
        <circle cx="190" cy="298" r="4" fill={colors.secondary} />
      </svg>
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
    // Gracefully show static editorial diagram
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <EditorialFallbackVisual />;
    }
    return this.props.children;
  }
}
