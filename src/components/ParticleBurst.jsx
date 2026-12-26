import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Lightweight, ephemeral particle burst hook for meaningful action feedback
 * (email copied, form submitted, item shortlisted, CTA clicked).
 * Zero WebGL overhead, zero continuous RAF loops, respects prefers-reduced-motion.
 */
export function useParticleBurst() {
  const reducedMotion = useReducedMotion();
  const [bursts, setBursts] = useState([]);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  const triggerBurst = useCallback(
    (eventOrCoords, count = 10) => {
      if (reducedMotion || typeof window === 'undefined') return;
      // Simplify on very small/low-memory devices
      const lowMem = navigator.deviceMemory && navigator.deviceMemory <= 2;
      const sparkCount = lowMem ? Math.min(6, count) : count;

      let x = window.innerWidth / 2;
      let y = window.innerHeight / 2;
      if (eventOrCoords?.currentTarget?.getBoundingClientRect) {
        const rect = eventOrCoords.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (typeof eventOrCoords?.clientX === 'number') {
        x = eventOrCoords.clientX;
        y = eventOrCoords.clientY;
      } else if (typeof eventOrCoords?.x === 'number') {
        x = eventOrCoords.x;
        y = eventOrCoords.y;
      }

      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const sparks = Array.from({ length: sparkCount }, (_, i) => {
        const angle = (i / sparkCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
        const dist = 28 + Math.random() * 44;
        return {
          tx: `${(Math.cos(angle) * dist).toFixed(1)}px`,
          ty: `${(Math.sin(angle) * dist).toFixed(1)}px`,
          rot: `${Math.round((Math.random() - 0.5) * 180)}deg`,
          size: i % 3 === 0 ? 5 : 4,
          accent: i % 2 === 0,
        };
      });

      setBursts((prev) => [...prev.slice(-3), { id, x, y, sparks }]);

      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 680);
      timersRef.current.push(timer);
    },
    [reducedMotion]
  );

  return { bursts, triggerBurst };
}

export function ParticleBurstLayer({ bursts }) {
  if (!bursts || bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {bursts.map((burst) => (
        <div
          key={burst.id}
          style={{ left: burst.x, top: burst.y }}
          className="fixed h-0 w-0"
        >
          {burst.sparks.map((spark, idx) => (
            <span
              key={idx}
              className={`particle-spark absolute left-0 top-0 block rounded-full ${
                spark.accent ? 'bg-signal' : 'bg-cobalt'
              }`}
              style={{
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                '--tx': spark.tx,
                '--ty': spark.ty,
                '--rot': spark.rot,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
