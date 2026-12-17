// Sharing threat information: TLP 2.0, the laws that protect and limit sharing, STIX 2.1 and TAXII 2.1, indicator decay and who shares with whom.
LESSON({
  id: 'sharing',
  track: 'respond',
  title: 'Sharing information: TLP, STIX and the law',
  minutes: 40,
  card: 'How far a TLP label lets you forward something, which laws protect sharing and which limit it, how STIX and TAXII carry indicators between machines, and why old indicators do harm.',
  summary: 'What a public agency may share, with whom, how fast and in what format: the TLP 2.0 labels, CISA 2015 and other legal protections and limits, STIX 2.1 objects sent over TAXII, indicators that go stale, and the organizations that share with each other.',
  keyPoints: [
    'A [[tlp|TLP]] label says how far each recipient may pass information on: TLP:RED to no one, TLP:AMBER+STRICT within their organization, TLP:AMBER also to its clients who need it, TLP:GREEN within their community but never publicly, TLP:CLEAR to anyone[^first].',
    '[[cisa2015|CISA 2015]] lets state and local governments share cyber threat indicators "notwithstanding any other provision of law", exempts what they share from state public records laws and protects public utilities from lawsuits. Remove unrelated personal information first. The law now expires on March 19, 2027[^usc1503][^usc1505][^meritalk].',
    'TLP labels are not legal protections and do not decide records requests[^first]; CISA 2015, [[pcii|PCII]] status and California\'s information security exemption can. Under [[cfr23|28 CFR Part 23]], federally funded police intelligence systems need reasonable suspicion of crime to keep data on a person[^pcii][^cpra][^cfr233][^cfr2320].',
    'Send indicators as [[stix|STIX]] 2.1 objects, such as indicator, malware and threat actor linked by relationships, over [[taxii|TAXII]], with a TLP marking on each object and an end date (valid_until) on each indicator, so partners\' tools can act on them without retyping[^stix][^taxii].',
    'Attackers change IP addresses and file hashes cheaply and their behavior rarely, so share behavior where you can, and give every indicator an end date after which partners stop acting on it[^bianco][^stix].',
    'Send information as well as receiving it: [[msisac|MS-ISAC]] has charged fees since federal funding ended in 2025, and since 2026 California has paid for qualifying public agencies\' membership; CISA\'s [[ais|AIS]] is free; and a California Department of Technology guide says "Passive membership is not sharing"[^cisfaq][^caloes][^ais][^cdtguide].',
  ],
  defs: {
    taxii: ['TAXII', 'protocol', 'Trusted Automated Exchange of Intelligence Information: an OASIS standard for exchanging threat intelligence over HTTPS. Version 2.1 (June 2021) lets a client pull STIX objects from a server\'s collections.'],
    cisa2015: ['CISA 2015', 'US federal law', 'The Cybersecurity Information Sharing Act of 2015 (6 U.S.C. 1501–1510). It authorizes sharing of cyber threat indicators and defensive measures and gives those who share legal protections. It is a law, not the agency also called CISA.'],
    pcii: ['PCII', 'legal protection', 'Protected Critical Infrastructure Information: information about critical infrastructure that is voluntarily shared with CISA and that CISA validates. It is then protected from disclosure under FOIA and state and local disclosure laws, and from use in regulatory proceedings and civil actions.'],
    cfr23: ['28 CFR Part 23', 'US federal regulation', 'The federal rules for criminal intelligence systems run with Omnibus Crime Control Act grants: information about a person may be kept only on reasonable suspicion of criminal conduct, and each record must be reviewed within five years.'],
    cpra: ['CPRA', 'California law', 'The California Public Records Act (Government Code 7920.000 and following): anyone may ask a state or local agency for its records, and the agency must release them unless a specific exemption applies.'],
    foia: ['FOIA', 'US federal law', 'The Freedom of Information Act (5 U.S.C. 552): anyone may request records from federal agencies, which must release them unless an exemption applies. California\'s equivalent for state and local records is the CPRA.'],
    pii: ['personal information', 'data', 'Information about a specific person or that identifies one, such as a name, a personal email address or a home address. CISA 2015 requires removing it before sharing when it is not directly related to the threat.'],
    ais: ['AIS', 'CISA service', 'Automated Indicator Sharing: CISA\'s free service for exchanging machine-readable cyber threat indicators in STIX over TAXII. It is the federal channel that carries CISA 2015\'s protections for sharing with the government.'],
    sar: ['SAR', 'report', 'Suspicious activity report: a record of observed behavior that may indicate a crime or terrorism, written by police, fusion centers or the public. Cyber SARs with only a criminal link go to the FBI\'s eGuardian system.'],
    eguardian: ['eGuardian', 'FBI system', 'The FBI\'s system for sharing suspicious activity reports with law enforcement agencies. Cyber SARs that have only a criminal link are entered there.'],
    client: ['TLP client', 'TLP term', 'Under TLP 2.0, a person or entity that receives cybersecurity services from an organization, such as a city whose network a county security team monitors. TLP:AMBER information may go to clients who need it; TLP:AMBER+STRICT may not.'],
    community: ['TLP community', 'TLP term', 'Under TLP 2.0, a group who share common goals, practices and informal trust, such as all water utility security staff in a state. If the source does not name a community, it means the cybersecurity and defense community.'],
    chatham: ['Chatham House Rule', 'meeting rule', 'A meeting rule: participants may use what they hear but may not reveal who said it or who attended. FIRST says TLP is distinct from it but can be used with it.'],
    json: ['JSON', 'data format', 'JavaScript Object Notation: a text format for data made of named values in braces, lists in square brackets, strings in double quotes, numbers and true or false. STIX 2.1 objects are written in JSON.'],
    sdo: ['STIX object', 'data structure', 'One item in STIX 2.1, such as an indicator, malware, threat actor or relationship. Each has a type, an id, created and modified times, and its own required properties.'],
    bundle: ['STIX bundle', 'data structure', 'A JSON wrapper that carries a set of STIX objects in one message. The spec says objects in the same bundle are not related by being there; a relationship object links them.'],
    pattern: ['STIX pattern', 'detection language', 'The text inside an indicator that describes what to look for, written in the STIX patterning language, such as [ipv4-addr:value = \'198.51.100.23\'].'],
    marking: ['marking definition', 'STIX object', 'A STIX object that states a handling rule, such as a TLP label. Other objects point to it by id in their object_marking_refs property.'],
    validuntil: ['valid_until', 'STIX property', 'The optional property of a STIX indicator that gives the time after which it should no longer be treated as a sign of the threat. If it is missing, there is no end date.'],
    sighting: ['sighting', 'STIX object', 'A STIX object saying that something, such as an indicator, was seen, with optional counts and first and last times seen. It tells partners that an indicator is active.'],
    uuid: ['UUID', 'identifier', 'Universally unique identifier: a 128-bit number written as 36 characters, such as 9cb9f773-c92e-42f7-900c-749713ddc7f9. Random version 4 UUIDs almost never repeat, so no central registry is needed.'],
    api: ['API', 'software interface', 'Application programming interface: a set of addresses and rules that lets one program ask another for data or actions. A TAXII server offers its collections through API roots.'],
    pain: ['Pyramid of Pain', 'model', 'David Bianco\'s 2013 diagram (updated in 2014) ranking indicator types by how much it costs an attacker when defenders detect and block them: file hashes, IP addresses and domain names at the bottom, behavior (TTPs) at the top.'],
    kql: ['KQL', 'query language', 'Kusto Query Language: the language for searching logs in Microsoft Sentinel and Microsoft Defender XDR. A query starts with a table name and pipes it through filters, such as `| where RemoteIP == "198.51.100.23"`.'],
    hash: ['file hash', 'identifier', 'A fixed-length fingerprint of a file computed with a function such as SHA-256. Changing even one bit of the file gives a completely different hash.'],
    domain: ['domain name', 'internet name', 'A name such as alder-county.example that the Domain Name System translates into IP addresses. Attackers register cheap domains for phishing links and malware servers.'],
  },
  sources: {
    first: { t: 'Traffic Light Protocol (TLP): FIRST Standards Definitions and Usage Guidance, Version 2.0', by: 'FIRST', d: '2022-08', u: 'https://www.first.org/tlp/' },
    usc1501: { t: '6 U.S. Code 1501: Definitions (Cybersecurity Information Sharing Act of 2015)', by: 'Legal Information Institute, Cornell Law School', u: 'https://www.law.cornell.edu/uscode/text/6/1501' },
    usc1503: { t: '6 U.S. Code 1503: Authorizations for preventing, detecting, analyzing, and mitigating cybersecurity threats', by: 'Legal Information Institute, Cornell Law School', u: 'https://www.law.cornell.edu/uscode/text/6/1503' },
    usc1504: { t: '6 U.S. Code 1504: Sharing of cyber threat indicators and defensive measures with the Federal Government', by: 'Legal Information Institute, Cornell Law School', u: 'https://www.law.cornell.edu/uscode/text/6/1504' },
    usc1505: { t: '6 U.S. Code 1505: Protection from liability', by: 'Legal Information Institute, Cornell Law School', u: 'https://www.law.cornell.edu/uscode/text/6/1505' },
    usc1510: { t: '6 U.S. Code 1510: Effective period', by: 'Legal Information Institute, Cornell Law School', u: 'https://www.law.cornell.edu/uscode/text/6/1510' },
    ais: { t: 'Automated Indicator Sharing (AIS), with November 2026 update on CISA 2015', by: 'Cybersecurity and Infrastructure Security Agency', d: '2026-11', u: 'https://www.cisa.gov/topics/cyber-threats-and-advisories/information-sharing/automated-indicator-sharing-ais' },
    meritalk: { t: 'Trump Signs Funding Bill Extending CISA 2015, TMF Authorization', by: 'Lisbeth Perez, MeriTalk', d: '2026-12-14', u: 'https://www.meritalk.com/articles/trump-signs-funding-bill-extending-cisa-2015-tmf-authorization/' },
    dwt: { t: 'Congress Extends CISA 2015 Through September 2026', by: 'Michael T. Borgia and Andrew M. Lewis, Davis Wright Tremaine', d: '2026-02-05', u: 'https://www.dwt.com/blogs/privacy--security-law-blog/2026/02/congress-extends-cisa-2015-thru-september' },
    hr1520: { t: 'H.R. 1520 (enrolled bill), Division E, Sec. 105: Cybersecurity Information Sharing Act of 2015', by: 'US Congress, published by GovInfo', d: '2026-12-12', u: 'https://www.govinfo.gov/content/pkg/BILLS-119hr1520enr/html/BILLS-119hr1520enr.htm' },
    meritalk2: { t: 'House GOP Seeks New Path to NDAA Passage After 2 Failed Votes', by: 'Lisbeth Perez, MeriTalk', d: '2026-12-16', u: 'https://www.meritalk.com/articles/house-gop-seeks-new-path-to-ndaa-passage-after-2-failed-votes/' },
    pcii: { t: 'Protected Critical Infrastructure Information (PCII) Program', by: 'Cybersecurity and Infrastructure Security Agency', u: 'https://www.cisa.gov/resources-tools/programs/protected-critical-infrastructure-information-pcii-program' },
    cfr233: { t: '28 CFR 23.3: Applicability', by: 'Legal Information Institute, Cornell Law School', u: 'https://www.law.cornell.edu/cfr/text/28/23.3' },
    cfr2320: { t: '28 CFR 23.20: Operating principles', by: 'Legal Information Institute, Cornell Law School', u: 'https://www.law.cornell.edu/cfr/text/28/23.20' },
    cpra: { t: 'California Government Code section 7929.210 (information security records)', by: 'California Legislative Information', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=7929.210' },
    bja: { t: 'Cyber Integration for Fusion Centers: An Appendix to the Baseline Capabilities for State and Major Urban Area Fusion Centers', by: 'Global Justice Information Sharing Initiative and Bureau of Justice Assistance, US Department of Justice', d: '2015-05', u: 'https://bja.ojp.gov/sites/g/files/xyckuh186/files/media/document/cyber_integration_for_fusion_centers.pdf' },
    stix: { t: 'STIX Version 2.1, OASIS Standard', by: 'OASIS Cyber Threat Intelligence Technical Committee', d: '2021-06-10', u: 'https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html' },
    taxii: { t: 'TAXII Version 2.1, OASIS Standard', by: 'OASIS Cyber Threat Intelligence Technical Committee', d: '2021-06-10', u: 'https://docs.oasis-open.org/cti/taxii/v2.1/os/taxii-v2.1-os.html' },
    tlp2stix: { t: 'An extension definition for TLP 2.0 data markings (with the marking-definition ids)', by: 'Rich Piazza (MITRE), OASIS CTI Technical Committee', d: '2022-12-03', u: 'https://groups.oasis-open.org/communities/community-home/digestviewer/viewthread?CommunityKey=c6c33da0-d1ee-42dd-9427-018dc7d32277&GroupId=2941&MessageKey=90f03e5a-9c9f-42de-bea0-39d50712ab5c' },
    opencti: { t: 'fix(markings): resolve the OASIS TLP 2.0 marking-definition ids to the built-in TLP markings (issue 20136)', by: 'OpenCTI project, GitHub', d: '2026-11-18', u: 'https://github.com/OpenCTI-Platform/opencti/issues/20136' },
    bianco: { t: 'The Pyramid of Pain', by: 'David J. Bianco', d: '2013-03-01', u: 'https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html' },
    fbicyber: { t: 'Cyber: Respond and report', by: 'Federal Bureau of Investigation', u: 'https://www.fbi.gov/investigate/cyber' },
    cisfaq: { t: 'MS-ISAC Membership FAQ', by: 'Center for Internet Security', u: 'https://www.cisecurity.org/ms-isac/ms-isac-membership-faq' },
    caloes: { t: 'Multi-State Information Sharing and Analysis Center: Strengthening California\'s Cybersecurity', by: 'Cal OES News', d: '2026-04-17', u: 'https://www.news.caloes.ca.gov/multi-state-information-sharing-and-analysis-center-strengthening-californias-cybersecurity/' },
    caloes2: { t: 'Cybersecurity Awareness Month 2026', by: 'Cal OES News', d: '2026-10-06', u: 'https://www.news.caloes.ca.gov/cybersecurity-awareness-month-2026/' },
    cdtguide: { t: 'Defending at the Speed of AI: Cal-Secure 2.0 Implementation Guide for Public Sector CIOs (Area 12)', by: 'California Department of Technology', d: '2026-06', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/06/CA_Defending_at_Speed_of_AI_Implementation_Guide.pdf' },
  },
  build(ch, st, q) {
    // ---------- TLP 2.0 ----------
    // levels from the outside in: a label allows every ring at or inside its own
    const TL = {
      clear: { n: 'TLP:CLEAR', lv: 0, band: 'Anyone, including the public' },
      green: { n: 'TLP:GREEN', lv: 1, band: 'Your community' },
      amber: { n: 'TLP:AMBER', lv: 2, band: 'Your organization\'s clients' },
      strict: { n: 'TLP:AMBER+STRICT', lv: 3, band: 'Your organization' },
      red: { n: 'TLP:RED', lv: 4, band: 'The people who received it' },
    };
    const BYLV = ['clear', 'green', 'amber', 'strict', 'red'];
    const RCP = {
      mgr: { lv: 3, s: 'Your manager', long: 'your manager, who was not on the email' },
      client: { lv: 2, s: 'A city you protect (client)', long: 'a small city whose network your county team monitors (a client)' },
      peer: { lv: 1, s: 'A neighboring water district', long: 'the security lead of a neighboring water district (your community)' },
      pub: { lv: 0, s: 'The county website', long: 'the county\'s public website' },
    };
    const VERD = {
      red: () => 'No. TLP:RED is "for the eyes and ears of individual recipients only"; you need the source\'s permission to share it with anyone, even your manager.',
      strict: (r) => (r === 'mgr' ? 'Yes, if your manager needs it to act: TLP:AMBER+STRICT allows sharing within your organization only.' : 'No. TLP:AMBER+STRICT stops at your organization, so clients and everyone outside are excluded. Ask the source.'),
      amber: (r) => (r === 'mgr' ? 'Yes, on a need-to-know basis: TLP:AMBER covers your organization and its clients.' : r === 'client' ? 'Yes, on a need-to-know basis: TLP:AMBER includes clients so they can protect themselves.' : r === 'peer' ? 'No. The district is neither your organization nor your client. Ask the source, for example for a TLP:GREEN version.' : 'No. TLP:AMBER stops at your organization and its clients.'),
      green: (r) => (r === 'pub' ? 'No. TLP:GREEN may not go through publicly accessible channels, and a public website is one.' : 'Yes: TLP:GREEN may go to peers and partner organizations within your community.'),
      clear: () => 'Yes: TLP:CLEAR has no limit on disclosure, subject to standard copyright rules.',
    };
    const ok = (lab, r) => RCP[r].lv >= TL[lab].lv;
    const Rings = (lab, r) => {
      const W = 400, Hh = 316, dx = 14, sh = 50, bot = 10, L = TL[lab].lv;
      return Raw(W, Hh, (x, y) => {
        let s = '';
        BYLV.forEach((k, i) => {
          const rx = x + i * dx, ry = y + i * sh, rw = W - 2 * i * dx, rh = Hh - i * sh - i * bot;
          const inside = i >= L;
          s += i === L ? `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="10" class="cl blu"/>` : `<rect x="${rx + 1}" y="${ry + 1}" width="${rw - 2}" height="${rh - 2}" rx="10" fill="none" class="ln" style="stroke-width:1"/>`;
          s += `<text x="${rx + 12}" y="${ry + 20}" font-size="12.5" class="bold ${inside ? 'bluT' : 'dim'}">${esc(TL[k].band)}</text>`;
          const p = Pill(TL[k].n, { size: 11, cls: k === lab ? 'blu' : ' ', set: ['lab', k] });
          s += p.d(rx + rw - p.w - 8, ry + 6);
          const who = Object.keys(RCP).find((q) => RCP[q].lv === i);
          if (who) {
            const sel = who === r, cls = sel ? (ok(lab, who) ? 'blu' : 'acc') : ' ';
            const pp = Pill((sel ? (ok(lab, who) ? '✓ ' : '✗ ') : '') + RCP[who].s, { size: 11.5, cls, set: ['r', who] });
            s += pp.d(rx + 12, ry + 26);
          } else if (i === 4) {
            s += Pill('You and the other named recipients', { size: 11.5, cls: 'ink' }).d(rx + 12, ry + 30);
          }
        });
        return s;
      });
    };
    const FIRSTDEF = [
      'TLP:RED = For the eyes and ears of individual recipients only, no further disclosure.',
      'In the context of a meeting, for example, TLP:RED information is limited to those present at the meeting.',
      'TLP:AMBER = Limited disclosure, recipients can only spread this on a need-to-know basis within their organization and its clients.',
      'Note that TLP:AMBER+STRICT restricts sharing to the organization only.',
      'TLP:GREEN = Limited disclosure, recipients can spread this within their community.',
      'Recipients may share TLP:GREEN information with peers and partner organizations within their community, but not via publicly accessible channels.',
      'TLP:CLEAR = Recipients can spread this to the world, there is no limit on disclosure.',
      'If a recipient needs to share information more widely than indicated by the TLP label it came with, they must obtain explicit permission from the source.',
    ];
    const DEFHL = { red: [0, 1], strict: [3], amber: [2], green: [4, 5], clear: [6] };

    ch('TLP: how far information may travel');
    st({
      text: 'A [[tlp|TLP]] 2.0 label sets how far a recipient may pass information on: TLP:RED stops at the people who received it, TLP:AMBER+STRICT at their organization, TLP:AMBER at its [[client|clients]], TLP:GREEN at their [[community|community]], and TLP:CLEAR nowhere[^first].',
      title: 'Can you forward it? (pick a label and a recipient; you work on a county security team)',
      state: { lab: 'amber', r: 'peer' },
      controlsTop: true,
      controls: [
        { k: 'lab', type: 'choice', label: 'Label', options: [['red', 'RED'], ['strict', 'AMBER+STRICT'], ['amber', 'AMBER'], ['green', 'GREEN'], ['clear', 'CLEAR']] },
        { k: 'r', type: 'choice', label: 'Send to', options: [['mgr', 'Your manager'], ['client', 'A client'], ['peer', 'A water district'], ['pub', 'The website']] },
      ],
      calc: (s) => ({ v: VERD[s.lab](s.r) }),
      draw: (f, s) => Rings(s.lab, s.r),
      cap: (s) => `Forward ${TL[s.lab].n} to ${RCP[s.r].long}? ${s.v} The blue area is everyone the label allows[^first].`,
      art: { title: 'TLP 2.0 definitions (FIRST, exact wording)', lang: 'text', body: FIRSTDEF.join('\n'), hl: (s) => DEFHL[s.lab].concat(ok(s.lab, s.r) ? [] : [7]) },
    });

    const MED = {
      email: ['Email', [{ s: 'Subject: TLP:AMBER Invoice phishing wave against county payroll', b: true, cls: 'blu' }, '', { s: 'TLP:AMBER', b: true, cls: 'blu' }, 'Since 08:10 today, payroll staff in two departments have received invoice emails with a link to invoice-alder-county.example.', { s: 'End of TLP:AMBER text.', b: true, cls: 'blu' }, '', 'Our phone number for questions: 555-0100.']],
      doc: ['Advisory AC-2026-114, page 1', ['Alder County Information Security Office', 'December 17, 2026, 09:40', '', 'Invoice phishing wave against county payroll', 'Sharing: recipients may share this on a need-to-know basis within their organization and its clients.', '', { s: 'TLP:AMBER (page footer, right-justified)', b: true, cls: 'blu' }]],
      chat: ['Chat message', [{ s: 'TLP:GREEN', b: true, cls: 'blu' }, '198.51.100.23 is serving the loader from the invoice emails. Block it at your firewall.', { s: 'End of TLP:GREEN.', b: true, cls: 'blu' }, '', 'Anyone see it at their site yet?']],
    };
    st({
      text: 'Put the label where a reader meets it first: in an email, in the subject line and just before the information; in a document, in the header and footer of every page. Write it in capitals and without spaces, such as TLP:AMBER, and never translate it[^first].',
      title: 'Where the label goes (made-up messages; pick a medium)',
      state: { m: 'email' },
      controls: [{ k: 'm', type: 'choice', label: 'Medium', options: [['email', 'Email'], ['doc', 'Document'], ['chat', 'Chat']] }],
      draw: (f, s) => Doc(MED[s.m][0], MED[s.m][1], { width: 400, size: 13, icon: s.m === 'doc' ? 'doc' : s.m === 'email' ? 'email' : 'chat', tag: s.m === 'doc' ? 'TLP:AMBER' : null, tagCls: 'blu' }),
      cap: (s) => (s.m === 'email' ? 'FIRST asks for the label in the subject line and directly before the information, and for a marker where the labeled text ends when other text follows[^first].' : s.m === 'doc' ? 'In documents, the label goes in the header and footer of each page, in 12-point type or larger, and FIRST recommends right-justifying it[^first].' : 'In chat, as in email, the label comes directly before the information it covers[^first].'),
      art: { title: 'Header of a TLP-marked advisory (made-up)', lang: 'text', body: [
        'TLP:AMBER',
        'ALDER COUNTY INFORMATION SECURITY OFFICE',
        'Advisory AC-2026-114',
        'December 17, 2026, 09:40 PT',
        'Invoice phishing wave against county payroll',
        '',
        'Sharing: TLP:AMBER. Recipients may share',
        'this on a need-to-know basis within their',
        'organization and its clients.',
        'Added restriction from the source: do not',
        'forward the attached email sample.',
        'Questions: security@alder-county.example',
      ].join('\n'), hl: [0, 6, 9] },
      note: 'A source may add restrictions to a label, and recipients must follow them[^first].',
    });

    const ASK = [
      { t: '09:05', s: 'A federal partner sends your district an alert marked TLP:AMBER+STRICT', sub: 'It names your district and two others.' },
      { t: '09:20', s: 'You want to warn the neighboring water district', sub: 'AMBER+STRICT stops at your organization.' },
      { t: '09:25', s: 'You ask the source: what you want to share, with whom, and why' },
      { t: '10:10', s: 'The source sends a TLP:GREEN version without the victims\' names', sub: 'Now you may pass it to peers in your community.' },
    ];
    st({
      text: 'To share more widely than a label allows, a recipient must first get explicit permission from the source[^first]; the source may agree, or may send a new version with less sensitive detail and a wider label.',
      title: 'Widening a label (made-up morning at a water district)',
      draw: (f) => Timeline(ASK, { width: 400, upto: f, on: f }),
      frames: [
        { cap: 'The alert arrives with TLP:AMBER+STRICT: your district may use it, but only inside your own organization[^first].' },
        { cap: 'Your neighbor runs the same modems. The label does not let you warn them, however useful that would be.' },
        { cap: 'You ask the sender. Under TLP 2.0, wider sharing needs the source\'s explicit permission[^first].' },
        { cap: 'The source removes the victims\' names and relabels the alert TLP:GREEN, which you may share within your community.' },
      ],
      art: { title: 'The request to the source (made-up)', lang: 'email', body: [
        'To: alerts@partner.example',
        'Subject: Request to share alert 26-311 more widely',
        '',
        'Your alert 26-311 (TLP:AMBER+STRICT) describes modems that',
        'the neighboring water district also runs. May we share the',
        'indicators and the mitigation with their security lead?',
        'If the victim names must stay restricted, a TLP:GREEN',
        'version without them would let us warn them today.',
      ].join('\n'), hl: [5, 6, 7] },
    });

    const MIS = {
      post: ['A TLP:GREEN list of indicators pasted into a public blocklist on GitHub', 'Not allowed. TLP:GREEN may not go through publicly accessible channels, and a public repository is one.'],
      space: ['An email subject that says "TLP: Amber"', 'Wrong form. Labels must not contain spaces and should be in capitals: TLP:AMBER.'],
      white: ['A 2026 bulletin marked TLP:WHITE', 'Outdated. TLP 2.0, authoritative since August 2022, does not include TLP:WHITE; its label for unlimited sharing is TLP:CLEAR, and FIRST treats only the labels in its standard as valid.'],
      cpra: ['Refusing a public records request only because the email says TLP:AMBER', 'Not a legal basis. FIRST says TLP labels are not intended to affect freedom of information or "sunshine" laws. Look for a legal exemption instead.'],
    };
    st({
      text: 'TLP is a sharing agreement, not a classification or a law: FIRST says it "is not a formal classification scheme" and is not intended to have any effect on freedom of information laws, so a label cannot by itself keep a record from the public[^first].',
      title: 'Four common mistakes (made-up examples; click one)',
      state: { m: 'cpra' },
      draw: (f, s) => V([
        Doc('Which is wrong, and why?', Object.keys(MIS).flatMap((k, i) => [i ? '' : null, { s: MIS[k][0], set: ['m', k], cls: s.m === k ? 'acc' : '', b: s.m === k }].filter((x) => x !== null)), { width: 400, size: 13 }),
        Box(MIS[s.m][1], { w: 400, wrap: 372, size: 13, cls: 'acc' }),
      ], { gap: 10 }),
      cap: 'TLP labels must be written without spaces and should be in capitals. FIRST considers only the four labels in its standard valid[^first].',
      controls: [{ k: 'm', type: 'choice', label: 'Mistake', options: [['post', 'Public post'], ['space', '"TLP: Amber"'], ['white', 'TLP:WHITE'], ['cpra', 'Records request']] }],
    });

    const MEET = {
      red: { use: 'No', name: 'Not set', why: 'TLP:RED information from a meeting is "limited to those present at the meeting", so you may not pass on the content. TLP says nothing about naming speakers; a meeting can add the Chatham House Rule for that.' },
      ch: { use: 'Yes', name: 'No', why: 'Under the Chatham House Rule you may use and repeat what you heard, but you may not reveal who said it or who was there.' },
    };
    st({
      text: 'TLP:RED in a meeting limits the information to the people in the room; the [[chatham|Chatham House Rule]] lets everyone use the information but protects who said it. FIRST says TLP can be used together with the rule[^first].',
      title: 'After a closed briefing: what may you do? (pick the rule)',
      state: { rule: 'red' },
      controls: [{ k: 'rule', type: 'choice', label: 'Meeting rule', options: [['red', 'TLP:RED'], ['ch', 'Chatham House Rule']] }],
      draw: (f, s) => {
        const R = MEET[s.rule], c = (v) => ({ s: v, b: true, cls: v === 'Yes' ? 'blu' : v === 'No' ? 'acc' : '' });
        return V([
          Table([['What you want to do', 'Allowed?'], ['Tell your team what was said', c(R.use)], ['Say who said it', c(R.name)], ['Say who attended', c(R.name)]], { colW: [300, 100], size: 13 }),
          Box(R.why, { w: 400, wrap: 372, size: 13 }),
        ], { gap: 12 });
      },
      cap: 'FIRST describes the Chatham House Rule: "participants are free to use the information received, but neither the identity nor the affiliation of the speaker(s), nor that of any other participant, may be revealed"[^first].',
    });

    q({
      q: 'A partner emails your county security team indicators marked TLP:AMBER. A city whose network your team monitors under contract needs them to block an address. May you forward them?',
      choices: [
        'Yes, if the city needs them: TLP:AMBER covers your organization and its clients.',
        'No: TLP:AMBER means your organization only.',
        'No: only TLP:CLEAR may leave your organization.',
        'Yes, and you may also post them on the county website.',
      ],
      a: 0,
      why: 'Under TLP 2.0, TLP:AMBER allows sharing on a need-to-know basis within the recipient\'s organization and its clients, people or entities that receive cybersecurity services from it. TLP:AMBER+STRICT would exclude the city. No label except TLP:CLEAR allows a public website[^first].',
    });

    // ---------- the law ----------
    ch('The law: what protects sharing and what limits it');
    const WHO = { county: 'A county IT department', district: 'A public water district', company: 'A private company' };
    const TO = { fed: 'CISA, through AIS', isac: 'an ISAC (a nonprofit)' };
    const PROT = (who, to) => {
      const util = who !== 'county';
      return [
        ['Sharing is authorized "notwithstanding any other provision of law"', 'Yes', '1503(c)'],
        ['Exempt from state public records laws', who === 'company' && to === 'isac' ? 'n/a' : 'Yes', to === 'fed' ? '1504(d)(3)' : '1503(d)(4)(B)'],
        ['Exempt from federal FOIA', to === 'fed' ? 'Yes' : 'n/a', '1504(d)(3)'],
        ['No lawsuit may be maintained for the sharing', util ? 'Yes' : 'No', '1505(b)'],
        ['No antitrust violation', util && to === 'isac' ? 'Yes' : 'No', '1503(e)'],
        ['Must first remove unrelated personal information', 'Required', '1503(d)(2)'],
      ];
    };
    st({
      text: '[[cisa2015|CISA 2015]] gives different protections to different sharers: any state or local agency may share cyber threat indicators, but only "private entities", which by definition include governments that run water, power or gas utilities, are protected from lawsuits[^usc1501][^usc1503][^usc1505].',
      title: 'What CISA 2015 gives you (pick who shares and with whom)',
      state: { who: 'district', to: 'isac' },
      controls: [
        { k: 'who', type: 'choice', label: 'Who shares', options: [['county', 'County IT'], ['district', 'Water district'], ['company', 'Company']] },
        { k: 'to', type: 'choice', label: 'With', options: [['fed', 'CISA (AIS)'], ['isac', 'An ISAC']] },
      ],
      draw: (f, s) => Table([['Protection', 'Applies?', '6 U.S.C.']].concat(PROT(s.who, s.to).map(([p, a, l]) => [p, { s: a, b: true, cls: a === 'Yes' ? 'blu' : a === 'No' ? 'acc' : '' }, { s: l, mono: true }])), { colW: [222, 80, 98], size: 12.5 }),
      cap: (s) => `${WHO[s.who]} sharing indicators with ${TO[s.to]}. ${s.who === 'county' ? 'A county IT department is not a "private entity", so the liability protection does not cover it[^usc1501].' : s.who === 'company' ? 'A private company is a "private entity" by definition[^usc1501].' : 'A public water district counts as a "private entity" because it performs utility services[^usc1501].'}${s.to === 'fed' && s.who !== 'county' ? ' For sharing with the federal government, the liability protection requires sharing through the DHS capability and process; AIS is its automated channel[^usc1505][^usc1504][^ais].' : ''}`,
      art: { title: 'CISA 2015, key sentences (6 U.S.C., exact wording)', lang: 'text', body: [
        '1501(15)(B): The term "private entity" includes a State, tribal, or local government performing utility services, such as electric, natural gas, or water services.',
        '1503(c)(1): a non-Federal entity may, for a cybersecurity purpose and consistent with the protection of classified information, share with, or receive from, any other non-Federal entity or the Federal Government a cyber threat indicator or defensive measure.',
        '1503(d)(4)(B): A cyber threat indicator or defensive measure shared by or with a State, tribal, or local government ... shall be ... exempt from disclosure under any provision of State, tribal, or local freedom of information law, open government law, open meetings law, open records law, sunshine law, or similar law',
        '1505(b): No cause of action shall lie or be maintained in any court against any private entity, and such action shall be promptly dismissed, for the sharing or receipt of a cyber threat indicator or defensive measure',
        '1505(c): Nothing in this subchapter shall be construed ... to create ... a duty to share a cyber threat indicator or defensive measure',
      ].join('\n'), hl: (s) => (s.who === 'county' ? [1, 2] : s.who === 'company' ? [1, 3] : [0, 3]) },
      note: 'The antitrust exemption covers exchanges between two or more private entities; a federal agency is not one[^usc1503]. This step explains the statute; it is not legal advice for a specific case.',
    });

    const RAW = [
      ['reported_by', 'payroll.clerk3@alder-county.example', 'remove'],
      ['recipients', '14 county staff addresses', 'remove'],
      ['typed_password', 'yes, account reset at 08:40', 'remove'],
      ['sender', 'billing@invoice-alder-county.example', 'keep'],
      ['subject', 'Overdue invoice 4471', 'keep'],
      ['link', 'https://invoice-alder-county.example/pay', 'keep'],
      ['sending_ip', '198.51.100.23', 'keep'],
    ];
    st({
      text: 'Before sharing an indicator, CISA 2015 requires removing information that is not directly related to the threat and that you know identifies a specific person, such as the targeted employee\'s email address; keep what defenders need, such as the attacker\'s sender address and link[^usc1503].',
      title: 'A phishing report before and after review (made-up)',
      state: { scrub: false },
      controls: [{ k: 'scrub', type: 'toggle', label: 'Remove unrelated personal information' }],
      draw: (f, s) => Table([['Field', s.scrub ? 'Value as shared' : 'Value in the raw report']].concat(RAW.map(([k, v, a]) => [{ s: k, mono: true }, { s: s.scrub && a === 'remove' ? '[removed]' : v, cls: a === 'remove' ? (s.scrub ? 'blu' : 'acc') : '' }])), { colW: [124, 276], size: 11.5 }),
      cap: (s) => (s.scrub ? 'The shared version keeps the sender, subject, link and sending address, which partners can search for and block, and drops who was targeted and who typed a password[^usc1503].' : 'Red rows are personal information about county employees. They do not help a partner detect the attack, so they must come out before sharing[^usc1503].'),
      art: { title: 'The phishing report as JSON (made-up; the toggle removes personal data)', lang: 'json', body: (s) => JSON.stringify(Object.fromEntries(RAW.filter((r) => !s.scrub || r[2] === 'keep').map(([k, v]) => [k, v])), null, 2) },
    });

    const LAW = [
      { t: 'Dec 18, 2015', s: 'CISA 2015 enacted with a sunset on September 30, 2025' },
      { t: 'Oct 1, 2025', s: 'The law lapses during the government shutdown', sub: 'Until November 12, 2025.' },
      { t: 'Nov 12, 2025', s: 'Revived until January 30, 2026' },
      { t: 'Jan 31, 2026', s: 'Lapses again, until February 3', sub: 'Revived on February 3 until September 30, 2026.' },
      { t: 'Sep 2, 2026', s: 'Extended to December 11, 2026' },
      { t: 'Dec 12, 2026', s: 'Extended to March 19, 2027', sub: 'The House and Senate versions of the FY2027 defense bill (NDAA) would both extend it to 2036; neither had passed by December 16.' },
    ];
    st({
      text: 'CISA 2015\'s protections depend on Congress renewing the law: it has lapsed more than once since its 2025 sunset and now runs only to March 19, 2027, but anything shared while it was in effect stays protected[^usc1510][^ais][^hr1520].',
      title: 'CISA 2015: sunset, lapses and extensions',
      draw: (f) => Timeline(LAW, { width: 400, upto: f, on: f }),
      frames: [
        { cap: 'The law was written to expire after ten years, on September 30, 2025[^usc1510].' },
        { cap: 'Congress missed the deadline, and the law stayed lapsed until November 12, 2025[^dwt].' },
        { cap: 'The bill that ended the shutdown revived the law, but only until January 30, 2026[^dwt].' },
        { cap: 'A short partial shutdown caused a second lapse, from January 31 to February 3, 2026[^dwt][^ais].' },
        { cap: 'A September stopgap funding bill moved the end date to December 11, 2026[^ais].' },
        { cap: 'A bill signed on December 12 extended the law to March 19, 2027[^hr1520][^meritalk]. CISA says indicators shared in accordance with the law before December 11, 2026 are covered, even during the lapses[^ais]. The House and Senate defense bills would extend it to 2036, but neither had passed by December 16[^meritalk2].' },
      ],
      art: { title: '6 U.S.C. 1510(b), exact wording', lang: 'text', body: 'With respect to any action authorized by this subchapter or information obtained pursuant to an action authorized by this subchapter, which occurred before the date on which the provisions referred to in subsection (a) cease to have effect, the provisions of this subchapter shall continue in effect.' },
    });

    const REC = {
      tlp: ['A vendor\'s outage email marked TLP:AMBER, with no indicators', 'TLP alone does not give an exemption. The agency must find one in law, such as the CPRA\'s information security exemption if release would increase the risk of attack.', 'first'],
      ind: ['Indicators the county received from its ISAC under CISA 2015', 'Exempt: CISA 2015 makes indicators shared by or with a state or local government exempt from state open records laws.', 'usc1503'],
      pcii: ['The copy of the district\'s SCADA risk assessment that CISA validated as PCII', 'Protected: validated PCII is shielded from FOIA and from state and local disclosure laws.', 'pcii'],
      vuln: ['The county\'s own list of unpatched internet-facing servers', 'May be withheld under Government Code 7929.210 if, on the facts of the particular case, release would reveal vulnerabilities or otherwise increase the potential for an attack.', 'cpra'],
    };
    st({
      text: 'When a [[cpra|public records]] request arrives, a TLP label does not decide the answer: the answer comes from a law, such as CISA 2015 for shared indicators, [[pcii|PCII]] for validated infrastructure information, or California\'s exemption for information security records[^first][^usc1503][^pcii][^cpra].',
      title: 'A records request arrives (made-up records; pick one)',
      state: { rec: 'tlp' },
      controls: [{ k: 'rec', type: 'choice', label: 'Record', options: [['tlp', 'TLP:AMBER email'], ['ind', 'Shared indicators'], ['pcii', 'PCII copy'], ['vuln', 'Unpatched list']] }],
      draw: (f, s) => V([
        Doc('Public records request (made-up)', ['"All records about cyber threats received or sent by the county since July 1, 2026."', '', { s: REC[s.rec][0], b: true, cls: 'blu' }], { width: 400, size: 13, icon: 'doc' }),
        Box(REC[s.rec][1], { w: 400, wrap: 372, size: 13, cls: s.rec === 'tlp' ? 'acc' : '' }),
      ], { gap: 10 }),
      cap: (s) => `The answer depends on what the record contains[^${REC[s.rec][2]}]. Agencies decide such requests with their counsel; this step only shows which law to look at.`,
      art: { title: 'California Government Code 7929.210(a), exact wording', lang: 'text', body: 'Nothing in this division requires the disclosure of an information security record of a public agency, if, on the facts of the particular case, disclosure of that record would reveal vulnerabilities to, or otherwise increase the potential for an attack on, an information technology system of a public agency.' },
    });

    const CI = {
      ips: ['A list of attacker IP addresses and file hashes', 'Indicators that do not identify a suspect are usually not criminal intelligence about a person. Share them as indicators through your ISAC or AIS.', 'blu'],
      suspect: ['A former contractor whom logs tie to the changed PLC program', 'If the logs give a trained officer a basis to believe he may be involved in a crime (reasonable suspicion), the record may be kept. Share it only on a need and right to know, and review it within five years.', 'blu'],
      activist: ['Posts by a local group criticizing the water district, with no sign of a crime', 'May not be collected: the rules bar recording political, religious or social views unless they directly relate to criminal conduct.', 'acc'],
      sar: ['A suspicious-activity report about a cyber intrusion with only a criminal link', 'Enter it as a cyber SAR in the FBI\'s eGuardian system; a possible terrorism link goes to the national SAR Data Repository instead.', 'blu'],
    };
    st({
      text: 'Police and fusion-center intelligence files run with federal justice grants must follow [[cfr23|28 CFR Part 23]]: keep information about a person only on reasonable suspicion of criminal conduct, never record political or religious views unrelated to a crime, and review each record within five years[^cfr233][^cfr2320].',
      title: 'Which rule applies? (made-up items; pick one)',
      state: { ci: 'activist' },
      controls: [{ k: 'ci', type: 'choice', label: 'Item', options: [['ips', 'IP list'], ['suspect', 'Suspect'], ['activist', 'Activist posts'], ['sar', 'Cyber SAR']] }],
      draw: (f, s) => V([
        Box(CI[s.ci][0], { w: 400, wrap: 372, size: 13, cls: 'ink' }),
        Arrow({ dir: 'down', len: 26 }),
        Box(CI[s.ci][1], { w: 400, wrap: 372, size: 13, cls: CI[s.ci][2] }),
      ], { gap: 2 }),
      cap: (s) => (s.ci === 'sar' ? 'The 2015 fusion-center guidance sends cyber [[sar|SARs]] with only a criminal link to [[eguardian|eGuardian]] and those with a possible terrorism link to the SAR Data Repository; "cyber attack" is one of 16 reportable behaviors[^bja].' : 'The 2015 fusion-center guidance tells centers to collect and store cyber information in line with privacy law, the Fourth Amendment and 28 CFR Part 23[^bja].'),
      art: { title: '28 CFR 23.20, exact wording (extracts)', lang: 'text', body: [
        '(a) A project shall collect and maintain criminal intelligence information concerning an individual only if there is reasonable suspicion that the individual is involved in criminal conduct or activity and the information is relevant to that criminal conduct or activity.',
        '(b) A project shall not collect or maintain criminal intelligence information about the political, religious or social views, associations, or activities of any individual or any group ... unless such information directly relates to criminal conduct or activity and there is reasonable suspicion that the subject of the information is or may be involved in criminal conduct or activity.',
        '(e) A project or authorized recipient shall disseminate criminal intelligence information only where there is a need to know and a right to know the information in the performance of a law enforcement activity.',
        '(h) ... Information retained in the system must be reviewed and validated for continuing compliance with system submission criteria before the expiration of its retention period, which in no event shall be longer than five (5) years.',
      ].join('\n'), hl: (s) => ({ ips: [0], suspect: [0, 2, 3], activist: [1], sar: [2] })[s.ci] },
    });

    const USE = {
      block: ['A federal agency blocks the address on its own networks', 'Allowed: a cybersecurity purpose.', '1504(d)(5)(A)(i)', true],
      fraud: ['The FBI uses it to investigate computer fraud', 'Allowed: preventing, investigating or prosecuting offenses under 18 U.S.C. 1028–1030 is a listed purpose.', '1504(d)(5)(A)(v)', true],
      fine: ['A state regulator uses it to fine the utility that shared it over lawful activity the indicator reveals', 'Not allowed: a state or local government may not use shared indicators to regulate, including through enforcement actions, the lawful activity of the entity that shared them.', '1503(d)(4)(C)', false],
      other: ['A federal agency uses it for an unrelated tax audit', 'Not allowed: federal agencies may use shared indicators only for the purposes the law lists.', '1504(d)(5)(B)', false],
    };
    st({
      text: 'CISA 2015 also limits what receivers may do: the federal government may use shared indicators only for listed purposes, such as cybersecurity and certain crimes, and a state or local government may not use them to regulate the lawful activity of the sharer, including through enforcement actions[^usc1504][^usc1503].',
      title: 'What may the receiver do with your indicators? (pick a use)',
      state: { use: 'fine' },
      controls: [{ k: 'use', type: 'choice', label: 'Use', options: [['block', 'Block it'], ['fraud', 'Investigate fraud'], ['fine', 'Fine the sharer'], ['other', 'Unrelated audit']] }],
      draw: (f, s) => {
        const u = USE[s.use];
        return V([
          Box(u[0], { w: 400, wrap: 372, size: 13, cls: 'ink' }),
          Arrow({ dir: 'down', len: 26 }),
          Box([u[3] ? '✓ Allowed' : '✗ Not allowed'], { w: 400, size: 14, cls: u[3] ? 'blu' : 'acc', sub: `6 U.S.C. ${u[2]}` }),
        ], { gap: 2 });
      },
      cap: (s) => `${USE[s.use][1]}[^${s.use === 'fine' ? 'usc1503' : 'usc1504'}]`,
      note: 'Section 1503(d)(4)(C) lets shared indicators inform state rules made specifically to prevent or mitigate cybersecurity threats[^usc1503].',
    });

    q({
      q: 'A county IT department and a public water district each share the same indicators with an ISAC under CISA 2015. Which of them does the law protect from lawsuits over the sharing?',
      choices: ['Both', 'Only the county IT department', 'Only the water district', 'Neither: CISA 2015 does not give liability protection'],
      a: 2,
      why: 'The liability protection in 6 U.S.C. 1505 covers "private entities". The definition includes a state or local government performing utility services, such as water, but not a general county department. Both may share; only the district has the lawsuit protection[^usc1501][^usc1505].',
    });
    q({
      q: 'A reporter files a public records request for a TLP:AMBER email your agency received. What decides whether you release it?',
      choices: ['The TLP label: AMBER records are exempt', 'The sender\'s wishes', 'The public records law and its exemptions, such as CISA 2015 or Government Code 7929.210', 'Nothing: all records must be released'],
      a: 2,
      why: 'FIRST says TLP labels are not intended to have any effect on freedom of information or sunshine laws. Whether the email is exempt depends on what it contains and on laws such as CISA 2015 (for shared indicators) or the information security exemption[^first][^usc1503][^cpra].',
    });

    // ---------- STIX and TAXII ----------
    ch('STIX and TAXII: sharing machines can read');
    const MK = {
      CLEAR: 'marking-definition--94868c89-83c2-464b-929b-a1a8aa3c8487',
      GREEN: 'marking-definition--bab4a63c-aed9-4cf5-a766-dfca5abac2bb',
      AMBER: 'marking-definition--55d920b0-5e8b-4f79-9ee9-91f868d9b421',
      'AMBER+STRICT': 'marking-definition--939a9414-2ddd-4d32-a0cd-375ea402b003',
      RED: 'marking-definition--e828b379-4e03-4974-9ac4-e53a884c97c1',
    };
    const TS = '2026-12-15T17:02:11.000Z';
    const ID = {
      ind: 'indicator--9cb9f773-c92e-42f7-900c-749713ddc7f9',
      mal: 'malware--48941c3b-fc12-459a-922b-b47de4ad33d2',
      ta: 'threat-actor--796d6f7b-ac7a-42ce-b33b-1c040ea4b180',
      r1: 'relationship--458b5685-b656-46c9-b9be-9f095c291045',
      r2: 'relationship--7e7db144-8bfb-4071-8848-c83b86023172',
    };
    const base = (k, type, mark) => ({ type, spec_version: '2.1', id: ID[k], created: TS, modified: TS });
    const OBJ = {
      ind: { ...base('ind', 'indicator'), name: 'Phishing link domain', indicator_types: ['malicious-activity'], pattern: "[domain-name:value = 'invoice-alder-county.example']", pattern_type: 'stix', valid_from: '2026-12-15T17:00:00Z', valid_until: '2027-01-15T00:00:00Z', object_marking_refs: [MK.GREEN] },
      mal: { ...base('mal', 'malware'), name: 'Invoice loader', is_family: true, malware_types: ['downloader'], object_marking_refs: [MK.CLEAR] },
      ta: { ...base('ta', 'threat-actor'), name: 'Invoice phishing crew', threat_actor_types: ['crime-syndicate'], object_marking_refs: [MK.GREEN] },
      r1: { ...base('r1', 'relationship'), relationship_type: 'indicates', source_ref: ID.ind, target_ref: ID.mal, object_marking_refs: [MK.GREEN] },
      r2: { ...base('r2', 'relationship'), relationship_type: 'uses', source_ref: ID.ta, target_ref: ID.mal, object_marking_refs: [MK['AMBER+STRICT']] },
    };
    const ORDER = ['ind', 'mal', 'ta', 'r1', 'r2'];
    // one property per line, lists on one line: valid JSON that reads well on a phone
    const BLINES = (() => {
      const out = ['{', '  "type": "bundle",', '  "id": "bundle--07474867-5f44-48a9-9f7f-0d66c851bfd6",', '  "objects": ['], at = {};
      ORDER.forEach((k, i) => {
        const o = OBJ[k], ks = Object.keys(o), from = out.length;
        out.push('    {');
        ks.forEach((p, j) => out.push(`      ${JSON.stringify(p)}: ${JSON.stringify(o[p]).replace(/","/g, '", "')}${j < ks.length - 1 ? ',' : ''}`));
        out.push('    }' + (i < ORDER.length - 1 ? ',' : ''));
        at[k] = [from, out.length - 1];
      });
      out.push('  ]', '}');
      return { lines: out, at };
    })();
    const OBJCAP = {
      ind: 'The indicator holds a STIX pattern that matches the phishing domain, the pattern language, and the window in which it is valid. It is marked TLP:GREEN.',
      mal: 'The malware object describes the loader as a family (is_family is true). It is marked TLP:CLEAR because the family is already public.',
      ta: 'The threat actor object names the group. Analysts link it to malware and indicators through relationships, not by placing it in the same bundle.',
      r1: 'A relationship object: the indicator "indicates" the malware. Relationships are objects in their own right, with their own ids and markings.',
      r2: 'The threat actor "uses" the malware. This link is marked TLP:AMBER+STRICT, so a recipient may not pass it outside their organization even though both objects are TLP:GREEN or CLEAR.',
    };
    st({
      text: 'A [[stix|STIX]] 2.1 [[bundle|bundle]] carries [[sdo|objects]] and the links between them as separate relationship objects: here an indicator "indicates" a malware family and a threat actor "uses" it, and each object carries its own [[tlp|TLP]] marking[^stix].',
      title: 'A STIX 2.1 bundle (made-up case; click an object or a link)',
      state: { o: 'ind' },
      draw: (f, s) => Net({
        nodes: {
          ind: { at: [0, 0], icon: 'search', label: 'Indicator', sub: 'phishing domain', cls: s.o === 'ind' ? 'acc' : '', set: ['o', 'ind'] },
          mal: { at: [1, 0], icon: 'bug', label: 'Malware', sub: 'Invoice loader', cls: s.o === 'mal' ? 'acc' : '', set: ['o', 'mal'] },
          ta: { at: [2, 0], icon: 'attacker', label: 'Threat actor', sub: 'phishing crew', cls: s.o === 'ta' ? 'acc' : '', set: ['o', 'ta'] },
        },
        links: [
          { a: 'ind', b: 'mal', label: 'indicates', cls: s.o === 'r1' ? 'acc' : '', set: ['o', 'r1'] },
          { a: 'ta', b: 'mal', label: 'uses', cls: s.o === 'r2' ? 'acc' : '', set: ['o', 'r2'] },
        ],
      }, { cw: 132, rh: 112 }),
      cap: (s) => `${OBJCAP[s.o]}[^stix]`,
      art: { title: 'bundle.json (STIX 2.1, made-up content)', lang: 'json', body: BLINES.lines.join('\n'), hl: (s) => { const [a, b] = BLINES.at[s.o]; return [...Array(b - a + 1).keys()].map((i) => a + i); } },
      note: 'The marking ids are the TLP 2.0 marking definitions published for STIX by the OASIS CTI committee[^tlp2stix].',
    });

    const KIND = {
      dom: ["[domain-name:value = 'invoice-alder-county.example']", 'Phishing link domain'],
      ip: ["[ipv4-addr:value = '198.51.100.23']", 'Loader download server'],
      url: ["[url:value = 'https://invoice-alder-county.example/pay']", 'Phishing landing page'],
      hash: ["[file:hashes.'SHA-256' = '242c4e9041c67227b5702df00e35c63a7c2392b32f050ee07355d5066d5d67d9']", 'Loader file'],
    };
    const indObj = (k) => ({ type: 'indicator', spec_version: '2.1', id: ID.ind, created: TS, modified: TS, name: KIND[k][1], pattern: KIND[k][0], pattern_type: 'stix', valid_from: '2026-12-15T17:00:00Z', valid_until: '2027-01-15T00:00:00Z' });
    st({
      text: 'An indicator must carry a [[pattern|pattern]], the pattern\'s language and the time it becomes valid, besides the type, version, id and timestamps every object needs; [[validuntil|valid_until]] is optional and says when to stop using it[^stix].',
      title: 'The parts of an indicator (pick what it detects)',
      state: { k: 'dom' },
      controls: [{ k: 'k', type: 'choice', label: 'Detects', options: [['dom', 'Domain'], ['ip', 'IP address'], ['url', 'URL'], ['hash', 'File hash']] }],
      draw: (f, s) => {
        const o = indObj(s.k), req = ['type', 'spec_version', 'id', 'created', 'modified', 'pattern', 'pattern_type', 'valid_from'];
        const short = (v) => (v.length > 26 ? v.slice(0, 25) + '…' : v);
        const chunks = o.pattern.match(/.{1,40}/g);
        return V([
          Table([['Property', 'Required', 'Value']].concat(Object.keys(o).map((p) => [{ s: p, mono: true }, req.includes(p) ? { s: 'yes', b: true } : 'no', p === 'pattern' ? { s: 'below', b: true, cls: 'acc' } : { s: short(String(o[p])), mono: true }])), { colW: [112, 70, 218], size: 11.5 }),
          Box(chunks.map((c) => ({ s: c, mono: true })), { w: 400, size: 12, cls: 'acc' }),
        ], { gap: 8 });
      },
      cap: (s) => `The pattern uses the ${s.k === 'hash' ? 'file object\'s SHA-256 hash' : s.k === 'ip' ? 'IPv4 address object' : s.k === 'url' ? 'URL object' : 'domain name object'}; the same indicator shape works for every kind of observable[^stix].`,
      art: { title: 'The indicator in JSON', lang: 'json', body: (s) => JSON.stringify(indObj(s.k), null, 2), hl: [7] },
      note: 'The pattern_type values listed in the spec are stix, pcre, sigma, snort, suricata and yara, so an indicator can also carry a Sigma or YARA rule[^stix].',
    });

    const T1 = { CLEAR: '613f2e26', GREEN: '34098fce', AMBER: 'f88d31f6', 'AMBER+STRICT': '—', RED: '5e57c739' };
    const T1F = { CLEAR: 'marking-definition--613f2e26-407d-48c7-9eca-b8e91df99dc9 (TLP:WHITE)', GREEN: 'marking-definition--34098fce-860f-48ae-8e50-ebd3cc5e41da', AMBER: 'marking-definition--f88d31f6-486f-44da-b317-01333bde0b82', 'AMBER+STRICT': 'none (the spec defines only white, green, amber and red)', RED: 'marking-definition--5e57c739-391a-4eb3-b6be-7d15ca92d5ed' };
    const LBL = ['CLEAR', 'GREEN', 'AMBER', 'AMBER+STRICT', 'RED'];
    st({
      text: 'The STIX 2.1 standard builds in only the TLP 1.0 labels; TLP 2.0 labels use [[marking|marking definitions]] with fixed ids from an OASIS extension, and a tool that does not know those ids may drop the marking when it imports the object[^stix][^tlp2stix][^opencti].',
      title: 'TLP marking ids in STIX (first 8 characters; pick a label)',
      state: { l: 'AMBER+STRICT' },
      controls: [{ k: 'l', type: 'choice', label: 'Label', options: LBL.map((x) => [x, x]) }],
      draw: (f, s) => Table([['Label', 'In the 2.1 spec', 'TLP 2.0 extension']].concat(LBL.map((x) => [{ s: x === 'CLEAR' ? 'CLEAR (WHITE)' : x, b: true }, { s: T1[x], mono: true }, { s: MK[x].slice(20, 28), mono: true }])), { colW: [140, 120, 140], size: 12.5, hi: { [LBL.indexOf(s.l) + 1]: 'acc' } }),
      cap: (s) => (s.l === 'AMBER+STRICT' ? 'AMBER+STRICT exists only in TLP 2.0, so only the extension id can express it. A consumer that ignores unknown markings could treat the object as unmarked[^opencti].' : 'Both ids stand for the same label, but a partner whose tool knows only one set may not recognize the other. Agree with your partners which set you use[^stix][^tlp2stix].'),
      art: { title: 'Full marking-definition ids', lang: 'text', body: (s) => `STIX 2.1 spec (TLP 1.0): ${T1F[s.l]}\nOASIS extension (TLP 2.0): ${MK[s.l]}`, hl: [1] },
      note: 'In November 2026 the OpenCTI project fixed a bug in which objects carrying the TLP 2.0 ids could be imported with the marking dropped[^opencti].',
    });

    const PY = (aud, day) => `# Check and filter a STIX 2.1 bundle before forwarding it
from datetime import datetime

TLP = {  # TLP 2.0 marking-definition ids (OASIS extension)
    "${MK.CLEAR}": "CLEAR",
    "${MK.GREEN}": "GREEN",
    "${MK.AMBER}": "AMBER",
    "${MK['AMBER+STRICT']}": "AMBER+STRICT",
}
MARK = {label: ref for ref, label in TLP.items()}
MAY_GET = {"own organization": {"CLEAR", "GREEN", "AMBER", "AMBER+STRICT"},
           "community": {"CLEAR", "GREEN"}, "public": {"CLEAR"}}
NEEDS = {"indicator": ["pattern", "pattern_type", "valid_from"],
         "malware": ["is_family"], "threat-actor": ["name"],
         "relationship": ["relationship_type", "source_ref", "target_ref"]}
COMMON = ["type", "spec_version", "id", "created", "modified"]

def ID(kind, n):  # made-up ids, shortened
    return f"{kind}--00000000-0000-4000-8000-00000000000{n}"

def obj(kind, n, label, **props):
    t = "2026-12-15T17:02:11Z"
    return {"type": kind, "spec_version": "2.1", "id": ID(kind, n),
            "created": t, "modified": t,
            "object_marking_refs": [MARK[label]], **props}

bundle = {"type": "bundle", "objects": [
    obj("indicator", 1, "GREEN", pattern_type="stix",
        pattern="[domain-name:value = 'invoice-alder-county.example']",
        valid_from="2026-12-15T17:00:00Z", valid_until="2027-01-15T00:00:00Z"),
    obj("indicator", 2, "AMBER", pattern_type="stix",
        pattern="[ipv4-addr:value = '198.51.100.23']",
        valid_from="2026-12-15T17:00:00Z", valid_until="2026-12-29T00:00:00Z"),
    obj("indicator", 3, "GREEN", valid_from="2026-12-15T17:00:00Z",
        pattern="[url:value = 'https://invoice-alder-county.example/pay']"),
    obj("malware", 4, "CLEAR", name="Invoice loader", is_family=True),
    obj("threat-actor", 5, "GREEN", name="Invoice phishing crew"),
    obj("relationship", 6, "GREEN", relationship_type="indicates",
        source_ref=ID("indicator", 1), target_ref=ID("malware", 4)),
    obj("relationship", 7, "AMBER", relationship_type="indicates",
        source_ref=ID("indicator", 2), target_ref=ID("malware", 4)),
    obj("relationship", 8, "AMBER+STRICT", relationship_type="uses",
        source_ref=ID("threat-actor", 5), target_ref=ID("malware", 4)),
]}

def check(o, audience, now):
    missing = [p for p in COMMON + NEEDS.get(o["type"], []) if p not in o]
    if missing:
        return "invalid, no " + ", ".join(missing)
    end = o.get("valid_until")
    if end and datetime.fromisoformat(end.replace("Z", "+00:00")) <= now:
        return "expired"
    label = TLP.get((o.get("object_marking_refs") or [""])[0], "unmarked")
    if label not in MAY_GET[audience]:
        return "withheld, TLP:" + label
    return "send"

AUDIENCE = "${aud}"
NOW = datetime.fromisoformat("${day}T12:00:00+00:00")
send = [o for o in bundle["objects"] if check(o, AUDIENCE, NOW) == "send"]
ids = {o["id"] for o in send}
for o in bundle["objects"]:
    why = check(o, AUDIENCE, NOW)
    if why == "send" and o["type"] == "relationship" and not {o["source_ref"], o["target_ref"]} <= ids:
        why = "dropped, points at an object not sent"
        send.remove(o)
    print(o["id"][-1], o["type"], "->", why)
print("forward", len(send), "of", len(bundle["objects"]), "objects to:", AUDIENCE)
`;
    // the same logic in JavaScript, to show what the script prints
    const PYOBJ = [
      [1, 'indicator', 'GREEN', '2027-01-15', true], [2, 'indicator', 'AMBER', '2026-12-29', true], [3, 'indicator', 'GREEN', null, false],
      [4, 'malware', 'CLEAR', null, true], [5, 'threat-actor', 'GREEN', null, true],
      [6, 'relationship', 'GREEN', null, true, [1, 4]], [7, 'relationship', 'AMBER', null, true, [2, 4]], [8, 'relationship', 'AMBER+STRICT', null, true, [5, 4]],
    ];
    const MAYGET = { 'own organization': ['CLEAR', 'GREEN', 'AMBER', 'AMBER+STRICT'], community: ['CLEAR', 'GREEN'], public: ['CLEAR'] };
    const runPy = (aud, day) => {
      const why = (o) => (!o[4] ? 'invalid, no pattern_type' : o[3] && o[3] <= day ? 'expired' : !MAYGET[aud].includes(o[2]) ? 'withheld, TLP:' + o[2] : 'send');
      const sent = new Set(PYOBJ.filter((o) => why(o) === 'send').map((o) => o[0]));
      const lines = PYOBJ.map((o) => {
        let w = why(o);
        if (w === 'send' && o[5] && !(sent.has(o[5][0]) && sent.has(o[5][1]))) w = 'dropped, points at an object not sent';
        return { n: o[0], t: o[1], w };
      });
      const kept = lines.filter((l) => l.w === 'send').length;
      return { lines: lines.map((l) => `${l.n} ${l.t} -> ${l.w}`).concat(`forward ${kept} of ${PYOBJ.length} objects to: ${aud}`), kept };
    };
    const AUDS = { org: 'own organization', community: 'community', public: 'public' };
    st({
      text: 'Before forwarding a bundle, a script can check each object\'s required properties, drop indicators past valid_until, withhold objects whose TLP the audience may not receive, and drop relationships whose ends were removed: here {kept} of 8 objects may go[^stix][^first].',
      title: 'Validate and filter a bundle (pick the audience and the date)',
      state: { aud: 'community', day: '2026-12-17' },
      controls: [
        { k: 'aud', type: 'choice', label: 'Send to', options: [['org', 'Own organization'], ['community', 'Community'], ['public', 'Public']] },
        { k: 'day', type: 'choice', label: 'Date', options: [['2026-12-17', 'Dec 17, 2026'], ['2027-01-01', 'Jan 1, 2027']] },
      ],
      calc: (s) => { const r = runPy(AUDS[s.aud], s.day); return { kept: r.kept, out: r.lines }; },
      draw: (f, s) => {
        const R = runPy(AUDS[s.aud], s.day).lines.slice(0, 8);
        return Table([['#', 'Object', 'Result']].concat(R.map((l) => { const m = l.match(/^(\d) (\S+) -> (.*)$/); return [{ s: m[1], mono: true }, { s: m[2], mono: true }, { s: m[3], cls: m[3] === 'send' ? 'blu' : '' }]; })), { colW: [30, 110, 260], size: 12.5 });
      },
      cap: (s) => (s.aud === 'public' ? 'Only TLP:CLEAR objects may go to the public, so the malware description is all that leaves[^first].' : s.day === '2027-01-01' ? (s.aud === 'org' ? 'On January 1, 2027 the address indicator is past its valid_until, so it stays home, and so does the relationship that pointed at it[^stix].' : 'On January 1, 2027 the address indicator is past its valid_until, so the script marks it expired before checking its label; the community still gets 4 of 8 objects[^stix].') : 'Object 3 has no pattern_type, which the spec requires for indicators, so the script stops it instead of passing on a broken object[^stix].'),
      art: { title: 'filter_bundle.py', lang: 'py', body: (s) => PY(AUDS[s.aud], s.day) + s.out.map((l) => '# prints ' + l).join('\n'), hl: [57, 58] },
    });

    const TX = [
      { t: 'GET', s: '/taxii2/', sub: 'Discovery: the server lists its API roots.' },
      { t: 'GET', s: '/api1/collections/', sub: 'The collections in one API root, with ids and whether you may read or write.' },
      { t: 'GET', s: '/api1/collections/{id}/objects/?added_after=…', sub: 'An envelope with the new STIX objects; "more": true means another page.' },
      { t: 'POST', s: '/api1/collections/{id}/objects/', sub: 'If you may write: send your objects to the collection in a TAXII envelope ({"objects": [...]}).' },
    ];
    st({
      text: '[[taxii|TAXII]] 2.1 carries STIX over HTTPS: a client asks the server for its [[api|API]] roots, lists the collections it may read, then pulls objects added after its last poll, so it does not download objects it already has[^taxii].',
      title: 'A TAXII 2.1 client talking to a server',
      draw: (f) => Timeline(TX, { width: 400, upto: f, on: f, tw: 40 }),
      frames: [
        { cap: 'Every request sends the header Accept: application/taxii+json;version=2.1. Discovery returns the API roots the server offers[^taxii].', hl: [0, 1, 2] },
        { cap: 'An API root groups collections, for example for one trust group. TAXII 2.1 also names Channels, for push sharing, but does not yet define them[^taxii].', hl: [3, 4, 5] },
        { cap: 'added_after returns only objects added since the given time. If the server limits the page size, "more" and "next" tell the client how to get the rest[^taxii].', hl: [6, 7, 8] },
        { cap: 'Sharing back is a POST to a collection you may write to. CISA asks participants in its AIS service to share through this two-way TAXII connection[^taxii][^ais].', hl: [9, 10, 11, 12] },
      ],
      art: { title: 'The same exchange with curl (made-up server)', lang: 'sh', body: [
        'curl -H "Accept: application/taxii+json;version=2.1" \\',
        '     --cert county.pem --key county.key \\',
        '     https://taxii.example.org/taxii2/',
        'curl -H "Accept: application/taxii+json;version=2.1" \\',
        '     --cert county.pem --key county.key \\',
        '     https://taxii.example.org/api1/collections/',
        'curl -H "Accept: application/taxii+json;version=2.1" \\',
        '     --cert county.pem --key county.key \\',
        '     "https://taxii.example.org/api1/collections/$COLL/objects/?added_after=2026-12-16T00:00:00Z"',
        'curl -X POST -H "Content-Type: application/taxii+json;version=2.1" \\',
        '     -H "Accept: application/taxii+json;version=2.1" \\',
        '     --cert county.pem --key county.key --data @envelope.json \\',
        '     https://taxii.example.org/api1/collections/$COLL/objects/',
      ].join('\n') },
      note: 'To join AIS, CISA asks for a TAXII 2.1 client and a PKI certificate from a Federal Bridge certificate authority, which is why these commands present a client certificate[^ais].',
    });

    q({
      q: 'You share an indicator for an IP address that a phishing crew rents by the week. Which property tells partners\' tools when to stop treating it as malicious?',
      choices: ['valid_from', 'valid_until', 'modified', 'object_marking_refs'],
      a: 1,
      why: 'valid_until is the optional time after which the indicator should no longer be considered valid; without it there is no end date. valid_from is when it starts, modified records edits, and object_marking_refs holds the TLP marking[^stix].',
    });

    // ---------- what to share, how fast ----------
    ch('What to share and how fast');
    const PYR = [
      { k: 'ttp', n: 'TTPs (behavior)', q: 'you force them to do the most time-consuming thing possible: learn new behaviors', kql: 'DeviceProcessEvents\n| where InitiatingProcessFileName in~ ("winword.exe", "excel.exe")\n| where FileName in~ ("powershell.exe", "wscript.exe", "mshta.exe")', ex: 'an Office document starting a script engine' },
      { k: 'tool', n: 'Tools', q: 'had to either find or create a new tool for the same purpose', kql: 'DeviceProcessEvents\n| where ProcessVersionInfoOriginalFileName =~ "rclone.exe"\n| where FileName !~ "rclone.exe"   // renamed copy', ex: 'a renamed copy of a file-transfer tool' },
      { k: 'art', n: 'Network/host artifacts', q: 'you cause the attacker to go back to their lab and reconfigure and/or recompile their tools', kql: 'DeviceFileEvents\n| where FolderPath has @"\\AppData\\Roaming\\"\n| where FileName == "invoice.cfg"   // made-up artifact', ex: 'a settings file the loader leaves behind (made-up)' },
      { k: 'dom', n: 'Domain names', q: 'in practice it\'s not too hard to change domains', kql: 'DeviceNetworkEvents\n| where RemoteUrl has "invoice-alder-county.example"', ex: 'the phishing domain' },
      { k: 'ip', n: 'IP addresses', q: 'they can usually recover without even breaking stride', kql: 'DeviceNetworkEvents\n| where RemoteIP == "198.51.100.23"', ex: 'the download server' },
      { k: 'hash', n: 'Hash values', q: 'any change to a file ... results in a completely different and unrelated hash value', kql: 'DeviceFileEvents\n| where SHA256 == "242c4e9041c67227b5702df00e35c63a7c2392b32f050ee07355d5066d5d67d9"', ex: 'the loader file' },
    ];
    const Pyramid = (sel) => {
      const W = 400, rh = 38, n = PYR.length, Hh = n * rh + 4, cx = 238, wmin = 70, wmax = 320;
      return Raw(W, Hh, (x, y) => {
        let s = '';
        PYR.forEach((p, i) => {
          const top = wmin + (i * (wmax - wmin)) / n, botW = wmin + ((i + 1) * (wmax - wmin)) / n, yy = y + i * rh;
          const x1 = x + cx - top / 2, x2 = x + cx + top / 2, x3 = x + cx + botW / 2, x4 = x + cx - botW / 2, on = p.k === sel;
          s += `<g class="clk"${actA({ set: ['lvl', p.k] })}><path d="M${x1} ${yy + 2} L${x2} ${yy + 2} L${x3} ${yy + rh} L${x4} ${yy + rh} Z" class="cl ${on ? 'acc' : i % 2 ? 'zebra' : ''}"/>`;
          s += `<text x="${x + cx}" y="${yy + rh / 2 + 6}" text-anchor="middle" font-size="12.5" class="bold ${on ? 'accT' : ''}" style="${halo}">${esc(p.n)}</text></g>`;
        });
        s += `<text x="${x}" y="${y + 14}" font-size="11.5" class="dim">hard for the</text><text x="${x}" y="${y + 28}" font-size="11.5" class="dim">attacker to</text><text x="${x}" y="${y + 42}" font-size="11.5" class="dim">change</text>`;
        s += `<text x="${x}" y="${y + 5 * rh + 16}" font-size="11.5" class="dim">easy to</text><text x="${x}" y="${y + 5 * rh + 30}" font-size="11.5" class="dim">change</text>`;
        return s;
      });
    };
    st({
      text: 'Indicators differ in how much it hurts an attacker when you block them: a new file hash or IP address costs almost nothing, while detecting their behavior ([[ttp|TTPs]]) forces them to learn new ways of working, which is why the [[pain|Pyramid of Pain]] puts behavior at the top[^bianco].',
      title: 'The Pyramid of Pain (click a level)',
      state: { lvl: 'ip' },
      controls: [{ k: 'lvl', type: 'choice', label: 'Level', options: PYR.map((p) => [p.k, p.n.split(' ')[0]]) }],
      draw: (f, s) => Pyramid(s.lvl),
      cap: (s) => { const p = PYR.find((x) => x.k === s.lvl); return `Blocking ${p.ex}. Bianco on this level: "${p.q}"[^bianco]`; },
      art: { title: 'Hunting the same intrusion at this level (KQL, Microsoft Defender)', lang: 'kql', body: (s) => PYR.find((x) => x.k === s.lvl).kql },
      note: 'Bianco added the hash level in a January 2014 update to the post[^bianco].',
    });

    const DECAY = (age) => Math.round(100 * Math.pow(0.5, age / 10));
    const DecayChart = (age, until) => {
      const W = 400, Hh = 190, l = 36, b = 30, pw = W - l - 10, ph = Hh - b - 12, X = (d) => l + (d / 60) * pw, Y = (p) => 12 + ph - (p / 100) * ph;
      return Raw(W, Hh, (x, y) => {
        let s = `<rect x="${x + X(until)}" y="${y + 12}" width="${X(60) - X(until)}" height="${ph}" class="cl zebra"/>`;
        s += `<path d="M${x + l} ${y + 12} V${y + 12 + ph} H${x + l + pw}" class="rule strong" fill="none"/>`;
        [0, 50, 100].forEach((p) => { s += `<text x="${x + l - 6}" y="${y + Y(p) + 4}" text-anchor="end" font-size="11" class="mono dim">${p}%</text>`; });
        [0, 10, 20, 30, 40, 50, 60].forEach((d) => { s += `<text x="${x + X(d)}" y="${y + Hh - 12}" text-anchor="middle" font-size="11" class="mono dim">${d}</text>`; });
        s += `<text x="${x + l + pw}" y="${y + Hh}" text-anchor="end" font-size="11" class="dim">days since shared</text>`;
        let d = `M${x + X(0)} ${y + Y(100)}`; for (let t = 1; t <= 60; t++) d += ` L${x + X(t)} ${y + Y(100 * Math.pow(0.5, t / 10))}`;
        s += `<path d="${d}" class="ln blu"/>`;
        s += `<path d="M${x + X(until)} ${y + 12} V${y + 12 + ph}" class="ln acc" stroke-dasharray="5 4"/><text x="${x + X(until) + 5}" y="${y + 24}" font-size="11.5" class="bold accT" style="${halo}">valid_until</text>`;
        s += `<circle cx="${x + X(age)}" cy="${y + Y(DECAY(age))}" r="6" class="dot acc"/><text x="${x + X(age) + (age > 45 ? -9 : 9)}" y="${y + Y(DECAY(age)) - 8}" text-anchor="${age > 45 ? 'end' : 'start'}" font-size="12" class="bold" style="${halo}">${DECAY(age)}% still the attacker\'s</text>`;
        return s;
      });
    };
    st({
      text: 'Address indicators go stale: in this made-up example the attacker abandons half its servers every 10 days, so after {age} only {live}% of a shared list still points at the attacker[^bianco].',
      title: 'How a list of attacker IP addresses decays (made-up rate)',
      state: { age: 14, until: 21 },
      controls: [
        { k: 'age', type: 'range', min: 0, max: 60, step: 1, label: 'List age', fmt: (v) => v + ' days' },
        { k: 'until', type: 'range', min: 7, max: 60, step: 1, label: 'valid_until after', fmt: (v) => v + ' days' },
      ],
      calc: (s) => ({ live: DECAY(s.age), atEnd: DECAY(s.until) }),
      draw: (f, s) => DecayChart(s.age, s.until),
      cap: (s) => `With valid_until set ${s.until} days out, partners stop blocking when ${s.atEnd}% of the addresses are still the attacker's. Share quickly: the first days are when a list does the most good. Bianco notes that attackers can change IP addresses "with very little effort"[^bianco].`,
      art: { title: 'decay.py (made-up half-life of 10 days)', lang: 'py', body: (s) => `HALF_LIFE = 10  # days; a made-up example rate\n\ndef still_attackers(age_days):  # percent, rounded half up\n    return int(100 * 0.5 ** (age_days / HALF_LIFE) + 0.5)\n\nprint(still_attackers(${s.age}), "% after", ${s.age}, "days")\n# prints ${DECAY(s.age)} % after ${s.age} days`, hl: [5] },
      note: 'STIX gives the end date a home: an indicator\'s valid_until is the time after which it should no longer be considered valid[^stix].',
    });

    const CTX = [
      { s: '198.51.100.23', mono: true, b: true },
      { s: 'What: serves the Invoice loader to victims who click the phishing link' },
      { s: 'Seen: 41 times at 3 county departments, Dec 15 16:58 to Dec 17 08:12 (sighting)' },
      { s: 'Valid until Dec 29, 2026; moderate confidence: from our own proxy logs' },
      { s: 'TLP:AMBER, from Alder County Information Security Office, case AC-2026-114' },
    ];
    st({
      text: 'A bare address tells a partner to block it but not why, how sure you are or for how long; each added piece of context, what it does, when it was seen, until when it is valid and who says so, lets the partner decide how to act[^stix].',
      title: 'From a bare address to a usable indicator (made-up)',
      draw: (f) => Doc('Indicator shared with partners', CTX.slice(0, f + 1).flatMap((r, i) => (i ? ['', r] : [r])), { width: 400, size: 13 }),
      frames: [
        { cap: 'A bare address: partners can block it, but they cannot tell a phishing server from a scanner or judge the risk of a false alarm.' },
        { cap: 'What it does links it to the malware. In STIX, an indicator "indicates" a malware object through a relationship[^stix].' },
        { cap: 'A sighting records that it was seen, how many times and when, which shows that the address is active now[^stix].', hl: [] },
        { cap: 'An end date and your confidence let partners weigh it against other indicators and stop blocking on time.' },
        { cap: 'The label and the source say who may receive it and whom to ask. FIRST requires the label right before the information[^first].' },
      ],
      art: { title: 'The sighting as a STIX object (made-up)', lang: 'json', body: JSON.stringify({ type: 'sighting', spec_version: '2.1', id: 'sighting--e80be1d1-0a0a-47a4-9db5-e73f70267c97', created: '2026-12-17T08:20:00.000Z', modified: '2026-12-17T08:20:00.000Z', sighting_of_ref: 'indicator--a17aef24-9d96-41a9-83c1-0d463d9781b6', first_seen: '2026-12-15T16:58:00Z', last_seen: '2026-12-17T08:12:00Z', count: 41, object_marking_refs: [MK.AMBER] }, null, 2) },
    });

    const STG = [
      { t: '+1 hour', s: 'Indicators to those who can block them', sub: 'TLP:AMBER to your ISAC and partners; STIX over TAXII.' },
      { t: '+1 day', s: 'A summary of what happened and what to check', sub: 'TLP:GREEN to your community, without victim names.' },
      { t: '+1 week', s: 'A public notice', sub: 'TLP:CLEAR: what was affected and what residents should do.' },
      { t: 'Later', s: 'Updates and expiry', sub: 'Revise confidence, extend or end valid_until, revoke wrong indicators.' },
    ];
    st({
      text: 'Release in stages: indicators first, to those who can block them; a fuller picture as it firms up; a public version last. Each release gets its own label, set by what it contains, not by the label of the first release[^first].',
      title: 'Sharing one incident in stages (made-up schedule)',
      draw: (f) => Timeline(STG, { width: 400, upto: f, on: f, tw: 62 }),
      frames: [
        { cap: 'Speed matters most for indicators: in the decay example, a list loses half its value every 10 days. Send them before the full story is known.' },
        { cap: 'The summary goes wider once victim details are removed. Each label describes the information in that release[^first].' },
        { cap: 'A public notice carries TLP:CLEAR, which FIRST allows when there is minimal or no foreseeable risk of misuse[^first].' },
        { cap: 'STIX objects can be updated with a new modified time or revoked, so partners\' tools follow corrections[^stix].' },
      ],
      note: 'Timing a warning so it arrives before the attacker reaches the next victim is the subject of [[@tradecraft]].',
    });

    q({
      q: 'Which indicator, if your partners detect and block it, costs the attacker the most to work around?',
      choices: ['The SHA-256 hash of the loader', 'The IP address of the download server', 'The phishing domain', 'The behavior: Office documents starting PowerShell to fetch the loader'],
      a: 3,
      why: 'Hashes, addresses and domains sit at the bottom of the Pyramid of Pain: attackers change them cheaply. Detecting behavior (TTPs) forces them "to do the most time-consuming thing possible: learn new behaviors"[^bianco].',
    });

    // ---------- who shares with whom ----------
    ch('Who shares with whom');
    const PART = {
      you: ['Your agency', 'Decide what you will send, to whom, under which label, and who your named contact is.'],
      msisac: ['MS-ISAC', 'For state, local, tribal and territorial governments. Send what attacks you; get threat intelligence, early warnings, a 24/7 security operations center and the MemberConnect platform. Paid membership since October 2025; California pays for its public agencies.'],
      ais: ['CISA (AIS)', 'Free machine-to-machine sharing of STIX over TAXII. Sharing with the federal government through it carries CISA 2015\'s protections.'],
      fbi: ['FBI', 'Report crimes to a field office or ic3.gov. Cyber suspicious activity reports with only a criminal link go into the FBI\'s eGuardian system.'],
      fusion: ['Fusion center', 'State and regional centers pass cyber alerts to the cyber community and from it to the federal government, and handle suspicious activity reports.'],
      isac: ['Sector ISAC', 'Members of one sector, such as water utilities, share what attackers do to that sector.'],
    };
    st({
      text: 'A public agency shares through several channels at once: [[msisac|MS-ISAC]] for state and local governments, a sector [[isac|ISAC]], CISA\'s [[ais|AIS]], its [[fusion|fusion center]] and the [[fbi|FBI]]; each expects different things from you[^caloes][^ais][^bja].',
      title: 'Where your agency shares (click a partner)',
      state: { p: 'msisac' },
      draw: (f, s) => {
        const n = (at, icon, k) => ({ at, icon, label: PART[k][0], cls: s.p === k ? 'acc' : '', set: ['p', k] });
        return Net({
          nodes: { msisac: n([0, 0], 'users', 'msisac'), ais: n([1, 0], 'shield', 'ais'), fbi: n([2, 0], 'badge', 'fbi'), you: n([1, 1], 'gov', 'you'), isac: n([0, 2], 'drop', 'isac'), fusion: n([2, 2], 'building', 'fusion') },
          links: ['msisac', 'ais', 'fbi', 'isac', 'fusion'].map((b) => ({ a: 'you', b, both: true, cls: s.p === b ? 'acc' : '' })),
        }, { cw: 132, rh: 118 });
      },
      cap: (s) => `${PART[s.p][0]}: ${PART[s.p][1]}`,
      note: 'Sources: MS-ISAC services and California sponsorship[^caloes][^cisfaq]; AIS[^ais]; where to report crimes to the FBI[^fbicyber]; FBI eGuardian and fusion centers[^bja].',
    });

    const MSI = [
      { t: 'Mar 2025', s: 'CIS starts paying for MS-ISAC services itself', sub: 'To bridge the loss of federal support.' },
      { t: 'Sep 30, 2025', s: 'Federal support through DHS and CISA ends' },
      { t: 'Oct 1, 2025', s: 'Non-members begin to lose access, in phases', sub: 'Membership becomes fee-based, priced by tier.' },
      { t: 'Apr 17, 2026', s: 'Cal OES offers California public agencies free membership', sub: 'Schools, utilities, emergency services and others.' },
      { t: 'Oct 6, 2026', s: '812 California entities enrolled through Cal OES' },
    ];
    st({
      text: 'The main sharing channel for local governments changed in 2025: [[msisac|MS-ISAC]] lost its federal funding and became paid, and in 2026 [[caloes|Cal OES]] began paying for membership for California\'s state, local and tribal agencies[^cisfaq][^caloes][^caloes2].',
      title: 'MS-ISAC after federal funding (2025–2026)',
      draw: (f) => Timeline(MSI, { width: 400, upto: f, on: f }),
      frames: [
        { cap: 'The Center for Internet Security, a nonprofit, runs MS-ISAC. It says it funded services itself from March 2025[^cisfaq].' },
        { cap: 'The DHS/CISA cooperative agreement that made membership free ended on September 30, 2025[^cisfaq].' },
        { cap: 'Organizations that did not sign up began losing access after October 1, 2025, in phases with advance notice[^cisfaq].' },
        { cap: 'California\'s sponsorship covers state, local and tribal public agencies, so a small water district need not pay its own fee[^caloes].' },
        { cap: 'By October 6, 2026, 812 entities had enrolled through Cal OES[^caloes2].' },
      ],
    });

    const PLAN = {
      water: ['Alder Valley Water District', 'SCADA engineer on call, and the IT manager', 'weekly, and within 1 hour of any confirmed intrusion', 'MS-ISAC, the water sector ISAC, CISA AIS', 'TLP:AMBER for indicators; TLP:GREEN after review'],
      county: ['Alder County IT security', 'Security operations lead, and the CISO', 'daily indicator export; incident summaries within 24 hours', 'MS-ISAC, CISA AIS, the regional fusion center', 'TLP:GREEN for routine indicators; TLP:AMBER for incidents'],
      school: ['Alder Unified School District', 'Network manager, and the assistant superintendent', 'monthly, and within 1 day of any confirmed incident', 'MS-ISAC, the county IT security team', 'TLP:AMBER; no student information in any release'],
    };
    st({
      text: 'An agency that only receives information is not sharing it: a [[cdt|CDT]] guide written for California state agency CIOs says "Passive membership is not sharing" and asks each entity to nominate a named contact and a sharing cadence[^cdtguide].',
      title: 'A one-page sharing plan (made-up; pick an organization)',
      state: { org: 'water' },
      controls: [{ k: 'org', type: 'choice', label: 'Organization', options: [['water', 'Water district'], ['county', 'County IT'], ['school', 'School district']] }],
      draw: (f, s) => { const P = PLAN[s.org]; return Doc(`Sharing plan: ${P[0]}`, [{ s: 'Named contacts', b: true }, P[1], '', { s: 'Cadence', b: true }, P[2], '', { s: 'Channels', b: true }, P[3], '', { s: 'Default labels', b: true }, P[4]], { width: 400, size: 13, icon: 'doc' }); },
      cap: 'The same guide asks entities to "Contribute back" by publishing patterns, indicators and lessons learned where it is legally and operationally appropriate[^cdtguide].',
      art: { title: 'The plan as a record (made-up)', lang: 'yaml', body: (s) => { const P = PLAN[s.org]; return `organization: ${P[0]}\ncontacts: ${P[1]}\ncadence: ${P[2]}\nchannels: ${P[3]}\ndefault_tlp: ${P[4]}\nreview: every 6 months`; }, hl: [1, 2] },
    });

    q({
      q: 'A small California water district says: "We joined MS-ISAC, so our sharing is covered." In two or three sentences, what is missing?',
      a: 'Joining only lets the district receive. It also needs a named contact who sends what the district sees, on a set cadence and fast after an intrusion, marked with a TLP label and with unrelated personal information removed, through MS-ISAC, its sector ISAC or CISA\'s AIS.',
      why: 'A CDT guide for California state agency CIOs says "Passive membership is not sharing" and asks for a named contact and a sharing cadence[^cdtguide]. CISA 2015 requires removing unrelated personal information before sharing[^usc1503].',
    });

    // ---------- detail ----------
    ch('Under the hood: patterns and identifiers', { detail: true });
    const OBS = [
      ['09:12:04', 'PC-114', 'DNS lookup invoice-alder-county.example'],
      ['09:12:30', 'PC-114', 'connect 198.51.100.23:443'],
      ['09:40:00', 'PLC-GW', 'connect 203.0.113.45:44818'],
      ['10:05:00', 'PC-201', 'connect 198.51.100.23:443'],
    ];
    const PAT = {
      ip: ["[ipv4-addr:value = '198.51.100.23']", [1, 3], 'Matches any observation of that address.'],
      dom: ["[domain-name:value = 'invoice-alder-county.example']", [0], 'Matches the domain, here in a DNS lookup.'],
      port: ['[network-traffic:dst_port = 44818]', [2], 'Matches traffic to port 44818, whatever the address.'],
      seq: ["([domain-name:value = 'invoice-alder-county.example'] FOLLOWEDBY [ipv4-addr:value = '198.51.100.23']) WITHIN 600 SECONDS", [0, 1], 'Matches the lookup followed by the connection within 10 minutes; PC-201 connected 53 minutes after the lookup, outside the 600-second window, so it does not count.'],
    };
    st({
      text: 'A STIX pattern is one or more observation expressions in square brackets, each comparing an object\'s property to a value; operators such as FOLLOWEDBY and the WITHIN qualifier describe sequences in time[^stix].',
      title: 'Which observations does the pattern match? (made-up log; pick a pattern)',
      state: { p: 'seq' },
      controls: [{ k: 'p', type: 'choice', label: 'Pattern', options: [['ip', 'Address'], ['dom', 'Domain'], ['port', 'Port'], ['seq', 'Sequence']] }],
      draw: (f, s) => Table([['Time', 'Host', 'Observation']].concat(OBS.map((r) => r.map((c) => ({ s: c, mono: true })))), { colW: [78, 68, 254], size: 12, hi: Object.fromEntries(PAT[s.p][1].map((i) => [i + 1, 'blu'])) }),
      cap: (s) => `${PAT[s.p][2]} Blue rows match[^stix].`,
      art: { title: 'The pattern', lang: 'text', body: (s) => PAT[s.p][0] },
    });

    st({
      text: 'Every STIX object has an id made of its type, two hyphens and a [[uuid|UUID]], and relationships point to objects by those ids; objects are not related just because they travel in the same [[bundle]][^stix].',
      title: 'Identifiers and references in the bundle',
      draw: () => V([
        Box([{ s: 'relationship--458b5685-…', mono: true, cls: 'bold' }, 'relationship_type: indicates'], { w: 400, size: 12.5, cls: 'acc' }),
        H([Box([{ s: 'source_ref', mono: true }, { s: 'indicator--9cb9f773-…', mono: true, size: 11.5 }], { w: 194, size: 12 }), Box([{ s: 'target_ref', mono: true }, { s: 'malware--48941c3b-…', mono: true, size: 11.5 }], { w: 194, size: 12 })], { gap: 12 }),
        Box('A bundle "does not have any semantic meaning": two objects in one bundle are unrelated unless a relationship says otherwise.', { w: 400, wrap: 372, size: 12.5 }),
      ], { gap: 10 }),
      cap: 'The spec says objects, relationships and bundles should use random version 4 UUIDs, and a producer must not reuse the UUID part for objects of different types[^stix].',
      art: { title: 'The relationship from the bundle (JSON)', lang: 'json', body: JSON.stringify(OBJ.r1, null, 2), hl: [6, 7, 8] },
    });

    q({
      q: 'A partner sends a bundle with an indicator and a threat actor, and no relationship object. What may you conclude about them?',
      choices: ['The indicator detects that threat actor', 'Nothing: being in the same bundle does not relate them', 'The threat actor created the indicator', 'They share the same TLP marking'],
      a: 1,
      why: 'The STIX 2.1 spec says a bundle has no semantic meaning and objects in it are not related by virtue of being in it. A link needs a relationship object, such as "indicates" or "uses", and each object carries its own markings[^stix].',
    });
  },
});
