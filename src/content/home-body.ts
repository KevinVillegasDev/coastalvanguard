// Homepage markup, from the Schematic design.
// Served as-is. public/site.js adds the behaviour: the ids, classes and data-* attributes here are its hooks.
export const homeBody = `
<a class="skip" href="#main">Skip to content</a>
<div id="top-sentinel" class="sentinel" aria-hidden="true"></div>

<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="i-check" viewBox="0 0 16 16"><path d="M3 8.5l3 3 7-7"/></symbol>
    <symbol id="i-alert" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.25"/><path d="M8 4.75v3.75M8 11.1v.15"/></symbol>
    <symbol id="i-info" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.25v4M8 4.9v.15"/></symbol>
    <symbol id="i-lock" viewBox="0 0 16 16"><rect x="3.25" y="7" width="9.5" height="6.75" rx="1"/><path d="M5.25 7V5.25a2.75 2.75 0 015.5 0V7"/></symbol>
    <symbol id="i-eye" viewBox="0 0 16 16"><path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8s-2.4 4.5-6.5 4.5S1.5 8 1.5 8z"/><circle cx="8" cy="8" r="1.9"/></symbol>
    <symbol id="i-shield" viewBox="0 0 16 16"><path d="M8 1.75l5 1.9v3.9c0 3.1-2.1 5.6-5 6.7-2.9-1.1-5-3.6-5-6.7v-3.9l5-1.9z"/><path d="M5.75 8l1.6 1.6 2.9-3"/></symbol>
    <symbol id="i-chev" viewBox="0 0 16 16"><path d="M4 6l4 4 4-4"/></symbol>
    <symbol id="i-chev-r" viewBox="0 0 16 16"><path d="M6 4l4 4-4 4"/></symbol>
    <symbol id="i-menu" viewBox="0 0 20 20"><path d="M3 6h14M3 10h14M3 14h14"/></symbol>
    <symbol id="i-close" viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></symbol>
    <symbol id="i-lead" viewBox="0 0 12 12"><path d="M1.5 1.5v6h9"/></symbol>
    <symbol id="i-pause" viewBox="0 0 16 16"><path d="M6 4.5v7M10 4.5v7"/></symbol>
    <symbol id="i-user" viewBox="0 0 16 16"><circle cx="8" cy="5.5" r="2.75"/><path d="M2.75 14c.6-2.6 2.7-4.25 5.25-4.25s4.65 1.65 5.25 4.25"/></symbol>
    <symbol id="i-doc" viewBox="0 0 16 16"><path d="M4 1.75h5.5L12.25 4.5v9.75H4z"/><path d="M9.25 1.75V4.75h3"/></symbol>
  </defs>
</svg>

<header class="site-head" id="site-head">
  <div class="wrap nav-row">
    <a class="brand" href="#top"><span class="logo" role="img" aria-label="Coastal Vanguard"></span></a>
    <nav class="nav-main" aria-label="Main">
      <ul>
        <li><a href="#build">What we build</a></li>
        <li><a href="#process">How we work</a></li>
        <li><a href="/security">Security</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
    <a class="btn btn--primary btn--nav" href="#start">Start a project</a>
    <a class="burger" id="burger-link" href="#footer-nav"><svg class="i i--20" viewBox="0 0 20 20" aria-hidden="true"><use href="#i-menu"/></svg>Menu</a>
    <button class="burger" id="burger" type="button" aria-haspopup="dialog" aria-controls="site-menu" aria-expanded="false" hidden><svg class="i i--20" viewBox="0 0 20 20" aria-hidden="true"><use href="#i-menu"/></svg>Menu</button>
  </div>
</header>

<dialog class="menu" id="site-menu" aria-labelledby="menu-title">
  <div class="wrap">
    <div class="menu-head">
      <h2 class="sr-only" id="menu-title">Site menu</h2>
      <span class="logo" aria-hidden="true"></span>
      <button class="icon-btn" type="button" data-close aria-label="Close menu"><svg class="i i--20" viewBox="0 0 20 20" aria-hidden="true"><use href="#i-close"/></svg></button>
    </div>
    <nav aria-label="Menu">
      <ul class="menu-list">
        <li><a href="#build" autofocus>What we build</a></li>
        <li><a href="#process">How we work</a></li>
        <li><a href="/security">Security</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
    <a class="btn btn--primary btn--block" href="#start">Start a project</a>
  </div>
</dialog>

<main id="main" tabindex="-1">

<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="wrap">
    <h1 class="h1 hero-title" id="hero-title"><span>Software that knows your rules.</span> <span>For clinics, sales teams and service businesses.</span></h1>
    <div class="hero-grid">
      <div class="hero-notes">
        <p class="lead">Bring us the retyping, the spreadsheet only one person understands, or the tools that don't talk. We scope the fix in writing, agree a fixed price, then build it.</p>
        <div class="cta-row">
          <a class="btn btn--primary" id="hero-cta" href="#start">Start a project</a>
          <a class="btn btn--secondary" href="#build">See what we build</a>
        </div>

        <p class="hero-clinic">Running a clinic? <a href="#security">See where patient data lives</a>.</p>
        <p class="hero-meta">A written first take within one business day.</p>
      </div>

      <figure class="engine" id="engine" aria-labelledby="engine-cap">
        <div class="eng" id="eng">
          <div class="eng-bar">
            <p class="eng-title">Order <span class="mono">SO-1042</span></p>
            <p class="eng-cust">Sample Supply Co., placed by Rep A</p>
            <p class="sample"><span class="hatch" aria-hidden="true"></span>Sample data</p>
          </div>
          <div class="eng-body" id="eng-body">
            <span class="eng-spine focal" aria-hidden="true"></span>

            <div class="node node--1 focal">
              <p class="node-head"><span class="node-num" aria-hidden="true">1</span>Order</p>
              <p class="node-text">3 lines at list price</p>
              <p class="node-text node-sum"><span>List total</span><span class="mono">1,000.00</span></p>
            </div>
            <span class="wire wire--1 focal" aria-hidden="true"></span>
            <div class="out out--1">
              <table class="ledger">
                <caption class="sr-only">Step 1, order lines at list price</caption>
                <thead class="sr-only"><tr><th scope="col">Item</th><th scope="col">Quantity times list price</th><th scope="col">Line total</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Widget</th><td class="qty mono">10 × 50.00</td><td class="num">500.00</td></tr>
                  <tr><th scope="row">Mounting kit</th><td class="qty mono">4 × 25.00</td><td class="num">100.00</td></tr>
                  <tr><th scope="row">Cabinet</th><td class="qty mono">2 × 200.00</td><td class="num">400.00</td></tr>
                </tbody>
              </table>
            </div>

            <p class="eng-status"><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-info"/></svg><span id="eng-status" role="status" aria-atomic="true">Change a price. The total, the order's status and the commission recalculate.</span></p>

            <div class="node node--2 focal">
              <p class="node-head"><span class="node-num" aria-hidden="true">2</span>Price rules</p>

              <fieldset class="seg-field rules-more">
                <legend>Customer price on Widget</legend>
                <div class="seg">
                  <label><input type="radio" name="cust" value="list">List<span class="sr-only">, 50.00 each</span></label>
                  <label><input type="radio" name="cust" value="contract" checked>Contract<span class="sr-only">, 45.00 each</span></label>
                </div>
              </fieldset>
              <fieldset class="seg-field">
                <legend>Rep's price on Cabinet. Floor, the lowest price the business accepts: 160.00</legend>
                <div class="seg seg--num">
                  <label><input type="radio" name="cab" value="200" checked>200.00</label>
                  <label><input type="radio" name="cab" value="150">150.00</label>
                </div>
              </fieldset>
            </div>
            <span class="wire wire--2 focal" aria-hidden="true"></span>
            <div class="out out--2">
              <dl class="calc">
                <div class="calc-row calc-line" id="r-w">
                  <dt>Widget</dt>
                  <dd class="calc-meta"><output class="calc-tag" id="o-w-tag" aria-live="off">contract price</output><span class="calc-sep" aria-hidden="true"> · </span><output class="mono" id="o-w-qty" aria-live="off">10 × 45.00</output></dd>
                  <dd class="calc-amt"><output id="o-w" aria-live="off">450.00</output></dd>
                </div>
                <div class="calc-row calc-line" id="r-k">
                  <dt>Mounting kit</dt>
                  <dd class="calc-meta"><span>list price</span><span class="calc-sep" aria-hidden="true"> · </span><span class="mono">4 × 25.00</span></dd>
                  <dd class="calc-amt">100.00</dd>
                </div>
                <div class="calc-row calc-line" id="r-c" data-held="false">
                  <dt>Cabinet</dt>
                  <dd class="calc-meta"><svg class="i i-held" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-alert"/></svg><output class="calc-tag" id="o-c-tag" aria-live="off">list price</output><span class="calc-sep" aria-hidden="true"> · </span><output class="mono" id="o-c-qty" aria-live="off">2 × 200.00</output></dd>
                  <dd class="calc-amt"><output id="o-c" aria-live="off">400.00</output></dd>
                </div>
                <div class="calc-row calc-row--total" id="r-total"><dt>Order total</dt><dd><output id="o-total" aria-live="off">950.00</output></dd></div>
              </dl>
            </div>

            <div class="node node--3 focal">
              <p class="node-head"><span class="node-num" aria-hidden="true">3</span>Payment and commission</p>
              <p class="node-text rules-more">Cards are authorized at checkout and charged when the order desk releases the order.</p>
              <p class="node-text rules-more">Commission is 10% of money collected.</p>
            </div>
            <span class="wire wire--3 focal" aria-hidden="true"></span>
            <div class="out out--3">
              <div class="calc-row state-row" id="r-state">
                <span class="chip-s chip-s--quiet">Card authorized, not charged</span>
                <span class="chip-s chip-state" id="o-state" data-state="ready"><svg class="i i-ready" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-check"/></svg><svg class="i i-hold" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-pause"/></svg><output id="o-state-text" aria-live="off">Ready for the order desk</output></span>
              </div>
              <dl class="calc">
                <div class="calc-row calc-line" id="r-cm">
                  <dt>Rep A commission</dt>
                  <dd class="calc-meta"><output class="mono" id="o-cm-base" aria-live="off">10% of 950.00</output></dd>
                  <dd class="calc-amt"><output id="o-cm" aria-live="off">95.00</output></dd>
                </div>
              </dl>
              <p class="cm-note" id="o-cm-note">Earned when the order desk charges the card.</p>
            </div>
          </div>
          <div class="eng-foot">
            <button class="more" id="eng-more" type="button" aria-expanded="false" aria-controls="eng-body" data-open-label="Hide the rules" hidden><span>Show the rules</span><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></button>
          </div>
        </div>
        <figcaption class="cap" id="engine-cap"><span class="hatch" aria-hidden="true"></span><span>One example, with sample rules and sample data. Yours will be different.</span></figcaption>
      </figure>

    </div>
  </div>
</section>

<section class="band band--tight rule-top" id="work" aria-labelledby="work-title">

  <div class="wrap">
    <div class="sec-head work-head">
      <h2 class="h2" id="work-title">Your project, your rules.</h2>
    </div>
    <div class="cards cards--work">
      <article class="card card--work card--yours" id="work-yours" aria-labelledby="work-yours-title">
        <h3 class="card-title" id="work-yours-title">Tell us the problem. We'll build the software that fixes it.</h3>
        <div class="card-body">
          <p>You don't need a spec. Tell us what your team types twice, double-checks or waits on.</p>
          <p class="card-proof">We've built results portals, ordering and commission platforms, and website rescues, and we walk through them on a short call.</p>
        </div>
        <a class="link-cta" href="#start" aria-describedby="work-yours-title">Start a project</a>
      </article>
    </div>
  </div>
</section>

<section class="band band--seam-top band--seam-bottom rule-top" id="build" aria-labelledby="build-title">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h2" id="build-title">The problem decides what we build.</h2>
      <p class="lead">Working out what the software should be is our job, and it goes in the written scope. Most projects combine a few of these.</p>
    </div>

    <div class="build-grid">
    <div class="more-box fixes-box">
    <ul class="fixes" id="build-fixes">
      <li class="fix" id="build-rules"><h3 class="h3">The rules live in someone's head.</h3><p><strong>Pricing, approval and access rules.</strong> <span class="fix-more">Every order or request is checked against them, and anything outside them waits for the right person.</span></p></li>
      <li class="fix" id="build-clinic"><h3 class="h3">Patient data can't go into just any tool.</h3>

        <p><strong>Clinic systems designed around HIPAA safeguards.</strong> <span class="fix-more">One place for the steps between booking and results. Every clinic system we build meets our <a href="#security">patient-data standard</a>.</span></p></li>
      <li class="fix" id="build-portals"><h3 class="h3">Every order and request lands in one shared inbox.</h3><p><strong>Portals and internal tools.</strong> <span class="fix-more">Customers, reps and staff each sign in and see only their part, and your team works from one queue: what's waiting, what's held and why.</span></p></li>
      <li class="fix" id="build-tools"><h3 class="h3">Your tools don't talk to each other.</h3><p><strong>Integrations and imports.</strong> <span class="fix-more">Details are entered once and reach the tools you already pay for. Anything that doesn't fit is set aside with the reason, and exceptions go to a named person.</span></p></li>
      <li class="fix" id="build-reports"><h3 class="h3">Payouts and reports are pieced together by hand.</h3><p><strong>Ledgers and reports.</strong> <span class="fix-more">Commission worked out on money actually collected, one payout sheet per run, and de-identified summaries for outside parties.</span></p></li>
      <li class="fix" id="build-web"><h3 class="h3">The website is slow, hidden or half-finished.</h3><p><strong>Website rescues and rebuilds.</strong> <span class="fix-more">Every build includes technical SEO (search engine optimization): search engines can see the site, pages load fast, and old links still work.</span></p></li>
    </ul>
    <button class="more" type="button" aria-expanded="false" aria-controls="build-fixes" data-open-label="Hide what each one covers" hidden><span>What each one covers</span><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></button>
    </div>
    <figure class="stack" aria-labelledby="stack-cap">

      <img class="stack-img" src="/images/build-stack-1800.webp" srcset="/images/build-stack-1200.webp 1200w, /images/build-stack-1800.webp 1800w, /images/build-stack-2400.webp 2400w" sizes="(min-width: 90rem) 33rem, 36rem" width="2400" height="2239" alt="" loading="lazy" decoding="async">
      <figcaption class="cap" id="stack-cap"><span class="hatch" aria-hidden="true"></span><span>Illustrative interfaces, sample data.</span></figcaption>
    </figure>
    </div>
  </div>
</section>

<section class="band band--seam-top rule-top" id="process" aria-labelledby="process-title">
  <div class="wrap">

    <div class="more-box steps-box">
    <div class="sec-head">
      <h2 class="h2" id="process-title">Scoped before we start. Built where you can see it. Handed over in your name.</h2>
    </div>
    <ol class="steps" id="process-steps">
      <li class="step"><span class="step-num" aria-hidden="true">1</span><h3>Talk it through</h3><p><span class="step-line">We walk through how the work runs today, one real example at a time, and note every rule and exception.</span> <span class="step-more">If there's already a site or system, we look at it from the outside before asking for any logins.</span></p></li>
      <li class="step"><span class="step-num" aria-hidden="true">2</span><h3>Written scope and price</h3><p><span class="step-line">What we'll build and what we won't, the timeline, the price, and the checklist the finished work is tested against.</span> <span class="step-more">Each part is marked as ready-made, setup only or custom, so you can see where the effort goes.</span></p></li>
      <li class="step"><span class="step-num" aria-hidden="true">3</span><h3>Build on a test copy</h3><p><span class="step-line">Working software on a private copy of your site or system, so nothing goes live until you sign off.</span> <span class="step-more">You see it working at each stage, and a running log records every decision and fix.</span></p></li>
      <li class="step"><span class="step-num" aria-hidden="true">4</span><h3>Launch from a checklist</h3><p><span class="step-line">A written launch checklist, checked again from the outside once it's live.</span> <span class="step-more">Your data moved over, a guide your staff can follow, and every account in your name.</span></p></li>
      <li class="step"><span class="step-num" aria-hidden="true">5</span><h3>Support</h3><p><span class="step-line">A 30-day bug-fix period after launch.</span> <span class="step-more">After that, changes are made on request, or on support terms agreed up front.</span></p></li>
    </ol>
    <button class="more" type="button" aria-expanded="false" aria-controls="process-steps" data-open-label="Hide what happens at each step" hidden><span>What happens at each step</span><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></button>
    </div>
    <div class="after-cta">
      <a class="btn btn--primary" href="#start">Start a project</a>
    </div>
  </div>
</section>

<section class="band band--dark" id="security" aria-labelledby="sec-title">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h2" id="sec-title">How we handle patient data.</h2>

      <p class="lead">Every clinic system we build is designed around HIPAA safeguards and meets the standard below. The drawing shows where patient data (protected health information, or PHI) lives in a clinic system, and what protects it at each point.</p>
    </div>

    <figure class="phi more-box" aria-labelledby="phi-cap">
      <div class="phi-frame">
        <div class="phi-map" id="phi-map" aria-hidden="true">
          <div class="phi-zone draw" id="phi-zone">
            <svg class="phi-line" focusable="false">
              <defs><mask id="phi-mask"><rect class="phi-draw" pathLength="100"/></mask></defs>
              <rect class="phi-dash" mask="url(#phi-mask)"/>
            </svg>
          </div>
          <div class="phi-label"><strong>Your practice's cloud account.</strong><strong class="phi-take">Patient data stays inside this line, under your BAA with the provider.</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>HTTPS on every connection to the system.</span></span></div>

          <p class="phi-group g-in">Inside the line</p>
          <div class="phi-box p-portal"><strong>Staff portal</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>One account per person, with multi-factor sign-in.</span></span><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>Roles limited to what each person needs. Access removed when someone leaves.</span></span></div>
          <div class="phi-box p-records"><strong>Records and reports</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>Encrypted at rest, on disk and in the database.</span></span></div>
          <div class="phi-box p-queues"><strong>Review queues</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>Each item waits for the role that handles it.</span></span></div>
          <div class="phi-box p-log"><strong>Activity log</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>Who viewed, changed, sent or released each record.</span></span></div>
          <div class="phi-box p-backups"><strong>Nightly backups</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>Encrypted and versioned. Restores tested.</span></span></div>

          <p class="phi-group g-on">On the line, under your practice's own BAAs</p>
          <div class="phi-box phi-box--on p-sched"><strong>Your scheduling tool</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>Under your BAA with that tool. Bookings come in with read-only access.</span></span></div>
          <div class="phi-box phi-box--on p-email"><strong>Your practice's email account</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>Under your BAA with that provider. Results as password-protected PDFs, one recipient per email.</span></span><span class="phi-muted">Delivered to each patient's own inbox.</span></div>

          <p class="phi-group g-leave">Leaves the line <span class="nw">de-identified</span></p>
          <div class="phi-box phi-box--out p-report"><strong>Reports for outside parties</strong><span class="phi-note"><svg class="i" viewBox="0 0 12 12"><use href="#i-lead"/></svg><span>De-identified (no names or identifying details): counts only, small groups hidden.</span></span></div>

          <div class="phi-outside">
            <p class="phi-group g-out">Outside the line, never connected</p>
            <div class="phi-box phi-box--out p-site"><strong>This website</strong><span class="phi-muted">Never connected. No patient data.</span></div>
            <div class="phi-box phi-box--out p-dev"><strong>Test copy</strong><span class="phi-muted">Made-up patients and sample reports.</span></div>
          </div>

          <span class="lk lk-v lk-cross l-sched"></span>
          <span class="lk lk-v lk-up lk-cross l-email"></span>
          <span class="lk lk-h l-portal"></span>
          <span class="lk lk-h l-queues"></span>
          <span class="lk lk-v l-log"></span>
          <span class="lk lk-h l-backups"></span>
          <span class="lk lk-v lk-cross l-report"></span>
        </div>
        <ol class="sr-only">
          <li>The system runs in your practice's own cloud account, under your BAA with the provider, and bookings come in from your scheduling tool, under your BAA with that tool, with read-only access and over HTTPS.</li>
          <li>Inside that line, staff sign in with their own accounts and multi-factor sign-in, roles limit what each person can do, records and reports are encrypted, review queues hold each item for the right role, and an activity log records who viewed, changed, sent or released each record.</li>
          <li>Nightly backups stay in the same account, encrypted and versioned, and results leave through your practice's own email account as password-protected PDFs, one recipient per email.</li>
          <li>Reports for outside parties leave de-identified, with no names or identifying details, as counts only with small groups hidden; the test copy uses made-up patients and sample reports, and this website never connects to the system.</li>
        </ol>
      </div>
      <figcaption class="cap cap--band" id="phi-cap"><span class="hatch" aria-hidden="true"></span><span>Illustrative diagram of a clinic system built to this standard. Yours will have different parts; the line is drawn the same way.</span></figcaption>
      <button class="more" type="button" aria-expanded="false" aria-controls="phi-map" data-open-label="Hide what protects each part" hidden><span>What protects each part</span><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></button>
    </figure>

    <div class="safe-grid">
      <div>
        <div class="safe-head"><h3 class="h3">What every clinic system includes</h3></div>

        <div class="more-box safe-box">
        <dl class="safeguards" id="safeguards">

          <div><dt>BAA</dt><dd>We sign one with your practice before we have any access to patient data.</dd></div>
          <div><dt>Hosting</dt><dd>Any service that would hold patient data must be covered by a BAA, or it doesn't get patient data.</dd></div>
          <div><dt>Encryption</dt><dd>Encrypted connections (HTTPS) for everything that connects to the system. Disks, databases and backups are encrypted at rest.</dd></div>
          <div><dt>Accounts and activity log</dt><dd>One account per person, with multi-factor <span class="nw">sign-in.</span> A log of who viewed, changed, sent or released each record, and when.</dd></div>
          <div><dt>Incidents</dt><dd>A written incident process. If something happens, we tell your practice without unreasonable delay, as the BAA requires.</dd></div>
          <div><dt>End of contract</dt><dd>Your data stays in your practice's accounts. We remove our access and return or destroy anything we hold.</dd></div>
        </dl>
        <button class="more" type="button" aria-expanded="false" aria-controls="safeguards" data-open-label="Hide what each item covers" hidden><span>What each item covers</span><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></button>
        </div>
        <div class="safe-foot">
          <p class="side-note">Your practice still owns its HIPAA program. We document how the system works so that's easier.</p>
          <a class="link-cta" href="/security">Read the full standard</a>
        </div>
      </div>
    </div>

    <div class="sec-close" data-cta-hide>
      <a class="btn btn--primary" href="/?need=clinic#start" data-need="clinic">Start a clinic project</a>
    </div>
  </div>
</section>

<section class="band band--seam-bottom" id="about" aria-labelledby="about-title">
  <div class="wrap about-grid">
    <div class="about-text">
      <h2 class="h2" id="about-title">A small studio, on purpose.</h2>
      <p>Kevin served as an Army nurse, then moved into go-to-market engineering, building the systems sales and operations teams run on. He builds software around how your team actually works, and treats patient data the way a nurse is trained to. The person who scopes your project is the person who builds it.</p>
    </div>
    <dl class="tb about-block">
      <div class="tb-name tb-wide"><dt>Name</dt><dd>Kevin Villegas</dd></div>
      <div><dt>Role</dt><dd>Founder</dd></div>
      <div><dt>Based in</dt><dd>Los Angeles</dd></div>
    </dl>
  </div>
</section>

<section class="band band--seam-top rule-top" id="faq" aria-labelledby="faq-title">
  <div class="wrap faq-grid">
    <div class="faq-head"><h2 class="h2" id="faq-title">Before you reach out.</h2></div>
    <div class="faq">
      <details><summary>We know the problem but not the fix. Is that enough?<svg class="i chev" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></summary>
        <div class="ans"><p>Yes, that's the right place to start. The projects on this page are examples, not a menu. If the problem is work done by hand, rules people have to remember, or tools that don't share data, it's the kind of problem we build software for. Describe it in the brief, and you'll get a written first take within one business day. If it's outside what we do, like running ads, the first take says so.</p></div></details>
      <details><summary>Can you work with the software we already use?<svg class="i chev" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></summary>
        <div class="ans"><p>Often, yes. We've connected online stores and the add-ons a business already pays for, card payment providers, spreadsheets, booking exports from scheduling tools, email accounts, forms in a customer database (CRM), and sign-in with an existing work account. If your software has an API (a documented way for software to exchange data), we check it before we reply. If something can't be connected, the first take says so.</p></div></details>
      <details><summary>What does a project cost?<svg class="i chev" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></summary>
        <div class="ans"><p>It depends on what's being built, so you get a fixed price for a written scope before any building starts. You pay in stages, as each stage is shown to you and signed off. Hosting and tools are billed straight to your own accounts, at cost.</p><p>If you want something added once building has started, you get a written quote before we do it.</p></div></details>
      <details><summary>How long does a project take?<svg class="i chev" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></summary>
        <div class="ans"><p>It's set in the written scope, next to the price. A website rebuild is measured in weeks. A larger system takes longer and is built in stages, and you see each stage working before it's signed off.</p></div></details>
      <details><summary>Who owns the code, and what if you're not around?<svg class="i chev" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></summary>
        <div class="ans"><p>Code written for you is yours once the final invoice is paid. Your data and accounts are yours from day one: hosting, email and cloud accounts are set up in your name. So if we're ever not around, you still have the code, the accounts, a guide for your staff and notes another developer can pick up.</p></div></details>
      <details><summary>What happens after launch?<svg class="i chev" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-chev"/></svg></summary>
        <div class="ans"><p>Bugs found in the first 30 days after launch are fixed as part of the project. After that, changes are made on request, or on support terms agreed up front. The system runs in your accounts and comes with a guide for your staff, so you're not tied to us.</p></div></details>
    </div>
  </div>
</section>

<section class="band start" id="start" aria-labelledby="start-title">
  <div class="wrap start-grid">
    <div class="start-side">
      <h2 class="h2" id="start-title" tabindex="-1">Tell us what you're trying to fix.</h2>
      <p class="lead">Describe the problem, not the software, in a short project brief. You'll get a written first take within one business day: whether we can help, how we'd approach it, and the sensible next step.</p>
    </div>

    <div class="brief-panel" id="brief-panel">
      <form class="brief" id="brief" method="post" action="/api/brief" aria-labelledby="start-title">
        <fieldset class="chips" aria-describedby="need-help">
          <legend>What do you need help with? <span class="opt">(optional)</span></legend>
          <p class="help" id="need-help">Not sure, or something else? Leave these and describe it below.</p>
          <div class="chip-row">
            <label class="chip"><input type="checkbox" name="need" value="clinic" id="need-clinic"><span class="box" aria-hidden="true"><svg class="i" viewBox="0 0 16 16"><use href="#i-check"/></svg></span>Clinic or patient data</label>
            <label class="chip"><input type="checkbox" name="need" value="ordering" id="need-ordering"><span class="box" aria-hidden="true"><svg class="i" viewBox="0 0 16 16"><use href="#i-check"/></svg></span>Orders, pricing or commissions</label>
            <label class="chip"><input type="checkbox" name="need" value="automation" id="need-automation"><span class="box" aria-hidden="true"><svg class="i" viewBox="0 0 16 16"><use href="#i-check"/></svg></span>Manual work between tools</label>
            <label class="chip"><input type="checkbox" name="need" value="web" id="need-web"><span class="box" aria-hidden="true"><svg class="i" viewBox="0 0 16 16"><use href="#i-check"/></svg></span>Websites and SEO</label>
          </div>
        </fieldset>

        <div class="field">
          <label for="f-message">What's going on today?</label>
          <p class="help help--before" id="message-help">A few sentences is plenty. Please leave out patient names and any health information. This form isn't meant for patient data.</p>
          <textarea class="input" id="f-message" name="message" rows="3" required minlength="20" maxlength="2000" aria-describedby="message-help message-err" placeholder="e.g. Discounts need a manager's OK, but approvals happen over text and nobody can see what's waiting."></textarea>
          <p class="err" id="message-err"></p>
        </div>

        <div class="field field--site">
          <label for="f-site">Your website <span class="opt">(optional)</span></label>
          <input class="input" id="f-site" name="site" type="text" inputmode="url" autocomplete="url" spellcheck="false" autocapitalize="none" maxlength="253" placeholder="yourbusiness.com" aria-describedby="site-help site-err">
          <p class="help" id="site-help">We'll look at it before we reply.</p>
          <p class="err" id="site-err"></p>
        </div>

        <div class="field-row">
          <div class="field">
            <label for="f-name">Your name</label>
            <input class="input" id="f-name" name="name" type="text" autocomplete="name" required maxlength="120" placeholder="First and last name" aria-describedby="name-err">
            <p class="err" id="name-err"></p>
          </div>
          <div class="field">
            <label for="f-email">Work email</label>
            <input class="input" id="f-email" name="email" type="email" autocomplete="email" required maxlength="254" spellcheck="false" autocapitalize="none" placeholder="you@yourbusiness.com" aria-describedby="email-err">
            <p class="err" id="email-err"></p>
          </div>
        </div>

        <div class="hp" aria-hidden="true">
          <label for="f-hp">Leave this field empty</label>
          <input id="f-hp" name="company_url" type="text" tabindex="-1" autocomplete="off">
        </div>
        <input type="hidden" name="ts" id="f-ts" value="">
      </form>

      <p class="form-status" id="brief-status" role="status"></p>

      <div class="form-actions">
        <div class="form-fail" id="brief-fail" hidden>
          <svg class="i i--20" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-alert"/></svg>
          <p><strong>Your brief didn't send.</strong>Nothing you typed was lost. Try again, or email it to <a href="mailto:info@coastalvanguard.com?subject=Project%20brief">info@coastalvanguard.com</a>.</p>
        </div>
        <button class="btn btn--primary btn--submit" type="submit" form="brief" id="brief-submit">
          <span class="btn-labels"><span class="idle">Send project brief</span><span class="busy" aria-hidden="true"><svg class="i spin" viewBox="0 0 16 16"><path d="M8 1.75a6.25 6.25 0 106.25 6.25" /></svg><span class="busy-text">Sending...</span></span></span>
        </button>
        <p class="fine">Kevin reads every brief. We use your email only to reply, and this site runs no ad trackers or session recording. <a href="#">Privacy policy</a>.</p>
      </div>

      <div class="brief-done" id="brief-sent">
        <span class="done-icon" aria-hidden="true"><svg class="i" viewBox="0 0 16 16"><use href="#i-check"/></svg></span>
        <h2 id="done-title" tabindex="-1">Project brief received.</h2>
        <p>Kevin will reply to <strong id="done-email">the email you gave</strong> within one business day with a first take and a suggested next step.</p>
        <p>It will come from info@coastalvanguard.com. If it isn't in your inbox by then, check spam or email us directly.</p>
        <p class="done-alt">Prefer to talk it through? Reply to that email and we'll set up a call.</p>
        <div class="next">
          <h3>What happens next</h3>
          <ol>
            <li><span class="step-num" aria-hidden="true">1</span><span>Kevin reads your brief.</span></li>
            <li><span class="step-num" aria-hidden="true">2</span><span>You get a written first take by email: whether we can help and how we'd approach it.</span></li>
            <li><span class="step-num" aria-hidden="true">3</span><span>If it makes sense, we agree the scope, timeline and fixed price in writing.</span></li>
          </ol>
        </div>
      </div>
    </div>

    <div class="start-more">
      <dl class="facts">
        <div><dt>Email</dt><dd><a href="mailto:info@coastalvanguard.com">info@coastalvanguard.com</a></dd></div>
        <div><dt>Prefer to talk?</dt><dd>Say so in your brief, and we'll suggest a time for a call.</dd></div>
        <div><dt>Vetting vendors?</dt><dd>Send your vendor questionnaire with your brief, or ask for our security overview.</dd></div>
      </dl>
      <p>The first take is yours to keep, whether or not we work together.</p>
    </div>
  </div>
</section>

</main>

<footer class="foot">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        <a class="brand" href="#top"><span class="logo" role="img" aria-label="Coastal Vanguard"></span></a>
        <p>A small custom software studio.</p>
      </div>
      <nav class="foot-nav" id="footer-nav" aria-label="Footer" tabindex="-1">
        <div>
          <h2>What we build</h2>
          <ul>
            <li><a href="#build-clinic">Clinic systems</a></li>
            <li><a href="#build-rules">Rules and approvals</a></li>
            <li><a href="#build-portals">Portals and internal tools</a></li>
            <li><a href="#build-tools">Integrations</a></li>
            <li><a href="#build-web">Websites and SEO</a></li>
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><a href="#process">How we work</a></li>
            <li><a href="/security">Security</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#faq">Questions</a></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href="#start">Start a project</a></li>
            <li><a href="mailto:info@coastalvanguard.com">info@coastalvanguard.com</a></li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="foot-legal">
      <div class="foot-id">
        <p>© 2026 Coastal Vanguard. Los Angeles</p>
        <p class="foot-vet">Veteran-owned</p>
      </div>
      <ul><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li></ul>
      <p class="avail">Taking on new projects</p>
    </div>
  </div>
</footer>

<div class="cta-bar" id="cta-bar" data-show="false">
  <p>Start with a short brief.</p>
  <a class="btn btn--primary" href="#start">Start a project</a>
</div>
`;
