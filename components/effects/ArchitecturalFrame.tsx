'use client';

import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * ArchitecturalFrame — Quiet chamfered viewport hairline registration marks & vertical
 * chapter scroll gauge inspired by ERA Residence. Non-blocking (pointer-events-none) and
 * visible only on spacious desktop viewports so content never overlaps.
 */
export function ArchitecturalFrame() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 hidden xl:block">
      {/* Subtle 45-degree chamfered architectural corner hairlines */}
      <div className="absolute top-[86px] left-4 h-3 w-3 border-t border-l border-[var(--accent)]/35" />
      <div className="absolute top-[86px] right-4 h-3 w-3 border-t border-r border-[var(--accent)]/35" />
      <div className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[var(--accent)]/35" />
      <div className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[var(--accent)]/35" />

      {/* Quiet vertical editorial scroll gauge on ultra-wide monitors (never obscures 1440px content) */}
      {!prefersReduced && (
        <div className="hidden 2xl:flex fixed left-5 top-1/2 -translate-y-1/2 flex-col items-center gap-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--accent)]/70 [writing-mode:vertical-rl] rotate-180">
            SYRO · 01–09
          </span>
          <div className="relative h-28 w-[1px] bg-white/15 overflow-hidden">
            <motion.div
              style={{ scaleY: smoothProgress }}
              className="h-full w-full origin-top bg-[var(--accent)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
