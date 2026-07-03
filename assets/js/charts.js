/* ============================================================
   Lightweight SVG chart generators (return HTML strings).
   ============================================================ */
window.Charts = (function () {

  function kfmt(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(Math.round(n));
  }

  /* --- Line / area chart --- */
  function line(opts) {
    const w = opts.w || 560, h = opts.h || 210;
    const padL = 42, padR = 14, padT = 14, padB = 26;
    const labels = opts.labels || [];
    const series = opts.series || [];
    const prefix = opts.prefix || '';
    let max = 0;
    series.forEach(s => s.values.forEach(v => { if (v > max) max = v; }));
    max = max * 1.12 || 1;
    const iw = w - padL - padR, ih = h - padT - padB;
    const x = i => padL + (labels.length > 1 ? (iw * i / (labels.length - 1)) : iw / 2);
    const y = v => padT + ih - (v / max) * ih;

    let g = '';
    // grid + y axis labels
    for (let i = 0; i <= 4; i++) {
      const gy = padT + (ih * i / 4);
      const val = max * (1 - i / 4);
      g += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#edf1f6" stroke-width="1"/>`;
      g += `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="10" fill="#8695aa">${prefix}${kfmt(val)}</text>`;
    }
    // x labels
    labels.forEach((lb, i) => {
      g += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="#8695aa">${lb}</text>`;
    });
    // series
    series.forEach(s => {
      const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
      if (s.fill !== false) {
        const area = `M${x(0).toFixed(1)},${(padT + ih).toFixed(1)} L` + pts.join(' L') + ` L${x(s.values.length - 1).toFixed(1)},${(padT + ih).toFixed(1)} Z`;
        g += `<path d="${area}" fill="${s.color}" opacity="0.09"/>`;
      }
      g += `<path d="M${pts.join(' L')}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      s.values.forEach((v, i) => {
        g += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3" fill="#fff" stroke="${s.color}" stroke-width="2"><title>${labels[i]}: ${prefix}${v.toLocaleString()}</title></circle>`;
      });
    });
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" style="display:block">${g}</svg>`;
  }

  /* --- Vertical bars --- */
  function bars(opts) {
    const w = opts.w || 560, h = opts.h || 210;
    const padL = 42, padR = 10, padT = 14, padB = 26;
    const labels = opts.labels || [], values = opts.values || [];
    const color = opts.color || '#188bf6';
    const prefix = opts.prefix || '';
    const max = Math.max.apply(null, values) * 1.12 || 1;
    const iw = w - padL - padR, ih = h - padT - padB;
    const bw = Math.min(34, iw / values.length * 0.55);
    let g = '';
    for (let i = 0; i <= 4; i++) {
      const gy = padT + (ih * i / 4);
      g += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#edf1f6"/>`;
      g += `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="10" fill="#8695aa">${prefix}${kfmt(max * (1 - i / 4))}</text>`;
    }
    values.forEach((v, i) => {
      const cx = padL + iw * (i + 0.5) / values.length;
      const bh = (v / max) * ih;
      g += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(padT + ih - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${color}"><title>${labels[i]}: ${prefix}${v.toLocaleString()}</title></rect>`;
      g += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="10" fill="#8695aa">${labels[i]}</text>`;
    });
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" style="display:block">${g}</svg>`;
  }

  /* --- Donut --- */
  function donut(opts) {
    const size = opts.size || 158, thick = opts.thick || 20;
    const segs = opts.segments || [];
    const total = segs.reduce((a, s) => a + s.value, 0) || 1;
    const r = (size - thick) / 2, cx = size / 2, cy = size / 2;
    const circ = 2 * Math.PI * r;
    let off = 0, g = '';
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#edf1f6" stroke-width="${thick}"/>`;
    segs.forEach(s => {
      const frac = s.value / total;
      const len = frac * circ;
      g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${thick}"
        stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})" stroke-linecap="butt"><title>${s.label}: ${s.value.toLocaleString()}</title></circle>`;
      off += len;
    });
    const title = opts.title != null ? `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="21" font-weight="700" fill="#243041">${opts.title}</text>` : '';
    const sub = opts.sub ? `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="10.5" fill="#8695aa">${opts.sub}</text>` : '';
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" role="img" style="display:block;margin:0 auto">${g}${title}${sub}</svg>`;
  }

  /* --- Progress ring --- */
  function ring(pct, opts) {
    opts = opts || {};
    const size = opts.size || 92, thick = opts.thick || 9;
    const color = opts.color || '#3ad98a', track = opts.track || 'rgba(255,255,255,.18)';
    const r = (size - thick) / 2, c = 2 * Math.PI * r;
    const len = c * pct / 100;
    return `<div class="ring-wrap" style="width:${size}px;height:${size}px">
      <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${thick}"/>
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${thick}"
          stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-linecap="round"
          transform="rotate(-90 ${size / 2} ${size / 2})"/>
      </svg>
      <span class="ring-val" style="color:${opts.textColor || '#fff'}">${Math.round(pct)}%</span>
    </div>`;
  }

  /* --- Horizontal funnel (HTML) --- */
  function funnel(stages) {
    const max = Math.max.apply(null, stages.map(s => s.value)) || 1;
    let html = '<div style="display:flex;flex-direction:column;gap:9px">';
    stages.forEach((s, i) => {
      const pct = Math.max(6, (s.value / max) * 100);
      const conv = i > 0 && stages[i - 1].value > 0
        ? Math.round((s.value / stages[i - 1].value) * 100) : null;
      html += `<div>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px">
          <span style="font-weight:500">${s.label}</span>
          <span style="color:#5b6b81">${s.value.toLocaleString()}${conv != null ? ` <span style="color:#8695aa">· ${conv}% from prev</span>` : ''}</span>
        </div>
        <div style="height:14px;border-radius:7px;background:#edf1f6;overflow:hidden">
          <div style="height:100%;width:${pct.toFixed(1)}%;border-radius:7px;background:${s.color || '#188bf6'}"></div>
        </div>
      </div>`;
    });
    return html + '</div>';
  }

  /* --- Sparkline --- */
  function spark(values, opts) {
    opts = opts || {};
    const w = opts.w || 88, h = opts.h || 30, color = opts.color || '#188bf6';
    const max = Math.max.apply(null, values), min = Math.min.apply(null, values);
    const range = (max - min) || 1;
    const pts = values.map((v, i) =>
      `${(i / (values.length - 1) * (w - 4) + 2).toFixed(1)},${(h - 3 - ((v - min) / range) * (h - 6)).toFixed(1)}`);
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="k-spark" aria-hidden="true">
      <path d="M${pts.join(' L')}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
    </svg>`;
  }

  return { line, bars, donut, ring, funnel, spark, kfmt };
})();
