/* ============================================================
   App shell: router, sidebar, topbar, global search
   ============================================================ */
window.App = (function () {

  const NAV = [
    { route: 'launchpad', name: 'Launchpad', icon: 'rocket' },
    { route: 'dashboard', name: 'Dashboard', icon: 'home' },
    { route: 'conversations', name: 'Conversations', icon: 'chat', badge: true },
    { route: 'calendars', name: 'Calendars', icon: 'calendar' },
    { route: 'contacts', name: 'Contacts', icon: 'users' },
    { route: 'opportunities', name: 'Opportunities', icon: 'target' },
    { route: 'payments', name: 'Payments', icon: 'card' },
    { sep: true },
    { route: 'marketing', name: 'Marketing', icon: 'megaphone' },
    { route: 'automation', name: 'Automation', icon: 'zap' },
    { route: 'sites', name: 'Sites', icon: 'globe' },
    { route: 'memberships', name: 'Memberships', icon: 'book' },
    { route: 'reputation', name: 'Reputation', icon: 'star' },
    { route: 'reporting', name: 'Reporting', icon: 'chart' },
    { sep: true },
    { route: 'marketplace', name: 'App Marketplace', icon: 'bag' },
    { route: 'settings', name: 'Settings', icon: 'settings' }
  ];

  let current = null;

  function renderNav() {
    const nav = document.getElementById('nav');
    nav.innerHTML = NAV.map(n => n.sep
      ? '<div class="nav-sep"></div>'
      : `<button class="nav-item" id="nav-${n.route}" data-route="${n.route}">
          <span class="nav-ic">${UI.icon(n.icon)}</span>
          <span class="nav-label">${n.name}</span>
          ${n.badge ? '<span class="nav-badge" id="badge-conv" hidden>0</span>' : ''}
        </button>`).join('');
    nav.querySelectorAll('[data-route]').forEach(b =>
      b.addEventListener('click', () => { navigate(b.dataset.route); closeSidebarMobile(); }));
  }

  function refreshBadges() {
    const badge = document.getElementById('badge-conv');
    if (!badge) return;
    const unread = DB.conversations.reduce((a, v) => a + (v.unread ? 1 : 0), 0);
    badge.textContent = unread;
    badge.hidden = unread === 0;
  }

  function navigate(route, params) {
    if (!Views[route]) route = 'dashboard';
    UI.closeDropdown();
    UI.closeDrawer();
    UI.closeModal();
    current = route;
    if ('#' + route !== location.hash) {
      // keep back/forward working without retriggering a second render
      history.pushState(null, '', '#' + route);
    }
    document.querySelectorAll('.nav-item').forEach(b =>
      b.classList.toggle('active', b.dataset.route === route));
    const el = document.getElementById('view');
    el.classList.remove('no-pad');
    el.scrollTop = 0;
    Views[route].render(el, params || {});
    document.title = Views[route].title + ' — ' + DB.agency.name + ' Platform · ' + DB.activeLocation.name;
    refreshBadges();
  }

  /* ---------- Sidebar (mobile) ---------- */
  function closeSidebarMobile() {
    document.getElementById('sidebar').classList.remove('open');
    const s = document.getElementById('sb-scrim');
    if (s) s.remove();
  }
  function toggleSidebarMobile() {
    const sb = document.getElementById('sidebar');
    const open = sb.classList.toggle('open');
    if (open) {
      const scrim = document.createElement('div');
      scrim.id = 'sb-scrim';
      scrim.addEventListener('click', closeSidebarMobile);
      document.body.appendChild(scrim);
    } else closeSidebarMobile();
  }

  /* ---------- Location switcher ---------- */
  function locationMenu(anchor) {
    UI.dropdown(anchor, `
      <div class="menu-title">Sub-accounts · ${UI.esc(DB.agency.name)} Agency</div>
      ${DB.locations.map(l => `
        <button class="loc-item" data-loc="${l.id}">
          <span class="loc-ic" style="background:${l.color}">${l.initial}</span>
          <span style="flex:1"><b>${UI.esc(l.name)}</b><span>${UI.esc(l.city)}</span></span>
          ${l.id === DB.activeLocation.id ? `<span class="on">${UI.icon('check')}</span>` : ''}
        </button>`).join('')}
    `, { cls: 'loc-menu', align: 'left' });
    document.querySelectorAll('[data-loc]').forEach(b => b.addEventListener('click', () => {
      const l = DB.locations.find(x => x.id === b.dataset.loc);
      UI.closeDropdown();
      if (l.id === DB.activeLocation.id) return;
      UI.toast('In the full platform this switches to ' + l.name + ' — every client gets their own complete account like this one.', 'info');
    }));
  }

  /* ---------- Global search ---------- */
  function openSearch() {
    const m = UI.modal(`
      <div class="gs-input-row">${UI.icon('search')}<input id="gs-input" placeholder="Search contacts, opportunities, workflows, pages…" autocomplete="off"><kbd>esc</kbd></div>
      <div class="gs-results" id="gs-results"></div>
    `, { cls: 'gs-panel', sticky: false });
    // restyle the modal wrapper as a command palette
    const panel = m.querySelector('.modal');
    panel.className = 'gs-panel';
    m.style.alignItems = 'flex-start';

    const input = document.getElementById('gs-input');
    const results = document.getElementById('gs-results');

    function run(q) {
      q = q.trim().toLowerCase();
      let html = '';
      // navigation
      const navHits = NAV.filter(n => !n.sep && n.name.toLowerCase().includes(q)).slice(0, q ? 3 : 0);
      // contacts
      const contactHits = q ? DB.contacts.filter(c =>
        c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.replace(/\D/g, '').includes(q.replace(/\D/g, '') || '№')
      ).slice(0, 5) : DB.contacts.slice(0, 4);
      const oppHits = q ? DB.opportunities.filter(o => o.name.toLowerCase().includes(q)).slice(0, 3) : [];
      const wfHits = q ? DB.workflows.filter(w => w.name.toLowerCase().includes(q)).slice(0, 3) : [];

      if (navHits.length) html += navHits.map(n =>
        `<button class="gs-item" data-nav="${n.route}"><span class="tl-ic">${UI.icon(n.icon)}</span><span><b>${n.name}</b><span>Go to page</span></span><span class="gs-kind chip chip-gray">Page</span></button>`).join('');
      html += contactHits.map(c =>
        `<button class="gs-item" data-contact="${c.id}">${UI.avatar(c.name, 'sm')}<span><b>${UI.esc(c.name)}</b><span>${UI.esc(c.phone)} · ${UI.esc(c.email)}</span></span><span class="gs-kind chip chip-blue">Contact</span></button>`).join('');
      html += oppHits.map(o => {
        const c = DB.contactById(o.contactId);
        return `<button class="gs-item" data-opp="${o.contactId}"><span class="tl-ic">${UI.icon('target')}</span><span><b>${UI.esc(o.name)}</b><span>${UI.esc(c.name)} · ${UI.money(o.value)}</span></span><span class="gs-kind chip chip-green">Deal</span></button>`;
      }).join('');
      html += wfHits.map(w =>
        `<button class="gs-item" data-wf="${w.id}"><span class="tl-ic">${UI.icon('zap')}</span><span><b>${UI.esc(w.name)}</b><span>${UI.num(w.enrolled)} enrolled</span></span><span class="gs-kind chip chip-purple">Workflow</span></button>`).join('');

      results.innerHTML = html || `<div class="gs-empty">No matches for “${UI.esc(q)}” — try a name, phone or page.</div>`;

      results.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => { UI.closeModal(); navigate(b.dataset.nav); }));
      results.querySelectorAll('[data-contact]').forEach(b => b.addEventListener('click', () => { UI.closeModal(); UI.openContact(b.dataset.contact); }));
      results.querySelectorAll('[data-opp]').forEach(b => b.addEventListener('click', () => { UI.closeModal(); navigate('opportunities'); setTimeout(() => UI.openContact(b.dataset.opp), 150); }));
      results.querySelectorAll('[data-wf]').forEach(b => b.addEventListener('click', () => {
        UI.closeModal(); Views.automation.state.open = b.dataset.wf; navigate('automation');
      }));
    }
    input.addEventListener('input', () => run(input.value));
    run('');
    input.focus();
  }

  /* ---------- Notifications ---------- */
  function notifMenu(anchor) {
    const NK = {
      lead: ['userPlus', 'var(--blue-t)', 'var(--blue-d)'],
      msg: ['sms', 'var(--green-bg)', 'var(--green-ink)'],
      pay: ['dollar', 'var(--green-bg)', 'var(--green-ink)'],
      appt: ['calendar', 'var(--purple-bg)', 'var(--purple-ink)'],
      review: ['star', 'var(--orange-bg)', 'var(--orange-ink)'],
      wf: ['zap', 'var(--pink-bg)', 'var(--pink-ink)']
    };
    UI.dropdown(anchor, `
      <div class="menu-head"><b>Notifications</b><span>Real-time — also pushed to the mobile app</span></div>
      ${DB.notifications.map(n => {
        const k = NK[n.kind];
        return `<div class="notif">
          <span class="notif-ic" style="background:${k[1]};color:${k[2]}">${UI.icon(k[0])}</span>
          <div style="flex:1"><b>${UI.esc(n.title)}</b><p>${UI.esc(n.text)}</p><time>${UI.timeAgo(n.at)} ago</time></div>
        </div>`;
      }).join('')}
    `, { cls: 'tb-menu notif-menu' });
  }

  /* ---------- Boot ---------- */
  function boot() {
    renderNav();

    // location switcher
    document.getElementById('loc-switch').addEventListener('click', e => locationMenu(e.currentTarget));

    // topbar
    document.getElementById('tb-search').addEventListener('click', openSearch);
    document.getElementById('tb-bell').addEventListener('click', e => notifMenu(e.currentTarget));
    document.getElementById('tb-help').addEventListener('click', () =>
      UI.toast('24/7 support chat + full help library live here', 'info'));
    document.getElementById('btn-tour').addEventListener('click', () => Tour.start());
    document.getElementById('hamburger').addEventListener('click', toggleSidebarMobile);
    document.getElementById('tb-avatar').addEventListener('click', e => {
      UI.dropdown(e.currentTarget, `
        <div class="menu-head"><b>${UI.esc(DB.me.name)}</b><span>${UI.esc(DB.me.role)} · ${UI.esc(DB.agency.name)}</span></div>
        <button class="menu-item" id="pm-tour">${UI.icon('play')} Restart guided tour</button>
        <button class="menu-item" id="pm-reset">${UI.icon('refresh')} Reset demo data</button>
        <button class="menu-item danger" id="pm-out">${UI.icon('logout')} Sign out</button>
      `);
      document.getElementById('pm-tour').addEventListener('click', () => { UI.closeDropdown(); Tour.start(); });
      document.getElementById('pm-reset').addEventListener('click', () => location.reload());
      document.getElementById('pm-out').addEventListener('click', () => { UI.closeDropdown(); UI.toast('This is a demo — nothing to sign out of 😄', 'info'); });
    });

    // keyboard shortcuts
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      if (e.key === 'Escape') { UI.closeModal(); UI.closeDropdown(); UI.closeDrawer(); }
    });

    // back/forward support
    window.addEventListener('popstate', () => {
      const r = location.hash.replace('#', '') || 'dashboard';
      if (r !== current) navigate(r);
    });

    const initial = location.hash.replace('#', '') || 'dashboard';
    navigate(initial);
    refreshBadges();
    Tour.maybeWelcome();
  }

  document.addEventListener('DOMContentLoaded', boot);

  return { navigate, refreshBadges, get current() { return current; } };
})();
