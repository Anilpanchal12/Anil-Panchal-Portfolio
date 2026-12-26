import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const RING_SIZE = 16;
const STROKE = 2;
const RADIUS = (RING_SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * Hold-to-Confirm button with crisp SVG circular progress ring.
 * Reserved strictly for destructive resets (clearing form drafts / stacks).
 * Cancels immediately on pointer release, leave, cancel, blur, or Escape.
 */
export default function HoldToConfirmButton({
  onConfirm,
  duration = 850,
  children,
  holdLabel = 'Keep holding...',
  confirmedLabel = 'Cleared',
  disabled = false,
  className = '',
  ariaLabel,
}) {
  const reducedMotion = useReducedMotion();
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const confirmTimerRef = useRef(null);
  const startRef = useRef(0);
  const lockedRef = useRef(false);

  const cancelHold = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
    lockedRef.current = false;
  }, []);

  const triggerConfirm = useCallback(() => {
    setHolding(false);
    setProgress(0);
    setConfirmed(true);
    onConfirm?.();
    if (confirmTimerRef.current) window.clearTimeout(confirmTimerRef.current);
    confirmTimerRef.current = window.setTimeout(() => setConfirmed(false), 1200);
  }, [onConfirm]);

  const step = useCallback(
    (now) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / duration);
      setProgress(pct);
      if (pct >= 1) {
        if (!lockedRef.current) {
          lockedRef.current = true;
          triggerConfirm();
        }
        return;
      }
      rafRef.current = window.requestAnimationFrame(step);
    },
    [duration, triggerConfirm]
  );

  const beginHold = useCallback(
    (e) => {
      if (disabled) return;
      if (e?.button !== undefined && e.button !== 0) return;
      if (reducedMotion) {
        triggerConfirm();
        return;
      }
      lockedRef.current = false;
      setHolding(true);
      startRef.current = performance.now();
      rafRef.current = window.requestAnimationFrame(step);
    },
    [disabled, reducedMotion, triggerConfirm, step]
  );

  useEffect(() => {
    return () => {
      cancelHold();
      if (confirmTimerRef.current) window.clearTimeout(confirmTimerRef.current);
    };
  }, [cancelHold]);

  const handleKeyDown = (e) => {
    if (disabled || e.repeat) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      beginHold();
    } else if (e.key === 'Escape') {
      cancelHold();
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === 'Enter' || e.key === ' ') cancelHold();
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={beginHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={cancelHold}
      aria-label={ariaLabel}
      className={`relative inline-flex select-none items-center gap-2 overflow-hidden rounded-lg border border-line-strong bg-surface px-3.5 py-2 font-mono text-[11px] font-medium text-stone transition-colors hover:border-danger hover:text-danger disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
    >
      {/* Subtle background fill */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 bg-danger-soft transition-none"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />

      {/* Circular progress ring */}
      <svg
        width={RING_SIZE}
        height={RING_SIZE}
        viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
        className={`relative z-10 -rotate-90 shrink-0 ${holding || confirmed ? 'opacity-100' : 'opacity-70'}`}
        aria-hidden="true"
      >
        <circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--color-border-strong)"
          strokeWidth={STROKE}
        />
        <circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={confirmed ? 'var(--color-success)' : 'var(--color-error)'}
          strokeWidth={STROKE}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>

      <span className="relative z-10 inline-flex items-center gap-1.5">
        {confirmed ? confirmedLabel : holding ? holdLabel : children}
      </span>
    </button>
  );
}
