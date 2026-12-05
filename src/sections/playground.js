/* Playground: three live panels, modelled on the Anderson portfolio's Orra takeover.
   Wide screens with a mouse: the section sits in the page as a card, grows to fill the screen
   as it reaches the top, pins, and one scroll position drives a timeline of holds (a panel
   plays its effect) and moves (slide to the next), then settles back into a card as it leaves.
   Phones, tablets and reduced motion: swipeable tiles, nothing pinned. */
import { esc } from '../chrome.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (u) => (u = clamp(u), u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const ico = (d) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ARROW = '<path d="M5 12h14M13 6l6 6-6 6"/>';

const WORDS = 'Motion should guide the eye, not perform for it. Everything I animate stays readable without scripts, calms down when your device asks for less motion, and never moves what you are trying to read.'.split(' ');
const PHOTOS = [34, 37, 38, 40];

// hold (d) and move (m) segments, in screen-heights of scroll
const SEG = [['d', 1.3], ['m', 0.8], ['d', 1.4], ['m', 0.8], ['d', 1.5]];
const U = SEG.reduce((s, x) => s + x[1], 0);

export function playgroundMarkup() {
  const pic = (n, i) => `<figure class="rf-pic"><img src="/play/work-${n}-640.webp" srcset="/play/work-${n}-640.webp 640w, /play/work-${n}-1280.webp 1280w" sizes="240px" alt="Portrait ${i + 1} from the Mide Shotzx studio" width="1280" height="1708" decoding="async"></figure>`;
  return `
  <section class="pg" id="playground" aria-labelledby="pgH">
    <div class="pg-pin">
      <div class="pg-track">

        <article class="pg-p pg-p1">
          <div class="pg-copy">
            <p class="pg-eye">03 — Playground</p>
            <h2 id="pgH">Don't take my word for it. <em>Try it.</em></h2>
            <p class="pg-light" aria-label="${esc(WORDS.join(' '))}">${WORDS.map((w) => `<span aria-hidden="true">${esc(w)} </span>`).join('')}</p>
          </div>
          <div class="pg-stage pg-motion">
            <button type="button" class="magnet" data-magnet><span>Pull me</span></button>
            <div class="pg-roll"><b data-roll="53">53</b><span>motion recipes in my open-source kit</span></div>
            <a class="pg-link" href="/work/motion-kit/">How the kit works ${ico(ARROW)}</a>
          </div>
        </article>

        <article class="pg-p pg-p2">
          <div class="pg-copy">
            <p class="pg-n">02 · Responsive</p>
            <h3>Every screen, <em>no blurry photos.</em></h3>
            <p>The Mide Shotzx hero, rebuilt live from the studio's own photographs. Four frames on a wide screen, two on a tablet, one on a phone, and each photo is never drawn larger than its file.</p>
            <label class="rf-ctl"><span>Screen width <b data-rf-w>1440px</b></span><input type="range" min="360" max="1440" value="1440" step="1" data-rf-range aria-label="Screen width"></label>
            <p class="rf-read" data-rf-read aria-live="polite"></p>
          </div>
          <div class="pg-stage rf-stage">
            <div class="rf-frame" data-rf-frame>
              <div class="rf-screen" data-rf-screen>
                <div class="rf-hero">${PHOTOS.map(pic).join('')}<p class="rf-title">Portraits that <em>feel alive.</em></p></div>
              </div>
            </div>
          </div>
        </article>

        <article class="pg-p pg-p3">
          <div class="pg-copy">
            <p class="pg-n">03 · Before and after</p>
            <h3>2025 to 2026, <em>same studio.</em></h3>
            <p>My first Mide Shotzx site stretched one 960px photo across the whole screen. The rebuild shows four, each near its own size. <span class="pg-only-pin">Keep scrolling to wipe from one to the other.</span><span class="pg-only-tile">Drag the line to compare.</span></p>
            <a class="pg-link" href="/work/mide-shotzx/">Read the case study ${ico(ARROW)}</a>
          </div>
          <div class="pg-stage ba">
            <div class="ba-frame" data-ba>
              <img class="ba-img" src="/play/mide-2025.webp" alt="The 2025 Mide Shotzx home page: one photo stretched across the screen" width="1800" height="1125" decoding="async">
              <img class="ba-img ba-after" src="/play/mide-2026.webp" alt="The 2026 Mide Shotzx home page: four photos side by side" width="1800" height="1125" decoding="async">
              <span class="ba-tag ba-tag--l">2025</span><span class="ba-tag ba-tag--r">2026</span>
              <span class="ba-line" aria-hidden="true"><b>2025 ◂ ▸ 2026</b></span>
              <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Compare 2025 and 2026" data-ba-range>
            </div>
          </div>
        </article>
      </div>
      <div class="pg-prog" aria-hidden="true"><span data-pg-count>01 / 03</span><i></i></div>
    </div>
    <div class="pg-dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
  </section>`;
}

export function initPlayground() {
  const sc = document.querySelector('#playground'); if (!sc) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (q) => sc.querySelector(q);
  const words = [...sc.querySelectorAll('.pg-light span')];
  const count = $('[data-pg-count]'), prog = $('.pg-prog');

  /* ── panel 1: words light up, a magnetic button, a number that counts ── */
  const light = (p) => { const n = Math.round(clamp(p) * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n)); };
  const mag = $('[data-magnet]');
  if (mag) {
    const zone = mag.parentElement;
    zone.addEventListener('pointermove', (e) => {
      if (reduce.matches) return;
      const b = mag.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
      const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 260);
      mag.style.transform = `translate(${dx * 0.35 * pull}px, ${dy * 0.35 * pull}px)`;
      mag.firstElementChild.style.transform = `translate(${dx * 0.15 * pull}px, ${dy * 0.15 * pull}px)`;
    });
    zone.addEventListener('pointerleave', () => { mag.style.transform = ''; mag.firstElementChild.style.transform = ''; });
  }
  const roll = $('[data-roll]');
  const rollTo = (p) => { if (roll) roll.textContent = Math.round(+roll.dataset.roll * ease(p)); };

  /* ── panel 2: a real screen width, laid out at its on-screen size ── */
  const range = $('[data-rf-range]'), rframe = $('[data-rf-frame]'), screen = $('[data-rf-screen]'), read = $('[data-rf-read]'), wOut = $('[data-rf-w]');
  const imgs = [...rframe.querySelectorAll('img')];
  let lastDrawnW = 0, lastAvail = -1;
  function reflow() {
    const avail = rframe.parentElement.clientWidth, frameH = rframe.clientHeight || 400;
    const v = +range.value, k = Math.min(1, avail / v);
    rframe.style.width = screen.style.width = `${Math.round(v * k)}px`;
    screen.style.height = `${frameH}px`;
    screen.style.setProperty('--k', k.toFixed(4));
    const cols = v >= 1024 ? 4 : v >= 640 ? 2 : 1;          // Mide Shotzx: four, two on tablet, one on phone
    rframe.dataset.cols = cols;
    // object-fit: cover, so a tall narrow frame is filled by height: ask for a file wide enough for that
    const drawnW = Math.max((v * k) / cols, frameH * (1280 / 1708));
    const sz = `${Math.ceil(drawnW)}px`;
    imgs.forEach((im) => { if (im.getAttribute('sizes') !== sz) im.sizes = sz; }); // re-setting restarts the download
    lastDrawnW = drawnW;
    wOut.textContent = `${v}px`;
    readout();
  }
  function readout() {
    requestAnimationFrame(() => {
      const cols = +rframe.dataset.cols, dpr = devicePixelRatio || 1;
      const fw = (imgs[0].currentSrc || '').includes('1280') ? 1280 : 640, scale = (lastDrawnW * dpr) / fw;
      read.innerHTML = `${cols} ${cols === 1 ? 'photo' : 'photos'} · the browser chose the <b>${fw}px file</b>, drawn at <b class="${scale <= 1.15 ? 'ok' : 'warn'}">${scale.toFixed(2)}×</b> its size${scale <= 1.15 ? ' ✓' : ''}`;
    });
  }
  range.addEventListener('input', reflow);
  imgs.forEach((im) => im.addEventListener('load', readout));
  new ResizeObserver(() => { const a = rframe.parentElement.clientWidth; if (a !== lastAvail) { lastAvail = a; reflow(); } }).observe(rframe.parentElement);

  /* ── panel 3: before and after ── */
  const ba = $('[data-ba]'), baRange = $('[data-ba-range]');
  const wipe = (pct) => ba.style.setProperty('--w', `${clamp(pct, 0, 100)}%`);
  baRange.addEventListener('input', () => wipe(+baRange.value));
  wipe(50);

  /* ── pinned takeover ── */
  let pinned = false, raf = 0, lastScrollDriven = -1;
  const startOf = (k) => SEG.slice(0, k).reduce((s, x) => s + x[1], 0);
  function frame() {
    raf = 0; if (!pinned) return;
    const r = sc.getBoundingClientRect(), vh = innerHeight;
    const u = clamp(-r.top / vh, 0, U);
    // track position: holds sit on a panel, moves ease to the next
    let pos = 0, acc = 0, moves = 0;
    for (let k = 0; k < SEG.length; k++) {
      const [t, len] = SEG[k];
      if (u < acc + len || k === SEG.length - 1) { const f = clamp((u - acc) / len); pos = t === 'd' ? moves : moves + ease(f); break; }
      acc += len; if (t === 'm') moves++;
    }
    sc.style.setProperty('--x', `${(-pos * 100).toFixed(3)}vw`);
    // panel 1: the whole paragraph lights during the first hold, before anything moves
    light(clamp((u - 0.05) / (SEG[0][1] - 0.3)));
    rollTo(clamp(u / (SEG[0][1] * 0.8)));
    // panel 2: scrolling through its hold sweeps the screen from desktop to phone
    const f2 = clamp((u - startOf(2) - 0.1) / (SEG[2][1] - 0.3));
    const v = Math.round(1440 - (1440 - 360) * ease(f2));
    if (v !== lastScrollDriven) { lastScrollDriven = v; range.value = String(v); reflow(); }
    // panel 3: the wipe runs while it holds
    wipe((1 - ease(clamp((u - startOf(4) - 0.1) / (SEG[4][1] - 0.45)))) * 100);
    // chrome
    prog.style.setProperty('--p', (u / U).toFixed(4));
    count.textContent = `${String(Math.round(pos) + 1).padStart(2, '0')} / 03`;
    document.documentElement.classList.toggle('pg-on', r.top <= 0 && r.bottom >= vh);
    // arrival and exit: a card in the page, full screen while pinned, a card again as it leaves
    const inE = ease(clamp(1 - r.top / vh)), outE = ease(clamp((r.bottom - vh * 0.08) / (vh * 0.92))), e = Math.min(inE, outE);
    const s0 = Math.min(1, Math.min(innerWidth - 64, 1240) / innerWidth), s = 1 - (1 - e) * (1 - s0);
    sc.style.setProperty('--s', s.toFixed(4));
    sc.style.setProperty('--r', `${((1 - e) * 40 / s).toFixed(2)}px`);
  }
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };

  /* ── tiles (phones, tablets, reduced motion) ── */
  const track = $('.pg-track'), dots = [...sc.querySelectorAll('.pg-dots i')], panels = [...sc.querySelectorAll('.pg-p')];
  let auto = 0, held = false, lit = false;
  const step = () => panels[0].getBoundingClientRect().width + 14;
  const tileAt = () => Math.round(track.scrollLeft / step());
  const paintDots = () => { const i = Math.min(panels.length - 1, tileAt()); dots.forEach((d, j) => d.classList.toggle('on', j === i)); };
  track.addEventListener('scroll', () => { if (!pinned) requestAnimationFrame(paintDots); }, { passive: true });
  const stopAuto = () => { held = true; clearInterval(auto); };
  ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((ev) => track.addEventListener(ev, stopAuto, { passive: true }));
  const tileIO = new IntersectionObserver((es) => es.forEach((en) => {
    if (pinned) return;
    clearInterval(auto);
    if (en.isIntersecting && !held && !reduce.matches) auto = setInterval(() => {
      const i = tileAt(), n = i >= panels.length - 1 ? 0 : i + 1;
      track.scrollTo({ left: n * step(), behavior: 'smooth' });
    }, 6500);
    if (en.isIntersecting && !lit) { // panel 1 plays once, the first time it is seen
      lit = true;
      if (reduce.matches) { light(1); rollTo(1); return; }
      const t0 = performance.now();
      const run = (t) => { const p = clamp((t - t0) / 2600); light(p); rollTo(clamp(p * 1.3)); if (p < 1) requestAnimationFrame(run); };
      requestAnimationFrame(run);
    }
  }), { threshold: 0.55 });

  function mode() {
    const want = matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches && !reduce.matches;
    if (want === pinned && sc.dataset.mode) { if (pinned) onScroll(); return; }
    pinned = want; sc.dataset.mode = pinned ? 'pin' : 'tiles';
    sc.classList.toggle('pin', pinned);
    if (pinned) {
      sc.style.setProperty('--pg-h', `${(U + 1) * 100}vh`);
      tileIO.disconnect(); clearInterval(auto);
      light(0); rollTo(0);
      addEventListener('scroll', onScroll, { passive: true }); onScroll();
    } else {
      removeEventListener('scroll', onScroll);
      document.documentElement.classList.remove('pg-on');
      ['--x', '--s', '--r', '--pg-h'].forEach((p) => sc.style.removeProperty(p));
      range.value = '1440'; reflow(); baRange.value = '50'; wipe(50);
      if (!lit) { light(0); rollTo(0); }
      tileIO.observe(track);
    }
  }
  addEventListener('resize', () => { mode(); onScroll(); });
  reduce.addEventListener?.('change', mode);
  mode();
  reflow();
}
