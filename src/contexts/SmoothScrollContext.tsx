import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';

interface SmoothScrollContextValue {
  scrollToTop: (immediate?: boolean) => void;
  scrollToTarget: (target: string | HTMLElement, offset?: number) => void;
  isReducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: () => window.scrollTo(0, 0),
  scrollToTarget: () => {},
  isReducedMotion: false,
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setIsReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || isReducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isReducedMotion]);

  const scrollToTop = useCallback(
    (immediate = true) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate });
      }
      window.scrollTo({ top: 0, left: 0, behavior: immediate ? 'auto' : 'smooth' });
    },
    []
  );

  const scrollToTarget = useCallback(
    (target: string | HTMLElement, offset = -80) => {
      const el =
        typeof target === 'string' ? document.getElementById(target.replace(/^#/, '')) : target;
      if (!el) return;

      if (lenisRef.current && !isReducedMotion) {
        lenisRef.current.scrollTo(el, { offset });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, y), behavior: isReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [isReducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, scrollToTarget, isReducedMotion }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
