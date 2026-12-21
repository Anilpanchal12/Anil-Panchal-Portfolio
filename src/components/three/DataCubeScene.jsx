import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Interactive 3D Data Cube (3x3x3 matrix voxel assembly)
 * Represents structured tabular data, SQL schemas, and multi-dimensional analytics.
 */
function VoxelDataCube({ themeColors, reducedMotion }) {
  const groupRef = useRef();
  const cageRef = useRef();
  const { invalidate } = useThree();
  const isDark = Boolean(themeColors.isDark);

  useEffect(() => {
    invalidate();
  }, [invalidate, isDark, themeColors.background, themeColors.text, themeColors.accent]);

  // Compute 3x3x3 voxel positions (skipping corners randomly for open architectural look)
  const cells = useMemo(() => {
    const coords = [-0.62, 0, 0.62];
    const items = [];
    const accentSet = new Set(['0,0,0', '1,1,-1', '-1,1,1', '1,-1,0']);
    const hollowSet = new Set(['-1,-1,-1', '1,-1,-1', '-1,1,-1']);

    coords.forEach((x, xi) => {
      coords.forEach((y, yi) => {
        coords.forEach((z, zi) => {
          const key = `${xi - 1},${yi - 1},${zi - 1}`;
          if (hollowSet.has(key)) return;
          items.push({
            key,
            pos: [x, y, z],
            isAccent: accentSet.has(key),
            isCore: key === '0,0,0',
          });
        });
      });
    });
    return items;
  }, []);

  const ringPoints = useMemo(() => {
    const count = 42;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.9 + (i % 3) * 0.14;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a * 2) * 0.35;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.22;
      const targetX = 0.28 + state.pointer.y * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 2.5);
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.09;
      cageRef.current.rotation.z += dt * 0.05;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.3} rotationIntensity={0.08} floatIntensity={0.22}>
      <group ref={groupRef} scale={0.92}>
        {cells.map((cell) => (
          <mesh key={cell.key} position={cell.pos} scale={cell.isCore ? 1.05 : 0.9}>
            <boxGeometry args={[0.42, 0.42, 0.42]} />
            {cell.isAccent ? (
              <meshStandardMaterial
                color={themeColors.accent}
                emissive={themeColors.accent}
                emissiveIntensity={isDark ? 0.6 : 0.12}
                roughness={0.3}
                metalness={0.12}
              />
            ) : (
              <meshStandardMaterial
                color={isDark ? themeColors.surface : themeColors.surfaceElevated}
                roughness={isDark ? 0.42 : 0.68}
                metalness={isDark ? 0.28 : 0.05}
                transparent
                opacity={isDark ? 0.86 : 0.92}
              />
            )}
          </mesh>
        ))}

        {/* Crisp outer architectural wireframe cage */}
        <mesh ref={cageRef}>
          <boxGeometry args={[2.16, 2.16, 2.16]} />
          <meshBasicMaterial
            color={themeColors.text}
            wireframe
            transparent
            opacity={isDark ? 0.36 : 0.42}
          />
        </mesh>

        {/* Orbiting data nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={ringPoints}
              count={ringPoints.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color={themeColors.accent}
            size={0.055}
            transparent
            opacity={isDark ? 0.85 : 0.7}
            sizeAttenuation
          />
        </points>
      </group>
    </Float>
  );
}

export default function DataCubeScene({ themeColors, reducedMotion = false }) {
  const isDark = Boolean(themeColors.isDark);
  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.88} />
      <directionalLight
        position={[5, 6, 5]}
        intensity={isDark ? 1.2 : 1.1}
        color={isDark ? themeColors.text : themeColors.background}
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={isDark ? 0.95 : 0.35}
        color={isDark ? themeColors.accent : themeColors.secondary}
      />
      <VoxelDataCube themeColors={themeColors} reducedMotion={reducedMotion} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
      />
    </>
  );
}
