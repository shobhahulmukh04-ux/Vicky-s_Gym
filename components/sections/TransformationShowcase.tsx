'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeftRight, ArrowUpRight, Info } from 'lucide-react';
import { TRANSFORMATIONS } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { FollowCursorLabel } from '@/components/effects/FollowCursorLabel';

interface TransformationShowcaseProps {
  compact?: boolean;
}

export function TransformationShowcase({ compact = true }: TransformationShowcaseProps) {
  const [sliderPos, setSliderPos] = useState(52);
  const featured = TRANSFORMATIONS[0];
  const visibleStories = compact ? TRANSFORMATIONS.slice(0, 3) : TRANSFORMATIONS;

  return (
    <section
      aria-labelledby="transformations-heading"
      className="bg-[#0B0B0A] text-[var(--text-primary)] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-white/10">
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">
              Discipline &amp; Consistency
            </p>
            <h2
              id="transformations-heading"
              className="mt-2 font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.015em] sm:text-6xl"
            >
              Real routines. <span className="text-[var(--accent)]">Earned</span> week by week.
            </h2>
          </div>

          {compact && (
            <Link
              href="/transformations"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] border-b border-white/30 pb-1 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <span>See All Member Stories</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        {/* Ethical Illustrative Demo Colophon */}
        <div className="mt-6 flex items-start gap-2.5 border border-white/10 bg-[#131311] px-4 py-3 text-xs text-[var(--text-secondary)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <p>
            <strong className="text-[var(--text-primary)] uppercase tracking-wider font-mono text-[11px]">
              Illustrative Demo Content:
            </strong>{' '}
            Visuals and member journeys below showcase the transformation layout and will be
            replaced with verified, consent-signed Vicky&apos;s Gym member stories prior to live
            launch. Individual results vary with consistency and nutrition.
          </p>
        </div>

        {/* Full-Frame Interactive Before/After Spotlight */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <FollowCursorLabel label="Drag to Compare">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-black select-none">
                <Image
                  src={featured.imageAfter}
                  alt="After: guided coaching and strength progression at Vicky's Gym (illustrative demo)"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <Image
                    src={featured.imageBefore}
                    alt="Before: starting Day 1 on the gym floor (illustrative demo)"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    referrerPolicy="no-referrer"
                    className="object-cover grayscale contrast-95"
                  />
                </div>

                <div
                  aria-hidden="true"
                  style={{ left: `${sliderPos}%` }}
                  className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[var(--accent)]"
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[var(--accent)] text-[var(--accent-fg)] shadow-xl">
                    <ArrowLeftRight className="h-4 w-4" />
                  </div>
                </div>

                <div className="pointer-events-none absolute left-4 top-4 bg-[#0B0B0A]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  DAY 01 · STARTING POINT
                </div>
                <div className="pointer-events-none absolute right-4 top-4 bg-[var(--accent)] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-fg)]">
                  MONTH 05 · COACHED ROUTINE
                </div>

                <label htmlFor="transformation-compare-slider" className="sr-only">
                  Compare Day 1 versus Month 5 training progress
                </label>
                <input
                  id="transformation-compare-slider"
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            </FollowCursorLabel>
            <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              DRAG OR USE ARROW KEYS TO COMPARE DAY 01 VS. MONTH 05
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-semibold text-[var(--accent)]">
              Illustrative Story · {featured.duration}
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold leading-[1.0]">
              {featured.goalResult}
            </h3>
            <blockquote className="text-base sm:text-lg leading-relaxed text-[var(--text-primary)]/90">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <div className="border-t border-white/10 pt-4 text-xs">
              <div className="font-semibold text-[var(--text-primary)]">{featured.memberLabel}</div>
              <div className="text-[var(--text-secondary)] mt-1">
                {featured.locality} · {featured.program}
              </div>
            </div>
            <Link
              href="/free-trial"
              className="inline-flex h-12 items-center justify-center gap-2 bg-[var(--accent)] px-7 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              <span>Start Your Own Routine</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Hairline Editorial Story Columns (Zero Box Cards) */}
        <div className="mt-14 grid grid-cols-1 border-t border-white/10 pt-10 md:grid-cols-3 md:divide-x md:divide-white/10">
          {visibleStories.map((story, idx) => (
            <article
              key={story.id}
              className="py-6 md:py-0 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--accent)]">
                    0{idx + 1} · {story.duration}
                  </span>
                  <span className="text-[var(--text-secondary)]">Illustrative Routine</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-[var(--text-primary)]">
                  {story.goalResult}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/[0.08] font-mono text-[11px] uppercase tracking-[0.1em]">
                <div className="text-[var(--text-primary)]">{story.memberLabel}</div>
                <div className="text-[var(--text-secondary)] mt-0.5">{story.locality}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
