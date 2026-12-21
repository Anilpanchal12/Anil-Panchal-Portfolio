import { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Restrained 3D tilt container for editorial project/feature cards.
 * Keeps motion minimal and honors prefers-reduced-motion.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 4,
  enabled = true,
  as: Component = 'div',
  ...props
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [transformStyle, setTransformStyle] = useState({});

  const onMouseMove = (e) => {
    if (reducedMotion || !enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * (maxTilt * 2);
    const rotateY = (px - 0.5) * (maxTilt * 2);
    setTransformStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`,
      transition: 'transform 140ms ease-out',
    });
  };

  const onMouseLeave = () => {
    if (!enabled) return;
    setTransformStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)',
      transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={transformStyle}
      className={`editorial-card min-w-0 max-w-full ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
