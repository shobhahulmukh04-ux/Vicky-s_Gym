import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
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
import { StructuredData } from '@/components/seo/StructuredData';
import { HOMEPAGE_FAQS } from '@/lib/config/site';
import { buildFaqJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "Vicky's Gym & Fitness Centre — Dahisar East & Malad East, Mumbai",
  description:
    'Dahisar’s most trusted gym since 2019. Air-conditioned floors, certified trainers, functional turf lane, steam recovery & honest plans from ₹3,000/month. Book your free trial.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <StructuredData data={[buildOrganizationJsonLd(), buildFaqJsonLd(HOMEPAGE_FAQS)]} />
      <HeroSection />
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
