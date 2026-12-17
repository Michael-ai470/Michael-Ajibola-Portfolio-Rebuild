/* Case study pages: /work/<slug>/. One renderer, data per project in src/cases/<slug>.json
   (researched from each repo's code, docs and commit history). */
import './style.css';
import './sections.css';
import './case.css';
import { content as c } from './content.js';
import { initChrome } from './chrome.js';
import { caseMarkup, caseExists } from './page-case.js';
import { initContactForm } from './sections/resume.js';
import { Mini } from './avatar/mini.js';
import { toast } from './avatar/wardrobe.js';
import { wireVisuals } from './case-visuals.js';

// Case pages have no loading screen: mark the page as loaded straight away. Without this the
// shared stylesheet keeps scrolling locked and the top bar hidden (it waits for the home loader).
document.documentElement.classList.add('is-loaded', 'no-intro');

const slug = document.body.dataset.case;
document.querySelector('#app').innerHTML = caseMarkup(slug);
initChrome();

if (caseExists(slug)) {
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
