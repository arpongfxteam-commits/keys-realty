import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from './motionTokens';

interface LineMaskRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

export function LineMaskReveal({
  children,
  delay = 0,
  duration = 0.8,
  immediate = false,
  className,
}: LineMaskRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.08 });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const visible = immediate || inView;

  return (
    <div ref={containerRef} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={visible ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
