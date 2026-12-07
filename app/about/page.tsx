import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Award, MapPin, Users } from 'lucide-react';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Philosophy & Architecture — SYRO Innovative Fitness',
  description:
    'Discover the philosophy behind SYRO Innovative Fitness — Mumbai’s 4.9★ architectural performance and longevity sanctuary in Mindspace (Malad West) and Thakur Village (Kandivali East).',
  path: '/about',
});

const TIMELINE = [
  {
    year: '01 · Design',
    title: 'Quiet Architectural Luxury',
    detail:
      'SYRO was conceived as an antidote to noisy neon-lit gyms: dark obsidian stone, warm bronze sightlines, acoustic-damped lifting platforms, and hospital-grade fresh-air circulation.',
  },
  {
    year: '02 · Performance',
    title: 'Biomechanics & Indoor Track',
    detail:
      'Calibrated imported strength machines, Olympic competition racks, and an elevated indoor running track engineered for joint-safe conditioning year-round — rain or Mumbai humidity.',
  },
  {
    year: '03 · Recovery',
    title: 'Contrast Therapy & Longevity',
    detail:
      'Integrated temperature-controlled ice plunges and red-light Himalayan salt saunas bring elite athletic recovery directly onto the training floor for Mindspace and Thakur Village members.',
  },
  {
    year: '04 · Fuel',
    title: 'SYRO Eats & 4.9★ Community',
    detail:
      'An in-house macro-counted culinary lounge pairs post-workout protein and recovery elixirs with a calm, discerning 4.9★ community across Western Suburbs Mumbai.',
  },
];

export default function AboutPage() {
  return (
    <>
      <StructuredData
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About SYRO', path: '/about' },
          ]),
        ]}
      />

      <section className="bg-[var(--surface-950)] pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                PHILOSOPHY · ARCHITECTURAL SANCTUARY
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl leading-[1.02]">
                Mumbai&apos;s calmest{' '}
                <em className="italic font-normal text-[var(--accent)]">performance</em> sanctuary.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
                For years, Western Suburbs professionals had to choose between overcrowded budget
                gyms with compromised hygiene or five-star hotel clubs lacking serious strength
                engineering.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">{SITE_CONFIG.legalName}</strong> bridges
                both worlds — pairing imported biomechanical strength iron, an elevated indoor
                running track, a dedicated yoga studio, ice plunge &amp; red-light Himalayan salt
                sauna contrast recovery, and SYRO Eats macro dining under one architectural roof.
              </p>

              <div className="mt-7 grid grid-cols-2 border-t border-l border-white/12">
                <div className="border-r border-b border-white/12 bg-[#1E1317] p-5">
                  <Award className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    4.9★ Member Rating
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Verified across Mindspace &amp; Thakur Village
                  </div>
                </div>
                <div className="border-r border-b border-white/12 bg-[#1E1317] p-5">
                  <ShieldCheck className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    6 Architectural Zones
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Iron · Track · Yoga · Ice Plunge · Salt Sauna · Eats
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="liquid-glass-card relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#1E1317]">
                <Image
                  src="/images/syro-hero-club.jpg"
                  alt="SYRO Innovative Fitness flagship architectural training floor in Mindspace, Malad West"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Four Pillars Timeline */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl mb-10">
              Four pillars of the SYRO training &amp; longevity standard
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
              {TIMELINE.map((step) => (
                <div
                  key={step.year}
                  className="border-r border-b border-white/12 bg-[#1E1317] p-6"
                >
                  <div className="font-mono text-sm uppercase tracking-[0.16em] font-semibold text-[var(--accent)]">
                    {step.year}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Values Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/12">
            <div className="border-r border-b border-white/12 bg-[#1E1317] p-6 flex items-start gap-4">
              <Users className="h-6 w-6 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Uncrowded floor etiquette &amp; women-welcoming culture
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Capped peak-hour density, attentive certified coaches, spa-grade private changing
                  suites, and a calm, respectful training atmosphere.
                </p>
              </div>
            </div>
            <div className="border-r border-b border-white/12 bg-[#1E1317] p-6 flex items-start gap-4">
              <MapPin className="h-6 w-6 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Two Western Suburbs flagship sanctuaries
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Link House in Mindspace, Malad West and Vishnu Shivam Mall in Thakur Village,
                  Kandivali East — built for effortless daily consistency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
