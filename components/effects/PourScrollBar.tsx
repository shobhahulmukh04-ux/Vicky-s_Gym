'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';

/**
 * Pour Scroll Bar — a fluid molten-ember scroll meter anchored to the top viewport edge
 * with spring inertia that settles smoothly like poured steel.
 */
export function PourScrollBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-[70] h-[3px] bg-white/[0.06]"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-ink)] via-[var(--cobalt)] to-[#F4EFE6]"
      />
    </div>
  );
}

/**
 * SilkCurtain — silky scroll-driven clip/lift entrance for editorial chapter dividers.
 */
export function SilkCurtain({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 45%'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.55, 1]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y, opacity }} className={cn('will-change-transform', className)}>
      {children}
    </motion.div>
  );
}
