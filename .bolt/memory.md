# Project memory

## Product intent & audience

- Product is **Loveons**, a viral love/relationship entertainment web app (Vite + React) with shareable result tools:
  - **Love Calculator / Lover Astro Card** — computes a personalized compatibility result for two people.
  - **Cosmic Tarot** — tarot reading with a card fan + reading text.
  - **Love Magic Eye** — stereogram-style magic eye experience.
- Core growth loop: users generate a result, then share a branded, personalized OG image + link to social platforms (WhatsApp, X, Pinterest). Sharing IS the product surface — social preview quality is a first-class feature.
- Audience: consumers on mobile sharing to social; personalization (names, avatars, scores) is essential to the share cards.

## Brand personality & voice

- Cosmic/romantic theme: "Written in the Stars"-style tier labels, celestial/dark cosmic palettes.
- Playful, warm, mystical tone in result copy.

## Visual design & UX direction

- **Share/OG cards: portrait 1080×1920 (9:16)**, branded with the **real Loveons logo image** (never the "L" placeholder badge).
- Card design language per tool:
  - Love Calculator: both people's avatars, gradient progress ring with score + tier label.
  - Cosmic Tarot: card fan stacked vertically above the reading text (portrait layout).
  - Magic Eye: dark cosmic design with stylized stereogram panel.
- Mobile-first homepage redesign already shipped.
- Lucide icons; Tailwind classes; JSX. Avoid extra UI/icon/theme packages (see `.bolt/prompt`).

## Decisions, constraints & rationale

- Framework: Vite + React, Tailwind, lucide-react.
- **Original 5-task plan — all five now complete:**
  1. Image delivery — done (pre-existing).
  2. Network dependency fixes — done (pre-existing).
  3. Mobile homepage redesign — done (pre-existing).
  4. Sharing card redesign — completed this session: three portrait 1080×1920 OG images with real logo; updated all three share handlers (OG meta dims); added missing `/share/magic-eye` share route; Magic Eye shares redirect to the Lover Astro Card tool with the person's name in URL; Astro Card share links point at the tool page with personalized share URL + Pinterest image added; `ViralShareCard` uses the personalized share route.
- Shared links point at the tool page, never the homepage.
- Production build passes; typechecking clean on changed files (pre-existing unrelated type warnings remain — do not "fix" unprompted).
- Social platforms cache old OG previews ~1–2 days; noted to user after deploy.

## Open questions & assumptions

- Real Loveons logo asset assumed available in project (used in place of placeholder).
- Deployment target is Vercel (assumed).
- Whether Magic Eye results should also have a dedicated tool page (currently redirects to Lover Astro Card) — possibly intentional, possibly pending.