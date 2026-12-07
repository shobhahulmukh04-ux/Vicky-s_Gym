'use client';

import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface FlashlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  showGrid?: boolean;
  beamRadius?: number;
}

/**
 * FlashlightSurface — Interactive cursor-lit studio beam over dark obsidian iron surfaces.
 * Uses CSS radial gradients driven by pointer coordinates with zero layout thrash.
 */
export function FlashlightSurface({
  children,
  className,
  showGrid = true,
  beamRadius = 420,
}: FlashlightSurfaceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('relative overflow-hidden', className)}
    >
      {/* Revealed architectural iron grid inside the flashlight cone */}
      {!prefersReduced && showGrid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 iron-micro-grid transition-opacity duration-300"
          style={{
            opacity: coords.active ? 0.9 : 0,
            maskImage: `radial-gradient(${beamRadius}px circle at ${coords.x}px ${coords.y}px, black 0%, transparent 72%)`,
            WebkitMaskImage: `radial-gradient(${beamRadius}px circle at ${coords.x}px ${coords.y}px, black 0%, transparent 72%)`,
          }}
        />
      )}

      {/* Crisp liquid-silver & ember studio spotlight */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(${beamRadius}px circle at ${coords.x}px ${coords.y}px, rgba(229, 203, 184, 0.14), rgba(114, 27, 46, 0.06) 44%, transparent 72%)`,
          }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
