import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from './motionTokens';

interface ArchitecturalRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  immediate?: boolean;
  className?: string;
}

export function ArchitecturalReveal({
  children,
  delay = 0,
  duration = 0.75,
  yOffset = 24,
  immediate = false,
  className,
}: ArchitecturalRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const visible = immediate || inView;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: yOffset }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
        transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
