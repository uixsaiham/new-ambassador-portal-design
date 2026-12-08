<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Mobile UI design system

Always follow the Figma Foundations and Components guide for mobile UI. Use
`src/app/app-v3/mobile-design-tokens.json` and `mobile-design-system.css` as the
shared implementation. Regenerate `mobile-tokens.css` with
`node scripts/build-mobile-design-tokens.cjs` after changing tokens.

- English: Plus Jakarta Sans; Bangla: Noto Sans Bengali, using the paired line heights.
- Follow the named display/H1/H2/H3/body/label/caption/button/amount styles.
- Use 20px mobile side margins, 24px section gaps, 16–20px card padding,
  48px fields, 16–24px card radii, and 28px sheet radii.
- Use original BHE UNI assets. Keep the shared fixed status bar and floating
  bottom navigation; preserve the raised orange Refer control.
- Use semantic colors and outline icons. Status must include text, not color alone.
- Use one orange primary action per screen, with navy secondary actions.
- UI styling changes must not alter authentication, validation, navigation,
  required fields, ledger behavior, or other user flows unless requested.
- Keep both local mobile app copies consistent when changing shared mobile UI.
- Explicit later user instructions override the defaults above.
