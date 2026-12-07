import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ManifestoInterlude } from '@/components/sections/ManifestoInterlude';
import { ValueGrid } from '@/components/sections/ValueGrid';
import { IronForgeSection } from '@/components/three/IronForgeSection';
import { ShiftAtmosphereScroll } from '@/components/effects/ShiftAtmosphereScroll';
import { PricingPreview } from '@/components/sections/PricingPreview';
import { BookFlipDossier } from '@/components/effects/BookFlipDossier';
import { PhotoTrailStage } from '@/components/effects/PhotoTrailStage';
import { BranchLocatorTeaser } from '@/components/sections/BranchLocatorTeaser';
import { TestimonialCarousel } from '@/components/sections/TestimonialCarousel';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { EditorialChapterRail } from '@/components/effects/AtelierMotion';
import { StructuredData } from '@/components/seo/StructuredData';
import { HOMEPAGE_FAQS } from '@/lib/config/site';
import { buildFaqJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'SYRO Innovative Fitness — Mindspace Malad West & Thakur Village, Mumbai',
  description:
    'Mumbai’s 4.9★ architectural performance sanctuary across Mindspace (Malad West) and Thakur Village (Kandivali East). Biomechanical iron, indoor running track, ice plunge, red-light Himalayan salt sauna, yoga studio & SYRO Eats from ₹3,000/month.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <StructuredData data={[buildOrganizationJsonLd(), buildFaqJsonLd(HOMEPAGE_FAQS)]} />
      <EditorialChapterRail />
      <HeroSection />
      <ManifestoInterlude />
      <ValueGrid />
      <IronForgeSection />
      <ShiftAtmosphereScroll />
      <PricingPreview />
      <BookFlipDossier />
      <PhotoTrailStage />
      <BranchLocatorTeaser />
      <TestimonialCarousel />
      <FaqAccordion items={HOMEPAGE_FAQS} showSeeAllLink />
      <FinalCtaBand />
    </>
  );
}
