import { useEffect, useRef, useState } from 'react';

export const useParallax = <T extends HTMLElement = any>(speed = 0.5) => {
  const ref = useRef<T>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const elementOffset = window.scrollY + rect.top;
        const scrollPosition = window.scrollY;
        const distance = scrollPosition - elementOffset;
        setOffset(distance * speed);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return { ref, offset };
};
