# Vicky's Gym & Fitness Centre — Official Web Demo

Production-grade, mobile-first Next.js 15 App Router website built for **Vicky's Gym & Fitness Centre** (Proprietor: **Vivek Bapu Kadam** · Registered Trademark App ID `4116149`, Class 41, valid through March 2029), serving **Dahisar East (Kokanipada, C.S. Road, Maratha Colony), Dahisar West, and Malad East** in northern Mumbai.

---

## Key Features Implemented

- **22+ Pre-Renderable Routes**: Flagship Homepage (`/`), `/pricing`, `/trainers`, `/gallery`, `/free-trial`, `/transformations`, `/about`, `/faq`, `/contact`, `/locations` + 3 unique branch landing pages (`/locations/dahisar-east-kokanipada`, `/locations/dahisar-east-cs-road`, `/locations/malad-east`), `/blog` + 3 full-length local SEO guides, `/privacy` (DPDP Act 2023 aligned), `/terms`, `/disclaimer`, custom `/404`, `/sitemap.xml`, and `/robots.txt`.
- **End-to-End Lead Capture**: Full `/free-trial` booking form, compact Quick-Book Modal, and `/contact` enquiry form powered by `react-hook-form` + `zod`, submitting to `POST /api/lead` with Indian 10-digit phone normalization, honeypot spam protection, IP rate limiting, 24-hour duplicate booking detection, local JSON persistence (`leads.json`), and instant pre-filled `wa.me` WhatsApp confirmation links.
- **Architectural Dark-Obsidian Design System**: `Manrope` display + `Plus Jakarta Sans` body + `JetBrains Mono` tabular numerals, with a footer **Demo Accent Switcher** (`Volt Lime #CCFF00` / `Neon Cyan #00F0FF` / `Ember Orange #FF5C00`) for live client tablet presentations.
- **Motion & Accessibility**: `motion/react` scroll reveals & animated stat counters, Lenis smooth scrolling (automatically disabled under `prefers-reduced-motion: reduce`), keyboard-operable Lightbox, accessible FAQ accordions, interactive Before/After comparison slider, skip link, and visible WCAG 2.2 AA focus rings.
- **Consent & Compliance**: Downloadable DPDP-aligned photo release form at `public/forms/photo-consent-template.pdf`, clear illustrative demo disclaimers on transformation placeholders, and zero unverified claims.

---

## Tech Stack (100% Free / Open Source)

- **Framework**: Next.js 15.4 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Validation & Forms**: React Hook Form + Zod (`@hookform/resolvers`)
- **Motion & Scroll**: Motion (`motion/react`) + Lenis
- **Icons**: Lucide React

---

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (port 3000)
npm run dev

# 3. Run pure-logic unit tests
npx --yes tsx --test lib/validations.test.ts lib/seo.test.ts lib/config.test.ts

# 4. Lint & Typecheck
npm run lint
npx tsc --noEmit

# 5. Production build
npm run build
```

---

## Environment Variables

Copy `.env.example` to `.env.local` if you want to connect live analytics or webhooks (none are required to run the demo locally):

- `NEXT_PUBLIC_SITE_URL` — Canonical URL (`https://www.vickysgym.in`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Branch WhatsApp number in E.164 digits (`919833487070`)
- `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GTM_ID` — Optional GA4 / Tag Manager IDs
- `RESEND_API_KEY` — Optional email alert integration for `/api/lead`
- `SHEETS_WEBHOOK_URL` — Optional Google Sheets / CRM webhook

---

## Where to Edit Content (Single Source of Truth)

- **Brand info, pricing, trainers, gallery, testimonials, FAQs**: `lib/config/site.ts`
- **Branch addresses, timings, directions, and Schema.org geo data**: `lib/config/location-data.ts`
- **Blog articles & local SEO guides**: `lib/config/blog-data.ts`
- **Form validation & branch dropdown options**: `lib/validations.ts`

---

## Placeholder & Consent Notes (Before Going Live)

1. **Images & Walkthrough Video**: Hero video (`/public/assets/aistudio/gemini_generated_video_b6f151c6_26662937.mp4`) and 6 architectural gym photography assets (`/public/images/*.jpg`) are local demo visuals. Replace them with real on-site branch photos after the owner signs off.
2. **Member Transformations & Trainer Roster**: Clearly labelled in the UI as illustrative demo placeholders (`Rahul K.`, `Priya M.`, `Siddharth P.`, and sample coach profiles). Collect signed `public/forms/photo-consent-template.pdf` releases before publishing real member photography.
3. **Owner Verification Checklist**: Confirm final branch phone numbers, confirm whether Borivali East has a physical branch before adding a 4th location page, and swap `/api/lead` persistence from local `leads.json` to Resend + Google Sheets webhook. See `docs/BUILD_NOTES.md` for the full go-live checklist and Phase 2 Sanity CMS roadmap.
