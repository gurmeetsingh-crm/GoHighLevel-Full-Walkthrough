/* ============================================================
   Guided client tour — spotlight walkthrough of every module.
   ============================================================ */
window.Tour = (function () {

  const DONE_KEY = 'mahadev_demo_tour_done';

  const STEPS = [
    {
      route: 'dashboard', target: '#sidebar',
      title: 'Your whole business, one sidebar',
      body: 'Leads, conversations, bookings, payments, marketing, automation, reviews and reporting — every tool your team touches daily lives in this one menu. No more juggling seven subscriptions.'
    },
    {
      route: 'dashboard', target: '#loc-switch',
      title: 'White-labeled for your business',
      body: 'This platform carries our agency branding, and your account carries yours. Each location or brand you own gets its own complete sub-account — switch between them right here.'
    },
    {
      route: 'dashboard', target: '.tb-search',
      title: 'Find anyone in one keystroke',
      body: 'Press Ctrl+K anywhere and type a name, phone number or page. Front desk finds a patient mid-phone-call in under two seconds.'
    },
    {
      route: 'dashboard', target: '#dash-kpis',
      title: 'The morning glance',
      body: 'Open opportunities, pipeline value, conversion rate and revenue — live, not last month\'s spreadsheet. Every number here reconciles with the detail pages you\'re about to see.'
    },
    {
      route: 'dashboard', target: '#dash-manual',
      title: 'Nothing falls through the cracks',
      body: 'When a workflow needs a human — a call-back, a follow-up text — it lands here as a manual action. Your team clears the queue; the system tracks the rest.'
    },
    {
      route: 'conversations', target: '#conv-list',
      title: 'Every channel. One inbox.',
      body: 'SMS, email, Facebook, Instagram, WhatsApp, even missed calls — all threads in one stream your whole team shares. No more "who has the Facebook login?"',
      onEnter: () => { Views.conversations.state.mobilePane = 'list'; }
    },
    {
      route: 'conversations', target: '.composer',
      title: 'Reply in seconds (try it!)',
      body: 'Type a message and hit Enter — go ahead, it works. Notice the missed-call thread nearby: the system texted that caller back automatically within 30 seconds.',
      onEnter: () => { Views.conversations.state.mobilePane = 'chat'; }
    },
    {
      route: 'calendars', target: '#cal-card',
      title: 'Bookings that show up',
      body: 'Online self-booking, team calendars, and automatic SMS + email reminders at 24 hours and 1 hour before. This clinic\'s show rate went from 58% to 74%.'
    },
    {
      route: 'contacts', target: '#ct-smartlists',
      title: 'Smart lists that build themselves',
      body: 'Hot leads, new leads, members — these lists update in real time as tags and behavior change. Tag someone "hot-lead" and they instantly appear where your closers are looking.'
    },
    {
      route: 'contacts', target: '#ct-search',
      title: 'Every detail, one click deep',
      body: 'Search live, filter anything, and click any row to open the full contact card — every message, appointment, payment and note in one timeline.'
    },
    {
      route: 'opportunities', target: '#kanban',
      title: 'Your pipeline, drag and drop',
      body: 'Every column totals itself. Drag a card to a new stage and automations fire instantly — booking links, follow-ups, staff notifications. Try dragging one!'
    },
    {
      route: 'payments', target: '#pay-kpis',
      title: 'Get paid without chasing',
      body: 'Invoices by text and email, one-tap text-to-pay links, memberships billing themselves monthly. Overdue? The reminder sequence handles the awkward conversation for you.'
    },
    {
      route: 'marketing', target: '.social-week',
      title: 'A week of content in one sitting',
      body: 'Write once, schedule everywhere — Facebook, Instagram and Google Business Profile from one calendar. Email campaigns with 47% open rates live one tab over.'
    },
    {
      route: 'automation', target: '#wf-list',
      title: 'Your 24/7 digital employees',
      body: 'Speed-to-lead texting, missed-call text-back, appointment reminders, review requests, no-show recovery — these workflows have handled 9,900+ contacts without a single forgotten follow-up.',
      onEnter: () => { Views.automation.state.open = null; }
    },
    {
      route: 'automation', target: '#wf-canvas',
      title: 'Inside a workflow',
      body: 'This is the Speed-to-Lead machine: new lead → instant SMS → email → smart branch on reply → staff alert → pipeline entry. All editable with drag-and-drop — click any + to add a step.',
      onEnter: () => { Views.automation.state.open = 'w1'; }
    },
    {
      route: 'sites', target: '#view .card',
      title: 'Funnels that print appointments',
      body: 'Landing pages, booking funnels and forms with step-by-step conversion tracking. The Invisalign funnel here turned 4,310 visitors into 486 booked consults.',
      onEnter: () => { Views.automation.state.open = null; Views.sites.state.tab = 'funnels'; Views.sites.state.open = null; }
    },
    {
      route: 'memberships', target: '.course-grid',
      title: 'Courses & member portals',
      body: 'Post-op instructions, paid programs, staff training — hosted right here with progress tracking. One more subscription (Kajabi, Teachable) you get to cancel.'
    },
    {
      route: 'reputation', target: '.kpi-row',
      title: 'Reviews on autopilot',
      body: 'Every happy visit triggers a review request; every review lands here for a one-click (or AI-drafted) reply. This business went from 4.3 to 4.8 stars — and that\'s what ranks you on Google Maps.'
    },
    {
      route: 'reporting', target: '#view .card',
      title: 'Proof, not promises',
      body: 'Google Ads, Facebook Ads, source-by-source revenue attribution, call answer rates, team leaderboards. You\'ll always know exactly what your marketing dollars returned.',
      onEnter: () => { Views.reporting.state.tab = 'gads'; }
    },
    {
      route: 'marketplace', target: '.app-grid',
      title: 'Plays well with everything',
      body: 'QuickBooks, Zoom, Zapier, Shopify, AI tools — if you already use it, it connects. The platform grows with you instead of boxing you in.'
    },
    {
      route: 'settings', target: '.set-nav',
      title: 'And you never touch the wiring',
      body: 'Team permissions, tags, custom fields, integrations, billing — it\'s all here, and it\'s all managed for you. You run your business; we run the machine.'
    },
    {
      route: 'dashboard', target: null,
      title: 'Imagine this running YOUR business',
      body: 'Everything you just saw — the inbox, the automations, the reviews, the reporting — set up, branded and managed for you by Mahadev Automations & Marketing. Most clients are live in 14 days.',
      final: true
    }
  ];

  let idx = -1, spot = null, tip = null, keyHandler = null, resizeHandler = null;

  function ensureEls() {
    if (!spot) {
      spot = document.createElement('div');
      spot.className = 'tour-spot';
      document.body.appendChild(spot);
    }
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'tour-tip';
      document.body.appendChild(tip);
    }
  }

  function cleanup() {
    if (spot) { spot.remove(); spot = null; }
    if (tip) { tip.remove(); tip = null; }
    if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
    if (resizeHandler) { window.removeEventListener('resize', resizeHandler); resizeHandler = null; }
    idx = -1;
  }

  function end(completed) {
    localStorage.setItem(DONE_KEY, '1');
    cleanup();
    if (!completed) UI.toast('Tour ended — hit "Tour" up top to restart anytime', 'info');
  }

  function position(step) {
    const targetEl = step.target ? document.querySelector(step.target) : null;
    const vw = window.innerWidth, vh = window.innerHeight;
    const tipW = Math.min(380, vw * 0.92);

    if (targetEl) {
      targetEl.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    let r = targetEl ? targetEl.getBoundingClientRect() : null;
    // hidden or collapsed target (e.g. responsive layouts) → centered slide
    if (r && (r.width < 2 || r.height < 2)) r = null;

    if (r) {
      const pad = 6;
      spot.style.opacity = '1';
      spot.style.top = Math.max(0, r.top - pad) + 'px';
      spot.style.left = Math.max(0, r.left - pad) + 'px';
      spot.style.width = Math.min(vw, r.width + pad * 2) + 'px';
      spot.style.height = Math.min(vh, r.height + pad * 2) + 'px';
    } else {
      // centered "slide" step
      spot.style.opacity = '1';
      spot.style.top = vh / 2 + 'px';
      spot.style.left = vw / 2 + 'px';
      spot.style.width = '0px';
      spot.style.height = '0px';
    }

    // measure tip after content set
    tip.style.width = tipW + 'px';
    const tipH = tip.offsetHeight;
    let top, left;
    if (!r) {
      top = vh / 2 - tipH / 2;
      left = vw / 2 - tipW / 2;
    } else if (r.right < 330 && r.width < 330) {
      // sidebar-ish target → place to the right
      left = Math.min(r.right + 16, vw - tipW - 12);
      top = Math.min(Math.max(12, r.top), vh - tipH - 12);
    } else if (r.bottom + tipH + 18 < vh) {
      top = r.bottom + 14;
      left = Math.min(Math.max(12, r.left + r.width / 2 - tipW / 2), vw - tipW - 12);
    } else if (r.top - tipH - 18 > 0) {
      top = r.top - tipH - 14;
      left = Math.min(Math.max(12, r.left + r.width / 2 - tipW / 2), vw - tipW - 12);
    } else {
      top = vh - tipH - 16;
      left = Math.min(Math.max(12, r.left + r.width / 2 - tipW / 2), vw - tipW - 12);
    }
    tip.style.top = top + 'px';
    tip.style.left = left + 'px';
  }

  function show(i) {
    if (i < 0) { end(false); return; }
    if (i >= STEPS.length) { end(true); return; }
    idx = i;
    const step = STEPS[i];
    ensureEls();

    if (step.onEnter) step.onEnter();
    App.navigate(step.route);

    tip.innerHTML = `
      <div class="tt-step">STEP ${i + 1} OF ${STEPS.length}</div>
      <h3>${step.title}</h3>
      <p>${step.body}</p>
      ${step.final ? `
        <div style="display:flex;gap:9px;margin-top:16px;flex-wrap:wrap">
          <a class="btn btn-primary" href="mailto:rounaksingh890@gmail.com?subject=I%20want%20this%20for%20my%20business&body=Hi%20Rounak%2C%20I%20just%20took%20the%20platform%20tour%20—%20let%27s%20talk.">${UI.icon('send')} Book a free strategy call</a>
          <button class="btn btn-outline" data-t="restart">${UI.icon('refresh')} Watch again</button>
          <button class="btn btn-ghost" data-t="end">Explore on my own</button>
        </div>` : `
        <div class="tt-foot">
          <button class="tt-end" data-t="end">End tour</button>
          <div class="spread">
            ${i > 0 ? `<button class="btn btn-outline btn-sm" data-t="prev">${UI.icon('chevLeft')} Back</button>` : ''}
            <button class="btn btn-primary btn-sm" data-t="next">Next ${UI.icon('chevRight')}</button>
          </div>
        </div>`}
      <div class="tour-dots">${STEPS.map((_, d) => `<i class="${d <= i ? 'on' : ''}"></i>`).join('')}</div>`;

    tip.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.t;
      if (t === 'next') show(idx + 1);
      else if (t === 'prev') show(idx - 1);
      else if (t === 'restart') show(0);
      else end(t === 'end' && idx === STEPS.length - 1);
    }));

    // wait for the view to render & settle, then position
    setTimeout(() => position(step), 80);
  }

  function start() {
    UI.closeModal();
    cleanup();
    ensureEls();
    keyHandler = e => {
      if (idx < 0) return;
      if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); show(idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      else if (e.key === 'Escape') { e.preventDefault(); end(false); }
    };
    document.addEventListener('keydown', keyHandler);
    resizeHandler = () => { if (idx >= 0) position(STEPS[idx]); };
    window.addEventListener('resize', resizeHandler);
    show(0);
  }

  function maybeWelcome() {
    if (localStorage.getItem(DONE_KEY)) return;
    welcome();
  }

  function welcome() {
    const m = UI.modal(`
      <div class="tw-hero">
        <div class="sb-mark">M</div>
        <h2>Welcome to your future command center</h2>
        <p>A live, fully-loaded demo of the platform ${'Mahadev Automations & Marketing'} builds and runs for businesses like yours.</p>
      </div>
      <div class="tw-body">
        <div class="tw-feature-row">
          <div class="tw-feat"><span class="lp-ic" style="background:var(--blue-t);color:var(--blue-d)">${UI.icon('chat')}</span>One inbox for every channel</div>
          <div class="tw-feat"><span class="lp-ic" style="background:var(--green-bg);color:var(--green-ink)">${UI.icon('zap')}</span>Follow-up on autopilot</div>
          <div class="tw-feat"><span class="lp-ic" style="background:var(--orange-bg);color:var(--orange-ink)">${UI.icon('star')}</span>Reviews that rank you</div>
          <div class="tw-feat"><span class="lp-ic" style="background:var(--purple-bg);color:var(--purple-ink)">${UI.icon('chart')}</span>ROI you can see</div>
        </div>
        <p>Everything is clickable and pre-loaded with realistic data. The 3-minute guided tour hits the highlights.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" id="tw-start" style="height:42px;padding:0 22px">${UI.icon('play')} Start the 3-minute tour</button>
          <button class="btn btn-outline" id="tw-skip" style="height:42px">Explore on my own</button>
        </div>
      </div>
    `, { cls: 'tour-welcome', sticky: true });
    m.querySelector('.modal').classList.add('tour-welcome');
    document.getElementById('tw-start').addEventListener('click', () => { UI.closeModal(); start(); });
    document.getElementById('tw-skip').addEventListener('click', () => {
      localStorage.setItem(DONE_KEY, '1');
      UI.closeModal();
      UI.toast('Take the tour anytime — the "Tour" button is in the top bar', 'info');
    });
  }

  return { start, welcome, maybeWelcome, end };
})();
