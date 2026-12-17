// Identity attacks: how attackers get and use passwords, MFA and session tokens, and how defenders stop and spot them.
LESSON({
  id: 'identity',
  track: 'threats',
  title: 'Identity attacks: passwords, MFA and tokens',
  minutes: 35,
  card: 'How attackers sign in with real accounts: stolen passwords, MFA bypasses, stolen session tokens, and the defenses that hold.',
  summary: 'Where attackers get passwords, how each kind of MFA is bypassed, why passkeys resist phishing, what to revoke after a takeover, and which sign-in log fields show it.',
  keyPoints: [
    'Stolen or guessed [[creds|credentials]] appear at some point in 39% of breaches, more than any other technique, and 82% of CrowdStrike\'s 2025 detections did not involve malware, which fits intruders who sign in and use the system\'s own tools[^dbir][^cs].',
    'After sign-in, every request carries a [[sessioncookie|session token]] instead of the password: an attacker who copies it, through an [[aitm]] phishing proxy or an [[infostealer]], skips both the password and [[mfa]] until the session is revoked[^aitm][^mddr].',
    'Only [[fido2|FIDO2]] security keys, [[passkey|passkeys]] and smart-card certificates resist phishing: the browser tells the authenticator which website is asking, so a lookalike page gets nothing it can use at the real site[^cisapr][^webauthn].',
    'In 2026 attackers got around MFA: posing as the IT help desk, they called employees and steered them to proxy pages or [[devicecode|device code]] sign-ins, registered their own authenticator apps, and used a SonicWall VPN flaw that skipped SAML MFA[^ms0909][^sonic].',
    'If password hashes leak, storage decides the damage: one graphics card tries every 8-character password of printable characters against [[ntlm|NTLM]] hashes in about 5.4 hours, but would need about 7 trillion years for 12 random characters under [[slowhash|bcrypt]] cost 12[^hashcat][^owasp].',
    'To recover a taken-over account, revoke its sessions, remove the methods the attacker registered and revoke app consents, not only reset the password; to catch takeovers, watch for a new MFA method or consent followed by sign-ins from a new network[^revoke][^ms0909][^graphapi].',
  ],
  defs: {
    passkey: ['passkey', 'authentication method', 'A FIDO2 credential: a key pair made for one website, whose private key stays in a phone, a laptop or a password manager and signs each sign-in after a fingerprint, face or PIN. The browser lets it sign only for the website it was made for and that site\'s subdomains, so phishing pages on other domains cannot use it.'],
    fido2: ['FIDO2 / WebAuthn', 'standard', 'The FIDO Alliance and W3C standards for signing in with public-key cryptography instead of a shared secret. WebAuthn is the browser part: a website asks the browser for a signature, and the browser adds the website\'s real origin before the authenticator signs. Security keys and passkeys use it.'],
    rpid: ['RP ID', 'WebAuthn term', 'Relying party identifier: the domain a passkey belongs to, such as alder-county.example. The browser lets a page use a passkey only if the RP ID is the page\'s own domain or a parent of it, and the authenticator stores keys per RP ID.'],
    authdata: ['authenticator data', 'WebAuthn data structure', 'The bytes an authenticator signs at each sign-in, together with the hash of the browser\'s clientDataJSON: the SHA-256 hash of the RP ID (32 bytes), one byte of flags (user present, user verified, backup eligible, backed up) and a 4-byte signature counter; 37 bytes when nothing else is attached.'],
    totp: ['TOTP', 'algorithm', 'Time-based one-time password (RFC 6238): a 6-digit code computed from a secret shared by the app and the server and the current 30-second time window. Authenticator apps show TOTP codes; anyone who sees a code can use it until the window ends.'],
    aitm: ['adversary in the middle', 'attack technique', 'A phishing site that relays every page between the victim and the real login, so the victim completes real MFA while the attacker\'s server keeps the password and the session cookie the real site returns. Toolkits such as Evilginx automate it. Abbreviated AiTM.'],
    infostealer: ['infostealer', 'kind of malware', 'Malware that copies saved passwords, browser session cookies, autofill data and crypto wallets from an infected computer and sends them to the attacker, often within minutes. Lumma Stealer infected more than 394,000 Windows computers in two months of 2025.'],
    sessioncookie: ['session token', 'credential', 'The value a website or identity provider issues after a successful sign-in, usually stored as a browser cookie, that every later request carries instead of the password. Whoever presents it is treated as the signed-in user until it expires or is revoked.'],
    refreshtoken: ['refresh token', 'credential', 'A long-lived token that lets an app get new access tokens without asking the user to sign in again. In Microsoft Entra ID it is typically valid for 90 days; revoking a user\'s sessions invalidates it.'],
    credstuff: ['credential stuffing', 'attack technique', 'Trying email and password pairs leaked from one website against other websites, betting that people reuse passwords. One reused password from an old shopping-site breach can open a county mailbox.'],
    spray: ['password spraying', 'attack technique', 'Trying one or a few common passwords (such as Winter2026!) against many accounts, slowly, so that no single account gets enough failures to lock. In logs it shows as one address failing against many users.'],
    hash: ['password hash', 'cryptography', 'The output of a one-way function computed from a password. A site stores the hash, not the password, and at sign-in hashes what the user typed and compares. Attackers who steal hashes guess passwords offline until a guess hashes to a match.'],
    salt: ['salt', 'cryptography', 'A random value, different for each user, mixed into a password before hashing and stored next to the hash. Two users with the same password get different hashes, so one cracked hash does not reveal the other and precomputed tables do not work.'],
    slowhash: ['slow password hash', 'cryptography', 'A hash function built to be expensive, such as Argon2id, scrypt, bcrypt or PBKDF2 with many rounds. A cost setting makes each guess take thousands of times longer, which barely affects one sign-in but slows offline cracking by the same factor.'],
    ntlm: ['NTLM hash', 'Windows credential', 'The hash Windows stores for each account password (MD4 of the password, with no salt). It is fast to compute, so stolen NTLM hashes crack quickly; attackers can also pass them directly to log in.'],
    simswap: ['SIM swap', 'attack technique', 'Persuading or bribing a mobile carrier to move a victim\'s phone number to a SIM card the attacker holds. From then on, calls and text-message codes for that number reach the attacker.'],
    pushfatigue: ['push fatigue', 'attack technique', 'Sending MFA approval prompts to a user\'s phone again and again, sometimes with a phone call claiming to be IT, until the user taps Approve. Also called push bombing; ATT&CK T1621.'],
    numbermatch: ['number matching', 'MFA setting', 'A push MFA setting where the sign-in screen shows a number and the user must type it into the phone app to approve. A user cannot approve a prompt they did not start just by tapping.'],
    oauthconsent: ['consent phishing', 'attack technique', 'Tricking a user into granting an attacker\'s app permission to their data through a real OAuth consent screen, such as "Read user mail". The app then reads data with its own tokens; no password is stolen.'],
    devicecode: ['device code phishing', 'attack technique', 'Abusing the OAuth device code flow (RFC 8628), meant for TVs and printers: the attacker starts a sign-in, sends the victim the code, and the victim types it into the real Microsoft page and signs in, which hands tokens to the attacker\'s device.'],
    condaccess: ['Conditional Access', 'Microsoft Entra feature', 'Policies that Microsoft Entra ID evaluates at each sign-in to decide what the user must prove, such as "require phishing-resistant MFA for administrators" or "block the device code flow for everyone".'],
    entra: ['Microsoft Entra ID', 'identity provider', 'Microsoft\'s cloud identity service, formerly Azure Active Directory: it signs users in to Microsoft 365 and other apps, enforces MFA and Conditional Access, and records every sign-in in the SigninLogs table.'],
    graphapi: ['Microsoft Graph', 'API', 'The web API for Microsoft 365 data: mail, files, calendars, users. Apps and scripts call it with a token, for example GET /me/messages to read mail, so a stolen token or a consented app can copy data through it.'],
    saml: ['SAML', 'protocol', 'Security Assertion Markup Language: a standard that lets one service (such as a VPN) hand sign-in to an identity provider, which checks the password and MFA and returns a signed statement that the user is who they claim to be.'],
    ldap: ['LDAP, RADIUS and TACACS+', 'protocols', 'Older protocols a VPN or network device uses to check a username and password against a directory or authentication server. On their own they check only the password.'],
    kql: ['KQL', 'query language', 'Kusto Query Language: the query language of Microsoft Sentinel, Defender and Azure Monitor. A query starts with a table name and pipes rows through operators, such as SigninLogs | where ResultType == "50126".'],
    asn: ['ASN', 'network identifier', 'Autonomous system number: the number of the network that owns an IP address, such as a home internet provider or a cloud hosting company. A county employee usually signs in from a few known ASNs.'],
  },
  sources: {
    dbir: { t: '2026 Data Breach Investigations Report', by: 'Verizon', d: '2026-05-19', u: 'https://www.verizon.com/business/resources/T408/reports/2026-dbir-data-breach-investigations-report.pdf' },
    cs: { t: 'CrowdStrike 2026 Global Threat Report: The Evasive Adversary Wields AI', by: 'CrowdStrike', d: '2026-02-24', u: 'https://www.crowdstrike.com/en-us/blog/crowdstrike-2026-global-threat-report-findings/' },
    mddr: { t: 'Microsoft Digital Defense Report 2025', by: 'Microsoft', d: '2025-10-16', u: 'https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/Microsoft-Digital-Defense-Report-2025.pdf' },
    ms0909: { t: 'Passkey-themed social engineering leads to identity and cloud compromise', by: 'Microsoft Security Research', d: '2026-09-09', u: 'https://www.microsoft.com/en-us/security/blog/2026/09/09/passkey-themed-social-engineering-leads-identity-cloud-compromise/' },
    sonic: { t: 'SNWLID-2026-0014: SonicOS SSLVPN vulnerabilities, including CVE-2026-19868 (SAML MFA bypass)', by: 'SonicWall PSIRT', d: '2026-11-06, updated 2026-11-09', u: 'https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0014' },
    kev: { t: 'CISA Adds One Known Exploited Vulnerability to Catalog (CVE-2026-19868)', by: 'CISA', d: '2026-11-06', u: 'https://www.cisa.gov/news-events/alerts/2026/11/06/cisa-adds-one-known-exploited-vulnerability-catalog' },
    kevfeed: { t: 'Known Exploited Vulnerabilities Catalog (JSON feed), entry CVE-2026-19868', by: 'CISA', d: 'accessed 2026-12-17', u: 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json' },
    nj: { t: 'NJDOL statement on cybersecurity incident', by: 'New Jersey Department of Labor and Workforce Development', d: '2026-12-10', u: 'https://www.nj.gov/labor/lwdhome/press/2026/20261210_cybersecurity_incident.shtml' },
    hashcat: { t: 'RTX 5090 hashcat benchmarks (hashcat v6.2.6-851)', by: 'Chick3nman (hashcat developer)', d: '2025-02-10', u: 'https://gist.github.com/Chick3nman/09bac0775e6393468c2925c1e1363d5c' },
    owasp: { t: 'Password Storage Cheat Sheet', by: 'OWASP', d: 'accessed 2026-12-17', u: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
    nist: { t: 'Digital Identity Guidelines: Authentication and Authenticator Management (SP 800-63B-4)', by: 'NIST', d: '2025-07-31', u: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
    cisapr: { t: 'Implementing Phishing-Resistant MFA (fact sheet)', by: 'CISA', d: '2022-10-31', u: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf' },
    cisanm: { t: 'Implementing Number Matching in MFA Applications (fact sheet)', by: 'CISA', d: '2022-10-31', u: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implement-number-matching-in-mfa-applications-508c.pdf' },
    aitm: { t: 'From cookie theft to BEC: Attackers use AiTM phishing sites as entry point to further financial fraud', by: 'Microsoft Threat Intelligence', d: '2022-07-12', u: 'https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/' },
    uber: { t: 'Security update', by: 'Uber', d: '2022-09-19', u: 'https://www.uber.com/newsroom/security-update/' },
    aa23: { t: 'Scattered Spider (AA23-320A)', by: 'CISA and FBI', d: '2023-11-16, updated 2025-07-29', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a' },
    lumma: { t: 'Lumma Stealer: Breaking down the delivery techniques and capabilities of a prolific infostealer', by: 'Microsoft Threat Intelligence', d: '2025-05-21', u: 'https://www.microsoft.com/en-us/security/blog/2025/05/21/lumma-stealer-breaking-down-the-delivery-techniques-and-capabilities-of-a-prolific-infostealer/' },
    lummaop: { t: 'Disrupting Lumma Stealer: Microsoft leads global action against favored cybercrime tool', by: 'Microsoft', d: '2025-05-21', u: 'https://blogs.microsoft.com/on-the-issues/2025/05/21/microsoft-leads-global-action-against-favored-cybercrime-tool/' },
    webauthn: { t: 'Web Authentication: An API for accessing Public Key Credentials, Level 3', by: 'W3C', d: '2026-08-25', u: 'https://www.w3.org/TR/webauthn-3/' },
    storm: { t: 'Storm-2372 conducts device code phishing campaign', by: 'Microsoft Threat Intelligence', d: '2025-02-13', u: 'https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/' },
    rfc8628: { t: 'RFC 8628: OAuth 2.0 Device Authorization Grant', by: 'IETF', d: '2019-08', u: 'https://www.rfc-editor.org/rfc/rfc8628' },
    rfc6238: { t: 'RFC 6238: TOTP: Time-Based One-Time Password Algorithm', by: 'IETF', d: '2011-05', u: 'https://www.rfc-editor.org/rfc/rfc6238' },
    rfc5398: { t: 'RFC 5398: Autonomous System (AS) Number Reservation for Documentation Use', by: 'IETF', d: '2008-12', u: 'https://www.rfc-editor.org/rfc/rfc5398' },
    revoke: { t: 'Revoke user access in an emergency in Microsoft Entra ID', by: 'Microsoft Learn', d: 'accessed 2026-12-17', u: 'https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access' },
    rt: { t: 'Refresh tokens in the Microsoft identity platform', by: 'Microsoft Learn', d: '2026-12-10', u: 'https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens' },
    graphapi: { t: 'user: revokeSignInSessions; Delete softwareOathAuthenticationMethod; Delete oAuth2PermissionGrant', by: 'Microsoft Graph v1.0 reference', d: 'accessed 2026-12-17', u: 'https://learn.microsoft.com/en-us/graph/api/user-revokesigninsessions?view=graph-rest-1.0' },
    consent: { t: 'Configure how users consent to applications', by: 'Microsoft Learn', d: '2026-12-07', u: 'https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent' },
    scopes: { t: 'Scopes and permissions in the Microsoft identity platform (offline_access)', by: 'Microsoft Learn', d: '2026-12-05', u: 'https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc' },
    signin: { t: 'Azure Monitor Logs reference: SigninLogs', by: 'Microsoft Learn', d: '2026-08-28', u: 'https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/signinlogs' },
    errcodes: { t: 'Microsoft Entra authentication and authorization error codes', by: 'Microsoft Learn', d: '2026-12-05', u: 'https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes' },
    audit: { t: 'Microsoft Entra audit log activity reference', by: 'Microsoft Learn', d: 'accessed 2026-12-17', u: 'https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-audit-activities' },
    graphlogs: { t: 'Azure Monitor Logs reference: MicrosoftGraphActivityLogs', by: 'Microsoft Learn', d: '2026-10-27', u: 'https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/microsoftgraphactivitylogs' },
    castrength: { t: 'Overview of Conditional Access authentication strengths', by: 'Microsoft Learn', d: '2026-06-26', u: 'https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths' },
    caflows: { t: 'conditionalAccessAuthenticationFlows resource type', by: 'Microsoft Graph v1.0 reference', d: '2024-12-06', u: 'https://learn.microsoft.com/en-us/graph/api/resources/conditionalaccessauthenticationflows?view=graph-rest-1.0' },
    splunk: { t: 'Azure AD Multiple Denied MFA Requests For User (detection)', by: 'Splunk Threat Research', d: '2026-05-13', u: 'https://research.splunk.com/cloud/d0895c20-de71-4fd2-b56c-3fcdb888eba1/' },
    ic3: { t: 'Internet Crime Report 2025', by: 'FBI Internet Crime Complaint Center', d: '2026-04-06', u: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf' },
    arup: { t: 'Arup revealed as victim of $25 million deepfake scam involving Hong Kong employee', by: 'CNN', d: '2024-05-16', u: 'https://www.cnn.com/2024/05/16/tech/arup-deepfake-scam-loss-hong-kong-intl-hnk' },
  },
  build(ch, st, q) {
    // ---------------------------------------------------------------- helpers
    // Python's "%.3g" formatting, so live code comments match what python3 prints
    const pyG = (x, p = 3) => {
      if (x === 0) return '0';
      const [m0, e0] = x.toExponential(p - 1).split('e'), ex = +e0;
      if (ex < -4 || ex >= p) return m0.replace(/\.?0+$/, '') + 'e' + (ex < 0 ? '-' : '+') + String(Math.abs(ex)).padStart(2, '0');
      const f = x.toFixed(Math.max(0, p - 1 - ex));
      return f.includes('.') ? f.replace(/\.?0+$/, '') : f;
    };
    const YEAR = 31557600; // seconds in a Julian year (365.25 days)
    const fmtDur = (sec) => {
      if (sec < 120) return pyG(sec) + ' seconds';
      if (sec < 7200) return pyG(sec / 60) + ' minutes';
      if (sec < 172800) return pyG(sec / 3600) + ' hours';
      if (sec < 2 * YEAR) return pyG(sec / 86400) + ' days';
      const y = sec / YEAR;
      if (y < 1e3) return pyG(y) + ' years';
      if (y < 1e6) return pyG(y / 1e3) + ' thousand years';
      if (y < 1e9) return pyG(y / 1e6) + ' million years';
      if (y < 1e12) return pyG(y / 1e9) + ' billion years';
      if (y < 1e15) return pyG(y / 1e12) + ' trillion years';
      return pyG(y) + ' years';
    };
    // SHA-1 and HMAC-SHA-1 over plain arrays of bytes (for the live TOTP step)
    const sha1 = (bytes) => {
      const ml = bytes.length, m = bytes.slice();
      m.push(0x80);
      while (m.length % 64 !== 56) m.push(0);
      const bits = ml * 8;
      for (let i = 7; i >= 0; i--) m.push(Math.floor(bits / 2 ** (8 * i)) & 255);
      let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
      const w = new Array(80), rol = (x, n) => (x << n) | (x >>> (32 - n));
      for (let o = 0; o < m.length; o += 64) {
        for (let i = 0; i < 16; i++) w[i] = (m[o + 4 * i] << 24) | (m[o + 4 * i + 1] << 16) | (m[o + 4 * i + 2] << 8) | m[o + 4 * i + 3];
        for (let i = 16; i < 80; i++) w[i] = rol(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
        let a = h0, b = h1, c = h2, d = h3, e = h4;
        for (let i = 0; i < 80; i++) {
          const f = i < 20 ? (b & c) | (~b & d) : i < 40 ? b ^ c ^ d : i < 60 ? (b & c) | (b & d) | (c & d) : b ^ c ^ d;
          const k = i < 20 ? 0x5a827999 : i < 40 ? 0x6ed9eba1 : i < 60 ? 0x8f1bbcdc : 0xca62c1d6;
          const t = (rol(a, 5) + f + e + k + w[i]) | 0;
          e = d; d = c; c = rol(b, 30); b = a; a = t;
        }
        h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0; h4 = (h4 + e) | 0;
      }
      return [h0, h1, h2, h3, h4].flatMap((h) => [(h >>> 24) & 255, (h >>> 16) & 255, (h >>> 8) & 255, h & 255]);
    };
    const hmacSha1 = (key, msg) => {
      const k = key.slice();
      while (k.length < 64) k.push(0);
      return sha1(k.map((b) => b ^ 0x5c).concat(sha1(k.map((b) => b ^ 0x36).concat(msg))));
    };
    const SECRET = [...'12345678901234567890'].map((c) => c.charCodeAt(0));
    const T0 = 1797494400; // 2026-12-17 08:00:00 UTC
    const totp = (t) => {
      const ctr = Math.floor(t / 30), msg = [];
      for (let i = 7; i >= 0; i--) msg.push(Math.floor(ctr / 2 ** (8 * i)) & 255);
      const mac = hmacSha1(SECRET, msg), off = mac[19] & 15;
      const bin = (mac[off] & 0x7f) * 2 ** 24 + mac[off + 1] * 65536 + mac[off + 2] * 256 + mac[off + 3];
      return { ctr, mac, off, bin, code: String(bin % 1e6).padStart(6, '0') };
    };
    const hx = (b) => b.toString(16).padStart(2, '0');

    // ================================================================ 1
    ch('Attackers sign in with real accounts');
    st({
      text: 'Stolen or guessed [[creds|credentials]] were used at some point in 39% of the breaches in Verizon\'s 2026 report, more than any other technique; as the very first step they came third, after exploited [[vuln|vulnerabilities]] and [[phishing]][^dbir].',
      title: 'How breaches went (Verizon DBIR 2026, % of breaches)',
      state: { view: 'any' },
      controls: [{ k: 'view', type: 'choice', label: 'Count', options: [['any', 'Credential abuse at any step'], ['first', 'First step only']] }],
      cap: (s) => s.view === 'any'
        ? 'Counted at every step, credential abuse is the most common technique: attackers often exploit or phish first, then log in with stolen accounts.'
        : 'As the first step, exploiting a vulnerability (31%) led, then phishing (16%), then credential abuse (13%).',
      draw: (f, s) => s.view === 'any'
        ? Bars([{ label: 'Credential abuse, any step', v: 39, text: '39%', cls: 'acc' }, { label: 'Credential abuse, first step', v: 13, text: '13%' }, { label: 'Exploitation, first step', v: 31, text: '31%' }], { max: 40, width: 180 })
        : Bars([{ label: 'Exploited vulnerability', v: 31, text: '31%' }, { label: 'Phishing', v: 16, text: '16%' }, { label: 'Credential abuse', v: 13, text: '13%', cls: 'acc' }, { label: 'Pretexting', v: 6, text: '6%' }], { max: 40, width: 220 }),
      note: 'CrowdStrike reports that 82% of its 2025 detections did not involve malware at all[^cs]. Verizon found that 73% of ransomware victims had an infostealer infection or a credential leak in the year before the attack[^dbir].',
    });

    const KEYS = [
      ['Password', 'what you know'],
      ['Second factor', 'code, push or key'],
      ['Session token', 'issued after sign-in'],
      ['Mailbox and files', 'what the attacker wants'],
    ];
    st({
      text: 'A sign-in checks the password and the second factor once, then issues a [[sessioncookie|session token]] that every later request carries; an attacker who steals that token skips both checks.',
      title: 'What each stolen item gets the attacker (example)',
      state: { stolen: 'cookie', mfa: true },
      controls: [
        { k: 'stolen', type: 'choice', label: 'The attacker stole', options: [['pw', 'Password'], ['relay', 'Password and MFA, relayed live'], ['cookie', 'Session token']] },
        { k: 'mfa', type: 'toggle', label: 'The county requires MFA' },
      ],
      calc: (s) => {
        // per stage: 'acc' passed by the attacker, 'blu' stops the attacker, 'off' never asked
        let cls, out;
        if (s.stolen === 'cookie') { cls = ['off', 'off', 'acc', 'acc']; out = 'The token alone opens the mailbox: neither the password nor MFA is asked again until the token expires or is revoked.'; }
        else if (s.stolen === 'relay') { cls = ['acc', s.mfa ? 'acc' : 'off', 'acc', 'acc']; out = 'A phishing proxy passes the password and the MFA answer to the real site as the user types them, then keeps the token.'; }
        else if (s.mfa) { cls = ['acc', 'blu', 'off', 'off']; out = 'The password works, but the attacker cannot answer the second factor: MFA stops this attempt.'; }
        else { cls = ['acc', 'off', 'acc', 'acc']; out = 'Without MFA, the password alone gets a token and the mailbox.'; }
        return { cls, out };
      },
      cap: '{out}',
      draw: (f, s) => Stages(KEYS.map(([t, sub], i) => ({ s: t, sub, cls: s.cls[i] })), { bw: 92, gap: 16 }),
      art: { title: 'Every request after sign-in carries only the token (example)', lang: 'text', body: 'GET /owa/ HTTP/1.1\nHost: mail.alder-county.example\nCookie: session=9f2c4e71b0a8d356e1c7\n\n(no password and no MFA code in this request)', hl: [2] },
    });

    const SRCROWS = [
      ['db', 'Old breach', 'email and password from another site, tried here', 'credential stuffing'],
      ['bug', 'Infostealer', 'saved passwords and live session cookies', 'malware on a home PC'],
      ['email', 'Phishing page', 'password, MFA code and session cookie', 'fake or proxied login'],
      ['search', 'Guessing', 'any account that uses Winter2026!', 'password spraying'],
    ];
    st({
      text: 'Attackers get working credentials in four main ways: reusing passwords leaked from other sites ([[credstuff]]), copying them from an infected computer with an [[infostealer]], catching them on a fake login page, and trying common passwords on many accounts ([[spray]])[^cisanm][^lumma][^mddr].',
      title: 'Where stolen credentials come from',
      frames: [
        { cap: 'A password leaked from a shopping site works on the county mailbox if the employee reused it.', hl: [1] },
        { cap: 'An infostealer on a home computer sends saved passwords and live session cookies to the attacker; Lumma Stealer infected more than 394,000 Windows computers in two months of 2025[^lummaop].', hl: [2] },
        { cap: 'A phishing page collects whatever the user types; a proxy page also collects the session cookie.', hl: [3] },
        { cap: 'Spraying tries one common password against every account, slowly enough that no account locks.', hl: [4] },
      ],
      draw: (f) => V(SRCROWS.map(([ic, name, gets, how], i) => {
        const on = i === f, cls = on ? 'acc pop' : i < f ? '' : 'off';
        return H([Icon(ic, { size: 26, cls: on ? 'acc' : '' }), Box([name, { s: how, cls: 'dim', size: 11 }], { w: 132, cls }), Arrow({ len: 30, cls: on ? 'acc' : '' }), Box(gets, { w: 186, wrap: 170, size: 12, cls })], { gap: 8 });
      }), { gap: 8, align: 'left' }),
      art: { title: 'What each source gives the attacker', lang: 'text', body: 'source         what the attacker gets\nold breach     reused email + password\ninfostealer    saved passwords, live cookies\nphishing page  password, code, session cookie\nguessing       accounts using Winter2026!' },
    });

    const EV26 = [
      { t: 'Sep 9', s: 'Callers posing as IT push passkey-themed lures, then steal sessions', d: 'Microsoft described a campaign running since May 2026: calls and texts to employees\' personal phones, claiming to be the IT help desk, led to fake "add a passkey" pages that were [[aitm]] proxies or [[devicecode|device code]] sign-ins; the attackers then registered their own MFA methods and collected SharePoint, OneDrive and Exchange content, fewer than 1,000 files or emails in any hour[^ms0909].' },
      { t: 'Nov 6', s: 'SonicWall VPN flaw that skips SAML MFA added to CISA\'s KEV list', d: 'CVE-2026-19868 let a user with a valid LDAP, RADIUS or TACACS+ password sign in to a SonicWall SSL VPN without the SAML sign-in and its MFA; [[cisa]] added it to the [[kev]] catalog because attackers were exploiting it[^sonic][^kev].' },
      { t: 'Dec 2', s: 'New Jersey takes benefit systems offline after activity on its single sign-on servers', d: 'New Jersey\'s labor department took unemployment, disability, family leave and workers\' compensation systems offline after the state\'s homeland security office flagged unusual activity on its single sign-on servers[^nj].' },
      { t: 'Dec 10', s: 'New Jersey: 112 people\'s personal information compromised', d: 'New Jersey reported that the personal information of 112 people was compromised, that no bank information was exposed, and that more than a dozen state labor departments had been targeted[^nj].' },
    ];
    st({
      text: 'In four identity events from September to December 2026, attackers posed as IT help desks, registered their own MFA, used a VPN sign-in path that skipped MFA, and reached a state\'s single sign-on servers; click an event for details.',
      state: { ev: 0 },
      cap: (s) => EV26[s.ev].d,
      draw: (f, s) => Timeline(EV26.map((e, i) => ({ t: e.t, s: e.s, set: ['ev', i] })), { on: s.ev, width: 430 }),
      art: { title: 'ATT&CK techniques named in the reports cited here', lang: 'text', body: 'T1656      Impersonation (help-desk calls)\nT1556.006  Modify Authentication Process: MFA\nT1621      MFA Request Generation (push spam)\nT1539      Steal Web Session Cookie' },
      note: 'Microsoft maps the 2026 campaign to 12 ATT&CK techniques, including T1556.006 for the MFA methods the attackers registered[^ms0909]; CISA\'s Scattered Spider advisory lists T1656, T1621 and T1539[^aa23]. The New Jersey events are from the state labor department\'s statement[^nj].',
    });
    q({
      q: 'An attacker has jlee\'s password, and Alder County requires push MFA for every sign-in. Which stolen item lets the attacker read jlee\'s mailbox with no prompt at all?',
      choices: ['A second copy of the password, from an older breach', 'The session cookie, copied from jlee\'s browser by an infostealer', 'jlee\'s employee ID number'],
      a: 1,
      why: 'After sign-in the mail service checks only the session token; whoever presents it is treated as jlee until it expires or is revoked.',
      hints: ['Any copy of the password still meets the push prompt.', '', 'An ID number is not checked at sign-in.'],
    });

    // ================================================================ 2
    ch('Passwords: reused, sprayed and cracked');
    const SPRAY_IP = '203.0.113.45';
    const SPRAY = [
      ['08:01:02', 'jlee', SPRAY_IP, '50126'], ['08:01:09', 'akim', '198.51.100.20', '0'], ['08:03:40', 'mruiz', SPRAY_IP, '50126'],
      ['08:06:13', 'dpatel', SPRAY_IP, '50126'], ['08:06:55', 'akim', '198.51.100.20', '0'], ['08:08:31', 'tnguyen', SPRAY_IP, '50126'],
      ['08:10:02', 'bsmith', SPRAY_IP, '50126'], ['08:11:47', 'jlee', '10.20.4.118', '0'], ['08:12:20', 'cwong', SPRAY_IP, '0'],
      ['08:14:05', 'lgarcia', SPRAY_IP, '50126'], ['08:15:33', 'mruiz', '192.0.2.14', '50126'], ['08:15:41', 'mruiz', '192.0.2.14', '0'],
      ['08:16:48', 'pchen', SPRAY_IP, '50126'], ['08:19:10', 'okafor', SPRAY_IP, '50126'], ['08:21:36', 'rdiaz', SPRAY_IP, '50126'],
    ];
    st({
      text: 'In a [[spray|password spray]], one address tries one common password against many accounts; in the sign-in log it shows as many users failing with result `50126` (wrong password) from the same IP address[^errcodes].',
      title: 'Sign-in log, 08:00 to 08:20 (example)',
      state: { q: SPRAY_IP },
      controls: [{ k: 'q', type: 'text', label: 'Filter the log', placeholder: '203.0.113.45' }],
      calc: (s) => {
        const rows = SPRAY.filter((r) => r.join(' ').includes((s.q || '').trim()));
        return { hits: rows.length, users: new Set(rows.map((r) => r[1])).size, fails: rows.filter((r) => r[3] === '50126').length, oks: rows.filter((r) => r[3] === '0').length };
      },
      cap: '{hits} lines match: {users} different accounts, {fails} wrong-password failures and {oks} successful sign-ins. The success for cwong from the spraying address means the guess worked.',
      view: (f, s) => {
        const rows = SPRAY.filter((r) => r.join(' ').includes((s.q || '').trim()));
        const lines = rows.map((r) => { const l = esc(`${r[0]}  ${r[1].padEnd(8)} ${r[2].padEnd(14)} ${r[3]}`); return r[3] === '0' && r[2] === SPRAY_IP ? `<b style="color:var(--accT)">${l}</b>` : l; });
        return `<pre class="mono" style="margin:0;font-size:12.5px;line-height:1.55;white-space:pre-wrap">time      user     IPAddress      ResultType\n${lines.join('\n') || 'no match'}</pre>`;
      },
      art: { title: 'KQL: addresses that failed against many accounts, then succeeded', lang: 'kql', body: 'let sprayIPs = SigninLogs\n| where TimeGenerated > ago(1h)\n| where ResultType == "50126"\n| summarize Users = dcount(UserPrincipalName)\n    by IPAddress\n| where Users >= 5        // example threshold\n| project IPAddress;\nSigninLogs\n| where TimeGenerated > ago(1h)\n| where ResultType == "0"\n| where IPAddress in (sprayIPs)\n| project TimeGenerated, UserPrincipalName,\n    IPAddress', hl: [10] },
      note: 'Microsoft counts password spraying and brute force as more than 97% of the identity attacks it sees[^mddr].',
    });

    const USERS = [
      ['jlee', 'Summer2026!', 'a5c95e887dbf', '8f1c2b7a', 'bb5a0554d132'],
      ['akim', 'Summer2026!', 'a5c95e887dbf', '13a7c90e', '175764ed225f'],
      ['mruiz', 'tahoe kayak lantern 88', 'd224b9314ca6', '5be20f93', 'e12692bebd9d'],
      ['dpatel', 'Password1', '19513fdc9da4', 'e04d7a16', 'db0a19cdfe23'],
    ];
    st({
      text: 'A site should store a slow, salted [[hash]] of each password: with a random per-user [[salt]], two people with the same password get different stored values, so cracking one does not reveal the other\'s password[^owasp].',
      title: 'Stored passwords (first 12 hex digits; example users)',
      state: { salted: false },
      controls: [{ k: 'salted', type: 'toggle', label: 'Add a random salt and 600,000 rounds of PBKDF2' }],
      cap: (s) => s.salted
        ? 'With salts, jlee and akim have different stored values, and each guess costs 600,000 rounds of hashing instead of one.'
        : 'Without salt, jlee and akim show the same value: the attacker can see they share a password, and cracking one cracks both.',
      draw: (f, s) => Table([['User', 'Password', 'Salt', 'Stored hash'], ...USERS.map((u, i) => [u[0], u[1], { s: s.salted ? u[3] : '(none)', mono: true }, { s: (s.salted ? u[4] : u[2]) + '…', mono: true, cls: !s.salted && i < 2 ? 'acc' : '' }])], { colW: [62, 162, 82, 124], size: 12 }),
      art: { title: 'Python: the same password, stored two ways', lang: 'py', body: 'import hashlib\n\npassword = "Summer2026!"             # jlee and akim chose the same password\n\n# unsalted and fast: same password, same stored value\nprint(hashlib.sha256(password.encode()).hexdigest()[:12])   # a5c95e887dbf\n\n# salted and slow: a random salt per user, 600,000 rounds of PBKDF2\nfor salt in (bytes.fromhex("8f1c2b7a9d3e4f60"), bytes.fromhex("13a7c90e5b2d8f44")):\n    stored = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000)\n    print(salt.hex()[:8], stored.hex()[:12])   # 8f1c2b7a bb5a0554d132, then 13a7c90e 175764ed225f', hl: (s) => (s.salted ? [7, 8, 9, 10] : [4, 5]) },
      note: 'OWASP recommends Argon2id (19 MiB of memory, 2 iterations), scrypt, bcrypt (work factor 10 or more) or PBKDF2-HMAC-SHA256 with 600,000 iterations, each with a unique salt per password[^owasp].',
    });

    const RATE = { ntlm: [340.1e9, 'NTLM (Windows)', '340.1e9', 'NTLM, one RTX 5090 (hashcat benchmark)'], md5: [220.6e9, 'unsalted MD5', '220.6e9', 'MD5, one RTX 5090 (hashcat benchmark)'], sha256: [28.3533e9, 'unsalted SHA-256', '28.3533e9', 'SHA-256, one RTX 5090 (hashcat benchmark)'], bcrypt: [304.8e3 / 128, 'bcrypt, cost 12', '304.8e3 / 128', 'bcrypt cost 12: cost-5 benchmark / 2**7'] };
    const TICKS = [0, Math.log10(3600), Math.log10(YEAR), Math.log10(1e3 * YEAR), Math.log10(1e9 * YEAR)], TICKLAB = ['1 s', '1 h', '1 yr', '1k yr', '1bn yr'];
    const CS = { 10: 'digits only', 26: 'lower-case letters', 62: 'letters and digits', 95: 'all printable characters' };
    st({
      text: 'If stored hashes leak, trying every random password of {len} made of {csName} takes {time} on {gpuName} when the hashes are {hashName}[^hashcat].',
      title: 'Time to try every candidate (log scale)',
      state: { len: 8, cs: '95', hash: 'ntlm', gpus: '1', common: false },
      controls: [
        { k: 'len', type: 'range', min: 4, max: 20, step: 1, label: 'Length', fmt: (v) => v + ' characters' },
        { k: 'cs', type: 'choice', label: 'Characters', options: [['10', '0-9'], ['26', 'a-z'], ['62', 'a-z A-Z 0-9'], ['95', 'all 95']] },
        { k: 'hash', type: 'choice', label: 'Stored as', options: [['ntlm', 'NTLM'], ['md5', 'MD5'], ['sha256', 'SHA-256'], ['bcrypt', 'bcrypt 12']] },
        { k: 'gpus', type: 'choice', label: 'Graphics cards', options: [['1', '1'], ['8', '8'], ['1000', '1,000']] },
        { k: 'common', type: 'toggle', label: 'The password is in a 1-billion-entry cracking list (example)' },
      ],
      calc: (s) => {
        const space = s.common ? 1e9 : Math.pow(+s.cs, s.len), rate = RATE[s.hash][0] * +s.gpus, sec = space / rate;
        return { sec, time: fmtDur(sec), csName: s.common ? 'anything (it is on the list)' : CS[s.cs], hashName: RATE[s.hash][1], gpuName: s.gpus === '1' ? 'one graphics card' : (+s.gpus).toLocaleString('en-US') + ' graphics cards', space };
      },
      cap: (s) => s.common ? 'A password on a cracking list falls in {time} whatever its length: attackers try lists before brute force.' : 'On average the password turns up after half that time.',
      draw: (f, s) => {
        const v = Math.max(-2, Math.min(20, Math.log10(s.sec)));
        return Scale({ min: -2, max: 20, width: 440, bands: [{ from: -2, to: Math.log10(3600), label: 'under 1 hour', cls: 'acc' }, { from: Math.log10(3600), to: Math.log10(YEAR), label: 'under 1 year' }, { from: Math.log10(YEAR), to: 20, label: 'a year or more', cls: 'blu' }], marks: [{ v, label: s.time, cls: 'acc' }], ticks: TICKS, fmt: (t) => TICKLAB[TICKS.indexOf(t)] });
      },
      art: {
        title: 'Python: the same arithmetic',
        lang: 'py',
        body: (s) => (s.common
          ? 'candidates = 1_000_000_000   # every entry in a cracking list (example)\n'
          : `charset = ${s.cs}                  # ${CS[s.cs]}\nlength = ${s.len}\ncandidates = charset ** length\n`) +
          `guesses_per_second = ${RATE[s.hash][2]}   # ${RATE[s.hash][3]}\ngpus = ${s.gpus}\n\nseconds = candidates / (guesses_per_second * gpus)\nprint(f"{candidates:.3g} candidates, {seconds:.3g} seconds")\n# ${pyG(s.space)} candidates, ${pyG(s.sec)} seconds`,
        hl: (s) => (s.common ? [0] : [0, 1]),
      },
      note: 'Speeds are hashcat benchmarks for one RTX 5090 (February 2025): NTLM 340.1 billion, MD5 220.6 billion and SHA-256 28.4 billion guesses a second, bcrypt 304,800 a second at cost 5[^hashcat]. The cost-12 speed is derived: each step of bcrypt cost doubles the work, so cost 12 is 2^{7} = 128 times slower than cost 5.',
    });

    const BLOCK = ['password1', 'summer2026!', 'winter2026!', 'alder2026!'];
    st({
      text: 'NIST\'s 2025 rules ask for length and a blocklist instead of complexity: at least 15 characters when the password is the only factor (8 when used with MFA), a check against known and compromised passwords, no required symbols and no scheduled changes[^nist].',
      title: 'Check a password against the NIST rules (do not type a real one)',
      state: { pw: 'Summer2026!', withMfa: true },
      controls: [
        { k: 'pw', type: 'text', label: 'Password', placeholder: 'type a made-up password' },
        { k: 'withMfa', type: 'toggle', label: 'Used together with MFA' },
      ],
      calc: (s) => {
        const pw = s.pw || '', n = [...pw].length, min = s.withMfa ? 8 : 15, longOk = n >= min, listed = BLOCK.includes(pw.toLowerCase());
        const verdict = !longOk ? `too short: ${n} < ${min}` : listed ? 'rejected: on the blocklist' : 'accepted';
        return { n, min, longOk, listed, verdict };
      },
      cap: 'Result: **{verdict}**.',
      draw: (f, s) => Table([
        ['Rule', 'This password'],
        [`At least ${s.min} characters`, { s: `${s.n} characters`, cls: s.longOk ? 'blu' : 'acc' }],
        ['Not on a blocklist of known passwords', { s: s.listed ? 'on the list' : 'not on the example list', cls: s.listed ? 'acc' : 'blu' }],
        ['Mix of digits, symbols and capitals', { s: 'not required', cls: 'off' }],
        ['Changed every 90 days', { s: 'not required; change only on evidence of compromise', cls: 'off' }],
      ], { colW: [230, 200], size: 12 }),
      art: {
        title: 'Python: the NIST checks',
        lang: 'py',
        body: (s) => `BLOCKLIST = {"password1", "summer2026!", "winter2026!", "alder2026!"}   # example; real lists hold millions\n\ndef acceptable(password, used_with_mfa):\n    minimum = 8 if used_with_mfa else 15\n    if len(password) < minimum:\n        return f"too short: {len(password)} < {minimum}"\n    if password.lower() in BLOCKLIST:\n        return "rejected: on the blocklist"\n    return "accepted"      # no rules about digits, symbols or capitals\n\nprint(acceptable(${JSON.stringify(s.pw || '')}, used_with_mfa=${s.withMfa ? 'True' : 'False'}))   # ${s.verdict}`,
        hl: [10],
      },
    });
    q({
      q: 'A leaked table stores unsalted SHA-256 password hashes, and 40 accounts show the same value. What does the attacker learn before cracking anything?',
      choices: ['Nothing: each hash must be cracked separately', 'All 40 accounts share one password, so cracking that value opens all 40', 'The 40 accounts belong to administrators'],
      a: 1,
      why: 'Without a salt, the same password always gives the same hash, so identical values reveal shared passwords; a per-user salt would make all 40 values different.',
      hints: ['Identical unsalted hashes mean identical passwords.', '', 'The hash says nothing about the account\'s role.'],
    });

    // ================================================================ 3
    ch('MFA and the ways around it');
    st({
      text: '[[mfa|MFA]] stops most identity attacks because more than 97% of them are password spraying or guessing; the few percent that remain are mostly attacks that go around MFA by stealing tokens or relaying the sign-in[^mddr].',
      title: 'Identity attacks seen by Microsoft, April to June 2025',
      draw: () => Table([
        ['Attack', 'Share', 'Does ordinary MFA stop it?'],
        ['Password spray or brute force', '> 97%', { s: 'yes', cls: 'blu' }],
        ['Token theft by malware', '2.4042%', { s: 'no: the token is taken after MFA', cls: 'acc' }],
        ['Adversary in the middle (AiTM)', '0.2375%', { s: 'no: the user completes MFA through the proxy', cls: 'acc' }],
        ['Infrastructure', '0.1692%', { s: '—', cls: 'off' }],
        ['Attacks on MFA', '0.0033%', { s: '—', cls: 'off' }],
        ['Consent phishing', '0.0005%', { s: 'no: the user grants an app access', cls: 'acc' }],
      ], { colW: [170, 72, 196], size: 12 }),
      cap: 'Microsoft also reports that MFA blocks more than 99% of unauthorized access attempts[^mddr]. The right-hand column is this lesson\'s summary, not Microsoft\'s.',
    });

    const METHODS = ['SMS code', 'App code', 'Push', 'Push + number', 'Passkey'];
    const ATTACKS = ['Fake page', 'Push spam', 'SIM swap', 'Help desk', 'Cookie theft'];
    const F = 'falls', Hd = 'holds', NA = '—';
    const MATRIX = [
      [F, NA, F, F, F],
      [F, NA, Hd, F, F],
      [F, F, Hd, F, F],
      [F, Hd, Hd, F, F],
      [Hd, NA, Hd, F, F],
    ];
    const WHY = (r, c) => {
      if (c === 0) return r === 4 ? 'The browser tells the passkey which site is asking, and a passkey made for alder-county.example will not sign for a lookalike domain[^webauthn][^cisapr].' : r === 3 ? 'A proxy page shows the same two-digit number the real sign-in page shows, so the user types it in; CISA rates number matching as resistant to push spam but not to phishing[^cisapr].' : 'A proxy page passes the code or triggers the push in real time, then keeps the session cookie[^aitm][^cisapr].';
      if (c === 1) return r === 2 ? 'A tired user, or one told by a caller that IT is testing, taps Approve on a prompt they did not start[^uber][^cisanm].' : r === 3 ? 'A blind tap is not enough: the user must type the number shown on the sign-in screen, which only the attacker can see[^cisanm].' : 'Not applicable: this method does not send a prompt to approve.';
      if (c === 2) return r === 0 ? 'The carrier moves the phone number to the attacker\'s SIM card, so the codes go to the attacker[^aa23][^cisapr].' : 'The secret is stored in the app or key on the device, not tied to the phone number, so moving the number does not move it.';
      if (c === 3) return 'A caller who convinces the help desk to reset MFA, or to add a new device, replaces the method entirely; its strength no longer matters[^aa23][^ms0909].';
      return 'Every method ends in a session token; malware that copies it from the browser skips MFA of any kind until the session ends[^lumma][^mddr].';
    };
    st({
      text: 'Each kind of MFA blocks some attacks and not others: of these five, only [[passkey|passkeys]] hold against fake login pages, and none survives a help-desk reset or a stolen session token. Click a cell.',
      title: 'Which MFA methods hold against which attacks',
      state: { cell: '3,1' },
      calc: (s) => { const [r, c] = s.cell.split(',').map(Number); return { r, c, mname: METHODS[r], aname: ATTACKS[c], res: MATRIX[r][c] === NA ? 'not applicable' : MATRIX[r][c] }; },
      cap: (s) => `**${METHODS[s.r]} against ${ATTACKS[s.c].toLowerCase()}: ${s.res}.** ${WHY(s.r, s.c)}`,
      draw: (f, s) => Table([['Method', ...ATTACKS], ...METHODS.map((m, r) => [{ s: m, b: true }, ...MATRIX[r].map((v, c) => ({ s: v, set: ['cell', r + ',' + c], cls: r === s.r && c === s.c ? 'ink' : v === F ? 'acc' : v === Hd ? 'blu' : 'off' }))])], { colW: [104, 66, 66, 66, 66, 66], size: 12 }),
      art: { title: 'CISA\'s ranking, strongest to weakest (2022 fact sheet)', lang: 'text', body: '1 FIDO/WebAuthn, PKI   phishing-resistant\n2 App code, push with  resists push spam,\n  number matching      not phishing\n3 Push, no matching    open to push spam\n4 SMS or voice code    open to phishing,\n                       SS7 and SIM swap' },
    });

    const AITM_LANES = [['Employee', null, 'laptop'], ['Phishing proxy', null, 'attacker'], ['Real login', null, 'server']];
    const AITM = [
      { a: 0, b: 1, label: 'opens link' },
      { a: 1, b: 2, label: 'GET /login' },
      { a: 2, b: 1, label: 'real login page', ret: true },
      { a: 1, b: 0, label: 'same page', ret: true },
      { a: 0, b: 1, label: 'password + code' },
      { a: 1, b: 2, label: 'password + code' },
      { a: 2, b: 1, label: 'Set-Cookie: session', ret: true },
      { a: 1, b: 1, self: 'keeps a copy' },
      { a: 1, b: 2, label: 'Cookie: session' },
    ];
    const AITM_UPTO = [0, 3, 5, 6, 7, 8];
    st({
      text: 'In an [[aitm]] attack, the phishing site is a proxy that passes each page between the employee and the real login, so the employee completes real MFA and the proxy keeps a copy of the session cookie the real site returns[^aitm].',
      title: 'An AiTM phishing sign-in',
      frames: [
        { cap: 'The employee opens a link to alder-county-login.example.net, the proxy\'s domain.', hl: [] },
        { cap: 'The proxy fetches the real sign-in page and shows it to the employee: a pixel-perfect copy because it is the real page.', hl: [] },
        { cap: 'The employee types the password and the MFA code; the proxy passes both to the real site.', hl: [0] },
        { cap: 'The real site sees a correct password and MFA, and returns a session cookie.', hl: [0] },
        { cap: 'The proxy keeps a copy of the cookie. Microsoft notes that this is not a vulnerability in MFA: the user really did complete it[^aitm].', hl: [0] },
        { cap: 'The attacker presents the cookie and is signed in without any prompt; in Microsoft\'s cases, payment fraud began as little as five minutes after the theft[^aitm].', hl: [1] },
      ],
      draw: (f) => Seq(AITM_LANES, AITM.slice(0, AITM_UPTO[f] + 1), AITM_UPTO[f]),
      art: { title: 'Sign-in log, simplified (example)', lang: 'log', body: '16:02:11Z signin user=jlee ip=203.0.113.45 result=0 mfa=push session=5d1c9a\n16:06:40Z signin user=jlee ip=198.51.100.77 result=0 mfa=claim-in-token session=5d1c9a' },
      note: 'The second line is the detection: the same session used from a second address minutes later. Toolkits such as Evilginx automate the proxy[^aitm].',
    });

    st({
      text: 'With plain push MFA, an attacker who has the password can send prompts until the user taps Approve; [[numbermatch|number matching]] makes a blind tap useless, but it does not stop a user who types in a number that a caller reads out[^uber][^cisanm].',
      title: 'Push spam against jlee (example)',
      state: { n: 12, nm: false, call: false },
      controls: [
        { k: 'n', type: 'range', min: 1, max: 30, step: 1, label: 'Prompts the attacker sends' },
        { k: 'nm', type: 'toggle', label: 'Number matching on' },
        { k: 'call', type: 'toggle', label: 'Attacker also phones jlee, posing as IT' },
      ],
      calc: (s) => {
        const approved = !s.nm || s.call, declined = approved ? s.n - 1 : s.n, alert = declined > 9;
        let out;
        if (!s.nm) out = s.call ? 'jlee taps Approve because "IT" asked on the phone: the attacker is in.' : 'One tap on Approve, from fatigue or by mistake, lets the attacker in.';
        else out = s.call ? 'The caller, posing as IT, reads out the number on his sign-in screen; if jlee types it in, the attacker is in.' : 'jlee cannot approve without the number on the attacker\'s screen: tapping does nothing.';
        return { declined, out, alertTxt: alert ? 'the alert fires' : 'the alert does not fire' };
      },
      cap: '{out} With {declined} declined prompts in 10 minutes, {alertTxt} (rule: more than 9).',
      draw: (f, s) => H([
        Doc('jlee\'s phone', s.nm ? ['Are you trying to sign in?', 'Alder County', { s: 'Enter the number shown to sign in.', b: true }, { s: '[  _ _  ]', mono: true }, 'No, it\'s not me'] : ['Are you trying to sign in?', 'Alder County', { s: '[ Approve ]   [ Deny ]', b: true }], { width: 210, icon: 'phone' }),
        V([Node('attacker', 'Attacker\'s screen', { cls: 'acc' }), Box(s.nm ? ['Number to enter:', { s: '47', size: 20, cls: 'bold' }] : ['Waiting for', 'approval…'], { w: 140, cls: 'acc' })], { gap: 6 }),
      ], { gap: 20, align: 'top' }),
      art: { title: 'KQL: many declined prompts for one user', lang: 'kql', body: 'SigninLogs\n| where TimeGenerated > ago(1h)\n| where ResultType == "500121"\n| where tostring(Status.additionalDetails) ==\n    "MFA denied; user declined the authentication"\n| summarize Declined = count()\n    by UserPrincipalName, bin(TimeGenerated, 10m)\n| where Declined > 9      // Splunk\'s threshold' },
      note: 'Splunk\'s detection uses error 500121 with the detail "MFA denied; user declined the authentication" and alerts on more than 9 in 10 minutes[^splunk]. CISA notes that denied prompts can mean the user\'s password is already compromised[^cisanm]. In the 2022 Uber breach, a contractor accepted one of many repeated prompts[^uber].',
    });

    const SIMNET = (f) => ({
      nodes: {
        atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', cls: 'acc' },
        carrier: { at: [1, 0], icon: 'tower', label: 'Mobile carrier', cls: f >= 1 ? 'acc' : '' },
        phone: { at: [2, 0], icon: 'phone', label: 'jlee\'s phone', sub: f >= 1 ? 'no service' : '(916) 555-0143', cls: f >= 1 ? 'off' : '' },
        sim: { at: [0, 1], icon: 'phone', label: 'Attacker\'s SIM', sub: f >= 1 ? 'now (916) 555-0143' : '', cls: f >= 1 ? 'acc' : 'off' },
        login: { at: [1, 1], icon: 'server', label: 'County sign-in', cls: f >= 2 ? 'acc' : '' },
      },
      links: [
        { a: 'atk', b: 'carrier', label: 'I\'m jlee, new SIM', cls: 'acc', pkt: f === 0 ? 0.55 : null },
        { a: 'carrier', b: 'phone', dash: true, plain: true, cls: f >= 1 ? 'off' : '' },
        { a: 'carrier', b: 'sim', label: 'number moved', cls: f >= 1 ? 'acc' : 'ghost', pkt: f === 1 ? 0.5 : null },
        { a: 'login', b: 'sim', label: 'SMS code', cls: f >= 2 ? 'acc' : 'ghost', pkt: f === 2 ? 0.5 : null },
      ],
    });
    st({
      text: 'In a [[simswap|SIM swap]], the attacker talks the mobile carrier into moving the victim\'s phone number to a SIM card the attacker holds, and from then on every text-message code goes to the attacker[^aa23][^cisapr].',
      title: 'A SIM swap (example people and number)',
      frames: [
        { cap: 'The attacker calls the carrier, claiming to be jlee with a lost phone.' },
        { cap: 'The carrier moves the number to the attacker\'s SIM, and jlee\'s phone loses service.' },
        { cap: 'The county\'s sign-in, or its password reset, sends a code by text; it arrives on the attacker\'s phone.' },
      ],
      draw: (f) => Net(SIMNET(f), { cw: 140, rh: 112 }),
      note: 'CISA\'s Scattered Spider advisory reports the group convincing carriers to transfer numbers[^aa23]. The FBI received 971 SIM-swap complaints in 2025[^ic3].',
    });

    const HD = [
      ['idq', 'Ask for employee ID and manager\'s name', true, 'yes: found online or in old breaches'],
      ['video', 'Video call showing the ID badge', true, 'possibly: video and voice can be faked'],
      ['callback', 'Call back on the number in the HR record', false, 'no: the call reaches the real employee'],
      ['existing', 'Confirm through the employee\'s current MFA', false, 'no: the attacker does not have it'],
      ['manager', 'Manager confirms on a known channel', false, 'no: the manager has not heard of it'],
    ];
    st({
      text: 'Attackers phone the help desk as the employee, or phone the employee as the help desk, to get MFA reset or their own device enrolled; only checks that use something the caller cannot find online stop them[^aa23][^ms0909].',
      title: 'A caller asks the Alder County help desk to reset MFA (click a check)',
      state: { idq: true, video: false, callback: false, existing: false, manager: false },
      calc: (s) => {
        const stop = HD.find(([k, , passes]) => s[k] && !passes);
        return { out: stop ? `Stopped: ${stop[1].toLowerCase()}.` : 'The help desk resets MFA; the caller enrolls an authenticator app and signs in as the employee.' };
      },
      cap: '**{out}** In a 2024 Hong Kong case, an employee paid out $25 million after a video call with deepfaked colleagues[^arup].',
      draw: (f, s) => Table([['Check (click to turn on)', 'Can the caller pass it?'], ...HD.map(([k, lab, passes, why]) => [{ s: (s[k] ? '☑ ' : '☐ ') + lab, tog: k, cls: s[k] ? (passes ? 'acc' : 'blu') : '' }, { s: s[k] ? why : 'not asked', cls: s[k] ? '' : 'off' }])], { colW: [240, 196], size: 12 }),
      art: { title: 'KQL: MFA methods added to accounts this week', lang: 'kql', body: 'AuditLogs\n| where TimeGenerated > ago(7d)\n| where OperationName in ("User registered security info",\n                         "Admin registered security info")\n| extend Account = tostring(TargetResources[0].userPrincipalName)\n| project TimeGenerated, OperationName, Account, ResultReason' },
      note: 'Activity names from Microsoft\'s audit log reference[^audit]. Microsoft observed the attackers in its September 2026 campaign registering phone numbers, authenticator apps and software one-time-password tokens on taken-over accounts[^ms0909].',
    });

    const FIXED = { 7: [7, 3, 4, 7013], 8: [8, 2, 3, 8015] };
    const verTuple = (v) => v.replace('-', '.').split('.').map(Number);
    const older = (a, b) => { for (let i = 0; i < 4; i++) { if (a[i] !== b[i]) return a[i] < b[i]; } return false; };
    st({
      text: 'Some MFA bypasses are software flaws: in CVE-2026-19868, a SonicWall VPN set to use [[saml]] sign-in with MFA still accepted a password checked only by an [[ldap|LDAP, RADIUS or TACACS+]] server, and [[cisa]] confirmed attackers were exploiting it[^sonic][^kev].',
      title: 'An attacker with a valid password tries the VPN',
      state: { saml: true, alt: true, ver: '7.3.3-7015' },
      controls: [
        { k: 'saml', type: 'toggle', label: 'SAML sign-in (with MFA) on for SSL VPN' },
        { k: 'alt', type: 'toggle', label: 'An LDAP, RADIUS or TACACS+ server is also set up' },
        { k: 'ver', type: 'choice', label: 'Firmware', options: [['7.3.3-7015', 'Gen7 7.3.3-7015'], ['7.3.4-7013', 'Gen7 7.3.4-7013'], ['8.2.2-8015', 'Gen8 8.2.2-8015'], ['8.2.3-8015', 'Gen8 8.2.3-8015']] },
      ],
      calc: (s) => {
        const v = verTuple(s.ver), exposed = s.saml && s.alt && older(v, FIXED[v[0]]);
        const out = exposed ? 'Exposed: the password alone opens a VPN tunnel, skipping SAML and MFA.' : !s.saml ? 'Not affected by this flaw, but without SAML the VPN checks only what the LDAP or RADIUS server checks.' : !s.alt ? 'Not exposed: with no LDAP, RADIUS or TACACS+ server, SAML and MFA are the only way in (SonicWall\'s workaround).' : 'Not exposed: this firmware has the fix, so SAML and MFA are enforced.';
        return { exposed, out, py: exposed ? 'True' : 'False' };
      },
      cap: '**{out}**',
      draw: (f, s) => Net({
        nodes: {
          atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', sub: 'has a password', cls: 'acc' },
          vpn: { at: [1, 0], icon: 'vpn', label: 'SonicWall SSL VPN', cls: s.exposed ? 'acc' : '' },
          idp: { at: [2, 0], icon: 'cloud', label: 'SAML sign-in + MFA', cls: s.saml ? 'blu' : 'off' },
          ldap: { at: [1, 1], icon: 'server', label: 'LDAP or RADIUS', sub: 'password only', cls: s.alt ? (s.exposed ? 'acc' : '') : 'off' },
          net: { at: [2, 1], icon: 'building', label: 'County network', cls: s.exposed ? 'acc' : '' },
        },
        links: [
          { a: 'atk', b: 'vpn', label: 'password', cls: 'acc' },
          { a: 'vpn', b: 'idp', label: s.saml ? 'needs MFA' : 'off', cls: s.saml ? 'blu' : 'ghost' },
          { a: 'vpn', b: 'ldap', cls: s.alt ? (s.exposed ? 'acc' : '') : 'ghost', plain: !s.alt },
          { a: 'vpn', b: 'net', label: s.exposed ? 'tunnel' : '', cls: s.exposed ? 'acc' : 'ghost', pkt: s.exposed ? 0.6 : null },
        ],
      }, { cw: 146, rh: 116 }),
      art: {
        title: 'Python: is this VPN exposed?',
        lang: 'py',
        body: (s) => `FIXED = {7: (7, 3, 4, 7013), 8: (8, 2, 3, 8015)}   # first fixed builds, SNWLID-2026-0014\n\ndef exposed(version, saml_for_sslvpn, ldap_radius_or_tacacs):\n    v = tuple(int(p) for p in version.replace("-", ".").split("."))\n    return saml_for_sslvpn and ldap_radius_or_tacacs and v < FIXED[v[0]]\n\nprint(exposed("${s.ver}", ${s.saml ? 'True' : 'False'}, ${s.alt ? 'True' : 'False'}))   # ${s.py}`,
        hl: [6],
      },
      note: 'SonicWall lists Gen7 7.3.3-7015 and older and Gen8 8.2.2-8015 and older as affected, fixed in 7.3.4-7013 and 8.2.3-8015, and gives disabling LDAP, RADIUS and TACACS+ servers as a workaround[^sonic]. CISA added the flaw to the KEV catalog on November 6, 2026, with a deadline of November 20 for federal agencies[^kev][^kevfeed].',
    });
    q({
      q: 'Alder County uses push MFA with number matching. An employee types her password into a lookalike page and then types the two-digit number that page shows into her phone. What does the attacker now have?',
      choices: ['Nothing: number matching stops phishing', 'Her password and a signed-in session', 'Only her password'],
      a: 1,
      why: 'The lookalike page is a proxy: it shows the number from the real sign-in page, so she completes the real MFA and the proxy keeps the session cookie. CISA rates number matching as resistant to push spam, not to phishing[^cisapr].',
      hints: ['Number matching stops blind taps, not relayed sign-ins.', '', 'The proxy also captured the session the real site issued.'],
    });

    // ================================================================ 4
    ch('Passkeys: a sign-in bound to the real website');
    const PK_LANES = [['Browser', null, 'laptop'], ['Phishing proxy', null, 'attacker'], ['Real login', null, 'server']];
    const PK = [
      { a: 0, b: 1, label: 'opens link' },
      { a: 1, b: 2, label: 'start sign-in' },
      { a: 2, b: 1, label: 'challenge', ret: true },
      { a: 1, b: 0, label: 'sign as alder-county' },
      { a: 0, b: 0, self: 'SecurityError' },
      { a: 1, b: 0, label: 'sign as own domain' },
      { a: 0, b: 0, self: 'no passkey for it' },
      { a: 2, b: 2, self: 'nothing to accept', left: true },
    ];
    const PK_UPTO = [0, 2, 3, 4, 6, 7];
    st({
      text: 'A [[passkey]] cannot be relayed: the browser itself checks which website is asking, and a passkey made for `alder-county.example` will not sign for a page outside alder-county.example and its subdomains, unless the real site itself lists that page as a related origin[^webauthn][^cisapr].',
      title: 'The same proxy attack against a passkey',
      frames: [
        { cap: 'The employee opens the phishing link; the page comes from alder-county-login.example.net.', hl: [] },
        { cap: 'The proxy starts a real sign-in and receives the real site\'s random challenge.', hl: [] },
        { cap: 'The proxy\'s page asks the browser to sign the challenge for the RP ID alder-county.example.', hl: [] },
        { cap: 'The browser sees that alder-county.example is not the page\'s domain or a parent of it, and refuses with a SecurityError.', hl: [] },
        { cap: 'If the page asks for its own domain instead, there is no passkey to use: passkeys are stored per website. Even a signature would name the phishing origin.', hl: [3] },
        { cap: 'The real site never receives a valid signature, so it does not issue a session cookie.', hl: [] },
      ],
      draw: (f) => Seq(PK_LANES, PK.slice(0, PK_UPTO[f] + 1), PK_UPTO[f]),
      art: { title: 'clientDataJSON: written by the browser, then signed (example)', lang: 'json', body: '{\n  "type": "webauthn.get",\n  "challenge": "q7Lw3Xx0kPAc9bVn",\n  "origin": "https://alder-county-login.example.net",\n  "crossOrigin": false\n}' },
    });

    const PAGES = {
      real: ['https://login.alder-county.example', true],
      look: ['https://alder-county-login.example.net', false],
      sub: ['https://old.alder-county.example', true],
    };
    st({
      text: 'The real site checks the same facts on its side: it accepts the signed data only if the browser-reported origin is exactly `https://login.alder-county.example` and the hash of the [[rpid|RP ID]] matches[^webauthn].',
      title: 'Where is the sign-in page?',
      state: { page: 'sub', strict: true },
      controls: [
        { k: 'page', type: 'choice', label: 'Page', options: [['real', 'login.alder-county.example'], ['look', 'alder-county-login.example.net'], ['sub', 'old.alder-county.example (taken over)']] },
        { k: 'strict', type: 'toggle', label: 'Server checks the exact origin' },
      ],
      calc: (s) => {
        const [origin, browserOk] = PAGES[s.page];
        const originOk = origin === PAGES.real[0];
        const pass = browserOk && (originOk || !s.strict);
        const out = !browserOk ? 'The browser refuses before anything is signed.' : pass ? (originOk ? 'Accepted: the right site, the right passkey.' : 'Accepted, wrongly: a forgotten subdomain the attacker took over could use the passkey.') : 'Rejected by the server: the origin is not the expected sign-in page.';
        const py = (s.strict && !originOk ? 'reject: origin is ' + origin : 'pass: next, verify the signature with the stored public key') + (browserOk ? '' : '  (in reality the browser refused first)');
        return { origin, browserOk, originOk, pass, out, py };
      },
      cap: '**{out}**',
      draw: (f, s) => V([
        Box(['Browser: is alder-county.example the page\'s domain', 'or a parent of it?'], { w: 400, size: 12.5, cls: s.browserOk ? 'blu' : 'acc', sub: s.browserOk ? 'yes: the passkey may sign' : 'no: SecurityError, nothing signed' }),
        Arrow({ dir: 'down', len: 26 }),
        Box(['Server: origin == https://login.alder-county.example?'], { w: 400, size: 12.5, cls: !s.browserOk ? 'off' : !s.strict ? 'ghost' : s.originOk ? 'blu' : 'acc', sub: !s.browserOk ? 'never reached' : !s.strict ? 'not checked' : s.originOk ? 'yes' : 'no: ' + s.origin }),
        Arrow({ dir: 'down', len: 26 }),
        Box(s.pass ? 'Session issued' : 'No session', { w: 200, cls: s.pass ? (s.originOk ? 'blu' : 'acc') : 'ink' }),
      ], { gap: 2 }),
      art: {
        title: 'Python: the server-side checks (WebAuthn §7.2, without the signature step)',
        lang: 'py',
        body: (s) => `import hashlib, json\n\nRP_ID = "alder-county.example"\nEXPECTED_ORIGIN = "https://login.alder-county.example"\n\ndef check(client_data_json, auth_data, challenge):\n    c = json.loads(client_data_json)\n    if c["type"] != "webauthn.get":\n        return "reject: wrong type"\n    if c["challenge"] != challenge:\n        return "reject: wrong challenge"\n` +
          (s.strict ? '    if c["origin"] != EXPECTED_ORIGIN:\n        return "reject: origin is " + c["origin"]\n' : '    # (origin not checked)\n') +
          `    if auth_data[:32] != hashlib.sha256(RP_ID.encode()).digest():\n        return "reject: passkey belongs to another site"\n    if not auth_data[32] & 0x01:                     # UP flag: user present\n        return "reject: user not present"\n    return "pass: next, verify the signature with the stored public key"\n\nauth_data = hashlib.sha256(RP_ID.encode()).digest() + bytes([0x05, 0, 0, 0, 42])\nclient_data = json.dumps({"type": "webauthn.get", "challenge": "q7Lw3Xx0kPAc9bVn",\n                          "origin": "${s.origin}"})\nprint(check(client_data, auth_data, "q7Lw3Xx0kPAc9bVn"))\n# ${s.py}`,
        hl: (s) => (s.strict ? [11, 12] : [11]),
      },
      note: 'Python\'s standard library does not include ECDSA, so the code stops before the signature check, which a real server must still do, followed by the signature-counter check. A browser allows a passkey for alder-county.example on any subdomain, which is why a taken-over subdomain is dangerous and why the server should compare the exact origin[^webauthn].',
    });

    const GAPS = [
      ['Session cookie stolen by an infostealer', 'The passkey protects the sign-in, not the session that follows; a copied cookie works until it expires or is revoked[^lumma].', 'Revoke sessions on any infection; prefer short sessions and device-bound tokens for sensitive apps.'],
      ['Weaker methods still allowed', 'If SMS or push is still enabled on the account, a phishing page can ask for that method instead, and the passkey never comes into play.', 'Require phishing-resistant MFA for the account, at least for administrators, finance and the help desk[^castrength].'],
      ['Help desk resets MFA for a caller', 'A reset or a newly added device replaces the passkey; attackers in 2026 registered their own methods after help-desk calls[^ms0909].', 'Verify callers through the HR-record phone number or the existing method.'],
      ['Device code or consent phishing', 'The victim signs in on Microsoft\'s real page, so the passkey signs correctly, but the tokens go to the attacker\'s device or app; Microsoft saw passkey-themed lures lead to device code sign-ins[^ms0909][^storm].', 'Block the device code flow where it is not needed; restrict user consent to verified apps.'],
    ];
    st({
      text: 'Passkeys stop fake login pages but not attacks before or after the sign-in: stolen session cookies, fallback to weaker methods, help-desk resets, and [[devicecode|device code]] or consent phishing. Click a gap.',
      title: 'What a passkey does not stop',
      state: { gap: 3 },
      cap: (s) => `${GAPS[s.gap][1]} **Fix:** ${GAPS[s.gap][2]}`,
      draw: (f, s) => Doc('Gaps around a passkey sign-in', GAPS.map((g, i) => ({ s: (i === s.gap ? '▸ ' : '   ') + g[0], set: ['gap', i], cls: i === s.gap ? 'acc' : '', b: i === s.gap })), { width: 400, icon: 'key' }),
    });
    q({
      q: 'An employee with a passkey opens a perfect copy of the county sign-in page at alder-county-login.example.net, which relays everything to the real site. What happens?',
      choices: ['The passkey signs and the attacker gets a session', 'The browser refuses, because alder-county.example is not that page\'s domain or a parent of it', 'The real site blocks the sign-in because the proxy\'s IP address is foreign'],
      a: 1,
      why: 'WebAuthn makes the browser compare the RP ID with the page\'s actual domain before the authenticator signs anything, so the relay has nothing to pass on[^webauthn].',
      hints: ['The browser, not the user, checks the domain.', '', 'The decision does not depend on IP addresses.'],
    });

    // ================================================================ 5
    ch('After the sign-in: tokens, consent and device codes');
    const FOOT = [
      ['The password', { reset: 'closed' }],
      ['Refresh tokens and session cookies', { reset: 'partly', revoke: 'closed' }],
      ['Access tokens already issued', {}],
      ['Authenticator app the attacker registered', { methods: 'closed' }],
      ['Consent grant for the attacker\'s mail app', { revoke: 'partly', consent: 'closed' }],
    ];
    const ACTS = [['reset', 'Reset the password'], ['revoke', 'Revoke sessions'], ['methods', 'Remove unknown MFA methods'], ['consent', 'Revoke the app\'s consent']];
    st({
      text: 'After a takeover, a password reset alone can leave the attacker inside: [[refreshtoken|refresh tokens]], a registered authenticator app and an app consent each need their own action[^rt][^revoke][^ms0909].',
      title: 'What still works for the attacker after each action',
      state: { reset: true, revoke: false, methods: false, consent: false },
      controls: ACTS.map(([k, label]) => ({ k, type: 'toggle', label })),
      calc: (s) => {
        const status = FOOT.map(([, by]) => { const r = Object.keys(by).filter((k) => s[k]).map((k) => by[k]); return r.includes('closed') ? 'closed' : r.includes('partly') ? 'partly' : 'open'; });
        return { status, open: status.filter((x) => x !== 'closed').length };
      },
      cap: (s) => `${s.open} of 5 footholds are not fully closed. ` + (s.status[2] === 'open' ? 'Access tokens already issued stay valid until they expire, about an hour by default, unless the app supports continuous access evaluation[^revoke].' : ''),
      draw: (f, s) => Table([['Attacker\'s foothold', 'Status'], ...FOOT.map(([name], i) => [name, { s: { closed: 'closed', partly: 'partly closed', open: i === 2 ? 'open until it expires (~1 h)' : 'open' }[s.status[i]], cls: { closed: 'blu', partly: '', open: 'acc' }[s.status[i]] }])], { colW: [250, 180], size: 12 }),
      art: {
        title: 'Microsoft Graph v1.0 calls for each action ({upn} = jlee@alder-county.example)',
        lang: 'text',
        body: 'POST   /users/{upn}/revokeSignInSessions\nGET    /users/{upn}/authentication/methods\nDELETE /users/{upn}/authentication/softwareOathMethods/{id}\nDELETE /oAuth2PermissionGrants/{id}',
        hl: (s) => [s.revoke && 0, s.methods && 1, s.methods && 2, s.consent && 3].filter((x) => x !== false),
      },
      note: 'An admin password reset in the Entra admin center revokes refresh tokens from password sign-ins and from passwordless sign-ins in apps on the user\'s device, but browser cookies from passwordless sign-ins and tokens issued to confidential clients, such as a consented web app, stay alive, so it is "partly"[^rt]. Revoking sessions invalidates all refresh tokens, including the consented app\'s, but the grant itself stays until it is deleted[^graphapi].',
    });

    st({
      text: 'In [[oauthconsent|consent phishing]], the link leads to Microsoft\'s real sign-in and a real consent screen; the user clicks Accept, and the attacker\'s app receives tokens to read mail without ever learning the password[^consent][^scopes].',
      title: 'The consent screen the user sees (simplified example)',
      state: { verified: false },
      controls: [{ k: 'verified', type: 'toggle', label: 'Users may consent only to apps from verified publishers' }],
      cap: (s) => s.verified
        ? 'The unverified app needs an administrator\'s approval, which is Microsoft\'s recommended setting; the request goes to the admin consent workflow if it is turned on[^consent].'
        : 'By default, users may consent to apps that ask for permissions not requiring an administrator, such as reading their own mailbox[^consent]. `offline_access` appears as "Maintain access to data you have given it access to" and gives the app a refresh token[^scopes].',
      draw: (f, s) => Doc('login.microsoftonline.com', s.verified
        ? [{ s: 'Need admin approval', b: true }, 'Alder Docs Viewer', { s: 'unverified', dim: true }, 'Alder Docs Viewer needs permission to access resources in your organization that only an admin can grant.', '', { s: '[ Return to the application ]', mono: true }]
        : [{ s: 'Permissions requested', b: true }, 'Alder Docs Viewer', { s: 'unverified', dim: true }, 'This app would like to:', { s: '• Read user mail', cls: 'acc' }, { s: '• Maintain access to data you have given it access to', cls: 'acc' }, '', { s: '[ Cancel ]      [ Accept ]', mono: true }],
      { width: 380, icon: 'lock', tag: s.verified ? 'blocked' : 'real Microsoft page', tagCls: s.verified ? 'blu' : 'acc' }),
      art: { title: 'The link in the phishing email (example)', lang: 'text', body: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize\n  ?client_id=7d3c1a52-0e4b-4f6d-9a8e-2b5f1c9e0d14\n  &response_type=code\n  &redirect_uri=https://docs-viewer.example.net/callback\n  &scope=Mail.Read%20offline_access', hl: [4] },
    });

    const DC_LANES = [['Attacker', null, 'attacker'], ['Employee', null, 'user'], ['Microsoft', null, 'cloud']];
    const DC = [
      { a: 0, b: 2, label: 'request device code' },
      { a: 2, b: 0, label: 'user_code WDJB-MJHT', ret: true },
      { a: 0, b: 1, label: 'Teams invite + code' },
      { a: 1, b: 2, label: 'code, sign-in, MFA' },
      { a: 0, b: 2, label: 'poll for token' },
      { a: 2, b: 0, label: 'access + refresh token', ret: true },
      { a: 0, b: 2, label: 'read mail via Graph' },
    ];
    st({
      text: 'In [[devicecode|device code phishing]], the attacker starts a sign-in meant for TVs and printers, sends the employee the code, and the employee types it into Microsoft\'s real page and completes MFA, which hands the tokens to the attacker[^storm][^rfc8628].',
      title: 'Device code phishing',
      frames: [
        { cap: 'The attacker asks Microsoft to start a device sign-in, as a smart TV would.', hl: [] },
        { cap: 'Microsoft returns a short user code, which expires after a set time, and a device code that only the attacker holds.', hl: [2, 5] },
        { cap: 'The attacker sends the code in a fake Teams meeting invitation, as Storm-2372 did from August 2024[^storm].', hl: [2] },
        { cap: 'The employee enters the code at Microsoft\'s real device login page and signs in, with MFA or even a passkey.', hl: [3, 4] },
        { cap: 'Meanwhile the attacker\'s script polls Microsoft every few seconds with the device code.', hl: [7] },
        { cap: 'Microsoft sends the access and refresh tokens to the attacker, because the attacker started the flow.', hl: [] },
        { cap: 'Storm-2372 then searched mailboxes through Graph for words such as username, password, credentials, ministry and gov[^storm].', hl: [] },
      ],
      draw: (f) => Seq(DC_LANES, DC.slice(0, f + 1), f),
      art: { title: 'Device authorization response (RFC 8628 §3.2 example)', lang: 'json', body: '{\n  "device_code": "GmRhmhcxhwAzkoEqiMEg_DnyEysNkuNhszIySk9eS",\n  "user_code": "WDJB-MJHT",\n  "verification_uri": "https://example.com/device",\n  "verification_uri_complete": "https://example.com/device?user_code=WDJB-MJHT",\n  "expires_in": 1800,\n  "interval": 5\n}' },
      note: 'Every successful device code sign-in appears in SigninLogs with `AuthenticationProtocol` set to `deviceCode`, so a county that rarely uses the flow can alert on each one[^signin].',
    });

    st({
      text: 'Attackers who get in pace the theft: Microsoft saw them collect SharePoint and OneDrive files, and in some cases Exchange email through REST APIs, at fewer than 1,000 files or emails in any hour, for hours or days[^ms0909], so an alert set at 1,000 an hour never fires.',
      title: 'An attacker\'s pace against a volume alert (example)',
      state: { rate: 900, hours: 48, thr: 1000 },
      controls: [
        { k: 'rate', type: 'range', min: 100, max: 5000, step: 100, label: 'Items copied per hour' },
        { k: 'hours', type: 'range', min: 1, max: 96, step: 1, label: 'Hours', fmt: (v) => v + ' h' },
        { k: 'thr', type: 'range', min: 500, max: 5000, step: 100, label: 'Alert above (items per hour)' },
      ],
      calc: (s) => ({ total: s.rate * s.hours, fires: s.rate > s.thr ? 'fires in the first hour' : 'never fires' }),
      cap: 'At {rate} items an hour for {hours}, the attacker copies {total} items, and the alert {fires}.',
      draw: (f, s) => Bars([{ label: 'Attacker, per hour', v: s.rate, text: s.rate.toLocaleString('en-US'), cls: s.rate > s.thr ? 'blu' : 'acc' }, { label: 'Alert threshold', v: s.thr, text: s.thr.toLocaleString('en-US') }], { max: 5000, width: 260, rh: 28 }),
      art: {
        title: 'KQL: heavy readers in Microsoft Graph activity logs',
        lang: 'kql',
        body: (s) => `MicrosoftGraphActivityLogs\n| where TimeGenerated > ago(1d)\n    and RequestMethod == "GET"\n| where RequestUri has_any ("/messages", "/drive")\n| summarize Requests = count()\n    by UserId, IPAddress, bin(TimeGenerated, 1h)\n| where Requests > ${s.thr}  // example threshold`,
        hl: [6],
      },
      note: 'This table records only [[graphapi|Microsoft Graph]] requests, so mail copied through Exchange REST APIs needs the mailbox audit log as well. A context rule catches what a volume rule misses: reads from an IP address or ASN the account has never used, soon after a new MFA method was registered. Column names from Microsoft\'s reference[^graphlogs].',
    });
    q({
      q: 'Alder County confirms that jlee\'s account was taken over through an AiTM page and that the attacker registered an authenticator app. The help desk resets jlee\'s password. What is still open?',
      choices: ['Nothing: a password reset signs everyone out everywhere', 'The attacker\'s authenticator app stays registered until someone removes it', 'Only the access token, for 90 days'],
      a: 1,
      why: 'A password reset does not remove registered MFA methods; Microsoft\'s guidance is to revoke sessions and remove unauthorized methods as well[^ms0909][^revoke].',
      hints: ['Resets do not touch the list of registered methods.', '', 'Access tokens last about an hour; 90 days is the refresh token\'s typical lifetime.'],
    });

    // ================================================================ 6
    ch('Watching sign-ins and setting Conditional Access');
    const FIELDS = [
      ['TimeGenerated', '2026-12-08T16:06:40Z', 'When the sign-in happened, in UTC.'],
      ['UserPrincipalName', 'jlee@alder-county.example', 'The account. Group by it to see one person\'s sign-ins across apps and addresses.'],
      ['IPAddress', '198.51.100.77', 'Where the request came from. Compare with the user\'s usual addresses and with other users\' failures.'],
      ['AutonomousSystemNumber', '64500', 'The network that owns the address. A first sign-in from a hosting provider\'s ASN deserves a look; 64500 is reserved for documentation[^rfc5398].'],
      ['AppDisplayName', 'Office 365 Exchange Online', 'The app signed in to. Mail is the usual target of payment fraud.'],
      ['ResultType', '0', 'The result code: 0 is success, 50126 a wrong password, 500121 a failed or declined MFA step, 53003 blocked by Conditional Access[^errcodes][^splunk].'],
      ['AuthenticationRequirement', 'multiFactorAuthentication', 'Whether the sign-in needed one factor or several.'],
      ['AuthenticationProtocol', 'none', 'How the user authenticated; deviceCode here means the device code flow.'],
      ['ConditionalAccessStatus', 'success', 'Whether Conditional Access policies applied and passed: success, failure or notApplied.'],
      ['SessionId', '5d1c9a7e-…', 'The sign-in session. The same session ID from two addresses minutes apart suggests a stolen cookie.'],
    ];
    st({
      text: 'Each [[entra|Entra ID]] sign-in writes a record to the `SigninLogs` table, whose fields answer who signed in, from which address and network, to which app, with what result and how they authenticated[^signin]. Click a field.',
      title: 'One SigninLogs record (example values)',
      state: { fi: 3 },
      cap: (s) => `**${FIELDS[s.fi][0]}**: ${FIELDS[s.fi][2]}`,
      draw: (f, s) => Table([['Field', 'Value'], ...FIELDS.map(([k, v], i) => [{ s: k, mono: true, set: ['fi', i] }, { s: v, mono: true, set: ['fi', i] }])], { colW: [196, 230], size: 11.5, hi: { [s.fi + 1]: 'acc' } }),
      art: {
        title: 'The same record as JSON',
        lang: 'json',
        body: '{\n' + FIELDS.map(([k, v], i) => `  "${k}": ${k === 'AutonomousSystemNumber' ? v : '"' + v + '"'}${i < FIELDS.length - 1 ? ',' : ''}`).join('\n') + '\n}',
        hl: (s) => [s.fi + 1],
      },
    });

    const CA_ATTACKS = [
      ['Password spray finds Winter2026!', (s) => (s.mfa ? 'blocked: MFA required' : s.pr ? 'blocked: needs a phishing-resistant method' : 'token issued')],
      ['AiTM page relays password and push', (s) => (s.pr ? 'blocked: needs a phishing-resistant method' : 'token issued')],
      ['Device code phishing; user signs in with a passkey', (s) => (s.dc ? 'blocked: device code flow not allowed' : 'token issued')],
    ];
    const CA_JSON = {
      mfa: '  { "displayName": "Require MFA for all users",\n    "state": "enabled",\n    "grantControls": { "operator": "OR", "builtInControls": ["mfa"] } }',
      pr: '  { "displayName": "Require phishing-resistant MFA",\n    "state": "enabled",\n    "grantControls": { "authenticationStrength": "Phishing-resistant MFA" } }',
      dc: '  { "displayName": "Block device code flow",\n    "state": "enabled",\n    "conditions": { "authenticationFlows": { "transferMethods": "deviceCodeFlow" } },\n    "grantControls": { "operator": "OR", "builtInControls": ["block"] } }',
    };
    st({
      text: '[[condaccess|Conditional Access]] policies decide at each sign-in what the user must prove; turn on three policies and see which of three attacks still gets a token[^castrength][^caflows].',
      title: 'Three attacks against Alder County\'s policies (example)',
      state: { mfa: true, pr: false, dc: false },
      controls: [
        { k: 'mfa', type: 'toggle', label: 'Require MFA' },
        { k: 'pr', type: 'toggle', label: 'Require phishing-resistant MFA' },
        { k: 'dc', type: 'toggle', label: 'Block device code flow' },
      ],
      calc: (s) => ({ left: CA_ATTACKS.filter(([, r]) => r(s) === 'token issued').length }),
      cap: (s) => `${s.left} of 3 attacks still get a token. ` + (s.left === 0 ? 'Each policy closes a different path.' : 'Phishing-resistant MFA does not stop device code phishing, because the user really does sign in on Microsoft\'s page.'),
      draw: (f, s) => Table([['Attack', 'Result'], ...CA_ATTACKS.map(([a, r]) => { const v = r(s); return [a, { s: v, cls: v === 'token issued' ? 'acc' : 'blu' }]; })], { colW: [230, 200], size: 12 }),
      art: {
        title: 'Enabled policies (simplified Microsoft Graph JSON)',
        lang: 'json',
        body: (s) => { const on = ['mfa', 'pr', 'dc'].filter((k) => s[k]); return on.length ? '[\n' + on.map((k) => CA_JSON[k]).join(',\n') + '\n]' : '[]'; },
      },
      note: 'The built-in phishing-resistant strength allows FIDO2 security keys, Windows Hello for Business or platform credentials, and multifactor certificate-based authentication[^castrength]. The device code condition is the `transferMethods` value `deviceCodeFlow`[^caflows].',
    });

    const DETS = {
      spray: ['Password spray', 'SigninLogs\n| where TimeGenerated > ago(1h) and ResultType == "50126"\n| summarize Users = dcount(UserPrincipalName), Fails = count() by IPAddress\n| where Users >= 5            // example threshold', [['IPAddress', 'Users', 'Fails'], ['203.0.113.45', '11', '11']]],
      mfa: ['New MFA method, then sign-in', 'let added = AuditLogs\n| where TimeGenerated > ago(1d)\n| where OperationName in ("User registered security info", "Admin registered security info")\n| project Added = TimeGenerated, UPN = tostring(TargetResources[0].userPrincipalName);\nSigninLogs\n| where TimeGenerated > ago(1d) and ResultType == "0"\n| join kind=inner added on $left.UserPrincipalName == $right.UPN\n| where TimeGenerated between (Added .. (Added + 1h))\n| summarize IPs = make_set(IPAddress), ASNs = make_set(AutonomousSystemNumber) by UserPrincipalName, Added', [['UserPrincipalName', 'IPs', 'ASNs'], ['jlee@alder-county.example', '198.51.100.77', '64500']]],
      dc: ['Device code sign-in', 'SigninLogs\n| where TimeGenerated > ago(7d)\n| where AuthenticationProtocol == "deviceCode" and ResultType == "0"\n| project TimeGenerated, UserPrincipalName, IPAddress, AppDisplayName', [['UserPrincipalName', 'IPAddress', 'AppDisplayName'], ['akim@alder-county.example', '192.0.2.88', 'Microsoft Office']]],
      consent: ['Consent to an app', 'AuditLogs\n| where TimeGenerated > ago(7d)\n| where OperationName == "Consent to application"\n| project TimeGenerated, By = tostring(InitiatedBy.user.userPrincipalName),\n          App = tostring(TargetResources[0].displayName)', [['By', 'App'], ['mruiz@alder-county.example', 'Alder Docs Viewer']]],
    };
    st({
      text: 'Four [[kql|KQL]] queries catch the attacks in this lesson: a password spray, a new MFA method followed by a sign-in, a successful device code sign-in, and a user consenting to an app[^signin][^audit].',
      title: 'Example output',
      state: { det: 'mfa' },
      controls: [{ k: 'det', type: 'choice', label: 'Detection', options: Object.entries(DETS).map(([k, v]) => [k, v[0]]) }],
      cap: (s) => ({ spray: 'One address failed against 11 accounts in an hour.', mfa: 'An hour after jlee\'s account got a new MFA method, it signed in from an address and network the analyst should compare with jlee\'s usual ones.', dc: 'A device code sign-in by a user who has no reason to use one deserves a call to the user.', consent: 'A user granted mail access to an app nobody in IT recognizes.' }[s.det]),
      draw: (f, s) => Table(DETS[s.det][2].map((r, i) => r.map((c) => (i ? { s: c, mono: true } : c))), { size: 12, maxCol: 220 }),
      art: { title: 'KQL', lang: 'kql', body: (s) => DETS[s.det][1] },
    });
    q({
      q: 'An employee signs in with a passkey on Microsoft\'s real device login page after typing a code that a "colleague" sent in Teams. Which Conditional Access policy would have stopped the attacker from getting a token?',
      choices: ['Require MFA', 'Require phishing-resistant MFA', 'Block device code flow'],
      a: 2,
      why: 'The employee satisfied both MFA policies on Microsoft\'s real page; only blocking the device code flow refuses to issue the token[^caflows][^storm].',
      hints: ['The passkey counts as MFA.', 'A passkey is phishing-resistant, and it signed in on the real page.', ''],
    });

    // ================================================================ 7
    ch('Under the hood: one-time codes and passkey bytes', { detail: true });
    st({
      text: 'A [[totp|TOTP]] code is an HMAC of the current 30-second window number, keyed with a secret the app and server share; {s} seconds after 08:00 UTC on December 17, 2026, the window is {ctr} and the code is {code}[^rfc6238].',
      title: 'HMAC-SHA-1 of the window number (20 bytes)',
      state: { s: 7 },
      controls: [{ k: 's', type: 'range', min: 0, max: 119, step: 1, label: 'Seconds after 08:00:00 UTC', fmt: (v) => v + ' s' }],
      calc: (s) => { const r = totp(T0 + s.s); return { ...r, t: T0 + s.s, binS: r.bin.toLocaleString('en-US') }; },
      cap: 'The last byte\'s low 4 bits give the offset {off}; the 4 bytes from there, with the top bit cleared, make {binS}, and its last 6 digits are the code {code}. The code changes every 30 seconds.',
      draw: (f, s) => {
        const m = s.mac.map(hx), fields = [];
        if (s.off > 0) fields.push({ b: m.slice(0, s.off), cls: 'off' });
        fields.push({ b: m.slice(s.off, s.off + 4), label: `bytes ${s.off}–${s.off + 3}`, sub: 'the code comes from here', cls: 'acc' });
        if (s.off + 4 < 19) fields.push({ b: m.slice(s.off + 4, 19), cls: 'off' });
        fields.push({ b: m[19], label: 'last byte', sub: `low 4 bits = ${s.off}`, cls: 'blu' });
        return V([Fixed(Bytes(fields, { perRow: 10, bw: 36 }), 430), T(`${s.binS} mod 1,000,000 = ${s.code}`, { size: 15, mono: true, cls: 'bold' })], { gap: 4 });
      },
      art: {
        title: 'Python: one TOTP code',
        lang: 'py',
        body: (s) => `import hmac, hashlib, struct\n\nsecret = b"12345678901234567890"     # the RFC 6238 test secret\nt = ${s.t}                       # 2026-12-17 08:0${Math.floor(s.s / 60)}:${String(s.s % 60).padStart(2, '0')} UTC, in Unix seconds\ncounter = t // 30                    # ${s.ctr}\nmac = hmac.new(secret, struct.pack(">Q", counter), hashlib.sha1).digest()\noffset = mac[-1] & 0x0F              # ${s.off}\ncode = struct.unpack(">I", mac[offset:offset + 4])[0] & 0x7FFFFFFF\nprint(f"{code % 10**6:06d}")          # ${s.code}`,
        hl: [3, 4, 8],
      },
      note: 'Because the code depends only on the secret and the clock, anyone who learns a code, such as a phishing page or a caller, can use it within the same window, and anyone who copies the shared secret can compute every future code.',
    });

    const AD = {
      key: { flags: 0x05, count: [0, 0, 0, 42], name: 'Security key (device-bound)' },
      synced: { flags: 0x1d, count: [0, 0, 0, 0], name: 'Synced passkey' },
    };
    const RPH = '64b760714a7cf14967b36196347c70391cf9828913a85fbba587bbbf0fde4771';
    const FLAGBITS = [['UP', 0, 'user present'], ['UV', 2, 'user verified (PIN or biometric)'], ['BE', 3, 'backup eligible (can sync)'], ['BS', 4, 'backed up (synced now)'], ['AT', 6, 'credential data attached'], ['ED', 7, 'extension data attached']];
    st({
      text: 'At sign-in the authenticator signs 37 bytes of [[authdata|authenticator data]] (the SHA-256 hash of the [[rpid|RP ID]], one byte of flags and a 4-byte signature counter) together with the hash of clientDataJSON; the flags show if the user was present and verified[^webauthn].',
      title: 'Authenticator data for alder-county.example',
      state: { kind: 'synced', field: 1 },
      controls: [{ k: 'kind', type: 'choice', label: 'Authenticator', options: [['key', 'Security key'], ['synced', 'Synced passkey']] }],
      calc: (s) => {
        const a = AD[s.kind];
        return { flagsHex: hx(a.flags), bits: a.flags.toString(2).padStart(8, '0'), cnt: a.count[3], ...a };
      },
      cap: (s) => [
        'The first 32 bytes are SHA-256("alder-county.example"); the server compares them with its own RP ID, so a passkey made for another site fails.',
        `Flags {flagsHex} = {bits} in binary. ` + (s.kind === 'synced' ? 'BE and BS are set: the passkey can sync and has been backed up, so it exists on other devices too.' : 'BE is clear: this is a single-device credential, so the private key cannot be synced to another device.'),
        s.cnt ? 'The counter is 42 and must rise at every sign-in; a lower value suggests a cloned key.' : 'The counter is 0: the authenticator does not implement one, which the specification allows.',
      ][s.field],
      draw: (f, s) => V([
        Bytes([
          { b: ['64', 'b7', '60', '71', '…', '0f', 'de', '47', '71'], label: 'rpIdHash', sub: '32 bytes', set: ['field', 0] },
          { b: s.flagsHex, label: 'flags', sub: s.bits, set: ['field', 1] },
          { b: s.count.map(hx), label: 'signCount', sub: String(s.cnt), set: ['field', 2] },
        ], { on: s.field, perRow: 14, bw: 30 }),
        Table([['Bit', 'Flag', 'Meaning', 'Value'], ...FLAGBITS.map(([n, b, m]) => { const v = (s.flags >> b) & 1; return [String(b), { s: n, mono: true }, m, { s: String(v), mono: true, cls: v ? 'blu' : '' }]; })], { colW: [40, 50, 250, 56], size: 12 }),
      ], { gap: 8 }),
      art: {
        title: 'Python: decode authenticator data',
        lang: 'py',
        body: (s) => `import hashlib, struct\n\nauth_data = bytes.fromhex(\n    "${RPH}"\n    "${s.flagsHex}"\n    "${s.count.map(hx).join('')}")\nrp_id_hash, flags = auth_data[:32], auth_data[32]\nsign_count = struct.unpack(">I", auth_data[33:37])[0]\nprint(rp_id_hash == hashlib.sha256(b"alder-county.example").digest())   # True\nprint({name: flags >> bit & 1 for name, bit in [("UP", 0), ("UV", 2), ("BE", 3), ("BS", 4)]})\n# ${JSON.stringify({ UP: s.flags & 1, UV: (s.flags >> 2) & 1, BE: (s.flags >> 3) & 1, BS: (s.flags >> 4) & 1 }).replace(/"/g, "'").replace(/,/g, ', ').replace(/:/g, ': ')}\nprint(sign_count)   # ${s.cnt}`,
        hl: (s) => [[3], [4], [5]][s.field],
      },
    });
    q({
      q: 'A manager asks why the county should buy security keys when everyone already has push MFA with number matching. Answer in three sentences.',
      a: 'Push with number matching stops push spam but not a phishing proxy, which shows the real number and keeps the session cookie; CISA rates it vulnerable to phishing. A security key or passkey signs only for the real domain, so a lookalike page gets nothing usable. Start with administrators, the help desk and finance staff, and turn off weaker methods for them so attackers cannot fall back.',
    });
    q({
      q: 'A county account signs in from an unfamiliar ASN ten minutes after "User registered security info" appears for it. What do you do in the first hour?',
      a: 'Treat it as a takeover until disproved. Call the user on the phone number in the HR record, not one from the ticket, and ask whether they added a method. If not: revoke sessions, remove the new method, reset the password, revoke unfamiliar app consents, check mailbox rules, and search Graph and mail logs for what the session read; then look for other accounts that signed in from the same address or ASN.',
    });
  },
});
