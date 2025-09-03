import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';

// Hook for scroll-triggered animations
export const useScrollAnimation = (threshold = 0.1, triggerOnce = true) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    threshold, 
    once: triggerOnce,
    margin: "-10% 0px -10% 0px"
  });

  return { ref, isInView };
};

// Hook for parallax scroll effect
export const useParallax = (value, distance) => {
  return useSpring(useMotionValue(value * distance), {
    stiffness: 400,
    damping: 90
  });
};

// Hook for scroll progress
export const useScrollProgress = () => {
  const scrollY = useMotionValue(0);
  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    const updateScrollY = () => {
      const currentScrollY = window.scrollY;
      const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScrollY > 0 ? currentScrollY / maxScrollY : 0;
      
      scrollY.set(currentScrollY);
      scrollYProgress.set(progress);
    };

    const handleScroll = () => {
      requestAnimationFrame(updateScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollY(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY, scrollYProgress]);

  return { scrollY, scrollYProgress };
};

// Hook for smooth scrolling to elements
export const useSmoothScroll = () => {
  const scrollToElement = (elementId, offset = 80) => {
    const element = document.getElementById(elementId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return { scrollToElement, scrollToTop };
};

// Hook for intersection observer with callback
export const useIntersectionObserver = (callback, options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      callback(entry);
    }, {
      threshold: 0.1,
      rootMargin: '0px',
      ...options
    });

    const currentElement = ref.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [callback, options]);

  return ref;
};

// Hook for scroll direction detection
export const useScrollDirection = () => {
  const scrollY = useMotionValue(0);
  const scrollDirection = useMotionValue('up');

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY ? 'down' : 'up';
      
      scrollY.set(currentScrollY);
      scrollDirection.set(direction);
      lastScrollY = currentScrollY;
    };

    const handleScroll = () => {
      requestAnimationFrame(updateScrollDirection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY, scrollDirection]);

  return { scrollY, scrollDirection };
};
