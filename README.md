# Crown Tree Specialists

Next.js 16, TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger, SplitText, Flip) and Lenis.

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit

| What | File |
|---|---|
| Company name, phone, email, hours, areas, social links | `lib/site.ts` |
| Prices, FAQ, process, sample reviews | `lib/content.ts` |
| Service pages | `lib/services.ts` |
| Sample projects and their detail pages | `lib/projects.ts` |
| Photographs and alt text | `lib/photos.ts` (sources in `CREDITS.md`) |
| Colours and type | `app/globals.css` |

## Before launch

1. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL`, then a quote delivery option: Resend email, a webhook or a CRM. Until then the form saves a demo enquiry in the browser and says nothing was sent.
2. Replace the placeholder contact details, sample projects, sample reviews and demonstration prices.
3. Point the social links at real profiles.
4. Have the privacy policy and terms reviewed.
5. Add rate limiting for `/api/quote` at your host.

## The demo dashboard

`/admin` manages leads, services, projects, testimonials, pricing, settings, a CRM plan and sample analytics. It is an **interactive demonstration**: data is fictional, changes stay in one browser (`localStorage`), and there is no sign-in. It is marked `noindex`.

[docs/PRODUCTION.md](docs/PRODUCTION.md) lists what is real, what is simulated, and how to connect a database, sign-in, CRM and analytics.

| Part | Where |
|---|---|
| Storage interface to replace with an API | `lib/demo/store.ts` |
| Fictional leads and sample figures | `lib/demo/seed.ts`, `lib/demo/analytics-sample.ts` |
| CRM requests and field maps | `lib/crm/providers.ts` (shared), `lib/crm/deliver.ts` (server only) |
| Screens | `components/admin/` |

## The hero film

`hero shot.mp4` is the untouched original, which has a keyframe only every five seconds, so seeking it directly stutters. Nothing plays by itself: the opening frame is still until the visitor scrolls.
The scrub uses frames extracted from it at native resolution:

- `public/hero/d`: 1920x1080, every 2nd source frame
- `public/hero/m`: 810x1080 full-height crop, re-centred per shot, every 3rd source frame, for portrait screens

`lib/film.ts` holds shot timings, focal points and pacing. `lib/frame-sequence.ts` streams frames near the playhead and keeps only a few decoded.
Four frames are missing on purpose: the source has a white flash at frames 90 and 300. Files are cached as immutable, so put any replacement film in a new folder.

## The footer artwork

`design/mountains.svg` and `design/forest.svg` are the original vector drawings. The site uses the WebP copies in `public/footer`. If you change the drawings, export new copies under new file names, because browsers cache them for a year.

## GitHub Pages

Every push to `main` publishes the site through `.github/workflows/pages.yml`. That copy is static, so the quote form cannot deliver enquiries: it saves them in the visitor's own browser for the demo dashboard, and says so. For a working form, run the normal build (`npm run build`, `npm run start`) on a host that runs Node and fill in `.env.example`.
