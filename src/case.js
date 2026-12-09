/* Case study pages: /work/<slug>/. One renderer, data per project in src/cases/<slug>.json
   (researched from each repo's code, docs and commit history). */
import '@fontsource/syne/600.css';
import '@fontsource/syne/700.css';
import '@fontsource/syne/800.css';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import './style.css';
import './sections.css';
import './case.css';
import { content as c } from './content.js';
import { chromeMarkup, initChrome, esc } from './chrome.js';
import { contactMarkup, initContactForm } from './sections/resume.js';
import { Mini } from './avatar/mini.js';
import { toast } from './avatar/wardrobe.js';
import { renderVisual, wireVisuals } from './case-visuals.js';

// Case pages have no loading screen: mark the page as loaded straight away. Without this the
// shared stylesheet keeps scrolling locked and the top bar hidden (it waits for the home loader).
document.documentElement.classList.add('is-loaded', 'no-intro');

const CASES = import.meta.glob('./cases/*.json', { eager: true, import: 'default' });
// only projects that have a case study take part in the numbering and the "next case" link
const ORDER = c.projects.map((p) => p.id).filter((id) => CASES[`./cases/${id}.json`]);
const slug = document.body.dataset.case;
const d = CASES[`./cases/${slug}.json`];
const project = c.projects.find((p) => p.id === slug) || {};

const ico = (path) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
const I = {
  out: '<path d="M7 17 17 7M8 7h9v9"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
};
const DEVICE = { desktop: 'Desktop · 1440px', tablet: 'Tablet · 834px', mobile: 'Phone · 390px' };

// Inline `code` and commit hashes in prose. Hashes link to the commit when the repo is safe to share.
function rich(text) {
  let s = esc(text).replace(/`([^`]+)`/g, '<code>$1</code>');
  if (d.linkCommits) {
    s = s.replace(/\b([0-9a-f]{7})\b(?![^<]*<\/code>)/g, (m, h) => (/[a-f]/.test(h) && /\d/.test(h)
      ? `<a class="commit" href="${d.repo}/commit/${h}" target="_blank" rel="noopener" title="See this commit on GitHub">${h}</a>` : m));
  }
  return s;
}

function frame(src, device, alt, eager = false) {
  const img = `<img src="${esc(src)}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  if (device === 'mobile') return `<div class="dev dev--phone"><span class="dev__notch" aria-hidden="true"></span>${img}</div>`;
  if (device === 'tablet') return `<div class="dev dev--tablet">${img}</div>`;
  return `<div class="dev dev--browser"><span class="dev__bar" aria-hidden="true"><i></i><i></i><i></i><b>${esc((d.live || d.repo).replace(/^https?:\/\//, ''))}</b></span>${img}</div>`;
}

function figure(f, cls = '') {
  if (!f) return '';
  return `<figure class="cs-fig cs-fig--${f.device} ${cls}">
    ${frame(f.src, f.device, f.caption)}
    <figcaption><span class="cs-chip">${DEVICE[f.device] || ''}</span>${esc(f.caption)}</figcaption>
  </figure>`;
}

function codeBlock(k) {
  if (!k?.snippet) return '';
  return `<figure class="cs-code">
    <figcaption>${ico(I.code)}<span>${esc(k.file)}</span></figcaption>
    <pre><code>${esc(k.snippet.replace(/\s+$/, ''))}</code></pre>
  </figure>`;
}

function band() {
  if (d.band?.length) {
    const by = Object.fromEntries(d.band.map((b) => [b.device, b]));
    return `<div class="cs-band" style="--c:${project.c};--t:${project.t}">
      <div class="cs-band__stage">
        ${by.desktop ? `<div class="cs-band__desk">${frame(by.desktop.src, 'desktop', `${d.name} on desktop`, true)}</div>` : ''}
        ${by.tablet ? `<div class="cs-band__tab">${frame(by.tablet.src, 'tablet', `${d.name} on a tablet`, true)}</div>` : ''}
        ${by.mobile ? `<div class="cs-band__phone">${frame(by.mobile.src, 'mobile', `${d.name} on a phone`, true)}</div>` : ''}
      </div>
      <p class="cs-band__note">The same home page on desktop, tablet and phone, captured from the live site.</p>
    </div>`;
  }
  // no live site: lead with the strongest visual from the project itself
  // (the lead figure is then left out of its section so it isn't shown twice)
  let lead;
  if (slug === 'sofia') lead = renderVisual('catalogue', d, { compact: true });
  else { const s0 = d.sections.find((s) => s.figure); lead = figure(s0?.figure); if (s0) s0.figure = null; }
  return `<div class="cs-band cs-band--flat" style="--c:${project.c};--t:${project.t}">${lead}</div>`;
}

function section(s, i) {
  return `<section class="cs-sec" id="s${i + 1}">
    <div class="cs-sec__label"><span>${String(i + 1).padStart(2, '0')}</span>${esc(s.label)}</div>
    <div class="cs-sec__body">
      <h2>${esc(s.title)}</h2>
      ${s.body.map((p) => `<p>${rich(p)}</p>`).join('')}
      ${s.bullets?.length ? `<ul class="cs-list">${s.bullets.map((b) => `<li>${rich(b)}</li>`).join('')}</ul>` : ''}
      ${codeBlock(s.code)}
    </div>
    ${s.figure ? `<div class="cs-sec__media">${figure(s.figure)}</div>` : ''}
    ${s.visual ? `<div class="cs-sec__media cs-sec__media--wide">${renderVisual(s.visual, d)}</div>` : ''}
  </section>`;
}

function challenges() {
  if (!d.challenges?.length) return '';
  return `<section class="cs-block cs-fixes" id="fixes">
    <div class="cs-block__head"><p class="eyebrow">Problems & fixes</p><h2>What broke, why, and what I changed</h2>
      <p>${d.challenges.length} real problems from the build, each traced to its cause.${d.linkCommits ? ' Commit references open the change on GitHub.' : ''}</p></div>
    <ol class="cs-fixes__list">
      ${d.challenges.map((x, i) => `<li class="cs-fix">
        <span class="cs-fix__n">${String(i + 1).padStart(2, '0')}</span>
        <div class="cs-fix__grid">
          <div><h3>Problem</h3><p>${rich(x.problem)}</p></div>
          <div><h3>Cause</h3><p>${rich(x.cause)}</p></div>
          <div><h3>Fix</h3><p>${rich(x.fix)}</p></div>
        </div>
        ${x.evidence ? `<p class="cs-fix__ev"><span>Evidence</span><span>${rich(x.evidence)}</span></p>` : ''}
      </li>`).join('')}
    </ol>
  </section>`;
}

function gallery() {
  if (!d.gallery?.length) return '';
  return `<section class="cs-block" id="more"><div class="cs-block__head"><p class="eyebrow">More screens</p><h2>Other views worth seeing</h2></div>
    <div class="cs-gallery">${d.gallery.map((g) => figure(g)).join('')}</div></section>`;
}

function reflection() {
  const r = d.reflection || {};
  if (!r.held_up && !r.hard && !r.next) return '';
  return `<section class="cs-block cs-reflect" id="reflection">
    <div class="cs-block__head"><p class="eyebrow">Looking back</p><h2>What I'd tell myself at the start</h2></div>
    <div class="cs-reflect__grid">
      ${[['What held up', r.held_up], ['What was hard', r.hard], ["What I'd do next", r.next]].filter(([, v]) => v)
        .map(([k, v]) => `<div><h3>${k}</h3><p>${rich(v)}</p></div>`).join('')}
    </div>
  </section>`;
}

function nextCase() {
  const i = ORDER.indexOf(slug);
  const nslug = ORDER[(i + 1) % ORDER.length];
  const n = CASES[`./cases/${nslug}.json`];
  const np = c.projects.find((p) => p.id === nslug) || {};
  if (!n) return '';
  const thumb = n.band?.[0]?.src || n.sections.find((s) => s.figure)?.figure.src || np.image || '';
  return `<a class="cs-next${thumb ? '' : ' cs-next--text'}" href="/work/${nslug}/" style="--c:${np.c};--t:${np.t}">
    <span class="cs-next__k">Next case study · ${String(((i + 1) % ORDER.length) + 1).padStart(2, '0')} / ${String(ORDER.length).padStart(2, '0')}</span>
    <span class="cs-next__name">${esc(n.name)}</span>
    <span class="cs-next__line">${esc(n.headline)}</span>
    ${thumb ? `<span class="cs-next__img"><img src="${esc(thumb)}" alt="" loading="lazy"></span>` : ''}
    <span class="cs-next__go">${ico(I.arrow)}</span>
  </a>`;
}

if (!d) {
  document.querySelector('#app').innerHTML = `${chromeMarkup()}<main class="cs"><div class="wrap cs-missing"><h1>Case study not found</h1><p><a href="/#work">Back to all work</a></p></div></main>`;
  initChrome();
} else {
  const n = ORDER.indexOf(slug) + 1;
  document.querySelector('#app').innerHTML = `
  ${chromeMarkup()}
  <main class="cs" style="--c:${project.c || '#111'};--t:${project.t || '#eee'}">
    <header class="cs-hero wrap">
      <a class="cs-back" href="/#work">${ico(I.back)} All work</a>
      <p class="cs-eyebrow"><span>${String(n).padStart(2, '0')} / ${String(ORDER.length).padStart(2, '0')}</span>${esc(d.eyebrow)}</p>
      <h1>${esc(d.headline)}</h1>
      <p class="cs-intro">${rich(d.intro)}</p>
      <div class="cs-actions">
        ${d.live ? `<a class="btn dark" href="${esc(d.live)}" target="_blank" rel="noopener">Visit the live site ${ico(I.out)}</a>` : ''}
        ${slug !== 'sofia' ? `<a class="btn line" href="${esc(d.repo)}" target="_blank" rel="noopener">View the code ${ico(I.out)}</a>` : '<span class="cs-note">Code walkthrough on request.</span>'}
      </div>
      <dl class="cs-meta">${d.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join('')}</dl>
    </header>

    <div class="wrap">${band()}</div>

    ${d.stats?.length ? `<div class="wrap"><dl class="cs-stats">${d.stats.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl></div>` : ''}

    <div class="wrap cs-story">
      ${d.sections.map(section).join('')}
    </div>

    <div class="wrap">
      ${challenges()}
      ${gallery()}
      ${reflection()}
      ${nextCase()}
    </div>
  </main>
  ${contactMarkup(c)}
  `;

  initChrome();
  Mini(document.querySelector('#ctFace'), 'C', undefined, { mood: 'wink' });
  wireVisuals(document);
  initContactForm(c.email, c.contact.formspree);
  document.querySelector('#copyMail')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(c.email); toast(`Email copied: ${c.email}`); } catch { toast(c.email); }
  });

  // reveal blocks as they scroll in (content stays visible without JS or with reduced motion)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('cs-anim');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.cs-sec, .cs-block, .cs-stats, .cs-band, .cs-next').forEach((el) => io.observe(el));
  }
}
