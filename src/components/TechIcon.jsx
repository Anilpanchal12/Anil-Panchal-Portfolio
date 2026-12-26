import { Code2 } from 'lucide-react';
import { resolveTechnologyIcon } from '../config/technologyIcons';
import { useTheme } from '../hooks/useTheme';

const SIZE_MAP = {
  sm: {
    wrapper: 'w-14 gap-1.5',
    box: 'h-9 w-9 p-1.5 rounded-lg',
    icon: 'h-5 w-5',
    label: 'text-[10px] leading-tight',
  },
  md: {
    wrapper: 'w-[5.25rem] gap-1.5',
    box: 'h-11 w-11 p-2 rounded-xl',
    icon: 'h-6 w-6',
    label: 'text-[10.5px] leading-tight',
  },
  lg: {
    wrapper: 'w-24 gap-2',
    box: 'h-12 w-12 p-2 rounded-xl sm:h-14 sm:w-14 sm:p-2.5',
    icon: 'h-7 w-7 sm:h-8 sm:w-8',
    label: 'text-[11px] leading-snug',
  },
};

/**
 * Reusable accessible local technology item with a consistent vertical layout:
 * official logo on top, full technology name centered underneath.
 * Preserves authentic brand colors and renders dark monochrome logos on a subtle
 * light backing in Dark Mode (zero distorting CSS filters).
 */
export default function TechIcon({
  name,
  subtitle = '',
  size = 'md',
  className = '',
}) {
  const { src, needsLightBacking } = resolveTechnologyIcon(name);
  const { isDark } = useTheme();
  const dims = SIZE_MAP[size] || SIZE_MAP.md;
  const accessibleText = subtitle ? `${name} · ${subtitle}` : name;

  return (
    <figure
      tabIndex={subtitle ? 0 : undefined}
      title={subtitle ? accessibleText : name}
      aria-label={accessibleText}
      className={`group/tech relative m-0 inline-flex shrink-0 flex-col items-center text-center focus-visible:outline-none ${dims.wrapper} ${className}`}
    >
      <span
        style={
          isDark && needsLightBacking
            ? { backgroundColor: '#F3F5F7', borderColor: '#AEBCCB' }
            : undefined
        }
        className={`flex items-center justify-center border border-line bg-paper transition-all duration-200 group-hover/tech:-translate-y-0.5 group-hover/tech:border-signal/65 group-hover/tech:shadow-sm group-focus-visible/tech:border-signal group-focus-visible/tech:ring-2 group-focus-visible/tech:ring-signal/35 ${dims.box}`}
      >
        {src ? (
          <img
            src={src}
            alt=""
            aria-hidden="true"
            width="32"
            height="32"
            decoding="async"
            draggable="false"
            className={`${dims.icon} select-none object-contain transition-transform duration-200 group-hover/tech:scale-110`}
          />
        ) : (
          <Code2
            aria-hidden="true"
            className={`${dims.icon} text-signal`}
            strokeWidth={1.9}
          />
        )}
      </span>

      <figcaption
        className={`w-full break-words font-mono font-medium text-ink transition-colors duration-200 group-hover/tech:text-signal ${dims.label}`}
      >
        {name}
      </figcaption>

      {/* Optional tooltip solely for extra metadata (e.g. proficiency level) */}
      {subtitle && (
        <span
          role="tooltip"
          className="pointer-events-none invisible absolute -top-2 left-1/2 z-30 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-line-strong bg-ink px-2 py-0.5 font-mono text-[10px] font-medium text-paper opacity-0 shadow-studio transition-all duration-150 group-hover/tech:visible group-hover/tech:opacity-100 group-focus-visible/tech:visible group-focus-visible/tech:opacity-100"
        >
          {subtitle}
        </span>
      )}
    </figure>
  );
}
