/* Small static renders of the visitor's current look: the logo face, the floating buddy,
   and the browser-tab icon. All of them redraw whenever the look changes. */
import { moji } from './moji.js';
import { MM } from './store.js';

// Head-and-shoulders crop, as Anderson's logo uses.
export const HEAD_VIEW = '40 10 320 320';

export function Mini(el, prefix, view = HEAD_VIEW, o = {}) {
  if (!el) return;
  const r = () => { el.innerHTML = moji(MM.st, prefix, view, o); };
  MM.on(r); r();
}

/** Keeps the favicon in step with the avatar. */
export function liveFavicon() {
  let link = document.querySelector('link[rel="icon"]');
  if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
  let t = 0;
  const paint = () => {
    // a dark disc behind the face so it reads on light and dark tab strips
    const face = moji(MM.st, 'V', HEAD_VIEW).replace(
      /<svg ([^>]*)>/,
      '<svg $1 width="64" height="64"><circle cx="200" cy="170" r="160" fill="#0b0b0d"/>',
    );
    link.type = 'image/svg+xml';
    link.href = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(face)}`;
  };
  MM.on(() => { clearTimeout(t); t = setTimeout(paint, 120); });
  paint();
}
