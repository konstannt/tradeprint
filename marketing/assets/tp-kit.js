/* =====================================================================
   TRADEPRINT STUDIO KIT
   Shared by /marketing (Marketing Studio) and /marketing/video (Video Studio).

   What is in here
     1. Config        paths, fonts, brand mark
     2. Formats       the dashboard's own number and date formats
     3. Sample data   one made-up trade history. Every number on every screen is
                      worked out from it, so the screens always agree.
     4. Screens       today's Tradeprint UI: the dashboard's own markup and CSS,
                      filled with sample data. Edit a screen here and both
                      studios change.
     5. Facts         features, plans, prices and Academy courses
     6. Art           fingerprint, themes
     7. Shared UI     the studios' own controls

   Static file. No Supabase, no tokens, no user data.
   ===================================================================== */
window.TPKit = (() => {
  'use strict';
  const VERSION = '3.0';

  /* ============================================================
     1. CONFIG
     ============================================================ */
  // Works at /marketing, /marketing/ and /marketing/index.html (and the same for /marketing/video)
  const PAGE_DIR = (() => {
    const p = location.pathname;
    if (p.endsWith('/')) return p;
    if (/\.html?$/i.test(p)) return p.replace(/[^/]*$/, '');
    return p + '/';
  })();
  const ROOT = PAGE_DIR.replace(/video\/$/, '');   // the /marketing/ folder

  const FONT_CDN = {
    sans: 'https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans@5.3.0/files/',
    cond: 'https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-condensed@5.3.0/files/'
  };
  const FONT_FACES = [
    ['TP Plex', 400, 'normal', 'ibm-plex-sans-latin-400-normal.woff2', 'sans'],
    ['TP Plex', 400, 'italic', 'ibm-plex-sans-latin-400-italic.woff2', 'sans'],
    ['TP Plex', 500, 'normal', 'ibm-plex-sans-latin-500-normal.woff2', 'sans'],
    ['TP Plex', 600, 'normal', 'ibm-plex-sans-latin-600-normal.woff2', 'sans'],
    ['TP Plex', 700, 'normal', 'ibm-plex-sans-latin-700-normal.woff2', 'sans'],
    ['TP Plex Condensed', 500, 'normal', 'ibm-plex-sans-condensed-latin-500-normal.woff2', 'cond'],
    ['TP Plex Condensed', 600, 'normal', 'ibm-plex-sans-condensed-latin-600-normal.woff2', 'cond']
  ];
  const FONT_UI = "'TP Plex', 'IBM Plex Sans', 'Segoe UI', system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif";
  const FONT_NUM = "'TP Plex Condensed', 'IBM Plex Sans Condensed', 'TP Plex', 'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif";

  function bufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(binary);
  }

  // Fonts load once, from /marketing/assets/fonts first, then jsDelivr. They are embedded into every export.
  const fonts = { css: '', ok: false, ready: null };
  async function loadFace([family, weight, style, file, cdn]) {
    for (const url of [ROOT + 'assets/fonts/' + file, FONT_CDN[cdn] + file]) {
      try {
        const res = await fetch(url, { cache: 'force-cache' });
        if (!res.ok) continue;
        const buf = await res.arrayBuffer();
        const b = new Uint8Array(buf, 0, 4);
        if (b[0] !== 0x77 || b[1] !== 0x4f || b[2] !== 0x46 || b[3] !== 0x32) continue;   // "wOF2"
        const ff = new FontFace(family, buf, { weight: String(weight), style });
        await ff.load();
        document.fonts.add(ff);
        return `@font-face{font-family:'${family}';src:url(data:font/woff2;base64,${bufferToBase64(buf)}) format('woff2');font-weight:${weight};font-style:${style};}`;
      } catch (err) {}
    }
    return '';
  }
  fonts.ready = Promise.race([
    Promise.all(FONT_FACES.map(loadFace)).then(css => {
      fonts.css = css.join('');
      fonts.ok = css.every(Boolean);
      if (!fonts.ok) console.warn('[Studio] Some IBM Plex weights could not be loaded. Using system fonts for those.');
      return fonts.ok;
    }),
    new Promise(r => setTimeout(() => r(false), 9000))
  ]);

  // Third-party code, pinned. A file whose SHA-384 does not match is never run.
  const DEPS = {
    mediabunny: {
      name: 'Mediabunny 1.61.0', kind: 'module',
      urls: ['video/mediabunny-1.61.0.min.mjs', 'video/vendor/mediabunny-1.61.0.min.mjs'], cdn: 'https://cdn.jsdelivr.net/npm/mediabunny@1.61.0/dist/bundles/mediabunny.min.mjs',
      sha384: 'dgXqh40lPRThVN6GITp7isudOPkdn0tmG6I1Q82V90ioA/xmApk2YnPzIZJ/hOWL'
    },
    aac: {
      name: 'Mediabunny AAC encoder 1.61.0', kind: 'script', global: 'MediabunnyAacEncoder',
      urls: ['video/mediabunny-aac-encoder-1.61.0.min.js', 'video/vendor/mediabunny-aac-encoder-1.61.0.min.js'], cdn: 'https://cdn.jsdelivr.net/npm/@mediabunny/aac-encoder@1.61.0/dist/bundles/mediabunny-aac-encoder.min.js',
      sha384: 'MBbjZwlrQ2jU7YnwTG7HKBJWxFFnFQrXoCw0frcgYObRmT3/zpBMTMHjANZimKoT'
    },
    screenshot: {
      name: 'modern-screenshot 4.7.0', kind: 'script', global: 'modernScreenshot',
      urls: ['video/modern-screenshot-4.7.0.js', 'assets/vendor/modern-screenshot-4.7.0.js', 'video/vendor/modern-screenshot-4.7.0.js'], cdn: 'https://cdn.jsdelivr.net/npm/modern-screenshot@4.7.0/dist/index.js',
      sha384: '5Ua3TI0kiMYH8QdNy+vc5IWS3MTa2DzQEm/uKFDQ+/biJctek9hiSP6moIm2PVog'
    }
  };
  const depCache = {};
  function injectScript(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = src;
      el.onload = () => resolve();
      el.onerror = () => { el.remove(); reject(new Error('Could not run ' + src)); };
      document.head.appendChild(el);
    });
  }
  function loadDep(key) {
    if (depCache[key]) return depCache[key];
    const dep = DEPS[key];
    depCache[key] = (async () => {
      if (dep.global && window[dep.global]) return window[dep.global];
      const problems = [];
      for (const url of [...dep.urls.map(u => ROOT + u), dep.cdn]) {
        try {
          const res = await fetch(url, { cache: 'force-cache' });
          if (!res.ok) { problems.push(`${url}: HTTP ${res.status}`); continue; }
          const buf = await res.arrayBuffer();
          if (window.crypto && crypto.subtle) {
            const hash = bufferToBase64(await crypto.subtle.digest('SHA-384', buf));
            if (hash !== dep.sha384) { problems.push(`${url}: file hash does not match`); continue; }
          }
          const blobUrl = URL.createObjectURL(new Blob([buf], { type: 'text/javascript' }));
          if (dep.kind === 'module') return await import(blobUrl);
          await injectScript(blobUrl);
          if (window[dep.global]) return window[dep.global];
        } catch (err) { problems.push(`${url}: ${err.message || err}`); }
      }
      console.warn(`[Studio] ${dep.name} could not be loaded`, problems);
      throw new Error(`${dep.name} could not be loaded. Check your connection and try again.`);
    })().catch(err => { delete depCache[key]; throw err; });
    return depCache[key];
  }

  // Vector trace of the official TP mark, in a 649 x 705 box
  const MARK = { w: 649, h: 705, d: 'M327.15 704.49C345.97 701.21 361.05 686.13 365.4 666.24C366.15 662.83 366.15 662.83 366.19 479.5C366.22 378.67 366.34 295.7 366.47 295.13C366.82 293.56 368 292.68 374 289.49C377.02 287.89 381.98 285.19 385 283.5C388.02 281.81 392.6 279.33 395.17 277.99C397.73 276.66 401.03 274.85 402.5 273.99C403.97 273.12 407.94 270.91 411.33 269.08C419.48 264.7 426.15 261 429.83 258.83C435.4 255.55 442.14 251.77 447.5 248.93C450.43 247.37 454.48 245.12 456.5 243.93C458.52 242.73 461.37 241.11 462.83 240.32C483.18 229.3 486.89 226 492.84 213.57C504.3 189.65 492.59 159.6 467.6 148.77C456.6 144 446.08 145.15 432.83 152.57C424.69 157.13 420.23 159.59 414.06 162.91C411.07 164.52 406.42 167.08 403.73 168.61C401.04 170.14 393.06 174.55 386 178.4C372.21 185.93 365.64 189.56 359.83 192.84C357.82 193.98 355.34 195.32 354.33 195.83C353.32 196.34 350.88 197.71 348.91 198.88C346.93 200.05 343.71 201.81 341.74 202.79C338.53 204.39 329.31 209.41 322.67 213.16C321.29 213.94 318.14 215.66 315.67 216.99C311.06 219.45 303.55 223.57 295.83 227.84C293.45 229.16 289.93 231.1 288 232.16C277.52 237.9 271.72 245.19 269.66 255.22C268.69 259.89 268.5 660.08 269.46 665.12C270.89 672.68 276.86 684.68 281.62 689.58C293.96 702.28 309.91 707.5 327.15 704.49ZM181.5 584.11C199.63 581.31 214.91 568.17 219.08 551.78C220.25 547.2 220.27 337.22 219.11 332.65C215.73 319.42 205.12 309.11 189.83 304.18C162.44 295.35 131.28 308.99 124.89 332.61C123.83 336.5 123.83 336.5 123.73 440.5C123.63 551.47 123.59 548.68 125.3 553.74C132.64 575.44 155.98 588.05 181.5 584.11ZM483.86 383.99C490.13 382.93 508.75 374.59 519.5 368.02C520.78 367.24 525.81 364.49 530.67 361.92C587.27 331.93 619.92 296.78 637.73 246.67C648.45 216.47 651.7 182.07 646.36 155.33C646.01 153.59 645.55 151.04 645.33 149.67C644.49 144.31 640.21 128.52 637.93 122.34C627.26 93.39 614.64 73.37 594 52.64C576.9 35.46 558.97 23.5 534.49 12.91C505.89 0.55 465.02 -3.01 432.41 4.01C414.69 7.83 390.91 16.54 377 24.31C375.26 25.28 371.23 27.49 368.05 29.22C364.87 30.95 361.35 32.94 360.22 33.63C359.09 34.33 356.07 36.07 353.5 37.5C350.93 38.93 347.48 40.88 345.83 41.84C344.18 42.8 341.18 44.48 339.17 45.57C335.4 47.6 332.29 49.36 321 55.84C317.43 57.89 308.95 62.69 302.17 66.51C295.38 70.32 288.11 74.44 286 75.67C283.89 76.89 279.02 79.66 275.17 81.82C261.1 89.71 245.05 98.82 240.5 101.49C237.93 103 232.08 106.31 227.5 108.84C222.92 111.37 218.35 113.96 217.34 114.6C216.34 115.23 213.71 116.76 211.51 117.98C204.53 121.86 190.69 129.64 185.5 132.6C182.75 134.17 179.07 136.25 177.33 137.21C175.59 138.17 172.67 139.81 170.83 140.85C161.72 146.01 159.52 147.25 155.67 149.32C153.38 150.55 149.72 152.64 147.53 153.97C145.35 155.29 142.5 156.91 141.2 157.56C138.96 158.68 129.17 164.18 118.83 170.12C116.27 171.59 112.37 173.79 110.17 175.01C107.97 176.22 103.62 178.7 100.5 180.5C97.38 182.31 92.58 185.02 89.83 186.52C84.74 189.31 78.39 192.95 69.9 197.96C60.94 203.24 46.51 211.39 37.83 216.07C35.82 217.16 33.94 218.25 33.67 218.49C33.39 218.73 31.44 219.9 29.33 221.08C19.42 226.63 16.66 228.61 12.08 233.47C3.97 242.05 -0.58 254.02 0.14 264.83C1.04 278.31 9.03 292.91 18.98 299.26C20 299.91 21.82 301.08 23.03 301.86C32.85 308.17 46.72 309.32 57.2 304.69C59.83 303.52 74.75 295.26 85.83 288.83C87.48 287.87 90.03 286.45 91.5 285.66C92.97 284.88 96.49 282.92 99.33 281.31C102.18 279.7 109.48 275.56 115.57 272.11C121.67 268.66 130.37 263.75 134.91 261.21C139.45 258.67 146.54 254.68 150.67 252.34C154.79 250.01 160.64 246.7 163.67 245.01C166.69 243.31 171.04 240.83 173.33 239.51C175.62 238.18 179.45 236 181.83 234.66C184.22 233.32 189.77 230.17 194.17 227.66C198.57 225.15 203.52 222.38 205.17 221.49C206.82 220.61 211.69 217.87 216 215.4C222.56 211.64 234.07 205.17 249.5 196.58C251.15 195.67 255.17 193.35 258.43 191.44C261.7 189.53 266.5 186.8 269.1 185.37C276.84 181.14 280.68 178.98 283.5 177.28C286.13 175.7 290.13 173.41 305.17 164.91C309.38 162.53 316.06 158.75 320 156.51C323.94 154.27 328.37 151.79 329.83 151C331.3 150.21 334.68 148.26 337.33 146.68C339.99 145.09 344.19 142.69 346.67 141.35C349.14 140 352.82 137.96 354.83 136.81C356.85 135.66 361.65 132.96 365.5 130.81C381.64 121.79 384.14 120.39 390.5 116.73C404.61 108.6 408.19 106.78 417.03 103.22C465.29 83.77 517.81 99.08 540.81 139.3C553.6 161.68 556.46 186.15 549.32 212.17C543.56 233.12 528.2 255.7 512.53 266.23C511.78 266.74 510.34 267.77 509.33 268.52C504.82 271.9 498.19 275.75 483.5 283.51C478.92 285.93 473.52 288.84 471.5 289.97C469.48 291.11 466.71 292.57 465.33 293.23C458.17 296.66 446.47 303.5 443.08 306.25C426.69 319.48 422.38 339.13 431.75 357.83C439.69 373.68 452.69 382.54 471.33 384.79C473.47 385.05 480.12 384.63 483.86 383.99Z' };

  /* ============================================================
     2. FORMATS (the dashboard's own)
     ============================================================ */
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  const num = (v, d = 0) => { const n = parseFloat(String(v ?? '').replace(/[^0-9.\-]/g, '')); return Number.isFinite(n) ? n : d; };
  const round2 = n => Math.round(n * 100) / 100;
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const F = {
    pnl: n => `${n < 0 ? '-' : '+'}$${Math.abs(n).toFixed(2)}`,                               // dashboard: +$1234.00
    pnlC: n => `${n < 0 ? '-' : '+'}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,   // Tradeprint tab: +$1,234.00
    short: n => `${n < 0 ? '-' : '+'}$${Math.round(Math.abs(n))}`,                             // calendar: +$696
    money: n => { const a = Math.abs(n), c = Math.abs(a % 1) > 0.004; return `${n < 0 ? '-' : ''}$${a.toLocaleString('en-US', { minimumFractionDigits: c ? 2 : 0, maximumFractionDigits: 2 })}`; },   // prop: $52,140
    signed: n => (n < 0 ? '' : '+') + F.money(n),
    r: n => `${n < 0 ? '-' : '+'}${Math.abs(n).toFixed(2)}R`,
    pct: n => `${Math.round(n)}%`,
    axis: v => {
      if (Math.abs(v) < 0.005) return '$0';
      const a = Math.abs(v), s = v < 0 ? '-' : '+';
      return a >= 1000 ? `${s}$${Number((a / 1000).toFixed(a >= 10000 ? 0 : 1))}k` : `${s}$${Math.round(a)}`;
    },
    tone: n => n > 0 ? 'green' : n < 0 ? 'red' : '',
    tpa: n => n > 0 ? 'tpa-pos' : n < 0 ? 'tpa-neg' : '',
    color: n => n > 0 ? 'var(--success)' : n < 0 ? 'var(--danger)' : 'var(--text)'
  };
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const D = {
    add: (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; },
    key: d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
    md: d => `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`,
    mdy: d => `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${d.getFullYear()}`,
    long: d => `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`,
    full: d => `${WD[d.getDay()]}, ${D.long(d)}`,
    wmd: d => `${WD[d.getDay()].slice(0, 3)}, ${D.md(d)}`,
    time: m => { const h = Math.floor(m / 60), x = m % 60; return `${((h + 11) % 12) + 1}:${String(x).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; }
  };
  const lines = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean);
  const list = t => String(t || '').split(/[\n,]+/).map(x => x.trim()).filter(Boolean);
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ============================================================
     3. SAMPLE DATA
     You set the headline numbers. A trade-by-trade history is built to match them
     exactly, and every screen reads from that history the way the dashboard does.
     ============================================================ */
  const DATA_DEFAULTS = {
    pnl: '8640.50', trades: '142', winRate: '56', profitFactor: '2.1', avgRR: '1.72', clarity: '86',
    strategies: 'Opening Range Break\nVWAP Reclaim\nTrend Pullback',
    assets: 'NQ, MNQ, ES',
    discipline: '88', ruleLoss: '250', ruleTrades: '3', ruleCutoff: '2:00 PM', ruleCustom: 'Wait for the retest before entering',
    checkRequired: '15 minute opening range is set\nCandle closes outside the range\nRetest of the level holds',
    checkOptional: 'Higher timeframe bias agrees\nVolume above average',
    checkDisqualify: 'High impact news within 5 minutes',
    accounts: 'Live Futures\n50K Evaluation\n100K Funded',
    balanceStart: '10000',
    propName: '50K Evaluation', propSize: '50000', propProfit: '2140', propTarget: '3000', propLoss: '2000', propDaily: '1000',
    payouts: '4200', costs: '986',
    user: 'alextrades', mentor: 'mentor@example.com', reviewNote: 'Was my entry too early here?',
    feedback: 'Good read on the level. Next time, wait for the retest before adding size.',
    dayNote: 'Plan: ORB long only above the opening range.\nMindset: calm. Stopped after two trades, per my rule.',
    hoursDate: '', hoursKind: 'Early close', hoursStocks: 'Early close: 1:00 PM ET', hoursOptions: 'Early close: 1:00 PM ET', hoursFutures: 'Early close: 1:15 PM ET'
  };
  const DATA_FIELDS = [
    { group: 'Performance', fields: [
      { key: 'pnl', label: 'Net P&L ($)', half: true }, { key: 'trades', label: 'Trades', half: true, hint2: '20 to 400' },
      { key: 'winRate', label: 'Win rate (%)', half: true }, { key: 'profitFactor', label: 'Profit factor', half: true },
      { key: 'avgRR', label: 'Avg R:R', half: true }, { key: 'clarity', label: 'Clarity Score (%)', half: true },
      { key: 'strategies', label: 'Strategies', type: 'textarea', rows: 3, hint: 'One per line. The first is your best one.' },
      { key: 'assets', label: 'Instruments', half: true }, { key: 'balanceStart', label: 'Starting balance ($)', half: true }
    ] },
    { group: 'Rules and checklist', fields: [
      { key: 'ruleLoss', label: 'Max daily loss ($)', half: true }, { key: 'ruleTrades', label: 'Max trades a day', half: true },
      { key: 'ruleCutoff', label: 'No trades after', half: true }, { key: 'discipline', label: 'Rule discipline (%)', half: true },
      { key: 'ruleCustom', label: 'Your own rule' },
      { key: 'checkRequired', label: 'Required conditions', type: 'textarea', rows: 3 }, { key: 'checkOptional', label: 'Optional conditions', type: 'textarea', rows: 2 }, { key: 'checkDisqualify', label: 'Disqualifying conditions', type: 'textarea', rows: 1 }
    ] },
    { group: 'Accounts and prop firm', fields: [
      { key: 'accounts', label: 'Account names', type: 'textarea', rows: 3 },
      { key: 'propName', label: 'Prop account', half: true }, { key: 'propSize', label: 'Account size ($)', half: true },
      { key: 'propProfit', label: 'Net P&L ($)', half: true }, { key: 'propTarget', label: 'Profit target ($)', half: true },
      { key: 'propLoss', label: 'Max drawdown ($)', half: true }, { key: 'propDaily', label: 'Daily loss limit ($)', half: true },
      { key: 'payouts', label: 'Payouts received ($)', half: true }, { key: 'costs', label: 'Prop firm costs ($)', half: true }
    ] },
    { group: 'People and notes', fields: [
      { key: 'user', label: 'Username', half: true }, { key: 'mentor', label: 'Mentor email', half: true, hint2: 'Placeholder only' },
      { key: 'reviewNote', label: 'Trader note' }, { key: 'feedback', label: 'Mentor feedback', type: 'textarea', rows: 2 }, { key: 'dayNote', label: 'Journal note', type: 'textarea', rows: 2 }
    ] },
    { group: 'Market hours notice', fields: [
      { key: 'hoursDate', label: 'Date', placeholder: 'Friday, November 26, 2027', hint: 'Check the exchange calendar before you post. Clear a market to leave it out.' }, { key: 'hoursKind', label: 'What it is' },
      { key: 'hoursStocks', label: 'Stocks', half: true }, { key: 'hoursOptions', label: 'Options', half: true }, { key: 'hoursFutures', label: 'Equity index futures' }
    ] }
  ];

  const HOURS = [9, 9, 9, 10, 10, 11, 13];
  const CONFS = [['Break of structure', 'Higher timeframe bias', 'Retest held', 'Opening drive'], ['Higher timeframe bias', 'VWAP hold', 'Volume pickup'], ['Higher timeframe bias', 'Break of structure', 'Key level']];
  const MISTAKES = ['Early Entry', 'FOMO', 'Moved Stop', 'Overtrading'];

  function stats(list) {
    const n = list.length, w = list.filter(t => t.pnl > 0).length, l = list.filter(t => t.pnl < 0).length;
    const net = round2(list.reduce((a, t) => a + t.pnl, 0));
    const gp = list.reduce((a, t) => a + Math.max(0, t.pnl), 0), gl = -list.reduce((a, t) => a + Math.min(0, t.pnl), 0);
    return { n, w, l, net, wr: n ? w / n * 100 : 0, exp: n ? net / n : 0, pf: gl ? gp / gl : 0, r: n ? list.reduce((a, t) => a + t.r, 0) / n : 0, avgW: w ? gp / w : 0, avgL: l ? gl / l : 0 };
  }

  function makeTrades(c, seed, today) {
    const R = rng(seed);
    const N = c.n, slots = [];
    // Newest first: today has one trade, the day before has two, then a normal rhythm
    let day = today, k = 0;
    while (slots.length < N) {
      if (day.getDay() > 0 && day.getDay() < 6) {
        const x = R();
        const count = k === 0 ? 1 : k === 1 ? 2 : x < 0.16 ? 0 : x < 0.46 ? 1 : x < 0.84 ? 2 : 3;
        for (let i = 0; i < Math.min(count, N - slots.length); i++) slots.push({ date: day, idx: i, today: k === 0, prev: k === 1 });
        k++;
      }
      day = D.add(day, -1);
    }
    slots.reverse().sort((a, b) => a.date - b.date || a.idx - b.idx);
    slots.forEach(s => { s.q = s.today || (s.prev && !s.idx) ? 2 : s.prev ? -1 : R(); });
    [...slots].sort((a, b) => a.q - b.q).forEach((s, i) => { s.broke = i < N - c.followed; });
    const list = slots.map((s, i) => {
      const si = s.today || (s.prev && !s.idx) ? 0 : s.prev ? Math.min(1, c.strats.length - 1) : Math.min(c.strats.length - 1, R() < 0.46 ? 0 : R() < 0.55 ? 1 : 2);
      const h = s.idx === 0 ? 9 : s.idx === 1 ? 10 : R() < 0.55 ? 11 : 13;
      const mins = (s.today ? 581 : s.prev ? (s.idx ? 631 : 584) : h * 60 + (h === 9 ? 33 + Math.floor(R() * 26) : Math.floor(R() * 58)));
      const pool = CONFS[Math.min(si, 2)];
      const confs = pool.filter(() => R() < 0.68);
      const broke = s.broke;
      const grade = R() < 0.3 ? 'A' : R() < 0.62 ? 'B' : 'C';
      const wd = s.date.getDay();
      let score = [0.36, 0.14, 0.02][Math.min(si, 2)] + ({ 9: 0.24, 10: 0.12, 11: -0.12, 13: -0.3 })[h] - (s.idx >= 2 ? 0.55 : 0) - (broke ? 0.8 : 0) + (confs.length / pool.length - 0.6) * 1.1 + ({ A: 0.45, B: 0.05, C: -0.45 })[grade] + (wd === 2 ? 0.16 : wd === 5 ? -0.16 : 0) + (R() * 2 - 1) * 1.5;
      if (s.today || (s.prev && !s.idx)) score = 9;
      if (s.prev && s.idx) score = -9;
      const special = s.today || s.prev;
      return { i, date: s.date, key: D.key(s.date), idx: s.idx, si, strategy: c.strats[si], asset: special ? (s.idx ? c.assets[1] || c.assets[0] : c.assets[0]) : c.assets[Math.min(c.assets.length - 1, R() < 0.52 ? 0 : R() < 0.6 ? 1 : 2)], dir: special || R() < 0.62 ? 'Long' : 'Short', mins, exit: mins + 6 + Math.floor(R() * 44), confs: special && !s.idx ? pool.slice(0, 3) : confs, broke, grade: special && !s.idx ? 'A' : grade, score, today: s.today, prev: s.prev, u: R(), acct: s.today || s.prev ? 0 : R() < 0.55 ? 0 : R() < 0.6 ? 1 : 2, m: Math.floor(R() * 4) };
    });
    const order = [...list].sort((a, b) => b.score - a.score);
    order.forEach((t, i) => { t.win = i < c.w; });
    list.forEach(t => { t.raw = t.win ? 0.62 + t.u * 1.05 : 0.72 + t.u * 0.5; if (t.today) t.raw = 1.15; if (t.prev) t.raw = t.win ? 1.45 : 0.72; });
    const sw = list.reduce((a, t) => a + (t.win ? t.raw : 0), 0), sl = list.reduce((a, t) => a + (t.win ? 0 : t.raw), 0);
    let total = 0, last = null;
    list.forEach(t => { t.pnl = t.win ? Math.max(0.25, Math.round(t.raw / sw * c.gp * 4) / 4) : -Math.max(0.25, Math.round(t.raw / sl * c.gl * 4) / 4); total += t.pnl; if (t.win && !t.today && !t.prev) last = t; });
    if (last) last.pnl = Math.max(0.01, round2(last.pnl + c.net - total));   // the total always matches what you typed
    const risk = c.w < c.n ? c.gl / (c.n - c.w) : c.gp / Math.max(1, c.w);
    list.forEach(t => { t.r = Math.round(t.pnl / risk * 10) / 10; if (!t.win && t.r > -1.2 && t.r < -0.85) t.r = -1; t.mistake = t.win ? '' : (t.broke || t.u > 0.5 ? MISTAKES[t.m] : ''); if (t.win && t.grade === 'C' && t.u > 0.4) t.grade = 'B'; });
    let acc = 0, peak = 0, dd = 0;
    list.forEach(t => { acc += t.pnl; peak = Math.max(peak, acc); dd = Math.max(dd, peak - acc); });
    return { list, dd };
  }

  const sampleCache = new Map();
  function sample(input = {}) {
    const cfg = { ...DATA_DEFAULTS, ...input };
    let today = new Date();
    today = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
    while (today.getDay() === 0 || today.getDay() === 6) today = D.add(today, -1);
    const key = JSON.stringify([cfg, D.key(today)]);
    if (sampleCache.has(key)) return sampleCache.get(key);

    const n = Math.round(clamp(num(cfg.trades, 142), 20, 400));
    const wr = clamp(num(cfg.winRate, 56), 5, 95);
    const w = clamp(Math.round(n * wr / 100), 2, n - 1);
    const net = num(cfg.pnl, 8640.5) || 1;
    // Profit factor has to agree with the sign of the P&L
    let pf = num(cfg.profitFactor, 2.1);
    if (net > 0 && pf < 1.05) pf = 1.05;
    if (net < 0 && pf > 0.95) pf = 0.95;
    const gl = net / (pf - 1), gp = gl * pf;
    const strats = lines(cfg.strategies).slice(0, 4); if (!strats.length) strats.push('Opening Range Break');
    const assets = list(cfg.assets).slice(0, 4); if (!assets.length) assets.push('NQ');
    const c = { n, w, net, gp, gl, strats, assets, disc: clamp(num(cfg.discipline, 88), 0, 100) / 100 };
    c.followed = Math.round(n * c.disc);
    // Of the possible histories, keep one that climbs smoothly and tells a clear story: the first
    // strategy leads, better setups do better, and the habits that cost money cost money.
    let best = null;
    for (let s = 1; s <= 60; s++) {
      const t = makeTrades(c, s * 7919, today), L = t.list, e = f => { const x = stats(L.filter(f)); return x.n ? x.exp : 0; }, ex = strats.map((_, i) => e(q => q.si === i));
      const mk = D.key(today).slice(0, 7), pm = D.key(new Date(today.getFullYear(), today.getMonth(), 0, 12)).slice(0, 7), a = e(q => q.grade === 'A'), nc = e(q => q.grade === 'B'), g = e(q => q.grade === 'C');
      t.cost = t.dd / Math.max(1, Math.abs(net)) * 3 + ex.slice(1).filter(x => x >= ex[0]).length * 1.5 + (net > 0 ? ex.filter(x => x <= 0).length : 0) + (a > nc ? 0 : 0.6) + (nc > g ? 0 : 0.6) + (e(q => q.idx > 1) < e(q => q.idx < 2) ? 0 : 0.8) + (e(q => q.broke) < e(q => !q.broke) ? 0 : 0.8) + (net > 0 && (e(q => q.key.startsWith(mk)) <= 0 || e(q => q.key.startsWith(pm)) <= 0) ? 0.8 : 0);
      if (!best || t.cost < best.cost) best = t;
    }
    const T = best.list;
    const all = stats(T);
    const byDay = new Map();
    T.forEach(t => { if (!byDay.has(t.key)) byDay.set(t.key, []); byDay.get(t.key).push(t); });
    const group = f => { const m = new Map(); T.forEach(t => { const g = f(t); (Array.isArray(g) ? g : [g]).forEach(x => { if (x === '' || x == null) return; if (!m.has(x)) m.set(x, []); m.get(x).push(t); }); }); return [...m].map(([name, l]) => ({ name, list: l, ...stats(l) })); };
    const followed = c.followed;
    // The month on the calendar: this one after the 12th, otherwise the last one
    const mBase = today.getDate() >= 12 ? today : new Date(today.getFullYear(), today.getMonth(), 0, 12);
    const S = {
      cfg, T, all, byDay, group, today, followed, disc: Math.round(c.disc * 100), rr: num(cfg.avgRR, 1.72), clarity: clamp(num(cfg.clarity, 86), 0, 100),
      strats, assets, from: T[0].date, to: T[T.length - 1].date, dd: best.dd,
      days: [...byDay].map(([k, l]) => ({ key: k, date: l[0].date, list: l, ...stats(l) })),
      month: { y: mBase.getFullYear(), m: mBase.getMonth() },
      accounts: (a => a.length ? a : ['Live Futures'])(lines(cfg.accounts).slice(0, 5)),
      balance: num(cfg.balanceStart, 10000) + all.net,
      prop: { name: cfg.propName || 'Evaluation', size: num(cfg.propSize, 50000), net: num(cfg.propProfit, 2140), target: Math.max(1, num(cfg.propTarget, 3000)), loss: Math.max(1, num(cfg.propLoss, 2000)), daily: Math.max(1, num(cfg.propDaily, 1000)), payouts: num(cfg.payouts, 4200), costs: Math.max(0, num(cfg.costs, 986)) }
    };
    if (sampleCache.size > 6) sampleCache.delete(sampleCache.keys().next().value);
    sampleCache.set(key, S);
    return S;
  }

  /* ============================================================
     4. SCREENS
     Class names, structure and wording are the dashboard's own (December 2026).
     data-fx marks what the Video Studio may animate: rise, wipe, pop, count.
     ============================================================ */
  const P = (d, extra = '') => `<svg viewBox="0 0 24 24"${extra}>${d}</svg>`;
  const ICON = {
    dashboard: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    tradeprint: '<path d="M3.37 9.09L14.27 3.04A4.28 4.28 0 0 1 18.59 10.43L16.72 11.58"/><path d="M15.89 7.05L11.8 9.38V21.5"/><path d="M7.24 11.88V17.81"/>',
    playbook: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    trades: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    notes: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><rect x="7" y="5" width="10" height="4" rx="1"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
    mentorship: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    prop: '<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
    prints: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
    academy: '<path d="M22 9.5L12 4.5 2 9.5l10 5 10-5z"/><path d="M6 11.7v4.6c0 1.5 2.7 2.9 6 2.9s6-1.4 6-2.9v-4.6"/><path d="M22 9.5v5.8"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    left: '<polyline points="15 18 9 12 15 6"/>', right: '<polyline points="9 18 15 12 9 6"/>', down: '<polyline points="6 9 12 15 18 9"/>', up: '<polyline points="18 15 12 9 6 15"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>',
    news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    clock2: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
    closed: '<path d="M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18"/><path d="M21 15.5V6a2 2 0 0 0-2-2H9.5"/><path d="M16 2v4"/><path d="M3 10h7"/><path d="M21 10h-5.5"/><path d="m2 2 20 20"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    text: '<path d="M5 6h14M12 6v13M9 19h6"/>', link: '<path d="M5 12h14"/><path d="M13 5l7 7-7 7"/>', list: '<path d="M5 7h14M5 12h9M5 17h5"/>', chart: '<path d="M4 19V9M10 19V5M16 19v-7M21 19H2"/>',
    dollar: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    check: '<polyline points="20 6 9 17 4 12"/>', x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    tune: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    popout: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    reset: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    minus: '<line x1="4" y1="12" x2="20" y2="12"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    dice: '<path d="M3 20c4 0 5-14 9-14s5 9 9 9"/><path d="M3 20c5 0 7-7 10-7s4 3 8 3" opacity=".55"/><path d="M3 20h18"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
    checklist: '<path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/><polyline points="3 6 4.5 7.5 7 4.5"/><polyline points="3 12 4.5 13.5 7 10.5"/><polyline points="3 18 4.5 19.5 7 16.5"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>', eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
  };
  const I = (n, extra) => P(ICON[n] || '', extra);
  const fx = t => ` data-fx="${t}"`;
  let uid = 0;

  // ── small shared pieces ─────────────────────────────────────────
  const panel = (title, body, { right = '', sub = '', cls = '', tpa = false } = {}) => tpa
    ? `<section class="dashboard-panel ${cls}"><div class="panel-head">${sub ? `<div><div class="dashboard-panel-title">${title}</div><div class="panel-sub">${sub}</div></div>` : `<div class="dashboard-panel-title">${title}</div>`}${right}</div>${body}</section>`
    : `<section class="dashboard-panel ${cls}"><div class="dashboard-panel-heading"><div class="dashboard-panel-title">${title}</div>${right}</div>${body}</section>`;
  const sel = t => `<div class="tpx-input sel tpx-sel">${esc(t)}</div>`;
  const link = t => `<button class="dash-link" type="button">${esc(t)}</button>`;
  const btn = (t, sec = false, icon = '') => `<button class="btn-${sec ? 'secondary' : 'primary'}" type="button">${icon ? I(icon, ' style="width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.5;stroke-linecap:round;"') : ''}${esc(t)}</button>`;
  const acctCtl = (t = 'All accounts', manage = true) => `<div class="account-controls"><div class="account-picker"><button class="account-picker-btn" type="button">${esc(t)}</button></div>${manage ? '<button class="account-manage-btn" type="button">Manage</button>' : ''}</div>`;
  const head = (h, p, actions = '') => `<div class="page-header"><div class="page-heading"><h1>${esc(h)}</h1><p>${esc(p)}</p></div>${actions ? `<div class="page-header-actions">${actions}</div>` : ''}</div>`;
  const tabs = (names, on) => `<div class="pf-tabs">${names.map(n => `<button type="button" aria-selected="${n === on}">${esc(n)}</button>`).join('')}</div>`;
  const bar = (p, tone = 'accent', mark = null) => `<div class="pf-bar"${fx('wipe')}><i class="${tone}" style="width:${clamp(p, 0, 100).toFixed(1)}%"></i>${mark == null ? '' : `<em style="left:${mark}%"></em>`}</div>`;
  const meter = (l, v, b, sub = '') => `<div class="pf-meter"><div class="pf-meter-row"><span>${esc(l)}</span><b>${esc(v)}</b></div>${b}${sub ? `<div class="pf-meter-sub">${esc(sub)}</div>` : ''}</div>`;
  const sw = on => `<label class="prints-mini-switch"><input type="checkbox"${on ? ' checked' : ''}><span></span></label>`;
  const msec = (icon, title, sub, count, body, cls = '') => `<section class="mentorship-section ${cls}"><div class="mentorship-section-title"><span class="mentorship-title-icon">${I(icon)}</span><span class="mentorship-title-text"><span>${esc(title)}</span><small>${esc(sub)}</small></span>${count ? `<span class="mentorship-count">${count}</span>` : ''}</div>${body}</section>`;

  function niceStep(raw) {
    if (!(raw > 0)) return 1;
    const mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag;
  }

  // The dashboard's equity chart. values[0] is the $0 start. bars adds the Tradeprint tab's daily P&L strip.
  function equitySvg(values, { w = 640, h = 220, padL = 52, x0 = '', x1 = '', bars = null, barLabels = null } = {}) {
    const id = `eq${++uid}`, padR = 8, padT = 8, barH = bars ? 92 : 0, gap = bars ? 34 : 0;
    const H = h, top = padT, ph = H - padT - 22 - barH - gap, pw = w - padL - padR;
    let lo = Math.min(0, ...values), hi = Math.max(0, ...values);
    if (hi === lo) hi = lo + 1;
    const step = niceStep((hi - lo) / 4);
    lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
    const n = values.length - 1, X = i => padL + i / n * pw, Y = v => top + (hi - v) / (hi - lo) * ph, y0 = Y(0);
    let grid = '', lab = '';
    for (let v = lo; v <= hi + step / 2; v += step) {
      const y = Math.round(Y(v)) + 0.5;
      if (Math.abs(v) > step / 1000) grid += `<line x1="${padL}" x2="${w - padR}" y1="${y}" y2="${y}"/>`;
      lab += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="eq-axis">${F.axis(v)}</text>`;
    }
    const pts = values.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
    const area = `${pts}L${X(n).toFixed(1)} ${y0.toFixed(1)}L${padL} ${y0.toFixed(1)}Z`;
    let extra = '';
    if (bars) {
      const by = top + ph + gap + 6, mx = Math.max(...bars.map(Math.abs)), up = Math.max(0, ...bars), dn = Math.max(0, ...bars.map(b => -b));
      const z = by + (barH - 14) * (up / ((up + dn) || 1)), k = (barH - 14) / ((up + dn) || 1), bw = Math.min(16, pw / bars.length * 0.72);
      extra = bars.map((b, i) => { const hgt = Math.max(2, Math.abs(b) * k), cx = padL + (i + 0.5) / bars.length * pw; return `<rect class="${b >= 0 ? 'tpa-bar-pos' : 'tpa-bar-neg'}" x="${(cx - bw / 2).toFixed(1)}" y="${(b >= 0 ? z - hgt : z).toFixed(1)}" width="${bw.toFixed(1)}" height="${hgt.toFixed(1)}" rx="2"/>`; }).join('')
        + `<text x="${padL - 8}" y="${by + 6}" text-anchor="end" class="eq-axis">${F.axis(up)}</text><text x="${padL - 8}" y="${by + barH - 10}" text-anchor="end" class="eq-axis">${F.axis(-dn)}</text>`;
    }
    return `<svg class="tpx-ch" width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" style="display:block;width:100%;height:auto"><defs><clipPath id="${id}a"><rect x="0" y="0" width="${w}" height="${y0.toFixed(1)}"/></clipPath><clipPath id="${id}b"><rect x="0" y="${y0.toFixed(1)}" width="${w}" height="${(top + ph - y0 + 1).toFixed(1)}"/></clipPath></defs>
      <g class="eq-grid">${grid}</g>${lab}<path d="${area}" class="eq-area-pos" clip-path="url(#${id}a)"/><path d="${area}" class="eq-area-neg" clip-path="url(#${id}b)"/>
      <line x1="${padL}" x2="${w - padR}" y1="${Math.round(y0) + 0.5}" y2="${Math.round(y0) + 0.5}" class="eq-zero"/><path d="${pts}" class="eq-line" data-line/>${extra}
      <text x="${padL}" y="${H - 4}" text-anchor="start" class="eq-axis">${esc(x0)}</text><text x="${w - padR}" y="${H - 4}" text-anchor="end" class="eq-axis">${esc(x1)}</text></svg>`;
  }
  const cum = arr => { let a = 0; return [0, ...arr.map(v => (a += v))]; };

  // ── screens ─────────────────────────────────────────────────────
  const pieces = {
    hero(S, { chartH = 214, w = 700, balance = false, cls = '' } = {}) {
      const a = S.all;
      return `<section class="dash-hero dash-a-hero ${cls}"><div class="stats-grid"><div class="stat-card"><div class="stat-label">Total Trades</div><div class="stat-value"${fx('count')}>${a.n}</div></div><div class="stat-card"><div class="stat-label">Win Rate</div><div class="stat-value"${fx('count')}>${F.pct(a.wr)}</div></div><div class="stat-card"><div class="stat-label">Total PNL</div><div class="stat-value" style="color:${F.color(a.net)}"${fx('count')}>${F.pnl(a.net)}</div></div><div class="stat-card"><div class="stat-label">Avg R:R</div><div class="stat-value"${fx('count')}>${S.rr.toFixed(2)}</div></div></div>${balance ? `<div class="dash-balance"><div class="ab-list"><button class="ab-item" type="button"><span class="ab-label">${esc(S.accounts[0])} · Live Trading</span><b>$${S.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b></button></div></div>` : ''}<div class="dash-equity"><div class="dash-equity-head"><div><div class="dashboard-panel-title">Equity curve</div><div class="dash-equity-readout">${a.n} trades from ${D.mdy(S.from)} to ${D.mdy(S.to)}</div></div></div><div class="dash-equity-chart"${fx('wipe')}>${equitySvg(cum(S.T.map(t => t.pnl)), { w, h: chartH, x0: D.mdy(S.from), x1: D.mdy(S.to) })}</div></div></section>`;
    },
    market(S) {
      const t = S.today, thu = D.add(t, 1), row = (name, side, past, o = {}) => `<button type="button" class="mo-row${past ? ' is-past' : ''}"${fx('rise')}>${I(o.icon || 'news', o.icon ? ' class="mh-icon"' : '')}<span class="mo-row-main"><span class="mo-row-name">${esc(name)}</span>${o.sub ? `<span class="mo-row-sub">${esc(o.sub)}</span>` : ''}</span><span class="mo-row-side">${side}</span></button>`;
      const mk = (n, ex, nx, at) => `<div class="mo-market is-open"${fx('pop')}><div class="mo-market-name"><b>${n}</b> · ${ex}</div><div class="mo-state"><i></i>Open</div><div class="mo-next">Closes in ${nx}</div><div class="mo-when">${at} PM ET</div></div>`;
      const next = D.add(t, t.getDay() === 5 ? 3 : 1), later = D.add(next, next.getDay() >= 4 ? 5 : 2), hol = D.add(t, 7 + (4 - t.getDay() + 7) % 7);
      return panel('Market Overview', `<div style="display:flex;flex-direction:column;flex:1 1 auto;min-width:0;"><div class="mo-markets">${mk('Stocks', 'NYSE', '5h 36m', '4:00')}${mk('Futures', 'CME', '6h 36m', '5:00')}</div><div class="mo-head"><h3>High-impact news</h3>${link('This week')}</div><div class="mo-list">${row('CPI', '8:30 AM · <b>0.3%</b>', true)}${row('FOMC Decision', '2:00 PM · <b>3h 36m</b>')}${row('Retail Sales', `${WD[next.getDay()].slice(0, 3)}, 8:30 AM`)}</div><div class="mo-head"><h3>Holidays and early closes</h3></div><div class="mo-list">${row('Market holiday', D.wmd(hol), false, { icon: 'closed', sub: 'Stocks and options closed' })}${row('Early close', D.wmd(D.add(hol, 1)), false, { icon: 'clock', sub: 'Stocks close at 1:00 PM ET' })}</div><div class="mo-foot">${link('Full calendar')}</div></div>`, { right: '<span class="dash-clock">10:24 AM ET</span>', cls: 'dash-a-market' });
    },
    rules(S, { history = true } = {}) {
      const c = S.cfg, mt = Math.max(1, Math.round(num(c.ruleTrades, 3)));
      const r = (n, v, p, hint, o = {}) => `<div class="dr-rule"><div class="dr-line"><span class="dr-name${o.custom ? ' is-custom' : ''}">${esc(n)}</span>${o.btn ? `<button type="button" class="dr-more">${o.btn}</button>` : `<span class="dr-value">${esc(v)}</span>`}</div>${p == null ? '' : `<div class="dr-meter is-ok"${fx('wipe')}><i style="width:${p}%"></i></div>`}<div class="dr-sub"><button type="button" class="dr-more">${esc(S.accounts[0])}${S.accounts.length > 1 ? ` +${S.accounts.length - 1}` : ''}</button><span class="dr-hint${o.custom ? '' : ' is-ok'}">${esc(hint)}</span></div></div>`;
      return panel("Today's Rules", `<div><div class="dr-list">${r('Daily loss', `$0 of ${F.money(num(c.ruleLoss, 250))}`, 0, 'No loss recorded')}${r('Trades taken', `1 of ${mt}`, 100 / mt, `${mt - 1} left`)}${r('Losses in a row', '0 of 2', 0, '2 left')}${r('Cutoff time', c.ruleCutoff, null, '3h 36m left')}${c.ruleCustom ? r(c.ruleCustom, '', null, 'Not checked in', { custom: true, btn: 'Check in' }) : ''}</div></div>${history ? `<div class="dr-history"><div class="dr-history-line"><span>Rule discipline, all trades</span><span class="dashboard-focus-value"${fx('count')}>${S.disc}%</span></div><div class="dashboard-rule-meter"${fx('wipe')}><div class="dashboard-rule-fill" style="width:${S.disc}%"></div></div><div class="dashboard-focus-sub">${S.followed} of ${S.all.n} trades followed rules</div></div>` : ''}`, { right: `<span class="dr-pill is-ok"${fx('pop')}>Within limits</span><button class="dash-link" type="button" style="margin-left:auto">Edit rules</button>`, cls: 'dash-a-rules' });
    },
    check(S, { valid = false, stacked = false } = {}) {
      const c = S.cfg, req = lines(c.checkRequired).slice(0, 5), opt = lines(c.checkOptional).slice(0, 4), dis = lines(c.checkDisqualify).slice(0, 3);
      const on = valid ? req.length : Math.max(0, req.length - 1), optOn = Math.min(1, opt.length);
      const cond = (t, type, chk) => `<button type="button" class="xc-cond is-${type}${chk ? ' is-checked' : ''}"${fx('rise')}><span class="xc-box">${I(type === 'disqualifying' ? 'x' : 'check')}</span><span class="xc-cond-text">${esc(t)}</span></button>`;
      const grp = (name, type, rule, count, done, items) => items.length ? `<section class="xc-group is-${type}" style="--xc-grow:1"><div class="xc-group-head"><span class="xc-dot is-${type}"></span><span class="xc-group-name">${name}</span><span class="xc-group-rule">${rule}</span><span class="xc-group-count${done ? ' is-done' : ''}">${count}</span></div><div class="xc-cond-list">${items.join('')}</div></section>` : '';
      const left = req.length - on, pc = valid ? 100 : Math.round((on + optOn) / Math.max(1, req.length + optOn) * 100), st = valid ? 'valid' : 'waiting';
      return `<div class="dashboard-panel xc-widget dash-a-check${stacked ? ' tpx-xc-stack' : ''}"><div class="dashboard-panel-heading"><div class="dashboard-panel-title">Execution Checklist</div><div class="xc-widget-tools">${sel(S.strats[0])}<button class="xc-icon-btn" type="button">${I('tune')}</button><button class="xc-icon-btn" type="button">${I('popout')}</button></div></div><div><div class="xc-body is-compact"><div class="xc-bar"><div class="xc-status is-${st}"${fx('pop')}><span class="xc-status-icon">${I(valid ? 'check' : 'clock2')}</span><div class="xc-status-copy"><div class="xc-status-title">${valid ? 'Valid setup' : 'Waiting for confirmation'}</div><div class="xc-status-text">${valid ? 'Your conditions are met. Trust your plan and execute it as written.' : `Still needed: ${left} required. Let the setup come to you.`}</div></div></div><div class="xc-progress"><div class="xc-progress-head"><span>Qualification</span><b>${pc}%</b></div><div class="xc-progress-track"${fx('wipe')}><div class="xc-progress-fill is-${st}" style="width:${pc}%"></div></div></div><button class="btn-secondary xc-reset-btn" type="button">${I('reset')}Reset</button></div><div class="xc-groups">${grp('Required', 'required', 'All must be checked', `${on}/${req.length}`, valid, req.map((t, i) => cond(t, 'required', i < on)))}${grp('Optional', 'optional', `1 of ${opt.length} needed`, `${optOn}/${opt.length}`, true, opt.map((t, i) => cond(t, 'optional', i < optOn)))}${grp('Disqualifying', 'disqualifying', 'Any one invalidates', '0 active', false, dis.map(t => cond(t, 'disqualifying', false)))}</div></div></div></div>`;
    },
    snap(S) {
      const d = S.days, td = d[d.length - 1], pv = d[d.length - 2] || td;
      const mon = D.add(S.today, -((S.today.getDay() + 6) % 7)), wk = stats(S.T.filter(t => t.date >= D.add(mon, -0.6))), lw = stats(S.T.filter(t => t.date < D.add(mon, -0.6) && t.date >= D.add(mon, -7.6)));
      const mo = stats(S.T.filter(t => t.date.getMonth() === S.today.getMonth() && t.date.getFullYear() === S.today.getFullYear())), pm = new Date(S.today.getFullYear(), S.today.getMonth() - 1, 1), lm = stats(S.T.filter(t => t.date.getMonth() === pm.getMonth() && t.date.getFullYear() === pm.getFullYear()));
      const cell = (l, s, prev) => `<button class="dash-snap-cell" type="button"${fx('rise')}><span class="dashboard-focus-label">${l}</span><span class="dashboard-focus-value" style="color:${F.color(s.net)}">${F.pnl(s.net)}</span><span class="dashboard-focus-sub">${plural(s.n, 'trade')} · ${F.pct(s.wr)} WR</span><span class="dash-snap-prev">${prev}</span></button>`;
      return panel('Performance Snapshot', `<div class="dash-snap">${cell('Today', td, `${D.wmd(pv.date)}: ${F.pnl(pv.net)}`)}${cell('This Week', wk, `Last week: ${F.pnl(lw.net)}`)}${cell('This Month', mo, `Last month: ${F.pnl(lm.net)}`)}</div>`, { cls: 'dash-a-snap' });
    },
    recent(S, n = 5) {
      return panel('Recent Trades', `<div class="dashboard-list">${S.T.slice(-n).reverse().map(t => `<button class="dashboard-list-item" type="button"${fx('rise')}><span class="dashboard-list-main"><span class="dashboard-list-title" style="display:block">${esc(t.asset)} · ${esc(t.strategy)}</span><span class="dashboard-list-sub" style="display:block">${D.md(t.date)} · ${D.time(t.mins)} · ${t.win ? 'Win' : 'Loss'}${t.broke ? ' · <span class="is-warn">Rules broken</span>' : ''} · ${t.r}R</span></span><span class="dashboard-list-value" style="color:${F.color(t.pnl)}">${F.pnl(t.pnl)}</span></button>`).join('')}</div>`, { right: link('View all'), cls: 'dash-a-recent' });
    },
    topStrats(S) {
      return panel('Top Strategies', `<div class="dashboard-list">${S.group(t => t.strategy).sort((a, b) => b.net - a.net).map(g => `<div class="dashboard-list-item"${fx('rise')}><div class="dashboard-list-main"><div class="dashboard-list-title">${esc(g.name)}</div><div class="dashboard-list-sub">${plural(g.n, 'trade')} · ${F.pct(g.wr)} WR</div></div><div class="dashboard-list-value" style="color:${F.color(g.net)}">${F.pnl(g.net)}</div></div>`).join('')}</div>`, { right: link('Playbook'), cls: 'dash-a-strat' });
    },
    profile(S) {
      const a = S.all, kv = (l, v, c = '') => `<div class="dash-kv"><span>${l}</span><b class="${c}">${v}</b></div>`;
      return `<section class="dashboard-panel dash-a-profile"><div class="dashboard-panel-title">Performance Profile</div><div><div class="dash-profile-split"${fx('wipe')}><i class="w" style="width:${a.wr}%"></i><i class="l" style="width:${100 - a.wr}%"></i></div><div class="dash-profile-legend"><span class="w">${a.w} wins</span><span class="l">${a.l} losses</span></div><div class="dash-kv-grid">${kv('Avg win', F.pnl(a.avgW), 'green')}${kv('Avg loss', F.pnl(-a.avgL), 'red')}${kv('Largest win', F.pnl(Math.max(...S.T.map(t => t.pnl))), 'green')}${kv('Largest loss', F.pnl(Math.min(...S.T.map(t => t.pnl))), 'red')}${kv('Profit factor', a.pf.toFixed(2))}${kv('Avg per trade', F.pnl(a.exp), F.tone(a.exp))}</div></div></section>`;
    },
    sidebar(on = 'dashboard') {
      const nav = [['dashboard', 'Dashboard'], ['tradeprint', 'Tradeprint'], ['playbook', 'Playbook'], ['calendar', 'Calendar'], ['trades', 'Trades'], ['notes', 'Notes'], ['calculator', 'Calculator'], ['mentorship', 'Mentorship']];
      const low = [['prop', 'Prop Firm Center', 'prop-nav-row'], ['prints', 'Prints', 'prints-nav-row'], ['academy', 'Academy', 'academy-nav-row'], ['settings', 'Settings', '']];
      return `<div class="sidebar tpx-side"><div class="sidebar-header"><button class="toggle-btn" type="button">${I('menu')}</button><a class="sidebar-logo">trade<span>print</span></a></div><div class="nav-section">${nav.map(([k, l]) => `<a class="nav-item${k === on ? ' active' : ''}">${I(k)}<span class="nav-label">${l}</span></a>`).join('')}</div><div class="sidebar-bottom">${low.map(([k, l, c]) => `<div class="settings-row ${c}${k === on ? ' active' : ''}">${I(k)}<span class="settings-label">${l}${k === 'academy' ? ' <span class="nav-free">Free</span>' : ''}</span></div>`).join('')}</div></div>`;
    },
    win(on, body) { return `<div class="tpx-win">${pieces.sidebar(on)}<div class="tpx-main">${body}</div></div>`; },

    // ── Tradeprint tab
    tpaTabs(on, S) { return `<div class="tpa-rail"><div class="tpa-tabs">${['Overview', 'Edge', 'Execution', 'Insights'].map(t => `<button class="tpa-tab" type="button" aria-selected="${t === on}">${t}</button>`).join('')}</div></div><div class="tpa-scope"><span><b>${S.all.n} closed trades</b></span><span>${D.md(S.from)} – ${D.mdy(S.to)}</span><span>All accounts</span></div>`; },
    tpaHero(S, { w = 760, h = 330 } = {}) {
      const a = S.all, d = S.days, fig = (l, v, sub, c = '') => `<div class="tpa-fig"><dt>${l}</dt><dd class="${c}"><span${fx('count')}>${v}</span><span class="tpa-delta">${sub}</span></dd></div>`;
      return `<section class="dashboard-panel tpa-hero"><div class="tpa-hero-top"><div class="tpa-net"><div class="tpa-label">Net P&amp;L</div><div class="tpa-net-value ${F.tpa(a.net)}"${fx('count')}>${F.pnlC(a.net)}</div></div><dl class="tpa-figs">${fig('Win rate', F.pct(a.wr), `${a.w} of ${a.n} trades`)}${fig('Profit factor', a.pf.toFixed(2), 'Gross profit to gross loss')}${fig('Expectancy', F.pnlC(a.exp), 'Average per trade', F.tpa(a.exp))}${fig('Average R', F.r(a.r), `From ${a.n} trades`, F.tpa(a.r))}</dl></div><div class="tpa-tape-head"><div class="tpa-tape-read"><b>${d.filter(x => x.net > 0).length} of ${d.length}</b> days profitable</div><div class="tpa-seg"><button type="button" aria-pressed="true">Day</button><button type="button" aria-pressed="false">Week</button><button type="button" aria-pressed="false">Month</button></div></div><div class="tpa-tape-wrap"><div class="tpa-tape"${fx('wipe')}>${equitySvg(cum(d.map(x => x.net)), { w, h, padL: 58, x0: D.md(S.from), x1: D.md(S.to), bars: d.map(x => x.net) })}</div></div></section>`;
    },
    identity(S) {
      const best = S.group(t => t.strategy).sort((a, b) => b.exp - a.exp)[0], as = S.group(t => t.asset).filter(g => g.n >= 10).sort((a, b) => b.exp - a.exp)[0] || best;
      return `<section class="dashboard-panel tpa-identity" style="display:grid;"><div><h2${fx('rise')}>Your Tradeprint favors ${esc(best.name)}.</h2><p${fx('rise')}>Across ${S.all.n} trades you average ${F.pnlC(S.all.exp)} per trade with a ${F.pct(S.all.wr)} win rate. Your highest averages come from ${esc(best.name)}, the New York morning session, and ${esc(as.name)}.</p></div><div class="tpa-clarity"${fx('pop')}><div class="tpa-clarity-ring" style="--score:${S.clarity}">${Math.round(S.clarity)}%</div><div><b>Clarity Score</b><small>Strong trade detail.</small></div></div></section>`;
    },
    brief(S, n = 3) {
      const a = S.all, need = a.avgL / (a.avgL + a.avgW) * 100, br = stats(S.T.filter(t => t.broke)), ok = stats(S.T.filter(t => !t.broke)), late = stats(S.T.filter(t => t.idx >= 2)), early = stats(S.T.filter(t => t.idx < 2));
      const it = (k, c, h, p, v) => `<article class="tpa-brief-item"${fx('rise')}><div class="tpa-brief-top"><span class="tpa-tag ${k}">${k === 'strength' ? 'Strength' : 'Weakness'}</span><span>${plural(c, 'trade')}</span></div><h3>${h}</h3><p>${p}</p>${v ? `<div><button type="button" class="tpa-link">View ${plural(c, 'trade')}</button></div>` : ''}</article>`;
      const items = [a.wr > need ? it('strength', a.n, 'Your win rate clears what your winners and losers require', `Winners average ${F.pnlC(a.avgW)} and losers ${F.pnlC(-a.avgL)}. At that size you break even by winning ${F.pct(need)} of decided trades, and you win ${F.pct(a.wr)}.`) : ''];
      if (br.n > 2 && br.exp < ok.exp) items.push(it('weakness', br.n, 'Trades where you broke your rules do worse', `${br.n} trades marked as breaking your rules average ${F.pnlC(br.exp)}, against ${F.pnlC(ok.exp)} when you followed them.`, true));
      if (late.n > 2 && late.exp < early.exp) items.push(it('weakness', late.n, 'Results drop from your 3rd trade of the day', `Your first 2 trades average ${F.pnlC(early.exp)}. From the 3rd trade on, the average is ${F.pnlC(late.exp)}.`, true));
      return panel('What stands out', `<div class="tpa-brief">${items.filter(Boolean).slice(0, n).join('')}</div>`, { right: '<button class="tpa-link" type="button">All insights</button>', tpa: true });
    },
    rank(S, worst = false, n = 4) {
      const all = [...S.group(t => t.strategy).map(g => ({ ...g, k: 'Strategy' })), ...S.group(t => t.asset).map(g => ({ ...g, k: 'Instrument' })), ...S.group(t => WD[t.date.getDay()]).map(g => ({ ...g, k: 'Weekday' })), ...S.group(t => 'Grade ' + t.grade).map(g => ({ ...g, k: 'Setup grade' })), ...S.group(t => t.mins < 600 ? '9 AM' : t.mins < 660 ? '10 AM' : 'After 11 AM').map(g => ({ ...g, k: 'Time of day' }))].filter(g => g.n >= 8 && g.n < S.all.n)
        .map(g => ({ ...g, d: g.exp - (S.all.net - g.net) / (S.all.n - g.n) })).sort((a, b) => worst ? a.d - b.d : b.d - a.d).slice(0, n);
      return panel(worst ? 'Where you do worst' : 'Where you do best', `<div class="tpa-rank">${all.map(g => `<button type="button"${fx('rise')}><strong>${esc(g.name)}</strong><b class="${F.tpa(g.exp)}">${F.pnlC(g.exp)}</b><span>${g.k}, ${plural(g.n, 'trade')}, ${F.pct(g.wr)} won</span><span>$${Math.abs(g.d).toFixed(2)} ${g.d >= 0 ? 'above' : 'below'} the rest</span></button>`).join('')}</div>`, { sub: worst ? 'Categories that trail the rest of your trades by the most.' : 'Categories that beat the rest of your trades by the most.', tpa: true });
    },
    breakdown(S) {
      const g = S.group(t => t.strategy).sort((a, b) => b.net - a.net), mx = Math.max(...g.map(x => Math.abs(x.exp)));
      return panel('Performance breakdown', `<div class="tpa-dims">${['Strategy', 'Instrument', 'Session', 'Weekday', 'Hold time', 'Setup grade'].map((d, i) => `<button type="button" aria-pressed="${!i}">${d}</button>`).join('')}</div><div><table class="tpa-table"><thead><tr>${['Strategy', 'Trades', 'Win rate', 'Net P&amp;L', 'Expectancy', 'Profit factor'].map((h, i) => `<th scope="col"${i === 3 ? ' aria-sort="descending"' : ''}><button type="button">${h}</button></th>`).join('')}</tr></thead><tbody>${g.map(x => `<tr${fx('rise')}><td><button type="button" class="tpa-name">${esc(x.name)}</button></td><td>${x.n}</td><td>${F.pct(x.wr)}</td><td><span class="${F.tpa(x.net)}">${F.pnlC(x.net)}</span></td><td><span class="tpa-expect"><i class="${x.exp >= 0 ? 'pos' : 'neg'}" style="--w:${(Math.abs(x.exp) / mx * 50).toFixed(1)}%"></i><span class="${F.tpa(x.exp)}">${F.pnlC(x.exp)}</span></span></td><td>${x.pf.toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`, { sub: 'Choose a category, sort any column, and select a row to see its trades.', tpa: true });
    },
    heat(S) {
      const hrs = [9, 10, 11, 13], cells = [1, 2, 3, 4, 5].map(d => hrs.map(h => stats(S.T.filter(t => t.date.getDay() === d && Math.floor(t.mins / 60) === h)))), mx = Math.max(1, ...cells.flat().filter(c => c.n > 2).map(c => Math.abs(c.exp)));
      return panel('Weekday and hour', `<div><div class="tpa-map-scroll"><div class="tpa-map" style="--n:${hrs.length}"><span></span>${hrs.map(h => `<span class="hour">${((h + 11) % 12) + 1} ${h < 12 ? 'AM' : 'PM'}</span>`).join('')}${cells.map((r, i) => `<span>${WD[i + 1].slice(0, 3)}</span>${r.map(c => c.n ? `<button type="button" class="tpa-cell ${c.exp >= 0 ? 'pos' : 'neg'}" style="--a:${c.n < 3 ? 0.12 : (0.18 + 0.72 * Math.min(1, Math.abs(c.exp) / mx)).toFixed(2)}"${fx('pop')}><b>${F.short(c.exp)}</b><small>${c.n}</small></button>` : '<div class="tpa-cell"></div>').join('')}`).join('')}</div></div></div>`, { sub: 'Average P&amp;L per trade by entry time, as logged.', tpa: true });
    },
    duels(S) {
      const g = (f, a, b) => [[a, stats(S.T.filter(f))], [b, stats(S.T.filter(t => !f(t)))]];
      const rows = [['Rules', ...g(t => !t.broke, 'Rules followed', 'Rules broken')], ['Mistakes', ...g(t => !t.mistake, 'No mistake tagged', 'Mistake tagged')], ['Setup quality', ...g(t => t.grade === 'A', 'A grades', 'B grades and lower')]];
      const vals = rows.flatMap(r => [r[1][1].exp, r[2][1].exp]), hi = Math.max(0, ...vals), lo = Math.min(0, ...vals), sp = (hi - lo) || 1, zero = -lo / sp * 100;
      const ln = ([n, s]) => `<button type="button" class="tpa-duel-line"${fx('wipe')}><span>${n} (${s.n})</span><span class="tpa-duel-track"><i class="${s.exp >= 0 ? 'pos' : 'neg'}" style="width:${(Math.abs(s.exp) / sp * 100).toFixed(1)}%"></i></span><b class="${F.tpa(s.exp)}">${F.pnlC(s.exp)}</b></button>`;
      return panel('Does discipline show up in your results?', `<div class="tpa-duels">${rows.map(([n, a, b]) => `<div class="tpa-duel tpx-duel" style="--zero:${zero.toFixed(1)}%"><div><h3>${n}</h3><small>${F.pct(a[1].wr)} won against ${F.pct(b[1].wr)}</small></div><div class="tpa-duel-plot">${ln(a)}${ln(b)}</div></div>`).join('')}</div>`, { sub: 'Average P&amp;L per trade on each side of the choices you log.', tpa: true });
    },
    confs(S, n = 5) {
      const names = [...new Set(CONFS.flat())].map(c => { const pool = S.T.filter(t => CONFS[Math.min(t.si, 2)].includes(c)), a = stats(pool.filter(t => t.confs.includes(c))), b = stats(pool.filter(t => !t.confs.includes(c))); return { c, a, b, d: a.exp - b.exp }; }).filter(x => x.a.n > 4 && x.b.n > 4).sort((x, y) => y.a.n - x.a.n).slice(0, n), mx = Math.max(1, ...names.map(x => Math.abs(x.a.exp)));
      return panel('Confluences', `<div><table class="tpa-table"><thead><tr>${['Confluence', 'Trades', 'Win rate', 'Expectancy', 'Without it', 'Difference'].map(h => `<th scope="col"><button type="button">${h}</button></th>`).join('')}</tr></thead><tbody>${names.map(x => `<tr${fx('rise')}><td><button type="button" class="tpa-name">${esc(x.c)}</button></td><td>${x.a.n}</td><td>${F.pct(x.a.wr)}</td><td><span class="tpa-expect"><i class="${x.a.exp >= 0 ? 'pos' : 'neg'}" style="--w:${(Math.abs(x.a.exp) / mx * 50).toFixed(1)}%"></i><span class="${F.tpa(x.a.exp)}">${F.pnlC(x.a.exp)}</span></span></td><td>${F.pnlC(x.b.exp)}</td><td><span class="${F.tpa(x.d)}">${F.pnlC(x.d)}</span></td></tr>`).join('')}</tbody></table></div>`, { sub: 'Trades with each confluence against trades from the same strategies without it.', tpa: true });
    },
    months(S) {
      const ms = new Map(); S.days.forEach(d => { const k = d.key.slice(0, 7); if (!ms.has(k)) ms.set(k, []); ms.get(k).push(d); });
      const mx = Math.max(...S.days.map(d => Math.abs(d.net)));
      return panel('Months and trading days', `<div class="tpa-year">${[...ms].slice(-4).map(([k, ds]) => { const [y, m] = k.split('-').map(Number), st = stats(ds.flatMap(d => d.list)); let c = ''; const first = new Date(y, m - 1, 1, 12), lastD = new Date(y, m, 0).getDate(); let started = false; for (let i = 1; i <= lastD; i++) { const d = new Date(y, m - 1, i, 12), w = d.getDay(); if (!w || w === 6) continue; if (!started) { for (let z = 1; z < w; z++) c += '<span class="tpa-day is-out"></span>'; started = true; } const x = ds.find(q => q.date.getDate() === i); c += x ? `<button type="button" class="tpa-day ${x.net >= 0 ? 'pos' : 'neg'}" style="--a:${(0.25 + 0.75 * Math.abs(x.net) / mx).toFixed(2)}"></button>` : '<button type="button" class="tpa-day"></button>'; } return `<div class="tpa-month"${fx('rise')}><button type="button" class="tpa-month-head"><span>${MONTHS[m - 1]}</span><b class="${F.tpa(st.net)}">${F.pnlC(st.net)}</b></button><div class="tpa-month-sub">${plural(st.n, 'trade')}, ${F.pct(st.wr)} won</div><div class="tpa-month-grid" style="--cols:5">${c}</div></div>`; }).join('')}</div>`, { sub: 'Each square is one day. Deeper color means a bigger day.', tpa: true });
    },
    anatomy(S) {
      const a = S.all, bw = Math.max(...S.T.map(t => t.pnl)), bl = -Math.min(...S.T.map(t => t.pnl)), sp = bw + bl, z = bl / sp * 100, need = a.avgL / (a.avgL + a.avgW) * 100;
      return panel('Winners against losers', `<div class="tpa-anatomy"><div class="tpa-span"><div class="tpa-span-keys"><div>Average loser<b class="tpa-neg">${F.pnlC(-a.avgL)}</b></div><div>Average winner<b class="tpa-pos">${F.pnlC(a.avgW)}</b></div></div><div class="tpa-span-track"${fx('wipe')}><i class="reach loss" style="left:0;width:${z}%"></i><i class="avg loss" style="left:${z - a.avgL / sp * 100}%;width:${a.avgL / sp * 100}%"></i><i class="reach win" style="left:${z}%;width:${100 - z}%"></i><i class="avg win" style="left:${z}%;width:${a.avgW / sp * 100}%"></i><i class="zero" style="left:${z}%"></i></div><div class="tpa-span-keys"><div><button type="button" class="tpa-link">Largest ${F.pnlC(-bl)}</button></div><div><button type="button" class="tpa-link">Largest ${F.pnlC(bw)}</button></div></div></div><div class="tpa-need"><div class="tpa-need-copy">Winners average <b>${(a.avgW / a.avgL).toFixed(2)}</b> times the size of losers, so you need to win <b>${F.pct(need)}</b> of decided trades to break even. You win <b>${F.pct(a.wr)}</b>.</div><div class="tpa-need-track"${fx('wipe')}><i style="width:${a.wr}%"></i><u style="left:${need}%"></u></div></div></div>`, { tpa: true });
    },

    // ── Playbook
    strategyCards(S) {
      const desc = ['Trade the first clean break and retest of the 15 minute opening range.', 'Join the trend when price reclaims VWAP and holds it.', 'Pullback to structure in an established trend.', 'Your rules, your setup.'];
      return `<div class="strategies-grid tpx-scards">${S.strats.slice(0, 3).map((n, i) => `<div class="strategy-card${i ? '' : ' selected'}"${fx('rise')}><div class="strategy-card-header"><div class="strategy-card-header-left"><div class="strategy-name">${esc(n)}</div></div><div class="strategy-actions"><button class="strategy-action-btn" type="button">${I('edit')}</button></div></div><div class="strategy-desc">${desc[i]}</div><div class="confluence-list">${CONFS[Math.min(i, 2)].slice(0, 3).map(c => `<span class="confluence-tag">${c}</span>`).join('')}</div></div>`).join('')}</div>`;
    },
    playbook(S) {
      const f = (l, v) => `<div class="strategy-playbook-field"${fx('rise')}><label>${l}</label><div class="tpx-area">${v.map(x => `<div>${esc(x)}</div>`).join('')}</div></div>`;
      const req = lines(S.cfg.checkRequired).slice(0, 3), dis = lines(S.cfg.checkDisqualify);
      return `<div class="strategy-playbook"><div class="strategy-playbook-panel"><div class="strategy-playbook-head"><div><div class="strategy-playbook-kicker">Strategy Playbook</div><div class="strategy-playbook-title">${esc(S.strats[0])}</div><div class="strategy-playbook-sub">Trade the first clean break and retest of the 15 minute opening range.</div></div></div><div class="strategy-playbook-section"><div class="strategy-playbook-section-title">Rules</div><div class="strategy-playbook-grid">${f('Entry Criteria / Required Confirmations', req)}${f('Invalidation / When Not To Take It', ['Price closes back inside the range', ...dis].slice(0, 3))}${f('Target / Exit Logic', ['Partial at 1.5R', 'Runner to the next session level'])}${f('Risk Management Notes', ['Risk $100 per trade', 'One attempt per side'])}</div></div><div class="strategy-playbook-section"><div class="strategy-playbook-section-title">Confluences</div><div class="confluence-list">${CONFS[0].map(c => `<span class="confluence-tag"${fx('pop')}>${c}</span>`).join('')}</div></div></div></div>`;
    },
    myRules(S) {
      const c = S.cfg, own = S.accounts[1], half = Math.round(num(c.ruleLoss, 250) * 0.6 / 10) * 10;
      const r = (t, chips, sub = '') => `<div class="trading-rule-item"${fx('rise')}><label class="switch"><input type="checkbox" checked><span class="slider"></span></label><div class="trading-rule-main"><div class="trading-rule-label">${esc(t)}</div>${sub ? `<div class="trading-rule-type">${esc(sub)}</div>` : ''}</div><div class="pb-scope-chips">${chips}</div><div class="trading-rule-actions"><button class="strategy-action-btn" type="button">${I('edit')}</button><button class="strategy-action-btn delete" type="button">${I('trash')}</button></div></div>`;
      const all = '<span class="pb-chip">All accounts</span>';
      return `<section class="dashboard-panel"><div class="dashboard-panel-title pf-title-row">My rules<button type="button" class="pf-link">Check in on custom rules</button></div><div class="trading-rules-list pb-rule-list">${r(`Maximum ${plural(Math.round(num(c.ruleTrades, 3)), 'trade')} per day`, all)}${r(`Maximum daily loss: ${F.money(num(c.ruleLoss, 250))}`, all, own ? `Not used for ${own}, which has its own limit.` : '')}${r(`No trades after ${c.ruleCutoff}`, all)}${r('Stop for the day after 2 losses in a row', all)}${c.ruleCustom ? r(c.ruleCustom, all + '<span class="pb-chip quiet">You check in</span>') : ''}${own ? r(`Maximum daily loss: ${F.money(half)}`, `<span class="pb-chip own">${esc(own)}</span>`, 'Used instead of your all-accounts rule.') : ''}</div></section>`;
    },
    adherence(S) {
      const ok = stats(S.T.filter(t => !t.broke)), br = stats(S.T.filter(t => t.broke)), checks = S.all.n * 3, bad = Math.round((S.all.n - S.followed) * 1.15), rate = (1 - bad / checks) * 100;
      const tile = (l, v, s, c = '') => `<div class="pf-tile"${fx('rise')}><span>${l}</span><b class="${c}">${v}</b><small>${s}</small></div>`;
      const vs = (l, a, b, c1 = '', c2 = '') => `<tr><td>${l}</td><td class="${c1}">${a}</td><td class="${c2}">${b}</td></tr>`;
      return `<div class="tpx-stack"><section class="pf-tape four">${tile('Adherence rate', `${rate.toFixed(1)}%`, `${checks - bad} of ${checks} checks followed`)}${tile('Violations', bad, 'Per rule, day and account', 'red')}${tile('Followed', F.signed(Math.round(ok.exp)), 'Average trade', 'green')}${tile('Broke a rule', F.signed(Math.round(br.exp)), 'Average trade', br.exp < 0 ? 'red' : '')}</section></div>`;
    },
    simulator(S, { w = 760, h = 300, tiles = true, tool = 'Monte Carlo' } = {}) {
      const R = rng(4242), start = 50000, src = S.T.map(t => t.pnl), runs = [], N = 60, per = 100;
      for (let i = 0; i < 400; i++) { let b = start; const p = [b]; let pk = b, dd = 0, ls = 0, mx = 0; for (let k = 0; k < per; k++) { const v = src[Math.floor(R() * src.length)]; b += v; pk = Math.max(pk, b); dd = Math.max(dd, pk - b); ls = v < 0 ? ls + 1 : 0; mx = Math.max(mx, ls); p.push(b); } runs.push({ p, dd, mx, end: b }); }
      const q = (arr, f) => { const s = [...arr].sort((a, b) => a - b); return s[Math.floor((s.length - 1) * f)]; };
      const at = f => Array.from({ length: per + 1 }, (_, k) => q(runs.map(r => r.p[k]), f)), p5 = at(0.05), p25 = at(0.25), p50 = at(0.5), p75 = at(0.75), p95 = at(0.95);
      const lo = Math.min(...p5, ...runs.slice(0, N).flatMap(r => r.p)), hi = Math.max(...p95, ...runs.slice(0, N).flatMap(r => r.p)), L = 58, X = i => L + i / per * (w - L - 12), Y = v => 10 + (hi - v) / (hi - lo) * (h - 36), pt = a => a.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), band = (a, b) => pt(a) + b.map((v, i) => [i, v]).reverse().map(([i, v]) => `L${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('') + 'Z';
      const step = niceStep((hi - lo) / 3); let g = ''; for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) g += `<line class="grid" x1="${L}" x2="${w - 12}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">$${(v / 1000).toFixed(step < 1000 ? 1 : 0)}K</text>`;
      const M = n => F.money(Math.round(n));
      const svg = `<svg class="tpx-ch" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;width:100%;height:auto">${g}<path class="band wide" d="${band(p95, p5)}"/>${runs.slice(0, N).map(r => `<path class="path" d="${pt(r.p.filter((_, i) => i % 2 === 0).map((v, i) => v)).replace(/([ML])([\d.]+)/g, (m, c, x) => c + (L + (Number(x) - L) * 2).toFixed(1))}"/>`).join('')}<path class="band" d="${band(p75, p25)}"/><line class="zero" x1="${L}" x2="${w - 12}" y1="${Y(start).toFixed(1)}" y2="${Y(start).toFixed(1)}" stroke-dasharray="4 4"/><path class="line" d="${pt(p50)}"/><text x="${L}" y="${h - 4}">Start</text><text x="${w - 12}" y="${h - 4}" text-anchor="end">${per} trades</text></svg>`;
      const tile = (l, v, s, c = '') => `<div class="pf-tile"${fx('rise')}><span>${l}</span><b class="${c}">${v}</b><small>${s}</small></div>`;
      return `<div class="tpx-stack"><section class="dashboard-panel pb-focus"><div class="dashboard-panel-title pf-title-row">1,000 simulated runs of ${per} trades<span>Hypothetical</span></div><div class="pf-readout">After ${per} trades: median ${M(p50[per])}, 9 in 10 between ${M(p5[per])} and ${M(p95[per])}</div><div class="pf-chart tall"${fx('wipe')}>${svg}</div><div class="pf-legend"><span class="median">Median</span><span class="half">Half of runs</span><span class="wide">9 in 10 runs</span></div></section>${tiles ? `<section class="pf-tape three">${tile('Median ending balance', M(p50[per]), `${F.signed(Math.round(p50[per] - start))} from the start`, p50[per] >= start ? 'green' : 'red')}${tile('Median drawdown', M(q(runs.map(r => r.dd), 0.5)), 'Largest in each run')}${tile('Longest losing streak', plural(q(runs.map(r => r.mx), 0.5), 'trade'), `1 in 20 hit ${q(runs.map(r => r.mx), 0.95)}`)}</section>` : ''}</div>`;
    },
    whatIf(S, { w = 700, h = 250 } = {}) {
      const lim = 2, A = S.T, B = A.filter(t => t.idx < lim), a = stats(A), b = stats(B), diff = Math.round(b.net - a.net), dd = l => { let x = 0, p = 0, m = 0; l.forEach(t => { x += t.pnl; p = Math.max(p, x); m = Math.max(m, p - x); }); return m; };
      const ca = cum(A.map(t => t.pnl)), cb = cum(A.map(t => t.idx < lim ? t.pnl : 0)), hi = Math.max(...ca, ...cb), lo = Math.min(0, ...ca, ...cb), L = 58, X = i => L + i / (ca.length - 1) * (w - L - 12), Y = v => 10 + (hi - v) / (hi - lo) * (h - 36), pt = l => l.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
      const step = niceStep((hi - lo) / 3); let g = ''; for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) g += `<line class="${v ? 'grid' : 'zero'}" x1="${L}" x2="${w - 12}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${v >= 1000 ? `$${(v / 1000).toFixed(step < 1000 ? 1 : 0)}K` : `$${v}`}</text>`;
      const row = (l, x, y, d, t = '') => `<tr${fx('rise')}><th scope="row">${l}</th><td class="num">${x}</td><td class="num">${y}</td><td class="num ${t}">${d}</td></tr>`;
      return `<div class="tpx-stack"><section class="dashboard-panel pb-focus"><div class="dashboard-panel-title pf-title-row"><div><span class="pb-headline ${F.tone(diff)}">${F.signed(diff)}</span> compared with what you did</div><span>Hypothetical</span></div><div class="pf-readout">At most ${lim} trades a day</div><div class="pf-chart tall"${fx('wipe')}><svg class="tpx-ch" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;width:100%;height:auto">${g}<path class="tpx-actual" d="${pt(ca)}"/><path class="line" d="${pt(cb)}"/></svg></div><div class="pf-table-wrap"><table class="pf-table"><thead><tr><th></th><th class="num">Actual</th><th class="num">What-if</th><th class="num">Change</th></tr></thead><tbody>${row('Net P&amp;L', F.money(Math.round(a.net)), F.money(Math.round(b.net)), F.signed(diff), F.tone(diff))}${row('Trades', a.n, b.n, b.n - a.n)}${row('Win rate', `${a.wr.toFixed(1)}%`, `${b.wr.toFixed(1)}%`, `${b.wr >= a.wr ? '+' : ''}${(b.wr - a.wr).toFixed(1)}%`, F.tone(b.wr - a.wr))}${row('Largest drawdown', F.money(Math.round(dd(A))), F.money(Math.round(dd(B))), F.signed(Math.round(dd(B) - dd(A))), F.tone(dd(A) - dd(B)))}</tbody></table></div></section></div>`;
    },

    // ── Logging
    logTrade(S) {
      const f = (l, v, cls = '') => `<div class="form-field"${fx('rise')}><label>${l}</label><div class="tpx-input ${cls}">${v}</div></div>`;
      const day = S.days[S.days.length - 1].list[0];
      return `<div class="modal-box log-trade-modal-box tpx-modal"><div class="modal-header log-trade-header"><div class="modal-title">Log Trade</div><div class="log-trade-header-actions"><button class="btn-secondary advanced-toggle-btn" type="button">Advanced ▸</button><button class="modal-close" type="button">×</button></div></div><div class="tpx-form">${f('Account*', plural(Math.min(3, S.accounts.length), 'account') + ' selected', 'sel')}${f('Strategy*', esc(S.strats[0]), 'sel')}<div class="form-field"${fx('rise')}><label>Confluences Present</label><div class="tpx-checks">${CONFS[0].slice(0, 3).map(c => `<div class="tpx-check on"><i>${I('check')}</i>${c}</div>`).join('')}</div></div><div class="tpx-2">${f('Asset', esc(day.asset))}${f('Trade Type*', 'Futures', 'sel')}</div><div class="form-field"${fx('rise')}><label>Direction*</label><div class="direction-buttons"><button class="direction-btn long active" type="button">Long</button><button class="direction-btn short" type="button">Short</button></div></div><div class="tpx-2">${f('Setup Grade', 'A')}${f('R:R', String(day.r))}</div></div><div class="modal-footer log-trade-footer"><div class="log-trade-actions"><button class="btn-secondary" type="button">Cancel</button>${btn('Save Trade')}</div></div></div>`;
    },
    multiPnl(S) {
      const a = S.accounts.slice(0, 4), base = S.days[S.days.length - 1].list[0].pnl, v = a.map((_, i) => Math.round(base * [1, 0.8, 2, 0.5][i] * 4) / 4), tot = round2(v.reduce((x, y) => x + y, 0));
      return `<div class="modal-box tpx-modal"><div class="modal-header"><div class="modal-title">P&amp;L per Account</div><button class="modal-close" type="button">×</button></div><div><div class="account-values-copy">Enter what each account made or lost. Use a minus sign for a loss, and 0 if it closed flat.</div><div class="account-pnl-list">${a.map((n, i) => `<div class="account-pnl-row"${fx('rise')}><span class="account-done-dot is-done"></span><label>${esc(n)}</label><div class="tpx-input num ${v[i] >= 0 ? 'green' : 'red'}">${v[i].toFixed(2)}</div><button class="account-be-btn" type="button">BE</button></div>`).join('')}</div><div class="account-pnl-total"><span>Combined P&amp;L, ${a.length} of ${a.length} accounts entered</span><b class="${F.tone(tot)}"${fx('count')}>${F.pnl(tot)}</b></div></div><div class="modal-footer log-trade-footer"><div class="log-trade-actions"><button class="btn-secondary" type="button">Cancel</button>${btn('Done')}</div></div></div>`;
    },
    accountList(S) {
      const type = (n, i) => /eval|fund|prop|\dk/i.test(n) ? 'Prop Firm' : /paper|practice|demo|sim/i.test(n) ? 'Paper Trading' : 'Live Trading';
      const a = [...S.accounts.slice(0, 3), ...(S.accounts.some(x => /paper|practice/i.test(x)) ? [] : ['Practice'])];
      return `<div class="modal-box tpx-modal"><div class="modal-header"><div class="modal-title">Accounts</div><button class="modal-close" type="button">×</button></div><div class="form-field"><div class="account-type-new" style="margin-top:0"><div class="account-type-label">Account type (optional)</div><div class="pf-seg"><button type="button" aria-pressed="true">Live Trading</button><button type="button" aria-pressed="false">Prop Firm</button><button type="button" aria-pressed="false">Paper Trading</button></div></div></div><div class="day-modal-section-title" style="margin-top:20px;">Your Accounts</div><div class="account-list">${a.map((n, i) => `<div class="account-list-item"${fx('rise')}><button class="account-drag-handle" type="button">≡</button><div class="account-list-main"><div class="account-list-name">${esc(n)}</div><div class="dashboard-list-sub">${type(n, i)}</div>${i ? '' : `<div class="dashboard-list-sub">Calculated balance $${S.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>`}</div><div class="account-list-actions"><button class="strategy-action-btn" type="button">${I(i ? 'edit' : 'wallet')}</button></div></div>`).join('')}</div></div>`;
    },

    // ── Prop Firm Command Center
    corridor(p, large) {
      const start = p.size, bal = p.size + p.net, goal = p.size + p.target, peak = Math.max(start, bal), floor = Math.min(start, peak - p.loss), hi = Math.max(goal, bal >= goal ? bal + (bal - floor) * 0.05 : 0), at = v => clamp((v - floor) / (hi - floor) * 100, 0, 100), now = at(bal), st = at(start), up = bal >= start;
      return `<div class="pf-cor${large ? ' large' : ''}"><div class="pf-cor-track"${fx('wipe')}><span class="pf-cor-danger" style="width:${at(floor + p.loss * 0.25)}%"></span><span class="pf-cor-fill ${up ? 'up' : 'down'}" style="left:${Math.min(now, st)}%;width:${Math.abs(now - st)}%"></span>${st > 1 ? `<span class="pf-cor-start" style="left:${st}%"></span>` : ''}<span class="pf-cor-end floor"></span><span class="pf-cor-end goal" style="left:${at(goal)}%"></span><span class="pf-cor-now" style="left:${now}%"></span></div><div class="pf-cor-ends"><div><b>${F.money(bal - floor)} above floor</b><span>Floor ${F.money(floor)}</span></div><div><b>${bal >= goal ? 'Target reached' : `${F.money(goal - bal)} to go`}</b><span>Target ${F.money(goal)}</span></div></div></div>`;
    },
    propCard(S, which = 0) {
      const p = which ? { name: '100K Funded', size: 100000, net: Math.round(S.prop.net * 1.45), target: Math.round(S.prop.net * 1.45 + 900), loss: 3000, daily: 2000, funded: true } : S.prop;
      const met = p.net >= p.target;
      return `<article class="pf-card"><header><div class="pf-card-id"><button type="button" class="pf-card-open">${esc(p.name)}</button><div class="pf-card-meta">${F.money(p.size)} · ${p.funded ? 'Funded' : 'Evaluation'}</div></div><span class="pf-chip green"${fx('pop')}>${met ? 'Goals met' : 'On track'}</span></header><div class="pf-card-money"><div><span>Balance</span><b${fx('count')}>${F.money(p.size + p.net)}</b></div><div><span>Net P&amp;L</span><b class="${F.tone(p.net)}"${fx('count')}>${F.signed(p.net)}</b></div></div>${pieces.corridor(p)}<div class="pf-card-meters">${meter('Daily loss today', `$0 of ${F.money(p.daily)}`, bar(0))}${p.funded ? meter('Winning days of $150+', '4 of 5', bar(80)) : meter('Trading days', '9, needs 5', bar(100, 'green'))}${meter('Consistency', '34.6% of 50%', bar(34.6, 'green', 50))}</div></article>`;
    },
    propTape(S) {
      const p = S.prop, t = (l, v, s = '', c = '') => `<div class="pf-tile"${fx('rise')}><span>${l}</span><b class="${c}">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
      return `<section class="pf-tape four">${t('Active evaluations', '1')}${t('Active funded', '1')}${t('Evaluations passed', '2')}${t('Payouts received', F.money(p.payouts), `${F.signed(p.payouts - p.costs)} after costs`)}</section>`;
    },
    propLife(S) {
      const { payouts: p, costs: c } = S.prop, net = p - c, mx = Math.max(p, c, 1) * 1.05;
      const t = (l, v, s, k = '') => `<div class="pf-tile"${fx('rise')}><span>${l}</span><b class="${k}"${fx('count')}>${v}</b><small>${s}</small></div>`;
      return `<div class="tpx-stack"><section class="dashboard-panel pf-life"><div class="pf-life-head"><div><span>Lifetime break-even</span><b class="${net >= 0 ? 'green' : ''}">${net >= 0 ? 'Broken even' : `${F.money(-net)} to break even`}</b></div><small>All time, every firm.</small></div><div class="pf-cor large"><div class="pf-cor-track"${fx('wipe')}><span class="pf-cor-fill up" style="left:0;width:${p / mx * 100}%"></span><span class="pf-cor-end goal" style="left:${c / mx * 100}%"></span></div><div class="pf-cor-ends"><div><b>${F.money(p)} received</b><span>3 payouts</span></div><div><b>${net >= 0 ? `${F.money(net)} ahead` : `${F.money(-net)} behind`}</b><span>Net cost ${F.money(c)}</span></div></div></div></section><section class="pf-tape four">${t('Total expenses', F.money(c), '7 expenses', 'red')}${t('Payouts received', F.money(p), '3 payouts', 'green')}${t('Net profit', F.signed(net), 'Payouts, less expenses', F.tone(net))}${t('ROI', c ? `${net >= 0 ? '+' : '-'}${Math.abs(net / c * 100).toFixed(1)}%` : '–', `On ${F.money(c)} net cost`, F.tone(net))}</section></div>`;
    },

    // ── Mentorship
    mentors(S) {
      const perms = [['View Trades', 'Your logged trades and their charts', 1], ['View Journals', 'Your calendar day notes', 1], ['Leave Feedback', 'Comment on your trades and days', 1], ['See PnL', 'Dollar P&amp;L on your trades', 0], ['See Account Names', 'Your broker account names', 0]];
      const m = esc(S.cfg.mentor);
      return msec('mentorship', 'Your Mentors', 'Status, permissions and access', 1, `<div><div class="mentor-card mentor-rel is-active"><div class="mentor-rel-head"><span class="avatar mentor-rel-avatar">${m[0] ? m[0].toUpperCase() : 'M'}</span><div class="mentor-card-info"><div class="mentor-card-email">${m}</div><div class="mentor-card-meta"><span class="mentor-status-pill active">Active</span><span>Mentor since ${D.mdy(D.add(S.today, -34))}</span></div></div><div class="mentor-card-actions"><button class="btn-secondary" type="button" style="font-size:13px;">Revoke Access</button></div></div><div class="mentor-perms"><div class="mentor-perms-title">What this mentor can see and do</div><div class="mentor-permissions-grid">${perms.map(([l, s, on]) => `<div class="mentor-perm-toggle"${fx('rise')}><span class="mentor-perm-label">${l}<small>${s}</small></span>${sw(on)}</div>`).join('')}</div></div></div></div>`);
    },
    feedback(S) {
      const t = S.days[S.days.length - 2].list[0], m = esc(S.cfg.mentor);
      return msec('message', 'Recent Feedback', 'Notes your mentors left on your trades and journal', 1, `<div class="feedback-list"><article class="feedback-item"${fx('rise')}><div class="feedback-item-head"><span class="avatar feedback-avatar">${m[0] ? m[0].toUpperCase() : 'M'}</span><div class="feedback-item-who"><div class="feedback-item-from">${m}</div><div class="feedback-item-when">${D.mdy(t.date)}</div></div><span class="feedback-kind">Trade</span></div><div class="feedback-item-meta">${esc(t.strategy)} · ${esc(t.asset)} · ${D.mdy(t.date)}</div><div class="feedback-item-body"${fx('rise')}>${esc(S.cfg.feedback)}</div></article></div>`);
    },
    queue(S) {
      const t = S.days[S.days.length - 2].list[0];
      return msec('inbox', 'Review Queue', 'Requests waiting for your feedback', 0, `<div class="mentor-review-queue"><div class="mentor-review-item"${fx('rise')}><div class="mentor-review-item-head"><div style="min-width:0;flex:1;"><div class="mentor-review-item-title">Trade review from ${esc(S.cfg.user)}</div><div class="mentor-review-item-meta">${esc(t.strategy)} · ${esc(t.asset)} · ${D.mdy(t.date)}</div><div class="mentor-review-item-meta" style="margin-top:6px">"${esc(S.cfg.reviewNote)}"</div></div><div style="display:flex;gap:8px;flex-shrink:0;"><button class="btn-primary" type="button" style="font-size:12px;padding:7px 12px;">Give Feedback</button><button class="btn-secondary" type="button" style="font-size:12px;padding:7px 12px;">Open</button></div></div></div></div>`);
    },

    // ── News and hours
    econ(S) {
      let d = new Date(S.today.getFullYear(), S.today.getMonth(), 1, 12); while (d.getDay() !== 5) d = D.add(d, 1); if (d > S.today) { d = new Date(S.today.getFullYear(), S.today.getMonth() - 1, 1, 12); while (d.getDay() !== 5) d = D.add(d, 1); }
      const prev = new Date(d.getFullYear(), d.getMonth() - 1, 1), m = (n, a, p) => `<div class="econ-metric-row"${fx('rise')}><span class="econ-metric-name">${n}</span><span class="econ-metric-val">${a}</span><span class="econ-metric-val">${p}</span></div>`;
      return `<div class="day-modal-box econ-modal-box tpx-modal"><div class="day-modal-header econ-modal-header"><div><div class="econ-modal-kicker">Economic News</div><div class="day-modal-date econ-modal-date">${D.full(d)}</div><div class="econ-modal-sub">1 U.S. economic release</div></div><div class="day-modal-header-actions"><button class="day-modal-close" type="button">×</button></div></div><div class="econ-filter"><button type="button" class="econ-filter-btn active">All Events <span class="econ-filter-count">1</span></button><button type="button" class="econ-filter-btn">High Impact <span class="econ-filter-count">1</span></button><button type="button" class="econ-filter-btn">Standard Impact <span class="econ-filter-count">0</span></button></div><div class="day-modal-body econ-modal-body"><div class="econ-card open"><button type="button" class="econ-card-head"><span class="econ-card-time">8:30 AM ET</span><span class="econ-card-name">Employment Situation</span><span class="econ-impact-badge high">High Impact</span><span class="econ-card-chevron"></span></button><div class="econ-card-body"><div class="econ-card-meta">USD · Bureau of Labor Statistics</div><div class="econ-metrics"><div class="econ-metric-row econ-metric-head"><span>Metric</span><span class="econ-metric-val">Actual</span><span class="econ-metric-val">Previous</span></div>${m('Nonfarm Payrolls', '142K', '98K')}${m('Unemployment Rate', '4.2%', '4.3%')}${m('Average Hourly Earnings (MoM)', '0.3%', '0.4%')}</div><div class="econ-card-foot"><div class="econ-card-foot-line">Reference period: <b>${MONTHS[prev.getMonth()]} ${prev.getFullYear()}</b></div></div></div></div></div></div>`;
    },
    hours(S) {
      const c = S.cfg, when = c.hoursDate.trim() || D.full(D.add(S.today, 7 + (5 - S.today.getDay()))), r = (n, s, t) => !t.trim() ? '' : `<div class="mh-row"${fx('rise')}><div><div class="mh-market">${n}</div><div class="mh-instruments">${s}</div></div><div><div class="mh-main">${esc(t)}</div></div></div>`;
      return `<div class="day-modal-box econ-modal-box mh-modal tpx-modal"><div class="day-modal-header econ-modal-header"><div><div class="econ-modal-kicker">Market Hours &amp; Holidays</div><div class="day-modal-date econ-modal-date">${esc(when)}</div><div class="econ-modal-sub">${esc(c.hoursKind)}</div></div><div class="day-modal-header-actions"><button class="day-modal-close" type="button">×</button></div></div><div class="day-modal-body econ-modal-body"><div class="mh-card">${r('Stocks', 'NYSE and Nasdaq', c.hoursStocks)}${r('Options', 'Cboe', c.hoursOptions)}${r('Equity index futures', 'ES, NQ, YM, RTY', c.hoursFutures)}</div><div class="mh-foot"><span>Eastern Time. Hours can change, so check with your broker.</span></div></div></div>`;
    },

    // ── Calendar and journal
    calendar(S, { weeks = 0, header = true, from = 0, weekend = true } = {}) {
      const { y, m } = S.month, first = new Date(y, m, 1, 12), lastD = new Date(y, m + 1, 0).getDate(), start = D.add(first, -first.getDay()), rows = Math.ceil((first.getDay() + lastD) / 7);
      const mo = stats(S.T.filter(t => t.date.getMonth() === m && t.date.getFullYear() === y)), mx = Math.max(1, ...S.days.filter(d => d.date.getMonth() === m && d.date.getFullYear() === y).map(d => Math.abs(d.net)));
      const news = new Set(); { let d = new Date(first); while (d.getDay() !== 5) d = D.add(d, 1); news.add(D.key(d)); news.add(D.key(D.add(d, 5))); news.add(D.key(D.add(d, 12))); }
      let html = '';
      for (let r = from; r < Math.min(rows, weeks ? from + weeks : rows); r++) {
        const wk = [];
        for (let i = 0; i < 7; i++) {
          const d = D.add(start, r * 7 + i), out = d.getMonth() !== m, x = S.days.find(q => q.key === D.key(d)), tod = D.key(d) === D.key(S.today);
          if (x) wk.push(...x.list);
          if (!weekend && (i === 0 || i === 6)) continue;
          html += `<div class="cal-cell${out ? ' other-month' : ''}${x ? (x.net >= 0 ? ' is-pos' : ' is-neg') : ''}${tod ? ' today' : ''}" style="--heat:${x ? Math.min(1, Math.abs(x.net) / mx).toFixed(2) : 0}"${x && !out ? fx('pop') : ''}><div class="cal-day-num"${out ? ' style="opacity:0.3"' : ''}>${d.getDate()}</div>${x ? `<div class="cal-day-pnl ${F.tone(x.net)}">${F.short(x.net)}</div><div class="cal-day-trades">${plural(x.n, 'trade')}</div><div class="cal-day-winrate">${F.pct(x.wr)} WR</div>` : ''}${!out && news.has(D.key(d)) ? `<div class="cal-day-news high">${I('news')}<span>1</span></div>` : ''}</div>`;
        }
        const s = stats(wk);
        html += `<div class="cal-week-cell">${s.n ? `<div class="cal-week-pnl ${F.tone(s.net)}">${F.short(s.net)}</div><div class="cal-week-meta"><span>${plural(s.n, 'trade')}</span><span>${F.pct(s.wr)} WR</span></div>` : '<div class="cal-week-meta">No trades</div>'}</div>`;
      }
      const st = (l, v, c = '') => `<div class="cal-stat"><div class="cal-stat-label">${l}</div><div class="cal-stat-value" style="${c ? `color:${c}` : ''}">${v}</div></div>`;
      return `<div class="tpx-stack tight">${header ? `<div class="cal-header"><div class="cal-nav"><button class="cal-nav-btn" type="button">${I('left')}</button><div class="cal-month-label">${MONTHS[m]} ${y}</div><button class="cal-nav-btn" type="button">${I('right')}</button></div><div class="cal-header-right"><div class="cal-monthly-stats">${st('Monthly PNL', F.pnl(mo.net), F.color(mo.net))}${st('Trades', mo.n)}${st('Win Rate', F.pct(mo.wr))}</div></div></div>` : ''}<div class="cal-grid-wrapper${weekend ? '' : ' tpx-5'}"><div class="cal-day-headers">${(weekend ? WD : WD.slice(1, 6)).map(d => `<div>${d.slice(0, 3)}</div>`).join('')}<div class="cal-week-header">Week</div></div><div class="cal-grid">${html}</div></div></div>`;
    },
    day(S, { notes = true } = {}) {
      const d = S.days[S.days.length - 2] || S.days[0], st = (l, v, c = '') => `<div class="day-modal-stat"><div class="day-modal-stat-label">${l}</div><div class="day-modal-stat-val"${c ? ` style="color:${c}"` : ''}>${v}</div></div>`;
      const note = ['Waited for the retest, held to target.', 'Took it before the reclaim candle closed.'];
      return `<div class="day-modal-box tpx-modal"><div class="day-modal-header"><div class="day-modal-date">${D.long(d.date)}</div><div class="day-modal-header-actions"><button type="button" class="review-request-btn" style="display:inline-flex">${I('info', ' style="width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;"')} Request Review</button><button class="day-modal-share" type="button">${I('share')}</button><button class="day-modal-close" type="button">×</button></div></div><div class="day-modal-stats"><div class="day-modal-stat-row">${st('Trades', d.n)}${st('PNL', F.pnl(d.net), F.color(d.net))}${st('Win Rate', F.pct(d.wr))}${st('Wins', d.w, 'var(--success)')}${st('Losses', d.l, 'var(--danger)')}</div></div><div class="day-modal-body"><div class="day-modal-section-title">Trades</div><div class="trade-feed">${d.list.map((t, i) => `<div class="trade-feed-item ${t.win ? 'is-win' : 'is-loss'}"${fx('rise')}><div class="trade-feed-left"><div class="trade-feed-strat">${esc(t.strategy)} · ${esc(t.asset)} — <span style="color:${F.color(t.pnl)}">${t.win ? 'Win' : 'Loss'}</span></div><div class="trade-feed-detail">${t.confs.length ? plural(t.confs.length, 'confluence') : 'No confluences'} · ${t.r}R · ${D.time(t.mins)}${t.broke ? ' · <span style="color:var(--danger)">Rules broken</span>' : ''}</div><div class="trade-feed-detail" style="margin-top:3px;font-style:italic;">"${note[i % 2]}"</div></div><div class="trade-feed-pnl ${F.tone(t.pnl)}">${F.pnl(t.pnl)}</div></div>`).join('')}</div>${notes ? `<div class="day-modal-section-title">Notes</div><div class="tpx-note"${fx('rise')}>${lines(S.cfg.dayNote).map(l => { const q = /^([^:]{2,24}):\s(.+)$/.exec(l); return q ? `<p><b>${esc(q[1])}:</b> ${esc(q[2])}</p>` : `<p>${esc(l)}</p>`; }).join('')}</div>` : ''}</div></div>`;
    },
    tradesTable(S, n = 7) {
      const cols = ['Date', 'Strategy', 'Asset', 'Direction', 'R:R', 'Rules', 'PNL'];
      return `<div class="trades-table tpx-trades"><div class="trades-table-header">${cols.map(c => `<div>${c}</div>`).join('')}</div>${S.T.slice(-n).reverse().map(t => `<div class="trades-table-row"${fx('rise')}><div class="trades-table-cell muted">${D.md(t.date)}</div><div class="trades-table-cell" style="font-weight:600">${esc(t.strategy)}</div><div class="trades-table-cell muted">${esc(t.asset)}</div><div class="trades-table-cell muted">${t.dir}</div><div class="trades-table-cell muted">${t.r}R</div><div class="trades-table-cell"><span class="tpx-ok ${t.broke ? 'no' : ''}">${I(t.broke ? 'x' : 'check')}</span></div><div class="trades-table-cell" style="color:${F.color(t.pnl)};font-weight:700;">${F.pnl(t.pnl)}</div></div>`).join('')}</div>`;
    },
    notes(S) {
      return `<div class="notes-layout tpx-notes"><div class="notes-sidebar"><div class="notes-sidebar-header"><span class="notes-sidebar-title">Notes<span class="notes-sidebar-count">3</span></span><button class="new-note-btn" type="button">${I('plus')}</button></div><div class="notes-list">${[['Weekly review', 0], ['Opening range notes', 5], ['Monthly recap', 12]].map(([t, d], i) => `<div class="note-list-item${i ? '' : ' active'}"${fx('rise')}><div class="note-list-title">${t}</div><div class="note-list-date">${D.mdy(D.add(S.today, -d))}</div></div>`).join('')}</div></div><div class="notes-editor-area"><div class="notes-top-bar"><button class="notes-format-btn" type="button"><b>B</b></button><button class="notes-format-btn" type="button"><i>I</i></button><button class="notes-format-btn" type="button"><u>U</u></button><div class="notes-format-divider"></div><button class="notes-format-btn" type="button">H1</button><button class="notes-format-btn insert-trade-btn" type="button">Insert Trade</button><span class="notes-autosave" style="color:var(--success)">Saved</span></div><div class="tpx-note big"><h2>Weekly review</h2><h3>What worked</h3><p${fx('rise')}>${esc(S.strats[0])} in the first hour. Waited for the retest every time.</p><h3>What to fix</h3><p${fx('rise')}>Third trades of the day. Most of them broke a rule.</p></div></div></div>`;
    },

    // ── Academy
    courseCard(c) { return `<button type="button" class="ac-card"${fx('rise')}><span class="ac-card-art">${c.art}</span><span class="ac-card-body"><span class="ac-card-top"><span class="ac-level is-${c.level.toLowerCase()}">${c.level}</span></span><span class="ac-card-title">${esc(c.title)}</span><span class="ac-card-desc">${esc(c.desc)}</span><span class="ac-card-meta">${plural(c.lessons, 'lesson')}<i></i>${c.time}</span></span></button>`; },
    academyHome(S, { cols = 3, n = 6, ids = null } = {}) {
      const cs = ids ? ids.map(id => COURSES.find(c => c.id === id)).filter(Boolean) : COURSES.slice(0, n);
      return `<div class="tpx-stack"><div class="ac-grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${cs.map(pieces.courseCard).join('')}</div></div>`;
    },
    academyProgress() {
      return `<div class="ac-top"><section class="ac-continue"><span class="ac-continue-art">${COURSES[0].art}</span><div class="ac-continue-text"><span class="ac-kicker">New to trading?</span><h2>Start with Trading Fundamentals</h2><p>19 short lessons that take you from how a market works to a complete trade plan.</p><button type="button" class="btn-primary">Start the first lesson</button></div></section></div>`;
    },
    lesson() {
      const b = [['1:0.5', 66.7], ['1:1', 50], ['1:2', 33.3], ['1:3', 25]];
      return `<div class="ac-article tpx-lesson"><header class="ac-lesson-head"><h1>Risk-to-reward ratios</h1><div class="ac-lesson-meta"><span>Lesson 14 of 19</span><span>${I('clock2')}3 min</span></div></header><div class="ac-body"><figure class="ac-figure is-bars"${fx('rise')}><figcaption class="ac-fig-head"><span>Win rate needed to break even, before costs</span><em>Illustrative</em></figcaption><div class="tpx-bars">${b.map(([l, v]) => `<div${fx('wipe')}><span>${l}</span><i style="width:${v}%"></i><b>${v}%</b></div>`).join('')}</div></figure><p>With 1:2, you break even at 33.3%: one win of +2 pays for two losses of -1.</p></div></div>`;
    },
    quiz(S, { answered = false } = {}) {
      const o = [['25%', 1], ['33.3%', 0], ['75%', 0]];
      return `<section class="ac-check tpx-quiz"><h2>Knowledge check</h2><div class="ac-q"${fx('rise')}><div class="tpx-legend"><span>1</span>You risk $150 to make $450. What win rate do you need to break even, before costs?</div><div class="ac-opts">${o.map(([t, r]) => `<button type="button" class="ac-opt${r && answered ? ' tpx-right' : ''}"${fx('rise')}>${t}${r && answered ? I('check') : ''}</button>`).join('')}</div></div></section>`;
    },

    // ── Prints, tools
    print(S, i = 0) {
      const u = [['ny_open', 'First hour only.', 'Opening Range Break', 'NQ', 640, '9:41 AM', 2.5], ['es_scalps', 'ES scalper, process over P&amp;L.', 'VWAP Reclaim', 'ES', 312.5, '10:05 AM', 1.8]][i];
      return `<div class="print-card"${fx('rise')}><div class="print-card-head"><div class="print-card-user"><div class="avatar">${u[0][0].toUpperCase()}</div><div><div class="print-card-name">${u[0]}</div><div class="print-card-bio">${u[1]}</div></div></div><div class="print-card-actions"><div class="print-card-date">${D.md(S.today)}</div><button class="print-follow-btn${i ? '' : ' active'}" type="button">${i ? 'Follow' : 'Following'}</button></div></div><div class="print-card-topline"><div class="print-printline"><div class="print-trade-main">${u[2]} · ${u[3]}</div><div class="print-meta">${u[5]} · ${u[6]}R</div></div><div class="print-pnl-chip green"${fx('pop')}>${F.pnl(u[4])}</div></div><div class="print-card-footer"><button class="print-details-btn" type="button">View confluences</button><button class="print-reply-btn" type="button">Reply</button></div></div>`;
    },
    prints(S) { return `<div class="tpx-stack tight"><div class="prints-tabs"><button class="prints-tab active" type="button">Everyone</button><button class="prints-tab" type="button">Following</button><button class="prints-tab" type="button">Leaderboard</button></div>${pieces.print(S, 0)}${pieces.print(S, 1)}</div>`; },
    calc(S) {
      const f = (l, v, s) => `<div class="calc-field"${fx('rise')}><label>${l}</label><div class="tpx-input ${s ? 'sel' : ''}">${v}</div></div>`;
      const out = (l, v, k, c) => `<div class="calc-result-card is-${k}"${fx('rise')}><div class="calc-result-label">${l}</div><div class="calc-result-value ${c}"${fx('count')}>${v}</div></div>`;
      return `<section class="calc-card calc-tool"><div class="calc-card-title"><span class="calc-title-icon">${I('dollar')}</span><span class="calc-title-text"><span>Futures P&amp;L Calculator</span><small>Risk and reward from your entry, stop and target prices</small></span></div><div class="calc-tool-body"><div class="calc-input-grid calc-cols-2">${f('Ticker', 'MNQ', 1)}${f('Contracts', '2')}</div><div class="calc-input-grid calc-cols-3">${f('Entry Price', '25236')}${f('Stop Loss Price', '25211')}${f('Target Price', '25298.5')}</div></div><div class="calc-output"><div class="calc-results">${out('Dollar Risk', '-$100.00', 'risk', 'red')}${out('Dollar Profit', '+$250.00', 'reward', 'green')}${out('R:R Ratio', '2.50R', 'ratio', 'accent')}</div><div class="calc-rr-bar" style="--risk-share:28.6%"${fx('wipe')}><i class="risk"></i><i class="reward"></i></div></div></section>`;
    }
  };

  const COURSES = [{"id":"fundamentals","title":"Trading Fundamentals","level":"Beginner","desc":"Everything a complete beginner needs: how markets work, how to read a chart, and how to plan a trade before you place it.","lessons":19,"time":"1 hr 9 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><line x1=\"0\" x2=\"320\" y1=\"34\" y2=\"34\" stroke=\"var(--line-strong)\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\"/><line x1=\"0\" x2=\"320\" y1=\"98\" y2=\"98\" stroke=\"var(--line-strong)\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\"/><line x1=\"56\" x2=\"56\" y1=\"86\" y2=\"100\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"51.5\" y=\"88\" width=\"9\" height=\"4\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"72\" x2=\"72\" y1=\"74\" y2=\"92\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"67.5\" y=\"78\" width=\"9\" height=\"10\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"88\" x2=\"88\" y1=\"72\" y2=\"88\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"83.5\" y=\"78\" width=\"9\" height=\"6\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"104\" x2=\"104\" y1=\"62\" y2=\"88\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"99.5\" y=\"66\" width=\"9\" height=\"18\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"120\" x2=\"120\" y1=\"48\" y2=\"70\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"115.5\" y=\"52\" width=\"9\" height=\"14\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"136\" x2=\"136\" y1=\"46\" y2=\"66\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"131.5\" y=\"52\" width=\"9\" height=\"10\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"152\" x2=\"152\" y1=\"54\" y2=\"74\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"147.5\" y=\"62\" width=\"9\" height=\"8\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"168\" x2=\"168\" y1=\"56\" y2=\"74\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"163.5\" y=\"60\" width=\"9\" height=\"10\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"184\" x2=\"184\" y1=\"38\" y2=\"64\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"179.5\" y=\"42\" width=\"9\" height=\"18\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"200\" x2=\"200\" y1=\"34\" y2=\"50\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"195.5\" y=\"42\" width=\"9\" height=\"4\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"216\" x2=\"216\" y1=\"40\" y2=\"62\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"211.5\" y=\"46\" width=\"9\" height=\"12\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"232\" x2=\"232\" y1=\"44\" y2=\"60\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"227.5\" y=\"48\" width=\"9\" height=\"10\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"248\" x2=\"248\" y1=\"30\" y2=\"52\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"243.5\" y=\"34\" width=\"9\" height=\"14\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"264\" x2=\"264\" y1=\"24\" y2=\"40\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"259.5\" y=\"28\" width=\"9\" height=\"6\" rx=\"1\" fill=\"var(--success)\"/></svg>"},{"id":"futures","title":"Futures Trading","level":"Beginner","desc":"How futures contracts work, what a point is worth, and how to manage leverage in NQ, ES, MNQ, MES and other markets.","lessons":13,"time":"44 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><rect x=\"40\" y=\"20\" width=\"28\" height=\"2\" fill=\"var(--line-strong)\"/><rect x=\"60\" y=\"34\" width=\"8\" height=\"2\" fill=\"var(--line-strong)\"/><rect x=\"40\" y=\"48\" width=\"28\" height=\"2\" fill=\"var(--line-strong)\"/><rect x=\"60\" y=\"62\" width=\"8\" height=\"2\" fill=\"var(--line-strong)\"/><rect x=\"40\" y=\"76\" width=\"28\" height=\"2\" fill=\"var(--line-strong)\"/><rect x=\"60\" y=\"90\" width=\"8\" height=\"2\" fill=\"var(--line-strong)\"/><rect x=\"40\" y=\"104\" width=\"28\" height=\"2\" fill=\"var(--line-strong)\"/><line x1=\"86\" x2=\"86\" y1=\"14\" y2=\"112\" stroke=\"var(--line-strong)\" stroke-width=\"1.5\"/><rect x=\"106\" y=\"28\" width=\"92\" height=\"72\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.9\"/><rect x=\"218\" y=\"86\" width=\"44\" height=\"14\" rx=\"2\" fill=\"var(--ac-s3)\" opacity=\"1\"/><text x=\"152\" y=\"62\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"19\" font-weight=\"700\" font-family=\"var(--font-num)\">NQ</text><text x=\"152\" y=\"82\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"12.5\" font-weight=\"500\" font-family=\"var(--font-num)\">$20 a point</text><text x=\"240\" y=\"62\" text-anchor=\"middle\" fill=\"var(--text)\" font-size=\"14\" font-weight=\"600\" font-family=\"var(--font-num)\">MNQ</text><text x=\"240\" y=\"78\" text-anchor=\"middle\" fill=\"var(--text2)\" font-size=\"11.5\" font-family=\"var(--font-num)\">$2 a point</text></svg>"},{"id":"psychology","title":"Trading Psychology and Discipline","level":"Beginner","desc":"Why smart people break their own rules, what the research says, and how to build a process that holds up on bad days.","lessons":7,"time":"23 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><path d=\"M20 70C52 70 58 28 92 28S132 96 164 96 206 44 236 44 280 66 304 62\" fill=\"none\" stroke=\"var(--ac-s2)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"6 5\"/><path d=\"M20 70C80 70 120 64 164 62S250 54 304 50\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"92\" cy=\"28\" r=\"5\" fill=\"var(--ac-s2)\"/><circle cx=\"164\" cy=\"96\" r=\"5\" fill=\"var(--ac-s2)\"/><circle cx=\"304\" cy=\"50\" r=\"5\" fill=\"var(--accent)\"/></svg>"},{"id":"risk","title":"Risk Management","level":"Intermediate","desc":"The math of staying in the game: R multiples, expectancy, losing streaks, sizing methods and limits that protect you from yourself.","lessons":8,"time":"29 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><rect x=\"26\" y=\"16\" width=\"12\" height=\"100\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.35\"/><rect x=\"43\" y=\"26\" width=\"12\" height=\"90\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.43999999999999995\"/><rect x=\"60\" y=\"35\" width=\"12\" height=\"81\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.53\"/><rect x=\"77\" y=\"43\" width=\"12\" height=\"73\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.62\"/><rect x=\"94\" y=\"50\" width=\"12\" height=\"66\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.71\"/><rect x=\"111\" y=\"57\" width=\"12\" height=\"59\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.7999999999999999\"/><rect x=\"128\" y=\"63\" width=\"12\" height=\"53\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.89\"/><rect x=\"145\" y=\"68\" width=\"12\" height=\"48\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.98\"/><rect x=\"172\" y=\"16\" width=\"12\" height=\"100\" rx=\"2\" fill=\"var(--accent)\" opacity=\".85\"/><rect x=\"189\" y=\"17\" width=\"12\" height=\"99\" rx=\"2\" fill=\"var(--accent)\" opacity=\".85\"/><rect x=\"206\" y=\"18\" width=\"12\" height=\"98\" rx=\"2\" fill=\"var(--accent)\" opacity=\".85\"/><rect x=\"223\" y=\"19\" width=\"12\" height=\"97\" rx=\"2\" fill=\"var(--accent)\" opacity=\".85\"/><rect x=\"240\" y=\"20\" width=\"12\" height=\"96\" rx=\"2\" fill=\"var(--accent)\" opacity=\".85\"/><rect x=\"257\" y=\"21\" width=\"12\" height=\"95\" rx=\"2\" fill=\"var(--accent)\" opacity=\".85\"/><rect x=\"274\" y=\"22\" width=\"12\" height=\"94\" rx=\"2\" fill=\"var(--accent)\" opacity=\".85\"/><rect x=\"291\" y=\"23\" width=\"12\" height=\"93\" rx=\"2\" fill=\"var(--accent)\" opacity=\".85\"/><line x1=\"16\" x2=\"306\" y1=\"116\" y2=\"116\" stroke=\"var(--line-strong)\"/></svg>"},{"id":"options","title":"Options Trading","level":"Intermediate","desc":"From your first call option to spreads, Greeks and assignment, with interactive payoff and pricing tools throughout.","lessons":20,"time":"1 hr 9 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><line x1=\"16\" x2=\"304\" y1=\"76\" y2=\"76\" stroke=\"var(--line-strong)\" stroke-width=\"1.3\"/><path d=\"M182 76L292 14V76Z\" fill=\"var(--success)\" opacity=\".16\"/><path d=\"M16 76H182L146 98H16Z\" fill=\"var(--danger)\" opacity=\".16\"/><path d=\"M16 98H146L182 76\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M182 76L292 14\" fill=\"none\" stroke=\"var(--success)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M16 97C90 97 130 92 170 72S240 34 292 8\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"6 5\"/><circle cx=\"182\" cy=\"76\" r=\"4.5\" fill=\"var(--text)\"/></svg>"},{"id":"volatility","title":"Volatility and the VIX","level":"Intermediate","desc":"What volatility is, how the VIX is built, what its futures curve says, and why it is a poor crystal ball.","lessons":12,"time":"39 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><path d=\"M0 44L20 40L38 47L60 38L82 42L104 34L124 40L140 70L152 92L166 80L180 88L200 66L224 58L250 48L276 44L320 34\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M0 104L20 106L38 101L60 107L82 104L104 109L124 103L140 60L152 18L166 40L180 30L200 66L224 80L250 94L276 100L320 106\" fill=\"none\" stroke=\"var(--ac-s2)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><line x1=\"152\" x2=\"152\" y1=\"0\" y2=\"128\" stroke=\"var(--line-strong)\" stroke-dasharray=\"3 4\"/></svg>"},{"id":"propfirm","title":"Prop Firm Trading","level":"Intermediate","desc":"How evaluations, drawdown rules and payouts really work, with side-by-side drawdown simulations you can test.","lessons":15,"time":"50 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><line x1=\"0\" x2=\"320\" y1=\"16\" y2=\"16\" stroke=\"var(--ac-s3)\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\"/><path d=\"M0 112H52V98H104V84H156V72H320V128H0Z\" fill=\"var(--danger)\" opacity=\".14\"/><path d=\"M0 112H52V98H104V84H156V72H320\" fill=\"none\" stroke=\"var(--danger)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M0 82L26 74L52 64L78 70L104 50L130 58L156 38L182 48L208 42L234 58L260 46L286 34L320 24\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></svg>"},{"id":"macro","title":"Economic News and Macro","level":"Intermediate","desc":"The reports and decisions that move index futures, why the reaction is often not what the headline suggests, and how to plan around them.","lessons":8,"time":"26 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><rect x=\"22\" y=\"12\" width=\"35\" height=\"24\" rx=\"3\" fill=\"var(--line-strong)\" opacity=\"0.35\"/><rect x=\"63\" y=\"12\" width=\"35\" height=\"24\" rx=\"3\" fill=\"var(--line-strong)\" opacity=\"0.35\"/><rect x=\"104\" y=\"12\" width=\"35\" height=\"24\" rx=\"3\" fill=\"var(--line-strong)\" opacity=\"0.35\"/><rect x=\"145\" y=\"12\" width=\"35\" height=\"24\" rx=\"3\" fill=\"var(--accent)\" opacity=\"0.9\"/><rect x=\"186\" y=\"12\" width=\"35\" height=\"24\" rx=\"3\" fill=\"var(--line-strong)\" opacity=\"0.35\"/><rect x=\"227\" y=\"12\" width=\"35\" height=\"24\" rx=\"3\" fill=\"var(--line-strong)\" opacity=\"0.35\"/><rect x=\"268\" y=\"12\" width=\"35\" height=\"24\" rx=\"3\" fill=\"var(--line-strong)\" opacity=\"0.35\"/><text x=\"162\" y=\"29\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"12\" font-weight=\"700\" font-family=\"var(--font-num)\">8:30</text><line x1=\"162\" x2=\"162\" y1=\"38\" y2=\"122\" stroke=\"var(--line-strong)\" stroke-dasharray=\"3 4\"/><path d=\"M8 88L30 84L52 90L74 86L96 91L118 87L140 90L158 88L164 52L172 108L184 66L198 94L214 72L232 82L254 70L278 64L312 58\" fill=\"none\" stroke=\"var(--ac-s2)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></svg>"},{"id":"strategy","title":"Strategy Development and Performance","level":"Intermediate","desc":"Turn an idea into rules, test it honestly, journal it properly, and learn to read your own Tradeprint analytics.","lessons":10,"time":"33 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><path d=\"M20 90L55 84L90 82L125 70L160 66L195 52L230 40L265 30L300 16\" fill=\"none\" stroke=\"var(--accent-text)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" opacity=\".5\"/><path d=\"M20 90L55 88L90 78L125 80L160 66L195 62L230 58L265 44L300 40\" fill=\"none\" stroke=\"var(--accent-text)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" opacity=\".5\"/><path d=\"M20 90L55 92L90 86L125 78L160 82L195 70L230 72L265 60L300 58\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M20 90L55 94L90 98L125 90L160 94L195 86L230 90L265 82L300 80\" fill=\"none\" stroke=\"var(--accent-text)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" opacity=\".5\"/><path d=\"M20 90L55 96L90 102L125 104L160 110L195 104L230 112L265 108L300 116\" fill=\"none\" stroke=\"var(--accent-text)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" opacity=\".5\"/><line x1=\"0\" x2=\"320\" y1=\"90\" y2=\"90\" stroke=\"var(--line-strong)\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\"/></svg>"},{"id":"ict","title":"ICT Concepts","level":"Advanced","desc":"Liquidity, displacement, fair value gaps, order blocks and session models, explained independently with original charts and counterexamples.","lessons":23,"time":"1 hr 24 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><rect x=\"172\" y=\"56\" width=\"148\" height=\"17\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.28\"/><line x1=\"20\" x2=\"142\" y1=\"103\" y2=\"103\" stroke=\"var(--text-3)\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\"/><line x1=\"34\" x2=\"34\" y1=\"50\" y2=\"72\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"29.5\" y=\"58\" width=\"9\" height=\"10\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"52\" x2=\"52\" y1=\"60\" y2=\"86\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"47.5\" y=\"68\" width=\"9\" height=\"14\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"70\" x2=\"70\" y1=\"78\" y2=\"100\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"65.5\" y=\"82\" width=\"9\" height=\"14\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"88\" x2=\"88\" y1=\"84\" y2=\"102\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"83.5\" y=\"88\" width=\"9\" height=\"8\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"106\" x2=\"106\" y1=\"76\" y2=\"92\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"101.5\" y=\"80\" width=\"9\" height=\"8\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"124\" x2=\"124\" y1=\"78\" y2=\"103\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"119.5\" y=\"80\" width=\"9\" height=\"18\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"142\" x2=\"142\" y1=\"90\" y2=\"118\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"137.5\" y=\"94\" width=\"9\" height=\"4\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"160\" x2=\"160\" y1=\"70\" y2=\"97\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"155.5\" y=\"73\" width=\"9\" height=\"21\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"178\" x2=\"178\" y1=\"34\" y2=\"75\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"173.5\" y=\"38\" width=\"9\" height=\"35\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"196\" x2=\"196\" y1=\"28\" y2=\"56\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"191.5\" y=\"32\" width=\"9\" height=\"6\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"214\" x2=\"214\" y1=\"26\" y2=\"48\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"209.5\" y=\"32\" width=\"9\" height=\"12\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"232\" x2=\"232\" y1=\"40\" y2=\"66\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"227.5\" y=\"44\" width=\"9\" height=\"16\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"250\" x2=\"250\" y1=\"30\" y2=\"64\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"245.5\" y=\"34\" width=\"9\" height=\"26\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"268\" x2=\"268\" y1=\"18\" y2=\"38\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"263.5\" y=\"22\" width=\"9\" height=\"12\" rx=\"1\" fill=\"var(--success)\"/></svg>"},{"id":"gamma","title":"Gamma Exposure and Options Positioning","level":"Advanced","desc":"Dealer hedging, gamma flips, walls, heatmaps and node terminology, with a clear line between mechanics, models and marketing.","lessons":18,"time":"1 hr 3 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><rect x=\"24\" y=\"9\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.19\"/><rect x=\"63\" y=\"9\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.19\"/><rect x=\"102\" y=\"9\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"141\" y=\"9\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.19\"/><rect x=\"180\" y=\"9\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.19\"/><rect x=\"219\" y=\"9\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"258\" y=\"9\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.19\"/><rect x=\"24\" y=\"25\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"63\" y=\"25\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.37\"/><rect x=\"102\" y=\"25\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.37\"/><rect x=\"141\" y=\"25\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.4600000000000001\"/><rect x=\"180\" y=\"25\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.55\"/><rect x=\"219\" y=\"25\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.64\"/><rect x=\"258\" y=\"25\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.73\"/><rect x=\"24\" y=\"41\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.4600000000000001\"/><rect x=\"63\" y=\"41\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.55\"/><rect x=\"102\" y=\"41\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.91\"/><rect x=\"141\" y=\"41\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.91\"/><rect x=\"180\" y=\"41\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.8200000000000001\"/><rect x=\"219\" y=\"41\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.55\"/><rect x=\"258\" y=\"41\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.4600000000000001\"/><rect x=\"24\" y=\"57\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.19\"/><rect x=\"63\" y=\"57\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"102\" y=\"57\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.37\"/><rect x=\"141\" y=\"57\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"180\" y=\"57\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"219\" y=\"57\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.19\"/><rect x=\"258\" y=\"57\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--accent)\" opacity=\"0.19\"/><rect x=\"24\" y=\"73\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.28\"/><rect x=\"63\" y=\"73\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.19\"/><rect x=\"102\" y=\"73\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.28\"/><rect x=\"141\" y=\"73\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.37\"/><rect x=\"180\" y=\"73\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.28\"/><rect x=\"219\" y=\"73\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.19\"/><rect x=\"258\" y=\"73\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.19\"/><rect x=\"24\" y=\"89\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.55\"/><rect x=\"63\" y=\"89\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.73\"/><rect x=\"102\" y=\"89\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.64\"/><rect x=\"141\" y=\"89\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.4600000000000001\"/><rect x=\"180\" y=\"89\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.37\"/><rect x=\"219\" y=\"89\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.28\"/><rect x=\"258\" y=\"89\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.28\"/><rect x=\"24\" y=\"105\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.28\"/><rect x=\"63\" y=\"105\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.37\"/><rect x=\"102\" y=\"105\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.37\"/><rect x=\"141\" y=\"105\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.55\"/><rect x=\"180\" y=\"105\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.64\"/><rect x=\"219\" y=\"105\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.64\"/><rect x=\"258\" y=\"105\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"var(--ac-exp-neg)\" opacity=\"0.4600000000000001\"/><path d=\"M42 82L81 74L120 60L159 52L198 47L237 40L276 32\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><rect x=\"102\" y=\"41\" width=\"36\" height=\"13.5\" rx=\"2\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.6\"/></svg>"},{"id":"orderflow","title":"Order Flow, Volume Profile and VWAP","level":"Advanced","desc":"How orders become prices: the book, the tape, VWAP, volume profile and auction market theory.","lessons":8,"time":"29 min","art":"<svg class=\"ac-art\" viewBox=\"0 0 320 128\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><rect x=\"292\" y=\"6\" width=\"14\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"284\" y=\"15\" width=\"22\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"272\" y=\"24\" width=\"34\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"254\" y=\"33\" width=\"52\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.75\"/><rect x=\"228\" y=\"42\" width=\"78\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.75\"/><rect x=\"202\" y=\"51\" width=\"104\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.75\"/><rect x=\"214\" y=\"60\" width=\"92\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.75\"/><rect x=\"236\" y=\"69\" width=\"70\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.75\"/><rect x=\"260\" y=\"78\" width=\"46\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.75\"/><rect x=\"246\" y=\"87\" width=\"60\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.75\"/><rect x=\"266\" y=\"96\" width=\"40\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"282\" y=\"105\" width=\"24\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.28\"/><rect x=\"294\" y=\"114\" width=\"12\" height=\"7\" rx=\"1.5\" fill=\"var(--accent)\" opacity=\"0.28\"/><line x1=\"26\" x2=\"26\" y1=\"80\" y2=\"104\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"21.5\" y=\"88\" width=\"9\" height=\"10\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"45\" x2=\"45\" y1=\"84\" y2=\"102\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"40.5\" y=\"88\" width=\"9\" height=\"10\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"64\" x2=\"64\" y1=\"62\" y2=\"92\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"59.5\" y=\"66\" width=\"9\" height=\"22\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"83\" x2=\"83\" y1=\"50\" y2=\"72\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"78.5\" y=\"54\" width=\"9\" height=\"12\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"102\" x2=\"102\" y1=\"44\" y2=\"64\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"97.5\" y=\"54\" width=\"9\" height=\"6\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"121\" x2=\"121\" y1=\"46\" y2=\"66\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"116.5\" y=\"50\" width=\"9\" height=\"10\" rx=\"1\" fill=\"var(--success)\"/><line x1=\"140\" x2=\"140\" y1=\"40\" y2=\"58\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"135.5\" y=\"50\" width=\"9\" height=\"4\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"159\" x2=\"159\" y1=\"48\" y2=\"72\" stroke=\"var(--danger)\" stroke-width=\"1.5\"/><rect x=\"154.5\" y=\"54\" width=\"9\" height=\"14\" rx=\"1\" fill=\"var(--danger)\"/><line x1=\"178\" x2=\"178\" y1=\"50\" y2=\"72\" stroke=\"var(--success)\" stroke-width=\"1.5\"/><rect x=\"173.5\" y=\"54\" width=\"9\" height=\"14\" rx=\"1\" fill=\"var(--success)\"/><path d=\"M18 94C60 92 80 74 110 66S160 58 190 57\" fill=\"none\" stroke=\"var(--ac-s2)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></svg>"}];   // titles, descriptions, lesson counts and art from Academy's own catalog

  // The dashboard as it looks on a phone
  pieces.phone = (S, body = 'dash') => `<div class="tpx-phone"><div class="mobile-topbar"><button class="hamburger" type="button">${I('menu')}</button><a class="mobile-logo">trade<span>print</span></a></div><div class="tpx-phone-main">${body === 'cal'
    ? pieces.phoneCal(S)
    : `<div class="page-header"><div class="page-heading"><h1>Dashboard</h1><p>${D.full(S.today)}</p></div></div><div style="margin:-4px 0 16px">${btn('Log Trade', false, 'plus')}</div>${pieces.hero(S, { w: 340, chartH: 190, cls: 'tpx-hero-m' })}${pieces.market(S)}`}</div></div>`;
  pieces.phoneCal = S => {
    const { y, m } = S.month, first = new Date(y, m, 1, 12), start = D.add(first, -first.getDay()), rows = Math.ceil((first.getDay() + new Date(y, m + 1, 0).getDate()) / 7), mo = stats(S.T.filter(t => t.date.getMonth() === m && t.date.getFullYear() === y));
    const mx = Math.max(1, ...S.days.filter(d => d.date.getMonth() === m).map(d => Math.abs(d.net)));
    let html = '';
    for (let r = 0; r < rows; r++) { const wk = []; for (let i = 0; i < 7; i++) { const d = D.add(start, r * 7 + i), out = d.getMonth() !== m, x = S.days.find(q => q.key === D.key(d)); if (x) wk.push(...x.list); html += `<div class="cal-cell tpx-mc${out ? ' other-month' : ''}${x ? (x.net >= 0 ? ' is-pos' : ' is-neg') : ''}" style="--heat:${x ? Math.min(1, Math.abs(x.net) / mx).toFixed(2) : 0}"><div class="tpx-mn">${d.getDate()}</div>${x ? `<div class="tpx-mp ${F.tone(x.net)}">${F.short(x.net)}</div>` : ''}</div>`; } const s = stats(wk); html += `<div class="tpx-mw"><span>Week</span>${s.n ? `<b class="${F.tone(s.net)}">${F.short(s.net)}</b><em>${plural(s.n, 'trade')} · ${F.pct(s.wr)} WR</em>` : ''}</div>`; }
    const st = (l, v, c = '') => `<div class="cal-stat"><div class="cal-stat-label">${l}</div><div class="cal-stat-value" style="${c ? `color:${c}` : ''}">${v}</div></div>`;
    return `<div class="tpx-mcal-head"><b>${MONTHS[m]} ${y}</b><div class="cal-monthly-stats">${st('Monthly PNL', F.pnl(mo.net), F.color(mo.net))}${st('Trades', mo.n)}${st('Win Rate', F.pct(mo.wr))}</div></div><div class="cal-grid-wrapper tpx-7"><div class="cal-day-headers">${WD.map(d => `<div>${d.slice(0, 3)}</div>`).join('')}</div><div class="cal-grid">${html}</div></div>`;
  };

  // id, name, feature, natural width in dashboard pixels, markup. alt = a second state the Video Studio can switch to.
  const grid = (c, ...x) => `<div class="tpx-grid" style="grid-template-columns:${c}">${x.join('')}</div>`;
  const stack = (...x) => `<div class="tpx-stack">${x.join('')}</div>`;
  const SCREENS = [
    { id: 'dashboard', name: 'Dashboard, full window', f: 'dashboard', w: 1240, wide: 1, h: S => pieces.win('dashboard', head('Dashboard', D.full(S.today), btn('Log Trade', false, 'plus') + acctCtl()) + grid('minmax(0,2.05fr) minmax(0,1fr)', stack(pieces.hero(S, { w: 640, chartH: 236 }), pieces.check(S), pieces.snap(S)), stack(pieces.market(S), pieces.rules(S, { history: false })))) },
    { id: 'hero', name: 'Equity curve and stats', f: 'dashboard', w: 640, h: S => stack(pieces.hero(S, { w: 590, chartH: 250 })) },
    { id: 'market', name: 'Market Overview', f: 'market', w: 400, h: S => pieces.market(S) },
    { id: 'rulestoday', name: "Today's Rules", f: 'rules', w: 400, h: S => pieces.rules(S) },
    { id: 'checklist', name: 'Execution Checklist', f: 'checklist', w: 660, h: S => pieces.check(S), alt: S => pieces.check(S, { valid: true }), altName: 'Valid setup' },
    { id: 'checklistvalid', name: 'Execution Checklist, valid setup', f: 'checklist', w: 660, h: S => pieces.check(S, { valid: true }) },
    { id: 'checkcompact', name: 'Execution Checklist, narrow', f: 'checklist', w: 400, h: S => pieces.check(S, { stacked: true }), alt: S => pieces.check(S, { stacked: true, valid: true }), altName: 'Valid setup' },
    { id: 'snapshot', name: 'Performance Snapshot', f: 'dashboard', w: 720, h: S => pieces.snap(S) },
    { id: 'recent', name: 'Recent Trades', f: 'journal', w: 420, h: S => pieces.recent(S) },
    { id: 'topstrats', name: 'Top Strategies', f: 'playbook', w: 400, h: S => pieces.topStrats(S) },
    { id: 'profile', name: 'Performance Profile', f: 'dashboard', w: 400, h: S => pieces.profile(S) },
    { id: 'tradeprint', name: 'Tradeprint, full window', f: 'analytics', w: 1240, wide: 1, h: S => pieces.win('tradeprint', head('Tradeprint', 'See where your edge comes from, what costs you, and what to review next.') + pieces.tpaTabs('Overview', S) + stack(pieces.tpaHero(S, { w: 900, h: 330 }), grid('minmax(0,1fr) minmax(0,1.1fr)', pieces.anatomy(S), pieces.brief(S, 2)))) },
    { id: 'identity', name: 'Your Tradeprint and Clarity Score', f: 'analytics', w: 680, h: S => pieces.identity(S) },
    { id: 'tpahero', name: 'Performance overview', f: 'analytics', w: 760, h: S => pieces.tpaHero(S, { w: 710, h: 330 }) },
    { id: 'standout', name: 'What stands out', f: 'analytics', w: 480, h: S => pieces.brief(S) },
    { id: 'best', name: 'Where you do best', f: 'analytics', w: 460, h: S => pieces.rank(S) },
    { id: 'worst', name: 'Where you do worst', f: 'analytics', w: 460, h: S => pieces.rank(S, true) },
    { id: 'breakdown', name: 'Performance breakdown', f: 'analytics', w: 720, h: S => pieces.breakdown(S) },
    { id: 'heatmap', name: 'Weekday and hour', f: 'analytics', w: 560, h: S => pieces.heat(S) },
    { id: 'discipline', name: 'Does discipline show up?', f: 'analytics', w: 600, h: S => pieces.duels(S) },
    { id: 'confluences', name: 'Confluences', f: 'analytics', w: 720, h: S => pieces.confs(S) },
    { id: 'months', name: 'Months and trading days', f: 'analytics', w: 760, h: S => pieces.months(S) },
    { id: 'anatomy', name: 'Winners against losers', f: 'analytics', w: 480, h: S => pieces.anatomy(S) },
    { id: 'playbook', name: 'Strategy Playbook', f: 'playbook', w: 720, h: S => pieces.playbook(S) },
    { id: 'strategies', name: 'Strategies', f: 'playbook', w: 760, h: S => pieces.strategyCards(S) },
    { id: 'rules', name: 'My rules', f: 'rules', w: 620, h: S => pieces.myRules(S) },
    { id: 'adherence', name: 'Rule adherence', f: 'rules', w: 720, h: S => pieces.adherence(S) },
    { id: 'simulator', name: 'Simulator: Monte Carlo', f: 'simulator', w: 760, h: S => pieces.simulator(S, { w: 712, h: 290 }) },
    { id: 'whatif', name: 'Simulator: What-If', f: 'simulator', w: 640, h: S => pieces.whatIf(S, { w: 594, h: 240 }) },
    { id: 'logtrade', name: 'Log Trade', f: 'multi', w: 480, h: S => pieces.logTrade(S) },
    { id: 'multiaccount', name: 'P&L per Account', f: 'multi', w: 480, h: S => pieces.multiPnl(S) },
    { id: 'accounts', name: 'Account types and balance', f: 'accounts', w: 480, h: S => pieces.accountList(S) },
    { id: 'propcard', name: 'Prop evaluation', f: 'prop', w: 400, h: S => pieces.propCard(S) },
    { id: 'propfunded', name: 'Funded account', f: 'prop', w: 400, h: S => pieces.propCard(S, 1) },
    { id: 'propcenter', name: 'Prop Firm Command Center', f: 'prop', w: 780, h: S => stack(pieces.propTape(S), `<div class="pf-cards" style="grid-template-columns:1fr 1fr">${pieces.propCard(S)}${pieces.propCard(S, 1)}</div>`) },
    { id: 'propfinance', name: 'Prop firm Financial Overview', f: 'prop', w: 720, h: S => pieces.propLife(S) },
    { id: 'mentors', name: 'Your Mentors', f: 'mentorship', w: 560, h: S => pieces.mentors(S) },
    { id: 'feedback', name: 'Mentor feedback', f: 'mentorship', w: 480, h: S => pieces.feedback(S) },
    { id: 'reviewqueue', name: 'Mentor View: Review Queue', f: 'mentorship', w: 560, h: S => pieces.queue(S) },
    { id: 'econ', name: 'Economic News', f: 'market', w: 600, h: S => pieces.econ(S) },
    { id: 'hours', name: 'Market Hours & Holidays', f: 'market', w: 520, h: S => pieces.hours(S) },
    { id: 'calendar', name: 'Calendar, full month', f: 'calendar', w: 940, wide: 1, h: S => pieces.calendar(S) },
    { id: 'calweeks', name: 'Calendar, two weeks', f: 'calendar', w: 640, h: S => pieces.calendar(S, { weeks: 2, from: 1, weekend: false }) },
    { id: 'day', name: 'Trading day review', f: 'journal', w: 580, h: S => pieces.day(S) },
    { id: 'trades', name: 'Trades list', f: 'journal', w: 700, h: S => pieces.tradesTable(S) },
    { id: 'notes', name: 'Notes', f: 'journal', w: 720, h: S => pieces.notes(S) },
    { id: 'academy', name: 'Academy courses', f: 'academy', w: 940, wide: 1, h: S => pieces.academyHome(S, { cols: 3, n: 6 }) },
    { id: 'academyduo', name: 'Academy, four courses', f: 'academy', w: 620, h: S => pieces.academyHome(S, { cols: 2, ids: ['fundamentals', 'risk', 'propfirm', 'orderflow'] }) },
    { id: 'lesson', name: 'Academy lesson', f: 'academy', w: 520, h: S => pieces.lesson(S) },
    { id: 'quiz', name: 'Academy knowledge check', f: 'academy', w: 480, h: S => pieces.quiz(S), alt: S => pieces.quiz(S, { answered: true }), altName: 'Answer shown' },
    { id: 'prints', name: 'Prints feed', f: 'prints', w: 520, h: S => pieces.prints(S) },
    { id: 'calculator', name: 'Futures P&L Calculator', f: 'calculator', w: 520, h: S => pieces.calc(S) },
    { id: 'phone', name: 'Dashboard on a phone', f: 'dashboard', w: 390, phone: 1, h: S => pieces.phone(S) },
    { id: 'phonecal', name: 'Calendar on a phone', f: 'calendar', w: 390, phone: 1, h: S => pieces.phone(S, 'cal') }
  ];
  const screen = id => SCREENS.find(s => s.id === id) || SCREENS[1];

  /* ============================================================
     5. FACTS
     Checked against the December 2026 dashboard, homepage and checkout.
     Only list things a user can open today.
     ============================================================ */
  const FEATURES = [
    { id: 'journal', name: 'Trading journal', plan: 'free', icon: 'trades', line: 'Log every trade with setup, grade, mistakes and notes', title: 'Every trade,\n[with its context.]', screen: 'day' },
    { id: 'dashboard', name: 'Dashboard', plan: 'free', icon: 'dashboard', line: 'Your market, rules and checklist on one screen', title: 'Start your day\n[with a plan.]', screen: 'dashboard' },
    { id: 'market', name: 'News and market hours', plan: 'free', icon: 'news', line: 'Economic releases, holidays and early closes', title: 'Know what moves\n[the market today.]', screen: 'market' },
    { id: 'rules', name: 'Trading rules', plan: 'free', icon: 'shield', line: 'Checked against every trade you log', title: 'Set your rules.\n[See if you follow them.]', screen: 'rulestoday' },
    { id: 'checklist', name: 'Execution Checklist', plan: 'free', icon: 'checklist', line: 'Confirm the setup before you take it', title: 'Is it your setup?\n[Check first.]', screen: 'checklist' },
    { id: 'playbook', name: 'Playbook', plan: 'free', icon: 'playbook', line: 'Entries, exits and risk for every strategy', title: 'Write it down.\n[Trade it the same way.]', screen: 'playbook' },
    { id: 'simulator', name: 'Simulator', plan: 'free', icon: 'dice', line: 'Monte Carlo and What-If on your own trades', title: 'Test a change\n[before you make it.]', screen: 'simulator' },
    { id: 'calendar', name: 'P&L calendar', plan: 'free', icon: 'calendar', line: 'Daily and weekly results at a glance', title: 'Your month,\n[day by day.]', screen: 'calendar' },
    { id: 'multi', name: 'Multi-account logging', plan: 'free', icon: 'layers', line: 'One trade, several accounts, each with its own P&L', title: 'One trade.\n[Every account.]', screen: 'multiaccount' },
    { id: 'accounts', name: 'Account types and balance', plan: 'free', icon: 'wallet', line: 'Live, prop and paper, with optional balance tracking', title: 'Live, prop, paper.\n[Kept apart.]', screen: 'accounts' },
    { id: 'academy', name: 'Tradeprint Academy', plan: 'free', icon: 'academy', line: '12 courses and 161 lessons, completely free', title: 'Learn to trade.\n[For free.]', screen: 'academy' },
    { id: 'analytics', name: 'Your Tradeprint', plan: 'pro', icon: 'tradeprint', line: 'Strengths, weaknesses and what to review next', title: 'See where your\n[edge comes from.]', screen: 'tradeprint' },
    { id: 'prop', name: 'Prop Firm Command Center', plan: 'pro', icon: 'prop', line: 'Targets, drawdown, payouts and what each firm cost you', title: 'Every prop account.\n[One command center.]', screen: 'propcenter' },
    { id: 'mentorship', name: 'Mentorship', plan: 'pro', icon: 'mentorship', line: 'Share trades with a mentor and choose what they see', title: 'Your trading.\n[Their guidance.]', screen: 'mentors' },
    { id: 'prints', name: 'Prints', plan: 'pro', icon: 'prints', line: 'Share logged trades and follow other traders', title: 'Share the trade.\n[Not just the P&L.]', screen: 'prints' },
    { id: 'calculator', name: 'Futures calculators', plan: 'pro', icon: 'calculator', line: 'P&L, points and position size', title: 'Know the risk\n[before the entry.]', screen: 'calculator' }
  ];
  const feature = id => FEATURES.find(f => f.id === id) || FEATURES[0];
  const PLANS = {
    free: { name: 'Free', price: '$0', note: 'No card needed', items: ['Trading journal and P&L calendar', 'Playbook, rules and checklists', 'Simulator: Monte Carlo and What-If', 'News, market hours and holidays', 'Academy: 12 courses, 161 lessons', 'Up to 5 accounts'] },
    pro: { name: 'Pro', price: '$29.99', per: '/month', note: 'Everything in Free, plus:', items: ['Your Tradeprint analytics', 'Prop Firm Command Center', 'Mentorship', 'Prints and leaderboards', 'Futures calculators', 'Unlimited accounts'] }
  };
  const OFFER = { regular: '$29.99', promo: '$19.49', code: 'TRADEPRINT', off: '35% off' };
  const SLOGAN = 'Discover your\n[trading fingerprint.]';

  /* ============================================================
     6. ART: themes and the fingerprint
     ============================================================ */
  // mode: which text and app colors to use. style: grid, glow, gradient, fingerprint, dots, plain
  const THEMES = [
    { id: 'graphite', name: 'Graphite', bg: '#0c0e14', bg2: '#171a24', accent: '#6366f1', style: 'grid', mode: 'dark' },
    { id: 'signal', name: 'Indigo glow', bg: '#0c0e14', bg2: '#312e81', accent: '#6366f1', style: 'glow', mode: 'dark' },
    { id: 'print', name: 'Fingerprint', bg: '#0c0e14', bg2: '#1e1b4b', accent: '#6366f1', style: 'fingerprint', mode: 'dark' },
    { id: 'violet', name: 'Violet fade', bg: '#0b0a1a', bg2: '#4338ca', accent: '#a5b4fc', style: 'gradient', mode: 'dark' },
    { id: 'indigo', name: 'Solid indigo', bg: '#4f46e5', bg2: '#6366f1', accent: '#ffffff', style: 'fingerprint', mode: 'dark' },
    { id: 'black', name: 'Black', bg: '#000000', bg2: '#0c0e14', accent: '#818cf8', style: 'plain', mode: 'dark' },
    { id: 'steel', name: 'Steel blue', bg: '#0a1220', bg2: '#1e3a5f', accent: '#60a5fa', style: 'glow', mode: 'dark' },
    { id: 'profit', name: 'Green room', bg: '#07130e', bg2: '#14532d', accent: '#34d399', style: 'glow', mode: 'dark' },
    { id: 'paper', name: 'Paper', bg: '#f4f5f8', bg2: '#ffffff', accent: '#4f46e5', style: 'dots', mode: 'light' },
    { id: 'lavender', name: 'Lavender', bg: '#e9eafd', bg2: '#c7d2fe', accent: '#4f46e5', style: 'gradient', mode: 'light' }
  ];
  const STYLES = [['plain', 'Plain'], ['grid', 'Grid'], ['dots', 'Dots'], ['glow', 'Glow'], ['gradient', 'Gradient'], ['fingerprint', 'Fingerprint']];
  const hexRgb = h => { let x = String(h || '').replace('#', ''); if (x.length === 3) x = x.split('').map(c => c + c).join(''); const n = parseInt(x, 16); return Number.isFinite(n) && x.length === 6 ? [n >> 16 & 255, n >> 8 & 255, n & 255] : [12, 14, 20]; };
  const rgba = (h, a) => `rgba(${hexRgb(h).join(',')},${a})`;
  const mix = (a, b, k) => { const x = hexRgb(a), y = hexRgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lum = h => { const [r, g, b] = hexRgb(h).map(c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  // Text colors that stay readable on the chosen background
  function inks(t) {
    const avg = t.style === 'gradient' ? (lum(t.bg) + lum(t.bg2)) / 2 : lum(t.bg), dark = avg < 0.3;
    return { dark, text: dark ? '#ffffff' : '#12141b', muted: dark ? mix(t.bg, '#ffffff', avg > 0.08 ? 0.8 : 0.66) : '#4b5263', dim: dark ? mix(t.bg, '#ffffff', 0.5) : '#6b7282', line: dark ? 'rgba(255,255,255,.16)' : 'rgba(18,20,27,.14)', fill: dark ? 'rgba(255,255,255,.07)' : 'rgba(18,20,27,.05)', onAccent: lum(t.accent) > 0.42 ? '#12141b' : '#ffffff' };
  }

  // Original artwork: ridge lines of a fingerprint, traced as contours. Box is 1000 x 1240.
  const FINGERPRINT = (() => {
    const W = 1000, H = 1240, G = 10, nx = W / G, ny = H / G, cx = 500, cy = 560;
    // The field whose level lines are the ridges: a loop that opens towards the bottom
    const f = (x, y) => {
      const dx = (x - cx) / 1.0, dy = (y - cy) / 1.22, a = Math.atan2(dy, dx);
      let r = Math.hypot(dx, dy);
      r += 20 * Math.sin(a * 2 + 0.9) + 12 * Math.sin(a * 3 - r / 110) + 7 * Math.sin(x / 77 + y / 113);
      const down = Math.max(0, y - cy - 60) / 560;                // below the core the ridges spread into arches
      return r * (1 - 0.36 * down * down) + Math.abs(dx) * 0.16 * down;
    };
    const inside = (x, y) => { const u = (x - 500) / 440, v = (y - 620) / 590; return Math.pow(Math.abs(u), 2.4) + Math.pow(Math.abs(v), 2.4) < 1; };
    const v = []; for (let j = 0; j <= ny; j++) { v.push([]); for (let i = 0; i <= nx; i++) v[j].push(f(i * G, j * G)); }
    const ridges = [], R = rng(31);
    for (let lv = 16; lv < 640; lv += 27) {
      const segs = new Map(), key = p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`, add = (a, b) => { const ka = key(a), kb = key(b); if (ka === kb) return; (segs.get(ka) || segs.set(ka, { p: a, n: [] }).get(ka)).n.push(kb); (segs.get(kb) || segs.set(kb, { p: b, n: [] }).get(kb)).n.push(ka); };
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const q = [v[j][i], v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]], c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], pts = [];
        for (let e = 0; e < 4; e++) { const a = q[e], b = q[(e + 1) % 4]; if ((a < lv) !== (b < lv)) { const t = (lv - a) / (b - a), A = c[e], B = c[(e + 1) % 4]; pts.push([(A[0] + (B[0] - A[0]) * t) * G, (A[1] + (B[1] - A[1]) * t) * G]); } }
        if (pts.length >= 2) add(pts[0], pts[1]); if (pts.length === 4) add(pts[2], pts[3]);
      }
      const seen = new Set();
      const walk = k => { const out = []; let cur = k; while (cur && !seen.has(cur)) { seen.add(cur); const s = segs.get(cur); out.push(s.p); cur = s.n.find(z => !seen.has(z)); } return out; };
      const starts = [...segs.keys()].sort((a, b) => segs.get(a).n.length - segs.get(b).n.length);
      for (const k of starts) { if (seen.has(k)) continue; const line = walk(k); if (segs.get(k).n.length === 2 && line.length > 4) line.push(line[0]);
        // Break ridges into pieces, the way a real print has gaps
        let cur = [], gap = 0, run = 26 + R() * 90;
        line.forEach(p => { if (gap > 0) { gap--; return; } if (!inside(p[0], p[1])) { if (cur.length > 5) ridges.push(cur); cur = []; return; } cur.push(p); if (cur.length > run) { if (cur.length > 5) ridges.push(cur); cur = []; gap = 2; run = 26 + R() * 90; } });
        if (cur.length > 5) ridges.push(cur);
      }
    }
    const paths = ridges.map(r => { let d = `M${r[0][0].toFixed(0)} ${r[0][1].toFixed(0)}`; for (let i = 1; i < r.length - 1; i += 1) { const mx = (r[i][0] + r[i + 1][0]) / 2, my = (r[i][1] + r[i + 1][1]) / 2; d += `Q${r[i][0].toFixed(0)} ${r[i][1].toFixed(0)} ${mx.toFixed(0)} ${my.toFixed(0)}`; } let len = 0; for (let i = 1; i < r.length; i++) len += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]); return { d, len, dist: Math.hypot(r[0][0] - 500, r[0][1] - 560) }; }).sort((a, b) => a.dist - b.dist);
    return { w: W, h: H, paths, svg: (color, op = 1, width = 11) => `<svg viewBox="0 0 ${W} ${H}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${op}"><path d="${paths.map(p => p.d).join('')}"/></svg>` };
  })();

  /* ============================================================
     CSS for the screens: the dashboard's own rules, limited to what these screens use
     ============================================================ */
  const CSS = `.tpx h1,.tpx h2,.tpx h3{font-weight:600;letter-spacing:-0.01em}
.tpx button,.tpx input{font-family:inherit}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .num,.tpx .stat-value,.tpx .dashboard-focus-value,.tpx .dashboard-list-value,.tpx .cal-stat-value,.tpx .cal-day-pnl,.tpx .cal-week-pnl,.tpx .day-modal-stat-val,.tpx .trade-feed-pnl,.tpx .calc-result-value,.tpx .print-pnl-chip,.tpx .trades-table-cell,.tpx .econ-metric-val,.tpx .econ-card-time{font-variant-numeric:tabular-nums;font-feature-settings:"tnum"}
.tpx .tpa-day.is-out{background:none}
.tpx .dash-hero .stat-card:last-child,.tpx .calc-result-card:last-child,.tpx .dash-snap-cell:last-child{box-shadow:none}
.tpx svg{flex-shrink:0}
.tpx .btn-primary,.tpx .btn-secondary,.tpx .account-manage-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:36px;padding:0px 14px;border-radius:var(--r-md);border:1px solid transparent;font-size:var(--fs-md);font-weight:600;line-height:1;white-space:nowrap;text-decoration:none}
.tpx .btn-primary{background:var(--accent);border-color:var(--accent);color:rgb(255, 255, 255);box-shadow:var(--btn-sheen), 0 1px 2px rgba(10, 12, 40, 0.35)}
.tpx .btn-primary svg,.tpx .is-compact .xc-status-icon svg{width:15px;height:15px}
.tpx .btn-secondary,.tpx .account-manage-btn{background:var(--raised);border-color:var(--line);color:var(--text)}
.tpx .strategy-action-btn,.tpx .day-modal-share,.tpx .toggle-btn,.tpx .modal-close,.tpx .day-modal-close{display:inline-flex;align-items:center;justify-content:center;background:none;border:1px solid transparent;color:var(--text2);border-radius:var(--r-sm)}
.tpx .strategy-action-btn{width:28px;height:28px}
.tpx .strategy-action-btn svg,.tpx .xc-icon-btn svg{width:15px;height:15px;stroke:currentcolor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tpx .tpa-tag.weakness{background:var(--neg-soft);color:var(--danger)}
.tpx .modal-close,.tpx .day-modal-close{width:32px;height:32px;font-size:22px;line-height:1;font-weight:300}
.tpx .tpa-tag.weakness{background:var(--neg-soft);color:var(--danger)}
.tpx .form-field{margin-bottom:18px;min-width:0px}
.tpx .form-field label,.tpx .calc-field label,.tpx .strategy-playbook-field label{display:block;font-size:var(--fs-sm);font-weight:500;color:var(--text2);margin-bottom:7px;letter-spacing:0px}
.tpx .mh-main,.tpx b{font-variant-numeric:tabular-nums}
.tpx .mh-main,.tpx b{font-variant-numeric:tabular-nums}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .trade-feed-left,.tpx .account-list-main,.tpx .trading-rule-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx .account-picker-btn{width:100%;min-height:38px;padding:0px 34px 0px 12px;border-radius:var(--r-md);border:1px solid var(--line);background:var(--inset);color:var(--text);font-style:inherit;font-variant:inherit;font-weight:inherit;font-stretch:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-base);line-height:1;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:relative}
.tpx .account-picker-btn::after{content:"";position:absolute;right:13px;top:50%;width:6px;height:6px;border-right:1.6px solid var(--text2);border-bottom:1.6px solid var(--text2);transform:translateY(-70%) rotate(45deg)}
.tpx .switch{position:relative;width:38px;height:22px;flex:0 0 38px;display:inline-block}
.tpx .switch input,.tpx .prints-mini-switch input{opacity:0;width:0px;height:0px;position:absolute}
.tpx .slider,.tpx .prints-mini-switch span{position:absolute;inset:0px;background:var(--line-strong);border-radius:999px}
.tpx .slider::before,.tpx .prints-mini-switch span::before{content:"";position:absolute;width:16px;height:16px;left:3px;top:3px;background:rgb(255, 255, 255);border-radius:50%;box-shadow:rgba(0, 0, 0, 0.35) 0px 1px 2px}
.tpx input:checked + .slider,.tpx .prints-mini-switch input:checked + span,.tpx .ac-level.is-intermediate::before{background:var(--accent)}
.tpx input:checked + .slider::before,.tpx .prints-mini-switch input:checked + span::before{transform:translateX(16px)}
.tpx .prints-mini-switch{position:relative;width:38px;height:22px;flex:0 0 38px}
.tpx .prints-mini-switch input,.tpx .switch input{opacity:0;width:0px;height:0px;position:absolute}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .account-controls{display:flex;align-items:center;gap:8px}
.tpx .account-picker{position:relative;min-width:190px}
.tpx .account-picker-btn{background:var(--surface);padding-left:34px;font-weight:500;font-size:var(--fs-md)}
.tpx .account-picker-btn::before{content:"";position:absolute;left:12px;top:50%;width:14px;height:14px;transform:translateY(-50%);background:currentcolor;opacity:0.55;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2' y='5' width='20' height='14' rx='2'/%3E%3Cpath d='M2 10h20'/%3E%3C/svg%3E") center center / contain no-repeat}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .xc-cond.is-checked .xc-box{background:var(--accent);border-color:var(--accent)}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .modal-box{background:var(--overlay);border:1px solid var(--line);border-radius:var(--r-xl);width:100%;max-width:520px;max-height:90dvh;overflow-y:auto;box-shadow:var(--shadow-modal);padding:22px 24px 24px}
.tpx .modal-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin:-22px -24px 20px;padding:18px 20px 16px 24px;border-bottom:1px solid var(--line-soft);position:sticky;top:-22px;z-index:3;background:var(--overlay)}
.tpx .modal-title{font-size:16px;font-weight:600;letter-spacing:-0.01em;color:var(--text);line-height:1.35;padding-top:4px}
.tpx .modal-footer{display:flex;gap:10px;justify-content:flex-end;margin:22px -24px -24px;padding:14px 24px;border-top:1px solid var(--line-soft);background:color-mix(in srgb, var(--overlay) 85%, var(--canvas));border-radius:0 0 var(--r-xl) var(--r-xl);position:sticky;bottom:-24px;z-index:2}
.tpx .account-type-new{margin-top:12px}
.tpx .sidebar{width:240px;background:var(--nav);border-right:1px solid var(--line-soft);display:flex;flex-direction:column;padding:14px 0px 12px;flex-shrink:0;overflow:hidden;position:relative;z-index:20}
.tpx .sidebar-header{display:flex;align-items:center;justify-content:flex-start;gap:6px;padding:0px 12px 0px 15px;min-height:36px;margin-bottom:14px}
.tpx .sidebar-logo,.tpx .mobile-logo{font-size:19px;font-weight:700;letter-spacing:-0.03em;text-decoration:none;color:var(--text);white-space:nowrap;overflow:hidden}
.tpx .sidebar-logo span,.tpx .mobile-logo span{color:var(--accent)}
.tpx .toggle-btn{width:30px;height:30px;color:var(--text-3)}
.tpx .toggle-btn svg,.tpx .day-modal-share svg{width:17px;height:17px;stroke:currentcolor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tpx .nav-section{flex:1 1 0%;display:flex;flex-direction:column;gap:4px;padding:0px 10px;overflow:hidden auto}
.tpx .nav-item,.tpx .settings-row{position:relative;display:flex;align-items:center;gap:12px;min-height:38px;padding:0px 11px;border-radius:var(--r-md);font-size:var(--fs-base);font-weight:500;color:var(--text2);text-decoration:none;white-space:nowrap}
.tpx .nav-item svg,.tpx .settings-row svg{width:18px;height:18px;stroke:currentcolor;fill:none;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}
.tpx .nav-item.active{background:var(--raised);color:var(--text)}
.tpx .nav-item.active svg,.tpx a,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .nav-item.active::before{content:"";position:absolute;left:-10px;top:8px;bottom:8px;width:3px;border-radius:0px 3px 3px 0px;background:var(--accent)}
.tpx .sidebar-bottom{display:flex;flex-direction:column;gap:4px;padding:12px 10px 0px;margin-top:8px;border-top:1px solid var(--line-soft)}
.tpx .prop-nav-row,.tpx .prints-nav-row,.tpx .academy-nav-row{border:1px solid var(--line);background:var(--bg2);color:var(--text);min-height:40px;margin-bottom:4px}
.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx a,.tpx .nav-item.active svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .xc-cond.is-checked{border-color:var(--accent-line);background:var(--accent-softer)}
.tpx .nav-free{margin-left:4px;font-size:var(--fs-xs);font-weight:400;color:var(--text2)}
.tpx .avatar{width:30px;height:30px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:rgb(255, 255, 255);flex-shrink:0;overflow:hidden}
.tpx .dashboard-list-title{font-size:var(--fs-md);font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .mobile-topbar{display:none;position:fixed;top:0px;left:0px;right:0px;height:56px;background:color-mix(in srgb, var(--nav) 92%, transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line-soft);align-items:center;padding:0px 10px 0px 8px;z-index:5;gap:8px}
.tpx .hamburger{background:none;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;color:var(--text2);display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:var(--r-md)}
.tpx .hamburger svg{width:21px;height:21px;stroke:currentcolor;fill:none;stroke-width:1.8;stroke-linecap:round}
.tpx .mobile-logo{font-size:18px;flex:1 1 0%}
.tpx .page-header{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:22px;min-height:44px}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .page-header h1{font-size:23px;line-height:1.2;font-weight:600;letter-spacing:-0.02em;color:var(--text)}
.tpx .page-header p{font-size:var(--fs-md);color:var(--text2);margin-top:5px;line-height:1.45;max-width:640px}
.tpx .page-header-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end}
.tpx .page-header-actions .btn-primary{min-height:38px}
.tpx .notes-sidebar-title{font-size:15px;font-weight:600;color:var(--text)}
.tpx .tpa-rank span{font-size:var(--fs-sm);color:var(--text2)}
.tpx .dashboard-panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:18px 20px 20px;min-width:0px}
.tpx .panel-head,.tpx .dashboard-panel-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:-18px -20px 16px;padding:13px 20px;border-bottom:1px solid var(--line-soft);min-height:50px}
.tpx .dashboard-panel > .dashboard-panel-title:first-child{margin:-18px -20px 16px;padding:15px 20px 14px;border-bottom:1px solid var(--line-soft)}
.tpx .dashboard-panel-title{font-size:var(--fs-md);font-weight:600;color:var(--text);letter-spacing:-0.005em}
.tpx .dashboard-panel-heading .dashboard-panel-title,.tpx .pb-rule-list{margin:0px}
.tpx .panel-sub{color:var(--text2);font-size:var(--fs-sm);line-height:1.5;margin-top:2px}
.tpx .stats-grid{display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;margin-bottom:20px}
.tpx .stat-card{padding:15px 18px 16px;min-width:0px;box-shadow:1px 0 0 var(--line-soft), 0 1px 0 var(--line-soft)}
.tpx .stat-label{font-size:var(--fs-sm);font-weight:500;color:var(--text2);margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .stat-value{font-family:var(--font-num);font-size:23px;font-weight:600;line-height:1.15;color:var(--text);letter-spacing:-0.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .dash-hero{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;margin-bottom:16px}
.tpx .dash-hero .stats-grid{border-top-width:medium;border-right-width:medium;border-left-width:medium;border-top-style:none;border-right-style:none;border-left-style:none;border-top-color:currentcolor;border-right-color:currentcolor;border-left-color:currentcolor;border-image:none;border-radius:0px;margin:0px;grid-template-columns:minmax(0px, 1.5fr) repeat(3, minmax(0px, 1fr));border-bottom:1px solid var(--line-soft);background:none}
.tpx .dash-hero .stat-card{padding:20px 24px;box-shadow:1px 0 0 var(--line-soft)}
.tpx .dash-hero .stat-card:last-child,.tpx .calc-result-card:last-child,.tpx .dash-snap-cell:last-child{box-shadow:none}
.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-value{font-size:36px;letter-spacing:-0.02em}
.tpx .dash-hero .stat-card .stat-value{font-size:26px}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .dash-equity{padding:16px 24px 18px}
.tpx .dash-equity-head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:12px}
.tpx .dash-equity-readout{font-size:var(--fs-sm);color:var(--text2);margin-top:3px;min-height:18px}
.tpx .dash-equity-chart{position:relative;height:210px}
.tpx .dash-equity-chart svg{display:block;width:100%;height:100%;overflow:visible}
.tpx .eq-grid line{stroke:var(--line-soft);stroke-width:1;shape-rendering:crispedges}
.tpx .eq-zero{stroke:var(--line-strong);stroke-width:1;stroke-dasharray:3, 4;shape-rendering:crispedges}
.tpx .eq-axis{fill:var(--text-3);font-size:11px;font-family:var(--font-sans);font-variant-numeric:tabular-nums}
.tpx .eq-area-pos{fill:rgba(34, 197, 94, 0.12)}
.tpx .eq-area-neg{fill:rgba(239, 68, 68, 0.12)}
.tpx .eq-line{fill:none;stroke:var(--accent);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .dashboard-list-item:last-child,.tpx .tpa-brief-item:last-child{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor;padding-bottom:0px}
.tpx .dashboard-focus-label{grid-area:label;font-size:var(--fs-md);font-weight:600;color:var(--text)}
.tpx .dashboard-focus-sub{grid-area:sub;font-size:var(--fs-sm);color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .dashboard-focus-value{grid-area:value;font-family:var(--font-num);font-size:22px;font-weight:600;color:var(--text);text-align:right;white-space:nowrap}
.tpx .dashboard-rule-meter{height:8px;background:var(--inset);border:1px solid var(--line-soft);border-radius:999px;overflow:hidden;margin:10px 0px 9px}
.tpx .dashboard-rule-fill{height:100%;width:0%;background:var(--accent);border-radius:999px}
.tpx .calc-field label,.tpx .is-compact .xc-group-head{margin-bottom:6px}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dashboard-list,.tpx .dashboard-panel{display:flex;flex-direction:column}
.tpx .dashboard-list-item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0px;border-bottom:1px solid var(--line-soft)}
.tpx .dashboard-list-item:first-child,.tpx .dr-rule:first-child,.tpx .tpa-brief-item:first-child{padding-top:0px}
.tpx .dashboard-list-item:last-child,.tpx .tpa-brief-item:last-child{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor;padding-bottom:0px}
.tpx .dashboard-list-main,.tpx .page-heading,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .dashboard-list-title{font-size:var(--fs-md);font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .dashboard-list-sub{font-size:var(--fs-sm);color:var(--text2);margin-top:2px}
.tpx .dashboard-list-value{font-family:var(--font-num);font-size:15.5px;font-weight:600;white-space:nowrap}
.tpx .dash-profile-split{display:flex;height:8px;border-radius:999px;overflow:hidden;background:var(--inset);margin:2px 0px 8px;gap:2px}
.tpx .dash-profile-split i{display:block;height:100%}
.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .dash-profile-legend{display:flex;gap:14px;font-size:var(--fs-sm);color:var(--text2);margin-bottom:12px;flex-wrap:wrap}
.tpx .dash-profile-legend span::before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px;background:var(--text-3);vertical-align:1px}
.tpx .dash-profile-legend .w::before,.tpx .dash-profile-split .w,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .dash-profile-legend .l::before,.tpx .dash-profile-split .l,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .dash-kv-grid{display:grid;grid-template-columns:1fr 1fr;column-gap:18px}
.tpx .dash-kv{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:8px 0px;border-bottom:1px solid var(--line-soft);font-size:var(--fs-md);color:var(--text2);min-width:0px}
.tpx .dash-kv b{color:var(--text);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dash-kv-grid .dash-kv:nth-last-child(-n+2),.tpx .trades-table-row:last-child,.tpx .trading-rule-item:last-child,.tpx .tpa-table tbody tr:last-child td{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor}
.tpx .strategies-grid{display:grid;grid-template-columns:repeat(auto-fill, minmax(280px, 1fr));gap:12px}
.tpx .strategy-card{position:relative;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:16px 16px 14px 18px}
.tpx .strategy-card.selected{border-color:var(--accent-line);background:color-mix(in srgb, var(--surface) 88%, var(--accent))}
.tpx .strategy-card.selected::before{content:"";position:absolute;left:-1px;top:14px;bottom:14px;width:3px;border-radius:0px 3px 3px 0px;background:var(--accent)}
.tpx .strategy-card-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.tpx .strategy-card-header-left{display:flex;align-items:center;gap:8px;min-width:0px}
.tpx .strategy-name,.tpx .strategy-card-header-left .strategy-name{font-size:15px;font-weight:600;min-width:0px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tpx .strategy-actions{display:flex;gap:2px;opacity:0.7}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .strategy-desc{font-size:var(--fs-md);color:var(--text2);margin-bottom:12px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.tpx .confluence-list{display:flex;flex-wrap:wrap;gap:6px}
.tpx .confluence-tag{display:inline-flex;align-items:center;min-height:24px;background:var(--inset);border:1px solid var(--line-soft);border-radius:999px;padding:0px 10px;font-size:var(--fs-sm);color:var(--text2)}
.tpx .notes-sidebar-title{font-size:15px;font-weight:600;color:var(--text)}
.tpx .tpa-span,.tpx .tpa-need,.tpx .tpa-duel-plot{display:grid;gap:8px}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .strategy-playbook{margin-top:20px}
.tpx .strategy-playbook-panel,.tpx .print-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg)}
.tpx .strategy-playbook-panel{padding:0px 0px 6px;overflow:hidden}
.tpx .strategy-playbook-head{display:flex;justify-content:space-between;gap:16px;padding:20px 24px 18px;border-bottom:1px solid var(--line-soft);background:color-mix(in srgb, var(--surface) 94%, var(--accent))}
.tpx .strategy-playbook-kicker{color:var(--accent-text);font-size:var(--fs-sm);font-weight:600;margin-bottom:4px}
.tpx .strategy-playbook-title{font-size:21px;font-weight:600;letter-spacing:-0.015em}
.tpx .strategy-playbook-sub{color:var(--text2);font-size:var(--fs-md);margin-top:5px;line-height:1.5}
.tpx .strategy-playbook-section{border-top:1px solid var(--line-soft);padding:18px 24px;margin:0px}
.tpx .strategy-playbook-head + .strategy-playbook-section,.tpx .econ-metric-row:first-child{border-top-width:medium;border-top-style:none;border-top-color:currentcolor}
.tpx .dashboard-list-item:first-child,.tpx .dr-rule:first-child,.tpx .tpa-brief-item:first-child{padding-top:0px}
.tpx .strategy-playbook-section-title{font-size:var(--fs-md);font-weight:600;margin-bottom:12px;color:var(--text)}
.tpx .strategy-playbook-grid{display:grid;grid-template-columns:repeat(2, minmax(0px, 1fr));gap:14px}
.tpx .calc-input-grid{display:grid;gap:12px}
.tpx .cal-header{display:flex;align-items:center;justify-content:space-between;gap:16px 24px;flex-wrap:wrap;padding:10px 12px 10px 10px;margin-bottom:12px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg)}
.tpx .cal-nav{display:flex;align-items:center;gap:6px}
.tpx .cal-nav-btn{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:var(--r-md);border:1px solid var(--line);background:var(--inset);color:var(--text2)}
.tpx .cal-nav-btn svg{width:16px;height:16px;stroke:currentcolor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tpx .cal-month-label{min-width:168px;text-align:center;font-size:18px;font-weight:600;letter-spacing:-0.015em;font-variant-numeric:tabular-nums}
.tpx .cal-header-right{display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:flex-end}
.tpx .cal-monthly-stats{display:flex;align-items:stretch;gap:0px}
.tpx .cal-stat{text-align:right;padding:2px 18px;border-left:1px solid var(--line-soft)}
.tpx .cal-stat:first-child{border-left-width:medium;border-left-style:none;border-left-color:currentcolor}
.tpx .cal-stat-label{font-size:var(--fs-xs);font-weight:500;color:var(--text2);margin-bottom:1px;white-space:nowrap}
.tpx .cal-stat-value{font-family:var(--font-num);font-size:21px;font-weight:600;color:var(--text);line-height:1.2;white-space:nowrap}
.tpx .cal-grid-wrapper{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden}
.tpx .cal-day-headers{display:grid;grid-template-columns:repeat(7, minmax(0px, 1fr)) 128px;border-bottom:1px solid var(--line);background:var(--inset)}
.tpx .cal-grid{display:grid;grid-template-columns:repeat(7, minmax(0px, 1fr)) 128px;grid-auto-rows:118px}
.tpx .cal-cell{--heat:0;border-right:1px solid var(--line-soft);border-bottom:1px solid var(--line-soft);padding:8px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;overflow:hidden}
.tpx .cal-cell.other-month{background:color-mix(in srgb, var(--surface) 70%, var(--canvas))}
.tpx .cal-cell.other-month .cal-day-pnl,.tpx .cal-cell.other-month .cal-day-trades,.tpx .cal-cell.other-month .cal-day-winrate{opacity:0.55}
.tpx .cal-cell:has(.cal-day-pnl.green),.tpx .cal-cell.is-pos{background:rgba(34, 197, 94, calc(0.05 + var(--heat) * 0.17))}
.tpx .cal-cell:has(.cal-day-pnl.red),.tpx .cal-cell.is-neg{background:rgba(239, 68, 68, calc(0.05 + var(--heat) * 0.17))}
.tpx .cal-cell.today{box-shadow:inset 0 0 0 1px var(--accent-line)}
.tpx .cal-day-num{position:absolute;top:7px;left:8px;min-width:22px;height:22px;padding:0px 4px;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:var(--fs-sm);font-weight:600;color:var(--text2);font-variant-numeric:tabular-nums}
.tpx .cal-cell.today .cal-day-num{background:var(--accent);color:rgb(255, 255, 255) !important;opacity:1 !important}
.tpx .cal-day-pnl{font-family:var(--font-num);font-size:18px;font-weight:600;line-height:1.15;text-align:center;letter-spacing:-0.01em}
.tpx .cal-day-pnl.green,.tpx .dash-kv b.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .cal-day-pnl.red,.tpx .dash-kv b.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .cal-day-trades,.tpx .cal-day-winrate{font-size:var(--fs-xs);color:var(--text2);text-align:center;line-height:1.35}
.tpx .cal-day-trades{margin-top:3px}
.tpx .cal-week-cell{border-bottom:1px solid var(--line-soft);background:var(--accent-softer);padding:8px 10px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px}
.tpx .cal-week-pnl{font-family:var(--font-num);font-size:17px;font-weight:600;text-align:center;line-height:1.2}
.tpx .cal-week-pnl.green,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .cal-week-pnl.red,.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .cal-week-meta{font-size:var(--fs-xs);color:var(--text2);text-align:center;line-height:1.5}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .cal-week-cell:not(.has-trades)::before{content:"No trades";color:var(--text-3);font-size:var(--fs-xs)}
.tpx .tpa-rank span{font-size:var(--fs-sm);color:var(--text2)}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .day-modal-box{background:var(--overlay);border:1px solid var(--line);border-radius:var(--r-xl);width:100%;max-width:880px;min-height:min(80vh, 760px);max-height:92dvh;overflow-y:auto;display:flex;flex-direction:column;box-shadow:var(--shadow-modal)}
.tpx .day-modal-header{position:sticky;top:0px;z-index:4;padding:18px 20px 16px 28px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line-soft);background:var(--overlay)}
.tpx .day-modal-date{font-size:22px;font-weight:600;letter-spacing:-0.02em;min-width:0px;padding-right:8px;line-height:1.25}
.tpx .day-modal-header-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;flex-shrink:0}
.tpx .day-modal-header-actions .day-modal-close{margin-top:0px}
.tpx .day-modal-share{width:34px;height:34px;border:1px solid var(--line);background:var(--inset)}
.tpx .day-modal-share svg,.tpx .toggle-btn svg{width:17px;height:17px;stroke:currentcolor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tpx .day-modal-close{width:34px;height:34px;font-size:24px}
.tpx .day-modal-stats{display:block;padding:0px}
.tpx .day-modal-stat-row{display:grid;grid-template-columns:repeat(auto-fit, minmax(110px, 1fr));border-bottom:1px solid var(--line-soft);width:100%;background:var(--bg2)}
.tpx .day-modal-stat{display:flex;flex-direction:column;gap:2px;padding:14px 20px 14px 28px;box-shadow:1px 0 0 var(--line-soft)}
.tpx .day-modal-stat-row .day-modal-stat + .day-modal-stat{padding-left:20px}
.tpx .day-modal-stat-label{font-size:var(--fs-sm);color:var(--text2);font-weight:500}
.tpx .day-modal-stat-val{font-family:var(--font-num);font-size:24px;font-weight:600;line-height:1.2}
.tpx .day-modal-body{padding:4px 28px 28px;flex:1 1 0%}
.tpx .day-modal-section-title{font-size:var(--fs-md);font-weight:600;color:var(--text);margin:22px 0px 10px;display:flex;align-items:center;gap:8px}
.tpx .day-modal-header-actions .day-modal-close{margin-top:0px}
.tpx .trade-feed,.tpx .account-list{display:flex;flex-direction:column;gap:6px}
.tpx .trade-feed-item{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 12px 12px 16px;background:var(--bg2);border:1px solid var(--line-soft);border-radius:var(--r-md);position:relative;overflow:hidden}
.tpx .trade-feed-item::before{content:"";position:absolute;left:0px;top:0px;bottom:0px;width:3px;background:var(--text-3)}
.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .trade-feed-left,.tpx .account-list-main,.tpx .trading-rule-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx .trade-feed-strat{font-size:var(--fs-base);font-weight:600;margin-bottom:2px;overflow-wrap:anywhere}
.tpx .trade-feed-detail,.tpx .print-card-bio,.tpx .print-card-date,.tpx .print-meta{font-size:var(--fs-sm);color:var(--text2);line-height:1.5}
.tpx .trade-feed-pnl{font-family:var(--font-num);font-size:17px;font-weight:600;white-space:nowrap}
.tpx .trade-feed-pnl.green,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .trade-feed-pnl.red,.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .notes-top-bar{display:flex;gap:2px;align-items:center;flex-wrap:wrap}
.tpx .notes-format-btn{min-width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;gap:6px;background:none;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;color:var(--text2);padding:0px 8px;border-radius:var(--r-sm);font-style:inherit;font-variant:inherit;font-weight:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md)}
.tpx .notes-format-divider{width:1px;height:18px;background:var(--line);margin:0px 4px}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .notes-autosave{font-size:var(--fs-xs);font-weight:600;color:var(--text-3);margin-left:auto;white-space:nowrap;padding:0px 6px}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .mh-icon{width:14px;height:14px;flex:0 0 auto;stroke:var(--mh);fill:none;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
.tpx .cal-cell.other-month .cal-day-pnl,.tpx .cal-cell.other-month .cal-day-trades,.tpx .cal-cell.other-month .cal-day-winrate{opacity:0.55}
.tpx .mo-row > svg.mh-icon{stroke:var(--mh)}
.tpx .trading-rule-item .switch,.tpx .tpa-tape-head .tpa-seg{flex:0 0 auto}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .mh-modal .econ-modal-kicker{color:var(--mh)}
.tpx .mh-card{flex:0 0 auto;border:1px solid var(--line-soft);border-radius:var(--r-md);background:var(--bg2);overflow:hidden}
.tpx .mh-card .mh-row:first-child{border-top:0px}
.tpx .day-modal-header-actions .day-modal-close{margin-top:0px}
.tpx .mh-row{display:grid;grid-template-columns:minmax(0px, 1fr) minmax(0px, 1fr);gap:4px 16px;padding:12px 14px;border-top:1px solid var(--line-soft)}
.tpx .mh-market,.tpx .mh-main{font-size:var(--fs-md);font-weight:600;color:var(--text);line-height:1.35}
.tpx .mh-instruments{margin-top:2px;font-size:var(--fs-xs);color:var(--text2);overflow-wrap:anywhere}
.tpx .mh-main,.tpx .mh-market{font-size:var(--fs-md);font-weight:600;color:var(--text);line-height:1.35}
.tpx .mh-main,.tpx b{font-variant-numeric:tabular-nums}
.tpx .mh-foot{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:4px;font-size:var(--fs-xs);line-height:1.5;color:var(--text2)}
.tpx .cal-day-news{position:absolute;bottom:6px;left:6px;display:inline-flex;align-items:center;gap:3px;height:18px;padding:0px 6px 0px 5px;border-radius:5px;border:1px solid var(--line-strong);background:var(--overlay);color:var(--text2);font-size:10.5px;font-weight:700;line-height:1;pointer-events:none;z-index:1;font-variant-numeric:tabular-nums}
.tpx .cal-day-news svg{width:10px;height:10px;stroke:var(--danger);fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.tpx .cal-cell.other-month .cal-day-pnl,.tpx .cal-cell.other-month .cal-day-trades,.tpx .cal-cell.other-month .cal-day-winrate{opacity:0.55}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .econ-modal-box{max-width:720px;min-height:unset}
.tpx .econ-modal-header{align-items:flex-start}
.tpx .econ-modal-kicker{margin-bottom:4px;font-size:var(--fs-sm);font-weight:600;color:var(--danger)}
.tpx .econ-modal-date{font-size:21px}
.tpx .econ-modal-sub{margin-top:4px;font-size:var(--fs-md);color:var(--text2)}
.tpx .econ-modal-body{display:flex;flex-direction:column;gap:8px;padding:20px 28px 28px}
.tpx .econ-filter{display:inline-flex;align-self:flex-start;flex-shrink:0;gap:3px;margin:16px 28px 0px;padding:3px;background:var(--inset);border:1px solid var(--line-soft);border-radius:var(--r-md)}
.tpx .econ-filter-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:30px;padding:0px 11px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:var(--r-sm);background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:600;white-space:nowrap}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .econ-filter-btn.active,.tpx .prints-tab.active{background:var(--raised);color:var(--text);box-shadow:0 0 0 1px var(--line-strong)}
.tpx .econ-filter-count{color:var(--text2);font-weight:500;font-variant-numeric:tabular-nums}
.tpx .econ-impact-badge{grid-area:impact;justify-self:end;display:inline-flex;align-items:center;gap:6px;min-height:22px;padding:0px 8px;border:1px solid var(--neg-line);border-radius:999px;background:var(--neg-soft);color:var(--text);font-size:var(--fs-xs);font-weight:600;white-space:nowrap}
.tpx .econ-impact-badge::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--danger)}
.tpx .day-modal-header-actions .day-modal-close{margin-top:0px}
.tpx .econ-card{border:1px solid var(--line-soft);border-radius:var(--r-md);background:var(--bg2);overflow:hidden}
.tpx .econ-card-head{display:grid;grid-template-columns:auto minmax(0px, 1fr) auto auto;grid-template-areas:"time name impact chev";align-items:center;column-gap:14px;width:100%;padding:12px 16px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;background:none;color:var(--text);font:inherit;text-align:left}
.tpx .econ-card-time{grid-area:time;min-width:80px;font-size:var(--fs-md);font-weight:600;color:var(--text);white-space:nowrap}
.tpx .econ-card-head .econ-card-name{grid-area:name;min-width:0px}
.tpx .econ-card-chevron{grid-area:chev;justify-self:end;width:7px;height:7px;margin-right:2px;border-right:1.6px solid var(--text2);border-bottom:1.6px solid var(--text2);transform:rotate(-45deg)}
.tpx .econ-card.open .econ-card-head{grid-template-columns:minmax(0px, 1fr) auto auto;grid-template-areas:"time status chev" "name impact impact";gap:6px 10px;padding:14px 18px 0px}
.tpx .tpa-day.is-out{background:none}
.tpx .econ-card.open .econ-card-chevron{transform:rotate(45deg)}
.tpx .econ-card-body{display:none;padding:0px 18px 16px}
.tpx .econ-card.open .econ-card-body,.tpx .cal-week-meta span,.tpx .pf-chart svg{display:block}
.tpx .econ-card-name{font-size:16px;font-weight:600;line-height:1.3}
.tpx .econ-card-meta{margin-top:4px;font-size:var(--fs-sm);color:var(--text2)}
.tpx .econ-metrics{margin-top:14px;border:1px solid var(--line-soft);border-radius:var(--r-md);overflow:hidden}
.tpx .econ-metric-row{display:grid;grid-template-columns:minmax(0px, 1fr) 104px 104px;align-items:start;gap:8px;padding:9px 12px;border-top:1px solid var(--line-soft);font-size:var(--fs-md)}
.tpx .econ-metric-row:first-child,.tpx .strategy-playbook-head + .strategy-playbook-section{border-top-width:medium;border-top-style:none;border-top-color:currentcolor}
.tpx .econ-metric-head{background:var(--inset);font-size:var(--fs-xs);font-weight:600;color:var(--text2)}
.tpx .econ-metric-name{min-width:0px;font-weight:500;overflow-wrap:anywhere}
.tpx .econ-metric-val{text-align:right;font-weight:600}
.tpx .econ-card-foot{display:flex;flex-direction:column;gap:4px;margin-top:12px;font-size:var(--fs-sm);color:var(--text2)}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .econ-card-foot-line{line-height:1.5}
.tpx .econ-modal-date{font-size:21px}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .trades-table{border-radius:0 0 var(--r-lg) var(--r-lg)}
.tpx .trades-table{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);overflow-x:auto}
.tpx .trades-table-header,.tpx .trades-table-row{display:grid;grid-template-columns:96px minmax(135px, 1.05fr) minmax(105px, 0.8fr) 66px 92px 58px 86px 78px 82px 72px minmax(112px, 0.78fr) 52px minmax(120px, 1fr) 116px;min-width:1370px;gap:12px;align-items:center}
.tpx .trades-table-header{padding:0px 16px;min-height:38px;border-bottom:1px solid var(--line);background:var(--inset);font-size:var(--fs-sm);font-weight:600;color:var(--text2)}
.tpx .trades-table-row{padding:0px 16px;min-height:48px;border-bottom:1px solid var(--line-soft)}
.tpx .trades-table-row:last-child,.tpx .dash-kv-grid .dash-kv:nth-last-child(-n+2),.tpx .trading-rule-item:last-child,.tpx .tpa-table tbody tr:last-child td{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor}
.tpx .trades-table-cell{font-size:var(--fs-md);color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .note-list-item:not(.active) .note-list-title{font-weight:500}
.tpx .tpa-tag.strength{background:var(--pos-soft);color:var(--success)}
.tpx .tpa-tag.weakness{background:var(--neg-soft);color:var(--danger)}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .confluence-list{display:flex;flex-wrap:wrap;gap:6px}
.tpx .modal-box{overflow-x:hidden}
.tpx .log-trade-modal-box{max-width:580px}
.tpx .log-trade-header{gap:16px}
.tpx .log-trade-header-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}
.tpx .advanced-toggle-btn{min-height:32px;padding:0px 12px;font-size:var(--fs-sm);color:var(--text2);white-space:nowrap}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .tpa-span,.tpx .tpa-need,.tpx .tpa-duel-plot{display:grid;gap:8px}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .dash-snap-cell .dashboard-focus-sub{grid-column:1 / -1}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .direction-buttons{display:grid;grid-template-columns:minmax(0px, 1fr) minmax(0px, 1fr);gap:4px;padding:3px;border-radius:var(--r-md);background:var(--inset);border:1px solid var(--line)}
.tpx .direction-btn{height:32px;min-height:32px;padding:0px 12px;border-radius:var(--r-sm);border:1px solid transparent;background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md);font-weight:600}
.tpx .print-pnl-chip.green{color:var(--success);border-color:var(--pos-line);background:var(--pos-soft)}
.tpx .account-pnl-total .green,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .modal-box{max-width:560px}
.tpx .account-values-copy{margin:-4px 0px 14px;color:var(--text2);font-size:var(--fs-md);line-height:1.55}
.tpx .account-pnl-list,.tpx .tpa-rank,.tpx .tpa-duels{display:grid}
.tpx .account-pnl-row{display:grid;grid-template-columns:18px minmax(0px, 1fr) 150px 44px;gap:10px;align-items:center;padding:9px 0px;border-bottom:1px solid var(--line-soft)}
.tpx .account-pnl-row label{color:var(--text);font-size:var(--fs-base);font-weight:500;overflow-wrap:anywhere}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .account-be-btn{min-height:38px;border:1px solid var(--line);border-radius:var(--r-md);background:none;color:var(--text-3);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:600}
.tpx .account-done-dot{width:16px;height:16px;border-radius:50%;border:1.5px solid var(--line-strong);display:inline-grid;place-items:center;flex-shrink:0}
.tpx .account-done-dot.is-done{border-color:var(--success);background:var(--success)}
.tpx .account-done-dot.is-done::after{content:"";width:7px;height:4px;margin-top:-2px;border-left:1.8px solid rgb(255, 255, 255);border-bottom:1.8px solid rgb(255, 255, 255);transform:rotate(-45deg)}
.tpx .account-pnl-total{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding-top:16px;color:var(--text2);font-size:var(--fs-md)}
.tpx .account-pnl-total b{font-family:var(--font-num);font-size:24px;font-weight:600;line-height:1.2;color:var(--text)}
.tpx .econ-card.open .econ-card-chevron{transform:rotate(45deg)}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .xc-cond-text{flex:1 1 0%;min-width:0px;overflow-wrap:anywhere}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .econ-card.open .econ-card-chevron{transform:rotate(45deg)}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .trade-feed-left,.tpx .account-list-main,.tpx .trading-rule-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .log-trade-footer{align-items:center;justify-content:flex-end}
.tpx .log-trade-actions{display:flex;justify-content:flex-end;gap:10px}
.tpx .trade-feed-left,.tpx .account-list-main,.tpx .trading-rule-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .account-list,.tpx .trade-feed{display:flex;flex-direction:column;gap:6px}
.tpx .account-list-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--line-soft);border-radius:var(--r-md);background:var(--bg2)}
.tpx .account-list-main,.tpx .trade-feed-left,.tpx .trading-rule-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx .account-list-name{font-size:var(--fs-base);font-weight:600;color:var(--text);overflow-wrap:anywhere}
.tpx .account-list-actions,.tpx .trading-rule-actions{display:flex;align-items:center;gap:2px;flex-shrink:0}
.tpx .account-drag-handle{flex-shrink:0;background:none;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;color:var(--text-3);padding:4px 6px;margin-left:-6px;border-radius:var(--r-sm);font-size:17px;line-height:1}
.tpx .xc-cond.is-checked{border-color:var(--accent-line);background:var(--accent-softer)}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .dashboard-list-title{font-size:var(--fs-md);font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .dashboard-list-sub{font-size:var(--fs-sm);color:var(--text2);margin-top:2px}
.tpx .ac-level{font-size:var(--fs-sm);font-weight:600;color:var(--text2)}
.tpx .confluence-list{display:flex;flex-wrap:wrap;gap:6px}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .review-request-btn{display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:0px 12px;border-radius:var(--r-md);border:1px solid var(--line);background:var(--inset);color:var(--text);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:600}
.tpx .notes-layout{display:flex;height:calc(100dvh - 50px);min-height:420px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden}
.tpx .notes-sidebar{width:280px;flex-shrink:0;border-right:1px solid var(--line-soft);display:flex;flex-direction:column;background:color-mix(in srgb, var(--surface) 70%, var(--canvas))}
.tpx .notes-sidebar-header{height:56px;min-height:56px;padding:0px 12px 0px 16px;border-bottom:1px solid var(--line-soft);display:flex;align-items:center;justify-content:space-between;gap:10px}
.tpx .notes-sidebar-title{font-size:15px;font-weight:600;color:var(--text)}
.tpx .notes-sidebar-count{font-size:var(--fs-sm);color:var(--text-3);font-weight:500;margin-left:6px;font-variant-numeric:tabular-nums}
.tpx .new-note-btn{width:30px;height:30px;border-radius:var(--r-md);border-width:medium;border-style:none;border-color:currentcolor;border-image:none;background:var(--accent);color:rgb(255, 255, 255);display:flex;align-items:center;justify-content:center;box-shadow:var(--btn-sheen);flex-shrink:0}
.tpx .new-note-btn svg{width:15px;height:15px;stroke:currentcolor;fill:none;stroke-width:2.4;stroke-linecap:round}
.tpx .notes-list{flex:1 1 0%;overflow-y:auto;padding:6px}
.tpx .note-list-item{position:relative;padding:9px 12px;margin-bottom:1px;border-radius:var(--r-md)}
.tpx .note-list-item.active{background:var(--accent-soft)}
.tpx .note-list-item.active::before{content:"";position:absolute;left:0px;top:9px;bottom:9px;width:3px;border-radius:0px 3px 3px 0px;background:var(--accent)}
.tpx .note-list-title{font-size:var(--fs-md);font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:1px}
.tpx .note-list-item:not(.active) .note-list-title{font-weight:500}
.tpx .note-list-date{font-size:var(--fs-xs);color:var(--text-3);font-variant-numeric:tabular-nums}
.tpx .notes-editor-area{flex:1 1 0%;min-width:0px;display:flex;flex-direction:column;overflow:hidden}
.tpx .notes-top-bar{flex:0 0 56px;position:sticky;top:0px;z-index:5;height:56px;min-height:56px;padding:0px 14px;border-bottom:1px solid var(--line-soft);background:color-mix(in srgb, var(--surface) 94%, transparent);backdrop-filter:blur(8px);flex-wrap:nowrap;overflow-x:auto}
.tpx .notes-top-bar .notes-autosave{margin-left:auto}
.tpx svg{flex-shrink:0}
.tpx .insert-trade-btn,.tpx .notes-format-btn.insert-trade-btn{color:rgb(255, 255, 255);background:var(--accent);font-weight:600;padding:0px 11px;margin-left:4px;white-space:nowrap;box-shadow:var(--btn-sheen)}
.tpx .tpa-rank span{font-size:var(--fs-sm);color:var(--text2)}
.tpx .calc-card{display:flex;flex-direction:column;min-width:0px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:18px 20px 0px}
.tpx .calc-card-title{display:flex;align-items:center;gap:12px;margin:-18px -20px 16px;padding:14px 20px;border-bottom:1px solid var(--line-soft)}
.tpx .calc-title-icon,.tpx .mentorship-title-icon{width:32px;height:32px;border-radius:var(--r-md);display:grid;place-items:center;background:var(--accent-soft);color:var(--accent-text);flex-shrink:0}
.tpx .calc-title-icon svg,.tpx .mentorship-title-icon svg{width:16px;height:16px;stroke:currentcolor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.tpx .calc-title-text{display:flex;flex-direction:column;min-width:0px;font-size:var(--fs-base);font-weight:600;color:var(--text);line-height:1.3}
.tpx .calc-title-text small,.tpx .mentorship-title-text small{font-size:var(--fs-sm);font-weight:400;color:var(--text2);margin-top:1px}
.tpx .calc-tool-body{display:grid;gap:14px}
.tpx .calc-input-grid{display:grid;gap:12px}
.tpx .calc-cols-2{grid-template-columns:repeat(2, minmax(0px, 1fr))}
.tpx .calc-cols-3{grid-template-columns:repeat(3, minmax(0px, 1fr))}
.tpx .calc-field{display:flex;flex-direction:column;min-width:0px}
.tpx .calc-field label,.tpx .is-compact .xc-group-head{margin-bottom:6px}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .calc-output{margin:18px -20px 0px;padding:16px 20px;border-top:1px solid var(--line-soft);background:color-mix(in srgb, var(--surface) 55%, var(--inset));display:grid;gap:12px;flex:1 0 auto;align-content:start}
.tpx .calc-results{display:grid;grid-template-columns:repeat(3, minmax(0px, 1fr));border:1px solid var(--line-soft);border-radius:var(--r-md);overflow:hidden;background:var(--surface)}
.tpx .calc-result-card{padding:12px 14px;box-shadow:1px 0 0 var(--line-soft);min-width:0px}
.tpx .calc-result-card:last-child,.tpx .dash-hero .stat-card:last-child,.tpx .dash-snap-cell:last-child{box-shadow:none}
.tpx .calc-result-label{font-size:var(--fs-sm);color:var(--text2);font-weight:500;margin-bottom:3px}
.tpx .calc-result-value{font-family:var(--font-num);font-size:24px;font-weight:600;color:var(--text);line-height:1.2;letter-spacing:-0.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .calc-result-value.green,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .calc-result-value.red,.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .calc-result-value.accent,.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg{color:var(--accent-text)}
.tpx .calc-rr-bar{--risk-share:50%;display:flex;height:8px;border-radius:999px;overflow:hidden;background:var(--raised);gap:2px}
.tpx .calc-rr-bar i{display:block;height:100%}
.tpx .calc-rr-bar .risk{width:var(--risk-share);background:var(--danger)}
.tpx .calc-rr-bar .reward{flex:1 1 0%;background:var(--success)}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .day-modal-header-actions .day-modal-close{margin-top:0px}
.tpx .dr-line{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.tpx .day-modal-stat-label{font-size:var(--fs-sm);color:var(--text2);font-weight:500}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx .pf-table{width:100%;border-collapse:collapse;font-size:var(--fs-md);font-variant-numeric:tabular-nums}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .dash-kv-grid .dash-kv:nth-last-child(-n+2),.tpx .trades-table-row:last-child,.tpx .trading-rule-item:last-child,.tpx .tpa-table tbody tr:last-child td{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor}
.tpx .page-header-actions .btn-primary{min-height:38px}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .prints-tabs{display:grid;grid-template-columns:repeat(3, 1fr);width:420px;max-width:100%;gap:3px;padding:3px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-md)}
.tpx .prints-tab{min-height:32px;padding:0px 12px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:var(--r-sm);background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md);font-weight:600}
.tpx .prints-tab.active,.tpx .econ-filter-btn.active{background:var(--raised);color:var(--text);box-shadow:0 0 0 1px var(--line-strong)}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .calc-input-grid{display:grid;gap:12px}
.tpx .print-card,.tpx .strategy-playbook-panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg)}
.tpx .print-card{padding:16px 18px 14px}
.tpx .print-card-head,.tpx .print-card-topline,.tpx .print-card-actions{display:flex;align-items:center;gap:12px}
.tpx .print-card-head{justify-content:space-between;margin-bottom:14px}
.tpx .print-card-user{min-width:0px;display:flex;align-items:center;gap:10px}
.tpx .print-card-user .avatar{width:36px;height:36px}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .print-card-name{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:var(--fs-base);font-weight:600;color:var(--text)}
.tpx .print-card-bio,.tpx .print-card-date,.tpx .print-meta,.tpx .trade-feed-detail{font-size:var(--fs-sm);color:var(--text2);line-height:1.5}
.tpx .print-card-bio{max-width:360px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .print-card-date{white-space:nowrap;color:var(--text-3)}
.tpx .print-follow-btn,.tpx .print-details-btn,.tpx .print-reply-btn{min-height:30px;padding:0px 11px;border-radius:var(--r-md);border:1px solid var(--line);background:var(--inset);color:var(--text);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:600}
.tpx .print-follow-btn.active{border-color:var(--accent-line);color:var(--accent-text);background:var(--accent-soft)}
.tpx .print-card-topline{display:grid;grid-template-columns:minmax(0px, 1fr) auto;align-items:center;justify-content:space-between;margin-bottom:4px}
.tpx .print-printline,.tpx .page-heading,.tpx .dashboard-list-main,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .print-trade-main{font-size:18px;font-weight:600;letter-spacing:-0.015em;color:var(--text);margin-bottom:2px}
.tpx .print-pnl-chip{min-width:108px;min-height:42px;display:inline-flex;align-items:center;justify-content:center;padding:0px 14px;border-radius:var(--r-md);border:1px solid var(--line);background:var(--inset);font-family:var(--font-num);font-size:19px;font-weight:600;white-space:nowrap}
.tpx .print-pnl-chip.green{color:var(--success);border-color:var(--pos-line);background:var(--pos-soft)}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .account-controls{display:flex;align-items:center;gap:8px}
.tpx .print-card-footer{display:flex;align-items:center;justify-content:flex-start;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid var(--line-soft)}
.tpx .notes-top-bar .notes-autosave{margin-left:auto}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .pb-rule-list .trading-rule-type{color:var(--text2);font-size:var(--fs-sm);line-height:1.45}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .xc-cond-list{display:grid;gap:6px}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .trade-feed-pnl{font-family:var(--font-num);font-size:17px;font-weight:600;white-space:nowrap}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .xc-cond.is-checked{border-color:var(--accent-line);background:var(--accent-softer)}
.tpx .calc-tool-body{display:grid;gap:14px}
.tpx .xc-cond.is-checked{border-color:var(--accent-line);background:var(--accent-softer)}
.tpx .tpa-span,.tpx .tpa-need,.tpx .tpa-duel-plot{display:grid;gap:8px}
.tpx .dash-kv-grid .dash-kv:nth-last-child(-n+2),.tpx .trades-table-row:last-child,.tpx .trading-rule-item:last-child,.tpx .tpa-table tbody tr:last-child td{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .mentor-review-item-title{font-size:var(--fs-base);font-weight:600;color:var(--text)}
.tpx .mh-main,.tpx b{font-variant-numeric:tabular-nums}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx .pf-link{padding:4px 0px;border:0px;background:none;color:var(--accent-text);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:600}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .pf-tape{display:grid;grid-template-columns:repeat(5, minmax(0px, 1fr));border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface)}
.tpx .pf-tile{min-width:0px;padding:16px 18px;border-left:1px solid var(--line-soft)}
.tpx .pf-tile:first-child{border-left:0px}
.tpx .pf-tile span,.tpx .pf-card-money span{display:block;color:var(--text2);font-size:var(--fs-sm)}
.tpx .pf-tile b{display:block;margin-top:4px;font-family:var(--font-num);font-size:24px;font-weight:600;line-height:1.2;letter-spacing:-0.01em}
.tpx .pf-tile small{display:block;margin-top:2px;color:var(--text2);font-size:var(--fs-xs)}
.tpx .pf-chip{display:inline-flex;flex:0 0 auto;align-items:center;gap:6px;height:24px;padding:0px 10px 0px 8px;border:1px solid var(--line);border-radius:999px;background:var(--inset);color:var(--text);font-size:var(--fs-xs);font-weight:600;letter-spacing:0px;white-space:nowrap}
.tpx .pf-chip::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--text-3)}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .pf-chip.green::before,.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx input:checked + .slider,.tpx .prints-mini-switch input:checked + span,.tpx .ac-level.is-intermediate::before{background:var(--accent)}
.tpx .pf-cards{display:grid;grid-template-columns:repeat(auto-fill, minmax(330px, 1fr));gap:14px}
.tpx .pf-card{position:relative;display:flex;flex-direction:column;gap:16px;min-width:0px;padding:18px;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface)}
.tpx .pf-card header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.tpx .pf-card-id,.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .pf-card-open{display:block;max-width:100%;padding:0px;border:0px;background:none;color:var(--text);font-style:inherit;font-variant:inherit;font-stretch:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:16px;font-weight:600;line-height:1.35;letter-spacing:-0.01em;text-align:left;overflow-wrap:anywhere}
.tpx .pf-card-open::after{content:"";position:absolute;inset:0px;border-radius:inherit}
.tpx .dash-hero .stat-card:last-child,.tpx .calc-result-card:last-child,.tpx .dash-snap-cell:last-child{box-shadow:none}
.tpx .pf-card-meta{margin-top:2px;color:var(--text2);font-size:var(--fs-sm);overflow-wrap:anywhere}
.tpx .pf-card-money,.tpx .tpa-span-keys{display:flex;justify-content:space-between;gap:16px}
.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .pf-card-money span,.tpx .pf-tile span{display:block;color:var(--text2);font-size:var(--fs-sm)}
.tpx .pf-card-money b{font-family:var(--font-num);font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-0.01em}
.tpx .pf-card-meters{display:grid;gap:11px;padding-top:14px;border-top:1px solid var(--line-soft)}
.tpx .pf-meter-row{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:6px;font-size:var(--fs-sm)}
.tpx .pf-meter-row span,.tpx .trades-table-cell.muted,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .pf-meter-row b{font-weight:600;text-align:right}
.tpx .pf-bar{position:relative;height:5px;border-radius:3px;background:var(--line)}
.tpx .pf-bar i{display:block;height:100%;border-radius:3px;background:var(--accent)}
.tpx .pf-bar i.green,.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .pf-bar em{position:absolute;top:-3px;width:2px;height:11px;margin-left:-1px;border-radius:1px;background:var(--text)}
.tpx .pf-cor-track{position:relative;height:10px;border-radius:5px;background:var(--line)}
.tpx .pf-cor-track > span{position:absolute;top:0px;height:100%}
.tpx .pf-cor-danger{left:0px;border-radius:5px 0px 0px 5px;background:repeating-linear-gradient(115deg, var(--neg-line) 0 2px, transparent 2px 5px)}
.tpx .pf-cor-fill.up,.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .pf-cor-fill.down,.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .pf-cor-start{width:2px;margin-left:-1px;background:var(--text2)}
.tpx .pf-cor-end{width:3px;border-radius:2px}
.tpx .pf-cor-track > .pf-cor-end{top:-4px;height:18px}
.tpx .pf-cor-end.floor{left:0px;background:var(--danger)}
.tpx .pf-cor-end.goal{margin-left:-3px;background:var(--accent)}
.tpx .pf-cor-track > .pf-cor-now{top:50%;width:14px;height:14px;margin:-7px 0px 0px -7px;border:3px solid var(--surface);border-radius:50%;background:var(--text);box-shadow:0 0 0 1px var(--text)}
.tpx .pf-cor-ends{display:flex;justify-content:space-between;gap:16px;margin-top:10px;font-size:var(--fs-sm)}
.tpx .pf-cor-ends > div:last-child,.tpx .pf-card-money > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .pf-cor-ends b{display:block;font-weight:600}
.tpx .pf-cor-ends span{color:var(--text2);font-size:var(--fs-xs);font-variant-numeric:tabular-nums}
.tpx .pf-cor.large .pf-cor-track{height:14px;border-radius:7px}
.tpx .pf-cor.large .pf-cor-end{height:24px;top:-5px}
.tpx .pf-cor.large .pf-cor-ends{margin-top:13px;font-size:var(--fs-base)}
.tpx .pf-cor.large .pf-cor-ends span{font-size:var(--fs-sm)}
.tpx .cal-nav-btn svg{width:16px;height:16px;stroke:currentcolor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .xc-body{display:grid;gap:16px;min-width:0px}
.tpx .dashboard-panel-heading .dashboard-panel-title,.tpx .pb-rule-list{margin:0px}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .pf-title-row{display:flex;align-items:center;justify-content:space-between}
.tpx .pf-readout{min-height:20px;margin-bottom:6px;color:var(--text2);font-size:var(--fs-sm);font-variant-numeric:tabular-nums}
.tpx .pf-chart{height:240px}
.tpx .pf-chart svg,.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body{display:block}
.tpx .pf-chart text{fill:var(--text2);font-family:var(--font-num);font-size:11.5px}
.tpx .pf-chart .grid{stroke:var(--line-soft)}
.tpx .pf-chart .zero{stroke:var(--line-strong)}
.tpx .pf-chart path{fill:none}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .tpa-bar-pos{fill:var(--success)}
.tpx .tpa-bar-neg{fill:var(--danger)}
.tpx .pf-legend{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:10px;color:var(--text2);font-size:var(--fs-xs)}
.tpx .pf-legend span::before{content:"";display:inline-block;width:14px;height:0px;margin-right:6px;vertical-align:3px;border-top:2px solid var(--accent)}
.tpx .pf-table-wrap{overflow-x:auto}
.tpx .pf-table{width:100%;border-collapse:collapse;font-size:var(--fs-md);font-variant-numeric:tabular-nums}
.tpx .pf-table th{padding:6px 10px 8px 0px;color:var(--text2);font-size:var(--fs-sm);font-weight:500;text-align:left}
.tpx .pf-table td{padding:9px 10px 9px 0px;border-top:1px solid var(--line-soft);white-space:nowrap}
.tpx .pf-table .num,.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .pf-table th:last-child,.tpx .pf-table td:last-child,.tpx .tpa-table th:last-child,.tpx .tpa-table td:last-child{padding-right:0px}
.tpx .pf-seg{display:inline-flex;flex-wrap:wrap;gap:2px;padding:3px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--inset)}
.tpx .pf-seg button{min-height:32px;padding:0px 12px;border:0px;border-radius:var(--r-sm);background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md);font-weight:500;white-space:nowrap}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .pf-seg button[aria-pressed="true"]{background:var(--overlay);color:var(--text);font-weight:600;box-shadow:0 0 0 1px var(--line-strong)}
.tpx .dash-snap-cell .dashboard-focus-sub{grid-column:1 / -1}
.tpx .dash-equity-head .dashboard-panel-title{font-size:var(--fs-md)}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .dashboard-panel-heading .dashboard-panel-title,.tpx .pb-rule-list{margin:0px}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .tpa-span,.tpx .tpa-need,.tpx .tpa-duel-plot{display:grid;gap:8px}
.tpx .pf-cor-ends b{display:block;font-weight:600}
.tpx .tpa-tab{position:relative;min-height:38px;padding:0px 14px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:var(--r-md);background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-base);font-weight:500;white-space:nowrap}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .tpa-tab[aria-selected="true"]::after{content:"";position:absolute;left:14px;right:14px;bottom:-10px;height:2px;background:var(--accent)}
.tpx .dashboard-panel-heading .dashboard-panel-title,.tpx .pb-rule-list{margin:0px}
.tpx .pf-life-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:18px}
.tpx .pf-life-head span{display:block;color:var(--text2);font-size:var(--fs-md)}
.tpx .pf-life-head b{display:block;margin-top:3px;font-family:var(--font-num);font-size:24px;font-weight:600;line-height:1.2;letter-spacing:-0.01em}
.tpx .pf-life-head small{color:var(--text2);font-size:var(--fs-sm);text-align:right}
.tpx input:checked + .slider,.tpx .prints-mini-switch input:checked + span,.tpx .ac-level.is-intermediate::before{background:var(--accent)}
.tpx .pf-life .pf-cor-fill{border-radius:7px}
.tpx .pf-life .pf-cor-end.goal{background:var(--text)}
.tpx .dashboard-panel-heading .dashboard-panel-title,.tpx .pb-rule-list{margin:0px}
.tpx .trading-rule-item .switch,.tpx .tpa-tape-head .tpa-seg{flex:0 0 auto}
.tpx .pf-tape.four{grid-template-columns:repeat(4, minmax(0px, 1fr))}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .note-list-item:not(.active) .note-list-title{font-weight:500}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .econ-filter-count{color:var(--text2);font-weight:500;font-variant-numeric:tabular-nums}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .mh-main,.tpx b{font-variant-numeric:tabular-nums}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dashboard-panel-heading .dashboard-panel-title,.tpx .pb-rule-list{margin:0px}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .pb-rule-list,.tpx .dashboard-panel-heading .dashboard-panel-title{margin:0px}
.tpx .pb-rule-list .trading-rule-item{padding:12px 10px 12px 14px}
.tpx .pb-rule-list .trading-rule-label,.tpx .dr-name.is-custom{white-space:normal;overflow-wrap:anywhere}
.tpx .pb-rule-list .trading-rule-type{color:var(--text2);font-size:var(--fs-sm);line-height:1.45}
.tpx .pb-scope-chips{display:flex;flex:0 1 auto;flex-wrap:wrap;justify-content:flex-end;gap:5px;max-width:45%}
.tpx .pb-chip{display:inline-block;max-width:100%;padding:3px 9px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--text2);font-size:var(--fs-xs);font-weight:500;line-height:1.45;overflow-wrap:anywhere}
.tpx .pb-chip.own{border-color:var(--accent-line);background:var(--accent-soft);color:var(--accent-text)}
.tpx .pb-chip.quiet{border-style:dashed;background:none}
.tpx .account-type-new{margin-top:12px}
.tpx .trading-rule-item .switch,.tpx .tpa-tape-head .tpa-seg{flex:0 0 auto}
.tpx .pf-table th[scope="row"]{padding:9px 10px 9px 0px;border-top:1px solid var(--line-soft);font-size:var(--fs-md)}
.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .trading-rule-item .switch,.tpx .tpa-tape-head .tpa-seg{flex:0 0 auto}
.tpx .ac-card-desc{color:var(--text2);font-size:var(--fs-md);line-height:1.5}
.tpx .pb-focus{padding-bottom:16px}
.tpx .pb-focus .pf-title-row > span:last-child{color:var(--text2);font-size:var(--fs-sm);font-weight:500}
.tpx .pb-headline{margin-right:6px;font-size:16px}
.tpx .pb-focus .pf-title-row{justify-content:flex-start}
.tpx .pb-focus .pf-title-row > span:last-child{margin-left:auto;padding-left:12px}
.tpx .pf-chart.tall{height:380px}
.tpx .pf-chart .band.wide{fill:var(--accent-softer)}
.tpx .pf-chart .path{stroke:var(--text-3);stroke-width:1;opacity:0.28}
.tpx .tpa-bar-pos{fill:var(--success)}
.tpx .tpa-bar-neg{fill:var(--danger)}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .confluence-list{display:flex;flex-wrap:wrap;gap:6px}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .dash-a-profile{grid-area:profile}
.tpx .trade-feed-detail,.tpx .print-card-bio,.tpx .print-card-date,.tpx .print-meta{font-size:var(--fs-sm);color:var(--text2);line-height:1.5}
.tpx .dr-history{margin-top:auto;padding-top:14px}
.tpx .pf-cor.large .pf-cor-ends span{font-size:var(--fs-sm)}
.tpx .dashboard-panel-heading .dashboard-panel-title,.tpx .pb-rule-list{margin:0px}
.tpx .strategy-playbook-head + .strategy-playbook-section,.tpx .econ-metric-row:first-child{border-top-width:medium;border-top-style:none;border-top-color:currentcolor}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .trading-rules-list{display:flex;flex-direction:column;margin-bottom:18px;border:1px solid var(--line-soft);border-radius:var(--r-md);overflow:hidden;background:var(--inset)}
.tpx .trading-rule-item{display:flex;align-items:center;gap:12px;padding:10px 12px 10px 14px;border-bottom:1px solid var(--line-soft)}
.tpx .trading-rule-item:last-child,.tpx .dash-kv-grid .dash-kv:nth-last-child(-n+2),.tpx .trades-table-row:last-child,.tpx .tpa-table tbody tr:last-child td{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor}
.tpx .trading-rule-item .switch,.tpx .tpa-tape-head .tpa-seg{flex:0 0 auto}
.tpx .trading-rule-main,.tpx .trade-feed-left,.tpx .account-list-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx .trading-rule-label{font-size:var(--fs-md);font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tpx .trading-rule-type,.tpx .feedback-item-when{font-size:var(--fs-xs);color:var(--text-3);margin-top:1px}
.tpx .trading-rule-actions,.tpx .account-list-actions{display:flex;align-items:center;gap:2px;flex-shrink:0}
.tpx .pb-chip.own{border-color:var(--accent-line);background:var(--accent-soft);color:var(--accent-text)}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx .mentorship-section{min-width:0px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:18px 20px 20px}
.tpx .mentorship-section-title{display:flex;align-items:center;gap:12px;margin:-18px -20px 16px;padding:13px 20px;border-bottom:1px solid var(--line-soft)}
.tpx .mentorship-title-icon,.tpx .calc-title-icon{width:32px;height:32px;border-radius:var(--r-md);display:grid;place-items:center;background:var(--accent-soft);color:var(--accent-text);flex-shrink:0}
.tpx .mentorship-title-icon svg,.tpx .calc-title-icon svg{width:16px;height:16px;stroke:currentcolor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.tpx .mentorship-title-text{flex:1 1 0%;min-width:0px;display:flex;flex-direction:column;font-size:var(--fs-base);font-weight:600;color:var(--text);line-height:1.3}
.tpx .mentorship-title-text small,.tpx .calc-title-text small{font-size:var(--fs-sm);font-weight:400;color:var(--text2);margin-top:1px}
.tpx .mentorship-count{min-width:24px;height:22px;padding:0px 8px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;background:var(--raised);color:var(--text2);font-size:var(--fs-xs);font-weight:700;font-variant-numeric:tabular-nums}
.tpx .trade-feed-left,.tpx .account-list-main,.tpx .trading-rule-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx .trade-feed-detail,.tpx .print-card-bio,.tpx .print-card-date,.tpx .print-meta{font-size:var(--fs-sm);color:var(--text2);line-height:1.5}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .mentor-card{background:var(--inset);border:1px solid var(--line-soft);border-radius:var(--r-md);padding:14px 16px;margin-bottom:10px;display:flex;align-items:flex-start;justify-content:space-between;gap:14px}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .mentor-card-info{min-width:0px;flex:1 1 0%}
.tpx .mentor-card-email{font-size:var(--fs-base);font-weight:600;color:var(--text);margin-bottom:5px;overflow-wrap:anywhere}
.tpx .mentor-card-meta{font-size:var(--fs-sm);color:var(--text2);line-height:1.55}
.tpx .mentor-card-actions{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-start;flex-shrink:0}
.tpx .mentor-card-actions .btn-secondary{min-height:32px;font-size:var(--fs-sm)}
.tpx .mentor-status-pill{display:inline-flex;align-items:center;min-height:22px;padding:0px 9px;border-radius:999px;font-size:var(--fs-xs);font-weight:600;text-transform:capitalize;border:1px solid var(--line);white-space:nowrap}
.tpx .mentor-status-pill.active{background:var(--pos-soft);color:var(--success);border-color:var(--pos-line)}
.tpx .pf-cor.large .pf-cor-ends span{font-size:var(--fs-sm)}
.tpx .mentor-rel{display:block;padding:0px;overflow:hidden}
.tpx .mentor-rel-head{display:flex;align-items:center;gap:12px;padding:14px 16px}
.tpx .mentor-rel-avatar{width:36px;height:36px;font-size:14px}
.tpx .mentor-rel .mentor-card-meta{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px}
.tpx .mentor-perms{padding:12px 16px 14px;border-top:1px solid var(--line-soft);background:color-mix(in srgb, var(--inset) 60%, var(--surface))}
.tpx .mentor-perms-title{font-size:var(--fs-xs);font-weight:600;color:var(--text2);margin-bottom:8px}
.tpx .mentor-permissions-grid{display:grid;grid-template-columns:repeat(2, minmax(0px, 1fr));gap:6px}
.tpx .mentor-perm-toggle{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 10px 9px 12px;background:var(--surface);border:1px solid var(--line-soft);border-radius:var(--r-md);min-width:0px}
.tpx .mentor-perm-label{display:flex;flex-direction:column;min-width:0px;font-size:var(--fs-md);font-weight:500;color:var(--text);line-height:1.3}
.tpx .mentor-perm-label small{font-size:var(--fs-xs);font-weight:400;color:var(--text-3);margin-top:1px}
.tpx .feedback-list{display:flex;flex-direction:column;gap:10px}
.tpx .feedback-item{background:var(--inset);border:1px solid var(--line-soft);border-radius:var(--r-md);padding:14px 16px;position:relative}
.tpx .feedback-item-head{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.tpx .feedback-avatar{width:30px;height:30px;font-size:12px}
.tpx .feedback-item-who,.tpx .trade-feed-left,.tpx .account-list-main,.tpx .trading-rule-main{flex:1 1 0%;min-width:0px}
.tpx .feedback-item-from{font-size:var(--fs-md);font-weight:600;color:var(--text);overflow-wrap:anywhere}
.tpx .feedback-item-when,.tpx .trading-rule-type{font-size:var(--fs-xs);color:var(--text-3);margin-top:1px}
.tpx .feedback-kind{font-size:var(--fs-xs);font-weight:600;color:var(--accent-text);background:var(--accent-soft);border:1px solid var(--accent-line);border-radius:999px;padding:1px 8px;flex-shrink:0}
.tpx .feedback-item-meta{font-size:var(--fs-sm);font-weight:500;color:var(--text2);margin-bottom:6px}
.tpx .feedback-item-body{font-size:var(--fs-base);color:var(--text);line-height:1.65;white-space:pre-wrap;word-break:break-word;padding-left:12px;border-left:2px solid var(--accent)}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .tpa-tag.strength{background:var(--pos-soft);color:var(--success)}
.tpx .trade-feed-left,.tpx .account-list-main,.tpx .trading-rule-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx .feedback-item-from{font-size:var(--fs-md);font-weight:600;color:var(--text);overflow-wrap:anywhere}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .xc-cond.is-checked{border-color:var(--accent-line);background:var(--accent-softer)}
.tpx .mentor-review-item-title{font-size:var(--fs-base);font-weight:600;color:var(--text)}
.tpx .mentor-review-queue{display:flex;flex-direction:column;gap:8px}
.tpx .mentor-review-item{background:var(--inset);border:1px solid var(--line-soft);border-radius:var(--r-md);padding:14px 16px}
.tpx .mentor-review-item-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.tpx .mentor-review-item-title{font-size:var(--fs-base);font-weight:600;color:var(--text)}
.tpx .mentor-review-item-meta{font-size:var(--fs-sm);color:var(--text2);margin-top:3px;line-height:1.5}
.tpx .account-type-new{margin-top:12px}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .mentor-card:last-child{margin-bottom:0px}
.tpx .toggle-btn svg,.tpx .day-modal-share svg{width:17px;height:17px;stroke:currentcolor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tpx .notes-sidebar-title{font-size:15px;font-weight:600;color:var(--text)}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .mentor-review-item-title{font-size:var(--fs-base);font-weight:600;color:var(--text)}
.tpx .print-card-head,.tpx .print-card-topline,.tpx .print-card-actions{display:flex;align-items:center;gap:12px}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dash-snap-cell .dashboard-focus-sub{grid-column:1 / -1}
.tpx .dash-kv-grid .dash-kv:nth-last-child(-n+2),.tpx .trades-table-row:last-child,.tpx .trading-rule-item:last-child,.tpx .tpa-table tbody tr:last-child td{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor}
.tpx .mo-row.is-past > svg{stroke:var(--text-3)}
.tpx .tpa-span,.tpx .tpa-need,.tpx .tpa-duel-plot{display:grid;gap:8px}
.tpx .modal-box{max-width:560px}
.tpx .feedback-list{display:flex;flex-direction:column;gap:10px}
.tpx .dashboard-list-sub{font-size:var(--fs-sm);color:var(--text2);margin-top:2px}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .cal-week-meta span,.tpx .econ-card.open .econ-card-body,.tpx .pf-chart svg{display:block}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .account-done-dot.is-done{border-color:var(--success);background:var(--success)}
.tpx .green,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .red,.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dash-hero .stats-grid > .stat-card:nth-child(3){order:-1}
.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label,.tpx .pf-chip{color:var(--text)}
.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-value{font-size:36px;letter-spacing:-0.02em}
.tpx .dash-hero .stats-grid > .stat-card:nth-child(3){box-shadow:1px 0 0 var(--line-soft)}
.tpx .dash-equity-head .dashboard-panel-title{font-size:var(--fs-md)}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dr-line{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .trades-table-header > :last-child{position:sticky;right:0px;z-index:1;align-self:stretch;display:flex;align-items:center;justify-content:flex-end;margin-right:-16px;padding-right:12px;padding-left:10px;box-shadow:-1px 0 0 var(--line-soft)}
.tpx .trades-table-header > :last-child{background:var(--inset)}
.tpx .modal-footer,.tpx .xc-widget .dashboard-panel-heading,.tpx .panel-head{flex-wrap:wrap}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .cal-nav{display:flex;align-items:center;gap:6px}
.tpx .dash-a-hero{grid-area:hero}
.tpx .dash-a-market{grid-area:market}
.tpx .dash-a-check{grid-area:check}
.tpx .dash-a-rules{grid-area:rules}
.tpx .dash-a-snap{grid-area:snap}
.tpx .dash-a-recent{grid-area:recent}
.tpx .dash-a-strat{grid-area:strat}
.tpx .dash-a-profile{grid-area:profile}
.tpx .dash-link{padding:4px 0px;border:0px;background:none;color:var(--accent-text);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:600;white-space:nowrap}
.tpx .dashboard-list,.tpx .dashboard-panel{display:flex;flex-direction:column}
.tpx .dashboard-panel-heading{flex-wrap:nowrap}
.tpx .dash-hero{display:flex;flex-direction:column}
.tpx .dash-hero .dash-equity{flex:1 1 auto;display:flex;flex-direction:column}
.tpx .dash-hero .dash-equity-chart{flex:1 1 210px;height:auto;min-height:210px}
.tpx .dash-hero .dash-equity-chart svg{position:absolute;inset:0px}
.tpx .dash-hero .stats-grid{grid-template-columns:minmax(0px, 2fr) repeat(3, minmax(0px, 1fr))}
.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-value{font-size:clamp(26px, 4.5cqi, 36px);line-height:1.15}
.tpx .dash-clock{color:var(--text2);font-size:var(--fs-sm);font-variant-numeric:tabular-nums;white-space:nowrap}
.tpx .mo-markets{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tpx .mo-market{min-width:0px;padding:10px 12px 11px;border:1px solid var(--line-soft);border-radius:var(--r-md);background:var(--inset)}
.tpx .mo-market-name{color:var(--text2);font-size:var(--fs-sm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .mo-market-name b,.tpx .econ-card-foot b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .mo-state{display:flex;align-items:center;gap:7px;margin-top:5px;color:var(--text);font-size:15.5px;font-weight:600;line-height:1.3}
.tpx .mo-state i{flex:0 0 8px;width:8px;height:8px;border-radius:50%;background:var(--text-3)}
.tpx .mo-market.is-open .mo-state,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .mo-market.is-open .mo-state i{background:var(--success);box-shadow:0 0 0 3px var(--pos-soft)}
.tpx .mo-next{margin-top:3px;color:var(--text);font-size:var(--fs-sm);font-variant-numeric:tabular-nums}
.tpx .mo-when{color:var(--text2);font-size:var(--fs-sm);font-variant-numeric:tabular-nums}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx .mo-head{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:26px;margin:12px 0px 2px}
.tpx .mo-head h3{min-width:0px;color:var(--text2);font-size:var(--fs-sm);font-weight:600;letter-spacing:0px}
.tpx .mo-list{display:grid;grid-template-columns:minmax(0px, 1fr);margin:0px -8px}
.tpx .mo-row{display:grid;grid-template-columns:14px minmax(0px, 1fr) auto;align-items:center;gap:9px;width:100%;min-height:30px;padding:4px 8px;border:0px;border-radius:var(--r-sm);background:none;color:var(--text);font-style:inherit;font-variant:inherit;font-weight:inherit;font-stretch:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md);line-height:1.35;text-align:left}
.tpx .mo-row > svg{width:14px;height:14px;fill:none;stroke:var(--danger);stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
.tpx .mo-row > svg.mh-icon{stroke:var(--mh)}
.tpx .mo-row.is-past > svg{stroke:var(--text-3)}
.tpx .mo-row-main,.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .xc-status-copy{min-width:0px}
.tpx .mo-row-name{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .mo-row.is-past .mo-row-name,.tpx .trades-table-cell.muted,.tpx .pf-meter-row span{color:var(--text2)}
.tpx .mo-row-sub{display:block;color:var(--text2);font-size:var(--fs-sm);font-variant-numeric:tabular-nums}
.tpx .mo-row-side{color:var(--text2);font-size:var(--fs-sm);font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
.tpx .mo-row-side b,.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .mo-foot{display:flex;flex-wrap:wrap;gap:0px 18px;margin-top:auto;padding-top:8px}
.tpx .dr-pill{display:inline-flex;align-items:center;min-height:22px;padding:0px 9px;border:1px solid var(--line);border-radius:999px;background:var(--inset);color:var(--text2);font-size:var(--fs-xs);font-weight:600;white-space:nowrap}
.tpx .dr-pill.is-ok{border-color:var(--pos-line);background:var(--pos-soft);color:var(--success)}
.tpx .dr-list{display:grid;grid-template-columns:minmax(0px, 1fr)}
.tpx .dr-name.is-custom,.tpx .pb-rule-list .trading-rule-label{white-space:normal;overflow-wrap:anywhere}
.tpx .dr-rule{padding:8px 0px 9px;border-bottom:1px solid var(--line-soft)}
.tpx .dr-rule:first-child,.tpx .dashboard-list-item:first-child,.tpx .tpa-brief-item:first-child{padding-top:0px}
.tpx .dr-rule:last-child{border-bottom:0px}
.tpx .dr-line{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.tpx .dr-name{min-width:0px;font-size:var(--fs-md);font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tpx .dr-value{flex:0 0 auto;font-size:var(--fs-md);font-weight:600;font-variant-numeric:tabular-nums;color:var(--text)}
.tpx .dr-sub{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-top:4px;color:var(--text2);font-size:var(--fs-sm)}
.tpx .dr-hint{flex:0 0 auto;font-variant-numeric:tabular-nums}
.tpx .dr-hint.is-ok,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dr-meter{height:5px;margin-top:6px;border-radius:3px;background:var(--line);overflow:hidden}
.tpx .dr-meter i{display:block;height:100%;border-radius:3px;background:var(--accent)}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .dr-more{display:inline-flex;flex:0 0 auto;align-items:center;white-space:nowrap;min-height:24px;padding:0px;border:0px;background:none;color:var(--accent-text);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:600}
.tpx .trading-rule-item .switch,.tpx .tpa-tape-head .tpa-seg{flex:0 0 auto}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .dr-history{margin-top:auto;padding-top:14px}
.tpx .dr-history-line{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid var(--line);font-size:var(--fs-md);color:var(--text2)}
.tpx .dr-history-line .dashboard-focus-value{font-size:18px}
.tpx .dr-history .dashboard-rule-meter{margin:7px 0px 6px}
.tpx .dash-snap{display:grid;grid-template-columns:repeat(3, minmax(0px, 1fr));margin:-18px -20px -20px}
.tpx .dash-snap-cell{display:grid;grid-template-columns:minmax(0px, 1fr) auto;align-items:center;gap:2px 14px;min-width:0px;padding:13px 20px 14px;border:0px;background:none;color:inherit;font:inherit;text-align:left;box-shadow:1px 0 0 var(--line-soft)}
.tpx .dash-snap-cell:last-child,.tpx .dash-hero .stat-card:last-child,.tpx .calc-result-card:last-child{box-shadow:none}
.tpx .dash-snap-cell .dashboard-focus-label,.tpx .dash-snap-cell .dashboard-focus-sub,.tpx .dash-snap-cell .dashboard-focus-value{grid-area:auto}
.tpx .dash-snap-cell .dashboard-focus-value{font-size:20px;line-height:1.25}
.tpx .dash-snap-cell .dashboard-focus-sub{grid-column:1 / -1}
.tpx .dash-snap-prev{grid-column:1 / -1;color:var(--text2);font-size:var(--fs-sm);font-variant-numeric:tabular-nums}
.tpx .dashboard-panel-heading + .dash-snap{margin-top:-16px}
.tpx button.dashboard-list-item{width:calc(100% + 16px);margin:0px -8px;padding:9px 8px;border-width:0px 0px 1px;border-style:solid;border-color:var(--line-soft);background:none;color:inherit;font:inherit;text-align:left}
.tpx button.dashboard-list-item:first-child{padding-top:9px;margin-top:-9px}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx button.dashboard-list-item .dashboard-list-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tpx .account-type-new{margin-top:12px}
.tpx .account-type-label{margin-bottom:6px;color:var(--text2);font-size:var(--fs-sm);font-weight:500}
.tpx .btn-primary svg,.tpx .is-compact .xc-status-icon svg{width:15px;height:15px}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .notes-top-bar .notes-autosave{margin-left:auto}
.tpx .pb-rule-list .trading-rule-type{color:var(--text2);font-size:var(--fs-sm);line-height:1.45}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .mo-list{display:grid;grid-template-columns:minmax(0px, 1fr);margin:0px -8px}
.tpx .note-list-item:not(.active) .note-list-title{font-weight:500}
.tpx .xc-body{display:grid;gap:16px;min-width:0px}
.tpx .xc-status{--xc-tone:var(--warn);--xc-soft:var(--warn-soft);--xc-line:var(--warn-line);display:flex;align-items:flex-start;gap:12px;padding:14px 14px 14px 12px;border-radius:var(--r-lg);border:1px solid var(--xc-line);background:var(--xc-soft)}
.tpx .xc-status.is-valid{--xc-tone:var(--success);--xc-soft:var(--pos-soft);--xc-line:var(--pos-line)}
.tpx .xc-status-icon{width:34px;height:34px;flex:0 0 34px;border-radius:50%;display:grid;place-items:center;background:var(--xc-tone);color:rgb(255, 255, 255);box-shadow:0 0 0 4px var(--xc-soft)}
.tpx .xc-status.is-waiting .xc-status-icon{color:rgb(42, 28, 4)}
.tpx .xc-status-icon svg{width:18px;height:18px;stroke:currentcolor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.tpx .xc-status-copy,.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main{min-width:0px}
.tpx .xc-status-title{font-size:15px;font-weight:700;letter-spacing:-0.01em;line-height:1.3;color:color-mix(in srgb, var(--xc-tone) 82%, var(--text))}
.tpx .xc-status-text{font-size:var(--fs-md);color:var(--text);line-height:1.5;margin-top:3px;overflow-wrap:anywhere}
.tpx .xc-progress-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font-size:var(--fs-sm);font-weight:500;color:var(--text2);margin-bottom:7px}
.tpx .xc-progress-head b{font-family:var(--font-num);font-size:var(--fs-base);font-weight:600;color:var(--text);font-variant-numeric:tabular-nums}
.tpx .xc-progress-track{height:8px;background:var(--inset);border:1px solid var(--line-soft);border-radius:999px;overflow:hidden}
.tpx .xc-progress-fill{height:100%;width:0px;border-radius:999px;background:var(--warn)}
.tpx .xc-progress-fill.is-valid,.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .xc-dot{width:8px;height:8px;flex:0 0 8px;border-radius:50%;background:var(--accent);display:inline-block}
.tpx .xc-dot.is-optional{background:none;border:1.5px solid var(--accent)}
.tpx .xc-dot.is-disqualifying,.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .print-pnl-chip.green{color:var(--success);border-color:var(--pos-line);background:var(--pos-soft)}
.tpx .xc-reset-btn svg{width:14px;height:14px;stroke:currentcolor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tpx .xc-groups{display:grid;gap:16px;min-width:0px;align-content:start}
.tpx .xc-group-head{display:flex;align-items:center;gap:8px;margin-bottom:8px;min-width:0px}
.tpx .xc-group-name{font-size:var(--fs-md);font-weight:600;color:var(--text);white-space:nowrap}
.tpx .xc-group-rule{font-size:var(--fs-xs);color:var(--text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0px}
.tpx .xc-group-count{margin-left:auto;font-family:var(--font-num);font-size:var(--fs-sm);font-weight:600;color:var(--text2);white-space:nowrap;font-variant-numeric:tabular-nums}
.tpx .xc-cond-list{display:grid;gap:6px}
.tpx .xc-cond{width:100%;min-height:40px;display:flex;align-items:flex-start;gap:10px;padding:9px 11px;border-radius:var(--r-md);border:1px solid var(--line);background:var(--inset);color:var(--text);font-style:inherit;font-variant:inherit;font-weight:inherit;font-stretch:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md);line-height:1.4;text-align:left}
.tpx .xc-cond.is-checked{border-color:var(--accent-line);background:var(--accent-softer)}
.tpx .xc-box{width:18px;height:18px;flex:0 0 18px;margin-top:1px;border-radius:var(--r-xs);border:1.5px solid var(--line-strong);background:var(--surface);display:grid;place-items:center;color:rgb(255, 255, 255)}
.tpx .xc-box svg{width:12px;height:12px;stroke:currentcolor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:0;transform:scale(0.6)}
.tpx .xc-cond.is-checked .xc-box{background:var(--accent);border-color:var(--accent)}
.tpx .xc-cond.is-checked .xc-box svg{opacity:1;transform:none}
.tpx .xc-cond-text{flex:1 1 0%;min-width:0px;overflow-wrap:anywhere}
.tpx .xc-widget .dashboard-panel-heading,.tpx .modal-footer,.tpx .panel-head{flex-wrap:wrap}
.tpx .xc-widget-tools{display:flex;align-items:center;gap:6px;min-width:0px;margin-left:auto}
.tpx .xc-icon-btn{width:32px;height:32px;flex:0 0 32px;display:inline-flex;align-items:center;justify-content:center;border-radius:var(--r-md);border:1px solid var(--line);background:var(--raised);color:var(--text2)}
.tpx .xc-icon-btn svg,.tpx .strategy-action-btn svg{width:15px;height:15px;stroke:currentcolor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tpx .xc-body.is-compact{gap:14px}
.tpx .xc-bar{display:flex;flex-wrap:wrap;align-items:stretch;gap:10px 16px;min-width:0px}
.tpx .is-compact .xc-status{flex:1 1 300px;min-width:0px;align-items:center;gap:11px;padding:9px 12px;border-radius:var(--r-md)}
.tpx .is-compact .xc-status-icon{width:28px;height:28px;flex-basis:28px;box-shadow:none}
.tpx .is-compact .xc-status-icon svg,.tpx .btn-primary svg{width:15px;height:15px}
.tpx .is-compact .xc-status-title,.tpx .tpa-duel h3{font-size:var(--fs-base)}
.tpx .is-compact .xc-status-text{margin-top:1px;font-size:var(--fs-sm);line-height:1.4}
.tpx .is-compact .xc-progress{flex:1 1 150px;min-width:0px;align-self:center}
.tpx .xc-bar .xc-reset-btn{align-self:center;min-height:34px;padding:0px 12px}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .is-compact .xc-groups{display:flex;flex-wrap:wrap;align-items:flex-start;gap:14px 16px}
.tpx .is-compact .xc-group{flex:var(--xc-grow, 1) 1 210px;min-width:0px}
.tpx .is-compact .xc-group-head,.tpx .calc-field label{margin-bottom:6px}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .is-compact .xc-group-count.is-done,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .tpa-pos{color:var(--success)}
.tpx .is-compact .xc-cond-list{grid-template-columns:repeat(auto-fill, minmax(min(100%, 200px), 1fr));gap:5px}
.tpx .is-compact .xc-cond{min-height:36px;padding:7px 10px;gap:9px}
.tpx .mentor-review-item-title{font-size:var(--fs-base);font-weight:600;color:var(--text)}
.tpx .strategies-grid{display:grid;grid-template-columns:repeat(auto-fill, minmax(280px, 1fr));gap:12px}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .strategy-name,.tpx .strategy-card-header-left .strategy-name{font-size:15px;font-weight:600;min-width:0px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tpx .mentor-review-item-title{font-size:var(--fs-base);font-weight:600;color:var(--text)}
.tpx .calc-input-grid{display:grid;gap:12px}
.tpx .tpa-tag.weakness{background:var(--neg-soft);color:var(--danger)}
.tpx button,.tpx input{font-family:inherit}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .ac-grid{display:grid;grid-template-columns:repeat(auto-fill, minmax(290px, 1fr));gap:14px}
.tpx .ac-card{display:flex;flex-direction:column;padding:0px;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface);color:var(--text);text-align:left;overflow:hidden}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .ac-card-art{display:flex;height:128px;border-bottom:1px solid var(--line-soft);background:var(--inset)}
.tpx .ac-art{display:block;width:100%;height:100%}
.tpx .ac-card-body{display:flex;flex:1 1 0%;flex-direction:column;padding:15px 17px 16px}
.tpx .ac-card-top{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:20px}
.tpx .ac-level{font-size:var(--fs-sm);font-weight:600;color:var(--text2)}
.tpx .ac-level::before{content:"";display:inline-block;width:7px;height:7px;margin-right:7px;border-radius:50%;background:var(--ac-s3);vertical-align:1px}
.tpx .ac-level.is-intermediate::before,.tpx input:checked + .slider,.tpx .prints-mini-switch input:checked + span{background:var(--accent)}
.tpx .ac-level.is-advanced::before{background:var(--ac-s2)}
.tpx .ac-card-title{margin:7px 0px 5px;font-size:16px;font-weight:600;line-height:1.35;letter-spacing:-0.01em}
.tpx .ac-card-desc{color:var(--text2);font-size:var(--fs-md);line-height:1.5}
.tpx .ac-card-meta{display:flex;align-items:center;flex-wrap:wrap;gap:0px 8px;margin-top:auto;padding-top:14px;color:var(--text2);font-size:var(--fs-sm)}
.tpx .ac-card-meta i{width:3px;height:3px;border-radius:50%;background:var(--text-3)}
.tpx .mh-card .mh-row:first-child{border-top:0px}
.tpx .trade-feed-left,.tpx .account-list-main,.tpx .trading-rule-main,.tpx .feedback-item-who{flex:1 1 0%;min-width:0px}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .mo-when{color:var(--text2);font-size:var(--fs-sm);font-variant-numeric:tabular-nums}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx a,.tpx .nav-item.active svg,.tpx .prop-nav-row svg,.tpx .prints-nav-row svg,.tpx .academy-nav-row svg,.tpx .calc-result-value.accent{color:var(--accent-text)}
.tpx .mh-card .mh-row:first-child{border-top:0px}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .calc-field label,.tpx .is-compact .xc-group-head{margin-bottom:6px}
.tpx .ac-article{min-width:0px;padding-bottom:20px}
.tpx .ac-lesson-head h1{font-size:30px;font-weight:600;line-height:1.2;letter-spacing:-0.025em;text-wrap:balance}
.tpx .ac-lesson-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;margin-top:12px;color:var(--text2);font-size:var(--fs-md)}
.tpx .ac-lesson-meta > span{display:inline-flex;align-items:center;gap:6px}
.tpx .ac-lesson-meta svg{width:14px;height:14px}
.tpx .ac-body{margin-top:26px;font-size:16px;line-height:1.72;color:color-mix(in srgb, var(--text) 88%, var(--text2))}
.tpx .ac-body p{margin:0px 0px 17px;max-width:70ch;text-wrap:pretty}
.tpx .ac-check h2{margin:36px 0px 12px;font-size:21px;line-height:1.3;letter-spacing:-0.017em;color:var(--text)}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx .xc-cond.is-checked{border-color:var(--accent-line);background:var(--accent-softer)}
.tpx .ac-check{margin-top:40px}
.tpx .ac-q{min-width:0px;margin:0px 0px 14px;padding:18px 20px;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface)}
.tpx .ac-opts{clear:both;display:grid;gap:8px}
.tpx .ac-opt{min-height:44px;padding:10px 14px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--canvas);color:var(--text);font-size:14.5px;line-height:1.45;text-align:left}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .dr-pill.is-ok{border-color:var(--pos-line);background:var(--pos-soft);color:var(--success)}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .pf-tile span,.tpx .pf-card-money span{display:block;color:var(--text2);font-size:var(--fs-sm)}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .mh-card .mh-row:first-child{border-top:0px}
.tpx .ac-figure{margin:26px 0px;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface);overflow:hidden}
.tpx .ac-fig-head{display:flex;align-items:baseline;justify-content:space-between;gap:14px;padding:12px 18px;border-bottom:1px solid var(--line-soft);font-size:14px;font-weight:600;line-height:1.45;color:var(--text)}
.tpx .ac-fig-head em{flex:0 0 auto;color:var(--text-3);font-size:var(--fs-sm);font-style:normal;font-weight:500}
.tpx .tpa-bar-pos{fill:var(--success)}
.tpx .tpa-bar-neg{fill:var(--danger)}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .calc-cols-3{grid-template-columns:repeat(3, minmax(0px, 1fr))}
.tpx .trades-table-cell.muted,.tpx .pf-meter-row span,.tpx .mo-row.is-past .mo-row-name{color:var(--text2)}
.tpx .dashboard-panel-heading .dashboard-panel-title,.tpx .pb-rule-list{margin:0px}
.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .account-type-new{margin-top:12px}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .tpa-rail{position:sticky;top:-27px;z-index:30;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 20px;margin:0px 0px 14px;padding:9px 0px;background:var(--canvas);border-bottom:1px solid var(--line)}
.tpx .tpa-tabs{display:flex;gap:2px}
.tpx .tpa-tab{position:relative;min-height:38px;padding:0px 14px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:var(--r-md);background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-base);font-weight:500;white-space:nowrap}
.tpx .tpa-tab[aria-selected="true"],.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .tpa-tab[aria-selected="true"]::after{content:"";position:absolute;left:14px;right:14px;bottom:-10px;height:2px;background:var(--accent)}
.tpx .strategy-card-header-left{display:flex;align-items:center;gap:8px;min-width:0px}
.tpx .xc-cond.is-checked{border-color:var(--accent-line);background:var(--accent-softer)}
.tpx .tpa-link{padding:4px 0px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;background:none;color:var(--accent-text);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md);font-weight:600;white-space:nowrap}
.tpx .trades-table-header > :last-child{background:var(--inset)}
.tpx .tpa-scope{display:flex;flex-wrap:wrap;gap:4px 18px;margin-bottom:16px;font-size:var(--fs-md);color:var(--text2)}
.tpx .tpa-scope b,.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .dashboard-list-sub .is-warn{color:var(--warn)}
.tpx .calc-cols-2{grid-template-columns:repeat(2, minmax(0px, 1fr))}
.tpx .dashboard-list,.tpx .dashboard-panel{display:flex;flex-direction:column}
.tpx .modal-footer,.tpx .xc-widget .dashboard-panel-heading,.tpx .panel-head{flex-wrap:wrap}
.tpx .panel-head > div:first-child{min-width:0px;flex:1 1 240px}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .dr-history-line .dashboard-focus-value{font-size:18px}
.tpx .tpa-pos,.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done{color:var(--success)}
.tpx .tpa-neg,.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red{color:var(--danger)}
.tpx .tpa-seg{display:inline-flex;flex-wrap:wrap;gap:2px;padding:2px;border-radius:var(--r-md);background:var(--inset);border:1px solid var(--line-soft)}
.tpx .tpa-seg button{min-height:28px;padding:0px 10px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:var(--r-sm);background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:500;white-space:nowrap}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .tpa-seg button[aria-pressed="true"]{background:var(--raised);color:var(--text);font-weight:600;box-shadow:0 0 0 1px var(--line)}
.tpx .tpa-hero{padding:0px;overflow:hidden}
.tpx .tpa-hero-top{display:grid;grid-template-columns:minmax(230px, 1.25fr) minmax(0px, 4fr);border-bottom:1px solid var(--line-soft)}
.tpx .tpa-net{padding:20px 24px}
.tpx .tpa-label{font-size:var(--fs-sm);font-weight:500;color:var(--text2)}
.tpx .tpa-net-value{margin-top:2px;font-family:var(--font-num);font-size:38px;font-weight:600;line-height:1.15;letter-spacing:-0.02em;white-space:nowrap}
.tpx .tpa-figs{display:grid;grid-template-columns:repeat(4, minmax(0px, 1fr))}
.tpx .tpa-fig{padding:20px 16px 16px 18px;box-shadow:-1px 0 0 var(--line-soft);min-width:0px}
.tpx .tpa-fig dt{font-size:var(--fs-sm);font-weight:500;color:var(--text2);white-space:nowrap}
.tpx .tpa-fig dd{margin-top:5px;font-family:var(--font-num);font-size:23px;font-weight:600;line-height:1.2;letter-spacing:-0.01em;white-space:nowrap}
.tpx .tpa-delta{display:block;margin-top:4px;font-family:var(--font-sans);font-size:var(--fs-sm);font-weight:400;letter-spacing:0px;line-height:1.4;color:var(--text2);white-space:normal}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .tpa-tape-head{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:46px;padding:12px 24px 4px}
.tpx .tpa-tape-head .tpa-seg,.tpx .trading-rule-item .switch{flex:0 0 auto}
.tpx .tpa-tape-read{min-width:0px;font-size:var(--fs-md);color:var(--text2)}
.tpx .tpa-tape-read b,.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .tpa-tape-wrap{padding:0px 24px 16px}
.tpx .tpa-tape{position:relative;border-radius:var(--r-sm)}
.tpx .tpa-tape svg{display:block;width:100%;overflow:visible}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .tpa-bar-pos{fill:var(--success)}
.tpx .tpa-bar-neg{fill:var(--danger)}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .tpa-anatomy{display:grid;gap:22px;flex:1 1 0%;align-content:space-between}
.tpx .tpa-span,.tpx .tpa-need,.tpx .tpa-duel-plot{display:grid;gap:8px}
.tpx .tpa-span-track{position:relative;height:34px}
.tpx .tpa-span-track::before{content:"";position:absolute;left:0px;right:0px;top:50%;height:1px;background:var(--line-soft)}
.tpx .tpa-span-track i{position:absolute;display:block}
.tpx .tpa-span-track .reach{top:calc(50% - 1px);height:2px;opacity:0.55}
.tpx .tpa-span-track .avg{top:6px;bottom:6px}
.tpx .tpa-span-track .zero{top:0px;bottom:0px;width:1px;background:var(--text2)}
.tpx .tpa-span-track .win,.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid{background:var(--success)}
.tpx .tpa-span-track .loss,.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying{background:var(--danger)}
.tpx .tpa-span-track .avg.win{border-radius:0px 4px 4px 0px}
.tpx .tpa-span-track .avg.loss{border-radius:4px 0px 0px 4px}
.tpx .tpa-span-keys,.tpx .pf-card-money{display:flex;justify-content:space-between;gap:16px}
.tpx .tpa-span-keys div{display:grid;gap:1px;font-size:var(--fs-sm);color:var(--text2)}
.tpx .tpa-span-keys div:last-child,.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .tpa-span-keys b{font-family:var(--font-num);font-size:19px;font-weight:600}
.tpx .tpa-need,.tpx .tpa-span,.tpx .tpa-duel-plot{display:grid;gap:8px}
.tpx .tpa-need-copy,.tpx .tpa-brief-item p{font-size:var(--fs-md);color:var(--text2);line-height:1.55}
.tpx .tpa-need-copy b,.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .tpa-need-track{position:relative;height:8px;border-radius:999px;background:var(--inset);box-shadow:inset 0 0 0 1px var(--line-soft)}
.tpx .tpa-need-track i{position:absolute;left:0px;top:0px;bottom:0px;border-radius:999px;background:var(--accent)}
.tpx .tpa-need-track u{position:absolute;top:-5px;bottom:-5px;width:2px;margin-left:-1px;background:var(--text)}
.tpx .dash-kv b{color:var(--text);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.tpx .tpa-tag{display:inline-block;padding:1px 8px;border-radius:var(--r-xs);background:var(--raised);color:var(--text2);font-size:var(--fs-xs);font-weight:600;line-height:19px;white-space:nowrap}
.tpx .tpa-tag.strength{background:var(--pos-soft);color:var(--success)}
.tpx .tpa-tag.weakness{background:var(--neg-soft);color:var(--danger)}
.tpx .tpa-brief{display:grid;align-content:start}
.tpx .tpa-brief-item{display:grid;gap:5px;padding:14px 0px;border-bottom:1px solid var(--line-soft)}
.tpx .tpa-brief-item:first-child,.tpx .dashboard-list-item:first-child,.tpx .dr-rule:first-child{padding-top:0px}
.tpx .tpa-brief-item:last-child,.tpx .dashboard-list-item:last-child{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor;padding-bottom:0px}
.tpx .tpa-brief-item h3{font-size:15px;line-height:1.4}
.tpx .tpa-brief-item p,.tpx .tpa-need-copy{font-size:var(--fs-md);color:var(--text2);line-height:1.55}
.tpx .tpa-brief-top{display:flex;align-items:center;gap:8px;font-size:var(--fs-sm);color:var(--text2)}
.tpx .tpa-identity{display:grid;grid-template-columns:minmax(0px, 1fr) auto;gap:18px 40px;align-items:center;padding:24px 26px}
.tpx .tpa-identity h2{font-size:24px;line-height:1.25;letter-spacing:-0.02em;max-width:34ch}
.tpx .tpa-identity p{margin-top:8px;color:var(--text2);line-height:1.6;max-width:78ch}
.tpx .tpa-clarity{display:grid;grid-template-columns:74px minmax(0px, 190px);gap:16px;align-items:center}
.tpx .tpa-clarity-ring{display:grid;place-items:center;width:74px;height:74px;border-radius:50%;background:radial-gradient(farthest-side, var(--surface) calc(100% - 7px), transparent calc(100% - 6px)), conic-gradient(var(--accent) calc(var(--score) * 1%), var(--inset) 0);font-family:var(--font-num);font-size:19px;font-weight:600}
.tpx .tpa-clarity b{display:block;font-size:var(--fs-md)}
.tpx .tpa-clarity small{display:block;margin-top:2px;color:var(--text2);font-size:var(--fs-sm);line-height:1.45}
.tpx .dash-kv b.green,.tpx .cal-day-pnl.green,.tpx .cal-week-pnl.green,.tpx .trade-feed-pnl.green,.tpx .account-pnl-total .green,.tpx .calc-result-value.green,.tpx .green,.tpx .mo-market.is-open .mo-state,.tpx .dr-hint.is-ok,.tpx .is-compact .xc-group-count.is-done,.tpx .tpa-pos{color:var(--success)}
.tpx .dash-kv b.red,.tpx .cal-day-pnl.red,.tpx .trade-feed-pnl.red,.tpx .calc-result-value.red,.tpx .red,.tpx .tpa-neg{color:var(--danger)}
.tpx .tpa-rank span{font-size:var(--fs-sm);color:var(--text2)}
.tpx .tpa-year{display:grid;grid-template-columns:repeat(auto-fill, minmax(160px, 1fr));gap:22px 24px}
.tpx .tpa-month-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;width:100%;padding:0px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;background:none;color:var(--text);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md);font-weight:600;text-align:left}
.tpx .tpa-month-head b{font-family:var(--font-num);font-size:15px;font-weight:600}
.tpx .tpa-month-sub{margin:1px 0px 8px;font-size:var(--fs-sm);color:var(--text2)}
.tpx .tpa-month-grid{display:grid;grid-template-columns:repeat(var(--cols), minmax(0, 1fr));gap:3px}
.tpx .tpa-day{height:18px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:3px;background:var(--inset);padding:0px}
.tpx .tpa-day.is-out{background:none}
.tpx button.tpa-day.pos,.tpx button.tpa-cell.pos{background:rgba(34, 197, 94, var(--a))}
.tpx button.tpa-day.neg,.tpx button.tpa-cell.neg{background:rgba(239, 68, 68, var(--a))}
.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .tpa-rank,.tpx .account-pnl-list,.tpx .tpa-duels{display:grid}
.tpx .tpa-rank button{display:grid;grid-template-columns:minmax(0px, 1fr) auto;gap:1px 16px;padding:11px 8px;margin:0px -8px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:var(--r-md);background:none;color:var(--text);font:inherit;text-align:left}
.tpx .tpa-rank button + button{box-shadow:0 -1px 0 var(--line-soft)}
.tpx .tpa-rank strong{font-size:var(--fs-base);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tpx .tpa-rank b{font-family:var(--font-num);font-size:18px;font-weight:600;text-align:right}
.tpx .tpa-rank span{font-size:var(--fs-sm);color:var(--text2)}
.tpx .tpa-rank span:last-child,.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child{text-align:right}
.tpx .tpa-dims{display:flex;gap:4px;margin:-4px 0px 12px;padding-bottom:2px;overflow-x:auto}
.tpx .tpa-dims button{flex:0 0 auto;min-height:32px;padding:0px 12px;border:1px solid transparent;border-radius:var(--r-md);background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-md);font-weight:500;white-space:nowrap}
.tpx .tpa-dims button[aria-pressed="true"]{color:var(--accent-text);background:var(--accent-soft);font-weight:600}
.tpx .tpa-table{width:100%;border-collapse:collapse;font-size:var(--fs-md)}
.tpx .tpa-table th{padding:0px 10px 8px;text-align:right;font-weight:500;border-bottom:1px solid var(--line)}
.tpx .tpa-table th:first-child,.tpx .tpa-table td:first-child{padding-left:0px;text-align:left}
.tpx .tpa-table th:last-child,.tpx .tpa-table td:last-child,.tpx .pf-table th:last-child,.tpx .pf-table td:last-child{padding-right:0px}
.tpx .tpa-table th button{display:inline-flex;align-items:center;gap:4px;padding:3px 0px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);font-weight:500;white-space:nowrap}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .tpa-table th:first-child button{flex-direction:row-reverse}
.tpx .tpa-table th button::before{content:"";width:0px;height:0px;border:4px solid transparent;opacity:0}
.tpx .tpa-table th[aria-sort] button,.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b{color:var(--text);font-weight:600}
.tpx .tpa-table th[aria-sort="descending"] button::before{border-top-color:currentcolor;border-bottom-width:0px;opacity:1}
.tpx .tpa-table td{padding:10px;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;border-bottom:1px solid var(--line-soft)}
.tpx .tpa-table tbody tr:last-child td,.tpx .dash-kv-grid .dash-kv:nth-last-child(-n+2),.tpx .trades-table-row:last-child,.tpx .trading-rule-item:last-child{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor}
.tpx .tpa-table td:first-child{white-space:normal;min-width:130px}
.tpx .tpa-name{padding:0px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;background:none;color:var(--text);font-style:inherit;font-variant:inherit;font-stretch:inherit;font-size:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-weight:600;text-align:left;overflow-wrap:anywhere}
.tpx .cal-cell.other-month .cal-day-pnl,.tpx .cal-cell.other-month .cal-day-trades,.tpx .cal-cell.other-month .cal-day-winrate{opacity:0.55}
.tpx .tpa-expect{display:inline-flex;align-items:center;justify-content:flex-end;gap:12px}
.tpx .tpa-expect i{position:relative;flex:0 0 92px;height:8px;background:linear-gradient(var(--line-strong), var(--line-strong)) center / 1px 100% no-repeat}
.tpx .tpa-expect i::before{content:"";position:absolute;top:0px;bottom:0px;width:var(--w)}
.tpx .tpa-expect i.pos::before{left:50%;background:var(--success);border-radius:0px 3px 3px 0px}
.tpx .tpa-map-scroll{overflow-x:auto;padding:2px;margin:-2px}
.tpx .tpa-map{display:grid;grid-template-columns:42px repeat(var(--n), minmax(42px, 1fr));gap:3px;min-width:min-content}
.tpx .tpa-map span{align-self:center;font-size:var(--fs-sm);color:var(--text2);white-space:nowrap}
.tpx .tpa-map span.hour{text-align:center;font-size:11.5px}
.tpx .tpa-cell{display:grid;place-content:center;height:46px;padding:0px 2px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:var(--r-xs);background:var(--inset);color:var(--text);font:inherit;text-align:center;overflow:hidden}
.tpx button.tpa-cell.pos,.tpx button.tpa-day.pos{background:rgba(34, 197, 94, var(--a))}
.tpx button.tpa-cell.neg,.tpx button.tpa-day.neg{background:rgba(239, 68, 68, var(--a))}
.tpx .tpa-cell b{font-family:var(--font-num);font-size:14px;font-weight:600;line-height:1.2}
.tpx .tpa-cell small{font-size:11px;line-height:1.2;opacity:0.8}
.tpx .tpa-duels,.tpx .account-pnl-list,.tpx .tpa-rank{display:grid}
.tpx .tpa-duel{display:grid;grid-template-columns:minmax(150px, 0.9fr) minmax(0px, 2.2fr) minmax(170px, 0.8fr);gap:6px 28px;align-items:center;padding:16px 0px;border-bottom:1px solid var(--line-soft)}
.tpx .tpa-duel:first-child{padding-top:4px}
.tpx .tpa-duel:last-child{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor;padding-bottom:4px}
.tpx .tpa-duel h3,.tpx .is-compact .xc-status-title{font-size:var(--fs-base)}
.tpx .tpa-duel > div:first-child small{display:block;margin-top:2px;color:var(--text2);font-size:var(--fs-sm)}
.tpx .tpa-duel-plot,.tpx .tpa-span,.tpx .tpa-need{display:grid;gap:8px}
.tpx .tpa-duel-line{display:grid;grid-template-columns:148px minmax(0px, 1fr) 84px;gap:12px;align-items:center;padding:3px 6px;margin:0px -6px;border-width:medium;border-style:none;border-color:currentcolor;border-image:none;border-radius:var(--r-sm);background:none;color:var(--text2);font-style:inherit;font-variant:inherit;font-weight:inherit;font-stretch:inherit;line-height:inherit;font-family:inherit;font-optical-sizing:inherit;font-size-adjust:inherit;font-kerning:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-language-override:inherit;font-size:var(--fs-sm);text-align:left}
.tpx .tpa-duel-line b{font-family:var(--font-num);font-size:16px;font-weight:600;text-align:right}
.tpx .tpa-duel-track{position:relative;height:12px}
.tpx .tpa-duel-track::before{content:"";position:absolute;left:var(--zero);top:-5px;bottom:-5px;width:1px;background:var(--line-strong)}
.tpx .tpa-duel-track i{position:absolute;top:0px;bottom:0px}
.tpx .tpa-duel-track i.pos{left:var(--zero);border-radius:0px 4px 4px 0px;background:var(--success)}
.tpx .tpa-duel-track i.neg{right:calc(100% - var(--zero));border-radius:4px 0px 0px 4px;background:var(--danger)}
.tpx .trade-feed-detail,.tpx .print-card-bio,.tpx .print-card-date,.tpx .print-meta{font-size:var(--fs-sm);color:var(--text2);line-height:1.5}
.tpx .xc-cond-list{display:grid;gap:6px}
.tpx .dash-profile-split .w,.tpx .dash-profile-legend .w::before,.tpx .trade-feed-item:has(.trade-feed-pnl.green)::before,.tpx .pf-chip.green::before,.tpx .pf-bar i.green,.tpx .pf-cor-fill.up,.tpx .xc-progress-fill.is-valid,.tpx .tpa-span-track .win{background:var(--success)}
.tpx .dash-profile-split .l,.tpx .dash-profile-legend .l::before,.tpx .trade-feed-item:has(.trade-feed-pnl.red)::before,.tpx .pf-cor-fill.down,.tpx .xc-dot.is-disqualifying,.tpx .tpa-span-track .loss{background:var(--danger)}
.tpx .pf-chip,.tpx .dash-hero .stats-grid > .stat-card:nth-child(3) .stat-label{color:var(--text)}
.tpx .econ-card-foot b,.tpx .mo-market-name b,.tpx .mo-row-side b,.tpx .tpa-tab[aria-selected="true"],.tpx .tpa-scope b,.tpx .tpa-need-copy b,.tpx .tpa-table th[aria-sort] button{color:var(--text);font-weight:600}
.tpx .strategy-card.selected .strategy-actions{opacity:1}
.tpx .page-heading,.tpx .dashboard-list-main,.tpx .print-printline,.tpx .pf-card-id,.tpx .mo-row-main,.tpx .xc-status-copy{min-width:0px}
.tpx .trading-rule-item .switch,.tpx .tpa-tape-head .tpa-seg{flex:0 0 auto}
.tpx .tpa-rank span{font-size:var(--fs-sm);color:var(--text2)}
.tpx .pf-card-money > div:last-child,.tpx .pf-cor-ends > div:last-child,.tpx .pf-table .num,.tpx .pf-table th.num,.tpx .tpa-span-keys div:last-child,.tpx .tpa-rank span:last-child{text-align:right}
.tpx .dash-kv-grid .dash-kv:nth-last-child(-n+2),.tpx .trades-table-row:last-child,.tpx .trading-rule-item:last-child,.tpx .tpa-table tbody tr:last-child td{border-bottom-width:medium;border-bottom-style:none;border-bottom-color:currentcolor}`;
  const EXTRA_CSS = `
.tpx,.tpx *{box-sizing:border-box}
.tpx{font-family:var(--font-sans);font-size:14px;line-height:1.5;color:var(--text);text-align:left;letter-spacing:0;font-weight:400;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;position:relative}
.tpx *{margin:0;padding:0;transition:none!important;animation:none!important;cursor:default}
.tpx a{text-decoration:none}
.tpx .tpx-stack{display:grid;gap:16px;min-width:0}.tpx .tpx-stack.tight{gap:12px}
.tpx .tpx-grid{display:grid;gap:16px;align-items:start;min-width:0}
.tpx .dashboard-panel,.tpx .dash-hero,.tpx .xc-widget{margin:0;min-width:0}
.tpx .tpx-win{display:flex;background:var(--canvas);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.tpx .tpx-side{position:static;width:212px;height:auto;flex:none;transform:none}
.tpx .tpx-main{flex:1;min-width:0;padding:26px 28px 28px}
.tpx .tpx-main .page-header{margin-bottom:20px}
.tpx .tpx-modal{position:static;transform:none;width:100%;max-width:none;max-height:none;height:auto;min-height:0;margin:0;overflow:hidden;display:block}
.tpx .tpx-modal .day-modal-body{overflow:visible;max-height:none}
.tpx .tpx-input{min-height:40px;display:flex;align-items:center;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--inset);font-size:14px;color:var(--text);position:relative;white-space:nowrap;overflow:hidden}
.tpx .tpx-input.sel::after{content:'';position:absolute;right:14px;width:7px;height:7px;border-right:1.6px solid var(--text2);border-bottom:1.6px solid var(--text2);transform:translateY(-2px) rotate(45deg)}
.tpx .tpx-input.num{justify-content:flex-end;width:104px;flex:none;font-family:var(--font-num);font-weight:600;font-size:15px}
.tpx .tpx-input.green{color:var(--success)}.tpx .tpx-input.red{color:var(--danger)}
.tpx .tpx-form{display:grid;gap:16px;padding:0 0 4px}.tpx .tpx-form .form-field{margin:0}
.tpx .tpx-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.tpx .tpx-checks{border:1px solid var(--line);border-radius:8px;background:var(--inset);overflow:hidden}
.tpx .tpx-check{display:flex;align-items:center;gap:10px;padding:10px 12px;font-size:14px;border-bottom:1px solid var(--line-soft)}.tpx .tpx-check:last-child{border:0}
.tpx .tpx-check i{width:17px;height:17px;border-radius:4px;background:var(--accent);display:grid;place-items:center}.tpx .tpx-check svg{width:11px;height:11px;stroke:#fff;fill:none;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.tpx .direction-btn.long.active{background:var(--pos-soft);border-color:var(--pos-line);color:var(--success)}
.tpx .tpx-area{min-height:88px;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:var(--inset);font-size:13.5px;line-height:1.55;color:var(--text)}
.tpx .tpx-note{font-size:14.5px;line-height:1.7}.tpx .tpx-note.big{padding:22px 26px 28px}.tpx .tpx-note h2{font-size:23px;font-weight:600;letter-spacing:-.02em;margin-bottom:10px}.tpx .tpx-note h3{font-size:15.5px;font-weight:600;margin:14px 0 4px}
.tpx .tpx-notes{height:auto;min-height:330px;border-radius:12px;overflow:hidden}
.tpx .tpx-scards{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0}
.tpx .tpx-trades{min-width:0;width:100%;overflow:hidden}.tpx .tpx-trades .trades-table-header,.tpx .tpx-trades .trades-table-row{display:grid;grid-template-columns:62px minmax(0,1.6fr) 60px 78px 58px 52px 92px;gap:10px;min-width:0;width:100%;align-items:center}
.tpx .tpx-ok{width:20px;height:20px;border-radius:6px;display:inline-grid;place-items:center;background:var(--pos-soft);color:var(--success)}.tpx .tpx-ok.no{background:var(--neg-soft);color:var(--danger)}.tpx .tpx-ok svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.tpx .tpx-xc-stack .xc-groups{grid-template-columns:minmax(0,1fr);display:grid}.tpx .tpx-xc-stack .xc-bar{grid-template-columns:minmax(0,1fr);display:grid}.tpx .tpx-xc-stack .xc-reset-btn,.tpx .tpx-xc-stack .xc-icon-btn{display:none}
.tpx .tpx-duel{grid-template-columns:120px minmax(0,1fr)}
.tpx .pf-tape.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.tpx .pf-cards{margin:0}.tpx .pf-tape{margin:0}
.tpx .pf-chart{height:auto;min-height:0}.tpx .pf-chart svg .tpx-actual{fill:none;stroke:var(--text-3);stroke-width:2}
.tpx .pf-chart svg .line{fill:none;stroke:var(--accent);stroke-width:2.4}.tpx .pf-legend .median::before{background:var(--accent);opacity:1}.tpx .pf-legend .half::before,.tpx .pf-legend .wide::before{height:9px;width:14px;border-radius:3px;background:rgba(99,102,241,.42)}.tpx .pf-legend .wide::before{background:rgba(99,102,241,.18)}
.tpx .cal-grid-wrapper{margin:0}.tpx .cal-header{margin:0;flex-wrap:nowrap}
.tpx .tpx-5 .cal-day-headers,.tpx .tpx-5 .cal-grid{grid-template-columns:repeat(5,minmax(0,1fr)) 108px}
.tpx .cal-cell{min-height:104px}
.tpx .cal-week-meta span{display:block}
.tpx .tpx-lesson,.tpx .tpx-quiz{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:24px 26px;max-width:none;margin:0}
.tpx .tpx-lesson .ac-figure{margin:4px 0 14px}.tpx .tpx-lesson .ac-lesson-head{border:0;padding:0;margin:0 0 16px}.tpx .tpx-lesson .ac-body p{margin:0}
.tpx .tpx-bars{display:grid;gap:9px;padding:14px 16px 18px}.tpx .tpx-bars div{display:grid;grid-template-columns:40px 1fr;align-items:center;gap:8px;position:relative}.tpx .tpx-bars span{font-size:12.5px;color:var(--text2);text-align:right}.tpx .tpx-bars i{display:block;height:20px;border-radius:3px;background:#818cf8;max-width:84%}.tpx .tpx-bars b{position:absolute;right:0;font-size:12.5px;font-weight:600}
.tpx .tpx-quiz h2{font-size:19px;font-weight:600;margin:0 0 14px}.tpx .tpx-quiz .ac-q{margin:0}.tpx .tpx-legend{font-weight:600;line-height:1.5;margin-bottom:12px}.tpx .tpx-legend span{color:var(--text-3);margin-right:9px}
.tpx .ac-opt.tpx-right{border-color:var(--pos-line);background:var(--pos-soft);color:var(--success);font-weight:600;display:flex;justify-content:space-between;align-items:center}.tpx .ac-opt.tpx-right svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.tpx .ac-art{display:block;width:100%;height:100%}
.tpx .ac-continue{width:100%}.tpx .ac-top{display:block;margin:0}
.tpx .tpx-phone{background:var(--canvas);border:1px solid var(--line-strong);border-radius:42px;overflow:hidden;position:relative;height:800px}
.tpx .tpx-phone .mobile-topbar{display:flex;position:static;width:100%}
.tpx .tpx-phone-main{padding:18px 16px 0}.tpx .tpx-phone-main .page-header{margin-bottom:16px}.tpx .tpx-phone-main h1{font-size:21px}
.tpx .tpx-phone-main .dashboard-panel{margin-top:16px}
.tpx .tpx-hero-m .stats-grid{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-areas:"p p p" "a b c"}.tpx .tpx-hero-m .stat-card{padding:14px;border-bottom:1px solid var(--line-soft);grid-area:auto}.tpx .tpx-hero-m .stat-card:nth-child(3){grid-area:p}.tpx .tpx-hero-m .stat-card:nth-child(1){grid-area:a}.tpx .tpx-hero-m .stat-card:nth-child(2){grid-area:b}.tpx .tpx-hero-m .stat-card:nth-child(4){grid-area:c}.tpx .tpx-hero-m .stat-card .stat-value{font-size:21px}.tpx .tpx-hero-m .stat-card:nth-child(3) .stat-value{font-size:30px}.tpx .tpx-hero-m .dash-equity{padding:14px 16px 16px}
.tpx .tpx-mcal-head{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px;text-align:center}.tpx .tpx-mcal-head>b{font-size:18px;font-weight:600;display:block;margin-bottom:12px}.tpx .tpx-mcal-head .cal-monthly-stats{display:grid;grid-template-columns:repeat(3,1fr)}.tpx .tpx-mcal-head .cal-stat{text-align:center}
.tpx .tpx-ch .eq-area-pos,.tpx .tpx-ch .eq-area-neg,.tpx .tpx-ch .band{stroke:none}.tpx .dash-equity-chart,.tpx .tpa-tape{height:auto;min-height:0}
.tpx .tpx-stack>*,.tpx .tpx-grid>*{grid-area:auto}
.tpx .ac-lesson-meta svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tpx .tpx-sel{min-height:32px;min-width:178px;padding:0 34px 0 11px;font-size:13.5px}
.tpx .pf-chart.tall{height:auto}
.tpx .cal-day-headers>div{padding:9px 10px;font-size:12.5px;font-weight:600;color:var(--text2)}.tpx .cal-day-headers>.cal-week-header{text-align:center;color:var(--accent-text);background:var(--accent-softer)}
.tpx .cal-week-cell::before{display:none}
.tpx .tpx-trades .trades-table-header>div:last-child,.tpx .tpx-trades .trades-table-row>div:last-child{text-align:right;justify-content:flex-end;border:0;background:none;padding:0;position:static;box-shadow:none}
.tpx .tpx-trades .trades-table-header,.tpx .tpx-trades .trades-table-row{padding-left:16px;padding-right:16px}
.tpx .tpx-7 .cal-grid{grid-auto-rows:auto}.tpx .tpx-mc .cal-day-news{display:none}
.tpx .tpx-7 .cal-day-headers,.tpx .tpx-7 .cal-grid{grid-template-columns:repeat(7,minmax(0,1fr))}.tpx .tpx-7 .cal-day-headers div{text-align:center;padding:9px 0;font-size:12px}
.tpx .cal-cell.tpx-mc{min-height:54px;padding:6px 0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:3px}.tpx .tpx-mn{font-size:12px;font-weight:600;color:var(--text2)}.tpx .tpx-mp{font-family:var(--font-num);font-size:11.5px;font-weight:600}
.tpx .tpx-mp.green,.tpx .tpx-mw .green{color:var(--success)}.tpx .tpx-mp.red,.tpx .tpx-mw .red{color:var(--danger)}
.tpx .tpx-mw{grid-column:1/-1;display:flex;align-items:center;gap:8px;padding:8px 12px;font-size:12px;background:var(--accent-softer);border-bottom:1px solid var(--line-soft);color:var(--text2)}.tpx .tpx-mw b{font-family:var(--font-num);font-size:14px}.tpx .tpx-mw em{font-style:normal;margin-left:auto}
`;
  const VARS = {"--bg":"#12141c","--bg2":"#171a24","--border":"#262a38","--text":"#e9ebf2","--text2":"#979db1","--accent":"#6366f1","--accent-hover":"#5458e8","--danger":"#ef4444","--success":"#22c55e","--nav":"#0c0e14","--canvas":"#10121a","--inset":"var(--bg)","--surface":"var(--bg2)","--raised":"#1d2130","--overlay":"#1a1d29","--line":"var(--border)","--line-soft":"#1f2330","--line-strong":"#353b4f","--text-3":"#6d7388","--accent-text":"#a3a6fb","--accent-soft":"rgba(99, 102, 241, 0.14)","--accent-softer":"rgba(99, 102, 241, 0.08)","--accent-line":"rgba(99, 102, 241, 0.5)","--pos-soft":"rgba(34, 197, 94, 0.12)","--pos-line":"rgba(34, 197, 94, 0.36)","--neg-soft":"rgba(239, 68, 68, 0.12)","--neg-line":"rgba(239, 68, 68, 0.38)","--warn":"#f59e0b","--warn-soft":"rgba(245, 158, 11, 0.11)","--warn-line":"rgba(245, 158, 11, 0.4)","--hover":"rgba(255, 255, 255, 0.04)","--press":"rgba(255, 255, 255, 0.07)","--focus-ring":"0 0 0 2px var(--canvas), 0 0 0 4px rgba(99, 102, 241, 0.7)","--scrim":"rgba(5, 6, 10, 0.72)","--shadow-pop":"0 18px 44px rgba(2, 3, 7, 0.55), 0 2px 8px rgba(2, 3, 7, 0.35)","--shadow-modal":"0 32px 90px rgba(2, 3, 7, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.03)","--btn-sheen":"inset 0 1px 0 rgba(255, 255, 255, 0.14)","--r-xs":"4px","--r-sm":"6px","--r-md":"8px","--r-lg":"12px","--r-xl":"16px","--fs-xs":"11.5px","--fs-sm":"12.5px","--fs-md":"13.5px","--fs-base":"14px","--fs-lg":"16px","--ease":"cubic-bezier(0.2, 0.7, 0.2, 1)","--dur":"140ms","--mh":"#38a0f8","--mh-soft":"rgba(56, 160, 248, 0.12)","--mh-line":"rgba(56, 160, 248, 0.42)","--ac-s1":"#818cf8","--ac-s2":"#d97706","--ac-s3":"#0d9488","--ac-exp-neg":"#ea580c"};
  const VARS_LIGHT = {"--bg":"#f4f5f8","--bg2":"#ffffff","--border":"#e1e4eb","--inset":"var(--bg)","--surface":"var(--bg2)","--line":"var(--border)","--text":"#12141b","--text2":"#5c6374","--nav":"#f7f8fa","--canvas":"#eef0f4","--raised":"#f1f3f7","--overlay":"#ffffff","--line-soft":"#edeff3","--line-strong":"#ccd1dc","--text-3":"#8a90a0","--accent-text":"#4f46e5","--accent-soft":"rgba(99, 102, 241, 0.1)","--accent-softer":"rgba(99, 102, 241, 0.06)","--hover":"rgba(16, 20, 34, 0.04)","--press":"rgba(16, 20, 34, 0.07)","--scrim":"rgba(18, 22, 34, 0.42)","--shadow-pop":"0 16px 40px rgba(18, 22, 40, 0.14), 0 2px 6px rgba(18, 22, 40, 0.08)","--shadow-modal":"0 30px 80px rgba(18, 22, 40, 0.22), 0 0 0 1px rgba(18, 22, 40, 0.04)","--focus-ring":"0 0 0 2px var(--canvas), 0 0 0 4px rgba(99, 102, 241, 0.55)","--mh":"#0a74d6","--mh-soft":"rgba(10, 116, 214, 0.08)","--mh-line":"rgba(10, 116, 214, 0.36)"};
  const varCss = o => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(';');
  const screenCss = `.tpx{${varCss(VARS)};--font-sans:${FONT_UI};--font-num:${FONT_NUM}}.tpx.light{color-scheme:light;${varCss(VARS_LIGHT)}}\n${CSS}\n${EXTRA_CSS}`;

  // One screen as markup, at its natural width. opts: { light, alt, shadow }
  function screenHtml(id, data, opts = {}) {
    const s = screen(id), S = sample(data);
    return `<div class="tpx${opts.light ? ' light' : ''}" style="width:${s.w}px" inert>${(opts.alt && s.alt ? s.alt : s.h)(S)}</div>`;
  }

  /* ============================================================
     7. SHARED UI: the studios' controls. Same look as Tradeprint itself.
     ============================================================ */
  const UI = (() => {
    const css = `
*{margin:0;padding:0;box-sizing:border-box}
:root{--nav:#0c0e14;--canvas:#10121a;--inset:#12141c;--surface:#171a24;--raised:#1d2130;--overlay:#1a1d29;--line:#262a38;--line-soft:#1f2330;--line-strong:#353b4f;--text:#e9ebf2;--text2:#979db1;--text3:#727990;--accent:#6366f1;--accent-hover:#5458e8;--accent-text:#a3a6fb;--accent-soft:rgba(99,102,241,.14);--accent-softer:rgba(99,102,241,.08);--accent-line:rgba(99,102,241,.5);--danger:#ef4444;--success:#22c55e;--warn:#f59e0b;--font:${FONT_UI};--font-num:${FONT_NUM};--top:54px}
html,body{height:100%}
body.st{background:var(--canvas);color:var(--text);font-family:var(--font);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;overflow:hidden}
:where(.st button,.st input,.st textarea,.st select){font:inherit;color:inherit}:where(.st button){cursor:pointer}[hidden]{display:none!important}
.st *{scrollbar-width:thin;scrollbar-color:var(--line-strong) transparent}
.st :focus{outline:none}.st :focus-visible{outline:none;box-shadow:0 0 0 2px var(--canvas),0 0 0 4px rgba(99,102,241,.75);border-radius:7px}
.st svg.i{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.st-top{height:var(--top);display:flex;align-items:center;gap:10px;padding:0 16px;background:var(--nav);border-bottom:1px solid var(--line-soft);position:relative;z-index:30}
.st-logo{font-size:19px;font-weight:700;letter-spacing:-.03em;color:var(--text);text-decoration:none}.st-logo span{color:var(--accent)}
.st-nav{display:flex;gap:2px;margin-left:8px}
.st-nav a,.st-nav button{display:inline-flex;align-items:center;min-height:34px;padding:0 12px;border-radius:8px;border:0;background:none;color:var(--text2);font-size:13.5px;font-weight:600;text-decoration:none;white-space:nowrap}
.st-nav a:hover,.st-nav button:hover{color:var(--text);background:rgba(255,255,255,.04)}.st-nav [aria-current="page"]{color:var(--text);background:var(--raised)}
.st-right{margin-left:auto;display:flex;gap:8px;align-items:center}
.btn{min-height:36px;padding:0 14px;border-radius:8px;border:1px solid var(--line);background:var(--raised);color:var(--text);font-size:13.5px;font-weight:600;line-height:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;text-decoration:none;transition:border-color .14s,background .14s,color .14s}
.btn:hover{border-color:var(--line-strong)}.btn:disabled{opacity:.5;cursor:not-allowed}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}.btn.primary:hover{background:var(--accent-hover)}
.btn.quiet{background:none;border-color:transparent;color:var(--text2)}.btn.quiet:hover{color:var(--text);border-color:var(--line)}.btn.quiet[aria-pressed="true"]{color:var(--text);border-color:var(--accent-line);background:var(--accent-softer)}
.btn.sm{min-height:30px;padding:0 10px;font-size:12.5px}.btn.icon{width:36px;padding:0}.btn.icon.sm{width:30px}.btn.danger{color:#fca5a5}
.grp{border-bottom:1px solid var(--line-soft)}.grp:last-child{border:0}
.grp>summary{list-style:none;display:flex;align-items:center;gap:10px;padding:14px 0;font-size:13.5px;font-weight:600;cursor:pointer;user-select:none}.grp>summary::-webkit-details-marker{display:none}
.grp>summary small{margin-left:auto;font-size:11.5px;font-weight:500;color:var(--text3)}.grp>summary::after{content:'';width:7px;height:7px;border-right:1.6px solid var(--text2);border-bottom:1.6px solid var(--text2);transform:translateY(-2px) rotate(45deg);transition:transform .14s;margin-left:auto}.grp>summary small+*{margin:0}.grp>summary small~*{margin-left:0}.grp:not([open])>summary::after{transform:rotate(-45deg)}.grp>summary:has(small)::after{margin-left:0}
.grp-body{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 12px;padding-bottom:18px}
.f{display:grid;gap:6px;min-width:0;grid-column:1/-1;align-content:start}.f.half{grid-column:span 1}
.f>label,.f>.lab{font-size:12.5px;font-weight:500;color:var(--text2);display:flex;justify-content:space-between;gap:8px}.f>label em,.f>.lab em{font-style:normal;color:var(--text3);font-variant-numeric:tabular-nums}
.f input[type=text],.f input[type=number],.f textarea,.f select{width:100%;min-height:36px;padding:8px 11px;font-size:13.5px;line-height:1.4;border-radius:8px;border:1px solid var(--line);background:var(--inset);color:var(--text);transition:border-color .14s,box-shadow .14s}
.f textarea{resize:vertical;min-height:40px;display:block}.f input:hover,.f textarea:hover,.f select:hover{border-color:var(--line-strong)}.f input:focus,.f textarea:focus,.f select:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.f select{appearance:none;-webkit-appearance:none;padding-right:30px;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4.5 6.25 8 9.75l3.5-3.5' fill='none' stroke='%23979db1' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:calc(100% - 9px) 50%}
.hint{font-size:12px;color:var(--text3);line-height:1.5;grid-column:1/-1}.hint b{color:var(--text2);font-weight:600}
.note{grid-column:1/-1;font-size:12.5px;line-height:1.5;color:var(--text2);background:var(--inset);border:1px solid var(--line-soft);border-radius:8px;padding:9px 11px}.note.warn{border-color:rgba(245,158,11,.4);background:rgba(245,158,11,.08);color:#fcd34d}.note.ok{border-color:rgba(34,197,94,.36);background:rgba(34,197,94,.08);color:#86efac}
.seg{display:grid;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;gap:3px;padding:3px;border-radius:9px;border:1px solid var(--line);background:var(--inset)}
.seg button{min-height:28px;padding:0 8px;border:0;border-radius:6px;background:none;color:var(--text2);font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;justify-content:center;gap:6px}.seg button:hover{color:var(--text);background:rgba(255,255,255,.04)}.seg button[aria-pressed="true"]{background:var(--raised);color:var(--text);box-shadow:0 0 0 1px var(--line-strong)}
.tgl{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13.5px;cursor:pointer;min-height:26px}.tgl.half{grid-column:span 1}.tgl small{display:block;font-size:11.5px;color:var(--text3)}
.sw{position:relative;width:36px;height:21px;flex:none}.sw input{position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}.sw span{position:absolute;inset:0;border-radius:99px;background:var(--line-strong);pointer-events:none;transition:background .14s}.sw span::before{content:'';position:absolute;width:15px;height:15px;left:3px;top:3px;border-radius:50%;background:#fff;transition:transform .14s}.sw input:checked+span{background:var(--accent)}.sw input:checked+span::before{transform:translateX(15px)}.sw input:focus-visible+span{box-shadow:0 0 0 2px var(--surface),0 0 0 4px rgba(99,102,241,.7)}
.rng{display:grid;grid-template-columns:minmax(0,1fr) 62px;gap:10px;align-items:center}.rng input[type=range]{width:100%;accent-color:var(--accent);height:20px}.rng input[type=number]{min-height:30px;padding:3px 6px;text-align:right;font-variant-numeric:tabular-nums;font-size:12.5px}
.col{display:grid;grid-template-columns:36px minmax(0,1fr);gap:7px}.col input[type=color]{width:36px;height:36px;padding:3px;border-radius:8px;border:1px solid var(--line);background:var(--inset);cursor:pointer}.col input[type=color]::-webkit-color-swatch-wrapper{padding:0}.col input[type=color]::-webkit-color-swatch{border:0;border-radius:5px}.f .col input[type=text]{font-family:var(--font-num);letter-spacing:.03em;text-transform:uppercase;padding:8px}
.themes{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;grid-column:1/-1}.theme{border:0;background:none;display:grid;gap:5px;font-size:11px;color:var(--text2);text-align:center;line-height:1.2}.theme i{display:block;height:40px;border-radius:9px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);position:relative;overflow:hidden}.theme i::after{content:'';position:absolute;right:7px;bottom:7px;width:11px;height:11px;border-radius:50%;background:var(--ac)}.theme[aria-pressed="true"]{color:var(--text)}.theme[aria-pressed="true"] i{box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--accent)}
.chips{display:flex;flex-wrap:wrap;gap:6px;grid-column:1/-1}.chip{border:1px solid var(--line-soft);background:var(--inset);color:var(--text2);border-radius:99px;padding:4px 10px;font-size:12px;line-height:1.35;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.chip:hover{border-color:var(--accent-line);color:var(--text)}.chip[aria-pressed="true"]{border-color:var(--accent-line);background:var(--accent-soft);color:var(--text)}
.tabs{display:flex;gap:2px;border-bottom:1px solid var(--line-soft);padding:0 14px;flex:none}.tabs button{border:0;background:none;color:var(--text2);font-size:13px;font-weight:600;padding:12px 9px 11px;border-bottom:2px solid transparent;margin-bottom:-1px}.tabs button:hover{color:var(--text)}.tabs button[aria-selected="true"]{color:var(--text);border-color:var(--accent)}.tabs button:focus-visible{border-radius:6px 6px 0 0}
.sheet{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(5,6,10,.74)}.sheet-box{width:100%;max-width:480px;max-height:calc(100dvh - 40px);overflow-y:auto;background:var(--overlay);border:1px solid var(--line);border-radius:16px;padding:20px 22px 22px;display:grid;gap:14px;box-shadow:0 32px 90px rgba(2,3,7,.65)}.sheet-box.wide{max-width:860px}.sheet-head{display:flex;align-items:center;justify-content:space-between}.sheet-head h2{font-size:16.5px;font-weight:600}.sheet-copy{font-size:13.5px;color:var(--text2);line-height:1.55}.sheet-copy b{color:var(--text);font-weight:600}.sheet-copy.err{color:#fca5a5}.sheet-act{display:flex;gap:8px;flex-wrap:wrap}.sheet-act .btn{flex:1 1 130px;min-height:40px}
.sheet-pre{display:flex;justify-content:center;background:var(--inset);border:1px solid var(--line-soft);border-radius:12px;padding:14px}.sheet-pre img,.sheet-pre video{display:block;max-width:100%;max-height:44vh;border-radius:6px}
.x{width:32px;height:32px;border:0;background:none;color:var(--text2);font-size:22px;line-height:1;border-radius:6px}.x:hover{color:var(--text);background:rgba(255,255,255,.05)}
.spin{width:26px;height:26px;border-radius:50%;border:3px solid var(--accent-soft);border-top-color:var(--accent);animation:sp .8s linear infinite;margin:8px auto}@keyframes sp{to{transform:rotate(360deg)}}
.toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:var(--overlay);border:1px solid var(--line-strong);border-radius:10px;padding:10px 16px;font-size:13.5px;box-shadow:0 18px 44px rgba(2,3,7,.55);z-index:200}
.saved{display:grid;gap:6px}.saved-row{display:flex;align-items:center;gap:6px;border:1px solid var(--line-soft);background:var(--inset);border-radius:9px;padding:5px 6px 5px 12px}.saved-row button.nm{flex:1;min-width:0;text-align:left;border:0;background:none;font-size:13.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.saved-row button.nm small{display:block;font-weight:400;font-size:11.5px;color:var(--text3)}
@media (prefers-reduced-motion:reduce){.spin{animation-duration:2.4s}.st *{transition:none!important}}
`;
    const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ''}</svg>`;
    // One control. f = { key, label, type, half, hint, options, min, max, step, unit, rows, placeholder }
    function field(f, v) {
      const id = `f-${f.key.replace(/[^\w-]/g, '_')}`, h = f.half ? ' half' : '', k = `data-k="${esc(f.key)}"`;
      const hint = f.hint ? `<div class="hint">${f.hint}</div>` : '';
      const lab = `<label for="${id}">${esc(f.label)}${f.max && (!f.type || f.type === 'textarea') ? `<em>${String(v ?? '').length}/${f.max}</em>` : f.hint2 ? `<em>${esc(f.hint2)}</em>` : ''}</label>`;
      switch (f.type) {
        case 'toggle': return `<label class="tgl${h}"><span>${esc(f.label)}${f.hint ? `<small>${f.hint}</small>` : ''}</span><span class="sw"><input type="checkbox" id="${id}" ${k}${v ? ' checked' : ''}><span></span></span></label>`;
        case 'seg': return `<div class="f${h}"><span class="lab">${esc(f.label)}</span><div class="seg" role="group" aria-label="${esc(f.label)}" data-seg="${esc(f.key)}">${f.options.map(([o, n, i]) => `<button type="button" data-v="${esc(o)}" aria-pressed="${o === v}"${i ? ` title="${esc(n)}"` : ''}>${i ? ic(i) : ''}${i && f.icons ? '' : esc(n)}</button>`).join('')}</div>${hint}</div>`;
        case 'select': return `<div class="f${h}">${lab}<select id="${id}" ${k}>${(f.groups || [['', f.options]]).map(([g, os]) => { const o = os.map(([o, n]) => `<option value="${esc(o)}"${o === v ? ' selected' : ''}>${esc(n)}</option>`).join(''); return g ? `<optgroup label="${esc(g)}">${o}</optgroup>` : o; }).join('')}</select>${hint}</div>`;
        case 'range': return `<div class="f${h}">${lab.replace('</label>', f.unit ? `<em>${f.unit}</em></label>` : '</label>')}<div class="rng"><input type="range" id="${id}" ${k} min="${f.min}" max="${f.max}" step="${f.step || 1}" value="${v}"><input type="number" ${k} min="${f.min}" max="${f.nmax || f.max}" step="${f.step || 1}" value="${v}" aria-label="${esc(f.label)}"></div>${hint}</div>`;
        case 'color': return `<div class="f${h}">${lab}<div class="col"><input type="color" ${k} value="${esc(v)}" aria-label="${esc(f.label)}"><input type="text" id="${id}" ${k} data-hex value="${esc(v)}" maxlength="7" spellcheck="false"></div>${hint}</div>`;
        case 'textarea': return `<div class="f${h}">${lab}<textarea id="${id}" ${k} rows="${f.rows || 2}" placeholder="${esc(f.placeholder || '')}"${f.max ? ` data-max="${f.max}"` : ''}>${esc(v)}</textarea>${hint}</div>`;
        default: return `<div class="f${h}">${lab}<input type="text" id="${id}" ${k} value="${esc(v)}" placeholder="${esc(f.placeholder || '')}" autocomplete="off"${f.max ? ` data-max="${f.max}"` : ''}>${hint}</div>`;
      }
    }
    const fields = (list, get) => list.filter(Boolean).map(f => typeof f === 'string' ? f : field(f, get(f.key))).join('');
    const open = {};
    const group = (id, title, body, { meta = '', on = false } = {}) => { if (!(id in open)) open[id] = on; return `<details class="grp" data-g="${id}"${open[id] ? ' open' : ''}><summary>${esc(title)}${meta ? `<small>${esc(meta)}</small>` : ''}</summary><div class="grp-body">${body}</div></details>`; };
    const themes = cur => `<div class="themes">${THEMES.map(t => `<button type="button" class="theme" data-theme="${t.id}" aria-pressed="${t.id === cur}"><i style="--ac:${t.accent};background:${t.style === 'gradient' || t.style === 'glow' ? `linear-gradient(150deg,${t.bg} 30%,${t.bg2})` : t.bg}"></i>${t.name}</button>`).join('')}</div>`;
    // Delegated events. set(key, value, { redraw }) is called for every change.
    function bind(root, set) {
      root.addEventListener('toggle', e => { const g = e.target.dataset && e.target.dataset.g; if (g) open[g] = e.target.open; }, true);
      root.addEventListener('input', e => {
        const el = e.target, k = el.dataset.k; if (!k) return;
        let v = el.type === 'checkbox' ? el.checked : el.value;
        if (el.type === 'range' || el.type === 'number') { if (el.value === '') return; v = clamp(Number(v), Number(el.min), Number(el.max)); el.closest('.rng').querySelectorAll('input').forEach(x => { if (x !== el) x.value = v; }); }
        if (el.dataset.hex != null) { if (!/^#?[0-9a-f]{6}$/i.test(v)) return; v = '#' + v.replace('#', '').toLowerCase(); }
        if (el.closest('.col')) el.closest('.col').querySelectorAll('input').forEach(x => { if (x !== el) x.value = v; });
        if (el.dataset.max) { const em = el.closest('.f').querySelector('label em'); if (em) em.textContent = `${v.length}/${el.dataset.max}`; }
        set(k, v, { redraw: el.type === 'checkbox' || el.tagName === 'SELECT' });
      });
      root.addEventListener('click', e => { const b = e.target.closest('[data-seg] button'); if (b) set(b.parentElement.dataset.seg, b.dataset.v, { redraw: true }); });
    }
    let toastT = 0;
    function toast(t) { let el = document.querySelector('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = t; clearTimeout(toastT); toastT = setTimeout(() => el.remove(), 2600); }
    // Dialog. Returns { el, close }. onClose may return false to stay open.
    function sheet(title, html, { wide = false, onClose = null } = {}) {
      document.querySelectorAll('.sheet').forEach(s => s.remove());
      const el = document.createElement('div'); el.className = 'sheet'; const back = document.activeElement;
      el.innerHTML = `<div class="sheet-box${wide ? ' wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-head"><h2>${esc(title)}</h2><button type="button" class="x" aria-label="Close">×</button></div><div class="sheet-in" style="display:grid;gap:14px">${html}</div></div>`;
      const close = () => { if (onClose && onClose() === false) return; el.remove(); document.removeEventListener('keydown', key); if (back && back.isConnected) back.focus(); };
      const key = e => { if (e.key === 'Escape') close(); };
      el.addEventListener('mousedown', e => { if (e.target === el) close(); }); el.querySelector('.x').onclick = close; document.addEventListener('keydown', key);
      document.body.appendChild(el); const first = el.querySelector('input,textarea,select,.btn.primary') || el.querySelector('.x'); if (first) first.focus();
      return { el, close, body: el.querySelector('.sheet-in'), title: t => { el.querySelector('h2').textContent = t; } };
    }
    const download = (blob, name) => { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); };
    const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
    // Undo history of plain JSON snapshots
    function history(get, put) {
      let past = [JSON.stringify(get())], next = [], t = 0;
      const push = () => { const s = JSON.stringify(get()); if (s !== past[past.length - 1]) { past.push(s); if (past.length > 80) past.shift(); next = []; } };
      return { mark(now) { clearTimeout(t); if (now) push(); else t = setTimeout(push, 350); }, undo() { clearTimeout(t); push(); if (past.length < 2) return false; next.push(past.pop()); put(JSON.parse(past[past.length - 1])); return true; }, redo() { if (!next.length) return false; const s = next.pop(); past.push(s); put(JSON.parse(s)); return true; } };
    }
    // Saved designs / videos: named copies in this browser, plus a file you can keep or move
    function library(key, kind, get, put, sub) {
      const all = () => store.get(key, []);
      return function openLib() {
        const row = (x, i) => `<div class="saved-row"><button type="button" class="nm" data-a="open" data-i="${i}">${esc(x.name)}<small>${esc(x.sub || '')}</small></button><button type="button" class="btn quiet sm icon" data-a="dl" data-i="${i}" title="Save as a file" aria-label="Save ${esc(x.name)} as a file">${ic('share')}</button><button type="button" class="btn quiet sm icon" data-a="rm" data-i="${i}" title="Delete" aria-label="Delete ${esc(x.name)}">${ic('trash')}</button></div>`;
        const s = sheet(`Saved ${kind}s`, '');
        const draw = () => { const l = all(); s.body.innerHTML = `<form style="display:flex;gap:8px" class="f"><input type="text" placeholder="Name this ${kind}" aria-label="Name" maxlength="60"><button class="btn primary" type="submit">Save current</button></form><div class="saved">${l.length ? l.map(row).join('') : `<div class="note">Nothing saved yet. Saved ${kind}s stay in this browser. Save one as a file to back it up or open it on another computer.</div>`}</div><div class="sheet-act"><label class="btn">Open a file<input type="file" accept=".json,application/json" hidden></label></div>`; s.body.querySelector('form').style.gridTemplateColumns = 'none'; };
        draw();
        s.body.addEventListener('submit', e => { e.preventDefault(); const name = e.target.querySelector('input').value.trim() || `Untitled ${kind}`; const l = all().filter(x => x.name !== name); l.unshift({ name, sub: sub(), at: Date.now(), v: get() }); if (!store.set(key, l.slice(0, 60))) toast('This browser is out of storage space.'); else toast(`Saved ${name}`); draw(); });
        s.body.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const l = all(), x = l[b.dataset.i]; if (b.dataset.a === 'open') { put(x.v); s.close(); toast(`Opened ${x.name}`); } if (b.dataset.a === 'dl') download(new Blob([JSON.stringify({ tradeprint: kind, version: VERSION, name: x.name, v: x.v }, null, 1)], { type: 'application/json' }), `${x.name.replace(/[^\w -]+/g, '').trim() || kind}.json`); if (b.dataset.a === 'rm') { l.splice(b.dataset.i, 1); store.set(key, l); draw(); } });
        s.body.addEventListener('change', async e => { const file = e.target.files && e.target.files[0]; if (!file) return; try { const j = JSON.parse(await file.text()); if (j.tradeprint !== kind) throw 0; put(j.v); s.close(); toast(`Opened ${j.name || file.name}`); } catch (err) { toast(`That isn't a saved Tradeprint ${kind}.`); } });
      };
    }
    function readImage(file, max = 2400, type = 'image/jpeg', q = 0.93) {
      return new Promise((res, rej) => { const url = URL.createObjectURL(file), img = new Image(); img.onload = () => { const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k)); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL(type, q)); }; img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('That image could not be read.')); }; img.src = url; });
    }
    const screenOptions = () => { const g = {}; SCREENS.forEach(s => { const n = feature(s.f).name; (g[n] = g[n] || []).push([s.id, s.name]); }); return Object.entries(g); };
    return { css, ic, field, fields, group, open, themes, bind, toast, sheet, download, store, history, library, readImage, screenOptions };
  })();

  /* ============================================================
     8. BLOCKS: lists, numbers, plans and prices drawn for ads rather than taken from the app.
     Both studios use them. data-fx tells the Video Studio which parts to animate.
     ============================================================ */
  const BLOCK_CSS = `
.blk,.blk *{box-sizing:border-box;margin:0;padding:0}.blk{font-family:var(--af);line-height:1.3;font-kerning:normal;-webkit-font-smoothing:antialiased}
.blk{color:var(--ink);text-align:left}
.blk svg{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.blk .b-list{display:grid;border-top:1.5px solid var(--rule)}.blk .b-list>div{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:18px;align-items:center;padding:16px 0;border-bottom:1.5px solid var(--rule)}.blk .b-list svg{width:32px;height:32px;color:var(--ac-ink)}.blk .b-list b{display:block;font-size:26px;font-weight:600;letter-spacing:-.02em;line-height:1.25}.blk .b-list span{display:block;font-size:19px;color:var(--muted);line-height:1.35}.blk .b-list em{font-style:normal;font-size:16px;font-weight:600;color:var(--muted)}
.blk .b-grid{display:grid;gap:14px}.blk .b-grid>div{background:var(--fill);border:1.5px solid var(--rule);border-radius:18px;padding:20px 20px 22px}.blk .b-grid svg{width:30px;height:30px;color:var(--ac-ink);display:block;margin-bottom:14px}.blk .b-grid b{display:block;font-size:22px;font-weight:600;letter-spacing:-.02em;line-height:1.2}.blk .b-grid span{display:block;font-size:16.5px;color:var(--muted);line-height:1.35;margin-top:5px}
.blk .b-grid.row>div{display:grid;grid-template-columns:30px minmax(0,1fr);gap:16px;padding:16px 18px}.blk .b-grid.row svg{margin:2px 0 0}
.blk .b-stats{display:grid;gap:0}.blk .b-stats>div{padding:20px 0;border-top:1.5px solid var(--rule);display:flex;align-items:baseline;gap:22px}.blk .b-stats>div:last-child{border-bottom:1.5px solid var(--rule)}.blk .b-stats b{font-family:var(--an);font-weight:600;font-size:104px;line-height:.95;letter-spacing:-.03em;min-width:2.1em}.blk .b-stats span{font-size:30px;color:var(--muted);line-height:1.2}.blk .b-stats.row{grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:34px}.blk .b-stats.row>div{display:block;border-bottom:0}.blk .b-stats.row b{display:block;font-size:92px}
.blk .b-steps{display:grid}.blk .b-steps>div{display:grid;grid-template-columns:var(--lw) minmax(0,1fr);gap:22px;padding:20px 0;border-top:1.5px solid var(--rule)}.blk .b-steps>div:last-child{border-bottom:1.5px solid var(--rule)}.blk .b-steps i{font-style:normal;font-size:23px;font-weight:600;color:var(--ac-ink);line-height:1.3}.blk .b-steps b{font-size:26px;font-weight:600;letter-spacing:-.02em;line-height:1.28;display:block}.blk .b-steps span{display:block;font-size:19px;color:var(--muted);margin-top:3px;line-height:1.38}
.blk .b-plans{display:grid;grid-template-columns:1fr 1fr;gap:18px}.blk .b-plans>div{border:1.5px solid var(--rule);background:var(--fill);border-radius:22px;padding:28px 28px 30px}.blk .b-plans>div.on{background:var(--ac);border-color:var(--ac);color:var(--on-ac)}.blk .b-plans h3{font-size:26px;font-weight:600;letter-spacing:-.02em}.blk .b-plans p{font-family:var(--an);font-size:60px;font-weight:600;line-height:1.1;letter-spacing:-.02em}.blk .b-plans p small{font-family:var(--af);font-size:21px;font-weight:500;letter-spacing:0;opacity:.8}.blk .b-plans u{text-decoration:none;display:block;font-size:17.5px;opacity:.8;margin-bottom:18px}.blk .b-plans li{list-style:none;display:grid;grid-template-columns:20px 1fr;gap:11px;font-size:19px;line-height:1.32;padding:8px 0}.blk .b-plans li svg{width:19px;height:19px;margin-top:3px;stroke-width:3}
.blk .b-offer{background:var(--fill);border:1.5px solid var(--rule);border-radius:26px;padding:34px 38px 38px}.blk .b-offer h3{font-size:27px;font-weight:600;letter-spacing:-.02em;display:flex;justify-content:space-between}.blk .b-offer h3 em{font-style:normal;color:var(--ac-ink)}.blk .b-offer s{display:block;font-size:30px;color:var(--muted);margin-top:18px;text-decoration-thickness:2.5px}.blk .b-offer p b{font-weight:inherit}.blk .b-offer p{font-family:var(--an);font-size:150px;font-weight:600;line-height:1;letter-spacing:-.035em}.blk .b-offer p small{font-family:var(--af);font-size:34px;font-weight:500;letter-spacing:0;color:var(--muted)}.blk .b-offer .code{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-top:26px;padding:14px 14px 14px 24px;border-radius:16px;border:1.5px solid var(--rule);font-size:23px;color:var(--muted)}.blk .b-offer .code b{font-family:var(--an);font-size:38px;letter-spacing:.1em;color:var(--on-ac);background:var(--ac);border-radius:10px;padding:8px 20px;font-weight:600}
.blk .b-courses{display:grid;grid-template-columns:1fr 1fr;column-gap:30px}.blk .b-courses>div{display:flex;justify-content:space-between;gap:14px;align-items:baseline;padding:13px 0;border-top:1.5px solid var(--rule);font-size:21px;font-weight:600;letter-spacing:-.015em;line-height:1.25}.blk .b-courses.one{grid-template-columns:1fr}.blk .b-courses.one>div{padding:10px 0;font-size:24px}.blk .b-courses.one span{font-size:19px}.blk .b-courses span{color:var(--muted);font-weight:500;font-size:17px;white-space:nowrap}
.blk .b-shot{border-radius:20px;overflow:hidden;box-shadow:0 34px 90px rgba(2,3,7,.55)}.blk .b-shot img{display:block;width:100%}.blk .b-empty{border:3px dashed var(--rule);border-radius:20px;height:440px;display:grid;place-items:center;text-align:center;font-size:26px;color:var(--muted);padding:40px}
`;
  const pairs = t => lines(t).map(l => l.split('|').map(x => x.trim()));
  // Colors for blocks and ad text, from a background and an accent
  function adInks(t) {
    const ink = inks(t), near = Math.abs(lum(t.accent) - lum(t.bg)) < 0.12;
    // Accent text has to stay readable on the background
    const acInk = near ? (ink.dark ? mix(t.accent, '#ffffff', 0.55) : mix(t.accent, '#000000', 0.4)) : ink.dark && lum(t.accent) < 0.2 ? mix(t.accent, '#ffffff', 0.24) : t.accent;
    return { ...ink, acInk, vars: { '--bg': t.bg, '--ink': ink.text, '--muted': ink.muted, '--dim': ink.dim, '--rule': ink.line, '--fill': ink.fill, '--ac': t.accent, '--ac-ink': acInk, '--on-ac': ink.onAccent, '--badge-line': rgba(acInk, 0.55), '--af': FONT_UI, '--an': FONT_NUM } };
  }
  const side = k => k === 'wide' || k === 'banner';
  function block(d, kind) {
  const fs = (d.features || []).map(feature), wide = kind === 'wide' || kind === 'banner';
  const box = (w, html) => `<div class="blk" style="width:${w}px">${html}</div>`;
  switch (d.layout) {
    case 'features': return box(wide ? 660 : 760, `<div class="b-list">${fs.map(f => `<div data-fx="rise">${I(f.icon)}<div><b>${esc(f.name)}</b><span>${esc(f.line)}</span></div>${d.showPlan ? `<em>${f.plan === 'pro' ? 'Pro' : 'Free'}</em>` : '<em></em>'}</div>`).join('')}</div>`);
    case 'featuregrid': { const m = fs.length, c = side(kind) ? (m > 9 || m === 8 ? 4 : m > 4 ? 3 : 2) : kind === 'square' ? (m > 4 ? (m === 8 ? 4 : 3) : 2) : m > 6 && m % 3 === 0 && kind !== 'tall' ? 3 : 2, row = c === 2 && m > 4 && kind !== 'tall'; return box(c * (row ? 420 : c > 2 ? 270 : 330), `<div class="b-grid${row ? ' row' : ''}" style="grid-template-columns:repeat(${c},minmax(0,1fr))">${fs.map(f => `<div data-fx="rise">${I(f.icon)}<div><b>${esc(f.name)}</b><span>${esc(f.line)}</span></div></div>`).join('')}</div>`); }
    case 'steps': { const p = pairs(d.steps), L = Math.max(...p.map(x => x[0].length)); return box(wide ? 720 : 780, `<div class="b-steps" style="--lw:${clamp(L * 13 + 6, 34, 230)}px">${p.map(([a, b, c]) => `<div data-fx="rise"><i>${esc(a)}</i><div><b>${esc(b || '')}</b>${c ? `<span>${esc(c)}</span>` : ''}</div></div>`).join('')}</div>`); }
    case 'stats': { const s = pairs(d.stats); return box(kind === 'square' || kind === 'banner' ? 900 : 700, `<div class="b-stats${kind === 'square' || kind === 'banner' ? ' row' : ''}">${s.map(([a, b]) => `<div><b data-fx="count">${esc(a)}</b><span data-fx="rise">${esc(b || '')}</span></div>`).join('')}</div>`); }
    case 'plans': { const p = PLANS, col = (x, on) => `<div class="${on ? 'on' : ''}"><h3>${x.name}</h3><p>${esc(on ? d.regular : x.price)}${x.per ? `<small>${x.per}</small>` : ''}</p><u>${x.note}</u><ul>${x.items.map(i => `<li data-fx="rise">${I('check')}<span>${esc(i)}</span></li>`).join('')}</ul></div>`; return box(820, `<div class="b-plans">${col(p.free)}${col(p.pro, true)}</div>`); }
    case 'offer': return box(740, `<div class="b-offer"><h3>Tradeprint Pro<em>${esc(d.off)}</em></h3><s>${esc(d.regular)}/month</s><p><b data-fx="count">${esc(d.promo)}</b><small>/month</small></p>${d.code ? `<div class="code"><span>Code at checkout</span><b data-fx="pop">${esc(d.code)}</b></div>` : ''}</div>`);
    case 'courses': { const one = kind === 'portrait' || kind === 'tall'; return box(one ? 680 : 820, `<div class="b-courses${one ? ' one' : ''}">${COURSES.map(c => `<div data-fx="rise">${esc(c.title)}<span>${c.lessons} lessons</span></div>`).join('')}</div>`); }
    case 'upload': return box(820, d.image ? `<div class="b-shot"><img src="${d.image}" alt=""></div>` : '<div class="b-empty">Upload an image in Design, under Layout</div>');
  }
  return '';
  }


  return {
    VERSION, PAGE_DIR, ROOT, FONT_UI, FONT_NUM, FONT_FACES, fonts, loadDep, MARK, bufferToBase64,
    esc, clamp, num, lines, list, rng, plural, F, D, MONTHS, I, ICON, P,
    DATA_DEFAULTS, DATA_FIELDS, sample, pieces, SCREENS, screen, screenHtml, screenCss,
    FEATURES, feature, PLANS, OFFER, SLOGAN, COURSES, THEMES, STYLES, inks, hexRgb, rgba, mix, lum, FINGERPRINT, UI, block, adInks, pairs, BLOCK_CSS
  };
})();
