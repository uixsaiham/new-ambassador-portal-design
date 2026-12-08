# Mobile App v3 — local saved copy

Saved on 29 November 2026 with all current mobile app screens, assets, interactions, tests, and supporting frontend code. The original project is unchanged.

## Run this copy

```sh
npm ci
npm run dev -- --port 3001
```

Open http://localhost:3001/app-v3 to start at Splash.

- App screens and flow code: `src/app/app-v3/`
- Shared mobile screens: `src/components/landing/mobile-preview/`
- App assets: `public/app/v3/`
- Verify interactions: `npm run test:app-v3`
- Demo OTP: `482712`; sample password: `DemoPass123`.

This copy includes the supporting frontend so it can run independently. Dependencies, build caches, and private environment files are excluded. Install dependencies with `npm ci`. Real SMS, biometrics, and payments remain simulated. Browser-local user data is separate from this source snapshot; uploaded file bytes stay in their original browser session.

`SNAPSHOT-MANIFEST.json` records checksums of all copied source files.
