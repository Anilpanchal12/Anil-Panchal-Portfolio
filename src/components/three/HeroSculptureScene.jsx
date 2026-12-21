import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { mixHex } from '../../config/theme';

/**
 * Editorial 3D Data Sculpture
 * Matte architectural geometry on paper background — dynamically colored from
 * `themeColors` (src/config/theme.js) with zero hardcoded hex values.
 */
function DataSculpture({ themeColors, reducedMotion }) {
  const rootRef = useRef();
  const coreRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const barsRef = useRef();

  const plateColor = useMemo(
    () => mixHex(themeColors.background, themeColors.text, 0.03),
    [themeColors.background, themeColors.text]
  );

  // Subtle 3D lattice nodes representing a structured data manifold
  const { pointsPos, linesPos, accentPtsPos } = useMemo(() => {
    const count = 42;
    const radius = 1.9;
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
    const accentIndices = new Set([4, 11, 19, 27, 34, 39]);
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
    const threshold = 1.25;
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

  // Architectural bar series orbiting the base axis (evokes data storytelling)
  const bars = useMemo(() => {
    const heights = [0.42, 0.78, 0.56, 1.05, 0.68, 0.9, 0.5, 0.74, 0.62, 0.96, 0.48, 0.82];
    return heights.map((h, i) => {
      const angle = (i / heights.length) * Math.PI * 2;
      const r = 1.38;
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
      const targetX = state.pointer.y * 0.16;
      const targetZ = -state.pointer.x * 0.08;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, dt * 2.5);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetZ, dt * 2.5);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.28;
      coreRef.current.rotation.x += dt * 0.16;
    }

    if (ringARef.current) ringARef.current.rotation.z += dt * 0.12;
    if (ringBRef.current) ringBRef.current.rotation.z -= dt * 0.09;
    if (barsRef.current) barsRef.current.rotation.y -= dt * 0.07;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.15}
      rotationIntensity={reducedMotion ? 0 : 0.12}
      floatIntensity={reducedMotion ? 0 : 0.28}
    >
      <group ref={rootRef} scale={0.94}>
        {/* Fine architectural wireframe lattice */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={linesPos}
              count={linesPos.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color={themeColors.secondary} transparent opacity={0.28} />
        </lineSegments>

        {/* Ink data manifold nodes */}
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

        {/* Accent highlighted nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={accentPtsPos}
              count={accentPtsPos.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial color={themeColors.accent} size={0.115} sizeAttenuation />
        </points>

        {/* Three stacked paper-like geometric data strata */}
        {[-0.65, 0, 0.65].map((yPos, idx) => (
          <group key={yPos} position={[0, yPos, 0]} rotation={[0, idx * 0.45, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.9, 1.06, 6]} />
              <meshStandardMaterial
                color={plateColor}
                roughness={0.85}
                metalness={0.05}
                side={THREE.DoubleSide}
                transparent
                opacity={0.72}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.055, 1.072, 6]} />
              <meshBasicMaterial color={themeColors.text} side={THREE.DoubleSide} opacity={0.55} transparent />
            </mesh>
          </group>
        ))}

        {/* Orbiting architectural data pillars */}
        <group ref={barsRef} position={[0, -0.58, 0]}>
          {bars.map((bar, idx) => (
            <mesh key={idx} position={[bar.x, bar.h * 0.5, bar.z]}>
              <boxGeometry args={[0.045, bar.h, 0.045]} />
              <meshStandardMaterial
                color={bar.isHighlight ? themeColors.accent : themeColors.text}
                roughness={0.5}
                metalness={0.1}
                transparent
                opacity={bar.isHighlight ? 0.95 : 0.48}
              />
            </mesh>
          ))}
        </group>

        {/* Central matte sculptural polyhedron & accent core */}
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[0.72, 0]} />
            <meshStandardMaterial
              color={themeColors.surface}
              roughness={0.7}
              metalness={0.08}
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.74, 0]} />
            <meshBasicMaterial color={themeColors.text} wireframe transparent opacity={0.78} />
          </mesh>
          <mesh position={[0.42, 0.36, 0.44]}>
            <sphereGeometry args={[0.16, 28, 28]} />
            <meshStandardMaterial color={themeColors.accent} roughness={0.35} metalness={0.1} />
          </mesh>
        </group>

        {/* Delicate calibrated orbital rings */}
        <group ref={ringARef} rotation={[Math.PI * 0.36, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.28, 0.008, 12, 120]} />
            <meshBasicMaterial color={themeColors.text} transparent opacity={0.4} />
          </mesh>
          <mesh position={[2.28, 0, 0]}>
            <sphereGeometry args={[0.068, 20, 20]} />
            <meshStandardMaterial color={themeColors.accent} roughness={0.35} />
          </mesh>
        </group>

        <group ref={ringBRef} rotation={[-Math.PI * 0.3, -0.45, 0.25]}>
          <mesh>
            <torusGeometry args={[2.52, 0.007, 12, 120]} />
            <meshBasicMaterial color={themeColors.secondary} transparent opacity={0.35} />
          </mesh>
          <mesh position={[-2.52, 0, 0]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color={themeColors.text} roughness={0.5} />
          </mesh>
        </group>

        {/* Fine vertical axis spine */}
        <mesh>
          <cylinderGeometry args={[0.006, 0.006, 4.4, 8]} />
          <meshBasicMaterial color={themeColors.text} transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroSculptureScene({ themeColors, reducedMotion = false }) {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 5]} intensity={1.15} color={themeColors.background} />
      <directionalLight position={[-5, -3, 2]} intensity={0.45} color={themeColors.secondary} />
      <DataSculpture themeColors={themeColors} reducedMotion={reducedMotion} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.4}
      />
    </>
  );
}
