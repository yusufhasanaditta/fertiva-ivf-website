# Fertiva IVF — Website

Patient website for Fertiva IVF Centre (House-2, Green Galleria, 12th Floor, Road-12, Mirpur Rd, Dhaka 1216).
Bilingual (English `/en`, Bangla `/bn`), built with Next.js 16, Tailwind CSS 4, Motion and React Three Fiber.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Where to edit things

| What | File |
|---|---|
| Phone, WhatsApp, email, social links, opening year, construction stage | `src/lib/site.ts` |
| All English text (pages, treatments, FAQ, articles, team) | `src/content/en.ts` |
| All Bangla text (same structure — TypeScript flags anything missing) | `src/content/bn.ts` |
| Colours, fonts, buttons | `src/app/globals.css` |
| Facility photos | `public/images/facility/*.webp` (file names match `img` keys in content) |
| Logo | `public/brand/` |
| 3D hero scene | `src/components/three/EmbryoScene.tsx` |

**Construction progress:** change `currentStage` in `src/lib/site.ts` (0 = Site & lab design … 6 = First patients).

## Booking form email

Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`, `BOOKING_TO_EMAIL` and `BOOKING_FROM_EMAIL`.
Without them, submissions are only printed to the server log.
The form has validation, a spam honeypot and a simple rate limit (5 per 10 minutes per IP).

## Before launch — replace placeholders

- [ ] Real phone / WhatsApp number and email in `src/lib/site.ts`
- [ ] Facebook / Instagram / YouTube links (`site.social`) — buttons appear automatically
- [ ] Exact map coordinates (`site.geo`) for the Google rich result
- [ ] Doctor names, photos and qualifications on the Team page (currently "Joining soon")
- [ ] Higher-resolution original renders to replace the brochure extracts
- [ ] Bangla text review by a native speaker / clinician
- [ ] Final privacy policy

## Deploy

Push to GitHub and import into [Vercel](https://vercel.com). Add the environment variables above, then connect your domain.
