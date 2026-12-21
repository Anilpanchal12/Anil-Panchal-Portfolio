import { useEffect, useState } from 'react';
import { getActiveColors } from '../config/theme';

/**
 * Returns the currently active CSS theme colors as hex strings.
 * Automatically updates if the theme attributes on <html> change at runtime.
 */
export function useThemeColors() {
  const [colors, setColors] = useState(() => getActiveColors());

  useEffect(() => {
    setColors(getActiveColors());

    if (typeof MutationObserver === 'undefined') return undefined;
    const observer = new MutationObserver(() => {
      setColors(getActiveColors());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  return colors;
}
