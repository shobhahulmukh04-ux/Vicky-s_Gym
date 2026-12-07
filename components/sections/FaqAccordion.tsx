'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { FaqItem } from '@/lib/config/site';
import { cn } from '@/lib/utils';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  eyebrow?: string;
  showSeeAllLink?: boolean;
}

export function FaqAccordion({
  items,
  heading = 'Common questions before your first session.',
  eyebrow = '09 · Club Concierge · Straight Answers',
  showSeeAllLink = false,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-section-heading"
      className="scroll-mt-[72px] bg-[var(--surface-900)] text-[var(--text-primary)] py-24 lg:py-36 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              {eyebrow}
            </p>
            <h2
              id="faq-section-heading"
              className="mt-4 font-display text-4xl font-light leading-[0.98] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[3.3rem]"
            >
              {heading}
            </h2>
            <p className="mt-4 text-sm leading-[1.72] text-[var(--text-secondary)]">
              Transparent membership terms, recovery lounge access, club timings, and private tour
              protocol across Mindspace and Thakur Village.
            </p>
            {showSeeAllLink && (
              <Link
                href="/faq"
                className="mt-7 inline-flex h-10 items-center gap-2 rounded-full border border-[#F4EFE6]/25 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <span>View All FAQs</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
            {items.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group flex w-full items-center justify-between gap-5 py-6 text-left transition-colors cursor-pointer"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-mono text-xs tabular-nums text-[var(--accent)]/75 shrink-0">
                          0{idx + 1}.
                        </span>
                        <span className="font-display text-xl sm:text-[1.6rem] font-light leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {item.question}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200',
                          isOpen
                            ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)] rotate-45'
                            : 'border-white/18 text-[var(--text-secondary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]'
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 sm:pl-12 pr-8 text-sm leading-[1.78] text-[var(--text-secondary)]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
