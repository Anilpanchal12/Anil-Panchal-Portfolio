import { useEffect, useState } from 'react';

/**
 * Smooth skeleton-to-image transition for optional portfolio media
 * (project screenshots, certificate scans, profile avatar).
 */
export default function MediaWithSkeleton({
  src,
  alt,
  className = 'h-full w-full object-cover',
  wrapperClassName = 'h-full w-full',
  fallback = null,
  loading = 'lazy',
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  if (!src || failed) return fallback;

  return (
    <div className={`relative overflow-hidden bg-surface ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton-block absolute inset-0"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
