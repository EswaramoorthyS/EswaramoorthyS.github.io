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
  const ids = ['optum','infinite','lancesoft','market-simplified','mindset','fenfeo','freelance'];
  for (const id of ids) {
    await reachRole(page,id);
    const item=page.locator(`#career-${id}`).locator('..');
    await expect(item).toHaveAttribute('data-experience-active','true');
    await expect(item).toHaveAttribute('data-experience-seen','true');
    await expect(page.locator('[data-experience-active="true"]')).toHaveCount(1);
    await expect(item.locator('.career-details')).toBeVisible();
  }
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
  const before=await page.locator('#contribution-optum-rx .contribution-device').evaluate(el=>getComputedStyle(el).transform);
  await page.locator('#contribution-optum-rx').evaluate(el=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top-50,behavior:'instant'}));
  await expect.poll(()=>page.locator('#contribution-optum-rx .contribution-device').evaluate(el=>getComputedStyle(el).transform)).not.toBe(before);
});

test('additional contributions expand with keyboard without invented dates or external code links', async ({page}) => {
  await open(page);
  for (const name of ['Kotak Mahindra Bank','Virtual Trading','Review IT','RapidEvCharge']) {
    const details=page.locator('.contribution-accordions details').filter({hasText:name});
    const summary=details.locator('summary');
    await summary.focus();await page.keyboard.press('Enter');
    await expect(details).toHaveAttribute('open','');
    await expect(details.locator('.additional-work-body')).toBeVisible();
    await expect(details.locator('time,a')).toHaveCount(0);
    await page.keyboard.press('Enter');
    await expect(details).not.toHaveAttribute('open','');
  }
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
