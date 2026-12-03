# Portfolio development

A frontend and mobile developer portfolio with a tactile WebGL mascot and scroll-linked project illustrations. Built with React 19, TypeScript, Vite 6, and Tailwind 4. Production is a static site; no backend or Node.js runtime is deployed.

The improved implementation prompt is recorded in [DESIGN_BRIEF.md](DESIGN_BRIEF.md).

## Local development

Use Node.js 22 or later:

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:4173>. The dev server binds to localhost. Stop with Ctrl+C.

## Verification against the actual production build

```sh
npx playwright install chromium
npm run lint
npm run build
npm test
```

Stop any existing dev server before running the production browser suite. Playwright starts `npm run preview` at port 4173. To inspect the production build manually, run `npm run preview` after building.

The Chromium suite covers desktop, tablet, and mobile, including:

- WebGL2 startup, all fourteen local expression assets, and runtime/local asset errors
- Hair/cheek/chin reactions, mesh displacement, spring settling, and tap/surprise controls
- Idle pointer-following eyes, nose hover, and five-second neutral reset
- Sustained-pull patience drain and dizzy release
- Real two-finger CDP touch on mobile and a four-pointer limit
- Transparent hit corners and usable neighboring links
- Remembered dark mode
- Accurate project filters, including scroll effects after restoring removed projects
- Clipboard success/denial, keyboard access, and safe links
- Reduced-motion behavior, no-WebGL and missing-expression fallbacks
- No-JavaScript identity, project, and email fallback
- Fourteen widths from 320px to 1920px and desktop fitted headlines
- Full-page, light/dark, and stretched-face screenshots

Reports are in `playwright-report/`; screenshots and failure traces are in `test-results/`. These are not committed. GitHub Actions keeps reports/screenshots for 14 days.

For an existing external Chromium installation:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/absolute/path/to/chrome npm test
```

## Files

- `src/App.tsx`: real portfolio content, project illustrations, filters, contact, and navigation.
- `src/index.css`: visual tokens, responsive composition, interface artwork, motion alternatives.
- `src/hooks.ts`: fitted greeting, theme persistence, bounded scroll-linked composition.
- `src/face/engine.ts`: raw WebGL2 UV mesh, four grabs, spring physics, textures, and blush shader.
- `src/face/FaceCanvas.tsx`: pointer/touch director, idle expressions, hit testing, keyboard control, and fallback.
- `src/face/content.ts`: expression paths, mood labels, and shared measured landmarks.
- `public/faces/`: fourteen registered 1024px mascot expressions, local only.
- `public/assets/`: favicon and social preview; `public/default.html` preserves the old URL.
- `README.md`: portfolio overview, project links, setup, verification, and deployment guide.

UI illustrations are **not product screenshots** and are labeled. Featured repositories are iCube, reactNative_sample, and videoCameraReact. No invented clients, experience totals, testimonials, or press coverage are included.

The mascot is a local approximation inspired by the user's supplied photo, not a photorealistic portrait. Dark hair, warm skin, light jaw stubble, and navy knitwear are applied across all expressions. The original lips and mouth remain unobstructed; no painted moustache is added. The reference photo is neither uploaded nor embedded. `scripts/style-mascot.mjs` documents the local processing and expects original textures; do not run it on already-styled images. Pass an original-texture directory as its first argument to regenerate `public/faces/` without modifying the source set.

Fonts load from Fontshare and Google Fonts with system fallbacks. There are no analytics scripts, secrets, paid services, or fake newsletter submissions.

## GitHub Pages

Set **Settings → Pages → Source** to **GitHub Actions**.

**Verify and deploy portfolio** type-checks and builds the app, then runs Playwright against the production preview. It uploads that exact `dist/` artifact; the deployment job downloads it and publishes it only after successful `main` verification. PRs test/build but do not deploy. Manual dispatch on `main` is supported.

The deployed artifact contains only the compiled site, local faces, assets, and the legacy redirect. Source code, tests, dependencies, and reports are not published. After merging, wait for **Deploy to GitHub Pages** to succeed. Environment approval may be required by repository settings.

## Accessibility and performance

Semantic landmarks, skip navigation, visible focus, pressed theme/filter state, named patience meter, live mood feedback, and a keyboard surprise control are provided. Reduced motion removes scroll transforms and spring overshoot. A static mascot remains when WebGL is unavailable. Native scrolling is never hijacked.

The WebGL loop sleeps when the hero is off-screen or the tab is hidden; device pixel ratio is capped at 2. Scroll animation writes CSS properties without React state per frame. Expression textures warm incrementally; resources and listeners are cleaned up on unmount.

Vite is pinned to a patched 6.x release, and Tailwind's build-time tar dependency is overridden to its patched release. `npm audit` was clean at implementation time.
