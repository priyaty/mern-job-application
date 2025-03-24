import { useState, useEffect, useRef } from 'react';

export function useResize(callback?: () => void, delay = 300) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const callbackRef = useRef(callback); // Store callback in ref

  useEffect(() => {
    callbackRef.current = callback; // Update ref if callback changes
  }, [callback]);

  useEffect(() => {
    if (typeof window === 'undefined') return; // Prevent SSR errors

    let timeout: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setSize({ width: window.innerWidth, height: window.innerHeight });
        callbackRef.current?.(); // Call stored function
      }, delay);
    };

    handleResize(); // Initial size update
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', handleResize);
    };
  }, [delay]); // Only depend on `delay`

  return size;
}
