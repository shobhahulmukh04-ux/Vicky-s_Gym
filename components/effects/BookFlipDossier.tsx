'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FollowCursorLabel } from '@/components/effects/FollowCursorLabel';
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
    chapter: '90-Day Strength Blueprint',
    title: 'Why Quarterly Members Stick',
    summary:
      'Thirty days is barely enough to groove your barbell mechanics. Our 90-day Quarterly plan (₹5,500 · ₹1,833/mo) pairs structured progression with monthly coach reviews so consistency becomes automatic.',
    bullets: [
      'Week 1–2: Joint mobility, squat/hinge/press mechanics & starter split',
      'Week 3–8: Progressive overload tracking across racks & cable stations',
      'Week 9–12: Turf sled conditioning + sustainable Mumbai nutrition habits',
    ],
    metricLabel: 'Most chosen tier',
    metricValue: '₹61 / day',
    image: '/images/equipment-strength.jpg',
    imageAlt: 'Dual cable crossover and heavy dumbbell rack inside Vicky’s Gym',
    ctaLabel: 'Compare Membership Tiers',
    ctaHref: '/pricing',
  },
  {
    pageNo: '02 / 04',
    chapter: 'Zero-Intimidation Onboarding',
    title: 'What Happens In Your Free Trial',
    summary:
      'Never touched a barbell before? Walk in with indoor shoes and a towel. No hard-sell pitch desk — you get a full floor tour, a movement check, and a real 60-minute guided workout.',
    bullets: [
      '10-min branch tour across AC strength floor, cardio bay & steam suite',
      '15-min coach-led posture & machine setup calibration',
      '35-min actual workout matched to your energy and goal — ₹0 obligation',
    ],
    metricLabel: 'First-visit trial fee',
    metricValue: '₹0 Free',
    image: '/images/coach-session.jpg',
    imageAlt: 'Certified coach guiding dumbbell shoulder press mechanics on the floor',
    ctaLabel: 'Book Your Free Trial',
    ctaHref: '/free-trial',
  },
  {
    pageNo: '03 / 04',
    chapter: 'Respectful Floor Culture',
    title: "Women's Comfort & Coaching Standard",
    summary:
      'One of our most praised qualities across 245+ public reviews is our respectful crowd and attentive floor supervision. Dedicated changing rooms, clean lockers, and calm mid-morning slots make lifting welcoming.',
    bullets: [
      'Active certified floor coaches across morning & evening shifts',
      'Calm mid-morning & afternoon training window (10:30 AM – 4:30 PM)',
      'Dedicated clean ladies changing rooms, hot/cold showers & steam access',
    ],
    metricLabel: 'Public directory rating',
    metricValue: '4.3★ · 245+',
    image: '/images/transformation-editorial.jpg',
    imageAlt: 'Focused kettlebell conditioning training inside Vicky’s Gym',
    ctaLabel: 'Meet Our Coaches',
    ctaHref: '/trainers',
  },
  {
    pageNo: '04 / 04',
    chapter: 'Conditioning & Recovery',
    title: 'Turf Sleds & Detox Steam Suite',
    summary:
      'Most neighbourhood gyms stop at treadmills and mirrors. Vicky’s Gym pairs an outdoor synthetic turf conditioning lane with post-workout hot/cold showers and a detox steam room under one transparent fee.',
    bullets: [
      'Weighted prowler sleds, heavy battle ropes & athletic kettlebell work',
      'Full-floor HVAC engineered for Mumbai summer & monsoon humidity',
      'Post-session steam room recovery & hydration desk before heading home',
    ],
    metricLabel: 'Open Mon–Sat',
    metricValue: '06:00–23:00',
    image: '/images/functional-turf.jpg',
    imageAlt: 'Outdoor functional synthetic turf lane with sleds and battle ropes',
    ctaLabel: 'Explore Mumbai Branches',
    ctaHref: '/locations',
  },
];

/**
 * BookFlipDossier — Interactive 3D perspective double-spread physical club manual
 * crafted on warm Chalk-Stone paper with realistic center spine crease & hinge motion.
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
      aria-labelledby="dossier-heading"
      className="bg-[#131311] text-[var(--text-primary)] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent)]">
              05. Member House Manual
            </p>
            <h2
              id="dossier-heading"
              className="mt-2 font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.015em] sm:text-6xl"
            >
              Turn the pages. See how we coach.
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
                  'h-10 px-3.5 font-mono text-xs font-semibold tabular-nums border transition-colors',
                  idx === pageIdx
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'border-white/15 bg-[#0B0B0A] text-[var(--text-secondary)] hover:text-white hover:border-white/35'
                )}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Book Spread Stage */}
        <FollowCursorLabel label="Flip Spread" className="mt-10">
          <div className="book-stage relative">
            {/* Subtle Physical Paper Stack Depth Edges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 inset-x-3 h-2 bg-[#CFC9BC] border-x border-b border-[#A59F90] hidden sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 inset-x-6 h-2 bg-[#B8B2A4] border-x border-b border-[#8F897B] hidden sm:block"
            />

            <div className="relative overflow-hidden border border-[#CFC9BC] bg-[var(--paper-100)] text-[var(--paper-ink)] shadow-2xl">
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
                      <span>Vicky&apos;s Gym · Mumbai House Manual</span>
                      <span className="font-mono tabular-nums font-semibold text-[var(--paper-ink)]">
                        {current.pageNo}
                      </span>
                    </div>

                    <div className="liquid-glass-card relative my-6 aspect-[16/10] w-full overflow-hidden border border-[var(--paper-rule)] bg-[#0B0B0A]">
                      <Image
                        src={current.image}
                        alt={current.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex items-end justify-between border-t border-[var(--paper-rule)] pt-4">
                      <div>
                        <div className="text-xs text-[var(--paper-muted)]">
                          {current.metricLabel}
                        </div>
                        <div className="mt-1 font-display text-4xl font-extrabold leading-none text-[var(--paper-ink)] tabular-nums">
                          {current.metricValue}
                        </div>
                      </div>
                      <div className="font-mono text-xs text-[var(--accent-ink)] font-semibold tabular-nums">
                        Est. 2019 · TM 4116149
                      </div>
                    </div>
                  </div>

                  {/* Right Page: Editorial Blueprint Copy + Flip Controls */}
                  <div className="flex flex-col justify-between p-6 sm:p-10">
                    <div>
                      <div className="text-sm font-semibold text-[var(--accent-ink)]">
                        {current.chapter}
                      </div>
                      <h3 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold leading-[0.96] tracking-[-0.015em] text-[var(--paper-ink)]">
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
                        className="inline-flex h-11 items-center gap-2 bg-[var(--paper-ink)] px-5 text-xs font-semibold text-[var(--paper-100)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors whitespace-nowrap"
                      >
                        <span>{current.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => turnPage(pageIdx - 1)}
                          aria-label="Previous manual spread"
                          className="inline-flex h-10 w-10 items-center justify-center border border-[var(--paper-ink)]/25 text-[var(--paper-ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => turnPage(pageIdx + 1)}
                          aria-label="Next manual spread"
                          className="inline-flex h-10 items-center gap-1.5 border border-[var(--paper-ink)] bg-transparent px-4 text-xs font-semibold text-[var(--paper-ink)] hover:bg-[var(--paper-ink)] hover:text-[var(--paper-100)] transition-colors whitespace-nowrap"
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
        </FollowCursorLabel>
      </div>
    </section>
  );
}
