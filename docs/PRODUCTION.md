# Taking the demo live

The public website is production-quality code. The dashboard, leads, CRM screen and analytics are an **interactive demonstration**: they run in the visitor's browser and store data with `localStorage`. Nobody else can see it, it is not backed up, and there is no sign-in. Do not enter real customer details.

## What is real and what is simulated

| Area | In this repository | Needed for a real business |
| --- | --- | --- |
| Quote form | Validates, resizes photos, saves in this browser. `POST /api/quote` is a working server route | Host on a Node server and configure one delivery method |
| Email / webhook delivery | Implemented in `app/api/quote/route.api.ts`, off until configured | Resend account, or a webhook address |
| CRM delivery of new enquiries | Implemented in `lib/crm/deliver.ts`, off until configured. The custom provider was tested against a local mock. HubSpot, Zoho and GoHighLevel follow their published APIs but **have not been tested with real accounts** | Credentials, custom fields created in the CRM, a test in a sandbox account |
| CRM screen in the dashboard | Saves a plan in the browser. Connection tests are simulated | An API that stores this configuration on the server and runs real tests |
| Status, note and photo sync, two-way sync, webhook events and retries | Settings only, nothing runs | A server-side job queue |
| Dashboard edits (prices, projects, contact details) | Shown on the public pages in the same browser only | Database, plus rebuilding or revalidating pages after an edit |
| Analytics charts | Invented sample figures | GA4 and Search Console, read through their APIs from a server |
| Sign-in | None | Required before any real data is stored |

GitHub Pages serves files only. It cannot run `/api/quote`, keep a secret, or protect `/admin`. Use a host that runs Node (Vercel, Netlify, a VPS) for the live version.

## 1. Deliver enquiries

Set environment variables on the server (see `.env.example`). Never prefix a secret with `NEXT_PUBLIC_`: that publishes it.

- Email: `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL`
- Webhook: `QUOTE_WEBHOOK_URL`
- CRM: `CRM_PROVIDER` (`hubspot`, `zoho`, `gohighlevel` or `custom`) and that provider's keys. `CRM_FIELD_MAP` takes a JSON object if your field names differ.

Create the custom fields first (service, tree height, property type and so on). Zoho access tokens last one hour, so a live site also needs a small job that uses a refresh token.

Photos go with email and webhook delivery, not to the CRM. Before launch add shared rate limiting (the route's limiter is per process), malware scanning for uploads, and private file storage with expiring links.

## 2. Replace browser storage with a database

All dashboard screens talk to one interface, `Backend` in `lib/demo/store.ts`: `load`, `put`, `remove`, `set`, `reset`, `watch`. Write a second implementation that calls your API and assign it to `backend`. The screens do not change. Record types are in `lib/demo/types.ts`, one table for each. Store uploads in object storage, not in the database.

The public pages read `lib/content.ts`, `lib/services.ts` and `lib/projects.ts` at build time. Load those from the database on the server so visitors and search engines get edits in the HTML, then remove `lib/demo/live.tsx`.

## 3. Protect the dashboard

- Real authentication with multi-factor sign-in, checked on the server for every page and every API call
- Roles, for example owner and office staff
- An audit log, daily backups, and a retention period for enquiries
- UK GDPR: a lawful basis, a privacy notice with the real controller's details, processor agreements, and a way to delete someone's data

## 4. Measurement and search

- `NEXT_PUBLIC_GA_ID` loads GA4 after consent. Events: `quote_start`, `quote_step`, `quote_submit`. They never contain personal details.
- `NEXT_PUBLIC_GSC_VERIFICATION` adds the Search Console tag. Submit `/sitemap.xml`.
- Set `NEXT_PUBLIC_SITE_URL` to the real domain.

## 5. Content to replace

Phone, email, social links, prices, projects, testimonials, team roles, and the credentials marked "To be supplied" on the About page. Use only genuine reviews and documents you can show.
