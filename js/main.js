// UI strings that JavaScript writes into the page, per page language (<html lang="de|en">)
const LANG = (document.documentElement.lang || 'en').slice(0, 2) === 'de' ? 'de' : 'en';
const UI = {
  en: { menuOpen: 'Open menu', menuClose: 'Close menu', copied: 'copied!', copyManually: 'press Ctrl+C' },
  de: { menuOpen: 'Menü öffnen', menuClose: 'Menü schließen', copied: 'kopiert!', copyManually: 'Strg+C drücken' }
}[LANG];

// Remember the language a visitor picks (used by the redirect on the root index.html)
document.querySelectorAll('.lang-switch a[hreflang]').forEach((a) => {
  a.addEventListener('click', () => {
    try { localStorage.setItem('lang', a.getAttribute('hreflang')); } catch { /* storage not available */ }
  });
});
try { localStorage.setItem('lang', LANG); } catch { /* storage not available */ }

// Hero collage: scale down to the available width so it is never cut off (CSS applies the scale on narrow screens)
(function () {
  const hero = document.querySelector('.hero');
  const collage = hero && hero.querySelector('.hero__collage');
  if (!collage) return;
  const COLLAGE_WIDTH = 598;
  function fit() {
    const s = Math.min(1, hero.clientWidth / COLLAGE_WIDTH);
    collage.style.setProperty('--s', s.toFixed(4));
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
})();

// Burger menu
(function () {
  const nav = document.querySelector('.nav');
  const toggle = nav && nav.querySelector('.nav__toggle');
  const menu = nav && nav.querySelector('.nav__links');
  if (!toggle || !menu) return;

  function setOpen(open, returnFocus) {
    nav.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? UI.menuClose : UI.menuOpen);
    if (!open && returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false, true);
  });
  // Leaving the mobile layout while the menu is open: close it so page scrolling is not locked
  window.matchMedia('(max-width: 680px)').addEventListener('change', (e) => {
    if (!e.matches) setOpen(false);
  });
})();

// Horizontal timeline driven by vertical scrolling
(function () {
  const story = document.querySelector('.story');
  const timeline = story && story.querySelector('.timeline');
  const track = timeline && timeline.querySelector('.timeline__track');
  if (!story || !track) return;

  const mq = window.matchMedia('(min-width: 681px) and (prefers-reduced-motion: no-preference)');
  let pin = null;
  let maxShift = 0;
  let holdStart = 0;
  let ticking = false;

  function update() {
    ticking = false;
    const top = story.getBoundingClientRect().top;
    const progress = maxShift > 0 ? Math.min(Math.max((-top - holdStart) / maxShift, 0), 1) : 0;
    track.style.transform = 'translate3d(' + (-progress * maxShift).toFixed(1) + 'px,0,0)';
  }

  function measure() {
    if (!pin) return;
    story.style.height = '';
    story.style.setProperty('--vw', document.documentElement.clientWidth + 'px');
    // end of travel: last card's right gap equals the first card's left gap
    const padLeft = parseFloat(getComputedStyle(timeline).paddingLeft) || 0;
    maxShift = Math.max(track.scrollWidth + padLeft - timeline.clientWidth, 0);
    // extra scroll distance so the timeline rests briefly at start and end
    holdStart = Math.round(window.innerHeight * 0.5);
    const holdEnd = Math.round(window.innerHeight * 0.5);
    story.style.height = (pin.offsetHeight + holdStart + maxShift + holdEnd) + 'px';
    update();
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  function enable() {
    if (pin) return;
    pin = document.createElement('div');
    pin.className = 'story__pin';
    while (story.firstChild) pin.appendChild(story.firstChild);
    story.appendChild(pin);
    story.classList.add('is-pinned');
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    document.fonts && document.fonts.ready.then(measure);
    measure();
  }

  function disable() {
    if (!pin) return;
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', measure);
    window.removeEventListener('load', measure);
    while (pin.firstChild) story.insertBefore(pin.firstChild, pin);
    pin.remove();
    pin = null;
    story.classList.remove('is-pinned');
    story.style.height = '';
    story.style.removeProperty('--vw');
    track.style.transform = '';
  }

  function sync() { mq.matches ? enable() : disable(); }
  mq.addEventListener('change', sync);
  sync();
})();

// Hero photos sway briefly (once, under 3s) when hovered
(function () {
  const pairs = [
    [document.querySelector('.polaroid'), document.querySelector('.polaroid')],
    [document.querySelector('.strip__inner'), document.querySelector('.strip')]
  ];
  pairs.forEach(function (pair) {
    const trigger = pair[0], target = pair[1];
    if (!trigger || !target) return;
    trigger.addEventListener('mouseenter', function () { target.classList.add('is-swaying'); });
    target.addEventListener('animationend', function () { target.classList.remove('is-swaying'); });
  });
})();

// Figma prototype: nothing is loaded from Figma until the visitor clicks (2-click embed)
document.querySelectorAll('.demo-consent').forEach((box) => {
  const btn = box.querySelector('[data-demo-load]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.className = 'demo-embed';
    frame.title = box.dataset.demoTitle || '';
    frame.allowFullscreen = true;
    frame.src = box.dataset.demoSrc;
    box.replaceWith(frame);
    frame.focus();
  });
});

// Copy buttons: <button data-copy="element-id"> copies that element's text
document.querySelectorAll('[data-copy]').forEach((btn) => {
  const target = document.getElementById(btn.dataset.copy);
  if (!target) return;
  const label = btn.textContent;
  // Fallback for browsers/contexts without Clipboard API permission: select the text and use execCommand
  const legacyCopy = () => {
    const range = document.createRange();
    range.selectNodeContents(target);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    sel.removeAllRanges();
    return ok;
  };
  btn.addEventListener('click', async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      ok = true;
    } catch {
      ok = legacyCopy();
    }
    btn.textContent = ok ? UI.copied : UI.copyManually;
    setTimeout(() => { btn.textContent = label; }, 1800);
  });
});
