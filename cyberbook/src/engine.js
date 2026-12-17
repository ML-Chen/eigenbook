// ------------------------------------------------------------------ engine: pages, interactive steps, tooltips, routing
// adjacent citations read in number order: [^b][^a] shows 3,8 not 8,3
const sortRefs = (h) => h.replace(/(?:\[\^[\w-]+\]){2,}/g, (run) => { const ks = run.match(/\[\^[\w-]+\]/g).map((m) => m.slice(2, -1)); ks.forEach(refNum); return ks.sort((a, b) => refNum(a) - refNum(b)).map((k) => `[^${k}]`).join(''); });
// keep citation numbers on one line with the word before them and the punctuation after them ("word¹²;" never wraps apart)
const glueRefs = (h) => h.replace(/([^\s<>]{1,40})?((?:<button class="ref"[^>]*>[^<]*<\/button>(?:<span class="rs">,<\/span>)?)+)([.,;:!?)\u201d\u2019"]*)/g, (m, pre, refs, post) => `<span class="nw">${pre || ''}${refs}${post}</span>`);
const app = document.getElementById('app'), tip = document.getElementById('tip');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem('cyberbook-' + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem('cyberbook-' + k, JSON.stringify(v)); } catch (_) { /* private mode */ } },
};
let DEF = G, SRC = {}, REFN = {}, CUR = null, players = [], observers = [];
const fmtV = (v) => (typeof v === 'number' ? v.toLocaleString('en-US', { maximumFractionDigits: Number.isInteger(v) ? 0 : 2 }) : typeof v === 'boolean' ? (v ? 'on' : 'off') : String(v));
const trackOf = (id) => TRACKS.find((t) => t.id === id) || { title: id };
const order = () => CURRICULUM.filter((c) => LESSONS[c.id]).map((c) => c.id);

// ---- markup: [[key]] [[key|shown]] terms, [[@lesson|shown]] links, `code`, **bold**, [^source] citations, {{chip}}, {value} live values
function refNum(k) { if (!(k in REFN)) REFN[k] = Object.keys(REFN).length + 1; return REFN[k]; }
function rich(s, ctx) {
  let h = esc(s == null ? '' : s);
  h = h.replace(/\{\{([^}]+)\}\}/g, (_, t) => `<span class="chip">${t}</span>`);
  h = h.replace(/\[\[@([\w-]+)(?:\|([^\]]+))?\]\]/g, (_, id, shown) => `<a href="#${id}">${shown || (LESSONS[id] ? esc(LESSONS[id].title) : id)}</a>`);
  // a term that starts a sentence is shown with a capital letter
  h = h.replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g, (_, k, shown, off, all) => {
    const d = DEF[k]; let t = shown || (d ? esc(d[0]) : k);
    if (!shown && /^[a-z]/.test(t) && (/^\s*$/.test(all.slice(0, off)) || /[.!?]\s+$/.test(all.slice(0, off)))) t = t[0].toUpperCase() + t.slice(1);
    return `<span class="t${d ? '' : ' missing'}" data-k="${k}" tabindex="0">${t}</span>`;
  });
  h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
  h = h.replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>');   // 2^{128}
  h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  h = sortRefs(h).replace(/\[\^([\w-]+)\]/g, (_, k) => `<button class="ref" type="button" data-src="${k}" aria-label="source ${refNum(k)}">${refNum(k)}</button>`);
  h = h.replace(/<\/button>(?=<button class="ref")/g, '</button><span class="rs">,</span>');   // [^a][^b] reads 1,2
  h = glueRefs(h);
  if (ctx) h = h.replace(/\{([A-Za-z_]\w*)\}/g, (m, k) => {
    if (!(k in ctx.S)) return m;
    const sc = ctx.scrub[k];
    return `<span class="live${sc ? ' scrub' : ''}" data-live="${k}"${sc ? ` tabindex="0" role="slider" aria-label="${esc(sc.label || k)}" aria-valuemin="${sc.min}" aria-valuemax="${sc.max}"` : ''}>${liveHtml(ctx.fmt(k, ctx.S))}</span>`;
  });
  return h;
}

// a live value that is a sentence may carry markup ([^source], [[term]], **bold**)
const liveHtml = (v) => (/\[\^|\[\[|\*\*|\^\{|`/.test(String(v)) ? rich(String(v)) : esc(v));
// markup inside an HTML picture (already HTML, so nothing is escaped): citations, terms, lesson links, bold, superscripts
function viewMarkup(h) {
  h = String(h);
  h = h.replace(/\[\[@([\w-]+)(?:\|([^\]]+))?\]\]/g, (_, id, shown) => `<a href="#${id}">${shown || (LESSONS[id] ? esc(LESSONS[id].title) : id)}</a>`);
  h = h.replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g, (_, k, shown) => { const d = DEF[k]; return `<span class="t${d ? '' : ' missing'}" data-k="${k}" tabindex="0">${shown || (d ? esc(d[0]) : k)}</span>`; });
  h = h.replace(/\*\*([^*<]+)\*\*/g, '<strong>$1</strong>');
  h = h.replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>');
  h = sortRefs(h).replace(/\[\^([\w-]+)\]/g, (_, k) => `<button class="ref" type="button" data-src="${k}" aria-label="source ${refNum(k)}">${refNum(k)}</button>`);
  return glueRefs(h.replace(/<\/button>(?=<button class="ref")/g, '</button><span class="rs">,</span>'));
}

// ---- top bar
const topbar = () => `<div class="bar"><div class="in"><a class="home" href="#">Cyber<b>book</b></a><span class="sp"></span><a href="#glossary">Glossary</a></div><div class="prog" id="prog"></div></div>`;

// ---- one interactive step
function controlHtml(c, i) {
  if (c.type === 'range') return `<label class="knob"><span class="kl">${rich(c.label || c.k)}</span><input type="range" min="${c.min}" max="${c.max}" step="${c.step || 1}" data-c="${c.k}"><output data-o="${c.k}"></output></label>`;
  if (c.type === 'toggle') return `<button type="button" class="tog" data-c="${c.k}" aria-pressed="false">${rich(c.label || c.k)}</button>`;
  if (c.type === 'choice') return `<div class="choice" role="group">${c.label ? `<span class="kl">${rich(c.label)}</span>` : ''}${c.options.map((o) => { const [v, lab] = Array.isArray(o) ? o : [o, o]; return `<button type="button" data-c="${c.k}" data-v="${esc(JSON.stringify(v))}" aria-pressed="false">${rich(String(lab))}</button>`; }).join('')}</div>`;
  if (c.type === 'text') return `<label class="knob"><span class="kl">${rich(c.label || c.k)}</span><input type="text" data-c="${c.k}" spellcheck="false" autocomplete="off" placeholder="${esc(c.placeholder || '')}"></label>`;
  if (c.type === 'button') return `<button type="button" class="btn" data-preset="${i}">${rich(c.label)}</button>`;
  return '';
}
function stepHtml(it, num) {
  const nf = it.frames ? it.frames.length : 1, hasPic = !!(it.draw || it.view);
  return `<section class="step" id="s${num}" data-step="${num}">
  <div class="st-head"><span class="st-num">${num}</span><p class="st-text"></p></div>
  ${hasPic ? `<figure class="fig">${it.title ? `<p class="ft">${rich(it.title)}</p>` : ''}${it.controls && it.controlsTop ? `<div class="knobs top">${it.controls.map(controlHtml).join('')}</div>` : ''}<div class="pic${it.wide ? ' wide' : ''}"></div><p class="cap" aria-live="polite"></p>
    ${nf > 1 ? `<div class="ctrls"><button type="button" data-a="prev" aria-label="Previous frame">◀</button><button type="button" data-a="play" aria-label="Play">▶</button><button type="button" data-a="next" aria-label="Next frame">▶▶</button><span class="fc"></span><span class="dots">${'<span></span>'.repeat(nf)}</span></div>` : ''}
    ${it.controls && !it.controlsTop ? `<div class="knobs">${it.controls.map(controlHtml).join('')}</div>` : ''}</figure>` : (it.controls ? `<div class="fig"><div class="knobs" style="border:0;margin:0;padding:0">${it.controls.map(controlHtml).join('')}</div><p class="cap" aria-live="polite"></p></div>` : '')}
  ${it.art ? `<div class="art"><div class="ah"><span>${esc(it.art.title || '')}</span><span>${esc(it.art.lang || '')}</span></div><pre${it.art.lang === 'text' || it.art.wrap ? ' class="pw"' : ''}></pre></div>` : ''}
  ${it.note ? `<p class="note">${rich(it.note)}</p>` : ''}
  <div class="st-foot"><button class="mark" type="button" aria-pressed="false">Had to re-read</button></div>
</section>`;
}
// artifact highlighter: logs, JSON, YAML, email headers, queries, hex
const KW = {
  kql: /^(where|project|summarize|extend|by|count|join|let|on|and|or|not|in|has|contains|startswith|sort|order|top|take|distinct|between|ago|bin|dcount|make_set|union|search|render|asc|desc)$/i,
  sql: /^(select|from|where|and|or|not|in|group|by|order|limit|join|on|as|count|distinct|having|insert|into|values|update|set|delete)$/i,
  py: /^(def|for|in|return|import|from|as|if|else|elif|None|True|False|lambda|and|or|not|while|with|class|is|try|except|raise|assert|print)$/,
  yaml: /^(true|false|null)$/, sigma: /^(true|false|null|and|or|not|of|selection|filter|condition)$/,
  sh: /^(sudo|curl|grep|cat|echo|export|cd|ls|nmap|ssh|openssl|whoami|net|powershell|cmd)$/,
};
function artHtml(body, lang, hl) {
  const kw = KW[lang] || null, on = new Set(hl || []);
  const tok = /(#.*$|\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d{4}-\d{2}-\d{2}[T ][\d:.]+Z?\b)|(\b(?:\d{1,3}\.){3}\d{1,3}(?:\/\d+)?\b)|(\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w.-]*)(?=\s*:(?!\/))|([A-Za-z_]\w*)|(\s+)|(.)/g;
  return String(body).split('\n').map((line, i) => {
    let out = '', m; tok.lastIndex = 0;
    const commentOK = !['log', 'email', 'hex', 'text'].includes(lang);
    while ((m = tok.exec(line))) {
      const [all, com, str, ts, ip, num, key, id, ws] = m;
      if (com != null && commentOK && (com[0] === '#' ? !['kql', 'json'].includes(lang) : ['kql', 'js', 'json'].includes(lang))) { out += `<span class="cm">${esc(com)}</span>`; }
      else if (com != null) { tok.lastIndex = m.index + 1; out += esc(all[0]); }
      else if (str != null) out += `<span class="st">${esc(str)}</span>`;
      else if (ts != null) out += `<span class="ts">${esc(ts)}</span>`;
      else if (ip != null) out += `<span class="ip">${esc(ip)}</span>`;
      else if (num != null) out += lang === 'hex' ? `<span class="nu">${esc(num)}</span>` : `<span class="nu">${esc(num)}</span>`;
      else if (key != null && ['yaml', 'sigma', 'email', 'log', 'json', 'text'].includes(lang) && /^\s*$/.test(line.slice(0, m.index).replace(/^[-\s]*/, ''))) out += `<span class="ky">${esc(key)}</span>`;
      else if (key != null || id != null) { const w = key || id; out += kw && kw.test(w) ? `<span class="kw">${esc(w)}</span>` : esc(w); }
      else out += esc(ws || all);
    }
    return `<span class="l${on.has(i) ? ' on' : ''}">${out || ' '}</span>`;
  }).join('');
}

function wireStep(card, it) {
  const ctrl = it.controls || [], nf = it.frames ? it.frames.length : 1;
  const scrub = Object.fromEntries(ctrl.filter((c) => c.type === 'range').map((c) => [c.k, c]));
  const P = { it, card, f: 0, nf, s: { ...(it.state || {}) }, playing: false, timer: 0, userPaused: false, seen: false };
  const S = () => { const s = { ...P.s }; if (it.calc) Object.assign(s, it.calc(s)); return s; };
  const fmt = (k, SS) => { const c = ctrl.find((x) => x.k === k); const v = SS[k]; return c && c.fmt ? c.fmt(v, SS) : fmtV(v); };
  const ctx0 = () => ({ S: S(), scrub, fmt });
  const textEl = card.querySelector('.st-text');
  textEl.innerHTML = rich(it.text || '', ctx0());
  const pic = card.querySelector('.pic'), cap = card.querySelector('.cap'), pre = card.querySelector('.art pre');
  P.render = () => {
    const SS = S();
    if (pic) {
      try {
        if (it.view) pic.innerHTML = `<div class="html">${viewMarkup(it.view(P.f, SS))}</div>`;
        else pic.innerHTML = svg(it.draw(P.f, SS));
      } catch (err) { pic.innerHTML = `<p class="note">Picture failed to draw: ${esc(err.message)}</p>`; console.error('draw', card.id, err); }
    }
    if (cap) {
      const c = it.frames ? it.frames[P.f].cap : typeof it.cap === 'function' ? it.cap(SS) : it.cap;
      cap.innerHTML = c ? rich(c, { S: SS, scrub: {}, fmt }) : '';
    }
    card.querySelectorAll('.st-text .live').forEach((el) => { el.innerHTML = liveHtml(fmt(el.dataset.live, SS)); if (el.classList.contains('scrub')) el.setAttribute('aria-valuenow', SS[el.dataset.live]); });
    if (pre) {
      const body = typeof it.art.body === 'function' ? it.art.body(SS) : it.art.body;
      const hl = it.frames && it.frames[P.f].hl ? it.frames[P.f].hl : typeof it.art.hl === 'function' ? it.art.hl(SS) : it.art.hl;
      pre.innerHTML = artHtml(body, it.art.lang, hl);
    }
    for (const c of ctrl) {
      if (c.type === 'range') { const inp = card.querySelector(`input[data-c="${c.k}"]`); if (+inp.value !== SS[c.k]) inp.value = SS[c.k]; card.querySelector(`output[data-o="${c.k}"]`).textContent = fmt(c.k, SS); }
      else if (c.type === 'toggle') card.querySelector(`.tog[data-c="${c.k}"]`).setAttribute('aria-pressed', String(!!SS[c.k]));
      else if (c.type === 'choice') card.querySelectorAll(`.choice button[data-c="${c.k}"]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === JSON.stringify(SS[c.k]))));
      else if (c.type === 'text') { const inp = card.querySelector(`input[data-c="${c.k}"]`); if (document.activeElement !== inp && inp.value !== SS[c.k]) inp.value = SS[c.k] ?? ''; }
    }
    if (nf > 1) {
      card.querySelector('.fc').textContent = `${P.f + 1} / ${nf}`;
      card.querySelectorAll('.dots span').forEach((d, k) => d.classList.toggle('on', k === P.f));
      const pb = card.querySelector('[data-a="play"]'); pb.textContent = P.playing ? '❚❚' : '▶'; pb.setAttribute('aria-label', P.playing ? 'Pause' : 'Play');
    }
  };
  P.tick = () => {
    clearTimeout(P.timer);
    if (!P.playing) return;
    const fr = it.frames[P.f], last = P.f === nf - 1;
    P.timer = setTimeout(() => { P.f = last ? 0 : P.f + 1; P.render(); P.tick(); }, last ? Math.max(3000, fr.ms || 0) : fr.ms || 2200);
  };
  P.play = () => { if (nf < 2) return; P.playing = true; P.render(); P.tick(); };
  P.pause = () => { P.playing = false; clearTimeout(P.timer); P.render(); };
  const set = (k, v) => { P.s[k] = v; if (P.playing) { P.userPaused = true; P.playing = false; clearTimeout(P.timer); } P.render(); };
  card.addEventListener('input', (e) => {
    const k = e.target.dataset.c; if (!k) return;
    set(k, e.target.type === 'range' ? +e.target.value : e.target.value);
  });
  card.addEventListener('click', (e) => {
    const t = e.target;
    const fa = t.closest('.ctrls button');
    if (fa) {
      const a = fa.dataset.a;
      if (a === 'play') { if (P.playing) { P.userPaused = true; P.pause(); } else { P.userPaused = false; P.play(); } return; }
      P.userPaused = true; P.playing = false; clearTimeout(P.timer);
      P.f = a === 'next' ? (P.f + 1) % nf : (P.f - 1 + nf) % nf; P.render(); return;
    }
    const tg = t.closest('.tog[data-c]'); if (tg) { set(tg.dataset.c, !P.s[tg.dataset.c]); return; }
    const ch = t.closest('.choice button[data-c]'); if (ch) { set(ch.dataset.c, JSON.parse(ch.dataset.v)); return; }
    const pr = t.closest('[data-preset]'); if (pr) { Object.assign(P.s, ctrl[+pr.dataset.preset].set || {}); set('_', Date.now()); return; }
    const st = t.closest('[data-set]'); if (st && card.contains(st)) { set(st.dataset.set, JSON.parse(st.dataset.v)); return; }
    const tgl = t.closest('[data-tog]'); if (tgl && card.contains(tgl)) { set(tgl.dataset.tog, !P.s[tgl.dataset.tog]); return; }
  });
  // draggable numbers in the sentence (Bret Victor's Tangle): drag sideways, or focus and use the arrow keys
  const clamp = (c, v) => { const st = c.step || 1; v = Math.round((v - c.min) / st) * st + c.min; return +Math.min(c.max, Math.max(c.min, v)).toFixed(6); };
  textEl.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.scrub'); if (!el) return;
    const c = scrub[el.dataset.live]; e.preventDefault();
    const x0 = e.clientX, v0 = P.s[c.k], steps = (c.max - c.min) / (c.step || 1), px = Math.max(1.5, Math.min(12, 240 / steps));
    el.classList.add('drag'); el.setPointerCapture(e.pointerId);
    const mv = (ev) => set(c.k, clamp(c, v0 + Math.round((ev.clientX - x0) / px) * (c.step || 1)));
    const up = () => { el.classList.remove('drag'); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
  textEl.addEventListener('keydown', (e) => {
    const el = e.target.closest('.scrub'); if (!el) return;
    const c = scrub[el.dataset.live], d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (d) { e.preventDefault(); set(c.k, clamp(c, P.s[c.k] + d * (c.step || 1))); }
  });
  P.render();
  return P;
}

function qHtml(q, i) {
  const opts = q.choices ? `<div class="qc">${q.choices.map((c, j) => `<button type="button" data-ch="${j}">${rich(c)}</button>`).join('')}</div>` : `<button type="button" class="btn" data-reveal>Show the answer</button>`;
  return `<div class="q" data-q="${i}"><p class="qq">${rich(q.q)}</p>${opts}<div class="qa" hidden></div></div>`;
}

// ---- lesson page
function stopAll() { players.forEach((p) => { p.playing = false; clearTimeout(p.timer); }); players = []; observers.forEach((o) => o.disconnect()); observers = []; hideTip(); }
function renderLesson(L) {
  stopAll();
  CUR = L; DEF = { ...G, ...(L.defs || {}) }; SRC = L.sources || {}; REFN = {};
  const items = [];
  L.build((title, o = {}) => items.push({ ch: title, o }), (o) => items.push({ st: o }), (o) => items.push({ q: o }));
  const t = trackOf(L.track);
  let h = topbar() + `<main class="col"><header class="lh"><p class="tr"><a href="#">Cyberbook</a> · ${esc(t.title)}</p><h1>${esc(L.title)}</h1>${L.summary ? `<p class="sum">${rich(L.summary)}</p>` : ''}</header>`;
  if (L.keyPoints) h += `<section class="keys"><h2>Key points</h2><ol>${L.keyPoints.map((k) => `<li><span>${rich(k)}</span></li>`).join('')}</ol></section>`;
  const chs = items.filter((x) => x.ch);
  if (chs.length > 1) h += `<nav class="chnav scroll">${chs.map((c, i) => `<a href="#${L.id}" data-go="c${i + 1}">${esc(c.ch)}</a>`).join('')}</nav>`;
  let num = 0, chn = 0, qn = 0, divided = false;
  const steps = [], qs = [];
  for (const x of items) {
    if (x.ch) {
      chn++;
      if (x.o.detail && !divided) { divided = true; h += `<p class="detail">Detail from here on. The chapters above cover what matters most.</p>`; }
      h += `<h2 class="ch" id="c${chn}"><span class="n">${chn}</span><span>${esc(x.ch)}</span></h2>`;
    } else if (x.st) { num++; steps.push([num, x.st]); h += stepHtml(x.st, num); }
    else { qs.push(x.q); h += qHtml(x.q, qn++); }
  }
  h += '<div id="end" class="end"></div></main>';
  app.innerHTML = h;
  document.title = `${L.title} · Cyberbook`;
  for (const [n, it] of steps) {
    const card = document.getElementById('s' + n);
    try { players.push(wireStep(card, it)); } catch (err) { card.insertAdjacentHTML('beforeend', `<p class="note">Step failed: ${esc(err.message)}</p>`); console.error('step', n, err); }
  }
  // questions
  app.querySelectorAll('.q').forEach((el) => {
    const q = qs[+el.dataset.q], ans = el.querySelector('.qa');
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ch]'), r = e.target.closest('[data-reveal]');
      if (b) {
        const j = +b.dataset.ch, ok = j === q.a;
        el.querySelectorAll('[data-ch]').forEach((x) => x.classList.remove('right', 'wrong'));
        b.classList.add(ok ? 'right' : 'wrong');
        if (ok || q.showAll) el.querySelector(`[data-ch="${q.a}"]`).classList.add('right');
        ans.hidden = false; ans.innerHTML = (ok ? '<b>Right.</b> ' : '<b>Not this one.</b> ') + rich(ok ? q.why || '' : (q.hints && q.hints[j]) || 'Try another answer.');
      } else if (r) { ans.hidden = false; ans.innerHTML = rich(q.a) + (q.why ? ' ' + rich(q.why) : ''); r.remove(); }
    });
  });
  // the end of the lesson: sources, terms, notes, next lesson
  const used = new Set([...app.querySelectorAll('[data-k]')].map((e) => e.getAttribute('data-k')));
  const srcKeys = [...Object.keys(REFN), ...Object.keys(SRC).filter((k) => !(k in REFN))];
  const ids = order(), at = ids.indexOf(L.id), prev = ids[at - 1], next = ids[at + 1];
  let e = '';
  if (srcKeys.length) e += `<h2>Sources</h2><ol class="srcs">${srcKeys.map((k) => { const s = SRC[k]; if (!s) return `<li class="t missing">missing source ${esc(k)}</li>`; return `<li id="src-${k}">${esc(s.by || '')}${s.d ? ', ' + esc(s.d) : ''}. <a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a>${s.note ? ` <span>${rich(s.note)}</span>` : ''}</li>`; }).join('')}</ol>`;
  const terms = [...used].filter((k) => DEF[k]).sort((a, b) => DEF[a][0].localeCompare(DEF[b][0]));
  if (terms.length) e += `<h2>Terms in this lesson</h2><div class="terms">${terms.map((k) => `<div><b>${esc(DEF[k][0])}</b><span>${rich(DEF[k][2])}</span></div>`).join('')}</div>`;
  e += `<h2>Anything hard to follow?</h2><textarea id="notes" placeholder="Write what confused you, in your own words. Saved on this device."></textarea>`;
  e += `<nav class="pn">${prev ? `<a href="#${prev}"><small>Previous</small><b>${esc(LESSONS[prev].title)}</b></a>` : ''}${next ? `<a class="nx" href="#${next}"><small>Next</small><b>${esc(LESSONS[next].title)}</b></a>` : ''}</nav>`;
  document.getElementById('end').innerHTML = e;
  const notes = document.getElementById('notes'); notes.value = store.get('notes-' + L.id, '');
  notes.addEventListener('input', () => store.set('notes-' + L.id, notes.value));
  // marks
  const marked = new Set(store.get('marks-' + L.id, []));
  const paint = () => app.querySelectorAll('.step').forEach((c) => { const on = marked.has(+c.dataset.step); c.classList.toggle('marked', on); const b = c.querySelector('.mark'); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Marked: had to re-read' : 'Had to re-read'; });
  paint();
  app.addEventListener('click', markClick);
  function markClick(ev) { const b = ev.target.closest('.mark'); if (!b) return; const n = +b.closest('.step').dataset.step; marked.has(n) ? marked.delete(n) : marked.add(n); store.set('marks-' + L.id, [...marked]); paint(); }
  observers.push({ disconnect: () => app.removeEventListener('click', markClick) });
  // chapter links
  app.querySelectorAll('[data-go]').forEach((a) => a.addEventListener('click', (ev) => { ev.preventDefault(); document.getElementById(a.dataset.go).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }));
  // autoplay animations on screen; remember how far the reader got
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((ents) => {
      for (const en of ents) {
        const p = players.find((x) => x.card === en.target); if (!p || p.nf < 2) continue;
        if (en.isIntersecting && !reduce && !p.userPaused) { if (!p.seen) { p.seen = true; p.f = 0; } p.play(); }
        else if (!en.isIntersecting && p.playing) p.pause();
      }
    }, { threshold: 0.5 });
    players.forEach((p) => io.observe(p.card));
    let best = store.get('seen-' + L.id, 0);
    const io2 = new IntersectionObserver((ents) => { for (const en of ents) if (en.isIntersecting) { const n = +en.target.dataset.step; if (n > best) { best = n; store.set('seen-' + L.id, best); } } }, { threshold: 0.6 });
    app.querySelectorAll('.step').forEach((c) => io2.observe(c));
    observers.push(io, io2);
  }
  store.set('total-' + L.id, num);
}

// ---- home page
function caMap() {
  // California, simplified from longitude/latitude; the dots are cities joined to Sacramento, the state capital
  const B = [[-124.21, 42], [-124.2, 41.75], [-124.15, 41.06], [-124.18, 40.8], [-124.41, 40.44], [-124.1, 40.03], [-123.8, 39.45], [-123.72, 38.95], [-123.05, 38.32], [-123.02, 38], [-122.52, 37.8], [-122.5, 37.5], [-122.4, 37.2], [-122.02, 36.96], [-121.8, 36.8], [-121.95, 36.6], [-121.9, 36.3], [-121.3, 35.65], [-120.87, 35.4], [-120.65, 34.55], [-120.47, 34.45], [-119.7, 34.4], [-119.3, 34.28], [-118.8, 34.03], [-118.5, 34], [-118.4, 33.75], [-118.2, 33.76], [-117.9, 33.6], [-117.7, 33.46], [-117.38, 33.19], [-117.25, 32.85], [-117.24, 32.67], [-117.12, 32.53], [-114.72, 32.72], [-114.53, 33.03], [-114.7, 33.4], [-114.52, 33.7], [-114.4, 34.1], [-114.13, 34.3], [-114.43, 34.8], [-114.63, 35], [-120, 39], [-120, 42]];
  const C = [[-118.24, 34.05], [-122.27, 37.8], [-117.16, 32.72], [-119.79, 36.74], [-122.39, 40.59], [-117.29, 34.1], [-119.7, 34.42], [-124.16, 40.8], [-119.02, 35.37], [-121.89, 37.34], [-115.56, 32.79], [-117.02, 34.9], [-118.4, 37.36], [-121.84, 39.73], [-120.66, 35.28], [-117.91, 33.84]];
  const hub = [-121.49, 38.58], P = ([lo, la]) => [((lo + 124.7) * 79.3).toFixed(1), ((42.3 - la) * 100).toFixed(1)];
  const [hx, hy] = P(hub);
  return `<svg viewBox="0 0 860 1000" role="img" aria-label="Map of California with cities linked to Sacramento"><path d="M${B.map(P).join('L')}Z" fill="#ff4a1c"/>` +
    C.map((c) => { const [x, y] = P(c); return `<path d="M${hx} ${hy}L${x} ${y}" stroke="#111" stroke-width="2.2" opacity=".55"/>`; }).join('') +
    C.map((c) => { const [x, y] = P(c); return `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#111" stroke-width="3"/>`; }).join('') +
    `<circle cx="${hx}" cy="${hy}" r="30" fill="none" stroke="#fff" stroke-width="3" class="ping"/><circle cx="${hx}" cy="${hy}" r="17" fill="#111" stroke="#fff" stroke-width="4"/></svg>`;
}
function renderHome() {
  stopAll(); CUR = null; DEF = G;
  document.title = 'Cyberbook';
  const ids = order();
  let h = `<header class="mast"><div class="wrap"><div><h1>Cyberbook</h1><p>${rich(INTRO)}</p>${ids.length ? `<a class="go" href="#${ids[0]}">Start: ${esc(LESSONS[ids[0]].title)}</a>` : ''}</div><div class="map">${caMap()}</div></div></header>`;
  if (ESSENTIALS.length) h += `<section class="ess wrap"><h2>What matters most</h2><ol>${ESSENTIALS.map((x) => `<li><a href="#${x.l}"><span>${esc(x.s)}</span><span class="el">${esc(LESSONS[x.l] ? LESSONS[x.l].title : (CURRICULUM.find((c) => c.id === x.l) || {}).title || '')}</span></a></li>`).join('')}</ol></section>`;
  for (const t of TRACKS) {
    const ls = CURRICULUM.filter((c) => c.track === t.id); if (!ls.length) continue;
    h += `<section class="trk wrap"><h2>${esc(t.title)}${ls.every((c) => LESSONS[c.id]) ? '' : `<span>${ls.filter((c) => LESSONS[c.id]).length} of ${ls.length} lessons ready</span>`}</h2><div class="cards">${ls.map((c) => {
      const L = LESSONS[c.id];
      if (!L) return `<div class="card soon"><span class="ct">${esc(c.title)}</span><span class="cs">Being written.</span></div>`;
      const tot = store.get('total-' + c.id, 0), seen = store.get('seen-' + c.id, 0), pct = tot ? Math.min(100, Math.round((seen / tot) * 100)) : 0;
      return `<a class="card" href="#${c.id}"><span class="ct">${esc(L.title)}</span><span class="cs">${esc(L.card || L.summary || '')}</span><span class="cm"><span>${L.minutes ? L.minutes + ' min' : ''}</span><span>${pct ? pct + '% read' : ''}</span></span><span class="pb"><i style="width:${pct}%"></i></span></a>`;
    }).join('')}</div></section>`;
  }
  h += `<footer class="foot wrap"><p><a href="#glossary">Glossary of every term</a>. ${rich(FOOTNOTE)}</p></footer>`;
  app.innerHTML = h;
}

// ---- glossary page
function renderGlossary() {
  stopAll(); CUR = null; DEF = G;
  document.title = 'Glossary · Cyberbook';
  const all = {};
  for (const [k, v] of Object.entries(G)) all[k] = { v, where: [] };
  for (const L of Object.values(LESSONS)) for (const [k, v] of Object.entries(L.defs || {})) { if (all[k]) all[k].where.push(L); else all[k] = { v, where: [L], own: L }; }
  const rows = Object.entries(all).sort((a, b) => a[1].v[0].localeCompare(b[1].v[0], 'en', { sensitivity: 'base' }));
  app.innerHTML = topbar() + `<main class="col gl"><header class="lh"><h1>Glossary</h1></header><input id="gq" type="search" placeholder="Search ${rows.length} terms" aria-label="Search terms"><div id="gl"></div></main>`;
  const list = document.getElementById('gl'), q = document.getElementById('gq');
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    list.innerHTML = rows.filter(([, r]) => !s || (r.v[0] + ' ' + r.v[1] + ' ' + r.v[2]).toLowerCase().includes(s)).map(([k, r]) => `<div class="g" id="g-${k}"><b>${esc(r.v[0])}</b><i>${esc(r.v[1])}</i><p>${rich(r.v[2])}</p>${r.own ? `<small>From <a href="#${r.own.id}">${esc(r.own.title)}</a></small>` : ''}</div>`).join('');
  };
  q.addEventListener('input', draw); draw();
}

// ---- router
function route() {
  const id = decodeURIComponent(location.hash.replace(/^#/, ''));
  if (LESSONS[id]) { if (CUR !== LESSONS[id]) renderLesson(LESSONS[id]); window.scrollTo(0, 0); }
  else if (id === 'glossary') { renderGlossary(); window.scrollTo(0, 0); }
  else { renderHome(); if (!id) window.scrollTo(0, 0); }
}
window.addEventListener('hashchange', route);
window.addEventListener('scroll', () => { const p = document.getElementById('prog'); if (!p) return; const d = document.documentElement; p.style.width = Math.min(100, (d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight)) * 100) + '%'; }, { passive: true });

// ---- tooltips: terms and sources, on hover, focus or tap
let tipFor = null;
function showTip(el) {
  const k = el.getAttribute('data-k'), sk = el.getAttribute('data-src');
  const r = el.getBoundingClientRect();
  if (k) { const d = DEF[k]; if (!d) return; tip.innerHTML = `<b>${esc(d[0])}</b><span class="ty">${esc(d[1])}</span>${rich(d[2])}`; }
  else if (sk) { const s = SRC[sk]; if (!s) return; tip.innerHTML = `<b>${esc(s.t)}</b><span class="ty">${esc(s.by || '')}${s.d ? ' · ' + esc(s.d) : ''}</span><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.u)}</a>`; }
  else return;
  tip.hidden = false; tipFor = el;
  const tw = tip.offsetWidth, vw = document.documentElement.clientWidth;
  let left = r.left + window.scrollX; left = Math.min(left, window.scrollX + vw - tw - 12); left = Math.max(window.scrollX + 12, left);
  tip.style.left = left + 'px'; tip.style.top = r.bottom + window.scrollY + 6 + 'px';
}
function hideTip() { tip.hidden = true; tipFor = null; }
const termOf = (t) => t && t.closest && !t.closest('.clk,[data-set],[data-tog],a.card,.ess a') && t.closest('.t, .ref, svg [data-k]');
document.addEventListener('mouseover', (e) => { const t = termOf(e.target); if (t) { if (t !== tipFor) showTip(t); } else if (tipFor && !e.target.closest('.tip')) hideTip(); });
document.addEventListener('focusin', (e) => { const t = termOf(e.target); if (t) showTip(t); });
document.addEventListener('click', (e) => { const t = termOf(e.target); if (t) { if (tipFor === t && !tip.hidden) hideTip(); else showTip(t); } else if (!e.target.closest('.tip')) hideTip(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideTip(); });

route();
