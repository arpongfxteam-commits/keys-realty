import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ARCHITECTURAL_EASE, getCappedStaggerDelay } from './motionTokens';

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  'data-node-id'?: string;
}

export function StaggerGrid({
  children,
  className,
  'data-node-id': dataNodeId,
}: StaggerGridProps) {
  return (
    <div className={className} data-node-id={dataNodeId}>
      {children}
    </div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  index: number;
  className?: string;
}

export function StaggerItem({ children, index, className }: StaggerItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{
          duration: 0.72,
          delay: getCappedStaggerDelay(index),
          ease: ARCHITECTURAL_EASE,
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
