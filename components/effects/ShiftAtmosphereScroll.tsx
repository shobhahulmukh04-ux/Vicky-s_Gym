'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Clock } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useConcierge } from '@/components/providers/ConciergeProvider';
import type { TIME_OPTIONS } from '@/lib/validations';
import { cn } from '@/lib/utils';

type TimeOption = (typeof TIME_OPTIONS)[number];

interface TrainingShift {
  id: string;
  window: string;
  label: string;
  crowd: string;
  headline: string;
  detail: string;
  bestFor: string;
  glowColor: string;
  image: string;
  imageAlt: string;
  imageFilter: string;
  climateSpec: string;
  arcProgress: number; // 0..1 along solar/twilight horizon arc
  conciergeWindow: TimeOption;
}

const MUMBAI_SHIFTS: TrainingShift[] = [
  {
    id: 'dawn',
    window: '06:00 – 09:30',
    label: 'Morning Executive',
    crowd: 'Focused early rhythm',
    headline: 'Cool architectural light, open racks, espresso at SYRO Eats.',
    detail:
      'Before Mindspace and Link Road traffic builds, our flagship floor runs crisp climate control and uncrowded strength bays — finish with a clean breakfast bowl before your first board call.',
    bestFor: 'Founders, executives & compound strength blocks',
    glowColor: 'rgba(244, 239, 230, 0.22)',
    image: '/images/syro-hero-club.jpg',
    imageAlt: 'Morning daylight across SYRO Mindspace biomechanical strength floor',
    imageFilter: 'brightness-[0.76] contrast-[1.05] saturate-[0.92]',
    climateSpec: '20.5°C Floor · Espresso Bar Open · 06:00 IST',
    arcProgress: 0.14,
    conciergeWindow: 'Morning (6:00 AM – 10:30 AM)',
  },
  {
    id: 'midday',
    window: '10:30 – 16:30',
    label: 'Calm Midday & Yoga',
    crowd: 'Serene & unhurried',
    headline: 'Quiet glass-lit movement in the Yoga Room and open floor.',
    detail:
      'Our calmest sanctuary hours across both Mindspace and Thakur Village — ideal for unhurried mobility flows, beginner posture calibration, and private personal training.',
    bestFor: 'Yoga, mobility, beginners & private 1-on-1 coaching',
    glowColor: 'rgba(229, 203, 184, 0.24)',
    image: '/images/syro-eats-lounge.jpg',
    imageAlt: 'Sunlit SYRO Eats travertine lounge and quiet midday sanctuary atmosphere',
    imageFilter: 'brightness-[0.72] contrast-[1.04] saturate-[0.88]',
    climateSpec: '21.0°C Yoga Suite · Uncrowded Floor · 12:30 IST',
    arcProgress: 0.44,
    conciergeWindow: 'Midday Calm (11:00 AM – 4:30 PM)',
  },
  {
    id: 'sunset',
    window: '18:00 – 21:00',
    label: 'Evening Track & Iron',
    crowd: 'Driven momentum',
    headline: 'Indoor running track sleds and zero-crowd strength architecture.',
    detail:
      'Drive weighted sleds down our indoor sprint track and lift under warm evening cove illumination while attentive SYRO floor coaches keep every zone seamless.',
    bestFor: 'Indoor track conditioning, hypertrophy & athletic power',
    glowColor: 'rgba(138, 125, 96, 0.30)',
    image: '/images/syro-running-track.jpg',
    imageAlt: 'Warm architectural cove illumination over SYRO indoor sprint track at dusk',
    imageFilter: 'brightness-[0.68] contrast-[1.08] saturate-[0.95]',
    climateSpec: '20.0°C Track · Weighted Sleds Active · 19:00 IST',
    arcProgress: 0.72,
    conciergeWindow: 'Evening Peak (5:00 PM – 11:00 PM)',
  },
  {
    id: 'night',
    window: '21:00 – 23:00',
    label: 'Late Contrast Recovery',
    crowd: 'Restorative calm',
    headline: 'Step into the Himalayan salt sauna & ice plunge, sleep deeper.',
    detail:
      'Open until 11:00 PM Monday through Saturday so late office schedules never break your ritual — alternate red-light salt sauna warmth with cold-plunge clarity before heading home.',
    bestFor: 'Contrast therapy, cold plunge & deep recovery',
    glowColor: 'rgba(114, 27, 46, 0.44)',
    image: '/images/syro-recovery-suite.jpg',
    imageAlt: 'Evening basalt cold plunge and glowing Himalayan salt-brick sauna at SYRO',
    imageFilter: 'brightness-[0.66] contrast-[1.10] saturate-[0.96]',
    climateSpec: '4°C Cold Plunge · 65°C Salt Sauna · 21:30 IST',
    arcProgress: 0.92,
    conciergeWindow: 'Evening Peak (5:00 PM – 11:00 PM)',
  },
];

/**
 * Computes (x, y) point along the semi-circular horizon arc SVG (cx=140, cy=68, r=58)
 * from left horizon (0) to right twilight (1).
 */
function horizonPoint(progress: number) {
  const angle = Math.PI * (1 - progress);
  const cx = 140;
  const cy = 68;
  const r = 56;
  return {
    x: cx + r * Math.cos(angle),
    y: cy - r * Math.sin(angle),
  };
}

/**
 * ShiftAtmosphereScroll — ERA Residence inspired Dawn-to-Twilight Architectural Stage.
 * Synchronizes full-bleed club photography, ambient color grading, an animated solar/twilight
 * elevation dial, and direct Concierge window reservation.
 */
export function ShiftAtmosphereScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { openConcierge } = useConcierge();
  const [activeId, setActiveId] = useState<string>('night');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const sunX = useTransform(scrollYProgress, [0, 1], ['-14%', '16%']);
  const sunY = useTransform(scrollYProgress, [0, 0.5, 1], ['22%', '-4%', '24%']);
  const sunsetOpacity = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.25, 0.9, 0.3]);

  const activeShift = MUMBAI_SHIFTS.find((s) => s.id === activeId) ?? MUMBAI_SHIFTS[3];
  const orb = horizonPoint(activeShift.arcProgress);

  return (
    <section
      id="rhythm"
      ref={sectionRef}
      aria-labelledby="shift-atmosphere-heading"
      className="scroll-mt-[72px] relative isolate overflow-hidden bg-[var(--surface-950)] text-[var(--text-primary)] py-24 lg:py-36 border-t border-white/[0.08]"
    >
      {/* Scroll-linked Architectural Horizon Glow */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReduced
            ? undefined
            : {
                x: sunX,
                y: sunY,
                opacity: sunsetOpacity,
              }
        }
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[540px] w-[820px] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-700"
      >
        <div
          className="h-full w-full rounded-full transition-all duration-700"
          style={{
            background: `radial-gradient(circle, ${activeShift.glowColor} 0%, rgba(114,27,46,0.12) 48%, transparent 74%)`,
          }}
        />
      </motion.div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header + Animated Solar Horizon Arc Dial */}
        <div className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between border-b border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              03 · Sanctuary Rhythm · Dawn to Twilight
            </p>
            <h2
              id="shift-atmosphere-heading"
              className="mt-4 font-display font-light leading-[0.95] tracking-[-0.025em] text-[clamp(2.7rem,5.1vw,4.7rem)] text-[var(--text-primary)]"
            >
              From first espresso to final{' '}
              <em className="italic font-light text-[var(--accent)]">cold plunge</em>.
            </h2>
          </div>

          {/* Architectural Horizon Dial (ERA Residence Day/Night signature) */}
          <div className="flex items-center gap-5 shrink-0">
            <div className="hidden sm:block text-right">
              <div className="font-mono text-[10px] uppercase tracking-[0.20em] text-[var(--accent)]">
                Atmospheric State
              </div>
              <div className="mt-1 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                {activeShift.climateSpec}
              </div>
            </div>
            <svg
              width="148"
              height="74"
              viewBox="66 6 148 72"
              aria-hidden="true"
              className="shrink-0 overflow-visible"
            >
              <line
                x1="74"
                y1="68"
                x2="206"
                y2="68"
                stroke="rgba(244,239,230,0.20)"
                strokeWidth="1"
              />
              <path
                d="M 84 68 A 56 56 0 0 1 196 68"
                fill="none"
                stroke="rgba(229,203,184,0.34)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <motion.g
                initial={{ x: orb.x, y: orb.y }}
                animate={{ x: orb.x, y: orb.y }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <circle cx="0" cy="0" r="5.5" fill="#E5CBB8" />
                <circle
                  cx="0"
                  cy="0"
                  r="11"
                  fill="none"
                  stroke="rgba(229,203,184,0.38)"
                  strokeWidth="1"
                />
              </motion.g>
              <text
                x="74"
                y="77"
                fill="rgba(244,239,230,0.45)"
                fontSize="7"
                fontFamily="monospace"
                letterSpacing="1"
              >
                06:00
              </text>
              <text
                x="184"
                y="77"
                fill="rgba(244,239,230,0.45)"
                fontSize="7"
                fontFamily="monospace"
                letterSpacing="1"
              >
                23:00
              </text>
            </svg>
          </div>
        </div>

        {/* Synchronized Architectural Stage: Left Shift Ledger + Right Live Full-Bleed Architectural Room */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div
            role="tablist"
            aria-label="Daily sanctuary windows"
            className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10 flex flex-col justify-between"
          >
            {MUMBAI_SHIFTS.map((shift, idx) => {
              const selected = shift.id === activeShift.id;
              return (
                <button
                  key={shift.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(shift.id)}
                  className={cn(
                    'w-full flex-1 py-6 px-4 text-left transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer',
                    selected
                      ? 'bg-[#22151A] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-white/[0.025] hover:text-[var(--text-primary)]'
                  )}
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                      <span className={selected ? 'text-[var(--accent)] font-semibold' : ''}>
                        0{idx + 1}.
                      </span>
                      <span>{shift.window}</span>
                    </div>
                    <div className="mt-1.5 font-display text-[1.8rem] font-light leading-tight tracking-[-0.015em]">
                      {shift.label}
                    </div>
                  </div>
                  <span
                    className={cn(
                      'text-xs shrink-0 transition-colors',
                      selected ? 'text-[var(--accent)] font-medium' : 'text-[var(--text-secondary)]'
                    )}
                  >
                    {shift.crowd}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Synchronized Full-Bleed Architectural Room Stage */}
          <div
            role="tabpanel"
            data-cursor="EXPERIENCE"
            className="lg:col-span-7 relative isolate min-h-[460px] sm:min-h-[520px] flex flex-col justify-between overflow-hidden border border-white/14 bg-[#150D10] p-7 sm:p-11"
          >
            {/* Crossfading Full-Bleed Architectural Photography Layer */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeShift.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeShift.image}
                    alt={activeShift.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    referrerPolicy="no-referrer"
                    className={cn('object-cover transition-all duration-700', activeShift.imageFilter)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Measured Oxblood Architectural Lighting Scrims for 4.5:1+ Legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#150D10] via-[#150D10]/72 to-[#150D10]/45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 transition-colors duration-700"
              style={{
                background: `radial-gradient(ellipse 85% 60% at 80% 15%, ${activeShift.glowColor} 0%, transparent 65%)`,
              }}
            />

            {/* Top Atmospheric Spec Ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5 text-xs text-[#F4EFE6]/85">
              <span className="inline-flex items-center gap-2 font-mono text-[#F4EFE6] tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{activeShift.window}</span>
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--accent)]">
                {activeShift.climateSpec}
              </span>
            </div>

            {/* Center Editorial Story */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeShift.id}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="my-8"
              >
                <h3 className="font-display text-3xl sm:text-[2.95rem] font-light leading-[1.03] tracking-[-0.02em] text-[#F4EFE6] max-w-2xl">
                  {activeShift.headline}
                </h3>

                <p className="mt-5 text-sm sm:text-[15.5px] leading-[1.72] text-[#F4EFE6]/82 max-w-xl">
                  {activeShift.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Action Bar — Opens Instant Concierge Pre-Filled to This Exact Window */}
            <div className="flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-[#F4EFE6]/72">
                Ideal for:{' '}
                <span className="font-medium text-[#F4EFE6]">{activeShift.bestFor}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  openConcierge({
                    defaultWindow: activeShift.conciergeWindow,
                    source: `shift_${activeShift.id}`,
                  })
                }
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F4EFE6] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#150D10] hover:bg-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Reserve This Window</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
