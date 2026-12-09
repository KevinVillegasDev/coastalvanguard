// Security page markup ("How we handle patient data"), from the Schematic design.
// Served as-is. public/site.js adds the behaviour: the ids, classes and data-* attributes here are its hooks.
export const securityBody = `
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
    <a class="brand" href="/"><span class="logo" role="img" aria-label="Coastal Vanguard"></span></a>
    <nav class="nav-main" aria-label="Main">
      <ul>
        <li><a href="/#build">What we build</a></li>
        <li><a href="/#process">How we work</a></li>
        <li><a href="/security" aria-current="page">Security</a></li>
        <li><a href="/#about">About</a></li>
      </ul>
    </nav>
    <a class="btn btn--primary btn--nav" href="/#start">Start a project</a>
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
        <li><a href="/#build" autofocus>What we build</a></li>
        <li><a href="/#process">How we work</a></li>
        <li><a href="/security" aria-current="page">Security</a></li>
        <li><a href="/#about">About</a></li>
      </ul>
    </nav>
    <a class="btn btn--primary btn--block" href="/#start">Start a project</a>
  </div>
</dialog>

<main id="main" tabindex="-1">

<section class="band band--dark sec-page" aria-labelledby="sec-title">
  <div class="wrap">
    <div class="sec-head" data-cta-start>
      <h1 class="h2" id="sec-title">How we handle patient data.</h1>

      <p class="lead">Every clinic system we build is designed around HIPAA safeguards and meets the standard below. The drawing shows where patient data (protected health information, or PHI) lives in a clinic system, and what protects it at each point.</p>
    </div>

    <figure class="phi is-open" aria-labelledby="phi-cap" data-draw-arrive>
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
    </figure>

    <div class="sec-doc">
      <section class="sec-part" aria-labelledby="std-title">
        <div class="sec-part-head"><h2 class="h3" id="std-title">What every clinic system includes</h2></div>
        <div class="sec-part-body">
          <dl class="safeguards">

            <div><dt>BAA</dt><dd>We sign one with your practice before we have any access to patient data. Anyone we bring in who could touch that data signs one with us first.</dd></div>
            <div><dt>Hosting</dt><dd>The system runs in your practice's own cloud account and sends email through your practice's own email account, each under your BAA with that provider. Any service that would hold patient data must be covered by a BAA, or it doesn't get patient data.</dd></div>
            <div><dt>Encryption</dt><dd>Encrypted connections (HTTPS) for everything that connects to the system. Disks, databases and backups are encrypted at rest.</dd></div>
            <div><dt>Accounts and access</dt><dd>One account per person, with multi-factor sign-in: a password plus a second check, such as a code from your phone. Roles limit each person to what their job needs. Your practice decides who gets which role, and access is removed when someone leaves.</dd></div>
            <div><dt>Activity log</dt><dd>A log of who viewed, changed, sent or released each record, and when.</dd></div>
            <div><dt>Test data</dt><dd>We build and test with made-up patients and sample reports.</dd></div>
            <div><dt>Backups</dt><dd>Nightly encrypted backups, with past versions kept. We test that they restore.</dd></div>
            <div><dt>Incidents</dt><dd>A written incident process. If something happens, we tell your practice without unreasonable delay, as the BAA requires.</dd></div>
            <div><dt>End of contract</dt><dd>Your data stays in your practice's accounts. We remove our access and return or destroy anything we hold.</dd></div>
          </dl>
        </div>
      </section>

      <section class="sec-part" aria-labelledby="who-title">
        <div class="sec-part-head"><h2 class="h3" id="who-title">Who does what</h2></div>
        <div class="sec-part-body">
          <div class="sides">
            <div class="side side--ours">
              <h3 class="side-title">Our side</h3>
              <ul>
                <li><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-check"/></svg>The BAA with your practice, and with anyone we bring in</li>
                <li><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-check"/></svg>Hosting set up in your account, under your BAA with the provider</li>
                <li><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-check"/></svg>Encryption, multi-factor sign-in, roles and the activity log</li>
                <li><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-check"/></svg>Backups, restore tests and the incident process</li>
                <li><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-check"/></svg>A written guide to how the system works</li>
              </ul>
            </div>
            <div class="side side--yours">
              <h3 class="side-title">Your practice's side</h3>
              <ul>
                <li><span class="sq" aria-hidden="true"></span>Your HIPAA risk analysis</li>
                <li><span class="sq" aria-hidden="true"></span>Your policies and procedures</li>
                <li><span class="sq" aria-hidden="true"></span>Staff training</li>
                <li><span class="sq" aria-hidden="true"></span>Deciding who gets which role, and removing staff who leave</li>
                <li><span class="sq" aria-hidden="true"></span>Your BAAs with the cloud, email and scheduling providers (we set them up with you)</li>
              </ul>
              <p class="side-note">Your practice still owns its HIPAA program. We document how the system works so that's easier.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="sec-part" aria-labelledby="baa-title">
        <div class="sec-part-head"><h2 class="h3" id="baa-title">Will you sign a BAA?</h2></div>
        <div class="sec-part-body">

          <p class="sec-answer">Yes. For any clinic project that touches patient data, we sign a business associate agreement (BAA) with your practice before we get any access. That's the contract HIPAA requires when a vendor handles a practice's patient data. The system runs in your practice's own cloud account, under your BAA with the provider, and any service that would hold patient data has to be covered by a BAA, or it doesn't get patient data.</p>
        </div>
      </section>
    </div>

    <div class="sec-close" data-cta-end>
      <p class="warn-line"><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-alert"/></svg><span>Please don't send patient information through this website's forms.</span></p>
      <div class="sec-act">
        <p class="warn-line warn-line--vet"><svg class="i" viewBox="0 0 16 16" aria-hidden="true"><use href="#i-doc"/></svg><span><strong>Vetting vendors?</strong> <a href="/?need=clinic#start">Ask for our security overview</a>, or send your vendor questionnaire with your brief.</span></p>
        <a class="btn btn--primary" href="/?need=clinic#start">Start a clinic project</a>
      </div>
    </div>
  </div>
</section>

</main>

<footer class="foot">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        <a class="brand" href="/"><span class="logo" role="img" aria-label="Coastal Vanguard"></span></a>
        <p>A small custom software studio.</p>
      </div>
      <nav class="foot-nav" id="footer-nav" aria-label="Footer" tabindex="-1">
        <div>
          <h2>What we build</h2>
          <ul>
            <li><a href="/#build-clinic">Clinic systems</a></li>
            <li><a href="/#build-rules">Rules and approvals</a></li>
            <li><a href="/#build-portals">Portals and internal tools</a></li>
            <li><a href="/#build-tools">Integrations</a></li>
            <li><a href="/#build-web">Websites and SEO</a></li>
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><a href="/#process">How we work</a></li>
            <li><a href="/security" aria-current="page">Security</a></li>
            <li><a href="/#about">About</a></li>
            <li><a href="/#faq">Questions</a></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href="/#start">Start a project</a></li>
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
  <a class="btn btn--primary" href="/?need=clinic#start">Start a project</a>
</div>
`;
