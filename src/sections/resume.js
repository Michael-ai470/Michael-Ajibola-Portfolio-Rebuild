import { dsTitle } from '../chrome.js';
/* Resume section and contact footer. Layout adapted from the Anderson portfolio. */

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const arrow = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const sendIco = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const copyIco ='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2.5"/><path d="M5 15V7a2 2 0 0 1 2-2h8"/></svg>';

export function resumeMarkup(r) {
  return `
  <section class="resume" id="resume" aria-labelledby="resumeH">
    <div class="wrap rs">
      <div class="rs-intro">
        <h2 id="resumeH" class="ds-title">${dsTitle('Resume', '04')}</h2>
        <p>${esc(r.text)}</p>
        <div class="btns">
          ${r.cv ? `<a class="btn dark" href="${esc(r.cv)}" download="Michael-Ajibola-CV.pdf">Download CV ${arrow}</a>` : ''}
          ${r.linkedin ? `<a class="btn line" href="${esc(r.linkedin)}" target="_blank" rel="noopener">LinkedIn ${arrow}</a>` : ''}
        </div>
        <ul class="chips" aria-label="Skills">${r.skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      </div>
      <div>
        <ol class="jobs">
          ${r.jobs.map(([role, org, dates, text]) => `
            <li>
              <span><b>${esc(role)}</b><span class="org">${esc(org)}</span></span>
              <time>${esc(dates)}</time>
              ${text ? `<p>${esc(text)}</p>` : ''}
            </li>`).join('')}
        </ol>
        ${r.education ? `<p class="edu"><span>Education</span>${esc(r.education)}</p>` : ''}
        ${r.certifications ? `<p class="edu"><span>Certified</span>${esc(r.certifications)}</p>` : ''}
      </div>
    </div>
  </section>`;
}

export function contactMarkup(c) {
  return `
  <footer class="contact" id="contact" aria-labelledby="contactH">
    <div class="wrap">
      <div class="ct">
        <div class="ct-info">
          <div class="ct-face" id="ctFace" aria-hidden="true"></div>
          <h2 id="contactH">${dsTitle(c.contact.title, '05')}</h2>
          <p class="ct-text">${esc(c.contact.text)}</p>
          ${c.contact.availability ? `<ul class="ct-avail" aria-label="Availability">
            <li><i aria-hidden="true"></i>${esc(c.contact.availability.booking)}</li>
            <li>${esc(c.contact.availability.turnaround)}</li>
            ${c.contact.availability.guarantee ? `<li>${esc(c.contact.availability.guarantee)}</li>` : ''}
            <li>${esc(c.contact.availability.reply)}</li>
          </ul>` : ''}
          <div class="mailrow">
            <a class="mail" href="mailto:${esc(c.email)}">${esc(c.email).replace('@', '@<wbr>')}</a>
            <button type="button" class="copy" id="copyMail" aria-label="Copy email">${copyIco}</button>
          </div>
          <div class="ct-links">${c.socials.map((s) => `<a href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('')}</div>
        </div>
        <div id="formWrap">
          <form class="form" id="contactForm" novalidate>
            <h3>Send a message</h3>
            <div class="two">
              <div class="field"><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" maxlength="100" required><span class="err" data-err="name"></span></div>
              <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" maxlength="160" required><span class="err" data-err="email"></span></div>
            </div>
            <fieldset class="topics">
              <legend class="legend">What's it about?</legend>
              ${['Freelance project', 'Full-time role', 'Collaboration', 'Just saying hi'].map((t, i) => `<label><input type="radio" name="topic" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}
            </fieldset>
            ${c.contact.timelines ? `<div class="two qualify" id="qualify">
              <div class="field"><label for="f-when">Timeline <small>optional</small></label><select id="f-when" name="timeline"><option value="">Choose one</option>${c.contact.timelines.map((t) => `<option>${esc(t)}</option>`).join('')}</select></div>
              <div class="field"><label for="f-budget">Budget <small>optional</small></label><select id="f-budget" name="budget"><option value="">Choose one</option>${c.contact.budgets.map((t) => `<option>${esc(t)}</option>`).join('')}</select></div>
            </div>` : ''}
            <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" maxlength="5000" placeholder="A few lines about the project or role" required></textarea><span class="err" data-err="message"></span></div>
            <div class="hp" aria-hidden="true"><label for="f-web">Leave this empty</label><input id="f-web" name="_gotcha" tabindex="-1" autocomplete="off"></div>
            <button type="submit" class="send" id="send">Send message ${sendIco}</button>
            <p class="form-msg" id="formMsg" role="status"></p>
          </form>
        </div>
      </div>
      <div class="foot">
        <span>© ${new Date().getFullYear()} ${esc(c.firstName)} ${esc(c.lastName)}</span>
        <span class="foot-soc">${c.socials.map((s) => `<a href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('')}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </div>
  </footer>`;
}

/* Contact form: validates in place, then sends the message through Formspree without leaving
   the page. If sending fails (offline, blocked), the visitor gets a ready-filled email instead. */
export function initContactForm(email, endpoint) {
  const form = document.getElementById('contactForm'); if (!form) return;
  const msg = document.getElementById('formMsg');
  const v = (n) => (form.elements[n].value || '').trim();
  const fieldErr = (name, text) => {
    const f = form.elements[name], e = form.querySelector(`[data-err="${name}"]`);
    if (e) e.textContent = text || '';
    f.setAttribute('aria-invalid', text ? 'true' : 'false');
    return !text;
  };
  const validate = () => {
    let ok = fieldErr('name', v('name') ? '' : 'Add your name');
    ok = fieldErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')) ? '' : 'Add an email I can reply to') && ok;
    ok = fieldErr('message', v('message').length >= 10 ? '' : 'Tell me a little more (10 characters or more)') && ok;
    return ok;
  };
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') validate(); });
  // Timeline and budget only matter for a project, so they appear when "Freelance project" is chosen
  const qualify = form.querySelector('#qualify');
  const syncQualify = () => { if (!qualify) return; const on = form.elements.topic.value === 'Freelance project'; qualify.hidden = !on; qualify.querySelectorAll('select').forEach((x) => (x.disabled = !on)); };
  form.addEventListener('change', (e) => { if (e.target.name === 'topic') syncQualify(); });
  syncQualify();
  const send = form.querySelector('#send'), sendLabel = send.innerHTML;
  const extra = () => (qualify && !qualify.hidden ? `\n\nTimeline: ${form.elements.timeline.value || 'Not given'}\nBudget: ${form.elements.budget.value || 'Not given'}` : '');
  const mailto = () => `mailto:${email}?subject=${encodeURIComponent(`${form.elements.topic.value}: from ${v('name')}`)}&body=${encodeURIComponent(`${v('message')}${extra()}\n\n${v('name')}\n${v('email')}`)}`;
  const bad = (html) => { msg.className = 'form-msg bad'; msg.innerHTML = html; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = ''; msg.className = 'form-msg';
    if (v('_gotcha')) return; // spam trap: people never see this field
    if (!validate()) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    if (!endpoint) { window.location.href = mailto(); return; }

    send.disabled = true; send.textContent = 'Sending…'; form.setAttribute('aria-busy', 'true');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: v('name'), email: v('email'), topic: form.elements.topic.value, message: v('message'),
          ...(qualify && !qualify.hidden ? { timeline: form.elements.timeline.value || 'Not given', budget: form.elements.budget.value || 'Not given' } : {}),
          _subject: `${form.elements.topic.value}: from ${v('name')}`, _replyto: v('email'), _gotcha: v('_gotcha'),
        }),
      });
      if (res.ok) {
        // replace the form with a thank-you, in the same card
        const first = v('name').split(/\s+/)[0];
        form.innerHTML = `<div class="sent" role="status"><span class="sent__tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
          <h3>Thanks, ${first.replace(/[<>&"]/g, '')}. Message sent.</h3><p>It’s in my inbox. I usually reply within a day, at the email you gave.</p></div>`;
        return;
      }
      // Formspree explains what was wrong with each field
      const data = await res.json().catch(() => ({}));
      const errs = data.errors || [];
      errs.forEach((x) => { if (x.field && form.elements[x.field]) fieldErr(x.field, x.message); });
      bad(`${errs.find((x) => !x.field)?.message || 'That didn’t go through.'} You can also <a href="${mailto()}">send it by email</a>.`);
    } catch {
      bad(`Couldn’t reach the server. Check your connection, or <a href="${mailto()}">send it by email</a> instead.`);
    } finally {
      if (form.contains(send)) { send.disabled = false; send.innerHTML = sendLabel; form.removeAttribute('aria-busy'); }
    }
  });
}
