// Modbus and DNP3, byte by byte (track: ot). Running example: pump station 3 (the Hilltop tank) of the made-up
// Alder Valley Water District. Its Modbus gateway at 10.20.3.20 serves serial device 1 (the pump PLC) and device 2
// (a chlorine analyzer). Pump station 7 has a DNP3 outstation (address 10) polled by the SCADA master (address 1).
// Local helpers: byte formatting, brackets over Bytes rows, the DNP3 CRC and SHA-256/HMAC (checked against Python).

// ---- byte helpers
const HX = (n) => n.toString(16).toUpperCase().padStart(2, '0');
const B2 = (n) => [(n >> 8) & 255, n & 255]; // 16 bits, high byte first (Modbus)
const L2 = (n) => [n & 255, (n >> 8) & 255]; // 16 bits, low byte first (DNP3)
const HS = (a) => a.map(HX).join(' ');
const HH = (h) => String(h).padStart(2, '0') + ':00';
const PYF = (v) => (Number.isInteger(v) ? v.toFixed(1) : String(v)); // how Python prints a float

// labelled brackets drawn above a Bytes row: parts [{n: number of bytes, label, cls}]
const Over = (parts, bw = 34) => Raw(parts.reduce((a, p) => a + p.n, 0) * bw, 22, (x, y) => {
  let s = '', cx = x;
  for (const p of parts) {
    if (!p.label) { cx += p.n * bw; continue; }
    const x1 = cx + 2, x2 = cx + p.n * bw - 4, tc = p.cls === 'acc' ? 'accT' : p.cls === 'blu' ? 'bluT' : 'dim';
    s += `<path d="M${x1} ${y + 21} V${y + 15} H${x2} V${y + 21}" class="ln ${p.cls || ''}" fill="none"/><text x="${(x1 + x2) / 2}" y="${y + 11}" text-anchor="middle" font-size="11.5" class="bold ${tc}">${esc(p.label)}</text>`;
    cx += p.n * bw;
  }
  return s;
});

// ---- DNP3 link-layer CRC (reflected polynomial 0xA6BC, initial 0, result inverted; sent low byte first)
const crcDnp = (bs) => {
  let c = 0;
  for (const b of bs) { c ^= b; for (let i = 0; i < 8; i++) c = c & 1 ? (c >>> 1) ^ 0xa6bc : c >>> 1; }
  return c ^ 0xffff;
};

// ---- SHA-256 and HMAC-SHA-256 on byte arrays (tested against Python's hashlib/hmac)
const SHA_K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
function sha256(msg) {
  const m = msg.slice(), l = m.length * 8;
  m.push(0x80); while (m.length % 64 !== 56) m.push(0);
  for (let i = 7; i >= 0; i--) m.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const r = (x, n) => (x >>> n) | (x << (32 - n)), w = new Array(64);
  for (let o = 0; o < m.length; o += 64) {
    for (let i = 0; i < 64; i++) {
      w[i] = i < 16 ? ((m[o + 4 * i] << 24) | (m[o + 4 * i + 1] << 16) | (m[o + 4 * i + 2] << 8) | m[o + 4 * i + 3]) | 0
        : (w[i - 16] + (r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3)) + w[i - 7] + (r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10))) | 0;
    }
    let [a, b, c, d, e, f, g, k] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (k + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + SHA_K[i] + w[i]) | 0;
      const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      k = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, k].forEach((v, i) => { h[i] = (h[i] + v) | 0; });
  }
  return h.flatMap((v) => [v >>> 24, (v >>> 16) & 255, (v >>> 8) & 255, v & 255]);
}
function hmac256(key, msg) {
  const k = key.length > 64 ? sha256(key) : key.slice();
  while (k.length < 64) k.push(0);
  return sha256(k.map((b) => b ^ 0x5c).concat(sha256(k.map((b) => b ^ 0x36).concat(msg))));
}
const fromHex = (s) => s.replace(/\s+/g, '').match(/../g).map((x) => parseInt(x, 16));

// ---- the Hilltop pump PLC and the chlorine analyzer (made-up register maps): [name, value, short label]
const DISC = [['float switch high', 0, 'float'], ['pump running', 1, 'running']];
const COILS = [['alarms enabled', 1, 'alarms'], ['pump hand-run', 0, 'hand-run']];
const INREG = [['tank level, %', 62, 'level'], ['discharge pressure, psi', 58, 'psi']];
const HOLD = [['start level, %', 40, 'start'], ['stop level, %', 90, 'stop'], ['high-level alarm, %', 95, 'high'], ['low-level alarm, %', 15, 'low']];
const CL2 = [['free chlorine, mg/L × 100', 152, 'Cl × 100']];
const DEV = { 1: { name: 'pump PLC', t: { 3: HOLD, 4: INREG, 5: COILS, 6: HOLD } }, 2: { name: 'chlorine analyzer', t: { 4: CL2 } } };
const FNAME = { 3: 'read holding registers', 4: 'read input registers', 5: 'write single coil', 6: 'write single register' };
const EXN = { 1: 'illegal function', 2: 'illegal data address', 3: 'illegal data value', 11: 'gateway target device failed to respond' };
const nm = (r) => r[0].replace(/, (%|psi|mg\/L × 100)$/, '');

// Modbus/TCP request fields for Bytes: transaction, protocol, length, unit, function, address, value or count
const mbFields = (q, last, lastSub) => [
  { b: HS(q.slice(0, 2)), label: 'Trans. id', sub: String(q[0] * 256 + q[1]) },
  { b: HS(q.slice(2, 4)), label: 'Protocol', sub: '0 = Modbus' },
  { b: HS(q.slice(4, 6)), label: 'Length', sub: `${q[4] * 256 + q[5]} follow` },
  { b: HX(q[6]), label: 'Unit', sub: String(q[6]) },
  { b: HX(q[7]), label: 'FC', sub: String(q[7]) },
  { b: HS(q.slice(8, 10)), label: 'Address', sub: String(q[8] * 256 + q[9]) },
  { b: HS(q.slice(10, 12)), label: last, sub: lastSub },
];

const writeEffect = (a, v) => [
  v > 90 ? `start level 40 → ${v}: this is above the 90% stop level, so the pump is told to start again as soon as it stops.` : `start level 40 → ${v}: the pump now starts when the tank falls to ${v}%.`,
  v > 100 ? `stop level 90 → ${v}: the tank can never reach ${v}%, so the pump never stops and the tank overflows unless another safety layer acts.` : `stop level 90 → ${v}: the pump now stops at ${v}%.`,
  v > 100 ? `high-level alarm 95 → ${v}: the level can never reach ${v}%, so this alarm never sounds.` : `high-level alarm 95 → ${v}: the alarm now sounds at ${v}%.`,
  `low-level alarm 15 → ${v}: the alarm now sounds when the tank falls to ${v}%${v >= 62 ? '; the tank is at 62%, so it sounds at once' : ''}.`,
][a];
const coilEffect = (a, w) => [
  w ? 'alarms enabled stays ON.' : 'alarms enabled 1 → 0: the PLC does not raise any level alarms.',
  w ? 'pump hand-run 0 → 1: the pump runs whatever the tank level.' : 'pump hand-run stays OFF: the level logic runs the pump.',
][a];

// what the gateway and the device do with a request (Modbus server checks: function, then count or value, then address)
function mbRun(s) {
  const { fc, unit: u, addr: a, val: v } = s, rd = fc === 3 || fc === 4, dev = DEV[u], tab = dev && dev.t[fc];
  const word = fc === 5 && v === 1 ? 0xff00 : v;
  const req = [0, 1, 0, 0, 0, 6, u, fc, ...B2(a), ...B2(word)];
  const rows = [], bad = (t) => rows.push({ s: t, cls: 'acc' }), ok = (t) => rows.push({ s: t });
  let exc = 0, data = null, out;
  if (!dev) { exc = 11; bad('Gateway: no device 9 answers on its serial line.'); }
  else {
    ok(`Gateway: unit ${u} goes to serial device ${u}, the ${dev.name}.`);
    if (!tab) { exc = 1; bad(`Function ${HX(fc)}: the ${dev.name} does not support it.`); }
    else {
      ok(`Function ${HX(fc)}, ${FNAME[fc]}: supported.`);
      if (rd && (v < 1 || v > 125)) { exc = 3; bad(`Count ${v}: a read must ask for 1 to 125 registers.`); }
      else if (fc === 5 && word !== 0 && word !== 0xff00) { exc = 3; bad(`Value ${HS(B2(word))}: a coil accepts only FF 00 (ON) or 00 00 (OFF).`); }
      else {
        ok(rd ? `Count ${v}: allowed.` : fc === 6 ? `Value ${v}: any number from 0 to 65,535 is allowed.` : `Value ${HS(B2(word))}: ${word ? 'ON' : 'OFF'}.`);
        const n = rd ? v : 1;
        if (a + n > tab.length) bad(n > 1 ? `Addresses ${a} to ${a + n - 1}: this table has only addresses 0 to ${tab.length - 1}.` : `Address ${a}: this table has only address${tab.length > 1 ? `es 0 to ${tab.length - 1}` : ' 0'}.`), (exc = 2);
        else { ok(`Address${n > 1 ? `es ${a} to ${a + n - 1}` : ` ${a}`}: ${tab.slice(a, a + n).map(nm).join(', ')}.`); if (rd) data = tab.slice(a, a + n).map((r) => r[1]); }
      }
    }
  }
  if (exc) out = `The ${exc === 11 ? 'gateway' : dev.name} answers with exception ${HX(exc)}, ${EXN[exc]}. Nothing changes.`;
  else if (rd) out = `The ${dev.name} returns ${data.map((d, i) => `${nm(tab[a + i])} = ${d}`).join(', ')}. Nothing changes.`;
  else out = 'The PLC accepts the write: ' + (fc === 6 ? writeEffect(a, v) : coilEffect(a, word));
  const resp = exc ? [0, 1, 0, 0, 0, 3, u, fc | 0x80, exc] : rd ? [0, 1, 0, 0, ...B2(3 + 2 * data.length), u, fc, 2 * data.length, ...data.flatMap(B2)] : req.slice();
  return { req, resp, rows, exc, out, word, data, tab, rd };
}
const respFields = (r, s) => {
  const p = r.resp, head = [
    { b: HS(p.slice(0, 2)), label: 'Trans. id', sub: '1' },
    { b: HS(p.slice(2, 4)), label: 'Protocol', sub: '0' },
    { b: HS(p.slice(4, 6)), label: 'Length', sub: `${p[4] * 256 + p[5]} follow` },
    { b: HX(p[6]), label: 'Unit', sub: String(p[6]) },
  ];
  if (r.exc) return head.concat([{ b: HX(p[7]), label: 'FC+80', sub: HX(p[7] & 0x7f), cls: 'acc' }, { b: HX(p[8]), label: 'Exception', sub: HX(r.exc), cls: 'acc' }]);
  if (r.rd) return head.concat([{ b: HX(p[7]), label: 'FC', sub: String(p[7]) }, { b: HX(p[8]), label: 'Bytes', sub: String(p[8]) }], r.data.map((d, i) => ({ b: HS(B2(d)), label: r.tab[s.addr + i][2], sub: String(d) })));
  return mbFields(p, 'Value', s.fc === 5 ? (r.word ? 'ON' : 'OFF') : String(s.val)).map((f) => ({ ...f, cls: 'blu' }));
};

// ---- detection: decoded Modbus messages to the station 3 gateway, night of Dec 15-16, 2026 (made-up)
const PK = [
  ['02:00:00', '10.20.1.10', 3, 0, 'read 4 registers', 'SCADA poll'],
  ['02:14:09', '10.20.3.15', 6, 0, 'start level = 45', 'operator, HMI'],
  ['03:12:40', '10.20.3.99', 3, 0, 'read 4 registers', 'unknown'],
  ['03:12:44', '10.20.3.99', 6, 1, 'stop level = 120', 'unknown'],
  ['03:12:47', '10.20.3.99', 5, 0, 'alarms OFF', 'unknown'],
  ['07:30:05', '10.20.1.30', 16, 0, 'write 4 registers', 'EWS, planned'],
  ['11:05:31', '10.20.1.30', 6, 2, 'high alarm = 98', 'EWS, unplanned'],
];
const WRITES = [5, 6, 15, 16, 21, 22, 23];
const ruleHits = (s) => PK.map(([t, src, fc]) => {
  const h = +t.slice(0, 2), win = src === '10.20.3.15' && s.hmi ? [0, 24] : src === '10.20.1.30' ? [s.ws, s.we] : [0, 0];
  if (WRITES.includes(fc) && !(win[0] <= h && h < win[1])) return 'write';
  if (s.reads && !['10.20.1.10', '10.20.3.15', '10.20.1.30'].includes(src)) return 'unknown';
  return '';
});

// ---- DNP3: master 1 reads class 0 from outstation 10
const dnpHead = (dst, src = 1) => { const h = [0x05, 0x64, 0x0b, 0xc4, ...L2(dst), ...L2(src)]; return h.concat(L2(crcDnp(h))); };
const DNP_DATA = [0xc0, 0xc0, 0x01, 0x3c, 0x01, 0x06];
const DNPF = [
  { b: '05 64', label: 'Start', sub: 'sync', t: 'Start bytes: 05 64', d: 'Every DNP3 frame begins with 05 64, so a receiver can find where frames begin in a stream of bytes.' },
  { b: '0B', label: 'Len', sub: '11', t: 'Length: 0B = 11', d: 'Counts the control byte, the two addresses and the 6 bytes of user data. The CRCs are not counted.' },
  { b: 'C4', label: 'Ctrl', sub: 'C4', t: 'Link control: C4 = 1100 0100', d: 'Direction bit set: sent by the master. Primary bit set: it starts an exchange. Function 4: unconfirmed user data.' },
  { b: '0A 00', label: 'Dest', sub: '10', t: 'Destination: 0A 00 = 10', d: 'The outstation at pump station 7 (example address). DNP3 sends addresses low byte first, the opposite of Modbus.' },
  { b: '01 00', label: 'Src', sub: '1', t: 'Source: 01 00 = 1', d: 'The SCADA master (example address).' },
  { b: 'AC D1', label: 'CRC', sub: 'header', t: 'CRC of the header: AC D1', d: 'A 16-bit CRC of the 8 bytes before it, sent low byte first. The receiver recomputes it and drops the frame if the two differ.' },
  { b: 'C0', label: 'Tr', sub: 'C0', t: 'Transport header: C0', d: 'FIR and FIN bits set, sequence 0: this frame carries a whole message, not one piece of a longer one.' },
  { b: 'C0', label: 'App', sub: 'C0', t: 'Application control: C0', d: 'First and final fragment, sequence 0.' },
  { b: '01', label: 'FC', sub: 'READ', t: 'Function code: 01 = READ', d: 'The master asks for data. 05 would be DIRECT OPERATE, a command.' },
  { b: '3C 01', label: 'Object', sub: 'g60v1', t: 'Object: 3C 01 = group 60, variation 1', d: 'Class 0 data: the current (static) values of the points assigned to class 0.' },
  { b: '06', label: 'Q', sub: 'all', t: 'Qualifier: 06', d: 'No range follows: the request covers all points.' },
  { b: 'FF 50', label: 'CRC', sub: 'data', t: 'CRC of the data: FF 50', d: 'DNP3 puts a CRC after every 16 bytes of user data; this block has 6.' },
];

// ---- DNP3 SAv5 example: made-up session key and challenge; request = DIRECT OPERATE, g41v2, index 1
const SA_KEY = fromHex('8f3a61c0d29e47b5a1e6c3d4f7b20958');
const SA_CH = fromHex('3c9e0177a45be210');
const saReq = (v) => [0xc0, 0x05, 0x29, 0x02, 0x28, 0x01, 0x00, 0x01, 0x00, ...L2(v), 0x00];
const saMac = (req) => hmac256(SA_KEY, SA_CH.concat(req)).slice(0, 16);

LESSON({
  id: 'ot-protocols',
  track: 'ot',
  title: 'Modbus and DNP3, byte by byte',
  minutes: 30,
  card: 'Take Modbus and DNP3 frames apart byte by byte, build a request for a pump PLC, and see how defenders spot writes that should not happen.',
  summary: 'Two protocols common in water and power utilities, decoded from their specifications, with a frame builder for a made-up pump station and a monitoring rule that catches unexpected writes.',
  keyPoints: [
    'A [[modbus]] single-register write is 12 bytes with no user name, password or signature: `00 01 00 00 00 06 01 06 00 01 00 78` sets a stop level to 120, and any computer that can reach [[tcp]] port 502 can send it[^mbspec][^mbtcp].',
    'The Modbus protocol checks only the [[fc|function code]], count and address; the specification says it "is unaware of the significance of any particular value", so unless the [[plc]]\'s own logic adds a range check, a stop level of 120% is accepted like 90%[^mbspec].',
    '[[insm|Passive monitoring]] does not add traffic to the plant, because the sensor on a [[mirror|mirror port]] only listens[^nist82]; a rule on each frame\'s function code can then alert on writes from unapproved computers or outside a [[maintwindow|maintenance window]] (this lesson\'s example).',
    '[[dnp3]] adds addresses and [[crc|CRCs]] that catch radio noise, not attackers: the CRC does not use a secret, so anyone who changes a frame can compute a valid new one[^dnp_primer][^epri_sa].',
    'DNP3 [[sav5]] makes the sender prove it holds a shared key with an [[hmac]] over each challenged command, but utilities rarely deploy it: sources cite little demand, incompatible versions, key management and, on one radio-linked test network, cascading retries[^sel_eve][^dnpug24].',
  ],
  defs: {
    avwd: ['Alder Valley Water District', 'example', 'A made-up California water utility used in this course: two treatment plants, 14 pump stations, a SCADA system and 38,000 customers.'],
    tcp: ['TCP', 'protocol', 'Transmission Control Protocol: sets up a connection between two computers and delivers bytes reliably and in order. Modbus/TCP servers listen on TCP port 502.'],
    ipaddr: ['IP address', 'network address', 'The number that identifies a computer on a network, such as 10.20.3.15. A Modbus device sees the sender\'s IP address but nothing that proves who is using that computer.'],
    mbap: ['MBAP header', 'protocol field', 'Modbus Application Protocol header: the 7 bytes in front of every Modbus/TCP message, holding a transaction id, a protocol id (0), a length and a unit id. Example: 00 01 00 00 00 06 01.'],
    pdu: ['PDU', 'protocol field', 'Protocol data unit: the part of a Modbus message that says what to do, a function code followed by its data. It is the same over TCP and over a serial line. Example: 06 00 01 00 78 writes 120 to register address 1.'],
    fc: ['function code', 'protocol field', 'The byte that says what a Modbus or DNP3 request does. Example: in Modbus, 03 reads holding registers and 06 writes one register; in DNP3, 01 is READ.'],
    holding: ['holding register', 'Modbus data', 'A 16-bit value in a Modbus device that clients can read and write, usually a setpoint or setting. Example: the Hilltop stop level, 90.'],
    inputreg: ['input register', 'Modbus data', 'A 16-bit value in a Modbus device that clients can read but not write, usually a measurement. Example: the Hilltop tank level, 62.'],
    coil: ['coil', 'Modbus data', 'A single on/off value in a Modbus device that clients can read and write; the name comes from relay coils. Example: the Hilltop PLC\'s "alarms enabled" bit.'],
    discrete: ['discrete input', 'Modbus data', 'A single on/off value that clients can read but not write, such as the contact of a float switch.'],
    unitid: ['unit id', 'protocol field', 'The last byte of the MBAP header: which device behind a Modbus gateway gets the request, 1 to 247 on a serial line. Example: unit 1 is the Hilltop pump PLC (made-up).'],
    gateway: ['Modbus gateway', 'device', 'A box that converts Modbus/TCP from the network to Modbus on a serial line, so that older serial devices can be reached over Ethernet. Example: the pump station 3 gateway at 10.20.3.20 (made-up).'],
    exception: ['exception response', 'protocol message', 'A Modbus device\'s refusal: the function code with its top bit set (06 becomes 86) followed by a one-byte reason code. Example: 81 02 means illegal data address for a coil read.'],
    bigend: ['big-endian', 'byte order', 'Sending a multi-byte number with its most significant byte first. Modbus is big-endian: 300 travels as 01 2C. DNP3 sends its addresses the other way round, low byte first.'],
    struct: ['struct', 'Python module', 'The Python standard-library module that packs numbers into bytes and unpacks bytes into numbers. Example: struct.pack(">H", 120) gives the two bytes 00 78.'],
    ews: ['EWS', 'computer', 'Engineering workstation: the computer with the vendor software that programs and configures controllers. Example: the district\'s EWS at 10.20.1.30 (made-up).'],
    maintwindow: ['maintenance window', 'operations practice', 'Agreed hours in which engineers may change control systems, so that a change outside them stands out. Example: 07:00 to 09:00 for the district\'s EWS (made-up).'],
    insm: ['passive monitoring', 'security practice', 'Watching copies of network traffic without sending any packets to the devices, so the monitoring cannot disturb a controller. Example: a sensor on a mirror port that decodes Modbus.'],
    mirror: ['mirror port', 'network feature', 'A switch port that receives a copy of the traffic on other ports, so that a sensor can watch without sitting in the path. Also called a SPAN port.'],
    zeek: ['Zeek', 'software', 'An open-source network monitor that turns traffic into logs, one line per connection or protocol message. It decodes Modbus and DNP3. Example: its modbus.log.'],
    frostygoop: ['FrostyGoop', 'malware', 'Malware that reads and writes Modbus holding registers over TCP port 502. Dragos assesses that it was used in a 2024 attack on a district heating company in Ukraine.'],
    cert: ['certificate', 'security credential', 'A signed electronic document that ties a public key to a name; presenting it, and proving you hold the matching private key, proves who you are. Example: the client certificate of a Modbus/TCP Security client.'],
    master: ['master', 'DNP3 role', 'The control-center computer that polls DNP3 devices and sends them commands. Example: the district\'s SCADA server, DNP3 address 1 (made-up).'],
    outstation: ['outstation', 'DNP3 role', 'A field device that answers a DNP3 master and can also report changes on its own. Example: the RTU at pump station 7, DNP3 address 10 (made-up).'],
    rtu: ['RTU', 'device', 'Remote terminal unit: a field computer at a remote site that reports sensor values to the control center and carries out its commands.'],
    crc: ['CRC', 'error check', 'Cyclic redundancy check: a short value computed from data so that a receiver can detect accidental changes such as radio noise. It does not use a secret, so anyone who changes the data can compute a new one.'],
    sbo: ['select before operate', 'DNP3 procedure', 'A two-step control: the master selects an output, the outstation echoes the selection, and only a matching OPERATE that arrives within a time limit changes the output.'],
    sav5: ['SAv5', 'protocol feature', 'DNP3 Secure Authentication version 5: an outstation challenges critical requests, and the sender proves it holds a shared key by returning an HMAC. It authenticates messages; it does not encrypt them.'],
    hmac: ['HMAC', 'cryptographic check', 'Hash-based message authentication code: a short value computed from a message and a secret key. Only someone with the key can compute it, and any change to the message changes it.'],
    sessionkey: ['session key', 'cryptographic key', 'A shared secret key that a DNP3 master and outstation use to compute HMACs, replaced regularly. Example: the made-up 16-byte key in this lesson.'],
  },
  sources: {
    mbspec: { t: 'MODBUS Application Protocol Specification V1.1b3', by: 'Modbus Organization', d: '2012-04-26', u: 'https://www.modbus.org/file/secure/modbusprotocolspecification.pdf' },
    mbtcp: { t: 'MODBUS Messaging on TCP/IP Implementation Guide V1.0b', by: 'Modbus Organization', d: '2006-10-24', u: 'https://www.modbus.org/file/secure/messagingimplementationguide.pdf' },
    mbsec: { t: 'MODBUS/TCP Security Protocol Specification (MB-TCP-Security-v36)', by: 'Modbus Organization', d: '2021-07-30', u: 'https://www.modbus.org/file/secure/modbussecurityprotocol.pdf' },
    frosty: { t: 'Impact of FrostyGoop ICS Malware on Connected OT Systems (intelligence brief)', by: 'Dragos', d: '2024-07', u: 'https://hub.dragos.com/hubfs/Reports/Dragos-FrostyGoop-ICS-Malware-Intel-Brief-0724_r2.pdf' },
    nist82: { t: 'Guide to Operational Technology (OT) Security (SP 800-82 Rev. 3)', by: 'NIST', d: '2023-09-28', u: 'https://csrc.nist.gov/pubs/sp/800/82/r3/final' },
    zeek_m: { t: 'base/protocols/modbus/main.zeek (Book of Zeek)', by: 'Zeek Project', d: '2026-12-15', u: 'https://docs.zeek.org/en/master/scripts/base/protocols/modbus/main.zeek.html' },
    zeek_c: { t: 'base/protocols/modbus/consts.zeek (Book of Zeek)', by: 'Zeek Project', d: '2026-12-14', u: 'https://docs.zeek.org/en/master/scripts/base/protocols/modbus/consts.zeek.html' },
    dnp_primer: { t: 'DNP3 Primer, Revision A', by: 'DNP Users Group', d: '2005-03-20', u: 'https://www.dnp.org/Portals/0/AboutUs/DNP3%20Primer%20Rev%20A.pdf' },
    dnp_an: { t: 'Application Note AN2013-004b: Validation of Incoming DNP3 Data', by: 'DNP Users Group', d: '2014-08-13', u: 'https://www.dnp.org/LinkClick.aspx?fileticket=bTubmc6O7kg%3D&forcedownload=true&mid=447&portalid=0&tabid=66' },
    ws_dnp: { t: 'packet-dnp.c, the Wireshark DNP3 dissector (source code, read December 2026)', by: 'Wireshark project', d: '2026-12-17', u: 'https://gitlab.com/wireshark/wireshark/-/blob/master/epan/dissectors/packet-dnp.c' },
    rock_dnp: { t: 'Application Layer settings (DNP3 slave configuration, FactoryTalk Design Workbench help)', by: 'Rockwell Automation', u: 'https://www.rockwellautomation.com/en-gb/docs/factorytalk-design-workbench/1-00-00/ftdw-help-ditamap/micro800-controller/micro800-controller-configuration/dnp3-slave-configuration1/dnp3-slave-app-layer.html' },
    epri_sa: { t: 'DNP3 (IEEE Std 1815) Secure Authentication: Implementation and Migration Guide and Demonstration Report (3002003736)', by: 'EPRI', d: '2014-12', u: 'https://restservice.epri.com/publicdownload/000000003002003736/0/Product' },
    cremers: { t: 'Secure authentication in the grid: A formal analysis of DNP3 SAv5', by: 'Cremers, Dehnel-Wild and Milner, Journal of Computer Security', d: '2018', u: 'https://doi.org/10.3233/jcs-181139' },
    sel_eve: { t: 'All About Eve: Comparing DNP3 Secure Authentication With Standard Security Technologies for SCADA Communications', by: 'Rosborough, Gordon and Waldron (SEL and Exelon)', d: '2019', u: 'https://cms-cdn.selinc.com/assets/Literature/Publications/Technical%20Papers/6910_AllAboutEve_CG_20190131_Web2.pdf?v=20191113-212654' },
    geo_poll: { t: 'DNP3 Driver Guide: Normal Scan (Geo SCADA Expert 2022 help)', by: 'Schneider Electric', u: 'https://tprojects.schneider-electric.com/GeoSCADAHelp/Geo%20SCADA%202022/Content/DNP3DriverGuide/NormalScan.htm' },
    dnpug25: { t: 'DER Cybersecurity Implications: IEEE P1815.2 (DNP3) vs IEEE 2030.5 vs SunSpec Modbus, workshop notes', by: 'DNP Users Group', d: '2025-11-18', u: 'https://www.dnp.org/API/Evotiva-UserFiles/FileActionsServices/DownloadFile?ItemId=5231&ModuleId=9582&TabId=66' },
    dnpug24: { t: 'Trends in Technologies for OT Cybersecurity: workshop notes and chat', by: 'DNP Users Group', d: '2024-10-31', u: 'https://www.dnp.org/API/Evotiva-UserFiles/FileActionsServices/DownloadFile?ItemId=5140&ModuleId=9582&TabId=66' },
  },
  build(ch, st, q) {
    // ================================================================ 1
    ch('A Modbus write, byte by byte');
    const W1 = [0, 1, 0, 0, 0, 6, 1, 6, 0, 1, 0, 120];
    const W1INFO = [
      ['Transaction id: 00 01', 'A number the client picks for each request. The server copies it into its reply, so the client can match replies to requests.'],
      ['Protocol id: 00 00', 'Always 0 for Modbus.'],
      ['Length: 00 06', 'How many bytes follow: the unit id and the 5-byte PDU.'],
      ['Unit id: 01', 'Which device behind the station\'s gateway gets the request: device 1 on its serial line, the pump PLC (example).'],
      ['Function code: 06', 'Write single register. 03 would read holding registers; 05 would write a coil.'],
      ['Register address: 00 01', 'Address 1: the stop level in the PLC\'s register map (example). Addresses count from 0.'],
      ['Value: 00 78', '0x78 = 120. With a stop level of 120%, the pump keeps running after the tank is full.'],
    ];
    st({
      text: 'To set the Hilltop pump\'s stop level to 120%, a computer sends these 12 bytes to [[tcp]] port 502: a 7-byte [[mbap]] that says which device should act, then the [[pdu]], which holds [[fc|function code]] 06 (write one register), the register address and the new value[^mbtcp][^mbspec]. Click a field.',
      title: 'A Modbus/TCP request that writes 120 to the stop level (example values)',
      state: { f: 4 },
      controls: [{ k: 'f', type: 'choice', label: 'Field', options: [[0, 'Transaction'], [1, 'Protocol'], [2, 'Length'], [3, 'Unit'], [4, 'Function'], [5, 'Address'], [6, 'Value']] }],
      draw: (f, s) => V([
        Over([{ n: 7, label: 'MBAP header, 7 bytes', cls: s.f < 4 ? 'acc' : '' }, { n: 5, label: 'PDU, 5 bytes', cls: s.f >= 4 ? 'acc' : '' }]),
        Bytes(mbFields(W1, 'Value', '120').map((x, i) => ({ ...x, set: ['f', i] })), { on: s.f }),
        Doc(W1INFO[s.f][0], [W1INFO[s.f][1]], { width: 408, size: 13.5 }),
      ], { gap: 4 }),
      art: {
        title: 'The same 12 bytes, built with Python\'s struct module', lang: 'py',
        body: 'import struct\n\nframe = struct.pack(">HHHBBHH",\n    1,     # transaction id\n    0,     # protocol id: 0 = Modbus\n    6,     # length: 6 bytes follow\n    1,     # unit id: pump PLC\n    6,     # function: write one register\n    1,     # register address: stop level\n    120)   # value\nprint(frame.hex(" ").upper())\n# prints: 00 01 00 00 00 06 01 06 00 01 00 78',
        hl: (s) => [3 + s.f],
      },
      note: 'In `">HHHBBHH"`, `>` means high byte first, `H` is a 2-byte number and `B` a 1-byte number: one letter per field.',
    });
    st({
      text: 'The PLC checks only that function 06 and register address 1 exist, stores 120, and replies with an exact echo, so the reply is byte for byte the same as the request; nothing in either message says who sent it[^mbspec][^mbtcp].',
      title: 'The write and its reply, through the station 3 gateway (example)',
      frames: [
        { cap: 'A laptop at 10.20.3.99 sends the 12 bytes to the gateway at 10.20.3.20, TCP port 502.', hl: [1], ms: 2400 },
        { cap: 'The gateway reads unit id 01 and sends the PDU, 06 00 01 00 78, to device 1 on its serial line, the pump PLC, adding address 01 and a CRC.', hl: [4], ms: 2800 },
        { cap: 'The PLC stores 120 as the stop level. Modbus does not ask whether 120% makes sense.', hl: [4], ms: 2400 },
        { cap: 'The PLC replies with the same PDU, which means success.', hl: [4], ms: 2000 },
        { cap: 'The gateway adds the MBAP header with the same transaction id: the reply is identical to the request.', hl: [1, 6], ms: 2800 },
      ],
      draw: (f) => Seq([['Unknown laptop', null, 'attacker'], ['Gateway', null, 'router'], ['Pump PLC', null, 'plc']], [
        { a: 0, b: 1, label: '12 bytes to :502' },
        { a: 1, b: 2, label: '06 00 01 00 78' },
        { a: 2, self: 'stop level = 120', left: true },
        { a: 2, b: 1, label: '06 00 01 00 78', ret: true },
        { a: 1, b: 0, label: 'the same 12 bytes', ret: true },
      ], f, { gx: 150 }),
      art: { title: 'Both messages as bytes', lang: 'hex', body: '# request: 10.20.3.99 -> 10.20.3.20:502\n00 01 00 00 00 06 01 06 00 01 00 78\n# gateway -> serial device 1:\n# address, PDU, CRC (low byte first)\n01 06 00 01 00 78 D8 28\n# reply: 10.20.3.20:502 -> 10.20.3.99\n00 01 00 00 00 06 01 06 00 01 00 78' },
    });

    const RREQ = [0, 1, 0, 0, 0, 6, 1, 3, 0, 0x6b, 0, 3];
    const RRSP = [0, 1, 0, 0, 0, 9, 1, 3, 6, 0x02, 0x2b, 0, 0, 0, 0x64];
    st({
      text: 'A read reply gives a byte count, then the values two bytes each, high byte first: in the specification\'s example, a read of registers 108 to 110 returns 06 and then 02 2B, 00 00 and 00 64, which are 555, 0 and 100[^mbspec].',
      title: 'Reading three registers: the specification\'s example, inside an MBAP header (unit 1 added as an example)',
      frames: [
        { cap: 'The request: function 03, start at address 00 6B (107, which is register 108), read 00 03 registers.', hl: [], ms: 2600 },
        { cap: 'The reply\'s length, 00 09, counts the unit id, the function code, the byte count and 6 data bytes.', hl: [4, 5, 6], ms: 2600 },
        { cap: 'Byte count 06: three registers of two bytes each follow.', hl: [4, 5, 6], ms: 2200 },
        { cap: '02 2B = 2 × 256 + 43 = 555: register 108.', hl: [8], ms: 2400 },
        { cap: '00 00 = 0 for register 109, and 00 64 = 100 for register 110.', hl: [8], ms: 2600 },
      ],
      draw: (f) => {
        const on = [null, 2, 5, 6, 8][f];
        const rq = mbFields(RREQ, 'Count', '3');
        const rs = [
          { b: '00 01', label: 'Trans. id', sub: '1' }, { b: '00 00', label: 'Protocol', sub: '0' }, { b: '00 09', label: 'Length', sub: '9 follow' },
          { b: '01', label: 'Unit', sub: '1' }, { b: '03', label: 'FC', sub: '3' }, { b: '06', label: 'Bytes', sub: '6' },
          { b: '02 2B', label: 'Reg 108', sub: '555' }, { b: '00 00', label: 'Reg 109', sub: '0' }, { b: '00 64', label: 'Reg 110', sub: '100' },
        ];
        return V([
          T('Request', { size: 12.5, cls: 'bold' }),
          Fade(Bytes(rq, { on: f === 0 ? 5 : null }), f > 0),
          T('Reply', { size: 12.5, cls: 'bold' }),
          Fade(Bytes(rs, { perRow: 9, on }), f === 0),
        ], { gap: 4, align: 'left' });
      },
      art: { title: 'Decoding the reply (Python)', lang: 'py', body: 'import struct\n\nreply = bytes.fromhex(\n    "00 01 00 00 00 09 01 03 06 02 2B 00 00 00 64")\ntid, proto, length, unit, fc, count = \\\n    struct.unpack_from(">HHHBBB", reply)\nprint(length, fc, count)\n# prints: 9 3 6\nprint(struct.unpack_from(">3H", reply, 9))\n# prints: (555, 0, 100)' },
    });

    const TABLES = [
      { k: 'disc', name: 'Discrete inputs', size: '1 bit', can: 'read', fcs: '02', rows: DISC, lines: [1, 2, 3] },
      { k: 'coil', name: 'Coils', size: '1 bit', can: 'read, write', fcs: '01; 05, 15', rows: COILS, lines: [4, 5, 6] },
      { k: 'input', name: 'Input registers', size: '16 bits', can: 'read', fcs: '04', rows: INREG, lines: [7, 8, 9] },
      { k: 'hold', name: 'Holding registers', size: '16 bits', can: 'read, write', fcs: '03; 06, 16', rows: HOLD, lines: [10, 11, 12, 13, 14] },
    ];
    st({
      text: 'Modbus sees every device as four tables: [[coil|coils]] and [[discrete|discrete inputs]] hold single bits, [[holding|holding registers]] and [[inputreg|input registers]] hold 16-bit numbers, and clients can write only coils and holding registers[^mbtcp][^mbspec]. Click a table to see the Hilltop PLC\'s entries.',
      title: 'The four Modbus tables, and the function codes that read and write them',
      state: { t: 'hold' },
      controls: [{ k: 't', type: 'choice', label: 'Table', options: TABLES.map((x) => [x.k, x.name]) }],
      draw: (f, s) => Table([['Table', 'Holds', 'Clients can', 'Read; write']].concat(TABLES.map((x) => [
        { s: x.name, set: ['t', x.k], b: true }, { s: x.size, set: ['t', x.k] }, { s: x.can, set: ['t', x.k] }, { s: x.fcs, set: ['t', x.k], mono: true },
      ])), { colW: [140, 66, 96, 104], hi: { [TABLES.findIndex((x) => x.k === s.t) + 1]: 'acc' }, size: 12.5 }),
      art: {
        title: 'The Hilltop pump PLC\'s Modbus map (example)', lang: 'text',
        body: 'address  name                value\ndiscrete inputs (read only)\n  0      float switch high   0\n  1      pump running        1\ncoils (read and write)\n  0      alarms enabled      1\n  1      pump hand-run       0\ninput registers (read only)\n  0      tank level, %       62\n  1      discharge, psi      58\nholding registers (read and write)\n  0      start level, %      40\n  1      stop level, %       90\n  2      high alarm, %       95\n  3      low alarm, %        15',
        hl: (s) => TABLES.find((x) => x.k === s.t).lines,
      },
    });
    st({
      text: 'Modbus numbers registers from 1 but addresses them from 0, so register {reg} travels as address {addr}; and every 16-bit number travels [[bigend|high byte first]], so the value {v} is sent as {vhex}[^mbspec]. Drag the numbers.',
      title: 'Register numbers, addresses and byte order in the Hilltop PLC (example)',
      state: { reg: 2, v: 120 },
      controls: [
        { k: 'reg', type: 'range', min: 1, max: 4, step: 1, label: 'Register number', fmt: (x) => String(x) },
        { k: 'v', type: 'range', min: 0, max: 1000, step: 5, label: 'Value', fmt: (x) => String(x) },
      ],
      calc: (s) => ({ addr: s.reg - 1, vhex: HS(B2(s.v)) }),
      draw: (f, s) => {
        const a = s.reg - 1, hi = s.v >> 8, lo = s.v & 255, wrong = HOLD[s.reg];
        return V([
          Bytes([{ b: HS(B2(a)), label: 'Address', sub: `register ${s.reg}` }, { b: HX(hi), label: 'High', sub: `${hi} × 256` }, { b: HX(lo), label: 'Low', sub: `+ ${lo}` }], { bw: 48 }),
          Doc('In the Hilltop PLC (example map)', [
            { s: `Address ${a} is the ${nm(HOLD[a])}.`, b: true },
            { s: `A script that forgets to subtract 1 sends address ${s.reg}: ${wrong ? `it changes the ${nm(wrong)} instead.` : 'no such register, so the PLC answers with exception 02.'}`, cls: 'acc' },
            `${s.v} = ${hi} × 256 + ${lo}. Sent low byte first it would read ${lo * 256 + hi}.`,
          ], { width: 400, size: 13.5 }),
        ], { gap: 8 });
      },
      art: {
        title: 'Address and value as bytes (Python)', lang: 'py',
        body: (s) => `import struct\n\nregister = ${s.reg}          # numbered from 1\naddress = register - 1   # sent from 0\nvalue = ${s.v}\ndata = struct.pack(">HH", address, value)\nprint(data.hex(" ").upper())\n# prints: ${HS([...B2(s.reg - 1), ...B2(s.v)])}\nprint(divmod(value, 256))   # (high, low)\n# prints: (${s.v >> 8}, ${s.v & 255})`,
        hl: [2, 3, 4],
      },
    });
    q({
      q: 'A contractor\'s script is meant to set the high-level alarm, register 3 in the PLC\'s documentation, to 95. It sends address 3. What happens in the Hilltop PLC?',
      choices: ['The high-level alarm is set to 95, as intended', 'The low-level alarm is set to 95, so the low-level alarm sounds whenever the tank is below 95%', 'The PLC refuses the write with exception 02'],
      a: 1,
      why: 'Register 3 is address 2. Address 3 is register 4, the low-level alarm, and the PLC accepts the write because address 3 exists. Off-by-one mistakes like this are common because Modbus documents number registers from 1 while the bytes count from 0[^mbspec].',
      hints: ['Address 3 is not register 3: subtract 1 first.', '', 'Exception 02 means the address does not exist. Address 3 does exist in this PLC.'],
    });

    // ================================================================ 2
    ch('Build a frame for the Hilltop PLC');
    st({
      text: 'Build a request for the station 3 [[gateway]], which passes it to device 1, the pump [[plc]], or device 2, a chlorine analyzer (example map). The bytes, the [[struct]] code that packs them and the reply all follow your choices[^mbspec][^mbtcp]. For function 05, value 1 means ON.',
      title: 'Modbus frame builder for pump station 3 (made-up devices and values)',
      state: { fc: 6, unit: 1, addr: 1, val: 120 },
      controls: [
        { k: 'fc', type: 'choice', label: 'Function', options: [[3, '03 read'], [4, '04 read inputs'], [6, '06 write register'], [5, '05 write coil']] },
        { k: 'unit', type: 'choice', label: 'Unit id', options: [[1, '1 pump PLC'], [2, '2 analyzer'], [9, '9']] },
        { k: 'addr', type: 'range', min: 0, max: 7, step: 1, label: 'Address', fmt: (x) => String(x) },
        { k: 'val', type: 'range', min: 0, max: 150, step: 1, label: 'Value (count for a read)', fmt: (x) => String(x) },
      ],
      controlsTop: true,
      cap: (s) => mbRun(s).out,
      draw: (f, s) => {
        const r = mbRun(s), last = r.rd ? 'Count' : 'Value', lastSub = s.fc === 5 ? (r.word === 0xff00 ? 'ON' : r.word === 0 ? 'OFF' : String(r.word)) : String(s.val);
        return V([
          T('Request to 10.20.3.20:502', { size: 12.5, cls: 'bold' }),
          Bytes(mbFields(r.req, last, lastSub)),
          T(r.exc ? 'Reply: exception' : r.rd ? 'Reply: the values' : 'Reply: echo, so the write succeeded', { size: 12.5, cls: 'bold' }),
          Bytes(respFields(r, s), { perRow: r.rd ? 9 : 12 }),
          Doc('What the gateway and the device do', r.rows, { width: 408, size: 13 }),
        ], { gap: 6, align: 'left' });
      },
      art: {
        title: 'The request, built in Python', lang: 'py',
        body: (s) => {
          const r = mbRun(s), tab = DEV[s.unit] && DEV[s.unit].t[s.fc];
          const what = !DEV[s.unit] ? 'device 9 does not exist' : !tab ? 'function not supported here' : tab[s.addr] ? (r.rd ? 'first: ' : '') + nm(tab[s.addr]) : 'no such address';
          const vline = r.rd ? `COUNT = ${s.val}   # registers to read` : s.fc === 5 ? (r.word === 0xff00 ? 'VALUE = 0xFF00   # ON' : r.word === 0 ? 'VALUE = 0x0000   # OFF' : `VALUE = ${s.val}   # neither ON nor OFF`) : `VALUE = ${s.val}   # new value`;
          return `import struct\n\nTID, UNIT, FC = 1, ${s.unit}, ${s.fc}\nADDR = ${s.addr}   # ${what}\n${vline}\nframe = struct.pack(">HHHBBHH",\n    TID, 0, 6, UNIT,   # MBAP header\n    FC, ADDR, ${r.rd ? 'COUNT' : 'VALUE'})   # PDU\nprint(frame.hex(" ").upper())\n# prints: ${HS(r.req)}`;
        },
        hl: [2, 3, 4],
      },
      note: 'The code only builds bytes and prints them; it does not send anything. Exceptions 01, 02 and 03 and their order come from the specification[^mbspec]; exception 0B is the gateway\'s answer when the target device does not respond.',
    });

    const FCS = [
      { c: 1, n: 'Read coils', w: 'no', ex: '# read coils 20-38 (address 0x13, 19 coils)\nrequest:  01 00 13 00 13\nreply:    01 03 CD 6B 05\n# 3 bytes of coil states, 8 coils a byte' },
      { c: 3, n: 'Read holding registers', w: 'no', ex: '# read registers 108-110 (address 0x6B)\nrequest:  03 00 6B 00 03\nreply:    03 06 02 2B 00 00 00 64\n# values 555, 0 and 100' },
      { c: 4, n: 'Read input registers', w: 'no', ex: '# read input register 9 (address 0x08)\nrequest:  04 00 08 00 01\nreply:    04 02 00 0A\n# value 10' },
      { c: 5, n: 'Write single coil', w: 'yes', ex: '# set coil 173 ON (address 0xAC)\nrequest:  05 00 AC FF 00\nreply:    05 00 AC FF 00\n# FF 00 = ON, 00 00 = OFF; reply = echo' },
      { c: 6, n: 'Write single register', w: 'yes', ex: '# write 3 to register 2 (address 0x01)\nrequest:  06 00 01 00 03\nreply:    06 00 01 00 03\n# reply = echo' },
      { c: 15, n: 'Write multiple coils', w: 'yes', ex: '# set coils 20-29 (address 0x13, 10 coils)\nrequest:  0F 00 13 00 0A 02 CD 01\nreply:    0F 00 13 00 0A\n# 02 = 2 bytes of coil states follow' },
      { c: 16, n: 'Write multiple registers', w: 'yes', ex: '# write 000A and 0102 to registers 2-3\nrequest:  10 00 01 00 02 04 00 0A 01 02\nreply:    10 00 01 00 02\n# 04 = 4 bytes of values follow' },
    ];
    st({
      text: 'One byte, the [[fc|function code]], decides what a Modbus request does, so a monitor can tell reads from writes without knowing the plant: codes 5, 6, 15 and 16 change data, and so do 21, 22 and 23 (decimal)[^mbspec]. Click a code to see the specification\'s own example.',
      title: 'Common Modbus function codes',
      state: { c: 6 },
      controls: [{ k: 'c', type: 'choice', label: 'Code', options: FCS.map((x) => [x.c, HX(x.c)]) }],
      draw: (f, s) => {
        const rows = FCS.map((x) => [{ s: String(x.c), set: ['c', x.c], mono: true }, { s: HX(x.c), set: ['c', x.c], mono: true }, { s: x.n, set: ['c', x.c] }, { s: x.w, set: ['c', x.c], b: x.w === 'yes' }]);
        rows.push([{ s: '21', mono: true }, { s: '15', mono: true }, 'Write file record', { s: 'yes', b: true }], [{ s: '22', mono: true }, { s: '16', mono: true }, 'Mask write register', { s: 'yes', b: true }], [{ s: '23', mono: true }, { s: '17', mono: true }, 'Read/write multiple registers', { s: 'yes', b: true }]);
        return Table([['Dec', 'Hex', 'Function', 'Changes data']].concat(rows), { colW: [46, 46, 214, 104], hi: { [FCS.findIndex((x) => x.c === s.c) + 1]: 'acc' }, size: 12.5 });
      },
      art: { title: 'The specification\'s example for this code (PDU only)', lang: 'hex', body: (s) => FCS.find((x) => x.c === s.c).ex },
    });
    q({
      q: 'Someone sends the Hilltop PLC a request that writes 65,535 to the stop level (address 1). What does the PLC answer?',
      choices: ['Exception 03, because 65,535 is outside the range a tank level can have', 'An echo of the request: it stores 65,535', 'Exception 01, because the sender is not the HMI'],
      a: 1,
      why: 'For function 06 any 16-bit value is legal, so the PLC stores it and echoes the request. The specification says exception 03 "specifically does NOT mean that a data item submitted for storage in a register has a value outside the expectation of the application program, since the MODBUS protocol is unaware of the significance of any particular value"[^mbspec]. Only a range check that the PLC programmer wrote into the logic could refuse it.',
      hints: ['Exception 03 is about malformed requests, not unreasonable values.', '', 'Plain Modbus does not know who the sender is.'],
    });

    // ================================================================ 3
    ch('Anyone who reaches port 502 can write');
    const WHO = [
      { k: 'hmi', at: [0, 0], icon: 'hmi', label: 'HMI', ip: '10.20.3.15', ok: true },
      { k: 'ews', at: [0, 1], icon: 'laptop', label: 'EWS', ip: '10.20.1.30', ok: true },
      { k: 'lap', at: [0, 2], icon: 'attacker', label: 'Unknown laptop', ip: '10.20.3.99' },
      { k: 'off', at: [2, 0], icon: 'desktop', label: 'Office PC', ip: '10.40.2.17', office: true },
      { k: 'inet', at: [2, 1], icon: 'globe', label: 'Internet host', ip: '203.0.113.50', inet: true },
    ];
    const canWrite = (h, s) => h.ok || (!s.acl && !(h.office && s.seg) && !(h.inet && !s.fwd));
    const whyNot = (h, s) => (h.inet && !s.fwd ? 'no route' : h.office && s.seg ? 'firewall' : 'refused');
    st({
      text: 'A Modbus device takes orders from any computer that can open a [[tcp]] connection to its port 502, because requests do not carry a user name, password or signature; the only safeguard in the TCP implementation guide is an optional list of allowed [[ipaddr|IP addresses]][^mbtcp][^mbspec].',
      title: 'Who can change the Hilltop stop level? (made-up network)',
      state: { acl: false, seg: false, fwd: true },
      controls: [
        { k: 'fwd', type: 'toggle', label: 'Internet router forwards port 502 to the gateway' },
        { k: 'seg', type: 'toggle', label: 'Firewall blocks the office network from the plant' },
        { k: 'acl', type: 'toggle', label: 'Gateway accepts only the HMI and the EWS' },
      ],
      calc: (s) => ({ n: WHO.filter((h) => canWrite(h, s)).length }),
      cap: (s) => `**{n}** of 5 computers can change the stop level.${s.acl ? ' The address list stops strangers; it does not stop malware running on the HMI or the EWS.' : ''}`,
      draw: (f, s) => {
        const nodes = { gw: { at: [1, 1], icon: 'router', label: 'Gateway', sub: '10.20.3.20:502' }, plc: { at: [1, 2.3], icon: 'plc', label: 'Pump PLC', sub: 'unit 1' } };
        const links = [{ a: 'gw', b: 'plc' }];
        for (const h of WHO) {
          const w = canWrite(h, s);
          nodes[h.k] = { at: h.at, icon: h.icon, label: h.label, sub: h.ip, cls: h.ok ? 'blu' : w ? 'acc' : 'off' };
          links.push({ a: h.k, b: 'gw', cls: h.ok ? 'blu' : w ? 'acc' : 'off', dash: !w, label: w ? '' : whyNot(h, s) });
        }
        return Net({ nodes, links }, { cw: 148, rh: 96 });
      },
      art: {
        title: 'The gateway\'s Modbus/TCP settings (example)', lang: 'text',
        body: (s) => (s.acl ? 'port 502\naccess_control on\nallow 10.20.3.15   # HMI\nallow 10.20.1.30   # EWS\n# any other address: connection closed' : 'port 502\naccess_control off\n# any address may connect and write'),
        hl: (s) => (s.acl ? [1, 2, 3] : [1]),
      },
      note: 'The implementation guide: "using a list of authorized remote IP addresses the module can authorize or forbid a remote Client TCP connection"[^mbtcp].',
    });
    st({
      text: 'Dragos assesses that [[frostygoop]], the first [[ics]] malware to cause an impact through Modbus TCP, was used in a 2024 attack on a district heating company in Ukraine that cut heating to over 600 apartment buildings in sub-zero weather; antivirus engines did not flag it when Dragos found it[^frosty].',
      title: 'The FrostyGoop attack, as Dragos describes it',
      frames: [
        { cap: 'The attackers possibly got in through an undetermined vulnerability in an internet-facing router.', hl: [], ms: 2600 },
        { cap: 'The router, management servers and heating controllers were not adequately segmented.', hl: [1], ms: 2600 },
        { cap: 'Modbus commands to the ENCO heating controllers caused inaccurate measurements and malfunctions.', hl: [0], ms: 2600 },
        { cap: 'Heating to over 600 apartment buildings was disrupted in sub-zero temperatures; remediation took almost two days.', hl: [], ms: 3000 },
      ],
      draw: (f) => Stages(['Internet-facing router', 'Flat network', 'Modbus TCP commands to heating controllers', 'Heating lost for almost two days'], { on: f, done: true, bw: 160, perRow: 2 }),
      art: { title: 'Dragos intelligence brief, July 2024 (quoted)', lang: 'text', body: '"FrostyGoop can read and write to an ICS device holding registers containing inputs, outputs, and configuration data."\n"The network assets, including the router, management servers, and district heating system controllers, were not adequately segmented, facilitating the attack."' },
      note: 'Dragos assessed with moderate confidence that FrostyGoop was used against ENCO controllers with TCP port 502 open to the internet[^frosty]. [[@ot-attacks|How control systems get attacked]] covers other cases.',
    });
    st({
      text: 'Modbus/TCP Security, from the Modbus Organization, carries the same requests inside [[tls]] on port 802: both sides present [[cert|certificates]], the client\'s certificate names a role such as Operator, and a request that role may not make gets exception 01[^mbsec].',
      title: 'A write over Modbus/TCP Security (made-up roles except Operator)',
      state: { role: 'op' },
      controls: [{ k: 'role', type: 'choice', label: 'Client certificate', options: [['op', 'Role Operator'], ['view', 'Role Viewer (read only)'], ['none', 'No certificate']] }],
      frames: [
        { cap: 'The client opens a TLS connection to port 802, the port registered for secure Modbus.', hl: [], ms: 2200 },
        { cap: 'The gateway proves its identity with its certificate.', hl: [], ms: 2000 },
        { cap: 'The client must present a certificate too, and its role travels inside it.', hl: [1], ms: 2400 },
        { cap: 'The gateway reads the role and looks up what that role may do. Without a client certificate the handshake fails.', hl: [1], ms: 2800 },
        { cap: 'The same Modbus PDU as before travels inside the encrypted connection.', hl: [], ms: 2200 },
        { cap: 'Allowed: the usual echo. Not allowed: exception 01, as the specification requires.', hl: [2, 3, 4], ms: 2800 },
      ],
      draw: (f, s) => {
        const okw = s.role === 'op', role = s.role === 'op' ? 'Operator' : 'Viewer';
        return Seq([['Client', null, 'laptop'], ['Gateway, port 802', null, 'router']], s.role === 'none' ? [
          { a: 0, b: 1, label: 'TLS: hello' },
          { a: 1, b: 0, label: 'server certificate', ret: true },
          { a: 0, b: 1, label: 'no client certificate', cls: 'acc' },
          { a: 1, self: 'mutual TLS fails', left: true },
          { a: 1, b: 0, label: 'connection closed', ret: true, cls: 'acc' },
          { a: 0, self: 'write never sent' },
        ] : [
          { a: 0, b: 1, label: 'TLS: hello' },
          { a: 1, b: 0, label: 'server certificate', ret: true },
          { a: 0, b: 1, label: `client certificate: ${role}` },
          { a: 1, self: `${role}: ${okw ? 'may write' : 'read only'}`, left: true },
          { a: 0, b: 1, label: '06 00 01 00 78, in TLS' },
          { a: 1, b: 0, label: okw ? '06 00 01 00 78: done' : '86 01: refused', ret: true, cls: okw ? 'blu' : 'acc' },
        ], f, { gx: 250 });
      },
      art: { title: 'The role in the client certificate, and a refusal', lang: 'text', body: '# role extension (the specification\'s example)\nRole: 1.3.6.1.4.1.50316.802.1:Operator\n# a role without write rights asks to write:\n# function 06 + 0x80, exception code 01\n86 01' },
      note: 'Both ends must support Modbus/TCP Security, and the authorization rules for each role are left to the vendor[^mbsec].',
    });
    q({
      q: 'The district sets the station 3 gateway to accept connections only from the HMI and the EWS. Which attack does that list still not stop?',
      choices: ['A laptop plugged into the pump station switch', 'Malware running on the HMI that writes 120 to the stop level', 'A scanner on the internet that finds port 502 forwarded to the gateway'],
      a: 1,
      why: 'The list checks only the IP address that opens the connection[^mbtcp]. Malware on the HMI sends from the HMI\'s address, so its writes look exactly like the operator\'s. Monitoring what is written, and when, is the next layer.',
      hints: ['The laptop has an address that is not on the list.', '', 'The scanner\'s address is not on the list either.'],
    });

    // ================================================================ 4
    ch('Spotting unexpected writes without touching the plant');
    const PARSE_ON = [null, 1, 4, 5, 6, null];
    st({
      text: 'A [[insm|passive]] sensor gets a copy of every frame from a [[mirror|mirror port]] and sends nothing to the plant, so it cannot disturb a controller[^nist82]; to tell a write from a read it needs only byte 8, the [[fc|function code]].',
      title: 'The sensor decodes the 03:12:44 frame from 10.20.3.99 (example)',
      frames: [
        { cap: 'The switch copies the frame from 10.20.3.99 to 10.20.3.20, TCP port 502, to the sensor. The addresses come from the IP header.', hl: [2, 3], ms: 2800 },
        { cap: 'Port 502 and protocol id 00 00 tell the sensor to decode Modbus.', hl: [4, 5], ms: 2200 },
        { cap: 'Byte 8, the function code, is 06: write single register. This one byte separates writes from reads.', hl: [4, 5], ms: 2600 },
        { cap: 'Bytes 9 and 10 give address 1, the stop level in the sensor\'s copy of the PLC map.', hl: [6], ms: 2400 },
        { cap: 'Bytes 11 and 12 give the value: 00 78 = 120.', hl: [6], ms: 2200 },
        { cap: 'The sensor stores one record and checks it against its rules. It has not sent a single packet to the plant.', hl: [7], ms: 2800 },
      ],
      draw: (f) => {
        const recs = [
          'from 10.20.3.99 to 10.20.3.20, port 502',
          'protocol Modbus/TCP, unit 1',
          { s: 'function 06: write single register', cls: 'acc' },
          'address 1: stop level',
          { s: 'value 120', cls: 'acc' },
        ].slice(0, Math.min(5, f + 1));
        return V([
          Bytes(mbFields(W1, 'Value', '120'), { on: PARSE_ON[f] }),
          Doc('Decoded record', recs, { width: 408, size: 13.5, mono: false }),
        ], { gap: 8 });
      },
      art: { title: 'The same decoding in Python', lang: 'py', body: 'import struct\n\nframe = bytes.fromhex(\n    "00 01 00 00 00 06 01 06 00 01 00 78")\ntid, proto, length, unit, fc = \\\n    struct.unpack_from(">HHHBB", frame)\naddr, value = struct.unpack_from(">HH", frame, 8)\nprint(proto, unit, fc, addr, value)\n# prints: 0 1 6 1 120' },
      note: 'NIST notes that passive monitoring does not add traffic but cannot see devices that do not talk, or traffic that is encrypted[^nist82].',
    });
    st({
      text: 'A first rule alerts on every Modbus write from a computer that is not an approved writer, and on writes from the [[ews]] outside its [[maintwindow|maintenance window]], here {ws} to {we}; with the starting settings it flags the unknown laptop\'s two writes and a daytime change that nobody planned (example).',
      title: 'Modbus messages to the station 3 gateway, December 16 (made-up)',
      state: { hmi: true, ws: 7, we: 9, reads: false },
      controls: [
        { k: 'hmi', type: 'toggle', label: 'The HMI may write at any hour' },
        { k: 'ws', type: 'range', min: 0, max: 23, step: 1, label: 'EWS window opens', fmt: HH },
        { k: 'we', type: 'range', min: 1, max: 24, step: 1, label: 'EWS window closes', fmt: HH },
        { k: 'reads', type: 'toggle', label: 'Also alert on any message from an unknown computer' },
      ],
      controlsTop: true,
      calc: (s) => ({ na: ruleHits(s).filter(Boolean).length }),
      cap: (s) => {
        const h = ruleHits(s);
        return `**{na}** of 7 messages raise an alert.${h[6] ? ' The 11:05 write comes from the EWS outside its window: the analyst checks it against the change log.' : ''}${h[1] ? ' The operator\'s 02:14 change alerts too: a rule must match how the plant really works.' : ''}${h[5] ? ' The planned 07:30 change now falls outside the window.' : ''}`;
      },
      draw: (f, s) => {
        const h = ruleHits(s);
        return Table([['Time', 'Source', 'FC', 'What it did', 'Who']].concat(PK.map((p, i) => [{ s: p[0], mono: true }, { s: p[1], mono: true }, { s: String(p[2]), mono: true }, p[4], p[5] + (h[i] ? ' ⚠' : '')])), { colW: [72, 90, 36, 136, 110], size: 12, hi: Object.fromEntries(h.map((x, i) => [i + 1, x ? 'acc' : ''])) });
      },
      art: {
        title: 'The rule in Python, run on the messages above', lang: 'py',
        body: (s) => {
          const h = ruleHits(s), out = PK.filter((p, i) => h[i]).map((p, i) => `# ${h[PK.indexOf(p)]} ${p[0]} ${p[1]} ${p[2]} ${p[3]}`);
          return `packets = [  # time, source, function, address\n${PK.map((p) => `    ("${p[0]}", "${p[1]}", ${p[2]}, ${p[3]}),`).join('\n')}\n]\nWRITES = {5, 6, 15, 16, 21, 22, 23}\nSCADA = "10.20.1.10"\nHMI = "10.20.3.15"\nEWS = "10.20.1.30"\nWINDOW = {${s.hmi ? 'HMI: (0, 24), ' : ''}EWS: (${s.ws}, ${s.we})}   # hours\nALERT_UNKNOWN = ${s.reads ? 'True' : 'False'}\nfor t, src, fc, addr in packets:\n    start, end = WINDOW.get(src, (0, 0))\n    hour = int(t[:2])\n    if fc in WRITES and not start <= hour < end:\n        print("write", t, src, fc, addr)\n    elif ALERT_UNKNOWN and src not in (SCADA, HMI, EWS):\n        print("unknown", t, src, fc, addr)\n# prints:\n${out.join('\n')}`;
        },
        hl: [13, 14],
      },
      note: 'A rule like this cannot tell an operator\'s write from one that malware on the HMI sends. Matching each EWS write to an approved change, as [[@ot-defense|Defending control systems]] describes, closes part of that gap.',
    });
    const ZK = { ts: 1797419564.412, uid: 'CkQ2b1Xr9fT7mWz3e', 'id.orig_h': '10.20.3.99', 'id.orig_p': 50514, 'id.resp_h': '10.20.3.20', 'id.resp_p': 502, tid: 1, unit: 1, func: 'WRITE_SINGLE_REGISTER', pdu_type: 'REQ' };
    st({
      text: 'The open-source [[zeek]] monitor logs one line per Modbus message with the function name and any exception, but by default not the register address or the value[^zeek_m]; its function table also names vendor codes, such as 90 PROGRAM_UNITY and 125 FIRMWARE_REPLACEMENT, that a rule can watch for[^zeek_c].',
      title: 'What Zeek\'s modbus.log keeps from the 03:12:44 write (example record)',
      draw: () => Doc('modbus.log, one record', [
        'ts: 1797419564.412 (03:12:44 PST)',
        'id.orig_h: 10.20.3.99',
        'id.resp_h: 10.20.3.20, id.resp_p: 502',
        'tid: 1, unit: 1, pdu_type: REQ',
        { s: 'func: WRITE_SINGLE_REGISTER', b: true },
        { s: 'register address: not logged', cls: 'acc' },
        { s: 'value written: not logged', cls: 'acc' },
      ], { width: 400, size: 13.5 }),
      art: { title: 'The record as Zeek JSON (example values)', lang: 'json', body: JSON.stringify(ZK, null, 1) },
      note: 'To see which register changed and to what, a monitor must decode the PDU itself, as the Python in the previous step does, or use a product that does.',
    });
    q({
      q: 'At 03:12 the sensor alerts: 10.20.3.99 wrote 120 to the Hilltop stop level and switched alarms off. What should the analyst do first?',
      choices: ['Wait for the morning shift and block 10.20.3.99 then', 'Call the plant operator to check the Hilltop tank and its stop level now, then trace 10.20.3.99', 'Send a Modbus write from the security team\'s laptop to set the stop level back to 90'],
      a: 1,
      why: 'The physical process comes first: the operator can see the real tank, run the pump by hand and restore the setpoint through approved tools. Then the analyst finds out what 10.20.3.99 is. A write from the security team is an untested change to a running plant, the very thing the rule exists to catch.',
      hints: ['With the stop level at 120% the tank can overflow within hours.', '', 'Writing to the plant from outside operations is itself an unexpected write.'],
    });

    // ================================================================ 5
    ch('DNP3: polls, objects and checksums');
    st({
      text: 'In [[dnp3]] a [[master]] in the control center polls field [[outstation|outstations]], and an outstation can also report a change on its own in an unsolicited response; every value is an object named by group and variation, such as group 30 for analog inputs[^dnp_primer][^dnp_an][^ws_dnp].',
      title: 'The SCADA master and the outstation at pump station 7 (example addresses)',
      frames: [
        { cap: 'Class 0 poll: the master asks outstation 10 for the current values of its class 0 points: READ, group 60 variation 1. A full integrity poll also asks for class 1, 2 and 3 events[^geo_poll].', hl: [5], ms: 3000 },
        { cap: 'The outstation answers with binary inputs (group 1) and analog inputs (group 30), such as the wet-well level.', hl: [0, 3], ms: 2600 },
        { cap: 'Between polls, pump 2 stops at the station.', hl: [], ms: 1800 },
        { cap: 'The outstation reports the change at once in an unsolicited response carrying a binary input event (group 2).', hl: [1], ms: 2800 },
        { cap: 'The master confirms that it received the event.', hl: [], ms: 2000 },
      ],
      draw: (f) => Seq([['SCADA master', null, 'server'], ['Outstation 10', null, 'plc']], [
        { a: 0, b: 1, label: 'READ (01): g60v1, class 0' },
        { a: 1, b: 0, label: 'RESPONSE (81): g1, g30', ret: true },
        { a: 1, self: 'pump 2 stops', left: true },
        { a: 1, b: 0, label: 'UNSOLICITED (82): g2 event' },
        { a: 0, b: 1, label: 'CONFIRM (00)' },
      ], f, { gx: 250 }),
      art: { title: 'DNP3 object groups used in this lesson', lang: 'text', body: 'g1    binary input (on/off state)\ng2    binary input event (a change)\ng12   control relay output block\ng30   analog input (a measured value)\ng41   analog output block (a setpoint)\ng60   class data (v1 = class 0: static)\ng120  Secure Authentication' },
      note: 'A DNP Users Group answer in 2024 cited a survey in which about 94% of North American electric utilities used DNP3[^dnpug24].',
    });
    st({
      text: 'A DNP3 request to read everything from outstation 10 takes 18 bytes: a 10-byte link header with destination and source addresses sent low byte first and its own [[crc]], then a transport byte, the 5-byte application request and a second CRC[^dnp_an][^ws_dnp]. Click a field.',
      title: 'Master 1 reads class 0 data from outstation 10 (example addresses; bytes verified with Python)',
      state: { f: 3 },
      controls: [{ k: 'f', type: 'range', min: 0, max: 11, step: 1, label: 'Field', fmt: (v) => DNPF[v].label }],
      draw: (f, s) => V([
        Over([{ n: 10, label: 'Link header and its CRC', cls: s.f <= 5 ? 'acc' : '' }], 34),
        Bytes(DNPF.slice(0, 6).map((x, i) => ({ ...x, set: ['f', i] })), { on: s.f <= 5 ? s.f : -1 }),
        Over([{ n: 1, label: '' }, { n: 5, label: 'Application request', cls: s.f >= 7 && s.f <= 10 ? 'acc' : '' }, { n: 2, label: '' }], 34),
        Bytes(DNPF.slice(6).map((x, i) => ({ ...x, set: ['f', i + 6] })), { on: s.f >= 6 ? s.f - 6 : -1 }),
        Doc(DNPF[s.f].t, [DNPF[s.f].d], { width: 400, size: 13.5 }),
      ], { gap: 4, align: 'left' }),
      art: {
        title: 'The frame, annotated', lang: 'hex',
        body: '# link header: start, length, control,\n# destination 10, source 1, CRC\n05 64 0B C4 0A 00 01 00 AC D1\n# transport, then READ g60v1 all points\nC0 C0 01 3C 01 06\n# CRC of those 6 bytes\nFF 50',
        hl: (s) => (s.f <= 5 ? [2] : s.f <= 10 ? [4] : [6]),
      },
    });
    st({
      text: 'Each DNP3 header and each 16-byte data block carries a [[crc]], so a bit flipped by radio noise makes the receiver drop the frame; but the CRC does not use a secret, so anyone who changes the destination, here to {dst}, can compute a valid new CRC[^dnp_an][^ws_dnp][^epri_sa].',
      title: 'The link header as sent and as received (example addresses)',
      state: { dst: 10, noise: false },
      controls: [
        { k: 'dst', type: 'range', min: 1, max: 40, step: 1, label: 'Destination address', fmt: (v) => String(v) },
        { k: 'noise', type: 'toggle', label: 'Radio noise flips one bit of the destination' },
      ],
      calc: (s) => {
        const sent = dnpHead(s.dst), got = sent.slice();
        if (s.noise) got[4] ^= 0x04;
        const mine = crcDnp(got.slice(0, 8)), theirs = got[8] | (got[9] << 8);
        return { sent, got, ok: mine === theirs, mine, gdst: got[4] | (got[5] << 8) };
      },
      cap: (s) => (s.ok ? `The CRCs match, so outstation ${s.dst} accepts the frame. Any destination produces a matching CRC: it proves nothing about the sender.` : `The CRCs differ, so the frame is dropped. Without the check, outstation ${s.gdst} would have acted on a request meant for outstation ${s.dst}.`),
      draw: (f, s) => {
        const fld = (h, flip) => [
          { b: HS(h.slice(0, 2)), label: 'Start' }, { b: HX(h[2]), label: 'Len' }, { b: HX(h[3]), label: 'Ctrl' },
          { b: HS(h.slice(4, 6)), label: 'Dest', sub: String(h[4] | (h[5] << 8)), cls: flip ? 'acc' : '' }, { b: HS(h.slice(6, 8)), label: 'Src', sub: '1' }, { b: HS(h.slice(8, 10)), label: 'CRC', sub: 'as sent' },
        ];
        return V([
          T('Sent by the master', { size: 12.5, cls: 'bold' }),
          Bytes(fld(s.sent, false)),
          T('Received by the outstations', { size: 12.5, cls: 'bold' }),
          Bytes(fld(s.got, s.noise)),
          Doc('The receiver\'s check', [
            `CRC in the frame: ${HS(L2(s.got[8] | (s.got[9] << 8)))}`,
            `CRC computed from the received bytes: ${HS(L2(s.mine))}`,
            { s: s.ok ? 'Match: accept' : 'Mismatch: drop the frame', cls: s.ok ? 'blu' : 'acc', b: true },
          ], { width: 400, size: 13.5 }),
        ], { gap: 6, align: 'left' });
      },
      art: {
        title: 'DNP3 CRC in Python', lang: 'py',
        body: (s) => `import struct\n\ndef crc_dnp(data):\n    crc = 0\n    for b in data:\n        crc ^= b\n        for _ in range(8):\n            if crc & 1:\n                crc = (crc >> 1) ^ 0xA6BC\n            else:\n                crc >>= 1\n    return crc ^ 0xFFFF\n\n# start, length, control, destination, source\nhead = struct.pack("<2sBBHH", b"\\x05\\x64",\n                   11, 0xC4, ${s.dst}, 1)\nframe = head + struct.pack("<H", crc_dnp(head))\nprint(frame.hex(" ").upper())\n# prints: ${HS(s.sent)}\ngot = bytearray(frame)\n${s.noise ? 'got[4] ^= 0x04          # noise flips one bit\n' : ''}crc = struct.unpack("<H", got[8:10])[0]\nok = crc_dnp(got[:8]) == crc\nprint("accept" if ok else "drop")\n# prints: ${s.ok ? 'accept' : 'drop'}`,
        hl: (s) => (s.noise ? [15, 20] : [15]),
      },
    });
    const SBO = {
      sbo: [
        { a: 0, b: 1, label: 'SELECT (03): g41v2 #1 = 90' },
        { a: 1, b: 0, label: 'RESPONSE (81): echo, status 0', ret: true },
        { a: 0, b: 1, label: 'OPERATE (04): same object' },
        { a: 1, b: 0, label: 'RESPONSE (81): status 0', ret: true, cls: 'blu' },
        { a: 1, self: 'stop level = 90', left: true },
      ],
      late: [
        { a: 0, b: 1, label: 'SELECT (03): g41v2 #1 = 90' },
        { a: 1, b: 0, label: 'RESPONSE (81): echo, status 0', ret: true },
        { a: 0, self: '12 seconds pass' },
        { a: 0, b: 1, label: 'OPERATE (04): same object' },
        { a: 1, b: 0, label: 'RESPONSE (81): status 1', ret: true, cls: 'acc' },
      ],
      direct: [
        { a: 0, b: 1, label: 'DIRECT OPERATE (05): #1 = 90' },
        { a: 1, b: 0, label: 'RESPONSE (81): status 0', ret: true, cls: 'blu' },
        { a: 1, self: 'stop level = 90', left: true },
      ],
    };
    st({
      text: 'To change an output, a DNP3 [[master]] sends SELECT and then a matching OPERATE, which the [[outstation]] carries out only within a timeout (10 seconds by default on one Rockwell controller), or one DIRECT OPERATE; neither carries a password, so anyone who can reach the outstation can send them[^dnp_primer][^rock_dnp][^epri_sa].',
      title: 'Setting the stop level at pump station 7 (analog output 1, example)',
      state: { mode: 'sbo' },
      controls: [{ k: 'mode', type: 'choice', label: 'Procedure', options: [['sbo', 'Select, then operate'], ['late', 'Operate after 12 s'], ['direct', 'Direct operate']] }],
      cap: (s) => ({ sbo: 'The outstation acts only on an OPERATE that matches the SELECT it just echoed.', late: 'The select timer expired, so the outstation refuses: status 1, "arm-timer expired" in Wireshark\'s decoding[^ws_dnp].', direct: 'One message, one change: DIRECT OPERATE skips the selection step.' })[s.mode],
      draw: (f, s) => Seq([['SCADA master', null, 'server'], ['Outstation 10', null, 'plc']], SBO[s.mode], 0, { all: true, gx: 260 }),
      art: {
        title: 'DNP3 application function codes (hex)', lang: 'text',
        body: '00 CONFIRM\n01 READ\n02 WRITE\n03 SELECT\n04 OPERATE\n05 DIRECT_OPERATE\n06 DIRECT_OPERATE_NR (no reply)\n0D COLD_RESTART\n0E WARM_RESTART\n81 RESPONSE\n82 UNSOLICITED_RESPONSE',
        hl: (s) => (s.mode === 'direct' ? [5, 9] : [3, 4, 9]),
      },
      note: 'Rockwell\'s help for its DNP3 outstation: "After receiving a SELECT request from the DNP3 master, the controller expects to receive an OPERATE request within this period. Otherwise, the SELECT request is canceled."[^rock_dnp]',
    });
    q({
      q: 'Radio noise flips a bit in one DNP3 frame. In another frame, an attacker on the radio link changes the value and recomputes the CRC. Which frame does the outstation drop?',
      choices: ['Both', 'Only the noisy frame', 'Only the attacker\'s frame'],
      a: 1,
      why: 'The CRC detects accidental changes. It does not use a key, so the attacker computes a correct CRC for the changed frame and the outstation accepts it[^dnp_an][^epri_sa]. Telling the master from an attacker needs a secret key, which is what Secure Authentication adds.',
      hints: ['What would the attacker need that they do not have?', '', 'The noisy frame\'s CRC no longer matches its bytes.'],
    });

    // ================================================================ 6
    ch('Secure Authentication, and why it is rare');
    st({
      text: 'With DNP3 Secure Authentication version 5 ([[sav5]]), an outstation answers a critical request with a challenge, and the sender must return an [[hmac]] over the challenge and the request made with a shared [[sessionkey|session key]]; an attacker without the key cannot answer[^epri_sa][^cremers].',
      title: 'A challenged DIRECT OPERATE (example)',
      state: { who: 'master' },
      controls: [{ k: 'who', type: 'choice', label: 'Sender', options: [['master', 'SCADA master (has the key)'], ['atk', 'Attacker (no key)']] }],
      frames: [
        { cap: 'A request arrives: DIRECT OPERATE, stop level = 90. The outstation treats it as critical.', hl: [], ms: 2400 },
        { cap: 'The outstation does not act yet. It replies with a challenge (function 0x83, object g120v1) holding fresh random data.', hl: [0, 1, 2, 3, 4, 5, 6], ms: 3000 },
        { cap: 'The sender must reply (function 0x20, object g120v2) with an HMAC over the challenge and the request, made with the session key.', hl: [], ms: 3000 },
        { cap: 'The outstation computes the same HMAC with its own copy of the key and compares the two.', hl: [], ms: 2400 },
        { cap: 'Match: it operates and responds. No match, as for an attacker without the key: it discards the request.', hl: [], ms: 3000 },
      ],
      draw: (f, s) => {
        const m = s.who === 'master';
        return Seq([[m ? 'SCADA master' : 'Attacker', null, m ? 'server' : 'attacker'], ['Outstation 10', null, 'plc']], [
          { a: 0, b: 1, label: 'DIRECT OPERATE: #1 = 90', cls: m ? '' : 'acc' },
          { a: 1, b: 0, label: 'AUTH RESP (0x83): g120v1', ret: true },
          { a: 0, b: 1, label: m ? 'AUTH REQ (0x20): g120v2, HMAC' : 'AUTH REQ (0x20): guessed HMAC', cls: m ? '' : 'acc' },
          { a: 1, self: 'compute HMAC, compare', left: true },
          m ? { a: 1, b: 0, label: 'RESPONSE (0x81): done', ret: true, cls: 'blu' } : { a: 1, self: 'no match: discard', left: true, cls: 'acc' },
        ], f, { gx: 250 });
      },
      art: { title: 'Fields of the g120v1 challenge (from the Wireshark DNP3 dissector)', lang: 'text', body: 'challenge sequence number   4 bytes\nuser number                 2 bytes\nMAC algorithm               1 byte\n  4 = HMAC SHA-256 cut to 16 bytes\nreason for challenge        1 byte\n  1 = CRITICAL\nchallenge data              random bytes' },
      note: 'SAv5 authenticates messages but does not encrypt them: SEL and Exelon engineers note that "the data exchanged between the master and the outstation are not encrypted"[^sel_eve].',
    });
    st({
      text: 'The outstation recomputes the [[hmac]] over the request it received: if someone on the link changed the value from {val} to 150, the two codes differ and the outstation discards the request (made-up key and challenge; the real HMAC input is defined in IEEE 1815)[^epri_sa].',
      title: 'The request and both HMACs (HMAC-SHA-256 cut to 16 bytes; simplified input)',
      state: { val: 90, tamper: false },
      controls: [
        { k: 'val', type: 'range', min: 0, max: 140, step: 1, label: 'Stop level the master sends', fmt: (v) => String(v) },
        { k: 'tamper', type: 'toggle', label: 'Someone on the radio link changes the value to 150' },
      ],
      calc: (s) => {
        const got = s.tamper ? 150 : s.val, a = saMac(saReq(s.val)), b = saMac(saReq(got));
        return { got, macA: HS(a), macB: HS(b), same: HS(a) === HS(b) };
      },
      cap: (s) => (s.same ? 'The HMACs match, so the outstation sets the stop level.' : 'The HMACs differ, so the outstation discards the request. To fix the HMAC the attacker would need the session key.'),
      draw: (f, s) => V([
        Bytes([
          { b: 'C0', label: 'App' }, { b: '05', label: 'FC', sub: 'DIR OP' }, { b: '29 02', label: 'Object', sub: 'g41v2' }, { b: '28', label: 'Q' },
          { b: '01 00', label: 'Count', sub: '1' }, { b: '01 00', label: 'Index', sub: '1' }, { b: HS(L2(s.got)), label: 'Value', sub: String(s.got), cls: s.tamper ? 'acc' : 'blu' }, { b: '00', label: 'St' },
        ]),
        Doc('HMACs over the challenge and the request', [
          'Computed by the master, over the value it sent:',
          { s: s.macA, mono: true },
          'Computed by the outstation, over the value it received:',
          { s: s.macB, mono: true, cls: s.same ? 'blu' : 'acc' },
          { s: s.same ? 'Match: operate' : 'Mismatch: discard', b: true },
        ], { width: 408, size: 12.5 }),
      ], { gap: 8 }),
      art: {
        title: 'The same check in Python (made-up key and challenge)', lang: 'py',
        body: (s) => `import hmac\n\nKEY = bytes.fromhex(               # made-up\n    "8f3a61c0d29e47b5a1e6c3d4f7b20958")\nCHALLENGE = bytes.fromhex("3c9e0177a45be210")\n# DIRECT OPERATE, g41v2, count 1, index 1\nHEAD = bytes.fromhex("C0 05 29 02 28 01 00 01 00")\n\ndef request(value):\n    v = value.to_bytes(2, "little")   # low byte first\n    return HEAD + v + b"\\x00"         # status 00\n\ndef mac(req):      # simplified: challenge + request\n    h = hmac.new(KEY, CHALLENGE + req, "sha256")\n    return h.digest()[:16]      # MAC algorithm 4\n\nsent = mac(request(${s.val}))     # by the master\ngot = mac(request(${s.got}))      # by the outstation\nprint(sent.hex(" ").upper())\nprint(got.hex(" ").upper())\nsame = hmac.compare_digest(sent, got)\nprint("operate" if same else "discard")\n# prints:\n# ${s.macA}\n# ${s.macB}\n# ${s.same ? 'operate' : 'discard'}`,
        hl: [16, 17],
      },
    });
    st({
      text: 'In aggressive mode the master attaches the [[hmac]] to the request itself (objects g120v3 and g120v9), so a command takes two messages instead of four; at {ms} per message, setting all 14 pump stations one after another takes {secs} seconds (example timing)[^epri_sa][^ws_dnp].',
      title: 'Messages per command: challenge mode or aggressive mode (example timing)',
      state: { agg: false, ms: 400 },
      controls: [
        { k: 'agg', type: 'toggle', label: 'Aggressive mode' },
        { k: 'ms', type: 'range', min: 100, max: 2000, step: 100, label: 'Time per message on the radio link', fmt: (v) => v + ' ms' },
      ],
      calc: (s) => ({ secs: String((14 * (s.agg ? 2 : 4) * s.ms) / 1000) }),
      cap: (s) => (s.agg ? 'Two messages per command: the HMAC travels with the request, which also carries a challenge sequence number (object g120v3).' : 'Four messages per command: the challenge and the reply double the traffic on a slow link.'),
      draw: (f, s) => Seq([['SCADA master', null, 'server'], ['Outstation', null, 'plc']], s.agg ? [
        { a: 0, b: 1, label: 'DIRECT OPERATE + g120v3 + g120v9' },
        { a: 1, b: 0, label: 'RESPONSE (81)', ret: true, cls: 'blu' },
      ] : [
        { a: 0, b: 1, label: 'DIRECT OPERATE' },
        { a: 1, b: 0, label: 'AUTH RESP (83): challenge', ret: true },
        { a: 0, b: 1, label: 'AUTH REQ (20): HMAC' },
        { a: 1, b: 0, label: 'RESPONSE (81)', ret: true, cls: 'blu' },
      ], 0, { all: true, gx: 270 }),
      art: { title: 'The arithmetic (Python)', lang: 'py', body: (s) => `ms_per_message = ${s.ms}   # radio link (example)\nstations = 14\nmessages = ${s.agg ? 2 : 4}            # ${s.agg ? 'aggressive mode' : 'challenge mode'}\nprint(stations * messages * ms_per_message / 1000)\n# prints: ${PYF((14 * (s.agg ? 2 : 4) * s.ms) / 1000)}`, hl: [2] },
    });
    const WHY = [
      { k: 'demand', o: 'Demand', s: 'Little demand from utilities', q: 'On SAv5: it "has been used in a few good-sized projects but generally there hasn\'t been enough push from the utilities to say they want it."\nGrant Gilchrist, DNP Users Group workshop, October 2024' },
      { k: 'interop', o: 'Interoperability', s: 'Versions and vendors do not interoperate', q: '"DNP3-SA was challenging to deploy because the adoption of the protocol has been light; the lack of interoperability testing between OT manufacturers puts the burden on the end user."\n"Different versions, such as DNP3-SAv2 and DNP3-SAv5, are not compatible and device manufacturers typically only support a single version."\nSEL and Exelon, 2019' },
      { k: 'keys', o: 'Keys', s: 'Keys must be managed for decades', q: '"A general rule of thumb in ICS is that without automated key-management systems in place, it is safe to assume that security keys will not be changed after commissioning for the lifetime of the device."\nSEL and Exelon, 2019' },
      { k: 'radio', o: 'Radio traffic', s: 'Extra traffic on slow links', q: '"Those extra packets led to cascading failures over time because when communications became erratic, the master devices sent out retries, causing additional outstations to fail to communicate."\nSEL and Exelon, 2019, on a Pepco test network' },
      { k: 'clear', o: 'No encryption', s: 'Data still travels unencrypted', q: '"The data exchanged between the master and the outstation are not encrypted."\nSEL and Exelon, 2019' },
    ];
    st({
      text: 'Few utilities run SAv5: in 2019 SEL and Exelon engineers called its adoption "light" and described incompatible versions, keys left unchanged without automation and retries that cascaded over radio; in 2024 a DNP Users Group expert said it had been used in "a few good-sized projects"[^sel_eve][^dnpug24].',
      title: 'Why DNP3 Secure Authentication is rarely deployed',
      state: { r: 'interop' },
      controls: [{ k: 'r', type: 'choice', label: 'Reason', options: WHY.map((x) => [x.k, x.o]) }],
      draw: (f, s) => V(WHY.map((x) => Box(x.s, { w: 380, cls: s.r === x.k ? 'acc' : '', set: ['r', x.k] })), { gap: 8 }),
      art: { title: 'In the sources\' words', lang: 'text', body: (s) => WHY.find((x) => x.k === s.r).q },
      note: 'Pepco, an Exelon utility, deployed about 100 SAv5 outstations to verify the feature[^sel_eve]. SAv6 is designed to accommodate post-quantum cryptography in its association handshake[^dnpug24]; in 2025 the DNP Users Group renamed it DNP3 Security Layer (DNP3-SL), and in November 2025 it was under review by the IEEE Standards Association[^dnpug25].',
    });
    q({
      q: 'An attacker records a valid, authenticated DIRECT OPERATE exchange in challenge mode and replays the master\'s messages an hour later. What happens?',
      choices: ['The command runs again, because the recorded HMAC is valid', 'The outstation discards it, because the recorded HMAC was computed over an old challenge and a new request gets new random challenge data', 'The outstation discards it, because SAv5 encrypts each request with a new key'],
      a: 1,
      why: 'Each challenge carries fresh random data, and the HMAC covers that data together with the request[^epri_sa]. An HMAC recorded for one challenge does not match the next one. SAv5 does not encrypt the traffic[^sel_eve].',
      hints: ['What does the outstation send before it accepts a critical request?', '', 'SAv5 authenticates; it does not encrypt.'],
    });

    // ================================================================ 7
    ch('Exceptions, coils and gateways', { detail: true });
    const EXC = [
      [1, 'ILLEGAL FUNCTION', 'The device does not support this function code, or is in the wrong state for it.'],
      [2, 'ILLEGAL DATA ADDRESS', 'An address in the request does not exist in the device.'],
      [3, 'ILLEGAL DATA VALUE', 'A count or value is malformed, such as a coil value other than FF 00 or 00 00. It does not mean that a value is unreasonable.'],
      [4, 'SERVER DEVICE FAILURE', 'An unrecoverable error happened while the device tried to carry out the request.'],
      [5, 'ACKNOWLEDGE', 'Accepted, but it will take a long time; the client should check back later.'],
      [6, 'SERVER DEVICE BUSY', 'The device is busy with a long command; the client should retry later.'],
      [8, 'MEMORY PARITY ERROR', 'A file record read found that the memory failed a consistency check.'],
      [10, 'GATEWAY PATH UNAVAILABLE', 'The gateway does not have a path from its network port to the target, usually because it is misconfigured or overloaded.'],
      [11, 'GATEWAY TARGET DEVICE FAILED TO RESPOND', 'The gateway got no answer from the target device, which usually means the device is not there.'],
    ];
    st({
      text: 'A Modbus device refuses a request by returning the [[fc|function code]] with its top bit set (01 becomes 81) and one [[exception|exception code]]; in the specification\'s example, a read of a coil at address 1185 that does not exist gets 81 02[^mbspec]. Click a code.',
      title: 'Modbus exception codes',
      state: { e: 2 },
      controls: [{ k: 'e', type: 'choice', label: 'Code', options: EXC.map((x) => [x[0], HX(x[0])]) }],
      draw: (f, s) => V([
        Table([['Code', 'Name']].concat(EXC.map((x) => [{ s: HX(x[0]), mono: true, set: ['e', x[0]] }, { s: x[1], set: ['e', x[0]] }])), { colW: [60, 330], size: 12, hi: { [EXC.findIndex((x) => x[0] === s.e) + 1]: 'acc' } }),
        Doc(`Exception ${HX(s.e)}`, [EXC.find((x) => x[0] === s.e)[2]], { width: 390, size: 13.5 }),
      ], { gap: 8 }),
      art: {
        title: 'Recognizing an exception reply (Python)', lang: 'py',
        body: (s) => `reply = bytes.fromhex("81 ${HX(s.e)}")   # reply PDU\nfc, code = reply\nif fc & 0x80:              # top bit set\n    print("exception", code, "for", fc & 0x7F)\n# prints: exception ${s.e} for 1`,
        hl: [2, 3],
      },
      note: 'A burst of exceptions 01 and 02 from one computer can mean that it is trying function codes or addresses that the device does not have, which is how someone without the register map would explore it.',
    });
    st({
      text: 'A Modbus device checks a request in a fixed order: is the function supported (else exception 01), is the count legal (else 03), do all the addresses exist (else 02); on a device with 100 registers, reading 4 from address 96 works and reading 5 fails[^mbspec].',
      title: 'A read of holding registers on a device with addresses 0 to 99 (the specification\'s example)',
      state: { start: 96, qty: 4, fn: 3 },
      controls: [
        { k: 'fn', type: 'choice', label: 'Function', options: [[3, '03 read registers'], [65, '65 user-defined']] },
        { k: 'start', type: 'range', min: 90, max: 100, step: 1, label: 'Start address', fmt: (v) => String(v) },
        { k: 'qty', type: 'range', min: 0, max: 8, step: 1, label: 'Count', fmt: (v) => String(v) },
      ],
      calc: (s) => {
        const ex = s.fn !== 3 ? 1 : s.qty < 1 || s.qty > 125 ? 3 : s.start + s.qty > 100 ? 2 : 0;
        return { ex, stage: { 1: 0, 3: 1, 2: 2, 0: 3 }[ex] };
      },
      cap: (s) => (s.ex ? `Exception ${HX(s.ex)}, ${EXN[s.ex]}.` : `Accepted: the device returns ${s.qty} register${s.qty > 1 ? 's' : ''}.`),
      draw: (f, s) => {
        const cells = Raw(15 * 27, 46, (x, y) => {
          let o = '';
          for (let i = 0; i < 15; i++) {
            const a = 90 + i, exists = a < 100, inq = s.ex !== 1 && s.ex !== 3 && a >= s.start && a < s.start + s.qty, cls = inq ? (exists ? 'blu' : 'acc') : exists ? '' : 'ghost';
            o += `<rect x="${x + i * 27}" y="${y}" width="25" height="24" rx="3" class="cl ${cls}"/><text x="${x + i * 27 + 12.5}" y="${y + 40}" text-anchor="middle" font-size="11" class="mono ${inq && !exists ? 'accT' : 'dim'}">${a}</text>`;
          }
          return o;
        });
        return V([
          cells,
          Stages(['Function?', 'Count 1-125?', 'Addresses exist?', 'Answer'], { bw: 88, cls: (i) => (i < s.stage ? 'blu' : i === s.stage ? (s.ex ? 'acc' : 'blu') : 'off') }),
        ], { gap: 12 });
      },
      art: {
        title: 'The order of the checks (Python)', lang: 'py',
        body: (s) => `REGISTERS = 100    # addresses 0 to 99\n\ndef check(fc, start, count):\n    if fc not in (3, 4):  # read functions\n        return 1   # illegal function\n    if not 1 <= count <= 125:\n        return 3   # illegal data value\n    if start + count > REGISTERS:\n        return 2   # illegal data address\n    return 0       # no exception\n\nprint(check(3, 96, 4), check(3, 96, 5))\n# prints: 0 2\nprint(check(${s.fn}, ${s.start}, ${s.qty}))\n# prints: ${s.ex}`,
        hl: (s) => [[3, 4], [5, 6], [7, 8], [9]][s.stage].concat([13]),
      },
    });
    const COILBITS = [1, 0, 1, 1, 0, 0, 1, 1];
    st({
      text: 'A coil read packs eight [[coil|coils]] into each byte with the lowest-numbered coil in the lowest bit, so the specification\'s reply byte CD (1100 1101) for coils 20 to 27 means coil 20 is ON and coil 21 is OFF[^mbspec]. Click a coil to flip it.',
      title: 'The first data byte of the reply to "read coils 20 to 38"',
      state: { c0: 1, c1: 0, c2: 1, c3: 1, c4: 0, c5: 0, c6: 1, c7: 1 },
      controls: [{ type: 'button', label: 'Back to the specification\'s CD', set: Object.fromEntries(COILBITS.map((b, i) => ['c' + i, b])) }],
      calc: (s) => { const byte = [0, 1, 2, 3, 4, 5, 6, 7].reduce((a, i) => a + (s['c' + i] ? 1 << i : 0), 0); return { byte, bhex: HX(byte), bbin: byte.toString(2).padStart(8, '0') }; },
      cap: 'The byte is **{bhex}**, binary {bbin}: read it right to left, from coil 20 to coil 27.',
      draw: (f, s) => V([
        H([7, 6, 5, 4, 3, 2, 1, 0].map((i) => V([T('coil ' + (20 + i), { size: 11, cls: 'dim' }), Box(String(s['c' + i]), { w: 40, h: 34, mono: true, set: ['c' + i, s['c' + i] ? 0 : 1], cls: s['c' + i] ? 'blu' : '' }), T('bit ' + i, { size: 11, cls: 'dim' })], { gap: 4 })), { gap: 6 }),
        T(`byte = ${HX(s.byte)} hex = ${s.byte}`, { size: 14, cls: 'bold mono' }),
      ], { gap: 12 }),
      art: {
        title: 'Packing coils into a byte (Python)', lang: 'py',
        body: (s) => `coils = [${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => s['c' + i]).join(', ')}]   # coils 20 to 27\nbyte = sum(b << i for i, b in enumerate(coils))\nprint(f"{byte:02X} {byte:08b}")\n# prints: ${HX(s.byte)} ${s.byte.toString(2).padStart(8, '0')}`,
        hl: [0],
      },
    });
    st({
      text: 'The [[unitid|unit id]] matters behind a [[gateway]], where it picks serial device 1 to 247, while a device reached directly over TCP should be sent FF; when the target does not answer, the gateway itself replies with exception 0B, and with 0A when it does not have a path to the target[^mbtcp][^mbspec].',
      title: 'Reading the first input register through the station 3 gateway (made-up devices)',
      state: { u: 9, line: true },
      controls: [
        { k: 'u', type: 'choice', label: 'Unit id', options: [[1, '1 pump PLC'], [2, '2 analyzer'], [9, '9 (no device)']] },
        { k: 'line', type: 'toggle', label: 'Gateway has a serial port configured for this unit' },
      ],
      calc: (s) => {
        const req = [0, 5, 0, 0, 0, 6, s.u, 4, 0, 0, 0, 1];
        const val = { 1: 62, 2: 152 }[s.u];
        const resp = !s.line ? [0, 5, 0, 0, 0, 3, s.u, 0x84, 0x0a] : val == null ? [0, 5, 0, 0, 0, 3, s.u, 0x84, 0x0b] : [0, 5, 0, 0, 0, 5, s.u, 4, 2, ...B2(val)];
        const out = !s.line ? 'The gateway does not have a path configured to that unit: exception 0A.' : val == null ? 'Nothing answers as device 9, so after a timeout the gateway replies with exception 0B.' : `Device ${s.u} answers through the gateway: ${val}${s.u === 1 ? ', the tank level in %' : ', free chlorine of 1.52 mg/L'}.`;
        return { req: HS(req), resp: HS(resp), out };
      },
      cap: '{out}',
      draw: (f, s) => Net({
        nodes: {
          cl: { at: [0, 1], icon: 'server', label: 'Client', sub: '10.20.1.10' },
          gw: { at: [1, 1], icon: 'router', label: 'Gateway', sub: '10.20.3.20', cls: s.line ? '' : 'acc' },
          d1: { at: [2, 0], icon: 'plc', label: 'Device 1', sub: 'pump PLC', cls: s.line && s.u === 1 ? 'blu' : 'off' },
          d2: { at: [2, 1], icon: 'sensor', label: 'Device 2', sub: 'analyzer', cls: s.line && s.u === 2 ? 'blu' : 'off' },
          d9: { at: [2, 2], icon: 'cross', label: 'Device 9', sub: 'missing', cls: s.u === 9 && s.line ? 'acc' : 'off' },
        },
        links: [
          { a: 'cl', b: 'gw', label: 'TCP :502', cls: 'blu' },
          { a: 'gw', b: 'd1', dash: !s.line, cls: s.line && s.u === 1 ? 'blu' : 'off' },
          { a: 'gw', b: 'd2', label: 'serial', dash: !s.line, cls: s.line && s.u === 2 ? 'blu' : 'off' },
          { a: 'gw', b: 'd9', dash: true, cls: s.u === 9 && s.line ? 'acc' : 'off' },
        ],
      }, { cw: 150, rh: 96 }),
      art: { title: 'Request and reply (function 04, address 0, count 1)', lang: 'hex', body: (s) => `# request\n${s.req}\n# reply\n${s.resp}` },
    });
    q({
      q: 'Interview question: a plant manager asks why the Hilltop PLC accepted a stop level of 120% when the HMI screen only lets operators enter 40 to 95. Explain in two or three sentences.',
      a: 'The 40 to 95 limit lives in the HMI\'s screen, not in the PLC. A Modbus write from any computer that can reach port 502 goes straight to the register, and the protocol checks only that the function and address exist, not who sent the write or whether the value is sensible. To enforce the limit, the PLC\'s own logic must reject or clamp out-of-range values, and the network must keep other computers away from the PLC.',
      why: 'The specification itself says Modbus "is unaware of the significance of any particular value"[^mbspec].',
    });
  },
});
