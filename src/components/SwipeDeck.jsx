import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SWIPE_THRESHOLD = 60;

/**
 * Touch-friendly Swipe Deck with finger-following drag, directional commit
 * action labels (`← Prev` / `Next →`), elastic boundary damping, Prev/Next
 * desktop controls, ArrowLeft/ArrowRight keyboard support, and progress meter.
 */
export default function SwipeDeck({
  items = [],
  renderItem,
  label = 'Items carousel',
  getKey = (item, idx) => item?.id || idx,
}) {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(null);

  const count = items.length;

  useEffect(() => {
    if (index >= count && count > 0) setIndex(count - 1);
  }, [count, index]);

  const goTo = useCallback(
    (next) => {
      if (count <= 0) return;
      setIndex(Math.max(0, Math.min(count - 1, next)));
    },
    [count]
  );

  const handlePointerDown = (e) => {
    if (e.target.closest('button, a, input, textarea')) return;
    startXRef.current = e.clientX;
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragging || startXRef.current === null) return;
    const rawDelta = e.clientX - startXRef.current;
    const atStartEdge = index === 0 && rawDelta > 0;
    const atEndEdge = index === count - 1 && rawDelta < 0;
    const damped = atStartEdge || atEndEdge ? rawDelta * 0.24 : rawDelta * 0.78;
    setDragOffset(reducedMotion ? 0 : damped);
  };

  const handlePointerEnd = (e) => {
    if (!dragging || startXRef.current === null) return;
    const rawDelta = e.clientX - startXRef.current;
    setDragging(false);
    startXRef.current = null;
    setDragOffset(0);

    if (Math.abs(rawDelta) >= SWIPE_THRESHOLD) {
      if (rawDelta < 0 && index < count - 1) goTo(index + 1);
      else if (rawDelta > 0 && index > 0) goTo(index - 1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  if (count === 0) return null;
  const pct = count === 1 ? 100 : ((index + 1) / count) * 100;
  const actionLabel =
    dragOffset <= -24 && index < count - 1
      ? dragOffset <= -SWIPE_THRESHOLD * 0.78
        ? 'Release for Next →'
        : 'Next →'
      : dragOffset >= 24 && index > 0
        ? dragOffset >= SWIPE_THRESHOLD * 0.78
          ? '← Release for Prev'
          : '← Prev'
        : '';

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="focus:outline-none"
    >
      {/* Controls & Progress */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-signal">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-mono text-xs font-medium text-stone">
            / {String(count).padStart(2, '0')}
          </span>
          <div
            className="h-1 w-28 overflow-hidden rounded-full bg-line sm:w-40"
            role="progressbar"
            aria-valuenow={index + 1}
            aria-valuemin={1}
            aria-valuemax={count}
            aria-label="Slide position"
          >
            <div
              className="h-full rounded-full bg-signal transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[11px] text-stone sm:inline">
            Swipe or arrow keys
          </span>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink transition hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index >= count - 1}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink transition hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Swipeable Track with Dynamic Directional Action Pill */}
      <div
        className="swipe-track relative overflow-hidden"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
      >
        {actionLabel && (
          <div
            aria-live="polite"
            className={`pointer-events-none absolute top-4 z-20 rounded-full border border-signal bg-surface px-3 py-1 font-mono text-[11px] font-medium text-signal shadow-studio ${
              dragOffset < 0 ? 'right-4' : 'left-4'
            }`}
          >
            {actionLabel}
          </div>
        )}

        <div
          className="flex"
          style={{
            transform: `translate3d(calc(${-index * 100}% + ${dragOffset.toFixed(1)}px), 0, 0)`,
            transition: dragging ? 'none' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {items.map((item, idx) => (
            <div key={getKey(item, idx)} className="w-full shrink-0 px-0.5">
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
