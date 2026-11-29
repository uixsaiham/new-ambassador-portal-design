# App v3 · 2027 local prototype

Open `http://localhost:3000/app-v3` to start at Splash. The workspace includes all 32 mobile frames and the three desktop admin frames on the Figma page. Use the screen browser to inspect any state, or click through the app.

- Demo OTP: `482712`; sample password: `DemoPass123`. Face ID unlocks after a simulated scan.
- Signup, sign-in, password reset, profile editing, referrals, filters, notifications, and settings work locally and persist across reloads. Passwords are stored as salted hashes; OTPs are not persisted.
- Home and Wallet reflect local balances. Verification credits once; payout requests hold funds and cancellation restores them. Review outcomes update the local ledger.
- Documents can be selected locally, or supplied with **Use sample document**. Selected files can be previewed, downloaded, replaced, or removed. File bytes stay in the current session and are not uploaded anywhere.
- Advisor and finance outcomes are available beside the review screens, including admin handoffs.
- Payments, SMS, biometric authentication, advisor messages, and account creation are simulated. Clipboard and QR generation work locally. WhatsApp opens a composer; it does not send automatically. Support and reminder requests are saved locally.
- Existing sample data is preserved from Figma. Language settings translate core interface labels; university names and some sample content remain in English. Campaign selection updates the detail screen, link, QR, and editable bilingual share message.

## Editing

`workspace.tsx` owns navigation, validation, uploads, and local state. `flow.ts` defines journeys; `flow-runtime.tsx` supplies controlled fields. Individual imported screens live in `screens/`. Home, Referrals, and Wallet reuse the existing mobile-preview components. Downloaded icons and photos live in `public/app/v3/assets/`.

Run `npm run test:app-v3` from the frontend directory for rendering, assets, control coverage, and DOM interaction tests covering signup, profile changes, referral submission, verification, payouts, uploads, sharing, password reset, and persistence.
