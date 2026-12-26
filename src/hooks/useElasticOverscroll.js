import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Restrained vertical elastic overscroll feedback applied ONLY when the user
 * pushes past the very top or bottom scroll boundary via wheel.
 * Never intercepts normal scrolling, respects prefers-reduced-motion, and
 * springs smoothly back to zero immediately.
 */
export function useElasticOverscroll(containerRef) {
  const reducedMotion = useReducedMotion();
  const offsetRef = useRef(0);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    const el = containerRef?.current;
    if (!el || reducedMotion || typeof window === 'undefined') return undefined;

    const springBack = () => {
      offsetRef.current = 0;
      el.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'translate3d(0, 0, 0)';
      window.setTimeout(() => {
        if (el) {
          el.style.transition = '';
          el.style.transform = '';
        }
      }, 440);
    };

    const onWheel = (e) => {
      const atTop = window.scrollY <= 0 && e.deltaY < 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = maxScroll > 0 && window.scrollY >= maxScroll - 1 && e.deltaY > 0;

      if (!atTop && !atBottom) {
        if (offsetRef.current !== 0) springBack();
        return;
      }

      const next = Math.max(-22, Math.min(22, offsetRef.current - e.deltaY * 0.08));
      offsetRef.current = next;
      el.style.transition = 'transform 80ms ease-out';
      el.style.transform = `translate3d(0, ${next.toFixed(1)}px, 0)`;

      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(springBack, 110);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      if (el) {
        el.style.transition = '';
        el.style.transform = '';
      }
    };
  }, [containerRef, reducedMotion]);
}
