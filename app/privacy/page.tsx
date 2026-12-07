import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy (DPDP-Aligned)',
  description:
    'How SYRO Innovative Fitness collects, protects, and deletes personal data in alignment with India’s Digital Personal Data Protection Act, 2023.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <article className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-8">
        <div className="border-b border-white/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Legal &amp; Data Protection
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] text-[var(--text-primary)] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
            Effective Date: December 2026 · Aligned with India&apos;s Digital Personal Data
            Protection (DPDP) Act, 2023
          </p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            1. Data Fiduciary &amp; Contact
          </h2>
          <p>
            This website (<strong className="text-[var(--text-primary)]">{SITE_CONFIG.domain}</strong>)
            is operated for {SITE_CONFIG.legalName} ({SITE_CONFIG.clubStandard.locationsSummary}).
            For privacy inquiries, correction requests, or deletion requests, email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[var(--accent)] underline">
              {SITE_CONFIG.email}
            </a>{' '}
            or call {SITE_CONFIG.primaryPhoneDisplay}.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            2. Personal Data We Collect &amp; Purpose Limitation
          </h2>
          <p>
            When you submit our Private Club Tour or Concierge Contact form, we collect only the
            details you voluntarily enter: full name, 10-digit mobile number, optional email
            address, preferred club, preferred training window, primary fitness goal, and optional
            enquiry message.
          </p>
          <p>
            We use this data strictly for one purpose: coordinating your private club visit,
            answering your club enquiry, and sharing requested membership information. We never
            sell, rent, or trade your mobile number to third-party telemarketers or data brokers.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            3. Member Photography &amp; Transformation Consent
          </h2>
          <p>
            No member photograph, video, or progression story is published on our website or social
            channels without explicit, written consent signed by the member (or legal guardian).
            Members may revoke photo consent at any time via email or at club reception, and images
            will be removed promptly.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            4. Your Rights Under the DPDP Act, 2023
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Right to access a summary of personal data held about you.</li>
            <li>Right to correction and updating of inaccurate contact details.</li>
            <li>Right to withdraw consent and request erasure of lead records.</li>
            <li>Right to grievance redressal via {SITE_CONFIG.email}.</li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            5. Retention &amp; Security
          </h2>
          <p>
            Private tour lead records that do not convert to active memberships are purged
            periodically (within 12 months) unless you request earlier deletion. All submissions are
            transmitted over HTTPS with server-side validation and abuse protection.
          </p>
        </section>
      </div>
    </article>
  );
}
