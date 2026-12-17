/* Results: checkable numbers, each linked to its proof, and a marquee of who the work was for. */
import { esc, dsTitle } from '../chrome.js';

const arrow = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

export function resultsMarkup(r) {
  const names = r.builtFor.map((n) => `<span>${esc(n)}</span>`).join('<i aria-hidden="true">✦</i>');
  return `
  <section class="results" id="results" aria-labelledby="resultsH">
    <div class="wrap">
      <div class="results__head">
        <h2 id="resultsH" class="ds-title">${dsTitle(r.title, '02')}</h2>
        <p>${esc(r.intro)}</p>
      </div>
      <dl class="results__grid">
        ${r.stats.map((s) => `
          <div class="result">
            <dt data-count="${esc(s.value)}">${esc(s.value)}</dt>
            <dd>${esc(s.label)}${s.href ? `<a href="${esc(s.href)}">See how ${arrow}</a>` : ''}</dd>
          </div>`).join('')}
      </dl>
      ${r.cta ? `<p class="results__cta">${esc(r.cta.text)} <a href="/#contact" data-jump="contact">${esc(r.cta.link)} ${arrow}</a></p>` : ''}
    </div>
    <div class="results__band" aria-label="Brands I have built for: ${esc(r.builtFor.join(', '))}">
      <p class="results__k" aria-hidden="true">Built for</p>
      <div class="marquee" aria-hidden="true"><div class="marquee__track">${names}<i>✦</i>${names}<i>✦</i></div></div>
    </div>
  </section>`;
}

/** Numbers roll up the first time they scroll into view (static under reduced motion). */
export function initResults() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = document.querySelectorAll('.result dt[data-count]');
  if (reduce || !('IntersectionObserver' in window)) return;
  const roll = (el) => {
    const m = el.dataset.count.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const [, pre, num, post] = m, target = parseFloat(num), dur = 1300, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = `${pre}${Math.round(target * e)}${post}`;
      if (p < 1) requestAnimationFrame(step); else el.textContent = el.dataset.count;
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { roll(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}
