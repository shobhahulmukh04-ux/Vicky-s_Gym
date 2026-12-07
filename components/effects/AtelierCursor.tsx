'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

/**
 * AtelierCursor — Context-aware morphing museum pointer (meermohsin.me × era-residence.com × oryzo.ai).
 * Renders a refined spring ring on standard desktop surfaces and seamlessly morphs into a sculpted
 * warm-ivory micro-tracked label pill when hovering zones marked with data-cursor="LABEL".
 * Automatically disables on touch devices and prefers-reduced-motion.
 */
export function AtelierCursor() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 30, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 30, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;

    const enableFrame = window.requestAnimationFrame(() => setFinePointer(true));

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelledZone = target?.closest<HTMLElement>('[data-cursor]');
      const label = labelledZone?.getAttribute('data-cursor') || null;
      setCursorLabel(label);

      const isInteractive = Boolean(
        target?.closest('a, button, [role="tab"], [role="button"], input, select, textarea')
      );
      setInteractive(isInteractive);
    };

    let scrollRaf = 0;
    const handleScroll = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const el = document.elementFromPoint(mouseX.get(), mouseY.get()) as HTMLElement | null;
        const labelledZone = el?.closest<HTMLElement>('[data-cursor]');
        setCursorLabel(labelledZone?.getAttribute('data-cursor') || null);
      });
    };

    const handleLeave = () => {
      setVisible(false);
      setCursorLabel(null);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(enableFrame);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReduced, mouseX, mouseY]);

  if (prefersReduced || !finePointer) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: ringX,
        y: ringY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: hasLabel ? 1 : interactive ? 1.68 : 1,
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={
        hasLabel
          ? 'pointer-events-none fixed left-0 top-0 z-[80] hidden lg:flex items-center justify-center rounded-full bg-[#F4EFE6] px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.20em] text-[#150D10] shadow-[0_12px_32px_rgba(21,13,16,0.45)] will-change-transform whitespace-nowrap'
          : 'pointer-events-none fixed left-0 top-0 z-[80] hidden lg:flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent)]/65 bg-[var(--accent)]/[0.04] mix-blend-difference will-change-transform'
      }
    >
      {hasLabel ? (
        <span>{cursorLabel}</span>
      ) : (
        <span
          className={`h-1 w-1 rounded-full bg-[var(--accent)] transition-opacity duration-200 ${
            interactive ? 'opacity-0' : 'opacity-90'
          }`}
        />
      )}
    </motion.div>
  );
}
