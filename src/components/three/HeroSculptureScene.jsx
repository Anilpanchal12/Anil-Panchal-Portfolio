import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { mixHex } from '../../config/theme';

/**
 * Hero 3D Visual: Abstract Orbital Data Sphere
 * Combines connected particle network, orbiting analytics bars, glass core
 * shell, calibrated rings, and subtle theme-adaptive emissive accent lighting.
 */
function OrbitalDataSphere({ themeColors, reducedMotion }) {
  const rootRef = useRef();
  const coreRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const orbitParticlesRef = useRef();
  const barsRef = useRef();
  const { invalidate } = useThree();

  const isDark = Boolean(themeColors.isDark);

  useEffect(() => {
    invalidate();
  }, [invalidate, isDark, themeColors.background, themeColors.text, themeColors.accent]);

  const plateColor = useMemo(
    () =>
      isDark
        ? mixHex(themeColors.surface, themeColors.text, 0.08)
        : mixHex(themeColors.background, themeColors.text, 0.04),
    [isDark, themeColors.background, themeColors.surface, themeColors.text]
  );

  // Connected particle lattice
  const { pointsPos, linesPos, accentPtsPos } = useMemo(() => {
    const count = 48;
    const radius = 1.92;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push(
        new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
      );
    }

    const pos = new Float32Array(count * 3);
    const accentIndices = new Set([3, 10, 17, 25, 33, 41, 46]);
    const accentArr = [];

    pts.forEach((p, idx) => {
      pos[idx * 3] = p.x;
      pos[idx * 3 + 1] = p.y;
      pos[idx * 3 + 2] = p.z;
      if (accentIndices.has(idx)) {
        accentArr.push(p.x, p.y, p.z);
      }
    });

    const segs = [];
    const threshold = 1.18;
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        if (pts[i].distanceTo(pts[j]) < threshold) {
          segs.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      pointsPos: pos,
      linesPos: new Float32Array(segs),
      accentPtsPos: new Float32Array(accentArr),
    };
  }, []);

  // Orbiting ambient micro-particles (lightweight count for mobile smoothness)
  const orbitCloud = useMemo(() => {
    const total = 96;
    const pos = new Float32Array(total * 3);
    for (let i = 0; i < total; i += 1) {
      const r = 2.4 + ((i * 17.3) % 100) / 100 * 0.95;
      const theta = i * 2.39996;
      const y = (((i * 29) % 100) / 100 - 0.5) * 2.4;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    return pos;
  }, []);

  // Floating analytics visualization bars
  const bars = useMemo(() => {
    const heights = [0.38, 0.72, 0.5, 1.02, 0.64, 0.88, 0.46, 0.74, 0.58, 0.92, 0.44, 0.78];
    return heights.map((h, i) => {
      const angle = (i / heights.length) * Math.PI * 2;
      const r = 1.42;
      return {
        x: Math.cos(angle) * r,
        z: Math.sin(angle) * r,
        h,
        isHighlight: i === 3 || i === 9,
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);

    if (rootRef.current) {
      rootRef.current.rotation.y += dt * 0.14;
      const targetX = state.pointer.y * 0.18;
      const targetZ = -state.pointer.x * 0.1;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, dt * 2.6);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetZ, dt * 2.6);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.25;
      coreRef.current.rotation.x += dt * 0.15;
    }

    if (ringARef.current) ringARef.current.rotation.z += dt * 0.13;
    if (ringBRef.current) ringBRef.current.rotation.z -= dt * 0.1;
    if (barsRef.current) barsRef.current.rotation.y -= dt * 0.08;
    if (orbitParticlesRef.current) orbitParticlesRef.current.rotation.y += dt * 0.06;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.15}
      rotationIntensity={reducedMotion ? 0 : 0.12}
      floatIntensity={reducedMotion ? 0 : 0.28}
    >
      <group ref={rootRef} scale={0.94}>
        {/* Connected particle network edges */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={linesPos}
              count={linesPos.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={themeColors.secondary}
            transparent
            opacity={isDark ? 0.36 : 0.28}
          />
        </lineSegments>

        {/* Primary manifold nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={pointsPos}
              count={pointsPos.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial color={themeColors.text} size={0.055} sizeAttenuation />
        </points>

        {/* Highlighted accent signal nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={accentPtsPos}
              count={accentPtsPos.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial color={themeColors.accent} size={0.12} sizeAttenuation />
        </points>

        {/* Orbiting ambient micro-particle halo */}
        <points ref={orbitParticlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={orbitCloud}
              count={orbitCloud.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color={themeColors.secondary}
            size={0.032}
            transparent
            opacity={isDark ? 0.55 : 0.38}
            sizeAttenuation
          />
        </points>

        {/* Stacked hexagonal data strata */}
        {[-0.64, 0, 0.64].map((yPos, idx) => (
          <group key={yPos} position={[0, yPos, 0]} rotation={[0, idx * 0.48, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.92, 1.08, 6]} />
              <meshStandardMaterial
                color={plateColor}
                roughness={0.78}
                metalness={isDark ? 0.25 : 0.06}
                side={THREE.DoubleSide}
                transparent
                opacity={isDark ? 0.58 : 0.72}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.075, 1.09, 6]} />
              <meshBasicMaterial
                color={themeColors.text}
                side={THREE.DoubleSide}
                transparent
                opacity={isDark ? 0.5 : 0.55}
              />
            </mesh>
          </group>
        ))}

        {/* Floating analytics visualization bars */}
        <group ref={barsRef} position={[0, -0.58, 0]}>
          {bars.map((bar, idx) => (
            <mesh key={idx} position={[bar.x, bar.h * 0.5, bar.z]}>
              <boxGeometry args={[0.045, bar.h, 0.045]} />
              <meshStandardMaterial
                color={bar.isHighlight ? themeColors.accent : themeColors.text}
                emissive={bar.isHighlight ? themeColors.accent : themeColors.background}
                emissiveIntensity={bar.isHighlight ? (isDark ? 0.65 : 0.12) : 0}
                roughness={0.45}
                metalness={isDark ? 0.2 : 0.1}
                transparent
                opacity={bar.isHighlight ? 0.96 : isDark ? 0.62 : 0.48}
              />
            </mesh>
          ))}
        </group>

        {/* Central glass-shell polyhedron + luminous accent nucleus */}
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[0.72, 0]} />
            <meshPhysicalMaterial
              color={isDark ? themeColors.surface : themeColors.surfaceElevated}
              roughness={isDark ? 0.22 : 0.32}
              metalness={isDark ? 0.24 : 0.08}
              clearcoat={0.9}
              clearcoatRoughness={0.18}
              reflectivity={0.85}
              transparent
              opacity={isDark ? 0.62 : 0.72}
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.745, 0]} />
            <meshBasicMaterial
              color={themeColors.text}
              wireframe
              transparent
              opacity={isDark ? 0.65 : 0.78}
            />
          </mesh>
          <mesh position={[0.42, 0.36, 0.44]}>
            <sphereGeometry args={[0.16, 28, 28]} />
            <meshStandardMaterial
              color={themeColors.accent}
              emissive={themeColors.accent}
              emissiveIntensity={isDark ? 0.85 : 0.15}
              roughness={0.3}
              metalness={0.12}
            />
          </mesh>
        </group>

        {/* Calibrated orbital rings */}
        <group ref={ringARef} rotation={[Math.PI * 0.36, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.28, 0.0085, 12, 120]} />
            <meshBasicMaterial color={themeColors.text} transparent opacity={isDark ? 0.48 : 0.4} />
          </mesh>
          <mesh position={[2.28, 0, 0]}>
            <sphereGeometry args={[0.07, 20, 20]} />
            <meshStandardMaterial
              color={themeColors.accent}
              emissive={themeColors.accent}
              emissiveIntensity={isDark ? 0.95 : 0.18}
              roughness={0.3}
            />
          </mesh>
        </group>

        <group ref={ringBRef} rotation={[-Math.PI * 0.3, -0.45, 0.25]}>
          <mesh>
            <torusGeometry args={[2.52, 0.007, 12, 120]} />
            <meshBasicMaterial
              color={themeColors.secondary}
              transparent
              opacity={isDark ? 0.42 : 0.35}
            />
          </mesh>
          <mesh position={[-2.52, 0, 0]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color={themeColors.text} roughness={0.45} />
          </mesh>
        </group>

        {/* Vertical calibration spine */}
        <mesh>
          <cylinderGeometry args={[0.006, 0.006, 4.4, 8]} />
          <meshBasicMaterial color={themeColors.text} transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroSculptureScene({ themeColors, reducedMotion = false }) {
  const isDark = Boolean(themeColors.isDark);

  return (
    <>
      <ambientLight intensity={isDark ? 0.52 : 0.85} />
      <directionalLight
        position={[6, 8, 5]}
        intensity={isDark ? 1.25 : 1.15}
        color={isDark ? themeColors.text : themeColors.background}
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={isDark ? 1.1 : 0.3}
        color={isDark ? themeColors.accent : themeColors.secondary}
      />
      <OrbitalDataSphere themeColors={themeColors} reducedMotion={reducedMotion} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.42}
      />
    </>
  );
}
