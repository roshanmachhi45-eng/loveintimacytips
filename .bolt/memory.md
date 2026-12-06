# Project memory

## Product intent & audience

- Product is **Loveons**, a viral love/relationship entertainment web app (Vite + React) with shareable result tools:
  - **Love Calculator / Lover Astro Card** — computes a personalized compatibility result for two people.
  - **Cosmic Tarot** — tarot reading with a card fan + reading text.
  - **Love Magic Eye** — stereogram-style magic eye experience.
- Core growth loop: users generate a result, then share a branded, personalized OG image + link to social platforms (WhatsApp, X, Pinterest, Telegram, Facebook). Sharing IS the product surface — social preview quality is a first-class feature.
- Audience: consumers on mobile sharing to social; personalization (names, avatars, scores) is essential to the share cards.

## Brand personality & voice

- Cosmic/romantic theme: "Written in the Stars"-style tier labels, celestial/dark cosmic palettes.
- Playful, warm, mystical tone in result copy.

## Visual design & UX direction

- **Share/OG cards: portrait 1080×1920 (9:16)**, branded with the **real Loveons logo image** (never the "L" placeholder badge).
- Card design language per tool:
  - Love Calculator: both people's avatars, gradient progress ring with score + tier label.
  - Cosmic Tarot: card fan stacked vertically above the reading text (portrait layout).
  - Lover Astro Card: the **website result card is the single source of truth** for its share image — cosmic background, star field, orbit rings, planet + gemstone illustrations, "The Universe of [Name]" glowing heading, planet/gemstone info boxes, "A Message for Your Heart" box, disclaimer footer, logo.
- Mobile-first homepage redesign already shipped.
- Lucide icons; Tailwind classes; JSX. Avoid extra UI/icon/theme packages (see `.bolt/prompt`).

## Decisions, constraints & rationale

- Framework: Vite + React, Tailwind, lucide-react.
- Original 5-task plan (image delivery, network fixes, mobile homepage, share card redesign) — complete.
- **Lover Astro Card share fix (this session):** old "Cosmic Aura Chart" OG template (stereogram panel, hardcoded "Jane's Aura") removed. OG handler (`magic-eye-og.ts`) now renders the actual result card design using the visitor's real result data (planet, gemstone, colors, heart message) passed through the share URL — no hardcoded names/content. `LoverPowerCard` and `ViralShareCard` share functions pass full result data; Pinterest `media` and all platform previews use the personalized portrait image; `/share/magic-eye` route returns it.
- **Protection rule honored:** Love Calculator and Cosmic Tarot untouched; website result card design unchanged; download + native share preserved.
- Shared links point at the tool page, never the homepage.
- Production build passes; typechecking clean on changed files (pre-existing unrelated type warnings remain — do not "fix" unprompted).
- Social platforms cache old OG previews ~1–2 days; noted to user after deploy.

## Open questions & assumptions

- Share image visual parity not yet visually verified in a real browser — user must confirm after deploy by generating a card and tapping each share button.
- Whether Magic Eye results should have a dedicated tool page (currently redirects to Lover Astro Card) — possibly intentional, possibly pending.
- Deployment target is Vercel (assumed). Real Loveons logo asset assumed available.