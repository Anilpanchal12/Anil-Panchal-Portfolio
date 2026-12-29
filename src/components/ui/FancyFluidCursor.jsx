import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function hexToRgb(hex) {
  const clean = String(hex || '#000000').replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.slice(0, 6);
  const n = parseInt(full, 16);
  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255,
  };
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

const safeNumber = (value, fallback = 0) => (Number.isFinite(value) ? value : fallback);

const clamp01 = (value) => Math.max(0, Math.min(1, safeNumber(value, 0)));

function lerpRgb(c1, c2, t) {
  return {
    r: Math.round(lerp(c1.r, c2.r, t)),
    g: Math.round(lerp(c1.g, c2.g, t)),
    b: Math.round(lerp(c1.b, c2.b, t)),
  };
}

function detectTouchOnlyDevice() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const primaryCoarse = window.matchMedia('(pointer: coarse)').matches;
  const anyFine = window.matchMedia('(any-pointer: fine)').matches;
  const noHover = window.matchMedia('(hover: none)').matches;
  // Disable only on pure touch devices (phones/tablets with no fine pointer/mouse).
  // Hybrid touchscreen laptops still report any-pointer: fine and remain enabled.
  return primaryCoarse && noHover && !anyFine;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"], [contenteditable="true"]';

const MAX_TRAIL_POINTS = 28;
const MAX_WISPS = 120;
const MAX_RIPPLES = 8;

/**
 * Theme-aware fluid cursor overlay built on HTML5 2D Canvas.
 * - Avoids adding a 5th WebGL context alongside the Hero wave and 3 Three.js scenes.
 * - Layers a tapered silky liquid ribbon, drifting curl-velocity ink wisps,
 *   soft click ripples, and a crisp tracking aura ring around the native cursor.
 * - Automatically adapts to Mineral Light (#FFFFFF + chrome wave) and Deep Slate
 *   Dark (#000000 + graphite wave) via ThemeContext palette tokens.
 * - Strictly pointer-events: none; preserves native cursor, forms, modals,
 *   links, and 3D OrbitControls interactions.
 * - Disabled on touch-only devices and when prefers-reduced-motion is enabled.
 * - Stops its animation loop automatically when idle or when the tab is hidden.
 */
export default function FancyFluidCursor({ className = '' }) {
  const { isDark, colors } = useTheme();
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const [enabled, setEnabled] = useState(() => !detectTouchOnlyDevice());

  const themeRef = useRef({
    isDark,
    accent: hexToRgb(colors.accent),
    accent2: hexToRgb(colors.accentSecondary),
    text: hexToRgb(colors.text),
  });

  useEffect(() => {
    themeRef.current = {
      isDark,
      accent: hexToRgb(colors.accent),
      accent2: hexToRgb(colors.accentSecondary),
      text: hexToRgb(colors.text),
    };
  }, [isDark, colors.accent, colors.accentSecondary, colors.text]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mqPointer = window.matchMedia('(pointer: coarse)');
    const mqAnyFine = window.matchMedia('(any-pointer: fine)');
    const mqHover = window.matchMedia('(hover: none)');

    const sync = () => setEnabled(!detectTouchOnlyDevice());
    sync();

    const listeners = [mqPointer, mqAnyFine, mqHover];
    listeners.forEach((mq) => {
      if (mq.addEventListener) mq.addEventListener('change', sync);
      else mq.addListener(sync);
    });

    return () => {
      listeners.forEach((mq) => {
        if (mq.removeEventListener) mq.removeEventListener('change', sync);
        else mq.removeListener(sync);
      });
    };
  }, []);

  useEffect(() => {
    if (!enabled || reducedMotion || !canvasRef.current) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTs = null;
    let hidden = document.hidden;

    const pointer = {
      x: -200,
      y: -200,
      smoothX: -200,
      smoothY: -200,
      active: false,
      hoveringInteractive: false,
      inTextField: false,
      colorPhase: 0,
    };

    const trail = [];
    const wisps = [];
    const ripples = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const nextFluidColor = (phaseStep = 0.055) => {
      pointer.colorPhase += phaseStep;
      const blend = 0.5 + 0.5 * Math.sin(pointer.colorPhase);
      const { accent, accent2 } = themeRef.current;
      return lerpRgb(accent, accent2, blend);
    };

    const spawnWisp = (x, y, vx, vy, radiusScale = 1, alphaScale = 1) => {
      const sx = safeNumber(x, -200);
      const sy = safeNumber(y, -200);
      const svx = safeNumber(vx, 0);
      const svy = safeNumber(vy, 0);
      const speed = Math.hypot(svx, svy);
      const speedFactor = clamp01(speed / 24);

      const perpX = speed > 0.05 ? -svy / speed : Math.cos(pointer.colorPhase * 2.3);
      const perpY = speed > 0.05 ? svx / speed : Math.sin(pointer.colorPhase * 2.3);
      const swirl = (Math.random() - 0.5) * 2.1;

      const rgb = nextFluidColor(0.05 + speedFactor * 0.035);
      const baseRadius = Math.max(1, (24 + speedFactor * 34) * safeNumber(radiusScale, 1));

      wisps.push({
        x: sx,
        y: sy,
        vx: svx * 0.16 + perpX * swirl,
        vy: svy * 0.16 + perpY * swirl,
        radius: baseRadius,
        maxRadius: baseRadius * (1.7 + speedFactor * 0.65),
        life: 1,
        decay: 0.017 + (1 - speedFactor) * 0.006 + Math.random() * 0.005,
        alpha: (0.24 + speedFactor * 0.16) * safeNumber(alphaScale, 1),
        rgb,
        angle: speed > 0.05 ? Math.atan2(svy, svx) : pointer.colorPhase,
        stretch: Math.max(1, 1 + speedFactor * 0.65),
      });

      if (wisps.length > MAX_WISPS) {
        wisps.splice(0, wisps.length - MAX_WISPS);
      }
    };

    const drawFrame = (now) => {
      if (width <= 0 || height <= 0) {
        rafId = 0;
        return;
      }

      // Anchor first frame timestamp to rAF's own clock so (now - lastTs) is never negative
      const safeNow = safeNumber(now, lastTs ?? 0);
      const rawDt = lastTs === null ? 1 : (safeNow - lastTs) / 16.6667;
      const dt = Math.max(0, Math.min(safeNumber(rawDt, 1), 2.5));
      lastTs = safeNow;

      ctx.clearRect(0, 0, width, height);

      const { isDark: dark, accent, text } = themeRef.current;

      if (pointer.active) {
        const follow = clamp01(1 - Math.pow(1 - 0.28, dt));
        pointer.smoothX = safeNumber(
          pointer.smoothX + (pointer.x - pointer.smoothX) * follow,
          pointer.x
        );
        pointer.smoothY = safeNumber(
          pointer.smoothY + (pointer.y - pointer.smoothY) * follow,
          pointer.y
        );
      }

      // 1. Update & render soft fluid smoke/ink wisps
      for (let i = wisps.length - 1; i >= 0; i -= 1) {
        const w = wisps[i];
        w.life = clamp01(w.life - safeNumber(w.decay, 0.02) * dt);
        if (w.life <= 0.01) {
          wisps.splice(i, 1);
          continue;
        }

        const drag = Math.pow(0.935, dt);
        w.vx = safeNumber(w.vx * drag, 0);
        w.vy = safeNumber(w.vy * drag, 0);
        w.x = safeNumber(w.x + w.vx * dt, pointer.x);
        w.y = safeNumber(w.y + w.vy * dt, pointer.y);

        // Clamp progress to [0, 1] before fractional exponentiation so Math.pow never returns NaN
        const progress = clamp01(1 - w.life);
        const currentRadius = Math.max(
          0.5,
          safeNumber(lerp(w.radius, w.maxRadius, Math.pow(progress, 0.72)), w.radius)
        );
        const modeGain = dark ? 1.15 : 0.92;
        const easedAlpha = Math.max(
          0,
          Math.min(0.42, safeNumber(w.alpha * Math.pow(w.life, 1.35) * modeGain, 0))
        );

        ctx.save();
        ctx.translate(w.x, w.y);
        ctx.rotate(safeNumber(w.angle, 0));
        ctx.scale(Math.max(1, safeNumber(w.stretch, 1)), 1);

        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, currentRadius);
        grad.addColorStop(0, `rgba(${w.rgb.r}, ${w.rgb.g}, ${w.rgb.b}, ${easedAlpha.toFixed(4)})`);
        grad.addColorStop(
          0.45,
          `rgba(${w.rgb.r}, ${w.rgb.g}, ${w.rgb.b}, ${(easedAlpha * 0.5).toFixed(4)})`
        );
        grad.addColorStop(1, `rgba(${w.rgb.r}, ${w.rgb.g}, ${w.rgb.b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, currentRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Smooth tapered liquid ribbon connecting recent pointer positions
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        trail[i].life = clamp01(trail[i].life - 0.045 * dt);
        if (trail[i].life <= 0.01) {
          trail.splice(i, 1);
        }
      }

      if (trail.length > 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 1; i < trail.length; i += 1) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const life = clamp01(Math.min(prev.life, curr.life));
          const ribbonAlpha = life * (dark ? 0.42 : 0.34);
          const ribbonWidth = lerp(2, dark ? 14 : 11, life);

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(${curr.rgb.r}, ${curr.rgb.g}, ${curr.rgb.b}, ${ribbonAlpha.toFixed(4)})`;
          ctx.lineWidth = ribbonWidth;
          ctx.stroke();
        }
      }

      // 3. Click ripple rings
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.life = clamp01(r.life - 0.03 * dt);
        if (r.life <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        const progress = clamp01(1 - r.life);
        const radius = Math.max(1, lerp(10, 72, 1 - Math.pow(1 - progress, 3)));
        const alpha = r.life * (dark ? 0.52 : 0.42);

        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r.rgb.r}, ${r.rgb.g}, ${r.rgb.b}, ${alpha.toFixed(4)})`;
        ctx.lineWidth = Math.max(0.9, 2.4 * r.life);
        ctx.stroke();
      }

      // 4. Crisp leading aura ring + subtle core sheen tracking the native pointer
      if (pointer.active && !pointer.inTextField) {
        const hx = safeNumber(pointer.smoothX, pointer.x);
        const hy = safeNumber(pointer.smoothY, pointer.y);
        const ringRadius = pointer.hoveringInteractive ? 21 : 15;
        const ringAlpha = pointer.hoveringInteractive ? (dark ? 0.62 : 0.52) : (dark ? 0.45 : 0.36);
        const coreColor = pointer.hoveringInteractive ? accent : text;
        const haloRadius = Math.max(1, ringRadius * 1.4);

        ctx.beginPath();
        ctx.arc(hx, hy, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${coreColor.r}, ${coreColor.g}, ${coreColor.b}, ${ringAlpha})`;
        ctx.lineWidth = pointer.hoveringInteractive ? 1.8 : 1.3;
        ctx.stroke();

        // Soft glowing fluid droplet at the smooth pointer position
        const halo = ctx.createRadialGradient(hx, hy, 0, hx, hy, haloRadius);
        const haloAlpha = dark ? 0.24 : 0.16;
        halo.addColorStop(0, `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${haloAlpha})`);
        halo.addColorStop(1, `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(hx, hy, haloRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const hasWork = wisps.length > 0 || ripples.length > 0 || trail.length > 0;
      const settling =
        pointer.active &&
        (Math.abs(pointer.x - pointer.smoothX) > 0.35 ||
          Math.abs(pointer.y - pointer.smoothY) > 0.35);

      if (!hidden && (hasWork || settling)) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (rafId || hidden) return;
      lastTs = null;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const handleMove = (rawX, rawY, target) => {
      if (!Number.isFinite(rawX) || !Number.isFinite(rawY)) return;
      const x = rawX;
      const y = rawY;
      if (!pointer.active) {
        pointer.active = true;
        pointer.x = x;
        pointer.y = y;
        pointer.smoothX = x;
        pointer.smoothY = y;
      }

      const dx = x - pointer.x;
      const dy = y - pointer.y;
      pointer.x = x;
      pointer.y = y;

      const isTextInput =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      pointer.inTextField = isTextInput;
      pointer.hoveringInteractive =
        target instanceof Element ? Boolean(target.closest(INTERACTIVE_SELECTOR)) : false;

      if (!isTextInput) {
        const ribbonRgb = nextFluidColor(0.06);
        trail.push({ x, y, life: 1, rgb: ribbonRgb });
        if (trail.length > MAX_TRAIL_POINTS) {
          trail.splice(0, trail.length - MAX_TRAIL_POINTS);
        }

        const dist = Math.hypot(dx, dy);
        const steps = Math.min(4, Math.max(1, Math.floor(dist / 12)));
        const radiusScale = pointer.hoveringInteractive ? 0.72 : 1;
        const alphaScale = pointer.hoveringInteractive ? 0.65 : 1;

        for (let s = 1; s <= steps; s += 1) {
          const ratio = s / steps;
          spawnWisp(
            x - dx * (1 - ratio),
            y - dy * (1 - ratio),
            dx,
            dy,
            radiusScale,
            alphaScale
          );
        }
      }

      ensureLoop();
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      handleMove(e.clientX, e.clientY, e.target);
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return;
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      const { accent } = themeRef.current;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        life: 1,
        rgb: { ...accent },
      });
      if (ripples.length > MAX_RIPPLES) {
        ripples.splice(0, ripples.length - MAX_RIPPLES);
      }

      for (let i = 0; i < 4; i += 1) {
        const a = (Math.PI * 2 * i) / 4 + Math.random() * 0.5;
        spawnWisp(
          e.clientX,
          e.clientY,
          Math.cos(a) * 16,
          Math.sin(a) * 16,
          1.05,
          0.95
        );
      }
      ensureLoop();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      ensureLoop();
    };

    const onVisibilityChange = () => {
      hidden = document.hidden;
      if (hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!hidden && (wisps.length > 0 || ripples.length > 0 || trail.length > 0 || pointer.active)) {
        ensureLoop();
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enabled, reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ mixBlendMode: isDark ? 'screen' : 'normal' }}
      className={`pointer-events-none fixed inset-0 z-[25] block h-full w-full ${className}`}
    />
  );
}
