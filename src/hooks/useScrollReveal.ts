import { useEffect, useRef, useState } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useScrollReveal = (options: UseScrollRevealOptions = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { elementRef, isVisible };
};

// Hook für Parallax Footer Reveal Effekt
export const useParallaxFooterReveal = () => {
  const [contentTransform, setContentTransform] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Berechne wie nah wir am Ende der Seite sind
      const scrollableHeight = documentHeight - windowHeight;
      const scrollPercentage = scrollTop / scrollableHeight;
      
      // Parallax startet wenn wir 70% der Seite gescrollt haben
      const parallaxStart = 0.7;
      
      if (scrollPercentage >= parallaxStart) {
        // Berechne den Parallax-Effekt (0 bis 1)
        const parallaxProgress = Math.min((scrollPercentage - parallaxStart) / (1 - parallaxStart), 1);
        
        // Content wird nach oben verschoben (max 340px - 10px weniger)
        const maxTransform = 350;
        const transform = parallaxProgress * maxTransform;
        
        setContentTransform(transform);
      } else {
        setContentTransform(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { contentTransform };
};
