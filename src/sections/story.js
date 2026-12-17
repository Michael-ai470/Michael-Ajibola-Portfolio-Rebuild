/* Playground: three projects told as one story, after the "Moniepoint Access" takeover on the
   Anderson portfolio. Each project has four beats. A headline changes per beat, a caption lights up
   word by word, and a coded laptop and phone pose and scroll through the real site. When a project
   ends, it shrinks into a card and the next project's card slides in and opens up.

   Wide screens: the section arrives as a card, grows to fill the screen, pins while you scroll,
   and settles back into a card as it leaves. Scroll progress is damped, and every state is a
   pure function of that progress, so scrolling back plays everything in reverse.
   Phones and portrait tablets: no pinning. The card plays on its own like stories; tap or swipe
   to move, hold to pause. With reduced motion it waits for a tap. */
import { esc } from '../chrome.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - clamp(t), 3);
const inout = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const lerp = (a, b, t) => a + (b - a) * t;
const ico = (d) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const OUT = '<path d="M7 17 17 7M8 7h9v9"/>';
const ARROW = '<path d="M5 12h14M13 6l6 6-6 6"/>';

const W = (slug, f) => `/work/${slug}/${f}.webp`;
const D = [1800, 1125], M = [780, 1688]; // capture sizes: desktop and phone

/* Rig poses, in units of 1% of the rig's height. l = laptop, p = phone. */
const POSE = {
  rise:  { lx: 0,   ly: 46, ls: 0.86, lo: 0,    px: 34, py: 60, ps: 0.9,  po: 0, pr: 0 },
  intro: { lx: 0,   ly: 0,  ls: 0.92, lo: 1,    px: 34, py: 16, ps: 0.86, po: 0, pr: 0 },
  lap:   { lx: -6,  ly: -2, ls: 1,    lo: 1,    px: 56, py: 18, ps: 0.84, po: 1, pr: 4 },
  phone: { lx: -34, ly: -6, ls: 0.78, lo: 0.4,  px: 26, py: 0,  ps: 1.22, po: 1, pr: 0 },
  duo:   { lx: -12, ly: -2, ls: 0.94, lo: 1,    px: 50, py: 12, ps: 1,    po: 1, pr: -3 },
};

/* The stories. Screens: `lap` and `ph` name a strip of captures shown in that screen, scrolled
   from `from` to `to` (in screens) during the beat. `wipe` crossfades two captures with a moving edge.
   `chip` counts a real number up or down. Every figure comes from the case studies. */
const STORIES = [
  {
    id: 'mide-shotzx', name: 'Mide Shotzx', kind: 'Photo & film studio', live: 'https://mide-shotzx.vercel.app',
    bg: '#0F0B06', glow: 'rgba(227,174,85,.32)', acc: '#E8B45C',
    strips: {
      home: [W('mide-shotzx', 'hero-desktop'), W('mide-shotzx', 'rail-desktop'), W('mide-shotzx', 'films-grid-desktop'), W('mide-shotzx', 'services-index-desktop')],
      m: [W('mide-shotzx', 'hero-mobile'), W('mide-shotzx', 'rail-mobile'), W('mide-shotzx', 'contact-mobile')],
    },
    wipe: ['/play/mide-2025.webp', '/play/mide-2026.webp', '2025', '2026'],
    beats: [
      { h: 'Mide Shotzx<em>.</em>', xl: 1, say: 'A photography and film studio in Akure. Client work, live since 2025.', pose: 'intro', lap: ['home', 0, 0], ph: ['m', 0, 0] },
      { h: 'Every photo, sharp.', say: 'Fifty-six portraits, each sent at the size your screen needs. Never stretched, never blurry.', pose: 'lap', lap: ['home', 0, 3], ph: ['m', 0, 0], chip: ['Photos in the portfolio', 0, 56] },
      { h: 'Built for thumbs.', say: 'On a phone it is one photo per frame, and every menu sits within reach.', pose: 'phone', lap: ['home', 3, 3], ph: ['m', 0, 2] },
      { h: '2025 <em>→</em> 2026', say: 'Same studio, new design system: almost half the CSS, 2,112 lines down to 1,149, so it is quicker to load and to change.', pose: 'duo', lap: ['wipe'], ph: ['m', 2, 2], chip: ['Lines of CSS', 2112, 1149] },
    ],
  },
  {
    id: 'el-global', name: 'El-Global Business', kind: 'Private acquisitions group', live: 'https://el-globalbusiness.vercel.app',
    bg: '#080B12', glow: 'rgba(196,150,86,.3)', acc: '#D8B47A',
    strips: {
      home: [W('el-global', 'home-hero-desktop'), W('el-global', 'home-divisions'), W('el-global', 'eb-hero'), W('el-global', 'hl-diptych')],
      tools: [W('el-global', 'tool-valuation'), W('el-global', 'tool-deal-memo'), W('el-global', 'tool-red-flag')],
      m: [W('el-global', 'home-hero-mobile'), W('el-global', 'nav-mobile')],
      mt: [W('el-global', 'tool-red-flag-mobile')],
    },
    beats: [
      { h: 'El-Global<em>.</em>', xl: 1, say: 'Jets, superyachts and landmark estates. A private acquisitions group with seven divisions.', pose: 'intro', lap: ['home', 0, 0], ph: ['m', 0, 0] },
      { h: 'Seven divisions.', say: 'Thirty-one pages, each division with its own character, rebuilt in nine days.', pose: 'lap', lap: ['home', 0, 3], ph: ['m', 0, 0], chip: ['Pages', 0, 31] },
      { h: 'Tools that do maths.', say: 'A valuation tool, a deal memo and a red-flag check. Working calculators, not contact forms.', pose: 'duo', lap: ['tools', 0, 2], ph: ['mt', 0, 0] },
      { h: 'Lighter. Still 1080p.', say: 'The hero video went from 15.9 MB to 3.5 MB, and it still plays at full HD.', pose: 'phone', lap: ['tools', 2, 2], ph: ['m', 0, 1], chip: ['Hero video, MB', 15.9, 3.5, 1] },
    ],
  },
  {
    id: 'slazor', name: 'Slazor', kind: 'Studio website', live: 'https://slazor.vercel.app',
    bg: '#040808', glow: 'rgba(31,181,168,.34)', acc: '#5FE3D3',
    strips: {
      gate: [W('slazor', 'gate-desktop')], home: [W('slazor', 'home-desktop')], case: [W('slazor', 'case-desktop')], book: [W('slazor', 'booking-desktop')],
      m: [W('slazor', 'home-mobile')], mc: [W('slazor', 'case-mobile')], mb: [W('slazor', 'booking-mobile')],
    },
    beats: [
      { h: 'Slazor<em>.</em>', xl: 1, say: 'The studio website for Slazor Limited, where I lead technical direction.', pose: 'intro', lap: ['gate', 0, 0], ph: ['m', 0, 0] },
      { h: 'Hold to enter.', say: 'A short gate sets the pace. Then one cloud of light takes the shape of every project.', pose: 'lap', lap: ['home', 0, 0], ph: ['m', 0, 0], chip: ['Projects, one live form each', 0, 14] },
      { h: 'Every project, a page.', say: 'Fifteen thousand points follow your cursor, and each project opens inside the same scene.', pose: 'duo', lap: ['case', 0, 0], ph: ['mc', 0, 0] },
      { h: 'Book a call.', say: 'Intro calls are booked on the site, in the visitor’s own time zone.', pose: 'phone', lap: ['book', 0, 0], ph: ['mb', 0, 0] },
    ],
  },
];

/* The timeline: each beat gets a share of the scroll, and a hand-over sits between projects. */
const BW = [0.9, 1.25, 1.15, 1.35], TW = 0.8, HOLD = 0.07;
const SEG = [];
STORIES.forEach((s, j) => {
  s.beats.forEach((_, i) => SEG.push({ t: 'b', j, i, w: BW[i] }));
  if (j < STORIES.length - 1) SEG.push({ t: 'x', j, w: TW });
});
const WS = SEG.reduce((a, s) => a + s.w, 0);
let acc = 0; SEG.forEach((s) => { s.a = acc / WS * (1 - HOLD); acc += s.w; s.b = acc / WS * (1 - HOLD); });
const startOf = (j) => SEG.find((s) => s.j === j && s.t === 'b').a;

const screen = (s, key, kind) => {
  const list = s.strips[key], [w, h] = kind === 'm' ? M : D;
  return `<div class="st-strip" data-strip="${key}" style="--n:${list.length}">${list.map((src) => `<img data-src="${src}" alt="" width="${w}" height="${h}" decoding="async">`).join('')}</div>`;
};

function sceneMarkup(s, j) {
  const lapKeys = Object.keys(s.strips).filter((k) => !/^m/.test(k));
  const phKeys = Object.keys(s.strips).filter((k) => /^m/.test(k));
  return `
  <div class="st-scene" data-j="${j}" style="--acc:${s.acc};--sbg:${s.bg}" aria-hidden="true">
    <div class="st-copy">
      <div class="st-heads">${s.beats.map((b) => `<h3 class="st-h${b.xl ? ' xl' : ''}">${b.h}</h3>`).join('')}</div>
      <p class="st-say"></p>
      <div class="st-end">
        <a class="st-btn" href="/work/${s.id}/" tabindex="-1">Read the case study ${ico(ARROW)}</a>
        <a class="st-btn line" href="${s.live}" target="_blank" rel="noopener" tabindex="-1">View live ${ico(OUT)}</a>
      </div>
    </div>
    <div class="st-stage"><div class="st-rig">
      <div class="st-lap"><span class="st-bar"><i></i><i></i><i></i><b>${esc(s.live.replace(/^https?:\/\//, ''))}</b></span>
        <div class="st-scr">${lapKeys.map((k) => screen(s, k, 'd')).join('')}
          ${s.wipe ? `<div class="st-wipe" data-strip="wipe"><img data-src="${s.wipe[0]}" alt="" width="1800" height="1125" decoding="async"><img class="st-wipe__b" data-src="${s.wipe[1]}" alt="" width="1800" height="1125" decoding="async"><span class="st-wipe__k a">${s.wipe[2]}</span><span class="st-wipe__k b">${s.wipe[3]}</span><i class="st-wipe__edge"></i></div>` : ''}
        </div>
      </div>
      <div class="st-ph"><span class="st-notch"></span><div class="st-scr">${phKeys.map((k) => screen(s, k, 'm')).join('')}</div></div>
      <div class="st-chip"><small></small><b></b></div>
    </div></div>
  </div>`;
}

export function storyMarkup() {
  return `
  <section class="st" id="playground" aria-labelledby="stH">
    <div class="st-pin" tabindex="-1">
      <div class="st-glow" aria-hidden="true"></div>
      <h2 class="st-sr" id="stH">Playground: three projects, told in motion</h2>
      <p class="st-tag"><span>03 · Playground</span><b class="st-name">${esc(STORIES[0].name)}</b></p>
      <nav class="st-nav" aria-label="Projects in this story">${STORIES.map((s, j) => `<button type="button" data-go="${j}"><i>${String(j + 1).padStart(2, '0')}</i>${esc(s.name)}</button>`).join('')}</nav>
      ${STORIES.map(sceneMarkup).join('')}
      <div class="st-dots" aria-hidden="true">${STORIES[0].beats.map(() => '<i></i>').join('')}</div>
      <div class="st-bars" aria-hidden="true">${STORIES[0].beats.map(() => '<i><b></b></i>').join('')}</div>
      <div class="st-tap" aria-hidden="true"><span class="st-tap__l"></span><span class="st-tap__r"></span></div>
      <button type="button" class="st-skip">Skip ${ico('<path d="M12 5v14M6 13l6 6 6-6"/>')}</button>
      <ul class="st-sr">${STORIES.map((s) => `<li>${esc(s.name)}, ${esc(s.kind)}: ${s.beats.map((b) => esc(b.say)).join(' ')} <a href="/work/${s.id}/">Read the ${esc(s.name)} case study</a></li>`).join('')}</ul>
    </div>
    <div class="st-after">
      <a class="st-btn" href="/work/${STORIES[0].id}/">Read the case study ${ico(ARROW)}</a>
      <a class="st-btn line" href="${STORIES[0].live}" target="_blank" rel="noopener">View live ${ico(OUT)}</a>
    </div>
  </section>`;
}

export function initStory() {
  const st = document.querySelector('#playground'); if (!st) return;
  const $ = (q, r = st) => r.querySelector(q), $$ = (q, r = st) => [...r.querySelectorAll(q)];
  const pin = $('.st-pin'), tagName = $('.st-name'), navBtns = $$('.st-nav button');
  const dots = $$('.st-dots i'), barEls = $$('.st-bars b'), after = $('.st-after');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const phoneQ = matchMedia('(max-width: 860px), (orientation: portrait) and (max-width: 1100px)');

  // Screens sit in scenes that stay hidden until their turn, where lazy loading would wait too long.
  // So every capture starts downloading together, once the section is two screens away.
  const imgs = $$('img[data-src]');
  const load = () => imgs.forEach((im) => { if (!im.getAttribute('src')) im.src = im.dataset.src; });
  if ('IntersectionObserver' in window) {
    const lo = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { load(); lo.disconnect(); } }, { rootMargin: '200% 0px' });
    lo.observe(st);
  } else load();

  const scenes = $$('.st-scene').map((el, j) => {
    const s = STORIES[j];
    return {
      el, s, heads: $$('.st-h', el), say: $('.st-say', el), end: $('.st-end', el), endLinks: $$('.st-end a', el),
      lap: $('.st-lap', el), ph: $('.st-ph', el), rig: $('.st-rig', el),
      chip: $('.st-chip', el), chipK: $('.st-chip small', el), chipV: $('.st-chip b', el),
      strips: Object.fromEntries($$('[data-strip]', el).map((x) => [x.dataset.strip, x])),
      lastSay: -1, words: [], lastChip: -1,
    };
  });

  /* one beat of one project: q runs 0 to 1 */
  function beat(S, i, q) {
    const s = S.s, b = s.beats[i], prev = s.beats[i - 1];
    // headlines: one at a time, handing over at the start of each beat
    const lp = i + q;
    S.heads.forEach((h, k) => {
      const fin = k === 0 ? 1 : clamp((lp - k) / 0.14), fout = k === S.heads.length - 1 ? 1 : 1 - clamp((lp - (k + 1 - 0.14)) / 0.14), o = Math.min(fin, fout);
      h.style.setProperty('--o', o.toFixed(3)); h.style.setProperty('--y', ((1 - o) * (fin < 1 ? 34 : -34)).toFixed(1) + 'px'); h.style.setProperty('--b', ((1 - o) * 8).toFixed(1) + 'px');
    });
    // the caption lights up word by word
    if (S.lastSay !== i) { S.lastSay = i; S.say.innerHTML = b.say.split(' ').map((w) => `<span>${esc(w)}</span>`).join(' '); S.words = [...S.say.children]; }
    const n = Math.ceil(S.words.length * clamp((q - 0.06) / 0.5));
    S.words.forEach((w, k) => w.classList.toggle('on', k < n));
    S.say.style.setProperty('--so', clamp(q / 0.06).toFixed(3));
    // the rig moves to this beat's pose
    // the first project rises into view; later ones arrive already set up, on their card
    const from = POSE[prev ? prev.pose : S === scenes[0] ? 'rise' : 'intro'], to = POSE[b.pose], t = inout(q / (prev ? 0.34 : 0.5)), o = {};
    for (const k in to) o[k] = lerp(from[k], to[k], t);
    S.lap.style.transform = `translate(-50%,-50%) translate(${o.lx}em,${o.ly}em) scale(${o.ls})`; S.lap.style.opacity = o.lo.toFixed(3);
    S.ph.style.transform = `translate(-50%,-50%) translate(${o.px}em,${o.py}em) rotate(${o.pr}deg) scale(${o.ps})`; S.ph.style.opacity = o.po.toFixed(3);
    // screens: crossfade to this beat's strip, then scroll it
    const f = prev ? clamp(q / 0.16) : 1, sc = ease((q - 0.16) / 0.7);
    for (const [key, el] of Object.entries(S.strips)) {
      const isLap = !/^m/.test(key), cur = isLap ? b.lap : b.ph, was = prev && (isLap ? prev.lap : prev.ph);
      let op = 0, off = 0;
      if (cur[0] === key) { op = was && was[0] === key ? 1 : f; off = lerp(cur[1] ?? 0, cur[2] ?? 0, sc); }
      else if (was && was[0] === key) { op = 1 - f; off = was[2] ?? 0; }
      el.style.opacity = op.toFixed(3); el.style.zIndex = cur[0] === key ? 2 : 1;
      if (key === 'wipe') el.style.setProperty('--w', (cur[0] === 'wipe' ? 100 - 100 * inout((q - 0.2) / 0.55) : 100).toFixed(2) + '%');
      else el.style.setProperty('--o', off.toFixed(4));
    }
    // a real number, counted
    const c = b.chip;
    if (c) {
      if (S.lastChip !== i) { S.lastChip = i; S.chipK.textContent = c[0]; }
      const v = lerp(c[1], c[2], ease((q - 0.2) / 0.55));
      S.chipV.textContent = c[3] ? v.toFixed(c[3]) : Math.round(v).toLocaleString('en-GB');
      const co = clamp((q - 0.1) / 0.12); S.chip.style.setProperty('--co', co.toFixed(3));
    } else S.chip.style.setProperty('--co', 0);
    // the way out: after the last beat's caption
    const last = i === s.beats.length - 1, eo = last ? ease((q - 0.5) / 0.16) : 0;
    S.end.style.setProperty('--eo', eo.toFixed(3)); S.end.classList.toggle('on', eo > 0.5);
    S.endLinks.forEach((a) => (a.tabIndex = eo > 0.5 ? 0 : -1));
  }

  // the scene's place: on stage, leaving as a card, or arriving as one
  function place(S, k, side) {
    // k: 0 = on stage, 1 = fully away. side: -1 leaving to the left, +1 waiting on the right
    // the scene first shrinks into a card, then slides; arriving, the card slides in, then opens
    const shrink = inout(Math.min(1, k * 2.4)), e = inout(clamp((k - 0.25) / 0.75));
    S.el.style.setProperty('--tx', (side * e * 78).toFixed(2) + 'vw');
    S.el.style.setProperty('--sc', (1 - 0.18 * shrink).toFixed(4));
    S.el.style.setProperty('--clip', (shrink * 7).toFixed(2) + '%');
    S.el.style.setProperty('--k', shrink.toFixed(3));
    S.el.style.setProperty('--sa', (1 - e * 0.5).toFixed(3));
    S.el.style.visibility = k >= 1 ? 'hidden' : 'visible';
  }

  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  // mix two colours, then optionally darken toward black by `dim`
  const mix = (a, b, t, dim = 0) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round((v + (y[i] - v) * t) * (1 - dim))).join(',')})`; };
  const rgba = (s) => s.match(/[\d.]+/g).map(Number);
  const mixA = (a, b, t) => { const x = rgba(a), y = rgba(b); return `rgba(${x.map((v, i) => (i < 3 ? Math.round(v + (y[i] - v) * t) : (v + (y[i] - v) * t).toFixed(3))).join(',')})`; };

  let curJ = -1;
  function setProject(j) {
    if (j === curJ) return; curJ = j; const s = STORIES[j];
    tagName.textContent = s.name;
    navBtns.forEach((b, k) => b.setAttribute('aria-current', String(k === j)));
    st.style.setProperty('--acc', s.acc);
    const [a, l] = after.querySelectorAll('a'); a.href = `/work/${s.id}/`; l.href = s.live;
  }

  function render(p) {
    let g = SEG.findIndex((s) => p < s.b); if (g < 0) g = SEG.length - 1;
    const seg = SEG[g], q = clamp((p - seg.a) / (seg.b - seg.a));
    if (seg.t === 'b') {
      scenes.forEach((S, j) => { if (j === seg.j) place(S, 0, 0); else place(S, 1, j < seg.j ? -1 : 1); });
      beat(scenes[seg.j], seg.i, q);
      setProject(seg.j);
      const s = STORIES[seg.j]; pin.style.setProperty('--bg', s.bg); pin.style.setProperty('--gc', s.glow);
      dots.forEach((d, k) => d.classList.toggle('on', k === seg.i));
    } else {
      // hand-over: this project becomes a card and slides away, the next one slides in and opens
      const A = scenes[seg.j], B = scenes[seg.j + 1];
      scenes.forEach((S, j) => { if (j !== seg.j && j !== seg.j + 1) place(S, 1, j < seg.j ? -1 : 1); });
      beat(A, STORIES[seg.j].beats.length - 1, 1); beat(B, 0, 0);
      A.end.style.setProperty('--eo', (1 - clamp(q / 0.2)).toFixed(3)); A.end.classList.remove('on');
      place(A, clamp(q / 0.75), -1); place(B, 1 - clamp((q - 0.25) / 0.75), 1);
      const k = inout(q);
      // the room dims a little while the cards pass, so their edges read
      pin.style.setProperty('--bg', mix(STORIES[seg.j].bg, STORIES[seg.j + 1].bg, k, 0.7 * Math.sin(Math.PI * q)));
      pin.style.setProperty('--gc', mixA(STORIES[seg.j].glow, STORIES[seg.j + 1].glow, k));
      setProject(q < 0.5 ? seg.j : seg.j + 1);
      dots.forEach((d) => d.classList.remove('on'));
    }
  }

  /* ---------- wide screens: pinned, driven by scroll ---------- */
  let cur = 0, target = 0, raf = 0;
  function tick() { raf = 0; const d = target - cur; cur = Math.abs(d) < 0.0004 ? target : cur + d * 0.14; render(cur); if (cur !== target) raf = requestAnimationFrame(tick); }
  const story = () => phoneQ.matches || reduce.matches;
  function frame() {
    if (story()) return;
    const r = st.getBoundingClientRect(), vh = innerHeight, run = Math.max(1, st.offsetHeight - vh);
    target = clamp(-r.top / run); if (!raf) raf = requestAnimationFrame(tick);
    // arrives as a card that grows to fill the screen, and leaves by shrinking back into one
    const k0 = Math.min(1, Math.min(innerWidth - 64, 1240) / innerWidth);
    const g = ease(clamp(1 - r.top / vh)) * (1 - ease(clamp(1 - (r.bottom - vh) / (vh * 0.7))));
    pin.style.setProperty('--s', (k0 + (1 - k0) * g).toFixed(4)); pin.style.setProperty('--r', (28 * (1 - g)).toFixed(1) + 'px');
    document.documentElement.classList.toggle('st-on', r.top <= 1 && r.bottom >= vh * 1.05);
  }
  let sraf = 0; const onScroll = () => { if (!sraf) sraf = requestAnimationFrame(() => { sraf = 0; frame(); }); };
  const scrollToP = (p) => scrollTo({ top: st.offsetTop + p * Math.max(1, st.offsetHeight - innerHeight) + 2, behavior: 'smooth' });

  /* ---------- phones: a card that plays like stories ---------- */
  const STEPS = SEG.filter((s) => s.t === 'b');
  const DUR = [3.6, 4.8, 4.6, 5.6];
  let sb = 0, stt = 0, sPlay = false, sHold = false, sLast = 0, sRaf = 0, sx = -1, sxT = 0;
  function sDraw() {
    if (sx >= 0) { const seg = SEG.find((s) => s.t === 'x' && s.j === sx); render(seg.a + clamp(sxT / 0.9) * (seg.b - seg.a) * 0.999); }
    else { const seg = STEPS[sb], q = clamp(stt / DUR[seg.i]); render(seg.a + q * (seg.b - seg.a) * 0.999); }
    const seg = STEPS[sb];
    barEls.forEach((el, k) => el.style.setProperty('--f', sx >= 0 ? 0 : k < seg.i ? 1 : k === seg.i ? clamp(stt / DUR[seg.i]).toFixed(3) : 0));
  }
  function sNext(d) {
    const from = STEPS[sb]; sb = (sb + d + STEPS.length) % STEPS.length; stt = 0; sx = -1;
    const to = STEPS[sb];
    // moving forward into the next project plays the card hand-over first
    if (d > 0 && to.j === from.j + 1 && !reduce.matches) { sx = from.j; sxT = 0; }
    sDraw();
  }
  function sTick(now) {
    sRaf = 0; if (!sPlay || !story()) return;
    const dt = Math.min(0.1, (now - (sLast || now)) / 1000); sLast = now;
    if (!sHold) {
      if (sx >= 0) { sxT += dt; if (sxT >= 0.9) sx = -1; }
      else if (!reduce.matches) { stt += dt; if (stt >= DUR[STEPS[sb].i]) sNext(1); }
    }
    sDraw(); sRaf = requestAnimationFrame(sTick);
  }
  function sStart() { if (sRaf || !story()) return; sLast = 0; sRaf = requestAnimationFrame(sTick); }
  let px0 = 0, py0 = 0, pt0 = 0, down = false;
  pin.addEventListener('pointerdown', (e) => { if (!story() || e.target.closest('a,button')) return; px0 = e.clientX; py0 = e.clientY; pt0 = performance.now(); sHold = true; down = true; });
  pin.addEventListener('pointerup', (e) => {
    if (!story() || !down) return; down = false; sHold = false;
    const dx = e.clientX - px0, dy = e.clientY - py0, held = performance.now() - pt0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) sNext(dx < 0 ? 1 : -1);
    else if (held < 260 && Math.abs(dx) < 10 && Math.abs(dy) < 10) { const r = pin.getBoundingClientRect(); sNext(e.clientX < r.left + r.width * 0.3 ? -1 : 1); }
    if (!sRaf) sDraw();
  });
  pin.addEventListener('pointercancel', () => { sHold = false; down = false; });
  pin.addEventListener('keydown', (e) => {
    if (!story()) return;
    if (e.key === 'ArrowRight') { sNext(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { sNext(-1); e.preventDefault(); }
  });
  new IntersectionObserver((es) => {
    sPlay = es[0].isIntersecting; if (sPlay && story()) { sDraw(); sStart(); }
  }, { threshold: 0.35 }).observe(pin);

  // project buttons: jump to the start of that project
  navBtns.forEach((b) => b.addEventListener('click', () => {
    const j = +b.dataset.go;
    if (story()) { sb = STEPS.findIndex((s) => s.j === j); stt = 0; sx = -1; sDraw(); }
    else scrollToP(startOf(j) + 0.001);
  }));
  // skip: straight past the section
  $('.st-skip').addEventListener('click', () => {
    const next = st.nextElementSibling; scrollTo({ top: (next ? next.offsetTop : st.offsetTop + st.offsetHeight) - 60, behavior: 'auto' });
  });

  function mode() {
    const s_ = story(); st.classList.toggle('story', s_); st.classList.toggle('pin', !s_);
    if (s_) {
      st.style.removeProperty('--st-h'); document.documentElement.classList.remove('st-on');
      pin.style.removeProperty('--s'); pin.style.removeProperty('--r');
      sDraw(); if (sPlay) sStart(); return;
    }
    st.style.setProperty('--st-h', Math.round(WS * 92 / (1 - HOLD) + 100) + 'vh');
    frame();
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', mode, { passive: true });
  phoneQ.addEventListener?.('change', mode); reduce.addEventListener?.('change', mode);
  mode(); render(0);
}
