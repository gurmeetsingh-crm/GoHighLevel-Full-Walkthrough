/* ============================================================
   Views: Marketing, Automation, Sites, Memberships
   ============================================================ */
window.Views = window.Views || {};

/* =================== MARKETING =================== */
Views.marketing = {
  title: 'Marketing',
  state: { tab: 'social' },
  render(el) {
    const st = this.state;
    const self = this;
    const TABS = { social: 'Social Planner', email: 'Email Campaigns', templates: 'Templates' };

    let body = '';
    if (st.tab === 'social') {
      // week strip: -3..+3 relative to today
      const days = [];
      for (let off = -3; off <= 3; off++) {
        const d = new Date(); d.setDate(d.getDate() + off);
        days.push({ off, d });
      }
      const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      body = `
        <div class="card">
          <div class="card-head"><h3>This week</h3><span class="hint">Facebook · Instagram · Google Business Profile</span>
            <div class="spread"><button class="btn btn-primary btn-sm" id="sp-new">${UI.icon('plus')} Schedule post</button></div>
          </div>
          <div class="social-week">
            ${days.map(({ off, d }) => {
              const posts = DB.socialPosts.filter(p => p.dayOffset === off);
              return `<div class="sw-col ${off === 0 ? 'today' : ''}">
                <div class="sw-head"><b>${d.getDate()}</b> ${DOW[d.getDay()]}${off === 0 ? ' · today' : ''}</div>
                ${posts.map(p => `
                  <div class="post">
                    <div class="p-plat">
                      ${p.platforms.map(pl => `<span class="plat ${pl}">${UI.icon(pl === 'gmb' ? 'map' : pl)}</span>`).join('')}
                      <time>${p.time}</time>
                    </div>
                    <p>${UI.esc(p.text)}</p>
                    <div class="p-status">${UI.statusChip(p.status)}</div>
                  </div>`).join('')}
              </div>`;
            }).join('')}
          </div>
        </div>`;
    } else if (st.tab === 'email') {
      const sent = DB.emailCampaigns.filter(c => c.status === 'sent');
      const avgOpen = Math.round(sent.reduce((a, c) => a + c.opened / c.delivered, 0) / sent.length * 100);
      const avgClick = Math.round(sent.reduce((a, c) => a + c.clicked / c.delivered, 0) / sent.length * 100);
      body = `
        <div class="kpi-row">
          <div class="kpi"><span class="k-label">Campaigns sent (90d)</span><span class="k-value">${sent.length}</span></div>
          <div class="kpi"><span class="k-label">Avg. open rate</span><span class="k-value">${avgOpen}%</span><span class="k-delta up">${UI.icon('arrowUp')} industry avg is 21%</span></div>
          <div class="kpi"><span class="k-label">Avg. click rate</span><span class="k-value">${avgClick}%</span><span class="k-delta up">${UI.icon('arrowUp')} 2.4× industry avg</span></div>
          <div class="kpi"><span class="k-label">Total delivered</span><span class="k-value">${UI.num(sent.reduce((a, c) => a + c.delivered, 0))}</span></div>
        </div>
        <div class="card"><div class="table-wrap"><table class="tbl"><thead><tr>
          <th>Campaign</th><th>Status</th><th>Date</th><th class="num">Recipients</th><th class="num">Opened</th><th class="num">Clicked</th><th class="num">Open rate</th></tr></thead><tbody>
          ${DB.emailCampaigns.map(c => `<tr>
            <td class="cell-main">${UI.esc(c.name)}</td>
            <td>${UI.statusChip(c.status)}</td>
            <td class="cell-sub">${c.at ? UI.fmtDate(c.at) : '—'}</td>
            <td class="num">${c.recipients ? UI.num(c.recipients) : '—'}</td>
            <td class="num">${c.opened ? UI.num(c.opened) : '—'}</td>
            <td class="num">${c.clicked ? UI.num(c.clicked) : '—'}</td>
            <td class="num cell-main">${c.delivered ? Math.round(c.opened / c.delivered * 100) + '%' : '—'}</td>
          </tr>`).join('')}
        </tbody></table></div></div>`;
    } else {
      body = `<div class="tmpl-grid">
        ${DB.templates.map(t => `
          <button class="tmpl-card" data-tmpl="${UI.esc(t.name)}" style="text-align:left">
            <div class="tmpl-cover" style="background:linear-gradient(135deg,${t.g[0]},${t.g[1]})">${UI.icon(t.kind === 'Email' ? 'mail' : t.kind === 'SMS' ? 'sms' : 'ig')}</div>
            <div class="tc-body"><b>${UI.esc(t.name)}</b><span>${t.kind} template</span></div>
          </button>`).join('')}
      </div>`;
    }

    el.innerHTML = `
      <div class="view-head">
        <div><h1>Marketing</h1><div class="sub">One calendar for every channel — posts, emails and templates</div></div>
      </div>
      <div class="tabs" id="mk-tabs">
        ${Object.keys(TABS).map(k => `<button class="tab ${st.tab === k ? 'on' : ''}" data-tab="${k}">${TABS[k]}</button>`).join('')}
      </div>
      ${body}`;

    el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab; self.render(el); }));
    const spNew = el.querySelector('#sp-new');
    if (spNew) spNew.addEventListener('click', () => {
      UI.modal(`
        <div class="modal-head"><h3>Schedule post</h3><button class="btn-icon x" data-close aria-label="Close">${UI.icon('x')}</button></div>
        <div class="modal-body">
          <div class="field"><label>Platforms</label>
            <div style="display:flex;gap:8px">
              <label style="display:flex;gap:6px;align-items:center"><input type="checkbox" class="cbx sp-pl" value="fb" checked> Facebook</label>
              <label style="display:flex;gap:6px;align-items:center"><input type="checkbox" class="cbx sp-pl" value="ig" checked> Instagram</label>
              <label style="display:flex;gap:6px;align-items:center"><input type="checkbox" class="cbx sp-pl" value="gmb"> GMB</label>
            </div></div>
          <div class="field"><label>Caption</label><textarea class="input" id="sp-text" rows="3" placeholder="Write once, publish everywhere…"></textarea></div>
          <div class="form-row">
            <div class="field"><label>Day</label>
              <select class="input" id="sp-day"><option value="1">Tomorrow</option><option value="2">In 2 days</option><option value="3">In 3 days</option></select></div>
            <div class="field"><label>Time</label>
              <select class="input" id="sp-time"><option>9:00 AM</option><option selected>12:30 PM</option><option>6:00 PM</option></select></div>
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" data-close>Cancel</button>
          <button class="btn btn-primary" id="sp-save">Schedule</button>
        </div>`);
      document.getElementById('sp-save').addEventListener('click', () => {
        const platforms = Array.from(document.querySelectorAll('.sp-pl:checked')).map(x => x.value);
        DB.socialPosts.push({
          dayOffset: parseInt(document.getElementById('sp-day').value, 10),
          time: document.getElementById('sp-time').value,
          platforms: platforms.length ? platforms : ['fb'],
          text: document.getElementById('sp-text').value.trim() || 'New scheduled post',
          status: 'scheduled'
        });
        UI.closeModal();
        UI.toast('Post scheduled across ' + platforms.length + ' platform(s) ✔');
        self.render(el);
      });
    });
    el.querySelectorAll('[data-tmpl]').forEach(b => b.addEventListener('click', () =>
      UI.toast('"' + b.dataset.tmpl + '" opened in the drag-and-drop editor', 'info')));
  }
};

/* =================== AUTOMATION =================== */
Views.automation = {
  title: 'Automation',
  state: { open: null },
  render(el) {
    const st = this.state;
    const self = this;

    /* ---- Builder view ---- */
    if (st.open) {
      const wf = DB.workflows.find(w => w.id === st.open);
      const ICON_BG = {
        sms: ['var(--green-bg)', 'var(--green-ink)'], mail: ['var(--blue-t)', 'var(--blue-d)'],
        clock: ['#eef2f7', '#51617a'], branch: ['var(--purple-bg)', 'var(--purple-ink)'],
        tag: ['var(--orange-bg)', 'var(--orange-ink)'], bell: ['var(--pink-bg)', 'var(--pink-ink)'],
        target: ['var(--teal-bg)', 'var(--teal-ink)'], star: ['var(--orange-bg)', 'var(--orange-ink)']
      };
      el.classList.add('no-pad');
      el.innerHTML = `
        <div class="wf-builder">
          <div class="wf-topbar">
            <button class="btn btn-ghost btn-sm" id="wf-back">${UI.icon('arrowLeft')} All workflows</button>
            <h2>${UI.esc(wf.name)}</h2>
            <span class="chip ${wf.active ? 'chip-green' : 'chip-gray'}">${wf.active ? 'Published' : 'Paused'}</span>
            <div style="margin-left:auto;display:flex;align-items:center;gap:14px">
              <span style="font-size:12.5px;color:var(--mut)">${UI.num(wf.enrolled)} enrolled · ${UI.num(wf.running)} active now</span>
              <label class="switch" title="Publish / pause"><input type="checkbox" id="wf-pub" ${wf.active ? 'checked' : ''}><i></i></label>
            </div>
          </div>
          <div class="wf-canvas" id="wf-canvas">
            <div class="wf-node trigger">
              <span class="wn-ic" style="background:var(--blue-t);color:var(--blue-d)">${UI.icon('zap')}</span>
              <div><b>Trigger: ${UI.esc(wf.trigger.label)}</b><span>${UI.esc(wf.trigger.sub)}</span></div>
            </div>
            ${wf.steps.map((s, i) => {
              const bg = ICON_BG[s.icon] || ICON_BG.clock;
              return `
                <div class="wf-link"><i></i><button class="wf-add" data-add="${i}" title="Insert step">${UI.icon('plus')}</button><i></i></div>
                <div class="wf-node">
                  <span class="wn-ic" style="background:${bg[0]};color:${bg[1]}">${UI.icon(s.icon)}</span>
                  <div style="flex:1"><b>${UI.esc(s.label)}</b><span>${UI.esc(s.sub)}</span></div>
                  <span style="font-size:11px;color:var(--faint)">#${i + 1}</span>
                </div>`;
            }).join('')}
            <div class="wf-link"><i></i><button class="wf-add" data-add="${wf.steps.length}" title="Add step">${UI.icon('plus')}</button><i></i></div>
            <div class="wf-node" style="opacity:.65">
              <span class="wn-ic" style="background:var(--green-bg);color:var(--green-ink)">${UI.icon('checkCircle')}</span>
              <div><b>End of workflow</b><span>Goal reached — contact exits</span></div>
            </div>
          </div>
        </div>`;

      el.querySelector('#wf-back').addEventListener('click', () => { st.open = null; self.render(el); });
      el.querySelector('#wf-pub').addEventListener('change', e => {
        wf.active = e.target.checked;
        UI.toast(wf.name + (wf.active ? ' published — running live ⚡' : ' paused'), wf.active ? 'ok' : 'info');
        self.render(el);
      });
      el.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
        const idx = parseInt(b.dataset.add, 10);
        const ACTIONS = [
          { icon: 'sms', label: 'Send SMS', sub: 'Text the contact' },
          { icon: 'mail', label: 'Send Email', sub: 'From a template' },
          { icon: 'clock', label: 'Wait', sub: 'Delay or wait-until' },
          { icon: 'branch', label: 'If / Else', sub: 'Split on any condition' },
          { icon: 'tag', label: 'Add Tag', sub: 'Segment the contact' },
          { icon: 'bell', label: 'Notify Team', sub: 'Push, SMS or email' },
          { icon: 'target', label: 'Create Opportunity', sub: 'Drop into a pipeline' },
          { icon: 'star', label: 'Review Request', sub: 'Send review invite' }
        ];
        UI.modal(`
          <div class="modal-head"><h3>Add an action</h3><button class="btn-icon x" data-close aria-label="Close">${UI.icon('x')}</button></div>
          <div class="modal-body"><div class="act-pick">
            ${ACTIONS.map((a, i) => {
              const bg = { sms: ['var(--green-bg)', 'var(--green-ink)'], mail: ['var(--blue-t)', 'var(--blue-d)'], clock: ['#eef2f7', '#51617a'], branch: ['var(--purple-bg)', 'var(--purple-ink)'], tag: ['var(--orange-bg)', 'var(--orange-ink)'], bell: ['var(--pink-bg)', 'var(--pink-ink)'], target: ['var(--teal-bg)', 'var(--teal-ink)'], star: ['var(--orange-bg)', 'var(--orange-ink)'] }[a.icon];
              return `<button class="act-opt" data-act="${i}">
                <span class="wn-ic" style="background:${bg[0]};color:${bg[1]}">${UI.icon(a.icon)}</span>
                <span><b>${a.label}</b><span>${a.sub}</span></span>
              </button>`;
            }).join('')}
          </div></div>`);
        document.querySelectorAll('[data-act]').forEach(ob => ob.addEventListener('click', () => {
          const a = ACTIONS[parseInt(ob.dataset.act, 10)];
          wf.steps.splice(idx, 0, { icon: a.icon, label: a.label, sub: a.sub + ' (configure)' });
          UI.closeModal();
          UI.toast('"' + a.label + '" step added ✔');
          self.render(el);
        }));
      }));
      return;
    }

    /* ---- List view ---- */
    const active = DB.workflows.filter(w => w.active).length;
    const totalEnrolled = DB.workflows.reduce((a, w) => a + w.enrolled, 0);
    el.innerHTML = `
      <div class="view-head">
        <div><h1>Automation</h1><div class="sub">${active} live workflows quietly doing the work of two full-time staff</div></div>
        <div class="view-actions"><button class="btn btn-primary" id="wf-new">${UI.icon('plus')} Create workflow</button></div>
      </div>
      <div class="kpi-row">
        <div class="kpi"><span class="k-label">Live workflows</span><span class="k-value">${active}</span></div>
        <div class="kpi"><span class="k-label">Total enrollments</span><span class="k-value">${UI.num(totalEnrolled)}</span><span class="k-delta up">${UI.icon('arrowUp')} all time</span></div>
        <div class="kpi"><span class="k-label">Active right now</span><span class="k-value">${UI.num(DB.workflows.reduce((a, w) => a + w.running, 0))}</span><span class="k-delta">contacts mid-journey</span></div>
        <div class="kpi"><span class="k-label">Est. hours saved / mo</span><span class="k-value">126</span><span class="k-delta up">${UI.icon('arrowUp')} vs manual follow-up</span></div>
      </div>
      <div class="card" id="wf-list">
        ${DB.workflows.map(w => `
          <div class="wf-row">
            <label class="switch" title="Publish / pause"><input type="checkbox" data-wf-toggle="${w.id}" ${w.active ? 'checked' : ''}><i></i></label>
            <div style="flex:1;min-width:0">
              <div class="wf-name" data-wf-open="${w.id}">${UI.esc(w.name)}</div>
              <div class="wf-sub">Trigger: ${UI.esc(w.trigger.label)} · ${w.steps.length} steps</div>
            </div>
            <div class="wf-stats">
              <span><b>${UI.num(w.enrolled)}</b>enrolled</span>
              <span><b>${UI.num(w.running)}</b>active</span>
              <span><b>${UI.num(w.completed)}</b>finished</span>
              <button class="btn btn-outline btn-sm" data-wf-open="${w.id}">Open builder</button>
            </div>
          </div>`).join('')}
      </div>`;

    el.querySelector('#wf-new').addEventListener('click', () => UI.toast('Workflow wizard — start from 40+ proven recipes', 'info'));
    el.querySelectorAll('[data-wf-open]').forEach(b => b.addEventListener('click', () => { st.open = b.dataset.wfOpen; self.render(el); }));
    el.querySelectorAll('[data-wf-toggle]').forEach(sw => sw.addEventListener('change', () => {
      const w = DB.workflows.find(x => x.id === sw.dataset.wfToggle);
      w.active = sw.checked;
      UI.toast(w.name + (w.active ? ' published ⚡' : ' paused'), w.active ? 'ok' : 'info');
    }));
  }
};

/* =================== SITES =================== */
Views.sites = {
  title: 'Sites',
  state: { tab: 'funnels', open: null },
  render(el) {
    const st = this.state;
    const self = this;
    const TABS = { funnels: 'Funnels', websites: 'Websites', forms: 'Forms', surveys: 'Surveys' };

    /* funnel detail */
    if (st.tab === 'funnels' && st.open) {
      const f = DB.funnels.find(x => x.id === st.open);
      const first = f.steps[0];
      const last = f.steps[f.steps.length - 1];
      const overall = first.views ? Math.round(last.optins / first.views * 1000) / 10 : 0;
      el.innerHTML = `
        <div class="view-head">
          <button class="btn btn-ghost" id="fn-back">${UI.icon('arrowLeft')} Funnels</button>
          <div><h1>${UI.esc(f.name)}</h1><div class="sub">${f.published ? 'Live' : 'Draft'} · updated ${UI.fmtDate(f.updated)} · overall conversion <b>${overall}%</b></div></div>
          <div class="view-actions">
            <button class="btn btn-outline" id="fn-preview">${UI.icon('eye')} Preview</button>
            <button class="btn btn-primary" id="fn-edit">${UI.icon('edit')} Edit in builder</button>
          </div>
        </div>
        <div class="kpi-row">
          <div class="kpi"><span class="k-label">Page views</span><span class="k-value">${UI.num(first.views)}</span></div>
          <div class="kpi"><span class="k-label">Opt-ins</span><span class="k-value">${UI.num(first.optins)}</span><span class="k-delta up">${UI.icon('arrowUp')} ${Math.round(first.optins / (first.views || 1) * 100)}% opt-in rate</span></div>
          <div class="kpi"><span class="k-label">Completed funnel</span><span class="k-value">${UI.num(last.optins)}</span></div>
          <div class="kpi"><span class="k-label">Est. revenue</span><span class="k-value">${UI.money(last.optins * 420)}</span><span class="k-delta up">${UI.icon('arrowUp')} attributed</span></div>
        </div>
        <div class="card">
          <div class="card-head"><h3>Step-by-step conversion</h3></div>
          ${f.steps.map((s, i) => {
            const rate = i === 0 ? 100 : Math.round(s.views / (f.steps[i - 1].optins || 1) * 100);
            const conv = s.views ? Math.round(s.optins / s.views * 100) : 0;
            return `<div class="fn-step">
              <span class="fn-idx">${i + 1}</span>
              <div style="flex:1">
                <div class="fs-name">${UI.esc(s.name)}</div>
                <div class="fs-url">/${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</div>
                <div class="convbar"><i style="width:${conv}%"></i></div>
              </div>
              <div class="fs-stats">
                <span><b>${UI.num(s.views)}</b>views</span>
                <span><b>${UI.num(s.optins)}</b>next step</span>
                <span><b>${conv}%</b>converts</span>
                ${i > 0 ? `<span><b>${rate}%</b>carried over</span>` : ''}
              </div>
            </div>`;
          }).join('')}
        </div>`;
      el.querySelector('#fn-back').addEventListener('click', () => { st.open = null; self.render(el); });
      el.querySelector('#fn-preview').addEventListener('click', () => UI.toast('Opening live preview in new tab…', 'info'));
      el.querySelector('#fn-edit').addEventListener('click', () => UI.toast('Drag-and-drop page builder — every element editable', 'info'));
      return;
    }

    let body = '';
    if (st.tab === 'funnels') {
      body = `<div class="card"><div class="table-wrap"><table class="tbl"><thead><tr>
        <th>Funnel</th><th>Steps</th><th class="num">Views</th><th class="num">Opt-ins</th><th class="num">Conversion</th><th>Status</th><th></th></tr></thead><tbody>
        ${DB.funnels.map(f => {
          const first = f.steps[0], last = f.steps[f.steps.length - 1];
          const conv = first.views ? Math.round(last.optins / first.views * 1000) / 10 : 0;
          return `<tr class="clickable" data-fn="${f.id}">
            <td class="cell-main">${UI.esc(f.name)}</td>
            <td class="cell-sub">${f.steps.length}</td>
            <td class="num">${UI.num(first.views)}</td>
            <td class="num">${UI.num(first.optins)}</td>
            <td class="num cell-main">${conv}%</td>
            <td>${UI.statusChip(f.published ? 'published' : 'draft')}</td>
            <td style="text-align:right"><button class="btn btn-outline btn-sm" data-fn="${f.id}">Stats</button></td>
          </tr>`;
        }).join('')}
      </tbody></table></div></div>`;
    } else if (st.tab === 'websites') {
      body = `<div class="grid cols-2">
        ${DB.websites.map(w => `
          <div class="card"><div class="card-body" style="display:flex;gap:14px;align-items:center">
            <span class="lp-ic" style="background:var(--blue-t);color:var(--blue-d);width:44px;height:44px;border-radius:11px;display:grid;place-items:center">${UI.icon('globe')}</span>
            <div style="flex:1">
              <b style="font-size:14px">${UI.esc(w.name)}</b>
              <div style="font-size:12.5px;color:var(--mut)">${w.pages} pages · ${UI.num(w.visits30)} visits (30d) · updated ${UI.fmtDate(w.updated)}</div>
            </div>
            ${UI.statusChip(w.published ? 'published' : 'draft')}
          </div></div>`).join('')}
      </div>`;
    } else if (st.tab === 'forms') {
      body = `<div class="card"><div class="table-wrap"><table class="tbl"><thead><tr>
        <th>Form</th><th class="num">Submissions</th><th class="num">Conversion</th><th>Last updated</th><th></th></tr></thead><tbody>
        ${DB.forms.map(f => `<tr>
          <td class="cell-main">${UI.esc(f.name)}</td>
          <td class="num">${UI.num(f.submissions)}</td>
          <td class="num">${f.conv}%</td>
          <td class="cell-sub">${UI.fmtDate(f.updated)}</td>
          <td style="text-align:right"><button class="btn btn-outline btn-sm" data-form="${UI.esc(f.name)}">Open builder</button></td>
        </tr>`).join('')}
      </tbody></table></div></div>`;
    } else {
      body = `<div class="grid cols-2">
        ${DB.surveys.map(s => `
          <div class="card"><div class="card-body" style="display:flex;gap:14px;align-items:center">
            <span style="width:44px;height:44px;border-radius:11px;background:var(--purple-bg);color:var(--purple-ink);display:grid;place-items:center">${UI.icon('file')}</span>
            <div style="flex:1">
              <b style="font-size:14px">${UI.esc(s.name)}</b>
              <div style="font-size:12.5px;color:var(--mut)">${UI.num(s.responses)} responses · ${s.score}</div>
            </div>
            <button class="btn btn-outline btn-sm" data-form="${UI.esc(s.name)}">Results</button>
          </div></div>`).join('')}
      </div>`;
    }

    el.innerHTML = `
      <div class="view-head">
        <div><h1>Sites</h1><div class="sub">Funnels, websites, forms and surveys — built in the same drag-and-drop editor</div></div>
        <div class="view-actions"><button class="btn btn-primary" id="st-new">${UI.icon('plus')} New ${st.tab.slice(0, -1)}</button></div>
      </div>
      <div class="tabs">
        ${Object.keys(TABS).map(k => `<button class="tab ${st.tab === k ? 'on' : ''}" data-tab="${k}">${TABS[k]}</button>`).join('')}
      </div>
      ${body}`;

    el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab; st.open = null; self.render(el); }));
    el.querySelector('#st-new').addEventListener('click', () => UI.toast('Template gallery — 200+ high-converting starting points', 'info'));
    el.querySelectorAll('[data-fn]').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      st.open = b.dataset.fn; self.render(el);
    }));
    el.querySelectorAll('[data-form]').forEach(b => b.addEventListener('click', () => UI.toast('"' + b.dataset.form + '" opened in the builder', 'info')));
  }
};

/* =================== MEMBERSHIPS =================== */
Views.memberships = {
  title: 'Memberships',
  render(el) {
    const totalMembers = DB.courses.reduce((a, c) => a + c.members, 0);
    const totalRev = DB.courses.reduce((a, c) => a + c.revenue, 0);
    el.innerHTML = `
      <div class="view-head">
        <div><h1>Memberships</h1><div class="sub">Courses & member portals — patient education and paid programs in one place</div></div>
        <div class="view-actions"><button class="btn btn-primary" id="ms-new">${UI.icon('plus')} New course</button></div>
      </div>
      <div class="kpi-row">
        <div class="kpi"><span class="k-label">Active members</span><span class="k-value">${UI.num(totalMembers)}</span><span class="k-delta up">${UI.icon('arrowUp')} 9% this month</span></div>
        <div class="kpi"><span class="k-label">Courses</span><span class="k-value">${DB.courses.length}</span></div>
        <div class="kpi"><span class="k-label">Course revenue</span><span class="k-value">${UI.money(totalRev)}</span><span class="k-delta up">${UI.icon('arrowUp')} lifetime</span></div>
        <div class="kpi"><span class="k-label">Avg. completion</span><span class="k-value">${Math.round(DB.courses.reduce((a, c) => a + c.completion, 0) / DB.courses.length)}%</span></div>
      </div>
      <div class="course-grid">
        ${DB.courses.map((c, i) => `
          <button class="course-card" data-course="${i}" style="text-align:left">
            <div class="course-cover" style="background:linear-gradient(135deg,${c.g[0]},${c.g[1]})">${UI.esc(c.title)}</div>
            <div class="cc-body">
              <div class="cc-meta">
                <span><b>${c.members}</b> members</span>
                <span><b>${c.lessons}</b> lessons</span>
                ${c.revenue ? `<span><b>${UI.money(c.revenue)}</b></span>` : '<span class="chip chip-blue">Free</span>'}
              </div>
              <div class="progress" title="${c.completion}% average completion"><i style="width:${c.completion}%"></i></div>
              <div style="font-size:11.5px;color:var(--mut);margin-top:5px">${c.completion}% avg. completion</div>
            </div>
          </button>`).join('')}
      </div>`;
    el.querySelector('#ms-new').addEventListener('click', () => UI.toast('Course builder — drag in videos, PDFs and quizzes', 'info'));
    el.querySelectorAll('[data-course]').forEach(b => b.addEventListener('click', () => {
      const c = DB.courses[parseInt(b.dataset.course, 10)];
      UI.toast('"' + c.title + '" — course editor opens with all ' + c.lessons + ' lessons', 'info');
    }));
  }
};
