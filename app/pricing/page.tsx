import React from 'react';
import { Check, Minus } from 'lucide-react';
import { PricingPreview } from '@/components/sections/PricingPreview';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { EXTENDED_FAQS } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Membership Tiers & Concierge Passes',
  description:
    'Transparent SYRO Innovative Fitness membership fees across Mindspace (Malad West) & Thakur Village (Kandivali East): Monthly ₹5,500, Quarterly ₹13,500, Half-Yearly ₹22,000, Annual ₹36,000, plus ₹1,200 Guest Day Pass.',
  path: '/pricing',
});

const COMPARISON_ROWS = [
  { feature: 'Imported Biomechanical Strength & Free-Weight Floor', m: true, q: true, h: true, a: true },
  { feature: 'Elevated Indoor Running Track & Conditioning Lane', m: true, q: true, h: true, a: true },
  { feature: 'Dedicated Yoga, Pilates & Mobility Studio Access', m: true, q: true, h: true, a: true },
  { feature: 'Spa-Grade Lockers, Rain Showers & Towel Service', m: true, q: true, h: true, a: true },
  { feature: 'Ice Plunge & Red-Light Himalayan Salt Sauna Suite', m: false, q: true, h: true, a: true },
  { feature: 'Monthly Performance Coach Check-In & Form Audit', m: false, q: true, h: true, a: true },
  { feature: 'SYRO Eats Priority Macro Consultation & Lounge Perks', m: false, q: false, h: true, a: true },
  { feature: 'Quarterly Body-Composition & Longevity Assessment', m: false, q: false, h: false, a: true },
];

export default function PricingPage() {
  const pricingFaqs = EXTENDED_FAQS.filter((f) => f.category === 'Membership' || f.category === 'Trial');

  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Membership', path: '/pricing' },
          ]),
          buildFaqJsonLd(pricingFaqs),
        ]}
      />

      <section className="bg-[var(--surface-950)] pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Membership Tiers · Zero Hidden Fees
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
              Transparent Mumbai club tiers from{' '}
              <em className="italic font-normal text-[var(--accent)]">₹3,000/month</em>.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] leading-relaxed">
              Every membership includes full access to our biomechanical strength floor, indoor
              running track, yoga studio, and certified floor coaches. Begin with a private club
              tour first — choose your tier only after experiencing the sanctuary.
            </p>
          </div>
        </div>
      </section>

      <PricingPreview showAllPlans eyebrow="01. Club Membership Tiers" />

      {/* Full Inclusions Matrix */}
      <section
        aria-labelledby="compare-heading"
        className="bg-[var(--surface-950)] py-20 lg:py-24 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            02. Sanctuary Inclusions Matrix
          </p>
          <h2
            id="compare-heading"
            className="mt-3 font-display text-3xl font-semibold leading-[0.98] text-[var(--text-primary)] sm:text-5xl mb-10"
          >
            What&apos;s included in each membership tier.
          </h2>

          <div className="overflow-x-auto border border-white/12 bg-[#1E1317]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/12 text-xs text-[var(--text-secondary)]">
                  <th className="py-4 px-5 font-semibold text-[var(--text-primary)]">
                    Zone / Benefit
                  </th>
                  <th className="py-4 px-4 font-mono text-center tabular-nums">
                    Monthly (₹5,500)
                  </th>
                  <th className="py-4 px-4 font-mono text-center font-semibold text-[var(--accent)] tabular-nums">
                    Quarterly (₹13,500)
                  </th>
                  <th className="py-4 px-4 font-mono text-center tabular-nums">
                    Half-Yearly (₹22,000)
                  </th>
                  <th className="py-4 px-4 font-mono text-center tabular-nums">
                    Annual (₹36,000)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 px-5 font-medium text-[var(--text-primary)]">
                      {row.feature}
                    </td>
                    {[row.m, row.q, row.h, row.a].map((included, idx) => (
                      <td key={idx} className="py-4 px-4 text-center">
                        {included ? (
                          <Check
                            className="mx-auto h-4 w-4 text-[var(--accent)]"
                            aria-label="Included"
                          />
                        ) : (
                          <Minus
                            className="mx-auto h-4 w-4 text-[var(--text-secondary)]/40"
                            aria-label="Not included"
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--text-secondary)]">
            Accepted payment methods: UPI (GPay, PhonePe, Paytm), debit/credit cards, corporate
            wellness reimbursement invoices, and NEFT at club reception. 1-on-1 Personal Coaching
            packages available on request.
          </p>
        </div>
      </section>

      <FaqAccordion
        items={pricingFaqs}
        eyebrow="03. Membership & Recovery FAQs"
        heading="Questions about tiers, recovery suites, and billing."
      />
      <FinalCtaBand />
    </>
  );
}
