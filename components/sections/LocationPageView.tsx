import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Car,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Star,
  Train,
} from 'lucide-react';
import { LOCATIONS, type BranchLocation } from '@/lib/config/location-data';
import { StructuredData } from '@/components/seo/StructuredData';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { PondRippleLink } from '@/components/effects/PondRippleButton';
import { buildBreadcrumbJsonLd, buildLocationJsonLd } from '@/lib/seo';

interface LocationPageViewProps {
  location: BranchLocation;
}

export function LocationPageView({ location }: LocationPageViewProps) {
  const sisterBranches = LOCATIONS.filter((l) => l.slug !== location.slug);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.mapsQuery
  )}`;

  const schemaData = [
    buildLocationJsonLd({
      name: `SYRO Innovative Fitness — ${location.shortName}`,
      slug: location.slug,
      streetAddress: location.address,
      locality: location.area,
      postalCode: location.postalCode,
      phone: location.phoneDisplay,
      lat: location.geo.lat,
      lng: location.geo.lng,
      image: location.heroImage,
      sameAs: location.sameAs,
      weekdayOpens: location.weekdayOpens,
      weekdayCloses: location.weekdayCloses,
      sundayOpens: location.sundayOpens,
      sundayCloses: location.sundayCloses,
    }),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations' },
      { name: location.shortName, path: `/locations/${location.slug}` },
    ]),
  ];

  return (
    <>
      <StructuredData data={schemaData} />

      {/* Location Hero — Obsidian Iron */}
      <section className="relative isolate overflow-hidden bg-[#0B0B0A] pt-24 pb-16 lg:pt-32 lg:pb-20 border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-[var(--text-secondary)]"
          >
            <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/locations" className="hover:text-[var(--text-primary)] transition-colors">
              Locations
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--accent)] font-medium">{location.shortName}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="text-sm font-semibold text-[var(--accent)]">
                {location.area} · {location.rating} ({location.reviewCountLabel})
              </div>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl leading-[0.96]">
                {location.h1}
              </h1>
              <p className="mt-5 flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.address}</span>
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <PondRippleLink
                  href="/free-trial"
                  className="inline-flex h-12 items-center justify-center bg-[var(--accent)] px-7 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
                >
                  <span>Book Private Tour at {location.chipLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </PondRippleLink>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 border border-white/25 bg-[var(--surface-900)] px-6 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="liquid-glass-card relative aspect-[4/3] overflow-hidden border border-white/15 bg-[var(--surface-900)]">
                <Image
                  src={location.heroImage}
                  alt={location.heroAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Hairline Architectural 4-Column Key Facts Ledger */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
            <div className="border-r border-b border-white/12 bg-[var(--surface-900)]/75 p-5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Weekday Hours</span>
              </div>
              <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                {location.hoursWeekday}
              </div>
            </div>
            <div className="border-r border-b border-white/12 bg-[var(--surface-900)]/75 p-5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Sunday Hours</span>
              </div>
              <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                {location.hoursSunday}
              </div>
            </div>
            <div className="border-r border-b border-white/12 bg-[var(--surface-900)]/75 p-5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Reception Desk</span>
              </div>
              <a
                href={location.phoneHref}
                className="mt-2 block font-mono text-sm font-semibold text-[var(--accent)] hover:underline tabular-nums"
              >
                {location.phoneDisplay}
              </a>
            </div>
            <div className="border-r border-b border-white/12 bg-[var(--surface-900)]/75 p-5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Star className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Peak Window</span>
              </div>
              <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                {location.peakHours}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative + Highlights — Warm Architectural Chalk-Stone */}
      <section className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-16 lg:py-24 border-b border-[var(--paper-rule)]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">
              01. Neighbourhood Training Standard
            </p>
            <h2 className="font-display text-3xl font-extrabold leading-[0.98] text-[var(--paper-ink)] sm:text-5xl">
              {location.aboutHeading}
            </h2>
            {location.aboutNarrative.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[var(--paper-muted)]">
                {p}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 border border-[var(--paper-rule)] bg-[var(--paper-200)]/60 p-7 sm:p-8">
            <h3 className="font-display text-2xl font-extrabold text-[var(--paper-ink)] mb-5">
              Branch Highlights &amp; Amenities
            </h3>
            <ul className="space-y-3.5 text-sm text-[var(--paper-ink)]/90">
              {location.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]"
                    aria-hidden="true"
                  />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Branch Photo Gallery — Obsidian Iron */}
      <section className="bg-[#0B0B0A] text-[var(--text-primary)] py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="mb-10 border-b border-white/10 pb-6">
            <p className="text-sm font-medium text-[var(--accent)]">02. Floor Plates</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-5xl">
              Inside {location.shortName}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {location.gallery.map((photo) => (
              <figure
                key={photo.caption}
                className="border border-white/12 bg-[var(--surface-900)] overflow-hidden"
              >
                <div className="liquid-glass-card relative aspect-[16/10] w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-4 text-xs text-[var(--text-secondary)] border-t border-white/10">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Trainer Spotlight + Local Review + Transit — Warm Architectural Chalk-Stone */}
      <section className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-16 lg:py-24 border-b border-[var(--paper-rule)]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 border-t border-l border-[var(--paper-rule)]">
          {/* Trainer Spotlight */}
          <div className="lg:col-span-6 border-r border-b border-[var(--paper-rule)] bg-[#0B0B0A] text-[var(--text-primary)] p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="text-xs font-semibold text-[var(--accent)]">
                Branch Coach Spotlight
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold">
                {location.trainerSpotlight.name}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                {location.trainerSpotlight.role} · {location.trainerSpotlight.experience}
              </p>
              <blockquote className="mt-6 font-display text-2xl sm:text-3xl font-bold leading-snug text-[var(--text-primary)]">
                &ldquo;{location.trainerSpotlight.quote}&rdquo;
              </blockquote>
            </div>
            <Link
              href="/trainers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Meet all certified coaches</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Local Member Review + Directions */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="border-r border-b border-[var(--paper-rule)] bg-[var(--paper-100)] p-7 sm:p-8 flex-1">
              <div className="text-xs font-semibold text-[var(--accent-ink)]">
                Neighbourhood Feedback
              </div>
              <blockquote className="mt-3 text-base sm:text-lg leading-relaxed text-[var(--paper-ink)]">
                &ldquo;{location.localTestimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-4 text-xs text-[var(--paper-muted)]">
                <strong className="text-[var(--paper-ink)]">
                  {location.localTestimonial.author}
                </strong>{' '}
                · {location.localTestimonial.locality} · {location.localTestimonial.source}
              </div>
            </div>

            <div className="border-r border-b border-[var(--paper-rule)] bg-[var(--paper-200)]/60 p-7 sm:p-8 space-y-3.5 text-sm text-[var(--paper-muted)]">
              <h3 className="font-display text-2xl font-extrabold text-[var(--paper-ink)]">
                How to reach {location.shortName}
              </h3>
              <p className="flex items-start gap-2.5 text-xs sm:text-sm">
                <Train
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]"
                  aria-hidden="true"
                />
                <span>{location.howToReach.metro}</span>
              </p>
              <p className="flex items-start gap-2.5 text-xs sm:text-sm">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]"
                  aria-hidden="true"
                />
                <span>{location.howToReach.roadAndAuto}</span>
              </p>
              <p className="flex items-start gap-2.5 text-xs sm:text-sm">
                <Car
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]"
                  aria-hidden="true"
                />
                <span>{location.howToReach.parking}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sister Sanctuary */}
      <section className="bg-[var(--surface-950)] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mb-6">
            Explore our sister SYRO Mumbai club
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/12">
            {sisterBranches.map((branch) => (
              <Link
                key={branch.slug}
                href={`/locations/${branch.slug}`}
                className="group flex items-center justify-between border-r border-b border-white/12 bg-[#1E1317] p-6 hover:bg-white/[0.04] transition-colors"
              >
                <div>
                  <div className="font-display text-2xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {branch.shortName}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">
                    {branch.landmark}
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        headline={`Experience ${location.shortName} in person.`}
        subhead={`Reserve your complimentary private club walkthrough in ${location.area} or call ${location.phoneDisplay} for immediate concierge assistance.`}
      />
    </>
  );
}
