/* ============================================================
   Views: Reputation, Reporting, App Marketplace, Settings
   ============================================================ */
window.Views = window.Views || {};

/* =================== REPUTATION =================== */
Views.reputation = {
  title: 'Reputation',
  render(el) {
    const rs = DB.reviewStats;
    const self = this;
    const maxBar = Math.max.apply(null, rs.breakdown.map(b => b.count));

    el.innerHTML = `
      <div class="view-head">
        <div><h1>Reputation</h1><div class="sub">Every Google & Facebook review in one stream — request, monitor, reply</div></div>
        <div class="view-actions"><button class="btn btn-primary" id="rp-request">${UI.icon('send')} Send review request</button></div>
      </div>
      <div class="kpi-row">
        <div class="kpi"><span class="k-label">Average rating</span>
          <span class="k-value" style="display:flex;align-items:center;gap:8px">${rs.avg} ${UI.stars(5)}</span>
          <span class="k-delta up">${UI.icon('arrowUp')} from 4.3 six months ago</span></div>
        <div class="kpi"><span class="k-label">Total reviews</span><span class="k-value">${UI.num(rs.total)}</span><span class="k-delta up">${UI.icon('arrowUp')} +${rs.last30} in last 30 days</span></div>
        <div class="kpi"><span class="k-label">Invites sent (30d)</span><span class="k-value">${rs.invitesSent30}</span><span class="k-delta">${Math.round(rs.last30 / rs.invitesSent30 * 100)}% became reviews</span></div>
        <div class="kpi"><span class="k-label">Response rate</span><span class="k-value">100%</span><span class="k-delta up">${UI.icon('arrowUp')} every review answered</span></div>
      </div>

      <div class="dash-grid">
        <div class="card span-8">
          <div class="card-head"><h3>Reviews per month</h3><span class="hint">since the Review Request workflow went live</span></div>
          <div class="card-body">${Charts.bars({ labels: rs.monthly.labels, values: rs.monthly.values, color: '#f5a623' })}</div>
        </div>
        <div class="card span-4">
          <div class="card-head"><h3>Rating breakdown</h3></div>
          <div class="card-body">
            ${rs.breakdown.map(b => `
              <div class="src-row">
                <span class="src-name" style="width:52px">${b.stars} star${b.stars > 1 ? 's' : ''}</span>
                <span class="src-bar"><i style="width:${Math.round(b.count / maxBar * 100)}%;background:#f5a623"></i></span>
                <span class="src-val">${b.count}</span>
              </div>`).join('')}
          </div>
        </div>
        <div class="card span-12">
          <div class="card-head"><h3>Latest reviews</h3><span class="hint">unanswered reviews get flagged after 24h</span></div>
          <div id="rp-list">
            ${DB.reviews.map(r => `
              <div class="review" data-review="${r.id}">
                <div class="rv-head">
                  <span class="rv-src ${r.source}">${r.source === 'google' ? '<span style="color:#4285f4">G</span>' : UI.icon('fb')}</span>
                  <div style="flex:1"><b>${UI.esc(r.author)}</b><time>${UI.fmtDate(r.at)} · ${r.source === 'google' ? 'Google' : 'Facebook'}</time></div>
                  ${UI.stars(r.rating)}
                </div>
                <p>${UI.esc(r.text)}</p>
                ${r.reply
                  ? `<div class="rv-reply"><b>Response from ${UI.esc(DB.activeLocation.name)}</b>${UI.esc(r.reply)}</div>`
                  : `<div class="rv-replybox">
                      <input class="input" placeholder="Write a public reply…" data-reply-input="${r.id}" style="flex:1">
                      <button class="btn btn-primary btn-sm" data-reply-send="${r.id}">Reply</button>
                      <button class="btn btn-outline btn-sm" data-reply-ai="${r.id}">✨ AI draft</button>
                    </div>`}
              </div>`).join('')}
          </div>
        </div>
      </div>`;

    el.querySelector('#rp-request').addEventListener('click', () => {
      UI.modal(`
        <div class="modal-head"><h3>Send review request</h3><button class="btn-icon x" data-close aria-label="Close">${UI.icon('x')}</button></div>
        <div class="modal-body">
          <div class="field"><label>Contact</label>
            <select class="input" id="rr-contact">${DB.contacts.filter(c => c.type === 'Customer').map(c => `<option value="${c.id}">${UI.esc(c.name)}</option>`).join('')}</select></div>
          <div class="field"><label>Channel</label>
            <select class="input" id="rr-chan"><option>SMS</option><option>Email</option><option>SMS + Email</option></select></div>
          <div class="field"><label>Message</label>
            <textarea class="input" rows="3" id="rr-msg">Hi {{contact.first_name}}! Thanks for visiting Radiance today. Would you mind leaving us a quick review? It takes 30 seconds: radiance.link/review 🙏</textarea></div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" data-close>Cancel</button>
          <button class="btn btn-primary" id="rr-send">Send request</button>
        </div>`);
      document.getElementById('rr-send').addEventListener('click', () => {
        const c = DB.contactById(document.getElementById('rr-contact').value);
        DB.reviewStats.invitesSent30++;
        UI.closeModal();
        UI.toast('Review request sent to ' + c.name + ' via ' + document.getElementById('rr-chan').value + ' ✔');
      });
    });

    el.querySelectorAll('[data-reply-send]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.replySend;
      const input = el.querySelector(`[data-reply-input="${id}"]`);
      const txt = input.value.trim();
      if (!txt) { input.focus(); return; }
      const r = DB.reviews.find(x => x.id === id);
      r.reply = txt;
      UI.toast('Reply published to ' + (r.source === 'google' ? 'Google' : 'Facebook') + ' ✔');
      self.render(el);
    }));
    el.querySelectorAll('[data-reply-ai]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.replyAi;
      const r = DB.reviews.find(x => x.id === id);
      const input = el.querySelector(`[data-reply-input="${id}"]`);
      input.value = r.rating >= 4
        ? `Thank you so much, ${r.author.split(' ')[0]}! Reviews like yours make our whole week — we can't wait to see you again. 💙`
        : `Thank you for the honest feedback, ${r.author.split(' ')[0]} — we take it seriously and we've already made changes. We'd love the chance to make your next visit a 5-star one.`;
      input.focus();
      UI.toast('AI drafted a reply — edit and hit Reply', 'info');
    }));
  }
};

/* =================== REPORTING =================== */
Views.reporting = {
  title: 'Reporting',
  state: { tab: 'gads' },
  render(el) {
    const st = this.state;
    const self = this;
    const R = DB.reporting;
    const TABS = { gads: 'Google Ads', fbads: 'Facebook Ads', attribution: 'Attribution', calls: 'Calls', appts: 'Appointments', agents: 'Team' };

    let body = '';
    if (st.tab === 'gads') {
      const g = R.googleAds;
      body = `
        <div class="card" style="margin-bottom:16px">
          <div class="metric-strip">
            <div class="rpt-metric"><span>Ad spend (mo)</span><b>${UI.money(g.spend)}</b></div>
            <div class="rpt-metric"><span>Clicks</span><b>${UI.num(g.clicks)}</b><span class="sub">${g.ctr}% CTR</span></div>
            <div class="rpt-metric"><span>Avg. CPC</span><b>$${g.cpc.toFixed(2)}</b></div>
            <div class="rpt-metric"><span>Conversions</span><b>${g.conversions}</b><span class="sub">$${g.costPerConv.toFixed(2)} / conv</span></div>
            <div class="rpt-metric"><span>ROAS</span><b style="color:var(--green-ink)">${g.roas}×</b><span class="sub">return on ad spend</span></div>
          </div>
          <div class="card-body">
            ${Charts.line({ labels: g.series.labels, series: [
              { color: '#188bf6', values: g.series.spend },
              { color: '#149e60', values: g.series.conv.map(v => v * 20) }
            ], prefix: '$' })}
            <div class="legend" style="margin-top:9px"><span><i style="background:#188bf6"></i>Spend</span><span><i style="background:#149e60"></i>Conversion value (est.)</span></div>
          </div>
        </div>
        <div class="card"><div class="card-head"><h3>Campaigns</h3></div>
          <div class="table-wrap"><table class="tbl"><thead><tr>
            <th>Campaign</th><th class="num">Spend</th><th class="num">Clicks</th><th class="num">CPC</th><th class="num">Conversions</th><th class="num">Cost / conv</th></tr></thead><tbody>
            ${g.campaigns.map(c => `<tr>
              <td class="cell-main">${UI.esc(c.name)}</td>
              <td class="num">${UI.money(c.spend)}</td><td class="num">${UI.num(c.clicks)}</td>
              <td class="num">$${c.cpc.toFixed(2)}</td><td class="num">${c.conv}</td>
              <td class="num cell-main">$${c.cpa.toFixed(2)}</td></tr>`).join('')}
          </tbody></table></div></div>`;
    } else if (st.tab === 'fbads') {
      const f = R.fbAds;
      body = `
        <div class="card" style="margin-bottom:16px">
          <div class="metric-strip">
            <div class="rpt-metric"><span>Ad spend (mo)</span><b>${UI.money(f.spend)}</b></div>
            <div class="rpt-metric"><span>Impressions</span><b>${Charts.kfmt(f.impressions)}</b><span class="sub">${Charts.kfmt(f.reach)} reach</span></div>
            <div class="rpt-metric"><span>Leads</span><b>${f.leads}</b></div>
            <div class="rpt-metric"><span>Cost / lead</span><b>$${f.cpl.toFixed(2)}</b></div>
            <div class="rpt-metric"><span>CTR</span><b>${f.ctr}%</b></div>
          </div>
          <div class="card-body">
            ${Charts.line({ labels: f.series.labels, series: [
              { color: '#1877f2', values: f.series.spend },
              { color: '#e0538f', values: f.series.leads.map(v => v * 17) }
            ], prefix: '$' })}
            <div class="legend" style="margin-top:9px"><span><i style="background:#1877f2"></i>Spend</span><span><i style="background:#e0538f"></i>Lead value (est.)</span></div>
          </div>
        </div>
        <div class="card"><div class="card-head"><h3>Campaigns</h3></div>
          <div class="table-wrap"><table class="tbl"><thead><tr>
            <th>Campaign</th><th class="num">Spend</th><th class="num">Leads</th><th class="num">Cost / lead</th><th class="num">CTR</th></tr></thead><tbody>
            ${f.campaigns.map(c => `<tr>
              <td class="cell-main">${UI.esc(c.name)}</td>
              <td class="num">${UI.money(c.spend)}</td><td class="num">${c.leads}</td>
              <td class="num">$${c.cpl.toFixed(2)}</td><td class="num">${c.ctr}%</td></tr>`).join('')}
          </tbody></table></div></div>`;
    } else if (st.tab === 'attribution') {
      const rows = R.attribution;
      const maxRev = Math.max.apply(null, rows.map(r => r.revenue));
      const totRev = rows.reduce((a, r) => a + r.revenue, 0);
      const totLeads = rows.reduce((a, r) => a + r.leads, 0);
      body = `
        <div class="kpi-row">
          <div class="kpi"><span class="k-label">Attributed revenue</span><span class="k-value">${UI.money(totRev)}</span></div>
          <div class="kpi"><span class="k-label">Total leads</span><span class="k-value">${UI.num(totLeads)}</span></div>
          <div class="kpi"><span class="k-label">Best ROI source</span><span class="k-value" style="font-size:17px">Referrals</span><span class="k-delta up">${UI.icon('arrowUp')} $518 per lead</span></div>
        </div>
        <div class="card"><div class="card-head"><h3>Revenue by source</h3><span class="hint">last-touch attribution</span></div>
          <div class="table-wrap"><table class="tbl"><thead><tr>
            <th>Source</th><th class="num">Leads</th><th class="num">Deals won</th><th class="num">Revenue</th><th style="width:34%">Share</th></tr></thead><tbody>
            ${rows.map(r => `<tr>
              <td class="cell-main">${UI.esc(r.source)}</td>
              <td class="num">${r.leads}</td><td class="num">${r.deals}</td>
              <td class="num cell-main">${UI.money(r.revenue)}</td>
              <td><span class="src-bar" style="display:block"><i style="width:${Math.round(r.revenue / maxRev * 100)}%"></i></span></td></tr>`).join('')}
          </tbody></table></div></div>`;
    } else if (st.tab === 'calls') {
      const c = R.calls;
      body = `
        <div class="dash-grid">
          <div class="card span-4">
            <div class="card-head"><h3>Call outcomes (30d)</h3></div>
            <div class="card-body">
              ${Charts.donut({ segments: [
                { label: 'Answered', value: c.answered, color: '#149e60' },
                { label: 'Missed', value: c.missed, color: '#e5484d' }
              ], title: c.total, sub: 'total calls' })}
              <div class="legend" style="justify-content:center;margin-top:12px">
                <span><i style="background:#149e60"></i>Answered ${c.answered}</span>
                <span><i style="background:#e5484d"></i>Missed ${c.missed}</span>
              </div>
              <p style="font-size:12.5px;color:var(--mut);margin-top:12px;text-align:center">Every missed call got an automatic text-back within 30 seconds.</p>
            </div>
          </div>
          <div class="card span-8">
            <div class="metric-strip">
              <div class="rpt-metric"><span>Answer rate</span><b>${Math.round(c.answered / c.total * 100)}%</b></div>
              <div class="rpt-metric"><span>Avg. duration</span><b>${c.avgDuration}</b></div>
              <div class="rpt-metric"><span>First-time callers</span><b>${c.firstTime}</b></div>
            </div>
            <div class="card-head"><h3>Recent calls</h3></div>
            <div class="table-wrap"><table class="tbl"><thead><tr>
              <th>Caller</th><th>Direction</th><th>Duration</th><th>When</th><th>Outcome</th></tr></thead><tbody>
              ${c.list.map(x => `<tr>
                <td class="cell-main">${UI.esc(x.name)}</td>
                <td class="cell-sub">${x.dir === 'in' ? 'Inbound' : 'Outbound'}</td>
                <td class="cell-sub">${x.duration}</td>
                <td class="cell-sub">${UI.fmtDateTime(x.at)}</td>
                <td>${UI.statusChip(x.status)}</td></tr>`).join('')}
            </tbody></table></div>
          </div>
        </div>`;
    } else if (st.tab === 'appts') {
      const a = R.appts;
      body = `
        <div class="kpi-row">
          <div class="kpi"><span class="k-label">Booked (30d)</span><span class="k-value">${a.booked}</span></div>
          <div class="kpi"><span class="k-label">Show rate</span><span class="k-value">${a.showRate}%</span><span class="k-delta up">${UI.icon('arrowUp')} was 58% before reminders</span></div>
          <div class="kpi"><span class="k-label">No-shows</span><span class="k-value">${a.noShow}</span><span class="k-delta down">${UI.icon('arrowDown')} recovery workflow re-books 61%</span></div>
          <div class="kpi"><span class="k-label">Cancelled</span><span class="k-value">${a.cancelled}</span></div>
        </div>
        <div class="card"><div class="card-head"><h3>By calendar</h3></div>
          <div class="table-wrap"><table class="tbl"><thead><tr>
            <th>Calendar</th><th class="num">Booked</th><th class="num">Showed</th><th class="num">No-show</th><th class="num">Show rate</th></tr></thead><tbody>
            ${a.byCalendar.map(r => `<tr>
              <td class="cell-main">${UI.esc(r.calendar)}</td>
              <td class="num">${r.booked}</td><td class="num">${r.showed}</td><td class="num">${r.noShow}</td>
              <td class="num cell-main">${Math.round(r.showed / r.booked * 100)}%</td></tr>`).join('')}
          </tbody></table></div></div>`;
    } else {
      body = `
        <div class="card"><div class="card-head"><h3>Team leaderboard (30d)</h3><span class="hint">activity + results per teammate</span></div>
          <div class="table-wrap"><table class="tbl"><thead><tr>
            <th>Teammate</th><th class="num">Calls</th><th class="num">SMS</th><th class="num">Emails</th><th class="num">Appointments</th><th class="num">Deals won</th><th class="num">Revenue</th></tr></thead><tbody>
            ${R.agents.map((u, i) => `<tr>
              <td><div class="row-flex">${UI.avatar(u.user, 'sm')}<span class="cell-main">${UI.esc(u.user)}</span>${i === 0 ? '<span class="chip chip-orange">Top activity</span>' : ''}${i === 1 ? '<span class="chip chip-green">Top revenue</span>' : ''}</div></td>
              <td class="num">${u.calls}</td><td class="num">${u.sms}</td><td class="num">${u.emails}</td>
              <td class="num">${u.appts}</td><td class="num">${u.won}</td>
              <td class="num cell-main">${UI.money(u.revenue)}</td></tr>`).join('')}
          </tbody></table></div></div>`;
    }

    el.innerHTML = `
      <div class="view-head">
        <div><h1>Reporting</h1><div class="sub">Ads, attribution, calls and team performance — one source of truth</div></div>
        <div class="view-actions"><button class="btn btn-outline" id="rpt-export">${UI.icon('download')} Export PDF</button></div>
      </div>
      <div class="tabs" id="rpt-tabs">
        ${Object.keys(TABS).map(k => `<button class="tab ${st.tab === k ? 'on' : ''}" data-tab="${k}">${TABS[k]}</button>`).join('')}
      </div>
      ${body}`;

    el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab; self.render(el); }));
    el.querySelector('#rpt-export').addEventListener('click', () => UI.toast('Branded PDF report generated — perfect for monthly client emails', 'info'));
  }
};

/* =================== APP MARKETPLACE =================== */
Views.marketplace = {
  title: 'App Marketplace',
  state: { cat: 'All' },
  render(el) {
    const st = this.state;
    const self = this;
    const cats = ['All'].concat(Array.from(new Set(DB.apps.map(a => a.cat))));
    const apps = st.cat === 'All' ? DB.apps : DB.apps.filter(a => a.cat === st.cat);

    el.innerHTML = `
      <div class="view-head">
        <div><h1>App Marketplace</h1><div class="sub">Extend the platform — accounting, e-commerce, AI and more</div></div>
      </div>
      <div class="tabs">
        ${cats.map(c => `<button class="tab ${st.cat === c ? 'on' : ''}" data-cat="${UI.esc(c)}">${UI.esc(c)}</button>`).join('')}
      </div>
      <div class="app-grid">
        ${apps.map((a, i) => `
          <div class="app-card">
            <span class="app-logo" style="background:${a.color}">${a.initial}</span>
            <div><b>${UI.esc(a.name)}</b><div class="ac-cat">${UI.esc(a.cat)}</div></div>
            <p>${UI.esc(a.desc)}</p>
            <div class="ac-foot">
              ${a.installed
                ? `<span class="chip chip-green">${UI.icon('check')} Installed</span>`
                : `<button class="btn btn-primary btn-sm" data-install="${DB.apps.indexOf(a)}">Install</button>`}
              <span>${a.installs} installs</span>
            </div>
          </div>`).join('')}
      </div>`;

    el.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { st.cat = b.dataset.cat; self.render(el); }));
    el.querySelectorAll('[data-install]').forEach(b => b.addEventListener('click', () => {
      const a = DB.apps[parseInt(b.dataset.install, 10)];
      a.installed = true;
      UI.toast(a.name + ' installed ✔');
      self.render(el);
    }));
  }
};

/* =================== SETTINGS =================== */
Views.settings = {
  title: 'Settings',
  state: { tab: 'business' },
  render(el) {
    const st = this.state;
    const self = this;
    const TABS = [
      { id: 'business', name: 'Business Profile', icon: 'home' },
      { id: 'team', name: 'My Staff', icon: 'users' },
      { id: 'tags', name: 'Tags', icon: 'tag' },
      { id: 'fields', name: 'Custom Fields', icon: 'edit' },
      { id: 'integrations', name: 'Integrations', icon: 'link' },
      { id: 'billing', name: 'Billing', icon: 'card' }
    ];

    let body = '';
    if (st.tab === 'business') {
      body = `<div class="card"><div class="card-head"><h3>Business Profile</h3></div><div class="card-body" style="max-width:560px">
        <div class="field"><label>Business name</label><input class="input" id="bp-name" value="${UI.esc(DB.activeLocation.name)}"></div>
        <div class="form-row">
          <div class="field"><label>Phone</label><input class="input" value="(512) 555-0100"></div>
          <div class="field"><label>Email</label><input class="input" value="hello@radiancedental.com"></div>
        </div>
        <div class="field"><label>Address</label><input class="input" value="2400 S Congress Ave, Austin, TX 78704"></div>
        <div class="form-row">
          <div class="field"><label>Timezone</label><select class="input"><option>America/Chicago (CDT)</option></select></div>
          <div class="field"><label>Industry</label><select class="input"><option>Dental & Med Spa</option></select></div>
        </div>
        <button class="btn btn-primary" id="bp-save">Save changes</button>
      </div></div>`;
    } else if (st.tab === 'team') {
      body = `<div class="card"><div class="card-head"><h3>My Staff</h3>
        <div class="spread"><button class="btn btn-primary btn-sm" id="tm-add">${UI.icon('userPlus')} Invite teammate</button></div></div>
        <div class="table-wrap"><table class="tbl"><thead><tr>
          <th>Name</th><th>Role</th><th>Status</th><th></th></tr></thead><tbody>
          ${DB.users.map(u => `<tr>
            <td><div class="row-flex">${UI.avatar(u.name, 'sm')}<span class="cell-main">${UI.esc(u.name)}</span></div></td>
            <td class="cell-sub">${UI.esc(u.role)}</td>
            <td><span class="chip chip-green">Active</span></td>
            <td style="text-align:right"><button class="btn btn-outline btn-sm" data-perm="${UI.esc(u.name)}">Permissions</button></td></tr>`).join('')}
        </tbody></table></div></div>`;
    } else if (st.tab === 'tags') {
      const tags = {};
      DB.contacts.forEach(c => c.tags.forEach(t => { tags[t] = (tags[t] || 0) + 1; }));
      body = `<div class="card"><div class="card-head"><h3>Tags</h3><span class="hint">tags power smart lists & workflow triggers</span></div>
        <div class="card-body" style="display:flex;gap:8px;flex-wrap:wrap">
          ${Object.keys(tags).sort().map(t => `<span style="display:inline-flex;align-items:center;gap:6px">${UI.tagChip(t)}<span style="font-size:11px;color:var(--faint)">×${tags[t]}</span></span>`).join('')}
        </div></div>`;
    } else if (st.tab === 'fields') {
      const fields = [
        { name: 'Treatment Interest', type: 'Dropdown', used: 'Forms, workflows' },
        { name: 'Insurance Provider', type: 'Text', used: 'Intake form' },
        { name: 'Preferred Provider', type: 'Dropdown', used: 'Booking' },
        { name: 'Referral Source Detail', type: 'Text', used: 'Attribution' },
        { name: 'Consultation Notes', type: 'Long text', used: 'Contact record' }
      ];
      body = `<div class="card"><div class="card-head"><h3>Custom Fields</h3>
        <div class="spread"><button class="btn btn-primary btn-sm" id="cf-add">${UI.icon('plus')} New field</button></div></div>
        <div class="table-wrap"><table class="tbl"><thead><tr><th>Field</th><th>Type</th><th>Used in</th></tr></thead><tbody>
          ${fields.map(f => `<tr><td class="cell-main">${f.name}</td><td class="cell-sub">${f.type}</td><td class="cell-sub">${f.used}</td></tr>`).join('')}
        </tbody></table></div></div>`;
    } else if (st.tab === 'integrations') {
      const ints = [
        { name: 'Google Business Profile', desc: 'Reviews, messages & call tracking', on: true, color: '#34a853', ic: 'map' },
        { name: 'Facebook & Instagram', desc: 'Lead forms, DMs, comments', on: true, color: '#1877f2', ic: 'fb' },
        { name: 'Stripe', desc: 'Payments, invoices, subscriptions', on: true, color: '#635bff', ic: 'card' },
        { name: 'Twilio (rebilled)', desc: 'SMS & voice — (512) 555-0100', on: true, color: '#f22f46', ic: 'phone' },
        { name: 'WhatsApp Business', desc: 'Two-way WhatsApp messaging', on: false, color: '#25d366', ic: 'wa' },
        { name: 'QuickBooks', desc: 'Accounting sync', on: true, color: '#2ca01c', ic: 'refresh' }
      ];
      body = `<div class="int-grid">
        ${ints.map(x => `
          <div class="int-card">
            <div class="row-flex">
              <span class="lp-ic" style="width:36px;height:36px;border-radius:9px;display:grid;place-items:center;background:${x.color}1a;color:${x.color}">${UI.icon(x.ic)}</span>
              <b>${x.name}</b>
            </div>
            <p>${x.desc}</p>
            ${x.on
              ? `<span class="lp-done">${UI.icon('checkCircle')} Connected</span>`
              : `<button class="btn btn-primary btn-sm" data-int="${x.name}">Connect</button>`}
          </div>`).join('')}
      </div>`;
    } else {
      body = `<div class="card"><div class="card-head"><h3>Billing</h3></div><div class="card-body" style="max-width:560px">
        <div style="border:1px solid var(--line);border-radius:10px;padding:18px;margin-bottom:16px;background:linear-gradient(120deg,#f4faff,#fff)">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            <b style="font-size:16px">Growth Plan</b><span class="chip chip-green">Active</span>
          </div>
          <p style="color:var(--mut);font-size:13px;margin-bottom:12px">Unlimited contacts · unlimited funnels · every feature in this demo — managed end-to-end by ${UI.esc(DB.agency.name)} ${UI.esc(DB.agency.tagline)}.</p>
          <div style="display:flex;align-items:baseline;gap:6px"><b style="font-size:26px">$297</b><span style="color:var(--mut)">/ month, all-inclusive</span></div>
        </div>
        <div class="d-row"><span class="d-k" style="width:140px">Next invoice</span><span class="d-v">${UI.fmtDate(new Date(Date.now() + 12 * 86400000))}</span></div>
        <div class="d-row"><span class="d-k" style="width:140px">Payment method</span><span class="d-v">Visa •• 4242</span></div>
        <div class="d-row"><span class="d-k" style="width:140px">SMS / email credits</span><span class="d-v">$42.18 used this month (rebilled at cost)</span></div>
      </div></div>`;
    }

    el.innerHTML = `
      <div class="view-head">
        <div><h1>Settings</h1><div class="sub">Everything configurable — your agency handles it all for you</div></div>
      </div>
      <div class="set-layout">
        <nav class="set-nav" id="set-nav">
          ${TABS.map(t => `<button class="${st.tab === t.id ? 'on' : ''}" data-tab="${t.id}">${UI.icon(t.icon)} ${t.name}</button>`).join('')}
        </nav>
        <div id="set-panel">${body}</div>
      </div>`;

    el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab; self.render(el); }));
    const save = el.querySelector('#bp-save');
    if (save) save.addEventListener('click', () => UI.toast('Business profile saved ✔'));
    const tmAdd = el.querySelector('#tm-add');
    if (tmAdd) tmAdd.addEventListener('click', () => UI.toast('Invite sent — teammate gets their own login & permissions', 'info'));
    const cfAdd = el.querySelector('#cf-add');
    if (cfAdd) cfAdd.addEventListener('click', () => UI.toast('Field builder — text, dropdowns, dates, files & more', 'info'));
    el.querySelectorAll('[data-perm]').forEach(b => b.addEventListener('click', () => UI.toast('Granular permissions per teammate — demo shows full access', 'info')));
    el.querySelectorAll('[data-int]').forEach(b => b.addEventListener('click', () => UI.toast(b.dataset.int + ' OAuth flow would open here', 'info')));
  }
};
