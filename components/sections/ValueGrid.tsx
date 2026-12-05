'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { SilkCurtain } from '@/components/effects/PourScrollBar';

/**
 * ValueGrid — Warm Architectural Chalk-Stone (#F2EFE9) Editorial Chapter.
 * Breaks dark-page monotony with an asymmetric magazine grid inspired by ERA Residence & Pasqua.
 */
export function ValueGrid() {
  return (
    <section
      aria-labelledby="why-vickys-heading"
      className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SilkCurtain className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between border-b border-[var(--paper-rule)]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">
              01. The Floor Standard
            </p>
            <h2
              id="why-vickys-heading"
              className="mt-2 font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.015em] text-[var(--paper-ink)] sm:text-6xl"
            >
              Built like a serious training house — priced for your neighbourhood.
            </h2>
          </div>

          <p className="max-w-[40ch] text-sm sm:text-base text-[var(--paper-muted)] leading-relaxed">
            Every square foot across Dahisar and Malad is engineered for heavy lifting, breathable
            cooling, and coaches who actively teach form.
          </p>
        </SilkCurtain>

        {/* Asymmetric Editorial Layout: Left Feature Plate + Right 4-Discipline Hairline Matrix */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="liquid-glass-card relative aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[300px] w-full overflow-hidden border border-[var(--paper-rule)] bg-[#0B0B0A]">
              <Image
                src="/images/functional-turf.jpg"
                alt="Functional synthetic turf lane with sleds and kettlebells at Vicky's Gym"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between gap-4 text-white">
                <div>
                  <div className="text-xs text-white/75">Kokanipada &amp; Maratha Colony</div>
                  <div className="font-display text-2xl font-bold leading-tight">
                    Outdoor Sled &amp; Conditioning Turf
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--accent)] font-semibold whitespace-nowrap">
                  Included in all plans
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--paper-rule)] pt-5">
              <span className="text-xs text-[var(--paper-muted)]">
                Explore all 6 verified training zones
              </span>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--paper-ink)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
              >
                <span>View Floor Gallery</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--paper-rule)]">
            {SITE_CONFIG.valuePillars.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between border-r border-b border-[var(--paper-rule)] p-7 sm:p-8 bg-[var(--paper-100)] hover:bg-[var(--paper-200)]/65 transition-colors"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-ink)] tabular-nums">
                      {pillar.index}.
                    </span>
                    <span className="text-xs text-[var(--paper-muted)]">{pillar.metric}</span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold leading-none text-[var(--paper-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--accent-ink)]">
                    {pillar.headline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--paper-muted)]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
