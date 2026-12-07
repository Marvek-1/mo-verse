import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion, Variants } from 'framer-motion';

type AnimationType = 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scaleUp' | 'slideUp' | 'reveal';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  once?: boolean;
  threshold?: number;
}

const variants: Record<AnimationType, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 36, z: -24, rotateX: 4 },
    visible: { opacity: 1, y: 0, z: 0, rotateX: 0 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -48, z: -20, rotateY: 4 },
    visible: { opacity: 1, x: 0, z: 0, rotateY: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 48, z: -20, rotateY: -4 },
    visible: { opacity: 1, x: 0, z: 0, rotateY: 0 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.94, z: -28, rotateX: 3 },
    visible: { opacity: 1, scale: 1, z: 0, rotateX: 0 },
  },
  slideUp: {
    hidden: { opacity: 0, y: 48, z: -32, rotateX: 6 },
    visible: { opacity: 1, y: 0, z: 0, rotateX: 0 },
  },
  reveal: {
    hidden: { opacity: 0, y: 28, z: -18, rotateX: 3 },
    visible: { opacity: 1, y: 0, z: 0, rotateX: 0 },
  },
};

const staticVariant: Variants = {
  hidden: { opacity: 1, x: 0, y: 0, z: 0, scale: 1, rotateX: 0, rotateY: 0 },
  visible: { opacity: 1, x: 0, y: 0, z: 0, scale: 1, rotateX: 0, rotateY: 0 },
};

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = '',
  animation = 'fadeUp',
  delay = 0,
  duration = 0.65,
  once = true,
  threshold = 0.12,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: threshold });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      variants={variants[animation]}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
  threshold?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  staggerDelay = 0.08,
  once = true,
  threshold = 0.1,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: threshold });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      style={{ transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  animation?: AnimationType;
  duration?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  animation = 'fadeUp',
  duration = 0.55,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={prefersReducedMotion ? staticVariant : variants[animation]}
      transition={{ duration: prefersReducedMotion ? 0 : duration, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
