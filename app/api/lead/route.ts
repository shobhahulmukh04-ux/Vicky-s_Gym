import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {
  buildWhatsAppUrl,
  createDuplicateGuard,
  createRateLimiter,
  freeTrialSchema,
} from '@/lib/validations';
import { SITE_CONFIG } from '@/lib/config/site';

const rateLimiter = createRateLimiter(5, 60_000);
const duplicateGuard = createDuplicateGuard(24 * 60 * 60 * 1000);

interface StoredLead {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  branch: string;
  preferredTime: string;
  goal: string;
  heardFrom: string;
  formType: string;
  message?: string;
}

async function persistLeadLocally(lead: StoredLead): Promise<void> {
  const candidates = [
    path.join(process.cwd(), 'leads.json'),
    path.join(os.tmpdir(), 'syro-fitness-leads.json'),
  ];

  for (const filePath of candidates) {
    try {
      let existing: StoredLead[] = [];
      try {
        const raw = await fs.readFile(filePath, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed;
        }
      } catch {
        existing = [];
      }
      existing.push(lead);
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
      return;
    } catch {
      // Fallback to tmpdir if filesystem is read-only (e.g. serverless deployment)
    }
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'local-client';

    const rateCheck = rateLimiter.check(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests. Please wait ${rateCheck.retryAfterSec} seconds or call ${SITE_CONFIG.primaryPhoneDisplay}.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Reject filled honeypot silently with generic error
    if (typeof body?.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({ ok: false, error: 'Invalid submission.' }, { status: 400 });
    }

    const parsed = freeTrialSchema.safeParse({
      ...body,
      preferredTime: body?.preferredTime || 'Evening Track & Iron (5:00 PM – 11:00 PM)',
      goal: body?.goal || 'Longevity & General Fitness',
      website: body?.website ?? '',
    });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || 'Please check the highlighted form fields.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const whatsappMessage = `Hello SYRO Innovative Fitness, I just booked a Private Club Walkthrough at ${data.branch} (${data.preferredTime}). My name is ${data.fullName} and my focus is ${data.goal}.`;
    const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, whatsappMessage);

    // Friendly 24h duplicate guard for same phone + branch
    if (data.formType !== 'contact' && duplicateGuard.isDuplicate(data.phone, data.branch)) {
      return NextResponse.json(
        {
          ok: true,
          duplicate: true,
          id: `DUP-${Date.now()}`,
          whatsappUrl,
          message: `We already have your walkthrough reserved at ${data.branch} within the last 24 hours. Message our concierge on WhatsApp if you would like to adjust your timing.`,
        },
        { status: 200 }
      );
    }

    const leadRecord: StoredLead = {
      id: `SYRO-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      fullName: data.fullName,
      phone: `+91${data.phone}`,
      email: data.email || '',
      branch: data.branch,
      preferredTime: data.preferredTime,
      goal: data.goal,
      heardFrom: data.heardFrom || '',
      formType: data.formType,
      ...(data.message ? { message: data.message } : {}),
    };

    if (data.formType !== 'contact') {
      duplicateGuard.record(data.phone, data.branch);
    }

    await persistLeadLocally(leadRecord);

    console.info('[SYRO_FITNESS_LEAD]', JSON.stringify(leadRecord));

    // Brief realistic network delay for polished feedback UX
    await new Promise((resolve) => setTimeout(resolve, 450));

    return NextResponse.json(
      {
        ok: true,
        duplicate: false,
        id: leadRecord.id,
        whatsappUrl,
        message: `Your Private Club Walkthrough at ${data.branch} is reserved. Our concierge will reach out within 2 hours during open hours.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unable to process your request right now. Please call ${SITE_CONFIG.primaryPhoneDisplay}.`,
      },
      { status: 500 }
    );
  }
}
