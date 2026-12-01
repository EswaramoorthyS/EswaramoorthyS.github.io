import { test, expect } from '@playwright/test';

async function settlePage(page) {
  await page.goto('/');
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().map(animation => animation.finished));
  });
}

test('loads the portfolio without runtime errors or failed local assets', async ({ page }) => {
  const errors = [];
  const failedAssets = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().startsWith('http://127.0.0.1:4173') && response.status() >= 400) failedAssets.push(response.url());
  });
  await settlePage(page);
  await expect(page).toHaveTitle('Eswaramoorthy — Frontend & Mobile Developer');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Interfaces');
  await expect(page.locator('.project:visible')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Let’s make something click.' })).toBeVisible();
  expect(errors).toEqual([]);
  expect(failedAssets).toEqual([]);
});

test('switches emphasis between web and mobile interface studies', async ({ page }) => {
  await settlePage(page);
  const mobileButton = page.getByRole('button', { name: 'Mobile', exact: true });
  const webButton = page.getByRole('button', { name: 'Web', exact: true });
  await mobileButton.click();
  await expect(mobileButton).toHaveAttribute('aria-pressed', 'true');
  await expect(webButton).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.hero-visual')).toHaveAttribute('data-view', 'mobile');
  await webButton.click();
  await expect(page.locator('.hero-visual')).toHaveAttribute('data-view', 'web');
});

test('filters real project repositories and announces the result', async ({ page }) => {
  await settlePage(page);
  const filters = page.getByRole('group', { name: 'Filter projects' });
  await filters.getByRole('button', { name: 'Mobile' }).click();
  await expect(page.locator('.project:visible')).toHaveCount(1);
  await expect(page.locator('#project-native')).toBeVisible();
  await expect(page.locator('#project-icube')).toBeHidden();
  await expect(page.locator('#filter-status')).toHaveText('Showing 1 mobile project.');
  await filters.getByRole('button', { name: 'Web' }).click();
  await expect(page.locator('.project:visible')).toHaveCount(2);
  await expect(page.locator('#project-native')).toBeHidden();
  await filters.getByRole('button', { name: 'All projects' }).click();
  await expect(page.locator('.project:visible')).toHaveCount(3);
});

test('filtering after scrolling down keeps results and controls in view', async ({ page }) => {
  await settlePage(page);
  await page.evaluate(() => {
    const camera = document.querySelector('#project-camera');
    window.scrollTo({ top: window.scrollY + camera.getBoundingClientRect().top - 150, behavior: 'instant' });
  });
  const mobileFilter = page.getByRole('group', { name: 'Filter projects' }).getByRole('button', { name: 'Mobile' });
  await mobileFilter.click();
  await expect(page.locator('#project-native')).toBeInViewport();
  await expect(mobileFilter).toBeInViewport();
  const bounds = await page.locator('#project-native').evaluate(element => ({ top: element.getBoundingClientRect().top, header: document.querySelector('.site-header').getBoundingClientRect().bottom }));
  expect(bounds.top).toBeGreaterThanOrEqual(bounds.header);
});

test('all internal links resolve and outbound links are safe', async ({ page }) => {
  await settlePage(page);
  const brokenLinks = await page.locator('a[href^="#"]').evaluateAll(links => links.filter(link => !document.getElementById(link.hash.slice(1))).map(link => link.hash));
  expect(brokenLinks).toEqual([]);
  const unsafeLinks = await page.locator('a[target="_blank"]').evaluateAll(links => links.filter(link => !link.rel.includes('noopener') || !link.rel.includes('noreferrer')).map(link => link.href));
  expect(unsafeLinks).toEqual([]);
  await expect(page.locator('.contact-email')).toHaveAttribute('href', 'mailto:smeswaramoorthy@gmail.com');
  await page.getByRole('link', { name: 'Explore my work' }).click();
  await expect(page).toHaveURL(/#work$/);
});

test('copy email succeeds and reports clipboard denial honestly', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Clipboard permission is Chromium-specific.');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await settlePage(page);
  const button = page.locator('.copy-email');
  await button.click();
  await expect(button).toHaveText('Copied!');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('smeswaramoorthy@gmail.com');
  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', { configurable: true, value: () => Promise.reject(new Error('Permission denied')) });
  });
  await button.click();
  await expect(button).toHaveText('Use email link');
  await expect(page.locator('.copy-status')).toContainText('Could not copy.');
});

test('keyboard users can skip navigation and operate filters', async ({ page }) => {
  await settlePage(page);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  const mobileFilter = page.getByRole('group', { name: 'Filter projects' }).getByRole('button', { name: 'Mobile' });
  await mobileFilter.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project:visible')).toHaveCount(1);
  await expect(mobileFilter).toBeFocused();
});

test('navigation adapts to the viewport and Escape restores focus', async ({ page }) => {
  await settlePage(page);
  const toggle = page.locator('.menu-toggle');
  if (page.viewportSize().width < 700) {
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/#about$/);
    await expect(page.locator('#mobile-nav')).toBeHidden();
    await expect(page.locator('#about')).toBeFocused();
  } else {
    await expect(toggle).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/#about$/);
  }
});

test('reduced motion disables entrance, parallax, and smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await settlePage(page);
  await page.evaluate(() => window.scrollTo(0, 250));
  const motion = await page.evaluate(() => ({
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    animation: getComputedStyle(document.querySelector('.hero-copy')).animationName,
    transition: getComputedStyle(document.querySelector('.phone-preview')).transitionDuration,
    offset: getComputedStyle(document.querySelector('.hero-visual')).getPropertyValue('--scroll-offset').trim(),
  }));
  expect(motion).toEqual({ scroll: 'auto', animation: 'none', transition: '0s', offset: '0px' });
});

test('content stays available when JavaScript is disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.project')).toHaveCount(3);
  await expect(page.locator('.contact-email')).toBeVisible();
  await expect(page.locator('.project-art .art-caption')).toHaveCount(3);
  await context.close();
});

test('has no horizontal scrolling across responsive breakpoints', async ({ page }) => {
  await settlePage(page);
  for (const width of [320, 360, 390, 430, 600, 699, 700, 768, 820, 960, 1024, 1200, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content, `Horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    const importantBounds = await page.locator('.hero-copy, .project-info, .about-copy, .contact-card').evaluateAll(elements => elements.map(el => ({ left: el.getBoundingClientRect().left, right: el.getBoundingClientRect().right })));
    importantBounds.forEach(bounds => {
      expect(bounds.left).toBeGreaterThanOrEqual(-1);
      expect(bounds.right).toBeLessThanOrEqual(width + 1);
    });
  }
});

test('saves complete visual evidence', async ({ page }, testInfo) => {
  await settlePage(page);
  await page.screenshot({ path: testInfo.outputPath('portfolio-full.png'), fullPage: true });
  await page.screenshot({ path: testInfo.outputPath('portfolio-hero.png') });
  await page.getByRole('button', { name: 'Mobile', exact: true }).click();
  await page.screenshot({ path: testInfo.outputPath('portfolio-mobile-perspective.png') });
});
