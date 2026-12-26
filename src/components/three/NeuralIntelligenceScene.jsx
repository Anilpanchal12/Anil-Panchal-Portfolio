import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Neural Intelligence Sculpture
 * Original computational 3D sculpture representing Data Science, ML & AI:
 *  - Layered metallic + translucent geodesic central core
 *  - 3 tilted synaptic rings
 *  - Fibonacci-distributed neural nodes joined by thin pathway lines
 *  - Travelling data pulses animated directly via useFrame (zero React state updates)
 *
 * Uses reusable geometries/materials with full GPU disposal on unmount.
 */
function NeuralCore({ themeColors, reducedMotion }) {
  const rootRef = useRef();
  const coreRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const ringCRef = useRef();
  const pulseMeshRefs = useRef([]);
  const elapsedRef = useRef(0);
  const { invalidate } = useThree();
  const isDark = Boolean(themeColors.isDark);

  const primary = themeColors.accent;
  const secondary = themeColors.accentSecondary || themeColors.secondary;

  // Deterministic Fibonacci-sphere neural topology + synaptic pathways
  const topology = useMemo(() => {
    const nodes = [];
    const innerCount = 8;
    const outerCount = 10;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < innerCount; i += 1) {
      const y = 1 - (i / (innerCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({
        pos: new THREE.Vector3(Math.cos(theta) * r * 1.18, y * 1.05, Math.sin(theta) * r * 1.18),
        layer: 'inner',
        accent: i % 3 === 0,
      });
    }

    for (let i = 0; i < outerCount; i += 1) {
      const y = 1 - (i / (outerCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * (i + 3.5);
      nodes.push({
        pos: new THREE.Vector3(Math.cos(theta) * r * 1.78, y * 1.45, Math.sin(theta) * r * 1.78),
        layer: 'outer',
        accent: i % 4 === 1,
      });
    }

    // Build synaptic edges (core -> inner, inner -> nearest outer)
    const edges = [];
    const lineCoords = [];
    const origin = new THREE.Vector3(0, 0, 0);

    // Core to inner hubs
    for (let i = 0; i < innerCount; i += 2) {
      edges.push([origin, nodes[i].pos]);
      lineCoords.push(
        origin.x, origin.y, origin.z,
        nodes[i].pos.x, nodes[i].pos.y, nodes[i].pos.z
      );
    }

    // Connect each inner node to its next inner neighbor (closed ring mesh)
    for (let i = 0; i < innerCount; i += 1) {
      const a = nodes[i].pos;
      const b = nodes[(i + 1) % innerCount].pos;
      edges.push([a, b]);
      lineCoords.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }

    // Connect each outer node to its two nearest inner nodes
    for (let o = innerCount; o < nodes.length; o += 1) {
      const outPos = nodes[o].pos;
      const ranked = nodes
        .slice(0, innerCount)
        .map((n, idx) => ({ idx, dist: n.pos.distanceToSquared(outPos) }))
        .sort((x, y) => x.dist - y.dist)
        .slice(0, 2);

      ranked.forEach(({ idx }) => {
        const inPos = nodes[idx].pos;
        edges.push([inPos, outPos]);
        lineCoords.push(inPos.x, inPos.y, inPos.z, outPos.x, outPos.y, outPos.z);
      });
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));

    // Select 6 evenly spaced edges for travelling data pulses
    const pulsePaths = [];
    const step = Math.max(1, Math.floor(edges.length / 6));
    for (let p = 0; p < 6; p += 1) {
      const edgeIdx = (p * step) % edges.length;
      pulsePaths.push({
        start: edges[edgeIdx][0],
        end: edges[edgeIdx][1],
        speed: 0.34 + (p % 3) * 0.11,
        offset: p * 0.19,
        useSecondary: p % 2 === 1,
      });
    }

    return { nodes, lineGeometry, pulsePaths };
  }, []);

  // Reusable shared geometries (single GPU allocation per shape)
  const geometries = useMemo(() => {
    const outerShell = new THREE.IcosahedronGeometry(0.72, 1);
    const outerWire = new THREE.WireframeGeometry(outerShell);
    const innerHub = new THREE.OctahedronGeometry(0.36, 0);
    const innerNode = new THREE.SphereGeometry(0.068, 16, 16);
    const outerNode = new THREE.SphereGeometry(0.048, 14, 14);
    const pulseSphere = new THREE.SphereGeometry(0.044, 12, 12);
    const ringGeo = new THREE.TorusGeometry(1.48, 0.009, 10, 96);
    const ringInnerGeo = new THREE.TorusGeometry(1.06, 0.007, 10, 80);
    return {
      outerShell,
      outerWire,
      innerHub,
      innerNode,
      outerNode,
      pulseSphere,
      ringGeo,
      ringInnerGeo,
    };
  }, []);

  // Persistent materials updated in-place on theme changes (zero scene reload)
  const materials = useMemo(() => {
    const shell = new THREE.MeshPhysicalMaterial({
      roughness: 0.22,
      metalness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
      reflectivity: 0.85,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const wire = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.55 });
    const hub = new THREE.MeshStandardMaterial({ roughness: 0.28, metalness: 0.72 });
    const pathway = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.34 });
    const nodePrimary = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.35 });
    const nodeSecondary = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.35 });
    const nodeNeutral = new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.48 });
    const ringPrimary = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.32 });
    const ringSecondary = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.24 });
    const pulseA = new THREE.MeshBasicMaterial();
    const pulseB = new THREE.MeshBasicMaterial();
    return {
      shell,
      wire,
      hub,
      pathway,
      nodePrimary,
      nodeSecondary,
      nodeNeutral,
      ringPrimary,
      ringSecondary,
      pulseA,
      pulseB,
    };
  }, []);

  // Sync theme colors in-place and trigger demand redraw
  useEffect(() => {
    materials.shell.color.set(isDark ? themeColors.surfaceElevated : themeColors.surface);
    materials.shell.opacity = isDark ? 0.36 : 0.46;

    materials.wire.color.set(primary);
    materials.wire.opacity = isDark ? 0.6 : 0.52;

    materials.hub.color.set(primary);
    materials.hub.emissive.set(primary);
    materials.hub.emissiveIntensity = isDark ? 0.48 : 0.14;

    materials.pathway.color.set(isDark ? themeColors.secondary : themeColors.text);
    materials.pathway.opacity = isDark ? 0.32 : 0.26;

    materials.nodePrimary.color.set(primary);
    materials.nodePrimary.emissive.set(primary);
    materials.nodePrimary.emissiveIntensity = isDark ? 0.55 : 0.12;

    materials.nodeSecondary.color.set(secondary);
    materials.nodeSecondary.emissive.set(secondary);
    materials.nodeSecondary.emissiveIntensity = isDark ? 0.55 : 0.12;

    materials.nodeNeutral.color.set(isDark ? themeColors.text : themeColors.secondary);

    materials.ringPrimary.color.set(primary);
    materials.ringPrimary.opacity = isDark ? 0.34 : 0.28;

    materials.ringSecondary.color.set(secondary);
    materials.ringSecondary.opacity = isDark ? 0.28 : 0.22;

    materials.pulseA.color.set(primary);
    materials.pulseB.color.set(secondary);

    invalidate();
  }, [materials, isDark, primary, secondary, themeColors.surface, themeColors.surfaceElevated, themeColors.secondary, themeColors.text, invalidate]);

  // Dispose every GPU resource on unmount
  useEffect(() => {
    return () => {
      topology.lineGeometry.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [topology.lineGeometry, geometries, materials]);

  // Smooth continuous motion without any React state updates
  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;

    if (rootRef.current) {
      rootRef.current.rotation.y += dt * 0.18;
      const targetX = state.pointer.y * 0.18;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, dt * 2.2);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.32;
      coreRef.current.rotation.x += dt * 0.16;
    }
    if (ringARef.current) ringARef.current.rotation.z += dt * 0.12;
    if (ringBRef.current) ringBRef.current.rotation.x -= dt * 0.1;
    if (ringCRef.current) ringCRef.current.rotation.y += dt * 0.15;

    for (let i = 0; i < topology.pulsePaths.length; i += 1) {
      const mesh = pulseMeshRefs.current[i];
      if (!mesh) continue;
      const path = topology.pulsePaths[i];
      const raw = (elapsedRef.current * path.speed + path.offset) % 1;
      const smooth = raw < 0.5 ? raw * 2 : (1 - raw) * 2;
      mesh.position.lerpVectors(path.start, path.end, smooth);
      const scale = 0.72 + Math.sin(smooth * Math.PI) * 0.45;
      mesh.scale.setScalar(scale);
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.15} rotationIntensity={0.05} floatIntensity={0.14}>
      <group ref={rootRef} scale={0.95}>
        {/* Central layered geodesic core */}
        <mesh geometry={geometries.outerShell} material={materials.shell} />
        <lineSegments geometry={geometries.outerWire} material={materials.wire} />
        <mesh ref={coreRef} geometry={geometries.innerHub} material={materials.hub} />

        {/* Synaptic pathway lines */}
        <lineSegments geometry={topology.lineGeometry} material={materials.pathway} />

        {/* Floating neural nodes */}
        {topology.nodes.map((node, i) => (
          <mesh
            key={i}
            position={node.pos}
            geometry={node.layer === 'inner' ? geometries.innerNode : geometries.outerNode}
            material={
              node.accent
                ? node.layer === 'inner'
                  ? materials.nodePrimary
                  : materials.nodeSecondary
                : materials.nodeNeutral
            }
          />
        ))}

        {/* Travelling data pulses */}
        {topology.pulsePaths.map((path, i) => (
          <mesh
            key={i}
            ref={(el) => {
              pulseMeshRefs.current[i] = el;
            }}
            position={path.start}
            geometry={geometries.pulseSphere}
            material={path.useSecondary ? materials.pulseB : materials.pulseA}
          />
        ))}

        {/* Tilted orbital synaptic rings */}
        <mesh
          ref={ringARef}
          rotation={[Math.PI * 0.36, 0.25, 0]}
          geometry={geometries.ringGeo}
          material={materials.ringPrimary}
        />
        <mesh
          ref={ringBRef}
          rotation={[-Math.PI * 0.28, 0.65, 0.4]}
          geometry={geometries.ringInnerGeo}
          material={materials.ringSecondary}
        />
        <mesh
          ref={ringCRef}
          rotation={[0.18, -0.5, Math.PI * 0.46]}
          geometry={geometries.ringGeo}
          material={materials.ringSecondary}
        />
      </group>
    </Float>
  );
}

const NEURAL_BOUND_RADIUS = 1.875;
const NEURAL_FOV = 38;
const NEURAL_ELEV_RAD = 0.08;

/**
 * Dynamically adapts camera distance to the live container aspect ratio so the
 * complete Neural Intelligence Sculpture (core, rings, outer nodes, pathways,
 * and floating motion) always fits comfortably with balanced padding.
 */
function ResponsiveNeuralCamera({ controlsRef }) {
  const { camera, size, invalidate } = useThree();

  useEffect(() => {
    const aspect = Math.max(0.55, size.width / Math.max(size.height, 1));
    const vHalf = Math.tan((NEURAL_FOV * Math.PI) / 360);
    const effHalf = Math.min(vHalf, vHalf * aspect);
    const dist = NEURAL_BOUND_RADIUS / 0.83 / Math.sin(Math.atan(effHalf));

    camera.fov = NEURAL_FOV;
    camera.position.set(0, Math.sin(NEURAL_ELEV_RAD) * dist, Math.cos(NEURAL_ELEV_RAD) * dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();

    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }

    invalidate();
  }, [camera, size.width, size.height, controlsRef, invalidate]);

  return null;
}

export default function NeuralIntelligenceScene({ themeColors, reducedMotion = false }) {
  const isDark = Boolean(themeColors.isDark);
  const controlsRef = useRef(null);
  return (
    <>
      <ambientLight intensity={isDark ? 0.56 : 0.86} />
      <directionalLight
        position={[5, 6, 5]}
        intensity={isDark ? 1.3 : 1.15}
        color={themeColors.text}
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={isDark ? 0.85 : 0.35}
        color={themeColors.accent}
      />
      <pointLight
        position={[3, -3, -2]}
        intensity={isDark ? 0.6 : 0.25}
        color={themeColors.accentSecondary || themeColors.secondary}
      />
      <ResponsiveNeuralCamera controlsRef={controlsRef} />
      <NeuralCore themeColors={themeColors} reducedMotion={reducedMotion} />
      <OrbitControls
        ref={controlsRef}
        target={[0, 0, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.48}
      />
    </>
  );
}
