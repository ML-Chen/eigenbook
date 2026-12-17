// How industrial control systems work (track: ot). Running example: the Hilltop tank at pump station 3 of the
// made-up Alder Valley Water District. Local helpers below draw what the kit does not have: a tank, ladder rungs,
// a time-series chart, a vertical level gauge and a ring of polled pump stations.

// ---- small formatting helpers
const HM = (t) => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
const PYF = (v) => (Number.isInteger(v) ? v.toFixed(1) : String(v)); // how Python prints a float
const PYB = (b) => (b ? 'True' : 'False');
const PYR = (v, d) => PYF(parseFloat(v.toFixed(d))); // Python's round(v, d), printed
const HALO_S = 'paint-order:stroke;stroke:var(--fig);stroke-width:4px;stroke-linejoin:round;';
const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'start'}" font-size="${o.size || 11.5}" class="${o.cls || ''}"${o.halo ? ` style="${HALO_S}"` : ''}>${esc(s)}</text>`;

// ---- the tank model: one PLC scan per simulated minute (matches the Python in the art exactly)
function tankSim(p) {
  let START = p.start, STOP = p.stop, level = 62, pump = false, trip = false, seen = null, restored = null, event = null;
  const tr = [];
  for (let t = 0; t <= 210; t++) {
    if (level <= START) pump = true;
    if (level >= STOP) pump = false;
    const alarm = !!p.alarms && (level >= 95 || level <= 15);
    if (t < 210) {
      if (alarm && !p.spoof && seen === null) seen = t;
      if (seen !== null && t === seen + p.resp) { START = 40; STOP = 90; restored = t; }
    }
    if (p.float) trip = level >= 97 || (trip && level > 94);
    const run = pump && !trip;
    tr.push({ t, level, run, alarm, trip });
    if (t === 210) break;
    level += (run ? 1 : 0) - 0.5;
    if (!event && level >= 100) event = { kind: 'overflow', t };
    if (!event && level <= 0) event = { kind: 'empty', t };
    level = Math.min(100, Math.max(0, level));
  }
  return { tr, seen, restored, event, end: tr[210].level };
}
const simOut = (r) => (r.event ? `${r.event.kind} at minute ${r.event.t}` : `level at 3:30 = ${PYF(r.end)}`);
const tankPy = (s, fl, r) => [
  `START, STOP = ${s.start}, ${s.stop}        # PLC setpoints, % full`,
  `ALARMS, SPOOF = ${PYB(s.alarms)}, ${PYB(s.spoof)}  # alarm logic on? HMI spoofed?`,
  `RESPONSE = ${s.resp}                # minutes from alarm to operator fix`,
  ...(fl ? [`FLOAT = ${PYB(s.float)}              # hardwired switch: pump off at 97%`] : []),
  'def scan(level, pump):        # one PLC scan: inputs in, outputs out',
  '    if level <= START: pump = True',
  '    if level >= STOP: pump = False',
  '    return pump, ALARMS and (level >= 95 or level <= 15)',
  `level, pump, seen${fl ? ', trip' : ''} = 62.0, False, None${fl ? ', False' : ''}`,
  'for t in range(210):          # one pass per simulated minute',
  '    pump, alarm = scan(level, pump)',
  '    if alarm and not SPOOF and seen is None: seen = t   # operator sees it',
  '    if seen is not None and t == seen + RESPONSE: START, STOP = 40, 90',
  ...(fl ? ['    if FLOAT: trip = level >= 97 or (trip and level > 94)'] : []),
  `    level += (1.0 if pump${fl ? ' and not trip' : ''} else 0.0) - 0.5   # pump in, customers out`,
  "    if level >= 100: print('overflow at minute', t); break",
  "    if level <= 0: print('empty at minute', t); break",
  "else: print('level at 3:30 =', level)",
  `# prints: ${simOut(r)}`,
].join('\n');

// ---- the chlorine loop: integral control of a dosing pump (matches the Python in the art exactly)
function clSim(sp, off) {
  let speed = 20, c = 1;
  const pts = [[0, c]], meas = [[0, c - off]];
  for (let m = 1; m <= 60; m++) {
    const measured = c - off;
    speed += 2 * (sp - measured);
    speed = Math.min(100, Math.max(0, speed));
    c += (0.06 * speed - c) / 6;
    pts.push([m, c]); meas.push([m, c - off]);
  }
  return { speed, c, pts, meas };
}

// ---- drawings
// a time-series chart: o.x0..x1, o.y0..y1, o.series [{pts, cls, dash}], o.lines [{v, label, cls, left}], o.cur, o.marks [{t, v, label, cls}]
function Chart(o) {
  const W = o.w || 440, Hh = o.h || 170, L = 38, R = 6, Tp = 8, B = 22;
  const X = (t) => L + ((t - o.x0) / (o.x1 - o.x0)) * (W - L - R);
  const Y = (v) => Tp + (1 - (Math.min(o.y1, Math.max(o.y0, v)) - o.y0) / (o.y1 - o.y0)) * (Hh - Tp - B);
  return Raw(W, Hh, (x, y) => {
    let s = `<path d="M${x + L} ${y + Tp} V${y + Hh - B} H${x + W - R}" class="ln"/>`;
    for (const v of o.yt || []) s += txt(x + L - 5, y + Y(v) + 4, o.yf ? o.yf(v) : String(v), { a: 'end', size: 11, cls: 'mono dim' });
    for (const [t, lab] of o.xt || []) s += txt(x + X(t), y + Hh - 5, lab, { a: 'middle', size: 11, cls: 'mono dim' });
    for (const h of o.lines || []) {
      if (h.v < o.y0 || h.v > o.y1) continue;
      const yy = y + Y(h.v);
      s += `<path d="M${x + L} ${yy} H${x + W - R}" class="ln ${h.cls || ''}" stroke-dasharray="4 4" style="stroke-width:1.3;opacity:.85"/>`;
      if (h.label) s += txt(h.left ? x + L + 4 : x + W - R - 2, yy - 4, h.label, { a: h.left ? 'start' : 'end', size: 11, cls: h.cls === 'acc' ? 'accT' : h.cls === 'blu' ? 'bluT' : 'dim', halo: true });
    }
    for (const sr of o.series || []) {
      if (sr.pts.length < 2) continue;
      s += `<path d="M${sr.pts.map(([t, v]) => `${(x + X(t)).toFixed(1)} ${(y + Y(v)).toFixed(1)}`).join(' L')}" class="ln ${sr.cls || 'ink'}"${sr.dash ? ` stroke-dasharray="${sr.dash}"` : ''}/>`;
    }
    if (o.cur != null) s += `<path d="M${x + X(o.cur)} ${y + Tp} V${y + Hh - B}" class="ln" stroke-dasharray="2 3"/>`;
    for (const m of o.marks || []) {
      s += `<circle cx="${x + X(m.t)}" cy="${y + Y(m.v)}" r="4.5" class="dot ${m.cls || 'acc'}"/>`;
      if (m.label) s += txt(x + X(m.t) + (m.t > (o.x0 + o.x1) / 2 ? -7 : 7), y + Y(m.v) + 16, m.label, { a: m.t > (o.x0 + o.x1) / 2 ? 'end' : 'start', size: 11.5, cls: 'bold ' + (m.cls === 'blu' ? 'bluT' : 'accT'), halo: true });
    }
    return s;
  });
}

// the Hilltop tank: level fill, setpoint lines on the left, alarm lines on the right, the pump underneath
function TankPic(r, o) {
  const W = 196, Hh = 222, tx = 62, tw = 76, top = 16, th = 160;
  const Y = (v) => top + th * (1 - Math.min(100, Math.max(0, v)) / 100);
  return Raw(W, Hh, (x, y) => {
    let s = `<rect x="${x + tx}" y="${y + top}" width="${tw}" height="${th}" rx="4" class="bx"/>`;
    s += `<rect x="${x + tx + 2}" y="${y + Y(r.level)}" width="${tw - 4}" height="${Math.max(0, y + top + th - 2 - (y + Y(r.level)))}" rx="2" class="cl blu"/>`;
    const sp = (v, lab, cls) => {
      if (v > 100) return txt(x + tx - 6, y + top - 2, lab + ' ▲', { a: 'end', size: 11, cls: 'bold accT' });
      return `<path d="M${x + tx - 4} ${y + Y(v)} H${x + tx + tw}" class="ln ${cls}" stroke-dasharray="4 3" style="stroke-width:1.4"/>` + txt(x + tx - 6, y + Y(v) + 4, lab, { a: 'end', size: 11, cls: cls === 'acc' ? 'bold accT' : 'bluT' });
    };
    s += sp(o.start, 'start ' + o.start, o.start === 40 ? 'blu' : 'acc');
    s += sp(o.stop, 'stop ' + o.stop, o.stop === 90 ? 'blu' : 'acc');
    for (const [v, lab] of [[95, 'alarm 95'], [15, 'alarm 15']]) s += `<path d="M${x + tx} ${y + Y(v)} H${x + tx + tw + 4}" class="ln acc" stroke-dasharray="1 3" style="stroke-width:1.6"/>` + txt(x + tx + tw + 6, y + Y(v) + 4, lab, { size: 11, cls: 'accT' });
    s += txt(x + tx + tw / 2, y + top + th / 2 + 6, (Number.isInteger(r.level) ? r.level : r.level.toFixed(1)) + '%', { a: 'middle', size: 17, cls: 'bold', halo: true });
    if (o.spill) s += `<path d="M${x + tx + tw} ${y + top + 3} q 12 2 14 18 M${x + tx + tw + 5} ${y + top + 1} q 14 4 16 30" class="ln blu"/>` + txt(x + tx + tw + 4, y + top + 46, 'spilling', { size: 11, cls: 'bold accT' });
    if (o.dry) s += txt(x + tx + tw / 2, y + top + th - 8, 'empty', { a: 'middle', size: 11.5, cls: 'bold accT', halo: true });
    s += Icon('pump', { size: 28, cls: r.run ? 'blu' : '' }).d(x + tx + 4, y + top + th + 14);
    s += txt(x + tx + 38, y + top + th + 33, r.run ? 'pump on' : 'pump off', { size: 12, cls: 'bold ' + (r.run ? 'bluT' : 'dim') });
    return s;
  });
}

// a vertical level gauge with labelled lines; o.marks [{v, label, cls}], o.bracket {from, to, label}
function Gauge(o) {
  const W = o.w || 330, Hh = o.h || 300, bx = o.bracket ? 96 : 40, bw = 44, top = 10, bh = Hh - 20;
  const Y = (v) => top + bh * (1 - v / 100);
  return Raw(W, Hh, (x, y) => {
    let s = `<rect x="${x + bx}" y="${y + top}" width="${bw}" height="${bh}" rx="4" class="bx"/>`;
    for (const b of o.bands || []) s += `<rect x="${x + bx + 2}" y="${y + Y(b.to)}" width="${bw - 4}" height="${Y(b.from) - Y(b.to)}" class="cl ${b.cls}"/>`;
    if (!o.bracket) for (const v of [0, 50, 100]) s += txt(x + bx - 6, y + Y(v) + 4, v + '%', { a: 'end', size: 11, cls: 'mono dim' });
    for (const m of o.marks || []) {
      const yy = y + Y(m.v), c = m.cls || '';
      s += `<path d="M${x + bx} ${yy} H${x + bx + bw + 14}" class="ln ${c}" style="stroke-width:2"/>`;
      s += txt(x + bx + bw + 20, yy + 4, m.label, { size: 12, cls: (c === 'acc' ? 'accT' : c === 'blu' ? 'bluT' : '') + (m.b ? ' bold' : '') });
    }
    if (o.bracket) {
      const b = o.bracket, y1 = y + Y(b.to), y2 = y + Y(b.from), bxr = x + bx - 14;
      s += `<path d="M${bxr + 8} ${y1} H${bxr} V${y2} H${bxr + 8}" class="ln acc"/>`;
      s += txt(bxr - 5, (y1 + y2) / 2 + 4, b.label, { a: 'end', size: 12, cls: 'bold accT', halo: true });
    }
    return s;
  });
}

// ladder rungs for the Hilltop pump: st {a: level<=start, b: pump on last scan, c: level>=stop, d: level>=95, e: level<=15}
function Ladder(st, start, stop) {
  const W = 440, Hh = 246;
  return Raw(W, Hh, (x, y) => {
    const L = x + 10, R = x + W - 10, xa = L + 78, xj = L + 172, xc = L + 252, xk = R - 62;
    const seg = (x1, y1, x2, y2, on) => `<path d="M${x1} ${y1} L${x2} ${y2}" class="ln ${on ? 'blu' : ''}"/>`;
    const contact = (cx, cy, closed, nc, label, lp) => {
      let s = closed ? `<rect x="${cx - 8}" y="${cy - 10}" width="16" height="20" class="cl blu" style="stroke:none"/>` : '';
      s += `<path d="M${cx - 8} ${cy - 11} V${cy + 11} M${cx + 8} ${cy - 11} V${cy + 11}" class="ln ${closed ? 'blu' : 'ink'}"/>`;
      if (nc) s += `<path d="M${cx - 12} ${cy + 10} L${cx + 12} ${cy - 10}" class="ln ${closed ? 'blu' : 'ink'}"/>`;
      return s + txt(cx, cy - 16, label, { a: 'middle', size: 11.5, cls: 'mono ' + (closed ? 'bluT' : ''), halo: true }) + (lp ? txt(cx, cy + 25, lp, { a: 'middle', size: 11, cls: 'dim' }) : '');
    };
    const coil = (cx, cy, on, label) => (on ? `<circle cx="${cx}" cy="${cy}" r="12" class="cl blu" style="stroke:none"/>` : '') +
      `<path d="M${cx - 5} ${cy - 12} A 14 14 0 0 0 ${cx - 5} ${cy + 12} M${cx + 5} ${cy - 12} A 14 14 0 0 1 ${cx + 5} ${cy + 12}" class="ln ${on ? 'blu' : 'ink'}"/>` +
      txt(cx, cy - 18, label, { a: 'middle', size: 12, cls: 'bold mono ' + (on ? 'bluT' : '') });
    let s = `<path d="M${L} ${y + 14} V${y + Hh - 6}" class="ln blu" style="stroke-width:3"/><path d="M${R} ${y + 14} V${y + Hh - 6}" class="ln ink" style="stroke-width:3"/>`;
    // rung 1: (level <= start OR pump) AND NOT level >= stop -> PUMP
    const y1 = y + 46, y1b = y1 + 50, j1 = st.a || st.b, coil1 = j1 && !st.c;
    s += txt(L + 6, y1 - 30, 'rung 1', { size: 11, cls: 'dim' });
    s += seg(L, y1, xa - 8, y1, true) + contact(xa, y1, st.a, false, `level ≤ ${start}`) + seg(xa + 8, y1, xj, y1, st.a);
    s += seg(L, y1b, xa - 8, y1b, true) + contact(xa, y1b, st.b, false, 'PUMP', 'seal-in: on last scan') + seg(xa + 8, y1b, xj, y1b, st.b) + seg(xj, y1b, xj, y1, st.b);
    s += seg(xj, y1, xc - 8, y1, j1) + contact(xc, y1, !st.c, true, `level ≥ ${stop}`) + seg(xc + 8, y1, xk - 12, y1, coil1);
    s += coil(xk, y1, coil1, 'PUMP') + seg(xk + 12, y1, R, y1, coil1);
    // rung 2: level >= 95 OR level <= 15 -> ALARM
    const y2 = y + 180, y2b = y2 + 44, j2 = st.d || st.e;
    s += txt(L + 6, y2 - 30, 'rung 2', { size: 11, cls: 'dim' });
    s += seg(L, y2, xa - 8, y2, true) + contact(xa, y2, st.d, false, 'level ≥ 95') + seg(xa + 8, y2, xj, y2, st.d);
    s += seg(L, y2b, xa - 8, y2b, true) + contact(xa, y2b, st.e, false, 'level ≤ 15') + seg(xa + 8, y2b, xj, y2b, st.e) + seg(xj, y2b, xj, y2, st.e);
    s += seg(xj, y2, xk - 12, y2, j2) + coil(xk, y2, j2, 'ALARM') + seg(xk + 12, y2, R, y2, j2);
    return s;
  });
}

// the 14 pump stations around the control room; on = 0-based indices being polled now
function Ring(on, cycle) {
  const W = 380, Hh = 330, cx = W / 2, cy = Hh / 2 + 4, r = 132;
  return Raw(W, Hh, (x, y) => {
    let s = '';
    const pos = (i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 14; return [x + cx + r * Math.cos(a), y + cy + r * Math.sin(a)]; };
    for (let i = 0; i < 14; i++) {
      const [px, py] = pos(i), hot = on.includes(i);
      s += `<path d="M${x + cx} ${y + cy} L${px} ${py}" class="ln ${hot ? 'acc' : ''}" ${hot ? '' : 'stroke-dasharray="2 4" style="opacity:.5"'}/>`;
      if (hot) s += `<circle cx="${(x + cx + px) / 2}" cy="${(y + cy + py) / 2}" r="5" class="pkt acc"/>`;
    }
    s += `<circle cx="${x + cx}" cy="${y + cy}" r="34" class="tile ink"/>` + Icon('hmi', { size: 30, cls: 'inv' }).d(x + cx - 15, y + cy - 22);
    s += txt(x + cx, y + cy + 20, 'control', { a: 'middle', size: 11, cls: 'invT bold' });
    for (let i = 0; i < 14; i++) {
      const [px, py] = pos(i), hot = on.includes(i);
      s += `<circle cx="${px}" cy="${py}" r="16" class="tile ${hot ? 'acc' : ''}"/>` + txt(px, py + 4.5, String(i + 1), { a: 'middle', size: 12.5, cls: 'bold mono ' + (hot ? 'accT' : '') });
    }
    s += txt(x + 4, y + 14, 'pump stations 1-14', { size: 11.5, cls: 'dim' });
    s += txt(x + W - 4, y + 14, `full round: ${cycle} s`, { a: 'end', size: 11.5, cls: 'bold accT' });
    return s;
  });
}

// ---- data used by several steps
const IO = {
  lvl: { row: 1, cap: 'Level sensor → analog input AI-0: a signal proportional to the water depth, which the PLC scales to 0–100%. The PLC cannot tell a true reading from a false one.' },
  cl: { row: 2, cap: 'Chlorine analyzer → analog input AI-1: free chlorine in mg/L. The dosing loop in step 6 acts on this number.' },
  fb: { row: 3, cap: 'Pump running → digital input DI-0: a contact in the motor starter closes when the motor actually runs, so the PLC can tell a pump that was told to run but did not.' },
  pump: { row: 4, cap: 'Pump starter ← digital output DO-0: on or off. When the output turns on, a relay closes and the motor starts.' },
  dose: { row: 5, cap: 'Dosing pump ← analog output AO-0: a speed from 0 to 100%. More speed adds more chlorine to the water.' },
  horn: { row: 6, cap: 'Alarm horn ← digital output DO-1: a horn and light at the station. Alarms also go to the control room over the SCADA link.' },
};
const HIST = [
  ['2026-12-12 01:58:00', 'PS03.TANK_LVL', '62.0'],
  ['2026-12-12 01:58:00', 'PS03.PUMP_STOP_LVL', '90'],
  ['2026-12-12 01:58:12', 'PS03.PUMP_STOP_LVL', '120'],
  ['2026-12-12 01:58:13', 'PS03.ALARM_ENABLE', '0'],
  ['2026-12-12 02:42:00', 'PS03.TANK_LVL', '40.0'],
  ['2026-12-12 02:42:00', 'PS03.PUMP_RUN', '1'],
  ['2026-12-12 04:22:00', 'PS03.TANK_LVL', '90.0'],
  ['2026-12-12 04:32:00', 'PS03.TANK_LVL', '95.0'],
  ['2026-12-12 04:42:00', 'PS03.TANK_LVL', '100.0'],
  ['2026-12-12 04:42:00', 'PS03.PUMP_RUN', '1'],
];
const PURDUE = [
  { label: 'Levels 4–5: business', items: [['email', 'email'], ['money', 'billing'], ['laptop', 'office PCs']],
    lives: 'Email, customer billing, the district website and staff laptops.', gain: 'Data and a foothold. From here an attacker looks for a path down into the plant network.', ex: 'Most office ransomware stops here if the plant network is fully separate.' },
  { label: 'IT/OT DMZ', items: [['db', 'historian copy'], ['server', 'patch server'], ['vpn', 'remote access']],
    lives: 'Servers both sides need: a read-only copy of the historian, a server that stages patches, the remote-access gateway.', gain: 'The servers the plant trusts. A DMZ server that can open connections into the plant is a bridge.', ex: 'Traffic from the office should stop here, never pass through.' },
  { label: 'Level 3: operations', items: [['db', 'historian'], ['laptop', 'engineering PC']],
    lives: 'The plant historian, the engineering workstation that holds every PLC program, plant domain servers.', gain: 'The engineering software and project files: the power to download new logic to every controller it reaches.', ex: 'This is where the attackers in AA26-097A wanted to be, and they got its tools by using their own copies.' },
  { label: 'Level 2: supervisory', items: [['hmi', 'HMI'], ['server', 'SCADA server'], ['bell', 'alarms']],
    lives: 'Operator HMIs, the SCADA server that polls all 14 pump stations, the alarm server.', gain: 'Everything an operator can do: change setpoints, start and stop pumps, silence alarms, and control what the screens show.', ex: 'An attacker here does not need any PLC-specific skill.' },
  { label: 'Level 1: control', items: [['plc', 'PLCs'], ['tower', 'RTUs'], ['shield', 'safety PLC']],
    lives: 'The controllers at the plants and pump stations, and any safety controller.', gain: 'Direct control: new setpoints or logic take effect on the next scan, whatever the HMI shows.', ex: 'Controllers that answer from the internet put this level one step from an attacker.' },
  { label: 'Level 0: process', items: [['sensor', 'level sensor'], ['pump', 'pumps'], ['valve', 'valves']],
    lives: 'Sensors, analyzers, pump motors and valves, wired to the controllers.', gain: 'False inputs: a sensor that reads wrong makes the PLC act wrong. This usually needs physical access.', ex: 'Physical security of pump stations is part of OT security.' },
];

LESSON({
  id: 'ics-basics',
  track: 'ot',
  title: 'How industrial control systems work',
  minutes: 30,
  card: 'Sensors, PLCs, setpoints and alarms in a live water-tank simulation, and why control systems are secured differently from office IT.',
  summary: 'A made-up water district\'s controller keeps a tank between two lines. See what happens when an attacker moves the lines, why the operator may not notice, and why control systems are secured differently from office IT.',
  keyPoints: [
    'An [[ics]] runs a loop: a [[plc]] reads its sensors, compares the readings with [[setpoint|setpoints]] and drives pumps and valves, over and over; change a setpoint and the physical process follows on the next pass[^nist82].',
    'Many industrial protocols do not check who sends a command, so anyone who can reach a controller over the network can change its setpoints; the 2026 attacks on US water systems moved operating limits and disabled alarms this way[^aa26][^bc_turntag].',
    'Operators see the process only through the [[hmi]], and attackers have made HMIs show false values[^aa26]. Protections that do not run PLC code, such as hardwired switches and a [[sis]], still work when the PLC and the screens lie.',
    'In [[ot]], human safety comes first and the process second; rebooting is usually not acceptable, outages are planned days or weeks ahead, and equipment lasts 10 to 15 years or more, so fixes arrive more slowly than in [[it]][^nist82].',
    'The [[purdue]] sorts plant systems into levels from the physical process up to the business network, but cellular modems, vendor access and controllers on the internet give attackers paths that skip every level[^aa26][^sans_purdue].',
  ],
  defs: {
    epa: ['EPA', 'US federal agency', 'The US Environmental Protection Agency. It sets national drinking-water rules, such as the most chlorine allowed in tap water, and is the federal lead for the water sector\'s security.'],
    it: ['IT', 'kind of system', 'Information technology: computers and networks that handle data, such as email, billing and office laptops. Contrast OT, which controls physical equipment.'],
    nist: ['NIST', 'US federal agency', 'The National Institute of Standards and Technology. It publishes widely used security guidance, such as SP 800-82, its guide to securing operational technology.'],
    ssh: ['SSH', 'protocol', 'Secure Shell: an encrypted protocol for logging in to a device\'s command line over the network, normally on TCP port 22. Network gear such as cellular modems often offers it for remote management.'],
    avwd: ['Alder Valley Water District', 'example', 'A made-up California water utility used throughout this course: two treatment plants, 14 pump stations, a SCADA system and 38,000 customers.'],
    actuator: ['actuator', 'device', 'A device that turns a controller\'s output into physical action, such as a pump motor starter, a motorized valve or a chemical dosing pump.'],
    scancycle: ['scan cycle', 'how a PLC runs', 'The loop a PLC repeats while it runs: read every input into memory, run the program from top to bottom, write every output, then start again. One pass is a scan; a PLC might finish one every 10 milliseconds (example).'],
    ladder: ['ladder logic', 'programming language', 'A way to write PLC programs drawn like relay wiring: each rung joins contacts (conditions) to a coil (an output). Example: a rung that turns on PUMP when the level is at or below the start level.'],
    alarm: ['alarm', 'control system function', 'A message the control system raises so that an operator takes action, such as "Hilltop tank high level". An alarm informs a person; it does not change the process by itself.'],
    analyzer: ['analyzer', 'instrument', 'An instrument that measures a property of the water continuously and sends the value to a controller, such as a free-chlorine analyzer reporting mg/L.'],
    historian: ['historian', 'database', 'A database that stores time-stamped values from the control system, such as every tank level and setpoint change, for trends, reports and investigations.'],
    rtu: ['RTU', 'device', 'Remote terminal unit: a controller at a remote site, such as a pump station, that sends readings to a central SCADA server and carries out its commands over radio, cellular or leased lines.'],
    ews: ['engineering workstation', 'computer', 'The computer engineers use to write, download and change PLC programs with the vendor\'s software (for example Rockwell Studio 5000 or Siemens TIA Portal). Whoever controls it can reprogram every controller it reaches.'],
    projfile: ['project file', 'PLC data', 'The file that holds a PLC\'s whole program and settings. Engineering software uploads it from a controller, edits it and downloads it back.'],
    tag: ['tag', 'PLC data', 'A named variable in a controller\'s memory, such as `PUMP_STOP_LVL`. Writing a new value to a tag changes what the controller does without changing its program.'],
    sis: ['SIS', 'safety system', 'Safety instrumented system: separate sensors, a logic solver and final elements (such as a shutoff valve) that bring a process to a safe state when a limit is crossed, independently of the normal control system. Example: shutting a reactor\'s feed when pressure gets too high.'],
    bpcs: ['BPCS', 'control system', 'Basic process control system: the PLCs, HMIs and networks that run a process day to day, as opposed to the separate safety system.'],
    interlock: ['hardwired interlock', 'safety device', 'A protection built from wires, switches and relays instead of software, such as a float switch that cuts power to a pump when a tank is nearly full. It works even when the PLC is wrong or compromised.'],
    dmz: ['DMZ', 'network zone', 'Demilitarized zone: a separate network between the business network and the plant network that holds the servers both sides need, such as a copy of the historian, so that neither side connects directly to the other.'],
    datadiode: ['data diode', 'network device', 'A device that lets data flow in one direction only, such as from the plant historian out to the DMZ, so nothing can be sent back in. Also called a unidirectional gateway.'],
    spoof: ['spoofing', 'attack technique', 'Making a system send or show false information that looks genuine, such as an HMI that displays a normal tank level while the real tank overflows.'],
    turntag: ['TurnTag', 'malware', 'Python malware, named by the security firm Dragos, that overwrote tag values in internet-exposed Rockwell controllers, including at US water utilities, using the same read and write commands as legitimate engineering software.'],
    iec62443: ['ISA/IEC 62443', 'standard', 'A series of international standards for securing industrial automation and control systems. It divides a system into zones and conduits and sets a target security level for each, with separate parts for asset owners, integrators and product makers.'],
    zone: ['zone', 'IEC 62443 term', 'A group of assets that share security requirements, such as all the PLCs at the pump stations. Each zone gets a target security level.'],
    conduit: ['conduit', 'IEC 62443 term', 'The communication paths between two zones and the protections on them, such as the radio links between the control center and the pump stations.'],
    seclevel: ['security level', 'IEC 62443 term', 'A number from 1 to 4 for the strength of attacker a zone must resist: SL 1 casual or accidental misuse, up to SL 4 an attacker with extended resources, control-system skills and high motivation.'],
  },
  sources: {
    nist82: { t: 'Guide to Operational Technology (OT) Security (SP 800-82 Rev. 3)', by: 'NIST', d: '2023-09-28', u: 'https://csrc.nist.gov/pubs/sp/800/82/r3/final' },
    aa26: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A, updated July 22, 2026)', by: 'FBI, CISA, NSA, EPA, DOE, CNMF, Treasury', d: '2026-07-22', u: 'https://www.ic3.gov/CSA/2026/260722.pdf' },
    bc_turntag: { t: 'New TurnTag ICS malware changed settings in attacks on water utilities', by: 'BleepingComputer', d: '2026-12-10', u: 'https://www.bleepingcomputer.com/news/security/new-turntag-ics-malware-changed-settings-in-attacks-on-water-utilities/' },
    sw_turntag: { t: '10th Known ICS Malware \'Turntag\' Hit Hundreds of PLCs', by: 'SecurityWeek', d: '2026-12-10', u: 'https://www.securityweek.com/10th-known-ics-malware-turntag-hit-hundreds-of-plcs/' },
    mrdl: { t: '40 CFR 141.65: Maximum residual disinfectant levels', by: 'US EPA regulation (eCFR)', u: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-D/part-141/subpart-G/section-141.65' },
    triton: { t: 'Attackers Deploy New ICS Attack Framework "TRITON" and Cause Operational Disruption to Critical Infrastructure', by: 'Mandiant', d: '2017-12-14', u: 'https://cloud.google.com/blog/topics/threat-intelligence/attackers-deploy-new-ics-attack-framework-triton' },
    cisa_pm: { t: 'Primary Mitigations to Reduce Cyber Threats to Operational Technology', by: 'CISA and partner agencies', d: '2025-05-06', u: 'https://www.cisa.gov/resources-tools/resources/primary-mitigations-reduce-cyber-threats-operational-technology' },
    sans_purdue: { t: 'Introduction to ICS Security Part 2 (the Purdue model)', by: 'SANS Institute (Stephen Mathezer)', d: '2021-07-16', u: 'https://www.sans.org/blog/introduction-to-ics-security-part-2' },
    rockmodes: { t: 'Controller Operation Modes (ControlLogix 5580 and GuardLogix 5580 controllers user manual, 1756-UM543)', by: 'Rockwell Automation', u: 'https://www.rockwellautomation.com/en-us/docs/technical/logix5000/_online/1756-um543/controllogix-5580-and-guardlogix-5580-controllers-/create-a-controller-project/controller-operation-modes.html' },
    isa62443: { t: 'Quick Start Guide: An Overview of the ISA/IEC 62443 Standards', by: 'ISA Global Cybersecurity Alliance', d: '2025-06', u: 'https://www.isa.org/documents/d/isa-public/isagca-quick-start-guide' },
  },
  build(ch, st, q) {
    // ================================================================ 1
    ch('The control loop: measure, compare, act');
    st({
      text: 'At an [[avwd|Alder Valley Water District]] pump station, a [[plc]] keeps a storage tank full on its own: it reads a level sensor, compares the reading with its [[setpoint|setpoints]] and switches a pump. [[nist]] calls this a control loop: sensors, a controller and [[actuator|actuators]][^nist82].',
      title: 'Hilltop tank, pump station 3 (example)',
      frames: [
        { cap: 'The level sensor reports 38% to the PLC.', ms: 2000 },
        { cap: 'The PLC compares 38% with its start level, 40%: the tank is low.', ms: 2000 },
        { cap: 'The PLC turns its output on, and the pump starts.', ms: 2000 },
        { cap: 'The pump adds water faster than customers use it, so the level rises; the sensor reports the new level and the loop repeats.', ms: 2600 },
      ],
      draw: (f) => Net({
        nodes: {
          sens: { at: [0, 0], icon: 'sensor', label: 'Level sensor', sub: f === 3 ? '39%' : '38%', cls: f === 0 ? 'acc' : '' },
          plc: { at: [1, 0], icon: 'plc', label: 'PLC', sub: 'start at 40%', cls: f === 1 ? 'acc' : '' },
          pump: { at: [1, 1], icon: 'pump', label: 'Pump P-1', sub: f >= 2 ? 'on' : 'off', cls: f >= 2 ? 'blu' : '' },
          tank: { at: [0, 1], icon: 'tank', label: 'Hilltop tank', sub: f === 3 ? 'rising' : 'low', cls: f === 3 ? 'blu' : '' },
        },
        links: [
          { a: 'tank', b: 'sens', label: 'level', cls: f === 3 ? 'blu' : '' },
          { a: 'sens', b: 'plc', label: f === 3 ? '39%' : '38%', cls: f === 0 ? 'acc' : '', pkt: f === 0 ? 0.55 : null },
          { a: 'plc', b: 'pump', label: 'run', cls: f === 2 ? 'blu' : '', pkt: f === 2 ? 0.5 : null },
          { a: 'pump', b: 'tank', label: 'water', cls: f === 3 ? 'blu' : '', pkt: f === 3 ? 0.5 : null },
        ],
      }, { cw: 170, rh: 120 }),
    });
    st({
      text: 'A [[plc]] knows the process only through its inputs and changes it only through its outputs. Click a device to see the signal that joins it to the PLC.',
      title: 'Hilltop PLC inputs and outputs (example)',
      state: { io: 'lvl' },
      controls: [{ k: 'io', type: 'choice', label: 'Signal', options: [['lvl', 'Level'], ['cl', 'Chlorine'], ['fb', 'Pump running'], ['pump', 'Pump starter'], ['dose', 'Dosing pump'], ['horn', 'Horn']] }],
      cap: (s) => IO[s.io].cap,
      draw: (f, s) => {
        const n = (id, at, icon, label, sub) => ({ at, icon, label, sub, cls: s.io === id ? 'acc' : '', set: ['io', id] });
        return Net({
          nodes: {
            lvl: n('lvl', [0, 0], 'sensor', 'Level sensor', 'analog in'),
            cl: n('cl', [0, 1], 'drop', 'Chlorine analyzer', 'analog in'),
            fb: n('fb', [0, 2], 'check', 'Pump running', 'digital in'),
            plc: { at: [1, 1], icon: 'plc', label: 'PLC', cls: 'ink' },
            pump: n('pump', [2, 0], 'pump', 'Pump starter', 'digital out'),
            dose: n('dose', [2, 1], 'pump', 'Dosing pump', 'analog out'),
            horn: n('horn', [2, 2], 'bell', 'Alarm horn', 'digital out'),
          },
          links: ['lvl', 'cl', 'fb'].map((k) => ({ a: k, b: 'plc', cls: s.io === k ? 'acc' : '', set: ['io', k] }))
            .concat(['pump', 'dose', 'horn'].map((k) => ({ a: 'plc', b: k, cls: s.io === k ? 'acc' : '', set: ['io', k] }))),
        }, { cw: 140, rh: 100 });
      },
      art: { title: 'I/O list, Hilltop pump station PLC (example)', lang: 'text', body: 'point  tag           device\nAI-0   TANK_LVL      level sensor, 0-100 %\nAI-1   CL2_MGL       chlorine analyzer, mg/L\nDI-0   PUMP_RUNNING  pump starter contact\nDO-0   PUMP_RUN_CMD  pump motor starter\nAO-0   DOSE_SPEED    dosing pump, 0-100 %\nDO-1   ALARM_HORN    horn and light\n(AI, AO: analog in, out. DI, DO: digital.)', hl: (s) => [IO[s.io].row] },
    });
    st({
      text: 'The [[plc]] runs its program in a [[scancycle]]: read every input into memory, run the logic from top to bottom, write every output, then start again. [[nist]] gives control loops cycle times from milliseconds to minutes[^nist82].',
      title: 'Four scans of the Hilltop PLC (example readings)',
      frames: [
        { cap: 'Scan 2, read inputs: the PLC copies 39.5% from the level sensor into memory.', hl: [2], ms: 2200 },
        { cap: 'Scan 2, run the logic: 39.5 is at or below the start level of 40, so pump becomes True in memory.', hl: [3, 4], ms: 2400 },
        { cap: 'Scan 2, write outputs: the pump output turns on and the motor starts.', hl: [5], ms: 2200 },
        { cap: 'Scan 3 reads 40.5%. That is above 40, yet the pump stays on: the logic only sets pump to False at the stop level.', hl: [2, 3, 4], ms: 2800 },
      ],
      draw: (f) => {
        const lv = f === 3 ? '40.5' : '39.5', pm = f >= 1 ? 'True' : 'False', out = f >= 2;
        return V([
          Stages(['Read inputs', 'Run the logic', 'Write outputs'], { on: f === 3 ? 0 : f, loop: true, bw: 118 }),
          H([
            Box([{ s: 'PLC memory', cls: 'bold' }, { s: `level = ${lv}`, mono: true, cls: f === 0 || f === 3 ? 'accT' : '' }, { s: `pump  = ${pm}`, mono: true, cls: f === 1 ? 'accT' : '' }], { w: 160 }),
            Arrow({ len: 50, label: 'output', cls: out ? 'blu' : '' }),
            Node('pump', 'Pump P-1', { sub: out ? 'on' : 'off', cls: out ? 'blu' : '' }),
          ], { gap: 10 }),
        ], { gap: 18 });
      },
      art: { title: 'One PLC scan per loop pass', lang: 'py', body: "START, STOP, pump = 40, 90, False\nreadings = [41.5, 40.5, 39.5, 40.5]       # level sensor, % (example)\nfor scan, level in enumerate(readings):   # 1. read inputs\n    if level <= START: pump = True        # 2. run the logic\n    if level >= STOP: pump = False\n    print(scan, level, 'pump on' if pump else 'pump off')   # 3. write outputs\n# prints:\n# 0 41.5 pump off\n# 1 40.5 pump off\n# 2 39.5 pump on\n# 3 40.5 pump on" },
    });
    st({
      text: 'Engineers usually write that logic as [[ladder]], drawn like relay wiring: power flows from the left rail through every contact whose condition is true. At a level of {level}, the pump coil is {coil}.',
      title: 'The Hilltop pump logic as two ladder rungs',
      state: { level: 62, prev: false },
      controls: [
        { k: 'level', type: 'range', min: 0, max: 100, step: 1, label: 'Tank level', fmt: (v) => v + '%' },
        { k: 'prev', type: 'toggle', label: 'Pump was on during the last scan' },
      ],
      calc: (s) => {
        const a = s.level <= 40, b = s.prev, c = s.level >= 90, pump = (a || b) && !c, alarm = s.level >= 95 || s.level <= 15;
        return { a, b, c, pump, alarm, coil: pump ? 'energized: the pump runs' : 'off' };
      },
      cap: (s) => (s.c ? 'The stop contact opens at 90% and above, so no path reaches the PUMP coil.' : s.a ? 'The start contact closes because the level is at or below 40%.' : s.b ? 'Between 40% and 90% only the seal-in contact keeps the rung on: the pump keeps running because it was running.' : 'Between 40% and 90%, with the pump off, no contact closes, so the pump stays off.') + (s.alarm ? ' Rung 2 energizes ALARM.' : ''),
      draw: (f, s) => Ladder(s, 40, 90),
      art: { title: 'The same two rungs in Python', lang: 'py', body: (s) => `START, STOP, HI, LO = 40, 90, 95, 15     # setpoints and alarm levels, %\nlevel, pump = ${s.level}, ${PYB(s.prev)}    # this scan's input; pump from the last scan\npump = (level <= START or pump) and not (level >= STOP)   # rung 1\nalarm = level >= HI or level <= LO                        # rung 2\nprint(pump, alarm)   # prints: ${PYB(s.pump)} ${PYB(s.alarm)}`, hl: [1, 2, 4] },
    });
    st({
      text: 'A [[setpoint]] tells the [[plc]] where to act, and an [[alarm]] tells a person: at the Hilltop tank the pump starts at 40% and stops at 90%, and the PLC raises an alarm at 95% or 15% so that an operator can step in (example values).',
      title: 'Hilltop tank setpoints and alarms (example)',
      draw: () => Gauge({
        h: 320,
        bands: [{ from: 40, to: 90, cls: 'blu' }],
        marks: [
          { v: 100, label: 'overflow', cls: 'ink', b: true },
          { v: 95, label: 'high alarm: tell the operator', cls: 'acc' },
          { v: 90, label: 'stop the pump', cls: 'blu' },
          { v: 40, label: 'start the pump', cls: 'blu' },
          { v: 15, label: 'low alarm: tell the operator', cls: 'acc' },
          { v: 0, label: 'empty: no water pressure', cls: 'ink', b: true },
        ],
      }),
      art: { title: 'Setpoint tags in the PLC (example)', lang: 'text', body: 'tag             value  changed from\nPUMP_START_LVL  40 %   HMI (operator)\nPUMP_STOP_LVL   90 %   HMI (operator)\nHI_LEVEL_ALM    95 %   engineering PC\nLO_LEVEL_ALM    15 %   engineering PC\nALARM_ENABLE    1      engineering PC' },
    });
    st({
      text: 'Chlorine dosing runs the same loop without pause: an [[analyzer]] measures free chlorine and the [[plc]] speeds the dosing pump up or down toward a setpoint of {sp}. The [[epa]] limit for chlorine in drinking water is 4.0 mg/L[^mrdl].',
      title: 'Free chlorine in mg/L over one hour (example model)',
      state: { sp: 2, off: false },
      controls: [
        { k: 'sp', type: 'range', min: 0.5, max: 6, step: 0.5, label: 'Chlorine setpoint', fmt: (v) => v.toFixed(1) + ' mg/L' },
        { k: 'off', type: 'toggle', label: 'Analyzer reads 1.5 mg/L too low' },
      ],
      calc: (s) => {
        const r = clSim(s.sp, s.off ? 1.5 : 0);
        return { r, cl: +r.c.toFixed(2), meas: +(r.c - (s.off ? 1.5 : 0)).toFixed(2), speed: +r.speed.toFixed(1), over: r.c > 4 };
      },
      cap: (s) => (s.off ? 'The PLC sees {meas} mg/L and keeps dosing until that matches the setpoint; the water actually holds {cl} mg/L.' : 'After an hour the water holds {cl} mg/L, with the dosing pump at {speed}% speed.') + (s.over ? ' That is above the EPA limit of 4.0 mg/L.' : ''),
      draw: (f, s) => Chart({
        w: 440, h: 190, x0: 0, x1: 60, y0: 0, y1: 6, yt: [0, 2, 4, 6], xt: [[0, '0'], [30, '30 min'], [60, '60']],
        lines: [{ v: 4, label: 'EPA limit 4.0', cls: 'acc' }, { v: s.sp, label: 'setpoint ' + s.sp.toFixed(1), cls: 'blu', left: true }],
        series: [...(s.off ? [{ pts: s.r.meas, cls: 'blu', dash: '5 4' }] : []), { pts: s.r.pts, cls: s.over ? 'acc' : 'ink' }],
        marks: s.off ? [{ t: 60, v: s.r.c - 1.5, label: 'what the PLC sees', cls: 'blu' }] : [],
      }),
      art: { title: 'The dosing loop (example gains)', lang: 'py', body: (s) => `SETPOINT = ${PYF(s.sp)}      # mg/L free chlorine, the operator's target\nOFFSET = ${s.off ? '1.5' : '0.0'}        # analyzer error: it reads this much too low\nspeed, chlorine = 20.0, 1.0           # dosing pump %, true mg/L\nfor minute in range(1, 61):\n    measured = chlorine - OFFSET               # what the PLC sees\n    speed += 2.0 * (SETPOINT - measured)       # integral control\n    speed = min(100.0, max(0.0, speed))\n    chlorine += (0.06 * speed - chlorine) / 6  # the dose mixes in\nprint(round(speed, 1), round(chlorine, 2))     # prints: ${PYR(s.r.speed, 1)} ${PYR(s.r.c, 2)}`, hl: (s) => [0, ...(s.off ? [1] : []), 8] },
    });
    q({ q: 'The Hilltop level sensor fails and keeps reporting 50% while the real tank drains. What does the PLC do?', choices: ['Starts the pump, because the tank is draining', 'Leaves the pump off, because 50% is between its start and stop levels', 'Raises the low-level alarm when the real tank reaches 15%'], a: 1, why: 'The PLC acts on its input, not on the tank. 50% is above the 40% start level, so the logic keeps the pump off, and the 15% alarm never fires because the input never drops. A second, independent level switch would catch the fault.', hints: ['The PLC cannot see the real tank; it sees 50%.', '', 'The alarm rung reads the same frozen input, so it never sees 15%.'] });

    // ================================================================ 2
    ch('What an attacker can do with a setpoint');
    const simCalc = (s) => {
      const r = tankSim(s);
      const o = {
        r,
        outcome: r.event ? (r.event.kind === 'overflow' ? `the tank overflows at ${HM(r.event.t)}` : `the tank runs dry at ${HM(r.event.t)}`) : r.restored !== null ? `the operator's fix at ${HM(r.restored)} saves the tank` : 'the tank stays within its limits',
      };
      for (let i = 0; i < 8; i++) {
        const t = i * 30, x = r.tr[t];
        let c = `tank ${PYF(x.level).replace(/\.0$/, '')}%, pump ${x.run ? 'on' : 'off'}${x.alarm ? ', PLC alarm on' : ''}`;
        if (s.spoof) c += '; the HMI still shows 62%, pump off, no alarm';
        if (r.event && t > r.event.t) c += r.event.kind === 'overflow' ? `; overflowing since ${HM(r.event.t)}` : `; the tank ran dry at ${HM(r.event.t)}`;
        if (r.restored !== null && t >= r.restored) c += `; the operator restored the settings at ${HM(r.restored)}`;
        o['c' + i] = c + '.';
      }
      return o;
    };
    const simDraw = (f, s, cur) => {
      const r = s.r, t = cur ?? f * 30, x = r.tr[t];
      const spilling = !!(r.event && r.event.kind === 'overflow' && t > r.event.t), dry = !!(r.event && r.event.kind === 'empty' && t > r.event.t && x.level <= 0);
      const stopNow = r.restored !== null && t > r.restored ? 90 : s.stop, startNow = r.restored !== null && t > r.restored ? 40 : s.start;
      const hmi = s.spoof ? { lv: '62.0', pump: 'OFF', stop: 90, al: false } : { lv: x.level.toFixed(1), pump: x.run ? 'RUNNING' : 'OFF', stop: stopNow, al: x.alarm };
      const pts = r.tr.filter((p) => p.t <= t).map((p) => [p.t, p.level]);
      return V([
        H([
          TankPic(x, { start: startNow, stop: stopNow, spill: spilling, dry }),
          V([
            Doc('HMI: Hilltop tank', [
              { s: `Level: ${hmi.lv} %`, b: true },
              `Pump P-1: ${hmi.pump}`,
              `Stop level: ${hmi.stop} %`,
              { s: hmi.al ? 'HIGH/LOW LEVEL ALARM' : 'No active alarms', cls: hmi.al ? 'acc' : '' },
            ], { width: 222, icon: 'hmi', mono: true, tag: s.spoof ? 'spoofed' : null }),
            T(`simulated time ${HM(t)}`, { size: 12, cls: 'dim mono' }),
          ], { gap: 8, align: 'left' }),
        ], { gap: 14, align: 'top' }),
        Chart({
          w: 432, h: 160, x0: 0, x1: 210, y0: 0, y1: 100, yt: [0, 50, 100], yf: (v) => v + '%', xt: [[0, '0:00'], [60, '1:00'], [120, '2:00'], [180, '3:00']], cur: t,
          lines: [{ v: 95, label: 'alarm 95', cls: 'acc' }, { v: 15, label: 'alarm 15', cls: 'acc' }, ...(s.stop <= 100 ? [{ v: s.stop, label: 'stop ' + s.stop, cls: 'blu', left: true }] : []), { v: s.start, label: 'start ' + s.start, cls: 'blu', left: true }],
          series: [...(s.spoof ? [{ pts: [[0, 62], [t, 62]], cls: 'blu', dash: '6 4' }] : []), { pts, cls: r.event ? 'acc' : 'ink' }],
          marks: r.event && r.event.t <= t ? [{ t: r.event.t, v: r.event.kind === 'overflow' ? 100 : 0, label: r.event.kind + ' ' + HM(r.event.t) }] : [],
        }),
      ], { gap: 12, align: 'left' });
    };
    st({
      text: 'The [[plc]] starts the pump at {start} and stops it at {stop}, and an operator who sees an alarm restores normal settings {resp} later. Press an attack button and watch three and a half hours pass: {outcome}.',
      title: 'Hilltop tank and its HMI (example model)',
      state: { start: 40, stop: 90, alarms: true, spoof: false, resp: 5 },
      controls: [
        { type: 'button', label: 'Normal settings', set: { start: 40, stop: 90, alarms: true, spoof: false } },
        { type: 'button', label: 'Attack: stop level 120%', set: { start: 40, stop: 120, alarms: true, spoof: false } },
        { type: 'button', label: '…and switch alarms off', set: { start: 40, stop: 120, alarms: false, spoof: false } },
        { type: 'button', label: '…or spoof the HMI', set: { start: 40, stop: 120, alarms: true, spoof: true } },
        { type: 'button', label: 'Attack: run it dry', set: { start: 0, stop: 90, alarms: false, spoof: false } },
        { k: 'start', type: 'range', min: 0, max: 60, step: 5, label: 'Start level', fmt: (v) => v + '%' },
        { k: 'stop', type: 'range', min: 50, max: 130, step: 5, label: 'Stop level', fmt: (v) => v + '%' },
        { k: 'resp', type: 'range', min: 1, max: 30, step: 1, label: 'Operator response', fmt: (v) => v + ' min' },
        { k: 'alarms', type: 'toggle', label: 'PLC alarm logic on' },
        { k: 'spoof', type: 'toggle', label: 'Attacker spoofs the HMI' },
      ],
      calc: simCalc,
      frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ cap: `${HM(i * 30)}: {c${i}}`, ms: 1700 })),
      draw: (f, s) => simDraw(f, s),
      art: { title: 'The same model in Python (one PLC scan per simulated minute)', lang: 'py', body: (s) => tankPy(s, false, s.r), hl: (s) => [...(s.start !== 40 || s.stop !== 90 ? [0] : []), ...(!s.alarms || s.spoof ? [1] : []), ...(s.resp !== 5 ? [2] : []), 16] },
      note: 'Example model: the pump adds 1% of the tank per minute and customers draw 0.5%, so the level rises 0.5% a minute with the pump on and falls 0.5% a minute with it off.',
    });
    st({
      text: 'An alarm helps only if a person can act before the damage: with the high alarm at {hi} and the tank rising {rise}, the operator has {margin} minutes. An alarm set below the 90% stop level sounds on every normal fill.',
      title: 'Minutes between the high alarm and an overflow (example)',
      state: { hi: 95, rise: 0.5 },
      controls: [
        { k: 'hi', type: 'range', min: 80, max: 99, step: 1, label: 'High alarm', fmt: (v) => v + '%' },
        { k: 'rise', type: 'range', min: 0.25, max: 2, step: 0.25, label: 'Rise with the pump on', fmt: (v) => v + '% a minute' },
      ],
      calc: (s) => { const m = (100 - s.hi) / s.rise; return { m, margin: +m.toFixed(1), nuisance: s.hi < 90 }; },
      cap: (s) => (s.nuisance ? 'The alarm now sounds every time the pump fills the tank normally, so it no longer means anything is wrong.' : s.m < 5 ? 'Under five minutes: few operators could read the alarm, decide and act in time.' : 'Compare this with the operator response time in the simulation above.'),
      draw: (f, s) => Gauge({ h: 300, w: 330, bands: [{ from: 40, to: 90, cls: 'blu' }], marks: [{ v: 100, label: 'overflow', cls: 'ink', b: true }, { v: s.hi, label: `high alarm ${s.hi}%`, cls: 'acc', b: true }, ...(s.hi === 90 ? [] : [{ v: 90, label: 'normal stop level 90%', cls: 'blu' }]), { v: 40, label: 'start 40%', cls: 'blu' }], bracket: { from: s.hi, to: 100, label: `${+s.m.toFixed(1)} min` } }),
      art: { title: 'Alarm margin', lang: 'py', body: (s) => `HI_ALARM = ${s.hi}      # % full\nRISE = ${s.rise}        # % per minute with the pump on (example)\nprint('minutes from alarm to overflow:', (100 - HI_ALARM) / RISE)\n# prints: minutes from alarm to overflow: ${PYF((100 - s.hi) / s.rise)}`, hl: [0, 1, 3] },
    });
    const CHANGES = [
      { what: 'Disabled shutdown and alarm logic', who: 'AA26-097A', sim: 'alarm logic off', quote: '"the changes disabled critical shutdown and alarm logic, allowing systems to enter unsafe conditions without notifying operators of the anomalies."\n(AA26-097A, FBI, CISA and partners, updated July 22, 2026)', cap: 'The advisory reports this at victims of a campaign that has run since at least March 2026; in the simulation it is the "switch alarms off" button.[^aa26]' },
      { what: 'Manipulated data on HMI and SCADA displays', who: 'AA26-097A', sim: 'spoof the HMI', quote: '"the manipulation of data displayed on human machine interface (HMI) and supervisory control and data acquisition (SCADA) displays."\n(AA26-097A)', cap: 'An operator trusts the screen; in the simulation the spoofed HMI shows 62% while the real tank overflows.[^aa26]' },
      { what: 'Moved operating limits outside safe ranges', who: 'Dragos, on TurnTag', sim: 'stop level 120%', quote: 'The modifications that Dragos observed include "starting pumps and valves, extending or disabling alarms, generating false alarms, forcing shutdown, moving operating limits outside safe ranges, and disabling alarm notifications."\n(BleepingComputer, December 10, 2026)', cap: 'Dragos believes most of these changes were experimental, based on guessing what each tag meant.[^bc_turntag]' },
      { what: 'Kept the logic running, but overrode safety instructions', who: 'AA26-097A', sim: 'a quieter version of the stop-level attack', quote: '"the project file retained ladder logic for downstream function but added logic that overrode specific instruction sets responsible for maintaining safe operating parameters"\n(AA26-097A, July 22, 2026 update)', cap: 'The project file kept its logic for downstream functions but added logic that overrode the instructions responsible for keeping operating parameters safe.[^aa26]' },
    ];
    st({
      text: 'Each attack button above matches something done to real US control systems in 2026, as reported in the joint advisory AA26-097A and in Dragos\'s analysis of [[turntag]][^aa26][^bc_turntag]. Click a row.',
      title: 'Reported changes and their match in the simulation',
      state: { row: 0 },
      controls: [{ k: 'row', type: 'choice', label: 'Change', options: [[0, 'Alarms'], [1, 'Displays'], [2, 'Limits'], [3, 'Logic']] }],
      cap: (s) => CHANGES[s.row].cap,
      draw: (f, s) => Table([['Reported change', 'Reported by', 'In the simulation'], ...CHANGES.map((c, i) => [{ s: c.what, b: i === s.row, set: ['row', i] }, { s: c.who, set: ['row', i] }, { s: c.sim, set: ['row', i] }])], { colW: [196, 112, 136], hi: { [s.row + 1]: 'acc' } }),
      art: { title: 'What the source says', lang: 'text', body: (s) => CHANGES[s.row].quote },
    });
    q({ q: 'An attacker raises the Hilltop stop level to 120% and makes the HMI show a steady 62%. Which of these still stops the overflow?', choices: ['The PLC\'s high-level alarm, shown on the HMI', 'A float switch wired to the pump starter that cuts power at 97%', 'The operator watching the HMI trend'], a: 1, why: 'The float switch does not run PLC code or depend on the screen, so the attacker\'s changes do not reach it. Chapter 5 shows it working in the simulation.', hints: ['The alarm reaches the operator through the HMI, and the HMI is spoofed.', '', 'The trend is drawn from the same spoofed values.'] });

    // ================================================================ 3
    ch('Why securing OT is different');
    const ACTS = {
      reboot: { it: ['Restart a slow server at lunchtime.', 'Users wait five minutes.'], ot: ['Restart the SCADA server that polls the 14 pump stations.', 'Operators lose their view of every station until it returns; NIST says rebooting is usually not acceptable in OT.'] },
      patch: { it: ['Push this month\'s updates to every laptop tonight.', 'Automated, and done by morning.'], ot: ['Patch the HMIs and engineering workstation.', 'Updates must first be tested by the vendor and the utility, then installed in an outage planned days or weeks ahead.'] },
      scan: { it: ['Run the weekly vulnerability scan.', 'A report of missing patches.'], ot: ['Scan the plant network the same way.', 'NIST warns that active scans can make devices unstable or upset the process. Scan during planned outages, or listen passively.'] },
      cut: { it: ['Unplug an infected laptop.', 'One user loses a day.'], ot: ['Cut the link between office and plant.', 'The PLCs keep running their last logic, but operators lose anything that crossed the link. Plan and rehearse it.'] },
    };
    st({
      text: 'In [[ot]], human safety comes first and protection of the process second, while [[it]] puts data confidentiality and integrity first[^nist82]. Pick a routine IT action and see what the same action means at a water plant.',
      title: 'The same action in the office and at the plant',
      state: { act: 'reboot' },
      controls: [{ k: 'act', type: 'choice', label: 'Action', options: [['reboot', 'Reboot'], ['patch', 'Patch tonight'], ['scan', 'Vulnerability scan'], ['cut', 'Disconnect']] }],
      cap: (s) => ({ reboot: 'NIST: outages must often be planned and scheduled days or weeks in advance.[^nist82]', patch: 'NIST: OT updates need testing by both vendor and end user, and many OT systems run operating systems that no longer get patches.[^nist82]', scan: 'NIST: active scans "may cause device instability or interfere with the device process state".[^nist82]', cut: 'CISA and its partners tell OT owners to separate IT and OT and to practice running the plant by hand.[^cisa_pm]' }[s.act]),
      draw: (f, s) => V([
        Doc('In the office', [{ s: ACTS[s.act].it[0], b: true }, ACTS[s.act].it[1]], { width: 410, icon: 'laptop', size: 13.5 }),
        Doc('At the water plant', [{ s: ACTS[s.act].ot[0], b: true }, { s: ACTS[s.act].ot[1], cls: 'acc' }], { width: 410, icon: 'factory', size: 13.5 }),
      ], { gap: 10 }),
      art: { title: 'NIST SP 800-82r3, IT and OT compared (excerpt)', lang: 'text', body: 'Availability\n  IT: Responses such as rebooting are acceptable.\n  OT: Responses such as rebooting may not be acceptable ... Outages must be planned and scheduled days or weeks in advance.\nRisk management\n  IT: Data confidentiality and integrity is paramount.\n  OT: Human safety is paramount, followed by protection of the process.\nComponent lifetime\n  IT: on the order of three to five years\n  OT: on the order of 10 to 15 years' },
    });
    st({
      text: '[[nist]] puts typical [[it]] equipment at three to five years of life and [[ot]] equipment at 10 to 15 years or more[^nist82]: a pump-station [[plc]] installed in {yr} is {age} years old in 2026, and the office has gone through about {gens} of laptops in that time.',
      title: 'One controller\'s life against office laptops (example)',
      state: { yr: 2009 },
      controls: [{ k: 'yr', type: 'range', min: 1996, max: 2024, step: 1, label: 'PLC installed in', fmt: (v) => String(v) }],
      calc: (s) => ({ age: 2026 - s.yr, gens: ((n) => n + (n === 1 ? ' generation' : ' generations'))(Math.max(1, Math.ceil((2026 - s.yr) / 4))) }),
      cap: (s) => (s.age > 15 ? 'Past the 10 to 15 years NIST gives, the PLC is still running, probably on its original firmware and operating system.' : 'Within the 10 to 15 years NIST gives; NIST adds that many OT systems run operating systems their vendor no longer patches.[^nist82]'),
      draw: (f, s) => Raw(440, 150, (x, y) => {
        const X = (yr) => x + 20 + ((yr - 1995) / 40) * 400;
        let o = '';
        for (let yr = 1995; yr <= 2035; yr += 10) o += txt(X(yr), y + 144, String(yr), { a: 'middle', size: 11, cls: 'mono dim' }) + `<path d="M${X(yr)} ${y + 10} V${y + 128}" class="rule"/>`;
        o += txt(x + 20, y + 22, 'PLC (10–15 years, often longer)', { size: 11.5, cls: 'bold' });
        const e15 = Math.min(2035, s.yr + 15), e25 = Math.min(2035, s.yr + 25);
        o += `<rect x="${X(s.yr)}" y="${y + 30}" width="${X(e15) - X(s.yr)}" height="22" rx="3" class="bar ink"/>` + (e25 > e15 ? `<rect x="${X(e15)}" y="${y + 30}" width="${X(e25) - X(e15)}" height="22" rx="3" class="bx ghost"/>` : '');
        o += txt(x + 20, y + 78, 'office laptops (replaced every 4 years, example)', { size: 11.5, cls: 'bold' });
        for (let k = 0; s.yr + k * 4 < e25; k++) o += `<rect x="${X(s.yr + k * 4) + 1}" y="${y + 86}" width="${X(Math.min(e25, s.yr + k * 4 + 4)) - X(s.yr + k * 4) - 3}" height="22" rx="3" class="bar ${k % 2 ? 'blu' : 'off'}"/>`;
        o += `<path d="M${X(2026)} ${y + 4} V${y + 128}" class="ln acc" style="stroke-width:2"/>` + txt(X(2026) + 4, y + 124, 'now', { size: 11.5, cls: 'bold accT', halo: true });
        return o;
      }),
      art: { title: 'Asset inventory extract (made-up)', lang: 'text', body: (s) => `asset     installed  notes\nPS03-PLC  ${s.yr}       original firmware\nHMI-02    2014       Windows, out of support\nEWS-01    2017       old engineering software\nHIST-01   2019       plant historian`, hl: [1] },
    });
    st({
      text: 'A plant installs a [[patch]] only after the vendor and the utility have tested it, in an outage planned ahead[^nist82]: with outages every {gap} and {test} of testing, a fix waits about {wait} days on average (example numbers).',
      title: 'Days from patch release to installation (example)',
      state: { gap: 6, test: 4 },
      controls: [
        { k: 'gap', type: 'range', min: 1, max: 12, step: 1, label: 'Months between planned outages', fmt: (v) => v + (v === 1 ? ' month' : ' months') },
        { k: 'test', type: 'range', min: 0, max: 12, step: 1, label: 'Weeks of testing', fmt: (v) => v + (v === 1 ? ' week' : ' weeks') },
      ],
      calc: (s) => ({ wait: s.test * 7 + (s.gap * 30) / 2 }),
      cap: 'The flaw stays open for all of those days, so OT defenders rely on keeping attackers away from controllers: separate networks, controlled remote access and monitoring.',
      draw: (f, s) => Bars([{ label: 'Office laptop (example)', v: 14, text: '14 days', cls: 'blu' }, { label: 'Plant HMI (this example)', v: s.wait, text: `${s.wait} days`, cls: 'acc' }], { width: 170, max: 400 }),
      art: { title: 'Average wait for a plant patch', lang: 'py', body: (s) => `TEST_WEEKS, OUTAGE_MONTHS = ${s.test}, ${s.gap}         # example values\nwait = TEST_WEEKS * 7 + OUTAGE_MONTHS * 30 / 2   # test, then wait for the next outage\nprint(wait, 'days')   # prints: ${PYF(s.wait)} days`, hl: [0, 2] },
    });
    st({
      text: 'Remote access lets a vendor fix a pump station without driving there, and lets an attacker in the same way: the actors in advisory AA26-097A targeted modems on the [[ssh]] port, port 22, and controllers on the internet; the advisory asks owners to secure the cellular modems used for remote field access[^aa26]. Flip the switches.',
      title: 'Two ways into the Hilltop PLC (example)',
      state: { modem: true, jump: false },
      controls: [
        { k: 'modem', type: 'toggle', label: 'Cellular modem at the station, reachable from the internet' },
        { k: 'jump', type: 'toggle', label: 'Vendor goes through a jump host with MFA' },
      ],
      calc: (s) => ({
        c0: s.jump ? 'the vendor logs in to the jump host with MFA' : 'the vendor connects through a firewall rule opened for remote support',
        c3: s.modem ? 'the attacker passes straight through the modem to the PLC, without a firewall or jump host in the way' : 'with the modem removed, the attacker finds nothing to connect to',
      }),
      frames: [
        { cap: 'Vendor: {c0}.', ms: 2200 },
        { cap: 'The vendor\'s session reaches the PLC to fix a pump.', ms: 2000 },
        { cap: 'Attacker: an internet scan finds port 22 (SSH) open on the station\'s cellular modem.', ms: 2400 },
        { cap: 'Then {c3}.', ms: 2800 },
      ],
      draw: (f, s) => Net({
        nodes: {
          ven: { at: [0, 0], icon: 'laptop', label: 'Vendor engineer', cls: f <= 1 ? 'blu' : '' },
          fw: { at: [1, 0], icon: s.jump ? 'server' : 'firewall', label: s.jump ? 'Jump host + MFA' : 'Firewall rule', cls: f <= 1 ? 'blu' : '' },
          atk: { at: [0, 2], icon: 'attacker', label: 'Attacker', cls: f >= 2 ? 'acc' : '' },
          modem: { at: [1, 2], icon: 'tower', label: 'Cellular modem', sub: s.modem ? 'port 22 open' : 'removed', cls: !s.modem ? 'off' : f >= 2 ? 'acc' : '' },
          plc: { at: [2, 1], icon: 'plc', label: 'Hilltop PLC', cls: f === 1 ? 'blu' : f === 3 && s.modem ? 'acc' : '' },
        },
        links: [
          { a: 'ven', b: 'fw', cls: f === 0 ? 'blu' : '', pkt: f === 0 ? 0.5 : null },
          { a: 'fw', b: 'plc', cls: f === 1 ? 'blu' : '', pkt: f === 1 ? 0.5 : null },
          { a: 'atk', b: 'modem', label: 'SSH', cls: f >= 2 && s.modem ? 'acc' : '', dash: !s.modem, pkt: f === 2 ? 0.6 : null },
          ...(s.modem ? [{ a: 'modem', b: 'plc', cls: f === 3 ? 'acc' : '', pkt: f === 3 ? 0.5 : null }] : []),
        ],
      }, { cw: 140, rh: 96 }),
      art: { title: 'AA26-097A mitigations (excerpt)', lang: 'text', body: '- "remove inbound port exposure," so the OT system is never directly exposed to the internet or external networks ... Do this through a secure gateway (jump host) that brokers the connection.\n- Ensure cellular modems, used for remote field connectivity and access, are secured with strong authentication and updated.', hl: (s) => (s.modem ? [1] : s.jump ? [0] : []) },
      note: 'NIST adds that remote access "should not circumvent or negate safety or security controls"[^nist82].',
    });
    st({
      text: 'Many industrial protocols do not check who sent a command, so a [[plc]] accepts a new stop level from any computer that can reach it, exactly as it accepts one from the [[hmi]][^nist82]. [[@ot-protocols|Modbus and DNP3, byte by byte]] takes these frames apart.',
      title: 'Two writes to the Hilltop PLC',
      frames: [
        { cap: 'The HMI writes 90 to the stop level, as the operator asked.', hl: [1], ms: 2200 },
        { cap: 'The PLC accepts it and answers OK.', hl: [1], ms: 1800 },
        { cap: 'A laptop the district has never seen writes 120 to the same register.', hl: [3], ms: 2400 },
        { cap: 'The PLC accepts that too: the frame does not carry a user name, password or signature to check.', hl: [3], ms: 2400 },
        { cap: 'On its next scan the PLC lets the tank fill to 120%, which is past the top.', hl: [1, 3], ms: 2800 },
      ],
      draw: (f) => Seq([['HMI', null, 'hmi'], ['Hilltop PLC', null, 'plc'], ['Unknown laptop', null, 'attacker']], [
        { a: 0, b: 1, label: 'write stop level = 90', cls: 'blu' },
        { a: 1, b: 0, label: 'OK', ret: true, cls: 'blu' },
        { a: 2, b: 1, label: 'write stop level = 120' },
        { a: 1, b: 2, label: 'OK', ret: true },
        { a: 1, self: 'stop level is now 120' },
      ], f, { gx: 160 }),
      art: { title: 'The two writes as Modbus/TCP bytes (example: the station\'s Modbus gateway passes them to the PLC as unit 1)', lang: 'hex', body: '# from the HMI, 10.20.3.15\n00 07 00 00 00 06 01 06 00 01 00 5A\n# from 10.20.3.99\n00 01 00 00 00 06 01 06 00 01 00 78\n# both: function 06 (write one\n# register) to register 00 01.\n# Only the transaction number and\n# the value differ: 5A = 90, 78 = 120.' },
    });
    q({ q: 'The district\'s IT team wants to add the plant network to tonight\'s weekly vulnerability scan. What should the analyst advise?', choices: ['Run it: a scan only reads, so it cannot affect the plant', 'Scan the plant only during a planned outage, or use passive monitoring, because active scans can upset controllers', 'Leave the plant out of all security monitoring to be safe'], a: 1, why: 'NIST warns that active scans may cause device instability or interfere with the process state, and recommends scheduling them during planned OT outages[^nist82]. Passive monitoring listens to traffic without sending any.', hints: ['A scan sends traffic that old controllers may not handle.', '', 'The plant still needs monitoring; it needs methods that do not disturb it.'] });

    // ================================================================ 4
    ch('One control room, fourteen pump stations');
    st({
      text: 'A [[scada]] system runs a process spread over a wide area from one control room: its server polls the [[rtu|RTUs]] at the 14 pump stations in turn over radio, fiber or phone lines[^nist82]. At {poll} per station, a value on screen can be {cycle} seconds old.',
      title: 'The district\'s polling round (example timing)',
      state: { poll: 2 },
      controls: [{ k: 'poll', type: 'range', min: 1, max: 10, step: 1, label: 'Seconds per station', fmt: (v) => v + (v === 1 ? ' second' : ' seconds') }],
      calc: (s) => {
        const o = { cycle: s.poll * 14 };
        for (let f = 0; f < 7; f++) o['c' + f] = `${2 * f * s.poll}–${(2 * f + 2) * s.poll} s`;
        return o;
      },
      frames: [0, 1, 2, 3, 4, 5, 6].map((f) => ({ cap: `{c${f}}: stations ${2 * f + 1} and ${2 * f + 2} report; the other 12 values on screen are older, up to {cycle} seconds.`, ms: 1300 })),
      draw: (f, s) => Ring([2 * f, 2 * f + 1], s.cycle),
      note: 'An attacker who changes a setpoint at one station is seen on the HMI only at that station\'s next poll, and only if the HMI is telling the truth.',
    });
    st({
      text: 'The [[historian]] stores every value the control system reports, with a timestamp, so after an incident it shows when the stop level changed; [[nist]] notes that historians can supply event data in an investigation[^nist82]. Search it.',
      title: 'Historian export, Hilltop tank, night of the attack (made-up)',
      state: { qq: 'STOP' },
      controls: [{ k: 'qq', type: 'text', label: 'Search', placeholder: 'STOP, TANK_LVL, 04:' }],
      calc: (s) => ({ hits: HIST.filter((r) => r.join(' ').toLowerCase().includes(String(s.qq).toLowerCase())).length, total: HIST.length }),
      cap: '{hits} of {total} rows match. A historian records when a value changed, not who changed it: the network logs or a network monitor must show which computer wrote it.',
      view: (f, s) => {
        const q0 = String(s.qq).toLowerCase(), rows = HIST.filter((r) => r.join(' ').toLowerCase().includes(q0));
        return `<pre class="mono" style="margin:0;padding:0 6px;font-size:12.5px;line-height:1.55;white-space:pre-wrap">time                 tag                 value\n${rows.map((r) => { const line = `${r[0]}  ${r[1].padEnd(19)} ${r[2]}`; return r[2] === '120' || r[1] === 'PS03.ALARM_ENABLE' ? `<b style="color:var(--accT)">${esc(line)}</b>` : esc(line); }).join('\n') || 'no match'}</pre>`;
      },
    });
    st({
      text: 'Whoever controls an [[ews]], or a copy of its vendor software, can upload a [[plc]]\'s [[projfile|project file]], change the logic and download it back, as the actors in AA26-097A did[^aa26]. The key switch in RUN blocks the download but does not stop new [[tag]] values[^rockmodes].',
      title: 'Changing a Rockwell-style PLC (example)',
      state: { key: false },
      controls: [{ k: 'key', type: 'toggle', label: 'PLC key switch in RUN' }],
      calc: (s) => ({ dl: s.key ? 'the PLC refuses: in RUN it cannot accept a new project' : 'the PLC accepts the project and runs the new logic on its next scan' }),
      frames: [
        { cap: 'The engineering software asks the PLC for its project file.', ms: 2000 },
        { cap: 'The PLC sends it: the whole program, with every tag name.', ms: 2000 },
        { cap: 'The attacker adds a rung that ignores the stop level.', ms: 2200 },
        { cap: 'The software downloads the changed project to the PLC.', ms: 2000 },
        { cap: 'Result: {dl}.', ms: 2600 },
        { cap: 'The attacker writes a new value to the stop-level tag instead.', ms: 2200 },
        { cap: 'Accepted in any mode: RUN blocks new logic, not new values. Only network controls or a controller that checks who writes (such as Rockwell\'s CIP Security, where supported) stop this.', ms: 3200 },
      ],
      draw: (f, s) => Seq([['Engineering software', 'ews', 'laptop'], ['Hilltop PLC', null, 'plc']], [
        { a: 0, b: 1, label: 'upload project' },
        { a: 1, b: 0, label: 'project file', ret: true },
        { a: 0, self: 'add rung: ignore stop level' },
        { a: 0, b: 1, label: 'download new project' },
        { a: 1, b: 0, label: s.key ? 'refused: key in RUN' : 'accepted', ret: true, cls: s.key ? 'blu' : 'acc' },
        { a: 0, b: 1, label: 'write PUMP_STOP_LVL = 120' },
        { a: 1, b: 0, label: 'accepted', ret: true },
      ], f, { gx: 270 }),
      note: 'Rockwell\'s manual: in Run mode the controller cannot download a project or be edited online, but it still sends and receives data in response to messages and produces and consumes tags[^rockmodes]. AA26-097A tells owners to leave the switch in RUN[^aa26]. Dragos says CIP Security would have blocked TurnTag, but older CompactLogix 5370 controllers cannot use it[^sw_turntag].',
    });
    q({ q: 'The HMI showed the Hilltop tank at a steady 62% all night, yet the tank overflowed at 04:42. Where should an analyst look first to learn what really happened in the PLC?', choices: ['Screenshots of the HMI', 'The historian, plus network logs showing which computer wrote to the PLC', 'The office email server'], a: 1, why: 'The historian collects values the control system reports, so it can show the stop level changing at 01:58 even though the screen lied. It does not say who made the change; network logs or a passive network monitor do.', hints: ['The HMI is the thing that was lying.', '', 'Email may matter later, if the attacker came in through the office, but it does not show the PLC.'] });

    // ================================================================ 5
    ch('Safety layers that do not trust the PLC');
    const LOP = ['PLC control logic', 'Alarm and operator', 'Hardwired float switch', 'Overflow pipe', 'Emergency response'];
    st({
      text: 'A well-designed plant stacks independent layers of protection, so that one failed or hacked layer is caught by the next; the layers that do not run [[plc]] code are the ones an attacker on the network cannot change (example design).',
      title: 'Layers between the Hilltop tank and a flood (example design)',
      frames: [
        { cap: 'Normally the PLC logic alone keeps the level between 40% and 90%.', hl: [1], ms: 2200 },
        { cap: 'The attacker raises the stop level: the PLC itself now overfills the tank.', hl: [1], ms: 2200 },
        { cap: 'The attacker also switches alarms off and spoofs the HMI, so the operator sees nothing wrong.', hl: [2], ms: 2600 },
        { cap: 'The float switch at 97% cuts power to the pump: it does not run any code the attacker can change.', hl: [3], ms: 2600 },
        { cap: 'If the switch failed too, the overflow pipe would carry water away: wasteful, but the tank survives.', hl: [4], ms: 2600 },
      ],
      draw: (f) => Stages(LOP, { bw: 124, perRow: 3, cls: (i) => (f === 0 ? (i === 0 ? 'blu' : 'off') : i === 0 ? 'acc' : i === 1 ? (f >= 2 ? 'acc' : 'off') : i === 2 ? (f === 3 ? 'blu pop' : f === 4 ? 'acc' : 'off') : i === 3 ? (f === 4 ? 'blu pop' : 'off') : 'off') }),
      art: { title: 'Which layers an attacker on the network can change', lang: 'text', body: 'layer                 PLC     changeable\n                      code?   by network?\n1 PLC control logic   yes     yes\n2 alarm and operator  yes     yes\n3 float switch        no      no\n4 overflow pipe       no      no\n5 emergency response  no      no' },
    });
    st({
      text: 'A [[interlock]] such as a float switch wired to the pump starter keeps working when the [[plc]] and [[hmi]] lie, because it does not run code: with the stop level at {stop}, alarms off and the HMI spoofed, {outcome} (example model).',
      title: 'Hilltop tank level with and without the float switch (example)',
      state: { start: 40, stop: 120, alarms: false, spoof: true, resp: 5, float: false },
      controls: [
        { k: 'float', type: 'toggle', label: 'Float switch cuts the pump at 97%' },
        { k: 'stop', type: 'range', min: 50, max: 130, step: 5, label: 'Stop level (attacker)', fmt: (v) => v + '%' },
      ],
      calc: (s) => { const r = tankSim(s); return { r, outcome: r.event ? `the tank overflows at ${HM(r.event.t)}` : s.float && r.tr.some((p) => p.trip) ? 'the switch holds the level between 94% and 97%' : 'the tank stays within its limits' }; },
      cap: (s) => (s.float ? 'The float switch cuts the pump each time the water reaches 97% and lets it restart below 94% (example design).' : 'Without the switch, nothing outside the PLC stops the pump.'),
      draw: (f, s) => Chart({ w: 440, h: 190, x0: 0, x1: 210, y0: 0, y1: 100, yt: [0, 50, 100], yf: (v) => v + '%', xt: [[0, '0:00'], [60, '1:00'], [120, '2:00'], [180, '3:00']], lines: [...(s.float ? [{ v: 97, label: 'float switch 97', cls: 'blu' }] : []), ...(s.stop <= 100 ? [{ v: s.stop, label: 'stop ' + s.stop, cls: 'acc', left: true }] : []), { v: 40, label: 'start 40', cls: 'blu', left: true }], series: [{ pts: [[0, 62], [210, 62]], cls: 'blu', dash: '6 4' }, { pts: s.r.tr.map((p) => [p.t, p.level]), cls: s.r.event ? 'acc' : 'ink' }], marks: s.r.event ? [{ t: s.r.event.t, v: 100, label: 'overflow ' + HM(s.r.event.t) }] : [] }),
      art: { title: 'The model with the float switch', lang: 'py', body: (s) => tankPy(s, true, s.r), hl: [3, 13] },
      note: 'The dashed blue line is what the spoofed HMI shows: 62% all night.',
    });
    st({
      text: 'A [[sis]] is a separate controller with its own sensors that brings the process to a safe state when a limit is crossed, independently of the [[bpcs]]; [[nist]] notes that SISs are typical in chemical, refinery and nuclear processes[^nist82]. Flip the switches.',
      title: 'Control PLC and safety controller (example)',
      state: { atk: true, icss: false },
      controls: [
        { k: 'atk', type: 'toggle', label: 'Attacker controls the engineering PC' },
        { k: 'icss', type: 'toggle', label: 'Safety controller on the same network and software' },
      ],
      calc: (s) => ({ sisHit: s.atk && s.icss }),
      cap: (s) => (s.sisHit ? 'With a shared network and shared engineering software, the attacker can reach the last automated layer too. The TRITON attack did this in 2017: attackers reached Triconex safety controllers through the safety engineering workstation, and the attack came to light when some controllers failed safe and shut the plant down.[^triton]' : s.atk ? 'The attacker can change the control PLC, but the safety controller has its own sensor and its own programming path, so it still trips the pump.' : 'Two separate paths to the same pump starter: the control PLC runs it, the safety controller can only stop it.'),
      draw: (f, s) => Net({
        nodes: {
          ews: { at: [1, 0], icon: 'laptop', label: 'Engineering PC', cls: s.atk ? 'acc' : '' },
          plc: { at: [0, 1], icon: 'plc', label: 'Control PLC', sub: 'BPCS', cls: s.atk ? 'acc' : '' },
          sis: { at: [2, 1], icon: 'shield', label: 'Safety controller', sub: 'SIS', cls: s.sisHit ? 'acc' : 'blu' },
          s1: { at: [0, 2], icon: 'sensor', label: 'Level sensor' },
          fin: { at: [1, 2], icon: 'bolt', label: 'Pump starter', cls: s.sisHit ? 'acc' : '' },
          s2: { at: [2, 2], icon: 'sensor', label: 'Separate high-level switch' },
        },
        links: [
          { a: 'ews', b: 'plc', cls: s.atk ? 'acc' : '' },
          ...(s.icss ? [{ a: 'ews', b: 'sis', cls: s.sisHit ? 'acc' : '' }] : []),
          { a: 's1', b: 'plc' }, { a: 's2', b: 'sis', cls: 'blu' },
          { a: 'plc', b: 'fin', label: 'run', cls: s.atk ? 'acc' : '' },
          { a: 'sis', b: 'fin', label: 'trip', cls: s.sisHit ? 'acc' : 'blu' },
        ],
      }, { cw: 140, rh: 104 }),
    });
    st({
      text: 'The last layer is people who can run the plant by hand: [[cisa]] and its partners tell [[ot]] owners to practice manual operation[^cisa_pm], and in July 2026 some US water utilities hit by attackers switched to manual operations[^bc_turntag][^sw_turntag].',
      title: 'Manual operation drill, Hilltop station (example)',
      draw: () => Doc('Drill card: run pump station 3 by hand', [
        { s: '1. Set the pump\'s HAND-OFF-AUTO switch to HAND.', b: true },
        '   The pump now ignores the PLC.',
        { s: '2. Read the tank level on the local gauge every 15 minutes.', b: true },
        { s: '3. Run the pump between 40% and 90% by hand; radio the control room each change.', b: true },
        { s: '4. Log every reading on paper: the historian may be untrustworthy.', b: true },
        '',
        { s: 'Practice twice a year, with the staffing you would have at 2 a.m.', cls: 'blu' },
      ], { width: 410, icon: 'doc', size: 13.5 }),
      note: 'In the first wave of the July 2026 attacks, one utility went offline and others lost system pressure, switched to manual operations and issued boil-water advisories[^bc_turntag].',
    });
    q({ q: 'Which protection still stops the Hilltop overflow if the attacker controls the PLC, the HMI and the engineering workstation?', choices: ['A stronger password on the HMI', 'A float switch wired directly to the pump starter', 'A second alarm rung in the PLC program'], a: 1, why: 'The float switch is the only choice that does not run PLC code or need a screen, so nothing the attacker controls can change it.', hints: ['The attacker already controls the HMI.', '', 'The attacker can delete or override the new rung, as in AA26-097A.'] });

    // ================================================================ 6
    ch('The Purdue levels');
    st({
      text: 'The [[purdue]] sorts a plant\'s systems into levels by how close they are to the physical process; lower levels have more access to the process and fewer built-in security features[^sans_purdue]. Click a level.',
      title: 'Alder Valley Water District on the Purdue levels (example)',
      state: { lv: 3 },
      controls: [{ k: 'lv', type: 'choice', label: 'Level', options: [[0, '4–5'], [1, 'DMZ'], [2, '3'], [3, '2'], [4, '1'], [5, '0']] }],
      draw: (f, s) => V([
        Layers(PURDUE.map((p, i) => ({ label: p.label, items: p.items, set: ['lv', i] })), { on: s.lv, width: 430, lw: 128, bh: 56, cuts: [{ at: 0, label: 'firewall', cls: 'ink' }, { at: 1, label: 'firewall', cls: 'ink' }] }),
        Doc(PURDUE[s.lv].label, [{ s: 'What lives here', b: true }, PURDUE[s.lv].lives, { s: 'What an attacker here can do', b: true }, { s: PURDUE[s.lv].gain, cls: 'acc' }, { s: PURDUE[s.lv].ex, dim: true }], { width: 430, size: 13.5 }),
      ], { gap: 12 }),
      note: 'SANS describes the original Purdue Enterprise Reference Architecture as never intended to be a cybersecurity model, and notes that it has no DMZ, though DMZs are common in practice. It remains a common way to describe where systems sit[^sans_purdue].',
    });
    st({
      text: 'The model assumes traffic crosses each level in turn, but a controller that answers from the internet or a cellular modem at a pump station gives an attacker a path that skips every level above it[^aa26]. With these switches, the easiest path crosses {fw} firewalls.',
      title: 'Paths from the internet to the Hilltop PLC (example)',
      state: { exposed: false, modem: false, vendor: false },
      controls: [
        { k: 'exposed', type: 'toggle', label: 'PLC answers from the internet' },
        { k: 'modem', type: 'toggle', label: 'Cellular modem at the station' },
        { k: 'vendor', type: 'toggle', label: 'Vendor remote tool on the HMI' },
      ],
      calc: (s) => ({ fw: s.exposed || s.modem ? 0 : s.vendor ? 1 : 2 }),
      cap: (s) => (s.exposed ? 'Here the internet reaches the PLC through port 502 on the station\'s Modbus gateway (example). In the 2026 campaign the actors connected to internet-facing PLCs on ports 44818, 2222, 102 and 502[^aa26]; CISA warns that such devices are quickly found by searching public IP ranges for open ports, and its first mitigation is to remove OT connections to the internet[^cisa_pm].' : s.modem ? 'A modem with an open port is a door in the pump station wall: AA26-097A reports attackers on modems at port 22[^aa26].' : s.vendor ? 'A remote-support tool installed on the HMI crosses the office and DMZ in one hop, on the vendor\'s password.' : 'With no shortcuts, an attacker must get into the office, then through two firewalls, before reaching the HMI or the PLC.'),
      draw: (f, s) => Net({
        nodes: {
          atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', cls: 'acc' },
          ven: { at: [2, 0], icon: 'laptop', label: 'Vendor', cls: s.vendor ? 'acc' : 'off' },
          off: { at: [1, 1], icon: 'laptop', label: 'Office PC', sub: 'level 4' },
          dmz: { at: [1, 2], icon: 'server', label: 'DMZ server', sub: 'DMZ' },
          hmi: { at: [1, 3], icon: 'hmi', label: 'HMI', sub: 'level 2', cls: s.vendor ? 'acc' : '' },
          modem: { at: [0, 4], icon: 'tower', label: 'Modem', sub: 'at the station', cls: s.modem ? 'acc' : 'off' },
          plc: { at: [1, 4], icon: 'plc', label: 'Hilltop PLC', sub: 'level 1', cls: s.exposed || s.modem || s.vendor ? 'acc' : '' },
        },
        links: [
          { a: 'atk', b: 'off', label: 'phishing', dash: true }, { a: 'off', b: 'dmz', dash: true }, { a: 'dmz', b: 'hmi', dash: true }, { a: 'hmi', b: 'plc', cls: s.vendor ? 'acc' : '' },
          ...(s.exposed ? [{ a: 'atk', b: 'plc', cls: 'acc', label: 'port 502', lpos: 0.12 }] : []),
          ...(s.modem ? [{ a: 'atk', b: 'modem', cls: 'acc', label: 'SSH' }, { a: 'modem', b: 'plc', cls: 'acc' }] : []),
          ...(s.vendor ? [{ a: 'ven', b: 'hmi', cls: 'acc', label: 'remote tool' }] : []),
        ],
      }, { cw: 140, rh: 100 }),
    });
    st({
      text: '[[nist]] recommends a [[dmz]] between the business and plant networks, so that all traffic between them goes through services in the DMZ[^nist82]: the plant historian pushes data out to a copy there, and office staff read the copy.',
      title: 'Getting plant data to the office (example)',
      state: { direct: false, diode: false },
      controls: [
        { k: 'direct', type: 'toggle', label: 'Office reads the plant historian directly' },
        { k: 'diode', type: 'toggle', label: 'One-way data diode for the push' },
      ],
      cap: (s) => (s.direct ? 'One firewall rule from the office into the plant means a compromised office PC can reach the plant historian, and from there the control network.' : s.diode ? 'A [[datadiode]] lets data leave the plant and physically cannot carry anything back in.' : 'No office computer ever opens a connection into the plant; the plant historian only sends data out.'),
      draw: (f, s) => Net({
        nodes: {
          off: { at: [0, 0], icon: 'laptop', label: 'Office analyst', sub: 'business network', cls: s.direct ? 'acc' : '' },
          copy: { at: [1, 1], icon: 'db', label: 'Historian copy', cls: 'blu' },
          hist: { at: [0, 2], icon: 'db', label: 'Plant historian', sub: 'plant network', cls: s.direct ? 'acc' : '' },
          plc: { at: [0, 3], icon: 'plc', label: 'PLCs', sub: 'plant network' },
        },
        links: [
          { a: 'off', b: 'copy', label: 'read reports', cls: 'blu' },
          { a: 'hist', b: 'copy', label: s.diode ? 'one-way push' : 'push', cls: 'blu' },
          { a: 'plc', b: 'hist', label: 'readings' },
          ...(s.direct ? [{ a: 'off', b: 'hist', label: 'direct query', cls: 'acc', lpos: 0.3 }] : []),
        ],
        zones: [{ from: [0, 1], to: [1, 1], label: 'DMZ', cls: 'blu' }],
      }, { cw: 170, rh: 122 }),
      art: { title: 'IT/OT firewall rules (example)', lang: 'text', body: (s) => ['# office reads the historian copy', 'allow 10.10.0.0/16 -> 10.50.1.20 tcp/443', '# plant historian pushes to the copy', 'allow 10.60.1.10 -> 10.50.1.20 tcp/443', ...(s.direct ? ['# office queries the plant historian', 'allow 10.10.0.0/16 -> 10.60.1.10 tcp/443'] : []), '# nothing else crosses', 'deny any -> any'].join('\n'), hl: (s) => (s.direct ? [4, 5] : [2, 3]) },
    });
    q({ q: 'An office analyst wants live tank levels in a spreadsheet. Which design keeps to the DMZ model?', choices: ['Open a firewall rule so the spreadsheet queries the plant historian', 'Have the plant historian push data to a copy in the DMZ, and point the spreadsheet at the copy', 'Install the SCADA client on the analyst\'s office laptop'], a: 1, why: 'Data flows outward to the DMZ, and nothing in the office opens a connection into the plant.', hints: ['That rule gives every compromised office PC a path into the plant.', '', 'That puts a level 2 tool on the business network.'] });

    // ================================================================ 7
    ch('Zones, security levels and controller modes', { detail: true });
    const ZONES = {
      off: { name: 'Business network', assets: 'office PCs, email, billing', sl: 'outside the control system; IT controls apply' },
      dmz: { name: 'DMZ', assets: 'historian copy, patch server, remote-access gateway', sl: 'SL 2 (example)' },
      cc: { name: 'Control center', assets: 'HMIs, SCADA server, historian, engineering PC', sl: 'SL 3 (example)' },
      ps: { name: 'Pump stations', assets: '14 RTUs and PLCs, cellular and radio links', sl: 'SL 2 (example)' },
      sis: { name: 'Safety', assets: 'safety controllers and their switches', sl: 'SL 3 (example)' },
    };
    const SL = ['SL 1: casual or coincidental violation', 'SL 2: intentional, with simple means, low resources, generic skills, low motivation', 'SL 3: intentional, with sophisticated means, moderate resources, control-system-specific skills, moderate motivation', 'SL 4: intentional, with sophisticated means, extended resources, control-system-specific skills, high motivation'];
    st({
      text: 'Instead of placing systems on fixed levels, the [[iec62443]] standards group assets that share security requirements into [[zone|zones]], joined by [[conduit|conduits]], and give each zone a target [[seclevel]] from a risk assessment[^isa62443]. Click a zone.',
      title: 'The district as zones and conduits (example)',
      state: { z: 'cc' },
      controls: [{ k: 'z', type: 'choice', label: 'Zone', options: [['off', 'Business'], ['dmz', 'DMZ'], ['cc', 'Control center'], ['ps', 'Pump stations'], ['sis', 'Safety']] }],
      calc: (s) => ({ slv: ZONES[s.z].sl }),
      cap: 'Target for this zone: **{slv}**.',
      draw: (f, s) => V([
        Net({
          nodes: {
            off: { at: [0, 0], icon: 'building', label: 'Business', cls: s.z === 'off' ? 'acc' : '', set: ['z', 'off'] },
            dmz: { at: [0, 1], icon: 'server', label: 'DMZ', cls: s.z === 'dmz' ? 'acc' : '', set: ['z', 'dmz'] },
            cc: { at: [0, 2], icon: 'hmi', label: 'Control center', cls: s.z === 'cc' ? 'acc' : '', set: ['z', 'cc'] },
            ps: { at: [0, 3], icon: 'plc', label: 'Pump stations', cls: s.z === 'ps' ? 'acc' : '', set: ['z', 'ps'] },
            sis: { at: [1, 2], icon: 'shield', label: 'Safety', cls: s.z === 'sis' ? 'acc' : '', set: ['z', 'sis'] },
          },
          links: [{ a: 'off', b: 'dmz', label: 'conduit', both: true }, { a: 'dmz', b: 'cc', label: 'conduit', both: true }, { a: 'cc', b: 'ps', label: 'radio conduit', both: true }, { a: 'cc', b: 'sis', label: 'read-only', plain: false }],
          zones: [{ from: { off: [0, 0], dmz: [0, 1], cc: [0, 2], ps: [0, 3], sis: [1, 2] }[s.z], to: { off: [0, 0], dmz: [0, 1], cc: [0, 2], ps: [0, 3], sis: [1, 2] }[s.z], cls: 'acc' }],
        }, { cw: 170, rh: 112 }),
        Doc('Zone: ' + ZONES[s.z].name, [{ s: 'Assets: ' + ZONES[s.z].assets }, { s: 'Target: ' + ZONES[s.z].sl, b: true, cls: 'acc' }], { width: 400, size: 13.5 }),
      ], { gap: 10 }),
      art: { title: 'IEC 62443 security levels (ISA quick start guide)', lang: 'text', body: SL.join('\n'), hl: (s) => [{ off: -1, dmz: 1, cc: 2, ps: 1, sis: 2 }[s.z]].filter((i) => i >= 0) },
    });
    const MODES = { run: 1, rrun: 2, rprog: 3, prog: 4 };
    st({
      text: 'Rockwell\'s manual lists five Logix controller modes; the four in daily use, Run, Remote Run, Remote Program and Program, are set by the key switch or, in the remote modes, by software. Only the program modes accept a new project; only Run also blocks online edits and mode changes from software[^rockmodes]. Pick a mode.',
      title: 'What a Logix controller allows in each mode',
      state: { m: 'run' },
      controls: [{ k: 'm', type: 'choice', label: 'Mode', options: [['run', 'Run'], ['rrun', 'Remote Run'], ['rprog', 'Remote Program'], ['prog', 'Program']] }],
      cap: (s) => ({ run: 'Run: the logic runs and cannot be changed from software. Data still flows, so tag values can still be written.', rrun: 'Remote Run: the logic runs and can be edited online, which an attacker with the engineering software can do too.', rprog: 'Remote Program: the logic stops and a new project can be downloaded; outputs go to their program-mode state.', prog: 'Program: the logic stops; a project can be downloaded, but software cannot switch the mode back.' }[s.m]),
      draw: (f, s) => {
        const c = MODES[s.m], yn = (v, j) => ({ s: v ? 'yes' : 'no', cls: j === c ? (v ? 'acc' : 'blu') : '', b: j === c });
        const rows = [
          ['Execute logic, drive outputs', 1, 1, 0, 0],
          ['Exchange data, tags', 1, 1, 1, 1],
          ['Edit the program online', 0, 1, 1, 1],
          ['Download a new project', 0, 0, 1, 1],
          ['Change mode from software', 0, 1, 1, 0],
        ];
        return Table([['Controller can…', 'Run', 'Rem. Run', 'Rem. Prog', 'Program'], ...rows.map((r) => [r[0], ...r.slice(1).map((v, j) => yn(v, j + 1))])], { colW: [168, 56, 66, 70, 64] });
      },
      note: 'Rows follow Rockwell\'s list for ControlLogix 5580 controllers; "exchange data" covers sending and receiving data in response to messages and producing and consuming tags[^rockmodes].',
    });
    q({ q: 'Interview question: the district\'s general manager asks why the plant cannot install Windows updates every month like the office. Answer in three sentences.', a: 'The plant runs a process that must not stop, so updates wait for outages that are planned days or weeks ahead, and each update must first be tested by the vendor and by us. Some plant computers run software the vendor no longer patches, because the equipment lasts 10 to 15 years or more. So we protect them mainly by keeping attackers away from them: separate networks, controlled remote access, and monitoring for unexpected changes.', why: 'Each sentence rests on NIST SP 800-82r3[^nist82].' });
  },
});
