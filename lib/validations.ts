import { z } from 'zod';

export const BRANCH_OPTIONS = [
  'Mindspace (Malad West)',
  'Thakur Village (Kandivali East)',
] as const;

export const TIME_OPTIONS = [
  'Morning (6:00 AM – 10:30 AM)',
  'Midday Calm (11:00 AM – 4:30 PM)',
  'Evening Peak (5:00 PM – 11:00 PM)',
] as const;

export const GOAL_OPTIONS = [
  'Strength & Longevity',
  'Fat Loss & Recomposition',
  'Contrast Recovery (Ice + Sauna)',
  'Track & Hybrid Conditioning',
  'Yoga, Mobility & Stress Reset',
] as const;

export const SOURCE_OPTIONS = [
  'Google',
  'Instagram (@syrofitness)',
  'Member Referral',
  'Mindspace / Link Road',
  'Vishnu Shivam Mall',
  'Other',
] as const;

/**
 * Strips spaces, dashes, parentheses, and leading +91/91/0 country prefixes
 * to produce a clean 10-digit Indian mobile string when valid.
 */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export const indianPhoneSchema = z
  .string()
  .trim()
  .min(1, 'Please enter your 10-digit mobile number.')
  .transform((val) => normalizeIndianPhone(val))
  .refine((val) => /^[6-9]\d{9}$/.test(val), {
    message: 'Enter a valid 10-digit Indian mobile number (e.g., 90826 76005).',
  });

export const freeTrialSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(80, 'Name must be 80 characters or fewer.'),
  phone: indianPhoneSchema,
  email: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine(
      (val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      'Please enter a valid email address or leave it blank.'
    ),
  branch: z.enum(BRANCH_OPTIONS, {
    message: 'Please select your preferred SYRO sanctuary.',
  }),
  preferredTime: z.enum(TIME_OPTIONS, {
    message: 'Please choose your preferred visit window.',
  }),
  goal: z.enum(GOAL_OPTIONS, {
    message: 'Please choose your primary wellness focus.',
  }),
  heardFrom: z.enum(SOURCE_OPTIONS).optional().or(z.literal('')),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please agree to be contacted by the SYRO concierge.',
  }),
  website: z.string().max(0, 'Invalid submission.').optional().default(''),
  formType: z.enum(['full', 'modal', 'contact']).optional().default('full'),
  message: z.string().trim().max(500).optional(),
});

export type FreeTrialInput = z.input<typeof freeTrialSchema>;
export type FreeTrialPayload = z.output<typeof freeTrialSchema>;

export const quickTrialSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(80),
  phone: indianPhoneSchema,
  branch: z.enum(BRANCH_OPTIONS, {
    message: 'Please select a club.',
  }),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm our concierge can contact you about your private tour.',
  }),
  website: z.string().max(0, 'Invalid submission.').optional().default(''),
});

export type QuickTrialInput = z.input<typeof quickTrialSchema>;

export const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name.').max(80),
  phone: indianPhoneSchema,
  branch: z.enum(BRANCH_OPTIONS, {
    message: 'Please choose the club you want to contact.',
  }),
  message: z
    .string()
    .trim()
    .min(8, 'Please add a short note (at least 8 characters).')
    .max(500, 'Message must be 500 characters or fewer.'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please agree so our concierge desk can reply to you.',
  }),
  website: z.string().max(0, 'Invalid submission.').optional().default(''),
});

export type ContactEnquiryInput = z.input<typeof contactEnquirySchema>;

/**
 * In-memory sliding window rate limiter (default: 3 requests per 60 seconds per IP).
 */
export function createRateLimiter(maxRequests = 3, windowMs = 60_000) {
  const hits = new Map<string, number[]>();

  return {
    check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
      const recent = (hits.get(key) ?? []).filter((ts) => now - ts < windowMs);
      if (recent.length >= maxRequests) {
        const oldest = recent[0] ?? now;
        const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
        hits.set(key, recent);
        return { allowed: false, retryAfterSec };
      }
      recent.push(now);
      hits.set(key, recent);
      return { allowed: true, retryAfterSec: 0 };
    },
    reset() {
      hits.clear();
    },
  };
}

/**
 * Duplicate lead detector for the same phone + branch within a 24-hour window.
 */
export function createDuplicateGuard(windowMs = 24 * 60 * 60 * 1000) {
  const entries = new Map<string, number>();

  return {
    isDuplicate(phone: string, branch: string, now = Date.now()): boolean {
      const normalized = normalizeIndianPhone(phone);
      const key = `${normalized}::${branch.toLowerCase()}`;
      const previous = entries.get(key);
      if (previous !== undefined && now - previous < windowMs) {
        return true;
      }
      return false;
    },
    record(phone: string, branch: string, now = Date.now()): void {
      const normalized = normalizeIndianPhone(phone);
      const key = `${normalized}::${branch.toLowerCase()}`;
      entries.set(key, now);
    },
    clear() {
      entries.clear();
    },
  };
}

export function buildWhatsAppUrl(phoneE164: string, message: string): string {
  const cleanDigits = phoneE164.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
