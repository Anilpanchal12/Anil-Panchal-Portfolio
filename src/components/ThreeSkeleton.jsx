import { useProgress } from '@react-three/drei';

/**
 * Rounded studio skeleton placeholder matching each 3D visual's silhouette.
 * Uses real GLB/texture loading percentages via drei's `useProgress()`.
 */
export default function ThreeSkeleton({
  label = 'Loading 3D view',
  variant = 'neural',
  transparent = false,
}) {
  const { active, progress } = useProgress();
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const showMeter = active && clamped > 0 && clamped < 100;

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 ${
        transparent ? 'bg-transparent' : 'rounded-2xl bg-paper-alt theme-surface'
      }`}
      role="status"
      aria-live="polite"
      aria-label={`${label}${showMeter ? `, ${clamped}% loaded` : ''}`}
    >
      {variant === 'laptop' ? (
        <div className="flex flex-col items-center gap-2.5" aria-hidden="true">
          <div className="skeleton-block h-28 w-44 rounded-lg border border-line sm:h-36 sm:w-56" />
          <div className="skeleton-block h-4 w-56 rounded-md border border-line sm:w-72" />
        </div>
      ) : variant === 'developer' ? (
        <div className="flex items-end gap-4" aria-hidden="true">
          <div className="flex flex-col items-center gap-2">
            <div className="skeleton-block h-11 w-11 rounded-full border border-line" />
            <div className="skeleton-block h-20 w-16 rounded-2xl border border-line" />
          </div>
          <div className="flex flex-col items-end gap-1.5 pb-1">
            <div className="skeleton-block h-11 w-16 rounded-md border border-line" />
            <div className="skeleton-block h-3 w-24 rounded border border-line" />
            <div className="skeleton-block h-14 w-2 rounded border border-line" />
          </div>
        </div>
      ) : (
        <div className="relative flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44" aria-hidden="true">
          <div className="skeleton-block h-40 w-40 rounded-full border border-line opacity-60 sm:h-44 sm:w-44" />
          <div className="skeleton-block absolute h-20 w-20 rounded-full border border-line" />
        </div>
      )}

      <div className="mt-6 flex w-full max-w-[200px] flex-col items-center gap-2">
        <span className="font-mono text-[11px] font-medium text-stone">
          {showMeter ? `${label} · ${clamped}%` : label}
        </span>
        {showMeter && (
          <div
            className="h-1 w-full overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-valuenow={clamped}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-signal to-cobalt transition-[width] duration-200"
              style={{ width: `${clamped}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
