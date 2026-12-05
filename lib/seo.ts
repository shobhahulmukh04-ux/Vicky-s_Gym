import type { Metadata } from 'next';

export const CANONICAL_DOMAIN = 'https://www.vickysgym.in';

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? CANONICAL_DOMAIN : `${CANONICAL_DOMAIN}${normalized}`;
}

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = '/images/hero-gym-floor.jpg',
  type = 'website',
  publishedTime,
}: PageMetaInput): Metadata {
  const canonical = buildCanonicalUrl(path);
  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Vicky's Gym & Fitness Centre",
      locale: 'en_IN',
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: `${CANONICAL_DOMAIN}${image}`,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${CANONICAL_DOMAIN}${image}`],
    },
  };
}

export interface JsonLdObject {
  '@context': string;
  '@type': string | string[];
  [key: string]: unknown;
}

export function buildOrganizationJsonLd(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'SportsActivityLocation', 'HealthClub', 'LocalBusiness'],
    name: "Vicky's Gym & Fitness Centre",
    alternateName: "Vicky's Gym",
    url: CANONICAL_DOMAIN,
    email: 'vivekkadam7070@gmail.com',
    telephone: '+91-98334-87070',
    foundingDate: '2019',
    priceRange: '₹₹',
    logo: `${CANONICAL_DOMAIN}/images/brand-logo.png`,
    image: `${CANONICAL_DOMAIN}/images/hero-gym-floor.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Shop 03 & 04, Shelke Chawl, Near Godavari School, Opp SP Banquet Hall, Ashok Nagar, Kokanipada',
      addressLocality: 'Dahisar East',
      addressRegion: 'Maharashtra',
      postalCode: '400068',
      addressCountry: 'IN',
    },
    areaServed: ['Dahisar East', 'Dahisar West', 'Malad East', 'Borivali East'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '06:00',
        closes: '23:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday'],
        opens: '07:00',
        closes: '13:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.3',
      reviewCount: '245',
      bestRating: '5',
    },
  };
}

export interface LocationSchemaInput {
  name: string;
  slug: string;
  streetAddress: string;
  locality: string;
  postalCode: string;
  phone: string;
  lat: number;
  lng: number;
  image: string;
  sameAs: string[];
  weekdayOpens: string;
  weekdayCloses: string;
  sundayOpens: string;
  sundayCloses: string;
}

export function buildLocationJsonLd(loc: LocationSchemaInput): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': ['HealthClub', 'SportsActivityLocation', 'LocalBusiness'],
    name: loc.name,
    url: buildCanonicalUrl(`/locations/${loc.slug}`),
    image: `${CANONICAL_DOMAIN}${loc.image}`,
    telephone: loc.phone,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.streetAddress,
      addressLocality: loc.locality,
      addressRegion: 'Maharashtra',
      postalCode: loc.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: loc.lat,
      longitude: loc.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: loc.weekdayOpens,
        closes: loc.weekdayCloses,
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday'],
        opens: loc.sundayOpens,
        closes: loc.sundayCloses,
      },
    ],
    sameAs: loc.sameAs,
  };
}

export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(input: {
  headline: string;
  description: string;
  slug: string;
  datePublished: string;
  image: string;
  authorName: string;
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    image: `${CANONICAL_DOMAIN}${input.image}`,
    datePublished: input.datePublished,
    dateModified: input.datePublished,
    mainEntityOfPage: buildCanonicalUrl(`/blog/${input.slug}`),
    author: {
      '@type': 'Organization',
      name: input.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: "Vicky's Gym & Fitness Centre",
      url: CANONICAL_DOMAIN,
      logo: {
        '@type': 'ImageObject',
        url: `${CANONICAL_DOMAIN}/images/brand-logo.png`,
      },
    },
  };
}

export function buildBreadcrumbJsonLd(
  crumbs: Array<{ name: string; path: string }>
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: buildCanonicalUrl(crumb.path),
    })),
  };
}

/**
 * Validates that generated JSON-LD conforms to baseline Schema.org structural requirements.
 */
export function validateJsonLd(doc: JsonLdObject): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (doc['@context'] !== 'https://schema.org') {
    errors.push('Missing or invalid @context');
  }
  if (!doc['@type']) {
    errors.push('Missing @type');
  }
  const types = Array.isArray(doc['@type']) ? doc['@type'] : [doc['@type']];
  if (types.includes('LocalBusiness')) {
    if (!doc.name) errors.push('LocalBusiness requires name');
    if (!doc.address) errors.push('LocalBusiness requires address');
    if (!doc.telephone) errors.push('LocalBusiness requires telephone');
  }
  if (types.includes('FAQPage')) {
    if (!Array.isArray(doc.mainEntity) || doc.mainEntity.length === 0) {
      errors.push('FAQPage requires non-empty mainEntity');
    }
  }
  if (types.includes('Article')) {
    if (!doc.headline) errors.push('Article requires headline');
    if (!doc.datePublished) errors.push('Article requires datePublished');
  }
  return { valid: errors.length === 0, errors };
}
