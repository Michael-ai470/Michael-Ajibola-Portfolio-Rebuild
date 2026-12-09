/* Orbit wardrobe: click the avatar, option bubbles fan out around it,
   a caption pill steps through options and colours.
   Ported from the Anderson portfolio (home.js), restyled for this site. */
import { MM, SWATCH } from './store.js';

const icon = (d) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONS = {
  hair: '<path d="M6.5 13.5a5.5 6.2 0 0 0 11 0"/><path d="M5.5 14v-2.5a6.5 6.5 0 0 1 13 0V14l-1.8-1.2V10.6H7.3v2.2z" fill="currentColor"/>',
  mood: '<circle cx="12" cy="12" r="8.5"/><path d="M8.3 14.2c1.9 2.4 5.5 2.4 7.4 0"/><path d="M9 9.6v.8M15 9.6v.8" stroke-width="2.2"/>',
  beard: '<path d="M6 9.5v1.8a6 6.5 0 0 0 12 0V9.5"/><path d="M6.3 12c.5 3.6 3 6.3 5.7 6.3s5.2-2.7 5.7-6.3c-.9 1.4-2 2.2-3 2.4-1-.8-4.4-.8-5.4 0-1-.2-2.1-1-3-2.4z" fill="currentColor"/>',
  eyewear: '<circle cx="7.3" cy="13" r="3.6"/><circle cx="16.7" cy="13" r="3.6"/><path d="M10.9 12.4q1.1-1 2.2 0M3.7 12.2 2.4 10M20.3 12.2l1.3-2.2"/>',
  headwear: '<path d="M5 15.5a7 7.5 0 0 1 14 0z"/><path d="M3 15.5h13.5"/><path d="M12 8V6.8"/>',
  chain: '<path d="M13.5 4.5c-3.6 0-6 2.6-6 6 0 2.4 1.2 3.4 2.4 4.4"/><circle cx="10.5" cy="17.8" r="2.8"/>',
  outfit: '<path d="M8.5 4.5 4 7l1.6 3.6 2-.8V19.5h8.8V9.8l2 .8L20 7l-4.5-2.5c-.8 1.6-2 2.4-3.5 2.4S9.3 6.1 8.5 4.5z"/>',
  shuffle: '<path d="M3.5 7H7c5 0 5 10 10 10h3.5M3.5 17H7c2 0 3-1.4 4-3.3M13 10.3C14 8.4 15 7 17 7h3.5M18 4.5 20.5 7 18 9.5M18 14.5l2.5 2.5-2.5 2.5"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
};

const BUBS = [['headwear', 'Headwear'], ['eyewear', 'Glasses'], ['outfit', 'Outfit'], ['hair', 'Hair'], ['beard', 'Facial hair'], ['mood', 'Expression'], ['chain', 'Chain'], ['shuffle', 'Shuffle']];
const COLK = { headwear: 'hwColor', outfit: 'outfitColor', hair: 'hairColor' };

export function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}

/** Markup for the wardrobe controls; place inside the hero. */
export const wardrobeMarkup = `
  <div class="ring" id="ring"></div>
  <p class="hint" id="hint" aria-hidden="true"><span class="hint__t">Hi, I’m Michael</span><i class="hint__caret"></i></p>
  <div class="cap" id="cap" aria-live="polite" inert>
    <div class="cap-pill">
      <button type="button" id="capPrev" aria-label="Previous option">${icon(ICONS.left)}</button>
      <span class="cap-txt"><small id="capK">Headwear</small><b id="capV"></b></span>
      <button type="button" id="capNext" aria-label="Next option">${icon(ICONS.right)}</button>
    </div>
    <div class="cap-dots" id="capDots" role="radiogroup" aria-label="Colour" hidden></div>
    <div class="cap-act"><button type="button" id="capReset">Reset</button><button type="button" id="capDone" class="go">Done</button></div>
  </div>`;

/**
 * @param {object} o
 * @param {HTMLElement} o.hero  container holding wardrobeMarkup (gets .wardrobe-open)
 * @param {HTMLElement} o.fig   the avatar button
 * @param {HTMLElement} o.figIn element the avatar SVG renders into
 * @param {{react:Function}} o.S the Stage
 */
export function initWardrobe({ hero, fig, figIn, S }) {
  const $ = (s) => hero.querySelector(s);
  const $$ = (s) => [...hero.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ring = $('#ring'), cap = $('#cap');
  let active = 'headwear', isOpen = false;

  /* The bubble introduces him first, then turns into the invitation:
     "Hi, I'm Michael" is erased letter by letter and "Tap me to remix my look" is typed in. */
  const hintT = $('.hint__t'), hintEl = $('#hint');
  const LINES = ['Tap me to', 'remix my look'];
  const typed = (n) => { // the first n letters of the invitation, with its line break
    const a = LINES[0].slice(0, n), b = LINES[1].slice(0, Math.max(0, n - LINES[0].length));
    return b ? `${a}<br>${b}` : a;
  };
  function greet() {
    if (reduce) { setTimeout(() => { hintT.innerHTML = typed(99); }, 2600); return; }
    const hi = hintT.textContent;
    let k = hi.length;
    setTimeout(() => {
      hintEl.classList.add('is-typing');
      const erase = setInterval(() => {
        hintT.textContent = hi.slice(0, --k);
        if (k > 0) return;
        clearInterval(erase);
        let n = 0; const total = LINES[0].length + LINES[1].length;
        setTimeout(() => {
          const type = setInterval(() => {
            hintT.innerHTML = typed(++n);
            if (n >= total) { clearInterval(type); setTimeout(() => hintEl.classList.remove('is-typing'), 600); }
          }, 55);
        }, 260);
      }, 45);
    }, 2400); // long enough to read the hello once the bubble has appeared
  }
  // start once the page has finished its loading screen (or straight away when there isn't one)
  const whenLoaded = () => (document.documentElement.classList.contains('is-loaded')
    ? setTimeout(greet, document.documentElement.classList.contains('no-intro') ? 300 : 1300)
    : requestAnimationFrame(whenLoaded));
  whenLoaded();

  ring.innerHTML = BUBS.map(([k, l], i) =>
    `<button type="button" class="bub" data-b="${k}" style="--i:${i}" aria-label="${l}" tabindex="-1">${icon(ICONS[k])}<span>${l}</span></button>`).join('');
  // Unlike the Anderson original (hidden for the rest of the session after the first open),
  // the hint only hides while the wardrobe is open; CSS brings it back after it closes.

  function layout() {
    const r = fig.getBoundingClientRect(), hr = hero.getBoundingClientRect();
    // centre the ring on the avatar's head
    hero.style.setProperty('--ring-x', `${(r.left + r.width / 2 - hr.left).toFixed(1)}px`);
    hero.style.setProperty('--ring-y', `${(r.top + r.height * 0.4 - hr.top).toFixed(1)}px`);
    const ringY = r.top + r.height * 0.4 - hr.top;
    const w = r.width, rx = Math.min(Math.max(w * 0.95, 200), innerWidth / 2 - 36);
    const ry = Math.max(w * 0.35, Math.min(w * 0.6, ringY - 120)); // keep the top bubbles clear of the top bar
    $$('.bub').forEach((b, i) => {
      const a = ((180 + (i * 180) / 7) * Math.PI) / 180; // an arc over the head
      b.style.setProperty('--x', `${(Math.cos(a) * rx).toFixed(1)}px`);
      b.style.setProperty('--y', `${(Math.sin(a) * ry).toFixed(1)}px`);
    });
  }
  function pop() { if (reduce) return; figIn.classList.remove('pop'); void figIn.offsetWidth; figIn.classList.add('pop'); }
  function caption() {
    $$('.bub').forEach((b) => b.classList.toggle('on', b.dataset.b === active));
    $('#capK').textContent = BUBS.find((b) => b[0] === active)[1];
    $('#capV').textContent = MM.label(active);
    const ck = COLK[active];
    const show = !!ck && !(active === 'headwear' && MM.st.headwear === 'none') && !(active === 'hair' && MM.st.hair === 'bald');
    const dots = $('#capDots');
    dots.hidden = !show;
    if (show) {
      const [cols, names] = SWATCH[ck];
      dots.dataset.k = ck;
      dots.innerHTML = cols.map((c, i) =>
        `<button type="button" role="radio" aria-label="${names[i]}" title="${names[i]}" aria-checked="${MM.st[ck] === i}" data-ci="${i}" style="background:${c}"></button>`).join('');
    }
  }
  function setOpen(o) {
    isOpen = o;
    hero.classList.toggle('wardrobe-open', o);
    cap.inert = !o;
    fig.setAttribute('aria-expanded', String(o));
    $$('.bub').forEach((b) => { b.tabIndex = o ? 0 : -1; });
    if (o) {
      layout(); setTimeout(layout, 520); caption(); // re-measure after the phone lift
    }
  }

  fig.addEventListener('click', () => {
    if (!isOpen) setOpen(true);
    S.react(MM.st.mood === 'laugh' ? 'wow' : 'laugh');
    pop();
  });
  ring.addEventListener('click', (e) => {
    const b = e.target.closest('.bub'); if (!b) return;
    const k = b.dataset.b;
    if (k === 'shuffle') MM.shuffle();
    else {
      if (k === 'hair' && MM.st.headwear !== 'none') { MM.set({ headwear: 'none' }); toast('Headwear off so you can see the hair'); }
      else MM.cycle(k, 1);
      active = k;
    }
    if (k !== 'mood') S.react('wow', 650);
    pop(); caption();
  });
  $('#capPrev').addEventListener('click', () => { MM.cycle(active, -1); pop(); caption(); });
  $('#capNext').addEventListener('click', () => { MM.cycle(active, 1); pop(); caption(); });
  $('#capDots').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ci]'); if (!b) return;
    MM.set({ [$('#capDots').dataset.k]: +b.dataset.ci }); caption();
  });
  $('#capReset').addEventListener('click', () => { MM.reset(); caption(); S.react('wink', 900); });
  $('#capDone').addEventListener('click', () => { setOpen(false); S.react('smile', 800); fig.focus(); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen && !document.documentElement.classList.contains('menu-open')) { setOpen(false); fig.focus(); }
  });
  document.addEventListener('pointerdown', (e) => {
    if (isOpen && !e.target.closest('.portrait, .ring, .cap, #toast')) setOpen(false);
  });
  addEventListener('resize', () => { if (isOpen) layout(); });

  return { setOpen, get isOpen() { return isOpen; } };
}
