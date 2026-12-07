'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical travel percentage inside the clipped overflow frame (default 8%) */
  travelPercent?: number;
}

/**
 * ParallaxFrame — Architectural clipped viewport frame whose inner photography glides
 * with smooth GPU-composited scroll parallax (inspired by ERA Residence & Pasqua).
 */
export function ParallaxFrame({
  children,
  className,
  travelPercent = 8,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${travelPercent}%`, `${travelPercent}%`]
  );

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      {prefersReduced ? (
        <div className="relative h-full w-full">{children}</div>
      ) : (
        <motion.div
          style={{ y, scale: 1.16 }}
          className="relative h-full w-full will-change-transform"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

interface ParallaxDepthProps {
  children: React.ReactNode;
  className?: string;
  /** Pixel offset from start to end of scroll window (negative rises faster, positive lags) */
  offsetY?: number;
}

/**
 * ParallaxDepth — Subtle multi-plane depth translation for editorial text & architectural panels.
 * Strictly animates compositor `transform` only and disables automatically on reduced motion.
 */
export function ParallaxDepth({
  children,
  className,
  offsetY = -28,
}: ParallaxDepthProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offsetY * 0.5, offsetY * 0.5]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={cn('will-change-transform', className)}>
      {children}
    </motion.div>
  );
}
