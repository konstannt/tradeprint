/* =====================================================================
   TRADEPRINT ACADEMY · visuals
   Every Academy illustration is original and drawn from data in the browser.
   A figure is a plain object registered with TPAcademy.figures({...}) and
   placed in a lesson with "@visual name".

   Figure types
     candles   OHLC chart with zones, lines, labels and numbered markers
     line      one or more line series, with a hover readout
     bars      horizontal or vertical bars
     heat      strike by time (or expiration) exposure heatmap
     payoff    option profit and loss at expiration, from legs
     flow      numbered steps, drawn as connected boxes
     table     a data table (option chains, order books, comparisons)
     grid      several figures side by side (stack on small screens)
     spot      a clickable chart exercise
     widget    an interactive tool from widgets.js

   Charts are drawn at the real pixel width of their container and redrawn
   when it changes, so labels stay the same readable size on every screen.
   ===================================================================== */
(function () {
  'use strict';

  const A = window.TPAcademy;
  const esc = A.esc;
  const F = A._figures = {};
  A.figures = defs => Object.assign(F, defs);

  // ── small helpers ────────────────────────────────────────────────
  const TONES = { pos: '--success', neg: '--danger', acc: '--accent', warn: '--warn', mute: '--text-3', a: '--ac-s1', b: '--ac-s2', c: '--ac-s3', ep: '--ac-exp-pos', en: '--ac-exp-neg', text: '--text' };
  const col = t => `var(${TONES[t] || TONES.acc})`;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const r1 = v => Math.round(v * 10) / 10;
  const fmtNum = (v, d = 0) => Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = (v, d = 0) => `${v < 0 ? '-' : ''}$${fmtNum(Math.abs(v), d)}`;
  const FMT = {
    num: v => Number((+v).toFixed(2)).toLocaleString('en-US'),
    pct: v => `${fmtNum(v, v % 1 ? 1 : 0)}%`,
    usd: v => money(v),
    r: v => `${v > 0 ? '+' : ''}${fmtNum(v, v % 1 ? 1 : 0)}R`,
    d2: v => fmtNum(v, 2)
  };
  const fmtOf = f => typeof f === 'function' ? f : FMT[f] || FMT.num;

  function ticks(min, max, count) {
    const span = max - min || 1;
    const raw = span / Math.max(1, count);
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => span / s <= count) || 10 * mag;
    const out = [];
    for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-6 ? 0 : +v.toFixed(8));
    return out;
  }

  // Rough text width at 11.5px, used to keep labels inside the plot.
  const textW = s => String(s).length * 6.2 + 4;

  function label(x, y, text, opts = {}) {
    const anchor = opts.anchor || 'start';
    return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}" class="av-label${opts.strong ? ' is-strong' : ''}"${opts.dy ? ` dy="${opts.dy}"` : ''}>${esc(text)}</text>`;
  }

  function marker(x, y, n) {
    return `<g class="av-num"><circle cx="${r1(x)}" cy="${r1(y)}" r="9"/><text x="${r1(x)}" y="${r1(y + 3.8)}" text-anchor="middle">${esc(n)}</text></g>`;
  }

  // Draws now, and again whenever the host's width changes.
  function mount(host, draw) {
    let width = 0;
    const paint = () => {
      const w = Math.floor(host.clientWidth);
      if (!w || Math.abs(w - width) < 2) return;
      width = w;
      draw(w);
    };
    paint();
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => { if (host.isConnected) paint(); else ro.disconnect(); });
      ro.observe(host);
    }
    return () => { width = 0; paint(); };
  }

  const svgOpen = (w, h, alt) => `<svg class="av-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt || 'Illustration')}">`;

  // ── candles ──────────────────────────────────────────────────────
  // c: "open,high,low,close open,high,low,close ..."
  const parseC = c => (typeof c === 'string' ? c.trim().split(/\s+/).map(k => k.split(',').map(Number)) : c);

  function candleLayout(spec, w) {
    const data = parseC(spec.c);
    const small = w < 480;
    const h = spec.h || (small ? 250 : 300);
    const axis = spec.axis === false ? 8 : (spec.prec ? 54 : 48);
    const padT = spec.sess ? 24 : 12, padB = spec.vol ? 62 : (spec.x ? 22 : 10);
    let lo = Math.min(...data.map(d => d[2])), hi = Math.max(...data.map(d => d[1]));
    (spec.ann || []).forEach(a => {
      if (a[0] === 'line') { lo = Math.min(lo, a[1]); hi = Math.max(hi, a[1]); }
      if (a[0] === 'zone') { lo = Math.min(lo, a[3], a[4]); hi = Math.max(hi, a[3], a[4]); }
    });
    const pad = (hi - lo) * 0.09;
    lo -= pad; hi += pad;
    if (spec.range) [lo, hi] = spec.range;
    const slots = data.length + (spec.room || 0);
    const pw = w - axis - 6, step = pw / slots;
    return {
      data, w, h, axis, padT, padB, lo, hi, step, pw, small,
      X: i => 6 + step * (i + 0.5),
      XL: i => 6 + step * i,
      Y: p => padT + (hi - p) / (hi - lo) * (h - padT - padB)
    };
  }

  function drawCandles(spec, w, extra = {}) {
    const L = candleLayout(spec, w), { X, XL, Y, data, h, step, pw } = L;
    const right = 6 + pw, bw = clamp(step * 0.62, 3, 18);
    let under = '', body = '', over = '';

    (spec.sess || []).forEach((s, i) => {
      const x0 = XL(s[0]), x1 = XL(s[1] + 1);
      under += `<rect x="${r1(x0)}" y="0" width="${r1(x1 - x0)}" height="${h}" fill="${col(s[3] || (i % 2 ? 'mute' : 'acc'))}" opacity="0.07"/>`;
      under += `<text x="${r1((x0 + x1) / 2)}" y="15" text-anchor="middle" class="av-axis">${esc(L.small && s[4] ? s[4] : s[2])}</text>`;
    });

    if (spec.axis !== false) {
      const step2 = ticks(L.lo, L.hi, L.small ? 4 : 5);
      step2.forEach(v => {
        const y = Y(v);
        if (y < L.padT + 4 || y > h - L.padB - 2) return;
        under += `<line x1="6" x2="${r1(right)}" y1="${r1(y)}" y2="${r1(y)}" class="av-grid"/><text x="${r1(right + 7)}" y="${r1(y + 4)}" class="av-axis">${fmtNum(v, spec.prec || (v % 1 ? 2 : 0))}</text>`;
      });
    }

    (spec.ann || []).forEach(a => {
      const t = a[0];
      if (t === 'zone') {
        const [, i0, i1, p0, p1, text, tone = 'acc', place] = a;
        const x0 = XL(i0), x1 = i1 == null ? right : XL(i1 + 1), y0 = Y(Math.max(p0, p1)), y1 = Y(Math.min(p0, p1));
        under += `<rect x="${r1(x0)}" y="${r1(y0)}" width="${r1(Math.max(2, x1 - x0))}" height="${r1(Math.max(2, y1 - y0))}" fill="${col(tone)}" opacity="0.17" rx="2"/><path d="M${r1(x0)} ${r1(y0)}H${r1(x1)}M${r1(x0)} ${r1(y1)}H${r1(x1)}" stroke="${col(tone)}" stroke-width="1" opacity="0.65" fill="none"/>`;
        if (text) {
          const inside = y1 - y0 > 17 && place !== 'above' && place !== 'below';
          const ly = place === 'below' ? y1 + 14 : inside ? (y0 + y1) / 2 + 4 : y0 - 5;
          if (place === 'left') over += label(x0 + 4, y0 - 5, text);
          else over += label(clamp(x1 - 5, textW(text) + 6, right - 3), ly, text, { anchor: 'end' });
        }
      } else if (t === 'line') {
        const [, p, text, tone = 'mute', i0, i1, place] = a;
        const x0 = i0 == null ? 6 : XL(i0), x1 = i1 == null ? right : XL(i1 + 1), y = Y(p);
        under += `<line x1="${r1(x0)}" x2="${r1(x1)}" y1="${r1(y)}" y2="${r1(y)}" stroke="${col(tone)}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
        if (text) over += place === 'left' ? label(x0 + 3, y - 5, text) : place === 'below' ? label(x1 - 4, y + 14, text, { anchor: 'end' }) : place === 'leftb' ? label(x0 + 3, y + 14, text) : label(Math.max(x1 - 4, textW(text) + 6), y - 5, text, { anchor: 'end' });
      } else if (t === 'v') {
        const [, i, text, tone = 'mute'] = a;
        under += `<line x1="${r1(XL(i))}" x2="${r1(XL(i))}" y1="${L.padT}" y2="${h - L.padB}" stroke="${col(tone)}" stroke-width="1" stroke-dasharray="3 4"/>`;
        if (text) over += label(clamp(XL(i) + 4, 6, right - textW(text)), L.padT + 10, text);
      } else if (t === 'seg' || t === 'arrow') {
        const [, i0, p0, i1, p1, tone = 'acc', text] = a;
        const x0 = X(i0), y0 = Y(p0), x1 = X(i1), y1 = Y(p1);
        over += `<line x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(x1)}" y2="${r1(y1)}" stroke="${col(tone)}" stroke-width="1.8" stroke-linecap="round"/>`;
        if (t === 'arrow') {
          const an = Math.atan2(y1 - y0, x1 - x0), s = 7;
          over += `<path d="M${r1(x1)} ${r1(y1)}L${r1(x1 - s * Math.cos(an - 0.45))} ${r1(y1 - s * Math.sin(an - 0.45))}L${r1(x1 - s * Math.cos(an + 0.45))} ${r1(y1 - s * Math.sin(an + 0.45))}Z" fill="${col(tone)}"/>`;
        }
        if (text) over += label((x0 + x1) / 2 + 4, (y0 + y1) / 2 - 7, text);
      } else if (t === 'n') {
        const [, i, p, n, pos = 'a'] = a;
        const dx = pos === 'l' ? -15 : pos === 'r' ? 15 : 0, dy = pos === 'a' ? -15 : pos === 'b' ? 15 : 0;
        over += marker(clamp(X(i) + dx, 10, right - 10), clamp(Y(p) + dy, 11, h - 11), n);
      } else if (t === 't') {
        const [, i, p, text, pos = 'a'] = a;
        const half = textW(text) / 2;
        const x = pos === 'l' ? X(i) - bw / 2 - 5 : pos === 'r' ? X(i) + bw / 2 + 5 : clamp(X(i), half + 4, right - half);
        over += label(x, Y(p) + (pos === 'a' ? -7 : pos === 'b' ? 16 : 4), text, { anchor: pos === 'l' ? 'end' : pos === 'r' ? 'start' : 'middle', strong: true });
      }
    });

    // Volume by price, drawn from the right edge: { p: [[price, volume]...], step, va: [low, high] }
    if (spec.prof) {
      const { p, step: ps, va } = spec.prof, vm = Math.max(...p.map(v => v[1])), full = pw * 0.24;
      p.forEach(([price, v]) => {
        const y = Y(price + ps / 2), ph = Y(price - ps / 2) - y, len = v / vm * full, inVa = price >= va[0] && price <= va[1];
        under += `<rect x="${r1(right - len)}" y="${r1(y + 0.8)}" width="${r1(len)}" height="${r1(Math.max(1, ph - 1.6))}" rx="1.5" fill="${col(v === vm ? 'b' : 'a')}" opacity="${v === vm ? 0.95 : inVa ? 0.62 : 0.25}"><title>${fmtNum(price)}: ${fmtNum(v)}</title></rect>`;
      });
    }

    const hl = new Set(spec.hl || []);
    data.forEach((d, i) => {
      const [o, hi, lo, c] = d, up = c >= o, x = X(i);
      const y0 = Y(Math.max(o, c)), y1 = Y(Math.min(o, c));
      const dim = spec.hl && !hl.has(i) ? ' opacity="0.38"' : '';
      body += `<g class="${up ? 'av-up' : 'av-dn'}"${dim}><line x1="${r1(x)}" x2="${r1(x)}" y1="${r1(Y(hi))}" y2="${r1(Y(lo))}"/><rect x="${r1(x - bw / 2)}" y="${r1(y0)}" width="${r1(bw)}" height="${r1(Math.max(1.5, y1 - y0))}" rx="1"/></g>`;
    });

    if (spec.vol) {
      const vm = Math.max(...spec.vol), base = h - 6, vh = 44;
      spec.vol.forEach((v, i) => {
        const up = data[i] ? data[i][3] >= data[i][0] : true;
        body += `<rect class="${up ? 'av-vup' : 'av-vdn'}" x="${r1(X(i) - bw / 2)}" y="${r1(base - v / vm * vh)}" width="${r1(bw)}" height="${r1(v / vm * vh)}" rx="1"/>`;
      });
      over += `<text x="6" y="${h - 52}" class="av-axis">Volume</text>`;
    }
    (spec.x || []).forEach(([i, text]) => { under += `<text x="${r1(clamp(X(i), textW(text) / 2, right - textW(text) / 2))}" y="${h - 5}" text-anchor="middle" class="av-axis">${esc(text)}</text>`; });

    return svgOpen(w, h, spec.alt || spec.title) + under + body + over + (extra.over ? extra.over(L) : '') + '</svg>';
  }

  // ── line ─────────────────────────────────────────────────────────
  // series: [{ name, tone, d: [y...] | [[x,y]...], fn, dash, area }]
  function drawLine(spec, host) {
    const xs = spec.xs || null;
    const series = spec.series.map(s => {
      let pts = s.d ? s.d.map((v, i) => Array.isArray(v) ? v : [xs ? xs[i] : i, v]) : [];
      if (s.fn) { const [a, b] = spec.dom; for (let i = 0; i <= 90; i++) { const x = a + (b - a) * i / 90; pts.push([x, s.fn(x)]); } }
      return { ...s, pts };
    });
    const all = series.flatMap(s => s.pts);
    const xmin = spec.dom ? spec.dom[0] : Math.min(...all.map(p => p[0])), xmax = spec.dom ? spec.dom[1] : Math.max(...all.map(p => p[0]));
    let ymin = spec.y && spec.y.min != null ? spec.y.min : Math.min(...all.map(p => p[1])), ymax = spec.y && spec.y.max != null ? spec.y.max : Math.max(...all.map(p => p[1]));
    (spec.ann || []).forEach(a => { if (a[0] === 'h') { ymin = Math.min(ymin, a[1]); ymax = Math.max(ymax, a[1]); } });
    if (!spec.y || spec.y.min == null) ymin -= (ymax - ymin) * 0.08;
    if (!spec.y || spec.y.max == null) ymax += (ymax - ymin) * 0.1;
    const yf = fmtOf(spec.yf), xf = fmtOf(spec.xf);

    mount(host, w => {
      const h = spec.h || (w < 480 ? 220 : 260);
      const yt = ticks(ymin, ymax, 5);
      const axis = Math.max(...yt.map(v => yf(v).length)) * 6.6 + 12;
      const L = 8 + axis, R = w - 12, T = 14, B = h - (spec.xl ? 40 : 26);
      const X = x => L + (x - xmin) / (xmax - xmin || 1) * (R - L), Y = y => B - (y - ymin) / (ymax - ymin || 1) * (B - T);
      let g = '', o = '';
      yt.forEach(v => { g += `<line x1="${L}" x2="${R}" y1="${r1(Y(v))}" y2="${r1(Y(v))}" class="${v === 0 && ymin < 0 ? 'av-zero' : 'av-grid'}"/><text x="${L - 7}" y="${r1(Y(v) + 4)}" text-anchor="end" class="av-axis">${esc(yf(v))}</text>`; });
      if (spec.xt) spec.xt.forEach(([x, t]) => { const half = textW(t) / 2; g += `<text x="${r1(clamp(X(x), L + half - 6, R - half + 6))}" y="${B + 17}" text-anchor="middle" class="av-axis">${esc(t)}</text>`; });
      else ticks(xmin, xmax, w < 480 ? 4 : 7).forEach(x => { g += `<text x="${r1(clamp(X(x), L, R - textW(xf(x)) / 2 + 8))}" y="${B + 17}" text-anchor="middle" class="av-axis">${esc(xf(x))}</text>`; });
      if (spec.xl) g += `<text x="${(L + R) / 2}" y="${h - 5}" text-anchor="middle" class="av-axis">${esc(spec.xl)}</text>`;

      (spec.ann || []).forEach(a => {
        if (a[0] === 'h') { const y = Y(a[1]); g += `<line x1="${L}" x2="${R}" y1="${r1(y)}" y2="${r1(y)}" stroke="${col(a[3])}" stroke-width="1.5" stroke-dasharray="5 4"/>`; if (a[2]) o += a[4] === 'right' ? label(R - 4, y - 5, a[2], { anchor: 'end' }) : a[4] === 'rb' ? label(R - 4, y + 14, a[2], { anchor: 'end' }) : a[4] === 'below' ? label(L + 5, y + 14, a[2]) : label(L + 5, y - 5, a[2]); }
        if (a[0] === 'v') { const x = X(a[1]); g += `<line x1="${r1(x)}" x2="${r1(x)}" y1="${T}" y2="${B}" stroke="${col(a[3])}" stroke-width="1" stroke-dasharray="3 4"/>`; if (a[2]) { const flip = x + textW(a[2]) > R; o += label(flip ? x - 5 : x + 5, T + 10 + (a[4] || 0), a[2], { anchor: flip ? 'end' : 'start' }); } }
        if (a[0] === 'xband') { const x0 = X(a[1]), x1 = X(a[2]); g += `<rect x="${r1(x0)}" y="${T}" width="${r1(x1 - x0)}" height="${B - T}" fill="${col(a[4])}" opacity="0.09"/>`; if (a[3]) o += `<text x="${r1((x0 + x1) / 2)}" y="${T + 11}" text-anchor="middle" class="av-label">${esc(a[3])}</text>`; }
        if (a[0] === 'band') { const y0 = Y(a[2]), y1 = Y(a[1]); g += `<rect x="${L}" y="${r1(y0)}" width="${R - L}" height="${r1(y1 - y0)}" fill="${col(a[4])}" opacity="0.1"/>`; if (a[3]) o += label(R - 4, y0 + 13, a[3], { anchor: 'end' }); }
        if (a[0] === 'n') o += `<circle cx="${r1(X(a[1]))}" cy="${r1(Y(a[2]))}" r="4" class="av-dot"/>` + marker(clamp(X(a[1]) + (a[4] === 'l' ? -15 : a[4] === 'r' ? 15 : 0), L + 10, R - 10), clamp(Y(a[2]) + (a[4] === 'b' ? 16 : a[4] === 'l' || a[4] === 'r' ? 0 : -16), 11, B - 10), a[3]);
        if (a[0] === 't') { const half = textW(a[3]) / 2; o += label(clamp(X(a[1]), L + half, R - half), Y(a[2]) + (a[4] === 'b' ? 17 : -9), a[3], { anchor: 'middle' }); }
      });

      let s = '';
      series.forEach((se, i) => {
        const tone = se.tone || ['a', 'b', 'c'][i] || 'mute';
        const d = se.pts.map((p, k) => `${k && !se.step ? 'L' : k ? `H${r1(X(p[0]))}V` : 'M'}${k && se.step ? '' : r1(X(p[0])) + ' '}${r1(Y(clamp(p[1], ymin - (ymax - ymin), ymax + (ymax - ymin))))}`).join('');
        if (se.area) s += `<path d="${d}L${r1(X(se.pts[se.pts.length - 1][0]))} ${r1(Y(clamp(0, ymin, ymax)))}L${r1(X(se.pts[0][0]))} ${r1(Y(clamp(0, ymin, ymax)))}Z" fill="${col(tone)}" opacity="0.12"/>`;
        s += `<path d="${d}" fill="none" stroke="${col(tone)}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"${se.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
      });
      host.innerHTML = svgOpen(w, h, spec.alt || spec.title) + `` + g + `<g>${s}</g>` + o + `<g class="av-cross" visibility="hidden"><line y1="${T}" y2="${B}"/></g></svg><div class="av-tip" hidden></div>`;

      // Hover readout: nearest x on the first series, every series value.
      const svg = host.querySelector('svg'), tip = host.querySelector('.av-tip'), cross = host.querySelector('.av-cross');
      const base = series[0].pts;
      const move = e => {
        const box = svg.getBoundingClientRect(), mx = e.clientX - box.left;
        if (mx < L - 4 || mx > R + 4) return hide();
        const xv = xmin + (mx - L) / (R - L) * (xmax - xmin);
        let k = 0;
        base.forEach((p, i) => { if (Math.abs(p[0] - xv) < Math.abs(base[k][0] - xv)) k = i; });
        const px = X(base[k][0]);
        cross.setAttribute('visibility', 'visible');
        cross.firstChild.setAttribute('x1', px); cross.firstChild.setAttribute('x2', px);
        const near = (spec.xt || []).find(t => t[0] === base[k][0]);
        tip.innerHTML = `<b>${esc(near ? near[1] : (spec.xn ? spec.xn + ' ' : '') + xf(base[k][0]))}</b>` + series.map((se, i) => {
          const p = se.pts.reduce((m, q) => Math.abs(q[0] - base[k][0]) < Math.abs(m[0] - base[k][0]) ? q : m, se.pts[0]);
          return p ? `<span><i style="background:${col(se.tone || ['a', 'b', 'c'][i])}"></i>${esc(se.name || '')} <em>${esc(yf(p[1]))}</em></span>` : '';
        }).join('');
        tip.hidden = false;
        tip.style.left = `${clamp(px + 12, 4, Math.max(4, w - tip.offsetWidth - 4))}px`;
        if (px + 12 + tip.offsetWidth > w - 4) tip.style.left = `${Math.max(4, px - tip.offsetWidth - 12)}px`;
        tip.style.top = `${T + 4}px`;
      };
      const hide = () => { tip.hidden = true; cross.setAttribute('visibility', 'hidden'); };
      svg.onpointermove = svg.onpointerdown = move;
      svg.onpointerleave = hide;
    });
    return legend(series.map((s, i) => [s.name, s.tone || ['a', 'b', 'c'][i], s.dash]));
  }

  const legend = items => items.filter(i => i[0]).length > 1
    ? `<div class="av-legend">${items.filter(i => i[0]).map(i => `<span><i class="${i[2] ? 'is-dash' : ''}" style="--k:${col(i[1])}"></i>${esc(i[0])}</span>`).join('')}</div>` : '';

  // ── bars ─────────────────────────────────────────────────────────
  // items: [label, value, tone, note]
  function drawBars(spec, w) {
    const f = fmtOf(spec.f), it = spec.items, vals = it.map(i => i[1]);
    const max = Math.max(0, ...vals), min = Math.min(0, ...vals);
    if (spec.dir === 'v') {
      const h = spec.h || 230, B = h - 24, T = 22, n = it.length, step = (w - 12) / n, bw = Math.min(44, step * 0.66);
      const Y = v => T + (max - v) / (max - min || 1) * (B - T);
      return svgOpen(w, h, spec.alt || spec.title) + `<line x1="6" x2="${w - 6}" y1="${r1(Y(0))}" y2="${r1(Y(0))}" class="av-zero"/>` + it.map((i, k) => {
        const x = 6 + step * (k + 0.5), y0 = Y(Math.max(0, i[1])), y1 = Y(Math.min(0, i[1]));
        return `<rect x="${r1(x - bw / 2)}" y="${r1(y0)}" width="${r1(bw)}" height="${r1(Math.max(1, y1 - y0))}" rx="3" fill="${col(i[2] || (i[1] < 0 ? 'neg' : 'a'))}"><title>${esc(i[0])}: ${esc(f(i[1]))}</title></rect>` + (spec.vals === false ? '' : `<text x="${r1(x)}" y="${r1(i[1] < 0 ? y1 + 13 : y0 - 6)}" text-anchor="middle" class="av-label">${esc(f(i[1]))}</text>`) + (n <= 12 || k % Math.ceil(n / (w < 480 ? 6 : 12)) === 0 ? `<text x="${r1(x)}" y="${h - 7}" text-anchor="middle" class="av-axis">${esc(i[0])}</text>` : '');
      }).join('') + '</svg>';
    }
    const wide = Math.max(...it.map(i => textW(i[0]))) + 12, stack = wide > w * 0.4; // long labels on a phone sit above their bar
    const bh = spec.rh || 27, rh = bh + (stack ? 17 : 0), lw = stack ? 4 : wide, vw = Math.max(...it.map(i => textW(f(i[1]) + (i[3] && w > 520 ? '  ' + i[3] : '')))) + 14;
    const neg = min < 0, x0 = lw + (neg ? Math.max(...it.filter(i => i[1] < 0).map(i => textW(f(i[1])))) + 6 : 0), x1 = w - vw, h = it.length * rh + 8;
    const X = v => x0 + (v - min) / (max - min || 1) * (x1 - x0);
    return svgOpen(w, h, spec.alt || spec.title) + `<line x1="${r1(X(0))}" x2="${r1(X(0))}" y1="0" y2="${h}" class="av-zero"/>` + it.map((i, k) => {
      const y = 4 + k * rh + (stack ? 17 : 0), a = X(Math.min(0, i[1])), b = X(Math.max(0, i[1]));
      return `<text x="${stack ? 2 : r1(lw - 6)}" y="${stack ? y - 3 : y + bh / 2 + 4}" text-anchor="${stack ? 'start' : 'end'}" class="av-axis${i[4] ? ' is-strong' : ''}">${esc(i[0])}</text><rect x="${r1(a)}" y="${y + 3}" width="${r1(Math.max(1.5, b - a))}" height="${bh - 7}" rx="3" fill="${col(i[2] || (i[1] < 0 ? 'en' : 'a'))}"><title>${esc(i[0])}: ${esc(f(i[1]))}</title></rect><text x="${r1(i[1] < 0 ? a - 5 : b + 6)}" y="${y + bh / 2 + 4}" text-anchor="${i[1] < 0 ? 'end' : 'start'}" class="av-label">${esc(f(i[1]))}${i[3] && i[1] >= 0 && w > 520 ? `<tspan class="av-soft">  ${esc(i[3])}</tspan>` : ''}</text>${i[3] && i[1] < 0 && w > 520 ? `<text x="${r1(X(0) + 7)}" y="${y + bh / 2 + 4}" class="av-label av-soft">${esc(i[3])}</text>` : ''}`;
    }).join('') + '</svg>';
  }

  // ── exposure heatmap ─────────────────────────────────────────────
  // rows: strikes high to low · cols: labels · v[row][col] · price: a strike value per column
  function drawHeat(spec, w) {
    const { rows, cols, v } = spec, small = w < 520, rh = small ? 25 : 28, lab = 50, top = 24;
    const cw = (w - lab - 4) / cols.length, h = top + rows.length * rh + 6;
    const vmax = Math.max(...v.flat().map(Math.abs));
    const tags = spec.tags || [];
    let s = svgOpen(w, h, spec.alt || spec.title);
    cols.forEach((c, i) => { s += `<text x="${r1(lab + cw * (i + 0.5))}" y="15" text-anchor="middle" class="av-axis">${esc(small && spec.short ? spec.short[i] : c)}</text>`; });
    rows.forEach((r, i) => {
      s += `<text x="${lab - 8}" y="${top + rh * i + rh / 2 + 4}" text-anchor="end" class="av-axis">${esc(r)}</text>`;
      cols.forEach((c, j) => {
        const val = v[i][j], a = Math.pow(Math.abs(val) / vmax, 0.8), x = lab + cw * j + 1, y = top + rh * i + 1;
        s += `<g><rect x="${r1(x)}" y="${y}" width="${r1(cw - 2)}" height="${rh - 2}" rx="3" class="av-cell"/><rect x="${r1(x)}" y="${y}" width="${r1(cw - 2)}" height="${rh - 2}" rx="3" fill="${col(val < 0 ? 'en' : 'ep')}" opacity="${(0.07 + a * 0.83).toFixed(2)}"/><title>${esc(r)} · ${esc(c)}: ${val > 0 ? '+' : ''}${val}${esc(spec.unit || '')}</title>`;
        const tag = tags.find(t => t[0] === i && t[1] === j);
        if (tag) s += `<rect x="${r1(x + 1)}" y="${y + 1}" width="${r1(cw - 4)}" height="${rh - 4}" rx="3" class="av-ring"/>`;
        if (cw > 34) s += `<text x="${r1(spec.price && cw > 66 ? x + 8 : x + cw / 2 - 1)}" y="${y + rh / 2 + 3}" text-anchor="${spec.price && cw > 66 ? 'start' : 'middle'}" class="av-heat${a > 0.42 ? ' is-on' : ''}">${val > 0 ? '+' : ''}${val}${tag && cw > 74 ? ` ${esc(tag[2])}` : ''}</text>`;
        s += '</g>';
      });
    });
    if (spec.price) {
      const top0 = Number(String(rows[0]).replace(/,/g, '')), stepv = top0 - Number(String(rows[1]).replace(/,/g, ''));
      const pt = spec.price.map((p, j) => [lab + cw * (j + 0.5), top + rh / 2 + (top0 - p) / stepv * rh]);
      const path = pt.map((p, i) => `${i ? 'L' : 'M'}${r1(p[0])} ${r1(p[1])}`).join('');
      s += `<path d="${path}" class="av-price-halo"/><path d="${path}" class="av-price"/>` + pt.map(p => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="4" class="av-pricedot"/>`).join('');
    }
    return s + '</svg>' + `<div class="av-legend"><span><i class="is-box" style="--k:${col('ep')}"></i>Positive exposure</span><span><i class="is-box" style="--k:${col('en')}"></i>Negative exposure</span>${spec.price ? '<span><i style="--k:var(--text)"></i>Price</span>' : ''}${tags.length ? `<span><i class="is-ring"></i>${esc(spec.tagName || 'Largest node')}</span>` : ''}</div>`;
  }

  // ── option payoff at expiration ──────────────────────────────────
  // legs: [type, strike, quantity, premium]  type: call | put | stock
  function legValue(leg, s) {
    const [t, k, q, p] = leg;
    if (t === 'stock') return q * (s - k);
    return q * (Math.max(0, t === 'call' ? s - k : k - s) - p);
  }
  const payoffAt = (legs, s, mult = 100) => legs.reduce((sum, l) => sum + legValue(l, s), 0) * mult;

  function payoffStats(legs, mult = 100) {
    const ks = [...new Set(legs.map(l => l[1]))].sort((a, b) => a - b), top = ks[ks.length - 1];
    const probe = [0, ...ks], vals = probe.map(s => payoffAt(legs, s, mult));
    const slopeUp = payoffAt(legs, top + 1, mult) - payoffAt(legs, top, mult);
    const be = [];
    const pts = [...probe, top * 3 + 100];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = payoffAt(legs, pts[i], mult), b = payoffAt(legs, pts[i + 1], mult);
      if (a * b < 0) be.push(pts[i] + (pts[i + 1] - pts[i]) * a / (a - b));
    }
    return { max: slopeUp > 1e-6 ? Infinity : Math.max(...vals), min: slopeUp < -1e-6 ? -Infinity : Math.min(...vals), be };
  }

  function payoffSvg(spec, w, curve) {
    const h = spec.h || (w < 480 ? 220 : 250), [a, b] = spec.dom, legs = spec.legs, mult = spec.mult || 100;
    const xs = [...new Set([a, b, ...legs.map(l => l[1]).filter(k => k > a && k < b), ...Array.from({ length: 61 }, (_, i) => a + (b - a) * i / 60)])].sort((p, q) => p - q);
    const P = xs.map(x => payoffAt(legs, x, mult));
    const C = curve ? xs.map(curve) : [];
    let lo = Math.min(...P, ...C, 0), hi = Math.max(...P, ...C, 0);
    const pad = (hi - lo) * 0.14 || 1; lo -= pad; hi += pad;
    const L = 58, R = w - 10, T = 10, B = h - 24;
    const X = x => L + (x - a) / (b - a) * (R - L), Y = y => T + (hi - y) / (hi - lo) * (B - T), id = `p${Math.random().toString(36).slice(2, 8)}`;
    const line = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${r1(X(xs[i]))} ${r1(Y(p))}`).join('');
    const y0 = Y(0), area = `${line(P)}L${R} ${r1(y0)}L${L} ${r1(y0)}Z`;
    let s = svgOpen(w, h, spec.alt || spec.title) + `<defs><clipPath id="${id}u"><rect x="${L}" y="0" width="${R - L}" height="${r1(y0)}"/></clipPath><clipPath id="${id}d"><rect x="${L}" y="${r1(y0)}" width="${R - L}" height="${r1(h - y0)}"/></clipPath></defs>`;
    ticks(lo, hi, 5).forEach(v => { s += `<line x1="${L}" x2="${R}" y1="${r1(Y(v))}" y2="${r1(Y(v))}" class="${v === 0 ? 'av-zero' : 'av-grid'}"/><text x="${L - 7}" y="${r1(Y(v) + 4)}" text-anchor="end" class="av-axis">${money(v)}</text>`; });
    ticks(a, b, w < 480 ? 4 : 6).forEach(v => { s += `<text x="${r1(clamp(X(v), L + 8, R - 10))}" y="${h - 6}" text-anchor="middle" class="av-axis">${v}</text>`; });
    s += `<path d="${area}" fill="${col('pos')}" opacity="0.14" clip-path="url(#${id}u)"/><path d="${area}" fill="${col('neg')}" opacity="0.14" clip-path="url(#${id}d)"/>`;
    s += `<path d="${line(P)}" fill="none" stroke="${col('pos')}" stroke-width="2.2" clip-path="url(#${id}u)"/><path d="${line(P)}" fill="none" stroke="${col('neg')}" stroke-width="2.2" clip-path="url(#${id}d)"/>`;
    if (curve) s += `<path d="${line(C)}" fill="none" stroke="${col('a')}" stroke-width="2" stroke-dasharray="6 5"/>`;
    if (spec.spot != null) s += `<line x1="${r1(X(spec.spot))}" x2="${r1(X(spec.spot))}" y1="${T}" y2="${B}" stroke="${col('mute')}" stroke-dasharray="3 4"/>`;
    payoffStats(legs, mult).be.filter(x => x > a && x < b).forEach(x => { s += `<circle cx="${r1(X(x))}" cy="${r1(y0)}" r="4.5" class="av-dot"/>` + label(clamp(X(x), L + 40, R - 40), y0 - 9, `BE ${fmtNum(x, x % 1 ? 2 : 0)}`, { anchor: 'middle' }); });
    return s + '</svg>';
  }

  const readLimit = (v, word) => v === Infinity || v === -Infinity ? 'Unlimited' : money(Math.abs(v)) + (v === 0 && word ? '' : '');
  function payoffFacts(legs, mult) {
    const s = payoffStats(legs, mult);
    return `<div class="av-facts"><span>Max profit <b>${readLimit(s.max)}</b></span><span>Max loss <b>${s.min === -Infinity ? 'Unlimited' : money(Math.abs(s.min))}</b></span><span>${s.be.length > 1 ? 'Breakevens' : 'Breakeven'} <b>${s.be.map(x => fmtNum(x, x % 1 ? 2 : 0)).join(' and ') || 'None'}</b></span></div>`;
  }

  // ── plain HTML figures ───────────────────────────────────────────
  const drawFlow = spec => `<ol class="av-flow${spec.alt ? ' is-alt' : ''}">${spec.steps.map(s => `<li><b>${esc(s[0])}</b><span>${A.inline(s[1])}</span></li>`).join('')}</ol>`;
  const drawTable = spec => `<div class="ac-table-wrap"><table class="ac-table av-table${spec.cls ? ' ' + spec.cls : ''}"><thead><tr>${spec.head.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${spec.rows.map(r => {
    const tone = r.tone, cells = r.cells || r;
    return `<tr${tone ? ` class="is-${tone}"` : ''}>${cells.map(c => `<td>${A.inline(String(c))}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table></div>`;

  // ── clickable chart exercise ─────────────────────────────────────
  function mountSpot(spec, host) {
    host.innerHTML = `<div class="av-spot-q">${esc(spec.ask)}</div><div class="av-host"></div><div class="av-spot-msg" role="status" aria-live="polite">Tap a candle to answer.</div>`;
    const box = host.querySelector('.av-host'), msg = host.querySelector('.av-spot-msg');
    let pick = null;
    const draw = w => {
      const done = spec.ok.includes(pick);
      box.innerHTML = drawCandles({ ...spec, ann: done ? spec.reveal || [] : spec.ann || [] }, w, {
        over: L => (pick == null ? '' : `<rect x="${r1(L.XL(pick))}" y="6" width="${r1(L.step)}" height="${L.h - 12}" rx="4" fill="none" stroke="${col(done ? 'pos' : 'neg')}" stroke-width="1.6"/>`) +
          L.data.map((d, i) => `<rect class="av-hit" tabindex="0" role="button" aria-label="Candle ${i + 1}" data-i="${i}" x="${r1(L.XL(i))}" y="0" width="${r1(L.step)}" height="${L.h}"/>`).join('')
      });
    };
    const redraw = mount(box, draw);
    const choose = e => {
      const hit = e.target.closest('.av-hit');
      if (!hit || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      pick = Number(hit.dataset.i);
      const ok = spec.ok.includes(pick);
      msg.className = `av-spot-msg ${ok ? 'is-ok' : 'is-no'}`;
      msg.textContent = ok ? spec.right : (spec.wrong || 'Not that one. Look again and try another candle.');
      redraw();
    };
    box.addEventListener('click', choose);
    box.addEventListener('keydown', choose);
  }

  // ── figure shell ─────────────────────────────────────────────────
  let uid = 0;

  function bodyFor(spec, host) {
    const t = spec.type;
    if (t === 'candles') mount(host, w => { host.innerHTML = drawCandles(spec, w); });
    else if (t === 'line') { const lg = document.createElement('div'); lg.innerHTML = ''; const h = document.createElement('div'); h.className = 'av-host'; host.append(lg, h); lg.innerHTML = drawLine(spec, h); }
    else if (t === 'bars') mount(host, w => { host.innerHTML = drawBars(spec, w); });
    else if (t === 'heat') mount(host, w => { host.innerHTML = drawHeat(spec, w); });
    else if (t === 'payoff') { host.innerHTML = `<div class="av-host"></div>${payoffFacts(spec.legs, spec.mult)}`; const h = host.firstChild; mount(h, w => { h.innerHTML = payoffSvg(spec, w); }); }
    else if (t === 'flow') host.innerHTML = drawFlow(spec);
    else if (t === 'table') host.innerHTML = drawTable(spec);
    else if (t === 'spot') mountSpot(spec, host);
    else if (t === 'widget') { const make = A._widgets[spec.w || spec.name]; if (make) make(host, spec); }
    else if (t === 'grid') {
      host.className += ` av-gridset cols-${spec.cols || spec.items.length}`;
      spec.items.forEach(it => {
        const cell = document.createElement('div');
        cell.className = 'av-gridcell';
        cell.innerHTML = `${it.title ? `<div class="av-sub">${esc(it.title)}</div>` : ''}<div class="av-host"></div>${it.cap ? `<p class="av-cellcap">${A.inline(it.cap)}</p>` : ''}`;
        host.append(cell);
        bodyFor(it, cell.querySelector('.av-host'));
      });
    }
  }

  // Markup placed in the lesson; hydrate() fills it once it is in the page.
  A.figureHtml = name => {
    const spec = F[name];
    if (!spec) return `<div class="ac-missing">Missing visual: ${esc(name)}</div>`;
    const notes = (spec.notes || []).map((n, i) => `<li><span class="av-noteno">${i + 1}</span><span>${A.inline(n)}</span></li>`).join('');
    const kind = spec.type === 'widget' ? 'Interactive' : spec.type === 'spot' ? 'Practice' : spec.tag === false ? '' : (spec.tag || 'Illustrative');
    return `<figure class="ac-figure is-${spec.type}" data-fig="${esc(name)}"><figcaption class="ac-fig-head"><span>${esc(spec.title)}</span>${kind ? `<em>${esc(kind)}</em>` : ''}</figcaption><div class="av-body"></div>${notes ? `<ol class="av-notes">${notes}</ol>` : ''}${spec.cap ? `<p class="av-cap">${A.inline(spec.cap)}</p>` : ''}</figure>`;
  };

  A.hydrate = root => root.querySelectorAll('.ac-figure[data-fig]').forEach(el => {
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    const host = el.querySelector('.av-body');
    host.id = `av${++uid}`;
    try { bodyFor(F[el.dataset.fig], host); }
    catch (err) { console.error(`[Academy] visual "${el.dataset.fig}" failed:`, err); host.innerHTML = '<div class="ac-missing">This visual could not be drawn.</div>'; }
  });

  A.viz = { mount, drawCandles, drawLine, drawBars, payoffSvg, payoffFacts, payoffAt, payoffStats, ticks, fmtNum, money, clamp, col, legend, label, r1 };
})();
