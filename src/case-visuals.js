/* Visuals built from each project's own data (no live site needed):
   Sofia's tool catalogue, form spec, architecture, payment flow, design tokens;
   the Motion Kit's rules and recipe catalogue. */
import { esc } from './chrome.js';

const SOFIA_ACCENT = { indigo: ['#EEF0FF', '#4F46E5'], teal: ['#ECFDF6', '#0D9488'], amber: ['#FFF8EB', '#D97706'], rose: ['#FFF1F2', '#E11D48'], violet: ['#F5F3FF', '#7C3AED'], slate: ['#F1F5F9', '#475569'] };

const ARCH_COLS = [
  ['Client', ['browser', 'admin']],
  ['Requests', ['catalog', 'api_run', 'api_job', 'payments', 'export']],
  ['Services', ['extract', 'rulesets', 'credits', 'webhooks', 'sweeper']],
  ['Background + AI', ['worker', 'engines', 'ai', 'providers']],
  ['External + data', ['moonshot', 'deepseek', 'anthropic', 'gateways', 'mysql']],
];

function cap(v) { return v?.caption ? `<p class="vis-cap">${esc(v.caption)}</p>` : ''; }

function catalogue(v, opts = {}) {
  const { tools, columns, engines, accents_by_engine: acc } = v.data;
  const col = (t, k) => t[columns.indexOf(k)];
  const list = opts.compact ? tools.filter((t) => col(t, 'status') === 'live').slice(0, 8) : tools;
  const card = (t) => {
    const [bg, fg] = SOFIA_ACCENT[acc[col(t, 'engine')]] || SOFIA_ACCENT.slate;
    const cr = col(t, 'credits');
    const soon = col(t, 'status') !== 'live';
    return `<li class="sf-tool${soon ? ' is-soon' : ''}" data-eng="${esc(col(t, 'engine'))}" style="--a-bg:${bg};--a-fg:${fg}">
      <span class="sf-tool__top"><i aria-hidden="true"></i><em>${soon ? 'Soon' : cr ? `${cr} credits` : 'Free'}</em></span>
      <b>${esc(col(t, 'name'))}</b><span>${esc(col(t, 'blurb'))}</span>
      <small>${esc(engines[col(t, 'engine')])}</small></li>`;
  };
  if (opts.compact) {
    return `<div class="sf-shot"><div class="sf-shot__bar"><b>Sofia</b><span>All tools</span><span>Career</span><span>Recruiting</span><span>Business</span><span>Tax</span></div>
      <ul class="sf-grid sf-grid--compact">${list.map(card).join('')}</ul></div>
      <p class="cs-band__note">Rebuilt from <code>app/catalog.py</code>: the real tool names, copy, prices and engines, in Sofia's own colours.</p>`;
  }
  const live = tools.filter((t) => col(t, 'status') === 'live').length;
  return `<div class="vis vis-cat" data-filter-root>
    <div class="vis-filters" role="group" aria-label="Filter tools by engine">
      <button type="button" aria-pressed="true" data-f="all">All <em>${tools.length}</em></button>
      ${Object.entries(engines).map(([k, n]) => `<button type="button" aria-pressed="false" data-f="${k}">${esc(n)} <em>${tools.filter((t) => col(t, 'engine') === k).length}</em></button>`).join('')}
    </div>
    <ul class="sf-grid">${list.map(card).join('')}</ul>
    <p class="vis-cap">${live} tools live, ${tools.length - live} shown as "soon" with a waitlist. ${esc(v.caption || '')}</p>
  </div>`;
}

function form(v) {
  const f = v.data;
  const field = (x) => {
    const lab = `<label>${esc(x.label)}${x.required ? ' <i>*</i>' : ''}</label>`;
    if (x.type === 'select') return `<div class="sf-f">${lab}<span class="sf-in sf-in--sel">${esc(x.options?.[0] || 'Select')}</span>${x.options ? `<small>${x.options.map(esc).join(' · ')}</small>` : ''}</div>`;
    if (x.type === 'textarea') return `<div class="sf-f sf-f--wide">${lab}<span class="sf-in sf-in--area"></span>${x.hint ? `<small>${esc(x.hint)}</small>` : ''}</div>`;
    return `<div class="sf-f">${lab}<span class="sf-in"></span>${x.hint ? `<small>${esc(x.hint)}</small>` : ''}</div>`;
  };
  return `<div class="vis vis-form">
    <div class="sf-form">
      <div class="sf-form__head"><b>${esc(f.tool)}</b><em>${f.credits} credits</em></div>
      <div class="sf-form__grid">${f.fields.map(field).join('')}</div>
      <span class="sf-btn">Generate · ${f.credits} credits</span>
    </div>
    <pre class="sf-spec"><code>${esc(`{"slug": "${f.slug}", "credits": ${f.credits},\n "inputs": [\n${f.fields.slice(0, 4).map((x) => `   {"key": "${x.key}", "type": "${x.type}", "required": ${x.required ? 'True' : 'False'}}`).join(',\n')},\n   …]}`)}</code></pre>
    ${cap(v)}
  </div>`;
}

function architecture(v) {
  const { nodes, edges } = v.data;
  const N = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return `<div class="vis vis-arch" data-arch='${esc(JSON.stringify(edges))}'>
    <div class="arch">
      <svg class="arch__lines" aria-hidden="true"></svg>
      ${ARCH_COLS.map(([title, ids]) => `<div class="arch__col"><p>${esc(title)}</p>
        ${ids.filter((id) => N[id]).map((id) => `<button type="button" class="arch__node" data-node="${id}"><b>${esc(N[id].label)}</b><span>${esc(N[id].detail)}</span></button>`).join('')}
      </div>`).join('')}
    </div>
    <div class="arch__info" aria-live="polite"><b>Hover or tap a part</b> to see what it talks to.</div>
    <ol class="arch__list">${edges.map(([a, b, l]) => `<li><b>${esc(N[a]?.label || a)}</b> → <b>${esc(N[b]?.label || b)}</b><span>${esc(l)}</span></li>`).join('')}</ol>
    ${cap(v)}
  </div>`;
}

function flow(v) {
  return `<div class="vis vis-flow"><ol class="flow">${v.data.steps.map((s) => `<li><span>${String(s.n).padStart(2, '0')}</span><div><b>${esc(s.title)}</b><p>${esc(s.detail)}</p></div></li>`).join('')}</ol>${cap(v)}</div>`;
}

function tokens(v) {
  const t = v.data;
  const sw = Object.entries(t.colors || {});
  return `<div class="vis vis-tokens">
    <ul class="tok-sw">${sw.map(([k, val]) => `<li><i style="background:${esc(val)}"></i><code>${esc(k)}</code><span>${esc(val)}</span></li>`).join('')}</ul>
    <dl class="tok-meta">
      ${Object.entries(t.fonts || {}).map(([k, val]) => `<div><dt><code>${esc(k)}</code></dt><dd>${esc(val.split(',')[0].replace(/"/g, ''))}</dd></div>`).join('')}
      ${Object.entries(t.radii || {}).map(([k, val]) => `<div><dt><code>${esc(k)}</code></dt><dd><i class="tok-r" style="border-radius:${esc(val)}"></i>${esc(val)}</dd></div>`).join('')}
    </dl>
    ${cap(v)}
  </div>`;
}

function rules(v) {
  return `<div class="vis vis-rules"><ol class="rules">${v.data.items.map((r, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><div><b>${esc(r.rule)}</b><p>${esc(r.why)}</p><small>${esc(r.source)}</small></div></li>`).join('')}</ol>${cap(v)}</div>`;
}

function kitCatalogue(v) {
  const items = v.data.items;
  const cats = [...new Set(items.map((x) => x.category))];
  return `<div class="vis vis-cat" data-filter-root>
    <div class="vis-filters" role="group" aria-label="Filter recipes by category">
      <button type="button" aria-pressed="true" data-f="all">All <em>${items.length}</em></button>
      ${cats.map((k, i) => `<button type="button" aria-pressed="false" data-f="c${i}">${esc(k)} <em>${items.filter((x) => x.category === k).length}</em></button>`).join('')}
    </div>
    <ul class="kit-grid">${items.map((x) => `<li data-eng="c${cats.indexOf(x.category)}"><code>${esc(x.name)}()</code><p>${esc(x.description)}</p>
      <small><span>${esc(x.file)}</span><span>${esc(x.driver)}</span>${x.phones && x.phones !== 'same' ? `<span>Phones: ${esc(x.phones)}</span>` : ''}</small></li>`).join('')}</ul>
    ${cap(v)}
  </div>`;
}

function testimonials(v) {
  const items = v.data.items, SHOW = 9;
  const tones = ['indigo', 'teal', 'amber', 'violet', 'rose', 'slate'];
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('');
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>';
  return `<div class="vis vis-tm" data-tm>
    <ul class="tm-wall">${items.map((t, i) => {
      const [bg, fg] = SOFIA_ACCENT[tones[i % tones.length]];
      return `<li class="tm-card"${i >= SHOW ? ' hidden' : ''}>
        <span class="tm-stars" aria-label="${t.rating} out of 5">${Array.from({ length: 5 }, (_, k) => `<i class="${k < t.rating ? 'on' : ''}">${star}</i>`).join('')}</span>
        <blockquote>${esc(t.quote)}</blockquote>
        <span class="tm-who"><i style="background:${bg};color:${fg}">${esc(initials(t.name))}</i><span><b>${esc(t.name)}</b><small>${esc(t.role)}</small></span></span>
      </li>`;
    }).join('')}</ul>
    ${items.length > SHOW ? `<button type="button" class="tm-more" aria-expanded="false">Show all ${items.length} reviews</button>` : ''}
  </div>`;
}

export function renderVisual(kind, d, opts = {}) {
  const v = d.visuals?.[kind];
  if (!v) return '';
  if (kind === 'catalogue') return d.slug === 'sofia' ? catalogue(v, opts) : kitCatalogue(v);
  return ({ form, architecture, flow, tokens, rules, testimonials }[kind] || (() => ''))(v);
}

export function wireVisuals(root) {
  // testimonial wall: show the rest on demand
  root.querySelectorAll('[data-tm]').forEach((box) => {
    const btn = box.querySelector('.tm-more'); if (!btn) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      box.querySelectorAll('.tm-card').forEach((c, i) => { if (i >= 9) c.hidden = !open; });
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Show fewer' : `Show all ${box.querySelectorAll('.tm-card').length} reviews`;
    });
  });

  // filter chips
  root.querySelectorAll('[data-filter-root]').forEach((box) => {
    box.querySelector('.vis-filters').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      box.querySelectorAll('.vis-filters button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      box.querySelectorAll('[data-eng]').forEach((li) => { li.hidden = b.dataset.f !== 'all' && li.dataset.eng !== b.dataset.f; });
    });
  });

  // architecture arrows, drawn from the real edge list
  root.querySelectorAll('.vis-arch').forEach((box) => {
    const edges = JSON.parse(box.dataset.arch);
    const arch = box.querySelector('.arch'), svg = box.querySelector('.arch__lines'), info = box.querySelector('.arch__info');
    const node = (id) => arch.querySelector(`[data-node="${id}"]`);
    function draw() {
      const r0 = arch.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${r0.width} ${r0.height}`);
      svg.innerHTML = '<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" fill="currentColor"/></marker></defs>' +
        edges.map(([a, b], i) => {
          const A = node(a)?.getBoundingClientRect(), B = node(b)?.getBoundingClientRect();
          if (!A || !B) return '';
          const fwd = B.left >= A.right - 4, back = B.right <= A.left + 4;
          let x1, x2;
          if (fwd) { x1 = A.right - r0.left; x2 = B.left - r0.left; } else if (back) { x1 = A.left - r0.left; x2 = B.right - r0.left; } else { x1 = A.right - r0.left; x2 = B.right - r0.left; }
          const y1 = A.top + A.height / 2 - r0.top, y2 = B.top + B.height / 2 - r0.top;
          const dx = fwd || back ? Math.max(30, Math.abs(x2 - x1) / 2) * (back ? -1 : 1) : 40;
          return `<path data-e="${i}" data-a="${a}" data-b="${b}" d="M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - (fwd || back ? dx : -dx)} ${y2} ${x2} ${y2}" marker-end="url(#ah)"/>`;
        }).join('');
    }
    function focus(id) {
      arch.classList.toggle('is-focus', !!id);
      arch.querySelectorAll('.arch__node').forEach((n) => n.classList.toggle('is-on', n.dataset.node === id));
      const rel = edges.map((e, i) => [e, i]).filter(([[a, b]]) => a === id || b === id);
      svg.querySelectorAll('path').forEach((p) => p.classList.toggle('is-on', !!id && (p.dataset.a === id || p.dataset.b === id)));
      rel.forEach(([[a, b]]) => { arch.querySelector(`[data-node="${a === id ? b : a}"]`)?.classList.add('is-near'); });
      if (!id) { arch.querySelectorAll('.is-near').forEach((n) => n.classList.remove('is-near')); info.innerHTML = '<b>Hover or tap a part</b> to see what it talks to.'; return; }
      const name = (x) => node(x)?.querySelector('b').textContent || x;
      info.innerHTML = `<b>${esc(name(id))}</b><ul>${rel.map(([[a, b, l]]) => `<li>${a === id ? '→' : '←'} ${esc(name(a === id ? b : a))}: <span>${esc(l)}</span></li>`).join('')}</ul>`;
    }
    arch.addEventListener('pointerover', (e) => { const n = e.target.closest('.arch__node'); if (n) { arch.querySelectorAll('.is-near').forEach((x) => x.classList.remove('is-near')); focus(n.dataset.node); } });
    arch.addEventListener('pointerleave', () => focus(null));
    arch.addEventListener('focusin', (e) => { const n = e.target.closest('.arch__node'); if (n) { arch.querySelectorAll('.is-near').forEach((x) => x.classList.remove('is-near')); focus(n.dataset.node); } });
    draw();
    new ResizeObserver(draw).observe(arch);
    document.fonts?.ready.then(draw);
  });
}
