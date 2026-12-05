import test from 'node:test';
import assert from 'node:assert/strict';
import { DAY_PASS_INFO, PRICING_PLANS, SITE_CONFIG, TRANSFORMATIONS } from './config/site.ts';
import { LOCATIONS } from './config/location-data.ts';
import { BLOG_ARTICLES } from './config/blog-data.ts';

test('Verified Vicky’s Gym brand facts and pricing match client brief verbatim', () => {
  assert.equal(SITE_CONFIG.proprietor, 'Vivek Bapu Kadam');
  assert.equal(SITE_CONFIG.trademark.appId, '4116149');
  assert.equal(SITE_CONFIG.domain, 'https://www.vickysgym.in');
  assert.equal(SITE_CONFIG.email, 'vivekkadam7070@gmail.com');

  const prices = Object.fromEntries(PRICING_PLANS.map((p) => [p.id, p.price]));
  assert.deepEqual(prices, {
    monthly: 3000,
    quarterly: 5500,
    'half-yearly': 8000,
    annual: 11000,
  });
  assert.equal(DAY_PASS_INFO.priceFormatted, '₹49');
  assert.equal(DAY_PASS_INFO.provider, 'FlexIndia');
});

test('All 3 required location pages and 3 blog articles exist with unique slugs and zero lorem ipsum', () => {
  assert.deepEqual(
    LOCATIONS.map((l) => l.slug),
    ['dahisar-east-kokanipada', 'dahisar-east-cs-road', 'malad-east']
  );

  assert.deepEqual(
    BLOG_ARTICLES.map((b) => b.slug),
    ['gym-in-dahisar-east-guide', 'cardio-vs-weights-fat-loss', 'first-day-at-gym-beginner']
  );

  for (const story of TRANSFORMATIONS) {
    assert.equal(story.illustrativeDemo, true);
  }

  const combinedCopy = JSON.stringify({ SITE_CONFIG, LOCATIONS, BLOG_ARTICLES }).toLowerCase();
  assert.equal(combinedCopy.includes('lorem ipsum'), false);
  assert.equal(combinedCopy.includes('guaranteed weight loss'), false);
});
