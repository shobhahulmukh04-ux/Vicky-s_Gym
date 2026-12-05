'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { LOCATIONS, ADDITIONAL_NETWORK_AREAS } from '@/lib/config/location-data';
import { SilkCurtain } from '@/components/effects/PourScrollBar';
import { PondRippleLink } from '@/components/effects/PondRippleButton';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function BranchLocatorTeaser() {
  const [selectedSlug, setSelectedSlug] = useState<string>(LOCATIONS[0].slug);
  const selectedBranch = LOCATIONS.find((l) => l.slug === selectedSlug) ?? LOCATIONS[0];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    selectedBranch.mapsQuery
  )}`;

  return (
    <section
      aria-labelledby="branches-heading"
      className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SilkCurtain className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between border-b border-[var(--paper-rule)]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">
              07. Northern Mumbai Branch Atlas
            </p>
            <h2
              id="branches-heading"
              className="mt-2 font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.015em] text-[var(--paper-ink)] sm:text-6xl"
            >
              Find your nearest Vicky&apos;s Gym.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--paper-muted)]">
              Select a locality to inspect exact timings, landmarks, and walking directions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose Vicky's Gym branch locality"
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
                    'h-10 px-5 text-xs sm:text-sm font-semibold transition-colors border whitespace-nowrap',
                    active
                      ? 'border-[#0B0B0A] bg-[#0B0B0A] text-[var(--paper-100)]'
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
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-[var(--paper-rule)] bg-[var(--paper-100)] overflow-hidden"
        >
          <div className="liquid-glass-card relative min-h-[280px] lg:col-span-5 lg:min-h-[420px] bg-[#0B0B0A]">
            <Image
              src={selectedBranch.heroImage}
              alt={selectedBranch.heroAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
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
              <div className="text-xs font-semibold text-[var(--accent-ink)]">
                {selectedBranch.isPrimary ? 'Flagship Branch' : 'Active Branch'} ·{' '}
                {selectedBranch.area}
              </div>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[var(--paper-ink)]">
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
                className="inline-flex h-11 items-center justify-center bg-[var(--accent)] px-6 text-xs sm:text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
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
                className="inline-flex h-11 items-center justify-center gap-1.5 border border-[var(--paper-ink)]/30 px-5 text-xs sm:text-sm font-semibold text-[var(--paper-ink)] hover:border-[var(--paper-ink)] transition-colors whitespace-nowrap"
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
