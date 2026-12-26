import { useProgress } from '@react-three/drei';

/**
 * Rounded studio skeleton placeholder matching each 3D visual's silhouette.
 * Uses real GLB/texture loading percentages via drei's `useProgress()`.
 */
export default function ThreeSkeleton({ label = 'Loading 3D view', variant = 'sphere' }) {
  const { active, progress } = useProgress();
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const showMeter = active && clamped > 0 && clamped < 100;

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-paper-alt p-6 theme-surface"
      role="status"
      aria-live="polite"
      aria-label={`${label}${showMeter ? `, ${clamped}% loaded` : ''}`}
    >
      {variant === 'laptop' ? (
        <div className="flex flex-col items-center gap-2.5" aria-hidden="true">
          <div className="skeleton-block h-28 w-44 rounded-lg border border-line sm:h-36 sm:w-56" />
          <div className="skeleton-block h-4 w-56 rounded-md border border-line sm:w-72" />
        </div>
      ) : variant === 'cube' ? (
        <div className="grid grid-cols-3 gap-2" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div
              key={idx}
              className="skeleton-block h-9 w-9 rounded-lg border border-line sm:h-11 sm:w-11"
            />
          ))}
        </div>
      ) : (
        <div
          className="skeleton-block h-40 w-40 rounded-full border border-line sm:h-48 sm:w-48"
          aria-hidden="true"
        />
      )}

      <div className="mt-6 flex w-full max-w-[200px] flex-col items-center gap-2">
        <span className="font-mono text-[11px] text-muted">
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
