'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { DAY_PASS_INFO, PRICING_PLANS } from '@/lib/config/site';
import { computeMembershipDailyValue } from '@/lib/forge';
import { ImpactBreakReveal } from '@/components/effects/ImpactBreakReveal';
import { PondRippleLink } from '@/components/effects/PondRippleButton';
import { SilkCurtain } from '@/components/effects/PourScrollBar';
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
  eyebrow = '04. Transparent Membership Ledger',
}: PricingPreviewProps) {
  const plans = showAllPlans
    ? PRICING_PLANS
    : PRICING_PLANS.filter((p) => ['monthly', 'quarterly', 'half-yearly', 'annual'].includes(p.id));

  const dailyMathMap = new Map(
    computeMembershipDailyValue(
      3000,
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
      className="scroll-mt-16 bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SilkCurtain className="flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between border-b border-[var(--paper-rule)]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">{eyebrow}</p>
            <h2
              id="pricing-heading"
              className="mt-2 font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.015em] text-[var(--paper-ink)] sm:text-6xl"
            >
              Honest Mumbai pricing — published upfront.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--paper-muted)] max-w-xl">
              No hidden registration traps or high-pressure sales rooms. Walk in for a free trial
              first, then pick the cycle that suits your routine.
            </p>
          </div>
          {!showAllPlans && (
            <Link
              href="/pricing"
              onClick={() => trackEvent('pricing_view', { source: 'homepage_preview' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--paper-ink)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
            >
              <span>Full Plan Breakdown</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </SilkCurtain>

        {/* Architectural Hairline 4-Tier Membership Ledger */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--paper-rule)]">
          {plans.map((plan) => {
            const math = dailyMathMap.get(plan.id);
            return (
              <div
                key={plan.id}
                className={cn(
                  'relative flex flex-col justify-between border-r border-b border-[var(--paper-rule)] p-7 sm:p-8 transition-colors',
                  plan.popular
                    ? 'bg-[#0B0B0A] text-[var(--text-primary)]'
                    : 'bg-[var(--paper-100)] text-[var(--paper-ink)] hover:bg-[var(--paper-200)]/60'
                )}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-display text-2xl font-extrabold tracking-tight">
                      {plan.name}
                    </span>
                    <span
                      className={cn(
                        'font-mono tabular-nums font-semibold',
                        plan.popular ? 'text-[var(--accent)]' : 'text-[var(--paper-muted)]'
                      )}
                    >
                      {plan.popular ? 'Most Popular' : plan.duration}
                    </span>
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-extrabold leading-none tabular-nums">
                      {plan.priceFormatted}
                    </span>
                    <span
                      className={cn(
                        'text-xs',
                        plan.popular ? 'text-[var(--text-secondary)]' : 'text-[var(--paper-muted)]'
                      )}
                    >
                      / {plan.duration}
                    </span>
                  </div>

                  <div
                    className={cn(
                      'mt-2 flex items-center gap-2 font-mono text-xs font-semibold tabular-nums',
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
                      className="flex h-12 w-full items-center justify-center bg-[var(--accent)] text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
                    >
                      <span>{plan.ctaLabel}</span>
                    </PondRippleLink>
                  ) : (
                    <Link
                      href="/free-trial"
                      onClick={() => trackEvent('cta_click', { location: `pricing_${plan.id}` })}
                      className="flex h-12 w-full items-center justify-center border border-[var(--paper-ink)] bg-transparent text-sm font-semibold text-[var(--paper-ink)] hover:bg-[var(--paper-ink)] hover:text-[var(--paper-100)] transition-colors"
                    >
                      {plan.ctaLabel}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* FlexIndia ₹49 Single-Day Pass Bar */}
        <div className="mt-6 flex flex-col gap-4 border border-[var(--paper-rule)] bg-[var(--paper-200)]/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-xs font-semibold text-[var(--accent-ink)] tabular-nums">
              Single-Day Access · {DAY_PASS_INFO.priceFormatted} via {DAY_PASS_INFO.provider}
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-[var(--paper-ink)]">
              {DAY_PASS_INFO.headline}
            </p>
            <p className="mt-1 text-xs text-[var(--paper-muted)]">{DAY_PASS_INFO.details}</p>
          </div>
          <Link
            href="/free-trial"
            className="inline-flex h-11 shrink-0 items-center justify-center border border-[var(--paper-ink)] px-6 text-xs font-semibold text-[var(--paper-ink)] hover:bg-[var(--paper-ink)] hover:text-[var(--paper-100)] transition-colors whitespace-nowrap"
          >
            Book Complimentary Trial
          </Link>
        </div>

        {/* Interactive Obsidian Glass-Shatter ₹0 First-Visit Pass Reveal */}
        <ImpactBreakReveal />
      </div>
    </section>
  );
}
