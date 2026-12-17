// Why quantum computers break public-key cryptography
// ---- lesson-local helpers ----------------------------------------------------------------
const sup = (v) => String(v).replace(/[0-9.-]/g, (c) => ({ '.': '·', '-': '⁻' }[c] || '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])); // Unicode superscripts for SVG text
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const modpow = (b, e, m) => { let r = 1; b %= m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e = Math.floor(e / 2); } return r; };
const order = (a, N) => { let r = 1; while (modpow(a, r, N) !== 1) r++; return r; };
// what Shor's classical post-processing does with base a: {kind: 'lucky' | 'ok' | 'odd' | 'minus1', r, y, f1, f2}
function shorTry(N, a) {
  const g = gcd(a, N);
  if (g > 1) return { kind: 'lucky', g };
  const r = order(a, N), y = modpow(a, Math.floor(r / 2), N);
  if (r % 2 === 1) return { kind: 'odd', r, y };
  if (y === N - 1) return { kind: 'minus1', r, y };
  return { kind: 'ok', r, y, f1: gcd(y - 1, N), f2: gcd(y + 1, N) };
}
// exact port of Python's Fraction(n, d).limit_denominator(max): returns [p, q]
function limitDen(n0, d0, max) {
  const g = gcd(n0, d0), num = n0 / g, den = d0 / g;
  if (den <= max) return [num, den];
  let p0 = 0, q0 = 1, p1 = 1, q1 = 0, n = num, d = den;
  for (;;) { const a = Math.floor(n / d), q2 = q0 + a * q1; if (q2 > max) break; [p0, q0, p1, q1] = [p1, q1, p0 + a * p1, q2]; [n, d] = [d, n - a * d]; }
  const k = Math.floor((max - q0) / q1), bp = p0 + k * p1, bq = q0 + k * q1;
  return Math.abs(p1 * den - num * q1) * bq <= Math.abs(bp * den - num * bq) * q1 ? [p1, q1] : [bp, bq];
}
// probability of measuring k after the quantum Fourier transform, for f(x) = a^x mod N on Q = 2^q inputs
function qftProbs(Q, r) {
  const P = new Array(Q).fill(0), m1 = Math.floor(Q / r), c2 = Q - m1 * r; // c2 classes have m1 + 1 terms, r - c2 have m1
  const S = (m, th) => { const s = Math.sin(Math.PI * th); return Math.abs(s) < 1e-12 ? m * m : (Math.sin(Math.PI * m * th) / s) ** 2; };
  for (let k = 0; k < Q; k++) { const th = (r * k) / Q; P[k] = ((r - c2) * S(m1, th) + c2 * S(m1 + 1, th)) / (Q * Q); }
  return P;
}
// a row of cells; o.cls(i), o.set(i) -> [key, value] makes a cell clickable, o.top(i) small label above
const Row = (items, o = {}) => {
  const cw = o.cw || 18, size = o.size || 12, th = o.top ? 14 : 0;
  return Raw(items.length * cw, 22 + th, (x, y) => items.map((t, i) => {
    const c = o.cls ? o.cls(i) : '', st = o.set ? o.set(i) : null, solid = /\bsolid\b/.test(c), cc = c.replace('solid', '').trim();
    const a = st ? ` class="clk" data-set="${esc(st[0])}" data-v="${esc(JSON.stringify(st[1]))}"` : '';
    return `<g${a}>` + (o.top ? `<text x="${x + i * cw + (cw - 2) / 2}" y="${y + 10}" text-anchor="middle" font-size="11" class="dim">${esc(o.top(i))}</text>` : '') +
      `<rect x="${x + i * cw}" y="${y + th}" width="${cw - 2}" height="21" rx="3" class="cl ${solid ? '' : cc}"${solid ? ` style="fill:var(--${/acc/.test(cc) ? 'acc' : /blu/.test(cc) ? 'blu' : 'ink'})"` : ''}/>` +
      `<text x="${x + i * cw + (cw - 2) / 2}" y="${y + th + 15}" text-anchor="middle" font-size="${size}" class="mono ${solid ? 'invT' : /acc/.test(cc) ? 'accT bold' : /blu/.test(cc) ? 'bluT' : ''}">${esc(t)}</text></g>`;
  }).join(''));
};
// Mosca timeline: migration takes y years, data encrypted just before the switch must stay secret x more years, the break comes at z
const MoscaChart = (x, y, z, o = {}) => {
  const W = 440, L = 106, span = o.span || 50, sx = (W - L - 10) / span, rowH = 30, top = 22, H = top + rowH * 3 + 26;
  const X = (t) => L + Math.min(t, span) * sx, exp = Math.max(0, x + y - z);
  return Raw(W, H, (x0, y0) => {
    let s = '';
    for (let t = 0; t <= span; t += 10) s += `<path d="M${x0 + X(t)} ${y0 + top - 4} V${y0 + top + rowH * 3}" class="rule"/><text x="${x0 + X(t)}" y="${y0 + H - 6}" text-anchor="${t === span ? 'end' : t === 0 ? 'start' : 'middle'}" font-size="11" class="mono dim">${2026 + t}</text>`;
    const bar = (row, a, b, cls, lab) => {
      const yy = y0 + top + row * rowH + 5, w = Math.max(0, X(b) - X(a));
      return `<text x="${x0 + L - 8}" y="${yy + 14}" text-anchor="end" font-size="12" class="${cls === 'acc' ? 'accT bold' : ''}">${esc(lab)}</text>` + (w > 0 ? `<rect x="${x0 + X(a)}" y="${yy}" width="${w}" height="20" rx="3" class="bar ${cls}"/>` : '');
    };
    s += bar(0, 0, y, 'blu', 'y: migrate');
    s += bar(1, y, y + x, '', 'x: keep secret');
    s += bar(2, Math.min(z, x + y), x + y, 'acc', 'exposed');
    const zx = x0 + X(z);
    s += `<path d="M${zx} ${y0 + 12} V${y0 + top + rowH * 3}" class="ln acc" stroke-dasharray="5 4" style="stroke-width:2.2"/><text x="${zx + (z > span * 0.8 ? -4 : 4)}" y="${y0 + 11}" text-anchor="${z > span * 0.8 ? 'end' : 'start'}" font-size="12" class="accT bold">z: break (${2026 + z})</text>`;
    if (exp > 0) s += `<text x="${x0 + X(x + y) + 4}" y="${y0 + top + 2 * rowH + 19}" font-size="12" class="accT bold">${exp} yr</text>`;
    return s;
  });
};
// signed amplitude bars for a small quantum state
const AmpBars = (amps, labels, o = {}) => {
  const bw = o.bw || 46, g = o.gap ?? 14, Hh = 150, mid = 75, sc = 62, W = amps.length * (bw + g) - g;
  return Raw(W, Hh + 18, (x, y) => {
    let s = `<path d="M${x - 4} ${y + mid} H${x + W + 4}" class="rule strong"/>`;
    amps.forEach((a, i) => {
      const h = Math.abs(a) * sc, bx = x + i * (bw + g), cls = o.cls ? o.cls(i) : a < 0 ? 'acc' : 'blu';
      if (h > 0.5) s += `<rect x="${bx}" y="${a >= 0 ? y + mid - h : y + mid}" width="${bw}" height="${h}" rx="2" class="bar ${cls}"/>`;
      if (!o.show || o.show(i)) s += `<text x="${bx + bw / 2}" y="${a >= 0 ? y + mid - h - 5 : y + mid + h + 14}" text-anchor="middle" font-size="12" class="mono halo">${(Math.round(a * 1000) / 1000).toFixed(o.dp ?? 3)}</text>`;
      s += `<text x="${bx + bw / 2}" y="${y + Hh + 14}" text-anchor="middle" font-size="12" class="mono dim">${esc(labels[i])}</text>`;
    });
    return s;
  });
};
// Python's repr of round(v, 3)
const pyR3 = (v) => { const r = Math.round(v * 1000) / 1000; return Number.isInteger(r) ? r.toFixed(1) : String(r); };
const pyR1 = (v) => { const r = Math.round(v * 10) / 10; return Number.isInteger(r) ? r.toFixed(1) : String(r); };
// Grover on 16 items with one marked item (index 5): amplitudes after each iteration
const GROVER = (() => { let a = Array(16).fill(0.25); const out = [a]; for (let it = 0; it < 4; it++) { const b = a.map((v, i) => (i === 5 ? -v : v)), mean = b.reduce((p, v) => p + v, 0) / 16; a = b.map((v) => 2 * mean - v); out.push(a); } return out; })();

LESSON({
  id: 'quantum-threat',
  track: 'pqc',
  title: 'Why quantum computers break public-key cryptography',
  minutes: 35,
  card: 'What Shor\'s and Grover\'s algorithms do to RSA, elliptic curves and AES, why recorded traffic is already at risk, and how close a code-breaking quantum computer is, without the hype.',
  summary: 'Which cryptography a large quantum computer would break and which it would not, why "harvest now, decrypt later" makes key exchange urgent today, Mosca\'s inequality, the 2026 resource estimates, and how December 2026\'s news fits in.',
  keyPoints: [
    'A large, error-corrected quantum computer running [[shor|Shor\'s algorithm]] would break all [[rsa]], Diffie-Hellman and elliptic-curve cryptography at every key size, because it finds the hidden period that these systems rely on[^shor95][^ir8547].',
    '[[grover|Grover\'s algorithm]] only square-roots the cost of a key search, so AES and SHA-256 survive: NIST counts AES-128 as post-quantum Category 1 and AES-256 as Category 5[^ir8547].',
    'Recorded traffic is at risk before such a machine exists ([[hndl]]): by [[mosca]], if data must stay secret x years and migration takes y years, there is a problem today whenever x + y exceeds the z years until a break[^mosca].',
    'Estimates of the machine needed fell in 2026, to under 500,000 superconducting qubits for a 256-bit curve or about 26,000 atoms for P-256[^google26][^caltech26]; published demonstrations reach a few dozen to about 100 logical qubits, and the largest atom array traps about 11,000 atoms[^ibm26][^quant26][^tsinghua26].',
    'Late 2026 brought an advance against some cryptography in use, which Mozilla understands to be classical and Mosca\'s z already allows for as "some other method"[^joint][^mozilla][^mosca], and, on November 30, a quantum lattice attack far too large to threaten ML-KEM or ML-DSA[^cirg][^nistdec].',
  ],
  defs: {
    qubit: ['qubit', 'quantum bit', 'The basic unit of a quantum computer. Its state is a pair of amplitudes for 0 and 1; measuring it gives 0 or 1 with probabilities equal to the squared amplitudes. n qubits carry 2^{n} amplitudes, but a measurement returns only one n-bit answer.'],
    amplitude: ['amplitude', 'quantity', 'A number, possibly negative or complex, attached to each possible outcome of a quantum state. Amplitudes add like waves: equal and opposite ones cancel. The probability of an outcome is the square of its amplitude\'s size.'],
    interference: ['interference', 'quantum effect', 'Amplitudes from different computational paths adding up or cancelling. Quantum algorithms arrange the computation so that paths to wrong answers cancel and paths to the right answer add up.'],
    logical: ['logical qubit', 'quantum computing term', 'A reliable qubit built from many error-prone physical qubits using quantum error correction. Cryptographic attacks are estimated in logical qubits; hardware is built from physical ones, often hundreds per logical qubit.'],
    crqc: ['CRQC', 'quantum computing term', 'A cryptographically relevant quantum computer: one large and reliable enough to run Shor\'s algorithm against real RSA or elliptic-curve keys. None exists as of December 2026.'],
    shor: ['Shor\'s algorithm', 'quantum algorithm', 'Peter Shor\'s 1994 quantum algorithm that factors integers and computes discrete logarithms in polynomial time by finding the period of a function. It breaks RSA, Diffie-Hellman and elliptic-curve cryptography.'],
    grover: ['Grover\'s algorithm', 'quantum algorithm', 'Lov Grover\'s 1996 quantum search algorithm: it finds one marked item among N in about √N steps instead of N. Against a k-bit key it needs about 2^{k/2} steps, run one after another.'],
    period: ['period', 'math term', 'The smallest r > 0 with f(x + r) = f(x) for every x. For f(x) = a^{x} mod N, it is the smallest r with a^{r} mod N = 1. Knowing it usually reveals the factors of N.'],
    qft: ['quantum Fourier transform', 'quantum operation', 'The step in Shor\'s algorithm that turns a repeating pattern into sharp peaks: measuring after it gives a number close to a multiple of Q/r, from which the period r follows.'],
    hndl: ['harvest now, decrypt later', 'attack strategy', 'Recording encrypted traffic today and storing it until a future capability, such as a large quantum computer, can break its key exchange. It makes confidentiality a problem today.'],
    mosca: ['Mosca\'s inequality', 'risk rule', 'Michele Mosca\'s rule of thumb from 2015: if x (how long data must stay secret) plus y (how long migration takes) is greater than z (how long until today\'s public-key cryptography is broken), there is a problem today.'],
    rsa: ['RSA', 'public-key algorithm', 'The public-key system whose security rests on the difficulty of factoring n = p × q. Used for signatures, certificates and older key transport.'],
    ecc: ['elliptic-curve cryptography', 'kind of public-key cryptography', 'Public-key cryptography built on points of an elliptic curve; security rests on the elliptic-curve discrete logarithm. P-256, P-384 and X25519 are examples.'],
    dlog: ['discrete logarithm', 'math problem', 'Given g, p and A = g^{x} mod p, find x. Diffie-Hellman and elliptic-curve cryptography rely on it being hard; Shor\'s algorithm solves it as a period-finding problem.'],
    aes: ['AES', 'block cipher', 'The Advanced Encryption Standard, the symmetric cipher used almost everywhere, with 128-, 192- or 256-bit keys.'],
    mlkem: ['ML-KEM', 'post-quantum algorithm', 'The NIST post-quantum key-establishment standard (FIPS 203), based on module lattices. ML-KEM-512, -768 and -1024 use 2, 3 and 4 module components over a ring of degree 256.'],
    mldsa: ['ML-DSA', 'post-quantum algorithm', 'The NIST post-quantum signature standard (FIPS 204), based on module lattices like ML-KEM.'],
    lattice: ['lattice cryptography', 'kind of post-quantum cryptography', 'Cryptography whose security rests on hard problems about high-dimensional grids of points (lattices), such as Learning With Errors. ML-KEM and ML-DSA use structured "module" lattices.'],
    nsa: ['NSA', 'US federal agency', 'The National Security Agency. It sets cryptography rules for national security systems and publishes cybersecurity advisories.'],
    category: ['security category', 'NIST rating', 'NIST\'s post-quantum strength levels. Category 1 means at least as hard to break as a key search on AES-128; Category 3 matches AES-192; Category 5 matches AES-256.'],
    gri: ['Global Risk Institute', 'research organization', 'A Toronto-based institute that, with evolutionQ, publishes a yearly survey of quantum-computing experts on when a code-breaking quantum computer might exist.'],
    toffoli: ['Toffoli gate', 'quantum operation', 'A three-qubit gate (controlled-controlled-NOT). Resource estimates count Toffoli gates because they are the expensive operations on an error-corrected quantum computer.'],
  },
  sources: {
    shor95: { t: 'Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer', by: 'Peter W. Shor (arXiv quant-ph/9508027; SIAM Journal on Computing, 1997)', d: '1995-08', u: 'https://arxiv.org/abs/quant-ph/9508027' },
    grover96: { t: 'A fast quantum mechanical algorithm for database search', by: 'Lov K. Grover (arXiv quant-ph/9605043)', d: '1996-05', u: 'https://arxiv.org/abs/quant-ph/9605043' },
    zalka: { t: 'Grover\'s quantum searching algorithm is optimal', by: 'Christof Zalka (arXiv quant-ph/9711070; Physical Review A, 1999)', d: '1997-11', u: 'https://arxiv.org/abs/quant-ph/9711070' },
    mosca: { t: 'Cybersecurity in an era with quantum computers: will we be ready?', by: 'Michele Mosca, IACR ePrint 2015/1075', d: '2015-11', u: 'https://eprint.iacr.org/2015/1075' },
    gri: { t: 'Quantum Threat Timeline Report 2025', by: 'Michele Mosca and Marco Piani, Global Risk Institute and evolutionQ', d: '2026-03-09', u: 'https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/' },
    google26: { t: 'Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities: Resource Estimates and Mitigations (arXiv 2603.28846)', by: 'Babbush, Zalcman, Gidney et al., Google Quantum AI', d: '2026-03-30', u: 'https://arxiv.org/abs/2603.28846' },
    caltech26: { t: 'Shor\'s algorithm is possible with as few as 10,000 reconfigurable atomic qubits (arXiv 2603.28627)', by: 'Cain, Xu, King, …, Endres, Preskill, Huang, Bluvstein (Caltech and Oratomic)', d: '2026-03-30', u: 'https://arxiv.org/abs/2603.28627' },
    quant26: { t: 'Computing with many encoded logical qubits beyond break-even (arXiv 2602.22211)', by: 'Quantinuum', d: '2026-02-25', u: 'https://arxiv.org/abs/2602.22211' },
    tsinghua26: { t: 'Trapping 11,000 Atoms in a Tweezer Array Generated by a Single Metasurface (arXiv 2606.02715)', by: 'Yuqing Wang, Hui Zhai and colleagues', d: '2026-06-01', u: 'https://arxiv.org/abs/2606.02715' },
    gidney25: { t: 'How to factor 2048 bit RSA integers with less than a million noisy qubits (arXiv 2505.15917)', by: 'Craig Gidney, Google Quantum AI', d: '2025-05-21', u: 'https://arxiv.org/abs/2505.15917' },
    ge19: { t: 'How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits (arXiv 1905.09749)', by: 'Craig Gidney and Martin Ekerå', d: '2019-05', u: 'https://arxiv.org/abs/1905.09749' },
    ibm26: { t: 'IBM and the University of Chicago demonstrate quantum advantage, establishing trusted quantum computation on logical circuits', by: 'IBM Newsroom', d: '2026-07-30', u: 'https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits' },
    ir8547: { t: 'NIST IR 8547: Transition to Post-Quantum Cryptography Standards', by: 'NIST', d: '2026-10', u: 'https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf' },
    sp80057: { t: 'SP 800-57 Part 1 Rev. 5: Recommendation for Key Management, Table 2', by: 'NIST', d: '2020-05', u: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf' },
    fips203: { t: 'FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard', by: 'NIST', d: '2024-08', u: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf' },
    nsapr: { t: 'NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect Nation', by: 'NSA Press Release', d: '2026-12-02', u: 'https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/' },
    joint: { t: 'Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities', by: 'Office of the National Cyber Director, NSA and CISA', d: '2026-12-02', u: 'https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities' },
    nsacsa: { t: 'Cybersecurity Advisory: Immediate Actions to Push Toward Post-Quantum (PP-26-4956)', by: 'NSA', d: '2026-12', u: 'https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF' },
    mozilla: { t: 'Accelerating our post-quantum transition', by: 'Mozilla', d: '2026-12-03', u: 'https://blog.mozilla.org/en/mozilla/post-quantum-transition/' },
    ccadb: { t: 'Chrome will soon block certificate chains that include P-256 CA keys', by: 'Chrome Root Program, CCADB public list', d: '2026-12-03', u: 'https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o' },
    cirg: { t: 'Initial Assessment of Anthropic\'s Findings on Lattice Cryptography', by: 'Cryptography Incident Review Group', d: '2026-11-30', u: 'https://cirg.org/statements/1/' },
    anthlat: { t: 'Lattice papers (Galactic quasi-polynomial quantum algorithms for integral and module lattices, and three others)', by: 'Anthropic, formal-math repository', d: '2026-11-30', u: 'https://github.com/anthropics/formal-math/tree/main/lattices' },
    nistdec: { t: 'NIST Statement on Implications of Recent Research on Cryptographic Security', by: 'NIST', d: '2026-12-03', u: 'https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security' },
    cfleap: { t: 'Project Quantum Leap: Cloudflare will be fully post-quantum in 2027', by: 'Cloudflare', d: '2026-12-03', u: 'https://blog.cloudflare.com/project-quantum-leap' },
    google29: { t: 'Our cryptography migration timeline', by: 'Google', d: '2026-03-25', u: 'https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------------ chapter 1
    ch('What a large quantum computer breaks, and what it does not');
    const ALG = [
      ['RSA-2048 / RSA-3072', 'pk', 'Factoring: about 2¹¹² / 2¹²⁸ operations', 'Broken by Shor\'s algorithm'],
      ['Diffie-Hellman (finite field)', 'pk', 'Discrete logarithm: 2¹¹² or more', 'Broken by Shor\'s algorithm'],
      ['ECDH, ECDSA: P-256, X25519, P-384', 'pk', 'Elliptic-curve discrete log: 2¹²⁸ and up', 'Broken by Shor\'s algorithm'],
      ['AES-128', 'sym', 'Key search: 2¹²⁸', 'Grover: about 2⁶⁴ sequential steps; NIST Category 1'],
      ['AES-256', 'sym', 'Key search: 2²⁵⁶', 'Grover: about 2¹²⁸ steps; NIST Category 5'],
      ['SHA-256, SHA-384', 'sym', 'Collisions: 2¹²⁸ / 2¹⁹²', 'Modest speedup at most; still approved'],
      ['ML-KEM, ML-DSA', 'pq', 'Lattice problems', 'Designed to resist; no practical quantum attack known'],
    ];
    st({
      text: 'A large, error-corrected quantum computer would break the public-key algorithms almost every system uses today ([[rsa]], Diffie-Hellman and [[ecc]]) but would only weaken symmetric ciphers such as [[aes]] and hashes[^ir8547]. Switch the attacker, then click a row.',
      title: 'Today\'s algorithms against two attackers',
      state: { atk: 'q', row: 2 },
      controls: [{ k: 'atk', type: 'choice', label: 'Attacker', options: [['c', 'Best classical attack'], ['q', 'Large quantum computer']] }],
      calc: (s) => ({ say: ['RSA rests on factoring. Shor\'s algorithm factors in polynomial time, so larger keys do not help.', 'Finite-field Diffie-Hellman rests on the discrete logarithm, which Shor\'s algorithm also solves.', 'Elliptic curves rest on a discrete logarithm too. Their small keys make them the first target: fewer qubits are needed than for RSA[^google26].', 'Grover\'s algorithm turns a 2^{128} key search into about 2^{64} steps that must run one after another[^zalka]; NIST still counts AES-128 as Category 1[^ir8547].', 'AES-256 keeps about 2^{128} against Grover, NIST\'s highest category[^ir8547].', 'Hash functions lose little to quantum attacks; NIST keeps SHA-256 and longer approved[^ir8547].', 'ML-KEM and ML-DSA are built on lattice problems for which no efficient quantum algorithm is known; November 2026\'s lattice papers do not change that in practice[^cirg].'][s.row] }),
      cap: (s) => s.say,
      draw: (f, s) => Table([['Algorithm', s.atk === 'q' ? 'Large quantum computer' : 'Best classical attack'], ...ALG.map((r, i) => {
        const t = s.atk === 'q' ? r[3] : r[2], cls = s.atk === 'q' ? (r[1] === 'pk' ? 'acc' : 'blu') : '';
        return [{ s: r[0], set: ['row', i], b: s.row === i }, { s: t, cls, set: ['row', i] }];
      })], { colW: [200, 250], hi: { [s.row + 1]: 'ghost' } }),
      art: { title: 'NIST IR 8547, section 4.1.3 (excerpt)', lang: 'text', body: 'All NIST-approved symmetric primitives that provide at least 128 bits of classical security are believed to meet the requirements of at least Category 1 security.' },
    });
    st({
      text: 'Factoring N hides a repeating pattern: the powers a^{x} mod N repeat with some [[period]] r, and once r is known the factors of N usually follow with two greatest-common-divisor calculations. [[shor|Shor\'s algorithm]] uses a quantum computer only to find r[^shor95]. Drag {a}.',
      title: 'Powers of a, mod N = 21 (a toy RSA modulus: 3 × 7)',
      state: { a: 2 },
      controls: [{ k: 'a', type: 'range', min: 2, max: 20, step: 1, label: 'Base a' }],
      calc: (s) => { const t = shorTry(21, s.a); return { t, seq: [...Array(16).keys()].map((x) => modpow(s.a, x, 21)) }; },
      cap: (s) => { const t = s.t; return t.kind === 'lucky' ? `a = {a} already shares the factor ${t.g} with 21: no quantum computer needed. Real RSA moduli make this astronomically unlikely.` : t.kind === 'odd' ? `Period r = ${t.r} is odd, so a^{r/2} is not a whole power: pick another a.` : t.kind === 'minus1' ? `Period r = ${t.r}, but a^{${t.r / 2}} mod 21 = 20 = −1, which gives only trivial factors: pick another a.` : `Period r = ${t.r}. Then y = a^{${t.r / 2}} mod 21 = ${t.y}, and gcd(${t.y} − 1, 21) = ${t.f1}, gcd(${t.y} + 1, 21) = ${t.f2}: **21 = ${t.f1} × ${t.f2}**.`; },
      draw: (f, s) => {
        const t = s.t, r = t.r || 0;
        return V([
          T('x', { size: 11, cls: 'dim' }),
          Row(s.seq.map(String), { cw: 26, top: (i) => String(i), cls: (i) => (t.kind === 'lucky' ? '' : s.seq[i] === 1 ? 'acc' : r && i < r ? 'blu' : '') }),
          T(`aˣ mod 21 for a = ${s.a}`, { size: 11.5, cls: 'dim' }),
          t.kind === 'lucky' ? Pill(`gcd(${s.a}, 21) = ${t.g}`, { cls: 'ink' }) : Pill(t.kind === 'ok' ? `period ${r}: factors ${t.f1} × ${t.f2}` : `period ${r}: no factors from this a`, { cls: t.kind === 'ok' ? 'blu' : 'acc' }),
        ], { gap: 6 });
      },
      art: { title: 'Python: the classical shell of Shor\'s algorithm', lang: 'py', body: (s) => { const t = s.t; return `from math import gcd\nN, a = 21, ${s.a}\nif gcd(a, N) > 1:\n    print("lucky: a shares the factor", gcd(a, N))\nelse:\n    r = 1\n    while pow(a, r, N) != 1:  # the quantum computer's job: find the period r\n        r += 1\n    y = pow(a, r // 2, N)\n    if r % 2 == 1 or y == N - 1:\n        print("period", r, "is no use: pick another a")\n    else:\n        print("period", r, "factors", gcd(y - 1, N), gcd(y + 1, N))\n# -> ` + (t.kind === 'lucky' ? `lucky: a shares the factor ${t.g}` : t.kind === 'ok' ? `period ${t.r} factors ${t.f1} ${t.f2}` : `period ${t.r} is no use: pick another a`); }, hl: [6, 7] },
      note: 'The `while` loop takes about r steps, and for a 2,048-bit N the period can have hundreds of digits, so no ordinary computer can run it. A quantum computer finds r with interference instead: see the detail chapter on Shor\'s algorithm.',
    });
    const RSAS = [[2048, 112], [3072, 128], [7680, 192], [15360, 256]];
    st({
      text: 'Bigger RSA keys do not help against a quantum computer: each step up the table multiplies the best classical attack\'s work by 2^{16} or more[^sp80057], while the work for Shor\'s algorithm grows only polynomially, roughly with the cube of the key length[^shor95]. Pick a key size.',
      title: 'RSA key size: classical security against relative cost of Shor\'s algorithm',
      state: { n: 1 },
      controls: [{ k: 'n', type: 'choice', label: 'RSA key', options: RSAS.map((r, i) => [i, r[0].toLocaleString('en-US') + ' bits']) }],
      calc: (s) => { const bits = RSAS[s.n][0]; return { bits, sec: RSAS[s.n][1], rel: pyR1((bits / 2048) ** 3) }; },
      cap: (s) => `RSA-{bits}: about 2^{${s.sec}} classical operations, but only about {rel} times the quantum work of RSA-2048. NIST plans to deprecate RSA at every key size after 2030[^ir8547].`,
      draw: (f, s) => Table([['RSA key (bits)', 'Classical attack', 'Shor, relative to RSA-2048'], ...RSAS.map((r, i) => [{ s: r[0].toLocaleString('en-US'), set: ['n', i] }, `2${sup(r[1])} operations`, `× ${pyR1((r[0] / 2048) ** 3)}`])], { colW: [120, 160, 180], hi: { [s.n + 1]: 'blu' } }),
      art: { title: 'Python: cube-law estimate of Shor\'s work relative to RSA-2048', lang: 'py', body: (s) => `n = ${s.bits}  # RSA key length in bits\nprint(round((n / 2048) ** 3, 1))  # ${s.rel}`, hl: [0] },
    });
    st({
      text: '[[grover|Grover\'s algorithm]] searches N possible keys in about √N steps, so it only halves a key\'s strength in bits[^grover96], and those steps must run one after another[^zalka]. NIST counts AES-128 as post-quantum [[category]] 1 and AES-256 as Category 5[^ir8547]. Pick a key length.',
      title: 'Brute-forcing an AES key: steps on a log scale (bar = log₂ of steps)',
      state: { k: 128 },
      controls: [{ k: 'k', type: 'choice', label: 'AES key', options: [[128, 'AES-128'], [192, 'AES-192'], [256, 'AES-256']] }],
      calc: (s) => ({ half: s.k / 2, g: pyR1(Math.log2((Math.PI / 4) * 2 ** (s.k / 2))), cat: { 128: 1, 192: 3, 256: 5 }[s.k] }),
      cap: (s) => `AES-{k}: a classical search needs up to 2^{${s.k}} tries; Grover needs about 2^{${s.half}} sequential steps. NIST security category {cat}.`,
      draw: (f, s) => Bars([{ label: 'Classical search', v: s.k, text: `2${sup(s.k)}` }, { label: 'Grover (sequential)', v: s.k / 2, text: `≈ 2${sup(s.half)}`, cls: 'blu' }], { max: 256, width: 220 }),
      art: { title: 'Python', lang: 'py', body: (s) => `from math import pi, log2\nk = ${s.k}  # AES key bits\nsteps = pi / 4 * 2 ** (k / 2)  # Grover iterations for one marked key\nprint(round(log2(steps), 1))  # ${s.g}`, hl: [1] },
      note: 'Each Grover step runs the whole cipher as a reversible quantum circuit, and splitting the search across many machines helps far less than for classical search: see the detail chapter on Grover\'s algorithm[^zalka].',
    });
    q({ q: 'An agency wants to "quantum-proof" its VPN by moving from RSA-2048 to RSA-4096 certificates and from AES-128 to AES-256. Which change matters against a large quantum computer?', choices: ['Both equally', 'Only the AES change helps; RSA-4096 falls to Shor\'s algorithm almost as easily as RSA-2048', 'Only the RSA change helps'], a: 1, why: 'Shor\'s algorithm costs grow only polynomially with RSA key length, so RSA-4096 is still broken. AES-256 keeps about 2^{128} against Grover. The real fix for the public-key part is post-quantum key exchange and signatures: see [[@pqc-standards]].', hints: ['How does Shor\'s cost grow with key size?', '', 'RSA-4096 is still RSA.'] });

    // ------------------------------------------------------------------ chapter 2
    ch('Harvest now, decrypt later, and Mosca\'s inequality');
    st({
      text: 'Because a recorded key exchange can be broken later, traffic recorded today is exposed to a future quantum computer ([[hndl]]). NSA said in December 2026 that "adversaries are already collecting encrypted information to decrypt once the capabilities become available"[^nsapr].',
      title: 'Harvest now, decrypt later',
      frames: [
        { cap: '2026: a county laptop and a state server run a TLS handshake with X25519 and exchange encrypted records.' },
        { cap: 'An adversary on the network path copies the handshake and the encrypted data. Nothing breaks; nobody notices.' },
        { cap: 'The recordings sit in storage for years. The data still matters: case files, health records, infrastructure plans.' },
        { cap: 'Year z: a quantum computer runs Shor\'s algorithm on the recorded key shares and recovers the session secret.' },
        { cap: 'With the secret, the adversary derives the AES keys and decrypts every recorded record. A hybrid post-quantum key exchange in 2026 would have prevented this.', ms: 3400 },
      ],
      draw: (f) => Stages([
        { s: 'Handshake (X25519)', sub: '2026' }, { s: 'Recorded on the path', sub: 'copy only' }, { s: 'Stored for years', sub: 'cheap disks' }, { s: 'Shor breaks key share', sub: 'year z' }, { s: 'All records decrypted', sub: 'AES keys derived' },
      ], { on: f, done: true, bw: 110, perRow: 3 }),
      art: { title: 'NIST IR 8547, introduction (excerpt)', lang: 'text', body: 'Encrypted data remains at risk because of the "harvest now, decrypt later" threat in which adversaries collect encrypted data now with the goal of decrypting it once quantum technology matures. Since sensitive data often retains its value for many years, starting the transition to post-quantum cryptography now is critical to preventing these future breaches.' },
    });
    st({
      text: 'Michele Mosca put the timing in one inequality: if data must stay secret for x years and migration takes y years, then "if x + y > z, we have a serious problem today", where z is the time until today\'s public-key cryptography is broken[^mosca]. Drag x = {x}, y = {y} and z = {z}.',
      title: 'Mosca\'s inequality on a timeline (example values)',
      state: { x: 10, y: 7, z: 12 },
      controls: [
        { k: 'x', type: 'range', min: 0, max: 30, step: 1, label: 'x: years the data must stay secret', fmt: (v) => v + ' years' },
        { k: 'y', type: 'range', min: 0, max: 20, step: 1, label: 'y: years to migrate', fmt: (v) => v + ' years' },
        { k: 'z', type: 'range', min: 0, max: 40, step: 1, label: 'z: years until a break', fmt: (v) => v + ' years' },
        { type: 'button', label: 'Sealed court records (example)', set: { x: 25, y: 7 } },
        { type: 'button', label: 'Water SCADA telemetry (example)', set: { x: 1, y: 10 } },
        { type: 'button', label: 'z = 10: survey says 28–49%', set: { z: 10 } },
        { type: 'button', label: 'z = 15: survey says 51–70%', set: { z: 15 } },
      ],
      calc: (s) => ({ exp: Math.max(0, s.x + s.y - s.z), sum: s.x + s.y }),
      cap: (s) => (s.exp > 0 ? 'x + y = {sum} years, more than z = {z}: data encrypted near the end of the migration is still secret when the break comes. **{exp} years of exposure: a problem today.**' : 'x + y = {sum} years, no more than z = {z}: the data has lost its value before the break. Safe, if the estimate of z holds.'),
      draw: (f, s) => MoscaChart(s.x, s.y, s.z),
      art: { title: 'Python', lang: 'py', body: (s) => `x = ${s.x}  # years the data must stay secret (shelf life)\ny = ${s.y}  # years to migrate to post-quantum cryptography\nz = ${s.z}  # years until a quantum computer, or another method, breaks today's public-key crypto\nprint("exposed years:", max(0, x + y - z))  # exposed years: ${s.exp}`, hl: [0, 1, 2] },
      note: 'The z buttons use the expert survey in chapter 4, which puts the chance of a code-breaking quantum computer at 28–49% within 10 years and 51–70% within 15[^gri]. NIST notes that past cryptographic transitions took 10 to 20 years, which is y[^ir8547].',
    });
    const ASSET = [
      ['TLS session to a benefits portal', 'Recorded today, read after the break', 'Now: hybrid key exchange (HNDL)'],
      ['Website certificate (90 days)', 'Fake certificates after the break', 'Before the break: post-quantum certificates'],
      ['Firmware signing key trusted by pump-station controllers for 15 years', 'Signed malicious firmware after the break', 'Soon: devices bought now must accept post-quantum signatures'],
      ['Encrypted backup tapes kept 10 years', 'Read after the break, if their keys were exchanged with RSA or ECC', 'Now: re-wrap keys with post-quantum or symmetric-only methods'],
    ];
    st({
      text: 'Key exchange is upgraded first because recorded traffic is already exposed; a future break of a signature only matters once the break happens, but long-lived trust anchors such as firmware signing keys must be replaced well before then[^ir8547].',
      title: 'What a future break does to each asset (examples)',
      state: { as: 0 },
      controls: [{ k: 'as', type: 'choice', label: 'Asset', options: [[0, 'TLS session'], [1, 'Web certificate'], [2, 'Firmware signing key'], [3, 'Backup tapes']] }],
      draw: (f, s) => Table([['Asset', 'What the break enables', 'When to act'], ...ASSET.map((r, i) => [{ s: r[0], set: ['as', i] }, r[1], { s: r[2], cls: i === s.as ? (/^Now/.test(r[2]) ? 'acc' : 'blu') : '' }])], { colW: [140, 140, 170], hi: { [s.as + 1]: 'ghost' } }),
      cap: (s) => ['Confidentiality: anything recorded before the switch to a hybrid key exchange stays exposed, so this is the urgent one.', 'Authentication: a 90-day certificate only has to resist attacks during its life, so it can switch later, once post-quantum certificates exist.', 'Authentication with a long life: a controller that trusts one signing key for 15 years needs a post-quantum or updatable trust anchor before the break, so procurement matters now.', 'Confidentiality again: stored data protected by RSA or elliptic-curve key exchange is a harvest-now target sitting on your own shelf.'][s.as],
    });
    const DL = [
      { t: 'Mar 15, 2027', s: 'Chrome blocks P-256 CA keys in web certificate chains', src: '[^ccadb]' },
      { t: '2027', s: 'Cloudflare plans to be fully post-quantum', src: '[^cfleap]' },
      { t: '2029', s: 'Google\'s target to finish its own migration', src: '[^google29]' },
      { t: 'Dec 31, 2030', s: 'Federal high-value systems: post-quantum key establishment', src: '[^ir8547]' },
      { t: 'Dec 31, 2031', s: 'Federal high-value systems: post-quantum signatures', src: '[^ir8547]' },
      { t: 'After 2030', s: 'NIST: RSA and elliptic curves deprecated', src: '[^ir8547]' },
      { t: 'After 2035', s: 'NIST: RSA and elliptic curves disallowed', src: '[^ir8547]' },
    ];
    st({
      text: 'The deadlines are close: the federal government\'s most sensitive systems must use post-quantum key establishment by December 31, 2030 and post-quantum signatures by December 31, 2031[^ir8547], and NIST said on December 3, 2026 that it will soon publish "a revised and more aggressive deprecation timeline"[^nistdec].',
      title: 'Announced deadlines and targets, as of December 2026',
      frames: DL.map((d) => ({ cap: `${d.t}: ${d.s}${d.src}.`, ms: 2400 })),
      draw: (f) => Timeline(DL.map((d) => ({ t: d.t, s: d.s })), { on: f, upto: f, width: 420 }),
      note: 'Federal dates come from Executive Order 14412 and OMB memo M-26-15 as summarized in NIST IR 8547; they bind federal agencies, not California state or local governments, but they set the pace for vendors[^ir8547].',
    });
    q({ q: 'Alder County\'s child welfare case files must stay confidential for 25 years. Moving the county\'s systems to post-quantum key exchange will take an estimated 8 years. Experts give a code-breaking quantum computer better-than-even odds (51–70%) within 15 years. What does Mosca\'s inequality say?', choices: ['No problem until the quantum computer exists', 'x + y = 33 years exceeds z ≈ 15, so files sent over today\'s connections are already at risk from recording', 'Only signatures are at risk'], a: 1, why: 'x + y = 25 + 8 = 33 > 15. Anything recorded now, or before the migration finishes, would still need to be secret when a break is plausible. Start with key exchange on the connections that carry these files.', hints: ['Harvest now, decrypt later means the risk begins at recording time.', '', 'Confidentiality is what HNDL threatens.'] });

    // ------------------------------------------------------------------ chapter 3
    ch('Late 2026: an AI-disclosed advance, the quantum threat and a lattice attack');
    const EV = {
      ai: { name: 'Advance disclosed by AI companies', runs: 'Ordinary computers, as Mozilla understands it', hits: 'Not named. NSA asks operators to find elliptic curves other than P-384 and P-521, DSA, EdDSA and old Diffie-Hellman groups[^nsacsa]', status: 'Agencies: "do not present an immediate and widespread threat"[^joint]. Mozilla assumes such a capability would be an "immediate but narrow threat" to high-value targets[^mozilla]', act: 'Chrome blocks P-256 CA keys from March 15, 2027; move to P-384 or RSA-3072 as a stopgap, and to post-quantum[^ccadb]' },
      q: { name: 'Shor\'s algorithm on a future quantum computer', runs: 'A large error-corrected quantum computer; none exists yet', hits: 'All RSA, Diffie-Hellman and elliptic-curve cryptography, at every key size', status: 'Estimates fell to under 500,000 physical qubits for a 256-bit curve[^google26]; experts give 28–49% within 10 years[^gri]', act: 'Hybrid post-quantum key exchange now; post-quantum signatures next' },
      lat: { name: 'Anthropic\'s lattice papers, November 30', runs: 'A quantum computer far beyond any plan', hits: 'Structured (module) lattices, the basis of ML-KEM and ML-DSA, in the asymptotic sense', status: '"The scale of the new attack is galactic": more than 2^{1000} quantum operations for the smallest standard sets[^cirg]. NIST "remains confident" in its standards[^nistdec]', act: 'Keep migrating; prefer the highest security level, hybrids and crypto agility[^cirg]' },
    };
    st({
      text: 'Three things shape late 2026: AI companies disclosed an advance that Mozilla understands to be classical[^joint][^mozilla]; quantum estimates fell earlier in the year[^google26]; and on November 30 Anthropic published a quantum attack on lattices that is far too expensive to run[^cirg]. Only the first two call for action now.',
      title: 'Three pieces of news, side by side',
      state: { ev: 'ai' },
      controls: [{ k: 'ev', type: 'choice', label: 'News', options: [['ai', 'Disclosed advance'], ['q', 'Quantum threat'], ['lat', 'Lattice papers']] }],
      calc: (s) => ({ e: EV[s.ev] }),
      cap: (s) => `**Status:** ${s.e.status}.`,
      draw: (f, s) => Doc(s.e.name, [{ s: 'Runs on', b: true }, s.e.runs, { s: 'Affects', b: true }, s.e.hits.replace(/\[\^\w+\]/g, ''), { s: 'What to do', b: true }, { s: s.e.act.replace(/\[\^\w+\]/g, ''), cls: s.ev === 'lat' ? 'blu' : 'acc' }], { width: 380, icon: s.ev === 'ai' ? 'robot' : s.ev === 'q' ? 'atom' : 'doc' }),
      art: { title: 'Mozilla, December 3, 2026 (excerpt)', lang: 'text', body: 'we understand there has been a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem' },
      note: 'Which algorithm the disclosed advance affects has not been published; this course does not guess. The agencies, Chrome and Mozilla responded by moving away from 256-bit elliptic curves[^nsacsa][^ccadb][^mozilla].',
    });
    st({
      text: 'Mosca defined z as the time until "a quantum computer, or some other method, breaks the currently deployed public-key cryptography tools"[^mosca], so a classical advance shrinks z without any quantum hardware. Toggle the advance for a system that relies on an affected algorithm.',
      title: 'Same data, same migration plan; z depends on the attack (example values)',
      state: { adv: true },
      controls: [{ k: 'adv', type: 'toggle', label: 'Classical advance hits this system\'s algorithm' }],
      calc: (s) => { const z = s.adv ? 1 : 12; return { z, exp: Math.max(0, 10 + 7 - z) }; },
      cap: (s) => (s.adv ? 'With z = 1 year, x + y − z = **{exp} years exposed**, longer than the 10-year shelf life itself: everything sent before the migration ends can be read while it is still secret. NSA and Chrome acted on December 2 and 3, alongside the joint statement[^nsacsa][^ccadb].' : 'With a quantum-only z of 12 years, exposure is **{exp} years**, still a problem today but a slower one.'),
      draw: (f, s) => MoscaChart(10, 7, s.z),
      art: { title: 'Mosca, IACR ePrint 2015/1075 (excerpt)', lang: 'text', body: 'z: how long will it be before a quantum computer, or some other method, breaks the currently deployed public-key cryptography tools?\n\nIf x + y > z, we have a serious problem today.' },
    });
    const OPS = [
      { label: 'Grover on AES-128', v: 64, text: '≈ 64' },
      { label: 'Classical, RSA-2048', v: 112, text: '≈ 112' },
      { label: 'Classical, AES-128', v: 128, text: '128' },
      { label: 'Lattice attack, ML-KEM-512', v: 1000, text: '> 1000' },
    ];
    st({
      text: 'The lattice attack is "galactic": even 2^{1000} quantum operations "would be far below its cost" for the smallest ML-KEM and ML-DSA parameter sets, while NIST rates 128-bit security, about 2^{128} classical operations, as acceptable beyond 2030[^cirg][^sp80057]. Click a bar.',
      title: 'Work for each attack, as log₂ of operations (bar length = exponent)',
      state: { op: 3 },
      controls: [{ type: 'button', label: 'Show the lattice attack', set: { op: 3 } }],
      draw: (f, s) => Bars(OPS.map((o, i) => ({ ...o, cls: i === s.op ? (i === 3 ? 'blu' : 'acc') : '', set: ['op', i] })), { width: 160, max: 1000 }),
      cap: (s) => ['Grover\'s 2^{64} steps must run one after another on a fault-tolerant machine: NIST still rates AES-128 as Category 1[^ir8547].', 'NIST rates RSA-2048 at 112 bits of classical security[^sp80057]; Shor\'s algorithm makes the exponent irrelevant.', '2^{128} is the classical baseline that "128-bit security" means[^sp80057].', 'The bar is not drawn to its true length: the true cost is unknown and much larger. The result matters asymptotically: if the standards were scaled up in a certain way, their quantum security would grow much more slowly than believed[^cirg].'][s.op],
      art: { title: 'CIRG statement, footnote 2 (excerpt)', lang: 'text', body: 'To give a sense of scale, even (say) 2^1000 quantum operations would be far below its cost for the smallest parameter sets (ML-KEM-512 and ML-DSA-44), even under assumptions favorable to the attacker.' },
    });
    st({
      text: 'The new attack\'s speed-up applies to lattices whose ring degree n grows, but [[mlkem]] fixes n = 256 and raises security by increasing the module rank k instead[^cirg][^fips203]. NIST "remains confident in the security of our post-quantum cryptography standards"[^nistdec].',
      title: 'ML-KEM parameter sets (FIPS 203)',
      state: { ps: 1 },
      controls: [{ k: 'ps', type: 'choice', label: 'Parameter set', options: [[0, 'ML-KEM-512'], [1, 'ML-KEM-768'], [2, 'ML-KEM-1024']] }],
      calc: (s) => ({ kk: [2, 3, 4][s.ps], ek: [800, 1184, 1568][s.ps], cat: [1, 3, 5][s.ps] }),
      cap: 'Rank k = {kk}, ring degree n = 256, encapsulation key {ek} bytes, NIST Category {cat}. The CIRG reviewers recommend choosing the highest level each application can support[^cirg].',
      draw: (f, s) => Table([['Parameter set', 'Rank k', 'Ring degree n', 'Public key', 'Category'], ...[['ML-KEM-512', 2, 800, 1], ['ML-KEM-768', 3, 1184, 3], ['ML-KEM-1024', 4, 1568, 5]].map((r, i) => [{ s: r[0], set: ['ps', i] }, String(r[1]), '256', `${r[2].toLocaleString('en-US')} B`, String(r[3])])], { colW: [110, 70, 100, 90, 80], hi: { [s.ps + 1]: 'blu' } }),
      art: { title: 'Python: public key size from the parameters', lang: 'py', body: (s) => `k = ${s.kk}  # module rank of ML-KEM-${[512, 768, 1024][s.ps]}\nn = 256  # ring degree, the same for every parameter set\n# k polynomials of 256 twelve-bit numbers, plus a 32-byte seed:\nprint(k * n * 12 // 8 + 32)  # ${s.ek}`, hl: [0] },
      note: 'Anthropic published the papers with a Lean 4 formalization of their main theorems and states that the algorithms are "not practical for the parameter sets of ML-KEM and ML-DSA"[^anthlat]. The reviewers expect the attack to be improved and recommend hybrids and crypto agility[^cirg].',
    });
    q({ q: 'A vendor tells Alder Unified School District to hold off on ML-KEM "because AI just broke lattice cryptography". What is the accurate reply?', choices: ['Correct: wait for a replacement standard', 'The lattice result is a quantum attack needing more than 2^{1000} operations against the smallest ML-KEM set; NIST and the reviewers say keep migrating, while RSA and elliptic curves fall to far cheaper attacks', 'Lattices were broken classically in December 2026'], a: 1, why: 'The reviewers call the attack "galactic" and recommend continuing the transition, because delaying "would prolong reliance on existing systems that can be broken with far fewer quantum resources than this new attack requires"[^cirg]. Hybrids keep a classical algorithm in the mix as insurance.', hints: ['Look at the size of the attack.', '', 'The December classical advance concerned public-key cryptography in current use, not lattices.'] });

    // ------------------------------------------------------------------ chapter 4
    ch('How close is a code-breaking quantum computer?');
    const EST = [
      { t: '2019', label: 'RSA-2048', v: 20e6, text: '20 million' },
      { t: '2025', label: 'RSA-2048', v: 1e6, text: '< 1 million' },
      { t: '2026', label: 'secp256k1 (Google)', v: 5e5, text: '< 500,000' },
      { t: '2026', label: 'P-256 (atoms)', v: 26000, text: '26,000' },
      { t: '2026', label: 'smallest (atoms)', v: 10000, text: '10,000' },
    ];
    st({
      text: 'Estimates of the hardware needed have fallen fast: for RSA-2048, from 20 million physical qubits in 2019[^ge19] to under a million in 2025[^gidney25]; in March 2026, under 500,000 superconducting qubits for Bitcoin\'s 256-bit curve[^google26] or 26,000 neutral atoms running a few days for P-256[^caltech26].',
      title: 'Physical qubits needed, log scale (bar = log₁₀ of qubits)',
      frames: [
        { cap: '2019, Gidney and Ekerå: RSA-2048 in 8 hours with 20 million noisy qubits[^ge19].', ms: 2600 },
        { cap: '2025, Gidney: RSA-2048 in under a week with fewer than a million noisy qubits[^gidney25].', ms: 2600 },
        { cap: 'March 2026, Google: the 256-bit curve secp256k1, used by Bitcoin, in minutes with fewer than half a million superconducting qubits at a 10^{-3} error rate[^google26].', ms: 3000 },
        { cap: 'March 2026, Caltech and Oratomic: P-256 in a few days on 26,000 neutral atoms; RSA-2048 takes 10 to 100 times longer[^caltech26].', ms: 3000 },
        { cap: 'The same paper\'s smallest design needs as few as 10,000 atoms, trading qubits for running time[^caltech26]. In June 2026 a team reported trapping about 11,000 atoms in one array[^tsinghua26].', ms: 3400 },
      ],
      draw: (f) => Bars(EST.map((e, i) => ({ label: `${e.t} ${e.label}`, v: i <= f ? Math.log10(e.v) : 0, text: i <= f ? e.text : '', cls: i === f ? 'acc' : '' })), { width: 180, max: 7.5 }),
    });
    const HW = {
      sc: { need: 'about 1,200–1,450 logical qubits; under 500,000 physical', needL: 1200, have: 70, haveText: '70 logical qubits, one of the largest demonstrations (IBM and University of Chicago, July 2026)', unit: 'logical qubits', src: '[^google26][^ibm26]' },
      atom: { need: '10,000–26,000 atoms', needL: 26000, have: 11000, haveText: 'about 11,000 atoms trapped in one array (June 2026)', unit: 'atoms', src: '[^caltech26][^tsinghua26]' },
    };
    st({
      text: 'Today\'s machines are still far short: IBM and the University of Chicago ran circuits on 70 [[logical|logical qubits]] in July 2026, one of the largest runs so far[^ibm26], against about 1,200 needed for a 256-bit curve[^google26]; the largest atom array holds about 11,000 atoms[^tsinghua26] against 26,000 needed[^caltech26].',
      title: 'Needed against demonstrated',
      state: { hw: 'sc' },
      controls: [{ k: 'hw', type: 'choice', label: 'Platform', options: [['sc', 'Superconducting (logical qubits)'], ['atom', 'Neutral atoms (physical)']] }],
      calc: (s) => { const h = HW[s.hw]; return { h, pct: Math.round((h.have / h.needL) * 100) }; },
      cap: (s) => `Demonstrated: ${s.h.haveText}. Needed: ${s.h.need}${s.h.src}. That is about {pct}% of the way in raw count, before running tens of millions of reliable Toffoli gates.`,
      draw: (f, s) => V([
        Bars([{ label: 'Needed', v: s.h.needL, text: s.h.needL.toLocaleString('en-US'), cls: 'acc' }, { label: 'Demonstrated', v: s.h.have, text: s.h.have.toLocaleString('en-US'), cls: 'blu' }], { width: 260, title: s.h.unit }),
      ]),
      note: 'Companies define "logical qubit" differently: Quantinuum reported benchmarks on 48 to 94 logical qubits, partly with codes that only detect errors and runs that failed the check thrown away[^quant26]. A few dozen logical qubits is not a machine that runs millions of [[toffoli|Toffoli gates]] reliably; treat counts as rough distance markers.',
    });
    const GOO = [['A', 1200, 90], ['B', 1450, 70]];
    st({
      text: 'Google published the cost of its elliptic-curve circuits but not the circuits, and used a zero-knowledge proof so others can check the claim without learning the attack[^google26]. Pick a circuit.',
      title: 'Google\'s two circuits for discrete logs on secp256k1, a 256-bit curve (March 2026)',
      state: { c: 0 },
      controls: [{ k: 'c', type: 'choice', label: 'Circuit', options: [[0, 'Fewer qubits'], [1, 'Fewer gates']] }],
      calc: (s) => ({ lq: GOO[s.c][1].toLocaleString('en-US'), tg: GOO[s.c][2] }),
      cap: 'This circuit uses {lq} logical qubits and at most {tg} million Toffoli gates. On superconducting hardware with a 10^{-3} physical error rate, either runs "in minutes using fewer than half a million physical qubits"[^google26].',
      draw: (f, s) => Table([['Circuit', 'Logical qubits', 'Toffoli gates'], ...GOO.map((g, i) => [{ s: `Circuit ${g[0]}`, set: ['c', i] }, `≤ ${g[1].toLocaleString('en-US')}`, `≤ ${g[2]} million`])], { colW: [120, 140, 140], hi: { [s.c + 1]: 'blu' } }),
      art: { title: 'Google Quantum AI, arXiv 2603.28846, abstract (excerpt)', lang: 'text', body: 'We demonstrate that Shor\'s algorithm for this problem can execute with either ≤1200 logical qubits and ≤90 million Toffoli gates or ≤1450 logical qubits and ≤70 million Toffoli gates. In the interest of responsible disclosure, we use a zero-knowledge proof to validate these results without disclosing attack vectors.' },
    });
    const GRI = { 10: [28, 49], 15: [51, 70] };
    st({
      text: 'Experts disagree on when: in the [[gri]]\'s survey of 26 experts, published in March 2026, a code-breaking quantum computer is "quite possible (28-49%) within the next 10 years, and likely (51-70%) in the next 15"[^gri]. Pick a horizon.',
      title: 'Expert estimates of the chance of a code-breaking quantum computer',
      state: { hz: 10 },
      controls: [{ k: 'hz', type: 'choice', label: 'Within', options: [[10, '10 years of the survey'], [15, '15 years of the survey']] }],
      calc: (s) => ({ lo: GRI[s.hz][0], hi: GRI[s.hz][1] }),
      cap: 'Within {hz} years: {lo}–{hi}% in the survey\'s summary. In 2015 Mosca himself put "a 1/7 chance of breaking RSA-2048 by 2026"[^mosca], which did not happen; forecasts are uncertain in both directions.',
      draw: (f, s) => Scale({ min: 0, max: 100, width: 420, ticks: [0, 25, 50, 75], fmt: (v) => v + '%', bands: [{ from: GRI[10][0], to: GRI[10][1], label: '10 years', cls: s.hz === 10 ? 'acc' : 'off' }, { from: GRI[15][0], to: GRI[15][1], label: '15 years', cls: s.hz === 15 ? 'acc' : 'off' }], marks: [{ v: 100 / 7, label: '1/7 by 2026', cls: 'blu' }, { v: 50, label: '1/2 by 2031', cls: 'blu' }] }),
      note: 'The survey asks about quantum computers only. The advance disclosed in December 2026 is outside its scope, which is one more reason not to treat z as a single date.',
    });
    q({ q: 'A board member says: "Today\'s quantum computers have about 70 logical qubits, so we have decades." What is wrong with that reasoning?', choices: ['Nothing; 70 is far from 1,200', 'It ignores harvest-now-decrypt-later and the fast fall in estimates: recorded data is exposed now, and the qubits needed for RSA-2048 fell 20-fold between 2019 and 2025', 'Quantum computers already break RSA'], a: 1, why: 'Mosca\'s inequality counts the years data must stay secret and the years migration takes, not just the hardware gap. Estimates for RSA-2048 fell from 20 million to under a million physical qubits in six years[^ge19][^gidney25], and a classical advance can shrink z with no quantum hardware at all.', hints: ['What happens to data recorded today?', '', 'No public demonstration has broken RSA.'] });

    // ------------------------------------------------------------------ chapter 5 (detail)
    ch('Qubits and interference, without hype', { detail: true });
    const h = Math.SQRT1_2;
    const QF = [[1, 0], [h, h], [0.5 + 0.5, 0.5 - 0.5], [1, 0], [h, -h], [0, 1]];
    st({
      text: 'A [[qubit]] holds two [[amplitude|amplitudes]], and a gate mixes them; applying the Hadamard gate twice returns the qubit to 0 because the two paths into 1 cancel. That cancellation, [[interference]], is what quantum algorithms exploit.',
      title: 'One qubit through two Hadamard gates',
      frames: [
        { cap: 'Start in 0: amplitude 1 on 0, 0 on 1.', hl: [4] },
        { cap: 'After one Hadamard gate: 0.707 on each. Measuring now would give 0 or 1 with 50% each.', hl: [6] },
        { cap: 'The second gate sends each amplitude into both outcomes: 0.5 + 0.5 arrive at 0, but 0.5 − 0.5 arrive at 1.', ms: 3200 },
        { cap: 'Result: 0 with certainty. The 1 paths cancelled.', hl: [8] },
        { cap: 'Now flip the sign of the 1 part between the gates (a phase change): 0.707 and −0.707.' },
        { cap: 'The second gate now cancels the 0 paths instead: the result is 1 with certainty. Algorithms steer which answers cancel.', ms: 3200 },
      ],
      draw: (f) => V([AmpBars(QF[f], ['0', '1'], { cls: (i) => (QF[f][i] < 0 ? 'acc' : 'blu') }), T(['|0⟩', 'H', 'H H, paths', 'H H', 'H, phase flip', 'H, flip, H'][f], { size: 12, cls: 'dim' })], { gap: 6 }),
      art: { title: 'Python', lang: 'py', body: 'import math\nh = 1 / math.sqrt(2)\ndef H(a0, a1):  # Hadamard gate on one qubit\n    return h * (a0 + a1), h * (a0 - a1)\nstate = (1.0, 0.0)  # start in 0\nstate = H(*state)\nprint([round(v, 3) for v in state])  # [0.707, 0.707]\nstate = H(*state)\nprint([round(v, 3) for v in state])  # [1.0, 0.0]' },
    });
    st({
      text: 'A phase shift φ between the two gates decides how the paths combine: the amplitude of 0 becomes (1 + e^{iφ})/2, so the probability of 0 is cos²(φ/2). Drag {phi} and watch the two arrows add or cancel.',
      title: 'Two paths into outcome 0, added as arrows',
      state: { phi: 90 },
      controls: [{ k: 'phi', type: 'range', min: 0, max: 360, step: 15, label: 'Phase φ', fmt: (v) => v + '°' }],
      calc: (s) => { const t = (s.phi * Math.PI) / 180; return { p0: pyR3(Math.cos(t / 2) ** 2), p1: pyR3(Math.sin(t / 2) ** 2) }; },
      cap: 'φ = {phi}: probability of 0 is {p0}, of 1 is {p1}.',
      draw: (f, s) => {
        const t = (s.phi * Math.PI) / 180, R = 100, ox = 20, oy = 120, ax = ox + R, bx = ax + R * Math.cos(t), by = oy - R * Math.sin(t);
        return Raw(240, 250, (x, y) => `<circle cx="${x + ax}" cy="${y + oy}" r="${R}" class="rule" fill="none" style="opacity:.6"/>` +
          `<path d="M${x + ox} ${y + oy} H${x + ax - 4}" class="ln blu" marker-end="url(#cbB)" style="stroke-width:2.5"/>` +
          `<path d="M${x + ax} ${y + oy} L${x + bx} ${y + by}" class="ln blu" marker-end="url(#cbB)" style="stroke-width:2.5"/>` +
          `<path d="M${x + ox} ${y + oy} L${x + bx} ${y + by}" class="ln acc" stroke-dasharray="5 4" style="stroke-width:2.5"/>` +
          `<text x="${x + ox + 30}" y="${y + oy + 18}" font-size="12" class="bluT halo">path 1</text><text x="${x + Math.min(bx, ax) + Math.abs(bx - ax) / 2 + 8}" y="${y + (oy + by) / 2 - 6}" font-size="12" class="bluT halo">path 2</text>` +
          `<text x="${x + 2}" y="${y + 246}" font-size="12" class="accT bold">dashed sum: (length / 200)² = P(0) = ${s.p0}</text>`);
      },
      art: { title: 'Python', lang: 'py', body: (s) => `import cmath, math\nphi = math.radians(${s.phi})\nh = 1 / math.sqrt(2)\na0, a1 = h, h * cmath.exp(1j * phi)  # after the first gate and the phase shift\nb0, b1 = h * (a0 + a1), h * (a0 - a1)  # second Hadamard gate\nprint(round(abs(b0) ** 2, 3), round(abs(b1) ** 2, 3))  # ${s.p0} ${s.p1}`, hl: [1] },
      note: 'Each path contributes 0.5 to the amplitude of 0, drawn as an arrow 100px long; path 2 turns by φ. The dashed sum is 200px long at φ = 0° (probability 1) and vanishes at φ = 180°.',
    });
    st({
      text: 'n qubits carry 2^{n} amplitudes, which is why ordinary computers cannot simulate large quantum machines, but a measurement returns just one n-bit result; a quantum computer is useful only when interference makes the right result likely. Drag {n}.',
      title: 'Memory needed to store the state of n qubits classically',
      state: { n: 50 },
      controls: [{ k: 'n', type: 'range', min: 10, max: 60, step: 1, label: 'Qubits', fmt: (v) => v + ' qubits' }],
      calc: (s) => { const b = 16 * 2 ** s.n, u = [[1e18, 'EB'], [1e15, 'PB'], [1e12, 'TB'], [1e9, 'GB'], [1e6, 'MB'], [1e3, 'kB']].find((x) => b >= x[0]) || [1, 'B']; return { amps: (2n ** BigInt(s.n)).toString(), bytes: (16n * 2n ** BigInt(s.n)).toString(), human: `${(b / u[0]).toPrecision(3)} ${u[1]}` }; },
      cap: (s) => `{n} hold 2^{${s.n}} = {amps} amplitudes, about **{human}** at 16 bytes each. Measuring still gives one ${s.n}-bit answer.`,
      draw: (f, s) => Bars([{ label: 'This state', v: s.n + 4, text: s.human, cls: 'acc' }, { label: '1 TB laptop disk', v: 40, text: '1 TB' }, { label: '1 EB (10¹⁸ bytes)', v: 60, text: '1 EB' }], { width: 200, max: 68, title: 'log₂ of bytes' }),
      art: { title: 'Python', lang: 'py', body: (s) => `n = ${s.n}  # qubits\n# bytes for 2^n complex amplitudes of 16 bytes each:\nprint(2 ** n * 16)  # ${s.bytes}`, hl: [0] },
    });

    // ------------------------------------------------------------------ chapter 6 (detail)
    ch('Shor\'s algorithm in detail', { detail: true });
    st({
      text: 'For a product of two odd primes, at least half of the bases a coprime to N give a usable period[^shor95]; the others fail because the period is odd or because a^{r/2} = −1 mod N, and the algorithm simply tries another a. Pick N, then click a base.',
      title: 'Every base a for N, colored by outcome',
      state: { N: 21, a: 2 },
      controls: [{ k: 'N', type: 'choice', label: 'N', options: [[15, '15 = 3 × 5'], [21, '21 = 3 × 7'], [35, '35 = 5 × 7']] }],
      calc: (s) => {
        const as = [...Array(s.N - 2).keys()].map((i) => i + 2), res = as.map((a) => shorTry(s.N, a)), aa = Math.min(s.a, s.N - 1), t = shorTry(s.N, aa);
        const ok = res.filter((x) => x.kind === 'ok').length, lucky = res.filter((x) => x.kind === 'lucky').length, bad = res.length - ok - lucky;
        return { as, res, aa, t, ok, bad, lucky, cop: ok + bad };
      },
      cap: (s) => `N = {N}: of {cop} bases coprime to N, **{ok} work** and {bad} fail; {lucky} share a factor with N. ` + (s.t.kind === 'lucky' ? `a = {aa} shares the factor ${s.t.g}.` : s.t.kind === 'ok' ? `a = {aa}: period ${s.t.r}, factors ${s.t.f1} × ${s.t.f2}.` : s.t.kind === 'odd' ? `a = {aa}: period ${s.t.r} is odd.` : `a = {aa}: period ${s.t.r}, but a^{${s.t.r / 2}} = −1 mod N.`),
      draw: (f, s) => V([
        ...[0, 17].filter((o) => o < s.as.length).map((o) => Row(s.as.slice(o, o + 17).map(String), { cw: 22, cls: (i) => { const k = s.res[o + i].kind, sel = s.as[o + i] === s.aa; return (k === 'ok' ? 'blu' : k === 'lucky' ? 'off' : 'acc') + (sel ? ' solid' : ''); }, set: (i) => ['a', s.as[o + i]] })),
        H([Pill('works', { cls: 'blu' }), Pill('fails', { cls: 'acc' }), Pill('shares a factor', { cls: 'off' })], { gap: 8 }),
      ], { gap: 10 }),
      art: { title: 'Python: count the bases that work', lang: 'py', body: (s) => `from math import gcd\nN = ${s.N}\nok = bad = lucky = 0\nfor a in range(2, N):\n    if gcd(a, N) > 1:\n        lucky += 1\n        continue\n    r = 1\n    while pow(a, r, N) != 1:\n        r += 1\n    if r % 2 == 0 and pow(a, r // 2, N) != N - 1:\n        ok += 1\n    else:\n        bad += 1\nprint(ok, bad, lucky)  # ${s.ok} ${s.bad} ${s.lucky}`, hl: [1] },
    });
    const PRE = [[15, 7], [15, 4], [21, 2], [21, 8], [35, 2]];
    st({
      text: 'The quantum part evaluates a^{x} mod N for all x at once and applies the [[qft|quantum Fourier transform]], so measuring gives a k close to a multiple of Q/r; the continued-fraction expansion of k/Q then reveals r[^shor95]. Pick a case and click a peak.',
      title: 'Measurement probabilities after the quantum Fourier transform',
      state: { pre: 2, j: 1 },
      controls: [
        { k: 'pre', type: 'choice', label: 'Case', options: PRE.map((p, i) => [i, `N = ${p[0]}, a = ${p[1]}`]) },
        { k: 'j', type: 'range', min: 1, max: 11, step: 1, label: 'Peak number' },
      ],
      calc: (s) => {
        const [N, a] = PRE[s.pre], Q = 2 ** Math.ceil(Math.log2(N * N)), r = order(a, N), jj = Math.min(s.j, r - 1), k = Math.round((jj * Q) / r);
        const [p, qq] = limitDen(k, Q, N), ok = modpow(a, qq, N) === 1;
        return { N, a, Q, r, jj, k, p, qq, frac: qq === 1 ? String(p) : `${p}/${qq}`, ok, test: modpow(a, qq, N), P: qftProbs(Q, r) };
      },
      cap: (s) => `Q = {Q} ≥ N². Peak {jj} sits at k = {k}; k/Q ≈ {frac}, so the guess is r = {qq}. ` + (s.ok ? `Check: {a}^{${s.qq}} mod {N} = 1. **Period found: r = {qq}.**` : `Check: {a}^{${s.qq}} mod {N} = {test}, not 1: this peak shares a factor with r, so measure again or try multiples of {qq}.`),
      draw: (f, s) => {
        const W = 440, Hh = 130, mx = Math.max(...s.P);
        return Raw(W, Hh + 30, (x, y) => {
          let o = `<path d="M${x} ${y + Hh} H${x + W}" class="rule strong"/>`;
          s.P.forEach((p, k) => { if (p / mx > 0.004) { const hh = (p / mx) * (Hh - 10), xx = x + (k / s.Q) * W; o += `<path d="M${xx} ${y + Hh} V${y + Hh - hh}" class="ln ${k === s.k ? 'acc' : ''}" style="stroke-width:${k === s.k ? 3 : 1.6}"/>`; } });
          for (let j = 1; j < s.r; j++) { const kk = Math.round((j * s.Q) / s.r), xx = x + (kk / s.Q) * W; o += `<g class="clk" data-set="j" data-v="${j}"><rect x="${xx - 9}" y="${y}" width="18" height="${Hh}" class="hitbox" fill="transparent"/></g>`; }
          const kx = x + (s.k / s.Q) * W;
          o += `<text x="${Math.min(Math.max(kx, x + 30), x + W - 30)}" y="${y + Hh + 16}" text-anchor="middle" font-size="12" class="mono accT bold">k = ${s.k}</text>`;
          o += `<text x="${x}" y="${y + Hh + 28}" font-size="11" class="mono dim">0</text><text x="${x + W}" y="${y + Hh + 28}" text-anchor="end" font-size="11" class="mono dim">Q = ${s.Q}</text>`;
          return o;
        });
      },
      art: { title: 'Python: from a measured k to the period', lang: 'py', body: (s) => `from fractions import Fraction\nN, a, Q = ${s.N}, ${s.a}, ${s.Q}  # Q is a power of 2 with Q >= N * N\nk = ${s.k}  # the measured value: a peak near ${s.jj} * Q / r\nf = Fraction(k, Q).limit_denominator(N)  # continued fractions\nprint(f)  # ${s.frac}\nr = f.denominator\nprint(r, pow(a, r, N))  # ${s.qq} ${s.test}`, hl: [2] },
      note: 'The quantum computer produces one k per run, at random with these probabilities; the curve here is computed with ordinary arithmetic. In Shor\'s original description, RSA-2048 needs Q of about 2^{4096}: a register of about 4,096 qubits for x alone.',
    });
    st({
      text: 'Shor\'s algorithm is mostly ordinary computing around one quantum step: pick a, run the quantum period finder, measure k, turn k into r with continued fractions, and compute two greatest common divisors[^shor95].',
      title: 'The steps of Shor\'s algorithm (quantum step in vermilion)',
      frames: [
        { cap: 'Classical: pick a random base a < N and check gcd(a, N) = 1.' },
        { cap: 'Quantum: put a register of q qubits (2^{q} = Q ≥ N²) into an equal superposition of every x from 0 to Q − 1.' },
        { cap: 'Quantum: compute a^{x} mod N into a second register, for all x at once.' },
        { cap: 'Quantum: apply the quantum Fourier transform; interference concentrates probability near multiples of Q/r.' },
        { cap: 'Measure: read one k. Classical: continued fractions turn k/Q into a guess for r.' },
        { cap: 'Classical: if r is even and a^{r/2} ≠ −1 mod N, gcd(a^{r/2} ± 1, N) gives the factors; otherwise repeat.', ms: 3200 },
      ],
      draw: (f) => Stages([{ s: 'Pick a, check gcd' }, { s: 'Superposition of all x', cls: f === 1 ? 'acc pop' : 'ghost' }, { s: 'Compute aˣ mod N', cls: f === 2 ? 'acc pop' : 'ghost' }, { s: 'Quantum Fourier transform', cls: f === 3 ? 'acc pop' : 'ghost' }, { s: 'Measure k; continued fraction', cls: f === 4 ? 'blu pop' : '' }, { s: 'gcd gives factors', cls: f === 5 ? 'blu pop' : '' }].map((x, i) => (i === 0 ? { ...x, cls: f === 0 ? 'blu pop' : '' } : x)), { bw: 120, perRow: 3 }),
    });
    st({
      text: 'Elliptic-curve and Diffie-Hellman keys fall the same way: the secret x with A = g^{x} mod p is the hidden period of f(a, b) = g^{a}·A^{−b} mod p, which repeats when a grows by x and b by 1[^shor95]. Drag {x}; the vermilion cells reveal it.',
      title: 'f(a, b) = 5^{a} · A^{−b} mod 23; vermilion where f = 1 (toy Diffie-Hellman group)',
      state: { x: 6 },
      controls: [{ k: 'x', type: 'range', min: 1, max: 21, step: 1, label: 'Secret x' }],
      calc: (s) => { const A = modpow(5, s.x, 23), inv = modpow(A, 21, 23); return { A, inv, hits: [...Array(22).keys()].filter((a) => (modpow(5, a, 23) * modpow(inv, 1, 23)) % 23 === 1) }; },
      cap: (s) => `Public A = 5^{${s.x}} mod 23 = {A}. In row b = 1, f = 1 at a = ${s.hits.join(', ')}: that is the secret.`,
      draw: (f, s) => Grid(['b = 0', 'b = 1', 'b = 2', 'b = 3'], [...Array(22).keys()].map((a) => (a % 3 === 0 ? String(a) : '')), [0, 1, 2, 3].map((b) => [...Array(22).keys()].map((a) => ((modpow(5, a, 23) * modpow(s.inv, b, 23)) % 23 === 1 ? 'acc' : ''))), { cs: 17, cwd: 17 }),
      art: { title: 'Python', lang: 'py', body: (s) => `p, g = 23, 5\nA = ${s.A}  # public key; the secret x satisfies pow(g, x, p) == A\ndef f(a, b):\n    return pow(g, a, p) * pow(A, -b, p) % p\nprint([a for a in range(22) if f(a, 1) == 1])  # [${s.hits.join(', ')}]`, hl: [1] },
      note: 'A quantum computer finds this two-dimensional period with the same Fourier-transform trick. On an elliptic curve the multiplication becomes point addition, but the structure is the same, and the smaller keys mean fewer qubits than for RSA at equal classical security[^google26].',
    });
    q({ q: 'In a run of Shor\'s algorithm for N = 21 with a = 2 (period 6), the measurement gives k = 171 with Q = 512, and continued fractions give 1/3. What next?', choices: ['Conclude r = 3 and stop', 'Check 2^{3} mod 21: it is 8, not 1, so 3 is only a divisor of r; try multiples such as 6, or run again', 'Give up: the algorithm failed'], a: 1, why: '171/512 ≈ 2/6 = 1/3, so the continued fraction loses the common factor 2. Testing a^{r} mod N catches this; trying small multiples of the guess, or another run, recovers r = 6.', hints: ['Always verify a^{r} mod N = 1.', '', 'One bad measurement is normal; the algorithm repeats.'] });

    // ------------------------------------------------------------------ chapter 7 (detail)
    ch('Grover\'s algorithm and symmetric keys', { detail: true });
    st({
      text: 'Grover\'s algorithm repeatedly flips the sign of the right answer and reflects every amplitude about the average, so the right answer\'s amplitude grows a little each round; for 16 items, 3 rounds give a 96% chance, and a 4th round overshoots[^grover96].',
      title: 'Amplitudes of 16 candidate keys; key 5 is the right one',
      frames: [0, 1, 2, 3, 4].map((it) => ({ cap: it === 0 ? 'Start: all 16 amplitudes equal 0.25, so each key has a 6.25% chance.' : it === 4 ? `After round 4 the right key falls back to ${(GROVER[4][5] ** 2 * 100).toFixed(1)}%: the best number of rounds is about (π/4)·√N, here 3.` : `After round ${it}: the right key has amplitude ${GROVER[it][5].toFixed(3)}, a ${(GROVER[it][5] ** 2 * 100).toFixed(1)}% chance.`, hl: it === 0 ? [0] : [6 + it], ms: 2600 })),
      draw: (f) => AmpBars(GROVER[f], [...Array(16).keys()].map(String), { bw: 20, gap: 6, dp: 2, show: (i) => i === 5 || i === 0, cls: (i) => (i === 5 ? 'acc' : '') }),
      art: { title: 'Python: Grover on 16 items', lang: 'py', body: 'amps = [0.25] * 16  # equal superposition over 16 keys\nmarked = 5\nfor rnd in range(1, 5):\n    amps[marked] = -amps[marked]  # oracle: flip the sign of the right key\n    mean = sum(amps) / 16\n    amps = [2 * mean - a for a in amps]  # reflect every amplitude about the mean\n    print(rnd, f"{amps[marked] ** 2:.4f}")\n# -> 1 0.4727\n# -> 2 0.9084\n# -> 3 0.9613\n# -> 4 0.5817' },
    });
    st({
      text: 'Grover\'s steps must run one after another, and splitting the key space across M quantum computers cuts each machine\'s steps only by √M while the total work grows by √M[^zalka]. Drag {m} and pick a key length.',
      title: 'Brute-forcing AES with 2^{m} quantum computers in parallel (log₂ of steps)',
      state: { k: 128, m: 20 },
      controls: [
        { k: 'k', type: 'choice', label: 'AES key', options: [[128, 'AES-128'], [256, 'AES-256']] },
        { k: 'm', type: 'range', min: 0, max: 40, step: 2, label: 'Machines: 2ᵐ', fmt: (v) => '2' + sup(v) },
      ],
      calc: (s) => { const c = Math.log2(Math.PI / 4); return { per: pyR1((s.k - s.m) / 2 + c), tot: pyR1((s.k + s.m) / 2 + c), cl: s.k - 1 }; },
      cap: (s) => `With 2^{${s.m}} machines, each runs about 2^{${s.per}} Grover steps in sequence, and all together about 2^{${s.tot}}. A classical search averages 2^{${s.cl}} tries.`,
      draw: (f, s) => Bars([{ label: 'Classical (average)', v: s.cl, text: String(s.cl) }, { label: 'Grover, per machine', v: +s.per, text: String(s.per), cls: 'blu' }, { label: 'Grover, all machines', v: +s.tot, text: String(s.tot), cls: 'acc' }], { width: 220, max: 256 }),
      art: { title: 'Python', lang: 'py', body: (s) => `from math import pi, log2, sqrt\nk = ${s.k}  # AES key bits\nm = ${s.m}  # 2^m quantum computers, each searching 2^(k - m) keys\nper_machine = pi / 4 * sqrt(2 ** (k - m))  # sequential Grover steps on each machine\nprint(round(log2(per_machine), 1), round(log2(per_machine * 2 ** m), 1))  # ${s.per} ${s.tot}`, hl: [1, 2] },
      note: 'NIST defines its lowest post-quantum category by the cost of a key search on AES-128 and does not require AES-256 everywhere[^ir8547]; the limit on parallel Grover search is one reason that search stays expensive[^zalka]. Agencies with long-lived secrets often choose AES-256 anyway.',
    });
    q({ q: 'Explain to a non-technical manager, in three sentences, why the agency is replacing elliptic-curve and RSA cryptography but keeping AES.', a: 'A large quantum computer would break RSA and elliptic curves completely, whatever the key size, because Shor\'s algorithm turns them into a pattern-finding problem it solves efficiently. Against AES the best quantum method, Grover\'s algorithm, only speeds up guessing keys, so AES-256 stays strong and NIST still accepts AES-128. Our recorded traffic is already exposed through its RSA and elliptic-curve key exchanges, so those are what we replace first.', why: 'A strong answer separates a complete break (Shor) from a square-root speedup (Grover) and connects it to harvest-now-decrypt-later.' });
    q({ q: 'Interview question: why does a quantum computer with "1,000 qubits" announced by a vendor not mean RSA-2048 is about to fall?', a: 'The estimates count logical qubits and reliable gates: for RSA-2048 about 1,400 logical qubits and 6.5 billion Toffoli gates, run on just under a million physical qubits at 10^{-3} error rates for about a week[^gidney25]; for a 256-bit elliptic curve about 1,200 logical qubits and 70–90 million Toffoli gates on under half a million[^google26]. A vendor\'s 1,000 physical qubits, without error correction good enough to run millions of gates, is far from that. Watch logical-qubit counts, logical error rates and demonstrated circuit depth, and plan with Mosca\'s inequality rather than headlines.', why: 'The distinction between physical and logical qubits, and between qubit count and reliable gate count, is the core of reading quantum hardware news.' });
  },
});
