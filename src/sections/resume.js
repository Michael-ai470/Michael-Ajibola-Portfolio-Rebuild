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
        <p class="eyebrow">04 — Resume</p>
        <h2 id="resumeH">Resume</h2>
        <p>${esc(r.text)}</p>
        <div class="btns">
          ${r.cv ? `<a class="btn dark" href="${esc(r.cv)}" download>Download CV ${arrow}</a>` : ''}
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
          <p class="eyebrow">05 — Contact</p>
          <h2 id="contactH">${esc(c.contact.title)}</h2>
          <p class="ct-text">${esc(c.contact.text)}</p>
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
            <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" maxlength="5000" placeholder="A few lines about the project or role" required></textarea><span class="err" data-err="message"></span></div>
            <div class="hp" aria-hidden="true"><label for="f-web">Leave this empty</label><input id="f-web" name="website" tabindex="-1" autocomplete="off"></div>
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

/* Contact form: validates in place. Until a sending service is connected, a valid message
   opens the visitor's email app with everything they typed already filled in. */
export function initContactForm(email) {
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
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = ''; msg.className = 'form-msg';
    if (v('website')) return; // spam trap
    if (!validate()) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    const topic = form.elements.topic.value;
    const subject = encodeURIComponent(`${topic}: from ${v('name')}`);
    const body = encodeURIComponent(`${v('message')}\n\n${v('name')}\n${v('email')}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    msg.textContent = 'Your email app should open with your message ready to send. If it doesn’t, write to me at ' + email + '.';
  });
}
