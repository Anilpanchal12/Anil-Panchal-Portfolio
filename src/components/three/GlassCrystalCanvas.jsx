import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useThemeColors } from '../../hooks/useThemeColors';
import { EditorialFallbackVisual, SceneErrorBoundary } from './SceneErrorBoundary';
import ThreeSkeleton from '../ThreeSkeleton';

// Hosts the adapted 3D Laptop scene with a completely transparent background
const LaptopScene = lazy(() => import('./LaptopScene'));

const DEFAULT_CAMERA = { position: [0, 2.3, 7.09], fov: 36 };

export default function GlassCrystalCanvas({
  className = 'h-64',
  camera = DEFAULT_CAMERA,
}) {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const themeColors = useThemeColors();
  const [contextLost, setContextLost] = useState(false);
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  if (!webglSupported || contextLost) {
    return (
      <div className={`w-full bg-transparent ${className}`}>
        <EditorialFallbackVisual variant="laptop" transparent />
      </div>
    );
  }

  return (
    <SceneErrorBoundary
      variant="laptop"
      fallback={<EditorialFallbackVisual variant="laptop" transparent />}
    >
      <div
        className={`relative w-full min-w-0 max-w-full cursor-grab overflow-visible bg-transparent active:cursor-grabbing ${className}`}
        role="img"
        aria-label="Interactive 3D laptop displaying a data analysis workspace"
      >
        <Suspense
          fallback={<ThreeSkeleton label="Loading 3D laptop" variant="laptop" transparent />}
        >
          <Canvas
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              background: 'transparent',
            }}
            dpr={[1, 1.5]}
            camera={camera}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            frameloop={reducedMotion ? 'demand' : 'always'}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
              cleanupRef.current?.();
              const onLost = (e) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              gl.domElement.addEventListener('webglcontextlost', onLost);
              gl.domElement.addEventListener('webglcontextrestored', onRestored);
              cleanupRef.current = () => {
                gl.domElement.removeEventListener('webglcontextlost', onLost);
                gl.domElement.removeEventListener('webglcontextrestored', onRestored);
              };
            }}
          >
            <LaptopScene themeColors={themeColors} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}
