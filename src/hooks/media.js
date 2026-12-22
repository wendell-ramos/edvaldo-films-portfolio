import { useEffect, useRef, useState } from 'react';

export function canAutoplay() {
  return !navigator.connection?.saveData && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// preload="none" stops video downloads, but not poster requests.
export function useNearbyMedia() {
  const ref = useRef(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearby(true);
      observer.disconnect();
    }, { rootMargin: '320px 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, nearby];
}
