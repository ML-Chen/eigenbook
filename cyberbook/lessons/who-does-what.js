// Who does what in a California cyber incident: reporting duties, clocks and the organizations that respond.
LESSON({
  id: 'who-does-what',
  track: 'start',
  title: 'Who does what in a California cyber incident',
  minutes: 30,
  card: 'Pick a victim and an incident and see who must be told, by when, through which channel, and which rule says so.',
  summary: 'The reporting rules, clocks and responders for a cyber incident at a California state agency, county, school district, utility, company or AI developer, as of December 2026.',
  keyPoints: [
    'A California state entity must report an [[incident]] in [[calcsirs]] immediately, update it every 48 hours, and get approval before reimaging affected machines[^simm].',
    'One Cal-CSIRS report reaches three offices at once: the [[ois]] at [[cdt]], [[calcsic]] and the [[cciu]][^simm].',
    'A state entity hit by [[ransomware]] may not pay for recovery keys until it has formally consulted Cal-CSIC and the [[fbi]][^simm].',
    'Counties, cities, schools, utilities and companies do not have a duty to report every incident to the state; their duties come from separate laws, mainly breach notices when [[pi]] is taken[^civ29][^civ82][^ed35266].',
    'State law makes Cal-CSIC, led by [[caloes]], the hub of California\'s cyber response; CDT, the [[chp]] and the Military Department are its core partners, and the law names a dozen more members[^gc8586][^csicrpt].',
    'Federal help is thinner in 2026: [[cisa]] lost a third of its staff, [[msisac]] lost federal funding, the [[slcgp]] lapsed, and [[circia]] reporting is not yet in force[^fnn][^cisamsisac][^fdd][^meritalk].',
  ],
  defs: {
    calcsirs: ['Cal-CSIRS', 'reporting system', 'The online system that California state entities must use to report information security incidents. Submitting one report notifies CDT\'s Office of Information Security, Cal-CSIC and the CHP Computer Crimes Investigation Unit at once.'],
    simm: ['SIMM 5340-A', 'state policy', 'The section of the Statewide Information Management Manual on incident response and reporting, issued by CDT\'s Office of Information Security (version 6, February 2026). It tells state entities what counts as a reportable incident and how, when and where to report it.'],
    ois: ['Office of Information Security', 'California state office', 'The office within CDT that sets security policy for state entities, receives their incident reports and approves the closure of each incident. It must also approve any breach notice a state entity sends to the public.'],
    cciu: ['CHP Computer Crimes Investigation Unit', 'police unit', 'The California Highway Patrol unit that investigates computer crimes against state agencies. CHP has primary investigative authority under Penal Code 502(c) when a state agency is the victim.'],
    chp: ['CHP', 'California state agency', 'The California Highway Patrol. Besides patrolling highways it protects state property and employees, investigates computer crimes against state agencies through its CCIU and helps staff Cal-CSIC.'],
    entac: ['ENTAC', 'CHP watch center', 'The CHP Emergency Notification and Tactical Alert Center, staffed 24 hours a day at (916) 843-4199. A state entity calls it when Cal-CSIRS is down after hours and it needs police help; ENTAC passes the report to the CCIU.'],
    cgen: ['CGEN', 'state network', 'The California Government Enterprise Network, which CDT runs for state entities. CDT gives first-line incident response to entities on CGEN.'],
    cirt: ['Cyber Incident Response Team', 'state team', 'The team that Government Code 8586.5(d) sets up within Cal-CSIC as California\'s primary unit to lead cyber threat detection, reporting and response, working with the law enforcement agency that has jurisdiction.'],
    sems: ['SEMS', 'emergency management system', 'The Standardized Emergency Management System: the structure California requires for managing emergencies at the field, local, operational area, regional and state levels. Cyber emergencies use it too, under the cybersecurity annex CA-ESF 18.'],
    esf18: ['CA-ESF 18', 'state plan', 'California Emergency Support Function 18, the cybersecurity annex of the State Emergency Plan (January 2020). Cal OES leads it; CDT, CHP, the Military Department and the Department of Justice are its primary agencies. It rates cyber incidents from Level 0 (steady state) to Level 5 (emergency).'],
    soc: ['State Operations Center', 'Cal OES facility', 'The Cal OES center that runs the state\'s side of an emergency: it manages consequences such as shelters and power, and handles requests for federal resources. It activates at levels set by Cal OES.'],
    stac: ['STAC', 'fusion center', 'The State Threat Assessment Center: California\'s primary fusion center, designated by the Governor and run by CHP, Cal OES and the Department of Justice. With four regional fusion centers and one major urban area fusion center it forms the State Threat Assessment System.'],
    mrt: ['mission resource tasking', 'emergency term', 'A Cal OES order that sends another state agency\'s people or equipment to an incident. For a large cyber incident it usually draws on the California Military Department\'s cyber units.'],
    pi: ['personal information', 'legal term', 'In California\'s breach laws: a first name or initial and last name together with an unencrypted Social Security number, driver\'s license or other government ID number, financial account number with its code, medical or health insurance information, biometric, license plate reader or genetic data; or a username or email address with its password. Losing it triggers a notice to each person affected.'],
    frontier: ['frontier developer', 'legal term', 'Under California\'s SB 53 (2025), a company that has trained a frontier AI model, meaning a model trained with more than 10^26 computing operations, such as the largest models from US AI companies.'],
    csi: ['critical safety incident', 'legal term', 'Under SB 53, one of four events at a frontier developer: theft or tampering with a model\'s weights that causes death or injury; harm from a catastrophic risk coming true; loss of control of a model that causes death or injury; or a model using deception to get around its developer\'s controls in a way that shows higher catastrophic risk.'],
    slcgp: ['SLCGP', 'federal grant program', 'The State and Local Cybersecurity Grant Program: a $1 billion federal program created in 2021 that passes money through each state to local governments for cyber projects. California\'s share is run by Cal OES.'],
    cip008: ['CIP-008', 'federal reliability standard', 'The NERC standard for cyber incident response and reporting at operators of the bulk electric system (the high-voltage power grid). For high- and medium-impact BES Cyber Systems, version 6 requires a first notice to the Electricity ISAC and CISA within one hour of deciding an incident is reportable.'],
    ppd41: ['PPD-41', 'federal policy', 'Presidential Policy Directive 41 (2016) on coordinating the federal response to a cyber incident: the FBI leads threat response (the investigation), CISA leads asset response (technical help to the victim) and the Director of National Intelligence leads intelligence support.'],
    ic3: ['IC3', 'FBI service', 'The FBI\'s Internet Crime Complaint Center at ic3.gov, where people and organizations report cybercrime online.'],
    pc502: ['Penal Code 502', 'state law', 'California\'s Comprehensive Computer Data Access and Fraud Act. Subsection 502(c) lists the crimes of accessing, damaging, deleting or using computers and data without permission.'],
    alderu: ['Alder Unified School District', 'example', 'A made-up California school district with 31 schools and 22,000 students, used as a running example.'],
    alder: ['Alder County', 'example', 'A made-up California county with 2,400 employees, a county network, courts, a sheriff and an elections office, used as a running example.'],
  },
  sources: {
    simm: { t: 'SIMM 5340-A Information Security Incident Response and Reporting (v.6, February 2026)', by: 'California Department of Technology, Office of Information Security', d: '2026-02-20', u: 'https://www.cdt.ca.gov/wp-content/uploads/policy/simm/SIMM-5340-A-Information-Security-Incident-Response-and-Reporting.pdf' },
    chp: { t: 'Computer Crime Reporting For State Agencies', by: 'California Highway Patrol', d: '2026-12-17', u: 'https://www.chp.ca.gov/notify-chp/computer-crime-reporting-for-state-agencies' },
    gc8586: { t: 'Government Code 8586.5 (as amended by AB 979, Stats. 2025, Ch. 285)', by: 'California Legislative Information', d: '2026-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=8586.5' },
    csicrpt: { t: 'California Cybersecurity Integration Center Expenditures and Activities report', by: 'Cal OES', d: '2025-08-07', u: 'https://www.caloes.ca.gov/wp-content/uploads/Legislative-Affiars/Documents/California-Cybersecurity-Integration-Center-Expenditures-and-Activities.pdf' },
    caloescyber: { t: 'California Cybersecurity Integration Center (Cal-CSIC): Report Cyber Incidents', by: 'Cal OES', d: '2026-12-17', u: 'https://www.caloes.ca.gov/cyber', note: 'Web page, read on the date shown; it lists calcsic@caloes.ca.gov and (916) 636-2997.' },
    stac: { t: 'State Threat Assessment Center', by: 'Cal OES', d: '2026-12-17', u: 'https://www.caloes.ca.gov/cal-oes-divisions/state-threat-assessment-center' },
    esf18: { t: 'CA-ESF 18 Cybersecurity Annex', by: 'Cal OES', d: '2020-01-01', u: 'https://www.caloes.ca.gov/wp-content/uploads/Preparedness/Documents/18-CalOES-CA-ESF-18-Cybersecurity-Annex.pdf' },
    gc8558: { t: 'Government Code 8558 (definitions of state of emergency and local emergency)', by: 'California Legislative Information', d: '2023-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=8558' },
    ed35266: { t: 'Education Code 35266 (cyberattack reporting by local educational agencies)', by: 'California Legislative Information', d: '2023-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=EDC&sectionNum=35266' },
    ed35265: { t: 'Education Code 35265 (definitions, including "cyberattack")', by: 'California Legislative Information', d: '2023-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=EDC&sectionNum=35265' },
    civ29: { t: 'Civil Code 1798.29 (breach notice by state and local agencies)', by: 'California Legislative Information', d: '2022-09-18', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.29' },
    civ82: { t: 'Civil Code 1798.82 (breach notice by businesses)', by: 'California Legislative Information', d: '2026-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.82' },
    oag: { t: 'Data Security Breach Reporting', by: 'California Department of Justice, Office of the Attorney General', d: '2026-12-17', u: 'https://oag.ca.gov/privacy/databreach/reporting' },
    bp22757: { t: 'Business and Professions Code 22757.13 (SB 53, Transparency in Frontier Artificial Intelligence Act)', by: 'California Legislative Information', d: '2026-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=22757.13' },
    cip008: { t: 'CIP-008-6 Cyber Security: Incident Reporting and Response Planning', by: 'North American Electric Reliability Corporation', d: '2019-06-20', u: 'https://www.nerc.com/globalassets/standards/reliability-standards/cip/cip-008-6.pdf' },
    meritalk: { t: 'CISA updates cyber incident reporting form as CIRCIA rule awaits White House review', by: 'MeriTalk', d: '2026-11-11', u: 'https://www.meritalk.com/articles/cisa-updates-cyber-incident-reporting-form-as-circia-rule-awaits-white-house-review/' },
    insidepriv: { t: 'CISA submits final CIRCIA rule for OMB review', by: 'Covington, Inside Privacy', d: '2026-10-08', u: 'https://www.insideprivacy.com/critical-infrastructure/cisa-submits-final-circia-rule-for-omb-review/' },
    cisamsisac: { t: 'CISA is Strengthening Our Nation\'s Security with Direct Cyber Support to State and Local Governments', by: 'CISA', d: '2025-09-29', u: 'https://www.cisa.gov/news-events/news/cisa-strengthening-our-nations-security-direct-cyber-support-state-and-local-governments' },
    ssmsisac: { t: 'CISA confirms it\'s ending MS-ISAC support', by: 'StateScoop', d: '2025-09-29', u: 'https://statescoop.com/cisa-confirms-its-ending-ms-isac-support/' },
    caloesms: { t: 'MS-ISAC information and resources (statewide sponsorship)', by: 'Cal OES', d: '2026-12-17', u: 'https://www.caloes.ca.gov/office-of-the-director/operations/homeland-security/california-cybersecurity-integration-center/ms-isac-information-and-resources/' },
    caloesoct: { t: 'Cybersecurity Awareness Month 2026', by: 'Cal OES News', d: '2026-10-06', u: 'https://www.news.caloes.ca.gov/cybersecurity-awareness-month-2026/' },
    fdd: { t: 'Federal grant program\'s third lapse endangers state cybersecurity', by: 'Foundation for Defense of Democracies', d: '2026-10-05', u: 'https://www.fdd.org/analysis/federal-grant-programs-third-lapse-endangers-state-cybersecurity/' },
    fnn: { t: 'CISA to keep cyber pay incentives, but fewer staff will qualify', by: 'Federal News Network', d: '2026-10-05', u: 'https://federalnewsnetwork.com/cybersecurity/2026/10/cisa-to-keep-cyber-pay-incentives-but-less-staff-will-qualify/' },
    hr1520: { t: 'H.R. 1520, Further Continuing Appropriations, Legislative Branch, Military Construction and Veterans Affairs, and Extensions Act, 2027 (Public Law 119-163)', by: 'Congress.gov', d: '2026-12-12', u: 'https://www.congress.gov/bill/119th-congress/house-bill/1520/text' },
    ppd41: { t: 'Presidential Policy Directive 41: United States Cyber Incident Coordination', by: 'The White House', d: '2016-07-26', u: 'https://obamawhitehouse.archives.gov/the-press-office/2016/07/26/presidential-policy-directive-united-states-cyber-incident' },
    hive: { t: 'U.S. Department of Justice Disrupts Hive Ransomware Variant', by: 'US Department of Justice', d: '2023-01-26', u: 'https://www.justice.gov/opa/pr/us-department-justice-disrupts-hive-ransomware-variant' },
    ofac: { t: 'Updated Advisory on Potential Sanctions Risks for Facilitating Ransomware Payments', by: 'US Treasury, Office of Foreign Assets Control', d: '2021-09-21', u: 'https://ofac.treasury.gov/media/912981/download' },
    apui: { t: 'Maryland becomes first state to declare emergency over cyberattacks targeting government agencies', by: 'Associated Press', d: '2026-12-11', u: 'https://apnews.com/article/unemployment-systems-offline-cyberattacks-ai-states-f1b7a062c2e6266ad4f1fb999c92f292' },
    mdgov: { t: 'Governor Moore Declares State of Emergency to Protect Marylanders Against Recent AI-Driven Cyber Incidents', by: 'Office of Governor Wes Moore', d: '2026-12-11', u: 'https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc' },
    swcalwater: { t: 'Cal Water Says No OT Systems Breached in Iranian Handala Cyberattack', by: 'SecurityWeek', d: '2026-06-25', u: 'https://www.securityweek.com/cal-water-finds-no-evidence-of-ot-activity-after-hackers-claimed-they-could-disrupt-water-supply/' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------ the incident router
    const WHO = [['state', 'State entity'], ['local', 'County, city or public utility'], ['school', 'School district'], ['iou', 'Investor-owned utility'], ['company', 'Company'], ['ai', 'Frontier AI developer']];
    const WHAT = [['ransom', 'Ransomware'], ['theft', 'Data copied out'], ['outage', 'Outage, cause unknown'], ['aileak', 'Data pasted into public AI'], ['aisafety', 'AI critical safety incident']];
    const route = (s) => {
      const R = [], add = (kind, to, when, how, rule) => R.push({ kind, to, when, how, rule });
      const w = s.what, pi = s.pi && (w === 'ransom' || w === 'theft'), many = s.n > 500;
      const notice29 = () => {
        add('must', 'Each affected California resident', 'In the most expedient time possible, without unreasonable delay', 'Written notice titled "Notice of Data Breach"' + (s.who === 'state' ? ', approved by OIS first' : ''), 'Civil Code 1798.29' + (s.who === 'state' ? '; SIMM 5340-A' : ''));
        if (many) add('must', 'California Attorney General', 'With the notice (no fixed deadline)', 'One sample copy, submitted electronically', 'Civil Code 1798.29(e)');
      };
      const notice82 = () => {
        add('must', 'Each affected California resident', 'Within 30 calendar days of discovery (later only for police or scoping needs)', 'Written notice titled "Notice of Data Breach"', 'Civil Code 1798.82');
        if (many) add('must', 'California Attorney General', 'Within 15 days of notifying residents', 'One sample copy, submitted electronically', 'Civil Code 1798.82');
      };
      const voluntary = () => add('may', 'Cal-CSIC, the FBI and CISA', 'As soon as possible', 'Cal OES online report or (916) 636-2997; FBI field office or ic3.gov; cisa.gov/report', 'Voluntary: no state law requires it');
      if (w === 'aisafety' && s.who !== 'ai') add('not', 'No SB 53 report', 'Not applicable', 'SB 53 duties apply only to frontier AI developers', 'Business and Professions Code 22757.13');
      if (s.who === 'state') {
        const reportable = w !== 'outage' && w !== 'aisafety' || (w === 'outage' && s.hrs > 2);
        if (reportable) {
          add('must', 'CDT Office of Information Security, Cal-CSIC and CHP CCIU', 'Immediately on discovery', 'One report in Cal-CSIRS, which notifies all three', 'SIMM 5340-A');
          add('must', 'The same three offices', 'Every 48 hours until closed', 'Updates in Cal-CSIRS', 'SIMM 5340-A');
        } else if (w === 'outage') add('not', 'No report under the outage rule yet', 'Report once an outage of a mission-critical or public-facing system passes 2 hours, or at once if an attack caused it', 'Cal-CSIRS', 'SIMM 5340-A: outages over two hours');
        if (w === 'ransom') {
          add('must', 'Cal-CSIC and the FBI', 'Before paying any ransom', 'Formal consultation', 'SIMM 5340-A forbids payment until then');
          add('must', 'Cal-CSIC (or CHP CCIU if it asks)', 'Before reimaging any affected system', 'Approval', 'SIMM 5340-A');
        }
        if (pi) notice29();
      } else if (s.who === 'local') {
        voluntary();
        if (pi) notice29();
        if (w === 'ransom' || (w === 'outage' && s.hrs > 24)) add('may', 'Cal OES, through the county\'s emergency services office', 'If the attack is beyond local control', 'Local emergency proclamation and a request for state help under SEMS', 'Gov. Code 8558');
      } else if (s.who === 'school') {
        if (w === 'ransom' || w === 'outage') {
          if (s.n > 500) add('must', 'Cal-CSIC', 'No deadline in the law', 'Report of the cyberattack', 'Ed. Code 35266, expires Jan 1, 2027');
          else add('not', 'No Ed. Code 35266 report', 'Not required', '500 or fewer pupils or staff affected', 'Ed. Code 35266');
        } else if (w === 'theft') add('may', 'Cal-CSIC', 'As soon as possible', 'Report; copying alone may not meet the law\'s definition of cyberattack', 'Ed. Code 35265 and 35266');
        voluntary();
        if (pi) notice29();
      } else if (s.who === 'iou' || s.who === 'company' || s.who === 'ai') {
        if (s.who === 'ai' && w === 'aisafety') {
          add('must', 'Cal OES', 'Within 15 days of discovery', 'Cal OES reporting mechanism for frontier developers', 'Bus. & Prof. Code 22757.13 (SB 53)');
          add('must', 'Police or another appropriate authority', 'Within 24 hours, if there is an imminent risk of death or serious injury', 'Direct disclosure', 'Bus. & Prof. Code 22757.13 (SB 53)');
        }
        if (s.who === 'iou' && ['ransom', 'theft', 'outage'].includes(w)) add('must', 'Electricity ISAC and CISA (grid operators with high- or medium-impact systems)', 'Within 1 hour of deciding the incident is reportable', 'First notice', 'NERC CIP-008-6');
        voluntary();
        if (pi) notice82();
      }
      add('not', 'CISA under CIRCIA', 'Not yet required', 'Final rule still under White House review', 'CIRCIA: 72 h for incidents, 24 h for ransom payments, once in force');
      return R;
    };
    const KCOL = { must: 'var(--acc)', may: 'var(--blu)', not: 'var(--line2)' };
    const KLAB = { must: 'Must', may: 'Should', not: 'Not required' };
    const card = (r) => `<div style="border:1px solid var(--line2);border-left:5px solid ${KCOL[r.kind]};border-radius:7px;padding:5px 9px;margin:0 0 6px;background:var(--card);line-height:1.3;${r.kind === 'not' ? 'opacity:.7' : ''}">`
      + `<div style="font-size:14.5px"><b style="color:${r.kind === 'must' ? 'var(--accT)' : r.kind === 'may' ? 'var(--bluT)' : 'var(--ink3)'}">${KLAB[r.kind]}:</b> <b>${esc(r.to)}</b></div>`
      + `<div style="font-size:13px;color:var(--ink2)">${esc(r.when)} · ${esc(r.how)} <span style="display:inline-block;font-size:11.5px;border:1px solid var(--line2);border-radius:9px;padding:0 7px;color:var(--ink3);">${esc(r.rule)}</span></div></div>`;

    ch('Route an incident: who must be told, by when');
    st({
      text: 'Pick who was hit and what happened: the list shows every organization that must or should be told, by when, through which channel, and the rule that says so.',
      title: 'Incident router (California, December 2026)',
      state: { who: 'state', what: 'ransom', pi: true, n: 1200, hrs: 3 },
      controlsTop: true,
      controls: [
        { k: 'who', type: 'choice', label: 'Victim', options: WHO },
        { k: 'what', type: 'choice', label: 'Incident', options: WHAT },
        { k: 'pi', type: 'toggle', label: 'Californians\' personal information taken' },
        { k: 'n', type: 'range', min: 0, max: 20000, step: 100, label: 'People affected', fmt: (v) => v.toLocaleString('en-US') },
        { k: 'hrs', type: 'range', min: 0, max: 48, step: 0.5, label: 'Outage so far', fmt: (v) => v + ' h' },
      ],
      calc: (s) => { const R = route(s); return { nMust: R.filter((r) => r.kind === 'must').length, nMay: R.filter((r) => r.kind === 'may').length }; },
      cap: '**{nMust}** required notices and **{nMay}** recommended ones. The router covers the state rules in this lesson plus NERC CIP-008; sector rules such as HIPAA can add more.',
      view: (f, s) => route(s).map(card).join(''),
      art: {
        title: 'The same plan as a ticket note (YAML)', lang: 'yaml',
        body: (s) => ['victim: ' + WHO.find((x) => x[0] === s.who)[1], 'incident: ' + WHAT.find((x) => x[0] === s.what)[1], 'people_affected: ' + s.n, 'notify:']
          .concat(route(s).filter((r) => r.kind !== 'not').flatMap((r) => ['  - to: ' + r.to, '    when: ' + r.when, '    rule: ' + r.rule])).join('\n'),
      },
    });

    const NET1 = (f) => ({
      nodes: {
        ent: { at: [1, 0], icon: 'building', label: 'State department', sub: 'made-up example', cls: f === 0 ? 'acc' : '' },
        sys: { at: [1, 1], icon: 'doc', label: 'Cal-CSIRS report', cls: f >= 0 ? 'ink' : '' },
        ois: { at: [0, 2], icon: 'shield', label: 'CDT Office of Information Security', cls: f >= 1 ? 'blu' : 'off' },
        csic: { at: [1, 2], icon: 'gov', label: 'Cal-CSIC', cls: f >= 1 ? 'blu' : 'off' },
        cciu: { at: [2, 2], icon: 'badge', label: 'CHP CCIU', sub: 'police', cls: f >= 1 ? 'blu' : 'off' },
      },
      links: [
        { a: 'ent', b: 'sys', label: f === 3 ? 'update every 48 h' : 'report now', cls: f === 0 || f === 3 ? 'acc' : '', pkt: f === 0 || f === 3 ? 0.55 : null },
        { a: 'sys', b: 'ois', cls: f >= 1 ? 'blu' : 'ghost', pkt: f === 1 ? 0.6 : null, both: f === 2 },
        { a: 'sys', b: 'csic', cls: f >= 1 ? 'blu' : 'ghost', pkt: f === 1 ? 0.6 : null, both: f === 2 },
        { a: 'sys', b: 'cciu', cls: f >= 1 ? 'blu' : 'ghost', pkt: f === 1 ? 0.6 : null, both: f === 2 },
      ],
    });
    st({
      text: 'A state entity files one report in [[calcsirs]], and an automated workflow sends it to three offices at once: the [[ois]], [[calcsic]] and the [[cciu]][^simm].',
      title: 'One report, three readers (made-up example)',
      frames: [
        { cap: 'A state department finds ransomware at 09:10 and opens a Cal-CSIRS report right away, before its investigation is complete.', hl: [0, 1, 2, 3] },
        { cap: 'Submitting the mandatory fields starts an automated workflow that notifies OIS, Cal-CSIC and the CHP CCIU.', hl: [4, 5, 6, 7] },
        { cap: 'The reporter gets a system-generated email confirming receipt by OIS, Cal-CSIC and the CHP CCIU; OIS or Cal-CSIC may schedule a briefing call, and any of the three may call the department.', hl: [9] },
        { cap: 'The department adds an update at least every 48 hours until OIS approves closure.', hl: [8] },
      ],
      draw: (f) => Net(NET1(f), { cw: 140, rh: 112 }),
      art: { title: 'First report: fields SIMM 5340-A asks for (made-up values)', lang: 'yaml', body: 'entity: Department of Example Services\nreporter: J. Lee, information security officer\nincident: ransom note on 14 file servers\nfound: 2026-12-14 09:10\noccurred: 2026-12-14 02:40 (estimated)\ndevices: fs01 to fs14, Windows Server 2019\nip: 10.40.2.11 to 10.40.2.24\nactions: isolated VLAN 40; disabled 2 admin accounts\nnext_update_due: 2026-12-16 09:10\nreceipt: email from OIS, Cal-CSIC and CHP CCIU' },
    });

    const CLOCKS = [
      { t: '0 h', s: 'State entity: report in Cal-CSIRS', sub: 'immediately on discovery (SIMM 5340-A)', h: 0 },
      { t: '1 h', s: 'Power grid operator: first notice to the Electricity ISAC and CISA', sub: 'high- and medium-impact systems only; clock starts when it decides the incident is reportable (CIP-008-6)', h: 1 },
      { t: '24 h', s: 'Frontier AI developer: warn authorities of imminent danger', sub: 'only if death or serious injury is an imminent risk (SB 53)', h: 24 },
      { t: '48 h', s: 'State entity: first Cal-CSIRS update', sub: 'then every 48 hours until closed', h: 48 },
      { t: '15 d', s: 'Frontier AI developer: report the critical safety incident to Cal OES', sub: 'SB 53', h: 360 },
      { t: '30 d', s: 'Business: notify affected Californians', sub: 'Civil Code 1798.82; police or scoping needs can delay it', h: 720 },
      { t: '45 d', s: 'Business: sample notice to the Attorney General at the latest', sub: 'within 15 days of the resident notice, if over 500 residents', h: 1080 },
    ];
    const AT = [['1', 1, '1 hour'], ['24', 24, '1 day'], ['48', 48, '2 days'], ['360', 360, '15 days'], ['720', 720, '30 days'], ['1080', 1080, '45 days']];
    st({
      text: 'The clocks run from minutes to weeks: a state entity reports at once, a power grid operator within an hour of deciding the incident is reportable, a frontier AI developer within 15 days and a business notifies residents within 30 days[^simm][^cip008][^bp22757][^civ82].',
      title: 'Reporting clocks after an incident is found',
      state: { at: '48' },
      controls: [{ k: 'at', type: 'choice', label: 'Time since discovery', options: AT.map(([k, , l]) => [k, l]) }],
      calc: (s) => { const a = AT.find((x) => x[0] === s.at); return { done: CLOCKS.filter((c) => c.h <= a[1]).length, label: a[2] }; },
      cap: 'After {label}, **{done} of 7** clocks have run out. Red items are due by now.',
      draw: (f, s) => { const h = AT.find((x) => x[0] === s.at)[1]; return Timeline(CLOCKS.map((c) => ({ ...c, cls: c.h <= h ? 'acc' : 'off' })), { width: 440 }); },
      art: { title: 'Deadlines from one discovery time (Python)', lang: 'py', body: 'from datetime import datetime, timedelta\n\nfound = datetime(2026, 12, 14, 9, 10)  # incident found (example)\nclocks = [\n    ("Cal-CSIRS report (state entity)", timedelta(0)),\n    ("CIP-008 first notice (power grid)", timedelta(hours=1)),\n    ("SB 53 notice, imminent danger", timedelta(hours=24)),\n    ("First Cal-CSIRS update", timedelta(hours=48)),\n    ("SB 53 report to Cal OES", timedelta(days=15)),\n    ("Resident notice (business)", timedelta(days=30)),\n    ("Attorney General sample, latest", timedelta(days=45)),\n]\nfor name, d in clocks:\n    print(f"{found + d:%a %b %d %H:%M}  {name}")\n# Mon Dec 14 09:10  Cal-CSIRS report (state entity)\n# Mon Dec 14 10:10  CIP-008 first notice (power grid)\n# Tue Dec 15 09:10  SB 53 notice, imminent danger\n# Wed Dec 16 09:10  First Cal-CSIRS update\n# Tue Dec 29 09:10  SB 53 report to Cal OES\n# Wed Jan 13 09:10  Resident notice (business)\n# Thu Jan 28 09:10  Attorney General sample, latest' },
    });
    q({
      q: 'The public website of the [[alder]] library has been down for three hours and nobody knows why yet. What does state law require of the county right now?',
      choices: ['A Cal-CSIRS report, because the outage passed two hours', 'No report is required yet; the county should tell Cal-CSIC, the FBI or CISA if it finds an attack', 'A notice to every library card holder within 30 days'],
      a: 1,
      why: 'SIMM 5340-A and its two-hour outage rule bind state entities, not counties. A county does not have a general duty to report an outage, but a voluntary report brings help, and a breach notice becomes due only if personal information was taken[^simm][^civ29].',
      hints: ['Cal-CSIRS and the two-hour rule apply to state entities only.', '', 'A notice is due only when personal information was acquired by an unauthorized person.'],
    });

    // ------------------------------------------------------------ state entities
    ch('State entities: report in Cal-CSIRS, then follow the rules');
    st({
      text: 'A state entity must report every incident that meets SIMM 5340-A\'s criteria immediately through [[calcsirs]], even before it knows the full story; a phone call or email to the same offices does not count as the report[^simm].',
      title: 'SIMM 5340-A (February 2026): the rules that start the clock',
      draw: () => Doc('SIMM 5340-A, Incident Reporting', [
        { s: '"Upon discovery of an Incident, the State Entity must immediately report it through Cal-CSIRS."', b: true },
        '',
        '"Completeness of this information should not delay reporting the Incident in Cal-CSIRS."',
        '',
        { s: '"A report made to CHP, other law enforcement agencies, or OIS outside of the Cal-CSIRS notification process by email or other means is not an acceptable substitute."', cls: 'acc' },
        '',
        '"Updates ... must be provided every 48 hours unless otherwise directed by OIS."',
        '',
        'Applies to state entities under Government Code 11549.3; agencies outside the Governor\'s authority may adopt it.',
      ], { width: 440, icon: 'doc', tag: 'state entities', tagCls: 'ink' }),
    });

    const EX = [
      { s: 'A clerk pastes a client list with Social Security numbers into a public AI chatbot', v: 'Reportable', why: 'Entering confidential data into a publicly accessible AI tool is a listed reporting criterion.', quote: 'Entering confidential data into publicly accessible AI tools,\nplatforms not solely owned and operated by the organization,\nwhich may cause or lead to unauthorized disclosure.' },
      { s: 'The permit website has been down for 3 hours; the cause is not yet known', v: 'Reportable', why: 'An outage of a public-facing web application that lasts more than two hours is reportable whatever its cause.', quote: 'Outages and Disruptions - Any outage or disruption to a State\nEntity\'s mission critical systems or public-facing web\napplications lasting more than two hours ...' },
      { s: 'The permit website is down for 90 minutes for a planned upgrade', v: 'Not reportable', why: 'A planned outage under two hours does not break a security policy, so it is not an incident.', quote: 'An event, such as system failure, outage, error, or unusual\nor unexpected behavior may or may not be incident.' },
      { s: 'A laptop holding unencrypted case files is stolen from a car', v: 'Reportable', why: 'Loss of state equipment that stores confidential data is a listed criterion, and the files may hold notice-triggering personal information.', quote: 'Equipment - This includes theft, damage, destruction, or loss\nof state-owned Information Technology (IT) equipment ...\ncontaining or storing confidential, sensitive, or personal data.' },
      { s: 'An employee looks up a neighbor\'s records with no work reason', v: 'Reportable', why: 'Access to state data by staff without authorization is a listed criterion.', quote: 'Unauthorized Access - Actions of State Entity personnel and/or\nunauthorized individuals that involve tampering, interference,\ndamage, or unauthorized access to state computer data ...' },
      { s: 'Ransomware encrypts 14 file servers', v: 'Reportable', why: 'A successful attack is a listed criterion; the entity also needs approval before reimaging and may not pay before consulting Cal-CSIC and the FBI.', quote: 'Cyberattacks - This includes, but is not limited to, successful\nvirus attacks or exploited vulnerabilities, website\ndefacements, and denial of service attacks.' },
    ];
    st({
      text: 'SIMM 5340-A lists what a state entity must report, including two items people often miss: an outage of a mission-critical system or public-facing web application lasting more than two hours, and confidential data typed into a public AI tool[^simm].',
      title: 'Is it reportable? Click an event (made-up examples)',
      state: { ex: 0 },
      calc: (s) => ({ verdict: EX[s.ex].v, why: EX[s.ex].why }),
      cap: '**{verdict}.** {why}',
      draw: (f, s) => Table([['Event at a state department', 'Verdict'], ...EX.map((e, i) => [{ s: e.s, set: ['ex', i], cls: s.ex === i ? 'acc' : '' }, { s: e.v, set: ['ex', i], b: true, cls: s.ex === i ? 'acc' : '' }])], { colW: [320, 110] }),
      art: { title: 'The matching words in SIMM 5340-A', lang: 'text', body: (s) => EX[s.ex].quote },
    });

    st({
      text: 'A state entity must get approval from [[calcsic]], or from the [[cciu]] if it asks, before reimaging an affected system, because a wiped disk destroys the evidence investigators need[^simm].',
      title: 'Ransomware at a state department: the order of work',
      frames: [
        { cap: 'Contain: cut the infected servers off from the rest of the network.', hl: [] },
        { cap: 'Report in Cal-CSIRS the moment the incident is found.', hl: [] },
        { cap: 'Preserve evidence: export event logs and take disk and memory images before anything is wiped.', hl: [1, 2, 3, 4, 5] },
        { cap: 'Wait for approval from Cal-CSIC, or the CHP CCIU if it asked, before reimaging any system.', hl: [6] },
        { cap: 'Rebuild and restore once Cal-CSIC or the CCIU confirms it does not need more evidence from the system.', hl: [7] },
        { cap: 'Close: submit an investigation report with a timeline, scope, impact, root cause and fixes; OIS approves closure.', hl: [8] },
      ],
      draw: (f) => Stages(['Contain', 'Report in Cal-CSIRS', 'Preserve evidence', 'Approval to reimage', 'Rebuild and restore', 'Close with a report'], { on: f, done: true, bw: 118, perRow: 3 }),
      art: { title: 'Keep evidence before any rebuild (Windows, run as administrator)', lang: 'sh', body: '# case 42, server fs01 (example)\nwevtutil epl Security E:\\case42\\fs01-Security.evtx\nwevtutil epl System E:\\case42\\fs01-System.evtx\nwevtutil epl Microsoft-Windows-PowerShell/Operational E:\\case42\\fs01-PS.evtx\nGet-FileHash E:\\case42\\*.evtx -Algorithm SHA256 > E:\\case42\\hashes.txt\n# disk and memory images: the forensic team\'s tools\n# reimage only after Cal-CSIC (or CHP CCIU) approves\n# restore once they confirm no more evidence is needed\n# closure: report in Cal-CSIRS, OIS approves' },
    });

    st({
      text: 'A state entity hit by [[ransomware]] may not pay any ransom until it has formally consulted [[calcsic]] and the [[fbi]][^simm].',
      title: 'Why consult before paying',
      draw: () => V([
        Doc('SIMM 5340-A', [{ s: '"State Entities that experience ransomware attacks are prohibited from paying any form of ransom for recovery keys to their data until they have formally consulted with the Cal-CSIC and the Federal Bureau of Investigation (FBI)."', b: true }], { width: 440, icon: 'doc' }),
        Table([['What consulting can reveal', 'Example'], ['The FBI may already hold the decryption key', 'From July 2022 to January 2023, the FBI gave more than 300 decryption keys to Hive victims who were under attack'], ['Paying the group may break US sanctions', 'Treasury warns that payments to sanctioned groups can violate its rules']], { colW: [200, 240] }),
      ], { gap: 12 }),
      cap: 'Sources: the Justice Department on Hive[^hive] and the Treasury sanctions advisory[^ofac].',
    });

    st({
      text: 'When [[calcsirs]] is down, a state entity calls the [[ois]] and [[calcsic]] in business hours, or CHP\'s [[entac]] after hours, and still owes OIS a report the next business day[^simm].',
      title: 'If Cal-CSIRS cannot be reached (numbers from SIMM 5340-A)',
      draw: () => Table([['When', 'Contact'], ['Business hours', 'OIS: (916) 245-2583 or security@state.ca.gov'], ['Business hours', 'Cal-CSIC: (833) REPORT-1, (916) 636-2997 or calcsic_watch@caloes.ca.gov'], [{ s: 'After hours, police help needed', b: true }, { s: 'CHP ENTAC, 24 hours: (916) 843-4199; it passes the call to the CCIU', b: true }], ['Next business day', 'Notify OIS of the incident']], { colW: [150, 290], hi: { 3: 'acc' } }),
      note: 'The contacts in this table are the ones SIMM 5340-A gives state entities for this fallback[^simm]. For voluntary reports from any victim, Cal OES\'s reporting page lists a different address, calcsic@caloes.ca.gov, with the same (916) 636-2997 number and an online form[^caloescyber].',
    });

    st({
      text: 'A state entity that loses [[pi]] must notify each affected Californian "in the most expedient time possible and without unreasonable delay", and the [[ois]] must approve the notice before anyone receives it[^civ29][^simm].',
      title: 'A breach notice from a state entity',
      frames: [
        { cap: 'The entity uploads its draft notice into the Cal-CSIRS incident.', hl: [] },
        { cap: 'OIS reviews the draft and must approve it before release.', hl: [] },
        { cap: 'The notice goes to each affected resident, titled "Notice of Data Breach" with five set headings, in at least 10-point type.', hl: [0, 1, 3, 5, 7, 9] },
        { cap: 'If more than 500 Californians get the notice, the entity submits a sample copy to the Attorney General electronically[^oag].', hl: [] },
      ],
      draw: (f) => Seq([['Entity', null, 'building'], ['OIS', null, 'shield'], ['Residents', null, 'users'], ['Atty. General', null, 'gov']],
        [{ a: 0, b: 1, label: 'draft notice' }, { a: 1, b: 0, label: 'approved', ret: true }, { a: 0, b: 2, label: 'Notice of Data Breach' }, { a: 0, b: 3, label: 'sample (if > 500)' }], f, { gx: 118 }),
      art: { title: 'Required title and headings (Civil Code 1798.29(d), example text)', lang: 'email', body: 'Subject: Notice of Data Breach\nWhat Happened\n  On December 14, 2026 we found ransomware on file servers.\nWhat Information Was Involved\n  Your name and Social Security number.\nWhat We Are Doing\n  We rebuilt the servers and reset all staff passwords.\nWhat You Can Do\n  Place a fraud alert with a credit reporting agency.\nFor More Information\n  Call (916) 555-0142 (example number).' },
    });
    q({
      q: 'At 23:00 on a Saturday, ransomware hits a state department and Cal-CSIRS cannot be reached. What should the department do first?',
      choices: ['Email OIS and wait for Monday', 'Call CHP ENTAC at (916) 843-4199, then notify OIS the next business day', 'Reimage the servers so service is back by Monday, then report'],
      a: 1,
      why: 'SIMM 5340-A names ENTAC as the after-hours route when Cal-CSIRS is offline and police help is needed; the entity must still notify OIS the next business day[^simm].',
      hints: ['An email outside Cal-CSIRS is not an acceptable substitute, and waiting loses two days.', '', 'Reimaging before approval destroys evidence and breaks SIMM 5340-A.'],
    });
    q({ q: 'Why does a rule that delays recovery (no reimaging before approval) still make sense for a state department?', a: 'A reimaged disk loses the evidence of how the attacker got in, what they took and which other systems they touched. Without that evidence the department cannot know whether the attacker is still inside, cannot tell residents what was taken and cannot support a prosecution. Recovery runs on backup or loaner systems while investigators finish.', why: 'SIMM 5340-A expects backup systems to keep production running until Cal-CSIC or the CCIU confirm no further evidence is needed[^simm].' });

    // ------------------------------------------------------------ the responders
    ch('Who responds: the state\'s cyber hub and its partners');
    const ORG = {
      hub: 'Cal-CSIC is the "central organizing hub of state government\'s cybersecurity activities"; its [[cirt]] leads cyber threat detection, reporting and response[^gc8586].',
      caloes: 'Cal OES "shall establish and lead" Cal-CSIC, and it runs the state\'s emergency management, including the [[soc]][^gc8586][^esf18].',
      cdt: 'CDT\'s Office of Information Security sets security policy for state entities and gives first-line incident response to entities on [[cgen]][^csicrpt].',
      chp: 'CHP investigates computer crimes against state agencies through its [[cciu]] and has staff at Cal-CSIC[^chp][^csicrpt].',
      cmd: 'The California Military Department supplies cyber units when an incident is bigger than other teams can handle, through [[mrt]][^csicrpt].',
    };
    st({
      text: 'State law makes [[calcsic]] the hub of California\'s cyber response; Cal OES leads it, with CDT, CHP and the Military Department as core partners and a dozen more member organizations named in the law[^gc8586][^csicrpt].',
      title: 'The hub, its lead and its core partners: click one',
      state: { org: 'hub' },
      calc: (s) => ({ role: ORG[s.org] }),
      cap: (s) => ORG[s.org],
      draw: (f, s) => Net({
        nodes: {
          caloes: { at: [1, 0], icon: 'bell', label: 'Cal OES', sub: 'leads', cls: s.org === 'caloes' ? 'acc' : '', set: ['org', 'caloes'] },
          cdt: { at: [0, 1], icon: 'shield', label: 'CDT', cls: s.org === 'cdt' ? 'acc' : '', set: ['org', 'cdt'] },
          hub: { at: [1, 1], icon: 'gov', label: 'Cal-CSIC', sub: 'hub', cls: s.org === 'hub' ? 'acc' : 'ink', set: ['org', 'hub'] },
          chp: { at: [2, 1], icon: 'badge', label: 'CHP', cls: s.org === 'chp' ? 'acc' : '', set: ['org', 'chp'] },
          cmd: { at: [1, 2], icon: 'flag', label: 'Military Department', cls: s.org === 'cmd' ? 'acc' : '', set: ['org', 'cmd'] },
        },
        links: [{ a: 'caloes', b: 'hub', label: 'leads' }, { a: 'cdt', b: 'hub', plain: true }, { a: 'chp', b: 'hub', plain: true }, { a: 'cmd', b: 'hub', plain: true }],
      }, { cw: 140, rh: 104 }),
      art: { title: 'Government Code 8586.5 (excerpts)', lang: 'text', body: '(a) The Office of Emergency Services shall establish and lead\n    the California Cybersecurity Integration Center ...\n    mission: to reduce the likelihood and severity of cyber\n    incidents that could damage California\'s economy, its\n    critical infrastructure, or public and private sector\n    computer networks ...\n    the central organizing hub of state government\'s\n    cybersecurity activities ...\n(d) Cyber Incident Response Team: California\'s primary unit\n    to lead cyber threat detection, reporting, and response' },
    });

    const NET2 = (f) => ({
      nodes: {
        ent: { at: [1, 0], icon: 'building', label: 'State entity on CGEN', cls: f === 0 ? 'acc' : '' },
        cdt: { at: [0, 1], icon: 'shield', label: 'CDT', sub: 'initial response', cls: f >= 0 ? (f === 0 ? 'blu' : '') : 'off' },
        hub: { at: [2, 1], icon: 'gov', label: 'Cal-CSIC', sub: 'complex response', cls: f === 1 ? 'blu' : f > 1 ? '' : 'off' },
        cmd: { at: [2, 2], icon: 'flag', label: 'Military Department', sub: 'cyber units', cls: f === 2 ? 'blu' : f > 2 ? '' : 'off' },
        soc: { at: [0, 2], icon: 'bell', label: 'State Operations Center', sub: 'Cal OES', cls: f === 3 ? 'blu' : 'off' },
        fed: { at: [1, 2], icon: 'globe', label: 'Federal partners', cls: f === 3 ? 'blu' : 'off' },
      },
      links: [
        { a: 'ent', b: 'cdt', cls: f === 0 ? 'acc' : '', pkt: f === 0 ? 0.5 : null },
        { a: 'cdt', b: 'hub', label: 'escalate', cls: f === 1 ? 'acc' : f > 1 ? '' : 'ghost', pkt: f === 1 ? 0.5 : null },
        { a: 'hub', b: 'cmd', label: 'tasking', cls: f === 2 ? 'acc' : f > 2 ? '' : 'ghost', pkt: f === 2 ? 0.5 : null },
        { a: 'hub', b: 'soc', cls: f === 3 ? 'acc' : 'ghost', pkt: f === 3 ? 0.4 : null },
        { a: 'soc', b: 'fed', cls: f === 3 ? 'acc' : 'ghost' },
      ],
    });
    st({
      text: 'Response escalates in layers: CDT handles first response for state entities on [[cgen]], [[calcsic]] takes complex incidents, and the Military Department adds people when the work exceeds state capacity[^csicrpt][^esf18].',
      title: 'How a state incident escalates',
      frames: [
        { cap: 'A state entity on CGEN reports; CDT manages the initial response.', hl: [0, 1] },
        { cap: 'If the incident is complex, Cal-CSIC provides "complex incident response".', hl: [2, 3] },
        { cap: 'If it exceeds what Cal-CSIC can staff, mission resource tasking usually brings in the Military Department\'s cyber units.', hl: [5, 6] },
        { cap: 'At Severe or Emergency severity, Cal-CSIC notifies Cal OES, which decides whether to activate the State Operations Center; the center handles requests for federal resources.', hl: [8, 9] },
      ],
      draw: (f) => Net(NET2(f), { cw: 140, rh: 112 }),
      art: { title: 'Cal-CSIC report to the Legislature (2025), and CA-ESF 18', lang: 'text', body: 'CDT provides initial incident response management for\nentities on the California Government Enterprise Network\n(CGEN). Conversely, the Cal-CSIC provides "complex incident\nresponse" for CGEN and a range of incident response options\nfor government and non-government entities statewide.\n\nWhen an incident exceeds capacity, a mission resource\ntasking draws resources, typically from the California\nMilitary Department.\n\nCA-ESF 18: at "Severe" or "Emergency", Cal-CSIC notifies\nCal OES, which assesses activating the SOC.' },
    });

    const LVL = [
      ['0', 'Steady state', 'Unsubstantiated or inconsequential event', 'Routine watch and warning'],
      ['1', 'Low', 'Unlikely to affect public health or safety, security, the economy or public confidence', 'State departments and local governments coordinate; mostly recovery'],
      ['2', 'Medium', 'May affect public health or safety, security, the economy or public confidence', 'Victim departments or local governments coordinate; mostly recovery'],
      ['3', 'High', 'Likely to cause a demonstrable impact', 'Elevated state and local coordination; FEMA and other federal agencies may join'],
      ['4', 'Severe', 'Likely to cause a significant impact', 'Elevated coordination; federal partners if needed; Cal OES notified'],
      ['5', 'Emergency', 'Imminent threat to wide-scale critical infrastructure, state government security or lives', 'Extreme state assistance beyond any level of state capability; Cal OES notified'],
    ];
    st({
      text: 'Cal OES manages cyber emergencies under [[sems]], and the cybersecurity annex [[esf18]] rates each incident from Level 0 to Level 5; at Level 4 or 5 Cal OES considers activating the [[soc]][^esf18].',
      title: 'CA-ESF 18 cyber severity levels: drag or click a level',
      state: { lvl: 3 },
      controls: [{ k: 'lvl', type: 'range', min: 0, max: 5, step: 1, label: 'Severity level', fmt: (v) => 'Level ' + v }],
      calc: (s) => ({ name: LVL[s.lvl][1], act: LVL[s.lvl][3] }),
      cap: '{lvl}, **{name}**: {act}.',
      draw: (f, s) => Table([['Level', 'Impact', 'Coordination'], ...LVL.map((l, i) => [{ s: l[0] + ' ' + l[1], b: true, set: ['lvl', i] }, { s: l[2], set: ['lvl', i] }, { s: l[3], set: ['lvl', i] }])], { colW: [92, 170, 178], size: 12, hi: { [s.lvl + 1]: 'acc' } }),
      art: { title: 'CA-ESF 18 (January 2020), escalation', lang: 'text', body: 'When a cyber incident is ... categorized as (or when it is\nescalated to) "Severe" or "Emergency" severity, Cal-CSIC\nwill notify Cal OES of the change. This will enable Cal OES to:\n - Assess the need for partial or full activation of the SOC\n - Activate statewide continuity of operations or continuity\n   of government plans\n - Assist with issuing alerts and warnings to the public', hl: (s) => (s.lvl >= 4 ? [0, 1, 2, 3, 4, 5, 6] : []) },
    });

    st({
      text: 'California\'s Emergency Services Act counts cyberterrorism as a cause of a state of emergency or a local emergency, so a governor, or a county or city, can proclaim an emergency because of a cyberattack[^gc8558][^esf18].',
      title: 'Government Code 8558 and a December 2026 example',
      draw: () => V([
        Doc('Government Code 8558 (paraphrase)', [
          '(b) State of emergency: conditions of extreme peril to people and property caused by causes such as fire, flood, earthquake ... or cyberterrorism.',
          '(c) Local emergency: the same kinds of conditions within one county or city, beyond the control of its own services, personnel, equipment and facilities.',
          { s: 'SB 532 (2018) added cyberterrorism to these definitions.', dim: true },
        ], { width: 440, icon: 'doc' }),
        Doc('Maryland, December 11, 2026', [
          { s: 'Governor Wes Moore declared a state of emergency after AI-driven attacks led the state to take its unemployment insurance portal offline.', b: true },
          'The order let the state adapt rules quickly and mobilize resources, and the state is working with the Maryland National Guard.',
        ], { width: 440, icon: 'flag', tag: 'example', tagCls: 'blu' }),
      ], { gap: 12 }),
      cap: 'Maryland was the first state to declare an emergency over the December 2026 attacks on unemployment systems[^apui][^mdgov].',
    });

    st({
      text: 'The [[stac]], run by CHP, Cal OES and the state Department of Justice, is California\'s primary [[fusion]], and with four regional centers and one major urban area center it forms the State Threat Assessment System[^stac].',
      title: 'California\'s fusion centers',
      draw: () => Net({
        nodes: {
          stac: { at: [1, 1], icon: 'eye', label: 'STAC', sub: 'state primary fusion center', cls: 'ink' },
          chp: { at: [0, 0], icon: 'badge', label: 'CHP', sub: 'operates' },
          oes: { at: [1, 0], icon: 'bell', label: 'Cal OES', sub: 'operates' },
          doj: { at: [2, 0], icon: 'gov', label: 'Department of Justice', sub: 'operates' },
          reg: { at: [0, 2], icon: 'users', label: 'Four regional fusion centers' },
          uasi: { at: [2, 2], icon: 'building', label: 'One major urban area fusion center' },
        },
        links: [{ a: 'chp', b: 'stac', plain: true }, { a: 'oes', b: 'stac', plain: true }, { a: 'doj', b: 'stac', plain: true }, { a: 'stac', b: 'reg', both: true }, { a: 'stac', b: 'uasi', both: true }],
        zones: [{ from: [0, 0], to: [2, 2], label: 'State Threat Assessment System' }],
      }, { cw: 140, rh: 106 }),
      cap: 'Fusion centers share threat information among federal, state and local agencies; the STAC can be reached at STAC@CalOES.ca.gov or (916) 636-2900[^stac].',
    });
    q({
      q: 'A thief breaks into a state agency\'s database and changes records. Which agency has primary investigative authority for this crime under [[pc502]](c)?',
      choices: ['The FBI', 'The California Highway Patrol', 'Cal-CSIC'],
      a: 1,
      why: 'CHP has primary investigative authority for Penal Code 502(c) violations when a state agency is the victim; telling local police does not replace the report to CHP[^chp].',
      hints: ['The FBI investigates federal crimes and often helps, but state law gives this case to CHP.', '', 'Cal-CSIC coordinates response; it is not the investigating police agency.'],
    });

    // ------------------------------------------------------------ everyone else
    ch('Counties, schools, utilities and companies');
    const LAWS = ['SIMM 5340-A', 'Civil Code 1798.29', 'Civil Code 1798.82', 'Ed. Code 35266', 'NERC CIP-008', 'SB 53'];
    const VIC = [
      ['State entity', [1, 1, 0, 0, 0, 0], 'Report in Cal-CSIRS immediately (SIMM 5340-A); notify residents whose personal information was taken (Civil Code 1798.29).'],
      ['County, city, special district, public utility', [0, 1, 0, 0, 0, 0], 'Notify residents whose personal information was taken: Civil Code 1798.29 covers local agencies. Reports to Cal-CSIC, the FBI and CISA are voluntary.'],
      ['School district, county office of education', [0, 1, 0, 1, 0, 0], 'Report a cyberattack that affects more than 500 pupils or staff to Cal-CSIC (Ed. Code 35266, until January 1, 2027) and notify residents under Civil Code 1798.29.'],
      ['Investor-owned water or power utility', [0, 0, 1, 0, 2, 0], 'Notify residents within 30 days (Civil Code 1798.82). If it has high- or medium-impact grid systems, notify the Electricity ISAC and CISA within an hour of deciding an incident is reportable (CIP-008).'],
      ['Company', [0, 0, 1, 0, 0, 0], 'Notify residents within 30 days and, over 500, the Attorney General within 15 days of that notice (Civil Code 1798.82).'],
      ['Frontier AI developer', [0, 0, 1, 0, 0, 1], 'Report a critical safety incident to Cal OES within 15 days and, if lives are at imminent risk, tell an appropriate authority within 24 hours (SB 53), plus Civil Code 1798.82.'],
    ];
    st({
      text: 'State entities report incidents that meet SIMM 5340-A\'s criteria through one required channel; other victims\' duties come from separate laws, and most of them owe a breach notice only when [[pi]] was taken[^simm][^civ29][^civ82][^ed35266][^cip008][^bp22757].',
      title: 'Which rules bind which victim: click a row',
      state: { v: 1 },
      calc: (s) => ({ duty: VIC[s.v][2] }),
      cap: '**{duty}**',
      draw: (f, s) => Table([['Victim', 'Rules that apply'], ...VIC.map((r, i) => [{ s: r[0], b: true, set: ['v', i] }, { s: r[1].map((x, j) => (x ? LAWS[j] + (x === 2 ? ' (if grid)' : '') : '')).filter(Boolean).join(', '), set: ['v', i] }])], { colW: [180, 260], hi: { [s.v + 1]: 'acc' } }),
    });

    st({
      text: 'A school district, county office of education or charter school must report to [[calcsic]] any cyberattack that affects more than 500 pupils or staff, but that duty is set to expire on January 1, 2027[^ed35266].',
      title: 'Ed. Code 35266 at Alder Unified (made-up numbers)',
      state: { n: 2200, copy: false },
      controls: [
        { k: 'n', type: 'range', min: 0, max: 3000, step: 50, label: 'Pupils or staff affected' },
        { k: 'copy', type: 'toggle', label: 'Data was only copied; nothing changed or locked' },
      ],
      calc: (s) => ({ verdict: s.copy ? 'Unclear: copying alone is not in the law\'s definition of a cyberattack, so report anyway' : s.n > 500 ? 'Report required' : 'No report required (500 or fewer)' }),
      cap: '{n} people at [[alderu]]: **{verdict}**[^ed35265].',
      draw: (f, s) => Scale({ min: 0, max: 3000, width: 440, bands: [{ from: 0, to: 500, label: 'no duty' }, { from: 500, to: 3000, label: 'report to Cal-CSIC', cls: s.copy ? 'ghost' : 'acc' }], marks: [{ v: s.n, label: s.n + ' affected', cls: s.copy ? 'blu' : s.n > 500 ? 'acc' : 'blu' }], ticks: [0, 500, 1000, 1500, 2000, 2500] }),
      art: { title: 'Education Code 35265 and 35266', lang: 'text', body: '35265(b) "Cyberattack" means either of the following:\n (1) Any alteration, deletion, damage, or destruction of a\n     computer system, computer network, computer program, or\n     data caused by unauthorized access.\n (2) The unauthorized denial of access to legitimate users ...\n35266(a) A local educational agency shall report any\n cyberattack impacting more than 500 pupils or personnel to\n the California Cybersecurity Integration Center.\nBoth: "Repealed as of January 1, 2027"', hl: (s) => (s.copy ? [1, 2, 3] : [5, 6, 7]) },
    });

    const FIELDS = [['name', 'Name: Maria Lopez'], ['ssn', 'Social Security number: ***-**-1234'], ['med', 'Diagnosis code: J45.909'], ['login', 'Portal login: email and password']];
    st({
      text: 'A breach notice is due when a name is taken together with an unencrypted sensitive element, such as a Social Security number or medical information, or when a login and its password are taken even without a name[^civ29][^civ82].',
      title: 'Does this stolen record trigger a notice? Click a field',
      state: { name: true, ssn: false, med: true, login: false, enc: false },
      controls: [{ k: 'enc', type: 'toggle', label: 'File was encrypted and the key was not taken' }],
      calc: (s) => { const t = !s.enc && ((s.name && (s.ssn || s.med)) || s.login); return { trig: t ? 'Notice required' : 'No notice required' }; },
      cap: '**{trig}.** Address and phone number alone never trigger a notice.',
      draw: (f, s) => Doc('Stolen file: one record (made-up)', [...FIELDS.map(([k, l]) => ({ s: (s[k] ? '[x] ' : '[ ] ') + l, tog: k, cls: s[k] ? 'acc' : '', dim: !s[k], mono: false })), '[x] Address: 1200 Oak St, Alder (always in file)'], { width: 440, icon: 'db', tag: s.enc ? 'encrypted' : 'plain text', tagCls: s.enc ? 'blu' : 'acc' }),
      art: {
        title: 'The trigger rule as code (simplified from 1798.29(g) and 1798.82(h))', lang: 'py',
        body: (s) => {
          const f = ['address'].concat(FIELDS.filter(([k]) => s[k]).map(([k]) => (k === 'login' ? 'email", "password' : k)));
          const t = !s.enc && ((s.name && (s.ssn || s.med)) || s.login);
          return 'ELEMENTS = {"ssn", "id_number", "account_with_code", "med",\n            "health_insurance", "biometric", "plate_reader", "genetic"}\n\ndef needs_notice(fields, encrypted_and_key_safe=False):\n    if encrypted_and_key_safe:\n        return False\n    if {"email", "password"} <= fields:\n        return True\n    return "name" in fields and bool(fields & ELEMENTS)\n\nstolen = {"' + f.join('", "') + '"}\nprint(needs_notice(stolen, ' + (s.enc ? 'True' : 'False') + '))  # ' + (t ? 'True' : 'False');
        },
        hl: [10, 11],
      },
    });

    st({
      text: 'A utility\'s duties depend on its owner: an investor-owned utility follows the business breach law and a public one the agency law, while under [[cip008]] a grid operator with high- or medium-impact systems must tell the Electricity ISAC and [[cisa]] within an hour of deciding an incident is reportable[^civ82][^civ29][^cip008].',
      title: 'Utilities: owner decides the law',
      draw: () => Table([['Utility', 'Breach notice', 'Extra rule'], ['Investor-owned water or power company', 'Civil Code 1798.82: 30 days', 'CIP-008 if it has high- or medium-impact grid systems'], ['City utility or water district', 'Civil Code 1798.29: without unreasonable delay', 'CIP-008 if it has high- or medium-impact grid systems'], [{ s: 'Alder Valley Water District (made-up)', b: true }, '1798.29, as a public district', 'Reports to Cal-CSIC, CISA and the FBI are voluntary']], { colW: [150, 150, 140], hi: { 3: 'blu' } }),
      cap: 'In June 2026, investor-owned Cal Water said it worked with state and federal government partners after the Iran-linked Handala group claimed a breach; Mandiant found access limited to accounts on two third-party platforms[^swcalwater].',
      art: { title: 'CIP-008-6, Table R4, Part 4.2', lang: 'text', body: 'After the Responsible Entity\'s determination ... provide\ninitial notification within the following timelines:\n - One hour after the determination of a Reportable Cyber\n   Security Incident.\n - By the end of the next calendar day after determination\n   that a Cyber Security Incident was an attempt to\n   compromise a system ...\nRecipients: the E-ISAC and the NCCIC (now part of CISA).' },
    });

    st({
      text: 'Since January 1, 2026, a [[frontier]] must report a [[csi]] to [[caloes]] within 15 days of discovering it and, if it poses an imminent risk of death or serious injury, disclose it within 24 hours to an appropriate authority such as the police[^bp22757].',
      title: 'SB 53 clocks for frontier AI developers',
      state: { danger: false },
      controls: [{ k: 'danger', type: 'toggle', label: 'Imminent risk of death or serious injury' }],
      draw: (f, s) => Timeline([
        { t: 'day 0', s: 'Developer discovers the critical safety incident' },
        { t: '24 h', s: 'Disclose to police or another appropriate authority', sub: 'only when there is an imminent risk of death or serious injury', cls: s.danger ? 'acc' : 'off' },
        { t: '15 days', s: 'Report to Cal OES', sub: 'through the mechanism Cal OES runs; the report is exempt from the Public Records Act', cls: 'acc' },
        { t: 'Jan 1, 2027', s: 'Cal OES begins annual anonymized reports on these incidents', sub: 'sent to the Legislature and the Governor' },
      ], { width: 440 }),
      cap: (s) => (s.danger ? 'A 24-hour clock to an appropriate authority starts; the statute makes the 15-day Cal OES report "subject to" that rule.' : 'One clock runs: 15 days to Cal OES.'),
    });

    st({
      text: 'Any victim in California can report voluntarily to [[calcsic]] through Cal OES, to the [[fbi]] and to [[cisa]], and a report is how a victim gets help from them[^caloescyber][^simm].',
      title: 'Where anyone can report',
      draw: () => Doc('Voluntary reporting channels', [
        { s: 'Cal-CSIC (Cal OES)', b: true }, 'Online report form at caloes.ca.gov/cyber; (916) 636-2997; calcsic@caloes.ca.gov', '',
        { s: 'FBI', b: true }, 'The local field office (San Francisco, Sacramento, Los Angeles or San Diego) or ic3.gov', '',
        { s: 'CISA', b: true }, 'cisa.gov/report; CISA encourages reports of any incident while CIRCIA rules are pending',
      ], { width: 440, icon: 'phone' }),
    });
    q({
      q: 'Ransomware locks 2,000 students out of the learning system at [[alderu]] on December 20, 2026. Which report does the Education Code require?',
      choices: ['None, because schools are local agencies', 'A report to Cal-CSIC', 'A Cal-CSIRS report within 48 hours'],
      a: 1,
      why: 'Denying legitimate users access is a "cyberattack" under Ed. Code 35265, and more than 500 pupils are affected, so 35266 requires a report to Cal-CSIC until the section expires on January 1, 2027[^ed35265][^ed35266].',
      hints: ['Being a local agency does not exempt a school from Ed. Code 35266.', '', 'Cal-CSIRS is the state entities\' system.'],
    });

    // ------------------------------------------------------------ federal partners
    ch('Federal partners, and what changed in 2026');
    st({
      text: 'Under [[ppd41]], the [[fbi]] investigates the attack and the attacker, while [[cisa]] helps the victim find the intruder and restore systems[^ppd41].',
      title: 'Federal roles in a significant cyber incident',
      frames: [
        { cap: 'The victim reports to the FBI and to CISA; either agency shares the report with the other.' },
        { cap: 'Threat response: the FBI investigates the crime, collects evidence and pursues the attacker.' },
        { cap: 'Asset response: CISA helps the victim find the intruder, contain the attack and warn others who are exposed.' },
        { cap: 'Intelligence support: the Office of the Director of National Intelligence connects what intelligence agencies know.' },
      ],
      draw: (f) => Net({
        nodes: {
          vic: { at: [1, 0], icon: 'building', label: 'Victim', cls: f === 0 ? 'acc' : '' },
          fbi: { at: [0, 1], icon: 'badge', label: 'FBI', sub: 'threat response', cls: f === 1 ? 'blu' : f === 0 ? '' : 'off' },
          cisa: { at: [2, 1], icon: 'shield', label: 'CISA', sub: 'asset response', cls: f === 2 ? 'blu' : f === 0 ? '' : 'off' },
          odni: { at: [1, 2], icon: 'eye', label: 'ODNI', sub: 'intelligence support', cls: f === 3 ? 'blu' : 'off' },
        },
        links: [
          { a: 'vic', b: 'fbi', cls: f === 0 || f === 1 ? 'acc' : '', pkt: f === 0 ? 0.5 : null },
          { a: 'vic', b: 'cisa', cls: f === 0 || f === 2 ? 'acc' : '', pkt: f === 0 ? 0.5 : null },
          { a: 'fbi', b: 'cisa', both: true, label: 'share', dash: true },
          { a: 'odni', b: 'fbi', cls: f === 3 ? 'blu' : 'ghost' },
          { a: 'odni', b: 'cisa', cls: f === 3 ? 'blu' : 'ghost' },
        ],
      }, { cw: 140, rh: 108 }),
    });

    st({
      text: 'Federal funding for [[msisac]] ended on September 30, 2025, and Cal OES now pays for free MS-ISAC membership for California public entities; 812 had enrolled by October 6, 2026[^cisamsisac][^ssmsisac][^caloesms][^caloesoct].',
      title: 'MS-ISAC after federal funding',
      draw: () => V([
        H([Stat('Sept 30, 2025', 'federal MS-ISAC funding ends; membership becomes fee-based', { size: 24, lw: 180 }), Stat('812', 'California public entities enrolled through Cal OES by Oct 6, 2026', { size: 34, cls: 'blu', lw: 180 })], { gap: 30 }),
      ]),
      art: { title: 'What MS-ISAC membership includes (Cal OES sponsorship page)', lang: 'text', body: '- threat intelligence products, also by STIX/TAXII and MISP\n- 24x7x365 security operations center and its alerts\n- incident response and forensics, as resources allow\n- malicious domain blocking and reporting (MDBR)\n- breached-credential and dark web monitoring\n- weekly malicious IP and domain lists' },
    });

    const FED = [
      { t: 'Jan 2025 to Jan 2026', s: 'CISA loses about 1,000 staff, a third of its workforce', sub: 'it began rehiring in spring 2026' },
      { t: 'Sept 30, 2025', s: 'Federal MS-ISAC funding ends' },
      { t: 'Sept 30, 2026', s: 'State and Local Cybersecurity Grant Program lapses, its third lapse since September 2025' },
      { t: 'Oct 1, 2026', s: 'CIRCIA final rule goes to the White House for review' },
      { t: 'Dec 12, 2026', s: 'Stopgap law funds CISA and extends CISA 2015 information-sharing protections', sub: 'both now run to March 19, 2027' },
      { t: 'Dec 31, 2026', s: 'Cal-CSIC\'s report to the Legislature on SLCGP spending for fiscal year 2024-25 due' },
    ];
    st({
      text: 'Federal cyber support for state and local governments shrank or became uncertain between 2025 and December 2026[^fnn][^cisamsisac][^fdd][^insidepriv][^hr1520][^gc8586].',
      title: 'Federal support, 2025 to 2027',
      state: { upto: 5 },
      controls: [{ k: 'upto', type: 'range', min: 0, max: 5, step: 1, label: 'Events shown' }],
      calc: (s) => ({ last: FED[s.upto].s }),
      cap: 'Latest shown: **{last}**.',
      draw: (f, s) => Timeline(FED, { upto: s.upto, on: s.upto, width: 440 }),
      note: 'CISA 2015 is the Cybersecurity Information Sharing Act of 2015, which protects organizations from liability when they share threat indicators; it is not the agency.',
    });

    st({
      text: 'The [[circia]] rule is not in force in December 2026: the final rule has been under White House review since October 1, 2026, so reports to [[cisa]] remain voluntary[^insidepriv][^meritalk].',
      title: 'CIRCIA: what it will require once in force',
      draw: () => Doc('CIRCIA status, December 2026', [
        { s: 'Will require: covered critical infrastructure entities report covered cyber incidents (substantial ones) to CISA within 72 hours.', b: true },
        { s: 'Will require: report ransom payments within 24 hours.', b: true },
        '',
        { s: 'Status: final rule sent to the White House Office of Information and Regulatory Affairs on October 1, 2026; not published by mid-November.', cls: 'acc' },
        'CISA updated its voluntary incident reporting form on November 9, 2026.',
      ], { width: 440, icon: 'doc', tag: 'not in force', tagCls: 'acc' }),
    });
    q({
      q: 'A county IT director says: "CIRCIA means we have to report to CISA within 72 hours." Is that right in December 2026?',
      choices: ['Yes, CIRCIA has applied since 2022', 'No: the final rule is not in force yet, so reporting to CISA is voluntary', 'No: CIRCIA applies only to state entities'],
      a: 1,
      why: 'Congress passed CIRCIA in 2022, but its reporting duties start only when CISA\'s final rule takes effect, and that rule was still under White House review in late 2026[^insidepriv][^meritalk].',
      hints: ['The law passed in 2022; its duties wait for the rule.', '', 'CIRCIA covers critical infrastructure entities, not only state agencies.'],
    });

    // ------------------------------------------------------------ details
    ch('Details: delays, vendors and fine print', { detail: true });
    st({
      text: 'A breach notice may wait while police say it would impede a criminal investigation, and a business may also take the time needed to find the scope of the breach and secure its systems[^civ29][^civ82].',
      title: 'Allowed reasons to delay a notice',
      draw: () => Table([['Reason', 'Agencies (1798.29)', 'Businesses (1798.82)'], ['Police say notice would impede an investigation', 'Allowed; notify once police agree', 'Allowed; notify promptly once police agree'], ['Time to find the scope and restore the system', 'Allowed', 'Allowed, as an exception to the 30-day limit'], ['Waiting to finish the full investigation', { s: 'Not allowed', cls: 'acc' }, { s: 'Not allowed', cls: 'acc' }]], { colW: [170, 135, 135] }),
    });

    st({
      text: 'A vendor that holds personal information for someone else must tell the data\'s owner immediately, and the owner then notifies the people affected[^civ29][^civ82].',
      title: 'A payroll vendor breach at Alder County (made-up)',
      frames: [
        { cap: 'The payroll vendor finds that an attacker copied the county\'s employee records.' },
        { cap: 'The vendor tells Alder County immediately; the data belongs to the county.' },
        { cap: 'Alder County, as the owner and a local agency, sends each employee a "Notice of Data Breach" under 1798.29.' },
        { cap: 'More than 500 employees are affected, so the county also sends a sample copy to the Attorney General.' },
      ],
      draw: (f) => Seq([['Vendor', null, 'server'], ['Alder County', null, 'gov'], ['Employees', null, 'users'], ['Atty. General', null, 'doc']],
        [{ a: 0, b: 0, self: 'breach found' }, { a: 0, b: 1, label: 'immediately' }, { a: 1, b: 2, label: 'notice' }, { a: 1, b: 3, label: 'sample copy' }], f, { gx: 118 }),
    });

    st({
      text: 'Cal-CSIRS records are confidential and exempt from the Public Records Act, and state law requires Cal-CSIC to publish an AI Cybersecurity Collaboration Playbook by January 1, 2027 that will make state AI vendors share threat information[^simm][^gc8586].',
      title: 'Two more provisions',
      draw: () => V([
        Doc('SIMM 5340-A', ['All Cal-CSIRS information is "Confidential and Exempt" and not subject to the Public Records Act (Government Code 7929.210(a)).'], { width: 440, icon: 'lock' }),
        Doc('Government Code 8586.5(g), added by AB 979', ['Cal-CSIC must create an AI Cybersecurity Collaboration Playbook on or before January 1, 2027.', 'Contractors and vendors that provide AI services to the state must share threat information under it, and the shared indicators stay confidential.'], { width: 440, icon: 'robot', tag: 'due Jan 1, 2027', tagCls: 'blu' }),
      ], { gap: 12 }),
    });
    q({ q: 'Interview question: a county CIO asks, "Who do we call first if ransomware hits tonight?" Answer in three sentences.', a: 'Call your incident response lead and cut the infected systems off the network, then report to Cal-CSIC through Cal OES at (916) 636-2997 and to the FBI field office; those reports are voluntary for a county but bring help. Do not wipe machines or pay before talking to them, and preserve logs. If residents\' personal information was taken, Civil Code 1798.29 requires notices without unreasonable delay, and a sample to the Attorney General if more than 500 people are affected.', why: 'A county is not bound by SIMM 5340-A, so its reports are voluntary, but its breach-notice duty is not[^caloescyber][^civ29].' });
  },
});
