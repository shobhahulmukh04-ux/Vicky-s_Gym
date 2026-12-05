import React from 'react';
import Image from 'next/image';
import { Check, Clock, ShieldCheck, Star } from 'lucide-react';
import { FreeTrialForm } from '@/components/forms/FreeTrialForm';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Book Your Free Trial',
  description:
    'Reserve a complimentary gym floor tour and workout at Vicky’s Gym in Dahisar East (Kokanipada, C.S. Road, Maratha Colony), Dahisar West, or Malad East.',
  path: '/free-trial',
});

export default function FreeTrialPage() {
  return (
    <div className="bg-[#0B0B0A] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Book Free Trial', path: '/free-trial' },
        ])}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12 border-b border-white/10 pb-8">
          <p className="text-sm font-medium text-[var(--accent)]">
            Free Trial Booking · Under 2 Minutes
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
            Experience the floor before you pay a single rupee.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] leading-relaxed">
            Pick your nearest Vicky&apos;s Gym branch and preferred time window. Walk in for a full
            floor tour, equipment trial, and 10-minute form check with a certified coach.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Primary Single-Column Form */}
          <div className="lg:col-span-7">
            <FreeTrialForm />
          </div>

          {/* Desktop / Tablet Trainer Trust Sidebar */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden border border-white/12 bg-[#131311]">
              <div className="liquid-glass-card relative aspect-[16/10] w-full">
                <Image
                  src="/images/coach-session.jpg"
                  alt="Certified Vicky's Gym trainer welcoming a member on the floor"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#131311] via-transparent to-transparent"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] tabular-nums">
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>4.3★ Average · 245+ Public Reviews</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  What happens during your free trial
                </h2>
                <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {[
                    'Guided tour of our AC strength floor, cardio studio, turf lane, and steam recovery area.',
                    'Quick movement & goal discussion with a certified floor trainer.',
                    'Full introductory workout — zero hard-sell pressure afterward.',
                    'Honest printed fee sheet starting at ₹3,000/month (₹5,500/quarter).',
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

            <div className="border border-white/12 bg-[#131311] p-6 space-y-3 text-xs text-[var(--text-secondary)]">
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
                  DPDP-aligned privacy: your number is used strictly to confirm your branch trial.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
