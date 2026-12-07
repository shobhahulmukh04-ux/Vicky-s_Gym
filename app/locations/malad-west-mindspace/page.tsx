import React from 'react';
import { notFound } from 'next/navigation';
import { LocationPageView } from '@/components/sections/LocationPageView';
import { getLocationBySlug } from '@/lib/config/location-data';
import { buildPageMetadata } from '@/lib/seo';

const location = getLocationBySlug('malad-west-mindspace')!;

export const metadata = buildPageMetadata({
  title: location.metaTitle,
  description: location.metaDescription,
  path: `/locations/${location.slug}`,
  image: location.heroImage,
});

export default function MindspaceLocationPage() {
  if (!location) notFound();
  return <LocationPageView location={location} />;
}
