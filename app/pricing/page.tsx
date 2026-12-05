import React from 'react';
import { Check, Minus } from 'lucide-react';
import { PricingPreview } from '@/components/sections/PricingPreview';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { EXTENDED_FAQS } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Membership Pricing & Plans',
  description:
    'Transparent Vicky’s Gym fees in Dahisar East & Malad East: Monthly ₹3,000, Quarterly ₹5,500, Half-Yearly ₹8,000, Annual ₹11,000, plus ₹49 FlexIndia Day Pass.',
  path: '/pricing',
});

const COMPARISON_ROWS = [
  { feature: 'Air-Conditioned Strength & Free-Weight Floor', m: true, q: true, h: true, a: true },
  { feature: 'Cardio Studio & Outdoor Functional Turf Lane', m: true, q: true, h: true, a: true },
  { feature: 'Day-1 Orientation & Floor Coach Guidance', m: true, q: true, h: true, a: true },
  { feature: 'Clean Lockers, Hot/Cold Showers & Hydration', m: true, q: true, h: true, a: true },
  { feature: 'Detox Steam Room Recovery Access', m: false, q: true, h: true, a: true },
  { feature: 'Monthly Trainer Progress & Form Review', m: false, q: true, h: true, a: true },
  { feature: 'Starter Diet & Nutrition Consultation', m: false, q: false, h: true, a: true },
  { feature: 'Quarterly Body-Composition Check-Ins', m: false, q: false, h: false, a: true },
];

export default function PricingPage() {
  const pricingFaqs = EXTENDED_FAQS.filter((f) => f.category === 'Pricing' || f.category === 'Trial');

  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
          buildFaqJsonLd(pricingFaqs),
        ]}
      />

      <section className="bg-[#0B0B0A] pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[var(--accent)]">
              Membership Plans · Zero Hidden Fees
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
              Clear Mumbai pricing from ₹917/month.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] leading-relaxed">
              Every tier gives you full access to our AC floors, heavy weights, cardio studio, and
              certified floor coaches. Start with a free trial first — pay only when you love the
              vibe.
            </p>
          </div>
        </div>
      </section>

      <PricingPreview showAllPlans eyebrow="01. Membership Tiers" />

      {/* Full Inclusions Matrix */}
      <section
        aria-labelledby="compare-heading"
        className="bg-[#0B0B0A] py-20 lg:py-24 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <p className="text-sm font-medium text-[var(--accent)]">02. Facility Inclusions Matrix</p>
          <h2
            id="compare-heading"
            className="mt-2 font-display text-3xl font-extrabold leading-[0.98] text-[var(--text-primary)] sm:text-5xl mb-10"
          >
            What&apos;s included in each membership tier.
          </h2>

          <div className="overflow-x-auto border border-white/12 bg-[#131311]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/12 text-xs text-[var(--text-secondary)]">
                  <th className="py-4 px-5 font-semibold text-[var(--text-primary)]">
                    Facility / Benefit
                  </th>
                  <th className="py-4 px-4 font-mono text-center tabular-nums">
                    Monthly (₹3,000)
                  </th>
                  <th className="py-4 px-4 font-mono text-center font-semibold text-[var(--accent)] tabular-nums">
                    Quarterly (₹5,500)
                  </th>
                  <th className="py-4 px-4 font-mono text-center tabular-nums">
                    Half-Yearly (₹8,000)
                  </th>
                  <th className="py-4 px-4 font-mono text-center tabular-nums">
                    Annual (₹11,000)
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
            Accepted payment methods: UPI (GPay, PhonePe, Paytm), debit/credit cards, and cash at
            branch reception. Optional 1-on-1 Personal Training packages available on request.
          </p>
        </div>
      </section>

      <FaqAccordion
        items={pricingFaqs}
        eyebrow="03. Pricing & Trial FAQs"
        heading="Questions about memberships and payments."
      />
      <FinalCtaBand />
    </>
  );
}
