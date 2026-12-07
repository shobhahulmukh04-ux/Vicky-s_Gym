'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';

const EASE_ATELIER: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MaskedLineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  /** Render immediately on mount (Hero) vs on scroll into view */
  immediate?: boolean;
}

/**
 * MaskedLineReveal — Awwwards-grade SplitText curtain line reveal (ERA Residence / Pasqua cadence).
 * Observes the stationary outer clip wrapper (amount: 'some') so transformed inner lines
 * reliably trigger on smooth Lenis scroll, fast flicks, and anchor jumps without ever stalling hidden.
 */
export function MaskedLineReveal({
  children,
  delay = 0,
  className,
  immediate = false,
}: MaskedLineRevealProps) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(wrapperRef, { once: true, amount: 'some' });

  if (prefersReduced) {
    return <span className={cn('block', className)}>{children}</span>;
  }

  const shouldShow = immediate || isInView;

  return (
    <span
      ref={wrapperRef}
      className={cn('block overflow-hidden pb-[0.08em] -mb-[0.08em]', className)}
    >
      <motion.span
        className="block will-change-transform"
        initial={{ y: '105%', opacity: 0 }}
        animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
        transition={{ duration: 0.78, delay, ease: EASE_ATELIER }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ArchitecturalCurtainProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * ArchitecturalCurtain — Smooth editorial inset clip-path + gentle optical scale settle for photography.
 */
export function ArchitecturalCurtain({
  children,
  className,
  delay = 0,
}: ArchitecturalCurtainProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(wrapperRef, { once: true, amount: 'some' });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={wrapperRef} className={className}>
      <motion.div
        initial={{ clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.35, scale: 1.03 }}
        animate={
          isInView
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }
            : { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.35, scale: 1.03 }
        }
        transition={{ duration: 0.9, delay, ease: EASE_ATELIER }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface MagneticFieldProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * MagneticField — Tactile spring pointer attraction for signature CTAs (Oryzo / Meer Mohsin craft).
 * Uses fine-pointer detection and smoothly springs back to origin on pointer leave.
 */
export function MagneticField({ children, className, strength = 0.22 }: MagneticFieldProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 20, mass: 0.5 });
  const y = useSpring(0, { stiffness: 260, damping: 20, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-8, Math.min(8, relX)));
    y.set(Math.max(-6, Math.min(6, relY)));
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('inline-block will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}

const CHAPTERS = [
  { id: 'hero', code: '00', label: 'Sanctuary' },
  { id: 'standard', code: '01', label: 'Standard' },
  { id: 'iron-forge', code: '02', label: '3D Iron' },
  { id: 'rhythm', code: '03', label: 'Rhythm' },
  { id: 'pricing', code: '04', label: 'Membership' },
  { id: 'manual', code: '05', label: 'Manual' },
  { id: 'floor-lookbook', code: '06', label: 'Lookbook' },
  { id: 'clubs', code: '07', label: 'Clubs' },
] as const;

/**
 * EditorialChapterRail — Quiet vertical architectural index anchored to the right margin on 2xl desktops
 * (inspired by ERA Residence & Oryzo spatial chapter orientation). Never overlaps main 1440px content.
 */
export function EditorialChapterRail() {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Sanctuary chapters"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2.5 rounded-full border border-[#F4EFE6]/14 bg-[#150D10]/72 px-3 py-4 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollToChapter(chapter.id)}
            aria-label={`Jump to ${chapter.code} ${chapter.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center gap-2 py-0.5 cursor-pointer"
          >
            <span
              className={cn(
                'font-mono text-[9.5px] uppercase tracking-[0.18em] transition-all duration-300 hidden 2xl:inline',
                isActive
                  ? 'opacity-100 text-[var(--accent)] translate-x-0'
                  : 'opacity-0 translate-x-1 text-[#F4EFE6]/70 group-hover:opacity-95 group-hover:translate-x-0'
              )}
            >
              {chapter.label}
            </span>
            <span
              className={cn(
                'font-mono text-[10px] tabular-nums transition-colors duration-200',
                isActive
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-[#F4EFE6]/45 group-hover:text-[#F4EFE6]/90'
              )}
            >
              {chapter.code}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'h-[1px] transition-all duration-300',
                isActive
                  ? 'w-5 bg-[var(--accent)]'
                  : 'w-2.5 bg-[#F4EFE6]/30 group-hover:w-4 group-hover:bg-[#F4EFE6]/75'
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
