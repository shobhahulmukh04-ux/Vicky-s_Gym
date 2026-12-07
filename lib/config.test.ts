import test from 'node:test';
import assert from 'node:assert/strict';
import { DAY_PASS_INFO, PRICING_PLANS, SITE_CONFIG, TRANSFORMATIONS } from './config/site.ts';
import { LOCATIONS } from './config/location-data.ts';
import { BLOG_ARTICLES } from './config/blog-data.ts';

test('Verified SYRO Innovative Fitness brand facts and pricing match specification verbatim', () => {
  assert.equal(SITE_CONFIG.brandName, 'SYRO');
  assert.equal(SITE_CONFIG.legalName, 'SYRO Innovative Fitness');
  assert.equal(SITE_CONFIG.domain, 'https://www.syrofitness.in');
  assert.equal(SITE_CONFIG.email, 'concierge@syrofitness.in');

  const prices = Object.fromEntries(PRICING_PLANS.map((p) => [p.id, p.price]));
  assert.deepEqual(prices, {
    monthly: 5500,
    quarterly: 13500,
    'half-yearly': 22000,
    annual: 36000,
  });
  assert.equal(DAY_PASS_INFO.priceFormatted, 'Complimentary');
  assert.equal(DAY_PASS_INFO.provider, 'Private Concierge');
});

test('Both Mumbai flagship club pages and 3 journal guides exist with unique slugs and zero lorem ipsum', () => {
  assert.deepEqual(
    LOCATIONS.map((l) => l.slug),
    ['malad-west-mindspace', 'kandivali-east-thakur-village']
  );

  assert.deepEqual(
    BLOG_ARTICLES.map((b) => b.slug),
    [
      'luxury-gym-mindspace-malad-west-guide',
      'cardio-vs-weights-fat-loss',
      'first-day-at-gym-beginner',
    ]
  );

  for (const story of TRANSFORMATIONS) {
    assert.equal(story.illustrativeDemo, true);
  }

  const combinedCopy = JSON.stringify({ SITE_CONFIG, LOCATIONS, BLOG_ARTICLES }).toLowerCase();
  assert.equal(combinedCopy.includes('lorem ipsum'), false);
  assert.equal(combinedCopy.includes('guaranteed weight loss'), false);
});
