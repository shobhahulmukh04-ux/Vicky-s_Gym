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
      aria-labelledby="reviews-heading"
      className="bg-[#0B0B0A] text-[var(--text-primary)] border-t border-white/10"
    >
      <FlashlightSurface beamRadius={440} className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 pb-10 sm:flex-row sm:items-end sm:justify-between border-b border-white/10">
            <div>
              <p className="text-sm font-medium text-[var(--accent)]">
                08. Verified Public Reviews · 245+ Ratings
              </p>
              <h2
                id="reviews-heading"
                className="mt-2 font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl"
              >
                What northern Mumbai lifters say.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? 'Resume review rotation' : 'Pause review rotation'}
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors"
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
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next member review"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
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
            className="mt-10 border border-white/12 bg-[#131311]/90 p-7 sm:p-10 lg:p-14"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="max-w-4xl"
              >
                <div
                  className="flex items-center gap-1 text-[var(--accent)]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="mt-6 font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.08] text-[var(--text-primary)]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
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

            <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="Choose review">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`Read review ${idx + 1} by ${item.author}`}
                  onClick={() => setIndex(idx)}
                  className={cn(
                    'h-1.5 transition-all',
                    idx === index
                      ? 'w-10 bg-[var(--accent)]'
                      : 'w-4 bg-white/15 hover:bg-white/35'
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </FlashlightSurface>
    </section>
  );
}
