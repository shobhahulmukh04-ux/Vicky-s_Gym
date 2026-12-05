import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms of Use',
  description:
    'Website terms of use, membership fee transparency, and branch floor etiquette for Vicky’s Gym & Fitness Centre.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <article className="bg-[var(--surface-950)] pt-24 pb-16 lg:pt-28 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
            LEGAL
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Terms of Use
          </h1>
          <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
            Effective Date: December 2026 · {SITE_CONFIG.legalName}
          </p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            1. Website &amp; Trial Bookings
          </h2>
          <p>
            Submitting a Free Trial booking reserves an introductory tour and floor session at the
            selected Vicky&apos;s Gym branch subject to branch open hours and safe floor capacity.
            Free trials are limited to one complimentary visit per first-time visitor.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            2. Membership Plans &amp; Pricing
          </h2>
          <p>
            Published membership fees (Monthly ₹3,000, Quarterly ₹5,500, Half-Yearly ₹8,000, Annual
            ₹11,000, and FlexIndia Day Pass ₹49) reflect standard branch rates. Final enrollment
            terms, optional Personal Training fees, and receipt invoices are issued directly at the
            branch reception desk.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            3. Floor Etiquette &amp; Safety
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Clean indoor athletic footwear and a personal hand towel are mandatory on the floor.</li>
            <li>Members must re-rack weights, wipe benches after use, and follow coach safety guidance.</li>
            <li>Harassment, unsafe equipment misuse, or recording other members without consent is strictly prohibited.</li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            4. Intellectual Property
          </h2>
          <p>
            &ldquo;{SITE_CONFIG.brandName}&rdquo; and &ldquo;{SITE_CONFIG.legalName}&rdquo; are
            registered trademarks held by proprietor {SITE_CONFIG.proprietor} (Application ID{' '}
            {SITE_CONFIG.trademark.appId}, {SITE_CONFIG.trademark.classNo}, valid through{' '}
            {SITE_CONFIG.trademark.validUntil}). Unauthorized commercial reproduction is prohibited.
          </p>
        </section>
      </div>
    </article>
  );
}
