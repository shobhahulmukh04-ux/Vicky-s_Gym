import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  createDuplicateGuard,
  createRateLimiter,
  freeTrialSchema,
  normalizeIndianPhone,
} from './validations.ts';

test('normalizeIndianPhone handles spaces, dashes, +91, 91, and leading 0', () => {
  assert.equal(normalizeIndianPhone('+91 98334 87070'), '9833487070');
  assert.equal(normalizeIndianPhone('91-95945-67070'), '9594567070');
  assert.equal(normalizeIndianPhone('09833487070'), '9833487070');
  assert.equal(normalizeIndianPhone('98334 87070'), '9833487070');
});

test('freeTrialSchema accepts valid Mumbai trial booking and normalizes phone', () => {
  const result = freeTrialSchema.safeParse({
    fullName: 'Rohan Patil',
    phone: '+91 98334 87070',
    email: 'rohan@example.com',
    branch: 'Kokanipada (Dahisar East)',
    preferredTime: 'Morning (6:00 AM – 11:00 AM)',
    goal: 'Fat Loss',
    heardFrom: 'Google',
    consent: true,
    website: '',
  });
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.phone, '9833487070');
  }
});

test('freeTrialSchema rejects invalid phone numbers, missing consent, and filled honeypot', () => {
  const badPhone = freeTrialSchema.safeParse({
    fullName: 'Test User',
    phone: '12345',
    branch: 'Kokanipada (Dahisar East)',
    preferredTime: 'Morning (6:00 AM – 11:00 AM)',
    goal: 'Fat Loss',
    consent: true,
    website: '',
  });
  assert.equal(badPhone.success, false);

  const noConsent = freeTrialSchema.safeParse({
    fullName: 'Test User',
    phone: '9833487070',
    branch: 'Kokanipada (Dahisar East)',
    preferredTime: 'Morning (6:00 AM – 11:00 AM)',
    goal: 'Fat Loss',
    consent: false,
    website: '',
  });
  assert.equal(noConsent.success, false);

  const botHoneypot = freeTrialSchema.safeParse({
    fullName: 'Bot User',
    phone: '9833487070',
    branch: 'Kokanipada (Dahisar East)',
    preferredTime: 'Morning (6:00 AM – 11:00 AM)',
    goal: 'Fat Loss',
    consent: true,
    website: 'https://spam.example',
  });
  assert.equal(botHoneypot.success, false);
});

test('createRateLimiter blocks requests exceeding window threshold', () => {
  const limiter = createRateLimiter(3, 60_000);
  const t0 = 1_000_000;
  assert.equal(limiter.check('1.2.3.4', t0).allowed, true);
  assert.equal(limiter.check('1.2.3.4', t0 + 1000).allowed, true);
  assert.equal(limiter.check('1.2.3.4', t0 + 2000).allowed, true);
  const blocked = limiter.check('1.2.3.4', t0 + 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 1);
  // After window expires, allowed again
  assert.equal(limiter.check('1.2.3.4', t0 + 61_000).allowed, true);
});

test('createDuplicateGuard flags duplicate phone + branch within 24h window', () => {
  const guard = createDuplicateGuard(24 * 60 * 60 * 1000);
  const t0 = 2_000_000;
  assert.equal(guard.isDuplicate('+91 98334 87070', 'Kokanipada (Dahisar East)', t0), false);
  guard.record('+91 98334 87070', 'Kokanipada (Dahisar East)', t0);
  assert.equal(guard.isDuplicate('9833487070', 'Kokanipada (Dahisar East)', t0 + 5_000), true);
  assert.equal(guard.isDuplicate('9833487070', 'Malad East', t0 + 5_000), false);
  assert.equal(
    guard.isDuplicate('9833487070', 'Kokanipada (Dahisar East)', t0 + 25 * 60 * 60 * 1000),
    false
  );
});

test('buildWhatsAppUrl encodes text cleanly with digits-only phone', () => {
  const url = buildWhatsAppUrl('+91 98334-87070', 'Hi Vicky’s Gym!');
  assert.ok(url.startsWith('https://wa.me/919833487070?text='));
  assert.ok(url.includes(encodeURIComponent('Hi Vicky’s Gym!')));
});
