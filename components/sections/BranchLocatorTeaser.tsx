'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LOCATIONS, ADDITIONAL_NETWORK_AREAS } from '@/lib/config/location-data';
import { SilkCurtain } from '@/components/effects/PourScrollBar';
import { ParallaxFrame } from '@/components/effects/ParallaxLayer';
import { PondRippleLink } from '@/components/effects/PondRippleButton';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function BranchLocatorTeaser() {
  const [selectedSlug, setSelectedSlug] = useState<string>(LOCATIONS[0].slug);
  const prefersReduced = useReducedMotion();
  const selectedBranch = LOCATIONS.find((l) => l.slug === selectedSlug) ?? LOCATIONS[0];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    selectedBranch.mapsQuery
  )}`;

  return (
    <section
      id="clubs"
      aria-labelledby="branches-heading"
      className="scroll-mt-[72px] bg-[var(--paper-100)] text-[var(--paper-ink)] py-24 lg:py-36 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SilkCurtain className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between border-b border-[var(--paper-rule)]">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] font-medium text-[var(--accent-ink)]">
              07 · Mumbai Sanctuary Atlas
            </p>
            <h2
              id="branches-heading"
              className="mt-4 font-display font-normal leading-[0.95] tracking-[-0.025em] text-[clamp(2.7rem,5.1vw,4.7rem)] text-[var(--paper-ink)]"
            >
              Visit your nearest{' '}
              <em className="italic font-normal text-[var(--accent-ink)]">SYRO</em> club.
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] text-[var(--paper-muted)] leading-[1.7]">
              Select Mindspace (Malad West) or Thakur Village (Kandivali East) for exact hours,
              addresses, and concierge directions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose SYRO Innovative Fitness club"
            className="flex flex-wrap gap-2"
          >
            {LOCATIONS.map((loc) => {
              const active = loc.slug === selectedBranch.slug;
              return (
                <button
                  key={loc.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSlug(loc.slug)}
                  className={cn(
                    'h-10 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.14em] transition-colors border whitespace-nowrap cursor-pointer',
                    active
                      ? 'border-[var(--surface-950)] bg-[var(--surface-950)] text-[var(--paper-100)]'
                      : 'border-[var(--paper-rule)] bg-transparent text-[var(--paper-muted)] hover:border-[var(--paper-ink)] hover:text-[var(--paper-ink)]'
                  )}
                >
                  {loc.chipLabel}
                </button>
              );
            })}
          </div>
        </SilkCurtain>

        {/* Active Branch Architectural Spread */}
        <div
          role="tabpanel"
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 border border-[var(--paper-rule)] bg-[var(--paper-100)] overflow-hidden"
        >
          <div
            data-cursor="VIEW CLUB"
            className="liquid-glass-card relative min-h-[280px] lg:col-span-5 lg:min-h-[440px] overflow-hidden bg-[var(--surface-950)]"
          >
            <ParallaxFrame travelPercent={7} className="absolute inset-0 h-full w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedBranch.slug}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={selectedBranch.heroImage}
                    alt={selectedBranch.heroAlt}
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
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#150D10]/85 via-[#150D10]/18 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between text-xs text-white">
              <span className="font-semibold">{selectedBranch.area}</span>
              <span className="font-mono font-semibold text-[var(--accent)] tabular-nums">
                {selectedBranch.rating} · {selectedBranch.reviewCountLabel}
              </span>
            </div>
          </div>

          <div className="p-7 sm:p-10 lg:col-span-7 flex flex-col justify-between gap-7">
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.20em] font-semibold text-[var(--accent-ink)]">
                {selectedBranch.isPrimary ? 'Flagship Sanctuary' : 'Wellness Club'} ·{' '}
                {selectedBranch.area}
              </div>
              <h3 className="mt-2.5 font-display text-4xl sm:text-[2.95rem] font-light leading-none text-[var(--paper-ink)]">
                {selectedBranch.shortName}
              </h3>

              <div className="mt-6 space-y-3.5 text-sm text-[var(--paper-muted)]">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]"
                    aria-hidden="true"
                  />
                  <span>{selectedBranch.address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs sm:text-sm tabular-nums text-[var(--paper-ink)]">
                    {selectedBranch.hoursWeekday} · {selectedBranch.hoursSunday}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[var(--accent-ink)]"
                    aria-hidden="true"
                  />
                  <a
                    href={selectedBranch.phoneHref}
                    onClick={() =>
                      trackEvent('call_click', { location: `branch_teaser_${selectedBranch.slug}` })
                    }
                    className="font-mono text-sm font-semibold text-[var(--paper-ink)] hover:text-[var(--accent-ink)] tabular-nums"
                  >
                    {selectedBranch.phoneDisplay}
                  </a>
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs text-[var(--paper-muted)] border-t border-[var(--paper-rule)] pt-5">
                {selectedBranch.highlights.slice(0, 4).map((hl, i) => (
                  <li key={hl} className="flex items-start gap-2">
                    <span className="font-mono text-[11px] font-bold text-[var(--accent-ink)] tabular-nums">
                      0{i + 1}.
                    </span>
                    <span className="text-[var(--paper-ink)]">{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <PondRippleLink
                href={`/locations/${selectedBranch.slug}`}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--surface-950)] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--paper-100)] hover:bg-[var(--accent-ink)] transition-colors whitespace-nowrap"
              >
                <span>Explore {selectedBranch.chipLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </PondRippleLink>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('directions_click', {
                    location: `branch_teaser_${selectedBranch.slug}`,
                  })
                }
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[var(--paper-ink)]/30 px-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--paper-ink)] hover:border-[var(--paper-ink)] transition-colors whitespace-nowrap"
              >
                <span>Google Maps Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Additional Confirmed Network Locations Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ADDITIONAL_NETWORK_AREAS.map((area) => (
            <div
              key={area.name}
              className="flex flex-col justify-between gap-2 border border-[var(--paper-rule)] bg-[var(--paper-200)]/60 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="text-sm font-bold text-[var(--paper-ink)]">{area.name}</div>
                <p className="text-xs text-[var(--paper-muted)] mt-0.5">{area.address}</p>
              </div>
              <div className="shrink-0 font-mono text-xs font-semibold text-[var(--accent-ink)]">
                {area.status}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-right">
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--paper-ink)] hover:text-[var(--accent-ink)] transition-colors"
          >
            <span>See all locations &amp; catchment info</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
