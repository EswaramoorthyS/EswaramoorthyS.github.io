import {test, expect} from '@playwright/test';

async function open(page) {
  await page.goto('/');
  await expect(page.locator('#career-optum')).toBeAttached();
  await page.evaluate(() => document.fonts.ready);
}

async function reachRole(page, id) {
  await page.locator(`#career-${id}`).evaluate(el => {
    window.scrollTo({top: window.scrollY + el.getBoundingClientRect().top - window.innerHeight * .32, behavior: 'instant'});
  });
}

async function scrollToViewportFraction(locator, fraction) {
  await locator.evaluate((element, fraction) => {
    window.scrollTo({top: scrollY + element.getBoundingClientRect().top - innerHeight * fraction, behavior: 'instant'});
  }, fraction);
}

function progress(locator, property) {
  return locator.evaluate((element, property) => Number(element.style.getPropertyValue(property)), property);
}

test('resume identifies Optum as current and keeps all seven roles accurately ordered', async ({page}) => {
  await open(page);
  await expect(page.locator('.hero-meta')).toContainText('Senior Full Stack Engineer');
  await expect(page.locator('.hero-meta')).toContainText('Optum Global Solutions');
  await expect(page.locator('.hero-meta')).toContainText('Bangalore, India');
  await expect(page.locator('.hero-bio')).toContainText('6+ years');
  await expect(page.locator('.career-role')).toHaveCount(7);
  const ids = await page.locator('.career-role').evaluateAll(roles => roles.map(role => role.id));
  expect(ids).toEqual(['career-optum','career-infinite','career-lancesoft','career-market-simplified','career-mindset','career-fenfeo','career-freelance']);
  await expect(page.locator('.career-current-badge')).toHaveCount(1);
  await expect(page.locator('#career-optum')).toContainText('Mar 2026 — Present');
  await expect(page.locator('#career-infinite')).toContainText('Sep 2024 — Mar 2026');
  await expect(page.locator('#career-lancesoft')).toContainText('Lancesoft India Pvt Ltd');
  await expect(page.locator('#career-lancesoft .career-assignment')).toContainText('Client assignment: SoftwareONE India Pvt Ltd');
  await expect(page.getByRole('link',{name:'SoftwareONE client website'})).toHaveAttribute('href','https://www.softwareone.com');
});

test('each experience becomes active and reveals its details as native scrolling reaches it', async ({page}) => {
  await open(page);
  const timeline = page.locator('.career-timeline');
  let previousProgress = 0;
  const ids = ['optum','infinite','lancesoft','market-simplified','mindset','fenfeo','freelance'];
  for (const id of ids) {
    await reachRole(page,id);
    const item=page.locator(`#career-${id}`).locator('..');
    await expect(item).toHaveAttribute('data-experience-active','true');
    await expect(item).toHaveAttribute('data-experience-seen','true');
    await expect(page.locator('[data-experience-active="true"]')).toHaveCount(1);
    await expect(item.locator('.career-details')).toBeVisible();
    await expect.poll(() => progress(timeline, '--rail-progress')).toBeGreaterThan(previousProgress);
    previousProgress = await progress(timeline, '--rail-progress');
  }
  expect(previousProgress).toBe(1);
  await scrollToViewportFraction(timeline, .65);
  await expect.poll(() => progress(timeline, '--rail-progress')).toBe(0);
  const mode=await page.locator('.career-intro').evaluate(el=>getComputedStyle(el).position);
  expect(mode).toBe(page.viewportSize().width>=768?'sticky':'static');
});

test('career reveal waits until details enter the viewport instead of finishing below it', async ({page}) => {
  await open(page);
  const role=page.locator('#career-optum');
  const item=role.locator('..');
  await role.evaluate(el=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*.88+2,behavior:'instant'}));
  await expect.poll(()=>role.locator('.career-details').evaluate(el=>el.getBoundingClientRect().top)).toBeGreaterThan(page.viewportSize().height*.92);
  await expect(item).toHaveAttribute('data-experience-seen','false');
  await role.locator('.career-details').evaluate(el=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*.8,behavior:'instant'}));
  await expect(item).toHaveAttribute('data-experience-seen','true');
  await expect(role.locator('.career-details')).toBeInViewport();
});

test('reduced motion keeps career details readable and removes timeline and concept motion', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await open(page);
  await reachRole(page,'infinite');
  await expect(page.locator('#career-infinite').locator('..')).toHaveAttribute('data-experience-active','true');
  const style=await page.locator('#career-infinite .career-details').evaluate(el=>({animation:getComputedStyle(el).animationName,transform:getComputedStyle(el).transform,opacity:getComputedStyle(el).opacity}));
  expect(style).toEqual({animation:'none',transform:'none',opacity:'1'});
  await page.locator('#contribution-sentara').scrollIntoViewIfNeeded();
  expect(await page.locator('#contribution-sentara .contribution-device').evaluate(el=>getComputedStyle(el).transform)).toBe('none');
  expect(await page.locator('.career-timeline').evaluate(el => getComputedStyle(el, '::before').display)).toBe('none');
  expect(await page.locator('.visual-pharmacy .contribution-device-stage').evaluate(el => getComputedStyle(el).clipPath)).toBe('none');
  await expect.poll(() => progress(page.locator('.contact-headline'), '--reveal')).toBe(1);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await reachRole(page,'mindset');
  await expect(page.locator('#career-mindset').locator('..')).toHaveAttribute('data-experience-active','true');
});

test('professional work is separate from independent repositories and concepts are disclosed', async ({page}) => {
  await open(page);
  await expect(page.locator('#work .contribution')).toHaveCount(3);
  await expect(page.locator('#work')).toContainText('Optum Rx');
  await expect(page.locator('#work')).toContainText('Sentara Healthcare');
  await expect(page.locator('#work')).toContainText('Keppel Electric');
  await expect(page.locator('#work .contribution-disclosure')).toHaveCount(3);
  await expect(page.locator('#work a[href*="github.com"]')).toHaveCount(0);
  await expect(page.locator('#independent .project')).toHaveCount(3);
  await expect(page.locator('#independent')).toContainText('Independent work & experiments');
  await expect(page.getByRole('link',{name:'Related web-app demo'})).toHaveAttribute('href','https://camapp-91ca0.web.app/');
  const art = page.locator('#contribution-optum-rx .contribution-visual');
  const phone = art.locator('.contribution-device-stage');
  const clip = () => phone.evaluate(el => getComputedStyle(el).clipPath);
  await scrollToViewportFraction(art, .88);
  await expect.poll(() => progress(art, '--reveal')).toBeGreaterThan(0);
  expect(await progress(art, '--reveal')).toBeLessThan(1);
  const enteringClip = await clip();
  expect(enteringClip).toMatch(/^inset\(/);
  await scrollToViewportFraction(art, .35);
  await expect.poll(() => progress(art, '--reveal')).toBe(1);
  expect(await clip()).not.toBe(enteringClip);
  await expect(art.locator('.callout-second')).toHaveCSS('opacity', '1');
});

test('hero highlight, project depth, and contact underline follow native scroll', async ({page}) => {
  await open(page);
  const headline = page.locator('.headline-wrap');
  const marker = headline.locator('.marker');
  const heroHighlight = () => marker.evaluate(el => getComputedStyle(el).backgroundImage);
  await expect.poll(() => progress(headline, '--exit')).toBe(0);
  const startHighlight = await heroHighlight();
  await scrollToViewportFraction(headline, 0);
  await expect.poll(heroHighlight).not.toBe(startHighlight);

  const camera = page.locator('#project-camera');
  const foreground = camera.locator('.camera-frame');
  const depth = () => foreground.evaluate(el => getComputedStyle(el).translate);
  await scrollToViewportFraction(camera, .8);
  await expect.poll(() => progress(camera, '--progress')).toBeGreaterThan(0);
  const startDepth = await depth();
  await scrollToViewportFraction(camera, .2);
  await expect.poll(depth).not.toBe(startDepth);

  const contact = page.locator('.contact-headline');
  const underline = () => contact.locator('.serif-word').evaluate(el => getComputedStyle(el, '::after').transform);
  await scrollToViewportFraction(contact, .9);
  await expect.poll(() => progress(contact, '--reveal')).toBeGreaterThan(0);
  const startStroke = await underline();
  await contact.focus();
  await expect.poll(underline).not.toBe(startStroke);
  const focusedStroke = await underline();
  await page.emulateMedia({reducedMotion: 'reduce'});
  await expect.poll(() => progress(contact, '--reveal')).toBe(1);
  await expect.poll(underline).toBe(focusedStroke);
  await expect(foreground).toHaveCSS('translate', 'none');
});

test('additional contributions expand with keyboard without invented dates or external code links', async ({page}) => {
  await open(page);
  for (const name of ['Kotak Mahindra Bank','Virtual Trading','Review IT','RapidEvCharge']) {
    const details=page.locator('.contribution-accordions details').filter({hasText:name});
    const summary=details.locator('summary');
    await summary.focus();await page.keyboard.press('Enter');
    await expect(details).toHaveAttribute('open','');
    await expect(details.locator('.additional-work-body')).toBeVisible();
    await expect.poll(() => summary.locator('.detail-toggle').evaluate(el => new DOMMatrix(getComputedStyle(el, '::after').transform).b)).toBe(0);
    await expect(details.locator('time,a')).toHaveCount(0);
    await page.keyboard.press('Enter');
    await expect(details).not.toHaveAttribute('open','');
  }
});

test('Optum concept workflow plays, skips, and respects reduced motion', async ({page}) => {
  await open(page);
  const preview = page.locator('#contribution-optum-rx');
  const illustration = preview.getByRole('img');
  const progressStatus = preview.getByRole('status', {name:'Workflow progress'});
  const play = preview.getByRole('button', {name:'Play workflow'});
  await expect(illustration).toHaveAccessibleName(/conceptual.*not a product screenshot/i);
  await expect(progressStatus).toHaveText('Three steps, from order to delivery.');
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(progressStatus).toHaveText('1 / 3 · Order received');
  await expect(progressStatus).toHaveText('2 / 3 · In progress');
  await expect(progressStatus).toHaveText('3 / 3 · On its way');
  const replay = preview.getByRole('button', {name:'Replay workflow'});
  await expect(replay).toBeFocused();
  await page.keyboard.press('Enter');
  await preview.getByRole('button', {name:'Skip to result'}).click();
  await expect(progressStatus).toHaveText('3 / 3 · On its way');
  await page.emulateMedia({reducedMotion:'reduce'});
  await replay.click();
  await expect(progressStatus).toHaveText('3 / 3 · On its way');
  await expect(preview.getByRole('button', {name:'Skip to result'})).toHaveCount(0);
  const currentStep = preview.locator('[data-step="current"]');
  await expect(currentStep).toHaveText('On its way');
  expect(await currentStep.evaluate(el => {
    const row = el.getBoundingClientRect();
    const frame = el.closest('.contribution-device').getBoundingClientRect();
    return row.top >= frame.top && row.bottom < frame.bottom;
  })).toBe(true);
});

test('skills education languages and profiles match curated resume without public phone or source JSON', async ({page}) => {
  await open(page);
  await expect(page.locator('.skill-group')).toHaveCount(5);
  for (const text of ['Redux Toolkit','TypeScript','Azure Health Bot','VoiceOver','TalkBack','Azure DevOps','MySQL']) await expect(page.locator('.skills-section')).toContainText(text);
  await expect(page.locator('.education-item')).toHaveCount(2);
  await expect(page.locator('.education-section')).toContainText('Anna University');
  await expect(page.locator('.education-section')).toContainText('Jun 2015 — May 2019');
  await expect(page.locator('.about-languages')).toContainText('Tamil');
  await expect(page.locator('.about-languages')).toContainText('Professional');
  await expect(page.getByRole('link',{name:'LinkedIn',exact:true})).toHaveAttribute('href','https://www.linkedin.com/in/eswaramoorthy-s-full-stack-developer/');
  await expect(page.locator('.coding-links a')).toHaveCount(3);
  await expect(page.locator('body')).not.toContainText('9976913134');
  await expect(page.locator('body')).not.toContainText('data-resume-whitespace');
  await expect(page.locator('img[src*="storage.rxresu.me"],a[href^="tel:"]')).toHaveCount(0);
  await expect(page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Experience'})).toHaveAttribute('href','#experience');
});

test('capture professional work timeline and background visual evidence', async ({page},testInfo) => {
  await open(page);
  await page.locator('#work').evaluate(el=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top,behavior:'instant'}));
  await page.screenshot({path:testInfo.outputPath('professional-work.png')});
  await reachRole(page,'optum');
  await page.screenshot({path:testInfo.outputPath('experience-current.png')});
  await reachRole(page,'market-simplified');
  await page.screenshot({path:testInfo.outputPath('experience-middle.png')});
  await page.locator('#background').evaluate(el=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top,behavior:'instant'}));
  await page.screenshot({path:testInfo.outputPath('background.png')});
});
