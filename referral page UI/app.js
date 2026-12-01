/* Plain JavaScript: referral lookup, contact form, and success celebration. */
(() => {
  const config = window.REFERRAL_CONFIG || {};
  const api = (config.apiUrl || 'http://127.0.0.1:8000').replace(/\/$/, '');
  const portal = (config.portalUrl || '').replace(/\/$/, '');
  const code = decodeURIComponent(location.pathname.match(/\/r\/([^/]+)/)?.[1] || new URLSearchParams(location.search).get('code') || config.defaultReferralCode || '');
  const $ = id => document.getElementById(id);
  const form = $('referral-form');
  let referrer = null;
  let submitting = false;

  function localNumber(value) {
    const digits = value.replace(/\D/g, '');
    return (digits.startsWith('00880') ? digits.slice(5) : digits.startsWith('880') ? digits.slice(3) : digits.startsWith('0') ? digits.slice(1) : digits).slice(0, 10);
  }
  function phoneNumber(value) {
    const local = localNumber(value);
    return /^1[3-9]\d{8}$/.test(local) ? '+880' + local : '';
  }
  function valid() {
    return !!$('referral-name').value.trim() && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('referral-email').value.trim()) && !!phoneNumber($('referral-phone').value) && $('referral-consent').checked;
  }
  function updateButton() {
    $('submit-button').disabled = submitting || !referrer || !valid();
  }
  function invitationError(invalid) {
    $('loading-state').hidden = true;
    form.hidden = true;
    $('invitation-error').hidden = false;
    $('invitation-error-title').textContent = invalid ? "Let's check that invitation." : 'A little connection hiccup.';
    $('invitation-error-copy').textContent = invalid ? "We couldn't find this referral link. Ask your friend to share their current BHE Uni invitation." : "We couldn't load this invitation right now. Your details haven't been submitted. Please try again.";
    $('retry-invitation').hidden = invalid;
  }
  async function loadInvitation() {
    referrer = null;
    $('loading-state').hidden = false;
    $('invitation-error').hidden = true;
    form.hidden = true;
    if (!/^[a-z\d_-]{1,80}$/i.test(code)) { invitationError(true); return; }
    try {
      const response = await fetch(`${api}/public/referral/${encodeURIComponent(code)}`, { signal: AbortSignal.timeout(8000) });
      if (response.status === 404) { invitationError(true); return; }
      if (!response.ok) throw new Error('Invitation unavailable');
      const data = await response.json();
      if (!data.valid) { invitationError(true); return; }
      referrer = data;
      const name = data.referrer_name || 'Your friend';
      $('referrer-name').textContent = name;
      $('referrer-initials').textContent = name.split(/\s+/).map(part => part[0]).slice(0, 2).join('');
      document.title = `${name} invited you to explore studying abroad · BHE Uni`;
      $('loading-state').hidden = true;
      form.hidden = false;
      updateButton();
    } catch { invitationError(false); }
  }
  function celebrate() {
    const container = $('confetti');
    container.replaceChildren();
    const colors = ['#EA6D28', '#283270', '#F7B68D', '#8C96D0'];
    for (let i = 0; i < 24; i++) {
      const piece = document.createElement('i');
      const values = {
        '--confetti-x': `${Math.round(Math.cos(i * 2.39996) * (90 + i % 5 * 24))}px`,
        '--confetti-y': `${-45 - i % 7 * 17}px`,
        '--confetti-rest-y': `${28 + i % 7 * 28}px`,
        '--confetti-turn': `${(i % 2 ? 1 : -1) * (180 + i * 27)}deg`,
        '--confetti-delay': `${i % 6 * 45}ms`,
        '--confetti-color': colors[i % 4]
      };
      Object.entries(values).forEach(([key, value]) => piece.style.setProperty(key, value));
      container.append(piece);
    }
    $('success-state').classList.add('celebration');
  }
  async function submit(event) {
    event.preventDefault();
    if (submitting || !referrer) return;
    const error = $('form-error');
    if (!valid()) {
      error.textContent = 'Enter your name, a valid email and Bangladeshi mobile number, and confirm your consent.';
      error.hidden = false;
      error.focus();
      return;
    }
    const payload = {
      student_market: 'bangladesh',
      lead_name: $('referral-name').value.trim(),
      lead_email: $('referral-email').value.trim(),
      lead_phone: phoneNumber($('referral-phone').value),
      last_qualification: $('referral-last_qualification').value,
      english_test_status: $('referral-english_test_status').value,
      preferred_country: $('referral-preferred_country').value.trim(),
      course_interested: $('referral-course_interested').value.trim(),
      counsellor_id: referrer.counsellor_id || null,
      counsellor_name: referrer.counsellor_name || null,
      lead_consent: $('referral-consent').checked
    };
    submitting = true;
    error.hidden = true;
    form.setAttribute('aria-busy', 'true');
    $('contact-fields').disabled = true;
    $('submit-label').textContent = 'Sending your details…';
    $('submit-arrow').hidden = true;
    updateButton();
    try {
      const response = await fetch(`${api}/public/referral/${encodeURIComponent(code)}/capture`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(typeof body.detail === 'string' ? body.detail : "We couldn't submit your details. Please try again.");
      }
      form.hidden = true;
      $('success-name').textContent = payload.lead_name.split(/\s+/)[0];
      $('success-state').hidden = false;
      celebrate();
      $('success-state').focus();
    } catch (reason) {
      error.textContent = reason instanceof TypeError ? "We couldn't connect. Check your connection and try again." : reason.message || 'Something went wrong. Please try again.';
      error.hidden = false;
      error.focus();
    } finally {
      submitting = false;
      $('contact-fields').disabled = false;
      form.setAttribute('aria-busy', 'false');
      $('submit-label').textContent = 'Submit my details';
      $('submit-arrow').hidden = false;
      updateButton();
    }
  }
  document.querySelectorAll('[data-portal-path]').forEach(link => link.href = portal + link.dataset.portalPath);
  $('year').textContent = new Date().getFullYear();
  $('referral-phone').addEventListener('input', event => {
    const number = localNumber(event.target.value);
    event.target.value = [number.slice(0, 4), number.slice(4, 7), number.slice(7, 10)].filter(Boolean).join(' ');
  });
  form.addEventListener('input', () => { $('form-error').hidden = true; updateButton(); });
  form.addEventListener('change', updateButton);
  form.addEventListener('submit', submit);
  $('retry-invitation').addEventListener('click', () => { window.referralReady = loadInvitation(); });
  window.referralReady = loadInvitation();
})();
