import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildFaqJsonLd,
  buildLocationJsonLd,
  buildOrganizationJsonLd,
  validateJsonLd,
} from './seo.ts';
import { HOMEPAGE_FAQS } from './config/site.ts';
import { LOCATIONS } from './config/location-data.ts';
import { BLOG_ARTICLES } from './config/blog-data.ts';

test('buildCanonicalUrl resolves root and subpaths onto https://www.syrofitness.in', () => {
  assert.equal(buildCanonicalUrl('/'), 'https://www.syrofitness.in');
  assert.equal(buildCanonicalUrl('/pricing'), 'https://www.syrofitness.in/pricing');
  assert.equal(buildCanonicalUrl('free-trial'), 'https://www.syrofitness.in/free-trial');
});

test('Organization, LocalBusiness, FAQPage, Article, and BreadcrumbList JSON-LD validate cleanly', () => {
  const org = buildOrganizationJsonLd();
  assert.deepEqual(validateJsonLd(org), { valid: true, errors: [] });

  for (const loc of LOCATIONS) {
    const locSchema = buildLocationJsonLd({
      name: `SYRO Innovative Fitness — ${loc.shortName}`,
      slug: loc.slug,
      streetAddress: loc.address,
      locality: loc.area,
      postalCode: loc.postalCode,
      phone: loc.phoneDisplay,
      lat: loc.geo.lat,
      lng: loc.geo.lng,
      image: loc.heroImage,
      sameAs: loc.sameAs,
      weekdayOpens: loc.weekdayOpens,
      weekdayCloses: loc.weekdayCloses,
      sundayOpens: loc.sundayOpens,
      sundayCloses: loc.sundayCloses,
    });
    assert.deepEqual(validateJsonLd(locSchema), { valid: true, errors: [] });
  }

  const faqSchema = buildFaqJsonLd(HOMEPAGE_FAQS);
  assert.deepEqual(validateJsonLd(faqSchema), { valid: true, errors: [] });

  for (const article of BLOG_ARTICLES) {
    const articleSchema = buildArticleJsonLd({
      headline: article.title,
      description: article.metaDescription,
      slug: article.slug,
      datePublished: article.publishedDateIso,
      image: article.heroImage,
      authorName: article.author,
    });
    assert.deepEqual(validateJsonLd(articleSchema), { valid: true, errors: [] });
  }

  const crumbs = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' },
  ]);
  assert.deepEqual(validateJsonLd(crumbs), { valid: true, errors: [] });
});
