'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import {
  BRANCH_OPTIONS,
  contactEnquirySchema,
  type ContactEnquiryInput,
} from '@/lib/validations';
import { SITE_CONFIG } from '@/lib/config/site';

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ name: string; whatsappUrl: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      branch: 'Mindspace (Malad West)',
      message: '',
      consent: true,
      website: '',
    },
  });

  const onSubmit = async (data: ContactEnquiryInput) => {
    setServerError(null);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          preferredTime: 'Morning (6:00 AM – 10:30 AM)',
          goal: 'Strength & Longevity',
          formType: 'contact',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setServerError(json.error || 'Could not send your message. Please try again.');
        return;
      }
      setSuccessInfo({ name: data.fullName, whatsappUrl: json.whatsappUrl });
      reset();
    } catch {
      setServerError(`Network error. Please call ${SITE_CONFIG.primaryPhoneDisplay}.`);
    }
  };

  if (successInfo) {
    return (
      <div
        role="status"
        className="border border-[var(--accent)]/45 bg-[var(--surface-900)] p-7 sm:p-8 space-y-5"
      >
        <div className="flex items-center gap-2.5 text-[var(--success)]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            Message Received, {successInfo.name}
          </h3>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          Our club concierge will call or WhatsApp you back shortly during open hours.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={successInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F4EFE6] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#150D10] hover:bg-[var(--accent)] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSuccessInfo(null)}
            className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-3 py-2 cursor-pointer"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-white/12 bg-[var(--surface-900)] p-6 sm:p-8 space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          placeholder="Your full name"
          className="h-11 w-full border border-white/15 bg-[var(--surface-950)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--accent)] focus:outline-none"
          {...register('fullName')}
        />
        {errors.fullName && (
          <p role="alert" className="mt-1 text-xs text-[var(--error)]">
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
          >
            Mobile Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            placeholder="90826 76005"
            className="h-11 w-full border border-white/15 bg-[var(--surface-950)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--accent)] focus:outline-none font-mono tabular-nums"
            {...register('phone')}
          />
          {errors.phone && (
            <p role="alert" className="mt-1 text-xs text-[var(--error)]">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-branch"
            className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
          >
            Club
          </label>
          <select
            id="contact-branch"
            className="h-11 w-full border border-white/15 bg-[var(--surface-950)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            {...register('branch')}
          >
            {BRANCH_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
        >
          Question or Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Ask about Mindspace corporate memberships, ice plunge & red-light salt sauna bookings, personal coaching, or SYRO Eats..."
          className="w-full border border-white/15 bg-[var(--surface-950)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--accent)] focus:outline-none"
          {...register('message')}
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs text-[var(--error)]">
            {errors.message.message}
          </p>
        )}
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
          {...register('consent')}
        />
        <span>I agree to receive a response from SYRO Innovative Fitness via phone or WhatsApp.</span>
      </label>

      {serverError && (
        <p role="alert" className="border border-[var(--error)]/40 bg-[var(--error)]/10 px-3 py-2 text-xs text-[var(--error)]">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F4EFE6] text-xs font-semibold uppercase tracking-[0.16em] text-[#150D10] hover:bg-[var(--accent)] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <span>Send Message</span>
        )}
      </button>
    </form>
  );
}
