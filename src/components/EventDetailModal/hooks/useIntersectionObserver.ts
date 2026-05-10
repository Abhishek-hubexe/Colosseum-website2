import { useEffect, useRef, useState } from 'react';

export const useIntersectionObserver = <T extends HTMLElement = any>(options = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        // Stop observing once visible (for one-time animations)
        observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.1,  // Trigger when 10% of element is visible
      rootMargin: '0px 0px -50px 0px',  // Start animation 50px before entering viewport
      ...options,
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return { ref, isVisible };
};
