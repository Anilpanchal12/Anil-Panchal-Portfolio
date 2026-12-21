import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useThemeColors } from '../../hooks/useThemeColors';
import { EditorialFallbackVisual, SceneErrorBoundary } from './SceneErrorBoundary';

const HeroSculptureScene = lazy(() => import('./HeroSculptureScene'));

export default function HeroSculptureCanvas() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const themeColors = useThemeColors();
  const [contextLost, setContextLost] = useState(false);
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  if (!webglSupported || contextLost) {
    return <EditorialFallbackVisual />;
  }

  return (
    <SceneErrorBoundary fallback={<EditorialFallbackVisual />}>
      <div
        className="relative h-full w-full min-w-0 max-w-full cursor-grab overflow-hidden active:cursor-grabbing"
        role="img"
        aria-label="Interactive 3D architectural data sculpture"
      >
        <Suspense fallback={<EditorialFallbackVisual />}>
          <Canvas
            style={{ width: '100%', height: '100%', display: 'block' }}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.25, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            frameloop={reducedMotion ? 'demand' : 'always'}
            onCreated={({ gl }) => {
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
            <HeroSculptureScene themeColors={themeColors} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}
