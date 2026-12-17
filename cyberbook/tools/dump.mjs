// Prints lessons as plain text for review and fact-checking: key points, every step's text, captions, frames,
// questions and artifacts (at the initial state), with each [^key] citation followed by its source URL.
// Usage: node tools/dump.mjs <lesson-id> [...]      (add --no-art to leave out the artifact bodies)
import vm from 'node:vm';
import { sourceParts } from '../build.mjs';

const args = process.argv.slice(2), noArt = args.includes('--no-art'), ids = args.filter((a) => !a.startsWith('--'));
const ctx = vm.createContext({ console, Math, JSON, Date, Number, String, Object, Array, Set, Map, Error, RegExp, Intl, parseInt, parseFloat, isFinite, isNaN });
vm.runInContext(sourceParts(ids).map(([, s]) => s).join('\n') + '\n;globalThis.__ = { LESSONS, G };', ctx);
const { LESSONS, G } = ctx.__;
for (const id of ids) {
  const L = LESSONS[id]; if (!L) { console.log(`no lesson ${id}`); continue; }
  const SRC = L.sources || {}, DEF = { ...G, ...(L.defs || {}) };
  const cite = (s) => String(s ?? '').replace(/\[\^([\w-]+)\]/g, (_, k) => ` [${k}: ${SRC[k] ? SRC[k].u : 'MISSING'}]`).replace(/\[\[@?[\w-]+\|([^\]]+)\]\]/g, '$1').replace(/\[\[@([\w-]+)\]\]/g, (_, k) => (LESSONS[k] ? LESSONS[k].title : k)).replace(/\[\[([\w-]+)\]\]/g, (_, k) => (DEF[k] ? DEF[k][0] : k));
  const out = [`# ${L.title} (${id})`, cite(L.summary), '', '## Key points', ...L.keyPoints.map((k, i) => `${i + 1}. ${cite(k)}`)];
  let n = 0;
  L.build(
    (t, o = {}) => out.push('', `## ${t}${o.detail ? ' (detail)' : ''}`),
    (it) => {
      n++;
      const S = { ...(it.state || {}) }; try { Object.assign(S, it.calc ? it.calc(S) : {}); } catch {}
      const live = (s) => cite(s).replace(/\{([A-Za-z_]\w*)\}/g, (m, k) => (k in S ? `{${k}=${S[k]}}` : m));
      out.push('', `### Step ${n}: ${live(it.text)}`);
      if (it.title) out.push(`Picture: ${cite(it.title)}`);
      try { if (it.cap) out.push(`Caption: ${live(typeof it.cap === 'function' ? it.cap(S) : it.cap)}`); } catch {}
      for (const [i, fr] of (it.frames || []).entries()) if (fr.cap) out.push(`Frame ${i + 1}: ${live(fr.cap)}`);
      if (it.controls) out.push('Controls: ' + it.controls.map((c) => c.label ? cite(c.label) + (c.type === 'range' ? ` (${c.min}-${c.max})` : '') : c.type).join('; '));
      if (it.note) out.push(`Note: ${live(it.note)}`);
      if (it.art && !noArt) { let b = ''; try { b = typeof it.art.body === 'function' ? it.art.body(S) : it.art.body; } catch {} out.push(`Artifact: ${it.art.title || ''} (${it.art.lang || ''})`, '```', b, '```'); }
    },
    (q) => {
      out.push('', `Q: ${cite(q.q)}`);
      if (q.choices) q.choices.forEach((c, i) => out.push(`  ${i === q.a ? '*' : '-'} ${cite(Array.isArray(c) ? c[0] : c)}`));
      else out.push(`  Answer: ${cite(q.a)}`);
      if (q.why) out.push(`  Why: ${cite(q.why)}`);
    },
  );
  out.push('', '## Sources', ...Object.entries(SRC).map(([k, s]) => `- ${k}: ${s.by}, "${s.t}"${s.d ? ', ' + s.d : ''}. ${s.u}`));
  console.log(out.join('\n') + '\n');
}
