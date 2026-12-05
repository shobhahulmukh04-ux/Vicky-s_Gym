# Build Notes & Agency Handoff Checklist

## Libraries & Rationale

- `next@15.4.9` + `react@19.2.1`: App Router with static-friendly server components, native `next/image` AVIF/WebP optimization, `next/font/google`, and built-in `sitemap.ts`/`robots.ts`.
- `tailwindcss@4.1.11`: Utility-first dark-obsidian design system with CSS custom property tokens for instant runtime accent preview (`volt` / `cyan` / `ember`).
- `motion@12.23.24` (`motion/react`): GPU-composited scroll progress, viewport reveals, parallax hero backdrop, and reduced-motion compliance without shipping heavy animation runtimes.
- `lenis`: Silky desktop wheel smoothing, automatically skipped when `prefers-reduced-motion: reduce` is active.
- `react-hook-form` + `zod` + `@hookform/resolvers`: Zero-boilerplate client and server validation with Indian mobile normalization (`+91`, `0`, spaces/dashes).
- `lucide-react`: Crisp stroke icons across navigation, branch cards, and conversion actions.

## Known Demo Limitations

- **Lead Persistence**: `POST /api/lead` appends leads to local `leads.json` (falling back to OS temp storage on read-only serverless platforms) and logs sanitized payloads to stdout. Connect `RESEND_API_KEY` and/or `SHEETS_WEBHOOK_URL` in production.
- **Rate Limiter & Duplicate Guard**: Implemented in-memory for zero-dependency demo reliability. For multi-instance production hosting, back these with Upstash Redis or Vercel KV.
- **Placeholder Media & Coach Roster**: Six custom architectural gym visuals in `/public/images/` and sample trainer/transformation entries are clearly labelled for client preview.

## Agency Go-Live Swap Checklist (With Proprietor Vivek Bapu Kadam)

1. Confirm primary reception phone numbers (`+91 98334 87070` / `+91 95945 67070`) and WhatsApp Business routing per branch.
2. Conduct a 2-hour on-site branch photo shoot (Kokanipada, C.S. Road, Maratha Colony, Dahisar West, Malad East) and replace `/public/images/*.jpg`.
3. Collect signed copies of `public/forms/photo-consent-template.pdf` from any featured member or trainer.
4. Confirm whether Dahisar West should get its own dedicated `/locations/dahisar-west` route (commented instructions included in `lib/config/location-data.ts`) and verify Borivali East status.
5. Connect `https://www.vickysgym.in` DNS, Vercel project, Google Search Console, Google Business Profile links, and GA4 measurement ID.

## Phase 2 Roadmap (Optional CMS Upgrade)

All content modules (`lib/config/site.ts`, `lib/config/location-data.ts`, `lib/config/blog-data.ts`) are strictly typed interfaces so they can be swapped cleanly to Sanity.io (free tier) or MDX with zero UI component rewrites.
