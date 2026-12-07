'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const IronForgeStage = dynamic(
  () => import('@/components/three/IronForgeStage').then((mod) => mod.IronForgeStage),
  {
    ssr: false,
    loading: () => (
      <section
        id="iron-forge"
        aria-label="Interactive 3D Iron Studio"
        className="relative bg-[var(--surface-950)] text-[var(--text-primary)] py-24 lg:py-32 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between border-b border-white/10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                02. Interactive 3D Iron Studio
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.015em] sm:text-6xl">
                Load the bar. Inspect <span className="text-[var(--accent)]">calibrated</span> iron.
              </h2>
            </div>
            <p className="max-w-[40ch] text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Drag to orbit our IPF-spec knurled Olympic barbell and competition plates in real-time
              3D. Select your working weight below to preview your coaching track at SYRO Innovative
              Fitness.
            </p>
          </div>
          <div className="relative mt-8 h-[440px] sm:h-[540px] lg:h-[600px] w-full border border-white/12 bg-[var(--surface-900)]" />
        </div>
      </section>
    ),
  }
);

export function IronForgeSection() {
  return <IronForgeStage />;
}
