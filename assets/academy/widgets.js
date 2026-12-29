/* =====================================================================
   TRADEPRINT ACADEMY · interactive tools
   Each widget is  A._widgets.name = (host, spec) => {}  and is placed in a
   lesson through a figure of type "widget". They are teaching aids: every
   number is worked out in the browser and nothing is saved.
   ===================================================================== */
(function () {
  'use strict';

  const A = window.TPAcademy, V = A.viz, esc = A.esc;
  const W = A._widgets = {};
  const { money, fmtNum, clamp } = V;

  // ── shared control layout ────────────────────────────────────────
  // fields: [key, label, type, value, min, max, step, format] | [key, label, 'select', value, [[v, text]...]]
  let n = 0;
  function build(host, fields, render) {
    const id = `aw${++n}`, state = {};
    host.classList.add('aw');
    host.innerHTML = `<div class="aw-controls">${fields.map(f => {
      const [k, label, type, value] = f;
      state[k] = value;
      const fid = `${id}-${k}`;
      if (type === 'select') return `<div class="aw-field"><label for="${fid}">${esc(label)}</label><select id="${fid}" data-k="${k}">${f[4].map(o => `<option value="${esc(o[0])}"${String(o[0]) === String(value) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select></div>`;
      const fmt = f[7] || (v => v);
      if (type === 'range') return `<div class="aw-field"><label for="${fid}">${esc(label)} <output id="${fid}-o">${esc(fmt(value))}</output></label><input type="range" id="${fid}" data-k="${k}" min="${f[4]}" max="${f[5]}" step="${f[6]}" value="${value}"/></div>`;
      return `<div class="aw-field"><label for="${fid}">${esc(label)}</label><input type="number" inputmode="decimal" id="${fid}" data-k="${k}" min="${f[4]}" max="${f[5]}" step="${f[6]}" value="${value}"/></div>`;
    }).join('')}</div><div class="aw-out"></div>`;
    const out = host.querySelector('.aw-out');
    const run = () => render(state, out);
    if (typeof enhanceSelect === 'function') host.querySelectorAll('select').forEach(enhanceSelect);
    const onEdit = e => {
      const k = e.target.dataset.k;
      if (!k) return;
      const f = fields.find(x => x[0] === k);
      if (f[2] === 'select') state[k] = e.target.value;
      else {
        const v = parseFloat(e.target.value);
        if (!Number.isFinite(v)) return;
        state[k] = clamp(v, f[4], f[5]);
        const o = document.getElementById(`${id}-${k}-o`);
        if (o) o.textContent = (f[7] || (x => x))(state[k]);
      }
      run();
    };
    host.addEventListener('input', onEdit);
    host.addEventListener('change', onEdit);
    run();
    return { state, run, out, id };
  }

  const stat = (label, value, tone) => `<div class="aw-stat${tone ? ` is-${tone}` : ''}"><span>${esc(label)}</span><b>${esc(value)}</b></div>`;
  const stats = list => `<div class="aw-stats">${list.map(s => stat(...s)).join('')}</div>`;
  const say = html => `<p class="aw-say" aria-live="polite">${html}</p>`;

  // Charts inside widgets: draw at the current width, and again on resize.
  function chart(out, key, svgFor) {
    let el = out.querySelector(`[data-c="${key}"]`);
    if (!el) { el = document.createElement('div'); el.dataset.c = key; el.className = 'av-host'; out.append(el); }
    el._draw = svgFor;
    if (!el._ro) el._ro = V.mount(el, w => { el.innerHTML = el._draw(w); });
    else el._ro();
    return el;
  }
  function html(out, key, markup) {
    let el = out.querySelector(`[data-h="${key}"]`);
    if (!el) { el = document.createElement('div'); el.dataset.h = key; out.append(el); }
    el.innerHTML = markup;
  }

  // ── Black-Scholes (European, no dividends) ───────────────────────
  const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function cdf(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const p = 1 - pdf(x) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? p : 1 - p;
  }
  function bs(type, S, K, days, iv, r = 0.04) {
    const T = Math.max(days, 0) / 365, intrinsic = Math.max(0, type === 'call' ? S - K : K - S);
    if (T <= 0 || iv <= 0) return { price: intrinsic, delta: type === 'call' ? (S > K ? 1 : 0) : (S < K ? -1 : 0), gamma: 0, theta: 0, vega: 0, rho: 0 };
    const sq = Math.sqrt(T), d1 = (Math.log(S / K) + (r + iv * iv / 2) * T) / (iv * sq), d2 = d1 - iv * sq, df = Math.exp(-r * T), c = type === 'call' ? 1 : -1;
    return {
      price: c * (S * cdf(c * d1) - K * df * cdf(c * d2)),
      delta: type === 'call' ? cdf(d1) : cdf(d1) - 1,
      gamma: pdf(d1) / (S * iv * sq),
      theta: (-(S * pdf(d1) * iv) / (2 * sq) - c * r * K * df * cdf(c * d2)) / 365,
      vega: S * pdf(d1) * sq / 100,
      rho: c * K * T * df * cdf(c * d2) / 100
    };
  }
  A.bs = bs;

  // Small one-line chart used by several widgets.
  function curveSvg(w, { dom, fns, yf, dot, vline, ann, h = 220, xf, ymin, ymax, xl }) {
    const N = 80, L = 54, R = w - 12, T = 14, B = h - (xl ? 40 : 26), [a, b] = dom;
    const ys = fns.map(f => Array.from({ length: N + 1 }, (_, i) => f.fn(a + (b - a) * i / N)));
    let lo = ymin != null ? ymin : Math.min(...ys.flat()), hi = ymax != null ? ymax : Math.max(...ys.flat());
    if (hi - lo < 1e-9) hi = lo + 1;
    if (ymax == null) hi += (hi - lo) * 0.1;
    if (ymin == null) lo -= (hi - lo) * 0.05;
    const X = x => L + (x - a) / (b - a) * (R - L), Y = y => B - (clamp(y, lo, hi) - lo) / (hi - lo) * (B - T);
    let s = `<svg class="av-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(fns.map(f => f.name).join(' and '))}">`;
    V.ticks(lo, hi, 5).forEach(v => { s += `<line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" class="${v === 0 && lo < 0 ? 'av-zero' : 'av-grid'}"/><text x="${L - 7}" y="${Y(v) + 4}" text-anchor="end" class="av-axis">${esc(yf(v))}</text>`; });
    V.ticks(a, b, w < 480 ? 4 : 6).forEach(v => { s += `<text x="${clamp(X(v), L + 8, R - 8)}" y="${B + 17}" text-anchor="middle" class="av-axis">${esc(xf ? xf(v) : v)}</text>`; });
    if (xl) s += `<text x="${(L + R) / 2}" y="${h - 5}" text-anchor="middle" class="av-axis">${esc(xl)}</text>`;
    if (vline) s += `<line x1="${X(vline[0])}" x2="${X(vline[0])}" y1="${T}" y2="${B}" stroke="var(--text-3)" stroke-dasharray="3 4"/>${V.label(X(vline[0]) + 5, T + 10, vline[1])}`;
    fns.forEach((f, i) => { s += `<path d="${ys[i].map((y, k) => `${k ? 'L' : 'M'}${V.r1(X(a + (b - a) * k / N))} ${V.r1(Y(y))}`).join('')}" fill="none" stroke="${V.col(f.tone || ['a', 'b', 'c'][i])}" stroke-width="2"${f.dash ? ' stroke-dasharray="6 5"' : ''}/>`; });
    if (dot) s += `<circle cx="${X(clamp(dot[0], a, b))}" cy="${Y(dot[1])}" r="5" class="av-dot"/>`;
    return s + '</svg>';
  }

  // ── candle builder ───────────────────────────────────────────────
  W.candle = host => build(host, [
    ['o', 'Open', 'range', 100, 90, 110, 0.5], ['c', 'Close', 'range', 105, 90, 110, 0.5],
    ['up', 'Upper wick', 'range', 2, 0, 8, 0.5], ['dn', 'Lower wick', 'range', 1.5, 0, 8, 0.5]
  ], (s, out) => {
    const hi = Math.max(s.o, s.c) + s.up, lo = Math.min(s.o, s.c) - s.dn, body = Math.abs(s.c - s.o), range = hi - lo || 0.001;
    chart(out, 'k', w => V.drawCandles({ c: [[s.o, hi, lo, s.c]], h: 210, range: [81, 119], alt: 'The candle you built' }, Math.min(w, 260)));
    const read = body / range < 0.12 ? 'A doji: open and close are nearly equal. Neither side finished the period with a clear advantage.'
      : body / range > 0.8 ? `A strong ${s.c > s.o ? 'up' : 'down'} candle: most of the range was kept by the close, so ${s.c > s.o ? 'buyers' : 'sellers'} controlled most of the period.`
        : s.dn > body * 1.5 && s.dn > s.up * 1.5 ? 'A long lower wick: price traded well below the body, then recovered before the close. Lower prices were rejected during this period.'
          : s.up > body * 1.5 && s.up > s.dn * 1.5 ? 'A long upper wick: price traded well above the body, then gave it back before the close. Higher prices were rejected during this period.'
            : `${s.c > s.o ? 'An up' : 'A down'} candle with wicks on ${s.up && s.dn ? 'both sides' : s.up ? 'the top' : s.dn ? 'the bottom' : 'neither side'}. Direction was ${s.c > s.o ? 'up' : 'down'}, but part of the range was traded and not kept.`;
    html(out, 't', stats([['Open', fmtNum(s.o, 1)], ['High', fmtNum(hi, 1)], ['Low', fmtNum(lo, 1)], ['Close', fmtNum(s.c, 1)]]) + say(esc(read)));
  });

  // ── order fills against a fixed book ─────────────────────────────
  const BOOK = { ask: [[100.25, 12], [100.5, 20], [100.75, 34], [101, 41]], bid: [[100, 15], [99.75, 22], [99.5, 30], [99.25, 45]] };
  W.orders = host => build(host, [
    ['type', 'Order', 'select', 'market', [['market', 'Buy at market'], ['limit', 'Buy limit at 100.25'], ['passive', 'Buy limit at 100.00']]],
    ['qty', 'Contracts', 'range', 20, 1, 100, 1]
  ], (s, out) => {
    let left = s.qty, cost = 0; const used = {};
    const lim = s.type === 'market' ? Infinity : s.type === 'limit' ? 100.25 : 100;
    BOOK.ask.forEach(([p, q]) => { if (p > lim || !left) return; const t = Math.min(q, left); used[p] = t; cost += t * p; left -= t; });
    const filled = s.qty - left, avg = filled ? cost / filled : 0;
    const row = ([p, q], side) => `<tr class="${side}"><td>${side === 'is-bid' ? q : ''}</td><td>${p.toFixed(2)}</td><td>${side === 'is-ask' ? q : ''}</td><td>${used[p] ? `<b>${used[p]} filled</b>` : side === 'is-bid' && p === 100 && s.type === 'passive' ? `<b>${s.qty} waiting behind ${q}</b>` : ''}</td></tr>`;
    html(out, 'b', `<div class="ac-table-wrap"><table class="ac-table av-table is-book"><thead><tr><th>Bids</th><th>Price</th><th>Asks</th><th>Your order</th></tr></thead><tbody>${[...BOOK.ask].reverse().map(r => row(r, 'is-ask')).join('')}${BOOK.bid.map(r => row(r, 'is-bid')).join('')}</tbody></table></div>`);
    html(out, 's', stats([['Filled', `${filled} of ${s.qty}`], ['Average price', filled ? avg.toFixed(2) : 'No fill yet'], ['Slippage vs best ask', filled ? `${(avg - 100.25).toFixed(2)} pts` : 'None']]) +
      say(s.type === 'market' ? (avg > 100.251 ? 'The order was larger than the best ask, so it walked up the book. Every extra level costs more.' : 'There was enough size at the best ask, so the whole order filled at one price.')
        : s.type === 'limit' ? (left ? `The limit price held, but only ${filled} contracts were offered there. The other ${left} rest in the book and may never fill.` : 'Filled completely, and never worse than your limit.')
          : 'You are not paying the spread, but you join the back of the queue. If price moves up without trading here, you miss the trade.'));
  });

  // ── position size ────────────────────────────────────────────────
  const CON = { MNQ: [2, 0.25], NQ: [20, 0.25], MES: [5, 0.25], ES: [50, 0.25], MGC: [10, 0.1], GC: [100, 0.1], MCL: [100, 0.01], CL: [1000, 0.01] };
  W.size = host => build(host, [
    ['risk', 'Most you will lose on this trade ($)', 'number', 200, 1, 100000, 10],
    ['stop', 'Stop distance (points)', 'number', 20, 0.01, 1000, 0.25],
    ['con', 'Contract', 'select', 'MNQ', Object.keys(CON).map(k => [k, `${k} ($${CON[k][0]} per point)`])]
  ], (s, out) => {
    const pv = CON[s.con][0], per = s.stop * pv, q = Math.floor(s.risk / per + 1e-9);
    html(out, 's', stats([['Risk per contract', money(per, per % 1 ? 2 : 0)], ['Contracts', String(q)], ['Actual risk', money(q * per, (q * per) % 1 ? 2 : 0)], ['Unused risk', money(s.risk - q * per, 0)]]) +
      say(q ? `${money(s.risk)} ÷ (${s.stop} points × $${pv}) = ${fmtNum(s.risk / per, 2)}, rounded <b>down</b> to ${q}. Rounding up would break your own limit.`
        : 'One contract already risks more than your limit. The honest answers are a smaller contract, a different trade, or no trade. Not a tighter stop chosen only to make the size fit.'));
  });

  // ── futures P&L ──────────────────────────────────────────────────
  W.pnl = host => build(host, [
    ['con', 'Contract', 'select', 'MNQ', Object.keys(CON).map(k => [k, k])], ['side', 'Side', 'select', 'long', [['long', 'Long'], ['short', 'Short']]],
    ['q', 'Contracts', 'number', 2, 1, 500, 1], ['pts', 'Points moved in price', 'number', 15, -2000, 2000, 0.25], ['fee', 'Fees per contract, round trip ($)', 'number', 1.2, 0, 20, 0.1]
  ], (s, out) => {
    const [pv, tick] = CON[s.con], gross = s.pts * pv * s.q * (s.side === 'long' ? 1 : -1), fee = s.fee * s.q, net = gross - fee;
    html(out, 's', stats([['Ticks', fmtNum(Math.abs(s.pts) / tick, 0)], ['Gross', money(gross, 2), gross < 0 ? 'neg' : 'pos'], ['Fees', money(-fee, 2)], ['Net', money(net, 2), net < 0 ? 'neg' : 'pos']]) +
      say(`${s.pts} points × $${pv} per point × ${s.q} contract${s.q === 1 ? '' : 's'}${s.side === 'short' ? ', reversed because you are short' : ''} = ${money(gross, 2)} before fees. Fees here are an example. Use your own broker's rate.`));
  });

  // ── expectancy and equity paths ──────────────────────────────────
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  W.expect = host => {
    let seed = 7;
    const ui = build(host, [
      ['wr', 'Win rate', 'range', 45, 20, 80, 1, v => `${v}%`], ['rr', 'Average win, in R', 'range', 1.8, 0.5, 5, 0.1, v => `${v}R`], ['n', 'Trades', 'range', 100, 20, 300, 10]
    ], (s, out) => {
      const p = s.wr / 100, e = p * s.rr - (1 - p), be = 100 / (1 + s.rr), r = rng(seed * 1000 + 17);
      const paths = Array.from({ length: 12 }, () => { let v = 0; const o = [0]; for (let i = 0; i < s.n; i++) { v += r() < p ? s.rr : -1; o.push(v); } return o; });
      const flat = paths.flat(), lo = Math.min(...flat, 0), hi = Math.max(...flat, 1), ends = paths.map(q => q[s.n]).sort((a, b) => a - b);
      chart(out, 'e', w => {
        const h = 230, L = 46, R = w - 10, X = i => L + i / s.n * (R - L), Y = v => 10 + (hi - v) / (hi - lo) * (h - 36);
        return `<svg class="av-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Twelve simulated equity paths with the same win rate and payoff">` + V.ticks(lo, hi, 5).map(v => `<line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" class="${v === 0 ? 'av-zero' : 'av-grid'}"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" class="av-axis">${v}R</text>`).join('') +
          paths.map((q, k) => `<path d="${q.map((v, i) => `${i ? 'L' : 'M'}${V.r1(X(i))} ${V.r1(Y(v))}`).join('')}" fill="none" stroke="${V.col(q[s.n] >= 0 ? 'a' : 'b')}" stroke-width="1.5" opacity="${k ? 0.55 : 1}"/>`).join('') + `<text x="${(L + R) / 2}" y="${h - 4}" text-anchor="middle" class="av-axis">Trades (simulated)</text></svg>`;
      });
      html(out, 's', stats([['Expectancy per trade', `${e >= 0 ? '+' : ''}${e.toFixed(2)}R`, e < 0 ? 'neg' : 'pos'], ['Breakeven win rate', `${be.toFixed(1)}%`], ['Worst of 12 paths', `${ends[0].toFixed(0)}R`], ['Best of 12 paths', `${ends[11].toFixed(0)}R`]]) +
        `<button type="button" class="btn-secondary aw-btn" data-again>Run 12 new paths</button>` + say('Every path uses the same win rate and the same payoff. Only the order of wins and losses changes.'));
    });
    host.addEventListener('click', e => { if (e.target.closest('[data-again]')) { seed++; ui.run(); } });
  };

  // ── recovery from a loss ─────────────────────────────────────────
  W.recover = host => build(host, [['d', 'Account drawdown', 'range', 25, 1, 80, 1, v => `${v}%`]], (s, out) => {
    const need = d => d / (100 - d) * 100;
    chart(out, 'r', w => curveSvg(w, { dom: [0, 80], ymin: 0, ymax: 420, fns: [{ name: 'Gain needed to get back to even', fn: need, tone: 'b' }, { name: 'Loss', fn: x => x, tone: 'a', dash: true }], yf: v => `${v}%`, xf: v => `${v}%`, dot: [s.d, need(s.d)], xl: 'Drawdown' }));
    html(out, 's', stats([['You lost', `${s.d}%`], ['Gain needed to break even', `${need(s.d).toFixed(1)}%`]]) + say(`A $10,000 account that falls ${s.d}% holds ${money(10000 * (1 - s.d / 100))}. Getting back to $10,000 takes a ${need(s.d).toFixed(1)}% gain on what is left.`));
  });

  // ── VIX to expected move ─────────────────────────────────────────
  W.vixmove = host => build(host, [['v', 'VIX', 'range', 16, 8, 80, 0.5], ['p', 'S&P 500 level (example)', 'number', 6000, 100, 50000, 10]], (s, out) => {
    const m = d => s.v / 100 * Math.sqrt(d / 252), d1 = m(1);
    html(out, 's', stats([['1 day', `±${(d1 * 100).toFixed(2)}%`], ['1 week', `±${(m(5) * 100).toFixed(2)}%`], ['1 month', `±${(m(21) * 100).toFixed(2)}%`], ['1 day in points', `±${fmtNum(s.p * d1, 0)}`]]));
    chart(out, 'n', w => {
      const h = 170, L = 10, R = w - 10, B = h - 24, sd = d1 * 100, X = x => (L + R) / 2 + x / 3.4 * (R - L) / 2, Y = y => B - y / 0.4 * (B - 16);
      const curve = (a, b) => Array.from({ length: 41 }, (_, i) => { const x = a + (b - a) * i / 40; return `${i ? 'L' : 'M'}${V.r1(X(x))} ${V.r1(Y(pdf(x)))}`; }).join('');
      return `<svg class="av-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Normal curve of one-day moves"><path d="${curve(-1, 1)}L${X(1)} ${B}L${X(-1)} ${B}Z" fill="${V.col('a')}" opacity="0.2"/><path d="${curve(-3.3, 3.3)}" fill="none" stroke="${V.col('a')}" stroke-width="2"/><line x1="${L}" x2="${R}" y1="${B}" y2="${B}" class="av-zero"/>` +
        [-2, -1, 0, 1, 2].map(k => `<text x="${X(k)}" y="${h - 6}" text-anchor="middle" class="av-axis">${k ? `${k > 0 ? '+' : ''}${(k * sd).toFixed(1)}%` : '0%'}</text>`).join('') + V.label(X(0), Y(0.17), 'about 68% of days', { anchor: 'middle' }) + '</svg>';
    });
    html(out, 't', say('The curve assumes returns follow a normal distribution. Real markets have fatter tails, so very large days happen more often than this picture suggests. The number says nothing about direction.'));
  });

  // ── dealer hedging ───────────────────────────────────────────────
  W.hedge = host => build(host, [
    ['side', 'Dealer position', 'select', 'short', [['long', 'Long gamma (positive)'], ['short', 'Short gamma (negative)']]],
    ['mv', 'Index move (points)', 'range', -10, -30, 30, 1, v => `${v > 0 ? '+' : ''}${v}`], ['g', 'Position gamma (deltas per point)', 'range', 400, 50, 1000, 50, v => fmtNum(v)]
  ], (s, out) => {
    const dd = s.g * s.mv * (s.side === 'long' ? 1 : -1), trade = -dd, buy = trade > 0;
    const same = s.mv === 0 ? null : (trade > 0) === (s.mv > 0);
    html(out, 's', stats([['Price moved', `${s.mv > 0 ? 'Up' : s.mv < 0 ? 'Down' : 'Flat'} ${Math.abs(s.mv)}`], ['Dealer delta changed by', `${dd > 0 ? '+' : ''}${fmtNum(dd)}`], ['Hedge to get back to neutral', s.mv ? `${buy ? 'Buy' : 'Sell'} ${fmtNum(Math.abs(trade))}` : 'Nothing', s.mv ? (buy ? 'pos' : 'neg') : '']]) +
      `<div class="aw-verdict ${same ? 'is-with' : 'is-against'}">${s.mv === 0 ? 'Move the index to see the hedge.' : same ? 'The hedge trades <b>with</b> the move. It adds pressure in the same direction.' : 'The hedge trades <b>against</b> the move. It leans on the market and slows it down.'}</div>` +
      say('Simplified: gamma is held constant and the dealer re-hedges fully at once. Real dealers net exposures, hedge in steps, and use other options too.'));
  });

  // ── Greeks explorer ──────────────────────────────────────────────
  const GF = { price: ['Option value', v => money(v, 2)], delta: ['Delta', v => v.toFixed(2)], gamma: ['Gamma', v => v.toFixed(3)], theta: ['Theta per day', v => v.toFixed(3)], vega: ['Vega per 1 vol point', v => v.toFixed(3)], rho: ['Rho per 1% in rates', v => v.toFixed(3)] };
  W.greeks = (host, spec) => build(host, [
    ['t', 'Type', 'select', 'call', [['call', 'Call'], ['put', 'Put']]], ['m', 'Show on chart', 'select', spec.show || 'delta', Object.keys(GF).map(k => [k, GF[k][0]])],
    ['S', 'Stock price', 'range', 100, 70, 130, 0.5, v => `$${v}`], ['d', 'Days to expiration', 'range', spec.days || 30, 1, 180, 1], ['iv', 'Implied volatility', 'range', 25, 5, 100, 1, v => `${v}%`]
  ], (s, out) => {
    const g = bs(s.t, s.S, 100, s.d, s.iv / 100), intr = Math.max(0, s.t === 'call' ? s.S - 100 : 100 - s.S);
    chart(out, 'g', w => curveSvg(w, { dom: [70, 130], fns: [{ name: `${GF[s.m][0]} at ${s.d} days`, fn: x => bs(s.t, x, 100, s.d, s.iv / 100)[s.m] }], yf: GF[s.m][1], xf: v => `$${v}`, dot: [s.S, g[s.m]], vline: [100, 'Strike 100'], xl: `${GF[s.m][0]} by stock price` }));
    html(out, 's', stats([['Value', money(g.price, 2)], ['Intrinsic', money(intr, 2)], ['Extrinsic', money(Math.max(0, g.price - intr), 2)], ['Delta', g.delta.toFixed(2)], ['Gamma', g.gamma.toFixed(3)], ['Theta', g.theta.toFixed(3)], ['Vega', g.vega.toFixed(3)], ['Rho', g.rho.toFixed(3)]]) +
      say('Black-Scholes estimate for a $100 strike, 4% interest rate, no dividends. Per share: multiply by 100 for one standard contract.'));
  });

  // ── payoff explorer ──────────────────────────────────────────────
  const iv0 = 0.25, prem = (t, k, S = 100, d = 30) => bs(t, S, k, d, iv0).price;
  const L = (t, k, q) => [t, k, q, prem(t, k)];
  const STRATS = {
    longcall: ['Long call', [L('call', 100, 1)], 'You pay the premium. The most you can lose is that premium.'],
    longput: ['Long put', [L('put', 100, 1)], 'Gains when price falls far enough to cover the premium.'],
    covered: ['Covered call', [['stock', 100, 1, 0], L('call', 105, -1)], 'You own 100 shares and sell upside above the strike. The premium only cushions a fall. It does not stop one.'],
    csp: ['Cash-secured put', [L('put', 95, -1)], 'You collect premium and take on the obligation to buy at the strike, even if the stock is far below it.'],
    bullcall: ['Bull call spread', [L('call', 100, 1), L('call', 110, -1)], 'The sold call lowers the cost and also caps the gain.'],
    bearput: ['Bear put spread', [L('put', 100, 1), L('put', 90, -1)], 'The mirror image: defined cost, defined maximum gain, bearish.'],
    bullput: ['Bull put spread (credit)', [L('put', 95, -1), L('put', 90, 1)], 'You collect a credit. The bought put limits the loss if you are wrong.'],
    condor: ['Iron condor', [L('put', 90, 1), L('put', 95, -1), L('call', 105, -1), L('call', 110, 1)], 'Two credit spreads. Wins if price stays in the middle, with a loss that is usually larger than the credit.'],
    straddle: ['Long straddle', [L('call', 100, 1), L('put', 100, 1)], 'Needs a big move in either direction. Time decay and falling volatility both hurt it.'],
    shortcall: ['Short call (uncovered)', [L('call', 105, -1)], 'Limited premium against a loss with no upper limit. Shown so you can see why brokers restrict it.']
  };
  W.payoff = (host, spec) => {
    const keys = spec.only || Object.keys(STRATS);
    build(host, [
      ['k', 'Strategy', 'select', spec.start || keys[0], keys.map(k => [k, STRATS[k][0]])], ['S', 'Stock price', 'range', 100, 75, 125, 0.5, v => `$${v}`],
      ['d', 'Days left', 'range', 30, 0, 30, 1], ['iv', 'Implied volatility', 'range', 25, 5, 80, 1, v => `${v}%`]
    ], (s, out) => {
      const [name, legs, note] = STRATS[s.k];
      const now = x => legs.reduce((t, l) => t + (l[0] === 'stock' ? l[2] * (x - l[1]) : l[2] * (bs(l[0], x, l[1], s.d, s.iv / 100).price - l[3])), 0) * 100;
      chart(out, 'p', w => V.payoffSvg({ legs, dom: [75, 125], spot: s.S, alt: `${name} profit and loss` }, w, s.d ? now : null));
      const v = now(s.S), e = V.payoffAt(legs, s.S);
      html(out, 's', `<div class="av-legend"><span><i style="--k:var(--success)"></i>At expiration</span>${s.d ? `<span><i class="is-dash" style="--k:var(--ac-s1)"></i>With ${s.d} days left (model)</span>` : ''}</div>` + V.payoffFacts(legs) + stats([[`Now, at $${s.S}`, money(v), v < 0 ? 'neg' : 'pos'], [`At expiration, at $${s.S}`, money(e), e < 0 ? 'neg' : 'pos']]) + say(`${esc(note)} Premiums come from a pricing model (stock at $100, 30 days, 25% volatility), one contract per leg, before fees.`));
    });
  };

  // ── prop firm drawdown explorer ──────────────────────────────────
  // Each day: [highest open profit, lowest open profit, closing profit], all relative to that day's start.
  const DD = {
    giveback: ['Big open profit, given back', [[600, -200, 400], [500, -300, 300], [2100, -800, 200], [200, -700, -500], [600, -200, 500], [300, -500, -300], [700, -100, 600]]],
    steady: ['Steady small gains', [[300, -150, 200], [350, -200, 250], [250, -300, -150], [400, -100, 300], [350, -200, 200], [300, -250, -100], [450, -100, 350]]],
    slump: ['Strong start, then a slump', [[900, -100, 800], [800, -200, 700], [700, -100, 600], [100, -700, -600], [200, -800, -700], [100, -900, -800], [400, -200, 300]]],
    early: ['Early losses', [[100, -700, -600], [200, -600, -500], [150, -500, -400], [500, -200, 400], [600, -100, 500], [700, -200, 600], [500, -100, 400]]]
  };
  const MODES = { static: 'Static', eod: 'End-of-day trailing', intra: 'Intraday trailing' };
  function ddRun(days, size, dd, mode, lock) {
    let bal = size, floor = size - dd, peak = size, dead = null;
    const path = [[0, size, floor]];
    days.forEach(([up, dn, cl], i) => {
      if (dead) return;
      // Within the day: high first, then low, then close.
      const steps = [[i + 0.33, bal + up], [i + 0.66, bal + dn], [i + 1, bal + cl]];
      steps.forEach(([x, eq]) => {
        if (dead) return;
        if (mode === 'intra') { peak = Math.max(peak, eq); floor = Math.max(floor, Math.min(peak - dd, lock ? size : Infinity)); }
        const hit = eq <= floor;
        path.push([x, hit ? floor : eq, floor]);
        if (hit) dead = i + 1;
      });
      if (dead) return;
      bal += cl;
      if (mode === 'eod') { peak = Math.max(peak, bal); floor = Math.max(floor, Math.min(peak - dd, lock ? size : Infinity)); path.push([i + 1, bal, floor]); }
    });
    return { path, dead, bal, floor };
  }
  A.ddRun = ddRun;
  W.drawdown = host => build(host, [
    ['sc', 'Trading week', 'select', 'giveback', Object.keys(DD).map(k => [k, DD[k][0]])], ['mode', 'Drawdown type', 'select', 'eod', Object.keys(MODES).map(k => [k, MODES[k]])],
    ['dd', 'Maximum drawdown', 'range', 2000, 1000, 3000, 100, v => money(v)], ['lock', 'Floor stops at starting balance', 'select', 'yes', [['yes', 'Yes'], ['no', 'No']]]
  ], (s, out) => {
    const size = 50000, days = DD[s.sc][1], res = ddRun(days, size, s.dd, s.mode, s.lock === 'yes');
    const all = res.path.flatMap(p => [p[1], p[2]]), lo = Math.min(...all) - 300, hi = Math.max(...all) + 400;
    chart(out, 'd', w => {
      const h = 250, L = 58, R = w - 10, X = x => L + x / days.length * (R - L), Y = v => 12 + (hi - v) / (hi - lo) * (h - 40);
      const eq = res.path.map((p, i) => `${i ? 'L' : 'M'}${V.r1(X(p[0]))} ${V.r1(Y(p[1]))}`).join('');
      const fl = res.path.map((p, i) => i ? `H${V.r1(X(p[0]))}V${V.r1(Y(p[2]))}` : `M${V.r1(X(p[0]))} ${V.r1(Y(p[2]))}`).join(''), last = res.path[res.path.length - 1];
      return `<svg class="av-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Account equity and the drawdown floor over the week">` + V.ticks(lo, hi, 5).map(v => `<line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" class="av-grid"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" class="av-axis">${money(v)}</text>`).join('') + days.map((_, i) => `<text x="${X(i + 0.5)}" y="${h - 6}" text-anchor="middle" class="av-axis">${w < 420 ? '' : 'Day '}${i + 1}</text>`).join('') +
        `<path d="${fl}V${h - 28}H${X(0)}Z" fill="${V.col('neg')}" opacity="0.1"/><path d="${fl}" fill="none" stroke="${V.col('neg')}" stroke-width="2"/><path d="${eq}" fill="none" stroke="${V.col('a')}" stroke-width="2" stroke-linejoin="round"/><circle cx="${X(last[0])}" cy="${Y(last[1])}" r="5" class="av-dot"/></svg>`;
    });
    html(out, 's', `<div class="av-legend"><span><i style="--k:var(--ac-s1)"></i>Account equity, including open trades</span><span><i style="--k:var(--danger)"></i>Drawdown floor</span></div>` +
      `<div class="aw-verdict ${res.dead ? 'is-with' : 'is-against'}">${res.dead ? `<b>Failed on day ${res.dead}.</b> Equity touched the floor at ${money(res.floor)}.` : `<b>Survived.</b> Balance ${money(res.bal)}, floor ${money(res.floor)}, room left ${money(res.bal - res.floor)}.`}</div>` +
      stats(Object.keys(MODES).map(m => { const r = ddRun(days, size, s.dd, m, s.lock === 'yes'); return [MODES[m], r.dead ? `Fails day ${r.dead}` : 'Survives', r.dead ? 'neg' : 'pos']; })) +
      say('The trades are identical in all three cases. Only the drawdown rule changes. Illustrative $50,000 account. Each day assumes the high came before the low.'));
  });

  // ── consistency rule ─────────────────────────────────────────────
  W.consistency = host => build(host, [['best', 'Best day ($)', 'number', 1400, 0, 100000, 50], ['tot', 'Total profit ($)', 'number', 3000, 1, 1000000, 50], ['lim', 'Best day may be at most', 'range', 50, 15, 60, 5, v => `${v}%`]], (s, out) => {
    const best = Math.min(s.best, s.tot), pct = best / s.tot * 100, need = best / (s.lim / 100), ok = pct <= s.lim;
    html(out, 's', `<div class="aw-meter"><i style="width:${Math.min(100, pct)}%" class="${ok ? '' : 'is-over'}"></i><em style="left:${s.lim}%"></em></div>` + stats([['Best day share', `${pct.toFixed(1)}%`, ok ? 'pos' : 'neg'], ['Total profit needed', money(need)], ['Still to earn', money(Math.max(0, need - s.tot))]]) +
      say(ok ? 'Within the example limit. A bigger best day later would change that.' : `One day made up too much of the total. Without a bigger day, you would need ${money(need)} in total before this passes.`));
  });

  // ── losing streaks ───────────────────────────────────────────────
  // Exact chance of at least one run of k losses in n independent trades.
  function streakP(nT, k, q) {
    let st = new Array(k).fill(0), hit = 0; st[0] = 1;
    for (let i = 0; i < nT; i++) {
      const nx = new Array(k).fill(0);
      for (let j = 0; j < k; j++) { nx[0] += st[j] * (1 - q); if (j + 1 === k) hit += st[j] * q; else nx[j + 1] += st[j] * q; }
      st = nx;
    }
    return hit;
  }
  A.streakP = streakP;
  W.streak = host => build(host, [['wr', 'Win rate', 'range', 50, 25, 80, 1, v => `${v}%`], ['n', 'Trades', 'range', 100, 20, 500, 10], ['r', 'Risk per trade', 'range', 1, 0.25, 5, 0.25, v => `${v}%`]], (s, out) => {
    const q = 1 - s.wr / 100, it = [3, 4, 5, 6, 7, 8, 10].map(k => [`${k} in a row`, streakP(s.n, k, q) * 100, 'a', `${((1 - Math.pow(1 - s.r / 100, k)) * 100).toFixed(1)}% drawdown`]);
    chart(out, 's', w => V.drawBars({ items: it, f: v => `${v < 1 && v > 0 ? '<1' : v > 99 && v < 100 ? '>99' : Math.round(v)}%`, alt: 'Chance of at least one losing streak' }, w));
    html(out, 't', say(`Chance of seeing <b>at least one</b> losing streak of each length in ${s.n} trades, and what that streak costs at ${s.r}% risk per trade. Assumes every trade is independent with the same win rate.`));
  });

  // ── indicator of premium and discount ────────────────────────────
  W.fib = host => build(host, [['lo', 'Range low', 'number', 21000, 1, 1000000, 5], ['hi', 'Range high', 'number', 21200, 1, 1000000, 5], ['dir', 'Leg direction', 'select', 'up', [['up', 'Up (looking for longs)'], ['dn', 'Down (looking for shorts)']]]], (s, out) => {
    if (s.hi <= s.lo) return html(out, 's', say('The range high must be above the range low.'));
    const r = s.hi - s.lo, at = f => s.dir === 'up' ? s.hi - r * f : s.lo + r * f, f2 = v => fmtNum(v, 2);
    html(out, 's', stats([['Equilibrium (50%)', f2(at(0.5))], ['62%', f2(at(0.62))], ['70.5%', f2(at(0.705))], ['79%', f2(at(0.79))]]) + say(s.dir === 'up' ? `Below ${f2(at(0.5))} is the discount half. The OTE band runs from ${f2(at(0.79))} up to ${f2(at(0.62))}.` : `Above ${f2(at(0.5))} is the premium half. The OTE band runs from ${f2(at(0.62))} up to ${f2(at(0.79))}.`));
  });

  A.STRATS = STRATS;
})();
