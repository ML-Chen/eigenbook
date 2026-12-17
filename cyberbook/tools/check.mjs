// Checks lessons without a browser: runs every step's drawing for every frame and for the extreme values of every control,
// and checks markup ([[terms]], [^sources], {live values}, [[@links]]) and artifact line highlights.
// Usage: node tools/check.mjs [lesson-id ...]      (no ids: all lessons; with ids, only those lesson files are loaded)
import vm from 'node:vm';
import { sourceParts } from '../build.mjs';

const want = process.argv.slice(2);
const ctx = vm.createContext({ console, Math, JSON, Date, Number, String, Object, Array, Set, Map, Error, RegExp, Intl, parseInt, parseFloat, isFinite, isNaN, encodeURIComponent });
const code = sourceParts(want.length ? want : null).map(([p, s]) => `// ==== ${p}\n${s}`).join('\n') + '\n;globalThis.__ = { LESSONS, G, CURRICULUM, TRACKS, svg, ESSENTIALS };';
try { vm.runInContext(code, ctx, { filename: 'cyberbook.js' }); } catch (e) { console.error('LOAD ERROR:', e.stack.split('\n').slice(0, 4).join('\n')); process.exit(1); }
const { LESSONS, G, CURRICULUM, svg } = ctx.__;
let errors = 0, warnings = 0;
const err = (id, m) => { errors++; console.log(`  ✗ ${id}: ${m}`); };
const warn = (id, m) => { warnings++; console.log(`  ! ${id}: ${m}`); };
for (const id of want) if (!LESSONS[id]) err(id, `no lesson with this id was loaded: the file must be lessons/${id}.js and call LESSON({ id: '${id}', ... })`);

for (const id of Object.keys(LESSONS)) {
  if (want.length && !want.includes(id)) continue;
  const L = LESSONS[id];
  console.log(`\n${id}: ${L.title}`);
  if (!CURRICULUM.some((c) => c.id === id)) warn(id, 'not in CURRICULUM');
  for (const f of ['title', 'track', 'summary', 'keyPoints', 'build']) if (!L[f]) err(id, `missing ${f}`);
  const DEF = { ...G, ...(L.defs || {}) }, SRC = L.sources || {};
  for (const [k, v] of Object.entries(L.defs || {})) if (!Array.isArray(v) || v.length < 3 || !v[2]) err(id, `def ${k} must be [term, kind, definition]`);
  for (const [k, s] of Object.entries(SRC)) { if (!s.t || !s.u || !s.by) err(id, `source ${k} needs t, by, u`); if (s.u && !/^https:\/\//.test(s.u)) warn(id, `source ${k} url is not https: ${s.u}`); if (/TLP:\s*(GREEN|AMBER|RED)|official use only|FOUO|not for public release|do not release/i.test(`${s.t} ${s.by}`)) err(id, `source ${k} is marked for limited distribution (${s.t}); a public course must not cite it, even if a copy is online`); }
  const items = [];
  try { L.build((t, o = {}) => items.push({ ch: t, o }), (o) => items.push({ st: o }), (o) => items.push({ q: o })); } catch (e) { err(id, 'build threw: ' + e.message); continue; }
  const cited = new Set();
  const markup = (where, s, live) => {
    if (s == null) return;
    if (typeof s !== 'string') { err(id, `${where}: text must be a string`); return; }
    for (const m of s.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) { const k = m[1]; if (k.startsWith('@')) { if (!CURRICULUM.some((c) => c.id === k.slice(1))) err(id, `${where}: link to unknown lesson ${k}`); } else if (!DEF[k]) err(id, `${where}: unknown term [[${k}]]`); }
    for (const m of s.matchAll(/\[\^([\w-]+)\]/g)) { cited.add(m[1]); if (!SRC[m[1]]) err(id, `${where}: unknown source [^${m[1]}]`); }
    if (live) for (const m of s.matchAll(/(?<![{^])\{([A-Za-z_]\w*)\}(?!\})/g)) if (!(m[1] in live)) err(id, `${where}: live value {${m[1]}} is not in state or calc`);
    if (/\[\[[^\]]*$/.test(s)) err(id, `${where}: unclosed [[`);
    // a term shown by its own name, followed by the same word again: "[[edge]] devices" reads "edge device devices"
    // also catches a repeat a few words later: "[[hybrid]] post-quantum key exchange" reads "hybrid key exchange post-quantum key exchange"
    for (const m of s.matchAll(/\[\[([\w-]+)\]\]((?:[\s-]+[A-Za-z]+){1,4})/g)) {
      const d = DEF[m[1]]; if (!d) continue;
      const norm = (w) => w.toLowerCase().replace(/s$/, '');
      const name = d[0].split(/[\s-]+/).map(norm), after = m[2].trim().split(/[\s-]+/).map(norm);
      const last = name[name.length - 1], tail2 = name.slice(-2).join(' ');
      const doubled = (last.length > 2 && after[0] === last) || (name.length > 1 && after.slice(0, 4).join(' ').includes(tail2));
      if (doubled) warn(id, `${where}: "[[${m[1]}]]${m[2]}" reads "${d[0]}${m[2]}"; write [[${m[1]}|shorter text]] or rephrase`);
    }
  };
  markup('summary', L.summary); (L.keyPoints || []).forEach((k, i) => markup(`keyPoint ${i + 1}`, k));
  // key points are the whole lesson in one minute: 3-6 short claims
  const kpWords = (t) => String(t).replace(/\[\^[\w-]+\]/g, '').replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1').trim().split(/\s+/).length;
  (L.keyPoints || []).forEach((k, i) => { if (kpWords(k) > 45) warn(id, `keyPoint ${i + 1} has ${kpWords(k)} words; keep each key point to one claim of about 20-40 words and move detail into the steps`); });
  if ((L.keyPoints || []).length > 6) warn(id, `${L.keyPoints.length} key points; keep 3-6`);
  for (const [k, v] of Object.entries(L.defs || {})) markup(`def ${k}`, v[2]);
  let n = 0, nInter = 0, nAnim = 0, nQ = 0, nCh = 0, maxW = 0, words = 0;
  for (const x of items) {
    if (x.ch) { nCh++; continue; }
    if (x.q) {
      nQ++; const q = x.q, w = `question ${nQ}`;
      markup(w, q.q); (q.choices || []).forEach((c) => markup(w, c)); markup(w, q.why); (q.hints || []).forEach((h) => markup(w, h));
      if (q.choices && (typeof q.a !== 'number' || !q.choices[q.a])) err(id, `${w}: a must index choices`);
      if (!q.choices && typeof q.a !== 'string') err(id, `${w}: a must be the answer text when there are no choices`);
      continue;
    }
    n++; const it = x.st, w = `step ${n}`;
    words += (it.text || '').split(/\s+/).length;
    const ctrls = it.controls || [];
    if (ctrls.length) nInter++;
    if (it.frames && it.frames.length > 1) nAnim++;
    for (const c of ctrls) {
      if (c.type === 'button') continue;
      if (!it.state || !(c.k in it.state)) err(id, `${w}: control ${c.k} has no initial value in state`);
      if (c.type === 'range' && !(c.min < c.max)) err(id, `${w}: range ${c.k} needs min < max`);
      if (c.type === 'choice' && it.state && !c.options.some((o) => JSON.stringify(Array.isArray(o) ? o[0] : o) === JSON.stringify(it.state[c.k]))) err(id, `${w}: choice ${c.k} initial value is not one of its options`);
    }
    // every state to try: the initial one, then each control at its extremes or options
    const states = [{ ...(it.state || {}) }];
    for (const c of ctrls) {
      const vals = c.type === 'range' ? [c.min, c.max, (c.min + c.max) / 2] : c.type === 'toggle' ? [true, false] : c.type === 'choice' ? c.options.map((o) => (Array.isArray(o) ? o[0] : o)) : c.type === 'text' ? ['', 'admin', '10.0.0.1'] : [];
      for (const v of vals) states.push({ ...(it.state || {}), [c.k]: c.type === 'range' ? +(Math.round((v - c.min) / (c.step || 1)) * (c.step || 1) + c.min).toFixed(6) : v });
      if (c.type === 'button' && c.set) states.push({ ...(it.state || {}), ...c.set });
    }
    // click every clickable target (data-set / data-tog) in every picture reached so far, up to 150 states,
    // so text that appears only after several clicks (a ranking, a marking exercise) is checked too
    const nf = it.frames ? it.frames.length : 1;
    const unesc = (v) => v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const seen = new Set(states.map((x) => JSON.stringify(x)));
    const expand = (s0, out) => {
      for (const mm of String(out).matchAll(/data-set="([^"]+)"\s+data-v="([^"]*)"|data-tog="([^"]+)"/g)) {
        if (seen.size >= 150) break;
        let next;
        if (mm[3]) next = { ...s0, [mm[3]]: !s0[mm[3]] };
        else { let v; try { v = JSON.parse(unesc(mm[2])); } catch { err(id, `${w}: data-v="${mm[2]}" is not JSON (write data-v='"text"' or use the kit's set: [key, value])`); continue; } next = { ...s0, [mm[1]]: v }; }
        const key = JSON.stringify(next); if (seen.has(key)) continue; seen.add(key); states.push(next);
      }
    };
    if (it.draw || it.view) {
      const s0 = states[0]; let out0 = '';
      try { const S0 = { ...s0, ...(it.calc ? it.calc(s0) : {}) }; out0 = it.view ? it.view(0, S0) : svg(it.draw(0, S0)); } catch {}
      if (!ctrls.length && /data-set=|data-tog=/.test(String(out0))) nInter++;   // a picture you can click counts as interactive
    }
    let first = true;
    for (const s0 of states) {
      let S;
      try { S = { ...s0, ...(it.calc ? it.calc(s0) : {}) }; } catch (e) { err(id, `${w}: calc threw for ${JSON.stringify(s0)}: ${e.message}`); continue; }
      // sentences computed in calc may carry markup; check their citations and terms too
      for (const [k, v] of Object.entries(S)) if (typeof v === 'string' && /\[\^|\[\[/.test(v)) markup(`${w} calc ${k}`, v);
      if (first) {
        markup(`${w} text`, it.text, S); markup(`${w} title`, it.title); markup(`${w} note`, it.note);
        (it.frames || []).forEach((f, i) => { markup(`${w} frame ${i + 1}`, f.cap, S); if (!f.cap) warn(id, `${w} frame ${i + 1}: no caption`); });
        if (it.text && it.text.length > 330) warn(id, `${w}: sentence is long (${it.text.length} chars)`);
      }
      for (let f = 0; f < nf; f++) {
        if (it.draw || it.view) {
          let out;
          try { out = it.view ? it.view(f, S) : svg(it.draw(f, S)); } catch (e) { err(id, `${w} frame ${f + 1} state ${JSON.stringify(s0)}: draw threw: ${e.message}`); continue; }
          if (/NaN|undefined|\[object Object\]/.test(out)) err(id, `${w} frame ${f + 1}: output contains NaN/undefined/[object Object] for state ${JSON.stringify(s0)}`);
          if (!it.view && /\[\^[\w-]+\]|\[\[[^\]]+\]\]|\^\{/.test(out) && first) err(id, `${w}: an SVG picture contains [^source], [[term]] or ^{} markup, which only works in text, captions and HTML views; move citations to the caption`);
          if (it.view) { for (const mm of out.matchAll(/\[\^([\w-]+)\]/g)) { cited.add(mm[1]); if (!SRC[mm[1]]) err(id, `${w}: view cites unknown source [^${mm[1]}]`); } for (const mm of out.matchAll(/\[\[([\w-]+)(?:\|[^\]]+)?\]\]/g)) if (!DEF[mm[1]]) err(id, `${w}: view uses unknown term [[${mm[1]}]]`); }
          if (f === 0) expand(s0, out);
          const m = out.match(/^<svg viewBox="0 0 (\d+) (\d+)"/); if (m) maxW = Math.max(maxW, +m[1]);
          if (m && +m[1] > 760 && !it.wide && first) warn(id, `${w}: picture is ${m[1]}px wide; it shrinks on phones (keep under 700, or set wide: true to scroll)`);
          if (first) for (const mm of out.matchAll(/data-(?:set|tog)="([^"]+)"/g)) if (!it.state || !(mm[1] in it.state)) err(id, `${w}: clickable sets ${mm[1]}, which is not in state`);
        }
        if (it.cap && !it.frames) { try { const c = typeof it.cap === 'function' ? it.cap(S) : it.cap; markup(`${w} cap`, c, S); } catch (e) { err(id, `${w}: cap threw: ${e.message}`); } }
        if (it.art) {
          let body; try { body = typeof it.art.body === 'function' ? it.art.body(S) : it.art.body; } catch (e) { err(id, `${w}: art body threw: ${e.message}`); continue; }
          if (typeof body !== 'string') { err(id, `${w}: art body must be a string`); continue; }
          const lines = body.split('\n').length;
          const hl = it.frames && it.frames[f].hl ? it.frames[f].hl : typeof it.art.hl === 'function' ? it.art.hl(S) : it.art.hl;
          for (const h of hl || []) if (h < 0 || h >= lines) err(id, `${w} frame ${f + 1}: highlight line ${h} is outside the artifact (${lines} lines, numbered 0 to ${lines - 1}; hl counts from 0)`);
        }
      }
      first = false;
    }
    if (it.frames && it.frames.length === 1) warn(id, `${w}: a single frame; drop frames`);
    if (!it.draw && !it.view && !it.art && !ctrls.length) warn(id, `${w}: no picture, artifact or controls`);
  }
  for (const k of Object.keys(SRC)) if (!cited.has(k)) warn(id, `source ${k} is never cited`);
  console.log(`  ${nCh} chapters, ${n} steps (${nInter} interactive, ${nAnim} animated), ${nQ} questions, ${Object.keys(SRC).length} sources, ${Object.keys(L.defs || {}).length} own terms, widest picture ${maxW}px, ~${words} words in step sentences`);
}
console.log(`\n${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
