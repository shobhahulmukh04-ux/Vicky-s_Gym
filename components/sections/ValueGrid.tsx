'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import { ParallaxFrame } from '@/components/effects/ParallaxLayer';
import { ArchitecturalCurtain, MaskedLineReveal } from '@/components/effects/AtelierMotion';
import { cn } from '@/lib/utils';

const PILLAR_PLATES = [
  {
    src: '/images/syro-recovery-suite.jpg',
    alt: 'Monolithic basalt cold-plunge ice bath beside glowing Himalayan salt-brick red-light sauna at SYRO Innovative Fitness',
    caption: 'Ice Plunge & Red-Light Salt Sauna',
    tag: 'Contrast Therapy · 4°C / 65°C',
  },
  {
    src: '/images/syro-running-track.jpg',
    alt: 'Dedicated architectural indoor running track and weighted sled conditioning lane at SYRO Innovative Fitness',
    caption: 'Architectural Indoor Running Track',
    tag: 'Hybrid Conditioning · Sled Lane',
  },
  {
    src: '/images/syro-eats-lounge.jpg',
    alt: 'SYRO Eats travertine and brushed brass nutrition counter serving high-protein bowls and ceremonial matcha',
    caption: 'SYRO Eats Macro Nutrition Bar',
    tag: 'In-Club Dining · Espresso & Bowls',
  },
  {
    src: '/images/syro-hero-club.jpg',
    alt: 'Expansive zero-crowd biomechanical strength floor and acoustic yoga room at SYRO Mindspace Malad West',
    caption: 'Mindspace Zero-Crowd Strength Floor',
    tag: 'Imported Biomechanics · Yoga Room',
  },
];

/**
 * ValueGrid — Interactive Editorial Magazine Spread on Crisp Stone Chalk (#F3F2ED).
 * Inspired by ERA Residence, Pasqua, and Meer Mohsin: hovering or selecting any architectural
 * discipline dynamically crossfades the tall editorial photography plate on the left.
 */
export function ValueGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activePlate = PILLAR_PLATES[activeIndex] ?? PILLAR_PLATES[0];

  return (
    <section
      id="standard"
      aria-labelledby="why-syro-heading"
      className="scroll-mt-[72px] bg-[var(--paper-100)] text-[var(--paper-ink)] py-24 lg:py-36 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Chapter Header — Sculptural Serif with Masked Line Curtain */}
        <div className="grid grid-cols-1 gap-8 pb-14 lg:grid-cols-12 lg:items-end border-b border-[var(--paper-rule)]">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] font-medium text-[var(--accent-ink)]">
              01 · The Sanctuary Standard
            </p>
            <h2
              id="why-syro-heading"
              className="mt-4 font-display font-normal leading-[0.95] tracking-[-0.025em] text-[clamp(2.75rem,5.2vw,4.9rem)] text-[var(--paper-ink)]"
            >
              <MaskedLineReveal>
                Engineered for <em className="italic font-normal text-[var(--accent-ink)]">longevity</em>
              </MaskedLineReveal>
              <MaskedLineReveal delay={0.1}>
                — never overcrowded.
              </MaskedLineReveal>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-sm sm:text-[15.5px] text-[var(--paper-muted)] leading-[1.72]">
              Every square foot across Mindspace and Thakur Village unites precision strength,
              contrast recovery, indoor track conditioning, and clean nutrition under one quiet roof.
            </p>
          </div>
        </div>

        {/* Asymmetric Magazine Spread: Left Dynamic Crossfade Plate + Right Zero-Box Hairline Ledger */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Tall Architectural Photography Plate */}
          <div className="lg:col-span-5 lg:sticky lg:top-28" data-cursor="INSPECT">
            <ArchitecturalCurtain className="liquid-glass-card relative aspect-[4/5] w-full overflow-hidden border border-[var(--paper-rule)] bg-[var(--surface-950)]">
              <ParallaxFrame travelPercent={7} className="absolute inset-0 h-full w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlate.src}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activePlate.src}
                      alt={activePlate.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </ParallaxFrame>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#150D10]/88 via-[#150D10]/18 to-transparent"
              />

              <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-white/80">
                <span>SYRO · Mumbai Plate</span>
                <span className="tabular-nums">0{activeIndex + 1} / 04</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-20 flex items-end justify-between gap-4 text-white">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    {activePlate.tag}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-normal leading-tight mt-1">
                    {activePlate.caption}
                  </div>
                </div>
              </div>
            </ArchitecturalCurtain>

            <div className="mt-4 flex flex-col gap-3 border-t border-[var(--paper-rule)] pt-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-display italic text-[13.5px] text-[var(--paper-muted)]">
                Fig. 0{activeIndex + 1} — {activePlate.caption}, Mumbai
              </span>
              <Link
                href="/gallery"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--paper-ink)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Sanctuary Lookbook</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Zero-Box Hairline Editorial Rows (ERA Residence / Meer Mohsin Rhythm) */}
          <div className="lg:col-span-7 border-t border-[var(--paper-rule)]">
            {SITE_CONFIG.valuePillars.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pillar.index}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={cn(
                    'group relative w-full text-left border-b border-[var(--paper-rule)] py-8 sm:py-9 px-4 sm:px-6 transition-colors duration-300 cursor-pointer',
                    isActive
                      ? 'bg-[var(--paper-200)]/75'
                      : 'bg-transparent hover:bg-[var(--paper-200)]/35'
                  )}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={cn(
                          'font-mono text-xs tabular-nums transition-colors pt-1',
                          isActive
                            ? 'text-[var(--accent-ink)] font-semibold'
                            : 'text-[var(--paper-muted)]'
                        )}
                      >
                        {pillar.index}
                      </span>

                      <div>
                        <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--paper-muted)]">
                          {pillar.metric}
                        </div>
                        <h3 className="mt-1.5 font-display text-3xl sm:text-[2.45rem] font-light leading-[1.02] tracking-[-0.015em] text-[var(--paper-ink)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm font-medium text-[var(--accent-ink)]">
                          {pillar.headline}
                        </p>
                        <p className="mt-2.5 max-w-[56ch] text-sm leading-[1.7] text-[var(--paper-muted)]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-2 hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                        isActive
                          ? 'border-[var(--accent-ink)] bg-[var(--accent-ink)] text-white'
                          : 'border-[var(--paper-rule)] text-[var(--paper-muted)] group-hover:border-[var(--paper-ink)] group-hover:text-[var(--paper-ink)]'
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
