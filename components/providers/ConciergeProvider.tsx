'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Clock, MapPin, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import {
  BRANCH_OPTIONS,
  GOAL_OPTIONS,
  TIME_OPTIONS,
  buildWhatsAppUrl,
  normalizeIndianPhone,
} from '@/lib/validations';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

type BranchValue = (typeof BRANCH_OPTIONS)[number];
type TimeValue = (typeof TIME_OPTIONS)[number];
type GoalValue = (typeof GOAL_OPTIONS)[number];

interface ConciergeOptions {
  defaultBranch?: BranchValue;
  defaultWindow?: TimeValue;
  source?: string;
}

interface ConciergeContextValue {
  isOpen: boolean;
  openConcierge: (options?: ConciergeOptions) => void;
  closeConcierge: () => void;
}

const ConciergeContext = createContext<ConciergeContextValue>({
  isOpen: false,
  openConcierge: () => {},
  closeConcierge: () => {},
});

export function useConcierge() {
  return useContext(ConciergeContext);
}

const CLUB_OPTIONS: Array<{ id: BranchValue; short: string; detail: string }> = [
  {
    id: 'Mindspace (Malad West)',
    short: 'Mindspace · Malad W',
    detail: 'Link House, New Link Road · Ice Plunge & SYRO Eats',
  },
  {
    id: 'Thakur Village (Kandivali East)',
    short: 'Thakur Village · Kandivali E',
    detail: 'Vishnu Shivam Mall · Zero-Crowd Luxury Floor',
  },
];

const WINDOW_OPTIONS: Array<{ id: TimeValue; label: string }> = [
  { id: 'Morning (6:00 AM – 10:30 AM)', label: '06:00 Morning' },
  { id: 'Midday Calm (11:00 AM – 4:30 PM)', label: '11:00 Midday' },
  { id: 'Evening Peak (5:00 PM – 11:00 PM)', label: '18:00 Evening' },
];

/**
 * ConciergeProvider — Global Awwwards-grade slide-over Private Walkthrough Concierge Drawer.
 * Keeps visitors immersed in the SYRO sanctuary without jarring route drops while submitting
 * to the real /api/free-trial endpoint with strict Zod validation and WhatsApp handoff.
 */
export function ConciergeProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [branch, setBranch] = useState<BranchValue>(CLUB_OPTIONS[0].id);
  const [preferredWindow, setPreferredWindow] = useState<TimeValue>(WINDOW_OPTIONS[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState<GoalValue>(GOAL_OPTIONS[0]);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const openConcierge = useCallback((options?: ConciergeOptions) => {
    if (options?.defaultBranch) setBranch(options.defaultBranch);
    if (options?.defaultWindow) setPreferredWindow(options.defaultWindow);
    setStatus('idle');
    setErrorMessage(null);
    setIsOpen(true);
    trackEvent('concierge_drawer_open', { source: options?.source ?? 'trigger' });
  }, []);

  const closeConcierge = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeConcierge();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeConcierge]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const cleanPhone = normalizeIndianPhone(phone);

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name so our concierge can greet you.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number (e.g., 98200 12345).');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: trimmedName,
          phone: cleanPhone,
          branch,
          preferredTime: preferredWindow,
          goal,
          consent: true,
          website: '',
          formType: 'modal',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        setStatus('error');
        setErrorMessage(
          data?.error || 'Could not confirm your private tour right now. Please try WhatsApp below.'
        );
        return;
      }

      setStatus('success');
      trackEvent('free_trial_submit', { branch, source: 'concierge_drawer' });
    } catch {
      setStatus('error');
      setErrorMessage('Network interruption. Please try again or tap WhatsApp Concierge below.');
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    `Hello SYRO Innovative Fitness, I'd like to confirm a Private Walkthrough at ${branch} (${preferredWindow}).${
      name.trim() ? ` Name: ${name.trim()}.` : ''
    }`
  );

  return (
    <ConciergeContext.Provider value={{ isOpen, openConcierge, closeConcierge }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="concierge-drawer-title"
            className="fixed inset-0 z-[90] flex justify-end"
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close concierge drawer"
              onClick={closeConcierge}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-[#150D10]/78 backdrop-blur-sm cursor-pointer"
            />

            {/* Frosted Museum Oxblood Drawer */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReduced ? { opacity: 1 } : { x: '0%' }}
              exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-[500px] flex-col justify-between overflow-y-auto border-l border-[#F4EFE6]/15 bg-[#150D10] text-[#F4EFE6] shadow-2xl"
            >
              {/* Top Architectural Hairline Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-70"
              />

              <div className="p-6 sm:p-9">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 border-b border-[#F4EFE6]/12 pb-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                      Private Concierge · Complimentary ₹0
                    </p>
                    <h2
                      id="concierge-drawer-title"
                      className="mt-2 font-display text-3xl sm:text-[2.35rem] font-light leading-[1.02] text-[#F4EFE6]"
                    >
                      Reserve your{' '}
                      <em className="italic font-light text-[var(--accent)]">walkthrough.</em>
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={closeConcierge}
                    aria-label="Close private walkthrough drawer"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4EFE6]/20 text-[#F4EFE6]/80 hover:border-[var(--accent)] hover:text-[#F4EFE6] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {status === 'success' ? (
                  <div className="mt-8 space-y-6">
                    <div className="border border-[var(--accent)]/35 bg-[#1F1418] p-6">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EFE6] text-[#150D10]">
                        <Check className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-3xl font-light text-[#F4EFE6]">
                        Invitation Reserved.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        Thank you, <span className="text-[#F4EFE6] font-medium">{name}</span>. Our
                        club concierge has registered your complimentary private walkthrough at{' '}
                        <span className="text-[#F4EFE6]">{branch}</span> ({preferredWindow}).
                      </p>
                      <div className="mt-5 border-t border-white/10 pt-4 text-xs font-mono text-[var(--accent)]">
                        Includes: 60-min floor access · Biomechanics check · Ice Plunge &amp; Salt
                        Sauna preview
                      </div>
                    </div>

                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F4EFE6] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#150D10] hover:bg-[var(--accent)] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Confirm Slot on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={closeConcierge}
                      className="w-full py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[#F4EFE6] cursor-pointer"
                    >
                      Return to Sanctuary
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                    {/* 01. Club Selection */}
                    <fieldset>
                      <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                        01. Select Sanctuary
                      </legend>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {CLUB_OPTIONS.map((club) => {
                          const selected = branch === club.id;
                          return (
                            <button
                              key={club.id}
                              type="button"
                              onClick={() => setBranch(club.id)}
                              aria-pressed={selected}
                              className={cn(
                                'border p-3.5 text-left transition-colors cursor-pointer',
                                selected
                                  ? 'border-[#F4EFE6] bg-[#24161C] text-[#F4EFE6]'
                                  : 'border-white/12 bg-[#1A1014] text-[var(--text-secondary)] hover:border-white/30 hover:text-[#F4EFE6]'
                              )}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-display text-lg font-normal leading-tight text-[#F4EFE6]">
                                  {club.short}
                                </span>
                                <MapPin
                                  className={cn(
                                    'h-3.5 w-3.5 shrink-0',
                                    selected ? 'text-[var(--accent)]' : 'opacity-40'
                                  )}
                                  aria-hidden="true"
                                />
                              </div>
                              <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                                {club.detail}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* 02. Preferred Window */}
                    <fieldset>
                      <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                        02. Preferred Window
                      </legend>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {WINDOW_OPTIONS.map((win) => {
                          const selected = preferredWindow === win.id;
                          return (
                            <button
                              key={win.id}
                              type="button"
                              onClick={() => setPreferredWindow(win.id)}
                              aria-pressed={selected}
                              className={cn(
                                'inline-flex h-10 items-center justify-center gap-1.5 rounded-full border px-3 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap',
                                selected
                                  ? 'border-[#F4EFE6] bg-[#F4EFE6] text-[#150D10] font-semibold'
                                  : 'border-white/15 bg-transparent text-[var(--text-secondary)] hover:border-white/35 hover:text-[#F4EFE6]'
                              )}
                            >
                              <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>{win.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* 03. Guest Details */}
                    <div className="space-y-4">
                      <div>
                        <label
                          htmlFor="concierge-name"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]"
                        >
                          03. Full Name
                        </label>
                        <input
                          id="concierge-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rohan Mehta"
                          className="mt-2 h-11 w-full border-b border-white/25 bg-transparent px-1 text-sm text-[#F4EFE6] placeholder:text-white/30 focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="concierge-phone"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]"
                        >
                          04. Mobile / WhatsApp Number
                        </label>
                        <input
                          id="concierge-phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98200 12345"
                          className="mt-2 h-11 w-full border-b border-white/25 bg-transparent px-1 font-mono text-sm tabular-nums text-[#F4EFE6] placeholder:text-white/30 focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="concierge-goal"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]"
                        >
                          05. Primary Focus
                        </label>
                        <select
                          id="concierge-goal"
                          value={goal}
                          onChange={(e) => setGoal(e.target.value as GoalValue)}
                          className="mt-2 h-11 w-full border-b border-white/25 bg-[#150D10] px-1 text-sm text-[#F4EFE6] focus:border-[var(--accent)] focus:outline-none"
                        >
                          {GOAL_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {errorMessage && (
                      <p
                        role="alert"
                        className="border border-[var(--accent-ink)] bg-[#721B2E]/25 px-3.5 py-2.5 text-xs text-[#F4EFE6]"
                      >
                        {errorMessage}
                      </p>
                    )}

                    <div className="pt-2 space-y-3">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F4EFE6] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#150D10] hover:bg-[var(--accent)] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        <span>
                          {status === 'submitting'
                            ? 'Confirming with Concierge...'
                            : 'Confirm ₹0 Private Walkthrough'}
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                          <span>Zero-obligation club visit</span>
                        </span>
                        <Link
                          href="/free-trial"
                          onClick={closeConcierge}
                          className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] hover:underline"
                        >
                          Full Form Page →
                        </Link>
                      </div>
                    </div>
                  </form>
                )}
              </div>

              {/* Footer Direct WhatsApp & Concierge Phone */}
              <div className="border-t border-[#F4EFE6]/10 bg-[#1B1115] px-6 py-4 sm:px-9 flex items-center justify-between gap-4 text-xs">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                  Direct Desk · {SITE_CONFIG.primaryPhoneDisplay}
                </span>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] hover:text-[#F4EFE6] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ConciergeContext.Provider>
  );
}
