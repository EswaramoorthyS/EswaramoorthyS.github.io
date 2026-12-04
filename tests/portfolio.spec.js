import {test, expect} from '@playwright/test';

async function open(page) {
  await page.goto('/');
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().map(animation => animation.finished));
  });
  await expect(page.locator('.face-hit')).toHaveAttribute('data-ready', 'true');
}
async function stagePoint(page, u, v) {
  const bounds = await page.locator('.stage').boundingBox();
  return {x: bounds.x + bounds.width * u, y: bounds.y + bounds.width * v, size: bounds.width};
}
async function waitSettled(page) {
  await expect.poll(async () => Number(await page.locator('.face-hit').getAttribute('data-stretch'))).toBeLessThan(.005);
}

test('production site loads WebGL and every local expression without runtime errors', async ({page}) => {
  const errors = [], failed = [], legacyTextures = [], textureURLs = new Map();
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (new URL(request.url()).pathname.startsWith('/faces/')) legacyTextures.push(request.url());
  });
  page.on('response', response => {
    const url = new URL(response.url());
    if (url.origin !== 'http://127.0.0.1:4173') return;
    if (response.status() >= 400) failed.push(response.url());
    const texture = /^\/assets\/(base|[glx]_[a-z]+)-[\w-]+\.webp$/.exec(url.pathname);
    if (texture) textureURLs.set(texture[1], url.pathname);
  });
  await open(page);
  await expect(page).toHaveTitle('Eswaramoorthy S — Senior Full Stack Engineer');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Eswar');
  await expect(page.locator('.site-header .identity')).toHaveText('Eswar.');
  await expect(page.locator('.project')).toHaveCount(3);
  expect(await page.locator('.face-canvas').evaluate(canvas => Boolean(canvas.getContext('webgl2')))).toBe(true);
  expect([...textureURLs.keys()].sort()).toEqual([
    'base', 'g_grimace', 'g_ouch', 'g_squish', 'l_left', 'l_right', 'x_cross',
    'x_dizzy', 'x_laugh', 'x_shock', 'x_skeptic', 'x_smug', 'x_tongue', 'x_whistle',
  ]);
  await expect(page.locator('.avatar img')).toHaveAttribute('src', textureURLs.get('base'));
  await expect(page.locator('link[rel="preload"][as="image"]')).toHaveAttribute('href', textureURLs.get('base'));
  const images = await page.evaluate(urls => Promise.all(urls.map(async url => {
    const image = new Image();
    image.src = url;
    await image.decode();
    return [image.naturalWidth, image.naturalHeight];
  })), [...textureURLs.values()]);
  expect(images).toEqual(Array(14).fill([1024, 1024]));
  expect(legacyTextures).toEqual([]);
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});

test('hair cheek and chin grabs produce distinct faces and spring back', async ({page}) => {
  await open(page);
  for (const [u, v, expression] of [[.5,.2,'g_ouch'],[.385,.53,'g_squish'],[.5,.68,'g_grimace']]) {
    const point = await stagePoint(page, u, v);
    await page.mouse.move(point.x, point.y);
    await page.mouse.down();
    await expect(page.locator('.face-hit')).toHaveAttribute('data-face', expression);
    await page.mouse.move(point.x + 100, point.y - 30, {steps: 8});
    await expect.poll(async () => Number(await page.locator('.face-hit').getAttribute('data-stretch'))).toBeGreaterThan(.08);
    await expect(page.locator('.face-hit')).toHaveAttribute('data-pointers', '1');
    await page.mouse.up();
    await expect(page.locator('.face-hit')).toHaveAttribute('data-pointers', '0');
    // Check the release expression before the intentional five-second idle reset.
    await expect(page.locator('.face-hit')).toHaveAttribute('data-face', /^x_/);
    await waitSettled(page);
  }
});

test('a quick tap startles and keyboard surprise also changes the face', async ({page}) => {
  await open(page);
  const point = await stagePoint(page, .5, .5);
  await page.mouse.click(point.x, point.y);
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face', 'x_shock');
  const surprise = page.getByRole('button', {name: 'Surprise the mascot'});
  await surprise.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face', /x_(tongue|laugh|skeptic|whistle|smug|cross)/);
  await expect(surprise).toBeFocused();
});

test('empty transparent corners do not start a grab and nearby links work', async ({page}) => {
  await open(page);
  const point = await stagePoint(page, .05, .05);
  await page.mouse.click(point.x, point.y);
  await expect(page.locator('.face-hit')).toHaveAttribute('data-pointers', '0');
  await page.getByRole('link', {name: 'Take a look around'}).click();
  await expect(page).toHaveURL(/#work$/);
});

test('neutral eyes follow cursor and nose becomes cross-eyed', async ({page}) => {
  await open(page);
  await page.mouse.move(1, 100);
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face', 'l_left');
  await page.mouse.move(page.viewportSize().width - 1, 100);
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face', 'l_right');
  const point = await stagePoint(page, .505, .505);
  await page.mouse.move(point.x, point.y);
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face', 'x_cross');
  await page.mouse.click(point.x, point.y);
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face', 'x_shock');
  await page.mouse.move(1, 100);
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face', 'l_left', {timeout: 7000});
});

test('holding a pull drains patience and releases into dizzy state', async ({page}) => {
  test.setTimeout(120000);
  await open(page);
  const point = await stagePoint(page, .385, .53);
  await page.mouse.move(point.x, point.y);
  await page.mouse.down();
  await page.mouse.move(8, 75, {steps: 12});
  await expect.poll(async () => Number(await page.locator('.face-hit').getAttribute('data-patience')), {timeout: 90000}).toBeLessThan(19);
  await expect(page.getByRole('meter', {name: 'Mascot patience'})).toHaveAttribute('aria-valuenow', /^(1[0-8]|[0-9])$/);
  await page.mouse.up();
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face', 'x_dizzy');
});

test('two real touch points stretch independently without scrolling', async ({page, context}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Real CDP touch exercise runs on mobile.');
  await open(page);
  const left = await stagePoint(page, .385, .53);
  const right = await stagePoint(page, .625, .53);
  const cdp = await context.newCDPSession(page);
  const touch = (id, point) => ({id, x: point.x, y: point.y, radiusX: 2, radiusY: 2, force: 1});
  await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [touch(1,left)]});
  await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [touch(1,left),touch(2,right)]});
  await expect(page.locator('.face-hit')).toHaveAttribute('data-pointers', '2');
  await cdp.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: [touch(1,{x:left.x-55,y:left.y-10}),touch(2,{x:right.x+55,y:right.y+10})]});
  await expect.poll(async () => Number(await page.locator('.face-hit').getAttribute('data-stretch'))).toBeGreaterThan(.08);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
  await expect(page.locator('.face-hit')).toHaveAttribute('data-pointers', '0');
  await waitSettled(page);
});

test('four pointers are supported and a fifth is safely ignored', async ({page}) => {
  await open(page);
  await page.locator('.face-hit').evaluate(hit => {
    const b = hit.getBoundingClientRect();
    for (const [i,u,v] of [[1,.42,.52],[2,.58,.52],[3,.5,.35],[4,.5,.67],[5,.5,.5]]) {
      hit.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,cancelable:true,changedTouches:[new Touch({identifier:i,target:hit,clientX:b.x+b.width*u,clientY:b.y+b.width*v})]}));
    }
  });
  await expect(page.locator('.face-hit')).toHaveAttribute('data-pointers', '4');
  await page.locator('.face-hit').evaluate(hit => {
    hit.dispatchEvent(new TouchEvent('touchend',{bubbles:true,changedTouches:[1,2,3,4,5].map(identifier => new Touch({identifier,target:hit,clientX:0,clientY:0}))}));
  });
  await expect(page.locator('.face-hit')).toHaveAttribute('data-pointers', '0');
});

test('dark mode changes palette and persists across reload', async ({page}) => {
  await open(page);
  const toggle = page.getByRole('button', {name:'Dark mode'});
  await toggle.click();
  const dark = await toggle.getAttribute('aria-pressed');
  await expect(page.locator('html')).toHaveAttribute('data-theme', dark === 'true' ? 'dark' : 'light');
  await page.reload();
  await expect(toggle).toHaveAttribute('aria-pressed', dark);
  expect(await page.evaluate(() => localStorage.getItem('eswar-theme-v1'))).toBe(dark === 'true' ? 'dark' : 'light');
});

test('filters show accurate repository projects and remain scroll animated after restoring', async ({page}) => {
  await open(page);
  const filter = page.getByRole('group', {name:'Filter projects'});
  const indicator = () => filter.evaluate(el => getComputedStyle(el, '::before').transform);
  const initial = await indicator();
  const mobile = filter.getByRole('button',{name:'Mobile',exact:true});
  await mobile.focus();
  await page.keyboard.press('Enter');
  await expect(mobile).toBeFocused();
  await expect(mobile).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(indicator).not.toBe(initial);
  await expect(page.locator('.project')).toHaveCount(1);
  await expect(page.locator('.project-list').getByRole('status')).toHaveText('Showing 1 mobile project.');
  await expect(page.locator('#project-native')).toBeVisible();
  await filter.getByRole('button',{name:'Web',exact:true}).click();
  await expect(page.locator('.project')).toHaveCount(2);
  await filter.getByRole('button',{name:'All work'}).click();
  await expect(page.locator('.project')).toHaveCount(3);
  await page.locator('#project-native').scrollIntoViewIfNeeded();
  await expect.poll(async () => page.locator('#project-native').evaluate(el => el.style.getPropertyValue('--progress'))).not.toBe('');
  await page.emulateMedia({reducedMotion: 'reduce'});
  await filter.getByRole('button',{name:'Web',exact:true}).click();
  expect(await filter.evaluate(el => getComputedStyle(el, '::before').transitionDuration)).toBe('0s');
  expect(await page.locator('.project-list').evaluate(el => el.getAnimations({subtree: true}).length)).toBe(0);
});

test('copy email handles success and denial truthfully', async ({page,context}) => {
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await open(page);
  const button = page.getByRole('button', {name:'Copy email'});
  const feedback = page.locator('#contact').getByRole('status');
  const width = () => button.evaluate(el => el.getBoundingClientRect().width);
  const initialWidth = await width();
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(feedback).toHaveText('Copied!');
  await expect(button.locator('.copy-check')).toBeAttached();
  expect(await width()).toBe(initialWidth);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('smeswaramoorthy@gmail.com');
  await page.evaluate(() => Object.defineProperty(navigator.clipboard,'writeText',{configurable:true,value:()=>Promise.reject(new Error('Denied'))}));
  await button.click();
  await expect(feedback).toHaveText('Use the email link');
  await expect(button.locator('.copy-check')).toHaveCount(0);
  expect(await width()).toBe(initialWidth);
});

test('internal links work and outbound repository links are safe', async ({page}) => {
  await open(page);
  expect(await page.locator('a[href^="#"]').evaluateAll(links => links.filter(link => !document.getElementById(link.hash.slice(1))).map(link => link.hash))).toEqual([]);
  expect(await page.locator('a[target="_blank"]').evaluateAll(links => links.filter(link => !link.rel.includes('noopener') || !link.rel.includes('noreferrer')).map(link => link.href))).toEqual([]);
  await expect(page.locator('.email-link')).toHaveAttribute('href','mailto:smeswaramoorthy@gmail.com');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('reduced motion removes parallax and release wobble but keeps controls usable', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await open(page);
  expect(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  const point = await stagePoint(page,.385,.53);
  await page.mouse.move(point.x,point.y);await page.mouse.down();
  await page.mouse.move(point.x+80,point.y,{steps:5});
  await page.mouse.up();
  await expect(page.locator('.face-hit')).toHaveAttribute('data-stretch','0.000');
  await page.locator('#project-camera').scrollIntoViewIfNeeded();
  expect(await page.locator('.camera-window').evaluate(el=>getComputedStyle(el).transform)).toBe('none');
});

test('a usable static mascot is shown when WebGL is unavailable', async ({page}) => {
  await page.addInitScript(()=>{
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type,...args){return type==='webgl2'?null:getContext.call(this,type,...args)};
  });
  await page.goto('/');
  await expect(page.locator('.face-hit')).toHaveAttribute('data-fallback','true');
  const fallback = page.locator('.face-fallback img');
  await expect(fallback).toBeVisible();
  await expect(fallback).toHaveAttribute('src', /^\/assets\/base-[\w-]+\.webp$/);
  await expect.poll(() => fallback.evaluate(image => image.naturalWidth)).toBe(1024);
  await page.getByRole('button',{name:'Surprise the mascot'}).click();
  await expect(page.locator('.current-mood')).toHaveText('goofy');
  await expect(fallback).toHaveAttribute('src', /^\/assets\/x_tongue-[\w-]+\.webp$/);
  await expect.poll(() => fallback.evaluate(image => image.naturalWidth)).toBe(1024);
});

test('missing expression gracefully falls back without breaking interaction', async ({page}) => {
  await page.route(/\/assets\/g_ouch-[\w-]+\.webp$/, route=>route.abort());
  await open(page);
  const point = await stagePoint(page,.5,.2);
  await page.mouse.move(point.x,point.y);await page.mouse.down();
  await expect(page.locator('.face-hit')).toHaveAttribute('data-face','g_grimace');
  await page.mouse.up();
});

test('no-JavaScript fallback offers identity projects and email', async ({browser}) => {
  const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.getByRole('heading',{name:'Eswaramoorthy',exact:true})).toBeVisible();
  await expect(page.getByRole('link',{name:'explore my projects on GitHub'})).toBeVisible();
  await expect(page.getByRole('link',{name:'email me'})).toHaveAttribute('href','mailto:smeswaramoorthy@gmail.com');
  await context.close();
});

test('no sideways scrolling at fourteen widths and fitted desktop heading', async ({page}) => {
  await open(page);
  for(const width of [320,360,390,430,550,600,767,768,820,960,1024,1200,1440,1920]){
    await page.setViewportSize({width,height:1000});
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const bounds=await page.locator('.site-header nav,.hero-bio,.hero-aside,.contribution-copy,.career-role,.skill-group,.education-item,.project-copy,.contact-section').evaluateAll(elements=>elements.map(el=>({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right})));
    for(const b of bounds){expect(b.left).toBeGreaterThanOrEqual(-1);expect(b.right).toBeLessThanOrEqual(width+1)}
    if(width>=768)await expect.poll(()=>page.locator('h1').evaluate(el=>el.offsetWidth/el.parentElement.clientWidth)).toBeGreaterThan(.98);
  }
});

test('captures light dark and full-page visual evidence', async ({page},testInfo) => {
  await open(page);
  await page.screenshot({path:testInfo.outputPath('hero-light.png')});
  await page.screenshot({path:testInfo.outputPath('portfolio-full.png'),fullPage:true});
  await page.getByRole('button',{name:'Dark mode'}).click();
  await page.screenshot({path:testInfo.outputPath('hero-dark.png')});
  const point=await stagePoint(page,.385,.53);
  await page.mouse.move(point.x,point.y);await page.mouse.down();
  await page.mouse.move(Math.max(20,point.x-150),point.y-25,{steps:10});
  await expect.poll(async () => Number(await page.locator('.face-hit').getAttribute('data-stretch'))).toBeGreaterThan(.08);
  await page.screenshot({path:testInfo.outputPath('face-stretched.png')});
  await page.mouse.up();
});
