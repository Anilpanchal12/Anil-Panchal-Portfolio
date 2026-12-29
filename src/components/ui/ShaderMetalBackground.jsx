import { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

// Original transparent studio-lit liquid-metal ribbon shader.
// Renders 3 layered twisting ribbons with smooth pseudo-normal curvature,
// softbox strip reflections, subtle thin-film iridescence, and a pointer-tracked key light.
const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uDarkMix;      // 0.0 = chrome (light), 1.0 = graphite (dark)
uniform float uIridescence;
uniform float uRibbons;
uniform vec3 uTint;
uniform vec3 uAccent2;

vec3 iridescencePalette(float t, vec3 baseTint, vec3 secAccent) {
  vec3 c1 = mix(baseTint, secAccent, 0.5 + 0.5 * cos(6.28318 * (t + 0.0)));
  vec3 c2 = vec3(
    0.58 + 0.34 * cos(6.28318 * (t + 0.08)),
    0.66 + 0.30 * cos(6.28318 * (t + 0.32)),
    0.76 + 0.24 * cos(6.28318 * (t + 0.56))
  );
  return mix(c1, c2, 0.42);
}

// Evaluates one twisting metallic ribbon and returns vec4(premultipliedRgb, alpha)
vec4 evalRibbon(vec2 p, float idx, float t, vec3 keyDir, vec3 rimDir, vec3 viewDir) {
  float fi = idx;

  // Sweep angle & staggered screen placement for clear separation
  float angle = 0.24 + fi * 0.16 - 0.18;
  float ca = cos(angle);
  float sa = sin(angle);
  vec2 q = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);

  // Slow organic wave & twist along the ribbon axis
  float waveFreq = 1.15 + fi * 0.18;
  float phase = fi * 2.15 + t * (0.85 + fi * 0.12);
  float center =
    (fi - 1.0) * 0.48 +
    sin(q.x * waveFreq + phase) * 0.22 +
    sin(q.x * 0.62 - phase * 0.65) * 0.12;

  // Subtle ribbon twist modulates apparent thickness and normal tilt
  float twist = sin(q.x * 1.45 + phase * 0.9);
  float baseWidth = 0.165 - fi * 0.012 + 0.065 * abs(twist);

  float dist = q.y - center;
  float normD = dist / max(baseWidth, 0.001);

  // Smooth anti-aliased edge
  float edge = 1.0 - smoothstep(0.88, 1.04, abs(normD));
  if (edge <= 0.001) return vec4(0.0);

  // Sculpted cylindrical/ribbon surface normal
  float nz = sqrt(max(0.04, 1.0 - min(normD * normD, 0.96)));
  float slopeX = cos(q.x * waveFreq + phase) * 0.22 * waveFreq;
  float ridge = sin(normD * 3.14159 * 2.0 + twist * 1.2) * 0.14;
  vec3 nLocal = normalize(vec3(-slopeX * 0.42 + ridge * 0.35, normD * 0.96 + ridge * 0.2, nz));

  // Rotate normal back into screen space
  vec3 n = normalize(vec3(
    nLocal.x * ca + nLocal.y * sa,
    -nLocal.x * sa + nLocal.y * ca,
    nLocal.z
  ));

  // Studio softbox lighting
  float ndl = max(dot(n, keyDir), 0.0);
  float ndr = max(dot(n, rimDir), 0.0);
  float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);

  // Anisotropic-like brushed specular reflections (studio strip lights)
  vec3 refl = reflect(-viewDir, n);
  float stripA = smoothstep(0.32, 0.86, sin(refl.y * 5.2 + refl.x * 2.1 + t * 0.35) * 0.5 + 0.5);
  float stripB = smoothstep(0.68, 0.98, abs(dot(n, normalize(keyDir + viewDir))));
  float specKey = pow(max(dot(n, normalize(keyDir + viewDir)), 0.0), mix(18.0, 28.0, uDarkMix));
  float specRim = pow(max(dot(n, normalize(rimDir + viewDir)), 0.0), 14.0);

  // Chrome (light) vs Graphite (dark) base metallic reflectance
  vec3 chromeBase = mix(vec3(0.46, 0.52, 0.58), vec3(0.92, 0.95, 0.98), stripA * 0.72 + ndl * 0.38);
  chromeBase = mix(chromeBase, uTint * 0.92, 0.32);

  vec3 graphiteBase = mix(vec3(0.06, 0.09, 0.13), vec3(0.24, 0.32, 0.40), stripA * 0.78 + ndl * 0.35);
  graphiteBase = mix(graphiteBase, uTint * 0.55, 0.18);

  vec3 metalCol = mix(chromeBase, graphiteBase, uDarkMix);

  // Thin-film iridescence along grazing angles & creases
  float iriPhase = (1.0 - nz) * 1.4 + q.x * 0.25 + fi * 0.33 + t * 0.12;
  vec3 iriCol = iridescencePalette(iriPhase, uTint, uAccent2);
  metalCol = mix(metalCol, iriCol, fresnel * uIridescence * 1.55);

  // Crisp studio specular & colored rim highlights
  vec3 lightSpecCol = mix(vec3(1.0), uTint, 0.28);
  vec3 darkSpecCol = mix(uTint, uAccent2, 0.35);
  vec3 specColor = mix(lightSpecCol, darkSpecCol, uDarkMix);

  metalCol += specKey * mix(vec3(0.98, 0.99, 1.0), mix(uTint, vec3(0.92, 1.0, 0.98), 0.42), uDarkMix) * mix(0.62, 0.82, uDarkMix);
  metalCol += stripB * specColor * mix(0.22, 0.34, uDarkMix);
  metalCol += specRim * mix(uAccent2 * 0.35, uAccent2 * 0.55, uDarkMix) * (0.45 + 0.55 * ndr);
  metalCol += fresnel * mix(uTint * 0.4, uTint * 0.62, uDarkMix);

  // Soft depth darkening along edges for clear sculpted ribbon separation
  float shadowEdge = mix(0.62, 1.0, smoothstep(0.0, 0.55, nz));
  metalCol *= shadowEdge;

  float alpha = edge * mix(0.62, 0.78, uDarkMix);
  return vec4(metalCol * alpha, alpha);
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * aspect;

  // Pointer-tracked key light & opposing cool rim light
  vec3 keyDir = normalize(vec3(uPointer.x * 1.25 - 0.2, uPointer.y * 0.95 + 0.45, 0.9));
  vec3 rimDir = normalize(vec3(-uPointer.x * 0.65 + 0.85, -0.55, 0.55));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);

  vec4 acc = vec4(0.0);

  // Back-to-front alpha compositing of up to 3 twisting ribbons
  for (int i = 0; i < 3; i++) {
    if (float(i) >= uRibbons) break;
    vec4 r = evalRibbon(p, float(i), uTime, keyDir, rimDir, viewDir);
    acc = r + acc * (1.0 - r.a);
  }

  // Restrained ambient studio glow behind the ribbons
  float glowDist = length((vUv - vec2(0.5 + uPointer.x * 0.12, 0.48 + uPointer.y * 0.1)) * aspect);
  float glow = exp(-glowDist * 1.85);
  vec3 glowCol = mix(uTint * 0.45, mix(uTint, uAccent2, 0.42) * 0.28, uDarkMix);
  float glowAlpha = glow * mix(0.22, 0.26, uDarkMix);

  vec3 finalRgb = acc.rgb + glowCol * glowAlpha * (1.0 - acc.a);
  float finalAlpha = clamp(acc.a + glowAlpha * (1.0 - acc.a), 0.0, 1.0);

  gl_FragColor = vec4(finalRgb, finalAlpha);
}
`;

function hexToVec3(hex) {
  const clean = String(hex || '#FFFFFF').replace('#', '');
  const n = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const DEFAULT_CONFIGS = {
  light: {
    metal: 'chrome',
    tint: '#AEBCCB',
    accentSecondary: '#1D4ED8',
    ribbons: 3,
    speed: 0.18,
    iridescence: 0.18,
    darkMix: 0,
  },
  dark: {
    metal: 'graphite',
    tint: '#2DD4BF',
    accentSecondary: '#60A5FA',
    ribbons: 3,
    speed: 0.18,
    iridescence: 0.3,
    darkMix: 1,
  },
};

/**
 * Custom transparent liquid-metal ribbon WebGL background.
 * - Zero external dependencies, zero conflict with bundled Three.js r170.
 * - Matches Mineral Light (silver chrome / #AEBCCB) & Deep Slate Dark (graphite / #2DD4BF).
 * - Smoothly interpolates theme uniforms in-place without recreating WebGL.
 * - Respects prefers-reduced-motion, tab visibility, and WebGL fallback.
 */
export default function ShaderMetalBackground({
  ribbons = 3,
  speed = 0.18,
  interactive = true,
  className = '',
}) {
  const { isDark } = useTheme();
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  const activeConfig = useMemo(() => {
    const base = isDark ? DEFAULT_CONFIGS.dark : DEFAULT_CONFIGS.light;
    return {
      ...base,
      ribbons,
      speed,
      tintVec: hexToVec3(base.tint),
      accent2Vec: hexToVec3(base.accentSecondary),
    };
  }, [isDark, ribbons, speed]);

  // Ref holds live target theme parameters for flicker-free interpolation
  const targetRef = useRef(activeConfig);
  targetRef.current = activeConfig;

  const interactiveRef = useRef(interactive);
  interactiveRef.current = interactive;

  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  const kickRef = useRef(null);

  useEffect(() => {
    kickRef.current?.();
  }, [activeConfig, reducedMotion]);

  useEffect(() => {
    if (!webglSupported || !canvasRef.current) return undefined;

    const canvas = canvasRef.current;
    let gl = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      setFailed(true);
      return undefined;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      setFailed(true);
      return undefined;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFailed(true);
      return undefined;
    }

    gl.useProgram(program);

    // Fullscreen quad (2 triangles)
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      res: gl.getUniformLocation(program, 'uResolution'),
      pointer: gl.getUniformLocation(program, 'uPointer'),
      time: gl.getUniformLocation(program, 'uTime'),
      darkMix: gl.getUniformLocation(program, 'uDarkMix'),
      iridescence: gl.getUniformLocation(program, 'uIridescence'),
      ribbons: gl.getUniformLocation(program, 'uRibbons'),
      tint: gl.getUniformLocation(program, 'uTint'),
      accent2: gl.getUniformLocation(program, 'uAccent2'),
    };

    const state = {
      time: 0,
      lastTs: performance.now(),
      pointerX: 0.15,
      pointerY: 0.2,
      targetPtrX: 0.15,
      targetPtrY: 0.2,
      darkMix: targetRef.current.darkMix,
      iridescence: targetRef.current.iridescence,
      tint: [...targetRef.current.tintVec],
      accent2: [...targetRef.current.accent2Vec],
      hidden: document.hidden,
      contextLost: false,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const drawFrame = () => {
      if (state.contextLost) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.res, canvas.width, canvas.height);
      gl.uniform2f(uniforms.pointer, state.pointerX, state.pointerY);
      gl.uniform1f(uniforms.time, state.time);
      gl.uniform1f(uniforms.darkMix, state.darkMix);
      gl.uniform1f(uniforms.iridescence, state.iridescence);
      gl.uniform1f(uniforms.ribbons, targetRef.current.ribbons);
      gl.uniform3f(uniforms.tint, state.tint[0], state.tint[1], state.tint[2]);
      gl.uniform3f(uniforms.accent2, state.accent2[0], state.accent2[1], state.accent2[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    resize();
    setFailed(false);

    let rafId = 0;
    const tick = (now) => {
      const dt = Math.min((now - state.lastTs) / 1000, 0.05);
      state.lastTs = now;

      const tgt = targetRef.current;
      const lerpAmt = reducedMotionRef.current ? 1 : Math.min(1, dt * 0.9);

      // Smoothly transition theme parameters with zero flicker
      state.darkMix += (tgt.darkMix - state.darkMix) * lerpAmt;
      state.iridescence += (tgt.iridescence - state.iridescence) * lerpAmt;
      for (let i = 0; i < 3; i += 1) {
        state.tint[i] += (tgt.tintVec[i] - state.tint[i]) * lerpAmt;
        state.accent2[i] += (tgt.accent2Vec[i] - state.accent2[i]) * lerpAmt;
      }

      if (!reducedMotionRef.current) {
        state.time += dt * tgt.speed * 2.2;
        const ptrLerp = Math.min(1, dt * 3.0);
        state.pointerX += (state.targetPtrX - state.pointerX) * ptrLerp;
        state.pointerY += (state.targetPtrY - state.pointerY) * ptrLerp;
      }

      drawFrame();

      const themeSettled = Math.abs(tgt.darkMix - state.darkMix) < 0.002;
      if (reducedMotionRef.current && themeSettled) {
        rafId = 0;
        return;
      }

      if (!state.hidden && !state.contextLost) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId || state.hidden || state.contextLost) return;
      state.lastTs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    kickRef.current = () => {
      if (!state.hidden && !state.contextLost) {
        if (reducedMotionRef.current) {
          drawFrame();
        }
        startLoop();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e) => {
      if (!interactiveRef.current || reducedMotionRef.current) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = 1 - (e.clientY / Math.max(window.innerHeight, 1)) * 2;
      state.targetPtrX = Math.max(-1, Math.min(1, nx));
      state.targetPtrY = Math.max(-1, Math.min(1, ny));
    };

    const onTouchMove = (e) => {
      if (!interactiveRef.current || reducedMotionRef.current || !e.touches?.[0]) return;
      const t = e.touches[0];
      const nx = (t.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = 1 - (t.clientY / Math.max(window.innerHeight, 1)) * 2;
      state.targetPtrX = Math.max(-1, Math.min(1, nx));
      state.targetPtrY = Math.max(-1, Math.min(1, ny));
    };

    const onVisibility = () => {
      state.hidden = document.hidden;
      if (state.hidden) stopLoop();
      else startLoop();
    };

    const onContextLost = (e) => {
      e.preventDefault();
      state.contextLost = true;
      stopLoop();
      setFailed(true);
    };

    const onContextRestored = () => {
      state.contextLost = false;
      setFailed(false);
      resize();
      startLoop();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    drawFrame();
    startLoop();

    return () => {
      kickRef.current = null;
      stopLoop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [webglSupported]);

  // Graceful CSS metallic sheen fallback if WebGL is unavailable or context fails
  const fallbackStyle = isDark
    ? {
        background:
          'linear-gradient(125deg, #0B1117 0%, #152332 32%, rgba(45, 212, 191, 0.16) 50%, #101A26 70%, #0B1117 100%)',
      }
    : {
        background:
          'linear-gradient(125deg, #F3F5F7 0%, #DCE4EC 34%, rgba(255, 255, 255, 0.9) 50%, #E2E9F0 68%, #F3F5F7 100%)',
      };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
    >
      {/* Clean fallback layer visible only when WebGL is unavailable */}
      {(failed || !webglSupported) && (
        <div className="absolute inset-0 transition-colors duration-500" style={fallbackStyle} />
      )}

      {/* Transparent WebGL liquid-metal ribbon canvas */}
      {webglSupported && !failed && (
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          style={{ background: 'transparent' }}
        />
      )}
    </div>
  );
}
