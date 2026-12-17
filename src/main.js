import './style.css';
import './sections.css';
import './results.css';
import './story.css';
import { content as c } from './content.js';
import { Stage } from './avatar/stage.js';
import { Mini } from './avatar/mini.js';
import { chromeMarkup, initChrome, esc, arrowIcon } from './chrome.js';
import { initWardrobe, wardrobeMarkup, toast } from './avatar/wardrobe.js';
import { workMarkup, initWork } from './sections/work.js';
import { resumeMarkup, contactMarkup, initContactForm } from './sections/resume.js';
import { resultsMarkup, initResults } from './sections/results.js';
import { storyMarkup, initStory } from './sections/story.js';
import { homeMarkup } from './page-home.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


document.querySelector('#app').innerHTML = homeMarkup();

// ── Avatar, wardrobe, live logo ─────────────────────────────
const hero = document.querySelector('.hero');
const fig = document.querySelector('#fig');
const figIn = document.querySelector('#figIn');
const S = Stage(figIn, 'F');
const wardrobe = initWardrobe({ hero, fig, figIn, S });
initChrome();
Mini(document.querySelector('#buddyIn'), 'B');
Mini(document.querySelector('#ctFace'), 'C', undefined, { mood: 'wink' });

// ── Sections ────────────────────────────────────────────────
initWork(c.projects);
initContactForm(c.email, c.contact.formspree);

// "Get in touch" takes you to the contact section and puts the cursor in the form,
// instead of opening a mail app. It jumps rather than glides: a smooth scroll would
// play the whole Playground story on the way down.
document.querySelectorAll('.hero .cta, [data-jump="contact"]').forEach((el) => el.addEventListener('click', (e) => {
  const ct = document.querySelector('#contact'); if (!ct) return;
  e.preventDefault();
  ct.scrollIntoView({ block: 'start' });
  history.replaceState(null, '', '#contact');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelector('#f-name')?.focus({ preventScroll: true });
}));
initResults();
initStory();

document.querySelector('#copyMail').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(c.email); toast(`Email copied: ${c.email}`); }
  catch { toast(c.email); }
});

// ── Top bar + buddy ─────────────────────────────────────────
const buddy = document.querySelector('#buddy');
let heroOut = false, contactIn = false;
const updBuddy = () => buddy.classList.toggle('show', heroOut && !contactIn);
new IntersectionObserver((es) => { heroOut = !es[0].isIntersecting; updBuddy(); }, { threshold: 0.15 }).observe(fig);
new IntersectionObserver((es) => { contactIn = es[0].isIntersecting; updBuddy(); }, { rootMargin: '0px 0px -30% 0px' }).observe(document.querySelector('#contact'));
buddy.addEventListener('click', () => {
  scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  setTimeout(() => wardrobe.setOpen(true), reducedMotion ? 0 : 650);
});

// ── Loader ──────────────────────────────────────────────────
// The loader lives in index.html: it appears and types the name while this script downloads.
// Here we wait for the typing to finish and for the page's own fonts, complete the line, then wipe it up.
const loader = document.getElementById('loader');

function finishLoading() {
  document.documentElement.classList.add('is-loaded');
  if (!reducedMotion) setTimeout(() => S.react('wow', 800), 900);
  loader.addEventListener('transitionend', () => loader.remove(), { once: true });
  setTimeout(() => loader.remove(), 1500); // fallback if transitionend never fires
}

if (loader) {
  // every face the page uses is asked for by name (fonts.ready alone can resolve too early), so the
  // hero is revealed only when all its text can be drawn in the right font
  const FACES = ['600 16px Syne', '700 16px Syne', '800 16px Syne', '400 16px Montserrat', '500 16px Montserrat', '600 16px Montserrat', '700 16px Montserrat'];
  const fontsReady = document.fonts
    ? Promise.race([Promise.all(FACES.map((f) => document.fonts.load(f))).then(() => document.fonts.ready), new Promise((r) => setTimeout(r, 4000))])
    : Promise.resolve();
  const typed = new Promise((r) => (window.__loaderTyped ? r() : addEventListener('loader:typed', r, { once: true })));
  Promise.all([typed, fontsReady.catch(() => {})]).then(() => {
    loader.querySelector('.loader__line').style.setProperty('--p', '1');
    setTimeout(finishLoading, 420); // a beat to read the full name
  });
}
// (when the loader was skipped, index.html has already marked the page as loaded and keeps it
// hidden while it boots; the page is fully drawn now, avatar included, so show it on the next frame)
requestAnimationFrame(() => document.documentElement.classList.remove('booting'));
