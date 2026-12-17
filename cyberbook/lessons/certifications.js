// What certifications cover: which exams fit which public-sector cyber job, what each exam tests, what changed in 2026,
// and which Cyberbook lessons teach each exam domain. Versions, dates, weights and prices come from the certifying bodies.

// ---- exam data. Each domain: [full name, short name, weight %, main topics, lessons, coverage, not taught here]
// Coverage is this course's own judgment: 2 = taught (a lesson covers most of the domain), 1 = partly, 0 = not covered.
// GIAC publishes objectives without weights: weight null, and each objective counts equally.
const EX = {
  sec8: { n: 'Security+ V8', code: 'SY0-801', by: 'CompTIA', q: 90, qs: 'up to 90', d: [
    ['General Security Concepts', 'General concepts', 16, 'security controls; change management; cryptographic solutions', ['crypto-basics', 'frameworks'], 1, 'change management; control categories in depth'],
    ['Threats, Vulnerabilities, and Attacks', 'Threats & attacks', 24, 'threat actors and motivations; threat vectors; vulnerabilities and attack surfaces; indicators of malicious activity; AI threats (objective 2.6)', ['q4-2026', 'nation-states', 'ransomware', 'phishing-fraud', 'identity', 'exploited-vulns', 'supply-chain', 'ai-attacks', 'ai-offense'], 2, 'physical attacks; web application attack details'],
    ['Security Architecture', 'Architecture', 19, 'architecture models, including cloud, on-premises and OT; managing security architecture; data protection; resilience and recovery', ['networks', 'cloud', 'ics-basics', 'ot-defense'], 1, 'data classification; recovery sites; power and facility design'],
    ['Security Operations', 'Operations', 27, 'mitigating controls; asset management; vulnerability management; alerting and monitoring; identity and access management; automation, including AI; incident response; investigations', ['detection', 'exploited-vulns', 'identity', 'active-directory', 'incident-response', 'intrusion', 'ai-defense'], 2, 'mobile device management; wireless and application security settings'],
    ['Security Program Management and Oversight', 'Program management', 14, 'governance, risk and compliance; risk management; third-party risk; compliance; audits, assessments and penetration tests; security awareness', ['frameworks', 'supply-chain', 'who-does-what', 'sharing'], 1, 'audit and penetration-test engagement types; awareness programs'],
  ] },
  sec7: { n: 'Security+ V7', code: 'SY0-701', d: [['General security concepts', 'General concepts', 12], ['Threats, vulnerabilities, and mitigations', 'Threats & attacks', 22], ['Security architecture', 'Architecture', 18], ['Security operations', 'Operations', 28], ['Security program management and oversight', 'Program management', 20]] },
  cysa4: { n: 'CySA+ V4', code: 'CS0-004', by: 'CompTIA', q: 85, qs: 'up to 85', d: [
    ['Security Operations', 'Security operations', 34, 'system and network architecture; indicators of malicious activity; tools such as SIEM, EDR, CyberChef, MISP and YARA; threat intelligence and threat hunting; process improvement; AI in security operations', ['detection', 'intrusion', 'networks', 'active-directory', 'tradecraft', 'sharing', 'ai-defense'], 2, 'hands-on tool work: CyberChef, YARA, packet analysis'],
    ['Vulnerability Management', 'Vulnerability mgmt', 26, 'scanning methods; reading scanner output; prioritizing with CVSS, EPSS and context; control types and risk', ['exploited-vulns', 'frameworks'], 1, 'running scanners and reading their output; web application flaws'],
    ['Incident Response and Management', 'Incident response', 24, 'attack methodology frameworks; the incident response process; incident response techniques', ['incident-response', 'intrusion', 'ransomware', 'tabletop', 'frameworks'], 2, 'forensic evidence handling in depth'],
    ['Reporting and Communication', 'Reporting', 16, 'vulnerability management reporting; security operations and incident response reporting, including metrics such as mean time to detect', ['tradecraft', 'tabletop', 'incident-response'], 1, 'dashboards and metrics programs'],
  ] },
  secai: { n: 'SecAI+', code: 'CY0-001', by: 'CompTIA', q: 60, qs: 'up to 60', d: [
    ['Basic AI concepts related to cybersecurity', 'AI concepts', 17, 'machine learning, deep learning and language-processing terms; AI uses in security; AI-driven threats', ['ai-offense', 'ai-attacks'], 1, 'machine-learning fundamentals'],
    ['Securing AI systems', 'Securing AI', 40, 'controls for AI data, models and infrastructure; secure deployment; defending models, data pipelines and inference', ['ai-attacks'], 1, 'model deployment and data-pipeline security'],
    ['AI-assisted security', 'AI-assisted security', 24, 'AI for detection and response; automated triage and alert correlation; AI in threat modeling', ['ai-defense', 'detection'], 1, 'building AI-driven detection'],
    ['AI governance, risk, and compliance', 'AI governance', 19, 'regulatory frameworks; GRC across the AI lifecycle; responsible AI, GDPR and the NIST AI RMF', ['ai-defense', 'frameworks'], 1, 'GDPR and AI law outside California'],
  ] },
  secot: { n: 'SecOT+', code: 'SOT-001', by: 'CompTIA', q: 95, qs: 'up to 95', d: [
    ['OT Systems and Safety Foundations', 'Systems & safety', 14, 'job safety, including lockout/tagout; what is different about OT; control theory, including set points; OT protocols such as Modbus and DNP3; infrastructure', ['ics-basics', 'ot-protocols'], 2, 'workplace safety procedures'],
    ['OT Risk Management', 'Risk management', 17, 'governance, risk and compliance; program management; risk assessment and monitoring; change management', ['ot-defense', 'frameworks'], 1, 'OT risk assessment methods in depth'],
    ['OT Threat Intelligence', 'Threat intelligence', 14, 'intelligence foundations (Diamond Model, ATT&CK for ICS, ICS Cyber Kill Chain); historical events from Stuxnet to FrostyGoop; OT threat landscapes', ['ot-attacks', 'tradecraft', 'nation-states', 'ca-infrastructure'], 2, ''],
    ['OT Cybersecurity Architecture, Design, and Engineering', 'Architecture', 18, 'secure OT architecture; physical security; hardware, host and application security; network controls; identification and authentication', ['ot-defense', 'ics-basics', 'networks'], 1, 'hardware security settings; physical security'],
    ['OT Security Operations', 'Operations', 22, 'asset management; analyzing data for security operations; vulnerability remediation in OT; portable device security', ['ot-defense', 'exploited-vulns', 'detection'], 1, 'OT patch testing; portable-device programs'],
    ['OT Incident Management', 'Incident management', 15, 'PICERL and ICS4ICS; escalation, notification and mutual aid; preparing for incidents, including exercises; containment and eradication', ['tabletop', 'incident-response', 'ot-defense', 'who-does-what'], 2, ''],
  ] },
  cissp24: { n: 'CISSP', code: '2024 outline', by: 'ISC2', q: 150, qs: '100 to 150', d: [
    ['Security and Risk Management', 'Risk management', 16, 'ethics; governance; law, regulation and privacy (the outline names the California Consumer Privacy Act); business continuity; risk; supply chain; awareness', ['frameworks', 'who-does-what', 'supply-chain', 'sharing'], 1, 'ISC2 ethics code; intellectual property; personnel security; business impact analysis'],
    ['Asset Security', 'Asset security', 10, 'classification; ownership; data lifecycle; retention and destruction; data states', [], 0, 'data classification, retention and destruction'],
    ['Security Architecture and Engineering', 'Architecture', 13, 'secure design principles; security models; weaknesses of ICS, cloud and IoT; cryptography; site and facility security', ['crypto-basics', 'quantum-threat', 'pqc-standards', 'ics-basics', 'cloud'], 1, 'formal security models; facility security'],
    ['Communication and Network Security', 'Networks', 13, 'secure network architecture; network components; secure communication channels', ['networks', 'cloud'], 1, 'network design and protocols in depth'],
    ['Identity and Access Management', 'Identity & access', 13, 'identification and authentication; federation; authorization models; provisioning lifecycle', ['identity', 'active-directory', 'cloud'], 2, 'physical access control'],
    ['Security Assessment and Testing', 'Assessment & testing', 12, 'assessment strategies; vulnerability scans, penetration tests and log reviews; audits', ['exploited-vulns', 'detection'], 1, 'penetration testing; audit types'],
    ['Security Operations', 'Operations', 13, 'investigations; logging and monitoring; incident management; patching; recovery; exercises', ['incident-response', 'detection', 'ransomware', 'tabletop'], 2, 'physical security; personnel safety'],
    ['Software Development Security', 'Software dev', 10, 'secure development life cycle; development environments; acquired software risk; secure coding', [], 0, 'secure coding and the development life cycle'],
  ] },
  cissp27: { n: 'CISSP 2027', code: 'from Apr 15, 2027', by: 'ISC2', q: 150, qs: '100 to 150', d: [
    ['Security Governance and Risk Management', 'Governance & risk', 13.6, 'governance; risk; law and privacy; adds AI ethics', ['frameworks', 'who-does-what', 'supply-chain', 'sharing', 'ai-defense'], 1, 'ISC2 ethics code; personnel security; business impact analysis'],
    ['Asset Security', 'Asset security', 12, 'protecting data and assets; adds cloud-native application protection platforms (CNAPP)', [], 0, 'data classification, retention and destruction'],
    ['Security Architecture and Engineering', 'Architecture', 12.8, 'secure design; adds OT and autonomous systems, post-quantum cryptography, HSMs, adversarial AI and model poisoning, and two-person integrity', ['crypto-basics', 'quantum-threat', 'pqc-standards', 'pqc-migration', 'ics-basics', 'ot-defense', 'ai-attacks'], 1, 'formal security models; facility security'],
    ['Communication and Network Security', 'Networks', 12.8, 'secure network architecture and communication channels', ['networks', 'cloud'], 1, 'network design and protocols in depth'],
    ['Identity and Access Management', 'Identity & access', 13.6, 'identity and access management', ['identity', 'active-directory', 'cloud'], 2, 'physical access control'],
    ['Security Assessment and Testing', 'Assessment & testing', 11.2, 'assessments, tests and audits', ['exploited-vulns', 'detection'], 1, 'penetration testing; audit types'],
    ['Security Operations', 'Operations', 12.8, 'monitoring and incident management; adds SOAR, EDR and XDR, immutable backups, warm sites and recovery metrics', ['incident-response', 'detection', 'ransomware', 'tabletop'], 2, 'physical security; personnel safety'],
    ['Software Development Security', 'Software dev', 11.2, 'secure development; adds the NIST SSDF, shift-left practices, memory-safe languages and function-as-a-service', [], 0, 'secure coding and the development life cycle'],
  ] },
  cism: { n: 'CISM', code: 'Nov 2026 outline', by: 'ISACA', q: 150, qs: '150', d: [
    ['Information Security Governance', 'Governance', 18, 'governance structures, strategy, roles and legal requirements', ['frameworks', 'who-does-what'], 1, 'governance structures and strategy'],
    ['Information Security Risk Management', 'Risk management', 20, 'threats and vulnerabilities; risk assessment and response', ['frameworks', 'exploited-vulns', 'supply-chain'], 1, 'risk registers and assessment methods'],
    ['Information Security Program', 'Program', 33, 'frameworks, controls, metrics, awareness and third parties; from 2026 also enterprise and information security architecture', ['frameworks', 'supply-chain'], 1, 'program budgets, metrics and architecture'],
    ['Incident Management', 'Incident management', 29, 'incident response plans; business continuity and disaster recovery; incident handling; post-incident review', ['incident-response', 'tabletop', 'who-does-what', 'ransomware'], 2, 'business continuity and disaster recovery plans'],
  ] },
  cc: { n: 'CC', code: '2026 outline', by: 'ISC2', q: 0, qs: '', d: [
    ['Security Principles', 'Principles', 24, 'confidentiality, integrity, availability; AAA; risk concepts; frameworks and laws; ethics', ['frameworks', 'crypto-basics'], 1, 'ethics; due care and due diligence'],
    ['Security Governance', 'Governance', 17.3, 'governance, risk and compliance; awareness and culture; metrics, key risk indicators and dashboards', ['frameworks'], 1, 'awareness programs and metrics'],
    ['Identity and Access Management (IAM) Concepts', 'Identity & access', 20, 'least privilege; separation of duties; identity lifecycle; provisioning', ['identity', 'active-directory'], 2, ''],
    ['Networking and Cloud Security Concepts', 'Networks & cloud', 21.3, 'networking; cloud models and shared responsibility; zero trust; segmentation; wireless; IoT and ICS', ['networks', 'cloud', 'ics-basics'], 2, 'wireless'],
    ['Security Operations and Incident Response', 'Operations & IR', 17.3, 'event triage; threat actors; cyber threat intelligence; incident response planning and exercises; quantum-resistant cryptography', ['incident-response', 'tradecraft', 'detection', 'tabletop', 'pqc-standards'], 2, 'data sanitization'],
  ] },
  gcih: { n: 'GCIH', code: 'SEC504', by: 'GIAC', giac: true, d: [
    ['Incident Response and Cyber Investigation', '', null, 'the PICERL and DAIR incident handling processes', ['incident-response', 'tabletop'], 2, ''],
    ['Network and Log Investigations', '', null, 'investigating network and log data', ['detection', 'networks'], 2, ''],
    ['Detecting Evasive and Post-Exploitation Techniques', '', null, 'persistence, hiding and actions on objectives', ['intrusion', 'detection'], 1, 'hands-on host forensics'],
    ['Understanding Passwords', '', null, 'password hashes and weaknesses', ['identity', 'active-directory'], 2, ''],
    ['Attacking Passwords', '', null, 'conducting password attacks', ['identity', 'active-directory'], 1, 'running cracking tools'],
    ['Securing Credentials and Data in the Cloud', '', null, 'cloud password attacks and insecure storage', ['cloud', 'identity'], 2, ''],
    ['Integrating LLMs with Offensive Operations', '', null, 'LLM prompt processing, risks, attack methods and defenses', ['ai-attacks', 'ai-offense'], 2, ''],
    ['Malware and AI Assisted Investigations', '', null, 'basic malware analysis; AI to speed up investigations', ['ai-defense'], 1, 'malware analysis'],
    ['Endpoint Attack and Pivoting', '', null, 'endpoint attacks and pivoting inside a network', ['intrusion', 'active-directory'], 1, 'hands-on pivoting'],
    ['SMB Security', '', null, 'SMB shares, weaknesses and hardening', ['active-directory'], 1, 'SMB share enumeration'],
    ['Scanning and Mapping', '', null, 'discovering hosts, services and vulnerabilities', ['networks', 'exploited-vulns'], 1, 'running Nmap'],
    ['Detecting Exploitation and Covert Communications Tools', '', null, 'Metasploit and netcat', [], 0, 'Metasploit and netcat'],
    ['Exploiting Insecure Web Application References', '', null, 'insecure web application references', [], 0, 'web application attacks'],
    ['Web Application Injection Attacks', '', null, 'injection attacks', [], 0, 'web application attacks'],
    ['Web Application API Attacks', '', null, 'abusing web APIs', [], 0, 'web API attacks'],
  ] },
  gcti: { n: 'GCTI', code: 'FOR578', by: 'GIAC', giac: true, d: [
    ['Analysis of Intelligence', '', null, 'analytic techniques; fallacies and bias', ['tradecraft'], 2, ''],
    ['Intelligence Fundamentals', '', null, 'definitions; network indicators, log repositories, forensics tools', ['tradecraft', 'detection'], 2, ''],
    ['Sharing Intelligence', '', null, 'storing and sharing intelligence; writing reports and assessments for executives', ['sharing', 'tradecraft'], 2, ''],
    ['Intelligence Application', '', null, 'using intelligence; lessons from well-known attacks', ['q4-2026', 'nation-states'], 2, ''],
    ['Campaigns and Attribution', '', null, 'grouping intrusions into campaigns; factors in attribution', ['nation-states', 'tradecraft'], 1, 'campaign clustering exercises'],
    ['Kill Chain, Diamond Model, and Courses of Action Matrix', '', null, 'using the three models together to analyze intrusions', ['frameworks', 'intrusion'], 1, 'the Courses of Action matrix'],
    ['Collecting and Storing Data Sets', '', null, 'threat feeds, domains, TLS certificates, internal sources', ['sharing', 'detection'], 1, 'building collection stores'],
    ['Pivoting', '', null, 'pivot and link analysis; domain analysis', [], 0, 'pivoting on domains and certificates'],
    ['Malware as a Collection Source', '', null, 'malware analysis to derive intelligence', [], 0, 'malware analysis'],
  ] },
  grid: { n: 'GRID', code: 'ICS515', by: 'GIAC', giac: true, d: [
    ['Threat Intelligence in an ICS Environment', '', null, 'threat intelligence applied to control systems', ['ot-attacks', 'nation-states', 'tradecraft'], 2, ''],
    ['Active Defense in an ICS Environment', '', null, 'active defense; lessons of well-known ICS attacks', ['ot-attacks', 'ot-defense'], 1, 'active defense methods'],
    ['Incident Response in an ICS Environment', '', null, 'digital forensics and incident response in ICS', ['ot-defense', 'tabletop', 'incident-response'], 1, 'ICS forensics'],
    ['Visibility and Asset Awareness in an ICS Environment', '', null, 'asset discovery and network visibility', ['ics-basics', 'ot-defense'], 1, 'passive asset discovery'],
    ['Detection in an ICS Environment', '', null, 'analyzing network security evidence', ['ot-defense', 'ot-protocols'], 1, 'ICS network monitoring tools'],
    ['Monitoring in an ICS Environment', '', null, 'monitoring ICS protocols', ['ot-protocols'], 1, 'protocol monitoring tools'],
    ['Threat Hunting and Analysis in an ICS Environment', '', null, 'hunting for threats in ICS', ['ot-attacks'], 1, 'hunting exercises'],
  ] },
  gicsp: { n: 'GICSP', code: 'ICS410', by: 'GIAC', giac: true, d: [
    ['ICS Overview & Concepts', '', null, 'ICS processes and roles; differences between ICS and IT', ['ics-basics'], 2, ''],
    ['ICS Components & Architecture', '', null, 'Purdue levels 0 to 3; levels and zones', ['ics-basics'], 2, ''],
    ['PERA Level 0 & 1 Technology Overview and Compromise', '', null, 'level 0 and 1 devices and how they are attacked', ['ics-basics', 'ot-attacks'], 2, ''],
    ['PERA Level 2 & 3 Technology Overview and Compromise', '', null, 'level 2 and 3 devices and how they are attacked', ['ics-basics', 'ot-attacks'], 2, ''],
    ['Protocols, Communications, & Compromises', '', null, 'TCP/IP and ICS protocols; basic cryptography', ['ot-protocols', 'networks'], 2, ''],
    ['Intelligence Gathering & Threat Modeling', '', null, 'the ICS threat landscape; threat modeling', ['ot-attacks', 'ca-infrastructure'], 1, 'threat modeling methods'],
    ['ICS Program & Policy Development', '', null, 'security programs and enforceable policies for ICS', ['ot-defense', 'frameworks'], 1, 'writing ICS policies'],
    ['Risk Based Disaster Recovery & Incident Response', '', null, 'measuring risk to plan recovery and response', ['ot-defense', 'tabletop'], 1, 'disaster recovery planning'],
    ['Hardening & Protecting Endpoints', '', null, 'endpoint software, hardening and patching of Windows and Unix in ICS', [], 0, 'host hardening'],
    ['Wireless Technologies & Compromises', '', null, 'ICS wireless and its defense', [], 0, 'industrial wireless'],
  ] },
};
const WEIGHTED = ['sec8', 'cysa4', 'secai', 'secot', 'cissp24', 'cissp27', 'cism', 'cc'];
const MAPPED = ['sec8', 'cysa4', 'secai', 'secot', 'cissp24', 'cissp27', 'cism', 'cc', 'gcih', 'gcti', 'grid', 'gicsp'];
const wOf = (e, d) => (e.giac ? 1 : d[2]);
const covOf = (k) => { const e = EX[k]; return (e.d.reduce((a, d) => a + wOf(e, d) * d[5] / 2, 0) / e.d.reduce((a, d) => a + wOf(e, d), 0)) * 100; };
const lessonTitle = (id) => (CURRICULUM.find((c) => c.id === id) || {}).title || id;
const lessonLink = (id) => `<a href="#${esc(id)}">${esc(lessonTitle(id))}</a>`;
const CVN = ['not covered', 'partly', 'taught'];
const CVC = ['var(--accT)', 'var(--ink2)', 'var(--bluT)'];
const r1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
// lessons ranked by the share of one exam they serve: each domain's weight x coverage, split evenly among its lessons
const rankFor = (k) => {
  const e = EX[k], tot = e.d.reduce((a, d) => a + wOf(e, d), 0), pts = {};
  e.d.forEach((d) => d[4].forEach((l) => { pts[l] = (pts[l] || 0) + ((wOf(e, d) / tot) * 100 * (d[5] / 2)) / d[4].length; }));
  return Object.entries(pts).sort((a, b) => b[1] - a[1]);
};

// roles: NICE work role, statements from NICCS (v2.2.0), a certification ladder (this course's recommendation), lessons
const ROLES = {
  soc: { t: 'SOC analyst', nice: 'Defensive Cybersecurity', id: 'PD-WRL-001', cat: 'Protection and Defense', desc: 'Responsible for analyzing data collected from various cybersecurity defense tools to mitigate risks.', ladder: [['Start', 'Security+', 'the common baseline; Security Operations is 27% of V8'], ['Core', 'CySA+', 'Security Operations 34%, Vulnerability Management 26%'], ['Next', 'GCIH', 'incident handling; some questions are hands-on']], lessons: ['detection', 'intrusion', 'active-directory', 'exploited-vulns'] },
  ir: { t: 'Incident responder', nice: 'Incident Response', id: 'PD-WRL-003', cat: 'Protection and Defense', tasks: ['T0510: Coordinate incident response functions', 'T1372: Advise law enforcement personnel as technical expert', 'T1485: Prepare after action reviews (AARs)'], ladder: [['Start', 'Security+', 'the common baseline'], ['Core', 'GCIH', 'PICERL and DAIR incident handling; network and log investigations'], ['Also', 'CySA+', 'Incident Response 24%, Reporting 16%']], lessons: ['incident-response', 'tabletop', 'ransomware', 'who-does-what'] },
  cti: { t: 'Threat intelligence analyst', nice: 'Threat Analysis', id: 'PD-WRL-006', cat: 'Protection and Defense', tasks: ['T1647: Develop priority information requirements', 'T1054: Scope analysis reports to various audiences that accounts for data sharing classification restrictions', 'T1020: Determine the operational and safety impacts of cybersecurity lapses'], ladder: [['Start', 'GSEC or Security+', 'a 2024 state analyst posting named GSEC and GISF'], ['Core', 'GCTI', 'named in the same posting; analysis, attribution, sharing'], ['Also', 'CySA+', 'objective 1.4: threat intelligence and threat hunting']], lessons: ['tradecraft', 'sharing', 'nation-states', 'q4-2026'] },
  ot: { t: 'OT security', nice: 'Operational Technology (OT) Cybersecurity Engineering', id: 'DD-WRL-009', cat: 'Design and Development', tasks: ['T2042: Generate cyberattack scenarios of serious physical consequence', 'T2035: Perform a process hazard analysis (PHA)', 'T2032: Assign security level targets to network zones for control systems'], ladder: [['Start', 'Security+', 'the common baseline'], ['Core', 'SecOT+ or GICSP', 'SecOT+ launched December 8, 2026; GICSP suits engineers'], ['Response', 'GRID', 'ICS detection, incident response and threat intelligence']], lessons: ['ics-basics', 'ot-attacks', 'ot-protocols', 'ot-defense'] },
  mgr: { t: 'Manager', nice: 'Executive Cybersecurity Leadership', id: 'OG-WRL-007', cat: 'Oversight and Governance', desc: 'Responsible for establishing vision and direction for an organization\'s cybersecurity operations and resources and their impact on digital and physical spaces.', ladder: [['Start', 'Security+ or GSEC', 'named in a 2026 state manager posting'], ['Core', 'CISSP', '8 domains; 5 years of experience required'], ['Also', 'CISM', 'Incident Management is 29% of the exam']], lessons: ['frameworks', 'who-does-what', 'incident-response', 'tabletop'] },
};

LESSON({
  id: 'certifications',
  track: 'practice',
  title: 'What certifications cover',
  minutes: 30,
  card: 'Which exams fit which public-sector cyber job, what each exam tests, what changed in 2026, and which lessons in this course teach each exam domain.',
  summary: 'Security+, CySA+, SecAI+, SecOT+, CISSP, CISM, CC and four GIAC exams, compared domain by domain from the certifying bodies\' own pages and mapped to the lessons in this course.',
  keyPoints: [
    'In the California state cyber job postings checked for this lesson, certifications are **desirable qualifications**, which rank applicants; minimum qualifications come from the class specification. A 2024 [[calcsic]] threat intelligence analyst posting named [[gcti|GCTI]], [[gisf|GISF]] and [[gsec|GSEC]] beside a clearance and ICS-300 [[incidentcmd|incident command]] training[^jc436954].',
    'Match the exam to the work role: [[secplus|Security+]] is the common baseline; [[cysa|CySA+]] and [[gcih|GCIH]] fit analysts and incident responders; [[gcti|GCTI]] fits threat intelligence; [[secot|SecOT+]], [[gicsp|GICSP]] and [[grid|GRID]] fit control systems; [[cissp|CISSP]] and [[cism|CISM]] fit managers.',
    'Domain weights show where the questions are: Security Operations is 27% of Security+ V8, about 24 of its 90 questions, and 34% of CySA+ V4; [[giac|GIAC]] publishes objectives but no weights[^secv8][^cysav4].',
    'In 2026 AI risks became full exam objectives in CompTIA\'s mainstream exams (Security+ V8 objective 2.6 lists 13 AI risks), CompTIA launched an OT exam, SecOT+, on December 8, and the CISSP outline adds OT, post-quantum cryptography and adversarial AI from April 15, 2027[^sy0801][^secot][^cissp27].',
    'Security+ V8 and CySA+ V4 do not mention [[tlp|TLP]] or [[stix|STIX]]; for intelligence tradecraft, information sharing and the regional consequences of an attack on a utility, GCTI and GRID come closest, and this course teaches them in [[@tradecraft]], [[@sharing]] and [[@ot-attacks]][^sy0801][^cs0004].',
  ],
  defs: {
    secplus: ['Security+', 'certification', 'CompTIA\'s baseline security certification. Version 8 (exam SY0-801) launched on November 17, 2026: up to 90 questions in 90 minutes, pass mark 750 on a 100–900 scale. A 2026 Cal OES manager posting names it as a desirable qualification.'],
    cysa: ['CySA+', 'certification', 'CompTIA Cybersecurity Analyst: an exam for SOC and vulnerability analysts. Version 4 (CS0-004) launched on June 23, 2026, with up to 85 questions in 165 minutes.'],
    secai: ['SecAI+', 'certification', 'CompTIA\'s AI security certification (CY0-001), launched February 17, 2026: securing AI systems is 40% of its up to 60 questions.'],
    secot: ['SecOT+', 'certification', 'CompTIA\'s operational technology security certification (SOT-001), launched December 8, 2026: six OT domains, from lockout/tagout safety to OT incident management, in up to 95 questions.'],
    cissp: ['CISSP', 'certification', 'Certified Information Systems Security Professional, from ISC2: a broad 8-domain exam for experienced practitioners and managers. Holding it requires 5 years of full-time experience in at least 2 domains; a degree or an approved credential can count for one of them.'],
    cism: ['CISM', 'certification', 'Certified Information Security Manager, from ISACA: a 4-domain management exam (150 questions, 4 hours) on governance, risk, security programs and incident management.'],
    cc: ['CC', 'certification', 'ISC2 Certified in Cybersecurity: an entry-level exam. Its 2026 outline, effective September 1, 2026, adds cyber threat intelligence and quantum-resistant cryptography and gives more attention to IoT and industrial control systems.'],
    giac: ['GIAC', 'certifying body', 'Global Information Assurance Certification: the body that runs the exams paired with SANS Institute courses, such as GCIH with SANS SEC504. Most GIAC exam attempts cost $999, and a certification lasts 4 years.'],
    sans: ['SANS Institute', 'training company', 'A US company that runs multi-day hands-on security courses, such as SEC504 and ICS515, each paired with a GIAC exam.'],
    gcih: ['GCIH', 'certification', 'GIAC Certified Incident Handler, paired with SANS SEC504: 106 questions in 4 hours on attacks, investigations and incident handling.'],
    gcti: ['GCTI', 'certification', 'GIAC Cyber Threat Intelligence, paired with SANS FOR578: 82 questions in 3 hours on analysis, attribution, pivoting and sharing intelligence.'],
    grid: ['GRID', 'certification', 'GIAC Response and Industrial Defense, paired with SANS ICS515: 75 questions in 2 hours on detection, incident response and threat intelligence in control systems.'],
    gicsp: ['GICSP', 'certification', 'Global Industrial Cyber Security Professional, a GIAC exam paired with SANS ICS410: 82 questions in 3 hours on control-system components, Purdue levels, protocols and hardening.'],
    gsec: ['GSEC', 'certification', 'GIAC Security Essentials: a broad baseline GIAC exam. A 2026 Cal OES manager posting lists it beside Security+.'],
    gisf: ['GISF', 'certification', 'GIAC Information Security Fundamentals: an entry-level GIAC exam ($499 an attempt).'],
    comptia: ['CompTIA', 'certifying body', 'The Computing Technology Industry Association: a US nonprofit that runs vendor-neutral IT exams such as Security+, CySA+, SecAI+ and SecOT+. Its certifications last 3 years.'],
    isc2: ['ISC2', 'certifying body', 'A nonprofit membership association for security professionals that runs the CISSP and CC exams.'],
    isaca: ['ISACA', 'certifying body', 'A professional association for IT audit, governance and security; it runs the CISM exam and the auditor certification CISA.'],
    fema: ['FEMA', 'federal agency', 'The Federal Emergency Management Agency: the US agency that coordinates disaster response and trains emergency managers, for example in its Incident Command System courses ICS-100 to ICS-400.'],
    nice: ['NICE Framework', 'framework', 'The NICE Workforce Framework for Cybersecurity (NIST SP 800-181 Rev. 1): a catalog of cyber work roles, each defined by task, knowledge and skill statements. Version 2.2.0 of its components was released on April 28, 2026.'],
    workrole: ['work role', 'NICE term', 'A NICE Framework description of an area of work, such as Threat Analysis (PD-WRL-006), with the tasks and knowledge it needs. One job may combine several work roles.'],
    dcwf: ['DCWF', 'framework', 'The US Defense Department\'s Cyber Workforce Framework. Since NICE version 2.0.0 the intelligence and cyber-operations work roles, such as All-Source Analysis, can be found there instead of in NICE.'],
    examdomain: ['exam domain', 'exam term', 'One of the main sections of an exam outline, with the share of questions it gets: Security Operations is 27% of Security+ V8.'],
    classspec: ['class specification', 'California civil service', 'The CalHR document that defines a state job classification, such as Information Technology Specialist II, including the minimum education and experience to hold it. Job postings point to it for minimum qualifications.'],
    incidentcmd: ['Incident Command System', 'emergency management', 'The standard US structure for managing any emergency: one incident commander, with operations, planning, logistics and finance sections. FEMA teaches it in courses ICS-100 to ICS-400. Not the same ICS as industrial control system.'],
    soc: ['SOC', 'team', 'Security operations center: the team that watches alerts and logs, often around the clock, and starts the response when something looks wrong.'],
    cyberlive: ['CyberLive', 'exam format', 'GIAC\'s hands-on exam questions, answered by working in virtual machines with real security tools.'],
    cat: ['CAT', 'exam format', 'Computerized adaptive testing: the exam picks each next question from how well you answered the previous ones, and stops once it is confident whether you passed. CISSP uses it, so the exam has 100 to 150 items.'],
    scaled: ['scaled score', 'exam term', 'A raw score converted to the certifying body\'s own scale so that different versions of an exam compare fairly: CompTIA uses 100–900, ISACA 200–800. It is not a percentage of correct answers.'],
    picerl: ['PICERL', 'incident response model', 'The classic SANS incident-handling sequence: Preparation, Identification, Containment, Eradication, Recovery, Lessons learned.'],
    dair: ['DAIR', 'incident response model', 'Dynamic Approach to Incident Response, by Joshua Wright of the SANS Institute: eight waypoints instead of a fixed sequence, with a loop of scope, contain, eradicate and recover that repeats until no new evidence of compromise turns up.'],
    pir: ['PIR', 'intelligence term', 'Priority intelligence requirement: a question a decision-maker needs answered, such as "Is anyone targeting California water utilities\' remote access?", which steers what analysts collect.'],
    pbq: ['performance-based question', 'exam format', 'A CompTIA exam question that has you do something, such as sort alerts, configure a firewall rule or read a log, instead of picking one answer.'],
  },
  sources: {
    jc436954: { t: 'Job Posting: Cyber Threat Intelligence Analyst (Information Technology Specialist II), JC-436954', by: 'California Governor\'s Office of Emergency Services, CalCareers', d: '2024-09-05', u: 'https://calcareers.ca.gov/CalHrPublic/Jobs/JobPostingPrint.aspx?jcid=436954', note: 'Final filing date shown; read 2026-12-17.' },
    jc514691: { t: 'Job Posting: Cybersecurity Solutions Manager (Information Technology Manager I), JC-514691', by: 'California Governor\'s Office of Emergency Services, CalCareers', d: '2026-07-01', u: 'https://calcareers.ca.gov/CalHrPublic/Jobs/JobPostingPrint.aspx?jcid=514691', note: 'Final filing date shown; read 2026-12-17.' },
    ics300: { t: 'ICS Resource Center: Training Materials', by: 'FEMA Emergency Management Institute', d: '2026-12-17', u: 'https://training.fema.gov/emiweb/is/icsresource/trainingmaterials/' },
    bja2015: { t: 'Cyber Integration for Fusion Centers: An Appendix to the Baseline Capabilities for State and Major Urban Area Fusion Centers', by: 'US DOJ Global Justice Information Sharing Initiative and Bureau of Justice Assistance', d: '2015-05', u: 'https://bja.ojp.gov/sites/g/files/xyckuh186/files/media/document/cyber_integration_for_fusion_centers.pdf' },
    nice220: { t: 'NICE Releases NICE Framework Components v2.2.0', by: 'NIST', d: '2026-04-28', u: 'https://www.nist.gov/news-events/news/2026/04/nice-releases-nice-framework-components-v220' },
    nice200: { t: 'NICE Framework Components Version 2.0.0 – Changes & Updates', by: 'CISA NICCS', d: '2026-05-01', u: 'https://niccs.cisa.gov/news-events/featured-stories/nice-framework-components-version-200-changes-updates' },
    niceta: { t: 'Threat Analysis (PD-WRL-006) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/threat-analysis' },
    niceir: { t: 'Incident Response (PD-WRL-003) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/incident-response' },
    niceot: { t: 'Operational Technology (OT) Cybersecurity Engineering (DD-WRL-009) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/operational-technology-ot-cybersecurity-engineering' },
    nicedc: { t: 'Defensive Cybersecurity (PD-WRL-001) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/defensive-cybersecurity' },
    niceel: { t: 'Executive Cybersecurity Leadership (OG-WRL-007) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/executive-cybersecurity-leadership' },
    secv8: { t: 'Security+ V8 (New Version)', by: 'CompTIA', d: '2026-12-17', u: 'https://www.comptia.org/en/certifications/security/v8/' },
    secv7: { t: 'Security+ V7 (Retiring Version)', by: 'CompTIA', d: '2026-12-17', u: 'https://www.comptia.org/en-us/certifications/security/v7/' },
    sy0801: { t: 'CompTIA Security+ SY0-801 V8 Certification Exam Objectives, document version 2.0', by: 'CompTIA', d: '2025', u: 'https://assets.ctfassets.net/82ripq7fjls2/6TYWUym0Nudqa8nGEnegjG/efe4d00ab0b7980a594b83edf67db802/CompTIA_Security__SY0-801_Exam_Objectives__2.0_.pdf' },
    cysav4: { t: 'CySA+ V4 (New Version)', by: 'CompTIA', d: '2026-12-17', u: 'https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/' },
    cysav3: { t: 'CySA+ V3 (Retiring Version)', by: 'CompTIA', d: '2026-12-17', u: 'https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v3/' },
    cs0004: { t: 'CompTIA CySA+ CS0-004 V4 Certification Exam Objectives, document version 2.0', by: 'CompTIA', d: '2025', u: 'https://assets.ctfassets.net/82ripq7fjls2/7Jv57l5txHwf8jLAOsJLJy/fbd613435dca8013df644cc765d8f212/CompTIA_CySA__CS0-004_Exam_Objectives_2.0.pdf' },
    secaip: { t: 'SecAI+ (V1)', by: 'CompTIA', d: '2026-12-17', u: 'https://www.comptia.org/en-us/certifications/secai/' },
    secot: { t: 'SecOT+ (V1)', by: 'CompTIA', d: '2026-12-17', u: 'https://www.comptia.org/en-us/certifications/secot/' },
    sot001: { t: 'CompTIA SecOT+ SOT-001 V1 Certification Exam Objectives, document version 2.1', by: 'CompTIA', d: '2025', u: 'https://lecbyo.files.cmp.optimizely.com/download/3ae2627223ac11f19647eae88d659b93' },
    vouchers: { t: 'Exam Vouchers (US store prices)', by: 'CompTIA', d: '2026-12-17', u: 'https://www.comptia.org/en-us/certifications/exam-vouchers/', note: 'Prices read from the rendered page on 2026-12-17.' },
    cefees: { t: 'Continuing Education Renewal Fees', by: 'CompTIA', d: '2026-12-17', u: 'https://www.comptia.org/en-us/resources/ce/learn/continuing-education-renewal-fees/' },
    secrenew: { t: 'How Long Does the CompTIA Security+ Certification Last?', by: 'CompTIA', d: '2024-12-18', u: 'https://www.comptia.org/en-us/blog/how-long-does-the-comptia-security-certification-last/' },
    cissp24: { t: 'CISSP Certification Exam Outline (effective April 15, 2024)', by: 'ISC2', d: '2026-12-17', u: 'https://www.isc2.org/Certifications/cissp/Certification-Exam-Outline' },
    cisspexp: { t: 'CISSP Experience Requirements', by: 'ISC2', d: '2026-12-17', u: 'https://www.isc2.org/certifications/cissp/cissp-experience-requirements' },
    cissp27: { t: '2027 CISSP Exam Outline Update: What Candidates and CISSP Holders Need to Know', by: 'ISC2', d: '2026-11-24', u: 'https://www.isc2.org/Insights/2026/11/cissp-exam-outline-update' },
    isc2price: { t: 'ISC2 Exam Pricing', by: 'ISC2', d: '2026-12-17', u: 'https://www.isc2.org/register-for-exam/isc2-exam-pricing' },
    cc26: { t: 'Inside the Updated ISC2 Certified in Cybersecurity Exam', by: 'ISC2', d: '2026-08-06', u: 'https://www.isc2.org/Insights/2026/08/inside-the-updated-isc2-cc-exam' },
    cism26: { t: 'ISACA Updates CISM Exam Content Outline, Factoring in Today\'s Technologies, Security Responsibilities', by: 'ISACA', d: '2026-09-10', u: 'https://www.isaca.org/about-us/newsroom/press-releases/2026/isaca-updates-cism-exam-content-outline-factoring-in-todays-technologies-security-responsibilities' },
    cismfee: { t: 'CISM Certification', by: 'ISACA', d: '2026-12-17', u: 'https://www.isaca.org/credentialing/cism' },
    isacaguide: { t: 'ISACA Certification Exam Candidate Guide (2026 edition), linked from Exam Candidate Guides', by: 'ISACA', d: '2026-10', u: 'https://www.isaca.org/credentialing/exam-candidate-guides' },
    gcih: { t: 'GIAC Certified Incident Handler (GCIH)', by: 'GIAC', d: '2026-12-17', u: 'https://www.giac.org/certifications/certified-incident-handler-gcih/' },
    gcti: { t: 'GIAC Cyber Threat Intelligence (GCTI)', by: 'GIAC', d: '2026-12-17', u: 'https://www.giac.org/certifications/cyber-threat-intelligence-gcti/' },
    grid: { t: 'GIAC Response and Industrial Defense (GRID)', by: 'GIAC', d: '2026-12-17', u: 'https://www.giac.org/certifications/response-industrial-defense-grid/' },
    gicsp: { t: 'Global Industrial Cyber Security Professional Certification (GICSP)', by: 'GIAC', d: '2026-12-17', u: 'https://www.giac.org/certifications/global-industrial-cyber-security-professional-gicsp/' },
    giacprice: { t: 'GIAC Certification Pricing and Fees', by: 'GIAC', d: '2026-12-17', u: 'https://www.giac.org/pricing/' },
    giacrenew: { t: 'Renewal (GIAC knowledge base)', by: 'GIAC', d: '2026-12-17', u: 'https://www.giac.org/knowledge-base/renewal' },
    giachow: { t: 'How to Renew Your GIAC Certification', by: 'GIAC', d: '2026-12-17', u: 'https://www.giac.org/renewal/how-to-renew' },
    sec504: { t: 'SEC504: Hacker Tools, Techniques, and Incident Handling', by: 'SANS Institute', d: '2026-12-17', u: 'https://www.sans.org/cyber-security-courses/hacker-techniques-incident-handling' },
    for578: { t: 'FOR578: Cyber Threat Intelligence', by: 'SANS Institute', d: '2026-12-17', u: 'https://www.sans.org/cyber-security-courses/cyber-threat-intelligence' },
    ics410: { t: 'ICS410: ICS/OT Cybersecurity for Practitioners', by: 'SANS Institute', d: '2026-12-17', u: 'https://www.sans.org/cyber-security-courses/ics-ot-cybersecurity-for-practitioners' },
    ics515: { t: 'ICS515: ICS Visibility, Detection, and Response', by: 'SANS Institute', d: '2026-12-17', u: 'https://www.sans.org/cyber-security-courses/ics-visibility-detection-response' },
    dair: { t: 'Dynamic Incident Response: Detect. Verify. Respond. Iterate. (poster)', by: 'SANS Institute (Joshua Wright)', d: '2026-10-13', u: 'https://www.sans.org/posters/dynamic-incident-response-detect-verify-respond-iterate' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------ chapter 1
    ch('Which certification fits which job');
    const POST = {
      cti: { title: 'Cyber Threat Intelligence Analyst, 2024', tag: 'JC-436954', cls: 'ITS II', rows: [
        { s: 'Global Cyber Threat Intelligence (GCTI) certification, GIAC Information Security Fundamentals (GISF) certification, GIAC Security Essentials (GSEC) certification', cls: 'acc' },
        'Active federal security clearance within last two-years',
        { s: 'Basic Intelligence Analyst Certification', cls: 'blu' },
        'Ability to effectively communicate (both orally and written) with a diverse range of stakeholders, including government agencies, and community members',
        { s: 'Knowledge of emergency management principles and practices; ICS 300 completion', cls: 'blu' },
        { s: '… and six more qualifications', dim: true },
      ] },
      mgr: { title: 'Cybersecurity Solutions Manager, 2026', tag: 'JC-514691', cls: 'ITM I', rows: [
        { s: 'CompTIA Security+, GIAC Security Essentials, or similar certification.', cls: 'acc' },
        'Knowledge of computer networking concepts and protocols, and network security methodologies.',
        'Knowledge of risk management processes (e.g., methods for assessing and mitigating risk).',
        'Knowledge of cyber threats and vulnerabilities.',
        'Knowledge of specific operational impacts of cybersecurity lapses.',
        { s: '… and eight more knowledge statements', dim: true },
      ] },
    };
    st({
      text: 'Two state cyber job postings list certifications under **desirable qualifications**, which rank applicants; the minimum qualifications come from the job\'s [[classspec|class specification]], and the postings do not require a certification[^jc436954][^jc514691].',
      title: 'Desirable qualifications in two [[caloes|Cal OES]] postings (verbatim)',
      state: { post: 'cti' },
      controls: [{ k: 'post', type: 'choice', label: 'Posting', options: [['cti', 'Threat intelligence analyst, 2024'], ['mgr', 'Solutions manager, 2026']] }],
      draw: (f, s) => Doc(POST[s.post].title, POST[s.post].rows, { width: 400, icon: 'doc', tag: POST[s.post].tag, tagCls: 'ink' }),
      cap: (s) => (s.post === 'cti'
        ? 'A [[calcsic]] analyst posting (final filing date September 5, 2024): three [[giac|GIAC]] certifications sit beside a clearance, writing skills and [[incidentcmd|incident command]] training[^jc436954].'
        : 'A Cal-CSIC manager posting (final filing date July 1, 2026): one line names certifications, and twelve knowledge statements follow in [[nice|NICE Framework]] wording[^jc514691].'),
      art: { title: 'The same posting, on minimum qualifications (verbatim excerpts)', lang: 'text', body: (s) => `Minimum Requirements\nYou will find the Minimum Requirements in the Class Specification.\n${s.post === 'cti' ? 'INFORMATION TECHNOLOGY SPECIALIST II' : 'INFORMATION TECHNOLOGY MANAGER I'}\n...\nApplicants must meet the Minimum Qualifications stated in the Classification Specification(s).\n...\nDesirable Qualifications\nIn addition to evaluating each candidate's relative ability, as demonstrated by quality and breadth of experience, the following factors will provide the basis for competitively evaluating each candidate:`, hl: [1, 4] },
    });

    st({
      text: 'Each cyber job matches one or more [[nice|NICE Framework]] [[workrole|work roles]], and the certifications worth paying for are the ones whose exam objectives overlap that role\'s tasks.',
      title: 'Certifications by role (this course\'s recommendation)',
      state: { role: 'cti' },
      controls: [{ k: 'role', type: 'choice', label: 'Role', options: Object.entries(ROLES).map(([k, r]) => [k, r.t]) }],
      draw: (f, s) => {
        const r = ROLES[s.role];
        return V([
          Lines(`NICE work role: ${r.nice} (${r.id})`, { size: 13.5, cls: 'bold', maxW: 380 }),
          Table([['', 'Certification', 'Why'], ...r.ladder.map(([a, b, c], i) => [{ s: a, cls: i === 1 ? 'acc' : '' }, { s: b, b: true }, c])], { colW: [76, 118, 196] }),
        ], { gap: 8, align: 'left' });
      },
      cap: (s) => `Lessons to start with: ${ROLES[s.role].lessons.map((l) => `[[@${l}]]`).join(', ')}.`,
      art: { title: 'The NICE work role (v2.2.0, from NICCS; excerpt)', lang: 'json', wrap: true, body: (s) => { const r = ROLES[s.role]; return JSON.stringify({ id: r.id, name: r.nice, category: r.cat, ...(r.desc ? { description: r.desc } : { tasks: r.tasks }) }, null, 2); } },
      note: 'The ladder pairs each role\'s NICE statements with the exam objectives in the next chapters. The two postings in the previous step are this course\'s only verified California examples of the certifications employers name[^nicedc][^niceir][^niceta][^niceot][^niceel].',
    });

    const CATS = [['OG', 'Oversight and Governance', 'Executive Cybersecurity Leadership; new in v2.2.0: Cybersecurity Supply Chain Risk Management (OG-WRL-017)'], ['DD', 'Design and Development', 'new in v2.0.0: OT Cybersecurity Engineering (DD-WRL-009)'], ['IO', 'Implementation and Operation', 'Systems Administration, Network Operations'], ['PD', 'Protection and Defense', 'Defensive Cybersecurity, Incident Response, Threat Analysis'], ['IN', 'Investigation', 'Digital Evidence Analysis'], ['CI', 'Cyberspace Intelligence', 'All-Source Analysis, Cyber Intelligence Planning'], ['CE', 'Cyberspace Effects', 'Cyberspace Operations, Target Analysis']];
    st({
      text: '[[nice|NICE]] version 2.0.0 removed the intelligence work roles, such as All-Source Analysis, and left them to the Defense Department\'s [[dcwf|DCWF]]; in NICE, a state cyber intelligence analyst now maps to Threat Analysis (PD-WRL-006)[^nice200].',
      title: 'NICE work role categories, before and after version 2.0.0',
      frames: [
        { cap: 'Before version 2.0.0, NICE sorted its work roles into 7 categories[^nice200].', hl: [] },
        { cap: 'Version 2.0.0 removed the Cyberspace Intelligence and Cyberspace Effects categories; their roles can now be found in the DoD Cyber Workforce Framework[^nice200].', hl: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] },
        { cap: 'Threat Analysis (PD-WRL-006), under Protection and Defense, is the NICE home that remains for threat intelligence work[^niceta].', hl: [] },
        { cap: 'Version 2.0.0 added OT Cybersecurity Engineering (DD-WRL-009); version 2.2.0, released April 28, 2026, added Cybersecurity Supply Chain Risk Management (OG-WRL-017)[^nice220].', hl: [] },
      ],
      draw: (f) => V(CATS.map(([k, n, sub]) => {
        const gone = k === 'CI' || k === 'CE';
        const cls = f === 0 ? '' : gone ? (f === 1 ? 'acc' : 'ghost') : f === 2 && k === 'PD' ? 'blu pop' : f === 3 && (k === 'DD' || k === 'OG') ? 'blu pop' : '';
        return Fade(Box([{ s: `${n} (${k})`, cls: 'bold' }], { w: 380, sub, wrap: 350, cls }), gone && f >= 2);
      }), { gap: 6 }),
      art: { title: 'Roles removed in v2.0.0 (NICCS)', lang: 'text', body: 'Cyberspace Effects\n- Cyberspace Operations\n- Cyber Operations Planning\n- Exploitation Analysis\n- Mission Assessment\n- Partner Integration Planning\n- Target Analysis\n- Target Network Analysis\nCyberspace Intelligence\n- All-Source Analysis\n- All-Source Collection Management\n- All-Source Collection Requirements Management\n- Cyber Intelligence Planning\n- Multi-Disciplined Language Analysis' },
    });

    st({
      text: 'Each exam expects experience: [[secplus|Security+]] recommends 2 years, [[cysa|CySA+]] about 4 years in a [[soc|SOC]] or vulnerability role, and [[cissp|CISSP]] and [[cism|CISM]] each require 5 years before you can hold the certification[^secv8][^cysav4][^cisspexp][^isacaguide].',
      title: 'Years of experience each exam expects',
      draw: () => Bars([
        { label: 'Security+ V8', v: 2, text: '2, recommended' },
        { label: 'SecAI+', v: 2, text: '2 in security + 3–4 in IT' },
        { label: 'SecOT+', v: 3, text: '3 in OT + 2 in OT security' },
        { label: 'CySA+ V4', v: 4, text: 'about 4, recommended' },
        { label: 'CISSP', v: 5, text: '5, required', cls: 'acc' },
        { label: 'CISM', v: 5, text: '5, required', cls: 'acc' },
      ], { width: 140, max: 5 }),
      cap: 'Someone who passes CISSP without 5 years becomes an Associate of ISC2 and has 6 years to earn the experience; ISC2 counts a relevant degree, or an approved credential such as Security+, CySA+, GISF or GICSP, for one of the 5 years[^cisspexp]. ISACA waives up to 2 of CISM\'s 5 years[^isacaguide]. CompTIA lists its experience as recommended, not required[^secaip][^secot].',
      art: { title: 'The rule, from ISC2\'s experience requirements page', lang: 'text', body: 'Candidates must have a minimum of five years cumulative, full-time experience in two or more of the eight domains of the current CISSP Exam Outline.\n...\nA candidate who doesn\'t have the required experience to become a CISSP may become an Associate of ISC2 by successfully passing the CISSP examination. The Associate of ISC2 will then have six years to earn the five years required experience.', hl: [0] },
    });

    st({
      text: 'The 2024 analyst posting also asked for things no security exam provides: an active federal clearance, a Basic Intelligence Analyst Certification and completion of [[fema|FEMA]]\'s ICS-300 course on the [[incidentcmd|Incident Command System]][^jc436954][^ics300].',
      title: 'Two meanings of "ICS" in the same job',
      draw: () => H([
        V([Pill('ICS-300', { cls: 'blu' }), Box(['Incident Command System', { s: 'who commands, plans, supplies', cls: 'dim' }, { s: 'and speaks during an emergency', cls: 'dim' }], { w: 214 })], { gap: 6 }),
        V([Pill('ICS security', { cls: 'acc' }), Box(['industrial control system', { s: 'the PLCs, HMIs and SCADA', cls: 'dim' }, { s: 'that run a water plant', cls: 'dim' }], { w: 214 })], { gap: 6 }),
      ], { gap: 12, align: 'top' }),
      cap: 'A state cyber analyst works inside emergency management, so the job needs both: the incident-command vocabulary of the emergency operations center, and [[ics]] security for the utilities it supports.',
      art: { title: 'FEMA\'s course description (verbatim)', lang: 'text', body: 'ICS-300 Intermediate ICS for Expanding Incidents: ICS-300 provides training and resources for personnel who require advanced knowledge and application of the ICS. This course expands upon information covered in the ICS-100 and ICS-200 courses.' },
    });

    q({ q: 'A county posts a job for a cyber threat intelligence analyst who will brief the sheriff and the board of supervisors. Which certification\'s objectives match that job most closely?', choices: ['Security+ V8', 'GCTI', 'GICSP', 'CISM'], a: 1, why: 'GCTI\'s 9 objectives run from analysis and bias through attribution to writing assessments for executives, which are the tasks of the NICE Threat Analysis role.', hints: ['Security+ is the baseline; threat intelligence is a small part of one domain.', '', 'GICSP is about control-system engineering.', 'CISM is about running a security program.'] });
    q({ q: 'You meet the minimum qualifications for an Information Technology Specialist II threat intelligence job but hold none of the certifications the posting lists. What does that mean?', choices: ['You cannot apply: the certifications are required', 'You can apply: the certifications are desirable qualifications that rank applicants', 'You can apply only if you hold CISSP instead'], a: 1, why: 'Minimum qualifications come from the class specification; the listed certifications are factors for ranking candidates.', hints: ['The posting lists them under "Desirable Qualifications".', '', 'Neither posting names CISSP as a substitute.'] });

    // ------------------------------------------------------------ chapter 2
    ch('What each exam tests');
    st({
      text: 'An [[examdomain|exam domain]]\'s weight is its share of the questions: {dn} is {w}% of {en}{nqs}.',
      title: 'Domain weights in % (click a bar for its topics)',
      state: { ex: 'sec8', dom: 3 },
      controls: [{ k: 'ex', type: 'choice', label: 'Exam', options: WEIGHTED.map((k) => [k, EX[k].n]) }],
      calc: (s) => {
        const e = EX[s.ex], i = Math.min(s.dom, e.d.length - 1), d = e.d[i];
        return { di: i, dn: d[0], w: d[2], en: `${e.n} (${e.code})`, nqs: e.q ? `, about ${Math.round((e.q * d[2]) / 100)} of its ${e.qs} questions` : '' };
      },
      draw: (f, s) => { const e = EX[s.ex], d = e.d[s.di]; return V([Bars(e.d.map((x, i) => ({ label: x[1], v: x[2], text: x[2] + '%', cls: i === s.di ? 'acc' : '', set: ['dom', i] })), { width: 200, max: 40 }), Lines(`${d[0]}: ${d[3]}.`, { size: 12.5, maxW: 380, cls: 'accT' })], { gap: 10, align: 'left' }); },
      cap: 'Click a bar to show that domain\'s main topics under the chart.',
      art: { title: 'Expected questions per domain', lang: 'py', body: (s) => {
        const e = EX[s.ex];
        if (!e.q) return `# ${e.n} (${e.code}): weights from ${e.by}; no question count used\n` + e.d.map((d) => `print("${d[1]}", "${d[2]}%")`).join('\n');
        return `# ${e.n} (${e.code}): ${e.qs} questions; weights from ${e.by}\nn = ${e.q}\nweights = {\n` + e.d.map((d) => `    "${d[1]}": ${d[2]},`).join('\n') + `\n}\nfor name, w in weights.items():\n    print(f"{name:<20} {w:>4}%  ~{n * w / 100:.0f} questions")`;
      }, hl: (s) => [(EX[s.ex].q ? 3 : 1) + Math.min(s.dom, EX[s.ex].d.length - 1)] },
      note: 'CISSP is adaptive and asks 100 to 150 items, so its estimate uses the maximum, 150[^cissp24]. Sources: CompTIA objective documents[^sy0801][^cs0004][^sot001] and the SecAI+ page[^secaip]; ISC2[^cissp27][^cc26]; ISACA[^cism26].',
    });

    const OBJ = {
      sec8: [['1.1', 'Explain'], ['1.2', 'Given a scenario'], ['1.3', 'Explain'], ['2.1', 'Explain'], ['2.2', 'Describe'], ['2.3', 'Describe'], ['2.4', 'Explain'], ['2.5', 'Given a scenario'], ['2.6', 'Summarize'], ['3.1', 'Compare and contrast'], ['3.2', 'Given a scenario'], ['3.3', 'Summarize'], ['3.4', 'Explain'], ['4.1', 'Given a scenario'], ['4.2', 'Explain'], ['4.3', 'Given a scenario'], ['4.4', 'Explain'], ['4.5', 'Given a scenario'], ['4.6', 'Given a scenario'], ['4.7', 'Summarize'], ['4.8', 'Given a scenario'], ['5.1', 'Explain'], ['5.2', 'Explain'], ['5.3', 'Explain'], ['5.4', 'Summarize'], ['5.5', 'Explain'], ['5.6', 'Given a scenario']],
      cysa4: [['1.1', 'Explain'], ['1.2', 'Given a scenario'], ['1.3', 'Given a scenario'], ['1.4', 'Explain'], ['1.5', 'Explain'], ['1.6', 'Summarize'], ['2.1', 'Given a scenario'], ['2.2', 'Given a scenario'], ['2.3', 'Given a scenario'], ['2.4', 'Explain'], ['3.1', 'Summarize'], ['3.2', 'Summarize'], ['3.3', 'Given a scenario'], ['4.1', 'Explain'], ['4.2', 'Explain']],
      secot: [['1.1', 'Given a scenario'], ['1.2', 'Explain'], ['1.3', 'Explain'], ['1.4', 'Explain'], ['1.5', 'Compare and contrast'], ['2.1', 'Explain'], ['2.2', 'Explain'], ['2.3', 'Explain'], ['2.4', 'Explain'], ['2.5', 'Explain'], ['3.1', 'Summarize'], ['3.2', 'Explain'], ['3.3', 'Explain'], ['3.4', 'Given a scenario'], ['4.1', 'Explain'], ['4.2', 'Summarize'], ['4.3', 'Given a scenario'], ['4.4', 'Given a scenario'], ['4.5', 'Given a scenario'], ['4.6', 'Given a scenario'], ['5.1', 'Summarize'], ['5.2', 'Given a scenario'], ['5.3', 'Explain'], ['5.4', 'Given a scenario'], ['5.5', 'Explain'], ['6.1', 'Describe'], ['6.2', 'Summarize'], ['6.3', 'Given a scenario'], ['6.4', 'Explain'], ['6.5', 'Given a scenario'], ['6.6', 'Compare and contrast']],
    };
    const VERBS = ['Given a scenario', 'Explain', 'Summarize', 'Describe', 'Compare and contrast'];
    const byVerb = (k) => VERBS.map((v) => [v, OBJ[k].filter((o) => o[1] === v).map((o) => o[0])]).filter((x) => x[1].length);
    st({
      text: 'An objective\'s first words tell you what kind of question to expect: "Given a scenario" objectives ask you to apply a skill to a situation, and "Explain" or "Summarize" objectives ask you to know concepts; {sc} of the {nobj} objectives in {on} are scenarios.',
      title: 'How CompTIA objectives begin (counted from the objective documents)',
      state: { ox: 'sec8' },
      controls: [{ k: 'ox', type: 'choice', label: 'Exam', options: [['sec8', 'Security+ V8'], ['cysa4', 'CySA+ V4'], ['secot', 'SecOT+']] }],
      calc: (s) => ({ sc: OBJ[s.ox].filter((o) => o[1] === 'Given a scenario').length, nobj: OBJ[s.ox].length, on: EX[s.ox].n }),
      draw: (f, s) => Bars(byVerb(s.ox).map(([v, ns]) => ({ label: v, v: ns.length, text: `${ns.length} of ${OBJ[s.ox].length}`, cls: v === 'Given a scenario' ? 'acc' : '' })), { width: 190, max: 14 }),
      cap: 'Scenario objectives are the likeliest source of [[pbq|performance-based questions]], which have you configure, sort or analyze; practice those hands-on.',
      art: { title: 'Count the objectives by first words', lang: 'py', wrap: true, body: (s) => `# ${EX[s.ox].code} objectives, grouped by their first words\nobjectives = {\n` + byVerb(s.ox).map(([v, ns]) => `    "${v}": ${JSON.stringify(ns).replace(/","/g, '", "')},`).join('\n') + `\n}\nfor verb, nums in objectives.items():\n    print(f"{verb:<21} {len(nums):>2}")`, hl: [2] },
      note: 'Counted by this course from the objective documents[^sy0801][^cs0004][^sot001]. CompTIA does not say which objectives its performance-based questions come from.',
    });

    const GX = ['gcih', 'gcti', 'grid', 'gicsp'];
    const GFMT = { gcih: ['106 questions', '4 hours', '69%'], gcti: ['82 questions', '3 hours', '71%'], grid: ['75 questions', '2 hours', '74%'], gicsp: ['82 questions', '3 hours', '71%'] };
    const GCRS = { gcih: 'sec504', gcti: 'for578', grid: 'ics515', gicsp: 'ics410' };
    st({
      text: '[[giac|GIAC]] lists each exam\'s objectives without weights, so treat every objective as fair game: [[gcih|GCIH]] has 15, [[gcti|GCTI]] 9, [[grid|GRID]] 7 and [[gicsp|GICSP]] 10.',
      title: 'GIAC exam objectives (names as GIAC gives them; summaries by this course)',
      state: { g: 'gcti' },
      controls: [{ k: 'g', type: 'choice', label: 'Exam', options: GX.map((k) => [k, EX[k].n]) }],
      calc: (s) => ({ gq: GFMT[s.g][0], gt: GFMT[s.g][1], gp: GFMT[s.g][2], gn: EX[s.g].n, gc: EX[s.g].code }),
      view: (f, s) => `<ol style="margin:0;padding-left:24px;font-size:14.5px;line-height:1.4">${EX[s.g].d.map((d) => `<li style="margin:0 0 6px"><b>${esc(d[0])}</b><br><span style="color:var(--ink2)">${esc(d[3])}</span></li>`).join('')}</ol>`,
      controlsTop: true,
      cap: (s) => `{gn}: {gq} in {gt}, pass mark {gp}[^${s.g}]. SANS\'s {gc} course prepares candidates for this exam[^${GCRS[s.g]}].`,
      note: 'GIAC exams are proctored online through ProctorU or in person at Pearson VUE centers, and you have 120 days from activation to sit the exam. The GCIH, GCTI and GICSP pages describe hands-on [[cyberlive|CyberLive]] questions[^gcih][^gicsp].',
    });

    q({ q: 'Security+ V8 has up to 90 questions and Security Operations is 27% of it. About how many Security Operations questions should you expect?', choices: ['About 10', 'About 24', 'About 40'], a: 1, why: '90 × 27% = 24.3, so about 24.', hints: ['That would be about 11%.', '', 'That would be about 44%.'] });

    // ------------------------------------------------------------ chapter 3
    ch('What changed in 2026: AI and OT');
    const TL = [
      { t: '2026-02-17', s: 'SecAI+ (CY0-001) launches', sub: 'CompTIA\'s first AI security exam' },
      { t: '2026-04-28', s: 'NICE Framework Components v2.2.0', sub: 'adds a supply chain risk work role' },
      { t: '2026-06-23', s: 'CySA+ V4 (CS0-004) launches', sub: 'adds AI in security operations' },
      { t: '2026-09-01', s: 'ISC2 CC 2026 outline takes effect', sub: 'adds threat intelligence and quantum-resistant cryptography' },
      { t: '2026-11-03', s: 'Updated CISM exam available' },
      { t: '2026-11-17', s: 'Security+ V8 (SY0-801) launches', sub: 'objective 2.6: AI threats' },
      { t: '2026-11-24', s: 'ISC2 announces the 2027 CISSP outline' },
      { t: '2026-12-08', s: 'SecOT+ (SOT-001) launches', sub: 'CompTIA\'s first OT security exam' },
      { t: '2026-12-22', s: 'CySA+ V3 retires in English' },
      { t: '2027-04-15', s: 'CISSP 2027 outline takes effect', sub: 'adds OT, post-quantum cryptography, adversarial AI' },
      { t: '2027-06-11', s: 'Security+ V7 retires in English' },
    ];
    st({
      text: 'Between February 2026 and June 2027, [[comptia|CompTIA]], [[isc2|ISC2]] and [[isaca|ISACA]] launch two new exams and update five others, so check the exam code on a study guide before you buy it.',
      title: 'Exam changes, 2026–2027',
      frames: [
        { cap: 'First half of 2026: a new AI exam, a NICE Framework update and a new CySA+.', hl: [0, 1], ms: 2600 },
        { cap: 'Autumn 2026: new outlines for CC and CISM, then Security+ V8 on November 17.', hl: [2, 3], ms: 2600 },
        { cap: 'December 2026: CompTIA\'s OT exam, SecOT+, launches on December 8; CySA+ V3 retires in English on December 22.', hl: [4, 5], ms: 2600 },
        { cap: '2027: the new CISSP outline on April 15; Security+ V7 retires in English on June 11.', hl: [6, 7], ms: 2600 },
      ],
      draw: (f) => Timeline(TL, { upto: [2, 6, 8, 10][f], on: [2, 6, 7, 10][f], width: 430 }),
      art: { title: 'Exam codes that change', lang: 'text', body: 'SecAI+       new     CY0-001\nCySA+        CS0-003 -> CS0-004\nCC           2022 outline -> 2026 outline\nSecurity+    SY0-701 -> SY0-801\nSecOT+       new     SOT-001\nCySA+ V3     retires (English) 2026-12-22\nCISSP        2024 outline -> 2027 outline\nSecurity+ V7 retires (English) 2027-06-11' },
      note: 'Dates from CompTIA[^secaip][^cysav4][^cysav3][^secv8][^secv7][^secot], NIST[^nice220], ISC2[^cc26][^cissp27] and ISACA[^cism26].',
    });

    const S7 = EX.sec7.d.map((d) => d[2]), S8 = EX.sec8.d.map((d) => d[2]), SN = EX.sec8.d.map((d) => d[1]);
    st({
      text: '[[secplus|Security+]] V8 moved weight from program management to fundamentals and threats: Security Program Management and Oversight fell from 20% to 14%, General Security Concepts rose from 12% to 16%, and threats rose from 22% to 24%[^secv7][^secv8].',
      title: 'Security+ domain weights, V7 to V8',
      frames: [
        { cap: 'Security+ V7 (SY0-701), launched November 7, 2023, in % of questions.', hl: [2], ms: 2400 },
        { cap: 'Security+ V8 (SY0-801), launched November 17, 2026, in % of questions.', hl: [3], ms: 2400 },
        { cap: 'The change in percentage points: program management lost 6; general concepts gained 4.', hl: [4, 5, 6, 7, 8, 9, 10], ms: 3200 },
      ],
      draw: (f) => Bars(SN.map((n, i) => {
        if (f < 2) { const v = (f ? S8 : S7)[i]; return { label: n, v, text: v + '%', cls: f ? 'blu' : '' }; }
        const dv = S8[i] - S7[i];
        return { label: n, v: Math.abs(dv), text: (dv > 0 ? '+' : dv < 0 ? '−' : '') + Math.abs(dv) + ' points', cls: dv < 0 ? 'acc' : 'blu' };
      }), { width: 200, max: f < 2 ? 30 : 8 }),
      art: { title: 'The difference, computed', lang: 'py', body: `names = ["${SN.slice(0, 3).join('", "')}",\n         "${SN.slice(3).join('", "')}"]\nv7 = ${JSON.stringify(S7).replace(/,/g, ', ')}\nv8 = ${JSON.stringify(S8).replace(/,/g, ', ')}\nfor name, a, b in zip(names, v7, v8):\n    print(f"{name:<19} {a:>2}% -> {b:>2}%  ({b - a:+d})")\n# General concepts    12% -> 16%  (+4)\n# Threats & attacks   22% -> 24%  (+2)\n# Architecture        18% -> 19%  (+1)\n# Operations          28% -> 27%  (-1)\n# Program management  20% -> 14%  (-6)` },
    });

    const NAMED = {
      sec8: { n: 'Security+ V8', ai: [1, 'Objective 2.6, "Summarize threats and vulnerabilities associated with artificial intelligence (AI) usage", lists 13: model manipulation, poisoning, prompt injection, data loss, bias, explainability, hallucinations, jailbreaking, evasion, privacy, ethical considerations, session hijacking, code execution. Objective 2.4 adds large language models as an attack surface; 4.6 adds agentic AI.', 'sy0801'], ot: [1, 'Named twice: "Operational technology (OT)-based" threat vectors (2.3) and OT as an architecture model (3.1). The words ICS and SCADA do not appear.', 'sy0801'], pq: [0, 'The objectives do not contain the word "quantum".', 'sy0801'] },
      cysa4: { n: 'CySA+ V4', ai: [1, 'Objective 1.6, "Summarize concepts related to the use of AI in security operations": risks (hallucinations, data exposure, model poisoning, malicious prompts), governance (AI usage policies) and use cases from analyzing log files to incident investigation.', 'cs0004'], ot: [1, 'Objective 1.1 lists critical infrastructure concepts: operational technology (OT), industrial control system (ICS), supervisory control and data acquisition (SCADA).', 'cs0004'], pq: [0, 'The objectives do not contain the word "quantum".', 'cs0004'] },
      secot: { n: 'SecOT+', ai: [1, 'Objective 1.5 lists artificial intelligence (AI) capabilities, including generative AI, among the infrastructure considerations for OT.', 'sot001'], ot: [1, 'The whole exam: six OT domains, 31 objectives.', 'sot001'], pq: [0, 'The objectives do not contain the word "quantum".', 'sot001'] },
      gcih: { n: 'GCIH', ai: [1, 'Two objectives: "Integrating LLMs with Offensive Operations" (prompt processing, risks, attacks and defenses) and "Malware and AI Assisted Investigations".', 'gcih'], ot: [0, 'None of its 15 objectives is about OT.', 'gcih'], pq: [0, 'None of its 15 objectives is about post-quantum cryptography.', 'gcih'] },
      cissp27: { n: 'CISSP 2027', ai: [1, 'Domain 1 adds AI ethics; Domain 3 adds adversarial AI and model poisoning.', 'cissp27'], ot: [1, 'Domain 3 adds operational technology (OT) and autonomous systems.', 'cissp27'], pq: [1, 'Domain 3 adds post-quantum cryptography.', 'cissp27'] },
      cc: { n: 'CC 2026', ai: [1, 'Foundational AI topics, such as identifying AI assets and recognizing automated threats, are integrated throughout the outline.', 'cc26'], ot: [1, 'Domain 4 gives more attention to wireless, IoT and industrial control systems.', 'cc26'], pq: [1, 'Domain 5 adds quantum-resistant cryptography.', 'cc26'] },
    };
    const TOP = [['ai', 'AI'], ['ot', 'OT or ICS'], ['pq', 'Post-quantum']];
    st({
      text: 'Every exam outline in this table now names AI, most name [[ot|OT]], and only [[isc2|ISC2]]\'s name [[pqc|post-quantum cryptography]]; click a cell to read what the outline actually says.',
      title: 'Is the topic named in the exam outline? (click a cell)',
      state: { cell: 'sec8.ai' },
      draw: (f, s) => { const [e, t] = s.cell.split('.'); return V([Table([['Exam', ...TOP.map((t) => t[1])], ...Object.entries(NAMED).map(([k, r]) => [{ s: r.n, b: true }, ...TOP.map(([t]) => ({ s: r[t][0] ? 'named' : 'not named', cls: s.cell === `${k}.${t}` ? 'acc' : r[t][0] ? 'blu' : '', set: ['cell', `${k}.${t}`] }))])], { colW: [104, 88, 88, 100] }), Doc(`${NAMED[e].n}, ${TOP.find((x) => x[0] === t)[1]}`, [NAMED[e][t][1]], { width: 380, cls: 'acc' })], { gap: 10 }); },
      cap: (s) => { const [e, t] = s.cell.split('.'); return `The box under the table summarizes the ${NAMED[e].n} outline[^${NAMED[e][t][2]}]; click another cell to compare.`; },
      art: { title: 'Checking the objective documents (run by this course, 2026-12-17)', lang: 'sh', body: '$ pdftotext SY0-801_objectives.pdf - | grep -ci quantum\n0\n$ pdftotext SY0-801_objectives.pdf - | grep -c SCADA\n0\n$ pdftotext CS0-004_objectives.pdf - | grep -c SCADA\n2\n$ pdftotext SOT-001_objectives.pdf - | grep -ci quantum\n0', wrap: true },
    });

    st({
      text: 'For control systems the depth sits in the specialist exams: [[secplus|Security+]] V7 named [[ics|industrial control systems]] as an architecture model and V8 names only "[[ot|OT]]" in two places, while [[secot|SecOT+]], [[gicsp|GICSP]] and [[grid|GRID]] spend every objective on it[^secv7][^sy0801][^sot001].',
      title: 'Objectives devoted to OT, by exam',
      draw: () => Bars([
        { label: 'Security+ V8', v: 0, text: '0 of 27 (OT named twice)' },
        { label: 'CySA+ V4', v: 0, text: '0 of 15 (OT named once)' },
        { label: 'GRID', v: 7, text: '7 of 7', cls: 'blu' },
        { label: 'GICSP', v: 10, text: '10 of 10', cls: 'blu' },
        { label: 'SecOT+', v: 31, text: '31 of 31', cls: 'blu' },
      ], { width: 160, max: 31 }),
      cap: 'A mainstream exam teaches that OT exists; an OT exam teaches how a water plant\'s controllers, protocols and safety systems work. For either, study [[@ics-basics]] and [[@ot-attacks]].',
      art: { title: 'The same idea in V7 and V8 (verbatim)', lang: 'text', body: 'Security+ V7 page, Security architecture (18%):\n  "Architecture models: comparing on-premises, cloud, virtualization, Internet of Things (IoT), industrial control systems (ICS), and infrastructure as code (IaC)."\n\nSecurity+ V8 objective 3.1, Architecture and infrastructure concepts:\n  Cloud ... Infrastructure as Code (IaC)\n  OT\n  On-premises infrastructure\n  Air-gapped network', hl: [1, 5] },
    });

    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dOf = (m) => new Date(Date.UTC(2026, 11 + m, 17));
    const dStr = (d) => `${MON[d.getUTCMonth()]} 17, ${d.getUTCFullYear()}`;
    const iso = (d) => d.toISOString().slice(0, 10);
    const VER = [
      ['Security+ V7', '2023-11-07', '2027-06-11'], ['Security+ V8', '2026-11-17', null],
      ['CySA+ V3', '2023-06-06', '2026-12-22'], ['CySA+ V4', '2026-06-23', null],
      ['CISSP 2024 outline', '2024-04-15', '2027-04-14'], ['CISSP 2027 outline', '2027-04-15', null],
    ];
    st({
      text: 'Your exam date decides your version: on {m}, you can sit {sv} for [[secplus|Security+]] and {cv} for [[cysa|CySA+]], and [[cissp|CISSP]] follows its {iv} outline.',
      title: 'Which versions you can sit on a given date (English exams)',
      state: { m: 5 },
      controls: [{ k: 'm', type: 'range', min: 0, max: 18, step: 1, label: 'Exam date', fmt: (v) => dStr(dOf(v)) }],
      calc: (s) => { const d = iso(dOf(s.m)); return { sv: d <= '2027-06-11' ? 'V7 or V8' : 'only V8', cv: d <= '2026-12-22' ? 'V3 or V4' : 'only V4', iv: d >= '2027-04-15' ? '2027' : '2024' }; },
      draw: (f, s) => Raw(400, VER.length * 30 + 34, (x, y) => {
        const lw = 124, aw = 268, t0 = Date.UTC(2026, 10, 1), t1 = Date.UTC(2028, 6, 1), X = (t) => x + lw + ((t - t0) / (t1 - t0)) * aw;
        const at = dOf(s.m).getTime(), d = iso(dOf(s.m));
        let o = '';
        VER.forEach(([n, a, b], i) => {
          const yy = y + i * 30, on = a <= d && (!b || d <= b), xa = X(Math.max(t0, Date.parse(a))), xb = b ? X(Date.parse(b)) : x + lw + aw;
          o += `<text x="${x + lw - 8}" y="${yy + 16}" text-anchor="end" font-size="12.5" class="${on ? 'bluT bold' : 'dim'}">${esc(n)}</text><rect x="${xa}" y="${yy + 5}" width="${Math.max(2, xb - xa)}" height="16" rx="3" class="bar ${on ? 'blu' : 'off'}"/>`;
        });
        const yb = y + VER.length * 30;
        [[2026, 11], [2027, 5], [2027, 11]].forEach(([yr, mo]) => { const tx = X(Date.UTC(yr, mo, 1)); o += `<text x="${tx}" y="${yb + 26}" text-anchor="middle" font-size="11" class="mono dim">${MON[mo]} ${yr}</text><path d="M${tx} ${yb + 2} V${yb + 12}" class="ln" style="opacity:.5"/>`; });
        o += `<path d="M${X(at)} ${y} V${yb + 4}" class="ln acc" style="stroke-width:2.5"/><circle cx="${X(at)}" cy="${yb + 4}" r="4" class="dot acc"/>`;
        return o;
      }),
      art: { title: 'The same rule in code', lang: 'py', body: (s) => { const d = dOf(s.m); return `from datetime import date\nexam = date(${d.getUTCFullYear()}, ${d.getUTCMonth() + 1}, 17)\nprint("Security+:", "V7 or V8" if exam <= date(2027, 6, 11) else "only V8")\nprint("CySA+:", "V3 or V4" if exam <= date(2026, 12, 22) else "only V4")\nprint("CISSP outline:", "2027" if exam >= date(2027, 4, 15) else "2024")`; }, hl: [1] },
      note: 'Translated Security+ V7 exams run until August 13, 2027 and translated CySA+ V3 exams until March 23, 2027[^secv7][^cysav3]. The CISSP 2027 outline applies from April 15, 2027[^cissp27].',
    });

    q({ q: 'You plan to sit CISSP on May 3, 2027. Which outline should you study?', choices: ['The 2024 outline', 'The 2027 outline', 'Either: ISC2 lets you choose'], a: 1, why: 'The 2027 outline applies to exams taken on or after April 15, 2027.', hints: ['That outline covers exams before April 15, 2027.', '', 'ISC2 sets one outline for each exam date.'] });
    q({ q: 'A manager says Security+ now covers OT security because V8 mentions OT. Which reply is accurate?', choices: ['Right: V8 has an OT domain', 'Partly: V8 names OT in two places among 27 objectives; OT depth needs SecOT+, GICSP or GRID', 'Wrong: V8 never mentions OT'], a: 1, why: 'OT appears as a threat vector (objective 2.3) and an architecture model (objective 3.1); no objective is about OT.', hints: ['V8 has five domains, and none of them is about OT.', '', 'V8 does mention OT, twice.'] });

    // ------------------------------------------------------------ chapter 4
    ch('From exam domain to Cyberbook lesson');
    st({
      text: 'Pick an exam to see which lessons in this course teach each of its domains and what the course leaves out: "taught" means a lesson covers most of the domain, and "partly" means some of it.',
      title: 'Exam domains mapped to lessons (this course\'s own judgment)',
      state: { mx: 'sec8', gaps: false },
      controls: [
        { k: 'mx', type: 'choice', label: 'Exam', options: MAPPED.map((k) => [k, EX[k].n]) },
        { k: 'gaps', type: 'toggle', label: 'Show only what is not fully taught' },
      ],
      controlsTop: true,
      calc: (s) => ({ cov: r1(covOf(s.mx)), mn: EX[s.mx].n }),
      view: (f, s) => {
        const e = EX[s.mx];
        const rows = e.d.filter((d) => !(s.gaps && d[5] === 2)).map((d) => {
          const w = e.giac ? 'objective' : d[2] + '%';
          return `<div style="padding:8px 2px;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:10px;font-weight:600;font-size:15px"><span>${esc(d[0])}</span><span class="mono" style="color:var(--ink3);font-size:13px;white-space:nowrap">${w}</span></div>` +
            `<div style="font-size:14px;margin-top:2px"><b style="color:${CVC[d[5]]}">${CVN[d[5]]}</b>${d[4].length ? ': ' + d[4].map(lessonLink).join(', ') : ''}</div>` +
            (d[6] && d[5] < 2 ? `<div style="font-size:13.5px;color:var(--ink2);margin-top:2px">Not taught here: ${esc(d[6])}</div>` : '') + '</div>';
        });
        return `<div style="font-size:14.5px;line-height:1.45">${rows.join('') || '<p style="margin:0">Every domain is taught.</p>'}</div>`;
      },
      cap: 'This course teaches about **{cov}%** of {mn}\'s weight, counting "partly" as half.',
      note: 'For GIAC exams each objective counts equally, because GIAC does not publish weights.',
    });

    const COVS = MAPPED.map((k) => ({ k, c: covOf(k) })).sort((a, b) => b.c - a.c);
    st({
      text: 'By this course\'s own map, it teaches about {top} of {topn}\'s weight and {bot} of {botn}\'s; broad exams such as [[cissp|CISSP]] and exams with hands-on specialist objectives, such as [[secai|SecAI+]] and [[gcih|GCIH]], score lowest.',
      title: 'Share of each exam\'s weight this course teaches, in % ("partly" counts half; click a bar)',
      state: { cx: 'cism' },
      calc: () => ({ top: r1(COVS[0].c) + '%', topn: EX[COVS[0].k].n, bot: r1(COVS[COVS.length - 1].c) + '%', botn: EX[COVS[COVS.length - 1].k].n }),
      draw: (f, s) => Bars(COVS.map(({ k, c }) => ({ label: EX[k].n, v: c, text: r1(c) + '%', cls: k === s.cx ? 'acc' : 'blu', set: ['cx', k] })), { width: 200, max: 100 }),
      cap: (s) => `The code below computes the share for **${EX[s.cx].n}**.`,
      art: { title: 'How the share is computed', lang: 'py', body: (s) => {
        const e = EX[s.cx];
        return `# ${e.n}: (weight, coverage) per ${e.giac ? 'objective; GIAC has no weights, so each counts 1' : 'domain'}\n# coverage: 2 = taught, 1 = partly, 0 = not covered\ndomains = [${e.d.map((d) => `(${wOf(e, d)}, ${d[5]})`).join(', ')}]\ntaught = sum(w * c / 2 for w, c in domains) / sum(w for w, _ in domains)\nprint(f"{taught * 100:.1f}%")  # prints ${r1(covOf(s.cx))}%`;
      } },
    });

    st({
      text: 'To study for one exam, start with the lessons that serve the most of its weight: this ranking splits each domain\'s weight, discounted by how well the course covers it, evenly among the lessons that teach it.',
      title: 'Lessons ranked by the share of the exam they serve (top 8)',
      state: { sx: 'cysa4' },
      controls: [{ k: 'sx', type: 'choice', label: 'Exam', options: MAPPED.map((k) => [k, EX[k].n]) }],
      controlsTop: true,
      calc: (s) => ({ first: lessonTitle(rankFor(s.sx)[0][0]) }),
      view: (f, s) => {
        const rk = rankFor(s.sx).slice(0, 8), mx = rk[0][1];
        return `<ol style="margin:0;padding-left:26px;font-size:14.5px;line-height:1.35">${rk.map(([l, p]) => `<li style="margin:0 0 7px">${lessonLink(l)}<br><span style="display:inline-block;height:8px;width:${Math.round((p / mx) * 160)}px;background:var(--blu);border-radius:3px;margin-right:6px"></span><span class="mono" style="font-size:12.5px;color:var(--ink3)">${p.toFixed(1)}% of the exam</span></li>`).join('')}</ol>`;
      },
      cap: 'Start with **{first}**.',
      art: { title: 'The ranking rule', lang: 'py', body: (s) => {
        const e = EX[s.sx];
        return `# ${e.n}: (weight, coverage 0-2, lessons) per ${e.giac ? 'objective' : 'domain'}\ndomains = [\n${e.d.filter((d) => d[4].length).map((d) => `    (${wOf(e, d)}, ${d[5]}, ${JSON.stringify(d[4]).replace(/","/g, '", "')}),`).join('\n')}\n]\ntotal = ${e.d.reduce((a, d) => a + wOf(e, d), 0)}\nscore = {}\nfor w, cov, lessons in domains:\n    for lesson in lessons:\n        score[lesson] = score.get(lesson, 0) + w / total * 100 * cov / 2 / len(lessons)\nbest = max(score, key=score.get)\nprint(best, f"{score[best]:.2f}")  # prints ${rankFor(s.sx)[0][0]} ${rankFor(s.sx)[0][1].toFixed(2)}`;
      } },
    });

    const ZG = MAPPED.map((k) => [EX[k].n, EX[k].d.filter((d) => d[5] === 0).length]);
    st({
      text: 'Some exam topics are outside this course entirely; learn them from the certifying body\'s own materials and hands-on labs.',
      title: 'Exam topics this course does not teach',
      draw: () => Table([
        ['Topic', 'Where exams test it'],
        ['Secure software development and secure coding', 'CISSP Domain 8 (10%; 11.2% from 2027)'],
        ['Web application and API attacks', 'GCIH: 3 of 15 objectives'],
        ['Data classification, retention and destruction', 'CISSP Domain 2 (10%; 12% from 2027)'],
        ['Malware analysis', 'GCTI and GCIH: 1 objective each'],
        ['Hands-on tools such as Nmap, Metasploit and netcat', 'GCIH; CySA+ objective 1.3 (tools)'],
        ['Physical and facility security', 'CISSP Domains 3 and 7; SecOT+ objective 4.2'],
        ['Audit and penetration-test engagement types', 'Security+ objective 5.5; CISSP Domain 6'],
      ], { colW: [206, 190] }),
      cap: 'The course instead goes deep where exams are thin: intelligence tradecraft ([[@tradecraft]]), sharing under the law ([[@sharing]]), who does what in a California incident ([[@who-does-what]]) and post-quantum migration ([[@pqc-migration]]).',
      art: { title: 'Uncovered domains or objectives per exam (from the map above)', lang: 'py', body: `gaps = {\n${ZG.map(([n, z]) => `    "${n}": ${z},`).join('\n')}\n}\nprint(max(gaps, key=gaps.get), "has the most")  # prints ${ZG.reduce((a, b) => (b[1] > a[1] ? b : a))[0]} has the most` },
    });

    q({ q: 'A colleague preparing for CISSP finishes every lesson in this course. Which of these domains should they study elsewhere first?', choices: ['Identity and Access Management', 'Software Development Security', 'Security Operations'], a: 1, why: 'Software Development Security (10% now, 11.2% from April 2027) is a domain this course does not teach; lessons teach most of the other two.', hints: ['The identity and Active Directory lessons teach most of it.', '', 'The incident response and detection lessons teach most of it.'] });

    // ------------------------------------------------------------ chapter 5
    ch('Specialist exams for intelligence, response and OT', { detail: true });
    const GT = [
      ['Analysis of Intelligence', 'K0658', 'Knowledge of cognitive biases', 'tradecraft'],
      ['Intelligence Fundamentals', 'T1686', 'Identify intelligence requirements', 'tradecraft'],
      ['Sharing Intelligence', 'T1054', 'Scope analysis reports to various audiences that accounts for data sharing classification restrictions', 'sharing'],
      ['Intelligence Application', 'T1651', 'Prepare threat and target briefings', 'q4-2026'],
      ['Campaigns and Attribution', 'T1053', 'Identify and characterize intrusion activities against a victim or target', 'nation-states'],
      ['Kill Chain, Diamond Model, and Courses of Action Matrix', 'T0845', 'Identify cyber threat tactics and methodologies', 'frameworks'],
      ['Collecting and Storing Data Sets', 'T1645', 'Coordinate all-source collection activities', 'sharing'],
      ['Pivoting', 'T1644', 'Develop cyber operations indicators', ''],
      ['Malware as a Collection Source', 'K0480', 'Knowledge of malware', ''],
    ];
    st({
      text: 'Each of [[gcti|GCTI]]\'s 9 objectives lines up with a task or knowledge statement in the [[nice|NICE]] Threat Analysis role, which is why GCTI is the closest exam to a state cyber intelligence analyst\'s job[^gcti][^niceta].',
      title: 'GCTI objectives beside NICE Threat Analysis statements (click a row)',
      state: { gr: 2 },
      draw: (f, s) => Table([['GCTI objective', 'NICE'], ...GT.map(([a, b], i) => [{ s: a, b: true, cls: i === s.gr ? 'acc' : '', set: ['gr', i] }, { s: b, mono: true, cls: i === s.gr ? 'acc' : '', set: ['gr', i] }])], { colW: [290, 76] }),
      cap: (s) => `**${GT[s.gr][0]}** pairs with ${GT[s.gr][1]}: "${GT[s.gr][2]}". Lesson: ${GT[s.gr][3] ? `[[@${GT[s.gr][3]}]]` : 'not taught in this course'}.`,
      art: { title: 'The selected NICE statement (NICCS, PD-WRL-006)', lang: 'json', wrap: true, body: (s) => JSON.stringify({ work_role: 'Threat Analysis (PD-WRL-006)', id: GT[s.gr][1], statement: GT[s.gr][2] }, null, 2) },
      note: 'The pairing is this course\'s; GIAC and NIST do not publish a mapping between them.',
    });

    st({
      text: 'Three OT exams aim at different people: [[gicsp|GICSP]] at engineers who build and harden control systems, [[grid|GRID]] at analysts and responders who detect and investigate attacks on them, and [[secot|SecOT+]] at OT staff and IT security staff moving into OT[^gicsp][^grid][^secot].',
      title: 'The three OT exams side by side',
      draw: () => Table([
        ['', 'GICSP', 'GRID', 'SecOT+'],
        [{ s: 'Course', b: true }, 'SANS ICS410 (optional)', 'SANS ICS515 (optional)', 'CompTIA CertMaster (optional)'],
        [{ s: 'Format', b: true }, '82 questions, 3 hours, pass 71%', '75 questions, 2 hours, pass 74%', 'up to 95 questions, 90 minutes, pass 750 of 900'],
        [{ s: 'Focus', b: true }, 'Purdue levels 0–3, protocols, endpoint hardening, wireless', 'ICS threat intelligence, detection, monitoring, forensics, incident response', 'safety, risk, threat intelligence, architecture, operations, incident management'],
        [{ s: 'Fee', b: true }, '$999', '$999', '$439'],
      ], { colW: [62, 112, 112, 112], size: 12 }),
      cap: 'In this course\'s view, a state analyst who judges the regional consequences of an attack on a utility, without touching its network, is best served by GRID\'s threat intelligence and incident response objectives; GICSP suits someone who works with plant engineers.',
      art: { title: 'SecOT+ objective 3.2, historical events (verbatim)', lang: 'text', body: 'Direct impact\n  Stuxnet\n  TRISIS\n  BlackEnergy 2 and BlackEnergy 3\n  FrostyGoop\n  Industroyer\nIndirect impact\n  Colonial Pipeline\n  SolarWinds\n  Maersk\n  AcidRain\n  2024 CrowdStrike\n  Collins Aerospace/RTX' },
      note: 'Fees from GIAC[^giacprice] and CompTIA[^vouchers]; courses from SANS[^ics410][^ics515]; objectives from the exam pages and the SecOT+ objective document[^sot001].',
    });

    st({
      text: '[[gcih|GCIH]] tests two incident-handling models: [[picerl|PICERL]], six phases in a line, and [[sans|SANS]]\'s newer [[dair|DAIR]], which loops through scope, contain, eradicate and recover until no new evidence of compromise turns up[^gcih][^dair].',
      title: 'PICERL and DAIR',
      frames: [
        { cap: 'PICERL: Preparation, Identification, Containment, Eradication, Recovery, Lessons learned, one after another.', hl: [0, 1], ms: 2800 },
        { cap: 'DAIR starts the same way but adds two waypoints PICERL lacks: Verify & Triage, where confirming the alert is real and prioritizing it happen at once, and Scope, which opens the response loop[^dair].', hl: [2], ms: 2800 },
        { cap: 'Then the response actions loop: a pass through scope, contain, eradicate and recover can turn up new indicators, which send the team around again.', hl: [3], ms: 3000 },
        { cap: 'Leaving the loop is a named decision that records who decided, on which indicators, which risks were accepted, and when. Then the debrief[^dair].', hl: [4], ms: 3000 },
      ],
      draw: (f) => {
        const P = Stages(['Preparation', 'Identification', 'Containment', 'Eradication', 'Recovery', 'Lessons learned'], { bw: 108, perRow: 3, cls: () => (f === 0 ? 'acc' : 'off') });
        const D1 = Stages(['Prepare', 'Detect', 'Verify & triage'], { bw: 108, cls: (i) => (f === 1 && i === 2 ? 'acc pop' : f >= 1 ? 'blu' : 'off') });
        const D2 = Stages(['Scope', 'Contain', 'Eradicate', 'Recover'], { bw: 84, gap: 14, loop: true, cls: () => (f === 2 ? 'acc' : f > 2 ? 'blu' : 'off') });
        const D3 = Box('Debrief', { w: 108, cls: f === 3 ? 'acc pop' : 'off' });
        return V([T('PICERL', { cls: 'bold', size: 12.5 }), P, T('DAIR', { cls: 'bold', size: 12.5 }), D1, Arrow({ dir: 'down', len: 22 }), D2, Arrow({ dir: 'down', len: 26, label: f === 3 ? 'named exit decision' : '' }), D3], { gap: 6 });
      },
      art: { title: 'Where each model appears', lang: 'text', body: 'PICERL   GCIH objective "Incident Response and Cyber Investigation"\n         SecOT+ objective 6.1 "PICERL model"\nDAIR     GCIH objective "Incident Response and Cyber Investigation"\nLoop     Scope -> Contain -> Eradicate -> Recover -> new IOCs? -> Scope\nExit     decision-maker, supporting indicators, residual risks accepted, date/time' },
      note: 'Joshua Wright, who wrote SANS SEC504, developed DAIR and presents it in his book Dynamic Incident Response, published by SANS[^dair][^sec504].',
    });

    st({
      text: 'The national guidance for [[fusion|fusion-center]] cyber programs, published in May 2015, treats certifications as one input among several: its Fusion Center Cyber Toolkit pairs "a limited list of industry standard certifications" with job descriptions, a first-year skills chart and a career path[^bja2015].',
      title: 'What the 2015 Fusion Center Cyber Toolkit contains (verbatim, first 6 of 10 items)',
      draw: () => Doc('Fusion Center Cyber Toolkit', [
        'Job descriptions for strategic, technical, tactical, and supervisory intelligence analysts and a sworn cyber investigator position.',
        'A chart identifying the key knowledge, skills, and abilities (KSAs) that cyber personnel should develop within the first year.',
        'A cyber career path outline with general recommendations for developing cyber personnel\'s KSAs.',
        'A list of available organizations, campaigns, training, resources, and assessments that may assist in KSA development or outreach efforts.',
        { s: 'A limited list of industry standard certifications that cyber personnel may reference during the job application process or during their careers.', cls: 'acc' },
        'A cyber intake questionnaire template that may be used to guide responses to cyber callers.',
      ], { width: 420, icon: 'doc' }),
      cap: 'The toolkit also includes a copy of the Department of Homeland Security\'s Cyber Tabletop Exercise Package, used in [[@tabletop]]. The 2015 guidance predates [[cisa|CISA]], created in 2018, so read it for its structure, not for agency names.',
    });

    q({ q: 'Interview question: "Why GCTI rather than CySA+ for a threat intelligence role?" Give a two-sentence answer.', a: 'GCTI\'s objectives cover the intelligence work itself: collecting data sets, analysis with bias checks, attribution, and writing assessments for executives, which match NICE Threat Analysis tasks. CySA+ treats threat intelligence as one objective (1.4) inside a security-operations exam, so it fits a SOC analyst better.' });

    // ------------------------------------------------------------ chapter 6
    ch('Formats, scores and prices', { detail: true });
    const FMT = [['Security+ V8', 90, 90], ['CySA+ V4', 85, 165], ['SecAI+', 60, 60], ['SecOT+', 95, 90], ['CISSP', 150, 180], ['CISM', 150, 240], ['GCIH', 106, 240], ['GCTI', 82, 180], ['GRID', 75, 120], ['GICSP', 82, 180]];
    st({
      text: 'Exam formats differ more than their names suggest: [[secot|SecOT+]] allows up to 95 questions in 90 minutes, under a minute each, while [[gcih|GCIH]] gives 106 questions in 4 hours, more than 2 minutes each.',
      title: 'Exam formats compared',
      state: { met: 'mpq' },
      controls: [{ k: 'met', type: 'choice', label: 'Compare', options: [['mpq', 'Minutes per question'], ['q', 'Questions'], ['min', 'Minutes']] }],
      draw: (f, s) => {
        const v = (r) => (s.met === 'q' ? r[1] : s.met === 'min' ? r[2] : r[2] / r[1]);
        const rows = [...FMT].sort((a, b) => v(b) - v(a));
        return Bars(rows.map((r) => ({ label: r[0], v: v(r), text: s.met === 'mpq' ? v(r).toFixed(2) : String(v(r)), cls: r[0] === 'SecOT+' || r[0] === 'GCIH' ? 'acc' : '' })), { width: 200 });
      },
      cap: 'CompTIA question counts are maximums. CISSP\'s adaptive exam asks 100 to 150 items in 3 hours, so it allows at least 1.2 minutes per item[^cissp24].',
      art: { title: 'Minutes per question', lang: 'py', body: `exams = {\n${FMT.map(([n, qq, mm]) => `    "${n}": (${qq}, ${mm}),`).join('\n')}\n}\nfor name, (questions, minutes) in sorted(exams.items(), key=lambda e: e[1][1] / e[1][0]):\n    print(f"{name:<13} {minutes / questions:.2f} min per question")\n# first line: SecOT+ 0.95; last line: GCIH 2.26`, hl: [14] },
      note: 'Formats from CompTIA[^secv8][^cysav4][^secaip][^secot], ISC2[^cissp24], ISACA[^isacaguide] and GIAC[^gcih][^gcti][^grid][^gicsp].',
    });

    const SC = [
      { n: 'CompTIA (Security+, CySA+, SecOT+)', min: 100, max: 900, pass: 750, fmt: (v) => String(v), ticks: [100, 300, 500, 750, 900] },
      { n: 'ISC2 (CISSP)', min: 0, max: 1000, pass: 700, fmt: (v) => String(v), ticks: [0, 250, 500, 700, 1000] },
      { n: 'ISACA (CISM)', min: 200, max: 800, pass: 450, fmt: (v) => String(v), ticks: [200, 450, 600, 800] },
      { n: 'GIAC (GCIH)', min: 0, max: 100, pass: 69, fmt: (v) => v + '%', ticks: [0, 25, 50, 69, 100] },
    ];
    st({
      text: 'Passing scores sit on different scales: [[comptia|CompTIA]], [[isc2|ISC2]] and [[isaca|ISACA]] report a [[scaled|scaled score]] on their own point scales, and only [[giac|GIAC]] reports the percentage of questions answered correctly.',
      title: 'Pass marks on each body\'s scale',
      frames: SC.map((c) => ({ cap: `${c.n}: pass at ${c.fmt(c.pass)} on a ${c.fmt(c.min)}–${c.fmt(c.max)} scale.`, ms: 2400 })),
      draw: (f) => { const c = SC[f]; return V([T(c.n, { cls: 'bold', size: 13 }), Scale({ min: c.min, max: c.max, width: 400, bands: [{ from: c.min, to: c.pass, label: 'fail' }, { from: c.pass, to: c.max, label: 'pass', cls: 'blu' }], marks: [{ v: c.pass, label: 'pass ' + c.fmt(c.pass) }], ticks: c.ticks, fmt: c.fmt })], { gap: 6 }); },
      art: { title: 'ISACA on scaled scores (candidate guide, verbatim)', lang: 'text', body: 'A scaled score is a conversion of a candidate\'s raw score on an exam to a common scale.\n...\nISACA uses and reports scores on a common scale from 200 to 800.\n...\nCandidates must receive a score of 450 or higher to pass the exam, which represents the minimum standard of knowledge.', hl: [0] },
      note: 'GIAC sets each exam\'s pass mark separately: 69% for GCIH, 71% for GCTI and GICSP, 74% for GRID. Sources: CompTIA[^secv8], ISC2[^cissp24], ISACA[^isacaguide], GIAC[^gcih][^grid].',
    });

    const PRICE = [['sec', 'Security+', 439], ['cysa', 'CySA+', 439], ['secot', 'SecOT+', 439], ['cissp', 'CISSP', 749], ['cism', 'CISM (non-member)', 760], ['gcih', 'GCIH', 999], ['gcti', 'GCTI', 999], ['grid', 'GRID', 999]];
    const tot = (s) => PRICE.filter(([k]) => s[k]).reduce((a, [, , p]) => a + p, 0);
    st({
      text: 'The exams you pick below cost {total} in exam fees alone, before any training course, retake or renewal.',
      title: 'Exam fees, US prices, December 2026',
      state: { sec: true, cysa: false, secot: false, cissp: false, cism: false, gcih: false, gcti: true, grid: false },
      controls: PRICE.map(([k, n, p]) => ({ k, type: 'toggle', label: `${n} $${p}` })),
      calc: (s) => ({ total: '$' + tot(s).toLocaleString('en-US') }),
      draw: (f, s) => { const on = PRICE.filter(([k]) => s[k]); return on.length ? V([Bars(on.map(([, n, p]) => ({ label: n, v: p, text: '$' + p, cls: 'blu' })), { width: 180, max: 1000 }), Stat('$' + tot(s).toLocaleString('en-US'), 'total exam fees')], { gap: 10 }) : T('Pick at least one exam.', { cls: 'dim' }); },
      art: { title: 'The total, computed', lang: 'py', body: (s) => { const on = PRICE.filter(([k]) => s[k]); return `fees = {${on.map(([, n, p]) => `"${n}": ${p}`).join(', ')}}\nprint("$" + format(sum(fees.values()), ","))  # prints $${tot(s).toLocaleString('en-US')}`; }, wrap: true },
      note: 'CompTIA voucher prices from its US store on December 17, 2026[^vouchers]; ISC2[^isc2price]; ISACA ($575 for members)[^cismfee]; GIAC attempt prices exclude the SANS course[^giacprice]. GICSP costs the same as GCIH.',
    });

    st({
      text: 'Keeping a certification costs money too: [[comptia|CompTIA]] certifications last 3 years and renew with a $150 continuing-education fee plus 50 credits for [[secplus|Security+]], while a [[giac|GIAC]] certification lasts 4 years and renews for $499 plus 36 credits[^secrenew][^cefees][^giacrenew][^giachow].',
      title: 'Renewal fee per year, in US dollars',
      draw: () => Bars([
        { label: 'Security+, CySA+, SecOT+', v: 150 / 3, text: '$50' },
        { label: 'SecAI+', v: 75 / 3, text: '$25' },
        { label: 'Any GIAC certification', v: 499 / 4, text: '$124.75', cls: 'acc' },
      ], { width: 170, max: 130 }),
      cap: 'CompTIA charges SecAI+ holders half as much: $75 for each 3-year cycle[^cefees].',
      art: { title: 'Fee divided by the years it covers', lang: 'py', body: 'fees = [("CompTIA Security+", 150, 3),\n        ("CompTIA SecAI+", 75, 3),\n        ("GIAC", 499, 4)]\nfor name, fee, years in fees:\n    print(f"{name:<18} ${fee / years:.2f} per year")\n# CompTIA Security+  $50.00 per year\n# CompTIA SecAI+     $25.00 per year\n# GIAC               $124.75 per year' },
    });

    q({ q: 'GCIH gives 106 questions in 4 hours; SecOT+ gives up to 95 questions in 90 minutes. What does that difference tell you about how to prepare?', a: 'SecOT+ rewards fast recall: under a minute per question, so drill definitions and scenarios until the answers come immediately. GCIH allows more than 2 minutes per question, and some of its questions are hands-on CyberLive tasks, so practice with the tools themselves.', why: 'Check each certifying body\'s current exam rules before you sit.' });
  },
});
