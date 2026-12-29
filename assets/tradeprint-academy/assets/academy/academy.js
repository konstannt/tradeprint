/* =====================================================================
   TRADEPRINT ACADEMY · engine
   Library, course, lesson, review and glossary views, plus learning
   progress. Loaded by dashboard/index.html the first time Academy is
   opened, so no other tab pays for it.

   Files (all in /assets/academy/)
     academy.js     this file: views, search, lesson markup, progress sync
     visuals.js     chart engine for every illustration
     widgets.js     interactive tools
     catalog.js     courses, chapters, lessons, sources and glossary
     courses/*.js   lesson text and figures, one file per course, loaded
                    only when that course is opened

   Progress is saved to this browser at once and synced to Supabase
   (academy_lesson_progress, academy_quiz_results: owner-only RLS). It is
   keyed by lesson ID, so lessons can be added, moved or reordered freely.
   ===================================================================== */
(function () {
  'use strict';
  if (window.TPAcademy) return;

  const BASE = window.TP_ACADEMY_BASE || '/assets/academy/';
  const VER = window.TP_ACADEMY_VERSION ? `?v=${encodeURIComponent(window.TP_ACADEMY_VERSION)}` : '';

  const A = window.TPAcademy = { courses: [], sources: {}, glossary: [], lessons: new Map(), content: {} };

  const esc = A.esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    check: icon('<polyline points="20 6 9 17 4 12"/>'),
    clock: icon('<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>'),
    next: icon('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>'),
    prev: icon('<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>'),
    chev: icon('<polyline points="9 6 15 12 9 18"/>'),
    mark: icon('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>'),
    search: icon('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.2" y2="16.2"/>'),
    list: icon('<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>'),
    tool: icon('<path d="M7 17L17 7"/><polyline points="8 7 17 7 17 16"/>'),
    quiz: icon('<circle cx="12" cy="12" r="9"/><path d="M9.2 9.3a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.5-2.8 4"/><path d="M12 17.4h.01"/>'),
    out: icon('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>')
  };

  // How well established an idea is. Shown on every lesson.
  const KINDS = {
    std: ['Established', 'Standard market mechanics or finance, documented by exchanges, regulators or textbooks.'],
    conv: ['Market convention', 'Widely used by traders and useful in practice, but with no single official definition.'],
    meth: ['Trading methodology', 'A subjective way of reading charts. Not proven to be profitable, and traders apply it differently.'],
    model: ['Model-based', 'Rests on estimates and assumptions. Two providers can show different numbers for the same moment.'],
    vend: ['Vendor-specific', 'Terms used by particular software providers. Not standard financial terminology.']
  };
  const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

  // ── registry (used by catalog.js and the course files) ───────────
  A.course = c => {
    c.chapters = c.chapters.map(([id, title, lessons]) => ({ id, title, lessons: lessons.map(([lid, t, sum, kw, kind, min, was]) => ({ id: lid, title: t, sum, kw, kind, min, was: was || [], course: c.id, chapter: id })) }));
    c.lessons = c.chapters.flatMap(ch => ch.lessons);
    c.lessons.forEach((l, i) => { l.n = i; A.lessons.set(l.id, l); });
    c.min = c.lessons.reduce((s, l) => s + l.min, 0);
    A.courses.push(c);
  };
  A.define = (courseId, lessons) => { A.content[courseId] = Object.assign(A.content[courseId] || {}, lessons); };
  const courseOf = id => A.courses.find(c => c.id === id);
  const chapterOf = l => courseOf(l.course).chapters.find(c => c.id === l.chapter);

  // ── loading ──────────────────────────────────────────────────────
  const scripts = {};
  function loadScript(file) {
    return scripts[file] || (scripts[file] = new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = BASE + file + VER;
      s.async = false;
      s.onload = ok;
      s.onerror = () => { delete scripts[file]; s.remove(); no(new Error(`Could not load ${file}`)); };
      document.head.append(s);
    }));
  }
  const loadCourse = id => A.content[id] ? Promise.resolve() : loadScript(`courses/${id}.js`).then(() => { if (!A.content[id]) throw new Error(`Course ${id} has no content.`); });

  // ── lesson markup ────────────────────────────────────────────────
  // A small Markdown dialect. See README "Writing a lesson".
  A.inline = t => esc(t)
    .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, id, text) => { const l = A.lessons.get(id); return l ? `<button type="button" class="ac-link" data-go="lesson" data-id="${id}">${text || esc(l.title)}</button>` : (text || id); })
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');

  const BOXES = {
    scenario: 'Scenario', example: 'Worked example', note: 'Good to know', warn: 'Watch out', fail: 'When it fails', method: 'How to treat this idea', compare: 'Side by side'
  };

  function blocks(lines) {
    let h = '', i = 0;
    while (i < lines.length) {
      const l = lines[i].trim();
      if (!l) { i++; continue; }
      if (/^[-*] /.test(l) || /^\d+\. /.test(l)) {
        const ol = /^\d/.test(l), re = ol ? /^\d+\. / : /^[-*] /, li = [];
        while (i < lines.length && re.test(lines[i].trim())) li.push(`<li>${A.inline(lines[i++].trim().replace(re, ''))}</li>`);
        h += ol ? `<ol>${li.join('')}</ol>` : `<ul>${li.join('')}</ul>`;
        continue;
      }
      if (l[0] === '|') {
        const rows = [];
        while (i < lines.length && lines[i].trim()[0] === '|') rows.push(lines[i++].trim().replace(/^\||\|$/g, '').split('|').map(c => A.inline(c.trim())));
        const [head, ...body] = rows.filter(r => !r.every(c => /^-+$/.test(c)));
        h += `<div class="ac-table-wrap"><table class="ac-table"><thead><tr>${head.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        continue;
      }
      if (l.startsWith('## ')) { h += `<h2>${A.inline(l.slice(3))}</h2>`; i++; continue; }
      if (l.startsWith('### ')) { h += `<h3>${A.inline(l.slice(4))}</h3>`; i++; continue; }
      if (l.startsWith('@visual ')) { h += A.figureHtml(l.slice(8).trim()); i++; continue; }
      if (l.startsWith('@tool ')) { const [id, text] = l.slice(6).split('|').map(s => s.trim()); h += toolCard(id, text); i++; continue; }
      if (l.startsWith('@box ')) {
        const [kind, title] = l.slice(5).split('|').map(s => s.trim()), inner = [];
        i++;
        while (i < lines.length && lines[i].trim() !== '@end') inner.push(lines[i++]);
        i++;
        h += `<section class="ac-box is-${kind}"><div class="ac-box-title"><span>${BOXES[kind] || 'Note'}</span>${title ? `<b>${A.inline(title)}</b>` : ''}</div>${blocks(inner)}</section>`;
        continue;
      }
      h += `<p>${A.inline(l)}</p>`;
      i++;
    }
    return h;
  }

  function parseQuiz(lines) {
    const out = [];
    lines.forEach(raw => {
      const l = raw.trim(), q = out[out.length - 1];
      if (l.startsWith('? ')) out.push({ q: l.slice(2), o: [], why: '' });
      else if (q && /^[*-] /.test(l)) { const [t, why] = l.slice(2).split(' :: '); q.o.push({ t, ok: l[0] === '*', why }); }
      else if (q && l.startsWith('> ')) q.why = l.slice(2);
    });
    return out;
  }

  const parsed = new Map();
  function parseLesson(id) {
    if (parsed.has(id)) return parsed.get(id);
    const l = A.lessons.get(id), text = (A.content[l.course] || {})[id];
    if (!text) return null;
    const sec = { body: [] };
    let cur = 'body', goal = '';
    text.split('\n').forEach(line => {
      const t = line.trim(), m = t.match(/^@(mistakes|takeaways|quiz|sources)\s*(.*)$/);
      if (t.startsWith('GOAL:')) { goal = t.slice(5).trim(); return; }
      if (m) { cur = m[1]; sec[cur] = m[2] ? [m[2]] : []; return; }
      if (cur !== 'body' && cur !== 'quiz' && /^(## |@)/.test(t)) cur = 'body';
      sec[cur].push(line);
    });
    const quiz = parseQuiz(sec.quiz || []).map((q, i) => ({ ...q, id: `${id}:${i}`, lesson: id }));
    const src = (sec.sources || []).join(' ').split(',').map(s => s.trim()).filter(Boolean);
    const res = { goal, body: sec.body, mistakes: sec.mistakes || [], takeaways: sec.takeaways || [], quiz, src };
    parsed.set(id, res);
    return res;
  }

  // ── connections to the rest of Tradeprint ────────────────────────
  // page: used only to know whether the tool needs Tradeprint Pro.
  const goPage = name => window.showPage(name, typeof findNavItemForPage === 'function' ? findNavItemForPage(name) : null);
  const goPlaybook = tab => { if (typeof pb !== 'undefined') pb.tab = tab; return goPage('strategies'); };
  const TOOLS = {
    calculator: ['Calculator', 'calculator', () => goPage('calculator')],
    rules: ['Playbook Rules', 'strategies', () => goPlaybook('rules')],
    simulator: ['Playbook Simulator', 'strategies', () => goPlaybook('simulator')],
    strategies: ['Playbook Strategies', 'strategies', () => goPlaybook('strategies')],
    prop: ['Prop Firm Center', 'prop', () => goPage('prop')],
    analytics: ['Tradeprint analytics', 'tradeprint', () => goPage('tradeprint')],
    calendar: ['Calendar', 'calendar', () => goPage('calendar')],
    trades: ['Trades', 'trades', () => goPage('trades')],
    notes: ['Notes', 'notes', () => goPage('notes')],
    dashboard: ['Dashboard', 'dashboard', () => goPage('dashboard')]
  };
  const needsPro = page => typeof TRADEPRINT_PRO_PAGES !== 'undefined' && TRADEPRINT_PRO_PAGES.includes(page) && typeof hasPro !== 'undefined' && typeof subscriptionLoaded !== 'undefined' && subscriptionLoaded && !hasPro;
  const toolCard = (id, text) => {
    const t = TOOLS[id];
    return t ? `<button type="button" class="ac-tool" data-tool="${id}"><span class="ac-tool-icon">${I.tool}</span><span><b>Open ${esc(t[0])}${needsPro(t[1]) ? '<em>Pro feature</em>' : ''}</b><small>${A.inline(text || '')}</small></span></button>` : '';
  };

  // ── progress ─────────────────────────────────────────────────────
  // Local copy first (instant, works offline), then Supabase.
  const uidOf = () => (typeof user !== 'undefined' && user && user.id) || null;
  const P = { uid: null, l: {}, q: {}, out: { l: {}, q: {} }, pos: {}, sync: 'idle', seq: 0, pulled: 0 };
  const cacheKey = () => `tp_ac_v1:${P.uid || 'anon'}`;

  function readCache() {
    P.uid = uidOf();
    P.l = {}; P.q = {}; P.out = { l: {}, q: {} }; P.pos = {};
    try {
      const c = JSON.parse(localStorage.getItem(cacheKey()) || 'null');
      if (c && c.l) { P.l = c.l; P.q = c.q || {}; P.out = { l: (c.out || {}).l || {}, q: (c.out || {}).q || {} }; P.pos = c.pos || {}; }
    } catch (err) {}
    // Restored updates keep their numbers, so new ones must continue above them. Otherwise a
    // new edit could reuse the number of a request in flight and be dropped when it returns.
    [...Object.values(P.out.l), ...Object.values(P.out.q)].forEach(o => { P.seq = Math.max(P.seq, Number(o.s) || 0); });
  }
  let signedOut = false; // after logout, the page closing must not write the cache again
  function writeCache() {
    if (signedOut) return;
    try { localStorage.setItem(cacheKey(), JSON.stringify({ l: P.l, q: P.q, out: P.out, pos: P.pos })); } catch (err) {}
  }

  // A lesson that replaced an older one keeps the older one's progress (see "was" in the catalog).
  const recOf = l => P.l[l.id] || l.was.map(id => P.l[id]).find(Boolean) || null;
  const isDone = l => !!(recOf(l) || {}).c;
  const isSaved = l => !!(recOf(l) || {}).b;

  function setLesson(l, patch) {
    const now = { ...(recOf(l) || { c: null, v: null, b: false }), ...patch };
    P.l[l.id] = now;
    const o = P.out.l[l.id] || { f: [] };
    P.out.l[l.id] = { f: [...new Set([...o.f, ...Object.keys(patch)])], s: ++P.seq };
    writeCache();
    queueFlush();
  }
  function setQuiz(id, score, total) {
    const old = P.q[id] || { best: 0, n: 0 }, pct = Math.round(score / total * 100);
    P.q[id] = { best: Math.max(old.best, pct), score, total, n: old.n + 1, at: new Date().toISOString() };
    P.out.q[id] = { s: ++P.seq };
    writeCache();
    queueFlush();
  }

  const apiHeaders = extra => ({ apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, ...extra });
  async function api(path, init = {}) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { ...init, headers: apiHeaders(init.headers) });
    if (!res.ok) { const e = new Error(`HTTP ${res.status}`); e.status = res.status; throw e; }
    return init.method ? null : res.json();
  }

  async function pull() {
    if (!P.uid) return;
    try {
      const [ls, qs] = await Promise.all([
        api(`academy_lesson_progress?user_id=eq.${P.uid}&select=lesson_id,completed_at,last_viewed_at,bookmarked`),
        api(`academy_quiz_results?user_id=eq.${P.uid}&select=quiz_id,best_pct,last_score,last_total,attempts,last_taken_at`)
      ]);
      const l = {}, q = {};
      ls.forEach(r => { l[r.lesson_id] = { c: r.completed_at, v: r.last_viewed_at, b: r.bookmarked }; });
      qs.forEach(r => { q[r.quiz_id] = { best: r.best_pct, score: r.last_score, total: r.last_total, n: r.attempts, at: r.last_taken_at }; });
      // Changes that have not reached the server yet win over what it returned.
      Object.entries(P.out.l).forEach(([id, o]) => { const mine = P.l[id]; if (mine) { l[id] = l[id] || { c: null, v: null, b: false }; o.f.forEach(k => { l[id][k] = mine[k]; }); } });
      Object.keys(P.out.q).forEach(id => { if (P.q[id]) q[id] = { ...P.q[id], best: Math.max(P.q[id].best, (q[id] || {}).best || 0) }; });
      P.l = l; P.q = q; P.pulled = Date.now();
      setSync('ok');
      writeCache();
      queueFlush(0);
    } catch (err) { syncFailed(err); }
  }

  let flushTimer = null, flushing = false;
  function queueFlush(ms = 500) { clearTimeout(flushTimer); flushTimer = setTimeout(flush, ms); }

  const COLS = { c: 'completed_at', v: 'last_viewed_at', b: 'bookmarked' };
  async function flush(keepalive) {
    if (!P.uid || flushing) return;
    const ls = Object.entries(P.out.l), qs = Object.entries(P.out.q);
    if (!ls.length && !qs.length) return;
    flushing = true;
    const opts = { method: 'POST', keepalive: keepalive === true, headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' } };
    try {
      // Only the fields that changed are sent, so an old tab can never undo a completion made elsewhere.
      const groups = {};
      ls.forEach(([id, o]) => { const k = [...o.f].sort().join(); (groups[k] = groups[k] || []).push([id, o]); });
      for (const k of Object.keys(groups)) {
        const rows = groups[k].map(([id, o]) => { const r = { user_id: P.uid, lesson_id: id }; o.f.forEach(f => { r[COLS[f]] = P.l[id][f]; }); return r; });
        await api('academy_lesson_progress?on_conflict=user_id,lesson_id', { ...opts, body: JSON.stringify(rows) });
        groups[k].forEach(([id, o]) => { if (P.out.l[id] && P.out.l[id].s === o.s) delete P.out.l[id]; });
      }
      if (qs.length) {
        await api('academy_quiz_results?on_conflict=user_id,quiz_id', { ...opts, body: JSON.stringify(qs.map(([id]) => ({ user_id: P.uid, quiz_id: id, best_pct: P.q[id].best, last_score: P.q[id].score, last_total: P.q[id].total, attempts: P.q[id].n, last_taken_at: P.q[id].at }))) });
        qs.forEach(([id, o]) => { if (P.out.q[id] && P.out.q[id].s === o.s) delete P.out.q[id]; });
      }
      setSync('ok');
      writeCache();
    } catch (err) { syncFailed(err); }
    flushing = false;
    if (P.sync === 'ok' && (Object.keys(P.out.l).length || Object.keys(P.out.q).length)) queueFlush();
  }

  function setSync(state) { P.sync = state; document.querySelectorAll('#page-academy [data-sync]').forEach(el => { el.textContent = syncText(); el.hidden = !syncText(); }); }
  function syncFailed(err) {
    console.warn('[Academy] progress sync failed:', err);
    // 404: the tables from the Academy migration do not exist yet.
    setSync(err && err.status === 404 ? 'local' : 'retry');
  }
  const syncText = () => P.sync === 'local' ? 'Progress is being kept on this device only.' : P.sync === 'retry' ? 'Progress is saved on this device and will sync when the connection returns.' : '';

  window.addEventListener('online', () => { if (P.uid) { if (P.pulled) queueFlush(0); else pull(); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && !signedOut) { savePos(); clearTimeout(flushTimer); flush(true); } });

  // ── progress maths ───────────────────────────────────────────────
  const stat = list => { const done = list.filter(isDone).length; return { done, total: list.length, pct: list.length ? Math.round(done / list.length * 100) : 0 }; };
  const courseState = c => { const s = stat(c.lessons); return { ...s, started: c.lessons.some(l => (recOf(l) || {}).v), full: s.done === s.total }; };
  const lastLesson = c => (c ? c.lessons : [...A.lessons.values()]).filter(l => (recOf(l) || {}).v).sort((a, b) => (recOf(b).v || '').localeCompare(recOf(a).v || ''))[0] || null;

  // Where "Continue" leads: the last lesson opened, or the next unfinished one if it is complete.
  function resumeLesson(c) {
    const last = lastLesson(c);
    if (!last) return c ? c.lessons[0] : null;
    if (!isDone(last)) return last;
    const co = courseOf(last.course);
    return co.lessons.slice(last.n + 1).find(l => !isDone(l)) || co.lessons.find(l => !isDone(l)) || (c ? co.lessons[0] : null);
  }
  const mins = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ''}`;
  const bar = (pct, name) => `<div class="ac-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(name)}"><i style="width:${pct}%"></i></div>`;

  // ── state and navigation ─────────────────────────────────────────
  const S = { view: 'home', id: null, tab: 'all', q: '', gq: '', review: null, tok: 0, top: {} };
  const root = () => document.getElementById('academyRoot');
  const main = () => document.querySelector('.main');

  function savePos() {
    const m = main(), page = document.getElementById('page-academy');
    if (!m || !page || !page.classList.contains('active')) return;
    S.top[`${S.view}:${S.id || ''}`] = m.scrollTop;
    if (S.view === 'lesson') { P.pos[S.id] = Math.round(m.scrollTop); writeCache(); }
  }

  async function go(view, id, opts = {}) {
    savePos();
    const tok = ++S.tok;
    S.view = view; S.id = id || null;
    closeOutline();
    const l = view === 'lesson' ? A.lessons.get(id) : null, need = l ? l.course : view === 'review' ? id.split(':')[1] : null;
    if ((view === 'lesson' && !l) || (view === 'course' && !courseOf(id))) return go('home');
    if (need && !A.content[need]) {
      root().innerHTML = '<div class="ac-loading" role="status">Loading lesson...</div>';
      try { await loadCourse(need); }
      catch (err) {
        console.warn('[Academy]', err);
        if (tok === S.tok) root().innerHTML = `<div class="ac-empty"><h2>This lesson could not be loaded.</h2><p>Check your connection and try again.</p><button class="btn-primary" type="button" data-go="${view}" data-id="${esc(id)}">Try again</button></div>`;
        return;
      }
      if (tok !== S.tok) return;
    }
    if (l) setLesson(l, { v: new Date().toISOString() });
    if (view === 'review') startReview(id);
    render();
    const m = main();
    if (m) m.scrollTop = opts.top != null ? opts.top : 0;
    if (opts.focus !== false) { const h = root().querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    if (view === 'course') loadCourse(id).catch(() => {});
  }

  function render() {
    const r = root();
    if (!r) return;
    r.innerHTML = S.view === 'course' ? viewCourse(courseOf(S.id)) : S.view === 'lesson' ? viewLesson(A.lessons.get(S.id)) : S.view === 'review' ? viewReview() : S.view === 'glossary' ? viewGlossary() : viewHome();
    r.dataset.view = S.view;
    A.hydrate(r);
    if (S.view === 'lesson') watchHeadings(r);
  }

  // ── library ──────────────────────────────────────────────────────
  const TABS = [['all', 'All courses'], ['Beginner', 'Beginner'], ['Intermediate', 'Intermediate'], ['Advanced', 'Advanced'], ['progress', 'In progress'], ['done', 'Completed'], ['saved', 'Saved lessons']];
  const LEVEL_COPY = { Beginner: 'Start here. No experience needed.', Intermediate: 'You know the basics and want to trade a plan.', Advanced: 'Assumes you are comfortable with charts, options and risk.' };

  const searchBox = () => `<div class="ac-search"><span>${I.search}</span><input type="search" id="acSearch" placeholder="Search lessons and terms" aria-label="Search Academy" autocomplete="off" value="${esc(S.q)}"/></div>`;

  function courseCard(c) {
    const s = courseState(c);
    return `<button type="button" class="ac-card${s.full ? ' is-done' : ''}" data-go="course" data-id="${c.id}">
      <span class="ac-card-art">${c.art}</span>
      <span class="ac-card-body">
        <span class="ac-card-top"><span class="ac-level is-${c.level.toLowerCase()}">${c.level}</span>${s.full ? `<span class="ac-done">${I.check}Completed</span>` : ''}</span>
        <span class="ac-card-title">${esc(c.title)}</span>
        <span class="ac-card-desc">${esc(c.desc)}</span>
        <span class="ac-card-meta">${c.lessons.length} lessons<i></i>${mins(c.min)}</span>
        <span class="ac-card-prog">${bar(s.pct, `${c.title} progress`)}<span>${s.started || s.done ? `${s.done} of ${s.total}` : 'Not started'}</span></span>
      </span></button>`;
  }

  const lessonRow = (l, extra) => `<button type="button" class="ac-row" data-go="lesson" data-id="${l.id}"><span class="ac-tick${isDone(l) ? ' is-on' : ''}">${isDone(l) ? I.check : ''}</span><span class="ac-row-text"><b>${esc(l.title)}</b><small>${esc(extra || l.sum)}</small></span><span class="ac-row-min">${l.min} min</span></button>`;

  function continuePanel() {
    const l = resumeLesson(), all = stat([...A.lessons.values()]);
    if (!all.done && !l) {
      const first = A.courses[0].lessons[0];
      return `<section class="ac-continue is-new"><span class="ac-continue-art">${A.courses[0].art}</span><div class="ac-continue-text"><span class="ac-kicker">New to trading?</span><h2>Start with ${esc(A.courses[0].title)}</h2><p>${A.courses[0].lessons.length} short lessons that take you from how a market works to a complete trade plan. Already trading? Jump to any course below.</p><button type="button" class="btn-primary" data-go="lesson" data-id="${first.id}">Start the first lesson</button></div></section>`;
    }
    if (!l) return `<section class="ac-continue"><div class="ac-continue-text"><span class="ac-kicker">Curriculum complete</span><h2>You have finished every lesson.</h2><p>Every lesson and review stays open. Reviews reshuffle each time, which makes them a good refresher.</p></div></section>`;
    const c = courseOf(l.course), s = courseState(c);
    return `<section class="ac-continue"><span class="ac-continue-art">${c.art}</span><div class="ac-continue-text"><span class="ac-kicker">Continue learning</span><h2>${esc(l.title)}</h2><p>${esc(c.title)} · Lesson ${l.n + 1} of ${c.lessons.length} · ${l.min} min</p>${bar(s.pct, `${c.title} progress`)}<div class="ac-actions"><button type="button" class="btn-primary" data-go="lesson" data-id="${l.id}" data-resume="1">Continue lesson</button><button type="button" class="btn-secondary" data-go="course" data-id="${c.id}">View course</button></div></div></section>`;
  }

  function overallPanel() {
    const all = [...A.lessons.values()], s = stat(all), left = all.filter(l => !isDone(l)).reduce((t, l) => t + l.min, 0);
    const r = 34, c = 2 * Math.PI * r, saved = all.filter(isSaved).length, done = A.courses.filter(x => courseState(x).full).length;
    return `<section class="ac-overall" aria-label="Overall progress"><svg class="ac-ring" viewBox="0 0 84 84" role="img" aria-label="${s.pct}% of Academy complete"><circle cx="42" cy="42" r="${r}"/>${s.done ? `<circle cx="42" cy="42" r="${r}" stroke-dasharray="${(c * s.done / s.total).toFixed(1)} ${c.toFixed(1)}"/>` : ''}<text x="42" y="47" text-anchor="middle">${s.pct}%</text></svg><dl><div><dt>Lessons</dt><dd>${s.done} of ${s.total}</dd></div><div><dt>Courses</dt><dd>${done} of ${A.courses.length}</dd></div><div><dt>Saved</dt><dd>${saved}</dd></div><div><dt>Time left</dt><dd>${left ? mins(left) : 'Done'}</dd></div></dl></section>`;
  }

  function homeBody() {
    if (S.q.trim()) return searchResults(S.q);
    const by = f => `<div class="ac-grid">${A.courses.filter(f).map(courseCard).join('')}</div>`;
    const none = (h, p) => `<div class="ac-empty"><h2>${h}</h2><p>${p}</p></div>`;
    if (S.tab === 'saved') { const l = [...A.lessons.values()].filter(isSaved); return l.length ? `<div class="ac-list">${l.map(x => lessonRow(x, courseOf(x.course).title)).join('')}</div>` : none('No saved lessons yet.', 'Use the bookmark at the top of any lesson to keep it here.'); }
    if (S.tab === 'progress') { const f = c => { const s = courseState(c); return s.started && !s.full; }; return A.courses.some(f) ? by(f) : none('Nothing in progress.', 'Open any lesson and its course will appear here.'); }
    if (S.tab === 'done') { const f = c => courseState(c).full; return A.courses.some(f) ? by(f) : none('No completed courses yet.', 'A course moves here once every lesson in it is marked complete.'); }
    return LEVELS.filter(v => S.tab === 'all' || S.tab === v).map(v => `<section class="ac-section"><div class="section-heading"><h2>${v}</h2><span>${LEVEL_COPY[v]}</span></div>${by(c => c.level === v)}</section>`).join('');
  }

  function viewHome() {
    return `<div class="page-header"><div class="page-heading"><h1>Academy</h1><p>Learn how markets, contracts and risk actually work, at your own pace.</p></div><div class="page-header-actions">${searchBox()}</div></div>
      <div class="ac-sync" data-sync${syncText() ? '' : ' hidden'}>${syncText()}</div>
      <div class="ac-top" ${S.q.trim() ? 'hidden' : ''}>${continuePanel()}${overallPanel()}</div>
      <div class="ac-tabs-wrap" ${S.q.trim() ? 'hidden' : ''}><div class="pf-tabs ac-tabs" role="tablist" aria-label="Course filter">${TABS.map(t => `<button type="button" role="tab" aria-selected="${S.tab === t[0]}" data-tab="${t[0]}">${t[1]}</button>`).join('')}<button type="button" role="tab" aria-selected="false" data-go="glossary">Glossary</button></div></div>
      <div id="acHomeBody">${homeBody()}</div>
      <p class="ac-disclaimer">Academy is for education only. It is not financial, investment, legal or tax advice, and it does not recommend any trade. Charts, prices and accounts in lessons are illustrative unless a lesson says otherwise. Trading futures and options involves substantial risk of loss, and most active retail traders lose money. Rules, fees and contract terms change, so check the linked official source before relying on them.</p>`;
  }

  // Every word must match somewhere. Titles count most, then keywords, then summaries.
  function searchResults(q) {
    const words = q.toLowerCase().split(/[^a-z0-9%&]+/).filter(Boolean);
    if (!words.length) return '';
    const score = fields => { let s = 0; for (const w of words) { let hit = 0; fields.forEach(([t, k]) => { const x = t.toLowerCase(); if (new RegExp(`(^|[^a-z0-9])${w.replace(/[%&]/g, '\\$&')}`).test(x)) hit = Math.max(hit, k); else if (w.length > 3 && x.includes(w)) hit = Math.max(hit, k / 2); }); if (!hit) return 0; s += hit; } return s; };
    const rank = (list, f) => list.map(x => [score(f(x)), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    const cs = rank(A.courses, c => [[c.title, 8], [c.desc, 2]]).slice(0, 6), ls = rank([...A.lessons.values()], l => [[l.title, 8], [l.kw, 5], [l.sum, 3], [courseOf(l.course).title, 1]]), gs = rank(A.glossary, g => [[g[0], 8], [g[1], 1]]).slice(0, 6);
    if (!cs.length && !ls.length && !gs.length) return `<div class="ac-empty"><h2>No results for "${esc(q)}"</h2><p>Try a shorter word or an abbreviation, such as FVG, GEX or 0DTE.</p></div>`;
    const sec = (t, n, h) => n ? `<section class="ac-section"><div class="section-heading"><h2>${t}</h2><span>${n} result${n === 1 ? '' : 's'}</span></div>${h}</section>` : '';
    return sec('Lessons', ls.length, `<div class="ac-list">${ls.slice(0, 24).map(l => lessonRow(l, `${courseOf(l.course).title} · ${l.sum}`)).join('')}</div>`) + sec('Terms', gs.length, `<dl class="ac-gloss">${gs.map(glossRow).join('')}</dl>`) + sec('Courses', cs.length, `<div class="ac-grid">${cs.map(courseCard).join('')}</div>`);
  }

  // ── glossary ─────────────────────────────────────────────────────
  const glossRow = g => `<div><dt>${esc(g[0])}</dt><dd>${esc(g[1])} ${A.lessons.has(g[2]) ? `<button type="button" class="ac-link" data-go="lesson" data-id="${g[2]}">Read the lesson</button>` : ''}</dd></div>`;
  function glossBody() {
    const q = S.gq.trim().toLowerCase(), list = A.glossary.filter(g => !q || g[0].toLowerCase().includes(q) || g[1].toLowerCase().includes(q)).sort((a, b) => a[0].localeCompare(b[0], 'en', { sensitivity: 'base', numeric: true }));
    return list.length ? `<dl class="ac-gloss">${list.map(glossRow).join('')}</dl>` : `<div class="ac-empty"><h2>No matching term.</h2><p>Try another spelling or search all of Academy instead.</p></div>`;
  }
  const viewGlossary = () => `${crumbs([['Academy', 'home']], 'Glossary')}<div class="page-header"><div class="page-heading"><h1>Glossary</h1><p>${A.glossary.length} terms in plain language, each linked to the lesson that explains it.</p></div><div class="page-header-actions"><div class="ac-search"><span>${I.search}</span><input type="search" id="acGloss" placeholder="Filter terms" aria-label="Filter terms" autocomplete="off" value="${esc(S.gq)}"/></div></div></div><div id="acGlossBody">${glossBody()}</div>`;

  // ── course page ──────────────────────────────────────────────────
  const crumbs = (items, here) => `<nav class="ac-crumbs" aria-label="Breadcrumb">${items.map(i => `<button type="button" data-go="${i[1]}"${i[2] ? ` data-id="${i[2]}"` : ''}>${esc(i[0])}</button>${I.chev}`).join('')}<span aria-current="page">${esc(here)}</span></nav>`;
  const reviewId = (c, ch) => `review:${c}:${ch}`;
  const reviewRow = (c, chId, title, sub) => { const id = reviewId(c.id, chId), r = P.q[id]; return `<button type="button" class="ac-row is-review" data-go="review" data-id="${id}"><span class="ac-tick is-quiz">${I.quiz}</span><span class="ac-row-text"><b>${esc(title)}</b><small>${r ? `Best score ${r.best}% · ${r.n} attempt${r.n === 1 ? '' : 's'}` : esc(sub)}</small></span><span class="ac-row-min">${r ? 'Retake' : 'Start'}</span></button>`; };

  function viewCourse(c) {
    const s = courseState(c), l = resumeLesson(c);
    return `${crumbs([['Academy', 'home']], c.title)}
      <header class="ac-hero"><div class="ac-hero-text"><div class="ac-card-top"><span class="ac-level is-${c.level.toLowerCase()}">${c.level}</span>${s.full ? `<span class="ac-done">${I.check}Completed</span>` : ''}</div><h1>${esc(c.title)}</h1><p>${esc(c.long || c.desc)}</p><div class="ac-card-meta">${c.lessons.length} lessons<i></i>${mins(c.min)}<i></i>${c.chapters.length} chapters</div>
        <div class="ac-hero-prog">${bar(s.pct, 'Course progress')}<span>${s.done} of ${s.total} complete</span></div>
        <div class="ac-actions"><button type="button" class="btn-primary" data-go="lesson" data-id="${l.id}"${s.started ? ' data-resume="1"' : ''}>${s.full ? 'Review from the start' : s.started ? 'Continue course' : 'Start course'}</button></div></div><div class="ac-hero-art">${c.art}</div></header>
      <div class="ac-sync" data-sync${syncText() ? '' : ' hidden'}>${syncText()}</div>
      ${c.notice ? `<div class="ac-notice">${A.inline(c.notice)}</div>` : ''}
      <div class="ac-course"><div class="ac-chapters">${c.chapters.map((ch, i) => { const cs = stat(ch.lessons); return `<section class="ac-chapter"><header><h2><span>Chapter ${i + 1}</span>${esc(ch.title)}</h2><span class="ac-chapter-count">${cs.done} of ${cs.total}</span></header><div class="ac-list">${ch.lessons.map(x => lessonRow(x)).join('')}${reviewRow(c, ch.id, 'Chapter review', 'Every question from this chapter, shuffled')}</div></section>`; }).join('')}
        <section class="ac-chapter"><header><h2><span>Finish</span>Course review</h2></header><div class="ac-list">${reviewRow(c, 'all', 'Final review', 'Twelve questions drawn from the whole course')}</div></section></div>
        <aside class="ac-side"><div class="ac-side-card"><h2>What you will learn</h2><ul>${c.learn.map(x => `<li>${I.check}<span>${esc(x)}</span></li>`).join('')}</ul></div>${c.next ? `<div class="ac-side-card"><h2>Where to go next</h2>${c.next.map(id => { const n = courseOf(id); return n ? `<button type="button" class="ac-side-link" data-go="course" data-id="${id}">${esc(n.title)}${I.chev}</button>` : ''; }).join('')}</div>` : ''}</aside></div>
      <p class="ac-disclaimer">Education only, not financial advice. Charts and prices are illustrative.</p>`;
  }

  // ── lesson page ──────────────────────────────────────────────────
  function outline(c, l) {
    return c.chapters.map((ch, i) => { const s = stat(ch.lessons); return `<details${ch.id === l.chapter ? ' open' : ''}><summary><span>${i + 1}. ${esc(ch.title)}</span><em>${s.done}/${s.total}</em></summary>${ch.lessons.map(x => `<button type="button" class="ac-o${x.id === l.id ? ' is-here' : ''}" data-go="lesson" data-id="${x.id}"${x.id === l.id ? ' aria-current="page"' : ''}><span class="ac-tick is-sm${isDone(x) ? ' is-on' : ''}">${isDone(x) ? I.check : ''}</span><span>${esc(x.title)}</span></button>`).join('')}</details>`; }).join('');
  }

  const slug = t => 'ac-h-' + t.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  function sourceList(keys) {
    const items = keys.map(k => A.sources[k]).filter(Boolean);
    return items.length ? `<section class="ac-sources"><h2>Sources and further reading</h2><ul>${items.map(s => `<li>${s[2] ? `<a href="${esc(s[2])}" target="_blank" rel="noopener noreferrer">${esc(s[1])}${I.out}</a>` : `<span>${esc(s[1])}</span>`}<small>${esc(s[0])}</small></li>`).join('')}</ul></section>` : '';
  }

  function viewLesson(l) {
    const c = courseOf(l.course), ch = chapterOf(l), p = parseLesson(l.id);
    if (!p) return `<div class="ac-empty"><h2>This lesson is not available.</h2><button type="button" class="btn-secondary" data-go="course" data-id="${c.id}">Back to course</button></div>`;
    const prev = c.lessons[l.n - 1], next = c.lessons[l.n + 1], k = KINDS[l.kind], inCh = ch.lessons.indexOf(l), lastInCh = inCh === ch.lessons.length - 1;
    const heads = [];
    const body = blocks(p.body).replace(/<h2>(.*?)<\/h2>/g, (m, t) => { const id = slug(t); heads.push([id, t.replace(/<[^>]+>/g, '')]); return `<h2 id="${id}">${t}</h2>`; });
    const list = (cls, title, rows) => rows.length ? `<section class="ac-points is-${cls}"><h2 id="${slug(title)}">${title}</h2>${blocks(rows)}</section>` : '';
    if (p.mistakes.length) heads.push([slug('Common mistakes'), 'Common mistakes']);
    if (p.takeaways.length) heads.push([slug('Key takeaways'), 'Key takeaways']);
    if (p.quiz.length) heads.push(['ac-h-check', 'Knowledge check']);
    return `<div class="ac-lesson">
      <aside class="ac-outline" aria-label="Course outline"><button type="button" class="ac-outline-top" data-go="course" data-id="${c.id}">${I.prev}<span>${esc(c.title)}</span></button>${bar(courseState(c).pct, 'Course progress')}<div class="ac-outline-list">${outline(c, l)}</div></aside>
      <article class="ac-article">
        <div class="ac-article-bar">${crumbs([['Academy', 'home'], [c.title, 'course', c.id]], ch.title)}<div class="ac-article-tools"><button type="button" class="btn-secondary ac-outline-btn" data-act="outline">${I.list}Lessons</button><button type="button" class="ac-save${isSaved(l) ? ' is-on' : ''}" data-act="save" aria-pressed="${isSaved(l)}">${I.mark}<span>${isSaved(l) ? 'Saved' : 'Save'}</span></button></div></div>
        <header class="ac-lesson-head"><h1>${esc(l.title)}</h1><div class="ac-lesson-meta"><span>Lesson ${l.n + 1} of ${c.lessons.length}</span><span>${I.clock}${l.min} min</span><span class="ac-kind is-${l.kind}" title="${esc(k[1])}">${k[0]}</span>${isDone(l) ? `<span class="ac-done">${I.check}Completed</span>` : ''}</div>${p.goal ? `<p class="ac-goal"><b>You will learn</b>${A.inline(p.goal)}</p>` : ''}</header>
        <div class="ac-body">${body}${list('mistakes', 'Common mistakes', p.mistakes)}${list('takeaways', 'Key takeaways', p.takeaways)}</div>
        ${p.quiz.length ? `<section class="ac-check"><h2 id="ac-h-check">Knowledge check</h2>${p.quiz.map((q, i) => quizItem(q, i)).join('')}</section>` : ''}
        <p class="ac-kindnote"><b>${k[0]}.</b> ${k[1]}</p>
        ${sourceList(p.src)}
        <footer class="ac-foot"><button type="button" class="ac-complete${isDone(l) ? ' is-on' : ''}" data-act="complete" aria-pressed="${isDone(l)}">${I.check}<span>${isDone(l) ? 'Completed' : 'Mark as complete'}</span></button>
          ${lastInCh ? `<div class="ac-foot-review">${reviewRow(c, ch.id, `Review: ${ch.title}`, 'End of chapter. Every question so far, shuffled')}</div>` : ''}
          <nav class="ac-foot-nav" aria-label="Lesson navigation">${prev ? `<button type="button" data-go="lesson" data-id="${prev.id}">${I.prev}<span><small>Previous lesson</small><b>${esc(prev.title)}</b></span></button>` : '<span></span>'}${next ? `<button type="button" class="is-next" data-go="lesson" data-id="${next.id}"><span><small>Next lesson</small><b>${esc(next.title)}</b></span>${I.next}</button>` : `<button type="button" class="is-next" data-go="course" data-id="${c.id}"><span><small>Last lesson</small><b>Back to the course</b></span>${I.next}</button>`}</nav></footer>
      </article>
      <aside class="ac-rail" aria-label="On this page"><div class="ac-rail-in"><h2>On this page</h2>${heads.map(h => `<button type="button" data-jump="${h[0]}">${h[1]}</button>`).join('')}</div></aside>
    </div>`;
  }

  let headWatch = null;
  function watchHeadings(r) {
    if (headWatch) headWatch.disconnect();
    const links = [...r.querySelectorAll('.ac-rail [data-jump]')];
    if (!links.length || !window.IntersectionObserver) return;
    headWatch = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(b => b.classList.toggle('is-here', b.dataset.jump === e.target.id)); }), { root: main(), rootMargin: '0px 0px -72% 0px' });
    links.forEach(b => { const h = document.getElementById(b.dataset.jump); if (h) headWatch.observe(h); });
  }

  // Phones and narrow windows: the outline opens in the app's standard modal.
  function openOutline() {
    const l = A.lessons.get(S.id);
    let m = document.getElementById('acOutlineModal');
    if (!m) { m = document.createElement('div'); m.id = 'acOutlineModal'; m.className = 'modal'; document.body.append(m); m.addEventListener('click', e => { if (e.target === m || e.target.closest('.modal-close')) closeOutline(); else onClick(e); }); }
    m.innerHTML = `<div class="modal-box ac-outline-box" role="dialog" aria-modal="true" aria-labelledby="acOutlineTitle"><div class="modal-header"><div class="modal-title" id="acOutlineTitle">${esc(courseOf(l.course).title)}</div><button class="modal-close" type="button" aria-label="Close">×</button></div>${outline(courseOf(l.course), l)}</div>`;
    m.classList.add('active');
    m.querySelector('.modal-close').focus();
    const here = m.querySelector('.is-here');
    if (here) here.scrollIntoView({ block: 'center' });
  }
  function closeOutline() { const m = document.getElementById('acOutlineModal'); if (m && m.classList.contains('active')) { m.classList.remove('active'); const b = root().querySelector('[data-act="outline"]'); if (b) b.focus({ preventScroll: true }); } }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOutline(); });

  // ── quizzes ──────────────────────────────────────────────────────
  // Answers are shuffled the same way each time for a given seed, so the correct one has no fixed position.
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  function shuffle(list, seed) { const a = [...list]; let h = hash(seed) || 1; for (let i = a.length - 1; i > 0; i--) { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function quizItem(q, i, seed = '') {
    const opts = shuffle(q.o.map((o, k) => [o, k]), q.id + seed);
    return `<fieldset class="ac-q" data-q="${esc(q.id)}"><legend><span>${i + 1}</span>${A.inline(q.q)}</legend><div class="ac-opts">${opts.map(([o, k]) => `<button type="button" class="ac-opt" data-k="${k}">${A.inline(o.t)}</button>`).join('')}</div><div class="ac-why" role="status" aria-live="polite"></div></fieldset>`;
  }

  const findQ = id => { const [lid, i] = id.split(':'); const p = parseLesson(lid); return p && p.quiz[i]; };

  function answer(btn) {
    const box = btn.closest('.ac-q'), q = findQ(box.dataset.q), pick = q.o[btn.dataset.k];
    if (box.dataset.done) return;
    const inReview = S.view === 'review';
    box.querySelectorAll('.ac-opt').forEach(b => { const o = q.o[b.dataset.k]; if (b === btn) b.classList.add(o.ok ? 'is-ok' : 'is-no'); else if (pick.ok || inReview) { if (o.ok) b.classList.add('is-ok'); } });
    const right = q.o.find(o => o.ok);
    box.querySelector('.ac-why').innerHTML = pick.ok ? `<b class="is-ok">Correct.</b> ${A.inline(q.why)}` : `<b class="is-no">Not quite.</b> ${A.inline(pick.why || '')} ${inReview ? `The answer is <strong>${A.inline(right.t)}</strong>. ${A.inline(q.why)} <button type="button" class="ac-link" data-go="lesson" data-id="${q.lesson}">Reread the lesson</button>` : 'Try another answer.'}`;
    if (pick.ok || inReview) { box.dataset.done = '1'; box.querySelectorAll('.ac-opt').forEach(b => { b.disabled = true; }); }
    if (inReview) { const R = S.review; R.answered++; if (pick.ok) R.score++; if (R.answered === R.qs.length) finishReview(); else { const c = root().querySelector('[data-count]'); if (c) c.textContent = `${R.answered} of ${R.qs.length} answered`; } }
  }

  function startReview(id) {
    const [, cid, chId] = id.split(':'), c = courseOf(cid), ls = chId === 'all' ? c.lessons : c.chapters.find(x => x.id === chId).lessons;
    const seed = String(Date.now());
    let qs = shuffle(ls.flatMap(l => (parseLesson(l.id) || { quiz: [] }).quiz), seed);
    if (chId === 'all') qs = qs.slice(0, 12);
    S.review = { id, c, chId, qs, seed, score: 0, answered: 0, title: chId === 'all' ? 'Final review' : c.chapters.find(x => x.id === chId).title };
  }
  function viewReview() {
    const R = S.review, best = P.q[R.id];
    return `${crumbs([['Academy', 'home'], [R.c.title, 'course', R.c.id]], 'Review')}<div class="ac-review"><header class="ac-lesson-head"><h1>${R.chId === 'all' ? `${esc(R.c.title)}: final review` : `Review: ${esc(R.title)}`}</h1><div class="ac-lesson-meta"><span data-count>0 of ${R.qs.length} answered</span>${best ? `<span>Best score ${best.best}%</span>` : ''}</div><p class="ac-goal">Answer from memory. You get one try per question, and the reasoning appears right after each answer.</p></header><section class="ac-check">${R.qs.map((q, i) => quizItem(q, i, R.seed)).join('')}</section><div class="ac-result" role="status" aria-live="polite"></div></div>`;
  }
  function finishReview() {
    const R = S.review, n = R.qs.length, pct = Math.round(R.score / n * 100);
    setQuiz(R.id, R.score, n);
    const box = root().querySelector('.ac-result'), i = R.c.chapters.findIndex(x => x.id === R.chId), nextCh = R.c.chapters[i + 1], next = R.chId !== 'all' && nextCh ? nextCh.lessons[0] : null;
    const c = root().querySelector('[data-count]');
    if (c) c.textContent = `${n} of ${n} answered`;
    box.innerHTML = `<h2>${R.score} of ${n} correct</h2>${bar(pct, 'Score')}<p>${pct >= 80 ? 'You have a solid hold on this material.' : pct >= 50 ? 'Good base. Reread the lessons behind the questions you missed, then try again.' : 'Worth another pass. Each missed question above links back to its lesson.'}</p><div class="ac-actions">${next ? `<button type="button" class="btn-primary" data-go="lesson" data-id="${next.id}">Next chapter: ${esc(nextCh.title)}</button>` : `<button type="button" class="btn-primary" data-go="course" data-id="${R.c.id}">Back to the course</button>`}<button type="button" class="btn-secondary" data-go="review" data-id="${R.id}">Try again</button></div>`;
    box.scrollIntoView({ block: 'nearest' });
  }

  // ── events (one listener for the whole page) ─────────────────────
  function toggleComplete() {
    const l = A.lessons.get(S.id), on = !isDone(l), c = courseOf(l.course);
    setLesson(l, { c: on ? new Date().toISOString() : null });
    const m = main(), top = m ? m.scrollTop : 0, quiz = keepQuiz();
    render();
    quiz();
    if (m) m.scrollTop = top;
    const b = root().querySelector('[data-act="complete"]');
    if (b) b.focus({ preventScroll: true });
    if (on && courseState(c).full && typeof showTpToast === 'function') showTpToast(`Course complete: ${c.title}`, { label: 'Final review', run: () => goPageThen(() => go('review', reviewId(c.id, 'all'))) });
  }
  const goPageThen = f => Promise.resolve(document.getElementById('page-academy').classList.contains('active') ? null : goPage('academy')).then(f);

  // Knowledge-check answers stay on screen when the lesson redraws.
  function keepQuiz() { const old = [...root().querySelectorAll('.ac-q')]; return () => { const now = root().querySelectorAll('.ac-q'); old.forEach((el, i) => { if (now[i]) now[i].replaceWith(el); }); }; }

  function onClick(e) {
    const t = e.target.closest('[data-go],[data-tab],[data-tool],[data-act],[data-jump],.ac-opt');
    if (!t) return;
    if (t.dataset.go) { const v = t.dataset.go, id = t.dataset.id; if (v === 'home') S.q = ''; return void go(v, id, t.dataset.resume ? { top: P.pos[id] || 0 } : v === 'home' ? { top: S.top['home:'] || 0 } : {}); }
    if (t.dataset.tab) { S.tab = t.dataset.tab; root().querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b === t))); document.getElementById('acHomeBody').innerHTML = homeBody(); return; }
    if (t.dataset.tool) { savePos(); return void TOOLS[t.dataset.tool][2](); }
    if (t.dataset.jump) { const h = document.getElementById(t.dataset.jump); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('ac-opt')) return answer(t);
    if (t.dataset.act === 'outline') return openOutline();
    if (t.dataset.act === 'complete') return toggleComplete();
    if (t.dataset.act === 'save') { const l = A.lessons.get(S.id), on = !isSaved(l); setLesson(l, { b: on }); t.classList.toggle('is-on', on); t.setAttribute('aria-pressed', String(on)); t.querySelector('span').textContent = on ? 'Saved' : 'Save'; }
  }
  function onInput(e) {
    if (e.target.id === 'acGloss') { S.gq = e.target.value; document.getElementById('acGlossBody').innerHTML = glossBody(); }
    if (e.target.id === 'acSearch') { S.q = e.target.value; const on = !!S.q.trim(); root().querySelectorAll('.ac-top,.ac-tabs-wrap').forEach(x => { x.hidden = on; }); document.getElementById('acHomeBody').innerHTML = homeBody(); }
  }

  // ── entry point: called by showPage('academy') on every visit ────
  let ready = null, bound = false;
  A.open = async () => {
    await (ready || (ready = Promise.all(['visuals.js', 'widgets.js', 'catalog.js'].map(loadScript)).catch(err => { ready = null; throw err; })));
    const r = root(), first = !bound;
    if (!bound) { r.addEventListener('click', onClick); r.addEventListener('input', onInput); bound = true; }
    if (P.uid !== uidOf() || first) readCache();
    if (first) render();
    else { const m = main(); if (m) m.scrollTop = S.top[`${S.view}:${S.id || ''}`] || 0; }
    if (typeof ensureSubscriptionLoaded === 'function') ensureSubscriptionLoaded().catch(() => {});
    // First visit, or back after a while: pick up progress made on another device.
    if (Date.now() - P.pulled > 120000) pull().then(() => { if (S.view === 'home' || S.view === 'course') { const q = document.activeElement && document.activeElement.id; const m = main(), top = m ? m.scrollTop : 0; render(); if (m) m.scrollTop = top; if (q === 'acSearch') { const i = document.getElementById(q); i.focus(); i.setSelectionRange(i.value.length, i.value.length); } } });
  };
  A.leave = savePos;
  A.signOut = () => { signedOut = true; clearTimeout(flushTimer); };

  // ── curriculum check: run  TPAcademy.check()  in the browser console ─
  A.check = async () => {
    const bad = [], seen = new Set();
    for (const c of A.courses) {
      try { await loadCourse(c.id); } catch (err) { bad.push(`${c.id}: course file did not load`); continue; }
      Object.keys(A.content[c.id]).forEach(id => { if (!c.lessons.some(l => l.id === id)) bad.push(`${id}: written but not listed in catalog.js`); });
      c.lessons.forEach(l => {
        if (seen.has(l.id)) bad.push(`${l.id}: lesson ID used twice`);
        seen.add(l.id);
        const text = A.content[c.id][l.id], p = parseLesson(l.id);
        if (!p) return bad.push(`${l.id}: listed but not written`);
        if (!KINDS[l.kind]) bad.push(`${l.id}: unknown kind "${l.kind}"`);
        if (!p.goal) bad.push(`${l.id}: no GOAL`);
        if (!p.takeaways.length) bad.push(`${l.id}: no takeaways`);
        if (!p.src.length) bad.push(`${l.id}: no sources`);
        p.src.forEach(s => { if (!A.sources[s]) bad.push(`${l.id}: unknown source "${s}"`); });
        (text.match(/@visual (\S+)/g) || []).forEach(v => { if (!A._figures[v.slice(8)]) bad.push(`${l.id}: missing visual "${v.slice(8)}"`); });
        (text.match(/@tool (\w+)/g) || []).forEach(v => { if (!TOOLS[v.slice(6)]) bad.push(`${l.id}: unknown tool "${v.slice(6)}"`); });
        (text.match(/\[\[([a-z0-9-]+)/g) || []).forEach(v => { if (!A.lessons.has(v.slice(2))) bad.push(`${l.id}: link to unknown lesson "${v.slice(2)}"`); });
        if ((text.match(/^@box /gm) || []).length !== (text.match(/^@end\s*$/gm) || []).length) bad.push(`${l.id}: a @box has no @end`);
        p.quiz.forEach((q, i) => { if (q.o.filter(o => o.ok).length !== 1 || q.o.length < 3 || !q.why || q.o.some(o => !o.ok && !o.why)) bad.push(`${l.id}: question ${i + 1} needs one correct answer, two wrong answers with reasons, and an explanation`); });
      });
    }
    A.glossary.forEach(g => { if (!A.lessons.has(g[2])) bad.push(`glossary "${g[0]}": unknown lesson "${g[2]}"`); });
    console.log(bad.length ? `Academy check: ${bad.length} problem(s)\n${bad.join('\n')}` : `Academy check: all ${seen.size} lessons in ${A.courses.length} courses are complete.`);
    return bad;
  };

  // Used by the tests and by any future deep link into a lesson.
  A.go = go; A.state = S; A.progress = P; A.parse = parseLesson; A.flush = flush;
})();
