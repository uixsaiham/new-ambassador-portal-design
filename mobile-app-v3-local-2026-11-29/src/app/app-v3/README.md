# App v3 · 2027 local prototype

Open `http://localhost:3000/app-v3` to start at Splash. The workspace includes all 32 mobile frames and the three desktop admin frames on the Figma page. Use the screen browser to inspect any state, or click through the app.

- Sample sign-in: `nusrat.jahan@du.ac.bd` or `01712345678`, password `DemoPass123`. Face ID is an optional simulated unlock for returning sessions.
- Email signup mirrors the portal: email + contact number → six-digit email code → full name, password (8+ characters), optional counsellor and required Rewards Terms / Privacy Policy consent. Mobile numbers are **not verified** and no SMS code is requested.
- Email code: `123456`, valid for 10 minutes, five incorrect attempts, 60-second resend cooldown. Verification proof lives only in memory and cannot survive reloads. Signup and password reset use separate code purposes.
- Google signup uses an explicitly labeled local identity preview; it collects a contact number and required policy consent, skips SMS and password creation, and enters Home. Email and Google services are not contacted.
- Sign-in accepts email or mobile plus password. Forgot password verifies the registered email, requires a new 8+ character password and confirmation, then signs in automatically. New passwords are salted hashes; plaintext passwords, codes, temporary Google identities and verification proofs are not persisted.
- Signup, sign-in, password reset, profile editing, referrals, filters, notifications, and settings work locally and persist across reloads. Passwords are stored as salted hashes; OTPs are not persisted.
- Home and Wallet reflect local balances. Verification credits once; payout requests hold funds and cancellation restores them. Review outcomes update the local ledger.
- Documents can be selected locally, or supplied with **Use sample document**. Selected files can be previewed, downloaded, replaced, or removed. File bytes stay in the current session and are not uploaded anywhere.
- Advisor and finance outcomes are available beside the review screens, including admin handoffs.
- Payments, SMS, biometric authentication, advisor messages, and account creation are simulated. Clipboard and QR generation work locally. WhatsApp opens a composer; it does not send automatically. Support and reminder requests are saved locally.
- Existing sample data is preserved from Figma. Language settings translate core interface labels; university names and some sample content remain in English. Campaign selection updates the detail screen, link, QR, and editable bilingual share message.

## Editing

`MobileAuth.tsx` renders the live portal-aligned authentication screens; `auth-model.ts` owns code limits and identity normalization. The original imported access frames remain as Figma references. `workspace.tsx` owns navigation, validation, uploads, and local state. `flow.ts` defines journeys; `flow-runtime.tsx` supplies controlled fields. Individual imported screens live in `screens/`. Home, Referrals, and Wallet reuse the existing mobile-preview components. Downloaded icons and photos live in `public/app/v3/assets/`.

Run `npm run test:app-v3` from the frontend directory for rendering, assets, control coverage, and DOM interaction tests covering signup, profile changes, referral submission, verification, payouts, uploads, sharing, password reset, and persistence.

## Mobile visual system

Follow the Figma Foundations and Components guide. `mobile-design-tokens.json`
is the typography, semantic color, spacing, and radius source. Run
`node scripts/build-mobile-design-tokens.cjs` to regenerate `mobile-tokens.css`.
`mobile-design-system.css` applies it only inside `.mobile-ui`, leaving desktop
admin screens and landing-page layouts separate. Imported mobile text nodes use
`data-ui-type`; actions use `data-ui-button`; reusable panels use
`data-ui-surface`. Bangla uses the paired Noto Sans Bengali line heights, and
Taka glyphs use Noto Sans Bengali in either language. Keep navigation, validation,
and account/ledger behavior unchanged when updating visual styles.
