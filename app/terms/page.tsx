import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms of Use',
  description:
    'Website terms of use, membership tier transparency, and sanctuary floor etiquette for SYRO Innovative Fitness.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <article className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-8">
        <div className="border-b border-white/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] text-[var(--text-primary)] sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
            Effective Date: December 2026 · {SITE_CONFIG.legalName}
          </p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            1. Website &amp; Private Club Tours
          </h2>
          <p>
            Submitting a Private Club Tour booking reserves a guided introductory tour and trial
            session at the selected SYRO Innovative Fitness club (Mindspace, Malad West or Thakur
            Village, Kandivali East) subject to club open hours and capacity guidelines. Complimentary
            tours are limited to one visit per first-time guest.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            2. Membership Tiers &amp; Pricing
          </h2>
          <p>
            Published membership fees (Monthly ₹5,500, Quarterly ₹13,500, Half-Yearly ₹22,000,
            Annual ₹36,000, and SYRO Concierge Guest Day Pass ₹1,200) reflect standard club rates.
            Final enrollment agreements, optional 1-on-1 Personal Coaching packages, corporate
            invoices, and receipt statements are issued directly at club concierge reception.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            3. Sanctuary Floor &amp; Recovery Suite Etiquette
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Clean indoor athletic footwear is mandatory across strength floors and the indoor track.</li>
            <li>Members must shower prior to entering the ice plunge or red-light Himalayan salt sauna.</li>
            <li>Harassment, unsafe equipment misuse, or filming other members without explicit consent is strictly prohibited.</li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            4. Intellectual Property
          </h2>
          <p>
            &ldquo;{SITE_CONFIG.brandName}&rdquo;, &ldquo;{SITE_CONFIG.legalName}&rdquo;, SYRO Eats,
            and all original visual identity elements, architectural photography, and editorial copy
            on this site are proprietary to {SITE_CONFIG.legalName}. Unauthorized commercial
            reproduction is prohibited.
          </p>
        </section>
      </div>
    </article>
  );
}
