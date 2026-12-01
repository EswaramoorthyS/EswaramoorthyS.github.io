const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function closeMenu({ restoreFocus = false } = {}) {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mobileNav.hidden = true;
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener('click', () => {
  const opening = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(opening));
  menuToggle.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  mobileNav.hidden = !opening;
});

mobileNav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  closeMenu();
  // The clicked link is about to be hidden. Move keyboard focus to its destination.
  const section = document.querySelector(link.hash);
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileNav.hidden) closeMenu({ restoreFocus: true });
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header') && !mobileNav.hidden) closeMenu();
});

const desktopMedia = window.matchMedia('(min-width: 700px)');
desktopMedia.addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});

const heroVisual = document.querySelector('.hero-visual');
const platformButtons = document.querySelectorAll('[data-platform]');
platformButtons.forEach((button) => {
  button.addEventListener('click', () => {
    heroVisual.dataset.view = button.dataset.platform;
    platformButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  });
});

const filterButtons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project');
const filterStatus = document.querySelector('#filter-status');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;
    projects.forEach((project) => {
      const visible = filter === 'all' || project.dataset.category === filter;
      project.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    filterStatus.textContent = `Showing ${filter === 'all' ? 'all ' : ''}${visibleCount} ${filter === 'all' ? '' : `${filter} `}project${visibleCount === 1 ? '' : 's'}.`;

    // Removing earlier projects can put the selected result above the viewport.
    // Keep the result and its filters together without moving keyboard focus.
    const firstVisibleProject = [...projects].find(project => !project.hidden);
    const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
    if (firstVisibleProject && firstVisibleProject.getBoundingClientRect().top < headerBottom + 16) {
      document.querySelector('.work-layout').scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  });
});

const copyButton = document.querySelector('.copy-email');
const copyLabel = copyButton.querySelector('span');
const copyStatus = document.querySelector('.copy-status');
let copyReset;
copyButton.addEventListener('click', async () => {
  clearTimeout(copyReset);
  copyButton.disabled = true;
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText('smeswaramoorthy@gmail.com');
    copyLabel.textContent = 'Copied!';
    copyStatus.textContent = 'Email address copied to clipboard.';
  } catch {
    copyLabel.textContent = 'Use email link';
    copyStatus.textContent = 'Could not copy. Select the email address or use the email link.';
  } finally {
    copyButton.disabled = false;
    copyReset = setTimeout(() => {
      copyLabel.textContent = 'Copy email';
      copyStatus.textContent = '';
    }, 3500);
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Native scrolling remains in control. Only the hero artwork moves, at most 18px.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
let scrollScheduled = false;
let heroVisible = true;

function updateHero() {
  scrollScheduled = false;
  const offset = reducedMotion.matches ? 0 : Math.min(window.scrollY * 0.035, 18);
  heroVisual.style.setProperty('--scroll-offset', `${offset.toFixed(2)}px`);
}

window.addEventListener('scroll', () => {
  if (reducedMotion.matches || !heroVisible || scrollScheduled) return;
  scrollScheduled = true;
  requestAnimationFrame(updateHero);
}, { passive: true });
reducedMotion.addEventListener('change', updateHero);

if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    if (heroVisible) updateHero();
  }).observe(hero);

  const navLinks = document.querySelectorAll('[data-nav]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.dataset.nav === entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      if (entry.target.id === 'home') navLinks.forEach((link) => link.removeAttribute('aria-current'));
    });
  }, { rootMargin: '-15% 0px -55% 0px' });
  document.querySelectorAll('#home, #work, #about, #contact').forEach((section) => sectionObserver.observe(section));
}
