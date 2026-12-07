'use client';

import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { MagneticField, MaskedLineReveal } from '@/components/effects/AtelierMotion';
import { useConcierge } from '@/components/providers/ConciergeProvider';
import { trackEvent } from '@/lib/analytics';

interface FinalCtaBandProps {
  headline?: string;
  subhead?: string;
}

export function FinalCtaBand({
  headline,
  subhead = 'Visit Link House (Mindspace, Malad West) or Vishnu Shivam Mall (Thakur Village, Kandivali East) for a guided tour, biomechanics check, and contrast recovery preview.',
}: FinalCtaBandProps) {
  const { openConcierge } = useConcierge();

  return (
    <section
      aria-label="Book your private club tour"
      className="relative isolate overflow-hidden border-t border-[var(--accent)]/45 bg-[var(--surface-950)] text-[var(--text-primary)] py-24 lg:py-36"
    >
      {/* Subtle architectural dual-horizon light inspired by Imperial Bordeaux velvet & warm parchment silk */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 -z-10 h-80 w-[540px] rounded-full bg-[radial-gradient(circle,rgba(114,27,46,0.28)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-1/6 -z-10 h-72 w-[480px] rounded-full bg-[radial-gradient(circle,rgba(138,125,96,0.18)_0%,transparent_72%)] blur-3xl"
      />

      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] font-medium text-[var(--accent)]">
            <span className="h-[1px] w-9 bg-[var(--accent)]" aria-hidden="true" />
            <span>Zero Obligation · Instant WhatsApp Concierge</span>
          </div>
          <h2 className="mt-5 font-display font-normal leading-[0.94] tracking-[-0.025em] text-[clamp(2.8rem,5.4vw,5.1rem)] text-[var(--text-primary)]">
            {headline ? (
              headline
            ) : (
              <>
                <MaskedLineReveal>
                  Step inside the{' '}
                  <em className="italic font-normal text-[var(--accent)]">sanctuary</em>
                </MaskedLineReveal>
                <MaskedLineReveal delay={0.1}>
                  — your private walkthrough is complimentary.
                </MaskedLineReveal>
              </>
            )}
          </h2>
          <p className="mt-6 text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72] max-w-xl">
            {subhead}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
          <MagneticField strength={0.18}>
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { location: 'final_cta_band' });
                openConcierge({ source: 'final_cta_band' });
              }}
              className="group inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F4EFE6] px-8 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#150D10] hover:bg-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Book Private Tour</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </MagneticField>
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'final_cta_band' })}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#F4EFE6]/24 bg-[var(--surface-900)] px-6 text-[13px] font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors font-mono tabular-nums whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
