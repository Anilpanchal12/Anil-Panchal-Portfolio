import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useThemeColors } from '../../hooks/useThemeColors';
import { EditorialFallbackVisual, SceneErrorBoundary } from './SceneErrorBoundary';
import ThreeSkeleton from '../ThreeSkeleton';

const NeuralIntelligenceScene = lazy(() => import('./NeuralIntelligenceScene'));

const DEFAULT_CAMERA = { position: [0, 0.55, 6.92], fov: 38 };

export default function NeuralIntelligenceCanvas({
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
      <div className={`w-full ${className}`}>
        <EditorialFallbackVisual variant="neural" />
      </div>
    );
  }

  return (
    <SceneErrorBoundary
      variant="neural"
      fallback={<EditorialFallbackVisual variant="neural" />}
    >
      <div
        className={`relative w-full min-w-0 max-w-full cursor-grab overflow-hidden active:cursor-grabbing ${className}`}
        role="img"
        aria-label="Interactive 3D neural intelligence sculpture with layered core and data pathways"
      >
        <Suspense fallback={<ThreeSkeleton label="Loading neural sculpture" variant="neural" />}>
          <Canvas
            style={{ width: '100%', height: '100%', display: 'block' }}
            dpr={[1, 1.5]}
            camera={camera}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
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
            <NeuralIntelligenceScene themeColors={themeColors} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}
