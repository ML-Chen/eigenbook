// The post-quantum standards: LWE from scratch, ML-KEM, ML-DSA, SLH-DSA, hybrid TLS, sizes, and what is not ready.
LESSON({
  id: 'pqc-standards',
  track: 'pqc',
  title: 'The post-quantum standards',
  minutes: 40,
  card: 'Learning With Errors with small numbers, then ML-KEM, ML-DSA, SLH-DSA and the hybrid key exchange that browsers already use.',
  summary: 'What NIST standardized, the math under it worked by hand, how many bytes each algorithm adds to a connection, and which parts are not ready yet.',
  keyPoints: [
    'Three post-quantum standards are final, all published on August 13, 2024: [[mlkem]] ([[fips|FIPS]] 203) for agreeing on keys, and [[mldsa]] (FIPS 204) and [[slhdsa]] (FIPS 205) for signatures[^fips203][^fips204][^fips205]. [[nist]] recommends ML-KEM-768 as the default parameter set[^ir8547].',
    'ML-KEM and ML-DSA rest on [[lwe]]: equations modulo a number q with small secret noise added. The noise stops anyone from solving the equations, yet stays small enough that ML-KEM-768 decryption fails only about once in 2^{164.8} tries[^fips203].',
    'Post-quantum keys and signatures are large. An ML-KEM-768 encapsulation key is 1,184 bytes against 32 bytes for an [[x25519]] key, and an ML-DSA-44 signature is 2,420 bytes against 64 bytes for Ed25519[^fips203][^rfc7748][^fips204][^rfc8032].',
    'Nearly 73% of human HTTPS connections to Cloudflare used the [[hybrid]] X25519MLKEM768 in December 2026; standardized in RFC 10024 (August 2026), it keeps a session secret as long as either X25519 or ML-KEM holds[^radar][^rfc10024].',
    'Authentication has not moved yet: web connections still prove identity with classical certificates, Chrome expects [[mtc]] in early 2027, and NIST has not published the FN-DSA or HQC standards even as drafts[^radar][^chromeblog][^csrcfips].',
  ],
  defs: {
    nist: ['NIST', 'US federal agency', 'The National Institute of Standards and Technology, part of the US Department of Commerce. It writes the cryptographic standards (FIPS) and guidance (the SP 800 series) that federal agencies must follow and most vendors implement.'],
    fips: ['FIPS', 'standard', 'Federal Information Processing Standard: a NIST standard that US federal agencies must follow and that most vendors implement. FIPS 197 is AES; FIPS 203 is ML-KEM.'],
    lwe: ['Learning With Errors', 'math problem', 'The problem of finding a secret vector s from equations b = A·s + e (mod q), where A and b are public and the error e is small but unknown. ML-KEM and ML-DSA rest on a structured version of it. Example: 12·s1 + 45·s2 + e = 61 (mod 97), with e = 1.'],
    modq: ['modulus', 'math', 'The number at which arithmetic wraps around, as on a clock. With modulus 97, 90 + 10 = 3. ML-KEM computes modulo q = 3329.'],
    kem: ['KEM', 'kind of algorithm', 'Key-encapsulation mechanism: three algorithms (KeyGen, Encaps, Decaps) that let two parties agree on a shared secret key. The receiver publishes an encapsulation key; the sender uses it to make a secret plus a ciphertext; only the receiver\'s decapsulation key recovers the secret from the ciphertext. ML-KEM is a KEM.'],
    mlkem: ['ML-KEM', 'algorithm', 'Module-Lattice-Based Key-Encapsulation Mechanism, standardized in FIPS 203 (August 2024) from the CRYSTALS-Kyber submission. Two parties use it to agree on a 32-byte shared secret. Parameter sets: ML-KEM-512, -768 (NIST\'s default) and -1024.'],
    mldsa: ['ML-DSA', 'algorithm', 'Module-Lattice-Based Digital Signature Algorithm, standardized in FIPS 204 (August 2024) from CRYSTALS-Dilithium. NIST\'s primary post-quantum signature: an ML-DSA-44 signature is 2,420 bytes and its public key 1,312 bytes.'],
    slhdsa: ['SLH-DSA', 'algorithm', 'Stateless Hash-Based Digital Signature Algorithm, standardized in FIPS 205 (August 2024) from SPHINCS+. Its security rests only on hash functions. Public keys are tiny (32 to 64 bytes) and signatures large (7,856 to 49,856 bytes).'],
    fndsa: ['FN-DSA', 'algorithm (not yet standardized)', 'The signature algorithm NIST is deriving from Falcon, planned as FIPS 206. Falcon-512 signatures are 666 bytes, much smaller than ML-DSA\'s, but signing is hard to implement safely. No draft had been published as of December 2026.'],
    hqc: ['HQC', 'algorithm (not yet standardized)', 'Hamming Quasi-Cyclic: a key-encapsulation mechanism built on error-correcting codes, selected by NIST in March 2025 as a backup to ML-KEM so that one mathematical break does not take out both. Its standard is still being written.'],
    lms: ['LMS and XMSS', 'algorithm', 'Stateful hash-based signature schemes standardized in NIST SP 800-208. The signer must never reuse a one-time key, so they suit firmware and software signing done in a controlled place, such as a vendor\'s hardware security module. CNSA 2.0 allows them for firmware signing.'],
    x25519: ['X25519', 'algorithm', 'Elliptic-curve Diffie-Hellman key exchange on Curve25519 (RFC 7748), with 32-byte public keys. Most TLS 1.3 connections used it alone before hybrids arrived. A large quantum computer running Shor\'s algorithm would break it.'],
    dh: ['Diffie-Hellman', 'algorithm', 'A key exchange in which each side sends a public value and both compute the same secret without ever sending it. X25519 and ECDH on curve P-256 are elliptic-curve versions; all of them are quantum-vulnerable.'],
    ecdsa: ['ECDSA', 'algorithm', 'Elliptic Curve Digital Signature Algorithm (FIPS 186-5): the most common signature on web certificates today, usually on curve P-256 or P-384. Quantum-vulnerable.'],
    rsa: ['RSA', 'algorithm', 'The oldest widely used public-key algorithm, used for signatures and, in older protocols, for sending keys. Its security rests on how hard it is to factor large numbers. Quantum-vulnerable at every key size.'],
    hybrid: ['hybrid key exchange', 'design', 'Running a classical key exchange (such as X25519) and a post-quantum one (such as ML-KEM-768) in the same handshake and combining both secrets, so the session stays secret if either algorithm holds. X25519MLKEM768 in TLS 1.3 is the common example.'],
    keyshare: ['key share', 'TLS field', 'The field of a TLS 1.3 ClientHello or ServerHello that carries key-exchange data for one group. For X25519MLKEM768 the client\'s key share is 1,216 bytes and the server\'s is 1,120 bytes.'],
    clienthello: ['ClientHello', 'TLS message', 'The first message a TLS client sends: the protocol versions, cipher suites and key-exchange groups it supports, plus its key shares. A hybrid post-quantum key share makes it about 1 KB larger.'],
    middlebox: ['middlebox', 'network device', 'A device between client and server that inspects or changes traffic, such as a TLS-inspecting firewall, proxy or data-loss-prevention appliance. Some failed when post-quantum ClientHello messages grew past one packet.'],
    crqc: ['CRQC', 'hypothetical machine', 'Cryptanalytically relevant quantum computer: a quantum computer large and reliable enough to run Shor\'s algorithm against real RSA or elliptic-curve keys. None is known to exist (December 2026).'],
    hndl: ['harvest now, decrypt later', 'threat', 'Recording encrypted traffic today in order to decrypt it once the key exchange can be broken. It is the reason key exchange is migrated before signatures: a signature only has to resist forgery while it is being checked.'],
    mtc: ['Merkle Tree Certificates', 'certificate design', 'A new web certificate design in which a certificate authority signs a large batch of certificates at once, as a Merkle tree, so a TLS handshake carries a few hashes instead of several large post-quantum signatures. Chrome and Cloudflare expect them in early 2027.'],
    cnsa2: ['CNSA 2.0', 'algorithm suite', 'NSA\'s Commercial National Security Algorithm Suite 2.0: the algorithms required in US national security systems: ML-KEM-1024, ML-DSA-87, AES-256, SHA-384 or SHA-512, and LMS or XMSS for signing firmware and software.'],
    seccat: ['security category', 'NIST rating', 'NIST\'s 1-to-5 rating of post-quantum parameter sets by comparison with known attacks: category 1 is at least as hard to break as an AES-128 key search, category 3 as AES-192, category 5 as AES-256.'],
    ca: ['certificate authority', 'organization or system', 'An organization or system that signs certificates, vouching that a public key belongs to a name such as www.example.org. Browsers trust a set of root CAs; roots sign intermediate CAs, which sign websites\' certificates.'],
    nsa: ['NSA', 'US federal agency', 'The National Security Agency. It sets the cryptography rules for US national security systems, such as CNSA 2.0, which requires ML-KEM-1024.'],
    aes: ['AES', 'algorithm', 'Advanced Encryption Standard (FIPS 197): the symmetric block cipher that encrypts the data itself once a key is agreed, with 128-, 192- or 256-bit keys. TLS 1.3 connections commonly use AES-128 or AES-256 in GCM mode.'],
    sha: ['SHA', 'hash functions', 'Secure Hash Algorithm: NIST\'s families of hash functions, SHA-2 (FIPS 180-4, such as SHA-256) and SHA-3 (FIPS 202). A hash turns any input into a fixed-size fingerprint; ML-KEM uses SHA-3 internally.'],
    rfc: ['RFC', 'standards document', 'Request for Comments: the numbered document series of the Internet Engineering Task Force (IETF), which includes internet standards. For example, RFC 10024 defines hybrid post-quantum key exchange for TLS 1.3.'],
  },
  sources: {
    fips203: { t: 'FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard', by: 'NIST', d: '2024-08-13', u: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf' },
    fips204: { t: 'FIPS 204: Module-Lattice-Based Digital Signature Standard', by: 'NIST', d: '2024-08-13', u: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf' },
    fips205: { t: 'FIPS 205: Stateless Hash-Based Digital Signature Standard', by: 'NIST', d: '2024-08-13', u: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf' },
    ir8547: { t: 'NIST IR 8547: Transition to Post-Quantum Cryptography Standards (final)', by: 'NIST', d: '2026-10-27', u: 'https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf' },
    rfc10024: { t: 'RFC 10024: Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3', by: 'IETF', d: '2026-08', u: 'https://www.rfc-editor.org/rfc/rfc10024.html' },
    rfc7748: { t: 'RFC 7748: Elliptic Curves for Security', by: 'IETF', d: '2016-01', u: 'https://www.rfc-editor.org/rfc/rfc7748.html' },
    rfc8032: { t: 'RFC 8032: Edwards-Curve Digital Signature Algorithm (EdDSA)', by: 'IETF', d: '2017-01', u: 'https://www.rfc-editor.org/rfc/rfc8032.html' },
    rfc6928: { t: 'RFC 6928: Increasing TCP\'s Initial Window', by: 'IETF', d: '2013-04', u: 'https://www.rfc-editor.org/rfc/rfc6928.html' },
    radar: { t: 'A year in milliseconds: 2026 Radar Year in Review', by: 'Cloudflare', d: '2026-12-16', u: 'https://blog.cloudflare.com/radar-2026-year-in-review/' },
    leap: { t: 'Project Quantum Leap: Cloudflare will be fully post-quantum in 2027', by: 'Cloudflare', d: '2026-12-03', u: 'https://blog.cloudflare.com/project-quantum-leap/' },
    chromeblog: { t: 'Keeping HTTPS Connections Safe in Chrome', by: 'Google Chrome Security Team', d: '2026-12-03 (updated 2026-12-11)', u: 'https://blog.google/security/keeping-https-connections-safe-in-chrome/' },
    chromium23: { t: 'Protecting Chrome Traffic with Hybrid Kyber KEM', by: 'Chromium Blog', d: '2023-08-10', u: 'https://blog.chromium.org/2023/08/protecting-chrome-traffic-with-hybrid.html' },
    google24: { t: 'Advancing Our Amazing Bet on Asymmetric Cryptography', by: 'Google', d: '2024-05-23', u: 'https://blog.google/chromium/advancing-our-amazing-bet-on-asymmetric/' },
    chromepol: { t: 'PostQuantumKeyAgreementEnabled: Enable post-quantum key agreement for TLS', by: 'Chrome Enterprise', d: '2026', u: 'https://chromeenterprise.google/policies/post-quantum-key-agreement-enabled/' },
    openssl35: { t: 'OpenSSL 3.5 release notes', by: 'OpenSSL Library', d: '2025-04-08', u: 'https://openssl-library.org/news/openssl-3.5-notes/' },
    pydoc: { t: 'ssl: TLS/SSL wrapper for socket objects (SSLSocket.group, SSLContext.set_groups)', by: 'Python Software Foundation', d: '2026-12', u: 'https://docs.python.org/3/library/ssl.html' },
    cnsafaq: { t: 'Commercial National Security Algorithm Suite 2.0 and Quantum Computing FAQ, version 2.2', by: 'NSA', d: '2026-10', u: 'https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_v2.2.PDF' },
    nist2024: { t: 'NIST Releases First 3 Finalized Post-Quantum Encryption Standards', by: 'NIST', d: '2024-08-13', u: 'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards' },
    nistdec3: { t: 'NIST Statement on Implications of Recent Research on Cryptographic Security', by: 'NIST', d: '2026-12-03', u: 'https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security' },
    fnplan: { t: 'New plan for FN-DSA (pqc-forum post by Ray Perlner for the NIST FIPS 206 team)', by: 'NIST', d: '2026-09-28', u: 'https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/7z-y5qp-W2Y/m/a11CmUsuBQAJ' },
    hqcsel: { t: 'NIST Selects HQC as Fifth Algorithm for Post-Quantum Encryption', by: 'NIST', d: '2025-03-11', u: 'https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption' },
    eo14412: { t: 'Executive Order 14412: Securing the Nation Against Advanced Cryptographic Attacks', by: 'The White House', d: '2026-06-22', u: 'https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/' },
    csrcfips: { t: 'Federal Information Processing Standards (FIPS) list, filtered to Final and Draft', by: 'NIST Computer Security Resource Center', d: '2026-12-17 (accessed)', u: 'https://csrc.nist.gov/publications/fips' },
    falcon: { t: 'Falcon: Fast-Fourier Lattice-based Compact Signatures over NTRU (specification site)', by: 'Falcon team', d: '2020', u: 'https://falcon-sign.info/' },
  },
  build(ch, st, q) {
    // ---------------------------------------------------------------- helpers
    const fmt = (n) => Number(n).toLocaleString('en-US');
    const md = (x, m) => ((x % m) + m) % m;
    const inv = (a, m) => { for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return 0; };
    const A = [[12, 45], [60, 8], [33, 71], [90, 25]];
    const ROWS = [0, 1, 3]; // the sender adds equations 1, 2 and 4
    // the toy Learning With Errors scheme, the same arithmetic as the Python in the steps
    const lwe = (s1, s2, E, qq, bit) => {
      const e = [E, -E, 0, E];
      const b = A.map(([a1, a2], i) => md(a1 * s1 + a2 * s2 + e[i], qq));
      const u = [0, 1].map((j) => md(ROWS.reduce((t, i) => t + A[i][j], 0), qq));
      const h = Math.floor(qq / 2);
      const v = md(ROWS.reduce((t, i) => t + b[i], 0) + bit * h, qq);
      const d = md(v - u[0] * s1 - u[1] * s2, qq);
      const dec = qq / 4 < d && d < (3 * qq) / 4 ? 1 : 0;
      const det = md(A[0][0] * A[1][1] - A[0][1] * A[1][0], qq), iv = inv(det, qq);
      const g1 = md((A[1][1] * b[0] - A[0][1] * b[1]) * iv, qq), g2 = md((A[0][0] * b[1] - A[1][0] * b[0]) * iv, qq);
      return { e, b, u, v, d, dec, ok: dec === bit, g1, g2, cracked: g1 === s1 && g2 === s2, h };
    };
    const sg = (x) => (x > 0 ? '+' + x : x < 0 ? '−' + -x : '0');
    const list = (a) => '[' + a.join(', ') + ']';
    // a horizontal "number line" for decoding: where d falls decides the bit
    const decodeLine = (qq, d, ok, w = 440) => Scale({
      min: 0, max: qq, width: w,
      bands: [{ from: 0, to: qq / 4, label: 'reads as 0' }, { from: qq / 4, to: (3 * qq) / 4, label: 'reads as 1', cls: 'blu' }, { from: (3 * qq) / 4, to: qq, label: 'as 0' }],
      marks: [{ v: d, label: 'd = ' + d, cls: ok ? 'blu' : 'acc' }],
      ticks: [0, Math.round(qq / 4), Math.floor(qq / 2), Math.round((3 * qq) / 4), qq],
    });
    const eqTable = (r, s, opts = {}) => Table([
      ['#', 'public A', 'secret noise e', 'public b'],
      ...A.map((a, i) => [String(i + 1), { s: `(${a[0]}, ${a[1]})`, mono: true }, { s: opts.hideNoise ? '?' : sg(r.e[i]), mono: true, cls: opts.hideNoise ? '' : r.e[i] ? 'acc' : '' }, { s: String(r.b[i]), mono: true, b: true }]),
    ], { hi: opts.hi || {} });
    const pc = (code, comment) => (comment ? (code.length < 36 ? code.padEnd(38) : code + '   ') + '# ' + comment : code);
    const pyLWE = (S) => {
      const r = S.r;
      return [
        pc(`q = ${S.q}`, 'modulus: arithmetic wraps around at q'),
        pc(`s = (${S.s1}, ${S.s2})`, 'secret key'),
        pc(`E = ${S.E}`, 'size of the secret noise'),
        pc('A = [(12, 45), (60, 8), (33, 71), (90, 25)]', 'public'),
        pc('e = [E, -E, 0, E]', 'secret noise, one per equation'),
        'b = [(a1*s[0] + a2*s[1] + ei) % q for (a1, a2), ei in zip(A, e)]',
        pc('print("public key b:", b)', list(r.b)),
        '',
        pc(`bit, rows = ${S.bit ? 1 : 0}, [0, 1, 3]`, 'add up equations 1, 2 and 4'),
        'u = [sum(A[i][j] for i in rows) % q for j in (0, 1)]',
        'v = (sum(b[i] for i in rows) + bit * (q // 2)) % q',
        pc('print("ciphertext:", u, v)', `${list(r.u)} ${r.v}`),
        '',
        pc('d = (v - u[0]*s[0] - u[1]*s[1]) % q', '(E + bit * (q // 2)) mod q'),
        pc('print("d =", d, "-> bit", 1 if q/4 < d < 3*q/4 else 0)', `d = ${r.d} -> bit ${r.dec}`),
        '',
        '# attacker: solve equations 1 and 2 as if there were no noise',
        'det = (A[0][0]*A[1][1] - A[0][1]*A[1][0]) % q',
        pc('iv = pow(det, -1, q)', 'inverse of det modulo q'),
        'g = ((A[1][1]*b[0] - A[0][1]*b[1]) * iv % q, (A[0][0]*b[1] - A[1][0]*b[0]) * iv % q)',
        pc('print("attacker\'s guess:", g)', `(${r.g1}, ${r.g2})`),
      ].join('\n');
    };

    // ================================================================ 1
    ch('The standards in one table');
    const STD = {
      kem: ['ML-KEM (FIPS 203)', 'RSA and Diffie-Hellman key exchange', 'Final, Aug 13 2024'],
      dsa: ['ML-DSA (FIPS 204)', 'RSA, ECDSA and EdDSA signatures', 'Final, Aug 13 2024'],
      slh: ['SLH-DSA (FIPS 205)', 'the same, as a hash-only backup', 'Final, Aug 13 2024'],
      fn: ['FN-DSA (FIPS 206)', 'signatures, smaller than ML-DSA', 'No draft yet'],
      hqc: ['HQC', 'a backup for ML-KEM', 'Selected Mar 2025; no draft yet'],
    };
    const STDCAP = {
      kem: '[[mlkem]] is a [[kem]] built on module lattices; NIST recommends ML-KEM-768 as the default parameter set[^ir8547].',
      dsa: '[[mldsa]] is NIST\'s primary post-quantum signature standard, also built on module lattices[^nist2024][^fips204].',
      slh: '[[slhdsa]] rests only on hash functions, so a break in lattice math would not touch it; its signatures are 7,856 bytes or more[^fips205].',
      fn: '[[fndsa]] is still being specified: in September 2026 NIST proposed rewriting it with fixed-point arithmetic, and no draft had been published by December 2026[^fnplan][^csrcfips].',
      hqc: '[[hqc]] uses error-correcting codes instead of lattices; NIST says its standard is "under development", and no draft had been published by December 2026[^hqcsel][^ir8547][^csrcfips].',
    };
    st({
      text: '[[nist]] has three final post-quantum standards, all published on August 13, 2024: [[mlkem]] ([[fips|FIPS]] 203) for agreeing on keys, and [[mldsa]] (FIPS 204) and [[slhdsa]] (FIPS 205) for signatures[^fips203][^fips204][^fips205].',
      title: 'NIST\'s post-quantum algorithms, December 2026 (click a row)',
      state: { pick: 'kem' },
      cap: (s) => STDCAP[s.pick],
      draw: (f, s) => Table([
        ['Algorithm', 'Replaces', 'Status'],
        ...Object.entries(STD).map(([k, r]) => r.map((c, j) => ({ s: c, b: j === 0, set: ['pick', k], cls: s.pick === k ? (j === 2 && /No draft/.test(c) ? 'acc' : 'blu') : '' }))),
      ], { colW: [150, 190, 130] }),
      art: { title: 'NIST IR 8547 (final, October 2026), Sections 2.1 and 4.1.2', lang: 'text', body: 'FIPS 203 specifies ... ML-KEM, which is derived from the CRYSTALS-KYBER submission.\nFIPS 204 specifies the Module-Lattice-Based Digital Signature Algorithm (ML-DSA).\nFIPS 205 specifies the Stateless Hash-Based Digital Signature Algorithm (SLH-DSA).\nNIST is developing a FIPS that specifies a digital signature algorithm derived from FALCON.\nA FIPS that specifies HQC-KEM is under development.\nNIST recommends using ML-KEM-768 as the default parameter set.', hl: (s) => ({ kem: [0, 5], dsa: [1], slh: [2], fn: [3], hqc: [4] }[s.pick]) },
    });
    const SURV = [
      ['RSA-2048, RSA-3072', 'keys and signatures', 0], ['ECDH, X25519, ECDSA P-256 and P-384, Ed25519', 'keys and signatures', 0],
      ['AES-128', 'encryption', 1], ['AES-256', 'encryption', 5], ['SHA-256', 'hashing', 2],
      ['ML-KEM-768', 'keys', 3], ['ML-DSA-65', 'signatures', 3],
    ];
    st({
      text: 'Post-quantum algorithms replace only public-key cryptography: [[nist]] judges every approved symmetric algorithm with at least 128-bit classical security, such as [[aes|AES-128]], to resist quantum attack at category 1 or better[^ir8547].',
      title: 'What survives a cryptanalytically relevant quantum computer',
      state: { crqc: true },
      controls: [{ k: 'crqc', type: 'toggle', label: 'A [[crqc]] exists' }],
      calc: (s) => ({ lost: s.crqc ? 'RSA and every elliptic-curve algorithm' : 'nothing yet' }),
      cap: 'Broken: **{lost}**. Why Shor\'s algorithm breaks them is in [[@quantum-threat]].',
      draw: (f, s) => Table([
        ['Algorithm', 'Used for', s.crqc ? 'With a CRQC' : 'Today'],
        ...SURV.map(([n, u, c]) => [{ s: n, b: true }, u, s.crqc ? (c ? { s: 'safe (category ' + c + ')', cls: 'blu' } : { s: 'broken', cls: 'acc' }) : { s: 'safe', cls: '' }]),
      ], { colW: [200, 130, 140] }),
      art: { title: 'NIST IR 8547, Section 4.1.3', lang: 'text', body: 'all NIST-approved symmetric primitives that provide at least 128 bits of classical security are believed to meet the requirements of at least Category 1 security\n\nAES-128 -> Category 1\nAES-192 -> Category 3\nAES-256 -> Category 5', hl: [0] },
    });
    const MIL = [
      { t: '2024-08-13', s: 'FIPS 203, 204 and 205 published', sub: 'ML-KEM, ML-DSA, SLH-DSA are final.' },
      { t: '2025-03-11', s: 'HQC selected as a backup KEM', sub: 'NIST planned a draft in about a year and a final standard in 2027.' },
      { t: '2026-08', s: 'RFC 10024 standardizes X25519MLKEM768', sub: 'Hybrid key exchange for TLS 1.3, IETF Standards Track.' },
      { t: '2026-09-28', s: 'NIST proposes a new plan for FN-DSA', sub: 'Fixed-point arithmetic only; no draft yet.' },
      { t: '2026-10-27', s: 'NIST IR 8547 final', sub: 'Quantum-vulnerable public-key algorithms deprecated after 2030, disallowed after 2035.' },
      { t: '2026-12-03', s: 'NIST: still confident in its PQC standards', sub: 'A revised, more aggressive deprecation timeline is coming.', cls: 'acc' },
      { t: '2027 (expected)', s: 'Merkle Tree Certificates in Chrome', sub: 'The first post-quantum authentication for public websites.' },
    ];
    st({
      text: 'The standards arrived in pieces: key exchange and two signatures in 2024, the [[tls]] hybrid in 2026, and post-quantum web certificates not before 2027.',
      title: 'Milestones of the post-quantum standards',
      frames: [
        { cap: 'August 2024: the three core standards are final[^fips203].', ms: 2000 },
        { cap: 'March 2025: [[nist]] picks [[hqc]] as a backup built on different math[^hqcsel].', ms: 2000 },
        { cap: 'August 2026: the hybrid used by browsers is published as a standards-track [[rfc|RFC]], RFC 10024[^rfc10024].', ms: 2000 },
        { cap: 'September 2026: [[nist]] proposes a new plan for [[fndsa]]; there is still no draft[^fnplan].', ms: 2000 },
        { cap: 'October 2026: [[nist]] sets the end dates for [[rsa]] and elliptic curves[^ir8547].', ms: 2000 },
        { cap: 'December 2026: after reviewing new research, [[nist]] keeps its standards and promises earlier end dates[^nistdec3].', ms: 2400 },
        { cap: 'Early 2027: Chrome expects the first post-quantum certificates for public websites[^chromeblog].', ms: 2400 },
      ],
      draw: (f) => Timeline(MIL, { on: f, width: 400 }),
    });

    // ================================================================ 2
    ch('Learning With Errors, with small numbers');
    st({
      text: '[[lwe]] is the problem of finding a secret s from equations b = A·s + e (mod q), where A and b are public and the noise e is secret but small[^fips204].',
      title: 'A toy public key: 4 equations modulo 97 (example)',
      state: { show: false },
      controls: [{ k: 'show', type: 'toggle', label: 'Show the secret and the noise' }],
      calc: (s) => ({ r: lwe(3, 7, 1, 97, 0), who: s.show ? 'the key holder' : 'everyone else' }),
      cap: (s) => s.show ? 'The secret is s = (3, 7). Equation 1: 12·3 + 45·7 + 1 = 352, and 352 − 3·97 = 61.' : 'This is what {who} sees: A and b, with s and e hidden. Each row means a1·s1 + a2·s2 + e = b (mod 97).',
      draw: (f, s) => V([eqTable(s.r, s, { hideNoise: !s.show }), T(s.show ? 'secret s = (3, 7)' : 'secret s = (?, ?)', { size: 13, cls: s.show ? 'bold accT' : 'bold', mono: true })], { gap: 10 }),
      art: { title: 'make_key.py', lang: 'py', body: 'q = 97\ns = (3, 7)                         # secret key\nA = [(12, 45), (60, 8), (33, 71), (90, 25)]   # public, random-looking\ne = [1, -1, 0, 1]                  # secret noise: small\nb = [(a1*s[0] + a2*s[1] + ei) % q for (a1, a2), ei in zip(A, e)]\nprint(b)                           # [61, 41, 14, 58]  <- public key: A and b' },
    });
    st({
      text: 'Without noise, school algebra on two equations reveals the secret; with noise of just ±1, the same algebra on the same equations returns (13, 41) instead of (3, 7).',
      title: 'The attacker solves equations 1 and 2 by elimination (example)',
      state: { noise: true },
      controls: [{ k: 'noise', type: 'toggle', label: 'Add the noise e' }],
      calc: (s) => { const r = lwe(3, 7, s.noise ? 1 : 0, 97, 0); return { r, guess: `(${r.g1}, ${r.g2})`, verdict: r.cracked ? 'the secret: broken' : 'wrong: the noise defeats the algebra' }; },
      cap: 'Attacker\'s answer: **{guess}**, {verdict}.',
      draw: (f, s) => V([
        Table([['#', 'equation (mod 97)', 'noise'], ...[0, 1].map((i) => [String(i + 1), { s: `${A[i][0]}·s1 + ${A[i][1]}·s2 = ${s.r.b[i]}`, mono: true }, { s: sg(s.r.e[i]), mono: true, cls: s.r.e[i] ? 'acc' : '' }])]),
        Arrow({ dir: 'down', len: 26, label: 'eliminate', cls: s.noise ? 'acc' : 'blu' }),
        Box([`s = (${s.r.g1}, ${s.r.g2})`], { mono: true, cls: s.r.cracked ? 'blu' : 'acc', sub: s.r.cracked ? 'equals the real secret' : 'the real secret is (3, 7)', wrap: 220 }),
      ], { gap: 6 }),
      art: { title: 'eliminate.py', lang: 'py', body: (s) => `q = 97\nA = [(12, 45), (60, 8)]\nb = [${s.r.b[0]}, ${s.r.b[1]}]                      # ${s.noise ? 'with noise +1 and -1' : 'without noise'}\ndet = (A[0][0]*A[1][1] - A[0][1]*A[1][0]) % q    # 15\niv = pow(det, -1, q)                          # 13, because 15*13 = 195 = 2*97 + 1\ns1 = (A[1][1]*b[0] - A[0][1]*b[1]) * iv % q\ns2 = (A[0][0]*b[1] - A[1][0]*b[0]) * iv % q\nprint(s1, s2)                                 # ${s.r.g1} ${s.r.g2}`, hl: [2, 7] },
    });
    st({
      text: 'Encrypt one bit with secret ({s1}, {s2}), noise {E} and modulus {q}: the key holder computes d = {d}, which reads as bit {dec}.',
      title: 'Toy Learning With Errors: public key, ciphertext, decryption (example)',
      state: { s1: 3, s2: 7, E: 1, q: 97, bit: true },
      controls: [
        { k: 's1', type: 'range', min: 0, max: 96, step: 1, label: 'Secret s1' },
        { k: 's2', type: 'range', min: 0, max: 96, step: 1, label: 'Secret s2' },
        { k: 'E', type: 'range', min: 0, max: 72, step: 1, label: 'Noise size E' },
        { k: 'q', type: 'choice', label: 'Modulus q', options: [[97, '97'], [193, '193'], [389, '389']] },
        { k: 'bit', type: 'toggle', label: 'Send bit 1 (off: bit 0)' },
        { type: 'button', label: 'Reset', set: { s1: 3, s2: 7, E: 1, q: 97, bit: true } },
      ],
      calc: (s) => { const r = lwe(s.s1, s.s2, s.E, s.q, s.bit ? 1 : 0); return { r, d: r.d, dec: r.dec, quarter: Math.round(s.q / 4), status: r.cracked ? 'decrypts, but an attacker solves for the secret: no security' : r.ok ? 'decrypts correctly, and the attacker\'s algebra fails' : 'decryption FAILS: the noise passed q/4' }; },
      cap: 'Result: **{status}**. The total noise in d is E; it must stay under q/4 ≈ {quarter}.',
      draw: (f, s) => {
        const r = s.r;
        return V([
          eqTable(r, s, { hi: { 1: 'blu', 2: 'blu', 4: 'blu' } }),
          Lines(`ciphertext = sum of rows 1, 2, 4:  u = (${r.u[0]}, ${r.u[1]}),  v = ${r.v}`, { size: 12.5, mono: true }),
          Lines(`key holder: d = v − u·s mod ${s.q} = ${r.d}`, { size: 12.5, mono: true, cls: 'bold' }),
          decodeLine(s.q, r.d, r.ok),
          Box([`attacker\'s algebra on rows 1–2: s = (${r.g1}, ${r.g2})`], { size: 12, mono: true, cls: r.cracked ? 'acc' : '', sub: r.cracked ? 'correct: with E = 0 the scheme is plain algebra' : 'wrong', wrap: 400 }),
        ], { gap: 10, align: 'left' });
      },
      art: { title: 'toy_lwe.py: the numbers in the picture', lang: 'py', body: pyLWE, hl: (s) => [0, 1, 2, 14, 20] },
      controlsTop: true,
      note: 'Toy sizes and a fixed noise pattern (+E, −E, 0, +E) so the numbers can be checked by hand; real schemes draw fresh random noise for every key and every message.',
    });
    st({
      text: 'As the noise grows past a quarter of the modulus, the decoded bit flips: with q = 97 and bit 1, noise 24 still decrypts and noise 25 does not.',
      title: 'Secret (3, 7), modulus 97, sending bit 1 (example)',
      frames: [0, 1, 12, 24, 25, 48].map((E) => {
        const r = lwe(3, 7, E, 97, 1);
        return { cap: `Noise E = ${E}: d = ${r.d}, read as bit ${r.dec}. ` + (E === 0 ? 'Decrypts, but without noise the attacker\'s algebra finds the secret.' : r.ok ? 'Decrypts correctly; d is within 24.25 of 48.5.' : 'Decryption fails: d is more than 24.25 away from 48.5.'), ms: 2200, E };
      }),
      draw: (f) => {
        const E = [0, 1, 12, 24, 25, 48][f], r = lwe(3, 7, E, 97, 1);
        return V([T(`noise E = ${E}`, { size: 15, cls: 'bold ' + (r.ok ? '' : 'accT'), mono: true }), decodeLine(97, r.d, r.ok), T(r.ok ? 'bit 1 received' : 'bit 0 received: wrong', { size: 13, cls: r.ok ? 'bold bluT' : 'bold accT' })], { gap: 8 });
      },
      art: { title: 'noise_sweep.py', lang: 'py', body: 'q, s, bit = 97, (3, 7), 1\nA = [(12, 45), (60, 8), (33, 71), (90, 25)]\nfor E in (0, 1, 12, 24, 25, 48):\n    e = [E, -E, 0, E]\n    b = [(a1*s[0] + a2*s[1] + ei) % q for (a1, a2), ei in zip(A, e)]\n    u = [(A[0][j] + A[1][j] + A[3][j]) % q for j in (0, 1)]\n    v = (b[0] + b[1] + b[3] + bit * (q // 2)) % q\n    d = (v - u[0]*s[0] - u[1]*s[1]) % q\n    print(E, d, 1 if q/4 < d < 3*q/4 else 0)\n# 0 48 1\n# 1 49 1\n# 12 60 1\n# 24 72 1\n# 25 73 0\n# 48 96 0' },
    });
    st({
      text: 'The toy has 2 secret numbers, so trying all 97 × 97 = 9,409 candidates breaks it; with {n} secret coefficients each between −2 and 2 ([[mlkem|ML-KEM-768]] has 768 such coefficients), the count of candidates has {digits} digits[^fips203].',
      title: 'Number of possible secrets',
      state: { n: 768 },
      controls: [{ k: 'n', type: 'range', min: 2, max: 1024, step: 2, label: 'Secret coefficients n', fmt: (v) => String(v) }],
      calc: (s) => ({ digits: Math.floor(s.n * Math.log10(5)) + 1, kem: s.n === 512 ? 'ML-KEM-512 has 512 (each between −3 and 3)' : s.n === 768 ? 'ML-KEM-768 has 768' : s.n === 1024 ? 'ML-KEM-1024 has 1,024' : 'ML-KEM uses 512, 768 or 1,024' }),
      cap: '5^{n} candidates: **{digits} digits**. {kem}. Lattice attacks do far better than trying every key, which is why [[nist]] rates ML-KEM-768 by comparison with an [[aes|AES-192]] key search (category 3)[^ir8547].',
      draw: (f, s) => H([Stat(String(s.digits), 'digits in the number of possible secrets', { cls: s.n >= 512 ? 'blu' : 'acc' }), Stat(String(s.n), 'secret coefficients', {})], { gap: 40 }),
      art: { title: 'count.py', lang: 'py', body: (s) => `n = ${s.n}                          # secret coefficients, each in -2..2\nprint(len(str(5 ** n)), "digits")   # ${s.digits} digits` },
    });
    q({ q: 'In the toy with q = 97, the key holder computes d = 60 after receiving a ciphertext. Which bit was most likely sent?', choices: ['Bit 0', 'Bit 1', 'Cannot tell'], a: 1, why: '60 lies between q/4 ≈ 24.25 and 3q/4 ≈ 72.75, so it is closest to q/2 ≈ 48.5: bit 1 with noise 12.', hints: ['Bit 0 would put d near 0 or near 97.', '', 'The decoding rule always gives an answer; the question is whether the noise was small enough for it to be right.'] });
    q({ q: 'Why does a Learning With Errors scheme need noise that is neither zero nor large?', a: 'With zero noise the equations are plain linear algebra, and anyone solves for the secret from two of them. With noise above about q/4 (summed over the equations used), the key holder decodes the wrong bit. The designers choose noise in between: big enough to defeat algebra, small enough that decryption almost never fails.' });

    // ================================================================ 3
    ch('ML-KEM: agreeing on a key (FIPS 203)');
    const DH = [{ a: 0, b: 0, self: 'pick a; A = a·G' }, { a: 0, b: 1, label: 'A (32 bytes)' }, { a: 1, b: 1, self: 'pick b; K = b·A', left: true }, { a: 1, b: 0, label: 'B (32 bytes)', ret: true }, { a: 0, b: 0, self: 'K = a·B' }];
    const KEMM = [{ a: 0, b: 0, self: 'KeyGen → ek, dk' }, { a: 0, b: 1, label: 'ek (1,184 bytes)' }, { a: 1, b: 1, self: 'Encaps(ek) → K, ct', left: true }, { a: 1, b: 0, label: 'ct (1,088 bytes)', ret: true }, { a: 0, b: 0, self: 'Decaps(dk, ct) → K' }];
    const LANES = [['Browser', null, 'laptop'], ['Server', null, 'server']];
    st({
      text: 'A [[kem]] replaces [[dh]]: instead of both sides sending independent 32-byte public keys, the client sends an encapsulation key and the server answers with a ciphertext that only the client\'s decapsulation key opens[^rfc7748][^fips203].',
      title: 'X25519 Diffie-Hellman (top) and ML-KEM-768 (bottom), message by message',
      frames: [
        { cap: 'Each side starts from fresh random secrets. With a KEM, the client runs KeyGen: ek is public, dk stays private.', hl: [0] },
        { cap: 'The client sends its public value: 32 bytes for X25519, 1,184 bytes for an [[mlkem|ML-KEM-768]] encapsulation key.', hl: [0] },
        { cap: 'The difference: a Diffie-Hellman server picks its own secret; a KEM server runs Encaps on the client\'s key, producing the shared secret K and a ciphertext.', hl: [1] },
        { cap: 'The server replies: 32 bytes for X25519, a 1,088-byte ciphertext for ML-KEM-768.', hl: [1] },
        { cap: 'The client recovers the same secret: a·B for X25519, Decaps(dk, ct) for ML-KEM. Both now hold a 32-byte K.', hl: [2] },
      ],
      draw: (f) => V([
        T('Diffie-Hellman (X25519)', { size: 12.5, cls: 'bold dim' }), Seq(LANES, DH, f, { gx: 230, rh: 30 }),
        T('Key encapsulation (ML-KEM-768)', { size: 12.5, cls: 'bold dim' }), Seq(LANES, KEMM, f, { gx: 230, rh: 30 }),
      ], { gap: 6, align: 'left' }),
      art: { title: 'The three ML-KEM algorithms (FIPS 203, Section 7)', lang: 'text', body: 'KeyGen()       -> (ek, dk)\nEncaps(ek)     -> (K, c)\nDecaps(dk, c)  -> K\'\n\nek: encapsulation key (public); dk: decapsulation key (private); K: 32-byte shared secret key; c: ciphertext. K\' equals K unless the ciphertext was altered or decapsulation failed.' },
    });
    const PS = { 512: { k: 2, ek: 800, dk: 1632, ct: 768, cat: 1, fail: '2^-138.8' }, 768: { k: 3, ek: 1184, dk: 2400, ct: 1088, cat: 3, fail: '2^-164.8' }, 1024: { k: 4, ek: 1568, dk: 3168, ct: 1568, cat: 5, fail: '2^-174.8' } };
    st({
      text: '[[mlkem]] comes in three sizes; [[nist]] recommends ML-KEM-768 as the default, and [[nsa]] requires ML-KEM-1024 in national security systems[^fips203][^ir8547][^cnsafaq].',
      title: 'ML-KEM parameter sets, sizes in bytes (click a row)',
      state: { ps: 768 },
      calc: (s) => { const p = PS[s.ps]; return { p, x: Math.round(p.ek / 32), who: s.ps === 768 ? 'NIST\'s default' : s.ps === 1024 ? 'required by [[cnsa2]]' : 'security category 1' }; },
      cap: 'ML-KEM-{ps} ({who}): the encapsulation key is **{x} times** the size of an X25519 public key.',
      draw: (f, s) => V([
        Table([['', 'encaps. key', 'decaps. key', 'ciphertext', 'shared secret', 'category'], ...[512, 768, 1024].map((n) => ['ML-KEM-' + n, fmt(PS[n].ek), fmt(PS[n].dk), fmt(PS[n].ct), '32', String(PS[n].cat)].map((c, j) => ({ s: c, set: ['ps', n], b: j === 0, mono: j > 0, cls: s.ps === n ? 'blu' : '' })))], { colW: [104, 72, 72, 90, 64, 74] }),
        Bars([{ label: 'X25519 public key', v: 32, text: '32' }, { label: `ML-KEM-${s.ps} encaps. key`, v: s.p.ek, text: fmt(s.p.ek), cls: 'blu' }, { label: `ML-KEM-${s.ps} ciphertext`, v: s.p.ct, text: fmt(s.p.ct), cls: 'blu' }], { max: 1600, width: 220 }),
      ], { gap: 14, align: 'left' }),
      art: { title: 'FIPS 203, Table 3: sizes in bytes', lang: 'text', body: '              ek     dk     ct  secret\nML-KEM-512    800   1632    768     32\nML-KEM-768   1184   2400   1088     32\nML-KEM-1024  1568   3168   1568     32\n\nek: encapsulation key, dk: decapsulation key, ct: ciphertext, secret: shared secret key.', hl: (s) => [{ 512: 1, 768: 2, 1024: 3 }[s.ps]] },
    });
    st({
      text: 'An [[mlkem]] encapsulation key is k polynomials of 256 coefficients at 12 bits each, plus a 32-byte seed that regenerates the public matrix, so it is 384k + 32 bytes[^fips203].',
      title: 'Inside an encapsulation key (click a size)',
      state: { k: 3 },
      controls: [{ k: 'k', type: 'choice', label: 'Parameter set', options: [[2, 'ML-KEM-512 (k = 2)'], [3, 'ML-KEM-768 (k = 3)'], [4, 'ML-KEM-1024 (k = 4)']] }],
      calc: (s) => ({ ek: 384 * s.k + 32, ct: 32 * ((s.k === 4 ? 11 : 10) * s.k + (s.k === 4 ? 5 : 4)) }),
      cap: 'Encapsulation key: 384 × {k} + 32 = **{ek} bytes**. Ciphertext: {ct} bytes.',
      draw: (f, s) => V([Split([...Array(s.k)].map((_, i) => ({ label: `polynomial ${i + 1}: 384 B`, v: 384, cls: ['blu', 'ink', 'blu', 'ink'][i] })).concat([{ label: '', v: 32, cls: 'acc' }]), { width: 480, pct: false, stagger: true }), T('last 32 bytes: the seed ρ that regenerates A', { size: 12, cls: 'accT' })], { gap: 2, align: 'right' }),
      art: { title: 'sizes.py: FIPS 203 sizes from the parameters', lang: 'py', body: 'for name, k, du, dv in [("ML-KEM-512", 2, 10, 4), ("ML-KEM-768", 3, 10, 4), ("ML-KEM-1024", 4, 11, 5)]:\n    ek = 384 * k + 32          # k polynomials x 256 coefficients x 12 bits, + 32-byte seed\n    dk = 768 * k + 96          # decryption key, a copy of ek, a hash of ek, and the value z\n    ct = 32 * (du * k + dv)    # compressed: du bits per coefficient for u, dv bits for v\n    print(name, ek, dk, ct)\n# ML-KEM-512 800 1632 768\n# ML-KEM-768 1184 2400 1088\n# ML-KEM-1024 1568 3168 1568', hl: (s) => [{ 2: 5, 3: 6, 4: 7 }[s.k]] },
    });
    st({
      text: '[[mlkem]] chooses its noise so that decryption fails rarely: about once in 2^{164.8} key exchanges for ML-KEM-768, against once in 2^{138.8} for ML-KEM-512[^fips203].',
      title: 'Decapsulation failure rates (FIPS 203, Table 1)',
      state: { ps: 768 },
      cap: (s) => `ML-KEM-${s.ps}: a failure about once in **2^{${PS[s.ps].fail.slice(3)}}** exchanges. In the toy, the same failure happened whenever the noise passed q/4.`,
      draw: (f, s) => Table([['Parameter set (click)', 'Failure rate', 'As a decimal'], ...[512, 768, 1024].map((n) => [{ s: 'ML-KEM-' + n, b: true, set: ['ps', n] }, { s: PS[n].fail, mono: true, set: ['ps', n] }, { s: { 512: '≈ 1.6e-42', 768: '≈ 2.5e-50', 1024: '≈ 2.4e-53' }[n], mono: true, set: ['ps', n] }])], { colW: [160, 120, 130], hi: { [[512, 768, 1024].indexOf(s.ps) + 1]: 'blu' } }),
      art: { title: 'rates.py', lang: 'py', body: 'for name, e in [("ML-KEM-512", 138.8), ("ML-KEM-768", 164.8), ("ML-KEM-1024", 174.8)]:\n    print(name, f"{2 ** -e:.1e}")\n# ML-KEM-512 1.6e-42\n# ML-KEM-768 2.5e-50\n# ML-KEM-1024 2.4e-53' },
    });
    q({ q: 'A vendor says its VPN "supports ML-KEM" and uses ML-KEM-512. A state agency must follow NIST\'s default recommendation. What should it ask for?', choices: ['ML-KEM-512 is fine; all three sets are the same', 'ML-KEM-768', 'RSA-4096'], a: 1, why: 'NIST IR 8547 recommends ML-KEM-768 as the default parameter set; 512 is category 1, 768 category 3.', hints: ['The sets differ in security category: 1, 3 and 5.', '', 'A bigger RSA key does not help against a quantum computer.'] });

    // ================================================================ 4
    ch('Hybrid key exchange in TLS 1.3');
    const KS = {
      client: [{ b: '11 EC', label: 'group', sub: '4588' }, { b: '04 C0', label: 'length', sub: '1,216' }, { b: '5a 03 c7 … e1', label: 'ML-KEM-768 key', sub: '1,184 bytes' }, { b: '9f … 4b', label: 'X25519', sub: '32 bytes' }],
      server: [{ b: '11 EC', label: 'group', sub: '4588' }, { b: '04 60', label: 'length', sub: '1,120' }, { b: 'c2 8e 10 … 7d', label: 'ML-KEM ciphertext', sub: '1,088 bytes' }, { b: '31 … a6', label: 'X25519', sub: '32 bytes' }],
    };
    const KSCAP = [
      'Group 0x11EC (4588) is X25519MLKEM768 in the IANA registry, marked Recommended[^rfc10024].',
      'Two length bytes: 0x04C0 = 1,216 for the client share, 0x0460 = 1,120 for the server share[^rfc10024].',
      'The ML-KEM part comes first, even though the name puts X25519 first: RFC 10024 says the order is reversed "due to historical reasons"[^rfc10024].',
      'The classical X25519 part: 32 bytes, as in every TLS 1.3 handshake before hybrids[^rfc7748].',
    ];
    st({
      text: 'In the hybrid [[hybrid|X25519MLKEM768]] ([[rfc|RFC]] 10024, August 2026), the client\'s [[keyshare]] is 1,216 bytes (a 1,184-byte ML-KEM-768 key plus a 32-byte X25519 key) and the server\'s is 1,120 bytes[^rfc10024].',
      title: 'The key_share entry, byte by byte (example bytes; … marks bytes left out)',
      state: { side: 'client', fld: 2 },
      controls: [{ k: 'side', type: 'choice', label: 'Sent by', options: [['client', 'Client (ClientHello)'], ['server', 'Server (ServerHello)']] }],
      calc: (s) => ({ total: s.side === 'client' ? '1,216' : '1,120' }),
      cap: (s) => KSCAP[s.fld] + ' Click a field.',
      draw: (f, s) => Bytes(KS[s.side].map((x, i) => ({ ...x, set: ['fld', i] })), { on: s.fld, perRow: 12 }),
      art: { title: 'RFC 10024, Section 4', lang: 'text', body: 'The size of the client share is 1216 bytes (1184 bytes for the ML-KEM part and 32 bytes for X25519).\nThe size of the server share is 1120 bytes (1088 bytes for the ML-KEM part and 32 bytes for X25519).\nFor X25519MLKEM768, the shared secret is the concatenation of the ML-KEM shared secret and the X25519 shared secret. The shared secret is 64 bytes.', hl: (s) => (s.side === 'client' ? [0] : [1]) },
    });
    const HS = [
      { a: 0, b: 1, label: 'ClientHello + key_share (1,216 B)' },
      { a: 1, b: 1, self: 'Encaps + X25519', left: true },
      { a: 1, b: 0, label: 'ServerHello + key_share (1,120 B)', ret: true },
      { a: 0, b: 0, self: 'Decaps + X25519' },
      { a: 0, b: 0, self: 'secret = ML-KEM ‖ X25519 (64 B)' },
      { a: 1, b: 0, label: 'Certificate, CertificateVerify', ret: true },
    ];
    st({
      text: 'In a [[tls]] 1.3 handshake with [[hybrid|X25519MLKEM768]], both sides end with a 64-byte secret, the [[mlkem]] secret followed by the X25519 secret, which TLS feeds to its key derivation[^rfc10024].',
      title: 'A TLS 1.3 handshake with the hybrid group',
      frames: [
        { cap: 'The [[clienthello]] carries an ML-KEM-768 encapsulation key and an X25519 public key in one key share.' },
        { cap: 'The server encapsulates to the ML-KEM key and does its half of X25519. It must first check the encapsulation key as [[fips|FIPS]] 203 requires[^rfc10024].' },
        { cap: 'The ServerHello carries the ML-KEM ciphertext and the server\'s X25519 public key.' },
        { cap: 'The client decapsulates and completes X25519.' },
        { cap: 'Both sides hold the same 64 bytes: 32 from ML-KEM, then 32 from X25519. Everything after this point is encrypted.' },
        { cap: 'The server proves its identity with a certificate and a signature. Those are still classical ([[ecdsa]] or [[rsa]]) in December 2026.', ms: 2800 },
      ],
      draw: (f) => Seq(LANES, HS, f, { gx: 270, rh: 34 }),
      art: { title: 'IANA TLS Supported Groups entries (RFC 10024, Section 7)', lang: 'text', body: 'Value  Description         Recommended\n4587   SecP256r1MLKEM768   N\n4588   X25519MLKEM768      Y\n4589   SecP384r1MLKEM1024  N', hl: [2] },
    });
    st({
      text: 'A hybrid session stays secret as long as either algorithm holds: an attacker who records the handshake must break both [[mlkem]] and [[x25519]] to recover the 64-byte secret[^rfc10024][^ir8547].',
      title: 'What an attacker who recorded the handshake can do',
      state: { kemBroken: false, xBroken: true },
      controls: [{ k: 'xBroken', type: 'toggle', label: 'X25519 broken (a CRQC exists)' }, { k: 'kemBroken', type: 'toggle', label: 'ML-KEM broken' }],
      calc: (s) => ({ res: s.kemBroken && s.xBroken ? 'the attacker reads the session' : 'the session stays secret' }),
      cap: 'Result: **{res}**. A recorded session protected by X25519 alone falls as soon as X25519 does: [[hndl]].',
      draw: (f, s) => V([
        H([Box(['ML-KEM-768 secret', '32 bytes'], { w: 170, cls: s.kemBroken ? 'acc' : 'blu', sub: s.kemBroken ? 'known to attacker' : 'unknown' }), Box(['X25519 secret', '32 bytes'], { w: 170, cls: s.xBroken ? 'acc' : 'blu', sub: s.xBroken ? 'known to attacker' : 'unknown' })], { gap: 20 }),
        Arrow({ dir: 'down', len: 26, label: 'concatenate, then derive keys' }),
        Box(['session keys'], { w: 200, cls: s.kemBroken && s.xBroken ? 'acc' : 'blu', sub: s.kemBroken && s.xBroken ? 'attacker can derive them' : 'attacker cannot derive them' }),
      ], { gap: 6 }),
      art: { title: 'NIST IR 8547, Section 3.2', lang: 'text', body: 'These hybrid solutions are typically designed to remain secure if at least one of the component algorithms is secure.\n... hybrid solutions are typically expected to be temporary measures that lead to a second transition to cryptographic tools that use only PQC algorithms.', hl: [0] },
    });
    const KEX = { X25519: [32, 32], X25519MLKEM768: [1216, 1120], SecP384r1MLKEM1024: [1665, 1665] };
    const SIG = { 'ECDSA P-256': [65, 64], 'RSA-2048': [256, 256], 'ML-DSA-44': [1312, 2420], 'ML-DSA-65': [1952, 3309], 'SLH-DSA-128s': [32, 7856], 'Falcon-512': [897, 666] };
    st({
      text: 'The key shares, public keys and signatures in one [[tls]] 1.3 handshake add up to 386 bytes with X25519 and [[ecdsa]] P-256, and to {total} bytes with {kex} and {sig}, of which the server sends {server}.',
      title: 'Public-key bytes in one TLS 1.3 handshake (leaf + intermediate certificate)',
      state: { kex: 'X25519MLKEM768', sig: 'ML-DSA-44' },
      controls: [
        { k: 'kex', type: 'choice', label: 'Key exchange', options: Object.keys(KEX).map((k) => [k, k]) },
        { k: 'sig', type: 'choice', label: 'Signatures', options: Object.keys(SIG).map((k) => [k, k === 'Falcon-512' ? 'FN-DSA-512 (not yet standardized)' : k]) },
        { type: 'button', label: 'Classical (2024)', set: { kex: 'X25519', sig: 'ECDSA P-256' } },
      ],
      calc: (s) => { const c = KEX[s.kex][0], sv = KEX[s.kex][1] + 2 * SIG[s.sig][0] + 3 * SIG[s.sig][1]; return { client: c, server: sv, total: c + sv, fits: sv <= 14600 ? 'fit within' : 'do not fit within' }; },
      cap: 'The server\'s public-key bytes **{fits}** the 14,600 bytes a server may send before the client\'s first acknowledgment under [[rfc|RFC]] 6928\'s 10-packet initial window[^rfc6928]; certificate names, extensions and transparency signatures add more.',
      draw: (f, s) => Bars([
        { label: 'Client → server', v: s.client, text: fmt(s.client) },
        { label: 'Server → client', v: s.server, text: fmt(s.server), cls: s.server > 14600 ? 'acc' : 'blu' },
        { label: '10-packet window', v: 14600, text: '14,600', cls: 'off' },
      ], { max: 26000, width: 240 }),
      art: { title: 'handshake_bytes.py', lang: 'py', body: (s) => `KEX = {"X25519": (32, 32), "X25519MLKEM768": (1216, 1120),\n       "SecP384r1MLKEM1024": (1665, 1665)}           # (client share, server share)\nSIG = {"ECDSA P-256": (65, 64), "RSA-2048": (256, 256),\n       "ML-DSA-44": (1312, 2420), "ML-DSA-65": (1952, 3309),\n       "SLH-DSA-128s": (32, 7856), "Falcon-512": (897, 666)}   # (public key, signature)\nkex, sig = "${s.kex}", "${s.sig}"\nclient = KEX[kex][0]\nserver = KEX[kex][1] + 2 * SIG[sig][0] + 3 * SIG[sig][1]   # 2 certificate keys, 3 signatures\nprint(client, server, client + server)   # ${s.client} ${s.server} ${s.total}`, hl: [5, 8] },
      note: 'Three signatures: the intermediate [[ca|CA]] signs the leaf certificate, the root signs the intermediate, and the server signs the handshake (CertificateVerify). Sizes from [[fips|FIPS]] 203, 204, 205, RFC 10024 and the Falcon specification; classical sizes are raw values, and ECDSA signatures grow by up to 8 bytes when DER-encoded.',
    });
    st({
      text: 'Hybrid key exchange is already the default in major software: OpenSSL 3.5 offers [[hybrid|X25519MLKEM768]] first, Chrome has used [[mlkem]] since version 131, and about 73% of human HTTPS connections to Cloudflare were post-quantum in December 2026, up from about 60% in January[^openssl35][^chromepol][^radar].',
      title: 'Share of human HTTPS connections to Cloudflare with post-quantum key agreement',
      draw: () => V([Split([{ label: 'post-quantum (X25519MLKEM768)', v: 73, cls: 'blu' }, { label: 'classical only', v: 27, cls: 'off' }], { width: 460 }), T('December 2026 (about 60% in January 2026)', { size: 12, cls: 'dim' })], { gap: 6, align: 'left' }),
      art: { title: 'A Python 3.15 client with default settings (OpenSSL 3.5.7), connecting to our own test server', lang: 'py', body: 'import socket, ssl\nctx = ssl.create_default_context(cafile="test-root.pem")   # our test CA\nwith socket.create_connection(("localhost", 8443)) as raw:\n    with ctx.wrap_socket(raw, server_hostname="localhost") as tls:\n        print(tls.version(), tls.cipher()[0], tls.group())\n# TLSv1.3 TLS_AES_256_GCM_SHA384 X25519MLKEM768', hl: [5] },
      note: 'SSLSocket.group() is new in Python 3.15[^pydoc]. The 73% counts connections from browsers to Cloudflare; it says nothing about VPNs, internal applications or industrial devices.',
    });
    st({
      text: 'The hybrid key share makes the [[clienthello]] about 1 KB bigger, enough to need two packets; Chrome found [[middlebox]] products that failed on the larger message and measured a 4% rise in median handshake latency on desktop[^chromium23][^google24].',
      title: 'ClientHello size, measured with Python 3.15 and OpenSSL 3.5.7',
      state: { hy: true },
      controls: [{ k: 'hy', type: 'toggle', label: 'Offer the hybrid key share' }],
      calc: (s) => ({ size: s.hy ? 1531 : 517, pk: s.hy ? 'two packets on a link with a 1,500-byte limit' : 'one packet' }),
      cap: '[[clienthello]] record: **{size} bytes**, {pk}.',
      draw: (f, s) => Bars([{ label: 'ClientHello', v: s.size, text: fmt(s.size) + ' B', cls: s.hy ? 'acc' : 'blu' }, { label: 'One packet (typical)', v: 1500, text: '1,500 B', cls: 'off' }], { max: 1700, width: 240 }),
      art: { title: 'hello_size.py (Python 3.15)', lang: 'py', body: 'import ssl\ndef client_hello_size(groups=None):\n    ctx = ssl.create_default_context()\n    if groups:\n        ctx.set_groups(groups)\n    out = ssl.MemoryBIO()\n    tls = ctx.wrap_bio(ssl.MemoryBIO(), out, server_hostname="www.alder-county.example")\n    try:\n        tls.do_handshake()          # writes the ClientHello, then waits for a reply\n    except ssl.SSLWantReadError:\n        pass\n    return len(out.read())          # bytes on the wire, with the 5-byte record header\nprint(client_hello_size())          # 1531   (X25519MLKEM768 + X25519 shares)\nprint(client_hello_size("X25519"))  # 517', hl: (s) => [s.hy ? 12 : 13] },
    });
    q({ q: 'A county\'s TLS-inspecting firewall drops some connections from new browsers but not from old ones. What is the most likely cause?', choices: ['The browsers use AES-256', 'The firewall mishandles the larger hybrid ClientHello', 'ML-KEM is broken'], a: 1, why: 'Hybrid key shares push the ClientHello past one packet; Chrome found middleboxes with hard-coded size limits that failed on it. The fix is a firewall update, not turning off post-quantum key exchange.', hints: ['AES-256 is not new and does not change message sizes.', '', 'Nothing in the symptoms points to a cryptographic break; old clients work because they send small ClientHellos.'] });

    // ================================================================ 5
    ch('Signatures: ML-DSA and SLH-DSA');
    const DSA = { 44: [2560, 1312, 2420, 2], 65: [4032, 1952, 3309, 3], 87: [4896, 2592, 4627, 5] };
    st({
      text: '[[mldsa]] signatures are 2,420 to 4,627 bytes and public keys 1,312 to 2,592 bytes, against 64 and 32 bytes for Ed25519[^fips204][^rfc8032].',
      title: 'Signature and public-key sizes in bytes (click a parameter set)',
      state: { ds: 65 },
      calc: (s) => ({ p: DSA[s.ds], cat: DSA[s.ds][3], ratio: Math.round(DSA[s.ds][2] / 64) }),
      cap: 'ML-DSA-{ds} (category {cat}): its signature is **{ratio} times** an Ed25519 signature.',
      draw: (f, s) => V([
        Table([['', 'private key', 'public key', 'signature', 'category'], ...[44, 65, 87].map((n) => ['ML-DSA-' + n, fmt(DSA[n][0]), fmt(DSA[n][1]), fmt(DSA[n][2]), String(DSA[n][3])].map((c, j) => ({ s: c, set: ['ds', n], b: j === 0, mono: j > 0, cls: s.ds === n ? 'blu' : '' }))), ['Ed25519', '32', '32', '64', '–'].map((c, j) => ({ s: c, b: j === 0, mono: j > 0 }))]),
        Bars([{ label: 'Ed25519 signature', v: 64, text: '64' }, { label: `ML-DSA-${s.ds} signature`, v: s.p[2], text: fmt(s.p[2]), cls: 'blu' }], { max: 4700, width: 220 }),
      ], { gap: 14, align: 'left' }),
      art: { title: 'FIPS 204, Table 2: sizes in bytes', lang: 'text', body: '            private  public  signature\nML-DSA-44      2560    1312       2420\nML-DSA-65      4032    1952       3309\nML-DSA-87      4896    2592       4627', hl: (s) => [{ 44: 1, 65: 2, 87: 3 }[s.ds]] },
    });
    const SLH = { '128s': [32, 7856, 1], '128f': [32, 17088, 1], '192s': [48, 16224, 3], '192f': [48, 35664, 3], '256s': [64, 29792, 5], '256f': [64, 49856, 5] };
    st({
      text: '[[slhdsa]] turns the trade-off around: its public keys are only {pk} bytes but a signature at category {cat} is {sig} bytes, because its security rests on nothing but a hash function[^fips205].',
      title: 'SLH-DSA signature sizes (all 12 parameter sets: SHA2 and SHAKE versions are the same size)',
      state: { lvl: '128', var: 's' },
      controls: [
        { k: 'lvl', type: 'choice', label: 'Security', options: [['128', '128 (category 1)'], ['192', '192 (category 3)'], ['256', '256 (category 5)']] },
        { k: 'var', type: 'choice', label: 'Variant', options: [['s', 's: small signatures'], ['f', 'f: fast signing']] },
      ],
      calc: (s) => { const p = SLH[s.lvl + s.var]; return { pk: p[0], sig: fmt(p[1]), cat: p[2], name: `SLH-DSA-SHA2-${s.lvl}${s.var}` }; },
      cap: '{name}: public key {pk} bytes, signature **{sig} bytes**. The "f" sets sign faster but produce signatures 1.7 to 2.2 times as large.',
      draw: (f, s) => Bars(Object.entries(SLH).map(([k, p]) => ({ label: 'SLH-DSA-' + k, v: p[1], text: fmt(p[1]), cls: k === s.lvl + s.var ? 'blu' : '' })).concat([{ label: 'ML-DSA-65', v: 3309, text: '3,309', cls: 'off' }]), { max: 50000, width: 240 }),
      art: { title: 'FIPS 205, Table 2 (SHA2 sets; SHAKE sets are the same size)', lang: 'text', body: '                   category  pk  signature\nSLH-DSA-SHA2-128s     1      32      7856\nSLH-DSA-SHA2-128f     1      32     17088\nSLH-DSA-SHA2-192s     3      48     16224\nSLH-DSA-SHA2-192f     3      48     35664\nSLH-DSA-SHA2-256s     5      64     29792\nSLH-DSA-SHA2-256f     5      64     49856', hl: (s) => [['128s', '128f', '192s', '192f', '256s', '256f'].indexOf(s.lvl + s.var) + 1] },
    });
    const USE = [
      ['Website certificates and TLS handshakes', 'ML-DSA-44 or -65; later Merkle Tree Certificates', 'Every byte is sent on every connection, and the 2,420-byte ML-DSA-44 signature is the smallest in FIPS 204 and FIPS 205[^fips204][^fips205]. Merkle Tree Certificates aim to remove most signatures from the handshake[^chromeblog].'],
      ['Signed documents, email, application updates', 'ML-DSA-65', 'General use where a few kilobytes per signature do not matter; ML-DSA is NIST\'s primary post-quantum signature standard[^nist2024].'],
      ['Firmware of devices that stay in service 15+ years', 'LMS or XMSS, or SLH-DSA', 'In some devices the code that checks firmware signatures cannot be updated after manufacture, so the device should require quantum-resistant signatures from day one if it may still be in use when a CRQC exists[^ir8547]. NSA allows LMS and XMSS for firmware in national security systems[^cnsafaq].'],
      ['A root CA key that signs a few times a year', 'SLH-DSA', 'A 7,856-byte signature costs little when it is made rarely, and SLH-DSA depends only on a hash function, so a break in lattice math would not touch it[^fips205].'],
      ['US national security systems', 'ML-DSA-87; LMS or XMSS for firmware', 'CNSA 2.0 requires ML-DSA-87 and does not approve SLH-DSA for any use in national security systems[^cnsafaq].'],
    ];
    st({
      text: '[[mldsa]] is NIST\'s primary post-quantum signature and [[slhdsa]] its backup[^nist2024]; [[lms|LMS and XMSS]] may be useful for software and firmware signing[^ir8547][^cnsafaq], and SLH-DSA\'s signatures of 7,856 bytes or more cost little where signatures are rare, such as root keys[^fips205].',
      title: 'Which signature where (click a use)',
      state: { use: 2 },
      cap: (s) => USE[s.use][2],
      draw: (f, s) => Table([['Use', 'Fits'], ...USE.map((u, i) => [{ s: u[0], b: true, set: ['use', i], cls: s.use === i ? 'blu' : '' }, { s: u[1], set: ['use', i], cls: s.use === i ? 'blu' : '' }])], { colW: [230, 230] }),
      art: { title: 'NIST IR 8547, Section 2.1.1, on stateful hash-based signatures', lang: 'text', body: 'The security of these schemes relies on the signer to ensure that no individual OTS key is ever used to sign more than one message.\n... stateful HBS schemes are not intended for general use but may be useful for applications like software and firmware signing.', hl: [1] },
    });
    st({
      text: 'On December 3, 2026, [[nist]] said it had assessed new research reported by Anthropic and "remains confident in the security of our post-quantum cryptography standards"[^nistdec3].',
      title: 'NIST statement, December 3, 2026 (excerpt)',
      view: () => `<div style="max-width:470px;font-size:14px;line-height:1.5"><p style="margin:0 0 8px"><b>NIST has assessed the recent research results reported by Anthropic and remains confident in the security of our post-quantum cryptography standards.</b></p><p style="margin:0 0 8px">First, organizations should aggressively accelerate their planned transition to post quantum cryptography (PQC) …</p><p style="margin:0">NIST is assessing the adequacy of current quantum-vulnerable encryption standards and will soon release a revised and more aggressive deprecation timeline …</p></div>`,
      art: { title: 'Two hedges against a break in lattice math', lang: 'text', body: 'ML-KEM, ML-DSA   module lattices\nSLH-DSA          hash functions only\nHQC              error-correcting codes' },
      note: 'NIST\'s statement does not describe the research; the migration lesson covers what the other December 2026 statements said.',
    });
    q({ q: 'A water district is buying controllers expected to run until 2045. Their firmware-signature check is burned into the chip. Which signature should the purchase require?', choices: ['ECDSA P-256, because it is small', 'A quantum-resistant one, such as LMS, XMSS or ML-DSA', 'Any; it can be changed later'], a: 1, why: 'NIST IR 8547 warns that when verification code cannot be updated after manufacture, devices that may outlive the arrival of a quantum computer must require quantum-resistant signatures from the start.', hints: ['P-256 is quantum-vulnerable, and Chrome is already dropping trust in P-256 certificate authorities.', '', 'The check is burned in: it cannot be changed later.'] });

    // ================================================================ 6
    ch('What is not ready yet');
    st({
      text: 'Post-quantum web connections still prove the server\'s identity with classical certificates; Chrome expects [[mtc]] to be available "very early next year" (2027), and Cloudflare plans to issue its first ones in early 2027[^radar][^chromeblog][^leap].',
      title: 'A web connection today and with Merkle Tree Certificates',
      state: { mtc: false },
      controls: [{ k: 'mtc', type: 'toggle', label: 'Merkle Tree Certificates (2027)' }],
      calc: (s) => ({ auth: s.mtc ? 'post-quantum' : 'classical (ECDSA or RSA)' }),
      cap: 'Key exchange: post-quantum. Authentication: **{auth}**.',
      draw: (f, s) => V([
        H([Box(['key exchange', 'X25519MLKEM768'], { w: 180, cls: 'blu', sub: 'post-quantum' }), Box(['authentication', s.mtc ? 'Merkle Tree Certificate' : 'ECDSA / RSA certificate'], { w: 200, cls: s.mtc ? 'blu' : 'acc', sub: s.mtc ? 'post-quantum, few bytes' : 'quantum-vulnerable' })], { gap: 18 }),
      ]),
      art: { title: 'Cloudflare, December 16, 2026', lang: 'text', body: 'Post-quantum connections still rely on classical certificates to prove a site\'s identity.' },
    });
    st({
      text: '[[fndsa]] (planned [[fips|FIPS]] 206) would give much smaller signatures, 666 bytes for Falcon-512, but [[nist]] has not published even a draft, and in September 2026 it proposed specifying the algorithm with fixed-point arithmetic only[^falcon][^fnplan][^csrcfips].',
      title: 'Public key plus signature, in bytes',
      draw: () => Bars([{ label: 'Falcon-512 (planned FN-DSA)', v: 897 + 666, text: '1,563', cls: 'blu' }, { label: 'ML-DSA-44', v: 1312 + 2420, text: '3,732' }, { label: 'Ed25519', v: 96, text: '96', cls: 'off' }], { max: 4000, width: 220 }),
      art: { title: 'NIST\'s FIPS 206 team on pqc-forum, September 28, 2026 (excerpt)', lang: 'text', body: 'we hope to work together with the Falcon team to produce a draft (and eventually a final version) of FIPS 206 that:\n- Specifies a single version of the signing procedure ...\n- Specifies the use of fixed-point arithmetic in both key generation and signing.', hl: [2] },
      note: 'Under the plan, FIPS 206 would approve exactly one version of the signing procedure, validated by exactly matching a set of known-answer test values, and later Special Publications could add others; on September 28, 2026 NIST had not approved any version[^fnplan]. NIST\'s list of FIPS publications, drafts included, did not list FIPS 206 on December 17, 2026[^csrcfips].',
    });
    st({
      text: '[[hqc]], the backup key-encapsulation mechanism, was selected in March 2025 with a draft planned "in about a year"; by December 2026 no draft had been published[^hqcsel][^ir8547][^csrcfips].',
      title: 'Planned and actual (December 2026)',
      draw: () => Table([['Step', 'NIST plan (March 2025)', 'Status, December 2026'], ['Selection', 'March 11, 2025', { s: 'done', cls: 'blu' }], ['Draft for comment', 'about March 2026', { s: 'not published', cls: 'acc' }], ['Final standard', '2027', { s: 'pending', cls: '' }]], { colW: [130, 170, 150] }),
      art: { title: 'NIST IR 8547 (October 2026), Section 4.1.2', lang: 'text', body: 'At this time, ML-KEM is the only approved post-quantum key-establishment scheme based on public-key cryptography.\n... As an alternative to ML-KEM, the algorithm HQC was selected for standardization. After publication, HQC will also be an approved post-quantum key-establishment scheme.', hl: [1] },
    });
    q({ q: 'A vendor advertises "FIPS 206 compliant signatures" in December 2026. What is the right response?', a: 'Ask what exactly they implemented. FIPS 206 had not been published, even as a draft, so nothing could comply with it; NIST also proposed a new plan for the algorithm in September 2026. Ask for ML-DSA (FIPS 204) or SLH-DSA (FIPS 205), which are final.' });

    // ================================================================ 7
    ch('Inside ML-KEM', { detail: true });
    st({
      text: '[[mlkem]] replaces the toy\'s numbers with polynomials of 256 coefficients modulo 3329, arranged in a k × k matrix, so ML-KEM-768 hides 3 × 256 = 768 secret coefficients[^fips203].',
      title: 'The public matrix A: k × k polynomials, each with 256 coefficients',
      state: { k: 3 },
      controls: [{ k: 'k', type: 'choice', label: 'Parameter set', options: [[2, 'ML-KEM-512'], [3, 'ML-KEM-768'], [4, 'ML-KEM-1024']] }],
      calc: (s) => ({ coeffs: s.k * 256, cells: s.k * s.k }),
      cap: 'A has {cells} polynomials; the secret has {k} polynomials = **{coeffs} coefficients**.',
      draw: (f, s) => H([
        Grid([...Array(s.k)].map((_, i) => 'row ' + (i + 1)), [...Array(s.k)].map((_, j) => 'col ' + (j + 1)), [...Array(s.k)].map(() => [...Array(s.k)].map(() => ({ cls: 'blu', s: '256' }))), { cs: 42, cwd: 52 }),
        T('×', { size: 20, cls: 'dim' }),
        Grid([...Array(s.k)].map(() => ''), ['s'], [...Array(s.k)].map(() => [{ cls: 'acc', s: '256' }]), { cs: 42, cwd: 52 }),
        T('+ e', { size: 18, cls: 'accT bold' }),
      ], { gap: 10 }),
      art: { title: 'FIPS 203, Table 2: approved parameter sets', lang: 'text', body: '             k  eta1  eta2  du  dv\nML-KEM-512   2    3     2   10   4\nML-KEM-768   3    2     2   10   4\nML-KEM-1024  4    2     2   11   5\n\nAll three: n = 256 coefficients, q = 3329.', hl: (s) => [s.k - 1] },
    });
    st({
      text: '[[mlkem]] shrinks its ciphertext by rounding each coefficient to du or dv bits; rounding adds a small error, the same kind of noise the decoder already tolerates[^fips203].',
      title: 'Compress and decompress one coefficient (q = 3329)',
      state: { x: 1000, d: 4 },
      controls: [{ k: 'x', type: 'range', min: 0, max: 3328, step: 1, label: 'Coefficient x' }, { k: 'd', type: 'choice', label: 'Bits kept d', options: [[1, '1'], [4, '4 (dv)'], [10, '10 (du)'], [11, '11']] }],
      calc: (s) => { const Q = 3329, y = Math.floor((2 ** (s.d + 1) * s.x + Q) / (2 * Q)) % 2 ** s.d, back = Math.floor((2 * Q * y + 2 ** s.d) / 2 ** (s.d + 1)); const err = Math.min(md(back - s.x, Q), md(s.x - back, Q)); return { y, back, err }; },
      cap: (s) => 'x = {x} → stored as {y} in {d} bits → read back as {back}: off by **{err}**.' + (s.d === 1 ? ' With 1 bit, every value reads back as 0 or 1,665 (about q/2): the toy\'s decoding rule. ML-KEM encodes each message bit this way.' : ''),
      draw: (f, s) => Scale({ min: 0, max: 3329, width: 460, bands: [{ from: 0, to: 3329, label: 'q = 3329 possible values' }], marks: Math.abs(s.x - s.back) < 700 ? [{ v: s.back, label: `${s.x} → ${s.back}`, cls: s.err ? 'acc' : 'blu' }] : [{ v: s.x, label: 'x = ' + s.x, cls: 'blu' }, { v: s.back, label: 'back: ' + s.back, cls: 'acc' }], ticks: [0, 832, 1665, 2497] }),
      art: { title: 'compress.py: FIPS 203 Compress and Decompress, exact integer rounding', lang: 'py', body: (s) => `q = 3329\ndef compress(x, d):   return (2**(d+1) * x + q) // (2*q) % 2**d    # round(2^d * x / q) mod 2^d\ndef decompress(y, d): return (2*q*y + 2**d) // 2**(d+1)            # round(q * y / 2^d)\nx, d = ${s.x}, ${s.d}\ny = compress(x, d)\nprint(y, decompress(y, d))       # ${s.y} ${s.back}`, hl: [5] },
    });
    const FO = [
      { a: 0, b: 0, self: 'm\' = Decrypt(dk, c)' },
      { a: 0, b: 0, self: '(K\', r\') = G(m\' ‖ h)' },
      { a: 0, b: 0, self: 'c\' = Encrypt(ek, m\', r\')' },
      { a: 0, b: 0, self: 'c\' = c ?  → K\'' },
      { a: 0, b: 0, self: 'c\' ≠ c ?  → J(z ‖ c)' },
    ];
    st({
      text: '[[mlkem|ML-KEM\'s]] Decaps re-encrypts what it decrypted and compares the result with the ciphertext it received; on a mismatch it returns a pseudorandom key derived from a secret value z, without signaling an error ("implicit rejection")[^fips203].',
      title: 'ML-KEM.Decaps_internal (FIPS 203, Algorithm 18), step by step',
      frames: [
        { cap: 'Decrypt the ciphertext with the secret key to get the 32-byte message m\'.', hl: [0] },
        { cap: 'Hash m\' with h (the hash of the encapsulation key) to get a candidate key K\' and the randomness r\' the sender should have used.', hl: [1] },
        { cap: 'Encrypt m\' again with r\'. An honest ciphertext reproduces itself exactly.', hl: [3] },
        { cap: 'If c\' equals c, output K\'.', hl: [4] },
        { cap: 'If not, output J(z ‖ c), a key the attacker cannot predict. The handshake then fails later, and the attacker never learns which check failed.', ms: 3000, hl: [2, 5] },
      ],
      draw: (f) => Seq([['Decaps (key holder)', null, 'key']], FO, f, { rh: 34, tw: 210 }),
      art: { title: 'FIPS 203, Algorithm 18 (lines 5 to 10)', lang: 'text', body: '5: m\' <- K-PKE.Decrypt(dk_PKE, c)\n6: (K\', r\') <- G(m\' || h)\n7: Kbar <- J(z || c)\n8: c\' <- K-PKE.Encrypt(ek_PKE, m\', r\')\n9: if c != c\' then\n10:    K\' <- Kbar   ("implicitly reject")', hl: [0] },
    });
    st({
      text: '[[nist]] rates post-quantum parameter sets in five [[seccat|security categories]], each defined by an attack on [[aes|AES]] or [[sha|SHA]] that is at least as hard[^ir8547].',
      title: 'Security categories and the parameter sets in each (NIST IR 8547, Tables 1, 3 and 5)',
      state: { cat: 3 },
      calc: (s) => ({ ex: { 1: 'ML-KEM-512, SLH-DSA-128s/f', 2: 'ML-DSA-44', 3: 'ML-KEM-768, ML-DSA-65, SLH-DSA-192s/f', 4: 'none of the standardized sets', 5: 'ML-KEM-1024, ML-DSA-87, SLH-DSA-256s/f' }[s.cat] }),
      cap: 'Category {cat}: **{ex}**.',
      draw: (f, s) => Table([['Category', 'At least as hard as'], ...[[1, 'AES-128 key search'], [2, 'SHA-256 collision search'], [3, 'AES-192 key search'], [4, 'SHA3-384 collision search'], [5, 'AES-256 key search']].map(([c, t]) => [{ s: String(c), b: true, set: ['cat', c], cls: s.cat === c ? 'blu' : '' }, { s: t, set: ['cat', c], cls: s.cat === c ? 'blu' : '' }])], { colW: [90, 260] }),
    });
    q({ q: 'Interview question: why does TLS migrate key exchange to post-quantum before certificates and signatures?', a: 'Because of harvest now, decrypt later: traffic recorded today can be decrypted whenever its key exchange is broken, so key exchange must be quantum-resistant before an attacker can break it. A signature only has to resist forgery at the moment it is checked, so signatures can move later, as long as they move before a break exists.', why: 'Executive Order 14412 sets that order for high-value federal systems: post-quantum key establishment by the end of 2030, signatures by the end of 2031[^eo14412]. Cloudflare moved its target for full post-quantum protection, authentication included, from 2029 to 2027[^leap].' });
  },
});
