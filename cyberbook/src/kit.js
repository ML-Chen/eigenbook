// ------------------------------------------------------------------ Cyberbook drawing kit
// Every drawable is {w, h, d(x, y) -> svg string}. Nothing here touches the DOM, so tools/check.mjs runs it in Node.
// Highlight classes for boxes, icons and links: '' (plain), 'acc' (vermilion: attacker, danger, the thing to look at),
// 'blu' (blue: defender, safe, second thing), 'ink' (solid black), 'off' (faded), 'ghost' (dashed outline). Add 'pop'
// to make an element animate in on the frame where it appears.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// estimated text width in px (Instrument Sans; mono for monospace; bold is a little wider)
const cw = (s, size = 13, mono = false, bold = false) => [...String(s)].length * size * (mono ? 0.62 : bold ? 0.58 : 0.55);
const kA = (k) => (k ? ` data-k="${esc(k)}"` : '');
const tcl = (c) => (/\bacc\b/.test(c || '') ? 'accT' : /\bblu\b/.test(c || '') ? 'bluT' : /\bink\b/.test(c || '') ? 'invT' : /\boff\b/.test(c || '') ? 'dim' : '');
// text set beside or below a shape (not inside it): an ink item gets solid ink text, not the inverted text meant for inside a filled shape
const ocl = (c) => tcl(c).replace('invT', 'inkT');
const popc = (c) => (/\bpop\b/.test(c || '') ? ' pop' : '');
const mkr = (c) => (/\bacc\b/.test(c || '') ? 'cbA' : /\bblu\b/.test(c || '') ? 'cbB' : 'cbN');
// clickable shapes: o.set = [stateKey, value] sets a value of the step's state; o.tog = stateKey flips a true/false value
const actA = (o) => (o && o.set ? ` data-set="${esc(o.set[0])}" data-v="${esc(JSON.stringify(o.set[1]))}"` : o && o.tog ? ` data-tog="${esc(o.tog)}"` : '');
const clk = (o) => (o && (o.set || o.tog) ? ' clk' : '');
const halo = 'paint-order:stroke;stroke:var(--fig);stroke-width:4px;stroke-linejoin:round;';

// split text into lines no wider than maxW px
function wrap(s, maxW, size = 13, mono = false, bold = false) {
  const out = [];
  for (const para of String(s).split('\n')) {
    let line = '';
    for (const word of para.split(' ')) {
      const t = line ? line + ' ' + word : word;
      if (line && cw(t, size, mono, bold) > maxW) { out.push(line); line = word; } else line = t;
    }
    out.push(line);
  }
  return out;
}

// ---- text and layout
function T(s, o = {}) {
  const size = o.size || 13, bold = /bold/.test(o.cls || ''), w = Math.max(1, cw(s, size, o.mono, bold)), h = size + 5;
  const cls = [o.mono ? 'mono' : '', o.cls || ''].join(' ').trim();
  const anchor = o.anchor || 'middle', ax = anchor === 'start' ? 0 : anchor === 'end' ? w : w / 2;
  return { w, h, d: (x, y) => `<text x="${x + ax}" y="${y + size}" text-anchor="${anchor}" font-size="${size}" class="${cls}"${kA(o.k)}>${esc(s)}</text>` };
}
// several lines of text, left-aligned (or centred with o.center); s may contain \n; o.maxW wraps long lines
function Lines(s, o = {}) {
  const size = o.size || 13, lh = o.lh || size + 5, bold = /bold/.test(o.cls || '');
  const ls = o.maxW ? wrap(s, o.maxW, size, o.mono, bold) : String(s).split('\n');
  const w = Math.max(1, ...ls.map((l) => cw(l, size, o.mono, bold))), h = ls.length * lh;
  const cls = [o.mono ? 'mono' : '', o.cls || ''].join(' ').trim();
  return { w, h, d: (x, y) => ls.map((l, i) => `<text x="${o.center ? x + w / 2 : x}" y="${y + i * lh + size}" text-anchor="${o.center ? 'middle' : 'start'}" font-size="${size}" class="${cls}"${kA(o.k)}>${esc(l)}</text>`).join('') };
}
const gap = (w, h = 1) => ({ w, h, d: () => '' });
function H(items, o = {}) {
  const g = o.gap ?? 12; items = items.filter(Boolean);
  const w = items.reduce((a, it) => a + it.w, 0) + g * Math.max(0, items.length - 1);
  const h = Math.max(0, ...items.map((it) => it.h));
  return { w, h, d: (x, y) => { let s = '', cx = x; for (const it of items) { const yy = o.align === 'top' ? y : o.align === 'bottom' ? y + h - it.h : y + (h - it.h) / 2; s += it.d(cx, yy); cx += it.w + g; } return s; } };
}
function V(items, o = {}) {
  const g = o.gap ?? 10; items = items.filter(Boolean);
  const h = items.reduce((a, it) => a + it.h, 0) + g * Math.max(0, items.length - 1);
  const w = Math.max(0, ...items.map((it) => it.w));
  return { w, h, d: (x, y) => { let s = '', cy = y; for (const it of items) { const xx = o.align === 'left' ? x : o.align === 'right' ? x + w - it.w : x + (w - it.w) / 2; s += it.d(xx, cy); cy += it.h + g; } return s; } };
}
// fixed-size area with a custom drawing function
const Raw = (w, h, fn) => ({ w, h, d: fn });
// place an item inside a fixed width (pads it), e.g. to line up figures across frames
const Fixed = (item, w, h) => ({ w: Math.max(w, item.w), h: Math.max(h || 0, item.h), d: (x, y) => item.d(x + (Math.max(w, item.w) - item.w) / 2, y + ((h || item.h) - item.h) / 2) });
// a faded or hidden version of an item (for frames where something has not happened yet)
const Fade = (item, on = true) => ({ w: item.w, h: item.h, d: (x, y) => (on ? `<g style="opacity:.28">${item.d(x, y)}</g>` : item.d(x, y)) });
// Hide keeps the item's place and shows it as a faint preview, so a picture never opens on an empty box
const Hide = (item, hidden = true) => ({ w: item.w, h: item.h, d: (x, y) => (hidden ? `<g class="later">${item.d(x, y)}</g>` : item.d(x, y)) });

// ---- boxes, pills, arrows
// Box(text or [lines], o): rounded box. o.cls, o.k, o.w (fixed width), o.h, o.size, o.wrap (max text width, px), o.mono, o.sub (dim second line)
function Box(lines, o = {}) {
  const size = o.size || 13, pad = o.pad ?? 12, lh = size + 5;
  let ls = [].concat(lines).map((l) => (typeof l === 'string' ? { s: l } : l));
  if (o.wrap) ls = ls.flatMap((l) => wrap(l.s, o.wrap, l.size || size, l.mono ?? o.mono, /bold/.test(l.cls || '')).map((s) => ({ ...l, s })));
  if (o.sub) ls.push(...wrap(o.sub, o.wrap || 1e9, size - 1.5).map((s) => ({ s, cls: 'dim', size: size - 1.5 })));
  const w = o.w || Math.max(...ls.map((l) => cw(l.s, l.size || size, l.mono ?? o.mono, /bold/.test(l.cls || '')))) + pad * 2;
  const h = o.h || ls.length * lh + 12;
  const cls = o.cls || '';
  return { w, h, d: (x, y) => {
    let s = `<g class="${(popc(cls) + clk(o)).trim()}"${actA(o)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" class="bx ${cls}"${kA(o.k)}/>`;
    const top = y + (h - ls.length * lh) / 2 + size - 1;
    ls.forEach((l, i) => { s += `<text x="${x + w / 2}" y="${top + i * lh}" text-anchor="middle" font-size="${l.size || size}" class="${(l.mono ?? o.mono) ? 'mono' : ''} ${l.cls || ''} ${tcl(cls) === 'invT' ? 'invT' : ''}"${kA(l.k || o.k)}>${esc(l.s)}</text>`; });
    return s + '</g>'; } };
}
function Pill(s, o = {}) {
  const size = o.size || 11.5, w = cw(s, size, o.mono, true) + 16, h = size + 10, cls = o.cls || 'ink';
  return { w, h, d: (x, y) => `<g class="${(popc(cls) + clk(o)).trim()}"${actA(o)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" class="bx ${cls}"${kA(o.k)}/><text x="${x + w / 2}" y="${y + size + 2.5}" text-anchor="middle" font-size="${size}" class="bold ${o.mono ? 'mono' : ''} ${tcl(cls)}"${kA(o.k)}>${esc(s)}</text></g>` };
}
// Arrow(o): o.len, o.label, o.cls, o.dir ('right' | 'down' | 'left' | 'up'), o.dash
function Arrow(o = {}) {
  const dir = o.dir || 'right', vert = dir === 'down' || dir === 'up', len = o.len || (vert ? 30 : 44);
  const lab = o.label ? T(o.label, { size: 11, cls: 'dim ' + ocl(o.cls), k: o.k }) : null;
  const cl = o.cls || '', da = o.dash ? ' stroke-dasharray="5 4"' : '';
  if (vert) {
    const w = Math.max(16, lab ? lab.w * 2 + 16 : 16), h = len;
    return { w, h, d: (x, y) => { const cx = x + w / 2, [a, b] = dir === 'down' ? [y + 2, y + h - 3] : [y + h - 2, y + 3]; return `<g class="${popc(cl).trim()}"><path d="M${cx} ${a} V${b}" class="ln ${cl}"${da} marker-end="url(#${mkr(cl)})"/>${lab ? lab.d(cx + 6, y + h / 2 - 8).replace('text-anchor="middle"', 'text-anchor="middle"') : ''}</g>`; } };
  }
  const w = Math.max(len, lab ? lab.w + 8 : 0), h = 30;
  return { w, h, d: (x, y) => { const [a, b] = dir === 'right' ? [x + 2, x + w - 3] : [x + w - 2, x + 3]; return `<g class="${popc(cl).trim()}"><path d="M${a} ${y + 21} H${b}" class="ln ${cl}"${da} marker-end="url(#${mkr(cl)})"/>${lab ? lab.d(x + (w - lab.w) / 2, y) : ''}</g>`; } };
}
const Op = (s, size = 18) => T(s, { size, cls: 'dim' });

// ---- icons: 24 x 24 line drawings
const ICONS = {
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  desktop: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
  server: '<rect x="4" y="3.5" width="16" height="7" rx="1.5"/><rect x="4" y="13.5" width="16" height="7" rx="1.5"/><path d="M7.5 7h.01M7.5 17h.01M11 7h5M11 17h5"/>',
  db: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  cloud: '<path d="M7 19h10.5a4.5 4.5 0 0 0 .6-8.96A6.5 6.5 0 0 0 5.6 9.3 4.9 4.9 0 0 0 7 19z"/>',
  firewall: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9.3h18M3 14.7h18M9 4v5.3M15 4v5.3M6 9.3v5.4M12 9.3v5.4M18 9.3v5.4M9 14.7V20M15 14.7V20"/>',
  router: '<rect x="3" y="12" width="18" height="7" rx="1.5"/><path d="M7 15.5h.01M10.5 15.5h.01M8 12 6 6M16 12l2-6"/>',
  switch: '<rect x="2" y="8.5" width="20" height="7" rx="1.5"/><path d="M5.5 12h1.5M9 12h1.5M12.5 12h1.5M16 12h1.5"/>',
  vpn: '<rect x="3" y="7" width="18" height="10" rx="1.5"/><path d="M7 12h.01M10.5 12h.01M14 10.5h4v3h-4z"/>',
  plc: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M7.5 4v16M12 4v16M16.5 4v16M4.8 7.5h1M9.3 7.5h1M13.8 7.5h1M18.3 7.5h1"/>',
  hmi: '<rect x="3" y="3.5" width="18" height="12.5" rx="1.5"/><path d="M8 20.5h8M12 16v4.5M8 12.5a4 4 0 0 1 8 0M12 12.5l2.3-2.6"/>',
  sensor: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5.5M3 20h18"/>',
  valve: '<path d="M3 8v8l9-4zM21 8v8l-9-4zM12 12V5M9 5h6"/>',
  pump: '<circle cx="11" cy="13" r="6"/><path d="M11 13l4-4M17 13h5M2 13h3M8 21h6"/>',
  tank: '<path d="M5 6c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5v12c0 1.4-3.1 2.5-7 2.5S5 19.4 5 18z"/><path d="M5 12c2.3 1 4.7 1 7 0s4.7-1 7 0"/>',
  drop: '<path d="M12 3c3 4.5 6 8 6 11.5a6 6 0 0 1-12 0C6 11 9 7.5 12 3z"/>',
  bolt: '<path d="M13.5 2.5 4.5 14h7l-1 7.5 9-11.5h-7z"/>',
  tower: '<path d="M12 3 7 21M12 3l5 18M8.4 15.5h7.2M9.6 10h4.8M5 7h14M7 21h10"/>',
  factory: '<path d="M3 21V11l5 3V11l5 3V7l3-.5V4h3v17zM3 21h18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.8 2.9-6.3 6.5-6.3s6.5 2.5 6.5 6.3M16 4.7a3.5 3.5 0 0 1 0 6.6M18 13.9c2.2.6 3.5 2.8 3.5 5.6"/>',
  attacker: '<path d="M12 3C8 3 5 6.2 5 10.2V14l2 1.2V21h10v-5.8l2-1.2v-3.8C19 6.2 16 3 12 3z"/><path d="M8.8 11h2.2M13 11h2.2"/>',
  email: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  doc: '<path d="M6 2.5h8.5L19 7v14.5H6z"/><path d="M14 2.5V7.5h5M9 12h7M9 15.5h7M9 19h4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V7.5a4 4 0 0 1 7.7-1.5"/>',
  key: '<circle cx="15.5" cy="8.5" r="4.5"/><path d="m12.3 11.7-8.8 8.8M6 18l2.2 2.2M8.4 15.6l2.2 2.2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  bug: '<rect x="8" y="8" width="8" height="12" rx="4"/><path d="M9.5 8a2.5 2.5 0 0 1 5 0M4 13h4M16 13h4M5 7.5l3 2M19 7.5l-3 2M5 19l3-2M19 19l-3-2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  cross: '<path d="M6 6l12 12M18 6 6 18"/>',
  gov: '<path d="M3 9.5 12 4l9 5.5M5.5 10v8M10 10v8M14 10v8M18.5 10v8M3 20.5h18"/>',
  building: '<path d="M4 21V4h10v17M14 9h6v12M7 8h3M7 12h3M7 16h3M16.5 13h1.5M16.5 17h1.5M3 21h18"/>',
  hospital: '<rect x="4" y="5" width="16" height="16" rx="1"/><path d="M12 9v6M9 12h6M3 21h18"/>',
  school: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  money: '<rect x="3" y="6.5" width="18" height="11" rx="1.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M14.5 9.2c-.6-.8-1.5-1.2-2.5-1.2-1.4 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.9 2.5 2.1-1.1 2-2.5 2c-1 0-2-.4-2.6-1.2"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5M10 10h4v4h-4z"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 4.5V8M9.5 12.5h.01M14.5 12.5h.01M9.5 16h5M3 12v3M21 12v3"/><circle cx="12" cy="3.8" r=".9"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12.5h5"/>',
  code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/>',
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="1.5"/><path d="m7 9.5 3 2.5-3 2.5M12 15h5"/>',
  package: '<path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/>',
  atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-60 12 12)"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  flag: '<path d="M5 21V4M5 4.5h12l-2.5 4 2.5 4H5"/>',
  badge: '<path d="M12 3l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 21l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2z"/>',
  ship: '<path d="M3 15h18l-2.5 5h-13zM6 15V9h12v6M12 9V4M9 6.5h6"/>',
  train: '<rect x="5" y="3.5" width="14" height="13" rx="3"/><path d="M5 11h14M8.5 14h.01M15.5 14h.01M8 16.5 6 20.5M16 16.5l2 4"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0M12 19.5h.01"/>',
  ballot: '<rect x="4" y="9" width="16" height="12" rx="1"/><path d="M8 9V3.5h8V9M10 6.5l1.5 1.5L14 5"/>',
  fridge: '<rect x="6" y="2.5" width="12" height="19" rx="1.5"/><path d="M6 9h12M9 5v2M9 12v3"/>',
};
// Icon(name, o): o.size (default 30), o.cls, o.k
function Icon(name, o = {}) {
  const s = o.size || 30, frag = ICONS[name];
  if (!frag) throw new Error('unknown icon: ' + name);
  const cls = o.cls || '';
  return { w: s, h: s, d: (x, y) => `<g transform="translate(${x} ${y}) scale(${s / 24})" class="ic ${cls}"${kA(o.k)}>${frag}<rect width="24" height="24" fill="transparent" stroke="none"/></g>` };
}
// Node(icon, label, o): an icon on a round tile with a label under it. o.sub (second line, dim), o.cls highlights the tile, o.k, o.size, o.lw (label wrap width)
function Node(icon, label, o = {}) {
  const s = o.size || 30, r = s * 0.85, cls = o.cls || '', lw = o.lw || 120;
  const lab = label ? Lines(label, { size: 12.5, center: true, maxW: lw, cls: 'bold halo ' + tcl(cls).replace('invT', ''), k: o.k }) : null;
  const sub = o.sub ? Lines(o.sub, { size: 11, center: true, maxW: lw, cls: 'dim halo' }) : null;
  const tile = { w: r * 2, h: r * 2, d: (x, y) => `<circle cx="${x + r}" cy="${y + r}" r="${r}" class="tile ${cls}"${kA(o.k)}/>` + Icon(icon, { size: s, cls: /\bink\b/.test(cls) ? 'inv' : cls.replace(/\b(pop|ghost)\b/g, '') }).d(x + r - s / 2, y + r - s / 2) };
  const all = V([tile, lab, sub], { gap: 3 });
  return { w: all.w, h: all.h, r, d: (x, y) => `<g class="${(popc(cls) + clk(o)).trim()}"${actA(o)}${/\boff\b/.test(cls) ? ' style="opacity:.35"' : ''}>${all.d(x, y)}</g>` };
}

// ---- networks: nodes on a grid, links between them
// Net({nodes: {id: {at: [col, row], icon, label, sub, cls, k}}, links: [{a, b, label, cls, dash, both, pkt, lpos}], zones: [{from: [c, r], to: [c, r], label, cls}]}, o)
// pkt: 0..1 puts a packet dot along the link from a to b (use per frame to animate). lpos: 0..1 places the label (default .5).
// o.cw: column width (default 132), o.rh: row height (default 108)
function Net(spec, o = {}) {
  const cwid = o.cw || 132, rh = o.rh || 108, nodes = spec.nodes || {};
  const ids = Object.keys(nodes);
  const cols = Math.max(...ids.map((i) => nodes[i].at[0])) + 1, rows = Math.max(...ids.map((i) => nodes[i].at[1])) + 1;
  const zpad = (spec.zones || []).length ? 14 : 0;
  const W = cols * cwid + zpad * 2, Hh = rows * rh + zpad * 2;
  const built = Object.fromEntries(ids.map((i) => { const n = nodes[i]; return [i, Node(n.icon, n.label, { sub: n.sub, cls: n.cls, k: n.k, size: n.size, lw: cwid - 14, set: n.set, tog: n.tog })]; }));
  return Raw(W, Hh, (x, y) => {
    const X0 = x + zpad, Y0 = y + zpad;
    const ctr = (i) => { const n = nodes[i], b = built[i]; return [X0 + n.at[0] * cwid + cwid / 2, Y0 + n.at[1] * rh + 8 + b.r]; };
    let s = '';
    for (const z of spec.zones || []) {
      const x1 = X0 + z.from[0] * cwid + 4 - zpad + 6, y1 = Y0 + z.from[1] * rh - zpad + 2, x2 = X0 + (z.to[0] + 1) * cwid - 4 + zpad - 6, y2 = Y0 + (z.to[1] + 1) * rh + zpad - 6;
      s += `<g class="${popc(z.cls).trim()}"><rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" rx="10" class="zone ${z.cls || ''}"/>` + (z.label ? `<text x="${x1 + 9}" y="${y1 + 14}" font-size="11" class="bold ${tcl(z.cls) || 'dim'}"${kA(z.k)}>${esc(z.label)}</text>` : '') + '</g>';
    }
    for (const l of spec.links || []) {
      const [ax, ay] = ctr(l.a), [bx, by] = ctr(l.b), L = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / L, uy = (by - ay) / L;
      const ra = built[l.a].r + 4, rb = built[l.b].r + 6, cl = l.cls || '';
      let x1 = ax + ux * ra, y1 = ay + uy * ra, x2 = bx - ux * rb, y2 = by - uy * rb;
      const below = (i) => Y0 + nodes[i].at[1] * rh + 8 + built[i].h + 4;
      if (uy > 0.55) { const yb = below(l.a); x1 = ax + (ux / uy) * (yb - ay); y1 = yb; }
      if (uy < -0.55) { const yb = below(l.b) + 4; x2 = bx + (ux / uy) * (yb - by); y2 = yb; }
      const arrow = l.plain ? '' : ` marker-end="url(#${mkr(cl)})"` + (l.both ? ` marker-start="url(#${mkr(cl)})"` : '');
      s += `<g class="${(popc(cl) + clk(l)).trim()}"${actA(l)}>` + (clk(l) ? `<path d="M${x1} ${y1} L${x2} ${y2}" class="hit"/>` : '') + `<path d="M${x1} ${y1} L${x2} ${y2}" class="ln ${cl}"${l.dash ? ' stroke-dasharray="5 4"' : ''}${arrow}${l.k ? kA(l.k) : ''}/>`;
      if (l.pkt != null) { const px = x1 + (x2 - x1) * l.pkt, py = y1 + (y2 - y1) * l.pkt; s += `<circle cx="${px}" cy="${py}" r="6" class="pkt ${cl}"/>`; }
      if (l.label) {
        const t = l.lpos ?? 0.5, lx = x1 + (x2 - x1) * t, ly = y1 + (y2 - y1) * t, horiz = Math.abs(uy) < 0.3;
        const ls = String(l.label).split('\n');
        ls.forEach((ln, i) => { s += `<text x="${lx + (horiz ? 0 : 8)}" y="${ly + (horiz ? -7 - (ls.length - 1 - i) * 13 : 4 + (i - (ls.length - 1) / 2) * 13)}" text-anchor="${horiz ? 'middle' : 'start'}" font-size="11.5" class="${tcl(cl) || 'dim'}" style="${halo}">${esc(ln)}</text>`; });
      }
      s += '</g>';
    }
    for (const i of ids) { const n = nodes[i], b = built[i]; s += b.d(X0 + n.at[0] * cwid + (cwid - b.w) / 2, Y0 + n.at[1] * rh + 8); }
    return s;
  });
}

// ---- sequence diagram: lanes across the top, messages down the page
// Seq(lanes, msgs, f, o): lanes [[label, k, icon?]]; msgs [{a, b, label, ret, cls, self, note}] (a, b are lane indices).
// Shows messages 0..f, highlights message f. o.all shows every message without highlight. o.gx: lane spacing, o.rh: row height
function Seq(lanes, msgs, f, o = {}) {
  const lw = o.lw || Math.max(92, ...lanes.map((l) => cw(l[0], 12.5, false, true) + 20)), gx = o.gx || Math.max(150, lw + 30), rh = o.rh || 34, top = lanes.some((l) => l[2]) ? 66 : 32;
  const W = lw + (lanes.length - 1) * gx + (o.tw || 0), Hh = top + 16 + msgs.length * rh;
  const show = o.all ? msgs.length - 1 : f;
  return Raw(W, Hh, (x, y) => {
    const X = (i) => x + lw / 2 + i * gx;
    let s = '';
    lanes.forEach(([nm, k, ic], i) => {
      s += `<path d="M${X(i)} ${y + top - 4} V${y + Hh}" class="ln" stroke-dasharray="2 4" style="opacity:.55"/>`;
      if (ic) s += Icon(ic, { size: 26 }).d(X(i) - 13, y);
      s += `<rect x="${X(i) - lw / 2}" y="${y + top - 30}" width="${lw}" height="26" rx="6" class="bx"${kA(k)}/><text x="${X(i)}" y="${y + top - 12.5}" text-anchor="middle" font-size="12.5" class="bold"${kA(k)}>${esc(nm)}</text>`;
    });
    msgs.forEach((m, k) => {
      if (k > show) return;
      const yy = y + top + 22 + k * rh, cur = !o.all && k === f, cl = cur ? (m.cls || 'acc') : (m.keep || (o.all ? m.cls || '' : '')), pc = cur ? ' pop' : '';
      if (m.note != null) {
        const nx = X(m.a), lab = esc(m.note);
        s += `<g class="${pc.trim()}"><text x="${nx}" y="${yy + 4}" text-anchor="middle" font-size="12" class="${ocl(cl) || 'dim'} bold" style="${halo}">${lab}</text></g>`;
      } else if (m.self != null) {
        s += `<g class="${pc.trim()}"><rect x="${X(m.a) - 5}" y="${yy - 10}" width="10" height="20" rx="2" class="bx ${cl}"/><text x="${X(m.a) + (m.left ? -12 : 12)}" y="${yy + 4}" text-anchor="${m.left ? 'end' : 'start'}" font-size="12" class="mono ${ocl(cl)}" style="${halo}">${esc(m.self)}</text></g>`;
      } else {
        const dir = m.b > m.a ? 1 : -1, x1 = X(m.a) + 4 * dir, x2 = X(m.b) - 5 * dir;
        s += `<g class="${pc.trim()}"><path d="M${x1} ${yy} H${x2}" class="ln ${cl}"${m.ret ? ' stroke-dasharray="5 3"' : ''} marker-end="url(#${mkr(cl)})"/><text x="${(X(m.a) + X(m.b)) / 2}" y="${yy - 6}" text-anchor="middle" font-size="12" class="${m.mono === false ? '' : 'mono'} ${ocl(cl)}" style="${halo}"${kA(m.k)}>${esc(m.label)}</text></g>`;
      }
      if (m.time) s += `<text x="${X(lanes.length - 1) + lw / 2 + 8}" y="${yy + 4}" font-size="11.5" class="mono ${cur ? 'accT' : 'dim'}">${esc(m.time)}</text>`;
    });
    return s;
  });
}

// ---- stages: a chain of steps (kill chain, IR phases, intelligence cycle)
// Stages(items, o): items [string | {s, sub, k, cls}]; o.on (index highlighted acc), o.done (indices < on drawn blu), o.cls(i) custom class,
// o.bw (box width, default 104), o.perRow (wrap), o.loop (arrow from last back to first, drawn as a return line)
function Stages(items, o = {}) {
  const it = items.map((x) => (typeof x === 'string' ? { s: x } : x));
  const bw = o.bw || 104, g = o.gap ?? 22, per = o.perRow || it.length;
  const boxes = it.map((x, i) => {
    let cls = x.cls || (o.cls ? o.cls(i) : o.on === i ? 'acc pop' : o.done && o.on != null && i < o.on ? 'blu' : o.on != null && o.dimRest && i > o.on ? 'off' : '');
    return Box(x.s, { w: bw, wrap: bw - 14, size: 12.5, cls, k: x.k, sub: x.sub, set: x.set, tog: x.tog });
  });
  const bh = Math.max(...boxes.map((b) => b.h)), rows = Math.ceil(it.length / per), rg = 26;
  const W = Math.min(per, it.length) * (bw + g) - g, Hh = rows * bh + (rows - 1) * rg + (o.loop ? 22 : 0);
  return Raw(W, Hh, (x, y) => {
    let s = '';
    boxes.forEach((b, i) => {
      const r = Math.floor(i / per), c = i % per, bx = x + c * (bw + g), by = y + r * (bh + rg);
      s += b.d(bx, by + (bh - b.h) / 2);
      if (i < it.length - 1) {
        if (c < per - 1) s += `<path d="M${bx + bw + 3} ${by + bh / 2} H${bx + bw + g - 4}" class="ln" marker-end="url(#cbN)"/>`;
        else s += `<path d="M${bx + bw / 2} ${by + bh + 3} V${by + bh + 10} H${x + bw / 2} V${by + bh + rg - 4}" class="ln" fill="none" marker-end="url(#cbN)"/>`;
      }
    });
    if (o.loop) { const ly = y + Hh - 6, lastX = x + ((it.length - 1) % per) * (bw + g) + bw / 2; s += `<path d="M${lastX} ${y + rows * bh + (rows - 1) * rg + 2} V${ly} H${x + bw / 2} V${y + bh + 4}" class="ln" fill="none" marker-end="url(#cbN)"/>`; }
    return s;
  });
}

// ---- vertical timeline: dated events, newest or oldest first as given
// Timeline(events, o): events [{t, s, sub, cls, k}]; o.on (index highlighted), o.upto (show only events 0..upto), o.width (default 560), o.tw (date column width)
function Timeline(events, o = {}) {
  const W = o.width || 460, tw = o.tw || Math.max(...events.map((e) => cw(e.t, 12, true))) + 8, tx = tw + 18, textW = W - tx - 8;
  const rows = events.map((e) => {
    const L = wrap(e.s, textW, 13.5, false, true), S = e.sub ? wrap(e.sub, textW, 12) : [];
    return { e, L, S, h: Math.max(26, L.length * 18 + S.length * 16 + 10) };
  });
  const Hh = rows.reduce((a, r) => a + r.h, 0);
  return Raw(W, Hh, (x, y) => {
    let s = `<path d="M${x + tw + 8} ${y + 8} V${y + Hh - 8}" class="ln" style="opacity:.5"/>`, cy = y;
    rows.forEach((r, i) => {
      const hidden = o.upto != null && i > o.upto, on = o.on === i, cls = on ? 'acc' : r.e.cls || '';
      if (hidden) s += `<g class="later"><text x="${x + tw}" y="${cy + 14}" text-anchor="end" font-size="12" class="mono dim">${esc(r.e.t)}</text><circle cx="${x + tw + 8}" cy="${cy + 9.5}" r="4.5" class="dot"/>` + r.L.map((l, k) => `<text x="${x + tx}" y="${cy + 14 + k * 18}" font-size="13.5" class="bold">${esc(l)}</text>`).join('') + r.S.map((l, k) => `<text x="${x + tx}" y="${cy + 14 + r.L.length * 18 + k * 16}" font-size="12" class="dim">${esc(l)}</text>`).join('') + '</g>';
      else {
        s += `<g class="${(on ? 'pop' : '') + clk(r.e)}"${actA(r.e)}>` + (clk(r.e) ? `<rect x="${x}" y="${cy}" width="${W}" height="${r.h}" class="hitbox"/>` : '') + `<text x="${x + tw}" y="${cy + 14}" text-anchor="end" font-size="12" class="mono ${on ? 'accT' : 'dim'}">${esc(r.e.t)}</text>`;
        s += `<circle cx="${x + tw + 8}" cy="${cy + 9.5}" r="${on ? 6 : 4.5}" class="dot ${cls}"/>`;
        r.L.forEach((l, k) => { s += `<text x="${x + tx}" y="${cy + 14 + k * 18}" font-size="13.5" class="bold ${ocl(cls)}"${kA(r.e.k)}>${esc(l)}</text>`; });
        r.S.forEach((l, k) => { s += `<text x="${x + tx}" y="${cy + 14 + r.L.length * 18 + k * 16}" font-size="12" class="dim">${esc(l)}</text>`; });
        s += '</g>';
      }
      cy += r.h;
    });
    return s;
  });
}

// ---- layers: stacked bands (Purdue model, network zones, defence in depth)
// Layers(levels, o): levels [{label, sub, items: [[icon, text]], cls, k}] top to bottom; o.on (index highlighted), o.width (default 600),
// o.cuts [{at: i, label, cls}] draws a boundary line under band i (a firewall, a DMZ edge)
function Layers(levels, o = {}) {
  const W = o.width || 600, lw = o.lw || 150, bh = o.bh || 62, g = 6;
  const cuts = o.cuts || [];
  const Hh = levels.length * (bh + g) - g + cuts.length * 16;
  return Raw(W, Hh, (x, y) => {
    let s = '', cy = y;
    levels.forEach((lv, i) => {
      const cls = o.on === i ? 'acc pop' : lv.cls || '';
      s += `<g class="${(popc(cls) + clk(lv)).trim()}"${actA(lv)}><rect x="${x}" y="${cy}" width="${W}" height="${bh}" rx="8" class="band ${cls}"${kA(lv.k)}/>`;
      const L = wrap(lv.label, lw - 16, 13, false, true);
      const tH = L.length * 16 + (lv.sub ? 15 : 0);
      L.forEach((l, k) => { s += `<text x="${x + 12}" y="${cy + (bh - tH) / 2 + 12 + k * 16}" font-size="13" class="bold ${tcl(cls)}"${kA(lv.k)}>${esc(l)}</text>`; });
      if (lv.sub) s += `<text x="${x + 12}" y="${cy + (bh - tH) / 2 + 12 + L.length * 16}" font-size="11" class="dim">${esc(lv.sub)}</text>`;
      let ix = x + lw;
      for (const [ic, txt, ik] of lv.items || []) {
        const tw = Math.max(36, cw(txt, 11)), slot = tw + 18;
        if (ix + slot > x + W) break;
        s += Icon(ic, { size: 24, cls: /acc/.test(cls) ? 'acc' : '', k: ik }).d(ix + slot / 2 - 12, cy + 8);
        s += `<text x="${ix + slot / 2}" y="${cy + bh - 10}" text-anchor="middle" font-size="11"${kA(ik)}>${esc(txt)}</text>`;
        ix += slot;
      }
      s += '</g>';
      cy += bh + g;
      const cut = cuts.find((c) => c.at === i);
      if (cut) {
        s += `<g class="${(popc(cut.cls) + clk(cut)).trim()}"${actA(cut)}>` + (clk(cut) ? `<rect x="${x}" y="${cy - 4}" width="${W}" height="18" class="hitbox"/>` : '') + `<path d="M${x} ${cy + 5} H${x + W}" class="ln ${cut.cls || 'acc'}"${cut.dash ? ' stroke-dasharray="6 5"' : ''} style="stroke-width:3"/>` + (cut.label ? `<text x="${x + W - 6}" y="${cy + 1}" text-anchor="end" font-size="11" class="bold ${tcl(cut.cls || 'acc')}" style="${halo}">${esc(cut.label)}</text>` : '') + '</g>';
        cy += 16;
      }
    });
    return s;
  });
}

// ---- bytes: a packet or file laid out byte by byte
// Bytes(fields, o): fields [{b: '00 01' | ['00', '01'], label, sub, cls, k}]; o.on (index highlighted), o.perRow (bytes per row, default 12)
function Bytes(fields, o = {}) {
  const bw = o.bw || 34, per = o.perRow || 12, bh = 28;
  const flat = [];
  fields.forEach((f, fi) => [].concat(typeof f.b === 'string' ? f.b.trim().split(/\s+/) : f.b).forEach((b) => flat.push({ b, fi })));
  const rows = Math.ceil(flat.length / per), labH = 74, rowH = bh + labH;
  const W = Math.min(per, flat.length) * bw, Hh = rows * rowH;
  return Raw(W, Hh, (x, y) => {
    let s = '';
    flat.forEach((c, i) => {
      const r = Math.floor(i / per), col = i % per, f = fields[c.fi], cls = o.on === c.fi ? 'acc' : f.cls || (o.on != null ? 'off' : '');
      s += `<g class="${clk(f).trim()}"${actA(f)}><rect x="${x + col * bw}" y="${y + r * rowH}" width="${bw - 2}" height="${bh}" rx="3" class="cl ${cls}"${kA(f.k)}/><text x="${x + col * bw + (bw - 2) / 2}" y="${y + r * rowH + 18.5}" text-anchor="middle" font-size="12.5" class="mono ${tcl(cls)}"${kA(f.k)}>${esc(c.b)}</text></g>`;
    });
    // field labels: one bracket per run of a field within a row; a label that would hit the previous one drops a line
    let i = 0, lastEnd = [-1e9, -1e9, -1e9], lastRow = -1;
    while (i < flat.length) {
      const fi = flat[i].fi, r = Math.floor(i / per); let j = i;
      while (j + 1 < flat.length && flat[j + 1].fi === fi && Math.floor((j + 1) / per) === r) j++;
      const f = fields[fi], x1 = x + (i % per) * bw + 2, x2 = x + (j % per) * bw + bw - 4, yb = y + r * rowH + bh + 5;
      const on = o.on === fi, cls = on ? 'acc' : '';
      s += `<path d="M${x1} ${yb} V${yb + 4} H${x2} V${yb}" class="ln ${cls}" fill="none"/>`;
      const size = 11.5, mid = (x1 + x2) / 2, lw = Math.max(f.label ? cw(f.label, size, false, true) : 0, f.sub ? cw(f.sub, 10.5) : 0);
      if (r !== lastRow) { lastEnd = [-1e9, -1e9, -1e9]; lastRow = r; }
      let lvl = 0; while (lvl < 2 && mid - lw / 2 < lastEnd[lvl] + 6) lvl++;
      lastEnd[lvl] = mid + lw / 2;
      const ly = yb + 17 + lvl * (f.sub ? 30 : 15);
      if (lvl) s += `<path d="M${mid} ${yb + 5} V${ly - 11}" class="ln ${cls}" style="opacity:.6"/>`;
      if (f.label) s += `<text x="${mid}" y="${ly}" text-anchor="middle" font-size="${size}" class="bold ${tcl(cls)}"${kA(f.k)}>${esc(f.label)}</text>`;
      if (f.sub) s += `<text x="${mid}" y="${ly + 14}" text-anchor="middle" font-size="10.5" class="dim">${esc(f.sub)}</text>`;
      i = j + 1;
    }
    return s;
  });
}

// ---- table: rows[0] is the header row. Cells: string or {s, cls, k, b (bold), mono}
// o.colW (array of widths, px; default from content, capped at o.maxCol = 220 and wrapped), o.hi {rowIndex: cls}, o.size (default 12.5)
function Table(rows, o = {}) {
  const size = o.size || 12.5, lh = size + 4, padX = 8, maxCol = o.maxCol || 220;
  const cell = (c) => (c == null ? { s: '' } : typeof c === 'object' ? c : { s: String(c) });
  const R = rows.map((r) => r.map(cell)), nc = Math.max(...R.map((r) => r.length));
  const colW = o.colW || [...Array(nc).keys()].map((j) => Math.min(maxCol, Math.max(...R.map((r, i) => (r[j] ? cw(r[j].s, size, r[j].mono, i === 0 || r[j].b) : 0))) + padX * 2 + 2));
  const lines = R.map((r, i) => r.map((c, j) => wrap(c.s, colW[j] - padX * 2, size, c.mono, i === 0 || c.b)));
  const rowH = lines.map((r) => Math.max(...r.map((l) => l.length)) * lh + 10);
  const W = colW.reduce((a, b) => a + b, 0), Hh = rowH.reduce((a, b) => a + b, 0);
  return Raw(W, Hh, (x, y) => {
    let s = '', cy = y;
    R.forEach((r, i) => {
      const hi = o.hi && o.hi[i], rc = i === 0 ? 'thead' : hi || '';
      if (i > 0 && (hi || o.zebra && i % 2 === 0)) s += `<rect x="${x}" y="${cy + 1}" width="${W}" height="${rowH[i] - 2}" rx="4" class="cl ${hi || 'zebra'}${popc(hi)}"/>`;
      let cx = x;
      r.forEach((c, j) => {
        s += `<g class="${clk(c).trim()}"${actA(c)}>`;
        if (c.cls || clk(c)) s += `<rect x="${cx + 2}" y="${cy + 2}" width="${colW[j] - 4}" height="${rowH[i] - 4}" rx="4" class="cl ${c.cls || 'hitbox'}"/>`;
        lines[i][j].forEach((l, k) => { s += `<text x="${cx + padX}" y="${cy + 5 + size + k * lh}" font-size="${size}" class="${i === 0 || c.b ? 'bold' : ''} ${c.mono ? 'mono' : ''} ${tcl(c.cls || (i > 0 ? hi : '')) || (i === 0 ? 'dim' : '')}"${kA(c.k)}>${esc(l)}</text>`; });
        s += '</g>';
        cx += colW[j];
      });
      cy += rowH[i];
      if (i === 0 || i < R.length - 1) s += `<path d="M${x} ${cy} H${x + W}" class="rule${i === 0 ? ' strong' : ''}"/>`;
    });
    return s;
  });
}

// ---- charts
// Bars(items, o): horizontal bars. items [{label, v, text, cls}]; o.max, o.width (bar area, default 260), o.title
function Bars(items, o = {}) {
  const W = o.width || 260, max = o.max || Math.max(...items.map((i) => Math.abs(i.v))), rh = o.rh || 24;
  const labW = Math.max(...items.map((i) => cw(i.label, 12.5))) + 12;
  const txW = Math.max(0, ...items.map((i) => cw(i.text ?? '', 12, true))) + 10;
  const w = labW + W + txW, h = items.length * rh;
  const core = Raw(w, h, (x, y) => items.map((it, i) => {
    const bw = Math.max(it.v === 0 ? 0 : 2, (W * Math.abs(it.v)) / max), cls = it.cls || '';
    return `<g class="${(popc(cls) + clk(it)).trim()}"${actA(it)}><text x="${x + labW - 8}" y="${y + i * rh + 16}" text-anchor="end" font-size="12.5" class="${ocl(cls)}"${kA(it.k)}>${esc(it.label)}</text><rect x="${x + labW}" y="${y + i * rh + 4}" width="${bw}" height="${rh - 8}" rx="2" class="bar ${cls}"/>` + (it.text != null ? `<text x="${x + labW + bw + 6}" y="${y + i * rh + 16}" font-size="12" class="mono ${ocl(cls) || 'dim'}">${esc(it.text)}</text>` : '') + '</g>';
  }).join(''));
  return o.title ? V([T(o.title, { size: 12, cls: 'dim' }), core], { gap: 6, align: 'left' }) : core;
}
// Split(items, o): one 100% bar split into shares, labels under it. items [{label, v, cls}]; o.width (default 520)
function Split(items, o = {}) {
  const W = o.width || 520, tot = items.reduce((a, i) => a + i.v, 0), bh = 26;
  let acc = 0; const segs = items.map((it) => { const s = { ...it, x0: (acc / tot) * W, w: (it.v / tot) * W }; acc += it.v; return s; });
  const labRows = segs.map((sg) => wrap(sg.label + (o.pct === false ? '' : ` ${Math.round((sg.v / tot) * 100)}%`), Math.max(sg.w - 4, 60), 11.5));
  const Hh = bh + 10 + Math.max(...labRows.map((l) => l.length)) * 14 + (o.stagger ? 30 : 0);
  return Raw(W, Hh, (x, y) => segs.map((sg, i) => {
    const cls = sg.cls || ['ink', 'acc', 'blu', 'off', ''][i % 5], ly = y + bh + 14 + (o.stagger && i % 2 ? 30 : 0);
    return `<g class="${(popc(cls) + clk(sg)).trim()}"${actA(sg)}><rect x="${x + sg.x0}" y="${y}" width="${Math.max(1, sg.w - 2)}" height="${bh}" rx="3" class="bar ${cls}"/>` + labRows[i].map((l, k) => `<text x="${x + sg.x0 + 2}" y="${ly + k * 14}" font-size="11.5" class="${tcl(cls) === 'invT' ? '' : tcl(cls)}"${kA(sg.k)}>${esc(l)}</text>`).join('') + '</g>';
  }).join(''));
}
// Scale(o): a number line with coloured bands and markers. o.min, o.max, o.width (default 520), o.bands [{from, to, label, cls}],
// o.marks [{v, label, cls}], o.ticks [values], o.fmt (value -> label)
function Scale(o = {}) {
  const W = o.width || 520, min = o.min ?? 0, max = o.max ?? 10, fmt = o.fmt || ((v) => String(v));
  const X = (v) => ((v - min) / (max - min)) * (W - 2) + 1, marks = o.marks || [];
  const mh = marks.length ? 34 : 4, Hh = mh + 22 + 34;
  return Raw(W, Hh, (x, y) => {
    let s = '';
    const by = y + mh;
    for (const b of o.bands || []) {
      const cls = b.cls || '';
      s += `<g class="${popc(cls).trim()}"><rect x="${x + X(b.from)}" y="${by}" width="${Math.max(1, X(b.to) - X(b.from) - 2)}" height="20" rx="3" class="bar ${cls}"/><text x="${x + (X(b.from) + X(b.to)) / 2}" y="${by + 36}" text-anchor="middle" font-size="11.5" class="${tcl(cls) === 'invT' ? '' : tcl(cls)}"${kA(b.k)}>${esc(b.label || '')}</text></g>`;
    }
    for (const t of o.ticks || []) s += `<text x="${x + X(t)}" y="${by + 50}" text-anchor="middle" font-size="10.5" class="mono dim">${esc(fmt(t))}</text>`;
    marks.forEach((m) => {
      const cls = m.cls || 'acc', mx = x + X(m.v);
      s += `<g class="${popc(cls).trim()}"><path d="M${mx} ${y + 18} V${by - 3}" class="ln ${cls}" marker-end="url(#${mkr(cls)})"/><text x="${mx}" y="${y + 12}" text-anchor="${mx - x < 60 ? 'start' : W - (mx - x) < 60 ? 'end' : 'middle'}" font-size="12" class="bold ${ocl(cls)}" style="${halo}">${esc(m.label)}</text></g>`;
    });
    return s;
  });
}
// Grid(rowLabels, colLabels, cells, o): a grid of coloured cells. cells[r][c] = cls string or {cls, s}; o.cs (cell size, default 28)
function Grid(rowLabels, colLabels, cells, o = {}) {
  const cs = o.cs || 28, cwd = o.cwd || cs, labW = Math.max(0, ...rowLabels.map((l) => cw(l, 12))) + 10;
  const colH = colLabels.length ? 18 : 0, W = labW + colLabels.length * cwd, Hh = colH + rowLabels.length * cs;
  return Raw(Math.max(W, labW + (cells[0] || []).length * cwd), Hh, (x, y) => {
    let s = '';
    colLabels.forEach((c, j) => { s += `<text x="${x + labW + j * cwd + cwd / 2}" y="${y + 12}" text-anchor="middle" font-size="11" class="dim">${esc(c)}</text>`; });
    rowLabels.forEach((r, i) => {
      s += `<text x="${x + labW - 8}" y="${y + colH + i * cs + cs / 2 + 4}" text-anchor="end" font-size="12">${esc(r)}</text>`;
      (cells[i] || []).forEach((c, j) => {
        const cc = typeof c === 'object' && c ? c : { cls: c || '' };
        s += `<rect x="${x + labW + j * cwd + 1}" y="${y + colH + i * cs + 1}" width="${cwd - 3}" height="${cs - 3}" rx="3" class="cl ${cc.cls}"/>`;
        if (cc.s != null) s += `<text x="${x + labW + j * cwd + cwd / 2}" y="${y + colH + i * cs + cs / 2 + 4}" text-anchor="middle" font-size="11" class="mono ${tcl(cc.cls)}">${esc(cc.s)}</text>`;
      });
    });
    return s;
  });
}
// Stat(value, label, o): a big number with a label under it. o.cls colours the number
function Stat(value, label, o = {}) {
  const size = o.size || 34, v = T(value, { size, cls: 'stat ' + (ocl(o.cls) || ''), k: o.k }), l = Lines(label, { size: 12, center: true, maxW: o.lw || 150, cls: 'dim' });
  return V([v, l], { gap: 2 });
}
// Doc(title, rows, o): a document, message or screen. rows [string | {s, cls, mono, b}]; o.width (default 440), o.icon, o.tag (pill text at the right of the title bar)
function Doc(title, rows, o = {}) {
  const W = o.width || 440, pad = 12, size = o.size || 12.5, lh = size + 6;
  const R = rows.map((r) => (typeof r === 'string' ? { s: r } : r));
  const L = R.map((r) => ({ r, ls: r.s === '' ? [''] : wrap(r.s, W - pad * 2, size, r.mono ?? o.mono, r.b) }));
  const th = 30, Hh = th + 10 + L.reduce((a, l) => a + l.ls.length * lh, 0) + 8;
  return Raw(W, Hh, (x, y) => {
    let s = `<rect x="${x}" y="${y}" width="${W}" height="${Hh}" rx="8" class="bx ${o.cls || ''}"/><path d="M${x} ${y + th} H${x + W}" class="rule"/>`;
    let tx = x + pad;
    if (o.icon) { s += Icon(o.icon, { size: 18 }).d(x + 9, y + 6); tx += 22; }
    s += `<text x="${tx}" y="${y + 19.5}" font-size="12.5" class="bold">${esc(title)}</text>`;
    if (o.tag) { const p = Pill(o.tag, { cls: o.tagCls || 'acc', size: 10.5 }); s += p.d(x + W - p.w - 8, y + 5); }
    let cy = y + th + 8;
    L.forEach(({ r, ls }) => {
      s += `<g class="${clk(r).trim()}"${actA(r)}>`;
      if ((r.cls && /acc|blu/.test(r.cls)) || clk(r)) s += `<rect x="${x + 4}" y="${cy - 1}" width="${W - 8}" height="${ls.length * lh + 2}" rx="4" class="cl ${r.cls && /acc|blu/.test(r.cls) ? r.cls : 'hitbox'}"/>`;
      ls.forEach((l) => { s += `<text x="${x + pad}" y="${cy + size}" font-size="${size}" class="${(r.mono ?? o.mono) ? 'mono' : ''} ${r.b ? 'bold' : ''} ${tcl(r.cls)} ${r.dim ? 'dim' : ''}"${kA(r.k)}>${esc(l)}</text>`; cy += lh; });
      s += '</g>';
    });
    return s;
  });
}

// wrap a drawable in an <svg>
function svg(item) {
  const pad = 10, W = Math.ceil(item.w + pad * 2), Hh = Math.ceil(item.h + pad * 2);
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" style="width:min(${W}px,100%)" role="img">${item.d(pad, pad)}</svg>`;
}
