import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { mixHex } from '../../config/theme';

/**
 * Stylized 3D Illustration: Professional Man Working on a Laptop
 * Pure Three.js articulated character & modern studio desk vignette:
 *  - Grounded circular studio pedestal
 *  - Ergonomic chair with 5-star caster base, gas lift, seat cushion, curved backrest
 *  - Properly proportioned developer leaning slightly forward (head, sculpted hair,
 *    glasses, ears, calm blinking eyes, crewneck sweater, trousers, sneakers)
 *  - Articulated upper arms, forearms, and hands positioned naturally over keyboard
 *  - Minimalist desk with open sleek laptop, subtle screen glow, notebook & coffee mug
 *  - Gentle idle breathing, head nod, eye blink, and alternating typing motion
 *    animated purely inside useFrame (zero React state updates, zero GC churn)
 */
const DEFAULT_ROT_Y = -0.68; // Crisp 3/4 side-front silhouette showing man + laptop + screen glow
const REST_POS_Y = 0.08;
const UP_VEC = new THREE.Vector3(0, 1, 0);

function makeLimbTransform(a, b) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const mid = new THREE.Vector3().addVectors(va, vb).multiplyScalar(0.5);
  const dir = new THREE.Vector3().subVectors(vb, va);
  const len = dir.length();
  dir.normalize();
  const quat = new THREE.Quaternion().setFromUnitVectors(UP_VEC, dir);
  return { position: [mid.x, mid.y, mid.z], quaternion: quat, len };
}

// Compute exact shoulder -> elbow -> wrist coordinates in torsoRef local space
// so sleeves, cuffs, and typing hands meet with zero gaps right over the keyboard.
const TORSO_POS = [0, -0.14, -0.38];
const TORSO_ROT_X = 0.16;
function worldToTorsoLocal([wx, wy, wz]) {
  const c = Math.cos(TORSO_ROT_X);
  const s = Math.sin(TORSO_ROT_X);
  const dy = wy - TORSO_POS[1];
  const dz = wz - TORSO_POS[2];
  return [wx - TORSO_POS[0], dy * c + dz * s, -dy * s + dz * c];
}

const LEFT_SHOULDER = [-0.30, 0.44, 0.02];
const LEFT_ELBOW = [-0.32, 0.19, 0.21];
const LEFT_WRIST = worldToTorsoLocal([-0.15, -0.032, 0.34]);

const RIGHT_SHOULDER = [0.30, 0.44, 0.02];
const RIGHT_ELBOW = [0.32, 0.19, 0.21];
const RIGHT_WRIST = worldToTorsoLocal([0.15, -0.032, 0.34]);

function DeveloperVignette({ themeColors, reducedMotion }) {
  const rootRef = useRef();
  const torsoRef = useRef();
  const headRef = useRef();
  const leftHandRef = useRef();
  const rightHandRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const screenGlowRef = useRef();
  const elapsedRef = useRef(0);
  const { invalidate } = useThree();
  const isDark = Boolean(themeColors.isDark);

  const primary = themeColors.accent;
  const secondary = themeColors.accentSecondary || themeColors.secondary;

  // Persistent screen canvas texture painted with crisp minimal analytics bars/code
  const screenObj = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return { canvas, texture };
  }, []);

  const paintMiniScreen = (canvas, colors, dark) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const bg = dark ? mixHex(colors.background, colors.accent, 0.14) : mixHex(colors.surface, colors.accent, 0.08);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top bar
    ctx.fillStyle = dark ? mixHex(bg, '#FFFFFF', 0.08) : mixHex(bg, '#000000', 0.06);
    ctx.fillRect(0, 0, canvas.width, 28);
    ctx.fillStyle = colors.accent;
    ctx.beginPath();
    ctx.arc(18, 14, 5, 0, Math.PI * 2);
    ctx.fill();

    // Symbolic code lines (left)
    const lineColor = dark ? colors.text : colors.text;
    const widths = [148, 120, 170, 96, 156, 112, 138];
    widths.forEach((w, i) => {
      ctx.fillStyle = i % 3 === 0 ? colors.accent : i % 3 === 1 ? (colors.accentSecondary || colors.secondary) : lineColor;
      ctx.globalAlpha = i % 3 === 2 ? 0.45 : 0.9;
      ctx.fillRect(28, 56 + i * 32, w, 10);
    });
    ctx.globalAlpha = 1;

    // Symbolic chart panel (right)
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(240, 54, 244, 224);
    const bars = [0.42, 0.72, 0.56, 0.88, 0.65, 0.94];
    bars.forEach((ratio, i) => {
      const bh = 165 * ratio;
      ctx.fillStyle = i === 3 || i === 5 ? colors.accent : colors.accentSecondary || colors.secondary;
      ctx.globalAlpha = i === 3 || i === 5 ? 0.95 : 0.58;
      ctx.fillRect(262 + i * 35, 256 - bh, 20, bh);
    });
    ctx.globalAlpha = 1;
  };

  // Shared reusable geometries (disposed cleanly on unmount)
  const geos = useMemo(() => ({
    // Studio pedestal (compact footprint so the character & laptop fill the frame cleanly)
    plinth: new THREE.CylinderGeometry(1.36, 1.42, 0.08, 48),
    plinthTrim: new THREE.TorusGeometry(1.39, 0.012, 10, 64),

    // Desk
    deskTop: new THREE.BoxGeometry(1.96, 0.07, 0.86),
    deskEdge: new THREE.BoxGeometry(1.98, 0.016, 0.88),
    deskLeg: new THREE.CylinderGeometry(0.024, 0.018, 0.94, 12),

    // Desk props
    mugBody: new THREE.CylinderGeometry(0.058, 0.05, 0.13, 18),
    mugBand: new THREE.CylinderGeometry(0.06, 0.057, 0.042, 18),
    mugHandle: new THREE.TorusGeometry(0.036, 0.009, 8, 18, Math.PI * 1.25),
    notebook: new THREE.BoxGeometry(0.32, 0.026, 0.42),
    notebookStrip: new THREE.BoxGeometry(0.035, 0.03, 0.422),
    pen: new THREE.CylinderGeometry(0.007, 0.007, 0.24, 8),

    // Chair
    chairHub: new THREE.CylinderGeometry(0.06, 0.07, 0.06, 16),
    chairStem: new THREE.CylinderGeometry(0.036, 0.042, 0.52, 16),
    chairSpoke: new THREE.BoxGeometry(0.38, 0.028, 0.034),
    caster: new THREE.CylinderGeometry(0.034, 0.034, 0.028, 12),
    chairSeat: new THREE.BoxGeometry(0.62, 0.09, 0.58),
    chairSeatRim: new THREE.CapsuleGeometry(0.045, 0.53, 6, 12),
    chairSpine: new THREE.BoxGeometry(0.065, 0.54, 0.036),
    chairBack: new THREE.BoxGeometry(0.56, 0.54, 0.065),
    chairBackTop: new THREE.CapsuleGeometry(0.032, 0.5, 6, 12),

    // Character body
    pelvis: new THREE.CapsuleGeometry(0.155, 0.26, 10, 18),
    thigh: new THREE.CapsuleGeometry(0.105, 0.4, 10, 16),
    calf: new THREE.CapsuleGeometry(0.082, 0.44, 10, 16),
    shoeUpper: new THREE.CapsuleGeometry(0.072, 0.14, 8, 14),
    shoeSole: new THREE.BoxGeometry(0.14, 0.034, 0.27),
    torso: new THREE.CapsuleGeometry(0.215, 0.34, 12, 22),
    chestBridge: new THREE.CapsuleGeometry(0.14, 0.34, 10, 18),
    waistHem: new THREE.CylinderGeometry(0.21, 0.205, 0.07, 22),
    collar: new THREE.TorusGeometry(0.115, 0.026, 10, 24),
    neck: new THREE.CylinderGeometry(0.068, 0.082, 0.16, 16),
    head: new THREE.SphereGeometry(0.215, 28, 28),
    ear: new THREE.SphereGeometry(0.042, 12, 12),
    nose: new THREE.CapsuleGeometry(0.018, 0.034, 6, 10),
    eye: new THREE.SphereGeometry(0.018, 12, 12),
    brow: new THREE.BoxGeometry(0.056, 0.013, 0.015),
    glassRim: new THREE.TorusGeometry(0.05, 0.008, 8, 24),
    glassBridge: new THREE.BoxGeometry(0.032, 0.009, 0.01),
    glassArm: new THREE.BoxGeometry(0.008, 0.009, 0.14),
    hairMain: new THREE.SphereGeometry(0.224, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairBack: new THREE.SphereGeometry(0.212, 20, 18),
    hairWave: new THREE.CapsuleGeometry(0.075, 0.22, 8, 14),
    shoulder: new THREE.SphereGeometry(0.105, 16, 16),
    elbow: new THREE.SphereGeometry(0.08, 14, 14),
    upperArmL: new THREE.CapsuleGeometry(0.078, Math.max(0.06, makeLimbTransform(LEFT_SHOULDER, LEFT_ELBOW).len - 0.12), 10, 16),
    forearmL: new THREE.CapsuleGeometry(0.064, Math.max(0.08, makeLimbTransform(LEFT_ELBOW, LEFT_WRIST).len - 0.1), 10, 16),
    cuff: new THREE.TorusGeometry(0.06, 0.016, 8, 18),
    hand: new THREE.SphereGeometry(0.056, 14, 14),
    thumb: new THREE.CapsuleGeometry(0.018, 0.038, 6, 10),

    // Laptop on desk
    laptopBase: new THREE.BoxGeometry(0.84, 0.028, 0.54),
    keyboardPad: new THREE.BoxGeometry(0.68, 0.008, 0.24),
    trackpad: new THREE.BoxGeometry(0.22, 0.006, 0.12),
    laptopLid: new THREE.BoxGeometry(0.84, 0.52, 0.024),
    screenBezel: new THREE.PlaneGeometry(0.77, 0.45),
    lidDot: new THREE.CircleGeometry(0.032, 20),
  }), []);

  const armRig = useMemo(() => ({
    upperL: makeLimbTransform(LEFT_SHOULDER, LEFT_ELBOW),
    foreL: makeLimbTransform(LEFT_ELBOW, LEFT_WRIST),
    upperR: makeLimbTransform(RIGHT_SHOULDER, RIGHT_ELBOW),
    foreR: makeLimbTransform(RIGHT_ELBOW, RIGHT_WRIST),
  }), []);

  // Persistent materials updated in-place on Light/Dark switch (zero reload)
  const mats = useMemo(() => ({
    plinth: new THREE.MeshStandardMaterial({ roughness: 0.76, metalness: 0.08 }),
    plinthTrim: new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.5 }),
    deskTop: new THREE.MeshStandardMaterial({ roughness: 0.58, metalness: 0.08 }),
    deskLeg: new THREE.MeshStandardMaterial({ roughness: 0.34, metalness: 0.65 }),
    metal: new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.72 }),
    chairFabric: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0.04 }),
    sweater: new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0.04 }),
    sweaterTrim: new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0.05 }),
    pants: new THREE.MeshStandardMaterial({ roughness: 0.86, metalness: 0.04 }),
    shoeUpper: new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.06 }),
    shoeSole: new THREE.MeshStandardMaterial({ roughness: 0.84, metalness: 0.02 }),
    skin: new THREE.MeshStandardMaterial({ color: '#D6A182', roughness: 0.68, metalness: 0.02 }),
    hair: new THREE.MeshStandardMaterial({ color: '#222022', roughness: 0.84, metalness: 0.06 }),
    eye: new THREE.MeshStandardMaterial({ color: '#14171A', roughness: 0.25, metalness: 0.1 }),
    glasses: new THREE.MeshStandardMaterial({ roughness: 0.28, metalness: 0.7 }),
    laptopBody: new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.74 }),
    keyboard: new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0.18 }),
    screen: new THREE.MeshBasicMaterial({ map: screenObj.texture }),
    accent: new THREE.MeshStandardMaterial({ roughness: 0.36, metalness: 0.25 }),
    secondary: new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.2 }),
    mug: new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.08 }),
    notebook: new THREE.MeshStandardMaterial({ roughness: 0.72, metalness: 0.04 }),
  }), [screenObj.texture]);

  useEffect(() => {
    mats.plinth.color.set(isDark ? themeColors.surface : mixHex(themeColors.backgroundAlt, themeColors.surface, 0.4));
    mats.plinthTrim.color.set(isDark ? themeColors.borderStrong : themeColors.border);

    mats.deskTop.color.set(isDark ? mixHex(themeColors.surfaceElevated, '#6B5A49', 0.28) : '#E2D4C0');
    mats.deskLeg.color.set(isDark ? mixHex(themeColors.text, themeColors.surface, 0.55) : '#3A4246');
    mats.metal.color.set(isDark ? '#8C979A' : '#555E62');

    mats.chairFabric.color.set(isDark ? mixHex(themeColors.surfaceElevated, themeColors.text, 0.08) : '#2F393D');

    mats.sweater.color.set(primary);
    mats.sweaterTrim.color.set(mixHex(primary, '#000000', isDark ? 0.24 : 0.18));

    mats.pants.color.set(isDark ? '#252E32' : '#253035');
    mats.shoeUpper.color.set(isDark ? '#323C40' : '#3C464A');
    mats.shoeSole.color.set(isDark ? '#D9D6CE' : '#F6F4EF');

    mats.glasses.color.set(isDark ? '#B9C2C4' : '#202628');

    mats.laptopBody.color.set(isDark ? '#AEB6B9' : '#CFD3D6');
    mats.keyboard.color.set('#181C1E');

    mats.accent.color.set(primary);
    mats.accent.emissive.set(primary);
    mats.accent.emissiveIntensity = isDark ? 0.48 : 0.1;

    mats.secondary.color.set(secondary);
    mats.secondary.emissive.set(secondary);
    mats.secondary.emissiveIntensity = isDark ? 0.28 : 0.06;

    mats.mug.color.set(isDark ? '#E8E4DC' : '#FAF8F4');
    mats.notebook.color.set(isDark ? '#232B2E' : '#F2EFE8');

    paintMiniScreen(screenObj.canvas, themeColors, isDark);
    screenObj.texture.needsUpdate = true;

    invalidate();
  }, [mats, isDark, primary, secondary, themeColors, screenObj, invalidate]);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
      Object.values(mats).forEach((m) => m.dispose());
      screenObj.texture.dispose();
    };
  }, [geos, mats, screenObj.texture]);

  // Restrained, lifelike developer idle & typing animation (zero state updates)
  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    if (rootRef.current) {
      const targetRotY = DEFAULT_ROT_Y + state.pointer.x * 0.14;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 2.2);
      rootRef.current.position.y = REST_POS_Y + Math.sin(t * 0.9) * 0.022;
    }

    // Subtle breathing in upper torso
    if (torsoRef.current) {
      torsoRef.current.rotation.x = 0.16 + Math.sin(t * 1.35) * 0.018;
      torsoRef.current.scale.set(1 + Math.sin(t * 1.35) * 0.008, 1 + Math.sin(t * 1.35) * 0.006, 1);
    }

    // Subtle natural head focus shift
    if (headRef.current) {
      headRef.current.rotation.x = 0.24 + Math.sin(t * 0.72) * 0.032;
      headRef.current.rotation.y = Math.sin(t * 0.48) * 0.055;
    }

    // Natural alternating typing rhythm over keyboard
    if (leftHandRef.current && rightHandRef.current) {
      const typeL = Math.max(0, Math.sin(t * 7.2)) * 0.018;
      const typeR = Math.max(0, Math.sin(t * 7.2 + Math.PI * 0.85)) * 0.018;
      leftHandRef.current.position.y = -0.028 - typeL;
      leftHandRef.current.position.z = 0.34 + Math.sin(t * 2.4) * 0.01;
      rightHandRef.current.position.y = -0.028 - typeR;
      rightHandRef.current.position.z = 0.34 + Math.cos(t * 2.1) * 0.01;
    }

    // Calm periodic eye blink (~4.6s cycle)
    const blinkCycle = t % 4.6;
    const blinkScale = blinkCycle > 4.44 ? 0.14 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = blinkScale;
      rightEyeRef.current.scale.y = blinkScale;
    }

    // Soft screen glow flicker while typing
    if (screenGlowRef.current) {
      screenGlowRef.current.intensity = (isDark ? 0.65 : 0.22) + Math.sin(t * 2.3) * 0.04;
    }
  });

  const deskLegCoords = [
    [-0.84, -0.32],
    [0.84, -0.32],
    [-0.84, 0.32],
    [0.84, 0.32],
  ];

  const spokeAngles = [0, 1, 2, 3, 4].map((i) => (i / 5) * Math.PI * 2);

  return (
    <group ref={rootRef} rotation={[0, DEFAULT_ROT_Y, 0]} position={[0, REST_POS_Y, 0]} scale={1.0}>
      {/* Grounded Studio Pedestal */}
      <mesh position={[0, -1.1, 0.1]} geometry={geos.plinth} material={mats.plinth} />
      <mesh position={[0, -1.06, 0.1]} rotation={[Math.PI / 2, 0, 0]} geometry={geos.plinthTrim} material={mats.plinthTrim} />

      {/* Minimalist Studio Desk */}
      <group position={[0, 0, 0.56]}>
        <mesh position={[0, -0.135, 0]} geometry={geos.deskTop} material={mats.deskTop} />
        <mesh position={[0, -0.165, 0]} geometry={geos.deskEdge} material={mats.plinthTrim} />
        {deskLegCoords.map(([lx, lz], i) => (
          <mesh key={i} position={[lx, -0.61, lz]} geometry={geos.deskLeg} material={mats.deskLeg} />
        ))}

        {/* Coffee mug (right side) */}
        <group position={[0.72, -0.035, 0.06]}>
          <mesh geometry={geos.mugBody} material={mats.mug} />
          <mesh position={[0, -0.005, 0]} geometry={geos.mugBand} material={mats.accent} />
          <mesh position={[0.064, 0.005, 0]} rotation={[0, 0, -Math.PI * 0.52]} geometry={geos.mugHandle} material={mats.mug} />
        </group>

        {/* Closed notebook & pen (left side) */}
        <group position={[-0.7, -0.087, 0.05]} rotation={[0, 0.16, 0]}>
          <mesh geometry={geos.notebook} material={mats.notebook} />
          <mesh position={[-0.145, 0.001, 0]} geometry={geos.notebookStrip} material={mats.secondary} />
          <mesh position={[0.2, 0.005, -0.02]} rotation={[Math.PI / 2, 0, -0.18]} geometry={geos.pen} material={mats.accent} />
        </group>

        {/* Open Sleek Laptop (facing the man at -Z) */}
        <group position={[0, -0.086, -0.12]}>
          <mesh geometry={geos.laptopBase} material={mats.laptopBody} />
          <mesh position={[0, 0.015, -0.05]} geometry={geos.keyboardPad} material={mats.keyboard} />
          <mesh position={[0, 0.015, 0.14]} geometry={geos.trackpad} material={mats.plinthTrim} />

          {/* Hinged Display Lid facing -Z toward developer */}
          <group position={[0, 0.014, 0.25]} rotation={[0.28, 0, 0]}>
            <mesh position={[0, 0.255, 0]} geometry={geos.laptopLid} material={mats.laptopBody} />
            <mesh position={[0, 0.255, -0.013]} rotation={[0, Math.PI, 0]} geometry={geos.screenBezel} material={mats.screen} />
            {/* Brand accent dot on lid outer back */}
            <mesh position={[0, 0.27, 0.013]} geometry={geos.lidDot} material={mats.accent} />
            <pointLight
              ref={screenGlowRef}
              position={[0, 0.26, -0.34]}
              intensity={isDark ? 0.65 : 0.22}
              distance={2.6}
              color={primary}
            />
          </group>
        </group>
      </group>

      {/* Ergonomic Office Chair */}
      <group position={[0, 0, -0.46]}>
        <mesh position={[0, -0.96, 0]} geometry={geos.chairHub} material={mats.metal} />
        <mesh position={[0, -0.68, 0]} geometry={geos.chairStem} material={mats.metal} />
        {spokeAngles.map((angle, i) => (
          <group key={i} rotation={[0, angle, 0]}>
            <mesh position={[0.19, -0.985, 0]} rotation={[0, 0, -0.08]} geometry={geos.chairSpoke} material={mats.metal} />
            <mesh position={[0.37, -1.03, 0]} rotation={[Math.PI / 2, 0, 0]} geometry={geos.caster} material={mats.keyboard} />
          </group>
        ))}

        {/* Seat Cushion */}
        <mesh position={[0, -0.4, 0.04]} geometry={geos.chairSeat} material={mats.chairFabric} />
        <mesh position={[0, -0.4, 0.32]} rotation={[0, 0, Math.PI / 2]} geometry={geos.chairSeatRim} material={mats.chairFabric} />

        {/* Backrest & Spine */}
        <mesh position={[0, -0.14, -0.28]} rotation={[-0.14, 0, 0]} geometry={geos.chairSpine} material={mats.metal} />
        <mesh position={[0, 0.02, -0.3]} rotation={[-0.12, 0, 0]} geometry={geos.chairBack} material={mats.chairFabric} />
        <mesh position={[0, 0.29, -0.33]} rotation={[0, 0, Math.PI / 2]} geometry={geos.chairBackTop} material={mats.chairFabric} />
      </group>

      {/* Seated Professional Developer Character */}
      <group position={[0, 0, 0]}>
        {/* Pelvis seated solidly on chair cushion */}
        <mesh position={[0, -0.24, -0.38]} rotation={[0, 0, Math.PI / 2]} geometry={geos.pelvis} material={mats.pants} />

        {/* Left & Right Thighs extending forward beneath desk */}
        <mesh position={[-0.155, -0.245, -0.1]} rotation={[Math.PI / 2, 0, 0]} geometry={geos.thigh} material={mats.pants} />
        <mesh position={[0.155, -0.245, -0.1]} rotation={[Math.PI / 2, 0, 0]} geometry={geos.thigh} material={mats.pants} />

        {/* Left & Right Calves dropping to floor */}
        <mesh position={[-0.155, -0.62, 0.2]} geometry={geos.calf} material={mats.pants} />
        <mesh position={[0.155, -0.62, 0.2]} geometry={geos.calf} material={mats.pants} />

        {/* Sneakers resting cleanly on pedestal top (y = -1.06) */}
        {[-0.155, 0.155].map((sx, idx) => (
          <group key={idx} position={[sx, -1.005, 0.28]}>
            <mesh position={[0, 0.025, 0.01]} rotation={[Math.PI / 2, 0, 0]} geometry={geos.shoeUpper} material={mats.shoeUpper} />
            <mesh position={[0, -0.036, 0.015]} geometry={geos.shoeSole} material={mats.shoeSole} />
          </group>
        ))}

        {/* Articulated Upper Body leaning gently forward toward laptop */}
        <group ref={torsoRef} position={[0, -0.14, -0.38]} rotation={[0.16, 0, 0]}>
          <mesh position={[0, 0.02, 0]} geometry={geos.waistHem} material={mats.sweaterTrim} />
          <mesh position={[0, 0.26, 0]} geometry={geos.torso} material={mats.sweater} />
          <mesh position={[0, 0.44, 0]} rotation={[0, 0, Math.PI / 2]} geometry={geos.chestBridge} material={mats.sweater} />
          <mesh position={[0, 0.56, 0.01]} rotation={[Math.PI / 2, 0, 0]} geometry={geos.collar} material={mats.sweaterTrim} />

          {/* Neck */}
          <mesh position={[0, 0.64, 0.02]} geometry={geos.neck} material={mats.skin} />

          {/* Head + Hair + Minimal Facial Details + Glasses */}
          <group ref={headRef} position={[0, 0.86, 0.04]} rotation={[0.24, 0, 0]}>
            <mesh scale={[0.94, 1.05, 0.98]} geometry={geos.head} material={mats.skin} />

            {/* Ears */}
            <mesh position={[-0.205, -0.01, 0]} geometry={geos.ear} material={mats.skin} />
            <mesh position={[0.205, -0.01, 0]} geometry={geos.ear} material={mats.skin} />

            {/* Sculpted smart-casual hair */}
            <mesh position={[0, 0.04, -0.01]} scale={[1.01, 1.02, 1.02]} geometry={geos.hairMain} material={mats.hair} />
            <mesh position={[0, 0.05, -0.06]} scale={[0.95, 0.88, 0.82]} geometry={geos.hairBack} material={mats.hair} />
            <mesh position={[0.02, 0.2, 0.08]} rotation={[0.25, 0.1, Math.PI / 2 + 0.12]} geometry={geos.hairWave} material={mats.hair} />

            {/* Minimal facial features */}
            <mesh position={[0, -0.02, 0.205]} rotation={[0.22, 0, 0]} geometry={geos.nose} material={mats.skin} />
            <mesh ref={leftEyeRef} position={[-0.072, 0.015, 0.19]} geometry={geos.eye} material={mats.eye} />
            <mesh ref={rightEyeRef} position={[0.072, 0.015, 0.19]} geometry={geos.eye} material={mats.eye} />
            <mesh position={[-0.072, 0.068, 0.188]} rotation={[0, 0, 0.08]} geometry={geos.brow} material={mats.hair} />
            <mesh position={[0.072, 0.068, 0.188]} rotation={[0, 0, -0.08]} geometry={geos.brow} material={mats.hair} />

            {/* Subtle modern eyeglasses */}
            <group position={[0, 0.015, 0.205]}>
              <mesh position={[-0.072, 0, 0]} geometry={geos.glassRim} material={mats.glasses} />
              <mesh position={[0.072, 0, 0]} geometry={geos.glassRim} material={mats.glasses} />
              <mesh position={[0, 0.008, 0]} geometry={geos.glassBridge} material={mats.glasses} />
              <mesh position={[-0.125, 0.006, -0.075]} rotation={[0, 0.18, 0]} geometry={geos.glassArm} material={mats.glasses} />
              <mesh position={[0.125, 0.006, -0.075]} rotation={[0, -0.18, 0]} geometry={geos.glassArm} material={mats.glasses} />
            </group>
          </group>

          {/* Left Arm: exact Shoulder -> Elbow -> Wrist */}
          <mesh position={LEFT_SHOULDER} geometry={geos.shoulder} material={mats.sweater} />
          <mesh position={armRig.upperL.position} quaternion={armRig.upperL.quaternion} geometry={geos.upperArmL} material={mats.sweater} />
          <mesh position={LEFT_ELBOW} geometry={geos.elbow} material={mats.sweater} />
          <mesh position={armRig.foreL.position} quaternion={armRig.foreL.quaternion} geometry={geos.forearmL} material={mats.sweater} />
          <mesh position={LEFT_WRIST} quaternion={armRig.foreL.quaternion} geometry={geos.cuff} material={mats.sweaterTrim} />

          {/* Right Arm: exact Shoulder -> Elbow -> Wrist */}
          <mesh position={RIGHT_SHOULDER} geometry={geos.shoulder} material={mats.sweater} />
          <mesh position={armRig.upperR.position} quaternion={armRig.upperR.quaternion} geometry={geos.upperArmL} material={mats.sweater} />
          <mesh position={RIGHT_ELBOW} geometry={geos.elbow} material={mats.sweater} />
          <mesh position={armRig.foreR.position} quaternion={armRig.foreR.quaternion} geometry={geos.forearmL} material={mats.sweater} />
          <mesh position={RIGHT_WRIST} quaternion={armRig.foreR.quaternion} geometry={geos.cuff} material={mats.sweaterTrim} />
        </group>

        {/* Animated Typing Hands hovering cleanly over the laptop keyboard */}
        <group ref={leftHandRef} position={[-0.15, -0.028, 0.34]} rotation={[0.15, -0.22, 0]}>
          <mesh scale={[0.92, 0.56, 1.2]} geometry={geos.hand} material={mats.skin} />
          <mesh position={[0.046, -0.005, -0.01]} rotation={[0, 0, -0.9]} geometry={geos.thumb} material={mats.skin} />
        </group>

        <group ref={rightHandRef} position={[0.15, -0.028, 0.34]} rotation={[0.15, 0.22, 0]}>
          <mesh scale={[0.92, 0.56, 1.2]} geometry={geos.hand} material={mats.skin} />
          <mesh position={[-0.046, -0.005, -0.01]} rotation={[0, 0, 0.9]} geometry={geos.thumb} material={mats.skin} />
        </group>
      </group>
    </group>
  );
}

const DEV_BOUND_RADIUS = 1.85;
const DEV_FOV = 36;
const DEV_ELEV_RAD = 0.22;
const DEV_TARGET_Y = -0.02;

/**
 * Dynamically adapts camera distance to the canvas aspect ratio using the
 * full vignette bounding sphere so the complete character, chair, desk,
 * laptop, legs, shoes, and pedestal stay comfortably framed on every device
 * and throughout all idle/typing/orbit animations.
 */
function ResponsiveCharacterCamera({ controlsRef }) {
  const { camera, size, invalidate } = useThree();

  useEffect(() => {
    const aspect = Math.max(0.55, size.width / Math.max(size.height, 1));
    const vHalf = Math.tan((DEV_FOV * Math.PI) / 360);
    const effHalf = Math.min(vHalf, vHalf * aspect);
    const dist = DEV_BOUND_RADIUS / 0.85 / Math.sin(Math.atan(effHalf));

    camera.fov = DEV_FOV;
    camera.position.set(
      0,
      DEV_TARGET_Y + Math.sin(DEV_ELEV_RAD) * dist,
      Math.cos(DEV_ELEV_RAD) * dist
    );
    camera.lookAt(0, DEV_TARGET_Y, 0);
    camera.updateProjectionMatrix();

    if (controlsRef.current) {
      controlsRef.current.target.set(0, DEV_TARGET_Y, 0);
      controlsRef.current.update();
    }

    invalidate();
  }, [camera, size.width, size.height, controlsRef, invalidate]);

  return null;
}

export default function ManWorkingOnLaptopScene({ themeColors, reducedMotion = false }) {
  const isDark = Boolean(themeColors.isDark);
  const controlsRef = useRef(null);

  return (
    <>
      <ambientLight intensity={isDark ? 0.62 : 0.9} />
      <directionalLight
        position={[4.5, 7, 5.5]}
        intensity={isDark ? 1.38 : 1.22}
        color={themeColors.text}
      />
      <directionalLight
        position={[-4.5, 3, -3]}
        intensity={isDark ? 0.72 : 0.45}
        color={isDark ? themeColors.accent : themeColors.secondary}
      />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={isDark ? 1.4 : 1.9}
          position={[0, 6, 4]}
          scale={[10, 4, 1]}
          rotation={[Math.PI / 3, 0, 0]}
          color={themeColors.background}
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 0.9 : 0.7}
          position={[-6, 2, 2]}
          scale={[6, 5, 1]}
          rotation={[0, Math.PI / 2, 0]}
          color={themeColors.accent}
        />
      </Environment>

      <ResponsiveCharacterCamera controlsRef={controlsRef} />
      <DeveloperVignette themeColors={themeColors} reducedMotion={reducedMotion} />

      <OrbitControls
        ref={controlsRef}
        target={[0, DEV_TARGET_Y, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.055}
        rotateSpeed={0.45}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.54}
      />
    </>
  );
}
