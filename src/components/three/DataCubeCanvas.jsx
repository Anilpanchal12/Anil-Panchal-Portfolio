import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useThemeColors } from '../../hooks/useThemeColors';
import { EditorialFallbackVisual, SceneErrorBoundary } from './SceneErrorBoundary';
import ThreeSkeleton from '../ThreeSkeleton';

const DataCubeScene = lazy(() => import('./DataCubeScene'));

export default function DataCubeCanvas({ className = 'h-72' }) {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const themeColors = useThemeColors();
  const [contextLost, setContextLost] = useState(false);
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  if (!webglSupported || contextLost) {
    return (
      <div className={`w-full ${className}`}>
        <EditorialFallbackVisual variant="cube" />
      </div>
    );
  }

  return (
    <SceneErrorBoundary variant="cube" fallback={<EditorialFallbackVisual variant="cube" />}>
      <div
        className={`relative w-full min-w-0 max-w-full cursor-grab overflow-hidden active:cursor-grabbing ${className}`}
        role="img"
        aria-label="Interactive 3D data cube matrix"
      >
        <Suspense fallback={<ThreeSkeleton label="Loading data cube" variant="cube" />}>
          <Canvas
            style={{ width: '100%', height: '100%', display: 'block' }}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.3, 5.4], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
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
            <DataCubeScene themeColors={themeColors} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}
