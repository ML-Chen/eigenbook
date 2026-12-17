// Opens lessons in Chromium at phone and desktop widths: reports script errors, unknown terms, text that spills out of pictures,
// and saves screenshots to dist/shots/<id>-<width>-<part>.png (or one full-page PNG per width with --full).
// Usage: node tools/shots.mjs [lesson-id ...] [--full] [--steps 1-12] [--home] [--dark]
// It builds its own page with only the named lessons (dist/test-<first id>.html), so other lessons being written cannot break it.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync, writeFileSync } from 'node:fs';
import { page } from '../build.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..');
const args = process.argv.slice(2), ids = args.filter((a) => !a.startsWith('--') && !/^\d+-\d+$/.test(a));
const full = args.includes('--full'), home = args.includes('--home'), dark = args.includes('--dark');
const si = args.indexOf('--steps'), range = si >= 0 ? args[si + 1].split('-').map(Number) : null;
mkdirSync(join(root, 'dist/shots'), { recursive: true });
const testFile = join(root, 'dist', home && !ids.length ? 'cyberbook.html' : `test-${ids[0]}.html`);
if (!(home && !ids.length)) writeFileSync(testFile, page(ids));
const url = 'file://' + testFile;
const browser = await chromium.launch();
let problems = 0;
const targets = home ? [''] : ids;
if (!targets.length) { console.log('give lesson ids, or --home'); process.exit(1); }
for (const id of targets) {
  for (const width of [390, 1100]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1, colorScheme: dark ? 'dark' : 'light' });
    const errs = [];
    page.on('pageerror', (e) => errs.push('page error: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await page.goto(url + '#' + id);
    await page.waitForTimeout(400);
    const report = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('.t.missing').forEach((e) => out.push('unknown term: ' + e.dataset.k));
      document.querySelectorAll('.step').forEach((card) => {
        const s = card.querySelector('svg'); if (!s) return;
        const vb = s.viewBox.baseVal;
        s.querySelectorAll('text').forEach((t) => {
          let b; try { b = t.getBBox(); } catch (_) { return; }
          if (b.width && (b.x < vb.x - 1 || b.y < vb.y - 1 || b.x + b.width > vb.x + vb.width + 1 || b.y + b.height > vb.y + vb.height + 1)) out.push(`step ${card.dataset.step}: text spills out of the picture: "${t.textContent.slice(0, 40)}"`);
        });
        const pic = card.querySelector('.pic');
        if (pic && s.getBoundingClientRect().width < s.viewBox.baseVal.width * 0.68 && window.innerWidth < 500) out.push(`step ${card.dataset.step}: picture shrinks to ${Math.round((s.getBoundingClientRect().width / vb.width) * 100)}% on a phone; text will be small`);
      });
      if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push(`page is wider than the screen (${document.documentElement.scrollWidth}px)`);
      return out;
    });
    // poke every control and clickable once, to catch errors that only happen on interaction
    if (!home) {
      await page.evaluate(() => {
        document.querySelectorAll('.step').forEach((card) => {
          card.querySelectorAll('.tog, .choice button, [data-preset]').forEach((b) => b.click());
          card.querySelectorAll('input[type=range]').forEach((r) => { r.value = r.max; r.dispatchEvent(new Event('input', { bubbles: true })); r.value = r.min; r.dispatchEvent(new Event('input', { bubbles: true })); });
          card.querySelectorAll('svg [data-set], svg [data-tog]').forEach((b) => b.dispatchEvent(new MouseEvent('click', { bubbles: true })));
          card.querySelectorAll('[data-a="next"]').forEach((b) => b.click());
        });
      });
      await page.waitForTimeout(150);
      await page.goto(url + '#'); await page.goto(url + '#' + id); await page.waitForTimeout(400);
    }
    const all = [...new Set([...errs, ...report])];
    if (width === 390 || all.some((x) => !/shrinks/.test(x))) for (const e of all) { if (!(width === 1100 && /shrinks/.test(e))) { console.log(`${id || 'home'} @${width}: ${e}`); problems++; } }
    const tag = (id || 'home') + '-' + width + (dark ? '-dark' : '');
    if (full) await page.screenshot({ path: join(root, 'dist/shots', tag + '.png'), fullPage: true });
    else {
      // header and key points, then each requested step on its own
      await page.screenshot({ path: join(root, 'dist/shots', tag + '-top.png') });
      const n = await page.evaluate(() => document.querySelectorAll('.step').length);
      const [a, b] = range || [1, Math.min(n, 60)];
      // each step at the page's full width (pictures bleed past the text column on phones), with the sticky bars hidden
      await page.addStyleTag({ content: 'div.bar,.chnav{visibility:hidden!important}' });
      for (let k = a; k <= Math.min(b, n); k++) {
        const el = await page.$('#s' + k); if (!el) continue;
        await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(150);
        const bb = await el.boundingBox(), sy = await page.evaluate(() => scrollY);
        await page.screenshot({ path: join(root, 'dist/shots', `${tag}-s${String(k).padStart(2, '0')}.png`), fullPage: true, clip: { x: 0, y: bb.y + sy, width: page.viewportSize().width, height: Math.min(bb.height, 4000) } });
      }
    }
    await page.close();
  }
}
await browser.close();
console.log(problems ? `${problems} problems` : 'no problems found');
