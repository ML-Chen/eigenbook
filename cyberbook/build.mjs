// Builds dist/cyberbook.html: one offline file with fonts, styles, the engine and every lesson.
// Usage: node build.mjs            (all lessons in lessons/, sorted by file name)
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const rd = (p) => readFileSync(join(here, p), 'utf8');
const font = (file, family, weight, style) => `@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${readFileSync(join(here, 'src/fonts', file)).toString('base64')}) format("woff2")}`;
const fonts = [
  font('SofiaSansCondensed-normal.woff2', 'Sofia Sans Condensed', '700 800', 'normal'),
  font('InstrumentSans-normal.woff2', 'Instrument Sans', '400 600', 'normal'),
  font('InstrumentSans-italic.woff2', 'Instrument Sans', '400', 'italic'),
].join('\n');
// only: lesson ids to include. Default: every file in lessons/ except examples named zz-*.js (lessons/zz-sample.js is the lesson 'sample').
const fileId = (f) => f.replace(/\.js$/, '').replace(/^zz-/, '');
export const lessonFiles = (only) => readdirSync(join(here, 'lessons')).filter((f) => f.endsWith('.js') && (only ? only.includes(fileId(f)) : !f.startsWith('zz-'))).sort();
export const sourceParts = (only) => [
  ['src/kit.js', rd('src/kit.js')],
  ['src/registry.js', rd('src/registry.js')],
  ['src/glossary.js', rd('src/glossary.js')],
  ['src/curriculum.js', rd('src/curriculum.js')],
  // each lesson file runs in its own scope, so two lessons can use the same helper names
  ...lessonFiles(only).map((f) => ['lessons/' + f, `(() => {\n${rd('lessons/' + f)}\n})();`]),
];
export function page(only) {
  const js = '(() => {\n"use strict";\n' + sourceParts(only).map(([p, s]) => `// ==== ${p}\n${s}`).join('\n') + '\n// ==== src/engine.js\n' + rd('src/engine.js') + '\n})();';
  return rd('src/shell.html').replace('/*@FONTS*/', () => fonts).replace('/*@SCRIPT*/', () => js.replace(/<\/script/gi, '<\\/script'));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const html = page();
  mkdirSync(join(here, 'dist'), { recursive: true });
  writeFileSync(join(here, 'dist/cyberbook.html'), html);
  console.log(`dist/cyberbook.html: ${(html.length / 1024).toFixed(0)} KB, ${lessonFiles().length} lesson files`);
}
