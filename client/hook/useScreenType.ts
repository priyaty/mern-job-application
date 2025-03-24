import { useState, useEffect, useCallback } from 'react';

export type ScreenType = 'mobile' | 'tablet' | 'desktop';

export function useScreenType(): ScreenType {
  const getScreenType = useCallback((width: number): ScreenType => {
    if (width < 320) return 'mobile';
    if (width < 768) return 'tablet';
    return 'desktop';
  }, []);

  const [screenType, setScreenType] = useState<ScreenType>(() => {
    if (typeof window === 'undefined') return 'desktop'; // Default for SSR
    return getScreenType(window.innerWidth);
  });

  useEffect(() => {
    if (typeof window === 'undefined') return; // Ensure it runs only on client

    let timeoutId: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setScreenType(getScreenType(window.innerWidth));
      }, 150); // Debounce to prevent excessive updates
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, [getScreenType]);

  return screenType;
}
