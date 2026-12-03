# Tactile portfolio — refined implementation brief

## Goal

Build an aesthetically distinctive, scroll-animated portfolio for Eswaramoorthy, a frontend and mobile developer based in India. Use the supplied stretchable-face concept as the opening interaction, not as a fictional identity or a one-screen replacement for the portfolio.

The page should communicate two things immediately: thoughtful frontend/mobile craft and a playful approach to interaction. Keep real work, contact information, and navigation usable independently of the mascot.

## Visual system

- Cool fog `#E8EBF1`, ink `#12141B`, cobalt `#2F4BF0`, mustard `#F2B31B`, and soft white `#F6F7FA`.
- A complete dark palette, remembered locally, with the same cobalt and mustard identity.
- Satoshi for the oversized greeting and primary headings, Inter for reading and controls, Instrument Serif for restrained handwritten/italic accents.
- Desktop: a fitted, single-line “HEY, I’M ESWAR.” with a mustard marker behind the name. The character’s hair overlaps the headline; bio and interaction feedback flank the character.
- Mobile: two-line greeting, character, then readable bio and compact interaction feedback. Never rely on hover.

## Character direction

Use the provided character assets as a stylized mascot. The approved local approximation is inspired by the supplied photograph: dark hair, warmer medium-brown skin, light jaw stubble, and navy clothing. Keep the original mouth expressions unobstructed; do not add a painted moustache. Do not claim a photorealistic likeness or a tailored suit. Do not upload or embed the reference photograph.

Keep every expression at 1024 × 1024, registered to the same coordinate space. Apply styling consistently to all fourteen expressions; a neutral-only replacement is not acceptable. Any future replacement portrait needs landmarks remeasured.

## Interaction contract

- Raw WebGL2 with a 128 × 128 UV grid, four simultaneous grabs, Gaussian falloff 0.072, spring stiffness 260, damping 11, three integration substeps, and a 90 ms expression crossfade.
- Hair/ears, cheeks, and chin produce distinct reactions. A tap startles; releasing a pull springs back and selects a new expression.
- Prolonged stretching flushes the skin, decreases a visibly labeled patience meter, and produces a dizzy expression at low patience.
- Idle eyes follow the pointer; hovering the nose crosses the eyes. Return to neutral behavior five seconds after release.
- Pointer hit testing uses the base texture’s alpha. Empty corners must remain scrollable; nearby copy and links remain clickable.
- Touch supports multiple pulls without globally disabling scrolling.
- Include a keyboard-operated surprise control, reduced-motion behavior, a static no-WebGL fallback, missing-expression fallbacks, and resource cleanup.

## Scroll story

1. The playful introduction.
2. A quiet React / React Native / Flutter / JavaScript / Node.js toolkit strip.
3. Three large alternating project scenes, with scroll-linked device composition rather than repetitive fade-up cards.
4. A personal introduction and concise frontend/mobile/backend capabilities.
5. A cobalt contact finish with working email and copy feedback, followed by real social links.

Keep scrolling native. Do not trap the wheel, force snap points, hide substantive content awaiting animation, or add continuous decorative motion. Reduced-motion preferences remove parallax and spring overshoot.

## Content integrity

Feature the verified iCube, React Native authentication/list sample, and React camera repositories. Do not invent clients, years of experience, testimonials, press coverage, metrics, or shipped-product claims. Label all original UI illustrations as illustrations, not screenshots.

Do not include a newsletter that pretends to subscribe users without a backend. Use actual email contact instead. Update the README to explain the portfolio, real project links, local setup, verification, and GitHub Pages deployment.

## Delivery and verification

- React 19, TypeScript, Vite 6, Tailwind 4; no graphics or animation libraries.
- Use patched build tooling, a committed lockfile, and local face images rather than asset hotlinks.
- Build a static `dist/` for GitHub Pages. CI type-checks, builds, then runs Playwright against the production preview. Deploy that same tested artifact only after a `main` run succeeds.
- Playwright must exercise distinct grab zones, deformation and settling, tap, real two-finger touch, four-pointer limits, patience/dizzy, idle eyes, dark persistence, filters, copy success/failure, keyboard navigation, reduced motion, WebGL/image fallbacks, and responsive overflow.
- Review desktop/tablet/mobile and light/dark screenshots before opening the PR. Do not merge or deploy without authorization.
