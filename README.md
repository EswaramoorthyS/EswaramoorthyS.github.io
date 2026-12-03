# Eswaramoorthy — Frontend & Mobile Developer

Thoughtful interfaces. A little room to play.

[Visit the portfolio](https://eswaramoorthys.github.io/) · [GitHub](https://github.com/EswaramoorthyS) · [LinkedIn](https://www.linkedin.com/in/eswaramoorthy-s-538944146/) · [Email](mailto:smeswaramoorthy@gmail.com)

![Portfolio preview](docs/portfolio-preview.png)

## About

I’m Eswaramoorthy, a frontend and mobile developer based in India. I build web experiences and cross-platform apps with **React, React Native, and Flutter**, with **Node.js and MySQL** experience connecting the pieces behind the interface.

This repository contains my personal portfolio: a playful, scroll-animated site with a stretchable WebGL mascot, selected projects, and a straightforward way to get in touch.

## What’s inside

- **A tactile introduction:** grab the character’s hair, cheeks, or chin to get different reactions. Let go for a springy return and a new expression.
- **Four-point interaction:** mouse, pen, and multi-touch support with alpha-based hit testing, so transparent corners don’t trap scrolling.
- **Expressive details:** cursor-following eyes, a nose-hover reaction, tap jiggle, gradual blush, and a patience meter.
- **Scroll-driven work:** large web/mobile illustrations respond to natural scrolling, with filters for web and mobile projects.
- **Light and dark modes:** a locally remembered preference, plus system-theme defaults.
- **Accessible alternatives:** keyboard surprise button, reduced-motion support, visible focus, static WebGL fallback, and no-JavaScript contact/project links.
- **Tested deployment:** GitHub Actions builds the app, runs Playwright against the production output, and publishes that tested artifact to GitHub Pages.

The character is a **stylized local approximation**, not an exact portrait. All fourteen expressions use consistent dark hair, warm skin, light jaw stubble, and navy clothing, with natural, unobstructed mouth expressions. No reference photograph is uploaded to a generation service or included in the website.

## Selected projects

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

Browser tests cover desktop, tablet, mobile, real two-finger touch, four-pointer limits, face reactions, patience and idle behavior, themes, filters, clipboard feedback, fallbacks, keyboard access, reduced motion, and fourteen responsive widths. Screenshots and traces are saved in `test-results/`; the HTML report is in `playwright-report/`.

## Deploy to GitHub Pages

1. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Merge a verified PR into `main`.
3. Wait for **Verify and deploy portfolio → Deploy to GitHub Pages** to succeed.

Pull requests run checks without publishing. The deployment job publishes the compiled `dist/` artifact only after tests pass. The workflow can also be run manually on `main`. No Vercel project, server, secrets, or backend service is needed.

## Project guide

```text
src/
  App.tsx               Portfolio content and illustrated project scenes
  index.css             Palette, layout, responsive styles, and motion rules
  hooks.ts              Fitted heading, theme persistence, scroll composition
  face/
    content.ts          Expressions and measured UV landmarks
    engine.ts           WebGL mesh, textures, springs, and blush shader
    FaceCanvas.tsx      Input handling, expressions, lifecycle, and fallbacks
public/
  faces/                Fourteen aligned local WebP expressions
  assets/               Favicon and social preview
  default.html          Legacy URL redirect
scripts/
  style-mascot.mjs      Documented local styling process (original textures only)
tests/
  portfolio.spec.js     Production browser verification
```

See [DEVELOPMENT.md](DEVELOPMENT.md) for technical details and [DESIGN_BRIEF.md](DESIGN_BRIEF.md) for the improved design prompt used for this rebuild.

## Connect

- **Email:** [smeswaramoorthy@gmail.com](mailto:smeswaramoorthy@gmail.com)
- **LinkedIn:** [Eswaramoorthy S](https://www.linkedin.com/in/eswaramoorthy-s-538944146/)
- **Writing:** [Medium](https://medium.com/@Eswar)
- **X:** [Eswar_officil](https://x.com/Eswar_officil)
