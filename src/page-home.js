/* The home page's markup, as one string. It is used twice: by main.js in the browser, and at build
   time (scripts/prerender.mjs), which writes it into dist/index.html so the page's text is in the
   HTML itself, for search engines, AI readers and link previews, before any script runs. */
import { content as c } from './content.js';
import { chromeMarkup, esc, arrowIcon } from './chrome.js';
import { wardrobeMarkup } from './avatar/wardrobe.js';
import { workMarkup } from './sections/work.js';
import { resumeMarkup, contactMarkup } from './sections/resume.js';
import { resultsMarkup } from './sections/results.js';
import { storyMarkup } from './sections/story.js';

export function homeMarkup() {
  const avatars = c.clientAvatars
    .map((a) =>
      a.src
        ? `<img class="avatar" src="${esc(a.src)}" alt="${esc(a.alt || '')}" title="${esc(a.alt || '')}" width="88" height="88" />`
        : `<span class="avatar avatar--initials" aria-hidden="true">${esc(a.initials)}</span>`,
    )
    .join('');

  const services = c.services.map((s) => `<li>${esc(s)}</li>`).join('');

  return `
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
}
