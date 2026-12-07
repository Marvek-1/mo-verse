import React, { Suspense, lazy, useCallback, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { useSmoothScroll } from '@/contexts/SmoothScrollContext';

const PersistentScene3D = lazy(() => import('./PersistentScene3D'));

interface SiteLayoutProps {
  children: React.ReactNode;
}

const SceneFallback: React.FC = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 z-0 pointer-events-none"
    style={{
      background:
        'radial-gradient(ellipse 85% 65% at 50% 14%, rgba(30, 51, 82, 0.45) 0%, rgba(20, 30, 48, 0.92) 55%, #090f1c 100%)',
    }}
  />
);

export const SiteLayout: React.FC<SiteLayoutProps> = ({ children }) => {
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTop, scrollToTarget } = useSmoothScroll();

  useEffect(() => {
    const pathChanged = prevPathRef.current !== location.pathname;
    prevPathRef.current = location.pathname;
    if (!pathChanged && location.hash) {
      scrollToTarget(location.hash, -80);
    }
  }, [location.pathname, location.hash, scrollToTarget]);

  const handleExitComplete = useCallback(() => {
    scrollToTop(true);
    if (location.hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          scrollToTarget(location.hash, -80);
        }, 80);
      });
    }
  }, [location.hash, scrollToTop, scrollToTarget]);

  const pageTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const };

  const isPrinciplesRoute = location.pathname.startsWith('/docs/principles');

  return (
    <div className="min-h-screen flex flex-col relative text-white selection:bg-amber-400/30 selection:text-amber-300">
      {/* Persistent Three.js scroll-driven backdrop (hidden behind Principle Papers for distraction-free reading) */}
      {isPrinciplesRoute ? (
        <div
          aria-hidden="true"
          data-scene-backdrop="solid"
          className="fixed inset-0 z-0 pointer-events-none bg-[#0a0e17]"
        />
      ) : (
        <Suspense fallback={<SceneFallback />}>
          <PersistentScene3D />
        </Suspense>
      )}

      {/* Single shared navigation header */}
      <Navbar />

      {/* Routed page stage with sequential mode="wait" exit/enter */}
      <main className="flex-1 flex flex-col relative z-10 [perspective:1200px]">
        <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
          <motion.div
            key={location.pathname}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 18, z: -24, rotateX: 2 }
            }
            animate={{ opacity: 1, y: 0, z: 0, rotateX: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -14, z: -18, rotateX: -1.5 }
            }
            transition={pageTransition}
            className="flex-1 flex flex-col w-full [transform-style:preserve-3d]"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Single shared footer */}
      <Footer />
    </div>
  );
};

export default SiteLayout;
