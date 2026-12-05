/* Animated avatar: follows the cursor (layered parallax + eyes), bobs, blinks, reacts.
   Ported from the Anderson portfolio (core.js: Stage). */
import { moji } from './moji.js';
import { MM } from './store.js';

export function Stage(el, prefix = 'F', view = '-10 -20 420 500') {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAXX = 10, MAXY = 6, PUPX = 4, PUPY = 2.4;
  let svg = null, over = null, overT = 0, tx = 0, ty = 0, cx = 0, cy = 0, t = 0, prev = performance.now(), visible = true;
  const clamp = (v) => Math.max(-1, Math.min(1, v));

  function pose(dx, dy, tt) {
    if (!svg) return;
    const bob = tt ? Math.sin((tt * 2 * Math.PI) / 3.6) * 1.4 : 0;
    for (const g of svg.querySelectorAll('[data-z]')) {
      const z = +g.dataset.z;
      g.setAttribute('transform', `translate(${(dx * z).toFixed(2)} ${(dy * z + bob * (0.3 + z * 0.7)).toFixed(2)})`);
    }
    const eyes = svg.querySelector('.eyes');
    if (eyes) {
      const ph = (tt % 4.2) / 4.2;
      const k = tt > 0 && ph > 0.955 ? Math.abs(Math.cos(((ph - 0.955) / 0.045) * Math.PI)) : 1;
      const sy = Math.max(0.08, k);
      eyes.setAttribute('transform', `translate(0 ${(214 * (1 - sy)).toFixed(2)}) scale(1 ${sy.toFixed(3)})`);
      for (const c of eyes.querySelectorAll('.iris'))
        c.setAttribute('transform', `translate(${((dx / MAXX) * PUPX).toFixed(2)} ${((dy / MAXY) * PUPY).toFixed(2)})`);
    }
  }
  function render() {
    el.innerHTML = moji(MM.st, prefix, view, over ? { mood: over } : {});
    svg = el.querySelector('svg');
    pose(cx * MAXX, cy * MAXY, t);
  }
  function react(m, ms = 1100) {
    over = m; render();
    clearTimeout(overT);
    overT = setTimeout(() => { over = null; render(); }, ms);
  }
  function hold(m) { clearTimeout(overT); if (over === m) return; over = m; render(); }

  addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * 0.42;
    const dx = e.clientX - x, dy = e.clientY - y;
    tx = clamp(dx / Math.max(240, dx < 0 ? x : innerWidth - x));
    ty = clamp(dy / Math.max(240, dy < 0 ? y : innerHeight - y));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { tx = ty = 0; });
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(el);

  function frame(now) {
    const dt = Math.min(0.1, (now - prev) / 1000); prev = now;
    if (visible && !reduce) {
      t = now / 1000;
      const k = 1 - Math.exp(-dt * 6);
      cx += (tx - cx) * k; cy += (ty - cy) * k;
      pose(cx * MAXX, cy * MAXY, t);
    }
    requestAnimationFrame(frame);
  }
  MM.on(render); render(); requestAnimationFrame(frame);
  return { render, react, hold, el };
}
