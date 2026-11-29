// Contact details from podatki.js
document.querySelectorAll('[data-site]').forEach(el => {
  const key = el.dataset.site;
  el.innerHTML = PODATKI[key];
  if (key === 'phone') el.href = 'tel:' + PODATKI.phone.replace(/\s/g, '');
  if (key === 'email') el.href = 'mailto:' + PODATKI.email;
});

const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const heroMedia = document.querySelector('.hero-media');
const band = document.querySelector('.band');
const bandMedia = document.querySelector('.band-media');
const fab = document.querySelector('.fab');
const contact = document.getElementById('kontakt');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Header background, floating button, parallax
function onScroll() {
  const y = scrollY;
  header.classList.toggle('scrolled', y > 40);
  const c = contact.getBoundingClientRect();
  fab.classList.toggle('show', y > hero.offsetHeight * 0.7 && (c.top > innerHeight || c.bottom < 0));

  if (reduceMotion) return;
  heroMedia.style.transform = `translateY(${y * 0.3}px)`;
  const r = band.getBoundingClientRect();
  bandMedia.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.07}px)`;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
document.getElementById('navToggle').addEventListener('click', () => {
  document.body.classList.toggle('nav-open');
});
document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => {
  document.body.classList.remove('nav-open');
}));

// Fade sections in as they scroll into view
const revealObserver = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.transitionDelay = `${Math.min(i, 5) * 90}ms`;
    e.target.classList.add('in');
    revealObserver.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Phones have no hover: light up cards/steps/quotes as they pass the middle of the screen
if (!matchMedia('(hover: hover)').matches) {
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('is-active', e.isIntersecting));
  }, { rootMargin: '-38% 0px -38% 0px' });
  document.querySelectorAll('.card, .step, .quote').forEach(el => activeObserver.observe(el));
}

// FAQ: smooth open/close, one question open at a time
document.querySelectorAll('.faq-list details').forEach(item => {
  const body = item.querySelector('.faq-body');
  const animation = { duration: reduceMotion ? 0 : 550, easing: 'cubic-bezier(.22, .61, .36, 1)' };

  item.querySelector('summary').addEventListener('click', e => {
    e.preventDefault();
    if (item.classList.contains('is-open')) {
      item.classList.remove('is-open');
      body.animate({ height: [body.offsetHeight + 'px', '0px'] }, animation).onfinish = () => { item.open = false; };
    } else {
      document.querySelectorAll('.faq-list .is-open summary').forEach(s => s.click());
      item.open = true;
      requestAnimationFrame(() => item.classList.add('is-open'));
      body.animate({ height: ['0px', body.scrollHeight + 'px'] }, animation);
    }
  });
});
