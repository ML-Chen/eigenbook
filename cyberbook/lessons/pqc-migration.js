// Migrating to post-quantum cryptography: deadlines, inventory, prioritizing with Mosca's inequality, crypto agility, vendors.
LESSON({
  id: 'pqc-migration',
  track: 'pqc',
  title: 'Migrating to post-quantum cryptography',
  minutes: 40,
  card: 'The 2027 deadlines for California state entities, how to find the cryptography you run, which systems to move first, and what to ask vendors.',
  summary: 'Who must do what by when, how to inventory TLS, VPN, SSH and certificates, how to rank systems by how long their data must stay secret, and how to keep the next algorithm change cheap.',
  keyPoints: [
    'California state entities must inventory the cryptography of priority systems by February 15, 2027, and by March 8, 2027 move public certificates off P-256 certificate-authority chains and offer [[hybrid|hybrid post-quantum key exchange]] at the network edge[^tl2605].',
    'From March 15, 2027, Chrome rejects public website certificates whose chain includes an [[ecdsa]] P-256 certificate-authority key; in December 2026 about a quarter of unexpired certificates that Chrome trusts were in such chains[^chromeblog][^ccadb].',
    'Federal deadlines follow: post-quantum key establishment for high-value systems by the end of 2030 and signatures by the end of 2031; [[nist]] deprecates RSA and elliptic curves after 2030 and has said earlier dates are coming[^eo14412][^ir8547][^nistdec3].',
    'Move first the systems whose data must stay secret longest, because traffic recorded today can be decrypted later: [[mosca|Mosca\'s inequality]] says a system is exposed when years of secrecy plus years to migrate exceed the years until a quantum computer can break it[^ir8547].',
    'Prefer systems that change algorithms by configuration; equipment with cryptography fixed in hardware or firmware needs a vendor roadmap or replacement, so ask vendors now[^asd][^m2615].',
  ],
  defs: {
    nist: ['NIST', 'US federal agency', 'The National Institute of Standards and Technology. It writes the cryptographic standards (FIPS) and transition schedules, such as NIST IR 8547, that federal agencies must follow and many others adopt.'],
    nsa: ['NSA', 'US federal agency', 'The National Security Agency. It sets the cryptography rules for national security systems (CNSA 2.0) and publishes cybersecurity advisories for everyone.'],
    omb: ['OMB', 'US federal office', 'The Office of Management and Budget in the White House. Its memos, such as M-26-15 on post-quantum migration, tell federal agencies what to do and by when.'],
    nss: ['national security system', 'US system category', 'A federal information system used for intelligence, military command, weapons or classified information. NSA, not NIST or OMB, sets its cryptography rules (CNSA 2.0).'],
    hva: ['High Value Asset', 'US federal system category', 'A federal system or dataset whose compromise would seriously harm national security, the economy or public trust. EO 14412 sets the earliest federal post-quantum deadlines for High Value Assets.'],
    crqc: ['CRQC', 'hypothetical machine', 'Cryptanalytically relevant quantum computer: a quantum computer large and reliable enough to break RSA and elliptic-curve cryptography with Shor\'s algorithm. None is known to exist (December 2026).'],
    hndl: ['harvest now, decrypt later', 'threat', 'Recording encrypted traffic today in order to decrypt it once its key exchange can be broken. Data that must stay secret for years is exposed now, which is why key exchange is migrated before signatures.'],
    mlkem: ['ML-KEM', 'algorithm', 'The post-quantum key-encapsulation mechanism standardized in FIPS 203 (August 2024). ML-KEM-768 is NIST\'s default; ML-KEM-1024 is required in national security systems.'],
    mldsa: ['ML-DSA', 'algorithm', 'The general-purpose post-quantum signature standardized in FIPS 204 (August 2024). Signatures are 2,420 to 4,627 bytes.'],
    x25519: ['X25519', 'algorithm', 'Elliptic-curve Diffie-Hellman key exchange on Curve25519, with 32-byte keys. A quantum computer running Shor\'s algorithm would break it.'],
    hybrid: ['hybrid key exchange', 'design', 'Running a classical key exchange and a post-quantum one in the same handshake and combining the secrets, so the session stays secret if either holds. In TLS 1.3 the common one is X25519MLKEM768 (RFC 10024).'],
    p256: ['P-256', 'elliptic curve', 'The NIST elliptic curve secp256r1, used for ECDSA signatures and ECDH key exchange. Many certificate authorities sign with ECDSA P-256 keys; Chrome stops trusting such CA keys on March 15, 2027.'],
    ecdsa: ['ECDSA', 'algorithm', 'Elliptic Curve Digital Signature Algorithm: the most common signature on web certificates, usually on curve P-256 or P-384. Quantum-vulnerable.'],
    ca: ['certificate authority', 'organization or system', 'An organization or system that signs certificates, vouching that a public key belongs to a name. A root CA signs intermediate CAs, which sign websites\' (leaf) certificates.'],
    leaf: ['leaf certificate', 'certificate', 'The certificate for the website or server itself, at the bottom of the chain; it is signed by an intermediate certificate authority. Chrome\'s P-256 change does not affect the leaf certificate\'s own key.'],
    cnsa2: ['CNSA 2.0', 'algorithm suite', 'NSA\'s Commercial National Security Algorithm Suite 2.0, required in national security systems: ML-KEM-1024, ML-DSA-87, AES-256, SHA-384 or SHA-512, and LMS or XMSS for firmware signing.'],
    cbom: ['CBOM', 'inventory format', 'Cryptographic bill of materials: a machine-readable list of the algorithms, keys, certificates, protocols and libraries a product or system uses. EO 14412 tells CISA and NIST to publish its minimum elements by March 2027.'],
    agility: ['crypto agility', 'design property', 'The ability to change cryptographic algorithms without redesigning the system, for example by editing a configuration list instead of rewriting code. Cal-Secure 2.0 asks state entities to establish it.'],
    mosca: ['Mosca\'s inequality', 'rule of thumb', 'If x is how many years data must stay secret, y how many years migration takes and z how many years until a CRQC exists, then data is exposed when x + y > z. Proposed by Michele Mosca; NIST IR 8547 explains it.'],
    edge: ['network edge', 'network location', 'The devices where outside traffic enters an organization\'s network and its TLS or VPN connections end: load balancers, web application firewalls, VPN gateways, API gateways and content-delivery services.'],
    si: ['SI', 'term', 'Super intelligence: the term the White House, NSA and NIST used in late 2026 for frontier AI models. Their December 2026 statements say "SI companies" disclosed discoveries affecting some cryptography.'],
    tl: ['Technology Letter', 'California policy document', 'A directive from the California Department of Technology to state entities. Technology Letter 26-05 (December 2026) sets the state\'s 2027 cryptography deadlines.'],
    ssh: ['SSH', 'protocol', 'Secure Shell: the encrypted protocol administrators use to log in to servers and network devices. OpenSSH is the most common implementation.'],
    ike: ['IKE', 'protocol', 'Internet Key Exchange: the protocol IPsec VPNs use to agree on keys. Like TLS, it relies on Diffie-Hellman today and needs a post-quantum key exchange.'],
    piv: ['PIV', 'federal identity card', 'Personal Identity Verification: the federal smart-card standard (FIPS 201). The card, readers, middleware and issuing PKI all rely on public-key cryptography.'],
    rsa: ['RSA', 'algorithm', 'The oldest widely used public-key algorithm, used for signatures and, in older protocols, for sending keys. Its security rests on how hard it is to factor large numbers; a CRQC would break it at every key size.'],
    fips: ['FIPS', 'US federal standard', 'Federal Information Processing Standard: a NIST standard that federal systems must follow. FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) are the main post-quantum ones.'],
    ipsec: ['IPsec', 'protocol', 'The protocol suite that encrypts traffic between two networks, or from a remote laptop to a VPN gateway. It agrees on keys with IKE, which today uses Diffie-Hellman and needs a post-quantum replacement.'],
    aes: ['AES', 'algorithm', 'Advanced Encryption Standard (FIPS 197): the symmetric cipher that encrypts the data once a key is agreed. NIST does not expect quantum computers to break it; national security systems must use AES-256.'],
    dsa: ['DSA', 'algorithm', 'Digital Signature Algorithm: an older signature scheme based on discrete logarithms in finite fields. FIPS 186-5 (2023) no longer approves it for creating new signatures.'],
    eddsa: ['EdDSA', 'algorithm', 'Edwards-curve Digital Signature Algorithm, such as Ed25519, approved in FIPS 186-5 (2023). Like ECDSA, it would fall to a quantum computer running Shor\'s algorithm.'],
    ecdh: ['ECDH', 'algorithm', 'Elliptic-curve Diffie-Hellman: two parties combine elliptic-curve key pairs into a shared secret, for example X25519 or P-256 key exchange in TLS. Quantum-vulnerable.'],
    ciso: ['CISO', 'role', 'Chief Information Security Officer. In California, the State CISO decides which encryption counts as "known and suspected weak" under Executive Order N-16-26.'],
    ois: ['OIS', 'California office', 'The Office of Information Security in the California Department of Technology. State entities report cryptography problems to it under Technology Letter 26-05.'],
    rfc: ['RFC', 'standards document', 'Request for Comments: the numbered document series of the Internet Engineering Task Force (IETF), which includes internet standards. For example, RFC 10024 defines hybrid post-quantum key exchange for TLS 1.3.'],
    far: ['FAR', 'federal regulation', 'The Federal Acquisition Regulation: the rules for federal purchasing, including clauses that bind contractors. EO 14412 orders a FAR change requiring contractors to use post-quantum FIPS by the end of 2030.'],
  },
  sources: {
    tl2605: { t: 'Technology Letter 26-05: Retiring Weak Encryption Under Executive Order N-16-26', by: 'California Department of Technology', d: '2026-12', u: 'https://cdt.ca.gov/policy/technology-letters/technology-letter-26-05/' },
    n1626: { t: 'Executive Order N-16-26 (signed)', by: 'Office of Governor Gavin Newsom', d: '2026-12-11', u: 'https://www.gov.ca.gov/wp-content/uploads/2026/12/N-16-26-AI-Implementation.FINAL-SIGNED.pdf' },
    calsecure: { t: 'Cal-Secure 2.0', by: 'California Department of Technology', d: '2026-07', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/07/Cal-Secure-2.0.pdf' },
    eo14412: { t: 'Executive Order 14412: Securing the Nation Against Advanced Cryptographic Attacks', by: 'The White House', d: '2026-06-22', u: 'https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/' },
    m2615: { t: 'M-26-15: Execution of the Migration to Post-Quantum Cryptography', by: 'Office of Management and Budget', d: '2026-06-24', u: 'https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf' },
    ir8547: { t: 'NIST IR 8547: Transition to Post-Quantum Cryptography Standards (final)', by: 'NIST', d: '2026-10-27', u: 'https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf' },
    nistdec3: { t: 'NIST Statement on Implications of Recent Research on Cryptographic Security', by: 'NIST', d: '2026-12-03', u: 'https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security' },
    oncd: { t: 'Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities', by: 'Office of the National Cyber Director, NSA and CISA', d: '2026-12-02', u: 'https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf' },
    nsapr: { t: 'NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems', by: 'NSA', d: '2026-12-02', u: 'https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/' },
    nsacsa: { t: 'Cybersecurity Advisory: Immediate Actions to Push Toward Post-Quantum', by: 'NSA', d: '2026-12', u: 'https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF' },
    cnsafaq: { t: 'Commercial National Security Algorithm Suite 2.0 and Quantum Computing FAQ, version 2.2', by: 'NSA', d: '2026-10', u: 'https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_v2.2.PDF' },
    chromeblog: { t: 'Keeping HTTPS Connections Safe in Chrome', by: 'Google Chrome Security Team', d: '2026-12-03 (updated 2026-12-11)', u: 'https://blog.google/security/keeping-https-connections-safe-in-chrome/' },
    ccadb: { t: 'Chrome Root Program announcement on ECDSA P-256 certificate authorities (CCADB public list)', by: 'Chrome Root Program', d: '2026-12-03', u: 'https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o' },
    rfc10024: { t: 'RFC 10024: Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3', by: 'IETF', d: '2026-08', u: 'https://www.rfc-editor.org/rfc/rfc10024.html' },
    openssl35: { t: 'OpenSSL 3.5 release notes', by: 'OpenSSL Library', d: '2025-04-08', u: 'https://openssl-library.org/news/openssl-3.5-notes/' },
    openssh: { t: 'OpenSSH release notes', by: 'OpenSSH project', d: '2026-11-05', u: 'https://www.openssh.org/releasenotes.html' },
    pydoc: { t: 'ssl: TLS/SSL wrapper for socket objects', by: 'Python Software Foundation', d: '2026-12', u: 'https://docs.python.org/3/library/ssl.html' },
    radar: { t: 'A year in milliseconds: 2026 Radar Year in Review', by: 'Cloudflare', d: '2026-12-16', u: 'https://blog.cloudflare.com/radar-2026-year-in-review/' },
    leap: { t: 'Project Quantum Leap: Cloudflare will be fully post-quantum in 2027', by: 'Cloudflare', d: '2026-12-03', u: 'https://blog.cloudflare.com/project-quantum-leap/' },
    chromium23: { t: 'Protecting Chrome Traffic with Hybrid Kyber KEM', by: 'Chromium Blog', d: '2023-08-10', u: 'https://blog.chromium.org/2023/08/protecting-chrome-traffic-with-hybrid.html' },
    asd: { t: 'Post-quantum questions to ask your vendors', by: 'Australian Signals Directorate\'s Australian Cyber Security Centre, with CISA and NSA', d: '2026-07-16 (reviewed 2026-11-05)', u: 'https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors' },
    gri: { t: 'Quantum Threat Timeline Report 2025', by: 'Global Risk Institute', d: '2026-03-09', u: 'https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/' },
    fips204: { t: 'FIPS 204: Module-Lattice-Based Digital Signature Standard', by: 'NIST', d: '2024-08-13', u: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf' },
  },
  build(ch, st, q) {
    // ---------------------------------------------------------------- helpers
    const fmt = (n) => Number(n).toLocaleString('en-US');
    const yrs = (n) => `${n} ${n === 1 ? 'year' : 'years'}`;
    const TODAY = '2026-12-17';
    const days = (iso) => Math.round((Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) - Date.UTC(2026, 11, 17)) / 864e5);
    const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 12}" text-anchor="${o.anchor || 'start'}" class="${o.cls || ''}">${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
    const pc = (code, comment) => (comment ? (code.length < 40 ? code.padEnd(42) : code + '   ') + '# ' + comment : code);

    // ================================================================ 1
    ch('The deadlines');
    const ALL = ['state', 'local', 'federal', 'vendor'];
    const EV = [
      { d: '2026-12-11', s: 'California Executive Order N-16-26 signed', sub: 'CDT must direct state entities to retire weak encryption; Cal OES coordinates faster upgrades with critical infrastructure operators.', a: ['state', 'local'], src: 'n1626', done: true },
      { d: '2026-12-19', s: 'Proposed FAR rule due (EO 14412)', sub: 'It would require covered federal contractors to comply with NIST\'s post-quantum FIPS by December 31, 2030.', a: ['vendor'], src: 'eo14412', py: 'proposed FAR rule due (EO 14412)' },
      { d: '2027-01-01', s: 'New national security systems: CNSA 2.0', sub: 'NSA expects new deployments to comply with CNSA 2.0.', a: ['nss', 'vendor'], src: 'cnsafaq', py: 'new deployments use CNSA 2.0' },
      { d: '2027-02-15', s: 'Inventory the cryptography of priority systems (TL 26-05)', sub: 'Also assess how long data must stay confidential, and prioritize fixes.', a: ['state'], src: 'tl2605', py: 'inventory of priority systems (TL 26-05)' },
      { d: '2027-03-08', s: 'Hybrid key exchange at the network edge; public certificates off P-256 CA chains; weak cryptography on priority systems replaced (TL 26-05)', a: ['state'], src: 'tl2605', cls: 'acc', py: 'edge, certificates, weak crypto (TL 26-05)' },
      { d: '2027-03-15', s: 'Chrome stops trusting ECDSA P-256 certificate authorities', sub: 'A public website whose chain has a P-256 CA key gets a full-page warning.', a: ALL, src: 'chromeblog', cls: 'acc', py: 'Chrome rejects P-256 CA chains' },
      { d: '2027-03-19', s: 'Minimum elements of a cryptographic bill of materials due (CISA with NIST, EO 14412)', a: ['federal', 'vendor'], src: 'eo14412', py: 'CBOM minimum elements due (EO 14412)' },
      { d: '2027-12-31', s: 'Post-quantum requirements in procurement, contracts, refresh plans and roadmaps (TL 26-05)', a: ['state', 'vendor'], src: 'tl2605', py: 'post-quantum in procurement (TL 26-05)' },
      { d: '2030-01-02', s: 'Federal systems support TLS 1.3 (M-26-15)', a: ['federal'], src: 'm2615', py: 'TLS 1.3 supported (M-26-15)' },
      { d: '2030-12-31', s: 'High Value Assets and high-impact systems use post-quantum key establishment (EO 14412)', a: ['federal'], src: 'eo14412', py: 'HVAs: post-quantum key establishment' },
      { d: '2030-12-31', s: 'Covered contractors comply with post-quantum FIPS (proposed FAR rule)', a: ['vendor'], src: 'eo14412', py: 'contractors: post-quantum FIPS (FAR)' },
      { d: '2030-12-31', s: 'Fielded national security equipment transitioned to CNSA 2.0', a: ['nss'], src: 'cnsafaq', py: 'fielded equipment on CNSA 2.0' },
      { d: '2031-01-01', t: '2031 on', s: 'RSA and elliptic curves deprecated (NIST IR 8547)', sub: 'NIST said on December 3, 2026 that an earlier schedule is coming.', a: ALL, src: 'ir8547', py: 'RSA and ECC deprecated (IR 8547)' },
      { d: '2031-12-31', s: 'High Value Assets and high-impact systems use post-quantum signatures (EO 14412)', a: ['federal'], src: 'eo14412', py: 'HVAs: post-quantum signatures' },
      { d: '2031-12-31', s: 'All national security system cryptography quantum-resistant', a: ['nss'], src: 'cnsafaq', py: 'all NSS cryptography quantum-resistant' },
      { d: '2036-01-01', t: '2036 on', s: 'RSA and elliptic curves disallowed (NIST IR 8547)', a: ALL, src: 'ir8547', py: 'RSA and ECC disallowed (IR 8547)' },
    ];
    const WHO = [['state', 'California state entity'], ['local', 'County, city or utility'], ['federal', 'Federal agency'], ['vendor', 'Vendor or contractor'], ['nss', 'National security system']];
    const WHOL = Object.fromEntries(WHO);
    st({
      text: 'For a California state entity, the next deadlines are February 15, 2027 (inventory the cryptography of priority systems) and March 8, 2027 (hybrid key exchange at the network edge, and public certificates off P-256 certificate-authority chains)[^tl2605].',
      title: 'Post-quantum dates by who must act (click a date)',
      state: { who: 'state', ev: 3 },
      controlsTop: true,
      controls: [{ k: 'who', type: 'choice', label: 'I work for', options: WHO }],
      calc: (s) => {
        const list = EV.map((e, i) => ({ ...e, i })).filter((e) => e.a.includes(s.who));
        const up = list.filter((e) => !e.done);
        const pick = list.find((e) => e.i === s.ev) || up[0];
        return { list, n: up.length, nx: up[0].t || up[0].d, nd: days(up[0].d), pick, whoL: WHOL[s.who] };
      },
      cap: (s) => `**${s.n} dates** ahead for a ${s.who === 'state' ? s.whoL : s.whoL.toLowerCase()}; the next is ${s.nx}, ${s.nd} days after ${TODAY}. Selected: ${s.pick.s}[^${s.pick.src}].`,
      draw: (f, s) => Timeline(s.list.map((e) => ({ t: e.t || e.d, s: e.s, sub: e.sub, cls: e.cls || (e.done ? 'off' : ''), set: ['ev', e.i] })), { on: s.list.findIndex((e) => e.i === s.pick.i), width: 400 }),
      art: { title: 'days_left.py: the dates for the reader you picked', lang: 'py', body: (s) => ['from datetime import date', 'today = date(2026, 12, 17)', `dates = [   # ${s.whoL}`, ...s.list.filter((e) => !e.done).map((e) => `    (date(${+e.d.slice(0, 4)}, ${+e.d.slice(5, 7)}, ${+e.d.slice(8, 10)}), "${e.py}"),`), ']', 'for when, what in dates:', '    print(when, f"{(when - today).days:5} days ", what)', ...s.list.filter((e) => !e.done).map((e) => `# ${e.d} ${String(days(e.d)).padStart(5)} days  ${e.py}`)].join('\n') },
      note: 'Dates for "2031 on" and "2036 on" are the first years after [[nist|NIST]]\'s "deprecated after 2030" and "disallowed after 2035"[^ir8547]. The [[far|FAR]] rule date is when Executive Order 14412 requires the proposal, 180 days after June 22, 2026[^eo14412].',
    });
    const TLR = [
      ['Inventory and assess cryptographic technologies', 'Feb 15, 2027', 'Complete a cryptographic inventory of priority systems by February 15, 2027, identify cryptographic vulnerabilities and legacy technologies, assess long-term data confidentiality requirements, and prioritize remediation efforts.'],
      ['Modernize public certificates and network edge services', 'Mar 8, 2027', 'Transition public certificates away from certificate chains that rely on P-256 certificate authority keys and implement post-quantum hybrid key exchange at the network edge by March 8, 2027, while maintaining the availability and accessibility of state services.'],
      ['Retire weak cryptographic technologies', 'Mar 8, 2027', 'Replace or reconfigure known and suspected weak cryptographic technologies on priority systems by March 8, 2027, in accordance with the state [[ciso|CISO]]\'s determination and established interim measures.'],
      ['Advance post-quantum readiness', 'Dec 31, 2027', 'Incorporate post-quantum cryptographic requirements into technology refresh plans, procurement activities, contractual requirements, departmental roadmaps, and governance documents by December 31, 2027.'],
      ['Support statewide coordination and oversight', 'ongoing', 'Report legacy cryptographic issues, implementation barriers, and systems requiring interim measures to CDT\'s [[ois|OIS]] to support statewide risk management and remediation efforts.'],
    ];
    st({
      text: '[[cdt|CDT]]\'s [[tl|Technology Letter]] 26-05 turns the Governor\'s order into five requirements for state entities, and puts first the systems that face the internet, deliver critical services or hold data that must stay confidential for a long time[^tl2605][^n1626].',
      title: 'Technology Letter 26-05: what state entities must do',
      frames: TLR.map((r) => ({ cap: `"${r[2]}"[^tl2605]`, ms: 3200 })),
      draw: (f) => Doc('CDT Technology Letter 26-05 (December 2026)', TLR.map((r, i) => ({ s: `${r[1]}: ${r[0]}`, cls: i === f ? 'acc' : '', b: i === f })), { width: 380, icon: 'doc' }),
      art: { title: 'Executive Order N-16-26, December 11, 2026, Section 3b', lang: 'text', body: 'Within 72 hours of this order, the California Department of Technology shall, in order to protect state systems and data in the face of evolving threats, direct state entities to retire known and suspected weak encryption protocols and algorithms, as determined by the State Chief Information Security Officer, and replace them with secure cryptographic methods that are robust to AI and quantum computer enabled attacks.' },
      note: 'CDT said it would send detailed guidance, reporting requirements and information on affected public certificates in a confidential addendum, by email to agency information officers and security officers[^tl2605].',
    });
    const KEYS = [['ECDSA P-256', 'P-256'], ['ECDSA P-384', 'P-384'], ['RSA-2048', 'RSA-2048'], ['RSA-4096', 'RSA-4096']];
    st({
      text: 'From March 15, 2027, Chrome shows a full-page warning for a public website whose certificate chain includes a [[ca]] with an [[ecdsa]] [[p256]] key; the website\'s own [[leaf]] key does not matter[^chromeblog][^ccadb].',
      title: 'Will Chrome accept this certificate chain? (click the toggles and keys)',
      state: { root: 'ECDSA P-384', mid: 'ECDSA P-256', leafk: 'ECDSA P-256', pub: true, after: true },
      controls: [
        { k: 'mid', type: 'choice', label: 'Intermediate CA key', options: KEYS },
        { k: 'root', type: 'choice', label: 'Root CA key', options: KEYS.filter((k) => k[0] !== 'RSA-2048') },
        { k: 'leafk', type: 'choice', label: 'Website key', options: KEYS.slice(0, 3) },
        { k: 'pub', type: 'toggle', label: 'Chains to a public root (Chrome Root Store)' },
        { k: 'after', type: 'toggle', label: 'On or after March 15, 2027' },
      ],
      calc: (s) => {
        const bad = s.pub && s.after && (s.mid === 'ECDSA P-256' || s.root === 'ECDSA P-256');
        return { bad, res: bad ? 'full-page warning: the chain has a P-256 CA key' : s.pub && s.after ? 'accepted: no P-256 CA key in the chain' : !s.pub ? 'accepted: private (enterprise) roots are not affected' : 'accepted until March 15, 2027' };
      },
      cap: 'Chrome: **{res}**. As of December 2, 2026, about 330 subordinate CA certificates and 3 roots, operated by 8 CA owners, had P-256 keys; Chrome recommends P-384 or [[rsa]] of at least 3,072 bits for CA keys[^ccadb].',
      draw: (f, s) => {
        const caCls = (k) => (s.pub && s.after && k === 'ECDSA P-256' ? 'acc' : 'blu');
        return V([
          Box(['Root CA', s.root], { w: 220, cls: caCls(s.root), sub: s.pub ? 'in the Chrome Root Store' : 'private root (enterprise)' }),
          Arrow({ dir: 'down', len: 24, label: 'signs' }),
          Box(['Intermediate CA', s.mid], { w: 220, cls: caCls(s.mid) }),
          Arrow({ dir: 'down', len: 24, label: 'signs' }),
          Box(['www.alder-county.example', s.leafk], { w: 220, sub: 'leaf: not checked by this rule' }),
          gap(1, 4),
          Box([s.bad ? 'Chrome blocks the page' : 'Chrome connects'], { w: 220, cls: s.bad ? 'acc' : 'ink' }),
        ], { gap: 4 });
      },
      art: { title: 'chrome_rule.py: a model of the announced rule (not Chrome\'s code)', lang: 'py', body: (s) => [
        'def chrome_accepts(chain, public_root=True, after_cutoff=True):',
        '    """chain: key types from the website\'s certificate (leaf) up to the root"""',
        '    if not (public_root and after_cutoff):',
        '        return True',
        '    return "ECDSA P-256" not in chain[1:]   # CA keys only; the leaf may stay P-256',
        '',
        `chain = ["${s.leafk}", "${s.mid}", "${s.root}"]   # leaf, intermediate, root`,
        pc(`print(chrome_accepts(chain, ${s.pub ? 'True' : 'False'}, ${s.after ? 'True' : 'False'}))`, String(!s.bad).replace(/^./, (c) => c.toUpperCase())),
      ].join('\n'), hl: [4, 7] },
      note: 'Chrome\'s Root Program says more than 99% of affected certificates expire before March 15, 2027, but a 90-day certificate issued from a P-256 CA on or after December 15, 2026 will break, and the date may move earlier[^ccadb]. [[cdt|CDT]] expects browser and operating system makers to drop trust in P-256 CAs between January 15 and March 15, 2027[^tl2605].',
    });
    const YALG = [['ECDSA, EdDSA, RSA', 'signatures', 'old'], ['Finite-field and elliptic-curve Diffie-Hellman, RSA', 'key establishment', 'old'], ['ML-KEM', 'key establishment', 'pq'], ['ML-DSA, SLH-DSA', 'signatures', 'pq']];
    const stat = (y, kind) => (kind === 'pq' ? 'acceptable' : y <= 2030 ? 'acceptable' : y <= 2035 ? 'deprecated' : 'disallowed');
    const SDEF = { acceptable: 'approved for use in accordance with any associated guidance', deprecated: 'may be used, but there is some security risk. The data owner must examine this risk potential and decide whether to continue to use a deprecated algorithm or key length', disallowed: 'no longer allowed for the stated purpose' };
    st({
      text: '[[nist]] IR 8547 (October 2026) deprecates [[rsa]] and every elliptic-curve algorithm after 2030 and disallows them after 2035, at every key size still approved today (112-bit security or more, such as RSA-2048 and P-256); drag the year to see the status of each family in {year}[^ir8547].',
      title: 'Status of public-key algorithms under NIST IR 8547, by year',
      state: { year: 2031 },
      controls: [{ k: 'year', type: 'range', min: 2026, max: 2037, step: 1, label: 'Year', fmt: (v) => String(v) }],
      calc: (s) => ({ st: stat(s.year, 'old'), def: SDEF[stat(s.year, 'old')] }),
      cap: (s) => `In {year}, RSA and elliptic curves are **{st}**: "${s.def}"[^ir8547]. On December 3, 2026, NIST said it "will soon release a revised and more aggressive deprecation timeline"[^nistdec3].`,
      draw: (f, s) => Table([['Algorithms', 'Used for', String(s.year)], ...YALG.map(([n, u, k]) => { const v = stat(s.year, k); return [{ s: n, b: true }, u, { s: v, cls: v === 'acceptable' ? 'blu' : v === 'deprecated' ? 'ink' : 'acc' }]; })], { colW: [180, 110, 100] }),
      art: { title: 'status.py', lang: 'py', body: (s) => `def status(year):\n    """NIST IR 8547: RSA, ECDSA, EdDSA, DH and ECDH, 112-bit security or more"""\n    if year <= 2030:\n        return "acceptable"\n    if year <= 2035:\n        return "deprecated"      # "Deprecated after 2030"\n    return "disallowed"          # "Disallowed after 2035"\n\n${pc(`print(${s.year}, status(${s.year}))`, `${s.year} ${s.st}`)}`, hl: [8] },
    });
    const PH = [
      ['Strategy, Planning, and Discovery', '2026–2027', 'Inventory (including High Value Assets and high-impact systems), assessment, strategy, training, governance and accountable officials.'],
      ['Pilots and Early Migration', '2027–2028', 'Pilots, early migrations of prioritized systems, and refining the plan from lessons learned.'],
      ['Prioritized Migration', '2028–2030', 'Post-quantum key establishment for High Value Assets, high-impact systems and systems with highly sensitive data.'],
      ['Signature Migration', '2031', 'Post-quantum digital signatures for the same systems.'],
      ['Full Migration', '2035', 'The remaining systems, by risk and by what commercial products support.'],
    ];
    st({
      text: '[[omb|OMB]] memo M-26-15 (June 2026) moves federal agencies\' systems, other than national security systems, through five phases: discovery in 2026–2027, post-quantum key establishment for priority systems by 2030, their signatures in 2031, and everything else by 2035[^m2615].',
      title: 'M-26-15 migration phases for federal agencies (national security systems excluded)',
      frames: PH.map((p, i) => ({ cap: `Phase ${i + 1}, ${p[0]} (${p[1]}): ${p[2]}[^m2615]`, ms: 2600 })),
      draw: (f) => Stages(PH.map((p, i) => ({ s: `${i + 1}. ${p[0]}`, sub: p[1] })), { on: f, done: true, bw: 136, perRow: 3, gap: 22 }),
      art: { title: 'M-26-15, Sections 3.C.3 and 3.D (excerpts)', lang: 'text', body: 'Systems incapable of supporting PQC or hybrid cryptography must be identified and given priority for replacement or decommissioning.\n...\nEach agency must develop and submit a PQC Migration Plan to OMB and ONCD no later than 120 days from the date of this memorandum.' },
    });
    q({ q: 'Alder County\'s website certificate has a P-256 key and was issued by an intermediate CA whose key is ECDSA P-256, under a public root with a P-384 key. What happens in Chrome on March 16, 2027, and what is the fix?', choices: ['Nothing; only the website\'s own key matters', 'A full-page warning; get a certificate from a CA whose keys are P-384 or RSA', 'A warning; replace the website\'s P-256 key with RSA-2048'], a: 1, why: 'Chrome\'s rule checks the certificate-authority keys in the chain, not the leaf. A new certificate from a chain without P-256 CA keys fixes it; the county may keep a P-256 key for the site itself.', hints: ['The rule is the reverse: the leaf key is not affected, the CA keys are.', '', 'Changing the leaf key does not change the intermediate CA that signed it.'] });

    // ================================================================ 2
    ch('Why the dates moved up in December 2026');
    const DEC = [
      { t: '2026-12-02', s: 'White House cyber office, NSA and CISA: "expeditiously upgrade"', sub: '"American SI companies have disclosed discoveries that impact the security of some cryptography currently in use."' },
      { t: '2026-12-02', s: 'NSA advisory: immediate actions toward post-quantum', sub: 'Inventory, prioritize, and replace algorithms outside CNSA 2.0 in national security systems.' },
      { t: '2026-12-03', s: 'NIST: confident in its post-quantum standards', sub: 'A "more aggressive deprecation timeline" for RSA and elliptic curves is coming.' },
      { t: '2026-12-03', s: 'Chrome: P-256 certificate authorities end March 15, 2027', sub: 'Cloudflare the same day moved its full post-quantum target from 2029 to 2027.' },
      { t: '2026-12-11', s: 'California Executive Order N-16-26', sub: 'CDT to direct state entities to retire weak encryption within 72 hours.' },
      { t: '2026-12', s: 'CDT Technology Letter 26-05', sub: 'Deadlines of February 15, March 8 and December 31, 2027.', cls: 'acc' },
    ];
    st({
      text: 'In December 2026 US agencies said companies building frontier AI models, which officials call [[si|SI]], had disclosed discoveries "that impact the security of some cryptography currently in use", while assessing that they "do not present an immediate and widespread threat"[^oncd].',
      title: 'Two weeks in December 2026',
      frames: [
        { cap: 'December 2: a joint statement tells industry and government to "expeditiously upgrade our digital infrastructure"[^oncd].' },
        { cap: 'December 2: [[nsa]] tells national security system owners, operators and vendors to "immediately accelerate the transition"[^nsapr].' },
        { cap: 'December 3: [[nist]] "remains confident in the security of our post-quantum cryptography standards" but will shorten the life of [[rsa]] and elliptic curves[^nistdec3].' },
        { cap: 'December 3: Chrome announces the P-256 change[^chromeblog]; Cloudflare plans to be fully post-quantum in 2027[^leap].' },
        { cap: 'December 11: the Governor orders [[cdt|CDT]] to act within 72 hours[^n1626].' },
        { cap: 'December 2026: CDT sets state deadlines[^tl2605].', ms: 3000 },
      ],
      draw: (f) => Timeline(DEC, { on: f, width: 400 }),
      art: { title: 'Joint Statement, December 2, 2026 (excerpt)', lang: 'text', body: 'Recently, American SI companies have disclosed discoveries that impact the security of some cryptography currently in use.\nOur current assessment, in consultation with these technology companies, is that recent SI advances do not present an immediate and widespread threat to that cryptography.\nHowever, ... it is incumbent upon industry and the government to work together to expeditiously upgrade our digital infrastructure and cybersecurity capabilities' },
      note: 'None of the statements names the affected algorithms. The California order\'s preamble says threats to encryption from frontier AI models "led to significant financial market volatility"[^n1626].',
    });
    const SAY = [
      ['NIST, Dec 3', 'Its post-quantum standards (ML-KEM, ML-DSA, SLH-DSA) stay trusted; RSA and elliptic curves will be retired sooner.', 'the new dates, which were not published as of December 17, 2026', 'nistdec3'],
      ['White House, NSA, CISA, Dec 2', 'Some cryptography in use is affected; the threat is not immediate and widespread; upgrade expeditiously.', 'which algorithms or products are affected', 'oncd'],
      ['NSA, Dec 2', 'National security systems: inventory now; replace algorithms outside CNSA 2.0; move TLS to version 1.3 with post-quantum settings.', 'separate rules for systems outside national security', 'nsacsa'],
      ['Governor, Dec 11', 'State entities retire "known and suspected weak" encryption, as the State Chief Information Security Officer determines.', 'which algorithms count as weak; CDT said its confidential addendum would give detailed implementation guidance', 'n1626'],
    ];
    st({
      text: 'The December statements change dates but keep the algorithms: [[nist]] still trusts [[mlkem]] and its other post-quantum standards, and the responses are to move to post-quantum algorithms sooner and, meanwhile, to drop weaker classical options such as [[p256|P-256]] certificate authorities[^nistdec3][^nsacsa][^chromeblog].',
      title: 'What each statement says, and what it leaves out (click a row)',
      state: { row: 0 },
      cap: (s) => `**${SAY[s.row][0]}.** ${SAY[s.row][1]} Left out: ${SAY[s.row][2]}[^${SAY[s.row][3]}]${s.row === 3 ? '[^tl2605]' : ''}.`,
      draw: (f, s) => Table([['Who', 'Says'], ...SAY.map((r, i) => [{ s: r[0], b: true, set: ['row', i], cls: s.row === i ? 'blu' : '' }, { s: r[1], set: ['row', i], cls: s.row === i ? 'blu' : '' }])], { colW: [116, 290] }),
      art: { title: 'NIST statement, December 3, 2026 (excerpt)', lang: 'text', body: 'NIST has assessed the recent research results reported by Anthropic and remains confident in the security of our post-quantum cryptography standards.\n...\nNIST is assessing the adequacy of current quantum-vulnerable encryption standards and will soon release a revised and more aggressive deprecation timeline', hl: [0] },
    });
    q({ q: 'A manager reads the December 2026 headlines and says: "The new post-quantum algorithms were broken, so we should wait." What is accurate?', a: 'NIST said on December 3, 2026 that it remains confident in its post-quantum standards (ML-KEM, ML-DSA, SLH-DSA). The disclosures concern "some cryptography currently in use", and every agency response is to speed up the move to post-quantum cryptography. Waiting makes the problem worse: the state deadlines are February and March 2027.' });

    // ================================================================ 3
    ch('Inventory: find the cryptography you run');
    const PLACES = [
      ['Websites and portals', 'TLS', 'the key-exchange group, TLS version and certificate-chain keys', 'run a TLS check (next step) against each public name, and ask the hosting or CDN provider.'],
      ['Remote access VPN and site-to-site tunnels', 'IPsec / IKE, or TLS', 'the IKE Diffie-Hellman groups, certificate keys and firmware version', 'read the gateway configuration; NSA lists IKE groups 22 to 24 among the weak options to remove[^nsacsa].'],
      ['Administrator logins', 'SSH', 'the key-exchange algorithm and the host and user key types', 'run ssh -v against each host (step after next); OpenSSH 10.6 servers log clients that do not use post-quantum key agreement[^openssh].'],
      ['Internal PKI, smart cards, Wi-Fi', 'X.509 certificates, 802.1X', 'CA key types and lifetimes, and card and reader models', 'export the CA certificates, list the issued certificate templates, and ask the card vendor.'],
      ['Code and firmware signing', 'signatures', 'the signing key type and where the verifying key is stored', 'ask vendors whether firmware checks can be updated to post-quantum signatures.'],
      ['Building, badge and OT devices', 'embedded, often fixed', 'whether the cryptography can be updated at all', 'ask the vendor, and plan to isolate or replace what cannot be updated.'],
    ];
    st({
      text: 'A cryptographic inventory lists every place public-key cryptography protects data or proves identity, and flags first the mission-critical, internet-facing or widely depended-on systems whose data needs long-term protection[^nsacsa][^calsecure].',
      title: 'Where to look in Alder County\'s systems (example; click a row)',
      state: { pl: 0 },
      cap: (s) => `**${PLACES[s.pl][0]}.** Record ${PLACES[s.pl][2]}. To find out, ${PLACES[s.pl][3]}`,
      draw: (f, s) => Table([['Place', 'Cryptography'], ...PLACES.map((r, i) => [{ s: r[0], b: true, set: ['pl', i], cls: s.pl === i ? 'blu' : '' }, { s: r[1], set: ['pl', i], cls: s.pl === i ? 'blu' : '' }])], { colW: [200, 190] }),
      art: { title: 'Cal-Secure 2.0, "Prepare for Post-Quantum Cryptography"', lang: 'text', body: 'Inventory cryptographic use across state systems (protocols, libraries, key lengths, certificate authorities, embedded devices).\nEstablish crypto-agility to enable the ability to change algorithms without re-architecting applications.\nTrack and adopt NIST-standardized post-quantum algorithms as they are published and validated.', hl: [0] },
      note: '[[nsa]] lists the places to check: [[tls]], [[ipsec]], [[ssh]], [[pki]] and certificates, code signing, Wi-Fi and identity credentials[^nsacsa]. It also tells owners to look for algorithms not approved in [[cnsa2]] or CNSA 1.0, "e.g., [[dsa]], elliptic curves other than P-384 or P-521 for [[ecdh]] or [[ecdsa]], [[eddsa]], deprecated Diffie-Hellman groups, pairing-based cryptography"[^nsacsa].',
    });
    const TLSOUT = {
      'default|ECDSA P-256': ['TLSv1.3', 'X25519MLKEM768', 'ECDSA P-256', true],
      'default|ECDSA P-384': ['TLSv1.3', 'X25519MLKEM768', 'ECDSA P-384', false],
      'X25519|ECDSA P-256': ['TLSv1.3', 'x25519', 'ECDSA P-256', true],
      'X25519|ECDSA P-384': ['TLSv1.3', 'x25519', 'ECDSA P-384', false],
      'tls12|ECDSA P-256': ['TLSv1.2', 'x25519', 'ECDSA P-256', true],
      'tls12|ECDSA P-384': ['TLSv1.2', 'x25519', 'ECDSA P-384', false],
    };
    st({
      text: 'A short Python script reports a server\'s [[tls]] version, key-exchange group and certificate-chain keys; with the server set to {cfgL}, it reports group {grp}, which {verdict}[^pydoc].',
      title: 'check_tls.py output for a test server set up like each option',
      state: { cfg: 'default', mid: 'ECDSA P-256' },
      controls: [
        { k: 'cfg', type: 'choice', label: 'Server', options: [['default', 'OpenSSL 3.5 defaults'], ['X25519', 'Groups set to X25519 only'], ['tls12', 'TLS 1.2 only']] },
        { k: 'mid', type: 'choice', label: 'Intermediate CA key', options: [['ECDSA P-256', 'P-256'], ['ECDSA P-384', 'P-384']] },
      ],
      calc: (s) => { const o = TLSOUT[s.cfg + '|' + s.mid]; return { o, grp: o[1], cfgL: { default: 'OpenSSL 3.5 defaults', X25519: 'X25519 only', tls12: 'TLS 1.2 only' }[s.cfg], verdict: o[1] === 'X25519MLKEM768' ? 'is post-quantum hybrid' : o[0] === 'TLSv1.2' ? 'is classical: hybrid groups exist only in TLS 1.3' : 'is classical' }; },
      cap: (s) => `Key exchange: **${s.o[1]}** over ${s.o[0]}. Chain: ${s.o[3] ? 'an intermediate CA with a P-256 key, which Chrome rejects from March 15, 2027' : 'no P-256 CA key'}.`,
      draw: (f, s) => V([
        H([Box(['key exchange', s.o[1]], { w: 200, mono: false, cls: s.o[1] === 'X25519MLKEM768' ? 'blu' : 'acc', sub: s.o[0] }), Box(['intermediate CA', s.o[2]], { w: 200, cls: s.o[3] ? 'acc' : 'blu', sub: s.o[3] ? 'Chrome rejects from Mar 15, 2027' : 'fine for Chrome' })], { gap: 16 }),
      ]),
      art: { title: 'check_tls.py (Python 3.15 or later; only for servers your organization owns)', lang: 'py', body: (s) => [
        'import socket, ssl',
        'HOST, PORT = "www.alder-county.example", 443',
        '',
        'KEY_TYPES = {  # how each public-key type is written inside a certificate',
        '    bytes.fromhex("06082a8648ce3d030107"): "ECDSA P-256",',
        '    bytes.fromhex("06052b81040022"): "ECDSA P-384",',
        '    bytes.fromhex("06092a864886f70d010101"): "RSA",',
        '}',
        'ctx = ssl.create_default_context()',
        'with socket.create_connection((HOST, PORT), timeout=5) as raw:',
        '    with ctx.wrap_socket(raw, server_hostname=HOST) as tls:',
        '        print("version:", tls.version())',
        '        print("cipher: ", tls.cipher()[0])',
        '        print("group:  ", tls.group())',
        '        for i, der in enumerate(tls.get_verified_chain()):',
        '            key = next((name for oid, name in KEY_TYPES.items() if oid in der), "other")',
        '            role = "leaf" if i == 0 else "CA"',
        '            flag = "  <- Chrome rejects from 2027-03-15" if role == "CA" and key == "ECDSA P-256" else ""',
        '            print(f"cert {i}: {role:4} {key}{flag}")',
        '',
        '# output from our test server:',
        `# version: ${s.o[0]}`,
        `# cipher:  ${s.o[0] === 'TLSv1.3' ? 'TLS_AES_256_GCM_SHA384' : 'ECDHE-ECDSA-AES256-GCM-SHA384'}`,
        `# group:   ${s.o[1]}`,
        '# cert 0: leaf ECDSA P-256',
        `# cert 1: CA   ${s.o[2]}${s.o[3] ? '  <- Chrome rejects from 2027-03-15' : ''}`,
        '# cert 2: CA   ECDSA P-384',
      ].join('\n'), hl: [13, 23] },
      note: 'We ran the script with Python 3.15 and OpenSSL 3.5 against a local test server and test certificates configured like each option; SSLSocket.group() is new in Python 3.15[^pydoc]. The script checks which key-type identifier appears in each certificate, which is enough for these three types.',
    });
    const SSHOUT = {
      ubuntu: ['debug1: kex: algorithm: sntrup761x25519-sha512@openssh.com', 'post-quantum hybrid (NTRU Prime), but not a NIST algorithm'],
      classic: ['debug1: kex: algorithm: curve25519-sha256', 'classical: exposed to harvest now, decrypt later'],
    };
    st({
      text: '[[ssh|SSH]] has had post-quantum key exchange longer than [[tls]]: OpenSSH has used the hybrid sntrup761x25519 by default since version 9.0 (April 2022), and mlkem768x25519-sha256, built on [[nist]]\'s [[mlkem]], since version 10.0 (April 2025)[^openssh].',
      title: 'Which SSH key exchange did a session use? (test server, Ubuntu 24.04, OpenSSH 9.6)',
      state: { srv: 'ubuntu' },
      controls: [{ k: 'srv', type: 'choice', label: 'Server configuration', options: [['ubuntu', 'Ubuntu 24.04 default'], ['classic', 'KexAlgorithms limited to curve25519 and P-256']] }],
      calc: (s) => ({ line: SSHOUT[s.srv][0], what: SSHOUT[s.srv][1] }),
      cap: 'Negotiated: **{what}**. Systems that must use NIST-approved algorithms need mlkem768x25519-sha256, which needs OpenSSH 9.9 or later on both ends[^openssh].',
      draw: (f, s) => V([Box(['ssh client: OpenSSH 9.6'], { w: 250 }), Arrow({ dir: 'down', len: 26, label: s.srv === 'ubuntu' ? 'sntrup761x25519' : 'curve25519', cls: s.srv === 'ubuntu' ? 'blu' : 'acc' }), Box(['sshd: OpenSSH 9.6', s.srv === 'ubuntu' ? 'default settings' : 'KexAlgorithms restricted'], { w: 250, cls: s.srv === 'ubuntu' ? 'blu' : 'acc' })], { gap: 4 }),
      art: { title: 'Terminal: run against SSH servers you administer', lang: 'sh', wrap: true, body: (s) => `$ ssh -V\nOpenSSH_9.6p1 Ubuntu-3ubuntu13.20, OpenSSL 3.0.13 30 Jan 2024\n$ ssh -v admin@ssh.alder-county.example true 2>&1 | grep "kex: algorithm"\n${s.line}${s.srv === 'classic' ? '\n# the server\'s sshd_config has:\n# KexAlgorithms curve25519-sha256,ecdh-sha2-nistp256' : ''}`, hl: [3] },
      note: 'Output recorded against our own test server on 127.0.0.1. OpenSSH 10.6 (October 2026) servers log by default when a client uses key agreement that is not post-quantum[^openssh].',
    });
    const EDGE = [
      { a: 0, b: 1, label: 'ClientHello: X25519MLKEM768' },
      { a: 1, b: 0, label: 'ServerHello: X25519MLKEM768', ret: true },
      { a: 1, b: 1, note: 'decrypts the request' },
      { a: 1, b: 2, label: 'new TLS: x25519 (old server)', cls: 'acc' },
    ];
    st({
      text: 'Hybrid key exchange "at the [[edge|network edge]]" means upgrading the devices where outside [[tls]] connections end, such as load balancers and gateways, so internet traffic is protected even while servers behind them still speak classical TLS[^tl2605][^m2615].',
      title: 'Post-quantum at the edge, classical behind it (example)',
      frames: [
        { cap: 'A browser offers [[hybrid|X25519MLKEM768]] to the county\'s load balancer, which ends the public TLS connection.' },
        { cap: 'The upgraded load balancer accepts the hybrid group: the part of the trip that crosses the internet resists harvest now, decrypt later.' },
        { cap: 'The load balancer holds the public connection\'s keys, so it decrypts the request before passing it on.' },
        { cap: 'It opens a second TLS connection to an old application server that only knows X25519. That inside hop is still classical and stays on the inventory; recording it requires access inside the network.', ms: 3400 },
      ],
      draw: (f) => Seq([['Browser', null, 'laptop'], ['Load balancer', null, 'firewall'], ['App server', null, 'server']], EDGE, f, { gx: 175, rh: 36 }),
      art: { title: 'NIST IR 8547, Section 4.2', lang: 'text', body: 'TLS is an early priority for the migration as it protects data in transit for nearly every federal system and service, making it a primary target for "harvest now, decrypt later" collection ...\nTLS 1.3 also provides a practical near-term path to quantum-resistant key establishment, including through hybrid key-exchange mechanisms that combine ML-KEM with classical algorithms.' },
    });
    const INV = [
      ['public website', 'TLS 1.3', 'X25519MLKEM768', 'ECDSA P-256', 1],
      ['court records portal', 'TLS 1.2', 'ECDHE P-256', 'RSA-2048', 30],
      ['sheriff VPN', 'IKEv2', 'DH group 14', 'RSA-2048', 10],
      ['admin SSH', 'SSH', 'sntrup761x25519', 'none', 1],
      ['badge readers', 'vendor protocol', 'RSA-1024', 'none', 5],
    ];
    const flags = (r) => [r[2].includes('MLKEM') || r[2].includes('sntrup') ? '' : 'quantum-vulnerable key exchange', r[1] === 'TLS 1.2' ? 'TLS 1.2: no hybrid groups' : '', r[3] === 'ECDSA P-256' ? 'P-256 CA chain' : ''].filter(Boolean);
    st({
      text: 'An inventory becomes useful when each record says what to fix: in this example, four of five Alder County systems have a problem, and the public website, already post-quantum, still needs a new certificate chain before March 15, 2027.',
      title: 'Inventory records and what each needs (example values)',
      state: { r: 1 },
      cap: (s) => `**${INV[s.r][0]}** (data secret for ${INV[s.r][4]} ${INV[s.r][4] === 1 ? 'year' : 'years'}): ${flags(INV[s.r]).join('; ') || 'nothing urgent'}.`,
      draw: (f, s) => Table([['System', 'Key exchange', 'Problems'], ...INV.map((r, i) => { const fl = flags(r); return [{ s: r[0], b: true, set: ['r', i], cls: s.r === i ? 'blu' : '' }, { s: r[2], mono: true, set: ['r', i] }, { s: fl.join('; ') || 'none', set: ['r', i], cls: fl.length ? 'acc' : '' }]; })], { colW: [120, 130, 170] }),
      art: { title: 'triage.py', lang: 'py', body: 'import csv, io\nINVENTORY = """system,protocol,key_exchange,ca_key,secret_years\npublic website,TLS 1.3,X25519MLKEM768,ECDSA P-256,1\ncourt records portal,TLS 1.2,ECDHE P-256,RSA-2048,30\nsheriff VPN,IKEv2,DH group 14,RSA-2048,10\nadmin SSH,SSH,sntrup761x25519,none,1\nbadge readers,vendor protocol,RSA-1024,none,5\n"""\nfor r in csv.DictReader(io.StringIO(INVENTORY)):\n    flags = []\n    if not any(pq in r["key_exchange"] for pq in ("MLKEM", "sntrup")):\n        flags.append("quantum-vulnerable key exchange")\n    if r["protocol"] == "TLS 1.2":\n        flags.append("TLS 1.2: no hybrid groups")\n    if r["ca_key"] == "ECDSA P-256":\n        flags.append("P-256 CA chain")\n    print(f\'{r["system"]:21}\', "; ".join(flags) or "none")\n# public website        P-256 CA chain\n# court records portal  quantum-vulnerable key exchange; TLS 1.2: no hybrid groups\n# sheriff VPN           quantum-vulnerable key exchange\n# admin SSH             none\n# badge readers         quantum-vulnerable key exchange' },
      note: 'Signatures are left out here: every system above still signs with [[rsa]] or elliptic curves, which is normal until post-quantum certificates arrive. Executive Order 14412 asks [[cisa]] and [[nist]] to publish the minimum elements of a [[cbom|CBOM]] by March 2027[^eo14412].',
    });
    q({ q: 'check_tls.py reports "TLSv1.2" and "group: x25519" for the court records portal. What has to change before it can use X25519MLKEM768?', choices: ['Nothing; X25519 is already post-quantum', 'Enable TLS 1.3, with a TLS library that offers the hybrid group', 'Switch the certificate to RSA-4096'], a: 1, why: 'The hybrid groups in RFC 10024 are defined for TLS 1.3 only. Our TLS 1.2 test server negotiated x25519 even with OpenSSL 3.5 defaults.', hints: ['X25519 alone falls to a quantum computer.', '', 'The certificate does not decide the key exchange, and a bigger RSA key does not resist a quantum computer.'] });

    // ================================================================ 4
    ch('Prioritize: which systems first');
    const mosca = (x, y, z) => {
      const W = 420, L = 64, max = 45, sx = (v) => L + (Math.min(v, max) / max) * (W - L - 12);
      const risk = x + y > z;
      return Raw(W, 122, (X, Y) => {
        let s = '';
        s += tx(X + L - 8, Y + 34, 'x + y', { anchor: 'end', cls: 'bold' });
        s += `<rect x="${X + sx(0)}" y="${Y + 20}" width="${Math.max(1, sx(x) - sx(0))}" height="20" rx="2" class="bar blu"/>`;
        s += `<rect x="${X + sx(x)}" y="${Y + 20}" width="${Math.max(1, sx(x + y) - sx(x))}" height="20" rx="2" class="bar ink"/>`;
        s += tx(X + sx(0), Y + 13, `x = ${x} secret`, { cls: 'bluT', size: 11.5 });
        s += tx(X + Math.max(sx(x) + 2, sx(0) + 92), Y + 13, `y = ${y} migrate`, { size: 11.5 });
        s += tx(X + L - 8, Y + 74, 'z', { anchor: 'end', cls: 'bold' });
        s += `<rect x="${X + sx(0)}" y="${Y + 60}" width="${Math.max(1, sx(z) - sx(0))}" height="20" rx="2" class="bar off"/>`;
        s += `<path d="M${X + sx(z)} ${Y + 16} V${Y + 86}" class="ln ${risk ? 'acc' : 'blu'}" stroke-dasharray="4 3"/>`;
        s += tx(X + sx(z) + 4, Y + 74, `CRQC in ${z} years`, { cls: risk ? 'accT bold' : 'bluT bold', size: 11.5 });
        if (risk) s += `<rect x="${X + sx(z)}" y="${Y + 42}" width="${Math.max(1, sx(x + y) - sx(z))}" height="5" class="bar acc"/>`;
        for (let t = 0; t <= max; t += 5) s += tx(X + sx(t), Y + 104, t, { anchor: 'middle', cls: 'dim mono', size: 11 });
        s += tx(X + W - 12, Y + 118, 'years from today', { anchor: 'end', cls: 'dim', size: 11 });
        return s;
      });
    };
    st({
      text: 'Data that must stay secret for {x} years, on a system that takes {y} years to migrate, is exposed if a [[crqc]] arrives within {xy} years: [[mosca|Mosca\'s inequality]] flags a system whenever x + y > z[^ir8547].',
      title: 'Mosca\'s inequality: x + y compared with z',
      state: { x: 10, y: 4, z: 10 },
      controls: [
        { k: 'x', type: 'range', min: 0, max: 30, step: 1, label: 'x: years data must stay secret' },
        { k: 'y', type: 'range', min: 0, max: 12, step: 1, label: 'y: years to migrate' },
        { k: 'z', type: 'range', min: 2, max: 30, step: 1, label: 'z: years until a CRQC' },
      ],
      calc: (s) => ({ xy: s.x + s.y, res: s.x + s.y > s.z ? `exposed: data sent ${s.y ? `just before the migration finishes, ${yrs(s.y)} from now,` : 'today'} becomes readable ${yrs(s.x + s.y - s.z)} before it stops being secret` : `safe, with ${yrs(s.z - s.x - s.y)} to spare` }),
      cap: 'Result: **{res}**. Nobody knows z; the next step shows what experts estimate.',
      draw: (f, s) => mosca(s.x, s.y, s.z),
      art: { title: 'mosca.py', lang: 'py', body: (s) => `x, y, z = ${s.x}, ${s.y}, ${s.z}   # years secret, years to migrate, years until a CRQC\nif x + y > z:\n    print("exposed for", x + y - z, "years")\nelse:\n    print("safe,", z - x - y, "years to spare")\n# ${s.x + s.y > s.z ? 'exposed for ' + (s.x + s.y - s.z) + ' years' : 'safe, ' + (s.z - s.x - s.y) + ' years to spare'}` },
      note: 'Mosca\'s inequality covers confidentiality. Signatures only need to move before a CRQC exists, but a device that verifies firmware signatures with code it cannot update must ship with a quantum-resistant check if it may still be in service then[^ir8547].',
    });
    const range = (rows) => Raw(380, rows.length * 34 + 22, (X, Y) => {
      const L = 112, W = 230, sx = (v) => L + (v / 100) * W;
      let s = '';
      rows.forEach(([lab, lo, hi], i) => {
        const y = Y + i * 34;
        s += tx(X + L - 8, y + 17, lab, { anchor: 'end' });
        s += `<rect x="${X + L}" y="${y + 4}" width="${W}" height="18" rx="2" class="bar off"/>`;
        s += `<rect x="${X + sx(lo)}" y="${y + 4}" width="${sx(hi) - sx(lo)}" height="18" rx="2" class="bar acc"/>`;
        s += tx(X + sx(hi) + 5, y + 17, `${lo}-${hi}%`, { cls: 'accT bold mono', size: 11.5 });
      });
      [0, 25, 50, 75, 100].forEach((t) => { s += tx(X + sx(t), Y + rows.length * 34 + 14, t + '%', { anchor: 'middle', cls: 'dim mono', size: 11 }); });
      return s;
    });
    st({
      text: 'Experts put substantial odds on z being short: the Global Risk Institute\'s 2025 survey, published March 2026, found a [[crqc]] "quite possible (28-49%) within the next 10 years, and likely (51-70%) in the next 15"[^gri].',
      title: 'Experts\' likelihood of a CRQC, Global Risk Institute survey of 26 experts',
      draw: () => range([['within 10 years', 28, 49], ['within 15 years', 51, 70]]),
      art: { title: 'NIST IR 8547, Section 3', lang: 'text', body: 'if "X" represents the number of years that data must be kept secure, and "Y" is the estimated time needed to complete the transition, then organizations must start transitioning to post-quantum algorithms before X + Y exceeds the expected time Z for a cryptanalytically relevant quantum computer to be built.' },
      note: 'The ranges are the survey\'s aggregate of expert estimates, not measurements. The survey was published in March 2026, before the December 2026 statements about discoveries by AI companies[^gri][^oncd].',
    });
    const SYS = [
      ['Clinic health records', 25, 4, 2], ['Court records portal', 30, 2, 2], ['Sheriff VPN', 10, 4, 2], ['Payroll and HR', 7, 2, 2],
      ['Backups to cloud', 15, 3, 3], ['Badge readers (fixed)', 5, 8, 8], ['Public website', 1, 1, 1],
    ];
    const planner = (z, upd) => Raw(420, SYS.length * 28 + 26, (X, Y) => {
      const L = 158, W = 250, max = 40, sx = (v) => L + (Math.min(v, max) / max) * W;
      let s = '';
      SYS.forEach(([n, x, y0, y1], i) => {
        const y = upd ? y1 : y0, risk = x + y > z, yy = Y + i * 28;
        s += tx(X + L - 8, yy + 16, n, { anchor: 'end', cls: risk ? 'accT bold' : '', size: 12 });
        s += `<rect x="${X + sx(0)}" y="${yy + 5}" width="${sx(x) - sx(0)}" height="15" rx="2" class="bar blu"/>`;
        s += `<rect x="${X + sx(x)}" y="${yy + 5}" width="${sx(x + y) - sx(x)}" height="15" rx="2" class="bar ink"/>`;
      });
      s += `<path d="M${X + sx(z)} ${Y} V${Y + SYS.length * 28}" class="ln acc" stroke-dasharray="4 3"/>`;
      [0, 10, 20, 30, 40].forEach((t) => { s += tx(X + sx(t), Y + SYS.length * 28 + 16, t, { anchor: 'middle', cls: 'dim mono', size: 11 }); });
      return s;
    });
    st({
      text: 'Applied to an inventory, the inequality orders the work: with a [[crqc]] assumed in {z} years, {nrisk} of 7 example Alder County systems are exposed, starting with those whose records must stay confidential for decades[^ir8547].',
      title: 'Alder County systems: x (blue, years secret) + y (black, years to migrate) against z (example values)',
      state: { z: 10, upd: false },
      controls: [{ k: 'z', type: 'range', min: 3, max: 35, step: 1, label: 'z: years until a CRQC' }, { k: 'upd', type: 'toggle', label: 'Vendors ship post-quantum updates in 2027' }],
      calc: (s) => { const at = SYS.filter(([, x, y0, y1]) => x + (s.upd ? y1 : y0) > s.z); return { nrisk: at.length, first: at.sort((a, b) => (b[1] + (s.upd ? b[3] : b[2])) - (a[1] + (s.upd ? a[3] : a[2])))[0] }; },
      cap: (s) => (s.nrisk ? `Exposed systems are in **red**; the most exposed is the ${s.first[0].toLowerCase()}. ` : 'No system is exposed at this z. ') + 'Faster vendor updates shrink y, but no update shortens x, and badge readers with fixed cryptography need replacement.',
      draw: (f, s) => planner(s.z, s.upd),
      art: { title: 'plan.py', lang: 'py', body: (s) => `z = ${s.z}                     # assumed years until a CRQC\nupdates = ${s.upd ? 'True' : 'False'}            # vendors ship post-quantum updates in 2027\nSYSTEMS = [  # (name, x: years secret, y: years to migrate, y with updates)\n${SYS.map((r) => `    ("${r[0]}", ${r[1]}, ${r[2]}, ${r[3]}),`).join('\n')}\n]\nrisk = [(x + (y1 if updates else y0) - z, n) for n, x, y0, y1 in SYSTEMS]\nfor gap, name in sorted(risk, reverse=True):\n    if gap > 0:\n        print(f"{name:24} exposed for {gap} years")\nif max(risk)[0] <= 0:\n    print("no system exposed")\n${SYS.map(([n, x, y0, y1]) => [x + (s.upd ? y1 : y0) - s.z, n]).sort((a, b) => b[0] - a[0] || (b[1] > a[1] ? 1 : -1)).filter((r) => r[0] > 0).map(([g, n]) => `# ${n.padEnd(24)} exposed for ${g} years`).join('\n') || '# no system exposed'}` },
    });
    q({ q: 'The water district\'s new controllers will run until 2045 and check firmware signatures with code burned into the chip. Mosca\'s inequality is about secrecy. Does it matter for these devices?', choices: ['No: firmware is not secret, so nothing needs to change', 'Yes: the burned-in check must accept a quantum-resistant signature from day one, because it can never be updated', 'Only after a CRQC is announced'], a: 1, why: 'Signatures only need to resist forgery while they are checked, but a check that cannot be updated must already be quantum-resistant if the device may outlive the arrival of a CRQC. NIST IR 8547 makes the same point for firmware signing.', hints: ['Secrecy is not the risk here; forgery of firmware is.', '', 'After a CRQC is announced, the burned-in check can no longer be changed.'] });

    // ================================================================ 5
    ch('Crypto agility: change algorithms by configuration');
    const NEG = {
      'default|default': 'X25519MLKEM768', 'default|X25519': 'x25519', 'default|X25519MLKEM768': 'X25519MLKEM768',
      'X25519|default': 'x25519', 'X25519|X25519': 'x25519', 'X25519|X25519MLKEM768': 'fails',
      'X25519MLKEM768|default': 'X25519MLKEM768', 'X25519MLKEM768|X25519': 'fails', 'X25519MLKEM768|X25519MLKEM768': 'X25519MLKEM768',
      'secp384r1|default': 'secp384r1', 'secp384r1|X25519': 'fails', 'secp384r1|X25519MLKEM768': 'fails',
      'SecP384r1MLKEM1024|default': 'fails', 'SecP384r1MLKEM1024|X25519': 'fails', 'SecP384r1MLKEM1024|X25519MLKEM768': 'fails',
    };
    const negPy = (sv, cl) => [
      'import ssl',
      '',
      'def negotiate(server_groups, client_groups):',
      '    """TLS 1.3 handshake in memory, with a pre-shared key instead of a certificate"""',
      '    psk = bytes(32)                       # demo key: never use a fixed key for real',
      '    srv = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)',
      '    srv.set_psk_server_callback(lambda identity: psk)',
      '    cli = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)',
      '    cli.check_hostname, cli.verify_mode = False, ssl.CERT_NONE',
      '    cli.set_psk_client_callback(lambda hint: ("demo", psk))',
      '    for ctx, groups in ((srv, server_groups), (cli, client_groups)):',
      '        ctx.minimum_version = ssl.TLSVersion.TLSv1_3',
      '        if groups:',
      '            ctx.set_groups(groups)            # the whole policy is this one string',
      '    b = [ssl.MemoryBIO() for _ in range(4)]',
      '    c, s = cli.wrap_bio(b[0], b[1]), srv.wrap_bio(b[2], b[3], server_side=True)',
      '    for _ in range(6):                    # pass messages back and forth',
      '        for side in (c, s):',
      '            try:',
      '                side.do_handshake()',
      '            except ssl.SSLWantReadError:',
      '                pass',
      '            except ssl.SSLError as e:',
      '                return "handshake fails: " + e.reason',
      '        b[2].write(b[1].read()); b[0].write(b[3].read())',
      '    return c.group()',
      '',
      `SERVER = ${sv === 'default' ? 'None' : `"${sv}"`}   # None = OpenSSL 3.5 default`,
      `CLIENT = ${cl === 'default' ? 'None' : `"${cl}"`}`,
      pc('print(negotiate(SERVER, CLIENT))', NEG[sv + '|' + cl] === 'fails' ? 'handshake fails: NO_SUITABLE_KEY_SHARE' : NEG[sv + '|' + cl]),
    ].join('\n');
    st({
      text: 'With OpenSSL 3.5, one configuration string decides the key exchange: the server set to {svL} and the client to {clL} agree on {res}[^pydoc][^openssl35].',
      title: 'Which group do a server and a client agree on? (measured with Python 3.15, OpenSSL 3.5)',
      state: { sv: 'default', cl: 'default' },
      controls: [
        { k: 'sv', type: 'choice', label: 'Server groups', options: [['default', 'OpenSSL 3.5 default'], ['X25519', 'X25519'], ['X25519MLKEM768', 'X25519MLKEM768'], ['secp384r1', 'secp384r1'], ['SecP384r1MLKEM1024', 'SecP384r1MLKEM1024']] },
        { k: 'cl', type: 'choice', label: 'Client groups', options: [['default', 'OpenSSL 3.5 default'], ['X25519', 'X25519 (old client)'], ['X25519MLKEM768', 'X25519MLKEM768 only']] },
      ],
      calc: (s) => { const r = NEG[s.sv + '|' + s.cl]; const L = { default: 'the default', X25519: 'X25519 only', X25519MLKEM768: 'X25519MLKEM768 only', secp384r1: 'secp384r1 only', SecP384r1MLKEM1024: 'SecP384r1MLKEM1024 only' }; return { res: r === 'fails' ? 'nothing: the handshake fails' : r, svL: L[s.sv], clL: L[s.cl], pq: /MLKEM/.test(r) }; },
      cap: (s) => `Result: **${s.res}**${s.pq ? ', post-quantum hybrid' : s.res.startsWith('nothing') ? '' : ', classical'}.` + (s.sv === 'SecP384r1MLKEM1024' ? ' The default client list does not offer SecP384r1MLKEM1024, the RFC 10024 hybrid built on ML-KEM-1024, the size [[cnsa2]] requires[^rfc10024][^cnsafaq]; a server offering only that group needs clients configured for it.' : s.res.startsWith('nothing') ? ' Removing a classical group before every client supports the hybrid cuts those clients off.' : ''),
      draw: (f, s) => V([
        H([Box(['client offers', s.cl === 'default' ? 'X25519MLKEM768, X25519, ...' : s.cl], { w: 220, mono: false }), Box(['server accepts', s.sv === 'default' ? 'X25519MLKEM768, X25519, ...' : s.sv], { w: 220 })], { gap: 14 }),
        Arrow({ dir: 'down', len: 26 }),
        Box([s.res], { w: 300, cls: s.pq ? 'blu' : s.res.startsWith('nothing') ? 'acc' : 'ink' }),
      ], { gap: 4 }),
      art: { title: 'negotiate.py (Python 3.15): runs without a network or certificates', lang: 'py', body: (s) => negPy(s.sv, s.cl), hl: [27, 28, 29] },
      note: 'The rules behind the results: the server picks a group both sides support, asking the client for a new key share if needed; a client that does not share a group with the server gets a failed handshake.',
    });
    const LAD = [
      ['Configuration', 'a web server\'s group list, as in the previous step', 'minutes to edit one line and restart'],
      ['Software update', 'OpenSSH before 9.9, which does not offer ML-KEM key exchange', 'days to weeks of testing an upgraded package'],
      ['Firmware update', 'a VPN gateway whose IKE code lives in vendor firmware', 'months of waiting for and testing the vendor\'s release'],
      ['Hardware replacement', 'badge readers or controllers with fixed cryptography', 'years to budget, buy and install new hardware'],
    ];
    st({
      text: '[[agility|Crypto agility]] is how far down this ladder a change has to go: Cal-Secure 2.0 asks state entities for the ability "to change algorithms without re-architecting applications", and [[omb]] says systems that cannot support post-quantum or hybrid cryptography get priority for replacement[^calsecure][^m2615].',
      title: 'How hard is it to change the algorithm? (click a rung)',
      state: { lv: 2 },
      cap: (s) => `**${LAD[s.lv][0]}.** Example: ${LAD[s.lv][1]}. Typical time: ${LAD[s.lv][2]}.`,
      draw: (f, s) => Stages(LAD.map((r, i) => ({ s: r[0], set: ['lv', i], cls: i === s.lv ? 'acc' : i < s.lv ? 'off' : '' })), { bw: 100, gap: 20 }),
      art: { title: 'Questions to ask vendors (ASD, Table 1)', lang: 'text', body: 'Is any cryptography hardcoded, fixed or hardware bound?\nCryptography embedded in software, firmware or hardware can be difficult to replace and may dictate PQC transition timelines.\n\nHow is cryptography updated?\nPatch-based cryptographic updates support cryptographic agility, reduce operational disruption and help avoid large-scale system replacements during PQC transition.' },
      note: 'Times are rough examples, not measurements. The y in Mosca\'s inequality is mostly the rung a system sits on.',
    });
    q({ q: 'To meet CNSA 2.0, an engineer sets a public web server to offer only SecP384r1MLKEM1024. What happens to visitors using default browsers and libraries?', choices: ['They connect with SecP384r1MLKEM1024', 'Their handshakes fail, because default clients do not offer that group', 'They fall back to TLS 1.2'], a: 1, why: 'In our measurement, an OpenSSL 3.5 default client could not complete a handshake with a server offering only SecP384r1MLKEM1024. Agility includes keeping a group every client supports until clients catch up.', hints: ['The default client list does not include it.', '', 'TLS 1.3 servers do not silently fall back; with no common group the handshake fails.'] });

    // ================================================================ 6
    ch('What defaults already do');
    const ADO = [
      { t: '2022-04-08', s: 'OpenSSH 9.0: hybrid sntrup761x25519 by default' },
      { t: '2023-08-10', s: 'Chrome announces hybrid Kyber key exchange' },
      { t: '2024-09-19', s: 'OpenSSH 9.9: ML-KEM hybrid available' },
      { t: '2025-04-08', s: 'OpenSSL 3.5: prefers hybrid ML-KEM groups by default' },
      { t: '2025-04-09', s: 'OpenSSH 10.0: mlkem768x25519-sha256 by default' },
      { t: '2026-08', s: 'RFC 10024 standardizes X25519MLKEM768 for TLS 1.3' },
      { t: '2026-10-06', s: 'OpenSSH 10.6: hybrid ML-DSA signatures; servers log non-post-quantum clients' },
      { t: '2026-12', s: 'Nearly 73% of human HTTPS connections to Cloudflare are post-quantum', cls: 'acc' },
    ];
    st({
      text: 'Much of the key-exchange migration arrives through software defaults: OpenSSH, OpenSSL and Chrome all prefer hybrid post-quantum key exchange, so upgrading software is often the whole fix[^openssh][^openssl35][^chromium23][^radar].',
      title: 'Post-quantum defaults, 2022 to 2026',
      frames: [
        { cap: 'April 2022: OpenSSH switches its default to a hybrid with NTRU Prime[^openssh].' },
        { cap: 'August 2023: Chrome announces a hybrid key exchange with Kyber, [[mlkem|ML-KEM]]\'s predecessor, to protect its traffic[^chromium23].' },
        { cap: 'September 2024: OpenSSH 9.9 adds the ML-KEM hybrid[^openssh].' },
        { cap: 'April 2025: OpenSSL 3.5\'s default group list includes and prefers hybrid groups[^openssl35].' },
        { cap: 'April 2025: OpenSSH 10.0 makes the ML-KEM hybrid its default[^openssh].' },
        { cap: 'August 2026: the hybrid for [[tls]] is published as a standards-track [[rfc|RFC]], RFC 10024[^rfc10024].' },
        { cap: 'October 2026: OpenSSH adds hybrid post-quantum signatures and server-side warnings[^openssh].' },
        { cap: 'December 2026: nearly 73% of human HTTPS connections to Cloudflare are post-quantum, up from about 60% at the start of the year[^radar].', ms: 3200 },
      ],
      draw: (f) => Timeline(ADO, { on: f, width: 400 }),
      art: { title: 'OpenSSH 10.0 release notes (April 9, 2025)', lang: 'text', body: 'ssh(1): the hybrid post-quantum algorithm mlkem768x25519-sha256 is now used by default for key agreement.\nThis algorithm is considered to be safe against attack by quantum computers, is guaranteed to be no less strong than the popular curve25519-sha256 algorithm, has been standardised by NIST and is considerably faster than the previous default.' },
    });
    const GAP = [
      ['Browser to a CDN or cloud front end', 'mostly done', 'blu', 'About 73% of human HTTPS connections to Cloudflare used post-quantum key agreement in December 2026[^radar].'],
      ['Browser to your own web server', 'your upgrade', '', 'Only if the server\'s TLS library offers a hybrid group; TL 26-05 requires it at the edge by March 8, 2027[^tl2605].'],
      ['Admin SSH', 'your upgrade', '', 'OpenSSH 10.0 or later on both ends uses the ML-KEM hybrid by default[^openssh].'],
      ['Website certificates', 'not yet possible', 'acc', 'Post-quantum connections still rely on classical certificates; Cloudflare expects to issue post-quantum Merkle Tree Certificates in early 2027[^radar][^leap].'],
      ['VPNs, OT and embedded devices', 'ask the vendor', 'acc', 'Cryptography in firmware or hardware changes only through the vendor[^asd].'],
    ];
    st({
      text: 'Defaults reach only connections where both ends run new software, and they do not touch certificates at all: website authentication stays classical until post-quantum certificates arrive in 2027[^radar][^leap].',
      title: 'What is done for you, December 2026 (click a row)',
      state: { g: 3 },
      cap: (s) => GAP[s.g][3],
      draw: (f, s) => Table([['Connection', 'Status'], ...GAP.map((r, i) => [{ s: r[0], b: true, set: ['g', i], cls: s.g === i ? 'blu' : '' }, { s: r[1], set: ['g', i], cls: r[2] }])], { colW: [240, 150] }),
      art: { title: 'Cloudflare, December 16, 2026', lang: 'text', body: 'Over 2026, post-quantum encryption went from protecting about 60% of human HTTPS connections to Cloudflare to nearly 73%.\n...\nPost-quantum connections still rely on classical certificates to prove a site\'s identity.' },
    });

    // ================================================================ 7
    ch('Questions for vendors');
    const VQ = [
      ['Do you maintain a cryptographic bill of materials?', 'A current list of algorithms, protocols, libraries, parameters and configurations, including third-party and embedded components.'],
      ['Is any cryptography hardcoded, fixed or hardware bound?', 'Embedded cryptography can be hard to replace and may dictate timelines; ask for affected components and a remediation roadmap.'],
      ['How is cryptography updated?', 'Updates through supported patches support agility and avoid large-scale replacement.'],
      ['Do your products rely on hardware roots of trust?', 'Hardware trust anchors can lock in cryptographic choices; embedded certificates may be hard to replace.'],
      ['Can firmware and boot processes be updated to post-quantum signatures?', 'If not, the device may need replacement; ask for a roadmap.'],
      ['Which customer data flows rely on traditional public-key cryptography?', 'Mapping authentication, key exchange and signing paths shows exposure to harvest now, decrypt later.'],
      ['Do you distinguish signing, encryption and authentication risks?', 'They have different impacts and timelines, and may need different migration orders.'],
      ['Can customers choose stronger settings today?', 'Larger classical keys give only marginal, short-term benefit and do not address a CRQC.'],
    ];
    st({
      text: 'Most cryptography a county or agency runs sits inside products it buys, so the migration depends on vendors; the Australian Signals Directorate (ASD), with [[cisa]] and [[nsa]], publishes questions to ask them, and the answers set the y in Mosca\'s inequality[^asd][^nsacsa].',
      title: 'Questions to ask vendors (click a question)',
      state: { vq: 1 },
      cap: (s) => `Why it matters: ${VQ[s.vq][1]}[^asd]`,
      draw: (f, s) => Doc('Post-quantum questions for vendors (ASD, 2026)', VQ.map((r, i) => ({ s: `${i + 1}. ${r[0]}`, cls: i === s.vq ? 'blu' : '', set: ['vq', i] })), { width: 380, icon: 'doc' }),
      art: { title: 'ASD: what to listen for, on hardcoded cryptography', lang: 'text', body: 'Confirmation that no such hardcoded, fixed or hardware bound cryptography exists.\nOtherwise, identification of affected components across products or services, along with a feasible remediation roadmap such as patching, firmware upgrades or replacement.' },
      note: 'ASD also asks that any use of hybrid approaches be temporary, and lists on-premises, legacy, [[ot|OT]], Internet of Things, building management and physical access systems as places where cryptography is "often embedded, difficult to update and tied to long asset lifecycles"[^asd].',
    });
    st({
      text: 'State entities must put post-quantum requirements into procurement and contracts by December 31, 2027, and Executive Order 14412 orders the [[far|FAR]] Council to propose a rule requiring covered federal contractors to comply with NIST\'s [[fips|FIPS]], including the post-quantum ones, by December 31, 2030[^tl2605][^eo14412].',
      title: 'Example contract requirement (made-up, for a county purchase)',
      draw: () => Doc('Alder County RFP 27-014, Section 9.3 (example)', [
        { s: 'The Contractor shall provide a cryptographic bill of materials listing every algorithm, protocol, library and certificate authority the product uses, updated with each release.' },
        { s: 'The product shall support ML-KEM (FIPS 203) key establishment, alone or in a hybrid such as X25519MLKEM768, for all network connections by [date].', b: true },
        { s: 'Firmware updates shall be signed, and the Contractor shall state when firmware verification will accept ML-DSA (FIPS 204) or LMS/XMSS signatures.' },
        { s: 'Algorithms shall be selectable by configuration without replacing hardware.' },
      ], { width: 380, icon: 'doc', tag: 'example', tagCls: 'blu' }),
      art: { title: 'EO 14412, Section 6(c)', lang: 'text', body: 'Within 180 days of the date of this order, the Federal Acquisition Regulatory Council (FAR Council) ... shall publish a proposed rule amending the Federal Acquisition Regulation (FAR) to require covered contractors to comply by December 31, 2030, with NIST\'s FIPS, including all applicable FIPS incorporating PQC compliant algorithms.' },
      note: 'The clause is an illustration, not legal language. The 180-day deadline falls on December 19, 2026[^eo14412]; we did not find a published proposed rule as of December 17, 2026.',
    });
    q({ q: 'A badge-reader vendor answers: "Our cryptography runs in a hardware security chip; we will add post-quantum support when the standards are final." What should the county take from that answer?', a: 'The answer has two problems. The standards it is waiting for are already final: FIPS 203, 204 and 205 were published in August 2024. And cryptography in a hardware chip may be "hardware bound": the county should ask whether the chip can be updated by firmware or must be replaced, and get a roadmap with dates. If the answer is replacement, the readers sit on the hardest rung of the agility ladder and belong early in the plan.' });

    // ================================================================ 8
    ch('Details: status terms, CNSA 2.0, smart cards', { detail: true });
    const DEF = [
      ['Acceptable', 'the algorithm and key length/strength in a FIPS or SP are approved for use in accordance with any associated guidance.'],
      ['Deprecated', 'the algorithm and key length/strength may be used, but there is some security risk. The data owner must examine this risk potential and decide whether to continue to use a deprecated algorithm or key length.'],
      ['Disallowed', 'the algorithm, key length/strength, parameter set, or scheme is no longer allowed for the stated purpose.'],
      ['Legacy use', 'the algorithm, scheme, or parameter set may only be used to process already protected information (e.g., to decrypt ciphertext data or to verify a digital signature).'],
    ];
    st({
      text: '[[nist|NIST\'s]] transition words have exact meanings: "deprecated" still allows use if the data owner accepts the risk, "disallowed" forbids new use, and "legacy use" permits only decrypting or verifying data that was already protected[^ir8547].',
      title: 'NIST IR 8547 status terms (click one)',
      state: { d: 1 },
      cap: (s) => `**${DEF[s.d][0]}** means that ${DEF[s.d][1]}[^ir8547]`,
      draw: (f, s) => Stages(DEF.map((r, i) => ({ s: r[0], set: ['d', i], cls: i === s.d ? 'acc' : '' })), { bw: 100, gap: 20 }),
      art: { title: 'NIST IR 8547, Section 4', lang: 'text', body: 'The terms "acceptable," "deprecated," "disallowed," and "legacy use" are used throughout SP 800-131A to indicate the approval status of an algorithm' },
    });
    const CN = [
      ['Key establishment', 'ML-KEM-1024'], ['Signatures', 'ML-DSA-87'], ['Firmware and software signing', 'LMS or XMSS (LMS with SHA-256/192 recommended)'],
      ['Symmetric encryption', 'AES-256'], ['Hashing', 'SHA-384 or SHA-512'], ['Not approved in national security systems', 'SLH-DSA'],
    ];
    st({
      text: '[[nss|National security systems]] follow [[cnsa2]], not [[nist|NIST\'s]] defaults: the top parameter sets only ([[mlkem|ML-KEM-1024]], [[mldsa|ML-DSA-87]], [[aes|AES-256]]), and NSA expects new deployments to comply from January 1, 2027[^cnsafaq].',
      title: 'CNSA 2.0 algorithms',
      draw: () => Table([['Use', 'CNSA 2.0'], ...CN.map((r, i) => [{ s: r[0], b: true }, { s: r[1], cls: i === 5 ? 'acc' : '' }])], { colW: [170, 220] }),
      art: { title: 'CNSA 2.0 FAQ, version 2.2 (October 2026)', lang: 'text', body: 'Starting on January 1, 2027, NSA expects new deployments to be compliant with CNSA 2.0, unless otherwise explicitly noted in profiles.', hl: [0] },
      note: 'NSA also expects fielded equipment to be transitioned by December 31, 2030 and all national security system cryptography to be quantum-resistant by December 31, 2031[^cnsafaq].',
    });
    const DSA = { 44: 2420, 65: 3309, 87: 4627 };
    st({
      text: 'Check numbers in policy documents against the standard: [[omb|OMB]]\'s M-26-15 calls [[mldsa]] signatures "~1–2 KB", but [[fips|FIPS]] 204 sets them at {sig} bytes for ML-DSA-{ds}[^m2615][^fips204].',
      title: 'ML-DSA signature size: memo against standard',
      state: { ds: 44 },
      controls: [{ k: 'ds', type: 'choice', label: 'Parameter set', options: [[44, 'ML-DSA-44'], [65, 'ML-DSA-65'], [87, 'ML-DSA-87']] }],
      calc: (s) => ({ sig: fmt(DSA[s.ds]), over: DSA[s.ds] - 2000 }),
      cap: 'ML-DSA-{ds}: **{sig} bytes**, {over} bytes above the top of the memo\'s range. Plan bandwidth and storage from FIPS 204, not from summaries.',
      draw: (f, s) => Bars([{ label: 'M-26-15: "~1-2 KB" (top)', v: 2000, text: '2,000', cls: 'off' }, { label: `FIPS 204: ML-DSA-${s.ds}`, v: DSA[s.ds], text: fmt(DSA[s.ds]), cls: 'acc' }], { max: 4800, width: 200 }),
      art: { title: 'check_sizes.py', lang: 'py', body: (s) => `FIPS204_SIG = {"ML-DSA-44": 2420, "ML-DSA-65": 3309, "ML-DSA-87": 4627}   # bytes\nfor name, size in FIPS204_SIG.items():\n    print(name, size, "within ~1-2 KB" if size <= 2000 else "larger than 2 KB")\n# ML-DSA-44 2420 larger than 2 KB\n# ML-DSA-65 3309 larger than 2 KB\n# ML-DSA-87 4627 larger than 2 KB`, hl: (s) => [{ 44: 3, 65: 4, 87: 5 }[s.ds]] },
    });
    const PIVS = ['Issuing systems and PKI', 'Smart cards', 'Card readers', 'Middleware', 'Applications that accept the card'];
    st({
      text: 'Identity systems built on smart cards move slowest: [[nist]] notes that [[piv|PIV]] needs new issuance systems, cards, readers, middleware and [[pki]], all on multi-year replacement cycles, so their migration must start early[^ir8547].',
      title: 'Everything that must change for a post-quantum smart card',
      frames: PIVS.map((p, i) => ({ cap: `${p}: ${['the [[ca|CA]] must sign post-quantum certificates[^ir8547].', 'each card must hold and use a post-quantum key[^ir8547].', 'readers must handle the larger keys and signatures[^ir8547].', 'middleware must support the new algorithms[^ir8547].', 'every system that checks the card must accept the new signatures, and only then can the old cards retire[^ir8547].'][i]}`, ms: 2400 })),
      draw: (f) => Stages(PIVS, { on: f, done: true, bw: 136, perRow: 3, gap: 22 }),
      art: { title: 'NIST IR 8547, Section 4.2', lang: 'text', body: 'the Personal Identity Verification (PIV) standard [FIPS201] relies on PKI-based credentials whose issuance systems, smart cards, readers, middleware, and supporting public-key infrastructure must all be updated to support PQC algorithms.\nBecause deployed credentials and hardware follow multi-year issuance and replacement cycles, updates ... must begin early in the transition period' },
    });
    q({ q: 'Interview question: a county CIO has budget for one post-quantum project in 2027. What do you recommend, and how do you justify it?', a: 'Start with the internet-facing systems that carry long-lived confidential data, because harvest now, decrypt later exposes them today. In practice: (1) fix any public certificate chains with P-256 CA keys before March 15, 2027, since Chrome will block those sites; (2) upgrade the TLS termination points (load balancers, gateways, CDN settings) to offer X25519MLKEM768 and TLS 1.3, which protects every application behind them at once; (3) use the inventory to find long-secrecy systems on TLS 1.2 or old VPNs, and put vendor questions and contract language in place for what cannot be fixed by configuration. Justify it with Mosca\'s inequality: x + y versus z for each system, with x from records-retention rules.' });
  },
});
