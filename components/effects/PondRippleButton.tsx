'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface PondRippleLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * PondRippleLink — Architectural CTA link with tactile concentric shockwave ripple on click.
 * Uses pure GPU-composited transform + opacity rings that settle in 480ms.
 */
export function PondRippleLink({ href, children, className, onClick }: PondRippleLinkProps) {
  const prefersReduced = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!prefersReduced) {
      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.75;
      const id = Date.now() + Math.random();
      const next: Ripple = {
        id,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        size,
      };
      setRipples((prev) => [...prev.slice(-3), next]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 520);
    }
    onClick?.();
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={cn('relative overflow-hidden', className)}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pond-ripple-ring"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </Link>
  );
}
