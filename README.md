# Eswaramoorthy S — Senior Full Stack Engineer

Thoughtful interfaces. A little room to play.

[Visit the portfolio](https://eswaramoorthys.github.io/) · [GitHub](https://github.com/EswaramoorthyS) · [LinkedIn](https://www.linkedin.com/in/eswaramoorthy-s-full-stack-developer/) · [Email](mailto:smeswaramoorthy@gmail.com)

![Portfolio preview](docs/portfolio-preview.png)

## About

I’m Eswaramoorthy S, a **Senior Full Stack Engineer at Optum Global Solutions**, based in **Bangalore, India**. I bring **6+ years of full-stack development experience** across healthcare, payments, financial services, and cross-platform products.

My current work includes React Native pharmacy order-management features for Optum Rx, accessibility testing with VoiceOver and TalkBack, and CI/CD troubleshooting. Previous roles span technical leadership, mobile/web chatbot solutions, payment workflows, banking apps, and full-stack delivery.

This repository contains my personal portfolio: a playful, scroll-animated site with a stretchable WebGL mascot, selected projects, and a straightforward way to get in touch.

## What’s inside

- **A tactile introduction:** grab the character’s hair, cheeks, or chin to get different reactions. Let go for a springy return and a new expression.
- **Four-point interaction:** mouse, pen, and multi-touch support with alpha-based hit testing, so transparent corners don’t trap scrolling.
- **Expressive details:** cursor-following eyes, a nose-hover reaction, tap jiggle, gradual blush, and a patience meter.
- **Professional contributions:** Optum Rx, Sentara Healthcare, and Keppel Electric, presented with accurate contribution context and labeled conceptual illustrations.
- **Animated career timeline:** seven roles, from freelance development to Optum, with a sticky desktop introduction and an active marker/detail accent as each role comes into view. Native scrolling and reduced-motion alternatives are preserved.
- **Skills & background:** grouped capabilities, education, Tamil/English fluency, and GitHub/LeetCode/HackerRank profiles.
- **Independent work:** smaller GitHub experiments, separated from employer/client work, with web/mobile filters.
- **Light and dark modes:** a locally remembered preference, plus system-theme defaults.
- **Accessible alternatives:** keyboard surprise button, reduced-motion support, visible focus, static WebGL fallback, and no-JavaScript contact/project links.
- **Tested deployment:** GitHub Actions builds the app, runs Playwright against the production output, and publishes that tested artifact to GitHub Pages.

The character is a **stylized local approximation**, not an exact portrait. All fourteen expressions use consistent dark hair, warm skin, light jaw stubble, and navy clothing, with natural, unobstructed mouth expressions. No reference photograph is uploaded to a generation service or included in the website.

## Professional contributions

These are contributions through employer/client teams, **not independently owned products**. The current role is Senior Full Stack Engineer at Optum Global Solutions, **Mar 2026 — Present**.

| Contribution | Context | Focus |
| --- | --- | --- |
| Optum Rx | Optum Global Solutions · Mar 2026 — Present | React Native pharmacy order management, VoiceOver/TalkBack accessibility, CI/CD troubleshooting |
| Sentara Healthcare | Infinite Computer Solutions · Sep 2024 — Aug 2025 | React Native/React healthcare journeys and Azure Health Bot assistance |
| Keppel Electric | Lancesoft, assigned to SoftwareONE · Jun 2023 — Aug 2024 | Mobile/web bill payments, transaction workflows, and delivery support |

Four expandable contributions cover **Kotak Mahindra Bank, Virtual Trading, Review IT, and RapidEvCharge**. The seven-role career timeline keeps employer dates separate from project periods and identifies SoftwareONE as a client assignment, not a separate employer.

## Skills & background

- **Grouped skills:** Mobile, Frontend, Backend & data, Delivery & quality, and Conversational interfaces.
- **Education:** Computer Science and Engineering at Angel College of Engineering and Technology (Anna University), Jun 2015 — May 2019; SSLC/HSC at Shanthi Nikethan Higher Secondary School, Jun 2012 — May 2015.
- **Languages:** Tamil (native) and English (professional).
- **Coding profiles:** [GitHub](https://github.com/EswaramoorthyS), [LeetCode](https://leetcode.com/u/EswararamoorthyS/), and [HackerRank](https://www.hackerrank.com/profile/smeswaramoorthy).

## Independent work & experiments

Personal repositories live separately from professional contributions, with **All work / Web / Mobile** filters (three total, two web, one mobile).

| Project | Focus | Source |
| --- | --- | --- |
| iCube | Component-based React website using Material UI | [Repository](https://github.com/EswaramoorthyS/icube) |
| A native first impression | React Native login, OTP, and list-screen sample | [Repository](https://github.com/EswaramoorthyS/reactNative_sample) |
| Through a different lens | React browser-camera experiment using react-webcam | [Repository](https://github.com/EswaramoorthyS/videoCameraReact) |

Project visuals are original **interface illustrations, not product screenshots**, and are labeled on the site.

## Stack

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Raw WebGL2 · Playwright · GitHub Pages

The face uses a 128 × 128 UV mesh, Gaussian vertex displacement, and damped springs. There is no graphics library or animation framework. Fonts are Satoshi, Inter, and Instrument Serif, with system fallbacks.

## Run locally

Requires **Node.js 22+**.

```sh
npm ci
npm run dev
```

Open **http://127.0.0.1:4173**.

## Verify

```sh
npx playwright install chromium
npm run lint
npm run build
npm test
```

Stop the dev server first so Playwright can serve the production build. Use `npm run preview` to inspect the compiled site manually.

Browser tests cover desktop, tablet, mobile, real two-finger touch, four-pointer limits, face reactions, patience and idle behavior, themes, filters, clipboard feedback, fallbacks, keyboard access, reduced motion, and fourteen responsive widths. `tests/resume.spec.js` adds current-role/date and seven-role ordering checks, native-scroll timeline activation, reduced-motion readability, professional/independent separation, keyboard accordions, skills/background/profile links, privacy checks, and section screenshots. Screenshots and traces are saved in `test-results/`; the HTML report is in `playwright-report/`.

## Deploy to GitHub Pages

1. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Merge a verified PR into `main`.
3. Wait for **Verify and deploy portfolio → Deploy to GitHub Pages** to succeed.

Pull requests run checks without publishing. The deployment job publishes the compiled `dist/` artifact only after tests pass. The workflow can also be run manually on `main`. No Vercel project, server, secrets, or backend service is needed.

## Project guide

```text
src/
  App.tsx               Page composition, independent projects/filters, contact
  data/portfolio.ts     Typed central profile, contributions, career, and background
  components/
    Professional.tsx    Featured contributions and four expandable entries
    Career.tsx          Seven-role timeline and scroll-active role tracking
    Background.tsx      About, grouped skills, languages, education, coding profiles
    *.css               Section styles and reduced-motion alternatives
  index.css             Palette, layout, responsive styles, and motion rules
  hooks.ts              Fitted heading, theme persistence, scroll composition
  face/
    content.ts          Expressions and measured UV landmarks
    engine.ts           WebGL mesh, textures, springs, and blush shader
    FaceCanvas.tsx      Input handling, expressions, lifecycle, and fallbacks
    textures/           Fourteen aligned WebP expressions with hashed build URLs
public/
  assets/               Favicon and social preview
  default.html          Legacy URL redirect
scripts/
  style-mascot.mjs      Documented local styling process (original textures only)
tests/
  portfolio.spec.js     Production browser verification
  resume.spec.js        Professional content, timeline, background, and privacy checks
```

Update curated professional content in `src/data/portfolio.ts`; the section components consume its typed exports. Independent repository data and previews remain in `src/App.tsx`. Do not publish raw resume JSON, a reference photograph, or a phone number, or add unverified certifications.

See [DEVELOPMENT.md](DEVELOPMENT.md) for technical details and [DESIGN_BRIEF.md](DESIGN_BRIEF.md) for the improved design prompt used for this rebuild.

## Connect

- **Email:** [smeswaramoorthy@gmail.com](mailto:smeswaramoorthy@gmail.com)
- **LinkedIn:** [Eswaramoorthy S](https://www.linkedin.com/in/eswaramoorthy-s-full-stack-developer/)
- **Writing:** [Medium](https://medium.com/@Eswar)
- **X:** [Eswar_officil](https://x.com/Eswar_officil)
