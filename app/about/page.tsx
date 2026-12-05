import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Award, MapPin, Users } from 'lucide-react';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Our Story — Operating Since 2019',
  description:
    'Founded by proprietor Vivek Bapu Kadam in 2019, Vicky’s Gym & Fitness Centre is a registered trademark multi-location gym serving Dahisar East, Dahisar West & Malad East.',
  path: '/about',
});

const TIMELINE = [
  {
    year: '2019',
    title: 'Registered Trademark & Flagship Launch',
    detail:
      'Proprietor Vivek Bapu Kadam founded Vicky’s Gym & Fitness Centre in Dahisar East (Trademark App ID 4116149, Class 41, valid through March 2029) with a simple promise: commercial-grade iron, clean air-conditioned floors, and honest neighbourhood pricing.',
  },
  {
    year: '2021',
    title: 'Expanding Across Dahisar East & West',
    detail:
      'Word-of-mouth referrals from Kokanipada, Maratha Colony, and C.S. Road residents powered expansion across Dahisar East and Kandarpada (Dahisar West), keeping wait times low during peak commuter hours.',
  },
  {
    year: '2023',
    title: 'Functional Turf, Steam Recovery & Malad East',
    detail:
      'Introduced outdoor synthetic turf lanes for prowler sleds and athletic conditioning, detox steam rooms, and opened south along the Western Express Highway in Malad East.',
  },
  {
    year: 'Today',
    title: '4+ Locations & 245+ Directory Reviews',
    detail:
      'Rated 4.0–4.8★ across public platforms with hundreds of active beginners, women lifters, and long-term strength athletes training every week.',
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
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />

      <section className="bg-[var(--surface-950)] pt-24 pb-16 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                OUR STORY · SINCE 2019
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
                Northern Mumbai&apos;s serious neighbourhood gym
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
                Before Vicky&apos;s Gym opened in Dahisar East in 2019, residents had an unfair
                choice: cramped non-AC rooms with worn-out benches, or expensive corporate
                franchises demanding ₹20,000+ upfront with aggressive Personal Training upsells.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                Founded by proprietor <strong className="text-[var(--text-primary)]">{SITE_CONFIG.proprietor}</strong>,
                Vicky&apos;s Gym &amp; Fitness Centre was built to bridge that exact gap — full-floor
                air conditioning, serious free weights, synthetic conditioning turf, clean steam
                recovery, and certified trainers who greet you by name at honest monthly, quarterly,
                and annual fees.
              </p>

              <div className="mt-7 grid grid-cols-2 border-t border-l border-white/12">
                <div className="border-r border-b border-white/12 bg-[#131311] p-5">
                  <ShieldCheck className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    TM App ID {SITE_CONFIG.trademark.appId}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Registered Class 41 · Valid to {SITE_CONFIG.trademark.validUntil}
                  </div>
                </div>
                <div className="border-r border-b border-white/12 bg-[#131311] p-5">
                  <Award className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    4.3★ Network Rating
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    245+ public reviews across Mumbai directories
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="liquid-glass-card relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#131311]">
                <Image
                  src="/images/hero-gym-floor.jpg"
                  alt="Vicky's Gym flagship air-conditioned training floor in Dahisar East"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <h2 className="font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl mb-10">
              How we grew from one Dahisar floor to a multi-branch brand
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
              {TIMELINE.map((step) => (
                <div
                  key={step.year}
                  className="border-r border-b border-white/12 bg-[#131311] p-6"
                >
                  <div className="font-mono text-2xl font-bold text-[var(--accent)]">
                    {step.year}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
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
            <div className="border-r border-b border-white/12 bg-[#131311] p-6 flex items-start gap-4">
              <Users className="h-6 w-6 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Welcoming for first-timers &amp; women
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Respectful floor culture, attentive trainers, dedicated ladies changing rooms, and
                  zero ego lifting tolerance.
                </p>
              </div>
            </div>
            <div className="border-r border-b border-white/12 bg-[#131311] p-6 flex items-start gap-4">
              <MapPin className="h-6 w-6 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Rooted in northern Mumbai
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Conveniently placed along Dahisar East (Kokanipada, C.S. Road, Maratha Colony),
                  Dahisar West, and Malad East so your gym is always 5–10 minutes from home.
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
