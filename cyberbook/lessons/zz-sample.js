// A sample lesson that uses every feature of the engine. Copy its patterns; do not ship it.
LESSON({
  id: 'sample',
  track: 'practice',
  title: 'Sample: every feature',
  minutes: 5,
  card: 'One step of each kind.',
  summary: 'A made-up county network, used to show each kind of step.',
  keyPoints: [
    'Most intrusions start with something ordinary, such as a [[vpn]] login with a stolen password and no [[mfa]].',
    'Defenders win by stopping the attacker at any one stage before the last.',
  ],
  defs: {
    vpn: ['VPN', 'remote access', 'A virtual private network gateway: the device that lets staff connect to the county network from home. Attackers who have a password can log in through it too, unless it requires MFA.'],
    alder: ['Alder County', 'example', 'A made-up California county with 2,400 employees, used as the running example.'],
  },
  sources: {
    nist61: { t: 'Incident Response Recommendations and Considerations for Cybersecurity Risk Management (SP 800-61 Rev. 3)', by: 'NIST', d: '2025-04-03', u: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
  },
  build(ch, st, q) {
    const NET = (f, s) => ({
      nodes: {
        atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', cls: 'acc' },
        vpn: { at: [1, 0], icon: 'vpn', label: 'VPN', k: 'vpn', cls: f >= 1 ? 'acc' : '' },
        pc: { at: [2, 0], icon: 'laptop', label: 'Clerk laptop', cls: f >= 2 ? 'acc' : '' },
        dc: { at: [2, 1], icon: 'server', label: 'Domain controller', cls: f >= 3 ? 'acc' : '' },
        bk: { at: [1, 1], icon: 'db', label: 'Backups', cls: f >= 3 ? 'acc' : '' },
      },
      links: [
        { a: 'atk', b: 'vpn', label: 'password', cls: f === 0 ? 'acc' : f > 0 ? 'acc' : '', pkt: f === 0 ? 0.6 : null },
        { a: 'vpn', b: 'pc', cls: f >= 1 ? 'acc' : '', pkt: f === 1 ? 0.5 : null },
        { a: 'pc', b: 'dc', cls: f >= 2 ? 'acc' : '', pkt: f === 2 ? 0.5 : null },
        { a: 'dc', b: 'bk', cls: f >= 3 ? 'acc' : '' },
      ],
      zones: [{ from: [1, 0], to: [2, 1], label: 'county network' }],
    });
    ch('An animated network');
    st({
      text: 'The attacker logs in to [[alder]]\'s [[vpn]] with a stolen password, then moves from machine to machine[^nist61].',
      title: 'Alder County\'s network (example)',
      frames: [
        { cap: 'The attacker sends a stolen password to the VPN.', hl: [0] },
        { cap: 'The VPN accepts it: no MFA was required.', hl: [1] },
        { cap: 'From the clerk\'s laptop the attacker reaches the domain controller.', hl: [2] },
        { cap: 'With domain admin rights the attacker reaches the backups.', hl: [3] },
      ],
      draw: (f) => Net(NET(f)),
      art: { title: 'VPN log (example)', lang: 'log', body: '2026-12-12T02:04:51Z asa01 auth user=jlee src=203.0.113.77 result=success mfa=none\n2026-12-12T02:05:10Z asa01 session user=jlee assigned=10.20.250.14\n2026-12-12T02:31:02Z dc01 4624 logon type=3 user=jlee src=10.20.250.14\n2026-12-12T05:12:44Z bk01 login user=svc_backup src=10.20.250.14' },
    });
    ch('Draggable numbers and clickable defences');
    const STAGES = ['Log in', 'Explore', 'Steal admin password', 'Spread', 'Copy data out', 'Encrypt'];
    const DEF = [['mfa', 0, 'MFA on the VPN'], ['edr', 2, 'EDR blocks password dumping'], ['seg', 3, 'Backups on their own network'], ['egress', 4, 'Alert on large uploads']];
    st({
      text: 'The attacker needs {hours} from login to encryption; a defender who notices within {detect} stops the attack at the stage reached by then.',
      state: { hours: 48, detect: 30, mfa: false, edr: false, seg: false, egress: false },
      controls: [
        { k: 'detect', type: 'range', min: 0, max: 60, step: 1, label: 'Hours until someone notices', fmt: (v) => v + ' h' },
        { k: 'hours', type: 'range', min: 6, max: 96, step: 2, label: 'Attacker\'s pace (hours)', fmt: (v) => v + ' h' },
        ...DEF.map(([k, , lab]) => ({ k, type: 'toggle', label: lab })),
      ],
      calc: (s) => {
        const blocked = DEF.filter(([k]) => s[k]).map(([, i]) => i);
        const timeStop = Math.min(STAGES.length, Math.floor((s.detect / s.hours) * STAGES.length));
        const stop = Math.min(timeStop, blocked.length ? Math.min(...blocked) : STAGES.length);
        return { stop, outcome: stop >= 6 ? 'files encrypted and data stolen' : stop >= 5 ? 'data stolen, files safe' : 'attack contained before damage' };
      },
      cap: (s) => `Result: **{outcome}**. Click a stage to read what happens there.`,
      draw: (f, s) => Stages(STAGES.map((x, i) => ({ s: x, cls: i < s.stop ? 'acc' : i === s.stop ? 'blu' : 'off', tog: DEF.find(([, j]) => j === i)?.[0] })), { bw: 96, perRow: 3 }),
    });
    ch('Timelines, bytes, tables and charts', { detail: true });
    st({
      text: 'A [[modbus]] write to register 3 changes the pump setpoint; click a field to see its job.',
      state: { field: 4 },
      calc: (s) => ({ name: ['transaction id', 'protocol id', 'length', 'unit id', 'function code', 'register', 'value'][s.field] }),
      cap: 'Selected: **{name}**.',
      draw: (f, s) => Bytes([
        { b: '00 01', label: 'transaction', set: ['field', 0] }, { b: '00 00', label: 'protocol', set: ['field', 1] }, { b: '00 06', label: 'length', set: ['field', 2] },
        { b: '01', label: 'unit', set: ['field', 3] }, { b: '06', label: 'function', sub: 'write 1 register', set: ['field', 4] },
        { b: '00 03', label: 'register', set: ['field', 5] }, { b: '00 64', label: 'value', sub: '100', set: ['field', 6] },
      ], { on: s.field }),
    });
    st({
      text: 'Events can be shown as a timeline; drag {upto} to reveal them in order.',
      state: { upto: 2 },
      controls: [{ k: 'upto', type: 'range', min: 0, max: 3, step: 1, label: 'Events shown' }],
      draw: (f, s) => Timeline([
        { t: 'Dec 2', s: 'Unemployment portals hit in several states', sub: 'Example sub-line, wrapped when long enough to need wrapping across the width.' },
        { t: 'Dec 8', s: 'Patch released' },
        { t: 'Dec 9', s: 'Exploitation within hours', cls: 'acc' },
        { t: 'Dec 14', s: 'A California court disrupted' },
      ], { upto: s.upto, on: s.upto }),
    });
    st({
      text: 'Tables, bars, scales and splits come from the kit.',
      state: { which: 'bars' },
      controls: [{ k: 'which', type: 'choice', label: 'Show', options: [['bars', 'Bars'], ['table', 'Table'], ['scale', 'Scale'], ['split', 'Split'], ['doc', 'Document'], ['layers', 'Layers'], ['seq', 'Sequence']] }],
      draw: (f, s) => ({
        bars: () => Bars([{ label: 'Ransomware', v: 290, text: '290' }, { label: 'Phishing', v: 120, text: '120', cls: 'acc' }]),
        table: () => Table([['Stage', 'ATT&CK', 'Example'], ['Log in', { s: 'T1078', mono: true }, 'Valid accounts on the VPN, a long cell that wraps'], ['Encrypt', { s: 'T1486', mono: true, cls: 'acc' }, 'Data encrypted for impact']]),
        scale: () => Scale({ min: 0, max: 10, bands: [{ from: 0, to: 4, label: 'Low' }, { from: 4, to: 7, label: 'Medium', cls: 'blu' }, { from: 7, to: 9, label: 'High', cls: 'acc' }, { from: 9, to: 10, label: 'Critical', cls: 'ink' }], marks: [{ v: 9.8, label: 'CVSS 9.8' }], ticks: [0, 4, 7, 9, 10] }),
        split: () => Split([{ label: 'Exploited vulnerability', v: 32 }, { label: 'Stolen credentials', v: 29 }, { label: 'Phishing', v: 23 }, { label: 'Other', v: 16 }]),
        doc: () => Doc('Advisory CAL-CSIC-EXAMPLE', [{ s: 'BLUF: patch IIS now and rotate machine keys.', b: true }, '', 'Body line one.', { s: 'Highlighted line.', cls: 'acc' }], { icon: 'doc', tag: 'TLP:AMBER', tagCls: 'acc' }),
        layers: () => Layers([{ label: 'Level 4: business', items: [['laptop', 'email'], ['server', 'billing']] }, { label: 'Level 3: operations', items: [['server', 'historian']] }, { label: 'Level 2: supervisory', items: [['hmi', 'HMI']] }, { label: 'Level 1: control', items: [['plc', 'PLC']] }], { cuts: [{ at: 0, label: 'firewall' }], on: 3 }),
        seq: () => Seq([['Browser', null, 'laptop'], ['Server', null, 'server']], [{ a: 0, b: 1, label: 'ClientHello' }, { a: 1, b: 0, label: 'ServerHello', ret: true }, { a: 0, b: 0, self: 'derive keys' }], 2),
      }[s.which]()),
    });
    st({
      text: 'An HTML view can filter log lines as the reader types.',
      state: { q: 'mfa=none' },
      controls: [{ k: 'q', type: 'text', label: 'Search', placeholder: 'type a word' }],
      calc: (s) => ({ hits: LOG.filter((l) => l.includes(s.q)).length }),
      cap: '{hits} matching lines.',
      view: (f, s) => `<pre class="mono" style="margin:0;font-size:13px;white-space:pre-wrap">${LOG.filter((l) => l.includes(s.q)).map(esc).join('\n') || 'no match'}</pre>`,
    });
    q({ q: 'Which control would have stopped this intrusion at the first stage?', choices: ['Immutable backups', 'MFA on the VPN', 'An egress alert'], a: 1, why: 'The attacker had only a password; [[mfa]] blocks a login that has a password but not the second factor.', hints: ['Backups help recovery, after the damage.', '', 'That alert fires at stage 5.'] });
    q({ q: 'Why does restoring from backup not end a double-extortion attack?', a: 'The data was copied out before encryption, so the attacker can still publish it.' });
  },
});
const LOG = ['02:04:51 asa01 auth user=jlee src=203.0.113.77 result=success mfa=none', '02:05:10 asa01 session user=jlee assigned=10.20.250.14', '02:31:02 dc01 4624 logon type=3 user=jlee', '08:01:13 asa01 auth user=akim src=198.51.100.20 result=success mfa=push'];
