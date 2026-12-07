import React from 'react';
import Link from 'next/link';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { ADDITIONAL_NETWORK_AREAS, LOCATIONS } from '@/lib/config/location-data';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Concierge & Club Desks',
  description:
    'Call, WhatsApp, or visit SYRO Innovative Fitness in Mindspace (Malad West) and Thakur Village (Kandivali East), Mumbai.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <StructuredData
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12 border-b border-white/10 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Concierge &amp; Club Enquiries
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
            Contact our <em className="italic font-normal text-[var(--accent)]">concierge</em> desks.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            Have a question about corporate Mindspace memberships, contrast recovery suite access,
            personal coaching, or SYRO Eats? Call directly or send a note below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Contact Info & Club Directory */}
          <div className="lg:col-span-6 space-y-5">
            <div className="border border-white/12 bg-[#111114] p-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                SYRO Concierge &amp; Direct Club Lines
              </h2>
              <div className="space-y-3 text-sm">
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="flex items-center gap-2.5 font-mono text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent)] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.primaryPhoneDisplay} (Mindspace Flagship · Malad West)</span>
                </a>
                <a
                  href={SITE_CONFIG.secondaryPhoneHref}
                  className="flex items-center gap-2.5 font-mono text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.secondaryPhoneDisplay} (Thakur Village · Kandivali East)</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <div className="flex items-center gap-2.5 text-xs font-mono text-[var(--text-secondary)] tabular-nums">
                  <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.hoursSummary}</span>
                </div>
              </div>
            </div>

            {LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="border border-white/12 bg-[#111114] p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="font-display text-xl font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {loc.shortName}
                  </Link>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      loc.mapsQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    <span>Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <p className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{loc.address}</span>
                </p>
                <p className="text-xs font-mono text-[var(--text-secondary)] tabular-nums">
                  {loc.hoursWeekday} · {loc.hoursSunday}
                </p>
              </div>
            ))}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ADDITIONAL_NETWORK_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="border border-white/12 bg-[#111114] p-4 text-xs"
                >
                  <div className="font-bold text-[var(--text-primary)]">{area.name}</div>
                  <p className="mt-1 text-[var(--text-secondary)]">{area.address}</p>
                  <p className="mt-1.5 font-mono text-[var(--accent)] tabular-nums">{area.phone}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] mb-4">
              Send a message to SYRO Concierge
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
