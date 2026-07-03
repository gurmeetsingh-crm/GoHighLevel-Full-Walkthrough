/* ============================================================
   Views: Launchpad, Dashboard, Conversations, Calendars
   ============================================================ */
window.Views = window.Views || {};

/* =================== LAUNCHPAD =================== */
Views.launchpad = {
  title: 'Launchpad',
  render(el) {
    const items = DB.launchpad;
    const done = items.filter(i => i.done).length;
    const pct = Math.round(done / items.length * 100);
    const firstName = DB.me.name.split(' ')[0];

    el.innerHTML = `
      <div class="lp-hero" id="lp-hero">
        <div class="lp-copy">
          <h1>Welcome back, ${UI.esc(firstName)} 👋</h1>
          <p>${UI.esc(DB.activeLocation.name)} is nearly fully wired up. Finish the last two connections and every lead, call, message and payment will flow through one system.</p>
        </div>
        <div class="lp-ring">
          ${Charts.ring(pct, { size: 96 })}
          <div class="ring-label"><b>${done} of ${items.length} complete</b><span>Setup progress</span></div>
        </div>
      </div>
      <div class="lp-grid" id="lp-grid">
        ${items.map(it => `
          <div class="lp-card" data-id="${it.id}">
            <span class="lp-ic" style="background:${it.color}1a;color:${it.color}">${UI.icon(it.icon)}</span>
            <div style="flex:1">
              <b>${UI.esc(it.title)}</b>
              <p>${UI.esc(it.desc)}</p>
              ${it.done
                ? `<span class="lp-done">${UI.icon('checkCircle')} Connected</span>`
                : `<button class="btn btn-primary btn-sm" data-connect="${it.id}">Connect</button>`}
            </div>
          </div>`).join('')}
      </div>`;

    el.querySelectorAll('[data-connect]').forEach(b => b.addEventListener('click', () => {
      const it = items.find(x => x.id === b.dataset.connect);
      it.done = true;
      UI.toast(it.title.replace('Connect ', '') + ' connected 🎉');
      this.render(el);
    }));
  }
};

/* =================== DASHBOARD =================== */
Views.dashboard = {
  title: 'Dashboard',
  render(el) {
    const p1 = DB.pipelines[0];
    const opps = DB.opportunities.filter(o => o.pipelineId === 'p1');
    const open = opps.filter(o => o.status === 'open');
    const won = opps.filter(o => o.status === 'won');
    const pipelineValue = open.reduce((a, o) => a + o.value, 0);
    const wonValue = won.reduce((a, o) => a + o.value, 0);
    const convRate = Math.round(won.length / opps.length * 100);
    const rev = DB.revenueByMonth;
    const revNow = rev.values[rev.values.length - 1];
    const revPrev = rev.values[rev.values.length - 2];
    const revDelta = Math.round((revNow - revPrev) / revPrev * 100);

    // stage distribution (open opps, by count & value)
    const stageColors = ['#188bf6', '#7c5cff', '#e58f0d', '#0ea5a5', '#149e60'];
    const stages = p1.stages.map((s, i) => {
      const inStage = opps.filter(o => o.stageId === s.id);
      return { label: s.name, count: inStage.length, value: inStage.reduce((a, o) => a + o.value, 0), color: stageColors[i] };
    });

    // lead sources from opportunities
    const bySource = {};
    opps.forEach(o => {
      bySource[o.source] = bySource[o.source] || { leads: 0, value: 0 };
      bySource[o.source].leads++;
      bySource[o.source].value += o.value;
    });
    const sources = Object.keys(bySource)
      .map(k => ({ name: k, leads: bySource[k].leads, value: bySource[k].value }))
      .sort((a, b) => b.value - a.value);
    const maxSrc = Math.max.apply(null, sources.map(s => s.value));

    const upcoming = DB.appointments
      .filter(a => a.start >= new Date() && a.status !== 'cancelled')
      .sort((a, b) => a.start - b.start).slice(0, 4);

    el.innerHTML = `
      <div class="view-head">
        <div><h1>Dashboard</h1><div class="sub">${UI.esc(DB.activeLocation.name)} · updated just now <span class="live-dot" style="display:inline-block;vertical-align:middle;margin-left:5px"></span></div></div>
        <div class="view-actions">
          <button class="btn btn-outline btn-sm" id="dash-range">Last 30 days ${UI.icon('chevDown')}</button>
        </div>
      </div>

      <div class="kpi-row" id="dash-kpis">
        <div class="kpi">
          <span class="k-label">Open opportunities</span>
          <span class="k-value">${open.length}</span>
          <span class="k-delta up">${UI.icon('arrowUp')} 12% vs prev. period</span>
        </div>
        <div class="kpi">
          <span class="k-label">Pipeline value</span>
          <span class="k-value">${UI.money(pipelineValue)}</span>
          <span class="k-delta up">${UI.icon('arrowUp')} 8% vs prev. period</span>
          ${Charts.spark([31, 38, 35, 44, 47, 52, 58], { color: '#188bf6' })}
        </div>
        <div class="kpi">
          <span class="k-label">Conversion rate</span>
          <span class="k-value">${convRate}%</span>
          <span class="k-delta up">${UI.icon('arrowUp')} 3 pts</span>
        </div>
        <div class="kpi">
          <span class="k-label">Revenue this month</span>
          <span class="k-value">${UI.money(revNow)}</span>
          <span class="k-delta ${revDelta >= 0 ? 'up' : 'down'}">${UI.icon(revDelta >= 0 ? 'arrowUp' : 'arrowDown')} ${Math.abs(revDelta)}% vs last month</span>
          ${Charts.spark(rev.values, { color: '#149e60' })}
        </div>
        <div class="kpi">
          <span class="k-label">Won (all time)</span>
          <span class="k-value">${UI.money(wonValue + 41800)}</span>
          <span class="k-delta up">${UI.icon('arrowUp')} ${won.length + 4} deals closed</span>
        </div>
      </div>

      <div class="dash-grid">
        <div class="card span-8" id="dash-revenue">
          <div class="card-head"><h3>Revenue</h3><span class="hint">last 8 months</span>
            <div class="spread"><span class="legend"><span><i style="background:#149e60"></i>Collected</span></span></div>
          </div>
          <div class="card-body">${Charts.line({ labels: rev.labels, series: [{ color: '#149e60', values: rev.values }], prefix: '$' })}</div>
        </div>

        <div class="card span-4" id="dash-funnel">
          <div class="card-head"><h3>Opportunity funnel</h3><span class="hint">${UI.esc(p1.name)}</span></div>
          <div class="card-body">${Charts.funnel(stages.map(s => ({ label: s.label, value: s.count, color: s.color })))}</div>
        </div>

        <div class="card span-4" id="dash-stages">
          <div class="card-head"><h3>Pipeline value by stage</h3></div>
          <div class="card-body">
            ${Charts.donut({ segments: stages.filter(s => s.value > 0).map(s => ({ label: s.label, value: s.value, color: s.color })), title: Charts.kfmt(pipelineValue + wonValue), sub: 'total value' })}
            <div class="legend" style="justify-content:center;margin-top:13px">
              ${stages.map(s => `<span><i style="background:${s.color}"></i>${UI.esc(s.label)}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="card span-4" id="dash-sources">
          <div class="card-head"><h3>Lead source report</h3><span class="hint">by pipeline value</span></div>
          <div class="card-body">
            ${sources.map(s => `
              <div class="src-row">
                <span class="src-name">${UI.esc(s.name)}</span>
                <span class="src-bar"><i style="width:${Math.round(s.value / maxSrc * 100)}%"></i></span>
                <span class="src-val">${UI.money(s.value)}</span>
              </div>`).join('')}
          </div>
        </div>

        <div class="card span-4" id="dash-tasks">
          <div class="card-head"><h3>My tasks</h3><span class="hint">${DB.tasks.filter(t => !t.done).length} open</span></div>
          <div class="card-body tight">
            ${DB.tasks.map(t => `
              <div class="task-row ${t.done ? 'done' : ''}">
                <input type="checkbox" class="cbx" data-task="${t.id}" ${t.done ? 'checked' : ''} aria-label="Complete task">
                <div style="flex:1">
                  <div class="t-title">${UI.esc(t.title)}</div>
                  <div class="t-sub">${UI.dayLabel(t.due)} · ${UI.esc(t.assignee)}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>

        <div class="card span-6" id="dash-manual">
          <div class="card-head"><h3>Manual actions</h3><span class="chip chip-orange">${DB.manualActions.length} waiting</span></div>
          <div class="card-body tight" id="ma-list">
            ${DB.manualActions.map(m => {
              const c = DB.contactById(m.contactId);
              return `<div class="ma-row" data-ma="${m.id}">
                <span class="ma-ic" style="background:${m.type === 'call' ? 'var(--blue-t)' : 'var(--green-bg)'};color:${m.type === 'call' ? 'var(--blue-d)' : 'var(--green-ink)'}">${UI.icon(m.type === 'call' ? 'phone' : 'sms')}</span>
                <div style="flex:1;min-width:0">
                  <div class="t-title">${UI.esc(c.name)}</div>
                  <div class="t-sub">${UI.esc(m.note)}</div>
                </div>
                <button class="btn btn-primary btn-sm" data-do="${m.id}">${m.type === 'call' ? 'Call now' : 'Send SMS'}</button>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="card span-6" id="dash-upcoming">
          <div class="card-head"><h3>Upcoming appointments</h3>
            <div class="spread"><button class="btn btn-ghost btn-sm" data-goto="calendars">View calendar</button></div>
          </div>
          <div class="card-body tight">
            ${upcoming.map(a => {
              const cal = DB.calendars.find(x => x.id === a.calendarId);
              return `<div class="upc-item">
                <span class="upc-date"><b>${a.start.getDate()}</b><span>${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][a.start.getMonth()]}</span></span>
                <div style="flex:1;min-width:0">
                  <span class="u-t">${UI.esc(a.title)}</span>
                  <span class="u-s">${UI.dayLabel(a.start)} · ${UI.fmtTime(a.start)} · <span style="color:${cal.color}">●</span> ${UI.esc(cal.name)}</span>
                </div>
                ${UI.statusChip(a.status)}
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>`;

    el.querySelector('#dash-range').addEventListener('click', () => UI.toast('Date range picker — demo shows last 30 days', 'info'));
    el.querySelectorAll('[data-task]').forEach(cb => cb.addEventListener('change', () => {
      const t = DB.tasks.find(x => x.id === cb.dataset.task);
      t.done = cb.checked;
      cb.closest('.task-row').classList.toggle('done', t.done);
      if (t.done) UI.toast('Task completed ✔');
    }));
    el.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => {
      const m = DB.manualActions.find(x => x.id === b.dataset.do);
      const c = DB.contactById(m.contactId);
      UI.toast((m.type === 'call' ? 'Dialing ' : 'SMS sent to ') + c.name + ' ✔');
      DB.manualActions = DB.manualActions.filter(x => x.id !== m.id);
      const row = el.querySelector(`[data-ma="${m.id}"]`);
      if (row) row.remove();
    }));
    el.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => App.navigate(b.dataset.goto)));
  }
};

/* =================== CONVERSATIONS =================== */
Views.conversations = {
  title: 'Conversations',
  state: { active: null, filter: 'all', channel: 'SMS', mobilePane: 'list' },
  render(el, params) {
    const st = this.state;
    if (params && params.open) { st.active = params.open; st.mobilePane = 'chat'; }
    const sorted = DB.conversations.slice().sort((a, b) =>
      b.msgs[b.msgs.length - 1].at - a.msgs[a.msgs.length - 1].at);
    if (!st.active || !DB.conversations.find(v => v.id === st.active)) st.active = sorted[0].id;

    let list = sorted;
    if (st.filter === 'unread') list = sorted.filter(v => v.unread > 0);
    if (st.filter === 'starred') list = sorted.filter(v => v.starred);

    const conv = DB.conversations.find(v => v.id === st.active);
    const contact = DB.contactById(conv.contactId);
    // opening marks read
    if (conv.unread) { conv.unread = 0; if (window.App) App.refreshBadges(); }

    const CHAN_ICON = { sms: 'sms', email: 'mail', fb: 'fb', ig: 'ig', wa: 'wa', call: 'phone' };
    const CHAN_NAME = { sms: 'SMS', email: 'Email', fb: 'Facebook', ig: 'Instagram', wa: 'WhatsApp', call: 'Phone' };

    el.classList.add('no-pad');
    el.innerHTML = `
      <div class="conv-layout ${st.mobilePane === 'list' ? 'show-list' : ''}" id="conv-layout">
        <div class="conv-list" id="conv-list">
          <div class="conv-list-head">
            <h2>Conversations</h2>
            <div class="conv-filter">
              ${['all', 'unread', 'starred'].map(f =>
                `<button class="pill ${st.filter === f ? 'on' : ''}" data-filter="${f}" style="text-transform:capitalize">${f}</button>`).join('')}
            </div>
          </div>
          <div class="conv-scroll">
            ${list.map(v => {
              const c = DB.contactById(v.contactId);
              const last = v.msgs[v.msgs.length - 1];
              return `<button class="conv-item ${v.id === st.active ? 'on' : ''} ${v.unread ? 'unread' : ''}" data-conv="${v.id}">
                <span class="conv-ava">${UI.avatar(c.name)}
                  <span class="chan-badge chan-${v.channel}">${UI.icon(CHAN_ICON[v.channel])}</span>
                </span>
                <span class="conv-meta">
                  <span class="cm-top"><b>${UI.esc(c.name)}</b><time>${UI.timeAgo(last.at)}</time></span>
                  <p>${last.dir === 'out' ? 'You: ' : ''}${UI.esc(last.text.replace(/^Subject:.*?\n\n/s, '').slice(0, 64))}</p>
                </span>
                ${v.unread ? '<span class="unread-dot"></span>' : ''}
              </button>`;
            }).join('') || '<div class="empty"><b>Nothing here</b>All caught up 🎉</div>'}
          </div>
        </div>

        <div class="chat">
          <div class="chat-head">
            <button class="btn-icon chat-back" id="chat-back" aria-label="Back to conversations">${UI.icon('chevLeft')}</button>
            ${UI.avatar(contact.name)}
            <div style="flex:1;min-width:0">
              <b>${UI.esc(contact.name)}</b>
              <span>${CHAN_NAME[conv.channel]} · ${UI.esc(contact.phone)}</span>
            </div>
            <button class="btn btn-outline btn-sm" id="chat-star">${UI.icon('star')} ${conv.starred ? 'Starred' : 'Star'}</button>
            <button class="btn btn-outline btn-sm" id="chat-contact">${UI.icon('users')} Contact</button>
          </div>
          <div class="chat-msgs" id="chat-msgs">
            ${(() => {
              let out = '', lastDay = '';
              conv.msgs.forEach(m => {
                const day = UI.dayLabel(m.at);
                if (day !== lastDay) { out += `<div class="day-sep">${day}</div>`; lastDay = day; }
                out += `<div class="msg ${m.dir}">
                  <div class="bubble">${UI.esc(m.text)}</div>
                  <span class="m-meta">${UI.fmtTime(m.at)}${m.dir === 'out' ? UI.icon('check') : ''}</span>
                </div>`;
              });
              return out;
            })()}
          </div>
          <div class="composer">
            <div class="comp-tabs">
              ${['SMS', 'Email', 'WhatsApp'].map(t =>
                `<button class="comp-tab ${st.channel === t ? 'on' : ''}" data-chan="${t}">${t}</button>`).join('')}
            </div>
            <div class="comp-row">
              <textarea class="comp-input" id="comp-input" rows="1"
                placeholder="Type a ${st.channel === 'Email' ? 'reply — subject auto-threads' : st.channel + ' message'}… (Enter to send)"></textarea>
              <button class="comp-send" id="comp-send" aria-label="Send">${UI.icon('send')}</button>
            </div>
          </div>
        </div>

        <div class="conv-ctx">
          <div class="ctx-center">
            ${UI.avatar(contact.name, 'xl')}
            <b>${UI.esc(contact.name)}</b>
            <span>${UI.esc(contact.type)} · via ${UI.esc(contact.source)}</span>
          </div>
          <div class="ctx-sec">
            <h4>Details</h4>
            <div class="d-row"><span class="d-k">Phone</span><span class="d-v">${UI.esc(contact.phone)}</span></div>
            <div class="d-row"><span class="d-k">Email</span><span class="d-v" style="font-size:12px">${UI.esc(contact.email)}</span></div>
            <div class="d-row"><span class="d-k">Owner</span><span class="d-v">${UI.esc(contact.owner)}</span></div>
          </div>
          <div class="ctx-sec">
            <h4>Tags</h4>
            <div style="display:flex;gap:5px;flex-wrap:wrap">${contact.tags.map(UI.tagChip).join('')}</div>
          </div>
          <div class="ctx-sec">
            <h4>Active opportunities</h4>
            ${DB.opportunities.filter(o => o.contactId === contact.id && o.status === 'open').map(o =>
              `<div class="d-row" style="justify-content:space-between"><span class="d-v">${UI.esc(o.name)}</span><b style="color:var(--green-ink)">${UI.money(o.value)}</b></div>`
            ).join('') || '<p style="font-size:12.5px;color:var(--mut)">None open</p>'}
          </div>
          <div class="ctx-sec">
            <h4>Do not disturb</h4>
            <div class="d-row" style="justify-content:space-between;align-items:center">
              <span class="d-v">All channels</span>
              <label class="switch"><input type="checkbox" id="dnd-toggle" ${contact.dnd ? 'checked' : ''}><i></i></label>
            </div>
          </div>
        </div>
      </div>`;

    const self = this;
    el.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
      st.filter = b.dataset.filter; self.render(el);
    }));
    el.querySelectorAll('[data-conv]').forEach(b => b.addEventListener('click', () => {
      st.active = b.dataset.conv; st.mobilePane = 'chat'; self.render(el);
    }));
    el.querySelector('#chat-back').addEventListener('click', () => {
      st.mobilePane = 'list'; self.render(el);
    });
    el.querySelectorAll('[data-chan]').forEach(b => b.addEventListener('click', () => {
      st.channel = b.dataset.chan; self.render(el);
    }));
    el.querySelector('#chat-contact').addEventListener('click', () => UI.openContact(contact.id));
    el.querySelector('#chat-star').addEventListener('click', () => {
      conv.starred = !conv.starred;
      UI.toast(conv.starred ? 'Conversation starred ⭐' : 'Star removed');
      self.render(el);
    });
    el.querySelector('#dnd-toggle').addEventListener('change', e => {
      contact.dnd = e.target.checked;
      UI.toast(contact.dnd ? 'DND enabled — automations paused for ' + contact.name : 'DND disabled', 'info');
    });

    const input = el.querySelector('#comp-input');
    const msgsEl = el.querySelector('#chat-msgs');
    msgsEl.scrollTop = msgsEl.scrollHeight;

    const REPLIES = [
      'Perfect, thank you! 🙏', 'Sounds great, see you then!', 'Thanks for the quick reply!',
      'Awesome — appreciate it!', 'Got it, thanks so much!', 'That works for me 👍'
    ];
    function send() {
      const text = input.value.trim();
      if (!text) return;
      conv.msgs.push({ dir: 'out', text, at: new Date() });
      input.value = '';
      self.render(el);
      // simulated customer reply
      setTimeout(() => {
        if (self.state.active !== conv.id) return;
        const box = document.getElementById('chat-msgs');
        if (box) {
          const t = document.createElement('div');
          t.className = 'msg in typing';
          t.innerHTML = '<div class="bubble"><i></i><i></i><i></i></div>';
          box.appendChild(t);
          box.scrollTop = box.scrollHeight;
        }
        setTimeout(() => {
          conv.msgs.push({ dir: 'in', text: REPLIES[Math.floor(Math.random() * REPLIES.length)], at: new Date() });
          if (self.state.active === conv.id && document.getElementById('conv-layout')) self.render(el);
        }, 1600);
      }, 900);
    }
    el.querySelector('#comp-send').addEventListener('click', send);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    });
    input.focus();
  }
};

/* =================== CALENDARS =================== */
Views.calendars = {
  title: 'Calendars',
  state: { month: null, cal: 'all' },
  render(el, params) {
    const st = this.state;
    if (!st.month) { const n = new Date(); st.month = new Date(n.getFullYear(), n.getMonth(), 1); }
    const self = this;
    const MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const appts = DB.appointments.filter(a => st.cal === 'all' || a.calendarId === st.cal);
    function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }

    // build 42-cell month grid
    const first = new Date(st.month);
    const startDow = first.getDay();
    const gridStart = new Date(first); gridStart.setDate(1 - startDow);
    const today = new Date();
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const d = new Date(gridStart); d.setDate(gridStart.getDate() + i);
      const inMonth = d.getMonth() === st.month.getMonth();
      const isToday = sameDay(d, today);
      const dayAppts = appts.filter(a => sameDay(a.start, d)).sort((a, b) => a.start - b.start);
      const shown = dayAppts.slice(0, 3);
      cells += `<div class="cal-cell ${inMonth ? '' : 'dim'} ${isToday ? 'today' : ''}">
        <span class="d">${d.getDate()}</span>
        ${shown.map(a => {
          const cal = DB.calendars.find(c => c.id === a.calendarId);
          return `<button class="cal-evt" style="background:${cal.color}" data-appt="${a.id}" title="${UI.esc(a.title)}">${UI.fmtTime(a.start)} ${UI.esc(a.title.split('—')[0].trim())}</button>`;
        }).join('')}
        ${dayAppts.length > 3 ? `<span class="cal-more">+${dayAppts.length - 3} more</span>` : ''}
      </div>`;
    }

    const upcoming = DB.appointments
      .filter(a => a.start >= new Date() && a.status !== 'cancelled')
      .sort((a, b) => a.start - b.start).slice(0, 6);

    el.innerHTML = `
      <div class="view-head">
        <div><h1>Calendars</h1><div class="sub">Bookings across ${DB.calendars.length} calendars — reminders run automatically</div></div>
        <div class="view-actions">
          <select class="input" id="cal-filter" style="width:210px">
            <option value="all">All calendars</option>
            ${DB.calendars.map(c => `<option value="${c.id}" ${st.cal === c.id ? 'selected' : ''}>${UI.esc(c.name)}</option>`).join('')}
          </select>
          <button class="btn btn-primary" id="cal-new">${UI.icon('plus')} New appointment</button>
        </div>
      </div>
      <div class="cal-layout">
        <div class="card" id="cal-card">
          <div class="cal-toolbar">
            <h3>${MN[st.month.getMonth()]} ${st.month.getFullYear()}</h3>
            <button class="btn-icon" id="cal-prev" aria-label="Previous month">${UI.icon('chevLeft')}</button>
            <button class="btn btn-outline btn-sm" id="cal-today">Today</button>
            <button class="btn-icon" id="cal-next" aria-label="Next month">${UI.icon('chevRight')}</button>
            <div class="spread" style="margin-left:auto">
              <span class="legend">${DB.calendars.map(c => `<span><i style="background:${c.color}"></i>${UI.esc(c.name)}</span>`).join('')}</span>
            </div>
          </div>
          <div class="cal-grid">
            ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<div class="cal-dow">${d}</div>`).join('')}
            ${cells}
          </div>
        </div>
        <div class="card" id="cal-upcoming">
          <div class="card-head"><h3>Upcoming</h3><span class="hint">next ${upcoming.length}</span></div>
          <div class="card-body tight">
            ${upcoming.map(a => `
              <div class="upc-item">
                <span class="upc-date"><b>${a.start.getDate()}</b><span>${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][a.start.getMonth()]}</span></span>
                <div style="flex:1;min-width:0">
                  <span class="u-t">${UI.esc(a.title)}</span>
                  <span class="u-s">${UI.dayLabel(a.start)} · ${UI.fmtTime(a.start)} · ${a.dur} min</span>
                </div>
                ${UI.statusChip(a.status)}
              </div>`).join('')}
          </div>
        </div>
      </div>`;

    el.querySelector('#cal-prev').addEventListener('click', () => { st.month = new Date(st.month.getFullYear(), st.month.getMonth() - 1, 1); self.render(el); });
    el.querySelector('#cal-next').addEventListener('click', () => { st.month = new Date(st.month.getFullYear(), st.month.getMonth() + 1, 1); self.render(el); });
    el.querySelector('#cal-today').addEventListener('click', () => { const n = new Date(); st.month = new Date(n.getFullYear(), n.getMonth(), 1); self.render(el); });
    el.querySelector('#cal-filter').addEventListener('change', e => { st.cal = e.target.value; self.render(el); });

    el.querySelectorAll('[data-appt]').forEach(b => b.addEventListener('click', () => {
      const a = DB.appointments.find(x => x.id === b.dataset.appt);
      const c = DB.contactById(a.contactId);
      const cal = DB.calendars.find(x => x.id === a.calendarId);
      UI.modal(`
        <div class="modal-head"><h3>${UI.esc(a.title)}</h3><button class="btn-icon x" data-close aria-label="Close">${UI.icon('x')}</button></div>
        <div class="modal-body">
          <div class="d-row"><span class="d-k">When</span><span class="d-v">${UI.dayLabel(a.start)} · ${UI.fmtTime(a.start)} (${a.dur} min)</span></div>
          <div class="d-row"><span class="d-k">Calendar</span><span class="d-v"><span style="color:${cal.color}">●</span> ${UI.esc(cal.name)}</span></div>
          <div class="d-row"><span class="d-k">Contact</span><span class="d-v">${UI.esc(c.name)} · ${UI.esc(c.phone)}</span></div>
          <div class="d-row"><span class="d-k">Status</span><span class="d-v">${UI.statusChip(a.status)}</span></div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" data-close>Close</button>
          <button class="btn btn-primary" id="appt-view-contact">View contact</button>
        </div>`);
      document.getElementById('appt-view-contact').addEventListener('click', () => { UI.closeModal(); UI.openContact(c.id); });
    }));

    function openBooking(prefillContactId) {
      const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
      const iso = tomorrow.toISOString().slice(0, 10);
      UI.modal(`
        <div class="modal-head"><h3>New appointment</h3><button class="btn-icon x" data-close aria-label="Close">${UI.icon('x')}</button></div>
        <div class="modal-body">
          <div class="field"><label>Contact</label>
            <select class="input" id="bk-contact">
              ${DB.contacts.map(c => `<option value="${c.id}" ${c.id === prefillContactId ? 'selected' : ''}>${UI.esc(c.name)} — ${UI.esc(c.phone)}</option>`).join('')}
            </select></div>
          <div class="field"><label>Calendar</label>
            <select class="input" id="bk-cal">
              ${DB.calendars.map(c => `<option value="${c.id}">${UI.esc(c.name)}</option>`).join('')}
            </select></div>
          <div class="form-row">
            <div class="field"><label>Date</label><input type="date" class="input" id="bk-date" value="${iso}"></div>
            <div class="field"><label>Time</label>
              <select class="input" id="bk-time">
                ${['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'].map(t => `<option>${t}</option>`).join('')}
              </select></div>
          </div>
          <div class="field"><label>Duration</label>
            <select class="input" id="bk-dur"><option value="30">30 minutes</option><option value="45" selected>45 minutes</option><option value="60">60 minutes</option><option value="90">90 minutes</option></select></div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" data-close>Cancel</button>
          <button class="btn btn-primary" id="bk-save">Book appointment</button>
        </div>`);
      document.getElementById('bk-save').addEventListener('click', () => {
        const cid = document.getElementById('bk-contact').value;
        const calId = document.getElementById('bk-cal').value;
        const dateV = document.getElementById('bk-date').value;
        const timeV = document.getElementById('bk-time').value.split(':');
        const dur = parseInt(document.getElementById('bk-dur').value, 10);
        const c = DB.contactById(cid);
        const cal = DB.calendars.find(x => x.id === calId);
        const parts = dateV.split('-').map(Number);
        const start = new Date(parts[0], parts[1] - 1, parts[2], parseInt(timeV[0], 10), parseInt(timeV[1], 10));
        DB.appointments.push({
          id: 'a' + Date.now(), title: cal.name.replace(/s$/, '') + ' — ' + c.name,
          contactId: cid, calendarId: calId, start, dur, status: 'new'
        });
        UI.closeModal();
        UI.toast('Appointment booked for ' + c.name + ' · confirmation + reminders queued ✔');
        st.month = new Date(start.getFullYear(), start.getMonth(), 1);
        self.render(el);
      });
    }
    el.querySelector('#cal-new').addEventListener('click', () => openBooking());
    if (params && params.book) openBooking(params.book);
  }
};
