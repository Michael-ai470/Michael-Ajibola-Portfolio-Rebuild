/* Shared page chrome for the home page and every case study:
   top bar with the live avatar logo, the menu drawer, film grain, live favicon. */
import { content as c } from './content.js';
import { Mini, liveFavicon } from './avatar/mini.js';

// A section title with its number tag. The last word and the tag are kept together.
export const dsTitle = (text, n) => {
  const t = String(text).trim(), i = t.lastIndexOf(' ');
  const head = i < 0 ? '' : esc(t.slice(0, i + 1)), last = esc(i < 0 ? t : t.slice(i + 1));
  return `${head}<span class="ds-last">${last}<span class="ds-n" aria-hidden="true">${n}</span></span>`;
};

export const esc = (s) =>
  String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

export const arrowIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function chromeMarkup() {
  return `
  <div class="grain" aria-hidden="true"></div>
  <header class="topbar">
    <a class="logo" href="/#top" aria-label="${esc(c.firstName)} ${esc(c.lastName)}, home">
      <span class="logo__face" id="logoFace"></span><span>${esc(c.logoText)}</span>
    </a>
    <p class="topbar__location">${esc(c.location)}</p>
    <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">
      <span></span><span></span><span></span>
    </button>
  </header>

  <div class="drawer-backdrop" hidden></div>
  <nav class="drawer" id="drawer" aria-label="Main menu" aria-hidden="true" inert>
    <button class="drawer__close" type="button" aria-label="Close menu">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
    <ul class="drawer__links">
      ${c.nav.map((n, i) => `<li style="--i:${i}"><a href="${esc(n.href)}"><span class="drawer__num">0${i + 1}</span>${esc(n.label)}</a></li>`).join('')}
    </ul>
    <div class="drawer__foot">
      <a class="drawer__mail" href="mailto:${esc(c.email)}">${esc(c.email)} ${arrowIcon}</a>
      <ul class="drawer__socials">${c.socials.map((s) => `<li><a href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul>
    </div>
  </nav>`;
}

export function initChrome() {
  Mini(document.querySelector('#logoFace'), 'L');
  liveFavicon();

  const topbar = document.querySelector('.topbar');
  const onScroll = () => topbar.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = document.querySelector('.menu-btn');
  const drawer = document.querySelector('.drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const closeBtn = drawer.querySelector('.drawer__close');

  function setMenu(open) {
    document.documentElement.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.inert = !open;
    if (open) {
      backdrop.hidden = false;
      requestAnimationFrame(() => backdrop.classList.add('is-visible'));
      closeBtn.focus();
    } else {
      backdrop.classList.remove('is-visible');
      setTimeout(() => { if (!drawer.classList.contains('is-open')) backdrop.hidden = true; }, 400);
      menuBtn.focus();
    }
    drawer.classList.toggle('is-open', open);
  }
  menuBtn.addEventListener('click', () => setMenu(true));
  closeBtn.addEventListener('click', () => setMenu(false));
  backdrop.addEventListener('click', () => setMenu(false));
  drawer.querySelectorAll('.drawer__links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setMenu(false);
  });
}
