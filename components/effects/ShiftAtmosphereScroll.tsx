'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';

interface TrainingShift {
  id: string;
  window: string;
  label: string;
  crowd: string;
  headline: string;
  detail: string;
  bestFor: string;
  glowColor: string;
}

const MUMBAI_SHIFTS: TrainingShift[] = [
  {
    id: 'dawn',
    window: '06:00 – 09:30',
    label: 'Golden Dawn Strength',
    crowd: 'Focused early lifters',
    headline: 'Cool AC air, open squat racks, zero waiting.',
    detail:
      'Before Western Express Highway traffic builds, our Dahisar and Malad floors run crisp HVAC and full floor coaching for uninterrupted compound sets.',
    bestFor: 'Working professionals & heavy barbell blocks',
    glowColor: 'rgba(245, 166, 91, 0.24)',
  },
  {
    id: 'midday',
    window: '10:30 – 16:30',
    label: 'Calm Midday Window',
    crowd: 'Quiet & unhurried',
    headline: 'Our calmest floor hours — ideal for beginners and women.',
    detail:
      'Spacious access across cable crossovers, dumbbells, and cardio bays with attentive one-on-one posture guidance and dedicated ladies changing rooms.',
    bestFor: 'Beginners, women’s training & mobility sessions',
    glowColor: 'rgba(226, 214, 194, 0.16)',
  },
  {
    id: 'sunset',
    window: '18:00 – 21:00',
    label: 'Mumbai Sunset & Peak Forge',
    crowd: 'High energy',
    headline: 'Outdoor turf sleds at dusk and electric floor momentum.',
    detail:
      'Push weighted prowler sleds and battle ropes under evening air while certified floor coaches keep racks moving smoothly across every branch.',
    bestFor: 'Turf conditioning, hypertrophy & community energy',
    glowColor: 'rgba(232, 76, 30, 0.28)',
  },
  {
    id: 'night',
    window: '21:00 – 23:00',
    label: 'Late Iron & Steam Recovery',
    crowd: 'Winding down',
    headline: 'Finish late, step into the detox steam suite, sleep deeper.',
    detail:
      'Open until 11:00 PM Monday to Saturday so late office hours never break your streak — finish with hot/cold showers and steam recovery.',
    bestFor: 'Late commuters & post-session steam recovery',
    glowColor: 'rgba(130, 148, 184, 0.20)',
  },
];

/**
 * ShiftAtmosphereScroll — Scroll-linked Mumbai dawn-to-night lighting horizon chapter.
 * Shifts warm golden sunrise -> dusk ember -> deep twilight strictly via GPU opacity/transform.
 */
export function ShiftAtmosphereScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>('sunset');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-linked horizon arc motion (compositor-only transform & opacity)
  const sunX = useTransform(scrollYProgress, [0, 1], ['-16%', '18%']);
  const sunY = useTransform(scrollYProgress, [0, 0.5, 1], ['24%', '-6%', '28%']);
  const sunsetOpacity = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.25, 0.9, 0.3]);

  const activeShift = MUMBAI_SHIFTS.find((s) => s.id === activeId) ?? MUMBAI_SHIFTS[2];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="shift-atmosphere-heading"
      className="relative isolate overflow-hidden bg-[#0B0B0A] text-[var(--text-primary)] py-20 lg:py-28 border-t border-white/10"
    >
      {/* Scroll-linked Golden Dawn to Mumbai Sunset Horizon Glow */}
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
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[520px] w-[760px] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-500"
      >
        <div
          className="h-full w-full rounded-full transition-all duration-500"
          style={{
            background: `radial-gradient(circle, ${activeShift.glowColor} 0%, rgba(232,76,30,0.06) 46%, transparent 74%)`,
          }}
        />
      </motion.div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent)]">
              03. Mumbai Training Rhythm · 6:00 AM to 11:00 PM
            </p>
            <h2
              id="shift-atmosphere-heading"
              className="mt-2 font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.015em] sm:text-6xl"
            >
              From first light to last steam session.
            </h2>
          </div>

          <p className="max-w-[40ch] text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Every hour on our floor has its own tempo. Pick a shift below to see crowd levels and
            choose the time that fits your schedule.
          </p>
        </div>

        {/* Interactive Shift Selector + Detail Spread */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div
            role="tablist"
            aria-label="Daily training shifts"
            className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10"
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
                    'w-full py-5 px-4 text-left transition-colors flex items-center justify-between gap-4',
                    selected
                      ? 'bg-white/[0.05] text-[var(--text-primary)]'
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
                    <div className="mt-1 font-display text-2xl font-bold tracking-tight">
                      {shift.label}
                    </div>
                  </div>
                  <span
                    className={cn(
                      'text-xs shrink-0',
                      selected ? 'text-[var(--accent)] font-medium' : 'text-[var(--text-secondary)]'
                    )}
                  >
                    {shift.crowd}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Shift Feature Panel */}
          <div
            role="tabpanel"
            className="lg:col-span-7 flex flex-col justify-between border border-white/12 bg-[#131311]/90 p-7 sm:p-10"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-2 font-mono text-[var(--text-primary)] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{activeShift.window}</span>
                </span>
                <span>{activeShift.crowd}</span>
              </div>

              <h3 className="mt-7 font-display text-3xl sm:text-5xl font-extrabold leading-[0.98] text-[var(--text-primary)]">
                {activeShift.headline}
              </h3>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                {activeShift.detail}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-[var(--text-secondary)]">
                Best suited for:{' '}
                <span className="font-medium text-[var(--text-primary)]">
                  {activeShift.bestFor}
                </span>
              </div>
              <Link
                href="/free-trial"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-[var(--accent)] px-5 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
              >
                <span>Reserve This Time Slot</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
