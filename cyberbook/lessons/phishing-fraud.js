// Phishing, business email compromise and benefits fraud: how fraud messages are built, how SPF, DKIM and DMARC judge them,
// why lookalike domains and taken-over mailboxes pass every check, and how payment and unemployment fraud are caught.
LESSON({
  id: 'phishing-fraud',
  track: 'threats',
  title: 'Phishing, business email compromise and benefits fraud',
  minutes: 40,
  card: 'How fraud emails are built and checked with SPF, DKIM and DMARC, why lookalike domains and taken-over vendor mailboxes pass every check, and how payment and unemployment fraud are caught.',
  summary: 'Read a raw email header, run the DMARC decision yourself, decode lookalike domains, verify a bank change the way that works, and tune a fraud rule for unemployment claims.',
  keyPoints: [
    '[[bec|Business email compromise]] cost US victims $3.05 billion in 2025 across 24,768 complaints, about $123,000 per complaint and six times the average for all internet crime; California led all states in complaints and losses[^ic3][^ic3ca].',
    'A message passes [[dmarc]] only if [[spf]] or [[dkim]] passes for a domain [[alignment|aligned]] with the From domain the reader sees; the domain owner\'s policy (none, quarantine or reject) then tells receivers what it wants done with failures[^rfc9989].',
    'DMARC stops only forged use of the real domain: mail from a [[lookalike|lookalike domain]], or from the vendor\'s taken-over mailbox, passes every check, so a bank-account change needs a [[callback]] to a phone number already on file[^fbibec][^aitm].',
    'Cloned voices and deepfaked video calls make a familiar voice or face weak proof: a Hong Kong employee paid out $25 million after a deepfaked video call, and Reuters\' sources say Fideuram sent €95 million abroad after a fake WhatsApp message and a cloned voice[^arup][^fideuram].',
    'In early December 2026, an official told AP that attacks had hit the unemployment systems of at least 17 states, with spikes in claims from dead people and unusual changes to claimants\' email and bank details; per-account counts catch fraud rings but also block families[^cbsui][^statescoop].',
    'Lookalike domains and QR codes hide where a link goes: аlder-county.example with a Cyrillic а is really `xn--lder-county-xij.example`, so analysts decode the hostname that a link or code actually opens[^rfc3492][^fbiqr].',
  ],
  defs: {
    smtp: ['SMTP', 'protocol', 'Simple Mail Transfer Protocol (RFC 5321): how mail servers hand messages to each other. The sender gives an envelope sender (MAIL FROM) and recipients (RCPT TO), then the message text, whose From line nothing in SMTP checks.'],
    mx: ['MX server', 'mail server', 'The server a domain names in its MX DNS record to receive its mail, such as mx1.alder-county.example. It checks SPF, DKIM and DMARC on arriving mail and writes the Authentication-Results header.'],
    envfrom: ['envelope sender (MAIL FROM)', 'email field', 'The address a sending server gives in the SMTP MAIL FROM command, where bounces go. It is recorded as Return-Path at delivery, most mail apps do not show it, and it is the identity SPF checks.'],
    spf: ['SPF', 'email authentication', 'Sender Policy Framework (RFC 7208): a DNS TXT record listing the IP addresses allowed to send mail for a domain, such as v=spf1 ip4:192.0.2.0/28 -all. The receiver checks the connecting IP against the record of the MAIL FROM domain.'],
    dkim: ['DKIM', 'email authentication', 'DomainKeys Identified Mail (RFC 6376): the sending server signs chosen header fields and the body with a private key and adds a DKIM-Signature header naming its domain (d=) and selector (s=); the receiver fetches the public key from DNS and verifies.'],
    dmarc: ['DMARC', 'email authentication', 'Domain-based Message Authentication, Reporting and Conformance (RFC 9989): a DNS record at _dmarc.<domain> in which the owner of the From domain asks receivers to quarantine or reject mail that fails aligned SPF and DKIM, and to send reports.'],
    alignment: ['identifier alignment', 'DMARC term', 'The DMARC rule that the domain SPF or DKIM authenticated must match the From domain: identical in strict mode, or under the same organizational domain in relaxed mode (bounce.oaklinepaving.example aligns with oaklinepaving.example).'],
    orgdomain: ['organizational domain', 'DMARC term', 'The domain an organization registered, such as alder-county.example for mail.alder-county.example. Relaxed alignment compares organizational domains; RFC 9989 finds them with a DNS tree walk instead of a public suffix list.'],
    authres: ['Authentication-Results', 'email header', 'A header field (RFC 8601) that a receiving server adds with its SPF, DKIM and DMARC results, such as dmarc=fail header.from=oaklinepaving.example. Only the one your own server wrote can be trusted.'],
    dns: ['DNS', 'protocol', 'The Domain Name System: the internet directory that maps names to addresses and stores text records. SPF records, DKIM public keys and DMARC policies are all published as DNS TXT records.'],
    lookalike: ['lookalike domain', 'attack technique', 'A domain registered to resemble a real one: oakline-paving.example for oaklinepaving.example, a capital I for an l, or letters from another alphabet. Mail from it passes SPF, DKIM and DMARC for the attacker\'s own domain.'],
    punycode: ['punycode', 'encoding', 'The ASCII form of non-ASCII domain names (RFC 3492): each label with other characters becomes xn-- plus an encoding, so аlder-county.example with a Cyrillic а travels through DNS and mail as xn--lder-county-xij.example.'],
    homograph: ['homograph attack', 'attack technique', 'Using characters from another alphabet that look like Latin letters, such as Cyrillic а (U+0430) for Latin a, to make a domain that reads the same as a real one.'],
    quishing: ['QR phishing', 'attack technique', 'Phishing that puts the link in a QR code, on a sticker over a real one or in an email or letter, so the victim cannot read the address until the phone decodes it. Also called quishing.'],
    callback: ['callback verification', 'control', 'Confirming a request to change payment details by calling the requester back on a phone number the organization already had, such as the one in the vendor master file, never a number given in the request.'],
    vendormaster: ['vendor master file', 'finance record', 'The finance system\'s list of approved vendors with their addresses, contacts and bank accounts. Changing a vendor\'s bank account there redirects every later payment to that vendor.'],
    deepfake: ['deepfake', 'AI technique', 'Audio or video generated or altered by AI to imitate a real person\'s voice or face, used in fraud to pose as an executive, a lawyer or an official on a call.'],
    ato: ['account takeover', 'attack technique', 'Signing in to someone else\'s account, usually with a stolen or reused password, and changing it to the attacker\'s benefit, for example by replacing the email address and bank account on an unemployment claim.'],
    ui: ['unemployment insurance', 'benefit program', 'The joint federal-state program that pays weekly benefits to people who lost work. Each state runs its own claims system; in California it is the Employment Development Department.'],
    mule: ['money mule', 'fraud role', 'An account used to receive stolen money and pass it on, so the thief\'s own account does not appear. A ring can route many claims or payments into one such account.'],
    recall: ['funds recall', 'banking procedure', 'A request from the paying organization\'s bank to the receiving bank to send back a fraudulent or mistaken payment. The FBI advises asking for one immediately after discovering a fraudulent transfer.'],
    ic3: ['IC3', 'FBI unit', 'The FBI\'s Internet Crime Complaint Center (ic3.gov), where victims report online fraud. It publishes yearly loss statistics and can help banks and police freeze stolen funds.'],
  },
  sources: {
    ic3: { t: 'Internet Crime Report 2025', by: 'FBI Internet Crime Complaint Center', d: '2026-04-06', u: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf' },
    ic3ca: { t: 'Internet Crime Report 2025: California state statistics', by: 'FBI Internet Crime Complaint Center', d: 'accessed 2026-12-17', u: 'https://www.ic3.gov/AnnualReport/Reports/2025State/StateReport.aspx?s=6' },
    fbibec: { t: 'Business Email Compromise: The $55 Billion Scam (I-091124-PSA)', by: 'FBI Internet Crime Complaint Center', d: '2024-09-11', u: 'https://www.ic3.gov/PSA/2024/PSA240911' },
    rfc9989: { t: 'RFC 9989: Domain-Based Message Authentication, Reporting, and Conformance (DMARC)', by: 'IETF', d: '2026-05', u: 'https://www.rfc-editor.org/rfc/rfc9989' },
    rfc7208: { t: 'RFC 7208: Sender Policy Framework (SPF) for Authorizing Use of Domains in Email, Version 1', by: 'IETF', d: '2014-04', u: 'https://www.rfc-editor.org/rfc/rfc7208' },
    rfc6376: { t: 'RFC 6376: DomainKeys Identified Mail (DKIM) Signatures', by: 'IETF', d: '2011-09', u: 'https://www.rfc-editor.org/rfc/rfc6376' },
    rfc8301: { t: 'RFC 8301: Cryptographic Algorithm and Key Usage Update to DomainKeys Identified Mail (DKIM)', by: 'IETF', d: '2018-01', u: 'https://www.rfc-editor.org/rfc/rfc8301' },
    rfc8601: { t: 'RFC 8601: Message Header Field for Indicating Message Authentication Status', by: 'IETF', d: '2019-05', u: 'https://www.rfc-editor.org/rfc/rfc8601' },
    rfc5321: { t: 'RFC 5321: Simple Mail Transfer Protocol', by: 'IETF', d: '2008-10', u: 'https://www.rfc-editor.org/rfc/rfc5321' },
    rfc3848: { t: 'RFC 3848: ESMTP and LMTP Transmission Types Registration', by: 'IETF', d: '2004-07', u: 'https://www.rfc-editor.org/rfc/rfc3848' },
    msdmarc: { t: 'Set up DMARC to validate email in Microsoft 365', by: 'Microsoft Learn', d: '2026-12-05', u: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure' },
    aitm: { t: 'From cookie theft to BEC: Attackers use AiTM phishing sites as entry point to further financial fraud', by: 'Microsoft Threat Intelligence', d: '2022-07-12', u: 'https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/' },
    auditact: { t: 'Audit log activities', by: 'Microsoft Learn', d: '2026-12-11', u: 'https://learn.microsoft.com/en-us/purview/audit-log-activities' },
    officeact: { t: 'Azure Monitor Logs reference: OfficeActivity', by: 'Microsoft Learn', d: '2026-08-28', u: 'https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/officeactivity' },
    rfc3492: { t: 'RFC 3492: Punycode: A Bootstring encoding of Unicode for Internationalized Domain Names in Applications (IDNA)', by: 'IETF', d: '2003-03', u: 'https://www.rfc-editor.org/rfc/rfc3492' },
    pyidna: { t: 'codecs module: encodings.idna', by: 'Python documentation', d: 'accessed 2026-12-17', u: 'https://docs.python.org/3/library/codecs.html#module-encodings.idna' },
    chromeidn: { t: 'Internationalized Domain Names (IDN) in Google Chrome', by: 'Chromium project', d: 'accessed 2026-12-17', u: 'https://chromium.googlesource.com/chromium/src/+/main/docs/idn.md' },
    fbiqr: { t: 'Cybercriminals Tampering with QR Codes to Steal Victim Funds (I-011822-PSA)', by: 'FBI Internet Crime Complaint Center', d: '2022-01-18', u: 'https://www.ic3.gov/PSA/2022/PSA220118' },
    nycdot: { t: 'NYC DOT issues parking meter scam advisory', by: 'New York City Department of Transportation', d: '2025-06-06', u: 'https://www.nyc.gov/html/dot/html/pr2025/nyc-dot-issues-parking-meter-scam-advisory.shtml' },
    arup: { t: 'Arup revealed as victim of $25 million deepfake scam involving Hong Kong employee', by: 'CNN', d: '2024-05-16', u: 'https://www.cnn.com/2024/05/16/tech/arup-deepfake-scam-loss-hong-kong-intl-hnk' },
    fideuram: { t: 'AI messaging scam costs Italy\'s top bank Intesa millions, sources say', by: 'Reuters (via Euronext)', d: '2026-09-25', u: 'https://live.euronext.com/en/financial-news/ai-messaging-scam-costs-italys-top-bank-intesa-millions-sources-say' },
    fbivoice1: { t: 'Senior US Officials Impersonated in Malicious Messaging Campaign (I-051525-PSA)', by: 'FBI Internet Crime Complaint Center', d: '2025-05-15', u: 'https://www.ic3.gov/PSA/2025/PSA250515' },
    fbivoice: { t: 'Senior U.S. Officials Continue to be Impersonated in Malicious Messaging Campaign (I-121925-PSA)', by: 'FBI Internet Crime Complaint Center', d: '2025-12-19', u: 'https://www.ic3.gov/PSA/2025/PSA251219' },
    nj: { t: 'NJDOL statement on cybersecurity incident', by: 'New Jersey Department of Labor and Workforce Development', d: '2026-12-10', u: 'https://www.nj.gov/labor/lwdhome/press/2026/20261210_cybersecurity_incident.shtml' },
    statescoop: { t: 'At least 7 state unemployment systems remain offline after cyberattacks leveraged by AI', by: 'StateScoop', d: '2026-12-10', u: 'https://statescoop.com/at-least-7-state-unemployment-systems-remain-offline-after-cyberattacks-leveraged-by-ai/' },
    cbsui: { t: 'Suspected AI cyberattacks hit multiple state unemployment websites', by: 'CBS News, with the Associated Press', d: '2026-12-10', u: 'https://www.cbsnews.com/news/outages-hit-multiple-state-unemployment-websites/' },
    record: { t: 'Social Security cuts links to state systems after unemployment cyberattacks', by: 'The Record (Recorded Future News)', d: '2026-12-14', u: 'https://therecord.media/social-security-cuts-links-to-state-systems-unemployment' },
    oig21: { t: 'Alert Memorandum: The Employment and Training Administration (ETA) Needs to Ensure State Workforce Agencies (SWA) Implement Effective Unemployment Insurance Program Fraud Controls for High Risk Areas (19-21-002-03-315)', by: 'US Department of Labor, Office of Inspector General', d: '2021-02-22', u: 'https://www.oversight.gov/sites/default/files/documents/reports/2021-02/19-21-002-03-315-UI-COVID-19-Alert-Memo022221.pdf' },
    gao: { t: 'Unemployment Insurance: Estimated Amount of Fraud During Pandemic Likely Between $100 Billion and $135 Billion (GAO-23-106696)', by: 'US Government Accountability Office', d: '2023-09-12', u: 'https://www.gao.gov/products/gao-23-106696' },
  },
  build(ch, st, q) {
    // ---------------------------------------------------------------- helpers
    const pyStr = (s) => JSON.stringify(s); // JSON string escapes are valid Python string escapes
    // SHA-256 over a plain array of bytes (the build runs without crypto libraries)
    const sha256 = (bytes) => {
      const primes = [];
      for (let c = 2; primes.length < 64; c++) if (primes.every((p) => c % p)) primes.push(c);
      const frac = (x) => ((x - Math.floor(x)) * 2 ** 32) >>> 0;
      const K = primes.map((p) => frac(Math.cbrt(p)));
      let Hs = primes.slice(0, 8).map((p) => frac(Math.sqrt(p)));
      const m = bytes.slice(), bits = bytes.length * 8;
      m.push(0x80);
      while (m.length % 64 !== 56) m.push(0);
      for (let i = 7; i >= 0; i--) m.push(Math.floor(bits / 2 ** (8 * i)) & 255);
      const rotr = (x, n) => (x >>> n) | (x << (32 - n));
      for (let o = 0; o < m.length; o += 64) {
        const w = [];
        for (let i = 0; i < 16; i++) w[i] = (m[o + 4 * i] << 24) | (m[o + 4 * i + 1] << 16) | (m[o + 4 * i + 2] << 8) | m[o + 4 * i + 3];
        for (let i = 16; i < 64; i++) {
          const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
          w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
        }
        let [a, b, c, d, e, f, g, h] = Hs;
        for (let i = 0; i < 64; i++) {
          const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
          const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
          h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
        }
        const cur = [a, b, c, d, e, f, g, h];
        Hs = Hs.map((x, i) => (x + cur[i]) | 0);
      }
      return Hs.flatMap((x) => [(x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255]);
    };
    const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    const b64 = (b) => {
      let s = '';
      for (let i = 0; i < b.length; i += 3) {
        const n = (b[i] << 16) | ((b[i + 1] ?? 0) << 8) | (b[i + 2] ?? 0);
        s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (i + 1 < b.length ? B64[(n >> 6) & 63] : '=') + (i + 2 < b.length ? B64[n & 63] : '=');
      }
      return s;
    };
    // Punycode (RFC 3492) and the label rule of Python's idna codec: ASCII labels pass unchanged, others are case-folded, then encoded
    const puny = (input) => {
      const base = 36, tMin = 1, tMax = 26, skew = 38, damp = 700;
      const cps = [...input].map((c) => c.codePointAt(0));
      let n = 128, delta = 0, bias = 72, out = cps.filter((c) => c < 128).map((c) => String.fromCharCode(c)).join('');
      let h = out.length;
      const b = h;
      if (b > 0) out += '-';
      const adapt = (d, num, first) => { d = first ? Math.floor(d / damp) : d >> 1; d += Math.floor(d / num); let k = 0; while (d > ((base - tMin) * tMax) >> 1) { d = Math.floor(d / (base - tMin)); k += base; } return k + Math.floor(((base - tMin + 1) * d) / (d + skew)); };
      const digit = (d) => String.fromCharCode(d < 26 ? 97 + d : 22 + d);
      while (h < cps.length) {
        const m = Math.min(...cps.filter((c) => c >= n));
        delta += (m - n) * (h + 1); n = m;
        for (const c of cps) {
          if (c < n) delta++;
          if (c === n) {
            let qq = delta;
            for (let k = base; ; k += base) {
              const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
              if (qq < t) break;
              out += digit(t + ((qq - t) % (base - t)));
              qq = Math.floor((qq - t) / (base - t));
            }
            out += digit(qq); bias = adapt(delta, h + 1, h === b); delta = 0; h++;
          }
        }
        delta++; n++;
      }
      return out;
    };
    const toAscii = (d) => d.split('.').map((l) => (/[^\x00-\x7f]/.test(l) ? 'xn--' + puny(l.normalize('NFKC').toLowerCase()) : l)).join('.');
    // Levenshtein edit distance, counted in code points like Python's len()
    const lev = (a, b) => {
      const A = [...a], B = [...b];
      let prev = [...Array(B.length + 1).keys()];
      A.forEach((ca, i) => {
        const cur = [i + 1];
        B.forEach((cb, j) => cur.push(Math.min(prev[j + 1] + 1, cur[j] + 1, prev[j] + (ca !== cb ? 1 : 0))));
        prev = cur;
      });
      return prev[B.length];
    };
    const ip4 = (s) => s.split('.').reduce((a, o) => a * 256 + +o, 0);
    const inNet = (ip, cidr) => { const [net, len] = cidr.split('/'); const size = 2 ** (32 - +len); return Math.floor(ip4(ip) / size) === Math.floor(ip4(net) / size); };
    const fmtUSD = (v) => '$' + Math.round(v).toLocaleString('en-US');
    const AUTHOR = 'oaklinepaving.example';

    // ================================================================ 1
    ch('Fraud arrives as a believable message');
    const IC3 = {
      us: { name: 'United States', all: [1008597, 20.877e9], bec: [24768, 3046598558] },
      ca: { name: 'California', all: [116414, 3674716305], bec: [3444, 430680583] },
    };
    st({
      text: 'In the FBI\'s 2025 figures, [[bec|business email compromise]] was 2.5% of internet-crime complaints but 15% of the losses, $3.05 billion, because each BEC complaint reported about $123,000 in losses on average[^ic3].',
      title: 'Complaints to the FBI\'s IC3 in 2025',
      state: { scope: 'us', m: 'per' },
      controls: [
        { k: 'scope', type: 'choice', label: 'Where', options: [['us', 'United States'], ['ca', 'California']] },
        { k: 'm', type: 'choice', label: 'Measure', options: [['count', 'Complaints'], ['loss', 'Losses'], ['per', 'Loss per complaint']] },
      ],
      calc: (s) => {
        const d = IC3[s.scope], perAll = d.all[1] / d.all[0], perBec = d.bec[1] / d.bec[0];
        return { d, perAll, perBec, ratio: (perBec / perAll).toFixed(1) };
      },
      cap: (s) => (s.scope === 'ca'
        ? `California led all states, with ${IC3.ca.all[0].toLocaleString('en-US')} complaints and ${fmtUSD(IC3.ca.all[1])} in losses[^ic3]; its ${IC3.ca.bec[0].toLocaleString('en-US')} BEC victims lost ${fmtUSD(IC3.ca.bec[1])}[^ic3ca]. That is about ${s.ratio} times the average loss per California complaint.`
        : `A BEC complaint cost ${s.ratio} times as much as the average complaint[^ic3].`),
      draw: (f, s) => {
        const d = s.d;
        if (s.m === 'count') return Bars([{ label: 'All complaints', v: d.all[0], text: d.all[0].toLocaleString('en-US') }, { label: 'BEC', v: d.bec[0], text: d.bec[0].toLocaleString('en-US'), cls: 'acc' }], { width: 230 });
        if (s.m === 'loss') return Bars([{ label: 'All complaints', v: d.all[1], text: '$' + (d.all[1] / 1e9).toFixed(2) + ' billion' }, { label: 'BEC', v: d.bec[1], text: '$' + (d.bec[1] / 1e9).toFixed(2) + ' billion', cls: 'acc' }], { width: 200 });
        return Bars([{ label: 'Average complaint', v: s.perAll, text: fmtUSD(s.perAll) }, { label: s.scope === 'ca' ? 'Average BEC victim' : 'Average BEC complaint', v: s.perBec, text: fmtUSD(s.perBec), cls: 'acc' }], { width: 200 });
      },
      art: { title: 'Python: loss per complaint', lang: 'py', body: (s) => `# ${IC3[s.scope].name}, 2025: all complaints, then BEC\ncomplaints, losses = ${IC3[s.scope].all[0]}, ${IC3[s.scope].all[1].toFixed(0)}\n${s.scope === 'ca' ? 'bec_victims' : 'bec_complaints'}, bec_losses = ${IC3[s.scope].bec[0]}, ${IC3[s.scope].bec[1]}\n\nprint(round(losses / complaints))\n# ${Math.round(s.perAll)}\nprint(round(bec_losses / ${s.scope === 'ca' ? 'bec_victims' : 'bec_complaints'}))\n# ${Math.round(s.perBec)}` },
      note: 'The California page counts BEC victims; the national report counts complaints[^ic3ca][^ic3]. Investment fraud caused the largest losses in 2025, $8.65 billion[^ic3]. From October 2013 to December 2023 the FBI counted $55.5 billion in exposed BEC losses worldwide[^fbibec].',
    });

    const HDR = [
      'Return-Path: <bounce@oakline-paving.example>',
      'Authentication-Results: mx1.alder-county.example;',
      '  spf=pass smtp.mailfrom=oakline-paving.example;',
      '  dkim=pass header.d=oakline-paving.example',
      '    header.s=k1;',
      '  dmarc=pass policy.dmarc=none',
      '    header.from=oakline-paving.example',
      'Received: from mail.oakline-paving.example',
      '  (mail.oakline-paving.example [203.0.113.88])',
      '  by mx1.alder-county.example with ESMTPS',
      '  id 4hQ7c2Lw9Pz1 for <ap@alder-county.example>;',
      '  Tue, 15 Dec 2026 16:41:07 -0800',
      'Received: from [10.0.0.12]',
      '  (unknown [198.51.100.203])',
      '  by mail.oakline-paving.example with ESMTPSA',
      '  id 1a2b3c for <ap@alder-county.example>;',
      '  Tue, 15 Dec 2026 16:41:05 -0800',
      'DKIM-Signature: v=1; a=rsa-sha256;',
      '  c=relaxed/relaxed; d=oakline-paving.example;',
      '  s=k1; h=from:reply-to:to:subject:date;',
      '  bh=(body hash); b=(signature)',
      'From: "Oakline Paving - Billing"',
      '  <billing@oakline-paving.example>',
      'Reply-To: <oakline.ar@freemail.example>',
      'To: <ap@alder-county.example>',
      'Subject: RE: Invoice 7731 - new bank details',
      'Date: Tue, 15 Dec 2026 16:41:02 -0800',
      'Message-ID: <7731.1215@oakline-paving.example>',
    ];
    const FIELDS = [
      ['Return-Path: bounce@oakline-paving.example', [0], 'Return-Path is the [[envfrom|envelope sender]] (SMTP MAIL FROM), recorded by the last server at delivery. Bounces go there, and [[spf]] checks its domain[^rfc5321][^rfc7208].'],
      ['Authentication-Results: spf, dkim, dmarc = pass', [1, 2, 3, 4, 5, 6], 'Alder County\'s own [[mx]] wrote these results: [[spf]], [[dkim]] and [[dmarc]] all passed, but for oakline-paving.example, the attacker\'s lookalike, not for the vendor\'s real domain oaklinepaving.example[^rfc8601].'],
      ['Received: by mx1.alder-county.example from 203.0.113.88', [7, 8, 9, 10, 11], 'The county\'s server added this line when it accepted the message from 203.0.113.88: the real address of the sending server. Each server adds its Received line at the top, so read them from the bottom up[^rfc5321].'],
      ['Received: by mail.oakline-paving.example from 198.51.100.203', [12, 13, 14, 15, 16], 'The sender\'s server wrote this line, so the county cannot verify it. It says a client at 198.51.100.203 signed in and submitted the message; ESMTPSA means SMTP with TLS and authentication[^rfc3848].'],
      ['DKIM-Signature: d=oakline-paving.example; s=k1', [17, 18, 19, 20], 'The sending server signed the listed header fields and the body with the private key for selector k1; the county\'s server fetched the public key from k1._domainkey.oakline-paving.example and the signature verified[^rfc6376].'],
      ['From: "Oakline Paving - Billing"', [21, 22], 'The From line is what the reader sees; a phone often shows only the display name, "Oakline Paving - Billing". [[dmarc]] checks this domain, and here it is the lookalike oakline-paving.example[^rfc9989][^fbibec].'],
      ['Reply-To: oakline.ar@freemail.example', [23], 'A reply goes to a free-mail address, not to the vendor\'s domain. Most mail apps do not show Reply-To until the reader presses Reply.'],
      ['Subject, Date, Message-ID', [25, 26, 27], '"RE:" and a real invoice number make the message look like part of an existing thread. The sender writes Subject, Date and Message-ID, so they can say anything.'],
    ];
    st({
      text: 'A raw email header records each server the message passed through and what the county\'s own mail server concluded about it; click a field to see what it proves (example message).',
      title: 'Header of a payment-change email to Alder County accounts payable (example)',
      state: { fld: 1 },
      cap: (s) => FIELDS[s.fld][2],
      draw: (f, s) => Doc('ap@alder-county.example: message header', FIELDS.map(([lab], i) => ({ s: lab, mono: true, set: ['fld', i], cls: i === s.fld ? 'acc' : '' })), { width: 450, icon: 'email', size: 11.5 }),
      art: { title: 'The raw header (example)', lang: 'email', body: HDR.join('\n'), hl: (s) => FIELDS[s.fld][1] },
      note: 'All names and addresses are made up: oaklinepaving.example is the real vendor, oakline-paving.example the attacker\'s lookalike. ESMTPSA in a Received line means SMTP with TLS and authentication[^rfc3848].',
    });

    const RCV_CAP = [
      'The attacker\'s laptop, at 198.51.100.203, signs in to the attacker\'s mail server and submits the message; that server adds a Received line and a DKIM signature.',
      'The attacker\'s server, at 203.0.113.88, connects to Alder County\'s MX on port 25; the MX adds a Received line with the address it really saw.',
      'The MX looks up three DNS records: the SPF record of oakline-paving.example, the DKIM key k1._domainkey.oakline-paving.example and the DMARC record _dmarc.oakline-paving.example.',
      'The MX writes Authentication-Results: everything passes, because the attacker set up all three records for the lookalike domain.',
      'The MX delivers to the accounts payable mailbox and records the envelope sender as Return-Path.',
    ];
    const RCV_HL = [[12, 13, 14, 15, 16, 17, 18, 19, 20], [7, 8, 9, 10, 11], [], [1, 2, 3, 4, 5, 6], [0]];
    st({
      text: 'Each server that handles a message adds a Received line at the top of the header, so the lines read bottom-up give the route, and the receiving [[mx|MX server]] adds its authentication results before delivery[^rfc5321][^rfc8601].',
      title: 'The route of the example message',
      frames: RCV_CAP.map((cap, i) => ({ cap, hl: RCV_HL[i] })),
      draw: (f) => Net({
        nodes: {
          lap: { at: [0, 0], icon: 'laptop', label: 'Attacker\'s laptop', sub: '198.51.100.203', cls: f === 0 ? 'acc' : '' },
          srv: { at: [1, 0], icon: 'server', label: 'Attacker\'s server', sub: '203.0.113.88', cls: f <= 1 ? 'acc' : '' },
          mx: { at: [2, 0], icon: 'server', label: 'County MX', sub: 'mx1.alder-county', cls: f >= 1 ? 'blu' : '' },
          dns: { at: [2, 1], icon: 'globe', label: 'DNS', sub: 'SPF, DKIM key, DMARC', cls: f === 2 || f === 3 ? 'blu' : '' },
          box: { at: [1, 1], icon: 'email', label: 'AP mailbox', sub: 'ap@alder-county', cls: f === 4 ? 'acc' : '' },
        },
        links: [
          { a: 'lap', b: 'srv', label: 'ESMTPSA', cls: f === 0 ? 'acc' : '', pkt: f === 0 ? 0.5 : null },
          { a: 'srv', b: 'mx', label: 'SMTP', cls: f === 1 ? 'acc' : '', pkt: f === 1 ? 0.5 : null },
          { a: 'mx', b: 'dns', label: 'TXT lookups', cls: f === 2 ? 'blu' : '', pkt: f === 2 ? 0.5 : null, both: true },
          { a: 'mx', b: 'box', label: 'deliver', cls: f === 4 ? 'acc' : '', pkt: f === 4 ? 0.5 : null },
        ],
      }, { cw: 150, rh: 116 }),
      art: { title: 'The raw header (example)', lang: 'email', body: HDR.join('\n') },
    });

    const METH = [
      ['spoof', 'Spoofed exact domain', 'The attacker sends from its own server and writes From: billing@oaklinepaving.example. SPF passes only for the attacker\'s own MAIL FROM domain and there is no DKIM signature, so DMARC fails, and the vendor\'s p=reject asks the county\'s server to refuse it[^rfc9989].', 'spf=pass smtp.mailfrom=bulk-mail.example;\n  dkim=none;\n  dmarc=fail policy.dmarc=reject\n    header.from=oaklinepaving.example'],
      ['look', 'Lookalike domain', 'The attacker registers oakline-paving.example and publishes SPF, DKIM and DMARC for it, so every check passes; only a person or a lookalike-domain alert notices the extra hyphen[^fbibec].', 'spf=pass smtp.mailfrom=oakline-paving.example;\n  dkim=pass header.d=oakline-paving.example;\n  dmarc=pass policy.dmarc=none\n    header.from=oakline-paving.example'],
      ['takeover', 'Vendor mailbox taken over', 'The attacker signs in to the vendor\'s real mailbox and replies from it, so the mail really is from oaklinepaving.example and passes every check; only a call to a number already on file reaches the real vendor[^aitm][^fbibec].', 'spf=pass smtp.mailfrom=oaklinepaving.example;\n  dkim=pass header.d=oaklinepaving.example;\n  dmarc=pass policy.dmarc=reject\n    header.from=oaklinepaving.example'],
    ];
    const DEF = [
      ['Vendor publishes DMARC p=reject', ['stops it', 'misses it', 'misses it']],
      ['Alert on domains close to known vendors', ['misses it', 'stops it', 'misses it']],
      ['Call back on the number on file', ['stops it', 'stops it', 'stops it']],
    ];
    st({
      text: 'Attackers send payment-change emails in three ways, and [[dmarc]] stops only the first: a forged exact domain fails it, while a [[lookalike|lookalike domain]] and a taken-over vendor mailbox both pass. Click a column.',
      title: 'Which defense stops which method',
      state: { m: 1 },
      cap: (s) => `**${METH[s.m][1]}.** ${METH[s.m][2]}`,
      draw: (f, s) => Table([
        ['Defense', ...METH.map(([, lab], j) => ({ s: lab, set: ['m', j], cls: j === s.m ? 'ink' : '' }))],
        ...DEF.map(([lab, r]) => [lab, ...r.map((v, j) => ({ s: v, set: ['m', j], cls: v === 'stops it' ? 'blu' : 'acc', b: j === s.m }))]),
      ], { colW: [150, 98, 98, 112], size: 12 }),
      art: { title: 'Authentication-Results the county\'s server writes (example)', lang: 'email', body: (s) => 'Authentication-Results: mx1.alder-county.example;\n  ' + METH[s.m][3] },
    });
    q({
      q: 'A payment-change email shows `spf=pass`, `dkim=pass` and `dmarc=pass header.from=oakline-paving.example`. The vendor\'s real domain is oaklinepaving.example. What do these results prove?',
      choices: ['The message comes from Oakline Paving', 'The message came from servers authorized by whoever owns oakline-paving.example, which is not the vendor\'s domain', 'Nobody changed the message after the vendor wrote it'],
      a: 1,
      why: 'SPF, DKIM and DMARC prove which domain sent the message. The attacker owns the lookalike domain and set up all three records for it.',
      hints: ['Look at the domain in header.from, letter by letter.', '', 'DKIM proves the message was not changed after the signing server signed it; here the signing server belongs to the attacker.'],
    });

    // ================================================================ 2
    ch('SPF, DKIM and DMARC');
    const SMTP = [
      'S: 220 mx1.alder-county.example ESMTP',
      'C: EHLO mta7.bulk-mail.example',
      'S: 250 mx1.alder-county.example',
      'C: MAIL FROM:<bounce@bulk-mail.example>',
      'S: 250 2.1.0 OK',
      'C: RCPT TO:<ap@alder-county.example>',
      'S: 250 2.1.5 OK',
      'C: DATA',
      'S: 354 Start mail input; end with <CRLF>.<CRLF>',
      'C: From: "Oakline Paving" <billing@oaklinepaving.example>',
      'C: To: <ap@alder-county.example>',
      'C: Subject: Invoice 7731',
      'C:',
      'C: Please pay invoice 7731 to our new account.',
      'C: .',
      'S: 250 2.0.0 OK queued',
    ];
    const SMTP_LANES = [['Sending server', null, 'server'], ['County MX', null, 'server']];
    const SMTP_MSGS = [
      { a: 0, b: 1, label: 'EHLO' },
      { a: 0, b: 1, label: 'MAIL FROM' },
      { a: 0, b: 1, label: 'RCPT TO' },
      { a: 0, b: 1, label: 'DATA: From, To, body' },
      { a: 1, b: 0, label: '250 queued', ret: true },
    ];
    st({
      text: 'An [[smtp|SMTP]] sender names two different senders: the [[envfrom|envelope sender]] in the MAIL FROM command, which [[spf]] checks, and the From line inside the message, which the reader sees and which SMTP itself never checks[^rfc5321][^rfc9989].',
      title: 'A forged message arriving at the county\'s mail server (example)',
      frames: [
        { cap: 'The sending server connects and names itself with EHLO. SPF can check this name too, but DMARC does not use it[^rfc9989].', hl: [1] },
        { cap: 'MAIL FROM gives the envelope sender, where bounces go: here the attacker\'s own domain, bulk-mail.example, whose SPF record lists this server[^rfc7208].', hl: [3] },
        { cap: 'RCPT TO names the recipient, the county\'s accounts payable mailbox.', hl: [5] },
        { cap: 'After DATA, the message text arrives, and its From line names billing@oaklinepaving.example. The server typed that line like any other text.', hl: [9] },
        { cap: 'Without DMARC, the county\'s server does not have a rule that connects the From domain to the checked envelope domain, so it accepts the message.', hl: [15] },
      ],
      draw: (f) => Seq(SMTP_LANES, SMTP_MSGS.slice(0, f + 1), f, { gx: 230 }),
      art: { title: 'SMTP session (C = sending server, S = county MX)', lang: 'log', body: SMTP.join('\n') },
    });

    const SPF_REC = {
      'oaklinepaving.example': 'v=spf1 ip4:192.0.2.0/28 include:_spf.mailer.example -all',
      '_spf.mailer.example': 'v=spf1 ip4:198.51.100.0/26 -all',
    };
    const SPF_IPS = [['192.0.2.10', 'Oakline\'s own mail server'], ['198.51.100.40', 'Oakline\'s invoicing service'], ['203.0.113.88', 'the attacker\'s server']];
    const QUAL = { '+': 'pass', '-': 'fail', '~': 'softfail', '?': 'neutral' };
    const spfCheck = (ip, domain, recs, trace) => {
      for (const term of recs[domain].split(' ').slice(1)) {
        const qch = QUAL[term[0]] ? term[0] : '+', mech = term.replace(/^[+\-~?]/, '');
        if (mech === 'all') { trace.push([domain, term]); return QUAL[qch]; }
        if (mech.startsWith('ip4:') && inNet(ip, mech.slice(4))) { trace.push([domain, term]); return QUAL[qch]; }
        if (mech.startsWith('include:') && spfCheck(ip, mech.slice(8), recs, []) === 'pass') { trace.push([domain, term]); return QUAL[qch]; }
      }
      return 'neutral';
    };
    st({
      text: 'An [[spf]] record is a [[dns]] TXT record that lists who may send mail for a domain; the receiver tests the connecting IP address against the record of the MAIL FROM domain, term by term, and the first match decides[^rfc7208].',
      title: 'SPF check for MAIL FROM bounce@oaklinepaving.example (example DNS)',
      state: { ip: '203.0.113.88', soft: false },
      controls: [
        { k: 'ip', type: 'choice', label: 'Connecting IP', options: SPF_IPS.map(([ip, who]) => [ip, ip + ' (' + who.replace('Oakline\'s ', '').replace('the attacker\'s ', 'attacker\'s ') + ')']) },
        { k: 'soft', type: 'toggle', label: 'End the record with ~all instead of -all' },
      ],
      calc: (s) => {
        const recs = { ...SPF_REC, 'oaklinepaving.example': SPF_REC['oaklinepaving.example'].replace('-all', s.soft ? '~all' : '-all') };
        const trace = [], result = spfCheck(s.ip, AUTHOR, recs, trace), who = SPF_IPS.find(([ip]) => ip === s.ip)[1];
        return { recs, result, matched: trace[0] ? trace[0][1] : '(none)', who };
      },
      cap: (s) => `From ${s.ip} (${s.who}), the first matching term is \`${s.matched}\`, so the result is **${s.result}**. ${s.result === 'softfail' ? 'Softfail means "probably not authorized": RFC 7208 says receivers should not reject the message on this result alone but may examine it more closely[^rfc7208].' : s.result === 'fail' ? 'Fail means the domain owner says this IP may not send for it.' : 'Pass means the domain owner authorized this IP.'}`,
      draw: (f, s) => V([
        Table([['Term', 'Meaning', 'Match?'], ...s.recs[AUTHOR].split(' ').slice(1).map((t) => [{ s: t, mono: true }, t.startsWith('ip4') ? 'these addresses may send' : t.startsWith('include') ? 'also allow what that record allows' : t[0] === '~' ? 'everyone else: softfail' : 'everyone else: fail', { s: t === s.matched ? 'first match' : '', cls: t === s.matched ? (s.result === 'pass' ? 'blu' : 'acc') : '' }])], { colW: [214, 156, 82], size: 12 }),
        Box('spf=' + s.result + ' smtp.mailfrom=' + AUTHOR, { w: 452, mono: true, size: 12, cls: s.result === 'pass' ? 'blu' : 'acc' }),
      ], { gap: 10 }),
      art: {
        title: 'Python: a simplified SPF check (ip4, include and all only)',
        lang: 'py',
        body: (s) => {
          const r = s.recs[AUTHOR], i = r.indexOf(' include');
          return `import ipaddress\n\nSPF = {  # TXT records (example DNS)\n    "oaklinepaving.example":\n        "${r.slice(0, i)}"\n        "${r.slice(i)}",\n    "_spf.mailer.example":\n        "${SPF_REC['_spf.mailer.example']}",\n}\nRESULT = {"+": "pass", "-": "fail",\n          "~": "softfail", "?": "neutral"}\n\ndef check_host(ip, domain):\n    for term in SPF[domain].split()[1:]:\n        q = term[0] if term[0] in RESULT else "+"\n        mech = term.lstrip("+-~?")\n        if mech == "all":\n            return RESULT[q]\n        if mech.startswith("ip4:"):\n            net = ipaddress.ip_network(mech[4:])\n            if ipaddress.ip_address(ip) in net:\n                return RESULT[q]\n        if mech.startswith("include:"):\n            if check_host(ip, mech[8:]) == "pass":\n                return RESULT[q]\n    return "neutral"  # no term matched\n\ndom = "oaklinepaving.example"\nprint(check_host("${s.ip}", dom))  # ${s.result}`;
        },
        hl: [5, 28],
      },
      note: 'RFC 7208 defines the results pass, fail, softfail, neutral, none, temperror and permerror; a real checker also handles the a, mx, ptr, exists and redirect terms[^rfc7208].',
    });

    const BODY_SIGNED = 'Hello,\r\nPlease pay invoice 7731 by Friday.\r\nThanks,\r\nDana\r\n';
    const BODIES = {
      same: ['unchanged', BODY_SIGNED],
      ws: ['extra spaces and blank lines', 'Hello,  \r\nPlease  pay invoice 7731 by Friday.\r\nThanks,\r\nDana\r\n\r\n\r\n'],
      footer: ['a mailing list adds a footer', BODY_SIGNED + '--\r\nSent through the vendors list\r\n'],
      edit: ['the payment line is changed', 'Hello,\r\nPlease pay invoice 7731 to a new account.\r\nThanks,\r\nDana\r\n'],
    };
    const relaxedBody = (b) => {
      const ls = b.split('\r\n').map((l) => l.replace(/[ \t]+/g, ' ').replace(/ +$/, ''));
      while (ls.length && ls[ls.length - 1] === '') ls.pop();
      return ls.map((l) => l + '\r\n').join('');
    };
    // a Python string literal split into short pieces, one per line
    const pyLits = (name, body) => {
      const parts = body.split('\r\n').slice(0, -1).map((l) => l + '\r\n'), out = [];
      for (const p of parts) {
        if (out.length && (out[out.length - 1] + p).length <= 30) out[out.length - 1] += p;
        else out.push(p);
      }
      return [name + ' = ('].concat(out.map((c, k) => '    ' + pyStr(c) + (k === out.length - 1 ? ')' : '')));
    };
    const dkimPy = (s) => [
      'import base64, hashlib, re',
      '',
      '# relaxed body canonicalization, RFC 6376 3.4.4',
      'def relaxed(body):',
      '    lines = [re.sub(r"[ \\t]+", " ", l).rstrip(" ")',
      '             for l in body.split("\\r\\n")]',
      '    while lines and lines[-1] == "":',
      '        lines.pop()  # drop empty lines at the end',
      '    return "".join(l + "\\r\\n" for l in lines)',
      '',
      'def bh(body):',
      '    h = hashlib.sha256(relaxed(body).encode())',
      '    return base64.b64encode(h.digest()).decode()',
      '',
      ...pyLits('signed', BODY_SIGNED),
      ...pyLits('received', BODIES[s.body][1]),
      '',
      'print(bh(signed))',
      '# ' + s.signed,
      'print(bh(received))',
      '# ' + s.got,
      'ok = bh(received) == bh(signed)',
      'print("body hash matches" if ok',
      '      else "dkim=fail (body hash did not verify)")',
      '# ' + s.verdict,
    ];
    const bodyHash = (b) => b64(sha256([...relaxedBody(b)].map((c) => c.charCodeAt(0))));
    st({
      text: 'A [[dkim]] signature covers a hash of the body (`bh=`) and the header fields listed in `h=`; if anyone changes the body after signing, the hash no longer matches and the signature fails[^rfc6376].',
      title: 'DKIM body hash with relaxed canonicalization',
      state: { body: 'footer' },
      controls: [{ k: 'body', type: 'choice', label: 'On the way', options: Object.entries(BODIES).map(([k, [lab]]) => [k, lab]) }],
      calc: (s) => {
        const signed = bodyHash(BODY_SIGNED), got = bodyHash(BODIES[s.body][1]), ok = signed === got;
        return { signed, got, ok, verdict: ok ? 'body hash matches' : 'dkim=fail (body hash did not verify)' };
      },
      cap: (s) => (s.ok
        ? (s.body === 'ws' ? 'Relaxed canonicalization squeezes runs of spaces, drops spaces at line ends and ignores empty lines at the end, so this change does not break the signature[^rfc6376].' : 'The body is unchanged, so the hash matches.')
        : 'Any change to the words changes the SHA-256 hash completely, so the signature fails. A mailing list that adds a footer breaks DKIM the same way an attacker who edits the payment line does[^rfc6376].'),
      draw: (f, s) => V([
        Table([
          ['Tag', 'Value', 'Meaning'],
          [{ s: 'a=', mono: true }, { s: 'rsa-sha256', mono: true }, 'algorithm (RFC 8301 requires SHA-256)'],
          [{ s: 'c=', mono: true }, { s: 'relaxed/relaxed', mono: true }, 'canonicalization, header/body'],
          [{ s: 'd=', mono: true }, { s: 'oaklinepaving.example', mono: true }, 'signing domain: DMARC checks it'],
          [{ s: 's=', mono: true }, { s: 'k1', mono: true }, 'selector: key at k1._domainkey.<d>'],
          [{ s: 'h=', mono: true }, { s: 'from:to:subject:date', mono: true }, 'signed header fields; From is required'],
          [{ s: 'bh=', mono: true }, { s: s.signed.slice(0, 14) + '…', mono: true, cls: 'blu' }, 'SHA-256 of the body, base64'],
        ], { colW: [44, 172, 236], size: 12 }),
        Box(['Body hash of the message received:', { s: s.got.slice(0, 30) + '…', mono: true, size: 12 }, { s: s.verdict, cls: 'bold' }], { w: 452, cls: s.ok ? 'blu' : 'acc' }),
      ], { gap: 10 }),
      art: {
        title: 'Python: the body hash a DKIM verifier computes',
        lang: 'py',
        body: (s) => dkimPy(s).join('\n'),
        hl: (s) => { const L = dkimPy(s), i = L.indexOf('received = ('); let j = i; while (!L[j].endsWith(')')) j++; return L.map((_, k) => k).filter((k) => k >= i && k <= j); },
      },
      note: 'The signature itself (`b=`) covers the listed header fields and the `bh=` value, so changing the Subject breaks DKIM too. RFC 8301 requires rsa-sha256 for signing and keys of at least 1,024 bits, and recommends 2,048[^rfc8301].',
    });

    const ORG = (d) => (d.endsWith('oaklinepaving.example') ? 'oaklinepaving.example' : d.endsWith('mailer.example') ? 'mailer.example' : d);
    const DM_MF = [['oaklinepaving.example', 'oaklinepaving.example'], ['bounce.oaklinepaving.example', 'bounce.oaklinepaving.example'], ['bounce.mailer.example', 'bounce.mailer.example (a service)']];
    const DM_D = [['oaklinepaving.example', 'oaklinepaving.example'], ['mail.oaklinepaving.example', 'mail.oaklinepaving.example'], ['mailer.example', 'mailer.example (a service)']];
    const ACTION = {
      pass: 'Delivered normally: DMARC passed, so the From domain is authenticated. Spam and malware filters still run.',
      none: 'Delivered as if DMARC did not exist: a p=none policy must not change how mail is handled[^rfc9989]. If the record had an rua= address, the failure would be counted in the aggregate reports sent to the domain owner.',
      quarantine: 'Treated as suspicious: Microsoft 365, when set to honor DMARC policies, puts it in the Junk Email folder[^msdmarc].',
      reject: 'Refused during the SMTP session, for example with "550 5.7.1 Email rejected per DMARC policy"; RFC 9989 says receivers must not reject on the policy alone, without other evidence[^rfc9989][^msdmarc].',
    };
    st({
      text: 'A message passes [[dmarc]] if [[spf]] passes for a MAIL FROM domain [[alignment|aligned]] with the From domain, or [[dkim]] passes for an aligned `d=` domain; only when both fail does the owner\'s policy (none, quarantine or reject) come into play[^rfc9989].',
      title: 'The receiver\'s DMARC decision for From: billing@oaklinepaving.example',
      state: { spf: 'pass', mf: 'bounce.mailer.example', dkim: 'pass', dd: 'oaklinepaving.example', strict: false, p: 'reject' },
      controlsTop: true,
      controls: [
        { k: 'spf', type: 'choice', label: 'SPF result', options: [['pass', 'pass'], ['fail', 'fail']] },
        { k: 'mf', type: 'choice', label: 'MAIL FROM domain', options: DM_MF },
        { k: 'dkim', type: 'choice', label: 'DKIM result', options: [['pass', 'pass'], ['fail', 'fail'], ['none', 'no signature']] },
        { k: 'dd', type: 'choice', label: 'DKIM d=', options: DM_D },
        { k: 'strict', type: 'toggle', label: 'Strict alignment (adkim=s; aspf=s)' },
        { k: 'p', type: 'choice', label: 'Policy p=', options: [['none', 'none'], ['quarantine', 'quarantine'], ['reject', 'reject']] },
      ],
      calc: (s) => {
        const al = (d) => (s.strict ? d === AUTHOR : ORG(d) === ORG(AUTHOR));
        const spfAl = al(s.mf), dkAl = al(s.dd), spfOk = s.spf === 'pass' && spfAl, dkOk = s.dkim === 'pass' && dkAl, pass = spfOk || dkOk;
        const alTxt = (d, ok) => (ok ? (d === AUTHOR ? 'aligned: same domain' : 'aligned: same organizational domain') : ORG(d) === ORG(AUTHOR) ? 'not aligned in strict mode' : 'not aligned: other domain');
        const spfWhy = s.spf !== 'pass' ? 'SPF failed' : spfAl ? 'SPF passed for an aligned domain' : `SPF passed only for ${s.mf}, which is not aligned`;
        const dkWhy = s.dkim === 'none' ? 'there is no DKIM signature' : s.dkim === 'fail' ? 'the DKIM signature did not verify' : dkAl ? 'DKIM passed for an aligned domain' : `DKIM passed only for ${s.dd}, which is not aligned`;
        const why = pass ? (spfOk && dkOk ? 'both SPF and DKIM pass for aligned domains' : spfOk ? 'SPF passes for an aligned MAIL FROM domain' : 'DKIM passes for an aligned d= domain') : `${spfWhy}, and ${dkWhy}`;
        return { spfAl, dkAl, spfOk, dkOk, pass, why, spfAlTxt: alTxt(s.mf, spfAl), dkAlTxt: s.dkim === 'none' ? 'no signature' : alTxt(s.dd, dkAl), act: pass ? 'pass' : s.p };
      },
      cap: (s) => `**DMARC ${s.pass ? 'pass' : 'fail'}:** ${s.why}. ${ACTION[s.act]}`,
      draw: (f, s) => V([
        Box(['From: billing@oaklinepaving.example', { s: '_dmarc.oaklinepaving.example: v=DMARC1; p=' + s.p + (s.strict ? '; adkim=s; aspf=s' : ''), mono: true, size: 11 }], { w: 452 }),
        H([
          Box(['SPF: ' + s.spf, { s: s.mf, mono: true, size: 11 }, { s: s.spfAlTxt, size: 11 }], { w: 218, cls: s.spfOk ? 'blu' : 'off' }),
          Box(['DKIM: ' + (s.dkim === 'none' ? 'none' : s.dkim), { s: s.dkim === 'none' ? '-' : 'd=' + s.dd, mono: true, size: 11 }, { s: s.dkAlTxt, size: 11 }], { w: 218, cls: s.dkOk ? 'blu' : 'off' }),
        ], { gap: 16 }),
        Arrow({ dir: 'down', len: 22 }),
        Box('DMARC: ' + (s.pass ? 'pass' : 'fail'), { w: 452, cls: s.pass ? 'blu' : 'acc' }),
        Arrow({ dir: 'down', len: 22 }),
        Box(s.pass ? 'Deliver normally' : s.p === 'none' ? 'p=none: handle as usual, report it' : s.p === 'quarantine' ? 'p=quarantine: treat as suspicious (junk folder)' : 'p=reject: refuse it in the SMTP session', { w: 452, cls: s.pass ? 'blu' : s.p === 'none' ? 'ghost' : 'acc' }),
      ], { gap: 6 }),
      art: {
        title: 'Authentication-Results the county\'s server writes',
        lang: 'email',
        body: (s) => `Authentication-Results: mx1.alder-county.example;\n  spf=${s.spf} smtp.mailfrom=${s.mf};\n  dkim=${s.dkim}${s.dkim === 'none' ? '' : ' header.d=' + s.dd + '\n    header.s=k1'};\n  dmarc=${s.pass ? 'pass' : 'fail'} policy.dmarc=${s.p}\n    header.from=oaklinepaving.example`,
        hl: (s) => (s.dkim === 'none' ? [3, 4] : [4, 5]),
      },
      note: 'Relaxed alignment is the default: bounce.oaklinepaving.example aligns with oaklinepaving.example because both have the same [[orgdomain|organizational domain]][^rfc9989]. RFC 8601 defines the Authentication-Results format, and RFC 9989 registers `header.from` and `policy.dmarc` for it[^rfc8601][^rfc9989].',
    });

    const DTAG = {
      v: 'version; must come first and be exactly DMARC1',
      p: 'policy for failing mail from this domain',
      sp: 'policy for existing subdomains',
      np: 'policy for subdomains that do not exist',
      adkim: 'DKIM alignment: r relaxed (default), s strict',
      aspf: 'SPF alignment: r relaxed (default), s strict',
      rua: 'where to send aggregate reports',
      ruf: 'where to send per-message failure reports',
      fo: 'when to send failure reports (needs ruf)',
      t: 'y: testing, apply one level below the policy',
      psd: 'y: public suffix domain; n: organizational domain',
      pct: 'removed in RFC 9989: ignored',
      rf: 'removed in RFC 9989: ignored',
      ri: 'removed in RFC 9989: ignored',
    };
    const LEVELS = ['none', 'quarantine', 'reject'];
    const dmarcPolicies = (rec) => {
      const parts = rec.split(';').map((p) => p.trim()).filter(Boolean), tags = new Map();
      for (const part of parts) {
        const i = part.indexOf('='), key = (i < 0 ? part : part.slice(0, i)).trim(), value = i < 0 ? '' : part.slice(i + 1).trim();
        if (tags.has(key)) return { txt: 'invalid: duplicate tag ' + key, tags: [] };
        tags.set(key, value);
      }
      const list = [...tags.entries()];
      if (!parts.length || list[0][0] !== 'v' || list[0][1] !== 'DMARC1') return { txt: 'not a DMARC record', tags: list };
      const bad = !LEVELS.includes(tags.get('p')) || ['sp', 'np'].some((k) => tags.has(k) && !LEVELS.includes(tags.get(k)));
      const eff = new Map(tags);
      if (bad) {
        const uris = (tags.get('rua') || '').split(',').map((u) => u.trim());
        if (!uris.some((u) => /^[a-z][a-z0-9+.-]*:\S/i.test(u))) return { txt: 'no DMARC processing', tags: list };
        ['p', 'sp', 'np'].forEach((k) => eff.set(k, 'none'));
      }
      const p = eff.get('p'), sp = eff.has('sp') ? eff.get('sp') : p, np = eff.has('np') ? eff.get('np') : sp;
      let r = [['domain', p], ['existing subdomain', sp], ['non-existent subdomain', np]];
      if (tags.get('t') === 'y') r = r.map(([k, v]) => [k, LEVELS[Math.max(LEVELS.indexOf(v) - 1, 0)]]);
      return { txt: '{' + r.map(([k, v]) => `'${k}': '${v}'`).join(', ') + '}', tags: list, r, test: tags.get('t') === 'y' };
    };
    // a Python assignment of a long string, split after `sep` into pieces of about 36 characters
    const pySplit = (name, str, sep) => {
      const parts = str.split(new RegExp('(?<=' + sep + ')')), out = [];
      for (const p of parts) {
        if (out.length && (out[out.length - 1] + p).length <= 36) out[out.length - 1] += p;
        else out.push(p);
      }
      if (out.length < 2) return [name + ' = ' + pyStr(str)];
      return [name + ' = ('].concat(out.map((c, k) => '    ' + pyStr(c) + (k === out.length - 1 ? ')' : '')));
    };
    // long words in a table cell, broken after : @ , . so they wrap
    const chop = (v, n = 20) => v.split(' ').map((w) => {
      const out = [];
      for (const piece of w.split(/(?<=[:@,.;])/)) {
        if (out.length && (out[out.length - 1] + piece).length <= n) out[out.length - 1] += piece;
        else out.push(piece);
      }
      return out.join('\n');
    }).join(' ');
    const dmarcPy = (s) => [
      'import re',
      '',
      ...pySplit('record', s.rec || '', ';'),
      'LEVELS = ["none", "quarantine", "reject"]',
      '',
      'def policies(record):',
      '    parts = [p.strip() for p in record.split(";")]',
      '    tags = {}',
      '    for part in filter(None, parts):',
      '        key, _, value = part.partition("=")',
      '        key, value = key.strip(), value.strip()',
      '        if key in tags:',
      '            return f"invalid: duplicate tag {key}"',
      '        tags[key] = value',
      '    first = next(iter(tags.items()), None)',
      '    if first != ("v", "DMARC1"):',
      '        return "not a DMARC record"',
      '    bad = tags.get("p") not in LEVELS or any(',
      '        tags.get(k, "none") not in LEVELS',
      '        for k in ("sp", "np"))',
      '    if bad:',
      '        uri = re.compile(r"(?i)[a-z][a-z0-9+.-]*:\\S")',
      '        uris = tags.get("rua", "").split(",")',
      '        if not any(uri.match(u.strip()) for u in uris):',
      '            return "no DMARC processing"',
      '        # act as if p=none',
      '        tags.update(p="none", sp="none", np="none")',
      '    p = tags["p"]',
      '    sp = tags.get("sp", p)',
      '    np = tags.get("np", sp)',
      '    result = {"domain": p,',
      '              "existing subdomain": sp,',
      '              "non-existent subdomain": np}',
      '    if tags.get("t") == "y":  # one level below',
      '        down = {"reject": "quarantine",',
      '                "quarantine": "none", "none": "none"}',
      '        result = {k: down[v] for k, v in result.items()}',
      '    return result',
      '',
      'print(policies(record))',
      ...(s.r ? s.r.map(([k, v], i) => (i ? '#  ' : '# {') + `'${k}': '${v}'` + (i === s.r.length - 1 ? '}' : ',')) : ['# ' + s.out]),
    ];
    const REC0 = 'v=DMARC1; p=quarantine; sp=reject; adkim=s; rua=mailto:dmarc@alder-county.example; t=y';
    st({
      text: 'A [[dmarc]] record is a [[dns]] TXT record at `_dmarc.` plus the domain, made of `tag=value` pairs; edit the record and see the policy a receiver would apply to failing mail[^rfc9989].',
      title: 'Decode a DMARC record for alder-county.example',
      state: { rec: REC0 },
      controls: [
        { k: 'rec', type: 'text', label: 'TXT record', placeholder: 'v=DMARC1; p=reject' },
        { type: 'button', label: 'Enforcing', set: { rec: 'v=DMARC1; p=reject; rua=mailto:dmarc@alder-county.example' } },
        { type: 'button', label: 'Monitoring', set: { rec: 'v=DMARC1; p=none; rua=mailto:dmarc@alder-county.example' } },
        { type: 'button', label: 'Broken', set: { rec: 'p=reject; v=DMARC1' } },
      ],
      calc: (s) => { const r = dmarcPolicies(s.rec || ''); return { out: r.txt, tags: r.tags, r: r.r, test: !!r.test }; },
      cap: (s) => (s.r
        ? `Failing mail from alder-county.example gets **${s.r[0][1]}**, from an existing subdomain **${s.r[1][1]}**, from a made-up subdomain **${s.r[2][1]}**.${s.test ? ' The t=y tag asks receivers to apply one level less than the stated policy while the owner tests it[^rfc9989].' : ''}`
        : `Result: **${s.out}**. A record must start with v=DMARC1; a record without a valid p tag counts as p=none only if it has a valid rua address[^rfc9989].`),
      draw: (f, s) => Table([['Tag', 'Value', 'Meaning'], ...s.tags.map(([k, v]) => [{ s: k, mono: true, b: true }, { s: chop(v), mono: true }, { s: Object.hasOwn(DTAG, k) ? DTAG[k] : 'unknown tag: ignored', cls: Object.hasOwn(DTAG, k) ? '' : 'off' }])], { colW: [56, 172, 224], size: 12 }),
      art: {
        title: 'Python: the policies a receiver applies',
        lang: 'py',
        body: (s) => dmarcPy(s).join('\n'),
        hl: (s) => dmarcPy(s).map((l, k) => k).filter((k) => k >= 2 && k < 2 + pySplit('record', s.rec || '', ';').length),
      },
      note: 'RFC 9989 (May 2026) replaced RFC 7489: it removed the pct, rf and ri tags and added np, psd and t[^rfc9989]. Many tools and guides, including Microsoft\'s, still show pct[^msdmarc]. RFC 9989 also says a domain whose users might post to mailing lists should not publish p=reject, and one that does should first run p=none and then p=quarantine for at least a month each[^rfc9989].',
    });

    const MSGS = {
      service: ['Oakline via its invoicing service', 'spf=pass smtp.mailfrom=bounce.mailer.example;\n dkim=pass header.d=oaklinepaving.example\n  header.s=k1', 'From: "Oakline Paving"\n <billing@oaklinepaving.example>'],
      spoof: ['Forged From line', 'spf=pass smtp.mailfrom=bulk-mail.example;\n dkim=none', 'From: "Oakline Paving"\n <billing@oaklinepaving.example>'],
      sub: ['Bounce subdomain, broken signature', 'spf=pass\n  smtp.mailfrom=bounce.oaklinepaving.example;\n dkim=fail header.d=oaklinepaving.example\n  header.s=k1', 'From: "Oakline Paving"\n <billing@oaklinepaving.example>'],
      look: ['Lookalike domain', 'spf=pass smtp.mailfrom=oakline-paving.example;\n dkim=pass header.d=oakline-paving.example\n  header.s=k1', 'From: "Oakline Paving - Billing"\n <billing@oakline-paving.example>'],
    };
    const DMARC_DNS = ['oaklinepaving.example', 'oakline-paving.example', 'mailer.example', 'bulk-mail.example'];
    const orgDomain = (d) => { const L = d.toLowerCase().split('.'), found = L.map((_, i) => L.slice(i).join('.')).filter((n) => DMARC_DNS.includes(n)); return found.length ? found[found.length - 1] : d.toLowerCase(); };
    const parserPy = (s) => [
      'from email import message_from_string',
      'from email.utils import parseaddr',
      '',
      '# names that publish a DMARC record (example DNS)',
      'DMARC_DNS = {"oaklinepaving.example",',
      '             "oakline-paving.example",',
      '             "mailer.example", "bulk-mail.example"}',
      '',
      '# RFC 9989 tree walk, simplified:',
      '# no psd tag, no query limit',
      'def org_domain(domain):',
      '    labels = domain.lower().split(".")',
      '    names = [".".join(labels[i:])',
      '             for i in range(len(labels))]',
      '    found = [n for n in names if n in DMARC_DNS]',
      '    # the record with the fewest labels wins',
      '    return found[-1] if found else names[0]',
      '',
      'raw = """\\',
      'Authentication-Results: mx1.alder-county.example;',
      ...(' ' + MSGS[s.msg][1]).split('\n'),
      ...MSGS[s.msg][2].split('\n'),
      'Subject: Invoice 7731',
      '',
      'Please see the attached invoice.',
      '"""',
      'msg = message_from_string(raw)',
      '_, addr = parseaddr(msg["From"])',
      'author = addr.rpartition("@")[2].lower()',
      '',
      'passes = []',
      'ar = msg["Authentication-Results"]',
      'for clause in ar.split(";")[1:]:',
      '    method, _, rest = clause.strip().partition("=")',
      '    result, *props = rest.split()',
      '    props = dict(p.split("=", 1) for p in props)',
      '    domain = (props.get("smtp.mailfrom")',
      '              or props.get("header.d"))',
      '    aligned = domain and (org_domain(domain)',
      '                          == org_domain(author))',
      '    if result == "pass" and aligned:',
      '        passes.append(f"{method} ({domain})")',
      '',
      'print("From domain:", author)',
      'print("DMARC", "pass via " + ", ".join(passes)',
      '      if passes else "fail")',
      '# From domain: ' + s.author,
      ...('# DMARC ' + s.out).split(', ').map((t, k, a) => (k ? '#   ' : '') + t + (k < a.length - 1 ? ',' : '')),
    ];
    st({
      text: 'An analyst can check [[alignment]] from the header in a few lines of Python: take the From domain, take each passing result from the [[authres|Authentication-Results]] your own server wrote, and compare [[orgdomain|organizational domains]][^rfc9989][^rfc8601].',
      title: 'Check DMARC alignment from a header (example messages)',
      state: { msg: 'service' },
      controls: [{ k: 'msg', type: 'choice', label: 'Message', options: Object.entries(MSGS).map(([k, [lab]]) => [k, lab]) }],
      calc: (s) => {
        const [, ar, from] = MSGS[s.msg], author = from.match(/@([^>]+)>/)[1].toLowerCase(), passes = [], rows = [];
        for (const clause of ar.split(';')) {
          const [mr, ...props] = clause.trim().split(/\s+/), [method, result] = mr.split('='), P = Object.fromEntries(props.map((p) => [p.slice(0, p.indexOf('=')), p.slice(p.indexOf('=') + 1)]));
          const dom = P['smtp.mailfrom'] || P['header.d'], ok = result === 'pass' && dom && orgDomain(dom) === orgDomain(author);
          rows.push([method, result, dom || '-', ok]);
          if (ok) passes.push(`${method} (${dom})`);
        }
        return { author, rows, out: passes.length ? 'pass via ' + passes.join(', ') : 'fail' };
      },
      cap: (s) => (s.msg === 'look' ? 'DMARC passes, but for oakline-paving.example: alignment compares the authenticated domains with the From domain, whatever that domain is.' : s.msg === 'sub' ? 'The DKIM signature failed, but SPF passed for bounce.oaklinepaving.example, which shares the organizational domain, so DMARC passes through relaxed SPF alignment.' : s.msg === 'spoof' ? 'SPF passed only for the attacker\'s own domain and there is no signature, so DMARC fails.' : 'SPF passed for the service\'s domain, which is not aligned, but the service signs with d=oaklinepaving.example, so DMARC passes through DKIM.'),
      draw: (f, s) => Table([['Method', 'Result', 'Domain', 'Aligned with ' + s.author + '?'], ...s.rows.map(([m, r, d, ok]) => [m, { s: r, mono: true }, { s: chop(d, 24), mono: true }, { s: r !== 'pass' ? 'not counted' : ok ? 'yes' : 'no', cls: ok ? 'blu' : 'acc' }]), [{ s: 'DMARC', b: true }, { s: s.out === 'fail' ? 'fail' : 'pass', b: true, cls: s.out === 'fail' ? 'acc' : 'blu' }, '', '']], { colW: [64, 52, 196, 140], size: 12 }),
      art: {
        title: 'Python: parse the header and check alignment',
        lang: 'py',
        body: (s) => parserPy(s).join('\n'),
        hl: (s) => { const L = parserPy(s), a = L.indexOf('raw = """\\'), b = L.findIndex((l) => l.startsWith('Subject:')); return L.map((_, k) => k).filter((k) => k > a && k < b); },
      },
      note: 'The code trusts the Authentication-Results line because the county\'s own server wrote it; a line written by any earlier server could say anything[^rfc8601].',
    });
    q({
      q: 'A vendor\'s invoice arrives through a mailing list that adds a footer. SPF passes for bounce.lists.example, the DKIM signature with d=oaklinepaving.example fails, and the From domain oaklinepaving.example publishes p=reject. What does DMARC say?',
      choices: ['Pass, because SPF passed', 'Fail: SPF passed only for an unaligned domain, and the aligned DKIM signature failed', 'Pass, because the DKIM domain matches the From domain'],
      a: 1,
      why: 'DMARC needs a pass that is also aligned. The list\'s domain is not aligned with oaklinepaving.example, and the footer broke the aligned signature, so DMARC fails and the policy says reject. RFC 9989 asks receivers to weigh such cases rather than reject on the policy alone[^rfc9989].',
      hints: ['SPF passed, but for which domain?', '', 'The domain matches, but the signature did not verify.'],
    });

    // ================================================================ 3
    ch('Lookalike domains, hidden links and QR codes');
    const KNOWN = ['oaklinepaving.example', 'alder-county.example', 'mailer.example'];
    st({
      text: 'A [[lookalike|lookalike domain]] passes every authentication check, so the FBI advises watching for misspelled domains[^fbibec]; a mail filter can automate this by flagging sender domains one or two edits away from a known vendor\'s.',
      title: 'Edit distance from known domains (type any sender domain)',
      state: { dom: 'oakline-paving.example' },
      controls: [
        { k: 'dom', type: 'text', label: 'Sender domain', placeholder: 'oakline-paving.example' },
        { type: 'button', label: 'Hyphen', set: { dom: 'oakline-paving.example' } },
        { type: 'button', label: 'Swapped letters', set: { dom: 'oaklinepavnig.example' } },
        { type: 'button', label: 'Extra labels', set: { dom: 'oaklinepaving.example.net' } },
      ],
      calc: (s) => {
        const d = (s.dom || '').toLowerCase(), rows = KNOWN.map((k) => { const n = lev(d, k); return [k, n, n === 0 ? 'known sender' : n <= 2 ? 'LOOKALIKE' : '-']; });
        return { rows, hit: rows.find((r) => r[2] === 'LOOKALIKE'), known: rows.find((r) => r[1] === 0) };
      },
      cap: (s) => (s.known ? 'An exact match: this is a known sender. A match says nothing about whether the sender\'s mailbox was taken over.' : s.hit ? `**Flagged:** ${s.dom || ''} is ${s.hit[1]} edit${s.hit[1] > 1 ? 's' : ''} from ${s.hit[0]}. A filter can add a warning banner or hold the message for review.` : 'Not close to any known domain by this measure. Lookalikes that add words ("oakline-paving-billing") need other checks, such as how recently the domain was registered.'),
      draw: (f, s) => Table([['Known domain', 'Edits', 'Verdict'], ...s.rows.map(([k, n, v]) => [{ s: k, mono: true }, { s: String(n), mono: true }, { s: v, cls: v === 'LOOKALIKE' ? 'acc' : v === 'known sender' ? 'blu' : 'off' }])], { colW: [210, 60, 150], size: 12.5 }),
      art: {
        title: 'Python: flag domains within two edits of a known one',
        lang: 'py',
        body: (s) => `# Levenshtein edit distance\ndef distance(a, b):\n    prev = list(range(len(b) + 1))\n    for i, ca in enumerate(a, 1):\n        cur = [i]\n        for j, cb in enumerate(b, 1):\n            cur.append(min(prev[j] + 1,\n                           cur[j - 1] + 1,\n                           prev[j - 1] + (ca != cb)))\n        prev = cur\n    return prev[-1]\n\nKNOWN = ["oaklinepaving.example",\n         "alder-county.example", "mailer.example"]\nsender = ${pyStr(s.dom || '')}.lower()\nfor known in KNOWN:\n    d = distance(sender, known)\n    verdict = ("known sender" if d == 0 else\n               "LOOKALIKE" if d <= 2 else "-")\n    print(f"{known:24} {d:3}  {verdict}")\n` + s.rows.map(([k, n, v]) => `# ${k.padEnd(24)} ${String(n).padStart(3)}  ${v}`).join('\n'),
        hl: [14],
      },
      note: 'The FBI also advises checking that a link\'s address belongs to the business it claims to be from[^fbibec]. Edit distance is one simple measure; real products also compare character shapes and registration dates.',
    });

    const NAMES = { 0x430: 'CYRILLIC SMALL LETTER A', 0x43e: 'CYRILLIC SMALL LETTER O', 0x501: 'CYRILLIC SMALL LETTER KOMI DE' };
    const LOOKS = { 0x430: 'a', 0x43e: 'o', 0x501: 'd' };
    const PUNY = {
      plain: 'alder-county.example',
      a: 'аlder-county.example',
      three: 'аlԁer-cоunty.example',
      oak: 'оaklinepaving.example',
      ascii: 'aIder-county.example',
    };
    st({
      text: 'A [[homograph]] domain uses letters from another alphabet that look Latin; DNS, mail servers and logs see it in [[punycode]], an ASCII form that starts with `xn--`, which is where an analyst spots it[^rfc3492][^chromeidn].',
      title: 'What the reader sees, and what the network sees',
      state: { name: 'a' },
      controls: [{ k: 'name', type: 'choice', label: 'Domain', options: Object.entries(PUNY).map(([k, v]) => [k, v + { plain: ' (real)', a: ' (1 letter swapped)', three: ' (3 swapped)', oak: ' (1 swapped)', ascii: ' (capital I)' }[k]]) }],
      calc: (s) => {
        const name = PUNY[s.name], chars = [...name], odd = chars.filter((c) => c.codePointAt(0) > 127), wire = toAscii(name);
        return { nm: name, chars, odd, wire, shown: odd.length ? wire : name.toLowerCase() };
      },
      cap: (s) => (s.odd.length
        ? `${s.odd.length === 1 ? 'One letter is' : s.odd.length + ' letters are'} Cyrillic, so the domain is really \`${s.wire}\`. Chrome shows a label in punycode when it mixes Latin with Cyrillic or Greek letters[^chromeidn], but a mail app may show the Unicode form.`
        : s.name === 'ascii' ? 'Every character is ASCII, so punycode reveals nothing: the capital I looks like a lowercase l in many fonts, and domain names ignore case, so this is the domain aider-county.example.' : 'All ASCII and identical to the real domain.'),
      draw: (f, s) => V([
        H(s.chars.map((c) => T(c, { size: 20, mono: true, cls: c.codePointAt(0) > 127 || (s.name === 'ascii' && c === 'I') ? 'accT bold' : '' })), { gap: 0 }),
        s.odd.length ? Table([['Letter', 'Code point', 'Name', 'Looks like'], ...s.odd.map((c) => [{ s: c, mono: true }, { s: 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'), mono: true }, NAMES[c.codePointAt(0)], LOOKS[c.codePointAt(0)]])], { colW: [56, 86, 220, 76], size: 12 }) : null,
        Box(['DNS, mail servers and logs see:', { s: s.wire, mono: true, cls: s.odd.length ? 'accT' : '' }], { w: 438, cls: s.odd.length ? 'acc' : '' }),
      ], { gap: 12 }),
      art: {
        title: 'Python: decode the letters and the punycode form',
        lang: 'py',
        body: (s) => `import unicodedata\n\nname = ${pyStr(s.nm)}\nfor ch in name:\n    if ord(ch) > 127:\n        print(f"U+{ord(ch):04X}",\n              unicodedata.name(ch))\n# the form DNS and mail servers use:\nprint(name.encode("idna").decode())\n` + s.odd.map((c) => `# U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} ${NAMES[c.codePointAt(0)]}`).join('\n') + (s.odd.length ? '\n' : '') + `# ${s.wire}`,
        hl: [2],
      },
      note: 'Python\'s built-in idna codec follows the 2003 IDNA rules[^pyidna]; for these names the newer rules give the same result. To hunt for homographs in logs, search sender and link domains for `xn--`.',
    });

    const LINKS = {
      real: ['https://login.alder-county.example/reset', 'The real county sign-in page.'],
      sub: ['https://login.alder-county.example.account-verify.example/reset', 'The county\'s name is only the start of a longer hostname; the domain that controls the page is account-verify.example.'],
      at: ['https://login.alder-county.example@203.0.113.88/reset', 'Everything before the @ is a user name the browser ignores for routing; the browser connects to 203.0.113.88.'],
      puny: ['https://xn--lder-county-xij.example/reset', 'A homograph domain with a Cyrillic а; some mail apps show it as https://аlder-county.example/reset.'],
    };
    const hostOf = (u) => u.replace(/^[a-z]+:\/\//, '').split('/')[0].split('@').pop().split(':')[0].toLowerCase();
    st({
      text: 'The text of a link and its real target are separate: an email can show `https://login.alder-county.example` while the link opens a different host, so the hostname to read is the one in the link\'s target, from the right[^fbibec][^fbiqr].',
      title: 'Link text "https://login.alder-county.example" with four possible targets (example)',
      state: { link: 'sub' },
      controls: [{ k: 'link', type: 'choice', label: 'Real target', options: [['real', 'Real page'], ['sub', 'Long hostname'], ['at', 'User-name trick'], ['puny', 'Punycode']] }],
      calc: (s) => {
        const href = LINKS[s.link][0], host = hostOf(href), isIp = /^[\d.]+$/.test(host);
        return { href, host, owner: isIp ? 'an IP address, not a domain' : host.split('.').slice(-2).join('.'), ok: s.link === 'real' };
      },
      cap: (s) => `${LINKS[s.link][1]} ${s.ok ? '' : 'Pressing and holding a link on a phone, or hovering on a computer, shows the real target before you open it.'}`,
      draw: (f, s) => Doc('From: IT Service Desk', [
        'Your password expires today. Reset it here:',
        { s: 'https://login.alder-county.example', b: true },
        '',
        { s: 'Real target (href):', dim: true },
        { s: s.href, mono: true, cls: s.ok ? 'blu' : 'acc' },
        { s: 'Host the browser contacts: ' + s.host, mono: true },
        { s: 'Controlled by: ' + s.owner, b: true, cls: s.ok ? 'blu' : 'acc' },
      ], { width: 470, icon: 'email', size: 11.5 }),
      art: {
        title: 'Python: find the host a link really opens',
        lang: 'py',
        body: (s) => `from urllib.parse import urlsplit\n\nhref = ${pyStr(s.href)}\nhost = urlsplit(href).hostname\nprint(host)\nif host.replace(".", "").isdigit():\n    print("an IP address, not a domain")\nelse:\n    # for these names, the last two labels\n    # show who controls the site\n    print(".".join(host.split(".")[-2:]))\n# ${s.host}\n# ${s.owner}`,
        hl: [2],
      },
      note: 'Taking the last two labels works for names like these; under shared suffixes such as co.uk, the controlling domain is the last three labels.',
    });

    const QR_PAY = 'https://alder-pay-parking.example/m/1142';
    st({
      text: 'In [[quishing|QR phishing]], the link is inside a QR code, in an email or on a sticker placed over a real one, so the victim cannot read the address until the phone has scanned it[^fbiqr][^nycdot].',
      title: 'A QR sticker on a parking pay sign (example)',
      frames: [
        { cap: 'A sticker with a new QR code covers the code on a parking pay sign. The FBI warned in 2022 that criminals replace real QR codes with malicious ones[^fbiqr].' },
        { cap: 'The phone\'s camera decodes the code into text: a web address on a domain the county does not own.' },
        { cap: 'The page asks for a card number. New York City\'s transportation department warned in June 2025 that at least one QR sticker placed on a parking meter led to a page asking for credit card information[^nycdot].' },
        { cap: 'The defense is to pay only through the official app or the meter, check the address after scanning, and report stickers[^nycdot][^fbiqr].' },
      ],
      draw: (f) => H([
        Doc('Pay sign, Oak St lot', ['PAY BY PHONE', { s: f === 3 ? 'Report: sticker removed' : '[QR sticker covers the code]', b: true, cls: f === 3 ? 'blu' : 'acc' }, 'Zone 1142'], { width: 180, icon: 'flag' }),
        Arrow({ len: 34, cls: f >= 1 && f <= 2 ? 'acc' : '' }),
        Doc('Phone', f === 0 ? ['Camera: scanning…'] : f === 1 ? ['Open link?', { s: 'alder-pay-parking.example', mono: true, cls: 'acc' }] : f === 2 ? ['Pay for parking', { s: 'Card number: ____', b: true, cls: 'acc' }, 'Expiry, CVV, ZIP code'] : ['Pay only in the official app or at the meter', { s: 'county app', b: true, cls: 'blu' }], { width: 220, icon: 'phone' }),
      ], { gap: 8, align: 'top' }),
      art: { title: 'Python: read the host inside a decoded QR payload', lang: 'py', body: `from urllib.parse import urlsplit\n\n# the text inside the sticker's QR code (example)\npayload = "${QR_PAY}"\nprint(urlsplit(payload).hostname)\n# alder-pay-parking.example\n# not a domain the county owns, so do not pay there` },
      note: 'A QR code in an email is an image, so a filter that checks only the links in the text does not see its address unless it decodes the image; the victim then opens it on a phone, away from the work computer\'s protections.',
    });
    q({
      q: 'A message says "Reset your password" and its link text reads https://login.alder-county.example, but the link target is https://login.alder-county.example.account-verify.example/reset. Who controls the page that opens?',
      choices: ['Alder County, because the hostname starts with login.alder-county.example', 'Whoever registered account-verify.example', 'Nobody: the link will not open'],
      a: 1,
      why: 'Hostnames are read from the right: login.alder-county.example.account-verify.example is a subdomain of account-verify.example, and its owner can create any subdomain it likes.',
      hints: ['The left part of a hostname is chosen freely by whoever owns the right part.', '', 'The link is valid; it leads to a different site.'],
    });

    // ================================================================ 4
    ch('Payment fraud: vendor changes and deepfakes');
    const BEC_LANES = [['Attacker', null, 'attacker'], ['Vendor mailbox', null, 'email'], ['County AP', null, 'building']];
    const BEC = [
      { a: 0, b: 1, label: 'signs in' },
      { a: 1, b: 1, self: 'rule: hide county mail' },
      { a: 1, b: 2, label: '"new bank account"' },
      { a: 2, b: 1, label: '"please confirm"', ret: true },
      { a: 1, b: 2, label: '"confirmed"' },
      { a: 2, b: 2, self: 'pays invoice', left: true },
      { a: 0, b: 0, self: 'moves the money' },
    ];
    const BEC_UPTO = [0, 1, 2, 4, 5, 6];
    st({
      text: 'In vendor-payment [[bec|BEC]], the attacker takes over the vendor\'s real mailbox, hides the customer\'s replies with an inbox rule and asks, inside a real invoice thread, for payments to go to a new account[^aitm].',
      title: 'Vendor email compromise against Alder County (example)',
      frames: [
        { cap: 'The attacker signs in to the vendor\'s mailbox, for example with a session cookie stolen by an adversary-in-the-middle phishing page[^aitm].', hl: [] },
        { cap: 'An inbox rule moves every message from the county\'s domain to Archive and marks it read, so the vendor\'s staff never see the county\'s replies[^aitm].', hl: [] },
        { cap: 'From the vendor\'s real mailbox, the attacker replies in an existing invoice thread with new bank details; SPF, DKIM and DMARC all pass.', hl: [] },
        { cap: 'The county asks for confirmation by email; the rule hides the question from the vendor, and the attacker answers it.', hl: [] },
        { cap: 'Accounts payable changes the bank account in the [[vendormaster|vendor master file]] and pays the next invoice to it.', hl: [] },
        { cap: 'The attacker moves the money onward. The real vendor asks later why it has not been paid.', hl: [] },
      ],
      draw: (f) => Seq(BEC_LANES, BEC.slice(0, BEC_UPTO[f] + 1), BEC_UPTO[f]),
      art: { title: 'KQL: inbox rules made in Outlook on the web, in your own tenant', lang: 'kql', body: 'OfficeActivity\n| where TimeGenerated > ago(7d)\n| where Operation in ("New-InboxRule",\n                      "Set-InboxRule")\n| where Parameters has "MoveToFolder"\n    or Parameters has "DeleteMessage"\n| project TimeGenerated, UserId, ClientIP,\n          Parameters' },
      note: 'Microsoft described this rule in a 2022 case: "For every incoming email where sender address contains [domain name of the fraud target]", move the mail to "Archive" and mark it as read[^aitm]. The rule lives in the vendor\'s mailbox, so the county cannot see it; the query finds such rules if one of the county\'s own mailboxes is taken over (columns from Microsoft\'s OfficeActivity reference)[^officeact]. Rules made in the Outlook desktop app are logged as a different operation, UpdateInboxRules[^auditact].',
    });

    const CHAN = {
      reply: ['Reply to the email', (look) => (look ? 'the attacker, who owns the lookalike domain' : 'the attacker, because the inbox rule hides the reply from the vendor'), false],
      phone: ['Call the number in the email', () => 'the attacker, who put a phone number they answer in the signature', false],
      file: ['Call the number already in the vendor master file', () => 'the real vendor, who says it did not change banks', true],
    };
    st({
      text: 'The FBI\'s advice for bank-change requests is to "use secondary channels and/or two-factor authentication to verify requests for changes in account information"; in practice, a [[callback]] to a number already on file reaches the real vendor[^fbibec].',
      title: 'A bank-change request arrives: who answers the check?',
      state: { ch: 'reply', look: false },
      controls: [
        { k: 'ch', type: 'choice', label: 'Accounts payable checks by', options: Object.entries(CHAN).map(([k, [lab]]) => [k, lab]) },
        { k: 'look', type: 'toggle', label: 'Request came from a lookalike domain (not the vendor\'s mailbox)' },
      ],
      calc: (s) => { const [lab, who, ok] = CHAN[s.ch]; return { lab, who: who(s.look), ok }; },
      cap: (s) => `**${s.lab}** reaches ${s.who}. ${s.ok ? 'The fraud stops before any payment.' : 'The attacker confirms the change, and the next payment goes to the attacker.'}`,
      draw: (f, s) => H([
        Node('building', 'County AP', { sub: 'checks request' }),
        Arrow({ len: 110, label: s.ch === 'reply' ? 'email reply' : 'phone call', cls: s.ok ? 'blu' : 'acc' }),
        Node(s.ok ? 'building' : 'attacker', s.ok ? 'Real vendor' : 'Attacker', { sub: s.ok ? 'number on file' : s.ch === 'reply' ? 'reads the reply' : 'answers the phone', cls: s.ok ? 'blu' : 'acc' }),
      ], { gap: 10 }),
      art: { title: 'Bank-change procedure (example policy)', lang: 'text', body: '1. Never use contact details from the request itself.\n2. Call the vendor at the number already in the vendor master file, and record who confirmed and when.\n3. A second employee approves the change in the system.\n4. Send a notice of the change to the vendor\'s address on file, not to the requester.', hl: [1] },
      note: 'Other FBI advice: verify the sender\'s full email address, especially on a phone, and watch for misspelled domains[^fbibec].',
    });

    st({
      text: 'Once a fraudulent payment has gone out, the FBI says "time is of the essence": ask your bank immediately for a [[recall|recall of the funds]], and report to [[ic3|IC3]] whatever the amount, since IC3 may help banks and police freeze the money[^fbibec].',
      title: 'The first hours after a fraudulent payment is found',
      draw: () => Stages([
        { s: 'Call your bank', sub: 'request a recall of the funds' },
        { s: 'Report to ic3.gov', sub: 'any amount' },
        { s: 'Check the mailbox', sub: 'rules, sign-ins, sent items' },
        { s: 'Fix the vendor record', sub: 'restore the real account' },
      ], { bw: 104, gap: 14, cls: (i) => (i < 2 ? 'acc' : '') }),
      cap: 'The first two steps come from the FBI\'s advice[^fbibec]; the last two are this lesson\'s suggestions for finding how the attacker got in and stopping the next payment.',
      art: { title: 'FBI advice to BEC victims (I-091124-PSA), quoted', lang: 'text', body: '"Immediately contact your financial institution and request a recall of the funds"\n\n"Regardless of the amount lost, file a complaint with www.ic3.gov as soon as possible."' },
    });

    const DF = [
      { t: '2024', s: 'Arup, Hong Kong: deepfaked video call', d: 'An Arup employee in Hong Kong joined a video call with what appeared to be the company\'s chief financial officer and other staff, all deepfaked, and sent HK$200 million (about $25.6 million) in 15 transactions[^arup].' },
      { t: 'May 2025', s: 'FBI: AI voice messages pose as senior officials', d: 'The FBI warned that since April 2025 attackers had sent text and AI-generated voice messages impersonating senior US officials, to build trust before asking for access to accounts[^fbivoice1].' },
      { t: 'Dec 2025', s: 'FBI update adds state government officials', d: 'The FBI\'s update said attackers had impersonated senior state government, White House and Cabinet officials, and advised: "independently identify a phone number for the person and call to verify their authenticity"[^fbivoice].' },
      { t: '2025', s: 'IC3: $893 million lost in AI-related complaints', d: 'IC3 recorded 22,364 complaints that involved AI in 2025, with $893 million in losses; BEC complaints that involved AI accounted for $30.3 million[^ic3].' },
      { t: 'Feb 2026', s: 'Fideuram: a WhatsApp message and a cloned voice', d: 'Fideuram\'s then-chairman received what appeared to be a WhatsApp message from Intesa Sanpaolo\'s CEO, then a call in which a cloned voice imitated a law-firm partner; Reuters\' sources said €95 million ($108 million) went abroad, mainly to China and Hong Kong, and more than half was later recovered[^fideuram].' },
    ];
    st({
      text: 'AI-cloned voices and [[deepfake|deepfaked]] video calls let attackers pose as executives and officials, so a familiar voice or face on a call is no longer proof of identity; click a case[^arup][^fideuram][^fbivoice].',
      state: { ev: 4 },
      cap: (s) => DF[s.ev].d,
      draw: (f, s) => Timeline(DF.map((e, i) => ({ t: e.t, s: e.s, set: ['ev', i] })), { on: s.ev, width: 440 }),
      art: { title: 'Checks that do not depend on the voice (example procedure)', lang: 'text', body: 'Request on a call: "Wire €2.4 million today. Confidential."\n\n1. Hang up and call back on a number you already had.\n2. Ask for the code word agreed in advance.\n3. A second person approves payments over a set limit.\n4. Do not move to a new app or number because the caller asks you to.' },
      note: 'The FBI first warned of AI voice messages impersonating senior officials in May 2025[^fbivoice1]; its December 2025 alert also advises agreeing a secret word or phrase with family members to verify their identities[^fbivoice].',
    });
    q({
      q: 'An email from the vendor\'s real address, passing SPF, DKIM and DMARC, asks Alder County to send future payments to a new bank account. The email gives a new phone number "for questions". What check works?',
      choices: ['Reply to the email asking the vendor to confirm', 'Call the new phone number in the email', 'Call the vendor on the number already in the vendor master file'],
      a: 2,
      why: 'If the vendor\'s mailbox is taken over, the attacker reads replies and answers the number they supplied. Only contact details the county had before the request reach the real vendor[^fbibec].',
      hints: ['An attacker in the mailbox reads and answers the reply.', 'The attacker chose that number.', ''],
    });

    // ================================================================ 5
    ch('Benefits fraud against unemployment systems');
    st({
      text: 'Fraud against [[ui|unemployment insurance]] is counted in tens of billions: GAO estimated that $100 billion to $135 billion of pandemic benefits, 11% to 15% of the total, went to fraudsters[^gao].',
      title: 'Estimates of unemployment insurance fraud',
      draw: () => Bars([
        { label: 'GAO, US, 2020 to 2023', v: 135, text: '$100–135 billion', cls: 'acc' },
        { label: 'California, Jan 2021', v: 29, text: '$11–29 billion' },
        { label: 'OIG, 4 checks, 2020', v: 5.4, text: '$5.4 billion' },
      ], { max: 135, width: 150 }),
      cap: 'GAO\'s range covers April 2020 to May 2023. In January 2021 California reported that at least 10% ($11 billion) of its pandemic benefits had gone to fraud, possibly up to 27% ($29 billion)[^oig21]. The bars show each range\'s upper end.',
      art: { title: 'What GAO\'s range means', lang: 'py', body: '# GAO: $100-135 billion of fraud, April 2020\n# to May 2023, which is 11% to 15% of all\n# benefits paid\nlow, high = 100e9, 135e9\n\n# total paid that those shares imply, in billions\nprint(round(low / 0.11 / 1e9),\n      round(high / 0.15 / 1e9))\n# 909 900' },
      note: 'The DOL Inspector General found $5.4 billion in potentially fraudulent payments using just four data checks over eight months of 2020[^oig21].',
    });

    const UI26 = [
      { t: 'Dec 2', s: 'New Jersey takes benefit systems offline', d: 'New Jersey\'s labor department took its unemployment, disability, family leave and workers\' compensation systems offline after the state\'s homeland security office detected unusual activity on its single sign-on servers[^nj].' },
      { t: 'Dec 9', s: 'Official tells AP: at least 17 states hit', d: 'A government official told AP that attacks had hit the unemployment systems of at least 17 states over the previous six days and that at least seven had taken their portals offline. The official also described spikes in claims from deceased people and an unusual number of changes to claimants\' email and banking information[^cbsui][^statescoop].' },
      { t: 'Dec 10', s: 'New Jersey: 112 people\'s data compromised', d: 'New Jersey said the personal information of 112 people was compromised, no bank information was exposed, and more than a dozen state labor departments had been targeted[^nj].' },
      { t: 'Dec 11', s: 'Maryland declares a state of emergency', d: 'Maryland\'s governor declared a state of emergency, citing "AI-driven cybersecurity incidents"; the state\'s unemployment portal, BEACON, had been offline since at least December 9[^record][^cbsui].' },
      { t: 'Dec 12', s: 'Social Security suspends links to state systems', d: 'The Social Security Administration said it was "temporarily suspending connections with state unemployment insurance systems" and was working to restore connections to state systems that were not affected or had been confirmed secure[^record].' },
    ];
    st({
      text: 'In early December 2026, an official told AP that attacks had hit the unemployment systems of at least 17 states in six days, and that claimants\' email and bank details were being changed; click an event[^cbsui][^statescoop][^record].',
      state: { ev: 1 },
      cap: (s) => UI26[s.ev].d,
      draw: (f, s) => Timeline(UI26.map((e, i) => ({ t: e.t, s: e.s, set: ['ev', i] })), { on: s.ev, width: 440 }),
      art: { title: 'Fraud signals an official described to AP', lang: 'text', body: '- an unusual number of changes to claimants\' email and banking information\n- spikes in claims from deceased people' },
      note: 'Press reports called the attacks AI-driven; the official\'s account quoted here describes the fraud signals, not the tools[^cbsui][^record]. New Jersey\'s statements are the source for its events[^nj].',
    });

    const ATO_LANES = [['Attacker', null, 'attacker'], ['Claim portal', null, 'gov'], ['Claimant', null, 'user']];
    const ATO = [
      { a: 0, b: 1, label: 'signs in' },
      { a: 0, b: 1, label: 'changes email' },
      { a: 1, b: 0, label: '"email changed" notice', ret: true },
      { a: 0, b: 1, label: 'changes bank account' },
      { a: 1, b: 1, self: 'pays $450 to new account' },
      { a: 2, b: 1, label: '"where is my payment?"' },
    ];
    const ATO_LOG = [
      '2026-12-07T03:12:44Z login  claimant=C-418829 ip=203.0.113.61 mfa=none ok',
      '2026-12-07T03:13:10Z update claimant=C-418829 field=email new=pay7731@mail.example',
      '2026-12-07T03:14:02Z update claimant=C-418829 field=bank old=****4410 new=****0917',
      '2026-12-08T09:00:00Z payment claimant=C-418829 amount=450.00 acct=****0917',
    ];
    st({
      text: 'In an [[ato|account takeover]] of a benefits claim, the attacker signs in as the claimant and changes the email address and the bank account, so warnings and the next payment both go to the attacker. One official described such changes in December 2026[^cbsui]; the log below is an example.',
      title: 'Takeover of a claimant\'s account (example)',
      frames: [
        { cap: 'The attacker signs in with the claimant\'s password, reused from another breached site; the portal does not ask for a second factor.', hl: [0] },
        { cap: 'The attacker changes the account\'s email address to one they control.', hl: [1] },
        { cap: 'The portal sends its "your email changed" notice to the new address, so the claimant never sees it.', hl: [1] },
        { cap: 'One minute later, the attacker replaces the bank account for direct deposit.', hl: [2] },
        { cap: 'The next weekly payment goes to the attacker\'s account.', hl: [3] },
        { cap: 'The claimant notices only when the payment does not arrive. A rule on the first three log lines would have caught it before the payment.', hl: [1, 2] },
      ],
      draw: (f) => Seq(ATO_LANES, ATO.slice(0, f + 1), f),
      art: { title: 'Portal audit log (example)', lang: 'log', wrap: true, body: ATO_LOG.join('\n') },
      note: 'A rule that holds a payment when the email and the bank account change within a day from a new IP address, and sends the confirmation to the old email address, stops this sequence. The rule, the log and the amount are examples.',
    });

    const BY_SIZE = [[1, 9300, 180], [2, 640, 40], [3, 96, 60], [4, 24, 80], [5, 10, 100], [8, 0, 160], [15, 0, 300], [40, 0, 400]];
    const FRAUD_TOT = BY_SIZE.reduce((a, r) => a + r[2], 0), LEGIT_TOT = BY_SIZE.reduce((a, r) => a + r[1], 0);
    st({
      text: 'Fraud rings send many claims to a few [[mule|mule accounts]], so a rule that holds claims paid into a bank account shared by at least {thr} claimants catches {caughtPct}% of the fraudulent claims and blocks {blocked} legitimate claimants (made-up data).',
      title: 'Claims grouped by how many claimants share the bank account (made-up data)',
      state: { thr: 4 },
      controls: [{ k: 'thr', type: 'range', min: 2, max: 20, step: 1, label: 'Hold when claimants per account reach', fmt: (v) => String(v) }],
      calc: (s) => {
        const caught = BY_SIZE.filter((r) => r[0] >= s.thr).reduce((a, r) => a + r[2], 0), blocked = BY_SIZE.filter((r) => r[0] >= s.thr).reduce((a, r) => a + r[1], 0);
        return { caught, blocked, caughtPct: Math.round((100 * caught) / FRAUD_TOT), missed: FRAUD_TOT - caught };
      },
      cap: (s) => `Held: ${s.caught} of ${FRAUD_TOT} fraudulent claims and ${s.blocked} of ${LEGIT_TOT.toLocaleString('en-US')} legitimate ones. ${s.blocked > 0 ? 'The legitimate ones are mostly spouses and family members sharing an account, who must now prove who they are.' : 'No legitimate claims are held, but every ring smaller than this slips through.'} The 180 fraudulent claims paid one per account are never caught by this rule.`,
      draw: (f, s) => Table([
        ['Claimants per account', 'Legitimate claims', 'Fraudulent claims', 'Held?'],
        ...BY_SIZE.map(([k, l, fr]) => [{ s: String(k), mono: true }, { s: String(l), mono: true }, { s: String(fr), mono: true }, { s: k >= s.thr ? 'held' : 'paid', cls: k >= s.thr ? (l > 0 ? 'acc' : 'blu') : 'off' }]),
      ], { colW: [130, 116, 116, 80], size: 12.5 }),
      art: {
        title: 'Python: count claimants per account, then apply the rule',
        lang: 'py',
        body: (s) => `from collections import Counter\n\n# (claim, bank account) pairs, then\n# claimants per account\nclaims = [("C-1", "acct-17"), ("C-2", "acct-17"),\n          ("C-3", "acct-88")]\nprint(Counter(acct for _, acct in claims))\n# Counter({'acct-17': 2, 'acct-88': 1})\n\n# made-up data; claimants per account:\n#   (legitimate claims, fraudulent claims)\nBY_SIZE = {${[[0, 2], [2, 5], [5, 8]].map(([a, b]) => BY_SIZE.slice(a, b).map(([k, l, fr]) => `${k}: (${l}, ${fr})`).join(', ')).join(',\n           ')}}\nthreshold = ${s.thr}\nheld = [(l, f) for k, (l, f) in BY_SIZE.items()\n        if k >= threshold]\nprint(sum(f for _, f in held),\n      sum(l for l, _ in held))\n# ${s.caught} ${s.blocked}`,
        hl: [14],
      },
      note: 'The DOL Inspector General flagged one Social Security number used to file in 40 states[^oig21]; counting per account, per SSN, per device or per email address are versions of the same rule.',
    });

    const SIG = [
      ['Same SSN in several states', '$3.5 billion; 226,829 SSNs; one SSN filed in 40 states', 'SELECT c.claim_id, c.ssn, c.filed_on\nFROM claims c JOIN claims_other_states o ON o.ssn = c.ssn;', 'Claims filed with one Social Security number in two or more states drew $3.5 billion; one number was used in 40 states and collected $222,532 from 29[^oig21].'],
      ['SSN of a dead person', '$58.7 million; over 91,000 SSNs', 'SELECT c.claim_id, c.ssn, c.filed_on\nFROM claims c JOIN death_records d ON d.ssn = c.ssn\nWHERE c.filed_on > d.date_of_death;', 'Claims filed after the date of death of the SSN\'s owner drew $58.7 million; in all, over 91,000 deceased people\'s Social Security numbers were used to file claims[^oig21].'],
      ['SSN of a federal prisoner', '$98 million; 13,446 prisoners', 'SELECT c.claim_id, c.ssn, c.filed_on\nFROM claims c JOIN federal_inmates p ON p.ssn = c.ssn;', 'The SSNs of 13,446 potentially ineligible federal prisoners were used for claims that paid more than $98 million[^oig21].'],
      ['Anonymous email providers', '$2.03 billion; 276,194 addresses', 'SELECT c.claim_id, c.ssn, c.filed_on\nFROM claims c WHERE c.email_domain IN\n  (SELECT domain FROM anonymous_mail);', '276,194 suspicious email addresses, from services that hide the user\'s identity, were used to file for $2.03 billion[^oig21].'],
      ['Email, then bank, changed', 'December 2026 wave', 'SELECT e.claimant, e.at AS email_changed,\n       b.at AS bank_changed\nFROM changes e JOIN changes b ON b.claimant = e.claimant\nWHERE e.field = \'email\' AND b.field = \'bank\'\n  AND b.at BETWEEN e.at AND datetime(e.at, \'+1 day\');', 'In December 2026 a government official told AP of an unusual number of changes to claimants\' email and banking information[^cbsui].'],
    ];
    st({
      text: 'The DOL Inspector General found $5.4 billion of potentially fraudulent 2020 payments by matching claims against other data, such as the same Social Security number in several states or the number of someone who has died; click a signal[^oig21].',
      title: 'Fraud signals in unemployment claims',
      state: { sig: 1 },
      cap: (s) => SIG[s.sig][3],
      draw: (f, s) => Table([['Signal (click)', 'What the OIG found, Mar–Oct 2020'], ...SIG.map(([lab, num], i) => [{ s: lab, set: ['sig', i], cls: i === s.sig ? 'acc' : '', b: i === s.sig }, { s: num, set: ['sig', i] }])], { colW: [190, 262], size: 12.5 }),
      art: { title: 'SQLite: the matching query (example tables)', lang: 'sql', body: (s) => SIG[s.sig][2] },
      note: 'The OIG figures cover March to October 2020; the last row comes from December 2026 press reports, not the OIG[^oig21][^cbsui].',
    });
    q({
      q: 'Your threshold rule (hold claims when 4 or more claimants share a bank account) can never catch the 180 fraudulent claims that are each paid to their own account; they come from takeovers of real claimants\' accounts. Which added signal is most likely to catch them?',
      choices: ['Lower the threshold to 2 claimants per account', 'Hold payments when a claim\'s email and bank account changed within a day, from a new IP address', 'Raise the threshold to 10 so fewer families are blocked'],
      a: 1,
      why: 'Claims paid one per account never share an account, so no per-account threshold catches them; a takeover still leaves its trace in the change log.',
      hints: ['A threshold of 2 still needs two claimants on one account, and blocks more families.', '', 'A higher threshold catches less, not more.'],
    });

    // ================================================================ 6
    ch('Under the hood: SPF limits, the DMARC tree walk and forged Received lines', { detail: true });
    st({
      text: 'An [[spf]] check may follow at most 10 terms that need DNS lookups (include, a, mx, ptr, exists, redirect); a check that needs more ends in `permerror`, so SPF can no longer help the message pass DMARC[^rfc7208].',
      title: 'Lookups for alder-county.example\'s SPF record (example)',
      state: { n: 6, nested: false },
      controls: [
        { k: 'n', type: 'range', min: 1, max: 12, step: 1, label: 'Mail services listed with include:', fmt: (v) => String(v) },
        { k: 'nested', type: 'toggle', label: 'Each service\'s record includes one more record' },
      ],
      calc: (s) => { const total = 1 + s.n * (s.nested ? 2 : 1); return { total, res: total > 10 ? 'permerror' : 'within the limit of 10' }; },
      cap: (s) => `The full record needs ${s.total} lookups: one for mx and ${s.nested ? 'two' : 'one'} for ${s.n === 1 ? 'the one service' : 'each of the ' + s.n + ' services'}. ${s.total > 10 ? 'That is over 10, so any check that has to go past the tenth lookup, including every check of an address the record does not list, ends in permerror.' : 'That is within the limit.'} Terms such as ip4, ip6 and all do not need a lookup.`,
      draw: (f, s) => Scale({ min: 0, max: 26, width: 440, bands: [{ from: 0, to: 10, label: 'allowed', cls: 'blu' }, { from: 10, to: 26, label: 'permerror', cls: 'acc' }], marks: [{ v: s.total, label: s.total + ' lookups', cls: s.total > 10 ? 'acc' : 'blu' }], ticks: [0, 5, 10, 15, 20, 25] }),
      art: {
        title: 'Python: count the DNS-lookup terms',
        lang: 'py',
        body: (s) => `n, nested = ${s.n}, ${s.nested ? 'True' : 'False'}\nincludes = " ".join(f"include:s{i}.example"\n                    for i in range(1, n + 1))\nSPF = {"alder-county.example":\n       "v=spf1 mx " + includes + " -all"}\nfor i in range(1, n + 1):\n    inner = (f"include:t{i}.example" if nested\n             else "ip4:192.0.2.0/24")\n    SPF[f"s{i}.example"] = f"v=spf1 {inner} -all"\n    SPF[f"t{i}.example"] = (\n        "v=spf1 ip4:198.51.100.0/24 -all")\n\n# terms that cost a DNS lookup\nLOOKUP = ("include", "a", "mx", "ptr", "exists",\n          "redirect")\n\ndef lookups(domain):\n    count = 0\n    for term in SPF[domain].split()[1:]:\n        mech = term.lstrip("+-~?")\n        name = mech.split(":")[0].split("=")[0]\n        if name in LOOKUP:\n            count += 1\n        if mech.startswith("include:"):\n            count += lookups(mech[8:])\n    return count\n\ntotal = lookups("alder-county.example")\nprint(total, "permerror" if total > 10\n      else "within the limit of 10")\n# ${s.total} ${s.res}`,
        hl: [0],
      },
      note: 'A receiver evaluating an address the record does not list has to follow every include, so it reaches the full count[^rfc7208].',
    });

    const WALK = ['pay.billing.mail.alder-county.example', 'billing.mail.alder-county.example', 'mail.alder-county.example', 'alder-county.example', 'example'];
    st({
      text: 'RFC 9989 finds a domain\'s DMARC record and [[orgdomain|organizational domain]] by a DNS tree walk: it queries `_dmarc.` plus the domain, then removes one label at a time, with at most 8 queries however long the name is[^rfc9989].',
      title: 'Tree walk for mail From: pay.billing.mail.alder-county.example',
      frames: [
        { cap: 'The Author Domain itself: no DMARC record.', hl: [] },
        { cap: 'One label shorter: no record.', hl: [] },
        { cap: 'Still no record.', hl: [] },
        { cap: '_dmarc.alder-county.example has a record: v=DMARC1; p=reject; sp=quarantine.', hl: [] },
        { cap: 'The walk goes on to the top label; _dmarc.example has no record.', hl: [] },
        { cap: 'The record with the fewest labels wins, so alder-county.example is the organizational domain, and its sp=quarantine applies to this existing subdomain[^rfc9989].', hl: [] },
      ],
      draw: (f) => V(WALK.map((d, i) => {
        const seen = i <= Math.min(f, 4), hit = i === 3;
        return H([T('_dmarc.' + d, { size: 12, mono: true, cls: seen ? (hit ? 'accT bold' : '') : 'dim' }), Pill(!seen ? 'not yet' : hit ? 'p=reject; sp=quarantine' : 'no record', { cls: !seen ? 'off' : hit ? (f === 5 ? 'acc pop' : 'acc') : 'ghost', size: 11 })], { gap: 10 });
      }), { gap: 8, align: 'left' }),
      art: { title: 'Python: the names a tree walk queries', lang: 'py', body: '# RFC 9989 section 4.10, ignoring psd tags\ndef tree_walk(domain):\n    labels = domain.split(".")\n    names = [domain]\n    if len(labels) >= 8:\n        labels = labels[-7:]   # jump to the last 7\n    else:\n        labels = labels[1:]    # drop the leftmost\n    while labels:\n        names.append(".".join(labels))\n        labels = labels[1:]\n    return ["_dmarc." + n for n in names]\n\nshort = "pay.billing.mail.alder-county.example"\ndeep = "a.b.c.d.e.f.g.h.i.j.mail.example.com"\nprint(len(tree_walk(short)))   # 5\nprint(len(tree_walk(deep)))    # 8\nprint(tree_walk(deep)[1])\n# _dmarc.g.h.i.j.mail.example.com' },
      note: 'RFC 7489 used a public suffix list for this; RFC 9989 replaced the list with the tree walk, and a record with psd=n or psd=y ends the walk early[^rfc9989].',
    });

    const FORGED = 'Received: from mail.oaklinepaving.example\n  ([192.0.2.10]) by relay.oaklinepaving.example;\n  Tue, 15 Dec 2026 16:40:58 -0800';
    st({
      text: 'Only the Received lines that your own servers added are facts; every line below them was written by servers you do not control, and an attacker can put fake ones there to make a message look as if it came from the real vendor[^rfc5321].',
      title: 'Which Received lines can the county trust?',
      state: { fake: true },
      controls: [{ k: 'fake', type: 'toggle', label: 'The attacker adds a fake Received line before sending' }],
      cap: (s) => (s.fake ? 'The bottom line names the real vendor\'s server, but the attacker typed it into the message before sending. The top line, written by the county\'s MX, still shows the true source: 203.0.113.88.' : 'Without the fake line the chain looks shorter, but the trust rule is the same: start from the top line your own server wrote.'),
      draw: (f, s) => V([
        Box(['Received: by mx1.alder-county.example', { s: 'from 203.0.113.88', mono: true, size: 12 }], { w: 400, cls: 'blu', sub: 'written by the county: a fact' }),
        Box(['Received: by mail.oakline-paving.example', { s: 'from 198.51.100.203', mono: true, size: 12 }], { w: 400, cls: 'ghost', sub: 'written by the sender\'s server: a claim' }),
        s.fake ? Box(['Received: by relay.oaklinepaving.example', { s: 'from 192.0.2.10', mono: true, size: 12 }], { w: 400, cls: 'acc pop', sub: 'typed by the attacker: false' }) : null,
      ], { gap: 8 }),
      art: { title: 'The Received lines, top to bottom', lang: 'email', body: (s) => HDR.slice(7, 17).join('\n') + (s.fake ? '\n' + FORGED : ''), hl: (s) => (s.fake ? [10, 11, 12] : [0, 1, 2, 3, 4]) },
      note: 'If mail passes through a gateway before the MX, the trusted part starts at the line the gateway added.',
    });
    q({
      q: 'Interview question: a county clerk asks how an email can show "From: payroll@alder-county.example" and still be fake. Explain, and say what a DMARC policy of p=reject changes.',
      a: 'The From line is text the sender writes; SMTP does not check it. SPF checks the envelope sender (and sometimes the EHLO name), never the From line, and DKIM checks the signing domain, either of which the attacker can set to its own domain. DMARC ties them together: it passes only if SPF or DKIM passes for a domain aligned with alder-county.example. With p=reject published, receivers that follow DMARC refuse or quarantine mail that fails (RFC 9989 tells them to weigh other evidence and not to reject on the policy alone), so a forged alder-county.example From line usually never reaches an inbox. RFC 9989 also warns that under p=reject a domain\'s own mail to mailing lists may be rejected, so a county should get there through p=none and p=quarantine. It does not stop lookalike domains or mail sent from a real county mailbox that was taken over.',
    });
    q({
      q: 'Interview question: design a detection for unemployment-claim account takeover from portal audit logs. What would make it noisy, and how would you reduce that?',
      a: 'Alert, or hold the payment, when a claim\'s email and bank account both change within a short window (for example 24 hours), especially from an IP address or device the claimant has not used before, and when many claims change to the same new bank account or email domain. Noise comes from real claimants who change banks or email, people sharing a household device, and carrier-grade NAT addresses. Reduce it by confirming through the old email or phone on file rather than blocking outright, by weighting signals (new device, foreign or hosting IP, anonymous email provider) instead of firing on one, and by measuring how many held payments turn out legitimate.',
    });
  },
});
