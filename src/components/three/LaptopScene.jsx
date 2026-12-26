import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import { mixHex } from '../../config/theme';

const MODEL_PATH = '/models/mac-noUv.glb';
const KEYBOARD_OVERLAY_PATH = '/textures/keyboard-overlay.png';
const SCREEN_SIZE = [29.4, 20];
const CAMERA_ELEVATION_RAD = (18 * Math.PI) / 180;
const REST_ROT_X = 0.14;
const REST_ROT_Y = -0.28;
const REST_POS_Y = -0.52;
// Centers the open laptop's exact bounding box (derived from mac-noUv.glb nodes)
// squarely at world origin (0, 0, 0) so orbits, lid openings, and tilt stay framed.
const FRAMING_OFFSET = [0.16, -0.06, -0.56];

// Preload local model cleanly for smoother reveal
useGLTF.preload(MODEL_PATH);

/**
 * Draws a crisp, theme-adaptive editorial data-scientist workspace onto a canvas
 * (replaces the external screenshot URL with local, theme-matched artwork).
 */
function paintScreenCanvas(canvas, themeColors) {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isDark = Boolean(themeColors.isDark);
  const bg = themeColors.background;
  const surface = isDark
    ? mixHex(themeColors.surface, themeColors.text, 0.05)
    : themeColors.surfaceElevated;
  const ink = themeColors.text;
  const stone = themeColors.secondary;
  const accent = themeColors.accent;
  const rule = mixHex(bg, ink, isDark ? 0.16 : 0.13);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = rule;
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Top chrome bar
  ctx.fillStyle = surface;
  ctx.fillRect(0, 0, width, 64);
  ctx.fillStyle = rule;
  ctx.fillRect(0, 63, width, 2);

  [38, 66, 94].forEach((cx, i) => {
    ctx.beginPath();
    ctx.arc(cx, 32, 7, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? accent : stone;
    ctx.fill();
  });

  ctx.fillStyle = stone;
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('ANALYSIS_WORKSPACE.PY — DATA NOTEBOOK', 132, 38);

  // Title block
  ctx.fillStyle = accent;
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillText('01 / EXPLORATORY DATA ANALYSIS', 64, 132);

  ctx.fillStyle = ink;
  ctx.font = '700 50px "Space Grotesk", sans-serif';
  ctx.fillText('Data -> Insight', 64, 192);
  ctx.fillStyle = stone;
  ctx.font = '400 22px "Inter", sans-serif';
  ctx.fillText('Python · SQL · Power BI · Scikit-learn · FastAPI', 64, 232);

  ctx.fillStyle = rule;
  ctx.fillRect(64, 266, width - 128, 2);

  const drawCard = (x, y, w, h, label) => {
    ctx.fillStyle = surface;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = rule;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = stone;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(label, x + 22, y + 32);
  };

  // Left card: Trend curve
  drawCard(64, 298, 550, 260, 'MODEL PIPELINE — TREND CURVE');
  ctx.strokeStyle = rule;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(96, 520);
  ctx.lineTo(582, 520);
  ctx.moveTo(96, 358);
  ctx.lineTo(96, 520);
  ctx.stroke();

  const pts = [
    [110, 492],
    [176, 466],
    [244, 474],
    [312, 430],
    [382, 438],
    [454, 392],
    [522, 378],
    [570, 360],
  ];
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  pts.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  pts.forEach(([px, py], i) => {
    ctx.beginPath();
    ctx.arc(px, py, i === pts.length - 1 || i === 3 ? 7 : 5, 0, Math.PI * 2);
    ctx.fillStyle = i === pts.length - 1 || i === 3 ? accent : ink;
    ctx.fill();
  });

  // Right card: Symbolic bar distribution
  drawCard(642, 298, 318, 260, 'FEATURE IMPORTANCE');
  const bars = [0.85, 0.62, 0.94, 0.48, 0.72, 0.36];
  bars.forEach((ratio, idx) => {
    const bw = 30;
    const bx = 674 + idx * 44;
    const bh = 148 * ratio;
    const by = 516 - bh;
    ctx.fillStyle = idx === 2 ? accent : ink;
    ctx.globalAlpha = idx === 2 ? 1 : isDark ? 0.78 : 0.72;
    ctx.fillRect(bx, by, bw, bh);
    ctx.globalAlpha = 1;
  });

  // Lower code block (scrolls vertically in the screen)
  drawCard(64, 594, width - 128, 330, 'PIPELINE.PY — MODEL WORKFLOW');
  const codeLines = [
    ['import', ' pandas ', 'as', ' pd'],
    ['from', ' sklearn.ensemble ', 'import', ' RandomForestRegressor'],
    [''],
    ['def ', 'train_pipeline', '(df):'],
    ['    features = ', 'clean_and_encode(df)'],
    ['    model = ', 'RandomForestRegressor(n_estimators=200)'],
    ['    model.fit(X_train, y_train)'],
    ['    return ', 'model'],
  ];

  ctx.font = '500 21px "JetBrains Mono", monospace';
  codeLines.forEach((tokens, lineIdx) => {
    let cursorX = 96;
    const lineY = 668 + lineIdx * 32;
    tokens.forEach((tok, tokIdx) => {
      const isKeyword =
        (tokIdx === 0 && (tok.startsWith('import') || tok.startsWith('from') || tok.startsWith('def'))) ||
        tok === 'as' ||
        tok.includes('import') ||
        tok.includes('return');
      ctx.fillStyle = isKeyword ? accent : ink;
      ctx.fillText(tok, cursorX, lineY);
      cursorX += ctx.measureText(tok).width;
    });
  });
}

/**
 * Adapted 3D Laptop Scene
 * Based on the user-provided reference (Ksenia Kondrashova's Three.js laptop
 * template) adapted to React Three Fiber, local GLB/texture assets, persistent
 * materials (smooth Light/Dark theme updates without resetting animations),
 * and full GPU resource disposal.
 */
function LaptopModel({ themeColors, reducedMotion }) {
  const gltf = useGLTF(MODEL_PATH);
  const { invalidate } = useThree();
  const isDark = Boolean(themeColors.isDark);

  const macGroupRef = useRef();
  const lidGroupRef = useRef();
  const bottomGroupRef = useRef();
  const screenGlowRef = useRef();
  const floatTimeRef = useRef(0);
  const hasEnteredRef = useRef(false);
  const isDarkRef = useRef(isDark);

  isDarkRef.current = isDark;

  // Clone GLB hierarchy so React StrictMode double-mounts stay clean
  const { topClone, bottomClone } = useMemo(() => {
    let top = null;
    let bottom = null;
    gltf.scene.children.forEach((child) => {
      if (child.name === '_top') top = child.clone(true);
      if (child.name === '_bottom') bottom = child.clone(true);
    });
    return { topClone: top, bottomClone: bottom };
  }, [gltf.scene]);

  // Persistent offscreen canvas & texture (repainted in-place on theme change)
  const screenCanvasObj = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.flipY = false;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1, SCREEN_SIZE[1] / SCREEN_SIZE[0]);
    texture.offset.y = 0;
    return { canvas, texture };
  }, []);

  // Load local keyboard overlay alphaMap once
  const keyboardOverlay = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return loader.load(KEYBOARD_OVERLAY_PATH, () => {
      invalidate();
    });
  }, [invalidate]);

  // Persistent materials created once (updated in-place when theme switches
  // so active GSAP lid/screen opacity & scroll animations never reset!)
  const materials = useMemo(() => {
    const baseMetal = new THREE.MeshStandardMaterial({
      metalness: 0.68,
      roughness: 0.3,
    });

    const darkPlastic = new THREE.MeshStandardMaterial({
      roughness: 0.72,
      metalness: 0.28,
    });

    const cameraMat = new THREE.MeshBasicMaterial();

    const logoMat = new THREE.MeshStandardMaterial({
      roughness: 0.32,
      metalness: 0.35,
    });

    const keyboardMat = new THREE.MeshBasicMaterial({
      alphaMap: keyboardOverlay,
      transparent: true,
      opacity: 0.9,
    });

    const screenMat = new THREE.MeshBasicMaterial({
      map: screenCanvasObj.texture,
      transparent: true,
      opacity: reducedMotion ? 0.98 : 0,
      side: THREE.BackSide,
    });

    return { baseMetal, darkPlastic, cameraMat, logoMat, keyboardMat, screenMat };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyboardOverlay, screenCanvasObj.texture]);

  // Bind materials to exact node names from mac-noUv.glb
  useEffect(() => {
    if (topClone) {
      topClone.traverse((node) => {
        if (!node.isMesh) return;
        if (node.name === 'lid') node.material = materials.baseMetal;
        else if (node.name === 'logo') node.material = materials.logoMat;
        else if (node.name === 'screen-frame') node.material = materials.darkPlastic;
        else if (node.name === 'camera') node.material = materials.cameraMat;
      });
    }
    if (bottomClone) {
      bottomClone.traverse((node) => {
        if (!node.isMesh) return;
        if (node.name === 'base') node.material = materials.baseMetal;
        else if (
          node.name === 'legs' ||
          node.name === 'keyboard' ||
          node.name === 'inner'
        ) {
          node.material = materials.darkPlastic;
        }
      });
    }
    invalidate();
  }, [topClone, bottomClone, materials, invalidate]);

  // Update colors, lighting feel, and screen canvas IN-PLACE on theme toggle
  useEffect(() => {
    const bodyColor = themeColors.laptopBody || themeColors.surface;
    const deckColor = themeColors.laptopKeyboard || themeColors.text;

    materials.baseMetal.color.set(bodyColor);
    materials.baseMetal.metalness = isDark ? 0.78 : 0.68;
    materials.baseMetal.roughness = isDark ? 0.28 : 0.3;

    materials.darkPlastic.color.set(deckColor);
    materials.cameraMat.color.set(mixHex(deckColor, themeColors.secondary, 0.35));

    materials.logoMat.color.set(themeColors.accent);
    materials.logoMat.emissive.set(themeColors.accent);
    materials.logoMat.emissiveIntensity = isDark ? 0.45 : 0.08;

    materials.keyboardMat.color.set(isDark ? themeColors.text : themeColors.surfaceElevated);
    materials.keyboardMat.opacity = isDark ? 0.86 : 0.92;

    paintScreenCanvas(screenCanvasObj.canvas, themeColors);
    screenCanvasObj.texture.needsUpdate = true;

    if (screenGlowRef.current && materials.screenMat.opacity > 0.5) {
      screenGlowRef.current.intensity = isDark ? 0.95 : 0.35;
    }

    invalidate();
  }, [themeColors, isDark, materials, screenCanvasObj, invalidate]);

  // Cleanly dispose GPU materials & textures on unmount
  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
      screenCanvasObj.texture.dispose();
      keyboardOverlay.dispose();
    };
  }, [materials, screenCanvasObj.texture, keyboardOverlay]);

  // GSAP cinematic entrance + lid-opening + screen-on + gentle screen scroll
  useEffect(() => {
    const mac = macGroupRef.current;
    const lid = lidGroupRef.current;
    if (!mac || !lid) return undefined;

    if (reducedMotion) {
      mac.rotation.set(REST_ROT_X, REST_ROT_Y, 0);
      mac.position.set(0, REST_POS_Y, 0);
      lid.rotation.set(-0.18 * Math.PI, 0, 0);
      materials.screenMat.opacity = 0.98;
      if (screenGlowRef.current) screenGlowRef.current.intensity = isDarkRef.current ? 0.95 : 0.35;
      hasEnteredRef.current = true;
      invalidate();
      return undefined;
    }

    hasEnteredRef.current = false;
    floatTimeRef.current = 0;

    const ctx = gsap.context(() => {
      const master = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          hasEnteredRef.current = true;
        },
      });

      // Entrance tilt & gentle in-frame lift (stays fully inside viewport)
      master.fromTo(
        mac.rotation,
        { x: 0.34, y: 0.08 },
        { x: REST_ROT_X, y: REST_ROT_Y, duration: 1.35 },
        0
      );
      master.fromTo(mac.position, { y: REST_POS_Y - 0.24 }, { y: REST_POS_Y, duration: 1.05 }, 0);

      // Lid opening (adapted from reference laptopOpeningTl)
      master.fromTo(
        lid.rotation,
        { x: 0.5 * Math.PI },
        { x: -0.18 * Math.PI, duration: 1.3, ease: 'power2.out' },
        0.3
      );

      // Screen power-on fade + glow (adapted from reference screenOnTl)
      master.to(
        materials.screenMat,
        { opacity: 0.98, duration: 0.45, ease: 'power1.out' },
        0.9
      );
      if (screenGlowRef.current) {
        master.to(
          screenGlowRef.current,
          { intensity: isDarkRef.current ? 0.95 : 0.35, duration: 0.45 },
          0.9
        );
      }

      // Gentle vertical screen scroll (adapted from reference textureScrollTl)
      gsap.to(screenCanvasObj.texture.offset, {
        y: 0.28,
        duration: 3.6,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
        repeatDelay: 1.2,
        delay: 1.65,
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, materials.screenMat, screenCanvasObj.texture, invalidate]);

  // Subtle floating bob & mouse-responsive tilt after entrance completes
  useFrame((state, delta) => {
    if (reducedMotion || !macGroupRef.current) return;
    const dt = Math.min(delta, 0.05);
    floatTimeRef.current += dt;

    if (!hasEnteredRef.current) return;

    const floatY = REST_POS_Y + Math.sin((floatTimeRef.current - 1.5) * 1.15) * 0.055;
    macGroupRef.current.position.y = THREE.MathUtils.lerp(
      macGroupRef.current.position.y,
      floatY,
      dt * 2.4
    );

    // Restrained mouse-responsive tilt keeps every edge inside the camera frame
    const targetRotY = REST_ROT_Y + state.pointer.x * 0.12;
    const targetRotX = REST_ROT_X - state.pointer.y * 0.06;
    macGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      macGroupRef.current.rotation.y,
      targetRotY,
      dt * 2.2
    );
    macGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      macGroupRef.current.rotation.x,
      targetRotX,
      dt * 2.2
    );
  });

  const screenArgs = useMemo(() => [SCREEN_SIZE[0], SCREEN_SIZE[1]], []);
  const kbArgs = useMemo(() => [27.7, 11.6], []);

  return (
    <group position={FRAMING_OFFSET}>
      <group ref={macGroupRef} scale={0.095} position={[0, REST_POS_Y, 0]}>
      {/* Lid assembly */}
      <group ref={lidGroupRef}>
        {topClone && <primitive object={topClone} />}

        {/* Display screen plane (exact reference placement) */}
        <mesh
          position={[0, 10.5, -0.11]}
          rotation={[Math.PI, 0, 0]}
          material={materials.screenMat}
        >
          <planeGeometry args={screenArgs} />
        </mesh>

        {/* Dark screen backing plane */}
        <mesh
          position={[0, 10.5, -0.111]}
          rotation={[Math.PI, Math.PI, 0]}
          material={materials.darkPlastic}
        >
          <planeGeometry args={screenArgs} />
        </mesh>

        {/* Soft accent screen glow light */}
        <pointLight
          ref={screenGlowRef}
          position={[0, 10.5, 4.5]}
          intensity={0}
          distance={34}
          color={themeColors.accent}
        />
      </group>

      {/* Base assembly */}
      <group ref={bottomGroupRef}>
        {bottomClone && <primitive object={bottomClone} />}

        {/* Keyboard overlay plane (exact reference placement) */}
        <mesh
          position={[0, 0.045, 7.21]}
          rotation={[-0.5 * Math.PI, 0, 0]}
          material={materials.keyboardMat}
        >
          <planeGeometry args={kbArgs} />
        </mesh>
      </group>
      </group>
    </group>
  );
}

/**
 * Dynamically frames the camera distance from the container's live aspect ratio
 * so the complete laptop (screen, bezel, hinge, keyboard, trackpad, base, and edges)
 * remains comfortably inside the viewport on mobile, tablet, laptop, and desktop.
 */
function ResponsiveCameraRig({ controlsRef }) {
  const { camera, size, invalidate } = useThree();

  useEffect(() => {
    const aspect = Math.max(0.55, size.width / Math.max(size.height, 1));
    const dist = Math.max(7.45, 7.65 / aspect);

    camera.fov = 36;
    camera.position.set(
      0,
      Math.sin(CAMERA_ELEVATION_RAD) * dist,
      Math.cos(CAMERA_ELEVATION_RAD) * dist
    );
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

export default function LaptopScene({ themeColors, reducedMotion = false }) {
  const isDark = Boolean(themeColors.isDark);
  const controlsRef = useRef(null);

  return (
    <>
      {/* Studio lighting + procedural Lightformers (zero external HDR dependency) */}
      <ambientLight intensity={isDark ? 0.58 : 0.8} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={isDark ? 1.5 : 1.3}
        color={themeColors.text}
      />
      <directionalLight
        position={[-5, 2, -3]}
        intensity={isDark ? 0.78 : 0.52}
        color={isDark ? themeColors.accent : themeColors.secondary}
      />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={isDark ? 1.9 : 2.3}
          position={[0, 6, 4]}
          scale={[12, 4, 1]}
          rotation={[Math.PI / 3, 0, 0]}
          color={themeColors.background}
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 1.25 : 0.95}
          position={[-6, 2, 2]}
          scale={[6, 6, 1]}
          rotation={[0, Math.PI / 2, 0]}
          color={isDark ? themeColors.accent : themeColors.text}
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 0.9 : 0.8}
          position={[6, 3, -2]}
          scale={[8, 4, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          color={themeColors.secondary}
        />
      </Environment>

      <ResponsiveCameraRig controlsRef={controlsRef} />

      <LaptopModel themeColors={themeColors} reducedMotion={reducedMotion} />

      <OrbitControls
        ref={controlsRef}
        target={[0, 0, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.055}
        rotateSpeed={0.45}
        minPolarAngle={Math.PI * 0.2}
        maxPolarAngle={Math.PI * 0.56}
      />
    </>
  );
}
