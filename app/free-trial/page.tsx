import React from 'react';
import Image from 'next/image';
import { Check, Clock, ShieldCheck, Star } from 'lucide-react';
import { FreeTrialForm } from '@/components/forms/FreeTrialForm';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Book Your Private Club Tour',
  description:
    'Reserve a complimentary guided tour and trial session at SYRO Innovative Fitness in Mindspace (Malad West) or Thakur Village (Kandivali East), Mumbai.',
  path: '/free-trial',
});

export default function FreeTrialPage() {
  return (
    <div className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Private Tour', path: '/free-trial' },
        ])}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12 border-b border-white/10 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Complimentary Club Pass · Under 2 Minutes
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
            Experience the <em className="italic font-normal text-[var(--accent)]">sanctuary</em>{' '}
            before choosing your membership.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] leading-relaxed">
            Select your preferred SYRO Innovative Fitness club in Mindspace (Malad West) or Thakur
            Village (Kandivali East). Walk in for a private tour of the strength floor, indoor
            running track, contrast recovery suite, and SYRO Eats lounge.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Primary Single-Column Form */}
          <div className="lg:col-span-7">
            <FreeTrialForm />
          </div>

          {/* Desktop / Tablet Sanctuary Trust Sidebar */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden border border-white/12 bg-[#111114]">
              <div className="liquid-glass-card relative aspect-[16/10] w-full">
                <Image
                  src="/images/syro-hero-club.jpg"
                  alt="SYRO Innovative Fitness flagship architectural training sanctuary in Mindspace, Malad West"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] tabular-nums">
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>4.9★ Rated · Mindspace &amp; Thakur Village</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  What happens during your private visit
                </h2>
                <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {[
                    'Private walkthrough of the biomechanical strength floor, indoor running track, yoga studio, and ice plunge & red-light Himalayan salt sauna suite.',
                    '15-minute movement & longevity goal briefing with a senior SYRO coach.',
                    'Complimentary introductory session — unhurried and zero hard-sell pressure.',
                    'Transparent membership dossier starting at ₹3,000/month (₹5,500/month flexible, ₹13,500/quarter).',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border border-white/12 bg-[#111114] p-6 space-y-3 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Open 7 Days a Week</span>
              </div>
              <p className="font-mono tabular-nums text-[var(--text-primary)]">
                {SITE_CONFIG.hoursSummary}
              </p>
              <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  DPDP-aligned privacy: your number is used strictly by SYRO Concierge to confirm
                  your private club visit.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
