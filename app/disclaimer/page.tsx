import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Health & Fitness Disclaimer',
  description:
    'Medical clearance notice, contrast therapy safety, and realistic fitness expectations for SYRO Innovative Fitness.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return (
    <article className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-8">
        <div className="border-b border-white/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Safety &amp; Transparency
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] text-[var(--text-primary)] sm:text-5xl">
            Health &amp; Fitness Disclaimer
          </h1>
          <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
            {SITE_CONFIG.legalName} · Mumbai
          </p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            1. Not Medical Advice
          </h2>
          <p>
            All workout programs, journal articles, contrast recovery protocols, and general
            nutrition suggestions shared on {SITE_CONFIG.domain} or by our performance coaches are
            strictly for general fitness and educational purposes. They do not constitute medical
            advice, diagnosis, or clinical treatment.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            2. Consult a Qualified Physician First
          </h2>
          <p>
            Before beginning any new resistance training, indoor track conditioning, cold-plunge
            immersion, or red-light sauna protocol — especially if you have pre-existing
            cardiovascular, blood-pressure, respiratory, orthopedic, metabolic, or post-surgical
            conditions, or are pregnant — please consult a qualified medical doctor. Stop exercising
            or exit thermal suites immediately if you experience dizziness, chest discomfort, or
            sharp pain.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            3. Individual Results Vary
          </h2>
          <p>
            Fat loss, muscle strength, stamina, and body-recomposition outcomes vary significantly
            between individuals depending on training frequency, nutrition, sleep, genetics, and
            starting baseline. SYRO Innovative Fitness makes zero guaranteed weight-loss or clinical
            cure claims. Progression entries shown on our site are illustrative coaching examples;
            verified member stories are published only with explicit written consent.
          </p>
        </section>
      </div>
    </article>
  );
}
