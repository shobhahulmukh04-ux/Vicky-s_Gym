'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { DAY_PASS_INFO, PRICING_PLANS } from '@/lib/config/site';
import { computeMembershipDailyValue } from '@/lib/forge';
import { ImpactBreakReveal } from '@/components/effects/ImpactBreakReveal';
import { PondRippleLink } from '@/components/effects/PondRippleButton';
import { SilkCurtain } from '@/components/effects/PourScrollBar';
import { MaskedLineReveal } from '@/components/effects/AtelierMotion';
import { useConcierge } from '@/components/providers/ConciergeProvider';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface PricingPreviewProps {
  showAllPlans?: boolean;
  eyebrow?: string;
}

const PLAN_MONTHS: Record<string, number> = {
  monthly: 1,
  quarterly: 3,
  'half-yearly': 6,
  annual: 12,
};

export function PricingPreview({
  showAllPlans = false,
  eyebrow = '04 · Transparent Membership Charter',
}: PricingPreviewProps) {
  const [tierLens, setTierLens] = useState<'all' | 'recovery'>('all');
  const { openConcierge } = useConcierge();

  const basePlans = showAllPlans
    ? PRICING_PLANS
    : PRICING_PLANS.filter((p) => ['monthly', 'quarterly', 'half-yearly', 'annual'].includes(p.id));

  const plans =
    tierLens === 'recovery'
      ? basePlans.filter((p) => p.id !== 'monthly')
      : basePlans;

  const dailyMathMap = new Map(
    computeMembershipDailyValue(
      5500,
      PRICING_PLANS.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        months: PLAN_MONTHS[p.id] ?? 1,
      }))
    ).map((m) => [m.id, m])
  );

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-[72px] bg-[var(--paper-100)] text-[var(--paper-ink)] py-24 lg:py-36 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SilkCurtain className="flex flex-col gap-6 pb-14 lg:flex-row lg:items-end lg:justify-between border-b border-[var(--paper-rule)]">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] font-medium text-[var(--accent-ink)]">
              {eyebrow}
            </p>
            <h2
              id="pricing-heading"
              className="mt-4 font-display font-normal leading-[0.95] tracking-[-0.025em] text-[clamp(2.7rem,5.1vw,4.8rem)] text-[var(--paper-ink)]"
            >
              <MaskedLineReveal>
                Transparent club{' '}
                <em className="italic font-normal text-[var(--accent-ink)]">membership</em>
              </MaskedLineReveal>
              <MaskedLineReveal delay={0.1}>— published upfront.</MaskedLineReveal>
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] text-[var(--paper-muted)] max-w-xl leading-[1.7]">
              No opaque sales scripts or surprise renewals. Experience a private club walkthrough
              first, then select the cadence that fits your schedule.
            </p>
          </div>
          {!showAllPlans && (
            <Link
              href="/pricing"
              onClick={() => trackEvent('pricing_view', { source: 'homepage_preview' })}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--paper-ink)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
            >
              <span>Full Membership Matrix</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </SilkCurtain>

        {/* Interactive Membership Lens Control (Clean Segmented Filter) */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter membership charter"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-rule)] bg-[var(--paper-200)]/65 p-1 w-fit"
          >
            <button
              type="button"
              onClick={() => setTierLens('all')}
              aria-pressed={tierLens === 'all'}
              className={cn(
                'h-9 rounded-full px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap',
                tierLens === 'all'
                  ? 'bg-[var(--paper-ink)] text-[var(--paper-100)] font-semibold'
                  : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
              )}
            >
              All 4 Tiers
            </button>
            <button
              type="button"
              onClick={() => setTierLens('recovery')}
              aria-pressed={tierLens === 'recovery'}
              className={cn(
                'h-9 rounded-full px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap',
                tierLens === 'recovery'
                  ? 'bg-[var(--paper-ink)] text-[var(--paper-100)] font-semibold'
                  : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
              )}
            >
              Ice Plunge &amp; Salt Sauna Included
            </button>
          </div>

          <p className="font-mono text-[11px] text-[var(--paper-muted)] tabular-nums">
            Founders Annual works out to{' '}
            <span className="font-semibold text-[var(--accent-ink)]">₹100 / day</span> — less than
            one specialty coffee in Mindspace.
          </p>
        </div>

        {/* Architectural Hairline Membership Ledger */}
        <div
          className={cn(
            'mt-6 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--paper-rule)]',
            plans.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          )}
        >
          {plans.map((plan) => {
            const math = dailyMathMap.get(plan.id);
            return (
              <div
                key={plan.id}
                className={cn(
                  'relative flex flex-col justify-between border-r border-b border-[var(--paper-rule)] p-7 sm:p-9 transition-colors',
                  plan.popular
                    ? 'bg-[var(--surface-950)] text-[var(--text-primary)]'
                    : 'bg-[var(--paper-100)] text-[var(--paper-ink)] hover:bg-[var(--paper-200)]/55'
                )}
              >
                {plan.popular && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[var(--accent-ink)] via-[var(--cobalt)] to-[#F4EFE6]"
                  />
                )}
                <div>
                  <div className="flex items-start justify-between gap-3 text-xs">
                    <span className="font-display text-[1.55rem] font-medium leading-[1.08] tracking-[-0.015em]">
                      {plan.name}
                    </span>
                    <span
                      className={cn(
                        'font-mono text-[10px] uppercase tracking-[0.14em] tabular-nums font-medium whitespace-nowrap shrink-0 pt-1',
                        plan.popular ? 'text-[var(--accent)]' : 'text-[var(--paper-muted)]'
                      )}
                    >
                      {plan.popular ? 'Most Chosen' : plan.duration}
                    </span>
                  </div>

                  <div className="mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-display text-4xl xl:text-[2.85rem] font-normal leading-none tabular-nums tracking-[-0.025em] whitespace-nowrap">
                      {plan.priceFormatted}
                    </span>
                    <span
                      className={cn(
                        'text-xs whitespace-nowrap',
                        plan.popular ? 'text-[var(--text-secondary)]' : 'text-[var(--paper-muted)]'
                      )}
                    >
                      / {plan.duration}
                    </span>
                  </div>

                  <div
                    className={cn(
                      'mt-2.5 flex items-center gap-2 font-mono text-xs font-semibold tabular-nums',
                      plan.popular ? 'text-[var(--accent)]' : 'text-[var(--accent-ink)]'
                    )}
                  >
                    <span>{plan.effectiveMonthly}</span>
                    {math && (
                      <>
                        <span aria-hidden="true" className="opacity-45">
                          ·
                        </span>
                        <span>₹{math.costPerDay}/day</span>
                      </>
                    )}
                  </div>

                  <p
                    className={cn(
                      'mt-4 text-sm leading-relaxed',
                      plan.popular ? 'text-[var(--text-secondary)]' : 'text-[var(--paper-muted)]'
                    )}
                  >
                    {plan.tagline}
                  </p>

                  <ul
                    className={cn(
                      'mt-6 space-y-2.5 border-t pt-6 text-sm',
                      plan.popular
                        ? 'border-white/12 text-[var(--text-primary)]/90'
                        : 'border-[var(--paper-rule)] text-[var(--paper-ink)]/90'
                    )}
                  >
                    {plan.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check
                          className={cn(
                            'mt-0.5 h-4 w-4 shrink-0',
                            plan.popular ? 'text-[var(--accent)]' : 'text-[var(--accent-ink)]'
                          )}
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  {plan.popular ? (
                    <PondRippleLink
                      href="/free-trial"
                      onClick={() => trackEvent('cta_click', { location: `pricing_${plan.id}` })}
                      className="flex h-12 w-full items-center justify-center rounded-full bg-[#F4EFE6] text-xs font-semibold uppercase tracking-[0.14em] text-[#150D10] hover:bg-[var(--accent)] transition-colors"
                    >
                      <span>{plan.ctaLabel}</span>
                    </PondRippleLink>
                  ) : (
                    <Link
                      href="/free-trial"
                      onClick={() => trackEvent('cta_click', { location: `pricing_${plan.id}` })}
                      className="flex h-12 w-full items-center justify-center rounded-full border border-[var(--paper-ink)] bg-transparent text-xs font-semibold uppercase tracking-[0.14em] text-[var(--paper-ink)] hover:bg-[var(--paper-ink)] hover:text-[var(--paper-100)] transition-colors"
                    >
                      {plan.ctaLabel}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Single-Day Luxury Guest Pass Bar */}
        <div className="mt-6 flex flex-col gap-4 border border-[var(--paper-rule)] bg-[var(--paper-200)]/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-xs font-semibold text-[var(--accent-ink)] tabular-nums">
              Guest Access · {DAY_PASS_INFO.priceFormatted} via {DAY_PASS_INFO.provider}
            </div>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[var(--paper-ink)]">
              {DAY_PASS_INFO.headline}
            </p>
            <p className="mt-1 text-xs text-[var(--paper-muted)]">{DAY_PASS_INFO.details}</p>
          </div>
          <button
            type="button"
            onClick={() => openConcierge({ source: 'pricing_guest_bar' })}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-[var(--paper-ink)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--paper-ink)] hover:bg-[var(--paper-ink)] hover:text-[var(--paper-100)] transition-colors whitespace-nowrap cursor-pointer"
          >
            Book Private Walkthrough
          </button>
        </div>

        {/* Interactive Obsidian Glass-Shatter VIP Walkthrough Reveal */}
        <ImpactBreakReveal />
      </div>
    </section>
  );
}
