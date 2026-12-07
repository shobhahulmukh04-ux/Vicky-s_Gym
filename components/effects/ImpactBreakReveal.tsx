'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useConcierge } from '@/components/providers/ConciergeProvider';
import { trackEvent } from '@/lib/analytics';

interface ShardSpec {
  id: number;
  clipPath: string;
  tx: number;
  ty: number;
  rot: number;
}

const GLASS_SHARDS: ShardSpec[] = [
  { id: 1, clipPath: 'polygon(0% 0%, 34% 0%, 22% 48%, 0% 38%)', tx: -85, ty: -62, rot: -18 },
  { id: 2, clipPath: 'polygon(34% 0%, 68% 0%, 54% 44%, 22% 48%)', tx: -12, ty: -78, rot: 11 },
  { id: 3, clipPath: 'polygon(68% 0%, 100% 0%, 100% 42%, 54% 44%)', tx: 88, ty: -58, rot: 21 },
  { id: 4, clipPath: 'polygon(0% 38%, 22% 48%, 30% 100%, 0% 100%)', tx: -92, ty: 54, rot: -24 },
  { id: 5, clipPath: 'polygon(22% 48%, 54% 44%, 62% 100%, 30% 100%)', tx: -10, ty: 82, rot: 14 },
  { id: 6, clipPath: 'polygon(54% 44%, 100% 42%, 100% 100%, 62% 100%)', tx: 94, ty: 64, rot: 19 },
];

const FREE_TRIAL_VALUE_STACK = [
  { item: 'Full 60-minute strength floor & indoor running track access', value: '₹800 value' },
  { item: '1-on-1 biomechanics & posture calibration with a SYRO coach', value: '₹900 value' },
  { item: 'Ice Plunge, Red-Light Salt Sauna & Yoga Studio preview', value: '₹800 value' },
  { item: 'Zero-pressure promise — private walkthrough with no obligation', value: 'Complimentary' },
];

/**
 * ImpactBreakReveal — Interactive obsidian glass-shatter offer reveal.
 * Clicking fractures the smoked glass seal into 6 GPU-composited shards in 520ms,
 * unveiling the ₹0 SYRO VIP Private Club Walkthrough & Recovery Preview.
 */
export function ImpactBreakReveal() {
  const [shattered, setShattered] = useState(false);
  const [bursting, setBursting] = useState(false);
  const prefersReduced = useReducedMotion();
  const { openConcierge } = useConcierge();

  const triggerBreak = () => {
    if (shattered) return;
    trackEvent('offer_shatter_unlock', { offer: 'syro_vip_walkthrough' });
    if (prefersReduced) {
      setShattered(true);
      return;
    }
    setBursting(true);
    setShattered(true);
    setTimeout(() => setBursting(false), 620);
  };

  return (
    <div
      data-cursor={shattered ? undefined : 'BREAK SEAL'}
      className="relative mt-10 border border-[var(--paper-ink)] bg-[#150D10] text-[var(--text-primary)] overflow-hidden"
    >
      {/* Revealed Value Stack Underneath */}
      <div className="p-7 sm:p-9 lg:p-11">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.20em] text-[var(--accent)]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Private Guest Invitation · ₹2,500 Value Included</span>
            </div>
            <h3 className="mt-3 font-display text-3xl sm:text-[2.6rem] font-light leading-[1.02] text-[var(--text-primary)]">
              Experience SYRO Innovative Fitness before choosing your tier.
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {FREE_TRIAL_VALUE_STACK.map((row) => (
                <li
                  key={row.item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>
                    {row.item}{' '}
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      ({row.value})
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 shrink-0 lg:items-end">
            <div className="text-xs text-[var(--text-secondary)] font-mono tabular-nums">
              Private Walkthrough:{' '}
              <span className="line-through opacity-55">₹2,500</span>{' '}
              <span className="text-[var(--accent)] font-bold text-base">₹0</span>
            </div>
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { location: 'value_stack_book_trial' });
                openConcierge({ source: 'value_stack_book_trial' });
              }}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#F4EFE6] px-8 text-xs font-semibold uppercase tracking-[0.14em] text-[#150D10] hover:bg-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Claim Your ₹0 Club Tour</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Intact Smoked Oxblood Glass Seal (clickable to shatter) */}
      {!shattered && (
        <button
          type="button"
          onClick={triggerBreak}
          className="liquid-glass-card group absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#150D10]/96 px-6 text-center transition-colors hover:bg-[#1E1317]/96 cursor-pointer"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-30 group-hover:opacity-60 transition-opacity"
          >
            <line x1="34" y1="0" x2="22" y2="48" stroke="#F4EFE6" strokeWidth="0.22" />
            <line x1="68" y1="0" x2="54" y2="44" stroke="#A6344C" strokeWidth="0.32" />
            <line x1="0" y1="38" x2="22" y2="48" stroke="#F4EFE6" strokeWidth="0.22" />
            <line x1="22" y1="48" x2="54" y2="44" stroke="#E5CBB8" strokeWidth="0.34" />
            <line x1="54" y1="44" x2="100" y2="42" stroke="#F4EFE6" strokeWidth="0.22" />
            <line x1="22" y1="48" x2="30" y2="100" stroke="#F4EFE6" strokeWidth="0.22" />
            <line x1="54" y1="44" x2="62" y2="100" stroke="#A6344C" strokeWidth="0.32" />
          </svg>

          <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/50 bg-[#150D10] px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--accent)]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Break Seal · Unlock Private Guest Pass</span>
          </div>
          <div className="relative z-10 mt-4 font-display text-3xl sm:text-[2.85rem] font-light leading-[1.02] text-[var(--text-primary)]">
            Tap to break the glass &amp; unlock your{' '}
            <em className="italic text-[var(--accent)]">complimentary</em> walkthrough
          </div>
          <span className="relative z-10 mt-3 font-mono text-xs text-[var(--text-secondary)] tabular-nums">
            ₹2,500 VIP strength &amp; contrast-recovery preview — ₹0 today
          </span>
        </button>
      )}

      {/* Shattering Glass Shard Burst */}
      <AnimatePresence>
        {bursting && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
          >
            {GLASS_SHARDS.map((shard) => (
              <motion.div
                key={shard.id}
                initial={{ opacity: 0.96, x: 0, y: 0, rotate: 0, scale: 1 }}
                animate={{
                  opacity: 0,
                  x: shard.tx,
                  y: shard.ty,
                  rotate: shard.rot,
                  scale: 0.86,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                style={{ clipPath: shard.clipPath }}
                className="absolute inset-0 bg-gradient-to-br from-[#2B1B21] via-[#1E1317] to-[#150D10] border border-[#E5CBB8]/20"
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
