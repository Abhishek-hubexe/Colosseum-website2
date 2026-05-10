import { useEffect, useRef, useState } from "react";

export const useStaggeredAnimation = <T extends HTMLElement = any>(childCount = 0, options = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<T>(null);
  const childRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        // Stagger animation of children
        childRefs.current.forEach((child, index) => {
          if (child) {
            child.style.animationDelay = `${index * 100}ms`;
          }
        });
        observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -30px 0px',
      ...options,
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [childCount, options]);

  const addChildRef = (index: number) => (el: HTMLElement | null) => {
    if (el) {
      childRefs.current[index] = el;
    }
  };

  return { containerRef, isVisible, addChildRef };
};
