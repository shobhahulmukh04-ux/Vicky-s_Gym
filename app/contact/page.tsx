import React from 'react';
import Link from 'next/link';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { ADDITIONAL_NETWORK_AREAS, LOCATIONS } from '@/lib/config/location-data';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact & Branches',
  description:
    'Call, WhatsApp, or visit Vicky’s Gym & Fitness Centre in Dahisar East (Kokanipada, C.S. Road, Maratha Colony), Dahisar West, and Malad East.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="bg-[var(--surface-950)] pt-24 pb-16 lg:pt-28 lg:pb-24">
      <StructuredData
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
            GET IN TOUCH
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
            Contact our reception desks
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            Have a question about timings, ladies batches, personal training, or corporate plans?
            Call directly or send a note below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Contact Info & Branch Directory */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Central Reception &amp; General Enquiries
              </h2>
              <div className="space-y-3 text-sm">
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="flex items-center gap-2.5 font-mono text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent)] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.primaryPhoneDisplay} (Dahisar East &amp; Malad East)</span>
                </a>
                <a
                  href={SITE_CONFIG.secondaryPhoneHref}
                  className="flex items-center gap-2.5 font-mono text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.secondaryPhoneDisplay} (Dahisar West Desk)</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <div className="flex items-center gap-2.5 text-xs font-mono text-[var(--text-secondary)]">
                  <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.hoursSummary}</span>
                </div>
              </div>
            </div>

            {LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="font-display text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent)]"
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
                <p className="text-xs font-mono text-[var(--text-secondary)]">
                  {loc.hoursWeekday} · {loc.hoursSunday}
                </p>
              </div>
            ))}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ADDITIONAL_NETWORK_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)]/70 p-4 text-xs"
                >
                  <div className="font-bold text-[var(--text-primary)]">{area.name}</div>
                  <p className="mt-1 text-[var(--text-secondary)]">{area.address}</p>
                  <p className="mt-1.5 font-mono text-[var(--accent)]">{area.phone}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-4">
              Send a message to any branch
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
