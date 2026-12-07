'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ParallaxFrame } from '@/components/effects/ParallaxLayer';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface DossierSpread {
  pageNo: string;
  chapter: string;
  title: string;
  summary: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

const DOSSIER_SPREADS: DossierSpread[] = [
  {
    pageNo: '01 / 04',
    chapter: 'Contrast Recovery Protocol',
    title: 'Ice Plunge & Red-Light Salt Sauna',
    summary:
      'True athletic longevity happens between sets. SYRO integrates cold-immersion plunge pools directly alongside backlit Himalayan salt-brick red-light saunas so recovery is woven into every week.',
    bullets: [
      '15 minutes in our warm Himalayan salt-brick & red-light infrared sanctuary',
      '2–3 minutes in calibrated cold-immersion ice plunge for vascular clarity',
      'Spotless five-star shower suites & towels ready before heading back to Mindspace',
    ],
    metricLabel: 'Sanctuary recovery',
    metricValue: '4°C / 65°C',
    image: '/images/syro-recovery-suite.jpg',
    imageAlt: 'SYRO Innovative Fitness cold plunge tub beside glowing Himalayan salt-brick sauna',
    ctaLabel: 'Compare Membership Tiers',
    ctaHref: '/pricing',
  },
  {
    pageNo: '02 / 04',
    chapter: 'Private Club Walkthrough',
    title: 'Your First Visit Inside SYRO',
    summary:
      'No crowded lobbies or hurried sales desks. Reserve a private walkthrough at Link House (Mindspace) or Thakur Village to tour every zone, calibrate biomechanics with a coach, and feel the stillness.',
    bullets: [
      '15-min architectural tour: strength floor, indoor track, yoga room & SYRO Eats',
      '15-min coach-led posture & movement baseline calibration',
      '30-min introductory workout & contrast recovery preview — ₹0 obligation',
    ],
    metricLabel: 'Private guest walkthrough',
    metricValue: '₹0 VIP',
    image: '/images/syro-hero-club.jpg',
    imageAlt: 'Architectural strength floor at SYRO Innovative Fitness Mindspace Malad West',
    ctaLabel: 'Book Private Club Tour',
    ctaHref: '/free-trial',
  },
  {
    pageNo: '03 / 04',
    chapter: 'Athletic Speed & Space',
    title: 'Indoor Running Track & Zero-Crowd Floor',
    summary:
      'One of our highest-praised distinctions across 4.9★ member reviews is generous spatial layout. Sprint, push weighted sleds on our dedicated indoor track, or flow calmly inside our private Yoga Room.',
    bullets: [
      'Full-length architectural indoor running track with weighted performance sleds',
      'Quiet glass-partitioned Yoga Studio for breathwork, core stability & mobility',
      'Next-generation strength machines spaced generously — zero peak-hour friction',
    ],
    metricLabel: 'Member club rating',
    metricValue: '4.9★ Rated',
    image: '/images/syro-running-track.jpg',
    imageAlt: 'Fluted dark architectural indoor sprint track with weighted sled at SYRO',
    ctaLabel: 'Meet Our Coaches',
    ctaHref: '/trainers',
  },
  {
    pageNo: '04 / 04',
    chapter: 'In-House Clean Nutrition',
    title: 'SYRO Eats & Post-Training Ritual',
    summary:
      'Fueling clean after an intense session should never mean settling for packaged shakes. Our honed travertine SYRO Eats counter serves macro-balanced protein bowls, cold-pressed elixirs, matcha, and espresso.',
    bullets: [
      'Freshly prepared high-protein bowls tailored for lean recomposition',
      'Artisanal espresso, ceremonial matcha & clean hydration electrolytes',
      'Designed for Mindspace & Thakur Village professionals moving straight to work',
    ],
    metricLabel: 'Open Mon–Sat',
    metricValue: '06:00–23:00',
    image: '/images/syro-eats-lounge.jpg',
    imageAlt: 'SYRO Eats travertine and brushed brass nutrition counter with fresh bowls and espresso',
    ctaLabel: 'Explore Mumbai Clubs',
    ctaHref: '/locations',
  },
];

/**
 * BookFlipDossier — Interactive 3D perspective double-spread physical club manual
 * crafted on warm Architectural Limestone paper with realistic center spine crease & hinge motion.
 */
export function BookFlipDossier() {
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReduced = useReducedMotion();

  const current = DOSSIER_SPREADS[pageIdx];

  const turnPage = (nextIdx: number) => {
    const wrapped = (nextIdx + DOSSIER_SPREADS.length) % DOSSIER_SPREADS.length;
    setDirection(nextIdx >= pageIdx ? 1 : -1);
    setPageIdx(wrapped);
    trackEvent('dossier_page_flip', { page: wrapped + 1 });
  };

  return (
    <section
      id="manual"
      aria-labelledby="dossier-heading"
      className="scroll-mt-[72px] bg-[var(--surface-900)] text-[var(--text-primary)] py-24 lg:py-36 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between border-b border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              05 · Sanctuary House Manual
            </p>
            <h2
              id="dossier-heading"
              className="mt-4 font-display font-normal leading-[0.95] tracking-[-0.025em] text-[clamp(2.7rem,5.1vw,4.7rem)] text-[var(--text-primary)]"
            >
              Turn the pages. Inside the{' '}
              <em className="italic font-normal text-[var(--accent)]">SYRO</em> standard.
            </h2>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Select manual spread">
            {DOSSIER_SPREADS.map((spread, idx) => (
              <button
                key={spread.pageNo}
                type="button"
                onClick={() => turnPage(idx)}
                aria-label={`Flip to manual page ${idx + 1}: ${spread.title}`}
                aria-pressed={idx === pageIdx}
                className={cn(
                  'h-10 w-10 rounded-full font-mono text-xs font-medium tabular-nums border transition-colors cursor-pointer',
                  idx === pageIdx
                    ? 'border-[#F4EFE6] bg-[#F4EFE6] text-[#150D10]'
                    : 'border-white/15 bg-[var(--surface-950)] text-[var(--text-secondary)] hover:text-[#F4EFE6] hover:border-white/35'
                )}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Book Spread Stage */}
        <div className="book-stage relative mt-10" data-cursor="FLIP PAGE">
            {/* Subtle Physical Paper Stack Depth Edges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 inset-x-3 h-2 bg-[#D9D0C2] border-x border-b border-[#B7AC9A] hidden sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 inset-x-6 h-2 bg-[#C4B9A9] border-x border-b border-[#9F9381] hidden sm:block"
            />

            <div className="relative overflow-hidden border border-[#D4C9B9] bg-[var(--paper-100)] text-[var(--paper-ink)] shadow-2xl">
              {/* Center Book Spine Crease (Desktop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/14 to-transparent lg:block"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.pageNo}
                  style={{ transformOrigin: direction === 1 ? 'left center' : 'right center' }}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: direction === 1 ? -14 : 14,
                        }
                  }
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, rotateY: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: direction === 1 ? 12 : -12,
                        }
                  }
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="book-leaf grid grid-cols-1 lg:grid-cols-2"
                >
                  {/* Left Page: Photographic Plate + Spec */}
                  <div className="relative flex flex-col justify-between border-b border-[var(--paper-rule)] p-6 sm:p-10 lg:border-b-0 lg:border-r">
                    <div className="flex items-center justify-between text-xs text-[var(--paper-muted)]">
                      <span>SYRO Innovative Fitness · Mumbai Manual</span>
                      <span className="font-mono tabular-nums font-semibold text-[var(--paper-ink)]">
                        {current.pageNo}
                      </span>
                    </div>

                    <ParallaxFrame
                      travelPercent={6}
                      className="liquid-glass-card my-6 aspect-[16/10] w-full border border-[var(--paper-rule)] bg-[#150D10]"
                    >
                      <Image
                        src={current.image}
                        alt={current.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </ParallaxFrame>

                    <div className="flex items-end justify-between border-t border-[var(--paper-rule)] pt-4">
                      <div>
                        <div className="text-xs text-[var(--paper-muted)]">
                          {current.metricLabel}
                        </div>
                        <div className="mt-1 font-display text-4xl font-light leading-none text-[var(--paper-ink)] tabular-nums">
                          {current.metricValue}
                        </div>
                      </div>
                      <div className="font-mono text-xs text-[var(--accent-ink)] font-semibold tabular-nums">
                        4.9★ · Mindspace &amp; Thakur Village
                      </div>
                    </div>
                  </div>

                  {/* Right Page: Editorial Blueprint Copy + Flip Controls */}
                  <div className="flex flex-col justify-between p-6 sm:p-10">
                    <div>
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.20em] font-semibold text-[var(--accent-ink)]">
                        {current.chapter}
                      </div>
                      <h3 className="mt-3 font-display text-3xl sm:text-[2.95rem] font-light leading-[0.98] tracking-[-0.02em] text-[var(--paper-ink)]">
                        {current.title}
                      </h3>
                      <p className="mt-4 text-sm sm:text-base text-[var(--paper-muted)] leading-relaxed">
                        {current.summary}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-[var(--paper-rule)] pt-6">
                        {current.bullets.map((item, i) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[var(--paper-ink)]"
                          >
                            <span className="font-mono text-xs font-bold text-[var(--accent-ink)] tabular-nums mt-0.5">
                              0{i + 1}.
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--paper-rule)] pt-6">
                      <Link
                        href={current.ctaHref}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--paper-ink)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--paper-100)] hover:bg-[var(--accent-ink)] transition-colors whitespace-nowrap"
                      >
                        <span>{current.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => turnPage(pageIdx - 1)}
                          aria-label="Previous manual spread"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--paper-ink)]/25 text-[var(--paper-ink)] hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => turnPage(pageIdx + 1)}
                          aria-label="Next manual spread"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--paper-ink)] bg-transparent px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--paper-ink)] hover:bg-[var(--paper-ink)] hover:text-[var(--paper-100)] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Flip Page</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
      </div>
    </section>
  );
}
