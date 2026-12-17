// Frameworks: NIST CSF 2.0 (profiles, tiers), MITRE ATT&CK v20 applied to Microsoft's 2026 passkey-lure report, the Pyramid of Pain,
// the kill chain and its courses of action, the Diamond Model, the CIS Controls v8.1, and California's SAM 5300, SIMM and Cal-Secure 2.0.
LESSON({
  id: 'frameworks',
  track: 'found',
  title: 'Frameworks: NIST CSF, ATT&CK and Cal-Secure',
  minutes: 40,
  card: 'Which framework answers which question: NIST CSF 2.0 for program outcomes, the CIS Controls for first steps, MITRE ATT&CK for attacker behavior, and SAM 5300, SIMM and Cal-Secure 2.0 for California state entities.',
  summary: 'NIST CSF 2.0 profiles, MITRE ATT&CK v20 applied to a real 2026 campaign, the Pyramid of Pain, the kill chain, the Diamond Model, the CIS Controls, and California\'s SAM 5300, SIMM and Cal-Secure 2.0.',
  keyPoints: [
    'Each framework answers a different question: [[csf]] 2.0 lists the outcomes a security program should reach, the [[cisctl|CIS Controls]] say which safeguards to do first, [[attack]] names what attackers do, and [[sam5300|SAM 5300]] says what California state entities must do[^csf2][^cisig][^attackv20][^sam53003].',
    'CSF 2.0 has 6 functions, 22 categories and 106 subcategories that state outcomes, not actions; an organization uses it by comparing a Current [[profile]] with a Target Profile and turning the gap into a prioritized action plan[^csf2].',
    'ATT&CK v20 has 15 tactics and 227 techniques; mapping a campaign to technique IDs shows which logs could reveal each step, and for Microsoft\'s 12 techniques of the 2026 passkey-lure campaign, sign-in and audit logs reach only 8 of them[^attackv20][^ms0909][^stixdata].',
    'The [[pyramid]] says to detect behaviors rather than hashes, addresses or domains, which attackers replace within hours; the [[killchain]] shows where to break an attack, and the [[diamond]] shows how one fact leads to the next[^pyramid][^ms0909][^lmkc][^diamond].',
    'For California state entities, SAM 5300 makes [[sp80053|NIST SP 800-53]] the minimum controls and [[simm5335b|SIMM 5335-B]] ties logging rules to CSF 2.0 and ATT&CK; counties and cities are not bound by SAM[^sam53005][^simm5335b][^sam53003].',
  ],
  defs: {
    cisctl: ['CIS Controls', 'framework', 'The Center for Internet Security\'s prioritized list of defenses: version 8.1 has 18 controls and 153 specific safeguards, such as safeguard 6.4, "Require MFA for Remote Network Access".'],
    ig: ['Implementation Group', 'CIS term', 'One of three nested sets of CIS safeguards. IG1 (56 safeguards) is the baseline every organization should start with; IG2 adds 74 for organizations with more IT staff; IG3 adds the last 23.'],
    sp80053: ['NIST SP 800-53', 'standard', 'NIST\'s catalog of security and privacy controls for information systems, in 20 families such as AC (access control) and AU (audit). Example: AU-11 Audit Record Retention. California state entities must use it as their minimum controls.'],
    sam5300: ['SAM 5300', 'California policy', 'Chapter 5300 of the State Administrative Manual: California\'s information security policy for state entities, in numbered sections such as 5345 (vulnerability management) and 5360 (identity and access management).'],
    simm5300: ['SIMM', 'California standards', 'The Statewide Information Management Manual: the standards, procedures and forms that SAM 5300 points to, published by the California Department of Technology. Example: SIMM 5345-A, the Vulnerability Management Standard.'],
    simm5335b: ['SIMM 5335-B', 'California standard', 'The California Department of Technology\'s Continuous Security Monitoring and Event Management Standard (August 2025): minimum logging, SIEM and monitoring requirements for state entities, each tied to a NIST SP 800-53 control and a CSF 2.0 category.'],
    stateentity: ['state entity', 'California legal term', 'In SAM 5300, any California agency, department, office, board, bureau or other organization in the executive branch of state government. Counties, cities, school districts and special districts are not state entities.'],
    calsecure: ['Cal-Secure 2.0', 'California plan', 'The California Department of Technology\'s statewide cybersecurity strategy for state entities, published in July 2026 and organized into People, Process and Technology. It follows Cal-Secure (2021).'],
    ncsr: ['NCSR', 'self-assessment', 'The Nationwide Cybersecurity Review: a no-cost annual self-assessment for state, local, tribal and territorial governments, based on the NIST Cybersecurity Framework. The nonprofit Center for Internet Security ran it through its MS-ISAC for the federal Cybersecurity and Infrastructure Security Agency (CISA) until September 30, 2025. SLCGP awards required it for FY 2022 to 2024.'],
    slcgp: ['SLCGP', 'federal grant program', 'The State and Local Cybersecurity Grant Program: federal money passed through each state to local governments for cybersecurity projects. Its grant terms can require specific assessments and services.'],
    profile: ['CSF Profile', 'CSF term', 'A description of an organization\'s security in terms of CSF outcomes. A Current Profile says which outcomes it achieves now; a Target Profile says which it wants, and the gap becomes the action plan.'],
    tier: ['CSF Tier', 'CSF term', 'One of four levels (Partial, Risk Informed, Repeatable, Adaptive) that describe how rigorous an organization\'s cybersecurity risk governance and management practices are.'],
    poam: ['POA&M', 'plan', 'Plan of Action and Milestones: a list of security weaknesses, each with the fix, the person responsible and a due date. California state entities file theirs on SIMM 5305-C.'],
    tactic: ['tactic', 'ATT&CK term', 'The attacker\'s goal at one step of an intrusion, such as Persistence (TA0003: "maintain their foothold"). ATT&CK v20 has 15 Enterprise tactics.'],
    technique: ['technique', 'ATT&CK term', 'One way an attacker reaches a tactic\'s goal, with an ID such as T1078 (Valid Accounts). A sub-technique adds a suffix for a specific variant: T1078.004 is Cloud Accounts.'],
    detstrat: ['detection strategy', 'ATT&CK term', 'An ATT&CK object that describes how to detect a technique, made of analytics. Each analytic names a platform, the log source and the events to watch. Example: DET0190 for MFA modification.'],
    revoked: ['revoked technique', 'ATT&CK term', 'A technique ID that MITRE has withdrawn and replaced by another; the STIX data links the two with a "revoked-by" relationship. Example: T1070.001 now points to T1685.005.'],
    pyramid: ['Pyramid of Pain', 'framework', 'David Bianco\'s 2013 ranking of indicators by how much it hurts an attacker when defenders detect them: hash values at the bottom (trivial to change), TTPs at the top (tough).'],
    coa: ['courses of action matrix', 'kill chain tool', 'A table from Lockheed Martin\'s kill chain paper with one row per phase and one column per action (detect, deny, disrupt, degrade, deceive, destroy). Example: in exploitation, a patch denies and DEP disrupts.'],
    diamond: ['Diamond Model', 'framework', 'A 2013 model of intrusion analysis by Caltagirone, Pendergast and Betz: every intrusion event has an adversary, a capability, infrastructure and a victim, each with a confidence value.'],
    pivot: ['pivoting', 'analysis technique', 'Using one known feature of an intrusion, with a data source, to find related features. Example: resolving a malware\'s command-and-control domain to an IP address, then searching firewall logs for other hosts that contacted it.'],
    ual: ['Unified Audit Log', 'log', 'Microsoft 365\'s combined audit log of user and admin actions in Exchange, SharePoint, OneDrive, Teams and Entra ID, searched in Microsoft Purview.'],
    useragent: ['user agent', 'HTTP header', 'The text a client program sends to say what it is, such as a browser name and version or python-httpx/0.28.1 for a Python script. The client chooses it, so it is easy to fake.'],
    calcsirs: ['Cal-CSIRS', 'California system', 'The California Compliance and Security Incident Reporting System, where state entities report security incidents to the Office of Information Security.'],
  },
  sources: {
    csf2: { t: 'The NIST Cybersecurity Framework (CSF) 2.0 (NIST CSWP 29)', by: 'NIST', d: '2024-02-26', u: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
    cisig: { t: 'CIS Critical Security Controls Implementation Groups', by: 'Center for Internet Security', d: 'accessed 2026-12-17', u: 'https://www.cisecurity.org/controls/implementation-groups' },
    cisnav: { t: 'CIS Critical Security Controls Navigator (v8.1)', by: 'Center for Internet Security', d: 'accessed 2026-12-17', u: 'https://www.cisecurity.org/controls/cis-controls-navigator' },
    attackv20: { t: 'Updates: October 2026 (ATT&CK v20)', by: 'MITRE ATT&CK', d: '2026-10-13', u: 'https://attack.mitre.org/resources/updates/updates-october-2026/' },
    attackv19: { t: 'Updates: April 2026 (ATT&CK v19)', by: 'MITRE ATT&CK', d: '2026-04-28', u: 'https://attack.mitre.org/resources/updates/updates-april-2026/' },
    stixdata: { t: 'Enterprise ATT&CK 20.1 STIX 2.1 data (enterprise-attack.json)', by: 'MITRE ATT&CK, attack-stix-data on GitHub', d: '2026-11-05', u: 'https://github.com/mitre-attack/attack-stix-data' },
    t1556006: { t: 'Modify Authentication Process: Multi-Factor Authentication (T1556.006)', by: 'MITRE ATT&CK', d: '2026-11-04', u: 'https://attack.mitre.org/techniques/T1556/006/' },
    det0190: { t: 'Detect MFA Modification or Disabling Across Platforms (DET0190)', by: 'MITRE ATT&CK', d: '2026-05-12', u: 'https://attack.mitre.org/detectionstrategies/DET0190/' },
    ms0909: { t: 'Passkey-themed social engineering leads to identity and cloud compromise', by: 'Microsoft Security Research', d: '2026-09-09', u: 'https://www.microsoft.com/en-us/security/blog/2026/09/09/passkey-themed-social-engineering-leads-identity-cloud-compromise/' },
    entraaudit: { t: 'Microsoft Entra audit log categories and activities', by: 'Microsoft Learn', d: '2026-11-16', u: 'https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-audit-activities' },
    pyramid: { t: 'The Pyramid of Pain', by: 'David J. Bianco', d: '2013-03-01, updated 2014-01-17', u: 'https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html' },
    lmkc: { t: 'Intelligence-Driven Computer Network Defense Informed by Analysis of Adversary Campaigns and Intrusion Kill Chains', by: 'Hutchins, Cloppert and Amin, Lockheed Martin', d: '2011', u: 'https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf' },
    diamond: { t: 'The Diamond Model of Intrusion Analysis', by: 'Caltagirone, Pendergast and Betz', d: '2013-07', u: 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf' },
    sp80053: { t: 'NIST SP 800-53 Rev. 5.2.0 controls (OSCAL catalog)', by: 'NIST', d: '2026-10-22', u: 'https://github.com/usnistgov/oscal-content/tree/main/nist.gov/SP800-53/rev5' },
    samtoc: { t: 'SAM Chapter 5300: Information Security (table of contents)', by: 'California Department of General Services', d: 'accessed 2026-12-17', u: 'https://www.dgs.ca.gov/Resources/SAM/TOC/5300' },
    sam53003: { t: 'SAM 5300.3: Applicability', by: 'California Department of General Services', d: 'accessed 2026-12-17', u: 'https://www.dgs.ca.gov/Resources/SAM/TOC/5300/5300-3' },
    sam53005: { t: 'SAM 5300.5: Minimum Security Controls (revised 12/2019)', by: 'California Department of General Services', d: '2019-12', u: 'https://www.dgs.ca.gov/Resources/SAM/TOC/5300/5300-5' },
    sam53302: { t: 'SAM 5330.2: Compliance Reporting (revised 01/2018)', by: 'California Department of General Services', d: '2018-01', u: 'https://www.dgs.ca.gov/Resources/SAM/TOC/5300/5330-2' },
    sam53352: { t: 'SAM 5335.2: Auditable Events', by: 'California Department of General Services', d: '2014-06', u: 'https://www.dgs.ca.gov/Resources/SAM/TOC/5300/5335-2' },
    sam5345: { t: 'SAM 5345: Vulnerability and Threat Management (revised 01/2021)', by: 'California Department of General Services', d: '2021-01', u: 'https://www.dgs.ca.gov/Resources/SAM/TOC/5300/5345' },
    sam5360: { t: 'SAM 5360: Identity and Access Management', by: 'California Department of General Services', d: 'accessed 2026-12-17', u: 'https://www.dgs.ca.gov/Resources/SAM/TOC/5300/5360' },
    simmlist: { t: 'SIMM 5300 (list of security standards and forms)', by: 'California Department of Technology', d: 'accessed 2026-12-17', u: 'https://www.cdt.ca.gov/policy/simm/simm-5300/' },
    simm5335b: { t: 'SIMM 5335-B: Continuous Security Monitoring and Event Management Standard', by: 'California Department of Technology, Office of Information Security', d: '2025-08', u: 'https://www.cdt.ca.gov/wp-content/uploads/policy/simm/SIMM-5335-B-Continuous-Monitoring-and-Event-Management-Standard.pdf' },
    calsecure2: { t: 'Cal-Secure 2.0', by: 'California Department of Technology', d: '2026-07', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/07/Cal-Secure-2.0.pdf' },
    slcgp25: { t: 'FY 2025 State and Local Cybersecurity Grant Program FAQs', by: 'CISA', d: '2025-08-01', u: 'https://www.cisa.gov/sites/default/files/2025-08/FY25_SLCGP_NOFO_FAQs_508.pdf' },
    ncsr24: { t: 'The 2024 Nationwide Cybersecurity Review (NCSR) assessment is now available', by: 'MS-ISAC NCSR Team (copy posted by the Virginia Association of Counties)', d: '2024-10-21', u: 'https://www.vaco.org/wp-content/uploads/2024/10/2024-NCSR-Information.pdf' },
    cisfaq: { t: 'MS-ISAC Membership FAQ: How will the Nationwide Cybersecurity Review (NCSR) be affected?', by: 'Center for Internet Security', d: 'accessed 2026-12-17', u: 'https://www.cisecurity.org/ms-isac/ms-isac-membership-faq' },
  },
  build(ch, st, q) {
    // ---------------------------------------------------------------- shared data
    const FW = [
      { n: 'NIST CSF 2.0', q: 'What outcomes should our security program reach?', u: '106 subcategories',
        cap: 'NIST CSF 2.0, published in February 2024, lists outcomes and "does not prescribe how outcomes should be achieved"[^csf2]. Example: PR.AA-03, "Users, services, and hardware are authenticated".' },
      { n: 'CIS Controls v8.1', q: 'Which safeguards should we put in place first?', u: '153 safeguards in 3 groups',
        cap: 'The Center for Internet Security says every enterprise should start with Implementation Group 1, its 56 safeguards of "essential cyber hygiene"[^cisig]. Example: safeguard 6.4, "Require MFA for Remote Network Access" (IG1)[^cisnav].' },
      { n: 'NIST SP 800-53', q: 'Which detailed controls does a system need?', u: 'controls in 20 families',
        cap: 'NIST\'s control catalog, now at release 5.2.0, is the minimum set of controls for California state entities under SAM 5300.5[^sp80053][^sam53005]. Example: AC-17 Remote Access.' },
      { n: 'SAM 5300 and SIMM', q: 'What must a California state entity do?', u: 'policy sections and standards',
        cap: 'Chapter 5300 of the State Administrative Manual sets security policy for state entities, and the Statewide Information Management Manual (SIMM) holds the standards it points to[^sam53005]. Example: SAM 5360 requires "password policies or more advanced multifactor mechanisms"[^sam5360].' },
      { n: 'Cal-Secure 2.0', q: 'Where is the state\'s security program going?', u: 'priorities and initiatives',
        cap: 'The California Department of Technology\'s statewide security plan, published in July 2026; its capability map follows the six CSF functions[^calsecure2]. Example initiative: "Prepare for Post-Quantum Cryptography".' },
      { n: 'MITRE ATT&CK v20', q: 'What does the attacker do?', u: '227 techniques, 15 tactics',
        cap: 'MITRE\'s catalog of attacker behavior, version 20 of October 2026: one ID names one behavior in a report, a detection rule or an advisory[^attackv20]. Example: T1078.004, Valid Accounts: Cloud Accounts.' },
      { n: 'Pyramid of Pain', q: 'Which indicators are worth detecting?', u: '6 kinds of indicator',
        cap: 'David Bianco\'s 2013 ranking of indicators by how much detecting them costs the attacker, from hash values (trivial to change) to TTPs (tough)[^pyramid].' },
      { n: 'Kill chain', q: 'Where can we break the attack?', u: '7 phases',
        cap: 'Lockheed Martin\'s 2011 model of an intrusion as seven phases, from reconnaissance to actions on objectives, all of which the attacker must complete[^lmkc].' },
      { n: 'Diamond Model', q: 'What else connects to what we found?', u: 'events with 4 features',
        cap: 'A 2013 model of intrusion analysis: every event has an adversary, a capability, infrastructure and a victim, and knowing one helps find the others[^diamond].' },
    ];

    // ================================================================ 1
    ch('Which framework answers which question');
    st({
      text: 'Each framework answers a different question, so the useful skill is choosing the right one: [[csf]] 2.0 for the outcomes a program should reach, the [[cisctl|CIS Controls]] for what to do first, [[attack]] for what attackers do, and [[sam5300|SAM 5300]] for what California state entities must do.',
      title: 'Nine frameworks and the question each answers; click a row',
      state: { fw: 0 },
      draw: (f, s) => Table([
        ['Framework', 'Question it answers', 'Unit'],
        ...FW.map((x, i) => [{ s: x.n, set: ['fw', i], b: true }, { s: x.q, set: ['fw', i] }, { s: x.u, set: ['fw', i] }]),
      ], { colW: [126, 214, 130], hi: { [s.fw + 1]: 'acc' } }),
      cap: (s) => FW[s.fw].cap,
      note: 'The first five rows help run a security program; the last four help understand an attacker. The chapters below take each in turn, and the last one writes one finding in all of them.',
    });

    const ORG = {
      state: { l: 'State department', law: 'SAM 5300.3, Applicability:\n"For the purposes of this Chapter, the term \'state entity\' shall denote a State of California agency, department, office, board, bureau, or other distinct governmental organization in the executive branch."',
        r: ['Required (SAM 5300.3)', 'Required as the minimum controls (SAM 5300.5)', 'Not from SAM; only through grant terms', 'Not from SAM; only through grant terms', 'Used by SIMM 5335-B and Cal-Secure 2.0', 'SIMM 5335-B: analytic rules must align with it', 'Optional'] },
      g24: { l: 'County, FY 2024 SLCGP subaward', law: 'CISA, FY 2025 SLCGP FAQs:\n"The NCSR was required in FYs 2022, 2023, and 2024, but is not required for FY 2025."\n"All SLCGP recipients and subrecipients that receive funding are required to participate in CISA Cyber Hygiene Service\'s Vulnerability Scanning service."',
        r: ['Not bound: covers state entities only', 'Optional', 'Required by the grant', 'Required by the grant', 'Optional: the NCSR questions predate CSF 2.0', 'Optional', 'Optional'] },
      g25: { l: 'County, FY 2025 SLCGP award', law: 'CISA, FY 2025 SLCGP FAQs:\n"For FY 2025 SLCGP awards, recipients and subrecipients are not required to complete the NCSR."',
        r: ['Not bound: covers state entities only', 'Optional', 'Not required for FY 2025', 'Required by the grant', 'Optional', 'Optional', 'Optional'] },
      none: { l: 'City without a federal cyber grant', law: 'CIS, Implementation Groups:\n"Every enterprise should start with IG1."',
        r: ['Not bound: covers state entities only', 'Optional', 'Optional', 'Optional', 'Optional', 'Optional', 'Optional'] },
    };
    const BOUND = ['SAM 5300 and SIMM', 'NIST SP 800-53', 'NCSR self-assessment', 'CISA vulnerability scanning', 'NIST CSF 2.0', 'MITRE ATT&CK', 'CIS Controls'];
    st({
      text: 'SAM 5300 binds only [[stateentity|state entities]]; a county or city uses these frameworks by choice or because a grant requires it, and the federal [[slcgp]] grant dropped its CSF-based [[ncsr]] requirement for FY 2025 awards[^sam53003][^slcgp25].',
      title: 'Which frameworks are required, by type of organization',
      state: { org: 'state' },
      controls: [{ k: 'org', type: 'choice', label: 'Organization', options: Object.entries(ORG).map(([k, v]) => [k, v.l]) }],
      draw: (f, s) => Table([
        ['Framework', ORG[s.org].l],
        ...BOUND.map((b, i) => { const r = ORG[s.org].r[i]; return [{ s: b, b: true }, { s: r, cls: /^Required/.test(r) ? 'acc' : /^Used|^SIMM|^Basis/.test(r) ? 'blu' : '' }]; }),
      ], { colW: [180, 290] }),
      cap: (s) => s.org === 'state' ? 'A state department must follow SAM 5300 and the SIMM standards, which make NIST SP 800-53 the minimum controls and require ATT&CK-aligned detection rules[^sam53005][^simm5335b].'
        : s.org === 'g24' ? 'A county funded by an FY 2022, 2023 or 2024 SLCGP grant had to complete the NCSR, a self-assessment based on the NIST CSF, and use CISA\'s vulnerability scanning[^slcgp25]. The 2024 NCSR reused the 2023 question set, which does not include CSF 2.0[^ncsr24].'
          : s.org === 'g25' ? 'For FY 2025 awards the NCSR is no longer required, but CISA\'s vulnerability scanning still is[^slcgp25]. The Center for Internet Security ran the NCSR for CISA until September 30, 2025[^cisfaq].'
            : 'Without grant terms or a SAM obligation, every framework here is a choice; CIS recommends starting with its Implementation Group 1[^cisig].',
      art: { title: 'The governing text', lang: 'text', body: (s) => ORG[s.org].law },
    });
    q({
      q: 'A consultant tells a county IT manager that the county "fails SIMM 5335-B" because it keeps logs for only 90 days. What is wrong with the finding?',
      choices: ['Nothing: SIMM 5335-B requires 6 months of logs', 'SIMM 5335-B binds state entities under SAM 5300, not counties; the county can adopt it as a benchmark, but it is not out of compliance', 'SIMM 5335-B requires a full year, so the finding understates the gap'],
      a: 1,
      why: 'SAM 5300 and its SIMM standards apply to state entities in the executive branch[^sam53003]. A county can still adopt the 6-month figure as a target in its own policy.',
      hints: ['The 6-month figure is right, but whom does the standard bind?', '', 'SIMM 5335-B sets 6 months, and it does not bind counties anyway.'],
    });

    // ================================================================ 2
    ch('NIST CSF 2.0: outcomes, not a checklist');
    const fnCount = (code) => [CSF_C.filter((c) => c[0].startsWith(code + '.')).length, CSF_S.filter((x) => x[0].startsWith(code + '.')).length];
    const RING = ['ID', 'PR', 'DE', 'RS', 'RC'];
    const fbox = (code, bx, by, hi) => {
      const F = CSF_F.find((x) => x[0] === code), [nc, ns] = fnCount(code), w = 118, h = 58;
      return `<rect x="${bx - w / 2}" y="${by - h / 2}" width="${w}" height="${h}" rx="8" class="bx ${hi ? 'acc pop' : ''}"/>`
        + `<text x="${bx}" y="${by - 9}" text-anchor="middle" font-size="13" class="bold ${hi ? 'accT' : ''}">${esc(F[1].toUpperCase())}</text>`
        + `<text x="${bx}" y="${by + 7}" text-anchor="middle" font-size="11.5" class="dim">${nc} categories</text>`
        + `<text x="${bx}" y="${by + 21}" text-anchor="middle" font-size="11.5" class="dim">${ns} subcategories</text>`;
    };
    const wheel = (on) => Raw(400, 318, (x, y) => {
      const cx = x + 200, cy = y + 172, R = 132;
      let s = `<circle cx="${cx}" cy="${cy}" r="${R}" class="ln" fill="none" style="opacity:.45"/>`;
      RING.forEach((code, k) => { const a = ((-90 + k * 72) * Math.PI) / 180; s += fbox(code, cx + R * Math.cos(a), cy + R * Math.sin(a), on === code); });
      const [nc, ns] = fnCount('GV'), hi = on === 'GV';
      s += `<circle cx="${cx}" cy="${cy}" r="58" class="bx ${hi ? 'acc pop' : 'ink'}"/>`
        + `<text x="${cx}" y="${cy - 9}" text-anchor="middle" font-size="13" class="bold ${hi ? 'accT' : 'invT'}">GOVERN</text>`
        + `<text x="${cx}" y="${cy + 7}" text-anchor="middle" font-size="11.5" class="${hi ? 'dim' : 'invT'}">${nc} categories</text>`
        + `<text x="${cx}" y="${cy + 21}" text-anchor="middle" font-size="11.5" class="${hi ? 'dim' : 'invT'}">${ns} subcategories</text>`;
      return s;
    });
    const ORDER = ['GV', ...RING];
    st({
      text: 'CSF 2.0 sorts cybersecurity outcomes into 6 functions, 22 categories and 106 subcategories, and puts Govern in the center because it "informs how an organization will implement the other five Functions"[^csf2].',
      title: 'The CSF 2.0 functions, with category and subcategory counts',
      draw: (f) => wheel(ORDER[f]),
      frames: ORDER.map((code, i) => {
        const F = CSF_F.find((x) => x[0] === code), [nc, ns] = fnCount(code);
        return { cap: `${F[1]} (${code}, ${nc} categories, ${ns} subcategories): "${F[2]}"[^csf2].`, hl: [i + 1], ms: 3200 };
      }),
      art: {
        title: 'CSF 2.0 Core, counted from Appendix A',
        lang: 'text',
        body: 'Function        Categories  Subcategories\n' + ORDER.map((c) => { const F = CSF_F.find((x) => x[0] === c), [nc, ns] = fnCount(c); return `${(c + ' ' + F[1]).padEnd(16)}${String(nc).padStart(6)}${String(ns).padStart(13)}`; }).join('\n') + '\n' + 'Total'.padEnd(16) + String(CSF_C.length).padStart(6) + String(CSF_S.length).padStart(13),
      },
      note: 'NIST draws the functions as a wheel "because all of the Functions relate to one another"; the order and size of the parts "does not imply the sequence or importance of achieving them"[^csf2].',
    });

    st({
      text: 'Each subcategory is an outcome, not an instruction: PR.AA-03 says "Users, services, and hardware are authenticated" and leaves the method, such as passwords with MFA, passkeys or certificates, to the organization, because the CSF "does not prescribe how outcomes should be achieved"[^csf2].',
      title: 'Explore the CSF 2.0 Core; pick a function, then click a category',
      state: { fn: 'PR', cat: 'PR.AA' },
      controls: [{ k: 'fn', type: 'choice', label: 'Function', options: CSF_F.map((x) => [x[0], x[1]]) }],
      calc: (s) => { const cats = CSF_C.filter((c) => c[0].startsWith(s.fn + '.')); const c = cats.find((x) => x[0] === s.cat) || cats[0]; return { cats, c: c[0], cname: c[1], cdef: c[2], subs: CSF_S.filter((x) => x[0].startsWith(c[0] + '-')) }; },
      draw: (f, s) => Table([
        ['ID', 'Category', 'Subcategories'],
        ...s.cats.map((c) => [{ s: c[0], set: ['cat', c[0]], mono: true }, { s: c[1], set: ['cat', c[0]] }, { s: String(CSF_S.filter((x) => x[0].startsWith(c[0] + '-')).length), set: ['cat', c[0]] }]),
      ], { colW: [72, 280, 110], hi: { [s.cats.findIndex((c) => c[0] === s.c) + 1]: 'acc' } }),
      cap: (s) => `${s.cname} (${s.c}): "${s.cdef}"[^csf2].`,
      art: { title: 'Subcategories of the chosen category, verbatim', lang: 'text', body: (s) => s.subs.map((x) => `${x[0]}  ${x[1]}`).join('\n') },
      note: 'Numbers skip on purpose: "gaps in numbering indicate CSF 1.1 Subcategories that were relocated in CSF 2.0", so ID.AM goes from ID.AM-05 to ID.AM-07[^csf2].',
    });

    const PROF = [
      ['PR.AA-03', 'Users, services, and hardware are authenticated'],
      ['PR.DS-11', 'Backups of data are created, protected, maintained, and tested'],
      ['PR.PS-04', 'Log records are generated and made available for continuous monitoring'],
      ['DE.CM-01', 'Networks and network services are monitored to find potentially adverse events'],
      ['DE.AE-03', 'Information is correlated from multiple sources'],
      ['RS.MI-01', 'Incidents are contained'],
    ];
    const PRI = ['PR.AA-03', 'PR.DS-11', 'RS.MI-01', 'PR.PS-04', 'DE.CM-01', 'DE.AE-03'];
    const LV = ['no', 'partly', 'yes'];
    st({
      text: 'An organization uses the CSF by writing a Current [[profile|Profile]] and a Target Profile, analyzing the gap between them, and turning the gap into a prioritized action plan such as a [[poam|POA&M]][^csf2].',
      title: 'Alder County\'s profile for six subcategories (made-up example); click a Current cell',
      state: { p0: 1, p1: 1, p2: 2, p3: 1, p4: 0, p5: 2 },
      calc: (s) => { const cur = Object.fromEntries(PROF.map((p, i) => [p[0], LV[s['p' + i]]])); const plan = PRI.filter((k) => cur[k] !== 'yes'); return { cur, plan }; },
      draw: (f, s) => Table([
        ['ID', 'Outcome', 'Current', 'Target'],
        ...PROF.map((p, i) => { const v = s['p' + i]; return [{ s: p[0], mono: true }, p[1], { s: LV[v], set: ['p' + i, (v + 1) % 3], cls: v === 0 ? 'acc' : v === 2 ? 'blu' : 'ghost', b: true }, 'yes']; }),
      ], { colW: [74, 250, 72, 56] }),
      cap: (s) => s.plan.length ? `${s.plan.length} of 6 outcomes are below target, so the action plan starts with ${s.plan[0]}; the order comes from the county's risk assessment, not from the CSF.` : 'The Current Profile now meets the Target Profile for all six outcomes, so the action plan is empty until the target changes.',
      art: {
        title: 'Gap analysis (Python)',
        lang: 'py',
        body: (s) => `current = {\n${PROF.map((p) => `    '${p[0]}': '${s.cur[p[0]]}',`).join('\n')}\n}\ntarget = dict.fromkeys(current, 'yes')\n# order of the county's risks (made up)\npriority = ['PR.AA-03', 'PR.DS-11', 'RS.MI-01',\n            'PR.PS-04', 'DE.CM-01', 'DE.AE-03']\nplan = [k for k in priority\n        if current[k] != target[k]]\nprint(len(plan), 'below target')  # ${s.plan.length} below target\nprint(', '.join(plan) or 'no gaps')\n# ${s.plan.join(', ') || 'no gaps'}`,
        hl: (s) => PROF.map((p, i) => (s.cur[p[0]] !== 'yes' ? i + 1 : -1)).filter((i) => i >= 0),
      },
      note: 'NIST also suggests scoped profiles, for example one for "countering ransomware threats and handling ransomware incidents" in an organization\'s financial systems, and Community Profiles that a sector shares as a starting Target Profile[^csf2].',
    });

    const TIERS = [
      ['Partial', 'Application of the organizational cybersecurity risk strategy is managed in an ad hoc manner.', 'There is limited awareness of cybersecurity risks at the organizational level.'],
      ['Risk Informed', 'Risk management practices are approved by management but may not be established as organization-wide policy.', 'There is an awareness of cybersecurity risks at the organizational level, but an organization-wide approach to managing cybersecurity risks has not been established.'],
      ['Repeatable', 'The organization\'s risk management practices are formally approved and expressed as policy.', 'There is an organization-wide approach to managing cybersecurity risks.'],
      ['Adaptive', 'There is an organization-wide approach to managing cybersecurity risks that uses risk-informed policies, processes, and procedures to address potential cybersecurity events.', 'The organization adapts its cybersecurity practices based on previous and current cybersecurity activities, including lessons learned and predictive indicators.'],
    ];
    st({
      text: 'CSF [[tier|Tiers]] rate how rigorous an organization\'s risk governance and management are, from Partial (Tier 1) to Adaptive (Tier 4); NIST calls its table of Tiers a "notional illustration" and lets an organization use them to set its Current and Target Profiles[^csf2].',
      title: 'The four CSF Tiers; click one',
      state: { t: 2 },
      controls: [{ k: 't', type: 'range', min: 1, max: 4, step: 1, label: 'Tier', fmt: (v) => `Tier ${v}: ${TIERS[v - 1][0]}` }],
      draw: (f, s) => H(TIERS.map((t, i) => Box([`Tier ${i + 1}`, t[0]], { w: 106, cls: s.t === i + 1 ? 'acc' : s.t > i + 1 ? 'blu' : '', set: ['t', i + 1] })), { gap: 8 }),
      cap: (s) => `Tier ${s.t}, ${TIERS[s.t - 1][0]}. The Tiers "describe a progression from informal, ad hoc responses to approaches that are agile, risk-informed, and continuously improving"[^csf2].`,
      art: { title: 'The chosen Tier in NIST\'s table (first sentence of each column)', lang: 'text', body: (s) => `Tier ${s.t}, ${TIERS[s.t - 1][0]}\n\nGovernance: "${TIERS[s.t - 1][1]}"\n\nManagement: "${TIERS[s.t - 1][2]}"` },
    });
    q({
      q: 'A vendor says its product "makes you CSF 2.0 compliant". What is the best reply?',
      choices: ['Ask for the product\'s CSF certificate number', 'The CSF lists outcomes and does not prescribe how to reach them, so ask which subcategories the product helps achieve and how that would show in your Current Profile', 'Accept the claim if the product maps to all 106 subcategories'],
      a: 1,
      why: 'The CSF Core is a set of outcomes that "are not a checklist of actions to perform"[^csf2]. A product can help reach some outcomes, such as PR.AA-03, but whether the organization achieves them depends on how it is used.',
      hints: ['The CSF is a set of outcomes, not a product standard with certificates.', '', 'Mapping a product to subcategories does not mean those outcomes are achieved in your organization.'],
    });

    // ================================================================ 3
    ch('MITRE ATT&CK v20: one name for each attacker behavior');
    const TAC = [
      ['TA0043', 'Reconnaissance', 'gather information they can use to plan future operations', 12, ['T1591', 'T1598.003']],
      ['TA0042', 'Resource Development', 'establish resources they can use to support operations', 9, ['T1583.001', 'T1585.002']],
      ['TA0001', 'Initial Access', 'get into your network', 11, ['T1078.004']],
      ['TA0002', 'Execution', 'run malicious code or instructions on a system', 22, []],
      ['TA0003', 'Persistence', 'maintain their foothold', 22, ['T1556.006']],
      ['TA0004', 'Privilege Escalation', 'gain higher-level permissions', 13, []],
      ['TA0005', 'Stealth', 'hide and conceal their actions, appearing as normal behavior', 31, []],
      ['TA0112', 'Defense Impairment', 'break security mechanisms, pipelines, and tooling so defenders can\'t see or trust what\'s happening', 18, []],
      ['TA0006', 'Credential Access', 'steal account names and passwords', 18, []],
      ['TA0007', 'Discovery', 'figure out your environment', 34, ['T1087.004', 'T1069.003']],
      ['TA0008', 'Lateral Movement', 'move through your environment', 9, []],
      ['TA0009', 'Collection', 'gather data of interest to their goal', 17, ['T1530', 'T1114', 'T1213']],
      ['TA0011', 'Command and Control', 'communicate with compromised systems to control them', 18, []],
      ['TA0010', 'Exfiltration', 'steal data', 10, ['T1567']],
      ['TA0040', 'Impact', 'manipulate, interrupt, or destroy your systems and data', 15, []],
    ];
    const TN = {
      T1591: 'Gather Victim Org Information', 'T1598.003': 'Phishing for Information: Spearphishing Link', 'T1583.001': 'Acquire Infrastructure: Domains',
      'T1585.002': 'Establish Accounts: Email Accounts', 'T1078.004': 'Valid Accounts: Cloud Accounts', 'T1556.006': 'Modify Authentication Process: Multi-Factor Authentication',
      'T1087.004': 'Account Discovery: Cloud Account', 'T1069.003': 'Permission Groups Discovery: Cloud Groups', T1530: 'Data from Cloud Storage',
      T1114: 'Email Collection', T1213: 'Data from Information Repositories', T1567: 'Exfiltration Over Web Service',
    };
    st({
      text: 'ATT&CK v20\'s Enterprise matrix has 15 [[tactic|tactics]], the attacker\'s goals, and 227 [[technique|techniques]], the ways to reach them; Microsoft\'s report on the 2026 passkey-lure campaign maps the attacks to 12 techniques in 7 tactics[^attackv20][^ms0909].',
      title: 'Techniques per tactic in ATT&CK v20 (vermilion: tactics in Microsoft\'s mapping); click a tactic',
      state: { tac: 9 },
      draw: (f, s) => Bars(TAC.map((t, i) => ({ label: t[1], v: t[3], text: t[4].length ? `${t[3]} · ${t[4].length} used` : String(t[3]), cls: i === s.tac ? 'ink' : t[4].length ? 'acc' : '', set: ['tac', i] })), { max: 34, width: 170, rh: 23 }),
      cap: (s) => { const t = TAC[s.tac]; return `${t[1]} (${t[0]}): "The adversary is trying to ${t[2]}." ${t[3]} techniques serve this tactic in v20` + (t[4].length ? `; Microsoft maps ${t[4].length} of the campaign's techniques here[^ms0909].` : '; Microsoft does not map any of the campaign\'s techniques here[^ms0909].'); },
      art: {
        title: 'Microsoft\'s mapping for the campaign, in the chosen tactic',
        lang: 'text',
        body: (s) => `${TAC[s.tac][0]} ${TAC[s.tac][1]}\n` + (TAC[s.tac][4].length ? TAC[s.tac][4].map((id) => `${id.padEnd(10)} ${TN[id]}`).join('\n') : '(none of the 12 techniques)'),
      },
      note: 'One technique can serve several tactics, so the 15 counts add up to 259, more than the 227 techniques[^stixdata]. [[@intrusion|The intrusion lesson]] maps a made-up ransomware case onto the same 15 tactics.',
    });

    const TECH = {
      'T1556.006': { parent: ['T1556', 'Modify Authentication Process'], sub: ['.006', 'Multi-Factor Authentication'], tac: ['Defense Impairment', 'Persistence', 'Credential Access'],
        id: 'attack-pattern--b4409cd8-0da9-46e1-a401-a241afd4d1cc', url: 'https://attack.mitre.org/techniques/T1556/006', ph: ['defense-impairment', 'persistence', 'credential-access'], plat: ['IaaS', 'Identity Provider', 'Linux', 'macOS', 'Office Suite', 'SaaS', 'Windows'] },
      'T1078.004': { parent: ['T1078', 'Valid Accounts'], sub: ['.004', 'Cloud Accounts'], tac: ['Stealth', 'Persistence', 'Privilege Escalation', 'Initial Access'],
        id: 'attack-pattern--f232fa7a-025c-4d43-abc7-318e81a73d65', url: 'https://attack.mitre.org/techniques/T1078/004', ph: ['stealth', 'persistence', 'privilege-escalation', 'initial-access'], plat: ['IaaS', 'Identity Provider', 'Office Suite', 'SaaS'] },
      T1530: { parent: ['T1530', 'Data from Cloud Storage'], sub: null, tac: ['Collection'],
        id: 'attack-pattern--3298ce88-1628-43b1-87d9-0b5336b193d7', url: 'https://attack.mitre.org/techniques/T1530', ph: ['collection'], plat: ['IaaS', 'Office Suite', 'SaaS'] },
    };
    st({
      text: 'A technique ID names one behavior exactly: in T1556.006, T1556 is the technique Modify Authentication Process and .006 its sub-technique for multi-factor authentication, which v20 files under three tactics at once[^t1556006].',
      title: 'Anatomy of an ATT&CK ID',
      state: { tid: 'T1556.006' },
      controls: [{ k: 'tid', type: 'choice', label: 'Technique', options: Object.keys(TECH).map((k) => [k, k]) }],
      draw: (f, s) => {
        const t = TECH[s.tid];
        const top = t.sub ? H([Box([t.parent[0], t.parent[1]], { w: 200, wrap: 180, cls: 'blu' }), T('+', { size: 18, cls: 'dim' }), Box([t.sub[0], t.sub[1]], { w: 190, wrap: 170, cls: 'acc' })], { gap: 8 }) : Box([t.parent[0], t.parent[1]], { w: 200, wrap: 180, cls: 'blu' });
        return V([T('technique' + (t.sub ? ' + sub-technique' : ' (no sub-technique)'), { size: 12, cls: 'dim' }), top, Arrow({ dir: 'down', len: 26, label: 'serves the tactics' }), H(t.tac.map((x) => Pill(x, { cls: 'ink' })), { gap: 6 })], { gap: 6 });
      },
      cap: (s) => { const t = TECH[s.tid]; return `${s.tid} serves ${t.tac.length === 1 ? 'one tactic' : t.tac.length + ' tactics'}: ${t.tac.join(', ')}. In the STIX data each tactic is a kill_chain_phases entry[^stixdata].`; },
      art: {
        title: 'The technique in the ATT&CK v20 STIX data (trimmed)',
        lang: 'json',
        body: (s) => { const t = TECH[s.tid]; return `{\n  "type": "attack-pattern",\n  "id": "${t.id}",\n  "name": "${t.sub ? t.sub[1] : t.parent[1]}",\n  "external_references": [\n    { "source_name": "mitre-attack", "external_id": "${s.tid}",\n      "url": "${t.url}" }\n  ],\n  "kill_chain_phases": [\n${t.ph.map((p) => `    { "kill_chain_name": "mitre-attack", "phase_name": "${p}" }`).join(',\n')}\n  ],\n  "x_mitre_is_subtechnique": ${t.sub ? 'true' : 'false'},\n  "x_mitre_platforms": ${JSON.stringify(t.plat)}\n}`; },
        hl: (s) => [5, ...TECH[s.tid].ph.map((p, i) => 9 + i)],
        wrap: true,
      },
      note: 'Microsoft lists T1556.006 under Persistence only, which is one of its three v20 tactics[^ms0909][^t1556006]. A report that names the ID, not only the tactic, cannot be misread.',
    });

    const REMAP = [
      ['T1562.001', 'Disable or Modify Tools', 'T1685', 'Disable or Modify Tools'],
      ['T1562.002', 'Disable Windows Event Logging', 'T1685.001', 'Disable or Modify Windows Event Log'],
      ['T1562.008', 'Disable or Modify Cloud Logs', 'T1685.002', 'Disable or Modify Cloud Log'],
      ['T1070.001', 'Clear Windows Event Logs', 'T1685.005', 'Clear Windows Event Logs'],
    ];
    st({
      text: 'ATT&CK publishes a new version every April and October, and v19 (April 28, 2026) split the Defense Evasion tactic into Stealth and Defense Impairment, so detection rules and reports tagged with IDs such as T1562.001 now point to [[revoked|revoked techniques]][^attackv19][^stixdata].',
      title: 'Four techniques before and after the v19 split',
      draw: (f) => V([
        f === 0 ? Box(['Defense Evasion', 'TA0005, until April 2026'], { w: 230 })
          : H([Box(['Defense Evasion', 'TA0005, until April 2026'], { w: 180, cls: 'off' }), Arrow({ len: 34 }), V([Box(['Stealth', 'TA0005 (ID reused)'], { w: 180, cls: 'blu' }), Box(['Defense Impairment', 'TA0112 (new)'], { w: 180, cls: 'acc' })], { gap: 6 })], { gap: 6 }),
        Table([['Old ID', 'Old name', 'v20 ID', 'v20 name'], ...REMAP.map((r) => [{ s: r[0], mono: true, cls: f >= 2 ? 'off' : '' }, r[1], { s: f >= 2 ? r[2] : '', mono: true, cls: f >= 2 ? 'acc' : '' }, f >= 2 ? r[3] : ''])], { colW: [86, 156, 82, 156] }),
      ], { gap: 12 }),
      frames: [
        { cap: 'Before April 2026 these four techniques sat under Defense Evasion (TA0005), and many detection rules, reports and advisories are tagged with them.', hl: [6], ms: 3000 },
        { cap: 'ATT&CK v19 split Defense Evasion: Stealth kept the ID TA0005, and the new Defense Impairment tactic became TA0112[^attackv19][^stixdata].', ms: 3000 },
        { cap: 'v19 revoked the four techniques and replaced them with new IDs under Defense Impairment; the STIX data links each old ID to its replacement with a "revoked-by" relationship[^stixdata].', hl: [0, 1, 2, 3, 4, 5], ms: 3600 },
        { cap: 'A script that follows the revoked-by links updates old tags. A tag of TA0005 alone needs a person to check it: before v19 it meant Defense Evasion, after v19 it means Stealth.', hl: [7], ms: 3600 },
      ],
      art: {
        title: 'Update the ATT&CK tags of an old detection rule (Python)',
        lang: 'py',
        body: "REVOKED_BY = {  # from the v20 STIX data\n    'T1562.001': 'T1685',\n    'T1562.002': 'T1685.001',\n    'T1562.008': 'T1685.002',\n    'T1070.001': 'T1685.005',\n}\nrule_tags = ['T1070.001', 'T1562.002', 'T1059.001']\nprint([REVOKED_BY.get(t, t) for t in rule_tags])\n# ['T1685.005', 'T1685.001', 'T1059.001']",
      },
      note: 'T1059.001 (PowerShell, under Execution) was not revoked, so the script keeps it. MITRE publishes a changelog with each release that lists revoked and new IDs[^attackv19].',
    });

    const COV = [
      ['T1591', 'Recon', 0, 0, 0, 'none: outside the tenant'], ['T1598.003', 'Recon', 0, 0, 0, 'none: generic app and network logs'],
      ['T1583.001', 'Res. Dev.', 0, 0, 0, 'none: outside the tenant'], ['T1585.002', 'Res. Dev.', 0, 0, 0, 'none: outside the tenant'],
      ['T1078.004', 'Init. Access', 1, 1, 0, 'sign-in, M365 audit'], ['T1556.006', 'Persistence', 1, 1, 0, 'sign-in, M365 audit'],
      ['T1087.004', 'Discovery', 1, 0, 1, 'sign-in, Entra audit/Graph'], ['T1069.003', 'Discovery', 0, 1, 0, 'M365 audit'],
      ['T1530', 'Collection', 1, 1, 0, 'sign-in, M365 audit'], ['T1114', 'Collection', 1, 1, 0, 'sign-in, M365 audit'],
      ['T1213', 'Collection', 0, 1, 0, 'M365 audit (SharePoint access)'], ['T1567', 'Exfiltration', 0, 1, 0, 'M365 audit'],
    ];
    st({
      text: 'Every v20 technique has a [[detstrat|detection strategy]], and most analytics in those strategies name the logs they need, so a defender can count which of a campaign\'s techniques its logs could show: of Microsoft\'s 12, Entra sign-in logs and Microsoft 365 audit logs together reach 8 of them[^stixdata][^ms0909].',
      title: 'Microsoft\'s 12 techniques and the Microsoft logs named in their v20 analytics',
      state: { si: true, ual: false, eg: false },
      controls: [
        { k: 'si', type: 'toggle', label: 'Entra sign-in logs' },
        { k: 'ual', type: 'toggle', label: 'Microsoft 365 audit logs (UAL, Exchange, SharePoint)' },
        { k: 'eg', type: 'toggle', label: 'Entra audit and Graph activity logs' },
      ],
      calc: (s) => { const cov = COV.map((c) => Boolean((s.si && c[2]) || (s.ual && c[3]) || (s.eg && c[4]))); const n = cov.filter(Boolean).length; return { cov, n, pct: Math.round((n / 12) * 100) }; },
      draw: (f, s) => Table([
        ['Technique', 'Tactic', 'Logs in v20 analytics', 'Seen?'],
        ...COV.map((c, i) => [{ s: c[0], mono: true }, c[1], c[5], { s: s.cov[i] ? 'yes' : 'no', cls: s.cov[i] ? 'blu' : 'acc', b: true }]),
      ], { colW: [92, 96, 196, 56], size: 12 }),
      cap: (s) => `With these logs, ${s.n} of 12 techniques (${s.pct}%) have an ATT&CK analytic that could see them. Three of the 12 (T1591, T1583.001, T1585.002) happen outside the tenant, and the analytic for the phishing link (T1598.003) names only generic application and network logs, so no Microsoft log reaches those 4 techniques[^stixdata][^ms0909].`,
      art: {
        title: 'Coverage of the campaign\'s techniques (Python)',
        lang: 'py',
        body: (s) => { const set = (a) => (a.length ? `{${a.join(', ')}}` : 'set()'); return `# Microsoft log groups named in each\n# technique's ATT&CK v20 analytics\nNEEDS = {\n${COV.map((c) => `    '${c[0]}': ${set([c[2] && "'signin'", c[3] && "'m365audit'", c[4] && "'entra_graph'"].filter(Boolean))},`).join('\n')}\n}\nhave = ${set([s.si && "'signin'", s.ual && "'m365audit'", s.eg && "'entra_graph'"].filter(Boolean))}\nseen = [t for t in NEEDS if NEEDS[t] & have]\nprint(len(seen), 'of', len(NEEDS))  # ${s.n} of 12\nprint(f'{len(seen) / len(NEEDS):.0%}')  # ${s.pct}%`; },
        hl: [16],
      },
      note: 'In ATT&CK v20.1, 50 of the 1,773 analytics do not name any log source, among them the only analytics for T1591 and T1585.002[^stixdata]. A count like this measures what the catalog says could be seen, not what your rules catch. Reconnaissance and resource development, such as registering lookalike domains, are watched through outside sources such as new-domain feeds, not tenant logs.',
    });

    const ANL = [
      { id: 'AN0544', p: 'Identity Provider', d: 'Detects conditional access policy changes, exclusion of accounts from MFA enforcement, or registration of new MFA factors by non-admin or anomalous users.', ls: [['azure:signinlogs', 'Modify Conditional Access Policy'], ['m365:unified', 'User excluded from MFA or MFA method registered']] },
      { id: 'AN0545', p: 'IaaS', d: 'Detects API calls to cloud secrets/MFA configurations where MFA enforcement policies are disabled or bypassed.', ls: [['AWS:CloudTrail', 'UpdateIdentityPolicy or DisableMFA']] },
      { id: 'AN0548', p: 'SaaS', d: 'Detects suspicious MFA method changes, such as registration of weaker factors (e.g., SMS), or removal of MFA requirements for specific accounts or groups.', ls: [['saas:zoom', 'DisableMFA or RegisterNewFactor']] },
      { id: 'AN0549', p: 'Office Suite', d: 'Detects MFA bypass attempts by modifying tenant-wide authentication policies or excluding high-value accounts from MFA enforcement.', ls: [['m365:unified', 'Set-CsOnlineUser or UpdateAuthPolicy']] },
    ];
    st({
      text: 'For T1556.006 the detection strategy DET0190 holds one analytic per platform; the Entra analytic watches for "registration of new MFA factors by non-admin or anomalous users", the step that kept the passkey-lure attacker signed in[^det0190][^ms0909].',
      title: 'From technique to detection strategy to analytics (4 of DET0190\'s 7 shown); click an analytic',
      state: { an: 0 },
      draw: (f, s) => V([
        Box(['T1556.006', 'Modify Authentication Process: Multi-Factor Authentication'], { w: 410, cls: 'blu' }),
        Arrow({ dir: 'down', len: 24, label: 'detected by' }),
        Box(['DET0190', 'Detect MFA Modification or Disabling Across Platforms'], { w: 410 }),
        Arrow({ dir: 'down', len: 24, label: 'analytics' }),
        H(ANL.map((a, i) => Box([a.id, a.p], { w: 98, size: 12, cls: i === s.an ? 'acc' : '', set: ['an', i] })), { gap: 6 }),
      ], { gap: 4 }),
      cap: (s) => `${ANL[s.an].id} (${ANL[s.an].p}): "${ANL[s.an].d}"[^det0190]`,
      art: {
        title: 'The analytic in the v20 STIX data (trimmed)',
        lang: 'json',
        body: (s) => { const a = ANL[s.an]; return `{\n  "type": "x-mitre-analytic",\n  "external_references": [\n    { "source_name": "mitre-attack", "external_id": "${a.id}",\n      "url": "https://attack.mitre.org/detectionstrategies/DET0190#${a.id}" }\n  ],\n  "x_mitre_platforms": ["${a.p}"],\n  "x_mitre_log_source_references": [\n${a.ls.map((l) => `    { "name": "${l[0]}", "channel": "${l[1]}" }`).join(',\n')}\n  ]\n}`; },
        hl: (s) => ANL[s.an].ls.map((l, i) => 8 + i),
        wrap: true,
      },
      note: 'ATT&CK v20.1, the current data release (November 5, 2026), holds 706 detection strategies and 1,773 analytics[^stixdata]. The "channel" names the events to look for; in Entra the matching audit activity is "User registered security info"[^entraaudit].',
    });
    q({
      q: 'Microsoft maps T1591, Gather Victim Org Information, to the campaign. Which Alder County log would show the attacker doing it?',
      choices: ['Entra sign-in logs', 'The Unified Audit Log', 'None: the attacker researches the county in public sources, and ATT&CK v20\'s only analytic for T1591 does not name a log source'],
      a: 2,
      why: 'Reconnaissance happens outside the victim\'s systems. DET0890, the detection strategy for T1591, has one analytic, AN2022, which does not name any log source and says the activity may take place "outside the visibility of the target organization"[^stixdata]. Defenders limit what is public and watch outside sources, such as new domains that contain the county\'s name.',
      hints: ['Sign-in logs record sign-ins to the county\'s tenant; researching the county does not need one.', 'The UAL records actions inside Microsoft 365, which reconnaissance does not touch.', ''],
    });

    // ================================================================ 4
    ch('Pyramid of Pain: detect what is expensive to change');
    const PYR = [
      ['TTPs', 'Tough!', 'you force them to do the most time-consuming thing possible: learn new behaviors'],
      ['Tools', 'Challenging', 'we are taking away the adversary\'s ability to use one or more specific arrows in their quiver'],
      ['Network/host artifacts', 'Annoying', 'you cause the attacker to go back to their lab and reconfigure and/or recompile their tools'],
      ['Domain names', 'Simple', 'they must be registered, paid for (even if with stolen funds) and hosted somewhere'],
      ['IP addresses', 'Easy', 'If you deny the adversary the use of one of their IPs, they can usually recover without even breaking stride'],
      ['Hash values', 'Trivial', 'any change to a file, even an inconsequential one like flipping a bit in an unused resource or adding a null to the end, results in a completely different and unrelated hash value'],
    ];
    const pyramid = (on) => Raw(460, 270, (x, y) => {
      const cx = x + 230;
      let s = '';
      PYR.forEach((p, i) => {
        const yt = y + i * 45, tw = 110 + i * 58, bw = 110 + (i + 1) * 58, hi = on === i;
        s += `<path d="M${cx - tw / 2} ${yt} H${cx + tw / 2} L${cx + bw / 2} ${yt + 42} H${cx - bw / 2} Z" class="bx ${hi ? 'acc pop' : ''}"/>`;
        s += `<text x="${cx}" y="${yt + 19}" text-anchor="middle" font-size="12.5" class="bold ${hi ? 'accT' : ''}">${esc(p[0])}</text>`;
        s += `<text x="${cx}" y="${yt + 34}" text-anchor="middle" font-size="11.5" class="${hi ? 'accT' : 'dim'}">${esc(p[1])}</text>`;
      });
      return s;
    });
    const ladder = (on) => V([T('Pyramid level', { size: 11.5, cls: 'dim' }), ...PYR.map((p, i) => Box(p[0], { w: 150, size: 11.5, cls: i === on ? 'acc' : '' }))], { gap: 4 });
    st({
      text: 'David Bianco\'s [[pyramid]] ranks indicators by how much it costs the attacker when defenders detect them: a new hash or IP address costs almost nothing, while detecting [[ttp|TTPs]] forces the attacker to "learn new behaviors"[^pyramid].',
      title: 'The Pyramid of Pain, bottom to top',
      draw: (f) => pyramid(5 - f),
      frames: [5, 4, 3, 2, 1, 0].map((i) => ({ cap: `${PYR[i][0]}: ${PYR[i][1]}. Bianco: "${PYR[i][2]}"[^pyramid].`, ms: 3600 })),
      note: 'Bianco wrote the pyramid in 2013 after seeing defenders discuss the long domain lists in public reports on the APT1 group but rarely the reports\' data on the group\'s tools and behavior[^pyramid].',
    });

    const RPT = [
      { s: '"company-name.integratedsso[.]com and company-name.secure-passkey[.]com illustrate how the same company name can appear under different actor-controlled domains"', lv: 3, use: 'Block and alert on the listed domains. Microsoft found new ones registered and "operational within hours", so the list ages fast.' },
      { s: '"The actor deliberately rotated infrastructure throughout the attack lifecycle, with separate IP addresses often used for authentication, reconnaissance, and exfiltration activities."', lv: 4, use: 'An address list from one victim may not match the next, because each phase used different addresses.' },
      { s: '"Microsoft observed the python-httpx user agent associated with high-volume SharePoint and OneDrive access patterns."', lv: 2, use: 'Alert on the user agent together with download volume: Microsoft warns that "the user agent alone should not be treated as malicious".' },
      { s: '"This activity was primarily carried out using an automated system developed with Node.js and Microsoft Graph."', lv: 1, use: 'Profile how the tool calls Graph: which endpoints, in what order, how fast. Rewriting the tool costs the attacker real time.' },
      { s: '"the actor enrolled an MFA method under their control, typically by registering a new phone number, authenticator application, or software-based one-time password (OTP) token"', lv: 0, use: 'Alert when a new MFA method is registered right after a risky sign-in. To evade the rule, the attacker must change how it keeps access.' },
    ];
    st({
      text: 'Bianco\'s advice for reading a threat report is to ask, for every paragraph, "Is there anything here I can use to detect the adversary\'s activity, and where does this fall on the pyramid?"[^pyramid]',
      title: 'Five sentences from Microsoft\'s report on the passkey-lure campaign; click one',
      state: { r: 4 },
      draw: (f, s) => H([
        Doc('Microsoft, September 9, 2026', RPT.map((x, i) => ({ s: x.s, set: ['r', i], cls: i === s.r ? 'acc' : '' })), { width: 300, size: 12 }),
        ladder(RPT[s.r].lv),
      ], { gap: 12, align: 'top' }),
      cap: (s) => `${PYR[RPT[s.r].lv][0]} (${PYR[RPT[s.r].lv][1]}). ${RPT[s.r].use}[^ms0909]`,
      note: 'Microsoft reaches the same conclusion: "Domains, IP addresses, and hosting providers can change quickly, but the recurring sequence of identity compromise, persistence, reconnaissance, content discovery, and exfiltration provides a more durable basis for investigation"[^ms0909].',
    });

    const DETS = [
      ['Block list: 203.0.113.50 (made-up sign-in address)', 'ip'],
      ['Block list: company-name.secure-passkey[.]com', 'domain'],
      ['Alert: user agent python-httpx with bulk downloads', 'ua'],
      ['Rule: new MFA method within 30 minutes of a sign-in from an unmanaged device', 'ttp'],
    ];
    const CHG = { none: ['nothing', ''], ip: ['its IP addresses', 'Easy'], domain: ['its phishing domains', 'Simple'], ua: ['its user agent', 'Annoying'], ttp: ['how it keeps access (it stops registering MFA methods)', 'Tough!'] };
    st({
      text: 'A detection written for a behavior survives the attacker\'s cheap changes: new addresses, domains and [[useragent|user agents]] blind the block lists, but a rule for "new MFA method right after a risky sign-in" keeps firing until the attacker changes how it keeps access[^pyramid][^ms0909].',
      title: 'Four detections for the passkey-lure campaign (example); what does the attacker change?',
      state: { chg: 'ip' },
      controls: [{ k: 'chg', type: 'choice', label: 'The attacker changes', options: [['none', 'Nothing'], ['ip', 'IP addresses'], ['domain', 'Domains'], ['ua', 'User agent'], ['ttp', 'Method']] }],
      calc: (s) => { const ok = DETS.map((d) => d[1] !== s.chg); return { ok, n: ok.filter(Boolean).length }; },
      draw: (f, s) => Table([['Detection', 'Still fires?'], ...DETS.map((d, i) => [d[0], { s: s.ok[i] ? 'yes' : 'no', cls: s.ok[i] ? 'blu' : 'acc', b: true }])], { colW: [370, 90] }),
      cap: (s) => s.chg === 'none' ? 'All 4 detections fire while the attacker does not change anything.' : `Changing ${CHG[s.chg][0]} costs the attacker: ${CHG[s.chg][1]}. ${s.n} of 4 detections still fire[^pyramid].` + (s.chg === 'ttp' ? ' This change costs the attacker the most, and the defender then needs a rule for the new behavior.' : ''),
      art: {
        title: 'The behavior rule (KQL for Microsoft Sentinel; example)',
        lang: 'kql',
        body: 'SigninLogs\n| where ResultType == "0"\n| where tostring(DeviceDetail.isManaged) != "true"\n| project SigninTime = TimeGenerated,\n    UserPrincipalName, IPAddress\n| join kind=inner (\n    AuditLogs\n    | where OperationName ==\n        "User registered security info"\n    | extend UserPrincipalName =\n      tostring(TargetResources[0].userPrincipalName)\n    | project RegTime = TimeGenerated,\n        UserPrincipalName\n  ) on UserPrincipalName\n| where RegTime between\n    (SigninTime .. (SigninTime + 30m))',
        hl: (s) => (s.chg === 'ttp' ? [7, 8] : [2, 7, 8, 14, 15]),
      },
      note: '"User registered security info" is the Entra audit activity written when a user adds an MFA method[^entraaudit]. Sign-ins from managed but compromised devices would slip past this example rule, so real rules combine several signals.',
    });
    q({
      q: 'Microsoft publishes the campaign\'s phishing domains, and Alder County blocks them all today. What should the county expect?',
      choices: ['The campaign can no longer reach county staff', 'New domains with the same lure, possibly within hours; the block helps briefly, and detection should also target the behavior', 'The attacker switches to malware attachments, which the email filter catches'],
      a: 1,
      why: 'Microsoft found the actor\'s domains "operational within hours" and notes that "Multiple domains may be created for the same organization"[^ms0909]. Bianco rates domains as Simple to change[^pyramid].',
      hints: ['The attacker registers lookalike domains per target and rotates them.', '', 'Nothing in the report suggests a switch to attachments; the cheaper move is a new domain.'],
    });

    // ================================================================ 5
    ch('The kill chain and the Diamond Model');
    const KC = [
      ['Reconnaissance', 'Research, identification and selection of targets', { Detect: 'Web analytics', Deny: 'Firewall ACL' }],
      ['Weaponization', 'Coupling a remote access trojan with an exploit into a deliverable payload', { Detect: 'NIDS', Deny: 'NIPS' }],
      ['Delivery', 'Transmission of the weapon to the targeted environment', { Detect: 'Vigilant user', Deny: 'Proxy filter', Disrupt: 'In-line AV', Degrade: 'Queuing' }],
      ['Exploitation', 'exploitation triggers intruders\' code', { Detect: 'HIDS', Deny: 'Patch', Disrupt: 'DEP' }],
      ['Installation', 'Installation of a remote access trojan or backdoor on the victim system allows the adversary to maintain persistence', { Detect: 'HIDS', Deny: '"chroot" jail', Disrupt: 'AV' }],
      ['Command and control', 'Once the C2 channel establishes, intruders have "hands on the keyboard" access', { Detect: 'NIDS', Deny: 'Firewall ACL', Disrupt: 'NIPS', Degrade: 'Tarpit', Deceive: 'DNS redirect' }],
      ['Actions on objectives', 'Typically, this objective is data exfiltration', { Detect: 'Audit log', Degrade: 'Quality of Service', Deceive: 'Honeypot' }],
    ];
    const ACT = ['Detect', 'Deny', 'Disrupt', 'Degrade', 'Deceive', 'Destroy'];
    st({
      text: 'The [[killchain]] paper argues that an attacker must complete all seven phases, so "just one mitigation breaks the chain", and its [[coa]] lists a defense for each phase under six actions: detect, deny, disrupt, degrade, deceive and destroy[^lmkc].',
      title: 'Table 1 of the kill chain paper (filled cells have a defense listed)',
      draw: (f) => V([
        Grid(KC.map((k) => k[0]), ACT, KC.map((k, i) => ACT.map((a) => (k[2][a] ? (i === f ? 'acc' : 'blu') : ''))), { cs: 26, cwd: 54 }),
        Table([['Action', 'Defense listed in the paper'], ...ACT.filter((a) => KC[f][2][a]).map((a) => [{ s: a, b: true }, KC[f][2][a]])], { colW: [100, 300] }),
      ], { gap: 12, align: 'left' }),
      frames: KC.map((k, i) => ({ cap: `${k[0]}: "${k[1]}"[^lmkc].` + (i === 3 ? ' The paper\'s own example: a HIDS detects the exploit, a patch denies it, and DEP disrupts it.' : i === 6 ? ' The Destroy column is empty in every row of the paper\'s table.' : ''), hl: [i], ms: 3400 })),
      art: {
        title: 'Courses of action matrix, row by row',
        lang: 'text',
        body: KC.map((k) => `${k[0]}: ` + ACT.filter((a) => k[2][a]).map((a) => `${a} ${k[2][a]}`).join('; ')).join('\n'),
      },
      note: 'The six actions come from US military information-operations doctrine. The paper argues that "completeness equates to resiliency": defenses in many phases keep working when the attacker changes one part, such as its exploit[^lmkc].',
    });

    const KCP = [
      { fit: 'fits', c: 'Microsoft describes reconnaissance on the targeted organization before the calls.', a: 'T1591 Gather Victim Org Information' },
      { fit: 'loose', c: 'No payload file: the "weapon" is a lure page on a lookalike domain registered for the target.', a: 'T1583.001 Acquire Infrastructure: Domains' },
      { fit: 'fits', c: 'A phone call from fake IT staff, then a link to a passkey or SSO setup page.', a: 'T1598.003 Spearphishing Link' },
      { fit: 'loose', c: 'No software flaw: the user signs in through the relay page. The paper allows exploitation that "more simply exploit[s] the users themselves".', a: 'T1078.004 Valid Accounts: Cloud Accounts' },
      { fit: 'loose', c: 'No backdoor file: persistence is a new MFA method under the attacker\'s control.', a: 'T1556.006 Modify Authentication Process: MFA' },
      { fit: 'none', c: 'No beacon from an infected host: the attacker calls Microsoft Graph directly with the stolen session.', a: 'T1087.004, T1069.003 (Discovery through Graph)' },
      { fit: 'fits', c: 'Mail and file collection through Graph, SharePoint and OneDrive, then exfiltration.', a: 'T1530, T1114, T1567' },
    ];
    st({
      text: 'The kill chain was built for malware intrusions, so a cloud identity attack fits it only loosely: the passkey-lure campaign does not use a payload file, an installed backdoor or a beacon, and four of the seven phases fit loosely or not at all (this lesson\'s mapping)[^lmkc][^ms0909].',
      title: 'The passkey-lure campaign on the kill chain; click a phase',
      state: { ph: 4 },
      draw: (f, s) => Stages(KC.map((k, i) => ({ s: k[0], set: ['ph', i], cls: i === s.ph ? 'acc' : KCP[i].fit === 'fits' ? 'blu' : KCP[i].fit === 'none' ? 'ghost' : '' })), { bw: 100, perRow: 4, gap: 22 }),
      cap: (s) => `${KC[s.ph][0]} (${KCP[s.ph].fit === 'fits' ? 'fits' : KCP[s.ph].fit === 'none' ? 'no match' : 'loose fit'}): ${KCP[s.ph].c}`,
      art: { title: 'The chosen phase: paper and campaign', lang: 'text', body: (s) => `${KC[s.ph][0]}\nPaper:     "${KC[s.ph][1]}"\nCampaign:  ${KCP[s.ph].c}\nATT&CK:    ${KCP[s.ph].a}` },
      note: 'Blue: the phase fits; white: a loose fit; dashed: no match. ATT&CK describes the same campaign with less strain because its tactics do not assume a malware file.',
    });

    const DV = { A: [210, 30], C: [68, 152], I: [352, 152], V: [210, 274] };
    const PIV = [
      { a: 'V', b: 'C', t: 'A victim discovers malware on its network' },
      { a: 'C', b: 'I', t: 'Reversing the malware exposes its command-and-control (C2) domain' },
      { a: 'I', b: 'I', t: 'Resolving the domain exposes the IP address of the malware\'s controller' },
      { a: 'I', b: 'V', t: 'Firewall logs show other hosts in the victim\'s network talking to that IP address' },
      { a: 'I', b: 'A', t: 'The IP address registration reveals details of the adversary' },
    ];
    const diamondPic = (f) => Raw(420, 306, (x, y) => {
      const P = (k) => [x + DV[k][0], y + DV[k][1]];
      const sub = { A: f >= 4 ? 'registration details' : 'unknown', C: 'malware', I: f >= 2 ? 'C2 domain + IP' : f >= 1 ? 'C2 domain' : 'unknown', V: f >= 3 ? 'first host + others' : 'first host' };
      const name = { A: 'Adversary', C: 'Capability', I: 'Infrastructure', V: 'Victim' };
      let s = '';
      [['A', 'C'], ['A', 'I'], ['C', 'V'], ['I', 'V']].forEach(([a, b]) => { const [x1, y1] = P(a), [x2, y2] = P(b); s += `<path d="M${x1} ${y1} L${x2} ${y2}" class="ln" style="opacity:.35"/>`; });
      PIV.forEach((p, i) => {
        if (i > f) return;
        const cls = i === f ? 'acc' : '', mk = i === f ? 'cbA' : 'cbN';
        let d, lx, ly;
        if (p.a === p.b) { const [ix, iy] = P('I'); d = `M${ix - 26} ${iy + 24} C${ix - 26} ${iy + 62}, ${ix + 26} ${iy + 62}, ${ix + 26} ${iy + 27}`; lx = ix; ly = iy + 54; }
        else {
          const [x1, y1] = P(p.a), [x2, y2] = P(p.b), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, off = 14;
          const sx = x1 + (dx / L) * 46 + nx * off, sy = y1 + (dy / L) * 30 + ny * off, ex = x2 - (dx / L) * 50 + nx * off, ey = y2 - (dy / L) * 32 + ny * off;
          d = `M${sx} ${sy} L${ex} ${ey}`; lx = (sx + ex) / 2 + nx * 12; ly = (sy + ey) / 2 + ny * 12;
        }
        s += `<path d="${d}" class="ln ${cls}" fill="none" style="stroke-width:2.2" marker-end="url(#${mk})"/>`;
        s += `<circle cx="${lx}" cy="${ly}" r="9" class="bx ${i === f ? 'acc' : ''}"/><text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="11" class="bold">${i + 1}</text>`;
      });
      Object.keys(DV).forEach((k) => {
        const [cx, cy] = P(k), hi = PIV[f].a === k || PIV[f].b === k;
        s += `<rect x="${cx - 62}" y="${cy - 22}" width="124" height="44" rx="8" class="bx ${hi ? 'acc' : ''}"/>`;
        s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" class="bold ${hi ? 'accT' : ''}">${name[k]}</text><text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="11" class="dim">${esc(sub[k])}</text>`;
      });
      return s;
    });
    st({
      text: 'The [[diamond]] describes every intrusion event by four connected features, adversary, capability, infrastructure and victim, so an analyst who knows one feature can search for the others, a move the paper calls [[pivot|pivoting]][^diamond].',
      title: 'The paper\'s Figure 5: five pivots from one piece of malware',
      draw: (f) => diamondPic(f),
      frames: PIV.map((p, i) => ({ cap: `Pivot ${i + 1}: ${p.t}[^diamond].`, hl: [i + 2], ms: 3400 })),
      art: {
        title: 'The Diamond Model paper (2013)',
        lang: 'text',
        body: 'Axiom 1: "For every intrusion event there exists an adversary taking a step towards an intended goal by using a capability over infrastructure against a victim to produce a result."\n\n' + PIV.map((p, i) => `Pivot ${i + 1}: ${p.t}`).join('\n'),
      },
      note: 'Each pivot pairs one known feature with a data source: malware with reverse engineering, a domain with DNS, an IP address with firewall logs, an address with registration records[^diamond].',
    });
    q({
      q: 'Alder County\'s firewall logs show a second county PC contacting the same controller IP address as an infected laptop. In Diamond Model terms, what did the analyst just do?',
      choices: ['Pivoted from capability to adversary', 'Pivoted from infrastructure to victim: the known controller address found another victim', 'Pivoted from victim to capability'],
      a: 1,
      why: 'The controller IP address is infrastructure; searching firewall logs for it found another victim, which is pivot 4 in the paper\'s Figure 5[^diamond].',
      hints: ['Nothing here identifies the adversary.', '', 'The analyst started from an address, not from a victim.'],
    });

    // ================================================================ 6
    ch('CIS Controls v8.1: what to do first');
    const CSHORT = ['Enterprise assets', 'Software assets', 'Data protection', 'Secure configuration', 'Account management', 'Access control', 'Vulnerability mgmt.', 'Audit logs', 'Email and browser', 'Malware defenses', 'Data recovery', 'Network infrastructure', 'Network monitoring', 'Awareness training', 'Service providers', 'Application security', 'Incident response', 'Penetration testing'];
    const cisNew = (c) => [1, 2, 3].map((g) => CIS_S.filter((x) => x[0] === c && x[3] === g).length);
    st({
      text: 'The [[cisctl|CIS Controls]] v8.1 sort 153 safeguards into three [[ig|Implementation Groups]]: IG1\'s 56 safeguards are "essential cyber hygiene" that CIS says every enterprise should start with, IG2 adds 74 more, and IG3 the last 23[^cisig][^cisnav].',
      title: 'Safeguards in scope per control, by Implementation Group',
      state: { ig: 1 },
      controls: [{ k: 'ig', type: 'choice', label: 'Implementation Group', options: [[1, 'IG1'], [2, 'IG2'], [3, 'IG3']] }],
      calc: (s) => { const per = CSHORT.map((n, i) => { const v = cisNew(i + 1); return { n, inG: v.slice(0, s.ig).reduce((a, b) => a + b, 0), tot: v[0] + v[1] + v[2] }; }); const total = per.reduce((a, p) => a + p.inG, 0); const zero = per.map((p, i) => (p.inG === 0 ? i + 1 : 0)).filter(Boolean); return { per, total, zero }; },
      draw: (f, s) => Bars(s.per.map((p, i) => ({ label: `${i + 1} ${p.n}`, v: p.inG, text: `${p.inG} of ${p.tot}`, cls: p.inG === p.tot ? 'blu' : p.inG === 0 ? 'acc' : '' })), { max: 14, width: 170, rh: 22 }),
      cap: (s) => `IG${s.ig}: ${s.total} of 153 safeguards. ` + (s.zero.length ? `Controls ${s.zero.slice(0, -1).join(', ')} and ${s.zero[s.zero.length - 1]} (network monitoring, application security, penetration testing) do not have any safeguards in IG1[^cisnav].` : 'Every control now has at least one safeguard in scope[^cisnav].'),
      art: {
        title: 'Count the safeguards in scope (Python)',
        lang: 'py',
        body: (s) => `# CIS v8.1 safeguards added per control by\n# IG1, IG2 and IG3\nNEW = {\n${CSHORT.map((n, i) => `    ${i + 1}: ${JSON.stringify(cisNew(i + 1)).replace(/,/g, ', ')},`).join('\n')}\n}\nig = ${s.ig}\nprint(sum(sum(v[:ig]) for v in NEW.values()))  # ${s.total}\nempty = [c for c in NEW if sum(NEW[c][:ig]) == 0]\nprint(empty or 'none')  # ${s.zero.length ? '[' + s.zero.join(', ') + ']' : 'none'}`,
        hl: [22],
      },
      note: 'Blue bars: every safeguard of the control is in scope. The groups nest: an organization at IG2 does all 56 IG1 safeguards plus 74 more[^cisig].',
    });

    const CDET = {
      6: { t: '6.4 Require MFA for Remote Network Access (IG1)', d: 'Require MFA for remote network access.' },
      7: { t: '7.4 Perform Automated Application Patch Management (IG1)', d: 'Perform application updates on enterprise assets through automated patch management on a monthly, or more frequent, basis.' },
      8: { t: '8.10 Retain Audit Logs (IG2)', d: 'Retain audit logs across enterprise assets for a minimum of 90 days.' },
      11: { t: '11.4 Establish and Maintain an Isolated Instance of Recovery Data (IG1)', d: 'Establish and maintain an isolated instance of recovery data. Example implementations include, version controlling backup destinations through offline, cloud, or off-site systems or services.' },
    };
    st({
      text: 'Inside each control, the groups show a small organization where it can stop for now: in Control 8, Audit Log Management, IG1 asks only for a log process, collecting logs and enough storage, while keeping logs 90 days and reviewing them weekly are IG2[^cisnav].',
      title: 'The safeguards of one control, with their Implementation Group',
      state: { ctl: 8 },
      controls: [{ k: 'ctl', type: 'choice', label: 'Control', options: [[6, '6 Access control'], [7, '7 Vulnerabilities'], [8, '8 Audit logs'], [11, '11 Data recovery']] }],
      draw: (f, s) => Table([['#', `Control ${s.ctl}: ${CIS_C[s.ctl - 1]}`, 'IG'], ...CIS_S.filter((x) => x[0] === s.ctl).map((x) => [{ s: `${x[0]}.${x[1]}`, mono: true }, x[2], { s: 'IG' + x[3], cls: x[3] === 1 ? 'blu' : '', b: x[3] === 1 }])], { colW: [48, 360, 50], size: 12 }),
      cap: (s) => `Control ${s.ctl} has ${CIS_S.filter((x) => x[0] === s.ctl && x[3] === 1).length} IG1 safeguards out of ${CIS_S.filter((x) => x[0] === s.ctl).length}[^cisnav].`,
      art: { title: 'One safeguard of the control, verbatim', lang: 'text', body: (s) => `${CDET[s.ctl].t}\n"${CDET[s.ctl].d}"` },
    });
    q({
      q: 'A small water district with two IT staff asks where to start with the CIS Controls. What is the best advice?',
      choices: ['All 153 safeguards, in control-number order', 'The 56 IG1 safeguards first, such as MFA for remote access (6.4) and an isolated copy of recovery data (11.4)', 'Control 18, penetration testing, to find out what is weak first'],
      a: 1,
      why: 'CIS says every enterprise should start with IG1, its "essential cyber hygiene"[^cisig]. Safeguards 6.4 and 11.4 are both IG1[^cisnav].',
      hints: ['All 153 safeguards is IG3, meant for organizations with specialist staff.', '', 'Control 18 does not have any IG1 safeguards.'],
    });

    // ================================================================ 7
    ch('California: SAM 5300, SIMM and Cal-Secure 2.0');
    const TOPIC = {
      vuln: { l: 'Vulnerabilities', sam: 'SAM 5345 Vulnerability and Threat Management', simm: 'SIMM 5345-A Vulnerability Management Standard', nist: 'RA, SA, SC and SR families', src: '[^sam5345][^simmlist]',
        rel: 'SAM 5345 Vulnerability and Threat Management points to SIMM 5345-A Vulnerability Management Standard',
        body: 'SAM 5345 (revised 01/2021):\n"Each state entity shall continuously identify and remediate vulnerabilities before they can be exploited."\n\nImplementation controls: NIST SP 800-53 Risk Assessment (RA); System and Services Acquisition (SA); System and Communication Protection (SC); Supply Chain Risk Management (SR); SIMM 5345-A' },
      log: { l: 'Logging', sam: 'SAM 5335.2 Auditable Events', simm: 'SIMM 5335-B Continuous Monitoring Standard', nist: 'AU, PE and RA families', src: '[^sam53352][^simm5335b]',
        rel: 'SAM 5335.2 Auditable Events sets the policy, and SIMM 5335-B, which cites SAM 5335 Information Security Monitoring, sets the requirements',
        body: 'SAM 5335.2:\n"Each state entity shall ensure that information systems are capable of being audited and the events necessary to reconstruct transactions and support after-the-fact investigations are maintained."\n\nSIMM 5335-B, AU-04:\n"Logs must have 6 months of retention."' },
      iam: { l: 'Identity', sam: 'SAM 5360 Identity and Access Management', simm: 'SIMM 5360-C Multi-Factor Authentication', nist: 'SI and AC families', src: '[^sam5360][^simmlist]',
        rel: 'SAM 5360 Identity and Access Management sets the policy, and the SIMM 5360 series on telework, remote access and authentication includes SIMM 5360-C Multi-Factor Authentication',
        body: 'SAM 5360, item 2:\n"Enforcement of password policies or more advanced multifactor mechanisms to authenticate users and devices"\n\nImplementation controls: NIST SP 800-53 System and Information Integrity (SI); Access Control (AC)' },
      rep: { l: 'Reporting', sam: 'SAM 5330.2 Compliance Reporting', simm: 'SIMM 5330-A, 5330-B, 5325-B, 5305-C', nist: 'none listed; the controls are SIMM forms', src: '[^sam53302]',
        rel: 'SAM 5330.2 Compliance Reporting points to SIMM 5330-A, 5330-B, 5325-B and 5305-C',
        body: 'SAM 5330.2, implementation controls:\nDesignation Letter (SIMM 5330-A); Information Security and Privacy Program Compliance Certification (SIMM 5330-B); Information Security Compliance Reporting Schedule (SIMM 5330-C); Technology Recovery Program Compliance Certification (SIMM 5325-B); SIMM 5340-A; Plan of Action and Milestones Instructions and Worksheet (SIMM 5305-B and SIMM 5305-C)' },
    };
    st({
      text: 'For a California state entity the documents form a chain: a SAM 5300 section states the policy, a [[simm5300|SIMM]] standard sets the specific requirements, and [[sp80053|NIST SP 800-53]], which SAM 5300.5 adopts "as minimum information security control requirements", supplies the controls[^sam53005].',
      title: 'From policy to controls, for one topic',
      state: { tp: 'log' },
      controls: [{ k: 'tp', type: 'choice', label: 'Topic', options: Object.entries(TOPIC).map(([k, v]) => [k, v.l]) }],
      draw: (f, s) => Layers([
        { label: 'Policy', sub: TOPIC[s.tp].sam, cls: 'blu' },
        { label: 'Standard', sub: TOPIC[s.tp].simm, cls: '' },
        { label: 'Controls', sub: 'NIST SP 800-53: ' + TOPIC[s.tp].nist, cls: 'ghost' },
      ], { width: 440, lw: 140, bh: 50 }),
      cap: (s) => `${TOPIC[s.tp].l}: ${TOPIC[s.tp].rel}${TOPIC[s.tp].src}.`,
      art: { title: 'The texts', lang: 'text', body: (s) => TOPIC[s.tp].body },
      note: 'SAM 5300.5 also requires each entity\'s control choices to meet SIMM 5300-A, the State-defined Security Parameters for NIST SP 800-53: values such as time periods that SP 800-53 leaves to each organization[^sam53005].',
    });

    const CAL = [
      { t: 'Assigned month', s: 'SIMM 5330-A Designation Letter', sub: 'Names the CIO, ISO, Technology Recovery Coordinator and Privacy Officer, with backups' },
      { t: 'Assigned month', s: 'SIMM 5330-B compliance certification', sub: 'The entity head certifies compliance with state security, risk and privacy policy' },
      { t: 'Assigned month', s: 'Technology Recovery Plan with SIMM 5325-B', sub: 'A copy of the plan and the recovery program certification' },
      { t: 'Jan Apr Jul Oct', s: 'POA&M updates on SIMM 5305-C', sub: 'Last business day of the month, for deficiencies from certifications, assessments, audits or incidents' },
      { t: 'Any day', s: 'Incidents: report immediately through Cal-CSIRS', sub: 'Under SAM 5340 to 5340.4' },
      { t: '10 days', s: 'New SIMM 5330-A within 10 business days', sub: 'When a new CIO, ISO, recovery coordinator or privacy officer is designated' },
    ];
    st({
      text: 'SAM 5330.2 gives each state entity a fixed reporting rhythm: three filings once a year in its assigned month, [[poam|POA&M]] updates every quarter, and incident reports immediately through [[calcsirs]][^sam53302].',
      title: 'A state entity\'s compliance calendar under SAM 5330.2',
      draw: (f) => Timeline(CAL, { upto: [2, 3, 4, 5][f], on: [2, 3, 4, 5][f], width: 450, tw: 108 }),
      frames: [
        { cap: 'Once a year, by the last business day of the month SIMM 5330-C assigns, the entity files a designation letter, a compliance certification and its technology recovery plan[^sam53302].', hl: [0, 1, 2], ms: 3600 },
        { cap: 'Every quarter, the entity updates its plan of action for each known deficiency; the gaps from a CSF profile can feed the same list[^sam53302][^csf2].', hl: [3], ms: 3200 },
        { cap: 'Incidents do not wait for a calendar: they "must be immediately reported" through Cal-CSIRS[^sam53302].', hl: [4], ms: 3000 },
        { cap: 'Changes of key staff trigger a new designation letter within ten business days[^sam53302].', hl: [5], ms: 3000 },
      ],
      art: {
        title: 'SAM 5330.2 (revised 01/2018), condensed',
        lang: 'text',
        body: '1. Designation Letter (SIMM 5330-A): annual, last business day of the reporting month in SIMM 5330-C\n2. Compliance Certification (SIMM 5330-B): annual, same deadline\n3. Technology Recovery Plan and SIMM 5325-B: annual, same deadline\n   POAM (SIMM 5305-C): "Quarterly submissions are due on the last business day of the following months; January, April, July and October."\n4. Incident Report: "Incidents must be immediately reported ... through ... (Cal-CSIRS)."\n   New CIO, ISO, coordinator or privacy officer: updated SIMM 5330-A "within ten (10) business days"',
      },
    });

    const S35 = [
      ['AU-02 Event Logging', 'PR.PS', 'Analytic rules aligned with ATT&CK', 'All logs are aggregated and correlated in a SIEM\nAll Priority 1 and Priority 2 log types are collected and analyzed.\nMeaningful analytic rules are defined and created, which align with MITRE ATT&CK framework and, at a minimum, cover detection categories of Reconnaissance, Resource Development, Initial Access, Execution, Persistence, Privilege Escalation, Defense, Evasion, Credential Access, Discovery, Lateral Movement, Collection, Command and Control, Exfiltration, and Impact with a target of 60% coverage of subcategories.'],
      ['AU-04 Audit Log Storage Capacity', 'DE.CM', '6 months of log retention', 'Logs must have 6 months of retention.'],
      ['AC-07 Unsuccessful Logon Attempts', 'PR.AA', 'Collect IAM logs; lock accounts after failed logons', 'IAM (Identity & Access Management) Logs must be collected to analyze unsuccessful logon attempts.\nLimits on invalid login attempts must be enforced by automatically locking accounts or nodes when the maximum number of unsuccessful attempts is exceeded in accordance with organization defined limits.'],
      ['CA-07 Continuous Monitoring', 'DE.CM, ID.RA, ID.IM, DA.AE', 'Monitor for anomalies 24x7x365', 'Anomalous behavior is tracked in an Incident Management or Governance, Risk Management, and Compliance (GRC) system.\nStaff and/or Automation must continuously monitor for anomalies 24x7x365, including holidays.\nNotification is required 24x7x365, including holidays and customer notification when detected events require attention.\nAdequate coverage of day, swing, and graveyard shifts, including weekends and holidays.'],
      ['RA-10 Threat Hunting', 'DE.AE', 'Hunt for IOCs from trusted third parties', 'Must have the capability to threat hunt indicators of compromises provided by trusted third-party authorities.'],
      ['SI-05 Security Alerts, Advisories, and Directives', 'ID.RA', 'At least three threat-intelligence feeds', 'Must ingest a minimum of three different types of threat-intelligence feeds, including CDT, Cal-CSIC, and MS-ISAC.\nMust be able to send and export logs to CDT and Cal-CSIC.'],
    ];
    st({
      text: '[[simm5335b|SIMM 5335-B]], the state\'s logging and monitoring standard, joins three frameworks in one table: each requirement sits under a NIST SP 800-53 control, carries a CSF 2.0 category, and the detection rules must "align with MITRE ATT&CK framework"[^simm5335b].',
      title: 'Six rows of SIMM 5335-B (August 2025); click a row',
      state: { r: 0 },
      draw: (f, s) => Table([['SP 800-53 control', 'CSF 2.0', 'Requirement, short'], ...S35.map((r, i) => [{ s: r[0], set: ['r', i], b: true }, { s: r[1], set: ['r', i], mono: true }, { s: r[2], set: ['r', i] }])], { colW: [156, 92, 212], hi: { [s.r + 1]: 'acc' }, size: 12 }),
      cap: (s) => s.r === 0 ? 'AU-02 lists 14 ATT&CK tactics, written before ATT&CK v19 split Defense Evasion (printed as "Defense, Evasion"); in ATT&CK v20 that tactic is Stealth and Defense Impairment. The standard points to SIMM 5335-C for the detailed mapping[^simm5335b][^attackv19].'
        : `${S35[s.r][0]}, tagged ${S35[s.r][1]}: ${S35[s.r][2].toLowerCase()}[^simm5335b].` + (s.r === 3 ? ' CSF 2.0 does not have a DA.AE category; the standard probably means DE.AE, Adverse Event Analysis[^csf2].' : ''),
      art: { title: 'The requirement, verbatim', lang: 'text', body: (s) => `${S35[s.r][0]} (${S35[s.r][1]})\n${S35[s.r][3]}` },
      note: 'The standard ranks log types: Priority 1 covers identity logs (single sign-on, MFA, host-based collection) and security controls such as EDR, VPN and firewalls; Priority 2 covers network devices, domain controllers, servers and databases[^simm5335b].',
    });

    const CS2 = {
      people: { n: 'People', g: 'Build a ready, capable, and diverse public sector cybersecurity workforce and be known as a place to grow a mission-driven career.', p: 3,
        i: ['Tailored Cybersecurity Training Workshops and Learning Pathways', 'Standardized Cybersecurity Career Pathways and Retention Toolkit', 'Cybersecurity Communication Skills Development', 'Streamlined Cybersecurity Hiring and Onboarding', 'Vendor and Resource Sharing Education Program'] },
      process: { n: 'Process', g: 'Strengthen collaboration, integration, and accountability to provide effective statewide oversight.', p: 4,
        i: ['Standardize and Automate Cybersecurity Metrics & Reporting', 'Formalize and Evolve Multi-Tiered Cybersecurity Governance', 'Develop and Deploy Cybersecurity Strategy & Planning Toolkits', 'Continuous Security Audit, Assessment and Improvement Program', 'Enhance Cybersecurity Procurement Processes', 'Strengthen Public-Private and Cross-Government Collaboration'] },
      tech: { n: 'Technology', g: 'Invest in modern tools and services to protect California\'s data and systems from new and growing cyber threats.', p: 3,
        i: ['Enhance Security Operations with Artificial Intelligence and Automation', 'Provide Statewide Security Services through Shared Cyber Portfolio', 'Statewide Cybersecurity Innovation Lab', 'Strengthen Critical Infrastructure, Operational Technology, and Cyber Recovery Capabilities', 'Enhance Statewide Threat Intelligence Fusion Programs with Cal-CSIC', 'Prepare for Post-Quantum Cryptography', 'Accelerate Vulnerability and Patch Management'] },
    };
    st({
      text: '[[calsecure]], the state\'s cybersecurity plan of July 2026, is organized into People, Process and Technology, and its capability map "aligns to the six functions of the NIST Cybersecurity Framework (CSF) 2.0"[^calsecure2].',
      title: 'Cal-Secure 2.0: goal and initiatives of one component',
      state: { pc: 'tech' },
      controls: [{ k: 'pc', type: 'choice', label: 'Component', options: [['people', 'People'], ['process', 'Process'], ['tech', 'Technology']] }],
      draw: (f, s) => Doc(`${CS2[s.pc].n}: ${CS2[s.pc].p} priorities, ${CS2[s.pc].i.length} initiatives`, [{ s: 'Goal: ' + CS2[s.pc].g, b: true }, '', ...CS2[s.pc].i.map((x, i) => `${i + 1}. ${x}`)], { width: 440 }),
      cap: (s) => `The ${CS2[s.pc].n} component lists ${CS2[s.pc].p} priorities and ${CS2[s.pc].i.length} initiatives[^calsecure2].`,
      art: {
        title: 'Count what the plan lists (Python)',
        lang: 'py',
        body: "priorities = {'People': 3, 'Process': 4,\n              'Technology': 3}\ninitiatives = {'People': 5, 'Process': 6,\n               'Technology': 7}\nprint(sum(priorities.values()))  # 10\nprint(sum(initiatives.values()))  # 18",
      },
      note: 'The plan\'s overview speaks of "ten key priorities and fifteen forward-looking initiatives", but its three component pages list 10 priorities and 18 initiatives. Its toolkit adds Organizational Profiles "rooted in NIST CSF 2.0 concepts" and a Maturity Matrix[^calsecure2].',
    });
    q({
      q: 'An analyst at a state department needs to know how long the department must keep its SIEM logs. Which document gives the number?',
      choices: ['SAM 5335.2, which sets the policy on auditable events', 'SIMM 5335-B, the standard that turns the policy into requirements: 6 months', 'NIST SP 800-53 AU-11, which sets one period for every organization'],
      a: 1,
      why: 'SAM 5335.2 says events must be kept to "support after-the-fact investigations" but does not set a period[^sam53352]; SIMM 5335-B, AU-04, says "Logs must have 6 months of retention"[^simm5335b].',
      hints: ['The SAM section states the duty but does not set a period.', '', 'AU-11 says to retain records for an organization-defined time period; California sets its values in SIMM documents[^sp80053][^sam53005].'],
    });

    // ================================================================ 8 (detail)
    ch('One finding in every framework', { detail: true });
    const FIND = {
      mfa: { l: 'VPN takes a password alone', rows: [['NIST CSF 2.0', 'PR.AA-03 Users, services, and hardware are authenticated'], ['CIS Controls v8.1', '6.4 Require MFA for Remote Network Access (IG1)'], ['NIST SP 800-53', 'AC-17 Remote Access; IA-2(2) Multi-factor Authentication to Non-privileged Accounts'], ['SAM and SIMM', 'SAM 5360 item 2 and 5360.1 Remote Access; SIMM 5360-C Multi-Factor Authentication'], ['ATT&CK v20', 'T1133 External Remote Services with T1078 Valid Accounts']],
        poam: 'Finding:    The VPN accepts a password alone\nOutcome:    PR.AA-03\nControls:   CIS 6.4; SP 800-53 AC-17, IA-2(2)\nPolicy:     SAM 5360; SIMM 5360-C\nAttack:     T1133, T1078\nMilestone:  MFA on every VPN account by 2027-03-31 (example)' },
      logs: { l: 'Sign-in logs kept 30 days', rows: [['NIST CSF 2.0', 'PR.PS-04 Log records are generated and made available for continuous monitoring'], ['CIS Controls v8.1', '8.10 Retain Audit Logs, at least 90 days (IG2)'], ['NIST SP 800-53', 'AU-11 Audit Record Retention; AU-04 Audit Log Storage Capacity'], ['SAM and SIMM', 'SAM 5335.2 Auditable Events; SIMM 5335-B AU-04: 6 months'], ['ATT&CK v20', 'No technique: the gap hides every technique older than 30 days']],
        poam: 'Finding:    Sign-in logs are kept for 30 days\nOutcome:    PR.PS-04\nControls:   CIS 8.10; SP 800-53 AU-11, AU-04\nPolicy:     SAM 5335.2; SIMM 5335-B (6 months)\nAttack:     none; limits every investigation\nMilestone:  Sign-in logs exported to the SIEM and kept 6 months by 2027-02-28 (example)' },
      backup: { l: 'Backups reachable as domain admin', rows: [['NIST CSF 2.0', 'PR.DS-11 Backups of data are created, protected, maintained, and tested'], ['CIS Controls v8.1', '11.4 Establish and Maintain an Isolated Instance of Recovery Data (IG1)'], ['NIST SP 800-53', 'CP-9 System Backup'], ['SAM and SIMM', 'SAM 5325.6 Information System Backups'], ['ATT&CK v20', 'T1490 Inhibit System Recovery, then T1486 Data Encrypted for Impact']],
        poam: 'Finding:    Backups can be deleted with a domain administrator account\nOutcome:    PR.DS-11\nControls:   CIS 11.4; SP 800-53 CP-9\nPolicy:     SAM 5325.6\nAttack:     T1490, T1486\nMilestone:  Isolated backup copy, with a tested restore, by 2027-04-30 (example)' },
      patch: { l: 'VPN appliance 2 months unpatched', rows: [['NIST CSF 2.0', 'ID.RA-01 Vulnerabilities in assets are identified, validated, and recorded; PR.PS-02 Software is maintained, replaced, and removed commensurate with risk'], ['CIS Controls v8.1', '7.7 Remediate Detected Vulnerabilities, monthly or faster (IG2)'], ['NIST SP 800-53', 'RA-5 Vulnerability Monitoring and Scanning; SI-2 Flaw Remediation'], ['SAM and SIMM', 'SAM 5345; SIMM 5345-A Vulnerability Management Standard'], ['ATT&CK v20', 'T1190 Exploit Public-Facing Application']],
        poam: 'Finding:    The internet-facing VPN appliance is two months behind on patches\nOutcome:    ID.RA-01, PR.PS-02\nControls:   CIS 7.7; SP 800-53 RA-5, SI-2\nPolicy:     SAM 5345; SIMM 5345-A\nAttack:     T1190\nMilestone:  Patched, with a written patch window for edge devices, by 2027-01-15 (example)' },
    };
    st({
      text: 'One audit finding can be written in each framework\'s terms, so an analyst can brief a CISO in CSF outcomes, an auditor in SAM and SIMM sections and a security operations center in ATT&CK techniques about the same fact (this lesson\'s mapping, not an official crosswalk).',
      title: 'One finding, five frameworks',
      state: { fd: 'mfa' },
      controls: [{ k: 'fd', type: 'choice', label: 'Finding', options: Object.entries(FIND).map(([k, v]) => [k, v.l]) }],
      draw: (f, s) => Table([['Framework', 'Entry'], ...FIND[s.fd].rows.map((r) => [{ s: r[0], b: true }, r[1]])], { colW: [120, 340] }),
      cap: 'Entries come from CSF 2.0, the CIS Controls Navigator, the SP 800-53 catalog, the SAM table of contents and ATT&CK v20[^csf2][^cisnav][^sp80053][^samtoc][^stixdata].',
      art: { title: 'The finding as a plan-of-action entry (example)', lang: 'text', body: (s) => FIND[s.fd].poam },
      note: 'NIST, CIS and MITRE each publish official mappings between some of these frameworks; check them before citing a mapping in an audit.',
    });

    const VER = [
      { t: '2011', s: 'Lockheed Martin kill chain paper', sub: 'Hutchins, Cloppert and Amin' },
      { t: '2013-03', s: 'Pyramid of Pain', sub: 'Bianco; hash values added in January 2014' },
      { t: '2013-07', s: 'Diamond Model of Intrusion Analysis', sub: 'Caltagirone, Pendergast and Betz' },
      { t: '2019-12', s: 'SAM 5300.5 revised', sub: 'NIST SP 800-53 as minimum controls' },
      { t: '2024-02-26', s: 'NIST CSF 2.0', sub: 'Adds the Govern function' },
      { t: '2025-08', s: 'SIMM 5335-B', sub: 'Logging tied to CSF 2.0 and ATT&CK (14 tactics)' },
      { t: '2026-04-28', s: 'ATT&CK v19', sub: 'Defense Evasion split into Stealth and Defense Impairment' },
      { t: '2026-07', s: 'Cal-Secure 2.0', sub: 'Capability map on the six CSF functions' },
      { t: '2026-10-13', s: 'ATT&CK v20.0', sub: '15 tactics, 227 techniques, 703 detection strategies' },
    ];
    st({
      text: 'Frameworks are versioned documents, so a mapping is only as current as the version it used: SIMM 5335-B (August 2025) lists 14 ATT&CK tactics because it predates the April 2026 split, and ATT&CK publishes a new version every April and October[^simm5335b][^attackv19][^attackv20].',
      title: 'Versions to check before citing a framework',
      draw: (f) => Timeline(VER, { upto: [2, 4, 6, 8][f], on: [2, 4, 6, 8][f], width: 450, tw: 86 }),
      frames: [
        { cap: 'The three analysis models date from 2011 to 2013; the pyramid gained its hash-value level in January 2014[^lmkc][^pyramid][^diamond].', ms: 3400 },
        { cap: 'California made NIST SP 800-53 the minimum controls in SAM 5300.5 (revised December 2019); CSF 2.0 followed in February 2024 and added the Govern function[^sam53005][^csf2].', ms: 3400 },
        { cap: 'SIMM 5335-B (August 2025) named 14 tactics; ATT&CK v19 (April 2026) made 15[^simm5335b][^attackv19].', ms: 3400 },
        { cap: 'Cal-Secure 2.0 (July 2026) and ATT&CK v20 (October 2026) are the newest here, and ATT&CK\'s data release 20.1 (November 5, 2026) already added 3 detection strategies; check for later versions before you cite them[^calsecure2][^attackv20][^stixdata].', ms: 3400 },
      ],
    });
    q({
      q: 'A deputy director asks: "Our new SIEM claims 80% ATT&CK coverage. Are we covered against attacks like the 2026 passkey-lure campaign?" How do you answer?',
      a: 'Not yet known. A coverage figure counts techniques for which the SIEM has some rule; it does not show whether the logs those rules need are collected or kept long enough. For the passkey-lure campaign, ask whether Entra sign-in logs and Microsoft 365 audit logs reach the SIEM and are kept 6 months (SIMM 5335-B, for state entities), and whether a rule fires on a new MFA method after a risky sign-in. Then test it: simulate the steps and see what fires. Expect gaps that a SIEM cannot close, such as the 3 techniques that happen before the attacker reaches the tenant. Report the result as CSF gaps (DE.CM, DE.AE) with a plan of action, not as one percentage.',
      why: 'The ATT&CK analytics for the campaign need specific Microsoft logs, and even all of them together reach 8 of Microsoft\'s 12 techniques[^stixdata][^ms0909].',
    });
  },
});
// NIST CSF 2.0 Core (CSWP 29, Appendix A): functions, categories and subcategories, verbatim
const CSF_F = [["GV", "Govern", "The organization's cybersecurity risk management strategy, expectations, and policy are established, communicated, and monitored"], ["ID", "Identify", "The organization's current cybersecurity risks are understood"], ["PR", "Protect", "Safeguards to manage the organization's cybersecurity risks are used"], ["DE", "Detect", "Possible cybersecurity attacks and compromises are found and analyzed"], ["RS", "Respond", "Actions regarding a detected cybersecurity incident are taken"], ["RC", "Recover", "Assets and operations affected by a cybersecurity incident are restored"]];
const CSF_C = [["GV.OC", "Organizational Context", "The circumstances — mission, stakeholder expectations, dependencies, and legal, regulatory, and contractual requirements — surrounding the organization's cybersecurity risk management decisions are understood"], ["GV.RM", "Risk Management Strategy", "The organization's priorities, constraints, risk tolerance and appetite statements, and assumptions are established, communicated, and used to support operational risk decisions"], ["GV.RR", "Roles, Responsibilities, and Authorities", "Cybersecurity roles, responsibilities, and authorities to foster accountability, performance assessment, and continuous improvement are established and communicated"], ["GV.PO", "Policy", "Organizational cybersecurity policy is established, communicated, and enforced"], ["GV.OV", "Oversight", "Results of organization-wide cybersecurity risk management activities and performance are used to inform, improve, and adjust the risk management strategy"], ["GV.SC", "Cybersecurity Supply Chain Risk Management", "Cyber supply chain risk management processes are identified, established, managed, monitored, and improved by organizational stakeholders"], ["ID.AM", "Asset Management", "Assets (e.g., data, hardware, software, systems, facilities, services, people) that enable the organization to achieve business purposes are identified and managed consistent with their relative importance to organizational objectives and the organization's risk strategy"], ["ID.RA", "Risk Assessment", "The cybersecurity risk to the organization, assets, and individuals is understood by the organization"], ["ID.IM", "Improvement", "Improvements to organizational cybersecurity risk management processes, procedures and activities are identified across all CSF Functions"], ["PR.AA", "Identity Management, Authentication, and Access Control", "Access to physical and logical assets is limited to authorized users, services, and hardware and managed commensurate with the assessed risk of unauthorized access"], ["PR.AT", "Awareness and Training", "The organization's personnel are provided with cybersecurity awareness and training so that they can perform their cybersecurity-related tasks"], ["PR.DS", "Data Security", "Data are managed consistent with the organization's risk strategy to protect the confidentiality, integrity, and availability of information"], ["PR.PS", "Platform Security", "The hardware, software (e.g., firmware, operating systems, applications), and services of physical and virtual platforms are managed consistent with the organization's risk strategy to protect their confidentiality, integrity, and availability"], ["PR.IR", "Technology Infrastructure Resilience", "Security architectures are managed with the organization's risk strategy to protect asset confidentiality, integrity, and availability, and organizational resilience"], ["DE.CM", "Continuous Monitoring", "Assets are monitored to find anomalies, indicators of compromise, and other potentially adverse events"], ["DE.AE", "Adverse Event Analysis", "Anomalies, indicators of compromise, and other potentially adverse events are analyzed to characterize the events and detect cybersecurity incidents"], ["RS.MA", "Incident Management", "Responses to detected cybersecurity incidents are managed"], ["RS.AN", "Incident Analysis", "Investigations are conducted to ensure effective response and support forensics and recovery activities"], ["RS.CO", "Incident Response Reporting and Communication", "Response activities are coordinated with internal and external stakeholders as required by laws, regulations, or policies"], ["RS.MI", "Incident Mitigation", "Activities are performed to prevent expansion of an event and mitigate its effects"], ["RC.RP", "Incident Recovery Plan Execution", "Restoration activities are performed to ensure operational availability of systems and services affected by cybersecurity incidents"], ["RC.CO", "Incident Recovery Communication", "Restoration activities are coordinated with internal and external parties"]];
const CSF_S = [["GV.OC-01", "The organizational mission is understood and informs cybersecurity risk management"], ["GV.OC-02", "Internal and external stakeholders are understood, and their needs and expectations regarding cybersecurity risk management are understood and considered"], ["GV.OC-03", "Legal, regulatory, and contractual requirements regarding cybersecurity — including privacy and civil liberties obligations — are understood and managed"], ["GV.OC-04", "Critical objectives, capabilities, and services that external stakeholders depend on or expect from the organization are understood and communicated"], ["GV.OC-05", "Outcomes, capabilities, and services that the organization depends on are understood and communicated"], ["GV.RM-01", "Risk management objectives are established and agreed to by organizational stakeholders"], ["GV.RM-02", "Risk appetite and risk tolerance statements are established, communicated, and maintained"], ["GV.RM-03", "Cybersecurity risk management activities and outcomes are included in enterprise risk management processes"], ["GV.RM-04", "Strategic direction that describes appropriate risk response options is established and communicated"], ["GV.RM-05", "Lines of communication across the organization are established for cybersecurity risks, including risks from suppliers and other third parties"], ["GV.RM-06", "A standardized method for calculating, documenting, categorizing, and prioritizing cybersecurity risks is established and communicated"], ["GV.RM-07", "Strategic opportunities (i.e., positive risks) are characterized and are included in organizational cybersecurity risk discussions"], ["GV.RR-01", "Organizational leadership is responsible and accountable for cybersecurity risk and fosters a culture that is risk-aware, ethical, and continually improving"], ["GV.RR-02", "Roles, responsibilities, and authorities related to cybersecurity risk management are established, communicated, understood, and enforced"], ["GV.RR-03", "Adequate resources are allocated commensurate with the cybersecurity risk strategy, roles, responsibilities, and policies"], ["GV.RR-04", "Cybersecurity is included in human resources practices"], ["GV.PO-01", "Policy for managing cybersecurity risks is established based on organizational context, cybersecurity strategy, and priorities and is communicated and enforced"], ["GV.PO-02", "Policy for managing cybersecurity risks is reviewed, updated, communicated, and enforced to reflect changes in requirements, threats, technology, and organizational mission"], ["GV.OV-01", "Cybersecurity risk management strategy outcomes are reviewed to inform and adjust strategy and direction"], ["GV.OV-02", "The cybersecurity risk management strategy is reviewed and adjusted to ensure coverage of organizational requirements and risks"], ["GV.OV-03", "Organizational cybersecurity risk management performance is evaluated and reviewed for adjustments needed"], ["GV.SC-01", "A cybersecurity supply chain risk management program, strategy, objectives, policies, and processes are established and agreed to by organizational stakeholders"], ["GV.SC-02", "Cybersecurity roles and responsibilities for suppliers, customers, and partners are established, communicated, and coordinated internally and externally"], ["GV.SC-03", "Cybersecurity supply chain risk management is integrated into cybersecurity and enterprise risk management, risk assessment, and improvement processes"], ["GV.SC-04", "Suppliers are known and prioritized by criticality"], ["GV.SC-05", "Requirements to address cybersecurity risks in supply chains are established, prioritized, and integrated into contracts and other types of agreements with suppliers and other relevant third parties"], ["GV.SC-06", "Planning and due diligence are performed to reduce risks before entering into formal supplier or other third-party relationships"], ["GV.SC-07", "The risks posed by a supplier, their products and services, and other third parties are understood, recorded, prioritized, assessed, responded to, and monitored over the course of the relationship"], ["GV.SC-08", "Relevant suppliers and other third parties are included in incident planning, response, and recovery activities"], ["GV.SC-09", "Supply chain security practices are integrated into cybersecurity and enterprise risk management programs, and their performance is monitored throughout the technology product and service life cycle"], ["GV.SC-10", "Cybersecurity supply chain risk management plans include provisions for activities that occur after the conclusion of a partnership or service agreement"], ["ID.AM-01", "Inventories of hardware managed by the organization are maintained"], ["ID.AM-02", "Inventories of software, services, and systems managed by the organization are maintained"], ["ID.AM-03", "Representations of the organization's authorized network communication and internal and external network data flows are maintained"], ["ID.AM-04", "Inventories of services provided by suppliers are maintained"], ["ID.AM-05", "Assets are prioritized based on classification, criticality, resources, and impact on the mission"], ["ID.AM-07", "Inventories of data and corresponding metadata for designated data types are maintained"], ["ID.AM-08", "Systems, hardware, software, services, and data are managed throughout their life cycles"], ["ID.RA-01", "Vulnerabilities in assets are identified, validated, and recorded"], ["ID.RA-02", "Cyber threat intelligence is received from information sharing forums and sources"], ["ID.RA-03", "Internal and external threats to the organization are identified and recorded"], ["ID.RA-04", "Potential impacts and likelihoods of threats exploiting vulnerabilities are identified and recorded"], ["ID.RA-05", "Threats, vulnerabilities, likelihoods, and impacts are used to understand inherent risk and inform risk response prioritization"], ["ID.RA-06", "Risk responses are chosen, prioritized, planned, tracked, and communicated"], ["ID.RA-07", "Changes and exceptions are managed, assessed for risk impact, recorded, and tracked"], ["ID.RA-08", "Processes for receiving, analyzing, and responding to vulnerability disclosures are established"], ["ID.RA-09", "The authenticity and integrity of hardware and software are assessed prior to acquisition and use"], ["ID.RA-10", "Critical suppliers are assessed prior to acquisition"], ["ID.IM-01", "Improvements are identified from evaluations"], ["ID.IM-02", "Improvements are identified from security tests and exercises, including those done in coordination with suppliers and relevant third parties"], ["ID.IM-03", "Improvements are identified from execution of operational processes, procedures, and activities"], ["ID.IM-04", "Incident response plans and other cybersecurity plans that affect operations are established, communicated, maintained, and improved"], ["PR.AA-01", "Identities and credentials for authorized users, services, and hardware are managed by the organization"], ["PR.AA-02", "Identities are proofed and bound to credentials based on the context of interactions"], ["PR.AA-03", "Users, services, and hardware are authenticated"], ["PR.AA-04", "Identity assertions are protected, conveyed, and verified"], ["PR.AA-05", "Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties"], ["PR.AA-06", "Physical access to assets is managed, monitored, and enforced commensurate with risk"], ["PR.AT-01", "Personnel are provided with awareness and training so that they possess the knowledge and skills to perform general tasks with cybersecurity risks in mind"], ["PR.AT-02", "Individuals in specialized roles are provided with awareness and training so that they possess the knowledge and skills to perform relevant tasks with cybersecurity risks in mind"], ["PR.DS-01", "The confidentiality, integrity, and availability of data-at-rest are protected"], ["PR.DS-02", "The confidentiality, integrity, and availability of data-in-transit are protected"], ["PR.DS-10", "The confidentiality, integrity, and availability of data-in-use are protected"], ["PR.DS-11", "Backups of data are created, protected, maintained, and tested"], ["PR.PS-01", "Configuration management practices are established and applied"], ["PR.PS-02", "Software is maintained, replaced, and removed commensurate with risk"], ["PR.PS-03", "Hardware is maintained, replaced, and removed commensurate with risk"], ["PR.PS-04", "Log records are generated and made available for continuous monitoring"], ["PR.PS-05", "Installation and execution of unauthorized software are prevented"], ["PR.PS-06", "Secure software development practices are integrated, and their performance is monitored throughout the software development life cycle"], ["PR.IR-01", "Networks and environments are protected from unauthorized logical access and usage"], ["PR.IR-02", "The organization's technology assets are protected from environmental threats"], ["PR.IR-03", "Mechanisms are implemented to achieve resilience requirements in normal and adverse situations"], ["PR.IR-04", "Adequate resource capacity to ensure availability is maintained"], ["DE.CM-01", "Networks and network services are monitored to find potentially adverse events"], ["DE.CM-02", "The physical environment is monitored to find potentially adverse events"], ["DE.CM-03", "Personnel activity and technology usage are monitored to find potentially adverse events"], ["DE.CM-06", "External service provider activities and services are monitored to find potentially adverse events"], ["DE.CM-09", "Computing hardware and software, runtime environments, and their data are monitored to find potentially adverse events"], ["DE.AE-02", "Potentially adverse events are analyzed to better understand associated activities"], ["DE.AE-03", "Information is correlated from multiple sources"], ["DE.AE-04", "The estimated impact and scope of adverse events are understood"], ["DE.AE-06", "Information on adverse events is provided to authorized staff and tools"], ["DE.AE-07", "Cyber threat intelligence and other contextual information are integrated into the analysis"], ["DE.AE-08", "Incidents are declared when adverse events meet the defined incident criteria"], ["RS.MA-01", "The incident response plan is executed in coordination with relevant third parties once an incident is declared"], ["RS.MA-02", "Incident reports are triaged and validated"], ["RS.MA-03", "Incidents are categorized and prioritized"], ["RS.MA-04", "Incidents are escalated or elevated as needed"], ["RS.MA-05", "The criteria for initiating incident recovery are applied"], ["RS.AN-03", "Analysis is performed to establish what has taken place during an incident and the root cause of the incident"], ["RS.AN-06", "Actions performed during an investigation are recorded, and the records' integrity and provenance are preserved"], ["RS.AN-07", "Incident data and metadata are collected, and their integrity and provenance are preserved"], ["RS.AN-08", "An incident's magnitude is estimated and validated"], ["RS.CO-02", "Internal and external stakeholders are notified of incidents"], ["RS.CO-03", "Information is shared with designated internal and external stakeholders"], ["RS.MI-01", "Incidents are contained"], ["RS.MI-02", "Incidents are eradicated"], ["RC.RP-01", "The recovery portion of the incident response plan is executed once initiated from the incident response process"], ["RC.RP-02", "Recovery actions are selected, scoped, prioritized, and performed"], ["RC.RP-03", "The integrity of backups and other restoration assets is verified before using them for restoration"], ["RC.RP-04", "Critical mission functions and cybersecurity risk management are considered to establish post-incident operational norms"], ["RC.RP-05", "The integrity of restored assets is verified, systems and services are restored, and normal operating status is confirmed"], ["RC.RP-06", "The end of incident recovery is declared based on criteria, and incident-related documentation is completed"], ["RC.CO-03", "Recovery activities and progress in restoring operational capabilities are communicated to designated internal and external stakeholders"], ["RC.CO-04", "Public updates on incident recovery are shared using approved methods and messaging"]];
// CIS Controls v8.1 (CIS Controls Navigator): [control, safeguard, title, first Implementation Group]
const CIS_C = ["Inventory and Control of Enterprise Assets", "Inventory and Control of Software Assets", "Data Protection", "Secure Configuration of Enterprise Assets and Software", "Account Management", "Access Control Management", "Continuous Vulnerability Management", "Audit Log Management", "Email and Web Browser Protections", "Malware Defenses", "Data Recovery", "Network Infrastructure Management", "Network Monitoring and Defense", "Security Awareness and Skills Training", "Service Provider Management", "Application Software Security", "Incident Response Management", "Penetration Testing"];
const CIS_S = [[1, 1, "Establish and Maintain Detailed Enterprise Asset Inventory", 1], [1, 2, "Address Unauthorized Assets", 1], [1, 3, "Utilize an Active Discovery Tool", 2], [1, 4, "Use Dynamic Host Configuration Protocol (DHCP) Logging to Update Enterprise Asset Inventory", 2], [1, 5, "Use a Passive Asset Discovery Tool", 3], [2, 1, "Establish and Maintain a Software Inventory", 1], [2, 2, "Ensure Authorized Software is Currently Supported", 1], [2, 3, "Address Unauthorized Software", 1], [2, 4, "Utilize Automated Software Inventory Tools", 2], [2, 5, "Allowlist Authorized Software", 2], [2, 6, "Allowlist Authorized Libraries", 2], [2, 7, "Allowlist Authorized Scripts", 3], [3, 1, "Establish and Maintain a Data Management Process", 1], [3, 2, "Establish and Maintain a Data Inventory", 1], [3, 3, "Configure Data Access Control Lists", 1], [3, 4, "Enforce Data Retention", 1], [3, 5, "Securely Dispose of Data", 1], [3, 6, "Encrypt Data on End-User Devices", 1], [3, 7, "Establish and Maintain a Data Classification Scheme", 2], [3, 8, "Document Data Flows", 2], [3, 9, "Encrypt Data on Removable Media", 2], [3, 10, "Encrypt Sensitive Data in Transit", 2], [3, 11, "Encrypt Sensitive Data at Rest", 2], [3, 12, "Segment Data Processing and Storage Based on Sensitivity", 2], [3, 13, "Deploy a Data Loss Prevention Solution", 3], [3, 14, "Log Sensitive Data Access", 3], [4, 1, "Establish and Maintain a Secure Configuration Process", 1], [4, 2, "Establish and Maintain a Secure Configuration Process for Network Infrastructure", 1], [4, 3, "Configure Automatic Session Locking on Enterprise Assets", 1], [4, 4, "Implement and Manage a Firewall on Servers", 1], [4, 5, "Implement and Manage a Firewall on End-User Devices", 1], [4, 6, "Securely Manage Enterprise Assets and Software", 1], [4, 7, "Manage Default Accounts on Enterprise Assets and Software", 1], [4, 8, "Uninstall or Disable Unnecessary Services on Enterprise Assets and Software", 2], [4, 9, "Configure Trusted DNS Servers on Enterprise Assets", 2], [4, 10, "Enforce Automatic Device Lockout on Portable End-User Devices", 2], [4, 11, "Enforce Remote Wipe Capability on Portable End-User Devices", 2], [4, 12, "Separate Enterprise Workspaces on Mobile End-User Devices", 3], [5, 1, "Establish and Maintain an Inventory of Accounts", 1], [5, 2, "Use Unique Passwords", 1], [5, 3, "Disable Dormant Accounts", 1], [5, 4, "Restrict Administrator Privileges to Dedicated Administrator Accounts", 1], [5, 5, "Establish and Maintain an Inventory of Service Accounts", 2], [5, 6, "Centralize Account Management", 2], [6, 1, "Establish an Access Granting Process", 1], [6, 2, "Establish an Access Revoking Process", 1], [6, 3, "Require MFA for Externally-Exposed Applications", 1], [6, 4, "Require MFA for Remote Network Access", 1], [6, 5, "Require MFA for Administrative Access", 1], [6, 6, "Establish and Maintain an Inventory of Authentication and Authorization Systems", 2], [6, 7, "Centralize Access Control", 2], [6, 8, "Define and Maintain Role-Based Access Control", 3], [7, 1, "Establish and Maintain a Vulnerability Management Process", 1], [7, 2, "Establish and Maintain a Remediation Process", 1], [7, 3, "Perform Automated Operating System Patch Management", 1], [7, 4, "Perform Automated Application Patch Management", 1], [7, 5, "Perform Automated Vulnerability Scans of Internal Enterprise Assets", 2], [7, 6, "Perform Automated Vulnerability Scans of Externally-Exposed Enterprise Assets", 2], [7, 7, "Remediate Detected Vulnerabilities", 2], [8, 1, "Establish and Maintain an Audit Log Management Process", 1], [8, 2, "Collect Audit Logs", 1], [8, 3, "Ensure Adequate Audit Log Storage", 1], [8, 4, "Standardize Time Synchronization", 2], [8, 5, "Collect Detailed Audit Logs", 2], [8, 6, "Collect DNS Query Audit Logs", 2], [8, 7, "Collect URL Request Audit Logs", 2], [8, 8, "Collect Command-Line Audit Logs", 2], [8, 9, "Centralize Audit Logs", 2], [8, 10, "Retain Audit Logs", 2], [8, 11, "Conduct Audit Log Reviews", 2], [8, 12, "Collect Service Provider Logs", 3], [9, 1, "Ensure Use of Only Fully Supported Browsers and Email Clients", 1], [9, 2, "Use DNS Filtering Services", 1], [9, 3, "Maintain and Enforce Network-Based URL Filters", 2], [9, 4, "Restrict Unnecessary or Unauthorized Browser and Email Client Extensions", 2], [9, 5, "Implement DMARC", 2], [9, 6, "Block Unnecessary File Types", 2], [9, 7, "Deploy and Maintain Email Server Anti-Malware Protections", 3], [10, 1, "Deploy and Maintain Anti-Malware Software", 1], [10, 2, "Configure Automatic Anti-Malware Signature Updates", 1], [10, 3, "Disable Autorun and Autoplay for Removable Media", 1], [10, 4, "Configure Automatic Anti-Malware Scanning of Removable Media", 2], [10, 5, "Enable Anti-Exploitation Features", 2], [10, 6, "Centrally Manage Anti-Malware Software", 2], [10, 7, "Use Behavior-Based Anti-Malware Software", 2], [11, 1, "Establish and Maintain a Data Recovery Process", 1], [11, 2, "Perform Automated Backups", 1], [11, 3, "Protect Recovery Data", 1], [11, 4, "Establish and Maintain an Isolated Instance of Recovery Data", 1], [11, 5, "Test Data Recovery", 2], [12, 1, "Ensure Network Infrastructure is Up-to-Date", 1], [12, 2, "Establish and Maintain a Secure Network Architecture", 2], [12, 3, "Securely Manage Network Infrastructure", 2], [12, 4, "Establish and Maintain Architecture Diagram(s)", 2], [12, 5, "Centralize Network Authentication, Authorization, and Auditing (AAA)", 2], [12, 6, "Use of Secure Network Management and Communication Protocols", 2], [12, 7, "Ensure Remote Devices Utilize a VPN and are Connecting to an Enterprise's AAA Infrastructure", 2], [12, 8, "Establish and Maintain Dedicated Computing Resources for All Administrative Work", 3], [13, 1, "Centralize Security Event Alerting", 2], [13, 2, "Deploy a Host-Based Intrusion Detection Solution", 2], [13, 3, "Deploy a Network Intrusion Detection Solution", 2], [13, 4, "Perform Traffic Filtering Between Network Segments", 2], [13, 5, "Manage Access Control for Remote Assets", 2], [13, 6, "Collect Network Traffic Flow Logs", 2], [13, 7, "Deploy a Host-Based Intrusion Prevention Solution", 3], [13, 8, "Deploy a Network Intrusion Prevention Solution", 3], [13, 9, "Deploy Port-Level Access Control", 3], [13, 10, "Perform Application Layer Filtering", 3], [13, 11, "Tune Security Event Alerting Thresholds", 3], [14, 1, "Establish and Maintain a Security Awareness Program", 1], [14, 2, "Train Workforce Members to Recognize Social Engineering Attacks", 1], [14, 3, "Train Workforce Members on Authentication Best Practices", 1], [14, 4, "Train Workforce on Data Handling Best Practices", 1], [14, 5, "Train Workforce Members on Causes of Unintentional Data Exposure", 1], [14, 6, "Train Workforce Members on Recognizing and Reporting Security Incidents", 1], [14, 7, "Train Workforce on How to Identify and Report if Their Enterprise Assets are Missing Security Updates", 1], [14, 8, "Train Workforce on the Dangers of Connecting to and Transmitting Enterprise Data Over Insecure Networks", 1], [14, 9, "Conduct Role-Specific Security Awareness and Skills Training", 2], [15, 1, "Establish and Maintain an Inventory of Service Providers", 1], [15, 2, "Establish and Maintain a Service Provider Management Policy", 2], [15, 3, "Classify Service Providers", 2], [15, 4, "Ensure Service Provider Contracts Include Security Requirements", 2], [15, 5, "Assess Service Providers", 3], [15, 6, "Monitor Service Providers", 3], [15, 7, "Securely Decommission Service Providers", 3], [16, 1, "Establish and Maintain a Secure Application Development Process", 2], [16, 2, "Establish and Maintain a Process to Accept and Address Software Vulnerabilities", 2], [16, 3, "Perform Root Cause Analysis on Security Vulnerabilities", 2], [16, 4, "Establish and Manage an Inventory of Third-Party Software Components", 2], [16, 5, "Use Up-to-Date and Trusted Third-Party Software Components", 2], [16, 6, "Establish and Maintain a Severity Rating System and Process for Application Vulnerabilities", 2], [16, 7, "Use Standard Hardening Configuration Templates for Application Infrastructure", 2], [16, 8, "Separate Production and Non-Production Systems", 2], [16, 9, "Train Developers in Application Security Concepts and Secure Coding", 2], [16, 10, "Apply Secure Design Principles in Application Architectures", 2], [16, 11, "Leverage Vetted Modules or Services for Application Security Components", 2], [16, 12, "Implement Code-Level Security Checks", 3], [16, 13, "Conduct Application Penetration Testing", 3], [16, 14, "Conduct Threat Modeling", 3], [17, 1, "Designate Personnel to Manage Incident Handling", 1], [17, 2, "Establish and Maintain Contact Information for Reporting Security Incidents", 1], [17, 3, "Establish and Maintain an Enterprise Process for Reporting Incidents", 1], [17, 4, "Establish and Maintain an Incident Response Process", 2], [17, 5, "Assign Key Roles and Responsibilities", 2], [17, 6, "Define Mechanisms for Communicating During Incident Response", 2], [17, 7, "Conduct Routine Incident Response Exercises", 2], [17, 8, "Conduct Post-Incident Reviews", 2], [17, 9, "Establish and Maintain Security Incident Thresholds", 3], [18, 1, "Establish and Maintain a Penetration Testing Program", 2], [18, 2, "Perform Periodic External Penetration Tests", 2], [18, 3, "Remediate Penetration Test Findings", 2], [18, 4, "Validate Security Measures", 3], [18, 5, "Perform Periodic Internal Penetration Tests", 3]];
