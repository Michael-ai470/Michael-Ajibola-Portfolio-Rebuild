import '@fontsource/syne/600.css';
import '@fontsource/syne/700.css';
import '@fontsource/syne/800.css';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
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

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


const avatars = c.clientAvatars
  .map((a) =>
    a.src
      ? `<img class="avatar" src="${esc(a.src)}" alt="${esc(a.alt || '')}" title="${esc(a.alt || '')}" width="88" height="88" />`
      : `<span class="avatar avatar--initials" aria-hidden="true">${esc(a.initials)}</span>`,
  )
  .join('');

const services = c.services.map((s) => `<li>${esc(s)}</li>`).join('');

document.querySelector('#app').innerHTML = `
  <div class="loader" aria-hidden="true">
    <p class="loader__name"><span class="loader__word"></span><span class="loader__caret"></span></p>
    <span class="loader__line"><i></i></span>
  </div>
  ${chromeMarkup()}

  <main>
    <section id="top" class="hero" aria-label="Introduction">
      <!-- The two name lines sit on either side of the avatar in the stacking order:
           "Michael" behind the head, "Ajibola" in front of the chest. -->
      <h1 class="name">
        <span class="visually-hidden">${esc(c.firstName)} ${esc(c.lastName)}</span>
        <span class="name__line name__line--1" aria-hidden="true"><span class="name__inner">${esc(c.firstName)}</span></span>
        <span class="name__line name__line--2" aria-hidden="true"><span class="name__inner">${esc(c.lastName)}</span></span>
      </h1>

      <!-- Ghost copy in front of the avatar: where the letters cross the bust they turn
           faint and see-through, so the outfit always shows. Outside the bust the solid
           line underneath shows through, so the letters read as one. -->
      <div class="name name--ghost" aria-hidden="true">
        <span class="name__line name__line--1"><span class="name__inner">${esc(c.firstName)}</span></span>
        <span class="name__line name__line--2"><span class="name__inner">${esc(c.lastName)}</span></span>
      </div>

      <button type="button" class="portrait" id="fig" aria-label="${esc(c.firstName)}'s avatar. Click to change the look." aria-expanded="false"><span class="fig-in" id="figIn"></span></button>

      ${wardrobeMarkup}

      <div class="hero__below">
        <ul class="services services--mobile" aria-label="Services">${services}</ul>
        <p class="hero__intro">${esc(c.intro)}</p>
        <a class="cta" href="${esc(c.cta.href)}"><span>${esc(c.cta.label)}</span>${arrowIcon}</a>
      </div>

      <div class="trust">
        <div class="trust__avatars">${avatars}</div>
        <p>${esc(c.trustedBy.before)}<strong>${esc(c.trustedBy.strong)}</strong>${esc(c.trustedBy.after)}</p>
      </div>

      <ul class="services services--desktop" aria-label="Services">${services}</ul>
    </section>

    ${workMarkup}
    ${resultsMarkup(c.results)}
    ${storyMarkup()}
    ${resumeMarkup(c.resume)}
  </main>

  ${contactMarkup(c)}

  <button type="button" class="buddy" id="buddy" aria-label="Back to the avatar"><span class="buddy__in" id="buddyIn"></span><span class="buddy__tip">Dress me up</span></button>
`;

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
document.querySelector('.hero .cta')?.addEventListener('click', (e) => {
  const ct = document.querySelector('#contact'); if (!ct) return;
  e.preventDefault();
  ct.scrollIntoView({ block: 'start' });
  history.replaceState(null, '', '#contact');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelector('#f-name')?.focus({ preventScroll: true });
});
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
// White screen, Michael's name typed letter by letter in the site's heading font, a thin line
// that fills as the page gets ready, then the screen wipes up to reveal the hero.
const loader = document.querySelector('.loader');
const word = loader.querySelector('.loader__word');
const line = loader.querySelector('.loader__line');

function finishLoading() {
  document.documentElement.classList.add('is-loaded');
  if (!reducedMotion) setTimeout(() => S.react('wow', 800), 900);
  loader.addEventListener('transitionend', () => loader.remove(), { once: true });
  setTimeout(() => loader.remove(), 1500); // fallback if transitionend never fires
}

if (reducedMotion || sessionStorage.getItem('seenLoader')) {
  loader.remove();
  document.documentElement.classList.add('is-loaded', 'no-intro');
} else {
  sessionStorage.setItem('seenLoader', '1');
  const text = `${c.firstName} ${c.lastName}`;
  const typeFor = 1100; // the whole name takes about a second to type
  // ask for the heading font by name: fonts.ready alone can resolve before Syne is even requested
  const fontsReady = document.fonts ? document.fonts.load(`700 52px Syne`, text).then(() => document.fonts.ready) : Promise.resolve();
  let fontsDone = false;
  fontsReady.then(() => { fontsDone = true; }, () => { fontsDone = true; });
  // typing starts once Syne is in (or after 1.5 s at most), so the name never shows in a fallback font
  Promise.race([fontsReady.catch(() => {}), new Promise((r) => setTimeout(r, 1500))]).then(() => {
    loader.classList.add('is-typing');
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / typeFor, 1);
      word.textContent = text.slice(0, Math.ceil(p * text.length));
      // the line follows the typing and only completes once the fonts are ready
      line.style.setProperty('--p', (fontsDone ? p : Math.min(p, 0.9)).toFixed(3));
      if (p < 1 || !fontsDone) requestAnimationFrame(tick);
      else setTimeout(finishLoading, 420); // a beat to read the full name
    };
    requestAnimationFrame(tick);
  });
}
