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
| Prices, FAQ, process, sample projects and reviews | `lib/content.ts` |
| Service pages | `lib/services.ts` |
| Photographs and alt text | `lib/photos.ts` (sources in `CREDITS.md`) |
| Colours and type | `app/globals.css` |

## Before launch

1. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL`, then **one** quote delivery option: Resend email or a webhook. Until then the form tells visitors nothing was sent.
2. Replace the placeholder contact details, sample projects, sample reviews and demonstration prices.
3. Point the social links at real profiles.
4. Have the privacy policy and terms reviewed.
5. Add rate limiting for `/api/quote` at your host.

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

Every push to `main` publishes the site through `.github/workflows/pages.yml`. That copy is static, so the quote form cannot deliver enquiries and tells visitors so. For a working form, run the normal build (`npm run build`, `npm run start`) on a host that runs Node and fill in `.env.example`.
