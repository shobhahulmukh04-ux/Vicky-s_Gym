'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';

interface FollowCursorLabelProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * FollowCursorLabel — Smooth spring-damped floating text cue that tracks desktop mouse
 * inside interactive stages (lookbook, flipbook). Hidden on touch & reduced motion.
 */
export function FollowCursorLabel({ label, children, className }: FollowCursorLabelProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clampedX = Math.max(12, Math.min(e.clientX - rect.left + 16, rect.width - 180));
    const clampedY = Math.max(12, Math.min(e.clientY - rect.top + 16, rect.height - 44));
    rawX.set(clampedX);
    rawY.set(clampedY);
    if (!visible) setVisible(true);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setVisible(false)}
      className={cn('relative', className)}
    >
      {children}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ x, y }}
          animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.9 }}
          transition={{ duration: 0.16 }}
          className="pointer-events-none absolute top-0 left-0 z-30 hidden lg:inline-flex items-center border border-white/20 bg-[#0B0B0A]/94 px-3 py-1 text-xs font-medium text-[var(--accent)] whitespace-nowrap shadow-xl"
        >
          {label}
        </motion.div>
      )}
    </div>
  );
}
