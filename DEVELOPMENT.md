# Portfolio development

A static frontend and mobile developer portfolio inspired by Scrolltide’s typography and presentation. The production site uses HTML, CSS, and vanilla JavaScript; no build step or runtime framework is required.

## Local preview

Use Node.js 22 or later:

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:4173>. Stop the preview with Ctrl+C. The server is local-only, supports GET/HEAD, and does not serve dotfiles or development directories.

## Browser verification

```sh
npx playwright install chromium
npm test
```

The suite runs in Chromium at desktop, tablet, and mobile viewport sizes. It verifies:

- Loading and absence of JavaScript errors or failed local assets
- Web/mobile preview controls
- All/web/mobile project filters and accessible announcements
- Internal link targets and safe outbound link attributes
- Clipboard success and permission-denied feedback
- Skip link, keyboard controls, mobile navigation, and Escape behavior
- Reduced-motion preferences
- Essential content without JavaScript
- Horizontal overflow and content bounds across 14 widths, from 320px to 1920px
- Full-page and interaction screenshots

The GitHub Actions workflow repeats these checks for pull requests and `main` pushes. Reports and screenshots are available as workflow artifacts for 14 days. Local reports are saved to `playwright-report/` and screenshots to `test-results/`; neither is committed.

If Chromium is already installed outside Playwright’s default location:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/absolute/path/to/chrome npm test
```

## Content and design

- `index.html`: bio, skills, verified project repository links, original interface illustrations, and contact information.
- `styles.css`: responsive design, sticky project navigation, interface artwork, and reduced-motion rules.
- `script.js`: navigation, preview emphasis, filters, copy email, active navigation, and bounded hero parallax.
- `default.html`: redirects the previous placeholder URL to the portfolio.
- `assets/`: local favicon and social preview.
- `README.md`: original profile content, intentionally preserved.

The three featured repositories are iCube, reactNative_sample, and videoCameraReact. The visual previews are **original interface illustrations, not product screenshots**; each illustration is labeled on the page. Replace them with approved screenshots when available. The hero music app is an original web/mobile interface study, not a claimed client project.

The palette and display typography echo the reference while the layouts and artwork are original. Fonts load from Google Fonts with system fallbacks. There are no analytics scripts, backend services, API keys, or paid assets.

## GitHub Pages

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

The **Verify and deploy portfolio** workflow tests pull requests without publishing them. After a push or merge to `main`, it runs Playwright first, then deploys the static website to the `github-pages` environment. You can also use **Actions → Verify and deploy portfolio → Run workflow**, selecting `main`, to redeploy.

The deployment artifact contains only `index.html`, `default.html`, `styles.css`, `script.js`, `.nojekyll`, and `assets/`. Development files, dependencies, and browser reports are not published. `index.html` is the entrypoint; no production build or Node.js runtime is required.

Switching Pages to GitHub Actions does not itself deploy anything. If the old site remains visible, check that the latest `main` workflow includes a successful **Deploy to GitHub Pages** job—not just passing tests. GitHub may require environment approval; follow the pending deployment’s link if so.

## Accessibility

The page provides semantic landmarks, a skip link, visible keyboard focus, named controls, pressed/expanded states, live feedback, and a reduced-motion alternative. Content and contact links remain available without JavaScript. Decorative interface mockups are not working app controls and are hidden from assistive technology or exposed as named illustrations.
