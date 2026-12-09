/* Coastal Vanguard: all page behaviour, vanilla JS, no libraries. Loaded on every page by the root
   layout after hydration; each block runs only when its own elements exist. */
(() => {
  const d = document, root = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (id) => d.getElementById(id);

  /* ---- Order engine (home only; runs when #eng exists): instant recompute; each changed row gets one 400ms wash ----
     All money is integer cents: exact at every step, formatted only for display. */
  const eng = $('eng');
  if (eng) {
    const money = (c) => (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const W = { qty: 10, list: 5000, contract: 4500 }, K = { qty: 4, list: 2500 }, C = { qty: 2, list: 20000, low: 15000, floor: 16000 };
    function priceOrder(cust, cab) {
      const wUnit = cust === 'contract' ? W.contract : W.list;
      const cUnit = cab === '150' ? C.low : C.list;
      const w = W.qty * wUnit, k = K.qty * K.list, c = C.qty * cUnit, total = w + k + c;
      return { wUnit, cUnit, w, k, c, total, held: cUnit < C.floor, comm: total / 10 };   /* totals are multiples of 10.00, so exact */
    }
    const NOTE = { ready: 'Earned when the order desk charges the card.', held: 'Nothing is earned unless a manager approves and the card is charged.' };
    function sentence(group, cust, m) {
      const tot = money(m.total), cm = money(m.comm);
      const tail = m.held ? `Commission ${cm}, only if a manager approves and the card is charged.` : `Commission ${cm} when the card is charged.`;
      if (group === 'cust') {
        const lead = cust === 'contract' ? 'Contract price applied to Widget: 45.00 each.' : 'List price applied to Widget: 50.00 each.';
        return `${lead} Order total ${tot}, ${m.held ? 'still held for manager approval' : 'ready for the order desk'}. ${tail}`;
      }
      const lead = m.held ? 'Cabinet priced below its 160.00 floor. Order held for manager approval.' : 'Cabinet priced at 200.00, above its floor. Order ready for the order desk.';
      return `${lead} Order total ${tot}. ${tail}`;
    }
    const css = getComputedStyle(root);
    const washColor = css.getPropertyValue('--accent-wash').trim() || '#dce9ff';
    const flashMs = parseFloat(css.getPropertyValue('--dur-flash')) || 400;
    function flash(el) {
      if (!el.animate) return;
      /* hold the wash for the first 35% so it registers, then fade (brief 4.3: value swaps instantly,
         the highlight fades over 400ms) */
      el.animate([
        { backgroundColor: washColor, offset: 0 },
        { backgroundColor: washColor, offset: 0.35 },
        { backgroundColor: 'rgba(255,255,255,0)', offset: 1 },
      ], { duration: flashMs, easing: 'ease' });
    }
    function put(id, text, rowId, changed) {
      const el = $(id);
      if (el.textContent === text) return;
      el.textContent = text;
      changed.add(rowId);
    }
    let statusTimer = 0;
    function update(group) {
      const cust = eng.querySelector('input[name=cust]:checked').value;
      const cab = eng.querySelector('input[name=cab]:checked').value;
      const m = priceOrder(cust, cab);
      const changed = new Set();
      put('o-w-tag', cust === 'contract' ? 'contract price' : 'list price', 'r-w', changed);
      put('o-w-qty', `${W.qty} × ${money(m.wUnit)}`, 'r-w', changed);
      put('o-w', money(m.w), 'r-w', changed);
      put('o-c-tag', m.held ? 'below floor' : 'list price', 'r-c', changed);
      put('o-c-qty', `${C.qty} × ${money(m.cUnit)}`, 'r-c', changed);
      put('o-c', money(m.c), 'r-c', changed);
      put('o-total', money(m.total), 'r-total', changed);
      put('o-state-text', m.held ? 'Held for approval' : 'Ready for the order desk', 'r-state', changed);
      put('o-cm-base', `10% of ${money(m.total)}`, 'r-cm', changed);
      put('o-cm', money(m.comm), 'r-cm', changed);
      put('o-cm-note', m.held ? NOTE.held : NOTE.ready, 'r-cm', changed);
      /* State lives in data attributes; class names never change (CSS shows the matching glyph and ink). */
      $('r-c').dataset.held = String(m.held);
      $('o-state').dataset.state = m.held ? 'held' : 'ready';
      changed.forEach((id) => flash($(id)));
      /* One announcement per settled change, built from the group the visitor last changed. */
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => { $('eng-status').textContent = sentence(group, cust, m); }, 150);
    }
    eng.addEventListener('change', (e) => { if (e.target.matches('input[type=radio]')) update(e.target.name); });

    /* The status line sits just above (narrow) or ahead of (wide) the controls, so its height is reserved for
       the longest sentence it can say: measured on a hidden twin at the line's own width, again when the
       engine's width changes and once the webfonts are in. An announcement then never moves a control. */
    const line = $('eng-status').parentElement;
    const SAYS = [$('eng-status').textContent];
    for (const g of ['cust', 'cab']) for (const c of ['list', 'contract']) for (const b of ['200', '150']) SAYS.push(sentence(g, c, priceOrder(c, b)));
    let lineW = 0;
    function reserve() {
      const w = line.getBoundingClientRect().width;
      if (!w || w === lineW) return;
      lineW = w;
      const twin = line.cloneNode(true), text = twin.querySelector('span');
      text.removeAttribute('id'); text.removeAttribute('role'); text.removeAttribute('aria-atomic');
      twin.setAttribute('aria-hidden', 'true');
      twin.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;min-height:0;width:' + w + 'px';
      line.parentElement.appendChild(twin);
      let max = 0;
      for (const t of SAYS) { text.textContent = t; max = Math.max(max, twin.getBoundingClientRect().height); }
      twin.remove();
      /* site.css already reserves an estimate by engine width; only a taller need (another font, a zoom) adds to it. */
      line.style.minHeight = '';
      if (max > parseFloat(getComputedStyle(line).minHeight) + 0.5) line.style.minHeight = Math.ceil(max) + 'px';
    }
    reserve();
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => { lineW = 0; reserve(); });
    if ('ResizeObserver' in window) new ResizeObserver(reserve).observe(eng);
  }

  /* ---- Disclosures (home, phones: the engine's rules, the process steps, the patient-data callouts and the
     six points; from 40rem the process steps' second sentences). Depth pages render everything open. ---- */
  d.querySelectorAll('button.more').forEach((btn) => {
    const box = btn.closest('.eng, .more-box');
    const label = btn.querySelector('span');
    if (!box || !label) return;   /* a button outside its box (or without its label span) stays hidden, as without JS */
    const closed = label.textContent, opened = btn.dataset.openLabel || closed;
    btn.hidden = false;
    btn.addEventListener('click', () => {
      const open = !box.classList.contains('is-open');
      box.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? opened : closed;
    });
  });

  /* ---- The one explanatory draw: the PHI boundary, played once when it comes into view. Armed when it starts
     below the fold (home), or on a page that opens on it (figure[data-draw-arrive], security/: html.draw-arrive,
     set in that page's <head>, holds the line undrawn from first paint). ---- */
  const zone = $('phi-zone');
  if (zone && 'IntersectionObserver' in window && !reduce.matches && (zone.closest('[data-draw-arrive]') || zone.getBoundingClientRect().top > innerHeight)) {
    zone.dataset.draw = 'armed';
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { zone.dataset.draw = 'play'; io.disconnect(); }
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0.15 });
    io.observe(zone);
  }

  /* ---- Nav stuck state (scroll-edge fade) ---- */
  const head = $('site-head');
  if (head && $('top-sentinel') && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { head.dataset.stuck = String(!e.isIntersecting); }).observe($('top-sentinel'));
  }

  /* ---- Mobile menu: native <dialog> ---- */
  const menu = $('site-menu'), burger = $('burger'), burgerLink = $('burger-link');
  if (menu && burger && burgerLink && typeof menu.showModal === 'function') {
    burgerLink.hidden = true; burger.hidden = false;
    burger.addEventListener('click', () => { menu.showModal(); burger.setAttribute('aria-expanded', 'true'); });
    menu.addEventListener('close', () => { burger.setAttribute('aria-expanded', 'false'); if (!menu.dataset.nav) burger.focus(); delete menu.dataset.nav; });
    const menuClose = menu.querySelector('[data-close]');
    if (menuClose) menuClose.addEventListener('click', () => menu.close());
    menu.addEventListener('click', (e) => {
      if (e.target === menu) { const r = menu.getBoundingClientRect(); if (e.clientY > r.bottom || e.clientY < r.top) menu.close(); }
      const a = e.target.closest('a');
      if (a) { menu.dataset.nav = '1'; menu.close(); }
    });
    matchMedia('(min-width: 56rem)').addEventListener('change', (e) => { if (e.matches && menu.open) menu.close(); });
  }

  /* ---- Sticky mobile CTA bar ----
     Shows once the page's first call to action (#hero-cta, or [data-cta-start] on a page without the hero)
     has scrolled off the top; steps aside while a [data-cta-hide] element (a section's own act-here button)
     is on screen; hidden from #start (or [data-cta-end]) to the end of the page. A page with no #cta-bar
     skips all of it. */
  const bar = $('cta-bar'), heroCta = $('hero-cta') || d.querySelector('[data-cta-start]'), ctaEnd = $('start') || d.querySelector('[data-cta-end]');
  const small = matchMedia('(width < 56rem), (max-height: 30rem)');   /* same condition as the CSS */
  let heroGone = false, startSeen = false, fieldFocus = false;
  const asideFor = new Set();
  function syncBar() {
    if (!bar) return;
    const show = small.matches && heroGone && !startSeen && !fieldFocus && !asideFor.size;
    bar.dataset.show = String(show);
    root.style.setProperty('--cta-bar-h', show ? bar.offsetHeight + 'px' : '0px');
  }
  if (bar && 'IntersectionObserver' in window) {
    if (heroCta) new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; syncBar(); }).observe(heroCta);
    /* Hidden from #start to the end of the page: once #start has scrolled past, the bar stays down over
       the footer rather than repeat the form's call to action. */
    if (ctaEnd) new IntersectionObserver(([e]) => { startSeen = e.intersectionRatio >= 0.2 || e.boundingClientRect.top < 0; syncBar(); }, { threshold: [0, 0.2, 0.4] }).observe(ctaEnd);
    const aside = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) asideFor.add(e.target); else asideFor.delete(e.target); }
      syncBar();
    });
    d.querySelectorAll('[data-cta-hide]').forEach((el) => aside.observe(el));
  }
  /* Text entry only (the on-screen keyboard is up): a focused radio or checkbox keeps the bar. */
  const isField = (el) => !!(el && el.matches && el.matches('input:not([type=radio]):not([type=checkbox]), textarea, select'));
  d.addEventListener('focusin', (e) => {
    fieldFocus = isField(e.target); syncBar();
    /* A text field that takes focus while only partly on screen (the browser leaves those where they are)
       is brought fully into view, clear of the nav and the bar (scroll-margin). */
    if (fieldFocus) { const r = e.target.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) e.target.scrollIntoView({ block: 'nearest' }); }
  });
  d.addEventListener('focusout', () => { setTimeout(() => { fieldFocus = isField(d.activeElement); syncBar(); }, 0); });
  small.addEventListener('change', syncBar);

  /* ---- Project brief (home only; runs when #brief exists) ---- */
  const form = $('brief'), panel = $('brief-panel'), status = $('brief-status'), fail = $('brief-fail'), submit = $('brief-submit');
  if (form) {
    form.noValidate = true;
    $('f-ts').value = String(Date.now());
    const ICON = '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-alert"/></svg>';
    const rules = {
      message: (v) => v.trim().length >= 20 && v.trim().length <= 2000 ? '' : "Add a sentence or two about what you're trying to fix.",
      site: (v) => { v = v.trim(); if (!v || !$('need-web').checked) return ''; return /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i.test(v) ? '' : "That doesn't look like a web address. Try something like yourbusiness.com."; },
      name: (v) => v.trim() && !/[\r\n]/.test(v) ? '' : "Add your name so we know who we're replying to.",
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email we can reply to, like name@company.com.',
    };
    const touched = new Set();
    let lastCount = 0;
    /* A press on Send is never swallowed. Blur validation would insert an error line above the button
       between pointerdown and pointerup, moving it out from under the pointer. Submit validates
       everything anyway, so a blur caused by pressing Send skips its own check. (Keyboard focus moving
       to Send still validates: nothing is under a pointer then.) */
    let pressing = false, pressTimer = 0;
    const release = () => setTimeout(() => { pressing = false; });
    submit.addEventListener('pointerdown', () => { pressing = true; clearTimeout(pressTimer); pressTimer = setTimeout(() => { pressing = false; }, 1000); });
    submit.addEventListener('click', release);
    d.addEventListener('pointercancel', release);
    function show(name, msg) {
      const input = form.elements[name], err = $(name + '-err');
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        if (err.textContent !== msg) err.innerHTML = ICON + '<span>' + msg + '</span>';
      } else {
        input.removeAttribute('aria-invalid');
        err.textContent = '';
      }
      return !!msg;
    }
    function refreshCount() {
      if (panel.dataset.kind !== 'errors') return;
      const n = Object.keys(rules).filter((k) => form.elements[k].getAttribute('aria-invalid') === 'true').length;
      if (n === lastCount) return;
      lastCount = n;
      if (!n) { status.textContent = ''; delete panel.dataset.kind; return; }
      status.innerHTML = ICON + '<span>' + n + (n === 1 ? ' field needs attention.' : ' fields need attention.') + '</span>';
    }
    for (const name of Object.keys(rules)) {
      const input = form.elements[name];
      input.addEventListener('input', () => {
        touched.add(name);
        if (input.getAttribute('aria-invalid') === 'true') { show(name, rules[name](input.value)); refreshCount(); }
      });
      input.addEventListener('blur', () => {
        if (pressing || !touched.has(name)) return;
        show(name, rules[name](input.value)); refreshCount();
      });
    }
    $('need-web').addEventListener('change', () => { if (!$('need-web').checked) show('site', ''); });
    /* The example in the situation field follows the first chosen need; with none chosen it is the page's own
       default example (the textarea's placeholder attribute, read once here). */
    const msg = $('f-message'), DEFAULT = msg.placeholder, PH = {
      clinic: 'e.g. Lab results come in as PDFs, and we type the values in and write each results email by hand.',
      ordering: 'e.g. Order forms come in by email, someone types each one in, and commissions are tallied in a spreadsheet for every payout.',
      automation: 'e.g. Every morning someone copies new bookings from one tool into two others by hand.',
      web: "e.g. Our site is slow, and it doesn't show up when people search for us.",
    };
    function syncPlaceholder() {
      const first = [...form.querySelectorAll('input[name=need]:checked')].map((c) => c.value)[0];
      msg.placeholder = PH[first] || DEFAULT;
    }
    form.addEventListener('change', (e) => { if (e.target.name === 'need') syncPlaceholder(); });

    const busyText = submit.querySelector('.busy-text');
    const SERVER_MSG = {
      message: rules.message(''),
      site: "That doesn't look like a web address. Try something like yourbusiness.com.",
      name: rules.name(''),
      email: rules.email(''),
    };
    const FAIL_MSG = "Your brief didn't send. Nothing you typed was lost. Try again, or email it to info@coastalvanguard.com.";
    let sending = false, slowTimer = 0, abortTimer = 0;
    function settle() {
      sending = false;
      clearTimeout(slowTimer); clearTimeout(abortTimer);
      submit.removeAttribute('aria-disabled');
      submit.removeAttribute('aria-busy');
      delete submit.dataset.slow;
      busyText.textContent = 'Sending...';
    }
    function failed() {
      settle();
      fail.hidden = false;
      status.textContent = FAIL_MSG;
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (sending) return;
      fail.hidden = true;
      const bad = Object.keys(rules).filter((k) => show(k, rules[k](form.elements[k].value)));
      Object.keys(rules).forEach((k) => touched.add(k));
      if (bad.length) {
        panel.dataset.kind = 'errors';
        lastCount = bad.length;
        status.innerHTML = ICON + '<span>' + bad.length + (bad.length === 1 ? ' field needs attention.' : ' fields need attention.') + '</span>';
        form.elements[bad[0]].focus();
        return;
      }
      delete panel.dataset.kind;
      lastCount = 0;
      sending = true;
      /* aria-disabled, not disabled: the focused button keeps focus while sending and after a failure. */
      submit.setAttribute('aria-disabled', 'true');
      submit.setAttribute('aria-busy', 'true');
      /* The always-rendered status region carries the progress; no new visible line. */
      status.textContent = 'Sending your project brief...';
      /* After 8s the label and the announcement say so, and the arc stops (a held mark, not a frozen one). */
      slowTimer = setTimeout(() => {
        submit.dataset.slow = '';
        busyText.textContent = 'Still sending...';
        status.textContent = 'Still sending your project brief...';
      }, 8000);
      /* After 20s the send is abandoned and the failure panel shows. */
      const ctrl = 'AbortController' in window ? new AbortController() : null;
      abortTimer = setTimeout(() => { if (ctrl) ctrl.abort(); failed(); }, 20000);
      const email = form.elements.email.value.trim();
      /* The honeypot travels like any field: the server rejects it, and a human whose autofill touched it
         sees the normal failure panel. */
      const data = {
        needs: [...form.querySelectorAll('input[name=need]:checked')].map((c) => c.value),
        message: form.elements.message.value,
        site: form.elements.site.value,
        name: form.elements.name.value,
        email,
        company_url: form.elements.company_url.value,
        ts: form.elements.ts.value,
      };
      fetch(form.getAttribute('action') || '/api/brief', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(data),
        credentials: 'same-origin',
        signal: ctrl ? ctrl.signal : undefined,
      })
        .then((r) => r.json().catch(() => ({})).then((j) => ({ ok: r.ok && j.ok === true, j })))
        .then(({ ok, j }) => {
          if (!sending) return;
          if (!ok) {
            /* A field the server turned down gets its usual message; anything else shows the failure panel. */
            if (j && j.field && SERVER_MSG[j.field]) {
              settle();
              show(j.field, SERVER_MSG[j.field]);
              panel.dataset.kind = 'errors';
              lastCount = 1;
              status.innerHTML = ICON + '<span>1 field needs attention.</span>';
              form.elements[j.field].focus();
              return;
            }
            failed();
            return;
          }
          settle();
          panel.style.minHeight = panel.offsetHeight + 'px';
          $('done-email').textContent = email;
          panel.dataset.state = 'sent';
          status.textContent = 'Project brief received.';
          $('done-title').focus();
        })
        .catch(() => { if (sending) failed(); });
    });

    /* ---- Service links preselect their need, then go to #start (only where the form is: a link on another
       page carries no data-need and simply navigates to /?need=...#start) ---- */
    function preselect(list) {
      list.split(',').forEach((v) => { const c = form.querySelector('input[name=need][value="' + v + '"]'); if (c) c.checked = true; });
    }
    const q = new URLSearchParams(location.search).get('need');
    if (q) preselect(q);
    syncPlaceholder();
    d.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-need]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      preselect(a.dataset.need);
      syncPlaceholder();
      $('start').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
      $('start-title').focus({ preventScroll: true });
      try { history.replaceState(null, '', '#start'); } catch (_) {}
    });
  }

  /* ---- Phones: the Who picker follows ?need= on arrival (runs when .who-pick exists) ---- */
  const whoPick = d.querySelector('.who-pick');
  if (whoPick) {
    const NEED_WHO = { clinic: 'clinic', ordering: 'sales', automation: 'service', web: 'service' };
    const firstNeed = (new URLSearchParams(location.search).get('need') || '').split(',').find((v) => v in NEED_WHO);
    const r = firstNeed && whoPick.querySelector('input[value="' + NEED_WHO[firstNeed] + '"]');
    if (r) r.checked = true;
  }
})();
