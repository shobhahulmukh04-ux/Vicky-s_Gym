'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '@/lib/config/site';
import { FlashlightSurface } from '@/components/effects/FlashlightSurface';
import { cn } from '@/lib/utils';

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced]);

  const current = TESTIMONIALS[index];

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-[72px] bg-[var(--surface-950)] text-[var(--text-primary)] border-t border-white/10"
    >
      <FlashlightSurface beamRadius={460} className="py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 pb-12 sm:flex-row sm:items-end sm:justify-between border-b border-white/10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                08 · Verified Member Reviews · 4.9★ Rated
              </p>
              <h2
                id="reviews-heading"
                className="mt-4 font-display font-normal leading-[0.95] tracking-[-0.025em] text-[clamp(2.7rem,5.1vw,4.7rem)] text-[var(--text-primary)]"
              >
                What Mumbai&apos;s discerning{' '}
                <em className="italic font-normal text-[var(--accent)]">members</em> say.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="mr-3 hidden sm:inline-block font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                0{index + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? 'Resume review rotation' : 'Pause review rotation'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {paused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous member review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next member review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="relative mt-12 overflow-hidden border-y border-white/14 bg-[var(--surface-900)]/60 py-10 px-6 sm:p-12 lg:p-16"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 max-w-4xl"
              >
                <div
                  className="flex items-center gap-1.5 text-[var(--accent)]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="mt-7 font-display italic text-[1.75rem] sm:text-4xl lg:text-[2.95rem] font-light leading-[1.16] tracking-[-0.015em] text-[var(--text-primary)]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold text-[var(--text-primary)]">{current.author}</span>
                  <span aria-hidden="true" className="text-[var(--text-secondary)]">
                    ·
                  </span>
                  <span className="text-[var(--text-secondary)]">{current.locality}</span>
                  <span aria-hidden="true" className="text-[var(--text-secondary)]">
                    ·
                  </span>
                  <span className="font-mono text-xs text-[var(--accent)]">{current.source}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div
              className="relative z-10 mt-9 flex items-center gap-2.5"
              role="tablist"
              aria-label="Choose review"
            >
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`Read review ${idx + 1} by ${item.author}`}
                  onClick={() => setIndex(idx)}
                  className={cn(
                    'relative h-[3px] overflow-hidden transition-all cursor-pointer',
                    idx === index
                      ? 'w-12 bg-white/20'
                      : 'w-5 bg-white/15 hover:bg-white/35'
                  )}
                >
                  {idx === index && (
                    <motion.span
                      key={`${current.id}-${paused ? 'p' : 'r'}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || prefersReduced ? 1 : 1 }}
                      transition={{
                        duration: paused || prefersReduced ? 0.1 : 6,
                        ease: 'linear',
                      }}
                      className="block h-full w-full origin-left bg-[var(--accent)]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </FlashlightSurface>
    </section>
  );
}
