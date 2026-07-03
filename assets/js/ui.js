/* ============================================================
   UI helpers: icons, formatters, toasts, modals, dropdowns,
   contact drawer.
   ============================================================ */
window.UI = (function () {

  /* ---------- Icons (inline SVG, stroke style) ---------- */
  const S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const E = '</svg>';
  const ICONS = {
    rocket: S + '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>' + E,
    home: S + '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' + E,
    chat: S + '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' + E,
    calendar: S + '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' + E,
    users: S + '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' + E,
    target: S + '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>' + E,
    card: S + '<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>' + E,
    megaphone: S + '<path d="M3 11l18-7v16L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>' + E,
    zap: S + '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>' + E,
    globe: S + '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' + E,
    book: S + '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' + E,
    star: S + '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' + E,
    starFill: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>',
    chart: S + '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' + E,
    bag: S + '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>' + E,
    settings: S + '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>' + E,
    search: S + '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>' + E,
    bell: S + '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>' + E,
    help: S + '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>' + E,
    plus: S + '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>' + E,
    x: S + '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>' + E,
    check: S + '<polyline points="20 6 9 17 4 12"/>' + E,
    checkCircle: S + '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>' + E,
    chevDown: S + '<polyline points="6 9 12 15 18 9"/>' + E,
    chevLeft: S + '<polyline points="15 18 9 12 15 6"/>' + E,
    chevRight: S + '<polyline points="9 18 15 12 9 6"/>' + E,
    arrowUp: S + '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>' + E,
    arrowDown: S + '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>' + E,
    arrowLeft: S + '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>' + E,
    phone: S + '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>' + E,
    phone2: S + '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>' + E,
    mail: S + '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>' + E,
    send: S + '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>' + E,
    sms: S + '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' + E,
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.5 3H13a4 4 0 0 0-4 4v2.5H6.5v3.5H9V21h3.5v-8h2.6l.6-3.5H12.5V7.2c0-.68.42-1.2 1.2-1.2h1.8z"/></svg>',
    ig: S + '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>' + E,
    wa: S + '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9 10a4.5 4.5 0 0 0 6 4"/>' + E,
    map: S + '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>' + E,
    clock: S + '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' + E,
    tag: S + '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>' + E,
    branch: S + '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>' + E,
    edit: S + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>' + E,
    trash: S + '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>' + E,
    more: S + '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>' + E,
    external: S + '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>' + E,
    download: S + '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>' + E,
    dollar: S + '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' + E,
    file: S + '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>' + E,
    userPlus: S + '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>' + E,
    refresh: S + '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>' + E,
    eye: S + '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>' + E,
    link: S + '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>' + E,
    play: S + '<polygon points="5 3 19 12 5 21 5 3"/>' + E,
    logout: S + '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>' + E,
    alert: S + '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>' + E,
    filter: S + '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>' + E,
    grid: S + '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>' + E,
    menu: S + '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>' + E,
    mic: S + '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>' + E,
    video: S + '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>' + E,
    copy: S + '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>' + E,
    thumbsUp: S + '<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>' + E
  };

  function icon(name) { return ICONS[name] || ICONS.alert; }

  /* ---------- Formatters ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function num(n) { return Math.round(n).toLocaleString('en-US'); }
  function initials(name) {
    return name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }
  const AVA_COLORS = ['#3b6fd4', '#7c5cff', '#e0538f', '#149e60', '#0ea5a5', '#e58f0d', '#c2410c', '#0d74d6'];
  function avaColor(name) {
    let h = 0; for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffff;
    return AVA_COLORS[h % AVA_COLORS.length];
  }
  function avatar(name, cls) {
    const c = avaColor(name);
    return `<span class="avatar ${cls || ''}" style="background:linear-gradient(135deg,${c},${c}cc)">${esc(initials(name))}</span>`;
  }
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDate(d) {
    if (!d) return '—';
    const y = d.getFullYear() === new Date().getFullYear() ? '' : ', ' + d.getFullYear();
    return MONTHS[d.getMonth()] + ' ' + d.getDate() + y;
  }
  function fmtTime(d) {
    let h = d.getHours(), m = d.getMinutes();
    const ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + String(m).padStart(2, '0') + ' ' + ap;
  }
  function fmtDateTime(d) { return fmtDate(d) + ' · ' + fmtTime(d); }
  function dayLabel(d) {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    const dd = new Date(d); dd.setHours(0, 0, 0, 0);
    const diff = Math.round((dd - t) / 86400000);
    if (diff === 0) return 'Today';
    if (diff === -1) return 'Yesterday';
    if (diff === 1) return 'Tomorrow';
    return fmtDate(d);
  }
  function timeAgo(d) {
    const mins = Math.max(0, Math.round((Date.now() - d.getTime()) / 60000));
    if (mins < 1) return 'now';
    if (mins < 60) return mins + 'm';
    const h = Math.round(mins / 60);
    if (h < 24) return h + 'h';
    const days = Math.round(h / 24);
    if (days < 7) return days + 'd';
    return fmtDate(d);
  }

  /* ---------- Chips ---------- */
  const TAG_COLORS = ['blue', 'green', 'orange', 'purple', 'teal', 'pink'];
  function tagChip(tag) {
    let h = 0; for (let i = 0; i < tag.length; i++) h = (h * 31 + tag.charCodeAt(i)) & 0xffff;
    return `<span class="chip chip-${TAG_COLORS[h % TAG_COLORS.length]}">${esc(tag)}</span>`;
  }
  const STATUS_MAP = {
    paid: 'green', succeeded: 'green', active: 'green', published: 'green', sent: 'green', confirmed: 'green', showed: 'green', answered: 'green', won: 'green',
    due: 'blue', scheduled: 'blue', new: 'blue', open: 'blue',
    overdue: 'red', refunded: 'red', 'no-show': 'red', missed: 'red', cancelled: 'red', past_due: 'red', lost: 'red',
    draft: 'gray', paused: 'gray'
  };
  function statusChip(status) {
    const c = STATUS_MAP[status] || 'gray';
    const label = status.replace(/_/g, ' ');
    return `<span class="chip chip-${c}" style="text-transform:capitalize">${esc(label)}</span>`;
  }
  function stars(rating) {
    let out = '<span class="stars">';
    for (let i = 1; i <= 5; i++) {
      out += `<span class="${i <= rating ? '' : 'off'}">${ICONS.starFill}</span>`;
    }
    return out + '</span>';
  }

  /* ---------- Toasts ---------- */
  function toast(msg, type) {
    type = type || 'ok';
    let wrap = document.getElementById('toasts');
    if (!wrap) { wrap = document.createElement('div'); wrap.id = 'toasts'; document.body.appendChild(wrap); }
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    const ic = type === 'ok' ? 'checkCircle' : type === 'err' ? 'alert' : 'bell';
    el.innerHTML = icon(ic) + '<span>' + msg + '</span>';
    wrap.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3400);
  }

  /* ---------- Modal ---------- */
  let modalEl = null;
  function modal(html, opts) {
    closeModal();
    opts = opts || {};
    modalEl = document.createElement('div');
    modalEl.className = 'backdrop';
    modalEl.innerHTML = `<div class="modal ${opts.wide ? 'wide' : ''} ${opts.cls || ''}">${html}</div>`;
    modalEl.addEventListener('mousedown', e => { if (e.target === modalEl && !opts.sticky) closeModal(); });
    document.body.appendChild(modalEl);
    modalEl.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
    return modalEl;
  }
  function closeModal() { if (modalEl) { modalEl.remove(); modalEl = null; } }

  /* ---------- Dropdown ---------- */
  let ddEl = null, ddCleanup = null;
  function closeDropdown() {
    if (ddEl) { ddEl.remove(); ddEl = null; }
    if (ddCleanup) { ddCleanup(); ddCleanup = null; }
  }
  function dropdown(anchor, html, opts) {
    opts = opts || {};
    if (ddEl && ddEl._anchor === anchor) { closeDropdown(); return null; }
    closeDropdown();
    ddEl = document.createElement('div');
    ddEl.className = opts.cls || 'tb-menu';
    ddEl.innerHTML = html;
    ddEl._anchor = anchor;
    document.body.appendChild(ddEl);
    const r = anchor.getBoundingClientRect();
    const w = ddEl.offsetWidth;
    let left = opts.align === 'left' ? r.left : r.right - w;
    left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
    let top = r.bottom + 7;
    if (top + ddEl.offsetHeight > window.innerHeight - 8) top = Math.max(8, r.top - ddEl.offsetHeight - 7);
    ddEl.style.left = left + 'px';
    ddEl.style.top = top + 'px';
    const onDoc = e => { if (!ddEl) return; if (!ddEl.contains(e.target) && e.target !== anchor && !anchor.contains(e.target)) closeDropdown(); };
    setTimeout(() => document.addEventListener('mousedown', onDoc), 0);
    ddCleanup = () => document.removeEventListener('mousedown', onDoc);
    return ddEl;
  }

  /* ---------- Contact drawer ---------- */
  let drawerEl = null, drawerBd = null;
  function closeDrawer() {
    if (drawerEl) { drawerEl.remove(); drawerEl = null; }
    if (drawerBd) { drawerBd.remove(); drawerBd = null; }
  }
  function openContact(id) {
    const c = DB.contactById(id);
    if (!c) return;
    closeDrawer();
    c._notes = c._notes || [];

    const opps = DB.opportunities.filter(o => o.contactId === id);
    const appts = DB.appointments.filter(a => a.contactId === id).sort((a, b) => b.start - a.start);
    const convs = DB.conversations.filter(v => v.contactId === id);

    // Build activity timeline from real data
    const events = [];
    appts.forEach(a => events.push({ at: a.start, icon: 'calendar', title: a.title.split('—')[0].trim(), sub: dayLabel(a.start) + ' · ' + fmtTime(a.start) + ' · ' + a.status }));
    opps.forEach(o => events.push({ at: o.created, icon: 'target', title: 'Opportunity: ' + o.name, sub: money(o.value) + ' · ' + (DB.pipelines.find(p => p.id === o.pipelineId) || {}).name }));
    convs.forEach(v => {
      const last = v.msgs[v.msgs.length - 1];
      events.push({ at: last.at, icon: 'sms', title: 'Conversation (' + v.channel.toUpperCase() + ')', sub: '"' + last.text.slice(0, 60) + (last.text.length > 60 ? '…' : '') + '"' });
    });
    DB.invoices.filter(i => i.contactId === id).forEach(i => events.push({ at: i.issued, icon: 'file', title: 'Invoice ' + i.id + ' · ' + money(i.amount), sub: i.status }));
    c._notes.forEach(n => events.push({ at: n.at, icon: 'edit', title: 'Note by ' + DB.me.name, sub: n.text }));
    events.sort((a, b) => b.at - a.at);

    drawerBd = document.createElement('div');
    drawerBd.className = 'drawer-backdrop';
    drawerBd.addEventListener('click', closeDrawer);
    drawerEl = document.createElement('aside');
    drawerEl.className = 'drawer';
    drawerEl.innerHTML = `
      <div class="drawer-head">
        <div style="display:flex;align-items:center;gap:13px">
          ${avatar(c.name, 'lg')}
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;font-weight:500">${esc(c.name)}</div>
            <div style="font-size:12.5px;color:var(--mut)">${esc(c.type)} · ${esc(c.source)} · Owner: ${esc(c.owner)}</div>
          </div>
          <button class="btn-icon" data-x aria-label="Close">${icon('x')}</button>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:10px">${c.tags.map(tagChip).join('')}</div>
        <div class="quick-acts">
          <button class="qa" data-act="call">${icon('phone')}<span>Call</span></button>
          <button class="qa" data-act="sms">${icon('sms')}<span>SMS</span></button>
          <button class="qa" data-act="email">${icon('mail')}<span>Email</span></button>
          <button class="qa" data-act="book">${icon('calendar')}<span>Book</span></button>
        </div>
      </div>
      <div class="drawer-body">
        <div class="d-section">
          <h4>Contact details</h4>
          <div class="d-row"><span class="d-k">Phone</span><span class="d-v">${esc(c.phone)}</span></div>
          <div class="d-row"><span class="d-k">Email</span><span class="d-v">${esc(c.email)}</span></div>
          <div class="d-row"><span class="d-k">Created</span><span class="d-v">${fmtDate(c.created)}</span></div>
          <div class="d-row"><span class="d-k">DND</span><span class="d-v">${c.dnd ? 'On' : 'Off — all channels allowed'}</span></div>
        </div>
        ${opps.length ? `<div class="d-section"><h4>Opportunities (${opps.length})</h4>
          ${opps.map(o => `<div class="d-row" style="justify-content:space-between">
            <span class="d-v" style="flex:1">${esc(o.name)}</span>
            <b style="color:var(--green-ink)">${money(o.value)}</b></div>`).join('')}
          <div class="d-row" style="border-top:1px solid var(--line-soft);margin-top:4px;padding-top:8px;justify-content:space-between">
            <span class="d-k" style="width:auto">Total value</span>
            <b>${money(opps.reduce((a, o) => a + o.value, 0))}</b></div>
        </div>` : ''}
        <div class="d-section">
          <h4>Add note</h4>
          <textarea class="input" id="d-note" rows="2" placeholder="Type a note and press Save…"></textarea>
          <div style="display:flex;justify-content:flex-end;margin-top:8px">
            <button class="btn btn-primary btn-sm" id="d-note-save">Save note</button>
          </div>
        </div>
        <div class="d-section">
          <h4>Activity</h4>
          <div class="timeline">
            ${events.slice(0, 9).map(ev => `
              <div class="tl-item">
                <span class="tl-ic">${icon(ev.icon)}</span>
                <div class="tl-body"><b>${esc(ev.title)}</b><p>${esc(ev.sub)}</p><time>${fmtDateTime(ev.at)}</time></div>
              </div>`).join('') || '<p style="color:var(--mut);font-size:13px">No activity yet.</p>'}
          </div>
        </div>
      </div>`;
    document.body.appendChild(drawerBd);
    document.body.appendChild(drawerEl);

    drawerEl.querySelector('[data-x]').addEventListener('click', closeDrawer);
    drawerEl.querySelector('#d-note-save').addEventListener('click', () => {
      const ta = drawerEl.querySelector('#d-note');
      const txt = ta.value.trim();
      if (!txt) return;
      c._notes.push({ text: txt, at: new Date() });
      toast('Note saved to ' + c.name);
      openContact(id); // re-render with the new note in the timeline
    });
    drawerEl.querySelectorAll('.qa').forEach(b => b.addEventListener('click', () => {
      const act = b.dataset.act;
      if (act === 'call') toast('Calling ' + c.phone + ' via web dialer…', 'info');
      if (act === 'email') toast('Email composer opened for ' + c.email, 'info');
      if (act === 'sms') {
        let v = DB.conversations.find(x => x.contactId === id);
        if (!v) {
          v = { id: 'v' + Date.now(), contactId: id, channel: 'sms', unread: 0, starred: false, msgs: [] };
          DB.conversations.unshift(v);
        }
        closeDrawer();
        App.navigate('conversations', { open: v.id });
      }
      if (act === 'book') {
        closeDrawer();
        App.navigate('calendars', { book: id });
      }
    }));
  }

  return {
    icon, esc, money, num, initials, avatar, avaColor,
    fmtDate, fmtTime, fmtDateTime, dayLabel, timeAgo,
    tagChip, statusChip, stars,
    toast, modal, closeModal, dropdown, closeDropdown,
    openContact, closeDrawer
  };
})();
