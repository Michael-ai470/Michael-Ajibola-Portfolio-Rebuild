import { dsTitle } from '../chrome.js';
import { GROUPS, groupFromHash } from '../work-groups.js';
/* Work section: filterable project list, a preview card that follows the cursor,
   and a detail sheet. Adapted from the Anderson portfolio (home.js + core.js). */

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const icon = (d) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  out: '<path d="M14 5h5v5M19 5l-8 8M17 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V9a1.5 1.5 0 0 1 1.5-1.5H11"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
};

// case-study data, so the quick view can show real captures and link to the full story
const CASES = import.meta.glob('../cases/*.json', { eager: true, import: 'default' });
const caseOf = (id) => CASES[`../cases/${id}.json`];

export const CATS = {
  client: ['Client work', 'Client work'],
  product: ['Products', 'Product'],
  studio: ['Own studios', 'Own studio'],
  lab: ['Motion lab', 'Motion lab'],
  tool: ['Open source', 'Open source'],
};

/* drawn phone screens, used when a project has no image */
function mock(p) {
  const row = (a, b, v, col) => `<div class="m-row"><i style="background:${col || p.t}"></i><span><b>${a}</b><small>${b}</small></span><em>${v}</em></div>`;
  let h = '';
  switch (p.kind) {
    case 'inventory': h = `<div class="m-card" style="background:${p.c}"><small>Stock value</small><strong>₦4.2m</strong><div class="m-bars">${[40, 62, 48, 80, 66, 92, 74].map((x) => `<i style="height:${x}%"></i>`).join('')}</div></div>` + row('Rice, 50kg', '12 bags left', 'Low', '#FFD9C9') + row('Groundnut oil', '48 bottles', 'OK') + row('Sugar', '30 packs', 'OK'); break;
    case 'bills': h = `<div class="m-card" style="background:${p.c}"><small>Wallet balance</small><strong>₦28,450</strong></div><div class="m-grid">${['Airtime', 'Data', 'Power', 'Cable'].map((x, i) => `<span><i style="background:${['#FFE1A8', '#D3F0E0', p.t, '#FFD9E4'][i]}"></i>${x}</span>`).join('')}</div>` + row('MTN airtime', 'Today', '₦1,000') + row('Ikeja Electric', 'Yesterday', '₦12,500'); break;
    case 'wallet': h = `<div class="m-card" style="background:linear-gradient(135deg,${p.c},#7FA6FF)"><small>USD balance</small><strong>$1,240.50</strong><span class="m-chip">Send · Convert</span></div>` + row('Received from Tobi', 'Today', '+$120', '#D3F0E0') + row('Converted to NGN', 'Mon', '-$50') + row('Card top up', 'Sun', '-$35'); break;
    case 'giftcard': h = `<div class="m-card" style="background:linear-gradient(135deg,${p.c},#7FA6FF)"><small>Gift card</small><strong>$100</strong></div><div class="m-kv"><small>Rate</small><b>₦1,520 / $</b></div><div class="m-kv"><small>You get</small><b>₦152,000</b></div><span class="m-btn" style="background:${p.c}">Sell gift card</span>`; break;
    case 'rental': h = `<div class="m-photo" style="background:linear-gradient(160deg,#9ED8F0,#F6D7A8 70%)"></div><b class="m-t">2BR, Lekki Phase 1</b><small>Pool · Gym · Sea view</small><div class="m-kv"><small>From</small><b>₦85,000 / night</b></div><span class="m-btn" style="background:${p.c}">Check availability</span>`; break;
    case 'migrate': h = `<div class="m-card" style="background:${p.c}"><small>Your move</small><strong>Canada</strong><div class="m-track"><i style="width:62%"></i></div></div>` + row('Pick a pathway', 'Done', '✓', '#D3F0E0') + row('Documents checklist', '4 of 7', '›') + row('Book a consultation', 'Next', '›'); break;
    case 'fintech': h = `<div class="m-card" style="background:#111216"><small>Portfolio</small><strong>$12,480</strong><svg viewBox="0 0 100 36" preserveAspectRatio="none"><path d="M0 30L14 26L28 28L42 17L56 20L70 9L84 12L100 3" fill="none" stroke="#7CF2B0" stroke-width="2.4" stroke-linejoin="round"/></svg></div>` + row('Savings vault', '4.1% yearly', '$3,200', '#E6F8EE') + row('Card ending 2208', 'Active', 'Freeze'); break;
    case 'shop': h = `<div class="m-prod" style="background:${p.t}"><svg viewBox="0 0 100 80"><rect x="22" y="14" width="56" height="34" rx="10" fill="${p.c}"/><rect x="16" y="40" width="68" height="18" rx="8" fill="#B87445"/><rect x="24" y="56" width="5" height="18" rx="2" fill="#5A3622"/><rect x="71" y="56" width="5" height="18" rx="2" fill="#5A3622"/></svg></div><b class="m-t">Oak lounge chair</b><small>₦185,000 · 4 colours</small><span class="m-btn" style="background:${p.c}">Add to cart</span>`; break;
    case 'rooms': h = `<div class="m-match" style="background:${p.t}"><strong>92% match</strong><small>Tolu, 300 level, Engineering</small></div>` + row('Bluebell Hostel', '5 min to campus', '₦180k') + row('Unity Lodge', 'Shared, 2 beds', '₦120k'); break;
    case 'toast': h = `<div class="m-toast" style="background:${p.c}">Changes saved</div><div class="m-lines"><i></i><i style="width:60%"></i><i></i><i style="width:75%"></i></div><div class="m-ab"><span>Top</span><span class="on" style="background:${p.c}">Bottom</span></div><div class="m-toast b">Changes saved</div>`; break;
    case 'sofia': h = `<div class="m-card" style="background:${p.c}"><small>Sofia · 12 credits</small><strong>Tailor my CV</strong><span class="m-chip">Upload CV · Paste job</span></div><div class="m-grid">${['CV', 'Recruit', 'Plans', 'Tax'].map((x, i) => `<span><i style="background:${['#E3E0FF', '#FFE9C7', '#D3F0E0', '#FFDCE3'][i]}"></i>${x}</span>`).join('')}</div>` + row('Cover letter', 'Career engine', 'Done', '#D3F0E0') + row('Business plan', 'Running…', '68%'); break;
    case 'motion': h = `<div class="m-card" style="background:#111113"><small>web-motion-kit</small><strong>53 recipes</strong><svg viewBox="0 0 100 36" preserveAspectRatio="none"><path d="M0 34C30 34 38 2 100 2" fill="none" stroke="${p.c}" stroke-width="2.6"/></svg></div>` + row('scrollReveal()', 'Scroll effects', '↗', p.t) + row('heroReel()', 'Heroes', '↗') + row('magnetic()', 'Hover effects', '↗') + `<div class="m-lines"><i></i><i style="width:60%"></i></div>`; break;
    default: h = `<div class="m-card" style="background:${p.c}"><small>${esc(CATS[p.cat][1])}</small><strong>${esc(p.name)}</strong></div><div class="m-lines"><i></i><i style="width:70%"></i><i></i></div>` + row('Overview', 'Section', '›') + row('Details', 'Section', '›');
  }
  return `<div class="mock"><div class="m-frame"><div class="m-screen"><div class="m-status"><b>9:41</b><span></span></div><div class="m-bar"><b>${esc(p.name)}</b><i style="background:${p.c}"></i></div>${h}</div></div></div>`;
}
// covers are 1280×731 screenshots of the live site, shown in a small browser frame
const shot = (p, eager = false) => (p.image
  ? `<figure class="browser"><span class="browser__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="shot" src="${esc(p.image)}" alt="${esc(p.name)} home page" width="1280" height="731" loading="${eager ? 'eager' : 'lazy'}" decoding="async"></figure>`
  : mock(p));

// One row. The whole row opens the project (a link stretched over it); "View live" sits above that
// link, so it can be its own link without nesting one inside the other.
export const rowHTML = (p, i) => `
  <li class="row${p.link ? ' is-live' : ''}" data-cat="${p.cat}" data-id="${esc(p.id)}" style="--c:${p.c};--t:${p.t};--n:${i}">
    <a class="r-hit" href="${caseOf(p.id) ? `/work/${esc(p.id)}/` : esc(p.link || p.repo)}" data-id="${esc(p.id)}" aria-label="${esc(p.name)}: open the project"></a>
    <span class="r-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
    <span class="r-thumb" aria-hidden="true">${p.thumb ? `<img src="${esc(p.thumb)}" alt="" width="240" height="316" loading="lazy" decoding="async">` : mock(p)}</span>
    <span class="r-name">${esc(p.name)}</span>
    <span class="r-text">
      ${caseOf(p.id) ? '<small class="r-ey">Case study</small>' : ''}
      <span class="r-line">${esc(p.line)}</span>
      ${p.win ? `<span class="r-m"><b>${esc(p.win[0])}</b><span>${esc(p.win[1])}</span></span>` : ''}
    </span>
    <span class="r-cat${p.link ? ' live' : ''}">${p.link ? '<i></i>Live' : esc(CATS[p.cat][1])}</span>
    ${p.link
      ? `<a class="r-live" href="${esc(p.link)}" target="_blank" rel="noopener">View live ${icon(ICONS.out)}</a>`
      : `<a class="r-live r-live--code" href="${esc(p.repo)}" target="_blank" rel="noopener">View code ${icon(ICONS.out)}</a>`}
    <span class="r-go" aria-hidden="true">${icon(ICONS.arrow)}</span>
  </li>`;


// the filter buttons; "Live" is pressed in the opening view
const filtersHTML = (on = 'live') => GROUPS.map((f) => `<button type="button" data-f="${f.k}" aria-pressed="${f.k === on}">${f.label}<em>${f.items.length}</em></button>`).join('');

// The section arrives with its filters and the opening (Live) rows already in place, so the
// projects are in the page itself, for search engines and link previews, before any script runs.
export const workMarkup = `
  <section class="work" id="work" aria-labelledby="workH">
    <div class="wrap">
      <div class="sec-head">
        <h2 id="workH" class="ds-title">${dsTitle('Selected work', '01')}</h2>
        <div class="filters" id="filters" role="group" aria-label="Filter projects">${filtersHTML()}</div>
      </div>
      <ol class="list" id="list">${GROUPS[0].items.map(rowHTML).join('')}</ol>
    </div>
    <div class="peek" id="peek" aria-hidden="true"></div>
  </section>`;

export function initWork(projects, onHover) {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const hover = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = projects.filter((p) => CATS[p.cat] && (p.link || p.repo));

  const list = $('#list');
  const byId = (id) => P.find((x) => x.id === id);

  // Filters come from work-groups.js (shared with the Work menu). "Live" (the opening view) is the six
  // featured live projects; "All" is everything, including the extra GitHub projects, which appear nowhere else.
  const FILTERS = GROUPS;
  $('#filters').innerHTML = filtersHTML();

  // The list only ever holds the rows of the current filter, so what you see, what you hover
  // and what the quick view steps through are always the same projects.
  let vis = [];
  function setFilter(k) {
    const f = FILTERS.find((x) => x.k === k) || FILTERS[0];
    $$('#filters button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f.k)));
    vis = f.items;
    list.innerHTML = vis.map(rowHTML).join('');
    if (!reduce) list.querySelectorAll('.row').forEach((r) => r.classList.add('in'));
  }
  $('#filters').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.f); });
  list.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-id]'); if (!a) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks open the link
    e.preventDefault(); detail(byId(a.dataset.id));
  });

  /* cursor preview card */
  if (hover && !reduce) {
    const peek = $('#peek');
    let px = 0, py = 0, mx = 0, my = 0, ps = 0, pt = 0, pr = 0, cur = null;
    list.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (ps < 0.02) { px = mx; py = my; } });
    list.addEventListener('pointerover', (e) => {
      const row = e.target.closest('.row');
      // over the "View live" button the card steps aside, so it never covers what you are about to click
      if (e.target.closest('.r-live')) { pt = 0; cur = null; return; }
      if (!row) return; pt = 1;
      if (row.dataset.id === cur) return;
      cur = row.dataset.id; const p = byId(cur);
      peek.style.setProperty('--t', p.t); peek.style.setProperty('--c', p.c);
      peek.classList.toggle('has-img', !!p.image);
      peek.innerHTML = `<span class="pk-cat">${p.link ? '<i></i>Live · ' : ''}${esc(CATS[p.cat][1])}</span>${shot(p, true)}${p.win
        ? `<span class="pk-m"><b>${esc(p.win[0])}</b>${esc(p.win[1])}</span>` : '<span class="pk-go">Click to open</span>'}`;
      onHover?.(true);
    });
    list.addEventListener('pointerleave', () => { cur = null; pt = 0; onHover?.(false); });
    const loop = () => {
      const vx = mx - px; px += vx * 0.16; py += (my - py) * 0.16; ps += (pt - ps) * 0.18;
      pr += (Math.max(-12, Math.min(12, vx * 0.12)) - pr) * 0.15;
      peek.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-20%,-58%) rotate(${pr.toFixed(2)}deg) scale(${ps.toFixed(3)})`;
      peek.style.opacity = Math.min(1, ps * 1.4).toFixed(3);
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* quick view: real captures, the facts, and the way into the case study */
  function media(p) {
    const k = caseOf(p.id);
    const desk = k?.band?.find((x) => x.device === 'desktop')?.src || k?.sections?.find((x) => x.figure?.device === 'desktop')?.figure.src || p.shots?.[0] || p.image;
    const phone = k?.band?.find((x) => x.device === 'mobile')?.src || p.shots?.[1];
    if (!desk) return `<div class="qv-mock">${mock(p)}</div>`;
    return `<div class="qv-comp${phone ? ' has-phone' : ''}">
      <div class="qv-desk"><span class="qv-bar" aria-hidden="true"><i></i><i></i><i></i></span><img src="${esc(desk)}" alt="${esc(p.name)} on desktop" width="1800" height="1125"></div>
      ${phone ? `<div class="qv-phone"><img src="${esc(phone)}" alt="${esc(p.name)} on a phone" width="780" height="1688"></div>` : ''}
    </div>`;
  }
  const metaOf = (p) => {
    const k = caseOf(p.id); const m = Object.fromEntries(k?.meta || []);
    return [['Role', p.role], ['Year', p.year], ['Built with', p.tags?.filter((t) => !/^(client site|product|open source)$/i.test(t)).join(' · ')]]
      .concat(m.Scope ? [['Scope', m.Scope.split(/[.;]/)[0]]] : []).filter(([, v]) => v);
  };

  let dlg, cur = 0;
  function render(i, dir = 0) {
    cur = (i + vis.length) % vis.length;
    const p = vis[cur], k = caseOf(p.id);
    dlg.style.setProperty('--c', p.c); dlg.style.setProperty('--t', p.t);
    dlg.querySelector('.qv-body').innerHTML = `
      <div class="qv-media" data-dir="${dir}">
        <span class="qv-count">${String(cur + 1).padStart(2, '0')} <i>/ ${String(vis.length).padStart(2, '0')}</i></span>
        ${media(p)}
      </div>
      <div class="qv-copy">
        <p class="qv-cat">${esc(CATS[p.cat][1])}</p>
        <h3 id="qvTitle">${esc(p.name)}</h3>
        ${k || p.headline ? `<p class="qv-head">${esc(k ? k.headline : p.headline)}</p>` : ''}
        <p class="qv-line">${esc(p.line)}</p>
        ${p.win ? `<p class="qv-win"><b>${esc(p.win[0])}</b>${esc(p.win[1])}</p>` : ''}
        ${p.metrics?.length ? `<dl class="qv-stats">${p.metrics.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l || '')}</dd></div>`).join('')}</dl>` : ''}
        <dl class="qv-meta">${metaOf(p).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
        <div class="qv-actions">
          ${k ? `<a class="qv-go" href="/work/${esc(p.id)}/">Read the case study ${icon(ICONS.arrow)}</a>` : ''}
          ${p.link ? `<a class="qv-alt qv-alt--live" href="${esc(p.link)}" target="_blank" rel="noopener">View live ${icon(ICONS.out)}</a>`
            : p.repo ? `<a class="qv-alt" href="${esc(p.repo)}" target="_blank" rel="noopener">View the code ${icon(ICONS.out)}</a>` : ''}
        </div>
      </div>`;
  }
  function detail(p) {
    const opener = document.activeElement;
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.id = 'detail'; dlg.setAttribute('aria-labelledby', 'qvTitle');
      dlg.innerHTML = `<div class="qv">
        <div class="qv-body"></div>
        <div class="qv-foot">
          <button type="button" class="qv-nav" data-step="-1" aria-label="Previous project">${icon('<path d="M19 12H5M11 6l-6 6 6 6"/>')}<span>Previous</span></button>
          <button type="button" class="qv-nav" data-step="1" aria-label="Next project"><span>Next</span>${icon(ICONS.arrow)}</button>
        </div>
        <button class="qv-x" data-close aria-label="Close">${icon(ICONS.close)}</button>
      </div>`;
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
        const n = e.target.closest('[data-step]'); if (n) render(cur + +n.dataset.step, +n.dataset.step);
      });
      dlg.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') render(cur + 1, 1);
        if (e.key === 'ArrowLeft') render(cur - 1, -1);
      });
    }
    render(Math.max(0, vis.indexOf(p)));
    dlg.onclose = () => { if (opener?.focus && document.contains(opener)) opener.focus({ preventScroll: true }); };
    dlg.showModal(); dlg.querySelector('.qv-x').focus();
  }

  // links such as /#work/case (from the Work menu) open the list on that group
  const fromHash = (scroll) => {
    const k = groupFromHash(); if (!k) return false;
    setFilter(k);
    if (scroll) document.getElementById('work')?.scrollIntoView({ block: 'start' });
    return true;
  };
  if (!fromHash(false)) setFilter('live');
  else {
    // arriving from another page: scroll once the loading screen has gone
    const go = () => (document.documentElement.classList.contains('is-loaded') ? setTimeout(() => fromHash(true), 60) : requestAnimationFrame(go));
    go();
  }
  addEventListener('hashchange', () => fromHash(true));
}
