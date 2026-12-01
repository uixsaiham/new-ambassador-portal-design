# Referral page UI — HTML + Tailwind CSS

The public BHE Uni callback enquiry page, built with plain HTML, Tailwind CSS and vanilla JavaScript. No React, Next.js, TypeScript or framework runtime is needed for this folder.

## Files

- `index.html` — the page and responsive Tailwind utility classes.
- `styles.css` — Tailwind input, brand colors, fields and celebration animation.
- `tailwind.css` — compiled stylesheet, ready to serve with the HTML.
- `app.js` — referral lookup, form validation/submission and success confetti.
- `config.js` — public API and portal URLs; no secrets.
- `assets/` — original BHE Uni logo, favicon and locally hosted Plus Jakarta Sans.

## Preview

Run `npm install` if dependencies are missing, then `npm run dev`. Open **http://localhost:3002/r/NUSR957**. The workspace currently reuses the portal's installed packages through an ignored node_modules symlink.

Any `/r/CODE` path resolves that code through the existing API. A static host should rewrite `/r/*` to `/index.html`; alternatively open `/index.html?code=NUSR957`. The preview server handles these routes. Configure `apiUrl`, `portalUrl` and `defaultReferralCode` in `config.js`. API CORS must allow the page's host.

The existing Next.js referral routes on ports 3000 and 3001 are separate integrations and remain available. Only this standalone folder has been converted to HTML.

## Form behavior

Name, email, Bangladeshi mobile number and contact consent are required. Last education qualification, interested country and study interest are optional. Numbers are formatted beside a fixed +880 prefix. The ambassador and counsellor come from the referral code. Success appears only after the real API accepts the enquiry. The form has loading, invalid-link, error and retry states, blocks pending duplicate submissions, and keeps the agreed success confetti (with reduced-motion support). Personal details are not stored in the browser.

## Build and checks

`npm run build` regenerates `tailwind.css` after changing utility classes or styles. `npm test` runs simulated-DOM interaction tests with mocked API calls; tests never send a real enquiry.

For hosting, upload `index.html`, `tailwind.css`, `app.js`, `config.js` and `assets/`. No Node server is required on the deployed host.

Below 1024px, the page shows only the enquiry form (or its loading, error and success states). The introduction, invitation and footer are desktop-only.
