// Cryptography for defenders: keys, signatures and TLS
// ---- lesson-local helpers ----------------------------------------------------------------
// SHA-256 in plain JS (checked against Python hashlib), so the hash steps compute live in the browser
const SHA_K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
function utf8(s) { const o = []; for (const ch of String(s)) { const c = ch.codePointAt(0); if (c < 0x80) o.push(c); else if (c < 0x800) o.push(0xc0 | (c >> 6), 0x80 | (c & 63)); else if (c < 0x10000) o.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); else o.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); } return o; }
function sha256b(bytes) {
  const m = bytes.slice(), bl = m.length * 8; m.push(0x80); while (m.length % 64 !== 56) m.push(0);
  for (let i = 7; i >= 0; i--) m.push(i > 3 ? 0 : (bl >>> (i * 8)) & 255);
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], w = new Array(64);
  const rr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < m.length; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = (m[o + 4 * i] << 24) | (m[o + 4 * i + 1] << 16) | (m[o + 4 * i + 2] << 8) | m[o + 4 * i + 3];
    for (let i = 16; i < 64; i++) { const s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + SHA_K[i] + w[i]) | 0, t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
  }
  const out = []; for (const x of H) for (let i = 3; i >= 0; i--) out.push((x >>> (i * 8)) & 255); return out;
}
const sup = (v) => String(v).replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]); // Unicode superscripts for SVG text
const hexOf = (b) => b.map((x) => x.toString(16).padStart(2, '0')).join('');
const sha256 = (s) => hexOf(sha256b(utf8(s)));
const hexMod = (h, n) => [...h].reduce((r, d) => (r * 16 + parseInt(d, 16)) % n, 0); // int(hexdigest, 16) % n
const modpow = (b, e, m) => { let r = 1; b %= m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e = Math.floor(e / 2); } return r; };
// Python literals, so the live code shows exactly what Python would run and print
const pyStr = (s) => '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t').replace(/[\x00-\x1f\x7f]/g, (c) => '\\x' + c.charCodeAt(0).toString(16).padStart(2, '0')) + '"';
const pyBytes = (arr) => {
  const q = arr.includes(39) && !arr.includes(34) ? '"' : "'";
  return 'b' + q + arr.map((c) => (c === 92 ? '\\\\' : c === 39 && q === "'" ? "\\'" : c === 9 ? '\\t' : c === 10 ? '\\n' : c === 13 ? '\\r' : c >= 32 && c < 127 ? String.fromCharCode(c) : '\\x' + c.toString(16).padStart(2, '0'))).join('') + q;
};
const bitsOf = (h) => [...h].flatMap((d) => { const v = parseInt(d, 16); return [8, 4, 2, 1].map((m) => (v & m ? 1 : 0)); });
const popDiff = (h1, h2) => { const a = bitsOf(h1), b = bitsOf(h2); return a.reduce((n, x, i) => n + (x !== b[i] ? 1 : 0), 0); };

// two lines of 32 hex digits; digits that differ from ref are vermilion
const HexLines = (h, ref) => Raw(32 * 7.8, 38, (x, y) => {
  let s = '';
  for (let i = 0; i < 64; i++) { const r = Math.floor(i / 32), c = i % 32, d = ref && ref[i] !== h[i]; s += `<text x="${x + c * 7.8 + 3.9}" y="${y + 13 + r * 19}" text-anchor="middle" font-size="12" class="mono ${d ? 'accT bold' : ''}">${h[i]}</text>`; }
  return s;
});
// 256 bits as a 16 x 16 grid: vermilion where the two hashes differ
const BitGrid = (h1, h2) => Raw(16 * 14, 16 * 14, (x, y) => {
  const a = bitsOf(h1), b = bitsOf(h2); let s = '';
  for (let i = 0; i < 256; i++) { const r = Math.floor(i / 16), c = i % 16; s += `<rect x="${x + c * 14}" y="${y + r * 14}" width="12" height="12" rx="2" class="cl"${a[i] !== b[i] ? ' style="fill:var(--acc)"' : ''}/>`; }
  return s;
});
// a labelled row of cells (characters or hex bytes); cls(i) picks each cell's class
const Cells = (label, items, cls, cwid = 12.5, size = 12) => V([
  T(label, { size: 11.5, cls: 'dim', anchor: 'start' }),
  Raw(items.length * cwid, 20, (x, y) => items.map((t, i) => { const c = cls(i); return `<rect x="${x + i * cwid}" y="${y}" width="${cwid - 1.5}" height="19" rx="2" class="cl ${/acc/.test(c) ? '' : c}"${/acc/.test(c) ? ' style="fill:var(--accW)"' : ''}/><text x="${x + i * cwid + (cwid - 1.5) / 2}" y="${y + 14}" text-anchor="middle" font-size="${size}" class="mono ${/acc/.test(c) ? 'accT bold' : /blu/.test(c) ? 'bluT' : ''}">${esc(t === ' ' ? '\u00a0' : t)}</text>`; }).join('')),
], { gap: 3, align: 'left' });

// ---- data computed once and checked with Python ----------------------------------------------
const BASE = 'Pay vendor $1,000';
// first collision among "msg-0", "msg-1", ... in SHA-256 cut to n bits (computed with Python hashlib)
const BDAY = { 8: ['msg-1', 'msg-6', 7], 12: ['msg-39', 'msg-119', 120], 16: ['msg-17', 'msg-171', 172], 20: ['msg-538', 'msg-699', 700], 24: ['msg-7216', 'msg-8433', 8434], 28: ['msg-22603', 'msg-23425', 23426], 32: ['msg-108856', 'msg-114806', 114807], 36: ['msg-58366', 'msg-541155', 541156], 40: ['msg-814247', 'msg-1012594', 1012595], 44: ['msg-1545455', 'msg-1803757', 1803758] };
// toy stream cipher for the nonce-reuse demo: SHA-256(key + nonce + counter) as keystream, standing in for AES in counter mode
const KS = (key, nonce, n) => { let out = []; for (let c = 0; out.length < n; c++) out = out.concat(sha256b(utf8(key + nonce).concat([0, 0, 0, c]))); return out.slice(0, n); };
const M1 = 'Meet at pump station 4 at 0900', M2 = 'Set PLC password to Alder2026!';
// real `openssl verify` output for every combination of faults (test PKI built with OpenSSL 3.0.13)
const VERIFY = {
  't0 e0 n0': 'leaf.pem: OK',
  't0 e0 n1': 'CN = permits.alder-county.example\nerror 62 at 0 depth lookup: hostname mismatch\nerror leaf.pem: verification failed',
  't0 e1 n0': 'CN = Example Issuing CA E1, O = Example Trust Services, C = US\nerror 10 at 1 depth lookup: certificate has expired\nerror leaf.pem: verification failed',
  't0 e1 n1': 'CN = permits.alder-county.example\nerror 62 at 0 depth lookup: hostname mismatch\nerror leaf.pem: verification failed',
  't1 e0 n0': 'CN = qermits.alder-county.example\nerror 7 at 0 depth lookup: certificate signature failure\nerror leaf.pem: verification failed',
  't1 e0 n1': 'CN = qermits.alder-county.example\nerror 62 at 0 depth lookup: hostname mismatch\nerror leaf.pem: verification failed',
  't1 e1 n0': 'CN = Example Issuing CA E1, O = Example Trust Services, C = US\nerror 10 at 1 depth lookup: certificate has expired\nCN = qermits.alder-county.example\nerror 7 at 0 depth lookup: certificate signature failure\nerror leaf.pem: verification failed',
  't1 e1 n1': 'CN = qermits.alder-county.example\nerror 62 at 0 depth lookup: hostname mismatch\nerror leaf.pem: verification failed',
};
const verifyOut = (s) => (s.untrusted ? (s.expired ? 'CN = Example Issuing CA E1, O = Example Trust Services, C = US' : 'C = US, O = Example Trust Services, CN = Example Issuing CA E1') + '\nerror 20 at 1 depth lookup: unable to get local issuer certificate\nerror leaf.pem: verification failed' : VERIFY[`t${+s.tamper} e${+s.expired} n${+s.name}`]);
const TRACE = ['>>> TLS 1.3, Handshake [length 00ef], ClientHello', '<<< TLS 1.3, Handshake [length 007a], ServerHello', '<<< TLS 1.3, Handshake [length 0006], EncryptedExtensions', '<<< TLS 1.3, Handshake [length 044d], Certificate', '<<< TLS 1.3, Handshake [length 0050], CertificateVerify', '<<< TLS 1.3, Handshake [length 0034], Finished', '>>> TLS 1.3, ChangeCipherSpec [length 0001]', '>>> TLS 1.3, Handshake [length 0034], Finished', 'Peer signature type: ECDSA', 'Server Temp Key: X25519, 253 bits', 'New, TLSv1.3, Cipher is TLS_AES_256_GCM_SHA384', 'Verify return code: 0 (ok)'].join('\n');

LESSON({
  id: 'crypto-basics',
  track: 'pqc',
  title: 'Cryptography for defenders: keys, signatures and TLS',
  minutes: 35,
  card: 'Hashes, encryption, key exchange, signatures and certificates, and how TLS 1.3 combines them, so the December 2026 warnings about elliptic curves make sense.',
  summary: 'The four building blocks of every HTTPS connection, which of them the December 2026 warnings and future quantum computers threaten, and how to check a certificate chain yourself.',
  keyPoints: [
    'Every HTTPS connection combines four building blocks: a [[keyex]] agrees on a fresh secret, [[sig|signatures]] in a [[cert]] chain prove who the server is, [[symenc]] protects the data, and [[hash|hashes]] tie the steps together.',
    'The [[pubkey|public-key]] blocks ([[rsa]] and [[ecc]]) are what a future quantum computer would break. In December 2026, US agencies also said AI companies had disclosed "discoveries that impact the security of some cryptography currently in use"[^joint]; Mozilla understands this as a classical advance[^mozilla].',
    'From March 15, 2027, Chrome plans to reject website certificates whose chain contains a [[p256]] CA key[^ccadb]; listing the key type of every certificate a server sends, and checking the root in the browser\'s certificate viewer, shows whether a site is affected.',
    'Hashes and AES are not the weak point, but [[aesgcm]] fails badly if a [[nonce]] ever repeats under the same key: NIST calls nonce uniqueness "almost as important as the secrecy of the key"[^sp80038d].',
    'A browser trusts a server key only if every signature from a root in its [[truststore]] down to the server certificate verifies and the dates and name match; one bad link fails the whole chain.',
    'Every TLS 1.3 public-key exchange uses throwaway keys ([[fs]]), so a stolen server key does not unlock recorded traffic[^rfc9846]. A future quantum computer would, which is why key exchange is moving to the [[hybrid]] hybrid first.',
  ],
  defs: {
    hash: ['hash function', 'cryptographic building block', 'A function that turns any input into a fixed-size fingerprint, such as the 256 bits of SHA-256. Changing one character of the input flips about half the output bits, and nobody can find two inputs with the same output. Used for file integrity, inside signatures and throughout TLS.'],
    sha256: ['SHA-256', 'hash function', 'The 256-bit member of the SHA-2 family (FIPS 180-4). It is the hash in most certificates and in the 64-hex-digit file hashes that advisories list as indicators of compromise.'],
    collision: ['collision', 'event', 'Two different inputs with the same hash output. For an n-bit hash, a search finds one after about 2^{n/2} tries, so for SHA-256 about 2^{128}: out of reach.'],
    symenc: ['symmetric encryption', 'kind of cryptography', 'Encryption in which the same secret key locks and unlocks the data. It is fast enough for bulk traffic, but both sides must already share the key, which is what a key exchange provides.'],
    aes: ['AES', 'block cipher', 'The Advanced Encryption Standard (FIPS 197): the symmetric cipher used almost everywhere, with 128-, 192- or 256-bit keys. NSA\'s suites for national security systems keep AES-256.'],
    aesgcm: ['AES-GCM', 'encryption mode', 'AES in Galois/Counter Mode (NIST SP 800-38D). It encrypts data and attaches an authentication tag (16 bytes in TLS), so any change to the ciphertext is detected. Every message needs a nonce that never repeats with the same key. Most TLS connections use it.'],
    nonce: ['nonce', 'value', 'A "number used once": a value, often a counter, that must never repeat with the same key. AES-GCM in TLS uses a 12-byte nonce; repeating one leaks the XOR of two plaintexts and lets an attacker forge messages.'],
    pubkey: ['public-key cryptography', 'kind of cryptography', 'Cryptography with a key pair: a public key anyone may know and a private key only its owner holds. It makes key exchange and digital signatures possible between strangers. RSA and elliptic-curve cryptography are the main kinds in use; a large quantum computer would break both.'],
    keyex: ['key exchange', 'protocol step', 'A way for two parties who do not share a secret to agree on one over a network that an eavesdropper can read, such as Diffie-Hellman. In TLS 1.3 the browser and server run a fresh one for every new connection.'],
    dh: ['Diffie-Hellman', 'key exchange', 'The first public key exchange (1976). Each side picks a secret number x, sends g^{x} mod p, and raises the number it receives to its own secret; both get the same shared secret. An eavesdropper would have to solve a discrete logarithm.'],
    dlog: ['discrete logarithm', 'math problem', 'Given g, p and A = g^{a} mod p, find a. Believed infeasible for ordinary computers with 2,048-bit primes or 256-bit elliptic curves; Shor\'s algorithm on a large quantum computer solves it quickly.'],
    ecc: ['elliptic-curve cryptography', 'kind of public-key cryptography', 'Public-key cryptography built on points of an elliptic curve instead of numbers modulo a prime. It reaches the same security as RSA with much smaller keys: a 256-bit curve matches roughly 3,072-bit RSA. ECDHE (key exchange) and ECDSA (signatures) use it.'],
    x25519: ['X25519', 'key exchange', 'Elliptic-curve Diffie-Hellman on Curve25519 (RFC 7748), with 32-byte public keys. It is the most common key exchange in TLS 1.3 and the classical half of the X25519MLKEM768 hybrid.'],
    p256: ['P-256', 'elliptic curve', 'The NIST elliptic curve also called secp256r1 or prime256v1, used for ECDSA signatures and ECDH key exchange. In December 2026 Chrome announced it will stop trusting certificate chains that contain a P-256 CA key from March 15, 2027.'],
    p384: ['P-384', 'elliptic curve', 'The NIST curve secp384r1, larger than P-256. NSA\'s interim suite (CNSA 1.0) uses it, and Chrome recommends it, or RSA with at least 3,072 bits, for certificate authorities.'],
    rsa: ['RSA', 'public-key algorithm', 'The public-key system from 1977 whose security rests on the difficulty of factoring n = p × q. It signs many certificates and, in TLS 1.2 and earlier, could carry the session key. Common sizes are 2,048 and 3,072 bits.'],
    ecdsa: ['ECDSA', 'signature algorithm', 'The Elliptic Curve Digital Signature Algorithm (FIPS 186-5). Most TLS certificates are signed with ECDSA on P-256 or P-384, or with RSA.'],
    sig: ['digital signature', 'cryptographic building block', 'A value computed from a message with a private key that anyone can check with the matching public key. A valid signature proves that the key holder signed exactly these bytes. Used in certificates, software updates and the TLS handshake.'],
    cert: ['certificate', 'document', 'An X.509 certificate: a signed statement that ties a name (permits.alder-county.example) to a public key for a period of time. A certificate authority issues and signs it.'],
    ca: ['certificate authority', 'organization', 'An organization that checks who controls a name and signs certificates for it, such as a commercial CA or an agency\'s internal CA. Browsers trust only certificates that chain to a root CA in their trust store.'],
    truststore: ['trust store', 'list', 'The list of root CA certificates that a browser or operating system trusts, such as the Chrome Root Store. A certificate is trusted only if its chain ends at one of these roots. Agencies add their own private roots to managed laptops.'],
    fs: ['forward secrecy', 'security property', 'A property of a key exchange: each session uses a temporary key pair that is thrown away, so stealing the server\'s long-term private key later does not decrypt recorded sessions. Every TLS 1.3 public-key exchange provides it.'],
    hndl: ['harvest now, decrypt later', 'attack strategy', 'Recording encrypted traffic today and storing it until a future capability, such as a large quantum computer, can break its key exchange. It is the main reason key exchange is being upgraded before signatures.'],
    mlkem: ['ML-KEM', 'post-quantum algorithm', 'The NIST post-quantum key-establishment standard (FIPS 203, August 2024), based on module lattices. ML-KEM-768 has a 1,184-byte public key and is the post-quantum half of X25519MLKEM768.'],
    hybrid: ['X25519MLKEM768', 'TLS key exchange', 'A hybrid key exchange (RFC 10024) that runs X25519 and ML-KEM-768 together and combines both secrets, so the connection stays confidential as long as either one is unbroken. Current Chrome and Firefox versions offer it.'],
    keyshare: ['key share', 'TLS field', 'The public value each side sends in the TLS 1.3 key_share extension: 32 bytes for X25519, and 1,216 bytes for the client\'s X25519MLKEM768 hybrid share.'],
    sni: ['SNI', 'TLS field', 'Server Name Indication: the website name the browser puts in its first TLS message so that a server hosting many sites can pick the right certificate. Network sensors can read it unless Encrypted Client Hello is used.'],
    nsa: ['NSA', 'US federal agency', 'The National Security Agency. Besides signals intelligence, it sets the cryptography rules for national security systems and publishes cybersecurity advisories.'],
    oncd: ['National Cyber Director', 'White House office', 'The Office of the National Cyber Director (ONCD), which advises the President on cybersecurity policy and coordinates federal cyber strategy.'],
    cnsa: ['CNSA', 'algorithm suite', 'NSA\'s Commercial National Security Algorithm Suite for national security systems. CNSA 1.0 uses AES-256, SHA-384, P-384 and RSA of at least 3,072 bits; CNSA 2.0 uses AES-256, SHA-384 or SHA-512 and the post-quantum ML-KEM-1024 and ML-DSA-87.'],
    mtc: ['Merkle Tree Certificates', 'certificate format', 'A new design for web certificates, issued in batches, that keeps post-quantum signatures small enough for TLS. Chrome plans to support them from early 2027.'],
    ct: ['Certificate Transparency', 'system', 'Public, append-only logs of the certificates that trusted CAs issue, so a domain owner can spot a certificate issued for their domain without permission. Chrome requires publicly trusted certificates to be logged.'],
    hmac: ['HMAC', 'keyed hash', 'A hash computed with a secret key mixed in, so only holders of the key can produce or check it. TLS uses HMAC in its Finished messages and to derive keys.'],
  },
  sources: {
    joint: { t: 'Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities', by: 'Office of the National Cyber Director, NSA and CISA', d: '2026-12-02', u: 'https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities' },
    nsacsa: { t: 'Cybersecurity Advisory: Immediate Actions to Push Toward Post-Quantum (PP-26-4956)', by: 'NSA', d: '2026-12', u: 'https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF' },
    chrome: { t: 'Keeping HTTPS Connections Safe in Chrome (updated December 11, 2026)', by: 'Google Chrome Security Team', d: '2026-12-03', u: 'https://blog.google/security/keeping-https-connections-safe-in-chrome/' },
    ccadb: { t: 'Chrome will soon block certificate chains that include P-256 CA keys', by: 'Chrome Root Program, CCADB public list', d: '2026-12-03', u: 'https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o' },
    mozilla: { t: 'Accelerating our post-quantum transition', by: 'Mozilla', d: '2026-12-03', u: 'https://blog.mozilla.org/en/mozilla/post-quantum-transition/' },
    cfleap: { t: 'Project Quantum Leap: Cloudflare will be fully post-quantum in 2027', by: 'Cloudflare', d: '2026-12-03', u: 'https://blog.cloudflare.com/project-quantum-leap' },
    rfc9846: { t: 'RFC 9846: The Transport Layer Security (TLS) Protocol Version 1.3', by: 'IETF', d: '2026', u: 'https://www.rfc-editor.org/rfc/rfc9846.html' },
    rfc10024: { t: 'RFC 10024: Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3', by: 'IETF', d: '2026-08', u: 'https://datatracker.ietf.org/doc/rfc10024/' },
    rfc9849: { t: 'RFC 9849: TLS Encrypted Client Hello', by: 'IETF', d: '2026-03', u: 'https://www.rfc-editor.org/info/rfc9849/' },
    rfc7748: { t: 'RFC 7748: Elliptic Curves for Security', by: 'IETF', d: '2016-01', u: 'https://www.rfc-editor.org/rfc/rfc7748.html' },
    rfc5280: { t: 'RFC 5280: Internet X.509 Public Key Infrastructure Certificate and CRL Profile', by: 'IETF', d: '2008-05', u: 'https://www.rfc-editor.org/rfc/rfc5280.html' },
    fips180: { t: 'FIPS 180-4: Secure Hash Standard', by: 'NIST', d: '2015-08', u: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf' },
    fips203: { t: 'FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard', by: 'NIST', d: '2024-08', u: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf' },
    sp80038d: { t: 'SP 800-38D: Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC', by: 'NIST', d: '2007-11', u: 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-38d.pdf' },
    sp80057: { t: 'SP 800-57 Part 1 Rev. 5: Recommendation for Key Management, Table 2', by: 'NIST', d: '2020-05', u: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf' },
    fips186: { t: 'FIPS 186-5: Digital Signature Standard', by: 'NIST', d: '2023-02', u: 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf' },
    dh76: { t: 'New Directions in Cryptography', by: 'Whitfield Diffie and Martin Hellman, IEEE Transactions on Information Theory', d: '1976-11', u: 'https://ee.stanford.edu/~hellman/publications/24.pdf' },
    ir8547: { t: 'NIST IR 8547: Transition to Post-Quantum Cryptography Standards', by: 'NIST', d: '2026-10', u: 'https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------------ chapter 1
    ch('What cryptography does in every HTTPS connection');
    const PARTS = [
      { k: 'Key exchange', alg: 'X25519 (ECDHE)', what: 'browser and server each make a temporary key pair and combine the public halves into a shared secret that nobody watching the network can compute.' },
      { k: 'Signatures', alg: 'ECDSA with P-256 and P-384', what: 'a CA signed the server\'s certificate, and the server signs the handshake with the certificate\'s private key to prove it holds that key.' },
      { k: 'Bulk encryption', alg: 'AES-256-GCM', what: 'every byte of the page is encrypted with keys derived from the shared secret, and a tag on each record detects tampering.' },
      { k: 'Hashes', alg: 'SHA-384', what: 'a hash fingerprints the whole handshake and the session keys are derived from it, so a change to any handshake message breaks the connection.' },
    ];
    const THREAT = {
      none: ['', '', '', ''],
      ai: ['Under review: Firefox now ranks P-384 ahead of X25519 and P-256[^mozilla], and NSA asks operators to inventory elliptic curves other than P-384 and P-521[^nsacsa].', 'Under review: Chrome will block chains with a P-256 CA key from March 15, 2027[^ccadb].', 'Not named: NSA\'s suites keep AES-256[^nsacsa].', 'Not named: NSA\'s suites keep SHA-384 and SHA-512[^nsacsa].'],
      q: ['Broken: Shor\'s algorithm recovers the shared secret from recorded key shares, unless the [[hybrid]] hybrid was used.', 'Broken: Shor\'s algorithm derives a CA\'s private key from its public key, so an attacker could sign fake certificates.', 'Safe: Grover\'s algorithm only speeds up a key search by a square root, and NIST puts AES-256 in its highest post-quantum category[^ir8547].', 'Safe: SHA-256 and longer hashes keep enough strength[^ir8547].'],
    };
    const TCLS = { none: ['', '', '', ''], ai: ['acc ghost', 'acc ghost', 'blu', 'blu'], q: ['acc', 'acc', 'blu', 'blu'] };
    const TPILL = { none: ['', '', '', ''], ai: ['under review', 'under review', 'not named', 'not named'], q: ['broken', 'broken', 'safe', 'safe'] };
    st({
      text: 'Every HTTPS connection uses four building blocks: a [[keyex]] agrees on a fresh secret, [[sig|signatures]] prove the server\'s identity, [[symenc]] protects the data and [[hash|hashes]] bind the steps together. Click a block, then pick a threat.',
      title: 'One TLS 1.3 connection to a test server',
      state: { part: 0, threat: 'none' },
      controls: [{ k: 'threat', type: 'choice', label: 'Threat', options: [['none', 'None'], ['ai', 'December 2026 classical advance'], ['q', 'Large quantum computer']] }],
      calc: (s) => ({ detail: `**${PARTS[s.part].k}**: ${PARTS[s.part].what}` + (THREAT[s.threat][s.part] ? ` **${THREAT[s.threat][s.part]}**` : '') }),
      cap: (s) => s.detail,
      draw: (f, s) => V(PARTS.map((p, i) => {
        const sel = s.part === i, c = TCLS[s.threat][i] || (sel ? 'ink' : '');
        return H([
          Fixed(T(sel ? '▶' : ' ', { size: 14, cls: 'bold' }), 14),
          Box([{ s: p.k, cls: 'bold' }, { s: p.alg, mono: true, size: 12 }], { w: 230, cls: c, set: ['part', i] }),
          TPILL[s.threat][i] ? Pill(TPILL[s.threat][i], { cls: /acc/.test(c) ? 'acc' : 'blu' }) : gap(90, 10),
        ], { gap: 8 });
      }), { gap: 8, align: 'left' }),
      art: { title: 'What the test connection negotiated (openssl s_client)', lang: 'log', body: 'Peer signature type: ECDSA\nServer Temp Key: X25519, 253 bits\nNew, TLSv1.3, Cipher is TLS_AES_256_GCM_SHA384\nVerify return code: 0 (ok)', hl: (s) => [[1], [0, 3], [2], [2]][s.part] },
    });
    st({
      text: 'On December 2, 2026, the [[oncd]], the [[nsa]] and [[cisa]] said American AI companies had disclosed "discoveries that impact the security of some cryptography currently in use", and judged that they "do not present an immediate and widespread threat"[^joint].',
      title: 'What the joint statement says, and does not say',
      draw: () => Doc('Joint statement, December 2, 2026 (excerpts)', [
        { s: '"Recently, American SI companies have disclosed discoveries that impact the security of some cryptography currently in use."', cls: 'acc' },
        '"Our current assessment, in consultation with these technology companies, is that recent SI advances do not present an immediate and widespread threat to that cryptography."',
        { s: '"…it is incumbent upon industry and the government to work together to expeditiously upgrade our digital infrastructure and cybersecurity capabilities…"', cls: 'blu' },
        '',
        { s: 'Not in the statement: which algorithm, which company, or how the discovery works.', b: true },
      ], { width: 420, icon: 'gov' }),
      art: { title: 'NSA advisory PP-26-4956, action 1 (excerpt)', lang: 'text', body: 'Record which algorithms each system uses for key establishment, signatures, and certificates, particularly checking for algorithms not approved in CNSA 2.0 or CNSA 1.0 (e.g., DSA, elliptic curves other than P-384 or P-521 for ECDH or ECDSA, EdDSA, deprecated Diffie-Hellman groups, pairing-based cryptography).' },
      note: 'The statement writes "SI" (super intelligence) where most people write AI. NSA\'s advisory lists what [[cnsa]] does not approve; it does not say which of those algorithms the discoveries affect[^nsacsa]. Mozilla wrote that it understands there was "a substantial advance in classical cryptanalysis of at least one widely deployed public-key cryptosystem"[^mozilla].',
    });
    st({
      text: 'Chrome responded on December 3: from 00:00 UTC on March 15, 2027 (Chrome 164 and later), it plans to block website certificates that chain to a Chrome root if any [[ca|CA]] certificate in the chain has a [[p256]] key[^ccadb].',
      title: 'December 2026 to March 2027',
      frames: [
        { cap: 'December 2: the joint statement[^joint] and NSA\'s advisory[^nsacsa].', ms: 2400 },
        { cap: 'December 3: Chrome reports that, as of December 2, about 330 subordinate CA certificates trusted by Chrome and 3 Chrome roots have P-256 keys. They belong to 8 CA owners and account for about 25% of unexpired TLS certificates that Chrome trusts[^ccadb].', ms: 3600 },
        { cap: 'December 3: Firefox keeps preferring the hybrid key exchange and, when the hybrid is not available, will put P-384 ahead of X25519 and P-256[^mozilla].', ms: 3000 },
        { cap: 'December 11: Chrome clarifies that it "will not block P-256 root or intermediate CAs in locally trusted private PKIs"[^chrome].', ms: 3000 },
        { cap: 'From December 15: a 90-day certificate from a P-256 CA will still be valid on March 15, so it "will stop working in Chrome before it expires"[^ccadb].', ms: 3000 },
        { cap: 'March 15, 2027: Chrome shows a full-page warning on affected sites[^chrome]. It may move the date earlier or restrict more algorithms "with less notice than we would normally give"[^ccadb].', ms: 3400 },
      ],
      draw: (f) => Timeline([
        { t: 'Dec 2, 2026', s: 'Joint statement; NSA advisory' },
        { t: 'Dec 3', s: 'Chrome Root Program: P-256 CA keys to be blocked', sub: '≈330 subordinate CAs and 3 roots, 8 CA owners, ≈25% of certificates' },
        { t: 'Dec 3', s: 'Mozilla: prefer P-384 when the hybrid is unavailable' },
        { t: 'Dec 11', s: 'Chrome: private PKIs not affected' },
        { t: 'Dec 15', s: 'New 90-day certificates from P-256 CAs outlive the cutoff' },
        { t: 'Mar 15, 2027', s: 'Chrome 164+: chains with a P-256 CA key blocked', cls: 'acc' },
      ], { upto: f, on: f, width: 420 }),
      art: { title: 'Chrome Root Program announcement, "What is changing" (excerpt)', lang: 'text', body: '- Chrome will reject any certificate whose chain to a Chrome Root Store root relies on a P-256 CA certificate. This covers roots and subordinate CAs (including cross-certificates).\n- Affected sites will show a certificate error.\n- The change applies to all certificates, regardless of when they were issued or when they expire. A certificate issued before the enforcement date will stop working on that date.\n- Subscriber keys are not affected at this time. A leaf certificate with a P-256 key will continue to work as long as no CA certificate in its chain uses P-256.' },
    });
    const CHK = {
      p256: { name: 'Example Issuing CA E1', bits: 256, curve: 'P-256' },
      p384: { name: 'Example Issuing CA E2', bits: 384, curve: 'P-384' },
      rsa: { name: 'Example Issuing CA R2', bits: 3072, curve: null },
    };
    st({
      text: 'To check a site, download the chain its server sends and print each certificate\'s key: certificate 0 is the server\'s own (not affected for now), and any later certificate with a [[p256]] key is a CA key that Chrome will block. Switch the intermediate CA\'s key type.',
      title: 'A test server\'s chain (example names)',
      state: { ik: 'p256' },
      controls: [{ k: 'ik', type: 'choice', label: 'Intermediate CA key', options: [['p256', 'P-256'], ['p384', 'P-384'], ['rsa', 'RSA-3072']] }],
      calc: (s) => ({ verdict: s.ik === 'p256' ? 'blocked in Chrome from March 15, 2027' : 'not affected by Chrome\'s change' }),
      cap: (s) => 'With this intermediate the chain is **{verdict}**.' + (s.ik === 'p256' ? '' : ' Chrome recommends [[p384]] or RSA of at least 3,072 bits for CA keys, and notes that neither protects against quantum computers[^ccadb].'),
      draw: (f, s) => {
        const c = CHK[s.ik], bad = s.ik === 'p256';
        return V([
          Box([{ s: 'Example Root R1', cls: 'bold' }, 'root CA · key P-384 · not sent'], { w: 300 }),
          Arrow({ dir: 'down', label: 'signs' }),
          Box([{ s: c.name, cls: 'bold' }, `certificate 1 · CA key ${c.curve || 'RSA ' + c.bits}`], { w: 300, cls: bad ? 'acc' : 'blu' }),
          Arrow({ dir: 'down', label: 'signs', cls: bad ? 'acc' : '' }),
          Box([{ s: 'permits.alder-county.example', cls: 'bold' }, 'certificate 0 · server key P-256'], { w: 300 }),
          Pill(bad ? 'Chrome 164+: blocked' : 'Chrome 164+: trusted', { cls: bad ? 'acc' : 'blu' }),
        ], { gap: 4 });
      },
      art: { title: 'Shell: list the key of every certificate a server sends', lang: 'sh', body: (s) => { const c = CHK[s.ik]; return `$ openssl s_client -connect permits.alder-county.example:443 -showcerts </dev/null 2>/dev/null > chain.txt\n$ openssl storeutl -noout -text -certs chain.txt 2>/dev/null | grep -E "^[0-9]+: Cert|Subject:|Public-Key:|NIST CURVE"\n0: Certificate\n        Subject: CN=permits.alder-county.example\n                Public-Key: (256 bit)\n                NIST CURVE: P-256\n1: Certificate\n        Subject: C=US, O=Example Trust Services, CN=${c.name}\n                Public-Key: (${c.bits} bit)` + (c.curve ? `\n                NIST CURVE: ${c.curve}` : ''); }, hl: (s) => (s.ik === 'rsa' ? [8] : [8, 9]) },
      note: 'Real output from a test server built with OpenSSL 3.0. Servers usually do not send the root, so check it in the browser\'s certificate viewer; a Chrome root with a P-256 key is covered by the rule too[^ccadb].',
    });
    q({ q: 'A county website\'s certificate has a P-256 key. It was issued by an intermediate CA with a P-384 key, under an RSA-4096 root in Chrome\'s store. What happens in Chrome after March 15, 2027?', choices: ['Blocked, because the server key is P-256', 'Still trusted: the rule covers CA certificates, and none in this chain uses P-256', 'Blocked, because the root uses RSA'], a: 1, why: 'The rule covers CA certificates in the chain: roots, subordinate CAs and cross-certificates. Subscriber (server) keys are "not affected at this time"[^ccadb], although Chrome encourages moving them off P-256 as well[^chrome].', hints: ['Read the rule again: which certificates does it name?', '', 'RSA keys are not affected by this change.'] });

    // ------------------------------------------------------------------ chapter 2
    ch('Hashes: fingerprints that change completely');
    st({
      text: 'A [[hash]] such as [[sha256]] turns any input into a 256-bit fingerprint[^fips180]. Change one character and about half of the 256 bits flip: the grid compares the hash of your text with the hash of "Pay vendor $1,000".',
      title: 'SHA-256 of "Pay vendor $1,000" and of your text; vermilion = differs',
      state: { t: 'Pay vendor $1,001' },
      controls: [
        { k: 't', type: 'text', label: 'Your text', placeholder: 'Pay vendor $1,000' },
        { type: 'button', label: 'Change one digit', set: { t: 'Pay vendor $1,001' } },
        { type: 'button', label: 'Lower-case p', set: { t: 'pay vendor $1,000' } },
        { type: 'button', label: 'Same text', set: { t: 'Pay vendor $1,000' } },
      ],
      calc: (s) => { const h0 = sha256(BASE), h1 = sha256(s.t), d = popDiff(h0, h1); return { h0, h1, diff: d, pct: Math.round((d / 256) * 100) }; },
      cap: (s) => (s.diff === 0 ? 'Same text, same hash: **0 of 256 bits differ**. That is how a hash shows that a file was not changed.' : '**{diff} of 256 bits differ** ({pct}%). Nothing in the new hash shows how small the change was.'),
      draw: (f, s) => V([
        T('SHA-256("Pay vendor $1,000")', { size: 11.5, cls: 'dim' }), HexLines(s.h0),
        T('SHA-256(your text)', { size: 11.5, cls: 'dim' }), HexLines(s.h1, s.h0),
        BitGrid(s.h0, s.h1),
      ], { gap: 6 }),
      art: { title: 'Python', lang: 'py', body: (s) => `import hashlib\na = hashlib.sha256(${pyStr(BASE)}.encode()).hexdigest()\nb = hashlib.sha256(${pyStr(s.t)}.encode()).hexdigest()\nprint(a)\n# -> ${s.h0}\nprint(b)\n# -> ${s.h1}\nprint(bin(int(a, 16) ^ int(b, 16)).count("1"), "of 256 bits differ")  # ${s.diff} of 256 bits differ`, hl: [2, 6] },
    });
    st({
      text: 'The same property makes file hashes weak [[ioc|indicators]]: if an attacker changes one byte of a malware file, its SHA-256 changes completely and a search for the advisory\'s hash finds nothing.',
      title: 'A hash search after the attacker rebuilds the file (example values)',
      state: { rebuilt: false },
      controls: [{ k: 'rebuilt', type: 'toggle', label: 'Attacker changes one byte and redeploys' }],
      calc: (s) => { const ioc = sha256('example loader build 1'), seen = s.rebuilt ? sha256('example loader build 2') : ioc; return { ioc, seen, hits: s.rebuilt ? 0 : 3 }; },
      cap: (s) => (s.rebuilt ? 'The query returns **0 results**, even though the same malware runs on three machines. Search for what the file does as well as for its hash.' : 'The query finds the loader on **{hits} machines**.'),
      draw: (f, s) => V([
        Doc('Advisory indicator (example)', [{ s: 'SHA-256', b: true }, { s: s.ioc.slice(0, 32), mono: true }, { s: s.ioc.slice(32), mono: true }], { width: 330, icon: 'doc' }),
        Arrow({ dir: 'down', label: s.rebuilt ? 'no match' : 'match', cls: s.rebuilt ? 'acc' : 'blu' }),
        Doc('File on county laptops', [{ s: 'SHA-256', b: true }, { s: s.seen.slice(0, 32), mono: true, cls: s.rebuilt ? 'acc' : '' }, { s: s.seen.slice(32), mono: true, cls: s.rebuilt ? 'acc' : '' }], { width: 330, icon: 'laptop' }),
      ], { gap: 4 }),
      art: { title: 'KQL (Microsoft Defender), example', lang: 'kql', body: (s) => `DeviceFileEvents\n| where SHA256 == "${s.ioc}"\n| summarize count() by DeviceName\n// ${s.hits} results` },
    });
    st({
      text: 'Finding two inputs with the same hash (a [[collision]]) takes about 2^{n/2} tries for an n-bit hash. Drag {bits} to see real collisions in SHA-256 cut to that many bits; at the full 256 bits the same search needs about 2^{128} tries.',
      title: 'Tries until the first collision (bar length = log₂ of tries)',
      state: { bits: 24 },
      controls: [{ k: 'bits', type: 'range', min: 8, max: 44, step: 4, label: 'Hash length', fmt: (v) => v + ' bits' }],
      calc: (s) => { const [a, b, tries] = BDAY[s.bits]; return { a, b, tries, ha: sha256(a).slice(0, s.bits / 4) }; },
      cap: '"{a}" and "{b}" share their first {bits} bits ({ha} in hex), found after {tries} tries.',
      draw: (f, s) => Bars([...Object.keys(BDAY).map((n) => ({ label: n + '-bit', v: Math.log2(BDAY[n][2]), text: BDAY[n][2].toLocaleString('en-US'), cls: +n === s.bits ? 'acc' : '' })), { label: '256-bit', v: 128, text: '≈ 2¹²⁸', cls: 'blu' }], { width: 240, max: 128 }),
      art: { title: 'Python: search for a collision in cut-down SHA-256', lang: 'py', body: (s) => `import hashlib\nbits = ${s.bits}\nseen = {}\ni = 0\nwhile True:\n    m = f"msg-{i}"\n    h = int.from_bytes(hashlib.sha256(m.encode()).digest(), "big") >> (256 - bits)\n    if h in seen:\n        break\n    seen[h] = m\n    i += 1\nprint(seen[h], m, i + 1)  # ${s.a} ${s.b} ${s.tries}`, hl: [1] },
    });
    q({ q: 'An advisory lists the SHA-256 of a ransomware loader. The group recompiles the loader with one string changed. What happens to a detection rule that matches only that hash?', choices: ['It still matches, because most of the file is the same', 'It misses, because the new hash is unrelated to the old one', 'It matches about half the time'], a: 1, why: 'A one-byte change flips about half the hash bits, so the new hash shares nothing useful with the old one. Hash indicators are cheap for attackers to change; detections based on behavior last longer.', hints: ['Similar files do not have similar hashes.', '', 'Hash matching is exact: equal or not.'] });

    // ------------------------------------------------------------------ chapter 3
    ch('Symmetric encryption: one shared key, and a nonce that never repeats');
    const GCMSTEP = (f) => {
      const top = H([Box([{ s: 'Plaintext', cls: 'bold' }, { s: 'GET /permits/2291', mono: true, size: 12 }], { w: 170 }), Box([{ s: 'Key', cls: 'bold' }, '256 bits, shared'], { w: 120, cls: 'blu' }), Box([{ s: 'Nonce', cls: 'bold' }, { s: '…0017', mono: true, size: 12 }], { w: 90 })], { gap: 10 });
      const enc = Box('AES-GCM encrypt', { w: 200, cls: f === 0 ? 'acc' : '' });
      const out = H([Box([{ s: 'Ciphertext', cls: 'bold' }, { s: f === 3 ? '9f 3a 51 … (bit flipped)' : '9f 3a 50 …', mono: true, size: 12 }], { w: 210, cls: f === 3 ? 'acc' : '' }), Box([{ s: 'Tag', cls: 'bold' }, '16 bytes'], { w: 90 })], { gap: 10 });
      const dec = Box('AES-GCM decrypt (same key)', { w: 220, cls: f === 2 ? 'blu' : f === 3 ? 'acc' : '' });
      const res = f === 3 ? Pill('FAIL: tag does not match, nothing decrypted', { cls: 'acc' }) : Pill('GET /permits/2291', { cls: 'blu', mono: true });
      return V([top, Arrow({ dir: 'down' }), enc, Fade(Arrow({ dir: 'down' }), f < 1), Fade(out, f < 1), Fade(Arrow({ dir: 'down', label: f === 3 ? 'attacker flips a bit' : 'sent', cls: f === 3 ? 'acc' : '' }), f < 2), Fade(dec, f < 2), Hide(res, f < 2)], { gap: 4 });
    };
    st({
      text: '[[aesgcm]] encrypts with one secret key that both sides share and attaches a tag; the receiver recomputes the tag and refuses to decrypt anything that was changed in transit[^sp80038d].',
      title: 'AES-GCM, one message (example values)',
      frames: [
        { cap: 'The sender feeds the plaintext, the shared key and a fresh nonce into AES-GCM.' },
        { cap: 'Out come the ciphertext, as long as the plaintext, and a 16-byte authentication tag.' },
        { cap: 'The receiver, holding the same key, checks the tag and recovers the plaintext.' },
        { cap: 'If anyone changes even one bit of the ciphertext, the tag check fails and the receiver discards the record.', ms: 3000 },
      ],
      draw: (f) => GCMSTEP(f),
      art: { title: 'One TLS 1.3 record on the wire (example bytes)', lang: 'hex', body: '17 03 03 00 22   type 23 (application data), version 0x0303, length 34\n9f 3a 50 c4 1e 07 b2 88 6d 51 0a f3 e9 27 41 d8 2c a1\n                 ciphertext: 17 bytes of data + 1 byte of record type\n5b e1 07 9c 33 a0 d4 12 88 6e f0 4b 2d 19 c7 70\n                 tag: 16 bytes' },
      note: '[[aes]] itself is not the target of the December 2026 warnings: NSA\'s suites for national security systems keep AES-256[^nsacsa], and NIST places AES-256 in its highest post-quantum security category[^ir8547]. Public-key cryptography only sets up the key; symmetric encryption carries the data.',
    });
    st({
      text: 'If the same key and [[nonce]] encrypt two messages, XOR-ing the two ciphertexts cancels the keystream and leaves the XOR of the two plaintexts, so an attacker who knows one message can read the other. NIST calls nonce uniqueness "almost as important as the secrecy of the key"[^sp80038d].',
      title: 'Two messages, one key: what an eavesdropper computes (example)',
      state: { reuse: true },
      controls: [{ k: 'reuse', type: 'toggle', label: 'Reuse the nonce for message 2' }],
      calc: (s) => {
        const p1 = utf8(M1), p2 = utf8(M2), n = Math.min(p1.length, p2.length);
        const k1 = KS('county-secret-key', 'nonce-1', p1.length), k2 = KS('county-secret-key', s.reuse ? 'nonce-1' : 'nonce-2', p2.length);
        const c1 = p1.map((x, i) => x ^ k1[i]), c2 = p2.map((x, i) => x ^ k2[i]);
        const rec = [...Array(n).keys()].map((i) => c1[i] ^ c2[i] ^ p1[i]);
        return { shown: rec.map((c) => (c >= 32 && c < 127 ? String.fromCharCode(c) : '·')), recRepr: pyBytes(rec), ok: rec.filter((c, i) => c === p2[i]).length, n };
      },
      cap: (s) => (s.reuse ? 'Nonce reused: the attacker recovers **{ok} of {n} characters** of message 2 without the key.' : 'Different nonces: the result is noise; **{ok} of {n}** characters match only by chance.'),
      draw: (f, s) => V([
        Cells('Message 1 (the attacker knows or guesses it)', [...M1], () => ''),
        Cells('Message 2 (secret)', [...M2], () => 'off'),
        Cells('Attacker computes c1 ⊕ c2 ⊕ message 1', s.shown, (i) => (s.shown[i] === M2[i] ? 'acc' : 'off')),
      ], { gap: 10, align: 'left' }),
      art: { title: 'Python (a SHA-256 keystream stands in for AES in counter mode, which GCM uses inside)', lang: 'py', body: (s) => `import hashlib\ndef keystream(key, nonce, n):\n    out = b""\n    counter = 0\n    while len(out) < n:\n        out += hashlib.sha256(key + nonce + counter.to_bytes(4, "big")).digest()\n        counter += 1\n    return out[:n]\ndef xor(a, b):\n    return bytes(x ^ y for x, y in zip(a, b))\nkey = b"county-secret-key"\np1 = b"${M1}"\np2 = b"${M2}"\nc1 = xor(p1, keystream(key, b"nonce-1", len(p1)))\nc2 = xor(p2, keystream(key, b"${s.reuse ? 'nonce-1' : 'nonce-2'}", len(p2)))\nprint(xor(xor(c1, c2), p1))\n# -> ${s.recRepr}`, hl: [14] },
      note: 'With AES-GCM a repeated nonce also lets the attacker work out the key used for the tag and then forge messages that pass the tag check[^sp80038d].',
    });
    const IV = [0x5c, 0x2f, 0x8e, 0x0a, 0x91, 0xd3, 0xb7, 0x46, 0x6e, 0x0f, 0x12, 0xaa];
    const h2 = (x) => x.toString(16).padStart(2, '0');
    st({
      text: 'TLS 1.3 never repeats a nonce under the same key: each record\'s nonce is the current key\'s write IV XORed with the record\'s sequence number, which restarts at 0 whenever the key changes, and each direction has its own key and IV[^rfc9846]. Drag {seq}.',
      title: 'Per-record nonce = IV ⊕ sequence number (example IV)',
      state: { seq: 3 },
      controls: [{ k: 'seq', type: 'range', min: 0, max: 15, step: 1, label: 'Record number' }],
      calc: (s) => { const sq = Array(12).fill(0); sq[11] = s.seq; const nn = IV.map((x, i) => x ^ sq[i]); return { sq, nn, nhex: nn.map(h2).join('') }; },
      cap: 'Record {seq} uses nonce {nhex}; no two records under this key share one.',
      draw: (f, s) => V([
        Cells('Write IV for this traffic key (from the key schedule)', IV.map(h2), () => '', 30, 12.5),
        T('⊕', { size: 16, cls: 'dim' }),
        Cells('Sequence number, padded to 12 bytes', s.sq.map(h2), (i) => (i === 11 ? 'blu' : 'off'), 30, 12.5),
        T('=', { size: 16, cls: 'dim' }),
        Cells('Nonce for this record', s.nn.map(h2), (i) => (i === 11 ? 'acc' : ''), 30, 12.5),
      ], { gap: 4, align: 'left' }),
      art: { title: 'Python', lang: 'py', body: (s) => `iv = bytes.fromhex("${IV.map(h2).join('')}")  # example write IV for the current traffic key\nseq = ${s.seq}  # record number under this key\nnonce = bytes(a ^ b for a, b in zip(iv, seq.to_bytes(12, "big")))\nprint(nonce.hex())  # ${s.nhex}`, hl: [1] },
    });
    q({ q: 'A vendor gateway at an Alder Valley Water District pump station encrypts telemetry with AES-GCM under one fixed key, and its nonce counter restarts at 0 after every power cycle. What is the problem?', choices: ['None: AES-GCM is an approved algorithm', 'After each restart, nonces repeat under the same key, which leaks plaintext and lets an attacker forge telemetry', 'The authentication tag gets shorter'], a: 1, why: 'Every restart replays nonces 0, 1, 2 … under the same key. NIST says nonce uniqueness "is almost as important as the secrecy of the key"[^sp80038d]: a repeat leaks the XOR of plaintexts and lets the attacker forge tags.', hints: ['An approved algorithm used against its rules is not secure.', '', 'The tag length is fixed; the problem is elsewhere.'] });

    // ------------------------------------------------------------------ chapter 4
    ch('Key exchange: agreeing on a secret in public');
    st({
      text: 'In [[dh]], Alice and Bob each keep a secret number and send only g^{secret} mod p; each raises what it receives to its own secret, and both arrive at the same number[^dh76]. Drag {a} and {b}.',
      title: 'Diffie-Hellman with p = 23 and g = 5 (toy numbers)',
      state: { a: 6, b: 15 },
      controls: [
        { k: 'a', type: 'range', min: 2, max: 21, step: 1, label: 'Alice\'s secret a' },
        { k: 'b', type: 'range', min: 2, max: 21, step: 1, label: 'Bob\'s secret b' },
      ],
      calc: (s) => { const A = modpow(5, s.a, 23), B = modpow(5, s.b, 23); return { A, B, sA: modpow(B, s.a, 23), sB: modpow(A, s.b, 23) }; },
      cap: 'Both compute **{sA}**. Eve sees 23, 5, {A} and {B}, but neither secret.',
      draw: (f, s) => V([
        H([
          Box([{ s: 'Alice', cls: 'bold' }, `secret a = ${s.a}`, { s: `A = 5${sup(s.a)} mod 23 = ${s.A}`, mono: true, size: 11.5 }, { s: `${s.B}${sup(s.a)} mod 23 = ${s.sA}`, mono: true, size: 11.5, cls: 'bold' }], { w: 165, cls: 'blu' }),
          V([Arrow({ len: 70, label: `A = ${s.A}` }), Arrow({ len: 70, dir: 'left', label: `B = ${s.B}` })], { gap: 2 }),
          Box([{ s: 'Bob', cls: 'bold' }, `secret b = ${s.b}`, { s: `B = 5${sup(s.b)} mod 23 = ${s.B}`, mono: true, size: 11.5 }, { s: `${s.A}${sup(s.b)} mod 23 = ${s.sB}`, mono: true, size: 11.5, cls: 'bold' }], { w: 165, cls: 'blu' }),
        ], { gap: 8 }),
        Box([{ s: 'Eve copies everything on the wire', cls: 'bold' }, { s: `p = 23, g = 5, A = ${s.A}, B = ${s.B}`, mono: true, size: 12 }], { w: 300, cls: 'acc' }),
      ], { gap: 12 }),
      art: { title: 'Python', lang: 'py', body: (s) => `p, g = 23, 5  # public: a prime and a generator\na, b = ${s.a}, ${s.b}  # Alice's and Bob's secrets, never sent\nA = pow(g, a, p)  # Alice sends A\nB = pow(g, b, p)  # Bob sends B\nprint(A, B)  # ${s.A} ${s.B}\nprint(pow(B, a, p), pow(A, b, p))  # ${s.sA} ${s.sB}`, hl: [1] },
    });
    const STR = [[112, '2,048', '224–255', '3-key TDEA'], [128, '3,072', '256–383 (P-256)', 'AES-128'], [192, '7,680', '384–511 (P-384)', 'AES-192'], [256, '15,360', '512+ (P-521)', 'AES-256']];
    st({
      text: 'To read the traffic, Eve must recover a secret from A = g^{a} mod p, a [[dlog|discrete logarithm]]: trivial for p = 23, but NIST rates a 2,048-bit prime at 112 bits of security (about 2^{112} operations) and a 256-bit elliptic curve at 128[^sp80057]. Pick a security level.',
      title: 'Key sizes with comparable classical security (NIST SP 800-57)',
      state: { lvl: 1 },
      controls: [{ k: 'lvl', type: 'choice', label: 'Security strength', options: [[0, '112 bits'], [1, '128 bits'], [2, '192 bits'], [3, '256 bits']] }],
      calc: (s) => ({ sec: STR[s.lvl][0], rsa: STR[s.lvl][1], ecc: STR[s.lvl][2].replace(/ \(.*/, '') }),
      cap: '{sec}-bit security needs an RSA or Diffie-Hellman modulus of {rsa} bits, or an elliptic-curve key of {ecc} bits. Every RSA, Diffie-Hellman and elliptic-curve size in the table falls to Shor\'s algorithm on a large quantum computer, as [[@quantum-threat|the next lesson]] explains.',
      draw: (f, s) => Table([['Security (bits)', 'RSA or DH modulus', 'Elliptic-curve key', 'Symmetric cipher'], ...STR.map((r, i) => [{ s: String(r[0]), set: ['lvl', i] }, r[1], r[2], r[3]])], { hi: { [s.lvl + 1]: 'blu' }, colW: [90, 110, 140, 110] }),
      art: { title: 'Python: Eve\'s brute force works only on toy numbers', lang: 'py', body: 'p, g, A = 23, 5, 8\nx = next(x for x in range(1, p) if pow(g, x, p) == A)\nprint(x)  # 6\n# for a 2,048-bit p, range(1, p) has about 2^2048 numbers;\n# the best known classical shortcut still needs about 2^112 operations' },
    });
    st({
      text: 'Elliptic curves run the same exchange with much smaller numbers: an [[x25519]] public key is 32 bytes[^rfc7748], against 256 bytes for 2,048-bit Diffie-Hellman, while the post-quantum [[mlkem]] key that browsers now add is 1,184 bytes[^fips203].',
      title: 'Bytes the browser sends for one key exchange',
      draw: () => Bars([
        { label: 'X25519', v: 32, text: '32' },
        { label: 'P-256 (uncompressed)', v: 65, text: '65' },
        { label: 'P-384 (uncompressed)', v: 97, text: '97' },
        { label: 'DH, 2,048-bit prime', v: 256, text: '256' },
        { label: 'ML-KEM-768', v: 1184, text: '1,184', cls: 'blu' },
        { label: 'X25519MLKEM768', v: 1216, text: '1,216', cls: 'blu' },
      ], { width: 220 }),
      art: { title: 'Python: where the sizes come from', lang: 'py', body: 'sizes = {\n    "X25519": 32,  # RFC 7748\n    "P-256 (uncompressed)": 1 + 2 * 32,  # 0x04, then x and y\n    "P-384 (uncompressed)": 1 + 2 * 48,\n    "DH, 2,048-bit prime": 2048 // 8,\n    "ML-KEM-768": 384 * 3 + 32,  # FIPS 203: 384k + 32 bytes, k = 3\n}\nsizes["X25519MLKEM768"] = sizes["ML-KEM-768"] + sizes["X25519"]  # RFC 10024\nfor name, n in sizes.items():\n    print(f"{name}: {n} bytes")\n# -> X25519: 32 bytes\n# -> P-256 (uncompressed): 65 bytes\n# -> P-384 (uncompressed): 97 bytes\n# -> DH, 2,048-bit prime: 256 bytes\n# -> ML-KEM-768: 1184 bytes\n# -> X25519MLKEM768: 1216 bytes' },
    });

    // ------------------------------------------------------------------ chapter 5
    ch('Signatures: proving who sent exactly these bytes');
    st({
      text: 'A [[sig]] is computed from a message\'s hash with a private key and checked by anyone with the matching public key; a valid signature proves that the key holder signed exactly these bytes[^fips186].',
      title: 'A vendor signs an invoice; Alder County accounts payable checks it',
      frames: [
        { cap: 'The vendor hashes the invoice with SHA-256.', hl: [3] },
        { cap: 'The vendor signs the hash with its private key, which never leaves the vendor.', hl: [4] },
        { cap: 'The invoice and the signature travel together; neither is secret.', hl: [5] },
        { cap: 'The county checks the signature with the vendor\'s public key: it matches only if both the invoice and the signature are unchanged.', hl: [6], ms: 3000 },
      ],
      draw: (f) => Seq([['Vendor', null, 'building'], ['Alder County', null, 'gov']], [
        { a: 0, self: 'h = SHA-256(invoice)' },
        { a: 0, self: 'sig = sign(h, private key)' },
        { a: 0, b: 1, label: 'invoice + sig' },
        { a: 1, self: 'verify(sig, h, public key)', left: true, cls: 'blu' },
      ], f, { gx: 250 }),
      art: { title: 'Python (toy RSA key; real keys have 2,048 bits or more)', lang: 'py', body: 'import hashlib\nn, e, d = 3233, 17, 2753  # toy RSA key: n = 61 * 53; d is private\nmsg = "Pay Alder Paving $1,000"\nh = int(hashlib.sha256(msg.encode()).hexdigest(), 16) % n\nsig = pow(h, d, n)  # only the holder of d can compute this\nprint(h, sig)  # 695 1365\nprint(pow(sig, e, n) == h)  # True' },
    });
    st({
      text: 'Flip the switches: changing the invoice after signing, or re-signing it with any key other than the vendor\'s, makes the check with the vendor\'s public key (n = 3,233, e = 17) fail.',
      title: 'Toy RSA signature check (example)',
      state: { tamper: false, own: false },
      controls: [
        { k: 'tamper', type: 'toggle', label: 'Attacker changes $1,000 to $9,000' },
        { k: 'own', type: 'toggle', label: 'Attacker signs with their own key' },
      ],
      calc: (s) => {
        const n = 3233, e = 17, d = 2753, n2 = 2773, d2 = 157; // attacker's toy key: n2 = 47 * 59, d2 = 17^-1 mod 46*58
        const msg = `Pay Alder Paving $${s.tamper ? '9,000' : '1,000'}`, orig = 'Pay Alder Paving $1,000';
        const sig = s.own ? modpow(hexMod(sha256(msg), n2), d2, n2) : modpow(hexMod(sha256(orig), n), d, n);
        const h = hexMod(sha256(msg), n), chk = modpow(sig, e, n);
        return { msg, sig, h, chk, ok: chk === h };
      },
      cap: (s) => (s.ok ? 'sig^{17} mod 3233 = {chk}, the same as the hash: **signature valid**.' : 'sig^{17} mod 3233 = {chk}, but the hash is {h}: **signature invalid**.'),
      draw: (f, s) => V([
        Doc('Invoice received', [{ s: s.msg, b: true, cls: s.tamper ? 'acc' : '' }, { s: `signature: ${s.sig}` + (s.own ? ' (attacker\'s key)' : ''), mono: true, cls: s.own ? 'acc' : '' }], { width: 340, icon: 'doc' }),
        Arrow({ dir: 'down', label: 'check with the vendor\'s public key' }),
        H([Box([{ s: 'sig¹⁷ mod 3233', mono: true, size: 12 }, { s: String(s.chk), cls: 'bold' }], { w: 150 }), T(s.ok ? '=' : '≠', { size: 22, cls: s.ok ? 'bluT' : 'accT' }), Box([{ s: 'hash mod 3233', mono: true, size: 12 }, { s: String(s.h), cls: 'bold' }], { w: 150 })], { gap: 10 }),
        Pill(s.ok ? 'valid: the vendor signed exactly this' : 'invalid: reject the invoice', { cls: s.ok ? 'blu' : 'acc' }),
      ], { gap: 6 }),
      art: { title: 'Python', lang: 'py', body: (s) => `import hashlib\nn, e = 3233, 17  # the vendor's public key\nmsg = "${s.msg}"  # what arrived\nsig = ${s.sig}  # what arrived with it\nh = int(hashlib.sha256(msg.encode()).hexdigest(), 16) % n\nprint(pow(sig, e, n), h, pow(sig, e, n) == h)  # ${s.chk} ${s.h} ${s.ok ? 'True' : 'False'}`, hl: (s) => (s.tamper || s.own ? [2, 3] : []) },
      note: 'Real RSA signatures pad the hash before signing and use keys of 2,048 bits or more; [[ecdsa]] does the same job with elliptic-curve arithmetic[^fips186].',
    });
    st({
      text: 'A valid signature proves who signed and that nothing changed; it does not prove the content is safe, does not keep it secret, and cannot tell the real signer from a thief holding the stolen private key. Click a row.',
      title: 'What a valid signature tells you',
      state: { row: 3 },
      controls: [{ type: 'button', label: 'Show the firmware example', set: { row: 3 } }],
      draw: (f, s) => Table([
        ['Question', 'Does a valid signature answer it?'],
        [{ s: 'Did the holder of this private key sign it?', set: ['row', 1] }, { s: 'Yes', cls: 'blu', set: ['row', 1] }],
        [{ s: 'Has any byte changed since signing?', set: ['row', 2] }, { s: 'Yes: nothing changed', cls: 'blu', set: ['row', 2] }],
        [{ s: 'Is the signed firmware free of malware?', set: ['row', 3] }, { s: 'No: a vendor can sign a bad build', cls: 'acc', set: ['row', 3] }],
        [{ s: 'Was the message kept secret?', set: ['row', 4] }, { s: 'No: signing is not encryption', cls: 'acc', set: ['row', 4] }],
        [{ s: 'Was the private key stolen?', set: ['row', 5] }, { s: 'No: a thief\'s signatures verify too', cls: 'acc', set: ['row', 5] }],
      ], { colW: [220, 220], hi: { [s.row]: 'ghost' } }),
      cap: (s) => ['', 'Only the private key can produce a signature that the public key accepts.', 'Any change to the bytes changes the hash, and the check fails.', 'A signed update for a pump controller proves it came out of the vendor\'s signing system, not that the build is safe: an attacker inside a vendor\'s build system gets malicious code signed along with the real code.', 'Anyone can read a signed message; encryption is what keeps it secret.', 'A signature cannot tell the real signer from a thief with the stolen key, so a stolen signing key must be revoked at once: see the last chapter.'][s.row],
    });
    q({ q: 'A firmware update for a pump-station controller verifies correctly against the vendor\'s public key. Which statement does that support?', choices: ['The update is free of malware', 'Someone holding the vendor\'s signing key signed exactly this file', 'Nobody could read the file in transit'], a: 1, why: 'A signature proves origin and integrity, nothing more. Supply-chain attacks get malicious code signed by compromising the vendor\'s build or signing system.', hints: ['A vendor can sign a bad build.', '', 'Signing is not encryption.'] });

    // ------------------------------------------------------------------ chapter 6
    ch('Certificates and the chain of trust');
    const FLD = ['', 'The names the certificate is valid for: the browser compares them with the address it asked for.', 'The CA that vouches for the binding; the browser must find and check this CA\'s certificate next.', 'The validity window: outside these dates the certificate is rejected.', 'The server\'s public key, P-256 here. In the handshake the server signs with the matching private key.', 'The CA\'s signature over all the fields above, made with the issuer\'s private key.'];
    st({
      text: 'A [[cert]] is a signed statement, "this public key belongs to permits.alder-county.example until March 17, 2027", signed by the [[ca]] named as its issuer[^rfc5280]. Click a field.',
      title: 'The server certificate, field by field (test certificate)',
      state: { fld: 1 },
      controls: [{ k: 'fld', type: 'choice', label: 'Field', options: [[1, 'Name'], [2, 'Issuer'], [3, 'Dates'], [4, 'Public key'], [5, 'Signature']] }],
      calc: (s) => ({ say: FLD[s.fld] }),
      cap: '{say}',
      draw: (f, s) => Doc('Certificate: permits.alder-county.example', [
        { s: 'Subject: CN = permits.alder-county.example', mono: true, cls: s.fld === 1 ? 'blu' : '', set: ['fld', 1] },
        { s: 'SAN: DNS:permits.alder-county.example', mono: true, cls: s.fld === 1 ? 'blu' : '', set: ['fld', 1] },
        { s: 'Issuer: CN = Example Issuing CA E1', mono: true, cls: s.fld === 2 ? 'blu' : '', set: ['fld', 2] },
        { s: 'Not Before: Dec 17 01:17:21 2026 GMT', mono: true, cls: s.fld === 3 ? 'blu' : '', set: ['fld', 3] },
        { s: 'Not After : Mar 17 01:17:21 2027 GMT', mono: true, cls: s.fld === 3 ? 'blu' : '', set: ['fld', 3] },
        { s: 'Public key: P-256, 04:71:ce:83:4f…', mono: true, cls: s.fld === 4 ? 'blu' : '', set: ['fld', 4] },
        { s: 'Signature: ecdsa-with-SHA256, 30:44:02:20…', mono: true, cls: s.fld === 5 ? 'acc' : '', set: ['fld', 5] },
      ], { width: 380, icon: 'badge' }),
      art: { title: 'openssl x509 -in leaf.pem -noout -text (excerpt)', lang: 'text', body: 'Signature Algorithm: ecdsa-with-SHA256\nIssuer: C = US, O = Example Trust Services, CN = Example Issuing CA E1\nValidity\n    Not Before: Dec 17 01:17:21 2026 GMT\n    Not After : Mar 17 01:17:21 2027 GMT\nSubject: CN = permits.alder-county.example\nSubject Public Key Info:\n    Public Key Algorithm: id-ecPublicKey\n        Public-Key: (256 bit)\n        ASN1 OID: prime256v1\n        NIST CURVE: P-256\nX509v3 Subject Alternative Name:\n    DNS:permits.alder-county.example\nSignature Value:\n    30:44:02:20:36:cd:7a:0c:82:24:af:7b:14:b0:9e:89:db:12:…', hl: (s) => [[], [5, 11, 12], [1], [3, 4], [7, 8, 9, 10], [0, 13, 14]][s.fld] },
    });
    const CHAIN = (o) => {
      const c = (bad, good) => (bad ? 'acc' : good ? 'blu' : '');
      return V([
        T('Browser\'s trust store', { size: 11.5, cls: 'dim' }),
        Box([{ s: 'Example Root R1', cls: 'bold' }, o.untrusted ? 'not in the trust store' : 'root CA · key P-384 · in the store'], { w: 290, cls: c(o.untrusted, o.on === 2) }),
        Arrow({ dir: 'down', label: 'signs', cls: o.on === 2 ? 'blu' : '' }),
        Box([{ s: 'Example Issuing CA E1', cls: 'bold' }, o.expired ? 'intermediate · expired Dec 1, 2026' : 'intermediate · key P-256'], { w: 290, cls: c(o.expired || o.p256, o.on === 1) }),
        Arrow({ dir: 'down', label: o.tamper ? 'signature does not match' : 'signs', cls: o.tamper ? 'acc' : o.on === 1 ? 'blu' : '' }),
        Box([{ s: o.tamper ? 'qermits.alder-county.example' : 'permits.alder-county.example', cls: 'bold' }, 'server certificate · key P-256'], { w: 290, cls: c(o.tamper, o.on === 0 || o.on === 3) }),
        Box(['Browser asked for', { s: o.name ? 'pay.alder-county.example' : 'permits.alder-county.example', mono: true, size: 12 }], { w: 290, cls: c(o.name, o.on === 3) }),
        o.verdict ? Pill(o.verdict, { cls: /^Trusted/.test(o.verdict) ? 'blu' : 'acc' }) : null,
      ], { gap: 4 });
    };
    st({
      text: 'To trust the server\'s key, the browser walks up the chain: the intermediate CA\'s key must verify the server certificate\'s signature, a root in the [[truststore]] must verify the intermediate, and the dates and the name must match.',
      title: 'How a browser validates a chain',
      frames: [
        { cap: 'The server sends its own certificate and the intermediate CA\'s certificate; the root is already on the laptop.', ms: 2600 },
        { cap: 'Step 1: the intermediate CA\'s public key verifies the signature on the server certificate.', ms: 2600 },
        { cap: 'Step 2: the root\'s public key, from the trust store, verifies the signature on the intermediate certificate.', ms: 2600 },
        { cap: 'Step 3: every certificate is within its dates, and the name the browser asked for is in the server certificate.', ms: 2600 },
        { cap: 'Only now does the browser use the server\'s public key, to check the server\'s signature on the handshake.', ms: 3000 },
      ],
      draw: (f) => CHAIN({ on: [-1, 1, 2, 3, 3][f], verdict: f === 4 ? 'Trusted: use the server key' : null }),
    });
    st({
      text: 'Break any link and validation fails. Flip a fault to see the real error that `openssl verify` printed for that chain, and how Chrome will treat the same chain after March 15, 2027 if its root were in the Chrome Root Store.',
      title: 'Break the chain (test PKI built with OpenSSL)',
      state: { tamper: false, expired: false, untrusted: false, name: false, p256: false },
      controls: [
        { k: 'tamper', type: 'toggle', label: 'Attacker edits the server certificate' },
        { k: 'expired', type: 'toggle', label: 'Intermediate certificate expired' },
        { k: 'untrusted', type: 'toggle', label: 'Root missing from the trust store' },
        { k: 'name', type: 'toggle', label: 'Browser asked for another name' },
        { k: 'p256', type: 'toggle', label: 'Chrome 164, after March 15, 2027' },
      ],
      controlsTop: true,
      calc: (s) => {
        const out = verifyOut(s), m = out.match(/error (\d+) at (\d) depth lookup: (.*)/);
        const verdict = m ? `Rejected: ${m[3]}` : s.p256 ? 'Rejected in Chrome: P-256 CA key in the chain' : 'Trusted';
        return { out, verdict };
      },
      cap: (s) => (s.verdict === 'Trusted' ? 'Every link checks out: **trusted**.' : `**${s.verdict}.** OpenSSL keeps checking after some faults, such as an expired certificate, but stops at others, such as a name mismatch, so fixing one fault can reveal the next.`),
      draw: (f, s) => CHAIN({ ...s, on: -1, verdict: s.verdict }),
      art: { title: 'openssl verify -CAfile root.pem -untrusted int.pem -verify_hostname … leaf.pem', lang: 'log', body: (s) => s.out },
      note: 'Error depth counts from the server certificate (0) up to the intermediate (1). The test PKI is made up; the messages are real OpenSSL 3.0 output for each combination. OpenSSL does not apply Chrome\'s P-256 rule.',
    });
    q({ q: 'Staff at an Alder County office get certificate errors on an internal web app, but only on newly imaged laptops. Older laptops work. Which link most likely broke?', choices: ['The server certificate\'s signature', 'The new image lacks the county\'s private root CA in its trust store', 'The app reuses AES-GCM nonces'], a: 1, why: 'The server and its chain are the same for every laptop, so the difference is on the client: the trust store. Internal apps chain to a private root that must be installed on each managed device.', hints: ['A bad signature would fail on every laptop.', '', 'Nonce reuse does not cause certificate errors.'] });

    // ------------------------------------------------------------------ chapter 7
    ch('The TLS 1.3 handshake: one round trip');
    st({
      text: 'In [[tls|TLS]] 1.3 the browser sends its [[keyshare]] in its very first message, so after one round trip both sides hold the session keys and the server has proved, with a signature, that it holds the certificate\'s private key[^rfc9846].',
      title: 'TLS 1.3 handshake; messages in curly braces are encrypted',
      frames: [
        { cap: 'ClientHello: supported versions, cipher suites and groups, the server name, and a key share for the group the browser expects the server to pick.', hl: [0], ms: 3200 },
        { cap: 'ServerHello: the server picks a cipher suite and group and returns its own key share. Both sides now compute the shared secret and derive handshake keys.', hl: [1, 9], ms: 3200 },
        { cap: 'From here on everything is encrypted. The server sends EncryptedExtensions and its certificate chain.', hl: [2, 3], ms: 2600 },
        { cap: 'CertificateVerify: the server signs a hash of the whole handshake so far with the certificate\'s private key (ECDSA here).', hl: [4, 8], ms: 2800 },
        { cap: 'Finished: an [[hmac]] over the handshake, proving the server saw the same messages as the browser.', hl: [5], ms: 2400 },
        { cap: 'The browser validates the certificate chain, the signature and the server name.', hl: [11], ms: 2400 },
        { cap: 'The browser sends its own Finished. The ChangeCipherSpec line is a dummy message kept so that old middleboxes do not drop the connection[^rfc9846].', hl: [6, 7], ms: 3000 },
        { cap: 'Application data flows, encrypted with AES-256-GCM, one round trip after the first message.', hl: [10], ms: 3000 },
      ],
      draw: (f) => Seq([['Browser', null, 'laptop'], ['County web server', null, 'server']], [
        { a: 0, b: 1, label: 'ClientHello + key_share' },
        { a: 1, b: 0, label: 'ServerHello + key_share', ret: true },
        { a: 1, b: 0, label: '{EE, Certificate}', ret: true },
        { a: 1, b: 0, label: '{CertificateVerify}', ret: true },
        { a: 1, b: 0, label: '{Finished}', ret: true },
        { a: 0, self: 'check chain + signature' },
        { a: 0, b: 1, label: '{Finished}' },
        { a: 0, b: 1, label: '{GET /permits}' },
      ], f, { gx: 240 }),
      art: { title: 'openssl s_client -tls1_3 -msg against a test server (record headers removed)', lang: 'log', body: TRACE },
    });
    st({
      text: 'The [[keyshare]] for [[x25519]] is 32 bytes; a browser that also offers the [[hybrid]] hybrid adds a 1,216-byte share, 1,184 bytes of [[mlkem]] key followed by 32 bytes of X25519[^rfc10024]. In December 2026, 73% of browser connections to Cloudflare used post-quantum key exchange[^cfleap].',
      title: 'The key_share extension of a ClientHello (example bytes)',
      state: { hy: true },
      controls: [{ k: 'hy', type: 'toggle', label: 'Offer the X25519MLKEM768 hybrid' }],
      calc: (s) => ({ ext: s.hy ? 1262 : 42, first: s.hy ? '00 33 04 ea 04 e8 11 ec 04 c0' : '00 33 00 26 00 24 00 1d 00 20' }),
      cap: (s) => (s.hy ? 'Two shares; the extension is **{ext} bytes**: the hybrid share adds 1,220 bytes to the ClientHello.' : 'One X25519 share; the whole extension is **{ext} bytes**.'),
      draw: (f, s) => Bytes(s.hy ? [
        { b: '00 33', label: 'key_share' }, { b: '04 ea', label: 'length', sub: '1,258' }, { b: '04 e8', label: 'shares', sub: '1,256 B' },
        { b: '11 ec', label: 'group', sub: 'hybrid', cls: 'blu' }, { b: '04 c0', label: 'size', sub: '1,216' },
        { b: '8c 52 … 3a', label: 'ML-KEM-768 key', sub: '1,184 B', cls: 'blu' }, { b: 'd1 07 … 6e', label: 'X25519 key', sub: '32 B', cls: 'blu' },
        { b: '00 1d', label: 'group', sub: 'X25519' }, { b: '00 20', label: 'size', sub: '32' }, { b: '4b 4a … 6b', label: 'X25519 key', sub: '32 B' },
      ] : [
        { b: '00 33', label: 'key_share' }, { b: '00 26', label: 'length', sub: '38' }, { b: '00 24', label: 'shares', sub: '36 B' },
        { b: '00 1d', label: 'group', sub: 'X25519' }, { b: '00 20', label: 'size', sub: '32' }, { b: '4b 4a … 6b', label: 'X25519 key', sub: '32 B' },
      ], { perRow: 10, bw: 36 }),
      art: { title: 'Python: build the extension and check its length', lang: 'py', body: (s) => 'x25519 = bytes(32)  # stand-in for the 32 key bytes\n' + (s.hy ? 'hybrid = bytes(1184 + 32)  # ML-KEM-768 key, then X25519\nshares = [(0x11EC, hybrid), (0x001D, x25519)]\n' : 'shares = [(0x001D, x25519)]\n') + `body = b"".join(g.to_bytes(2, "big") + len(k).to_bytes(2, "big") + k for g, k in shares)\next = (0x0033).to_bytes(2, "big") + (len(body) + 2).to_bytes(2, "big") + len(body).to_bytes(2, "big") + body\nprint(ext[:10].hex(" "))  # ${s.first}\nprint(len(ext))  # ${s.ext}`, hl: (s) => (s.hy ? [1, 2] : [1]) },
    });
    const VIS = [
      ['Server name (SNI)', 'visible', 'visible, unless Encrypted Client Hello is used'],
      ['Offered cipher suites and groups', 'visible', 'visible'],
      ['Chosen key exchange group', 'visible', 'visible (ServerHello)'],
      ['Server certificate chain', 'visible', 'encrypted'],
      ['Server\'s handshake signature', 'visible', 'encrypted'],
      ['Application data', 'encrypted', 'encrypted'],
    ];
    st({
      text: 'TLS 1.3 encrypts every handshake message after ServerHello, including the certificate[^rfc9846], so a network sensor sees the [[sni]] and the offered algorithms but not which certificate the server sent. To inventory certificates, connect to the servers and ask, as in the first chapter.',
      title: 'What a passive network sensor can read',
      state: { v: '13' },
      controls: [{ k: 'v', type: 'choice', label: 'Version', options: [['12', 'TLS 1.2'], ['13', 'TLS 1.3']] }],
      draw: (f, s) => Table([['Field', s.v === '13' ? 'TLS 1.3' : 'TLS 1.2'], ...VIS.map((r) => { const t = s.v === '13' ? r[2] : r[1]; return [r[0], { s: t, cls: /^visible/.test(t) ? 'acc' : 'blu' }]; })], { colW: [200, 230] }),
      cap: (s) => (s.v === '13' ? 'Vermilion = readable by anyone on the network path. Encrypted Client Hello can hide the server name too[^rfc9849].' : 'In TLS 1.2 the certificate crosses the network in the clear, so passive tools can log it.'),
    });
    q({ q: 'Why can a TLS 1.3 handshake finish in one round trip, when TLS 1.2 needed two?', choices: ['TLS 1.3 skips the certificate', 'The browser guesses the key exchange group and sends its key share in the ClientHello', 'TLS 1.3 uses shorter keys'], a: 1, why: 'Because the client\'s key share is already in the first message, the server can answer with its own share, its certificate, its signature and Finished in one flight[^rfc9846]. If the guess is wrong, the server asks for another share (HelloRetryRequest), which costs an extra round trip.', hints: ['The certificate is still sent, encrypted.', '', 'Key sizes did not shrink.'] });

    // ------------------------------------------------------------------ chapter 8 (detail)
    ch('Stolen keys and forward secrecy', { detail: true });
    const SESS = ['2025-03 permit application', '2025-11 court e-filing', '2026-06 benefits portal login', '2026-12 vendor payment'];
    st({
      text: 'With [[fs]], each connection uses a throwaway key pair, so an attacker who records traffic and later steals the server\'s private key still cannot decrypt the recordings; with RSA key transport, which TLS 1.2 and earlier allowed, the same theft unlocks every recording[^rfc9846].',
      title: 'An attacker recorded four sessions to a county server (example)',
      state: { kx: 'ecdhe', stolen: true, qc: false },
      controls: [
        { k: 'kx', type: 'choice', label: 'Key exchange', options: [['rsa', 'TLS 1.2 RSA key transport'], ['ecdhe', 'TLS 1.3 X25519'], ['hyb', 'TLS 1.3 X25519MLKEM768']] },
        { k: 'stolen', type: 'toggle', label: 'Server private key stolen in 2027' },
        { k: 'qc', type: 'toggle', label: 'Attacker later gets a large quantum computer' },
      ],
      calc: (s) => {
        let why;
        if (s.kx === 'rsa' && s.stolen) why = 'the RSA key that protected every session key is now in the attacker\'s hands';
        else if (s.kx === 'rsa' && s.qc) why = 'Shor\'s algorithm recovers the server\'s RSA private key from its public key';
        else if (s.kx === 'ecdhe' && s.qc) why = 'Shor\'s algorithm breaks each recorded elliptic-curve key exchange';
        else if (s.kx === 'hyb' && s.qc) why = 'the ML-KEM half of each recorded exchange still holds';
        else why = 'each session\'s secret came from a key pair that was thrown away';
        const read = (s.kx === 'rsa' && (s.stolen || s.qc)) || (s.kx === 'ecdhe' && s.qc);
        return { read, why, imp: s.stolen || s.qc };
      },
      cap: (s) => `Recordings: **${s.read ? 'readable' : 'safe'}**, because {why}.` + (s.imp ? ' New connections: the attacker can **impersonate the server**' + (s.stolen ? ' until its certificate is revoked or expires.' : ' by forging classical signatures, until post-quantum certificates are in use.') : ''),
      draw: (f, s) => Table([['Recorded session', 'Readable?'], ...SESS.map((x) => [x, { s: s.read ? 'yes' : 'no', cls: s.read ? 'acc' : 'blu', b: true }]), [{ s: 'New connections after the theft', b: true }, { s: s.imp ? 'impersonation possible' : 'safe', cls: s.imp ? 'acc' : 'blu', b: true }]], { colW: [230, 180] }),
    });
    st({
      text: 'A stolen or forged CA key is worse than a stolen server key: it lets the attacker issue certificates that browsers trust for any website, which is why Chrome acts on CA keys first[^ccadb].',
      title: 'What each stolen private key lets an attacker do',
      state: { k: 2 },
      controls: [{ k: 'k', type: 'choice', label: 'Stolen key', options: [[1, 'Server key'], [2, 'CA key'], [3, 'Code-signing key']] }],
      draw: (f, s) => Table([
        ['Stolen key', 'Attacker can', 'Response'],
        [{ s: 'Server key', set: ['k', 1] }, 'Impersonate that one site; decrypt recordings only where RSA key transport was used', 'Revoke the certificate; new key and certificate'],
        [{ s: 'CA key', set: ['k', 2] }, 'Issue trusted certificates for any website', 'Browsers distrust the CA; every certificate it issued is replaced'],
        [{ s: 'Code-signing key', set: ['k', 3] }, 'Sign malware that devices accept as a vendor update', 'Revoke the certificate; re-sign releases with a new key'],
      ], { colW: [100, 190, 190], hi: { [s.k]: s.k === 2 ? 'acc' : 'blu' } }),
      art: { title: 'Chrome Root Program, on Certificate Transparency (excerpt)', lang: 'text', body: 'While CT logs also sign with P-256 today, forging a CT log’s signature can not produce a certificate that Chrome will trust, while a forged CA signature does. As a result, we believe the ecosystem’s focus should remain on migrating to post-quantum authentication.' },
      note: '[[ct]] logs also sign with P-256 keys; Chrome left its rules for them unchanged for the reason quoted[^ccadb].',
    });
    st({
      text: 'When a TLS private key may have been stolen, replace the key and certificate, revoke the old certificate, and then search Certificate Transparency logs for certificates you did not request.',
      title: 'Responding to a suspected key theft (general practice)',
      frames: [
        { cap: 'Generate a new key pair on the server or in its hardware security module; never reuse the old key.' },
        { cap: 'Get a new certificate for the new key and install it with the full chain.' },
        { cap: 'Ask the CA to revoke the old certificate, so that browsers checking revocation reject it.' },
        { cap: 'Search Certificate Transparency logs for your domains to find certificates issued without your request.' },
        { cap: 'Review what the key protected: with TLS 1.3, recorded traffic stays safe; with TLS 1.2 RSA key transport, treat recorded sessions as exposed.', ms: 3400 },
      ],
      draw: (f) => Stages(['New key pair', 'New certificate', 'Revoke the old one', 'Search CT logs', 'Assess recordings'], { on: f, done: true, bw: 104, perRow: 3 }),
    });
    st({
      text: 'Anyone who records traffic today can read it once they break its key exchange ([[hndl]]), so the internet upgraded key exchange first. Certificates come next, and publicly trusted post-quantum certificates do not exist yet[^mozilla]. [[@quantum-threat|The next lesson]] explains why quantum computers break both.',
      title: 'Browser connections to Cloudflare, December 2026',
      draw: () => V([
        Split([{ label: 'post-quantum key exchange', v: 73, cls: 'blu' }, { label: 'classical only', v: 27, cls: 'off' }], { width: 400 }),
        Doc('Certificates (authentication)', ['Publicly trusted post-quantum certificates: none yet.', 'Chrome plans Merkle Tree Certificates for early 2027.'], { width: 400, icon: 'badge' }),
      ], { gap: 12 }),
      art: { title: 'Cloudflare, December 3, 2026 (excerpt)', lang: 'text', body: 'Encryption protects what you send. Authentication proves who you’re talking to. We upgraded encryption first, and that was deliberate. Someone can record encrypted traffic today and store it until they find a way to break it, so traffic that has to stay private for years needs post-quantum encryption now. Authentication is different. Breaking it in the future doesn’t expose conversations that have already happened.' },
      note: 'Cloudflare\'s 73% counts human (browser) connections[^cfleap]. [[mtc]] are Chrome\'s plan for post-quantum web certificates[^chrome]. For the migration itself, see [[@pqc-standards]] and [[@pqc-migration]].',
    });
    q({ q: 'Brief a county CIO in three sentences: why does Chrome\'s March 2027 change matter for the county\'s public websites even if their own server keys are fine?', a: 'Chrome will reject any certificate whose chain includes a CA certificate with a P-256 key, whatever the server\'s own key is. If our certificates come from such a CA, visitors will see a full-page error from March 15, 2027, and 90-day certificates issued after mid-December 2026 will stop working before they expire. We should list the chain for every public site now and get replacements from a CA that uses P-384 or RSA with at least 3,072 bits.', why: 'A good answer names the mechanism (a CA key in the chain), the date and the action (check chains, replace certificates), without jargon.' });
    q({ q: 'A vendor says its SCADA remote-access appliance "uses AES-256, so it is quantum-safe". What do you ask next?', a: 'Which key exchange and which signature algorithms it uses (for example ECDHE with P-256 and RSA certificates); whether it supports a hybrid post-quantum key exchange such as X25519MLKEM768; how its certificates and firmware are signed; and whether those algorithms can be changed by a software update. AES-256 protects the data only after the key exchange; if the key exchange or the authentication falls, AES-256 does not help.', why: 'AES-256 is the part that is already fine. The quantum and December 2026 risks sit in the public-key parts: key exchange, certificates and firmware signatures.' });
  },
});
