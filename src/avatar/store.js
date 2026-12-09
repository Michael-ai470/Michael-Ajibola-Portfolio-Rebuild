/* The visitor's look for Michael's avatar, kept in their browser.
   Ported from the Anderson portfolio (core.js: DEF, OPT, SWATCH, MM). */
import { SKINS, SKIN_N, HAIRC, HAIRC_N, EYEC, EYEC_N, COLORS, COLORS_N } from './moji.js';

// Default look, matched to Michael's photo: deep brown skin, short black natural hair,
// clean-shaven, almond dark-brown eyes, slim professional glasses, white dress shirt with a slim dark tie.
export const DEF = {
  skin: 8, face: 'oval', eyeShape: 'almond', nose: 'broad', lips: 'full',
  hairColor: 0, hair: 'short', hairH: 8, headwear: 'none', hwColor: 1,
  eyewear: 'slim', beard: 'none', mood: 'smile', eyeColor: 0, lashes: 'off',
  detail: 'none', earring: 'none', chain: 'none', outfit: 'shirt', outfitColor: 2,
};

export const OPT = {
  hair: [['short', 'Short natural'], ['fade', 'Line-up'], ['crop', 'Crop'], ['afro', 'Afro'], ['puffs', 'Puffs'], ['bun', 'Bun'], ['locs', 'Locs'], ['braids', 'Braids'], ['long', 'Long'], ['bob', 'Bob'], ['bald', 'Bald']],
  mood: [['smile', 'Smile'], ['grin', 'Big grin'], ['laugh', 'Laugh'], ['wink', 'Wink'], ['wow', 'Wow'], ['smirk', 'Smirk'], ['chill', 'Chill']],
  beard: [['none', 'Clean shaven'], ['stubble', 'Stubble'], ['mustache', 'Moustache'], ['goatee', 'Goatee'], ['light', 'Light'], ['full', 'Full beard']],
  eyewear: [['none', 'No glasses'], ['slim', 'Slim frames'], ['round', 'Round'], ['square', 'Square'], ['wayfarer', 'Classic shades'], ['shades', 'Rounded shades'], ['shield', 'Shield']],
  headwear: [['none', 'No headwear'], ['fila', 'Fila'], ['docker', 'Short beanie'], ['backcap', 'Backwards cap'], ['durag', 'Durag'], ['beanie', 'Beanie'], ['cap', 'Cap'], ['wrap', 'Head wrap']],
  earring: [['none', 'No earrings'], ['stud', 'Stud'], ['hoop', 'Hoop'], ['cross', 'Cross']],
  chain: [['none', 'No chain'], ['beads', 'Beads'], ['silver', 'Silver'], ['gold', 'Gold']],
  outfit: [['shirt', 'Shirt & tie'], ['kaftan', 'Kaftan'], ['plaid', 'Plaid shirt'], ['denim', 'Denim jacket'], ['tee', 'Tee'], ['hoodie', 'Hoodie'], ['knit', 'Knit'], ['jersey', 'Jersey']],
  detail: [['none', 'None'], ['freckles', 'Freckles'], ['blush', 'Rosy cheeks'], ['mole', 'Beauty mark']],
};

export const SWATCH = {
  hwColor: [COLORS, COLORS_N], outfitColor: [COLORS, COLORS_N], hairColor: [HAIRC, HAIRC_N],
  skin: [SKINS, SKIN_N], eyeColor: [EYEC, EYEC_N],
};

const KEY = 'ma-minime';

export const MM = (() => {
  let st = { ...DEF };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    for (const k in DEF) if (typeof saved[k] === typeof DEF[k]) st[k] = saved[k];
    // v2 (December 2026): glasses became part of the default look. Looks saved before that get them once.
    if (saved.v !== 2 && saved.eyewear === 'none') st.eyewear = DEF.eyewear;
  } catch (e) { /* private mode or bad JSON: keep defaults */ }
  const subs = [];
  const emit = () => {
    try { localStorage.setItem(KEY, JSON.stringify({ ...st, v: 2 })); } catch (e) { /* ignore */ }
    for (const f of subs) f(st);
  };
  const pick = (a) => a[Math.floor(Math.random() * a.length)][0];
  const n = (k) => Math.floor(Math.random() * k);
  return {
    get st() { return st; },
    on: (f) => subs.push(f),
    set(p) { Object.assign(st, p); emit(); },
    cycle(k, d = 1) {
      const l = OPT[k];
      if (l) { const i = l.findIndex((x) => x[0] === st[k]); st[k] = l[(i + d + l.length) % l.length][0]; }
      else { const len = SWATCH[k][0].length; st[k] = (st[k] + d + len) % len; }
      emit();
    },
    label(k) {
      const l = OPT[k];
      if (l) return (l.find((x) => x[0] === st[k]) || ['', ''])[1];
      return SWATCH[k] ? SWATCH[k][1][st[k]] : '';
    },
    reset() { st = { ...DEF }; emit(); },
    shuffle() {
      Object.assign(st, {
        hair: pick(OPT.hair), hairH: n(101), hairColor: Math.random() < 0.65 ? n(3) : n(HAIRC.length),
        beard: Math.random() < 0.5 ? 'none' : pick(OPT.beard), eyewear: Math.random() < 0.6 ? 'none' : pick(OPT.eyewear),
        mood: pick(OPT.mood), detail: pick(OPT.detail), headwear: Math.random() < 0.5 ? 'none' : pick(OPT.headwear),
        hwColor: n(COLORS.length), earring: pick(OPT.earring), chain: Math.random() < 0.7 ? 'none' : pick(OPT.chain),
        outfit: pick(OPT.outfit), outfitColor: n(COLORS.length),
      });
      emit();
    },
  };
})();
