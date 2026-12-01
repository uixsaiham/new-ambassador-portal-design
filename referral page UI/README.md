# Referral page UI

A separate Next.js project for the public BHE Uni referral invitation and enquiry page. The design matches the portal and landing page: Plus Jakarta Sans, light surfaces, navy text, brand orange (#EA6D28), 48px fields, rounded 56px main actions, and shared arrow/chevron shapes.

Run `npm install` if dependencies are missing, then `npm run dev`. Open http://localhost:3002/r/NUSR814. The local workspace currently reuses the portal's installed dependencies through a node_modules symlink; this is ignored by Git.

The existing /r/[code] routes in both app folders use the same redesigned component files, so copied links on ports 3000 and 3001 also show the new UI. The canonical redesign source is src/components/referral-page-ui in this folder.

Configuration: NEXT_PUBLIC_API_URL is the existing FastAPI service; NEXT_PUBLIC_PORTAL_URL points to the portal for home, sign-in and policy links; NEXT_PUBLIC_SITE_URL supplies absolute sharing metadata. The standalone preview uses ports 8000, 3001 and 3002 respectively. Add localhost:3002 and 127.0.0.1:3002 to the backend's CORS_ORIGINS for this preview.

This is a short callback enquiry for Bangladeshi students, not an application. It asks for name, email, mobile/WhatsApp number, optional study interest, last education qualification, interested country and contact consent. Phone numbers are validated and normalized to +880. Counsellor attribution comes from the ambassador's invitation without adding another question. Academic details, documents, passport information and budgets are discussed with the advisor later. The backend remains compatible with older UK and Bangladesh questionnaire payloads. Success appears only after the API accepts the callback enquiry.

Run `npm test` for form interaction checks and `npx tsc --noEmit` for type checking.
