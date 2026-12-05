'use client';

import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { PondRippleLink } from '@/components/effects/PondRippleButton';
import { trackEvent } from '@/lib/analytics';

interface FinalCtaBandProps {
  headline?: string;
  subhead?: string;
}

export function FinalCtaBand({
  headline = 'Step onto the floor this week — your first session is on us.',
  subhead = 'Walk into Kokanipada, C.S. Road, Dahisar West, or Malad East for a guided tour and 60-minute workout. Zero lock-in pressure.',
}: FinalCtaBandProps) {
  return (
    <section
      aria-label="Book your free trial"
      className="bg-[var(--accent)] text-[var(--accent-fg)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-white/85">
            No Obligation · Instant WhatsApp Confirmation
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.015em] sm:text-6xl">
            {headline}
          </h2>
          <p className="mt-4 text-base text-white/90 leading-relaxed">{subhead}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
          <PondRippleLink
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'final_cta_band' })}
            className="inline-flex h-13 items-center justify-center bg-[#0B0B0A] px-8 text-sm font-semibold text-[#F2EFE9] hover:bg-[#1C1C19] transition-colors whitespace-nowrap"
          >
            <span>Book Free Trial</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          </PondRippleLink>
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'final_cta_band' })}
            className="inline-flex h-13 items-center justify-center gap-2 border border-white/40 px-6 text-sm font-semibold text-white hover:border-white hover:bg-white/10 transition-colors font-mono tabular-nums whitespace-nowrap"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
