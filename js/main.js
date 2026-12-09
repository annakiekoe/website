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

// Navigation links on the same page jump straight to the section (all other anchors keep the smooth scrolling from the CSS)
document.querySelectorAll('.nav__links a[href^="#"]').forEach((a) => {
  a.addEventListener('click', () => {
    const root = document.documentElement;
    root.classList.add('jump');
    setTimeout(() => root.classList.remove('jump'), 100);
  });
});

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

  // Picks the largest image size (418px down to 300px) for which heading, intro and cards
  // fit on the screen at once. Returns false if even 300px does not fit.
  function fit() {
    const intro = pin.querySelector('.story__intro');
    const item = track.querySelector('.tl-item');
    const head = item.querySelector('.tl-head');
    const card = item.querySelector('.tl-card');
    const texts = track.querySelectorAll('.tl-card__text');
    const num = function (el, prop) { return parseFloat(getComputedStyle(el)[prop]) || 0; };
    const availW = document.documentElement.clientWidth - 2 * num(timeline, 'paddingLeft');
    const cardExtra = num(card, 'paddingTop') + num(card, 'paddingBottom') + num(card, 'borderTopWidth') + num(card, 'borderBottomWidth');
    story.style.removeProperty('--card-h');
    const chrome = num(pin, 'paddingTop') + num(pin, 'paddingBottom')
      + intro.offsetHeight + num(intro, 'marginBottom')
      + num(timeline, 'paddingBottom')
      + head.offsetHeight + num(head, 'marginBottom')
      + cardExtra;
    const availH = pin.clientHeight - chrome;
    const MAX = 418, MIN = 300, FIXED = 76; // FIXED: gap image/text (24) + card padding and border (52)
    const sizes = [];
    for (let s = MAX; s > MIN; s -= 6) sizes.push(s);
    sizes.push(MIN);
    for (let i = 0; i < sizes.length; i++) {
      const img = sizes[i];
      const room = availW - img - FIXED;
      const widths = [418, 500, 600];
      for (let j = 0; j < widths.length; j++) {
        const txt = Math.min(widths[j], room);
        if (txt < 260) break;
        story.style.setProperty('--img', img + 'px');
        story.style.setProperty('--txt', txt + 'px');
        let textH = 0;
        texts.forEach(function (t) { textH = Math.max(textH, t.offsetHeight); });
        if (Math.max(img, textH) <= availH) {
          // every card gets the height of the tallest one (content + card padding and border)
          story.style.setProperty('--card-h', (Math.max(img, textH) + cardExtra) + 'px');
          return true;
        }
        if (txt === room) break;
      }
    }
    return false;
  }

  function measure() {
    story.style.height = '';
    story.style.setProperty('--vw', document.documentElement.clientWidth + 'px');
    if (!fit()) return false;
    // end of travel: last card's right gap equals the first card's left gap
    const padLeft = parseFloat(getComputedStyle(timeline).paddingLeft) || 0;
    maxShift = Math.max(track.scrollWidth + padLeft - timeline.clientWidth, 0);
    // extra scroll distance so the timeline rests briefly at start and end
    holdStart = Math.round(window.innerHeight * 0.5);
    const holdEnd = Math.round(window.innerHeight * 0.5);
    story.style.height = (pin.offsetHeight + holdStart + maxShift + holdEnd) + 'px';
    update();
    return true;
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
  }

  function disable() {
    if (!pin) return;
    window.removeEventListener('scroll', onScroll);
    while (pin.firstChild) story.insertBefore(pin.firstChild, pin);
    pin.remove();
    pin = null;
    story.classList.remove('is-pinned');
    story.style.height = '';
    ['--vw', '--img', '--txt', '--card-h'].forEach(function (v) { story.style.removeProperty(v); });
    track.style.transform = '';
  }

  // Horizontal and pinned if the screen is big enough, otherwise the vertical (mobile) layout
  function sync() {
    story.classList.remove('is-stacked');
    if (!mq.matches) { disable(); return; }
    enable();
    if (!measure()) { disable(); story.classList.add('is-stacked'); }
  }

  let raf = 0;
  function onResize() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; sync(); }); }

  mq.addEventListener('change', sync);
  window.addEventListener('resize', onResize);
  window.addEventListener('load', sync);
  document.fonts && document.fonts.ready.then(sync);
  sync();
})();

// Project cards side by side: each whole project (pin, card, 32px gap above and below) fits on screen,
// the image shrinks down to 350px if needed, and all cards get the height of the tallest one
(function () {
  const cards = document.querySelectorAll('.project__card');
  if (!cards.length) return;
  const mq = window.matchMedia('(min-width: 1101px)');
  const root = document.documentElement;
  const GAP = 32, MIN_IMG = 350;
  let raf = 0;

  function reset() {
    root.style.removeProperty('--pimg');
    root.style.removeProperty('--project-h');
  }

  function layout() {
    raf = 0;
    reset();
    if (!mq.matches) return;
    const num = function (el, prop) { return parseFloat(getComputedStyle(el)[prop]) || 0; };
    const card = cards[0];
    const pin = card.parentElement.querySelector('.project__pin');
    const pinNet = pin ? pin.offsetHeight + num(pin, 'marginBottom') : 0;
    const cardExtra = num(card, 'paddingTop') + num(card, 'paddingBottom') + num(card, 'borderTopWidth') + num(card, 'borderBottomWidth');
    const avail = window.innerHeight - 2 * GAP - pinNet - cardExtra;
    root.style.setProperty('--pimg', Math.max(MIN_IMG, Math.floor(avail)) + 'px');
    let tallest = 0;
    cards.forEach(function (c) { tallest = Math.max(tallest, c.offsetHeight); });
    root.style.setProperty('--project-h', tallest + 'px');
  }

  function schedule() { if (!raf) raf = requestAnimationFrame(layout); }

  mq.addEventListener('change', schedule);
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  document.fonts && document.fonts.ready.then(schedule);
  layout();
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
