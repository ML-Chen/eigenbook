// ------------------------------------------------------------------ the course: tracks and lessons, most important first
const INTRO = 'Cybersecurity for California state and local government, most important first. Drag the numbers, flip the switches and click the diagrams: every picture and every line of code recomputes as you go.';
const FOOTNOTE = 'Written December 2026. News claims cite their sources; numbers marked "example" belong to made-up scenarios.';
const TRACKS = [
  { id: 'start', title: 'Start here' },
  { id: 'threats', title: 'Core threats' },
  { id: 'respond', title: 'Respond and coordinate' },
  { id: 'ot', title: 'Industrial control systems' },
  { id: 'ai', title: 'AI and cyber' },
  { id: 'pqc', title: 'Post-quantum cryptography' },
  { id: 'found', title: 'Foundations' },
  { id: 'practice', title: 'Practice' },
];
const CURRICULUM = [
  { id: 'who-does-what', track: 'start', title: 'Who does what in a California cyber incident' },
  { id: 'q4-2026', track: 'start', title: 'The threat picture, December 2026' },
  { id: 'intrusion', track: 'start', title: 'How an intrusion unfolds, hour by hour' },
  { id: 'ransomware', track: 'threats', title: 'Ransomware and extortion' },
  { id: 'exploited-vulns', track: 'threats', title: 'Exploited vulnerabilities and patch triage' },
  { id: 'identity', track: 'threats', title: 'Identity attacks: passwords, MFA and tokens' },
  { id: 'phishing-fraud', track: 'threats', title: 'Phishing, business email compromise and benefits fraud' },
  { id: 'nation-states', track: 'threats', title: 'China, Russia, Iran and North Korea' },
  { id: 'supply-chain', track: 'threats', title: 'Vendors, shared providers and the supply chain' },
  { id: 'incident-response', track: 'respond', title: 'Incident response: the first 72 hours' },
  { id: 'tradecraft', track: 'respond', title: 'Intelligence tradecraft: requirements, confidence and bias' },
  { id: 'sharing', track: 'respond', title: 'Sharing information: TLP, STIX and the law' },
  { id: 'detection', track: 'respond', title: 'Logs, detection and the base-rate problem' },
  { id: 'ics-basics', track: 'ot', title: 'How industrial control systems work' },
  { id: 'ot-attacks', track: 'ot', title: 'How control systems get attacked' },
  { id: 'ot-protocols', track: 'ot', title: 'Modbus and DNP3, byte by byte' },
  { id: 'ot-defense', track: 'ot', title: 'Defending control systems' },
  { id: 'ca-infrastructure', track: 'ot', title: 'California\'s critical infrastructure' },
  { id: 'ai-offense', track: 'ai', title: 'How attackers use AI' },
  { id: 'ai-attacks', track: 'ai', title: 'Attacks on AI systems: prompt injection and agents' },
  { id: 'ai-defense', track: 'ai', title: 'AI for defenders, and California\'s AI rules' },
  { id: 'crypto-basics', track: 'pqc', title: 'Cryptography for defenders: keys, signatures and TLS' },
  { id: 'quantum-threat', track: 'pqc', title: 'Why quantum computers break public-key cryptography' },
  { id: 'pqc-standards', track: 'pqc', title: 'The post-quantum standards' },
  { id: 'pqc-migration', track: 'pqc', title: 'Migrating to post-quantum cryptography' },
  { id: 'networks', track: 'found', title: 'Networks for defenders' },
  { id: 'active-directory', track: 'found', title: 'Windows domains and Active Directory attacks' },
  { id: 'cloud', track: 'found', title: 'Cloud and SaaS security' },
  { id: 'frameworks', track: 'found', title: 'Frameworks: NIST CSF, ATT&CK and Cal-Secure' },
  { id: 'tabletop', track: 'practice', title: 'Tabletop: an attack on a county water district' },
  { id: 'certifications', track: 'practice', title: 'What certifications cover' },
  { id: 'interview', track: 'practice', title: 'Interview practice' },
];
// the home page's numbered list: the most important facts in the course, each linked to the lesson that explains it
const ESSENTIALS = [];
