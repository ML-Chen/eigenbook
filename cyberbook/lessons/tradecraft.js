// Intelligence tradecraft: requirements, likelihood and confidence, competing hypotheses, source ratings, bias and the written product.
LESSON({
  id: 'tradecraft',
  track: 'respond',
  title: 'Intelligence tradecraft: requirements, confidence and bias',
  minutes: 40,
  card: 'How analysts turn a question into a judgment: standard likelihood words, confidence levels, competing hypotheses, source ratings, known biases and the written product.',
  summary: 'The methods US intelligence analysts use to answer a decision-maker\'s question: say how likely and how sure, test competing explanations, rate sources, catch predictable errors and write a product readers can act on.',
  keyPoints: [
    'Keep what you observed apart from what you judge, and give each judgment two separate measures: a likelihood from the seven standard terms of [[icd203|ICD 203]], such as "likely" for 55–80%, and a [[confidence|confidence level]] that describes the evidence[^icd203][^ica2017].',
    'To choose between explanations, test every plausible hypothesis against every item of evidence and try to rule each one out: the hypothesis with the least evidence against it usually wins, and evidence that fits all of them cannot help choose ([[ach|ACH]])[^heuer].',
    'Start from a decision someone must make: a [[pir|priority intelligence requirement]] turns it into a question with a deadline, and the product is judged by whether it answered that question in time[^odni][^nice][^icd203].',
    'Rate every report twice, the source by its track record (A to F) and the information by whether independent sources confirm it (1 to 6), and count three stories that repeat one claim as one source[^fm2223].',
    'Expect predictable errors: analysts see what they expect, give vivid stories too much weight, overlook missing evidence and [[anchoring|anchor]] on the first number they hear[^heuer].',
    'Write the bottom line first, keep facts and judgments in separate sentences, name actions with deadlines, and publish at the lowest classification and widest sharing level the sources allow[^icd203][^ar2550][^bja].',
  ],
  defs: {
    icd203: ['ICD 203', 'standard', 'Intelligence Community Directive 203, "Analytic Standards", signed by the US Director of National Intelligence on January 2, 2015. It sets the rules for US intelligence products, including seven standard likelihood terms with percentage ranges, such as "likely" for 55–80%.'],
    confidence: ['confidence level', 'analysis', 'An analyst\'s statement of how good the evidence behind a judgment is: high, moderate or low. It describes the sources and reasoning, not the event. Example: "We have moderate confidence in this judgment, which rests on one partner report."'],
    likelihood: ['likelihood term', 'analysis', 'A standard word for how probable an event is, such as "unlikely" (20–45%) or "very likely" (80–95%). ICD 203 lists seven, each with a second word of the same meaning, such as "probable" for "likely".'],
    nie: ['National Intelligence Estimate', 'product', 'A formal assessment of a future development, agreed by the US intelligence agencies. NIE 29-51, published in March 1951, estimated the chance of a Soviet-bloc attack on Yugoslavia that year.'],
    cia: ['CIA', 'agency', 'The US Central Intelligence Agency, which collects foreign intelligence, mostly from human sources, and writes analysis for the President and policymakers.'],
    nsa: ['NSA', 'agency', 'The US National Security Agency. It collects signals intelligence, such as intercepted communications, and co-writes cybersecurity advisories with CISA and the FBI.'],
    ach: ['ACH', 'method', 'Analysis of competing hypotheses: a method from Richards Heuer\'s 1999 book for the CIA. The analyst lists every plausible explanation, marks each item of evidence as consistent or inconsistent with each one, and favors the explanation with the least evidence against it.'],
    diag: ['diagnostic evidence', 'analysis', 'Evidence that fits some explanations and contradicts others, so it helps choose between them. Heuer\'s example: a high temperature tells a doctor that a patient is sick but not which illness, so it has little diagnostic value.'],
    vpnsvc: ['VPN service', 'service', 'A commercial service that sends a customer\'s internet traffic through its own servers, so websites see the service\'s address instead of the customer\'s. Thousands of unrelated people can share one of its exit addresses.'],
    assume: ['linchpin', 'analysis', 'An item of evidence or an assumption that a judgment depends on, so the judgment falls if it is wrong. ICD 203 asks products to state such assumptions and what would follow if they proved wrong.'],
    kj: ['key judgment', 'writing', 'One of the few main conclusions of an intelligence product, placed near the top and stated with its likelihood, with confidence in a separate sentence. Example: "Iranian government-affiliated actors likely changed the PLC program."'],
    cycle: ['intelligence cycle', 'process', 'The six steps US intelligence agencies use to turn raw information into finished intelligence: planning and direction, collection, processing and exploitation, analysis and production, dissemination, and evaluation.'],
    pir: ['PIR', 'requirement', 'Priority intelligence requirement (NICE says priority information requirement): a decision-maker\'s question, written so collectors and analysts can answer it by a deadline. Example: "By Thursday, can anyone on the internet reach the district\'s PLCs?"'],
    nice: ['NICE Framework', 'standard', 'NIST\'s Workforce Framework for Cybersecurity (SP 800-181), which lists work roles with their tasks, knowledge and skills. Its Threat Analysis role describes the work of a cyber threat intelligence analyst.'],
    rfi: ['RFI', 'requirement', 'Request for information: one specific question sent to an analyst or a partner organization, with a deadline. Example: a county security team asks "Is 203.0.113.45 known to be malicious? We need an answer by 15:00."'],
    iw: ['warning report', 'product', 'A short, fast report that tells people an attack may be imminent so they can act before a full assessment is ready. NICE lists preparing indications and warnings reports as a Threat Analysis task.'],
    rel: ['source reliability rating', 'method', 'A two-part grade from US Army doctrine: a letter from A (reliable) to F (cannot be judged) for the source\'s track record, and a number from 1 (confirmed) to 6 (cannot be judged) for the information. Example: B2 is a usually reliable source reporting probably true information.'],
    persona: ['persona', 'deception', 'A made-up public identity, such as a "hacktivist" group with its own name and channel, that an attacker uses to claim attacks and frighten people while hiding who is behind it. Example: US agencies assessed in 2017 that Russian military intelligence used the "Guccifer 2.0" persona.'],
    circular: ['circular reporting', 'error', 'Several reports that seem to confirm one another but all trace back to one original source, such as three news stories that all quote the same hacktivist post. They count as one source.'],
    anchoring: ['anchoring', 'bias', 'Starting from a first number and adjusting too little as new evidence arrives. Example: a first-day estimate of 2,000 exposed records keeps later estimates low after forensics finds a full export of the customer database.'],
    availability: ['availability bias', 'bias', 'Judging how likely something is by how easily examples come to mind. Example: after three ransomware cases this year, an analyst names ransomware as the cause of every outage.'],
    bluf: ['BLUF', 'writing', 'Bottom line up front: the main conclusion or recommendation comes first. US Army Regulation 25-50 names it, with the active voice, as one of the two essential requirements of Army writing.'],
    diamond: ['Diamond Model', 'model', 'A model of intrusion analysis published in 2013 by Caltagirone, Pendergast and Betz. Every intrusion event has four features, adversary, infrastructure, capability and victim, and each feature carries a confidence value.'],
    pivot: ['pivoting', 'technique', 'Using one known feature of an intrusion to find others. Example: asking partners to search their logs for an attacker\'s server address, which finds other victims, then comparing what was done to them.'],
    modem: ['cellular modem', 'device', 'A small router that connects a remote site, such as a pump station, to the internet over a mobile phone network. If it passes a public address straight through to a PLC, anyone on the internet can reach the PLC.'],
    projfile: ['project file', 'file', 'The file that holds a PLC\'s program (its logic), settings and tag names. Engineers copy it from the PLC and send changed versions back with the vendor\'s engineering software.'],
    kql: ['KQL', 'query language', 'Kusto Query Language: the language for searching logs in Microsoft Sentinel and Microsoft Defender XDR. A query starts with a table name and pipes it through filters, such as `| where DestinationPort == 502`.'],
    hunt: ['threat hunting', 'practice', 'Searching your own logs and systems for signs of an attacker that no alert has flagged, starting from an idea such as "someone outside the district connected to a PLC port".'],
  },
  sources: {
    icd203: { t: 'Intelligence Community Directive 203: Analytic Standards', by: 'Office of the Director of National Intelligence', d: '2015-01-02', u: 'https://www.dni.gov/files/documents/ICD/ICD-203.pdf' },
    ica2017: { t: 'Assessing Russian Activities and Intentions in Recent US Elections (ICA 2017-01D), with Annex B: Estimative Language', by: 'Office of the Director of National Intelligence (CIA, FBI and NSA)', d: '2017-01-06', u: 'https://www.govinfo.gov/content/pkg/GOVPUB-PREX28-PURL-gpo76345/pdf/GOVPUB-PREX28-PURL-gpo76345.pdf' },
    kent: { t: 'Words of Estimative Probability', by: 'Sherman Kent, Studies in Intelligence, CIA (declassified 1993)', d: '1964', u: 'https://www.cia.gov/resources/csi/studies-in-intelligence/archives/vol-8-no-4/words-of-estimative-probability/' },
    heuer: { t: 'Psychology of Intelligence Analysis (chapters 2, 8, 10 and 12)', by: 'Richards J. Heuer Jr., CIA Center for the Study of Intelligence', d: '1999', u: 'https://www.cia.gov/resources/csi/books-monographs/psychology-of-intelligence-analysis-2/' },
    fm2223: { t: 'FM 2-22.3 Human Intelligence Collector Operations, Appendix B: Source and Information Reliability Matrix', by: 'Headquarters, Department of the Army', d: '2006-09-06', u: 'https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN43392-FM_2-22.3-001-WEB-4.pdf' },
    odni: { t: 'U.S. National Intelligence: An Overview 2013 (The Six Steps in the Intelligence Cycle)', by: 'Office of the Director of National Intelligence', d: '2013', u: 'https://www.govinfo.gov/content/pkg/GOVPUB-PREX28-PURL-gpo126561/pdf/GOVPUB-PREX28-PURL-gpo126561.pdf' },
    nice: { t: 'Threat Analysis work role (PD-WRL-006), NICE Framework Components v2.2.0', by: 'NIST NICE, published by CISA NICCS', d: '2026-04-28', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/threat-analysis' },
    ar2550: { t: 'AR 25-50 Preparing and Managing Correspondence, paragraph 1-38', by: 'Headquarters, Department of the Army', d: '2020-10-10', u: 'https://armypubs.army.mil/epubs/dr_pubs/dr_a/arn42124-ar_25-50-007-web-13.pdf' },
    bja: { t: 'Cyber Integration for Fusion Centers: An Appendix to the Baseline Capabilities for State and Major Urban Area Fusion Centers', by: 'Global Justice Information Sharing Initiative and Bureau of Justice Assistance, US Department of Justice', d: '2015-05', u: 'https://bja.ojp.gov/sites/g/files/xyckuh186/files/media/document/cyber_integration_for_fusion_centers.pdf' },
    diamond: { t: 'The Diamond Model of Intrusion Analysis', by: 'Sergio Caltagirone, Andrew Pendergast and Christopher Betz', d: '2013-07', u: 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf' },
    first: { t: 'Traffic Light Protocol (TLP) version 2.0', by: 'FIRST', d: '2022-08', u: 'https://www.first.org/tlp/' },
    aa26097a: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A, updated July 22, 2026)', by: 'FBI, CISA, NSA, EPA, DOE, CNMF and Treasury', d: '2026-07-22', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-097a' },
    aa24038a: { t: 'PRC State-Sponsored Actors Compromise and Maintain Persistent Access to U.S. Critical Infrastructure (AA24-038A)', by: 'CISA, NSA, FBI and partners', d: '2024-02-07', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a' },
    t0883: { t: 'Internet Accessible Device, Technique T0883 (ATT&CK for ICS)', by: 'MITRE ATT&CK', u: 'https://attack.mitre.org/techniques/T0883/' },
    t0845: { t: 'Program Upload, Technique T0845 (ATT&CK for ICS)', by: 'MITRE ATT&CK', d: '2026-10-13', u: 'https://attack.mitre.org/techniques/T0845/' },
    t0843: { t: 'Program Download, Technique T0843 (ATT&CK for ICS)', by: 'MITRE ATT&CK', u: 'https://attack.mitre.org/techniques/T0843/' },
    t0889: { t: 'Modify Program, Technique T0889 (ATT&CK for ICS)', by: 'MITRE ATT&CK', d: '2026-10-13', u: 'https://attack.mitre.org/techniques/T0889/' },
    t0878: { t: 'Alarm Suppression, Technique T0878 (ATT&CK for ICS)', by: 'MITRE ATT&CK', u: 'https://attack.mitre.org/techniques/T0878/' },
  },
  build(ch, st, q) {
    // ---------- shared data ----------
    // ICD 203 likelihood scale: [low %, high %, row-1 term, row-2 term]
    const SC = [
      [1, 5, 'almost no chance', 'remote'],
      [5, 20, 'very unlikely', 'highly improbable'],
      [20, 45, 'unlikely', 'improbable'],
      [45, 55, 'roughly even chance', 'roughly even odds'],
      [55, 80, 'likely', 'probable'],
      [80, 95, 'very likely', 'highly probable'],
      [95, 99, 'almost certain', 'nearly certain'],
    ];
    const inBand = (p) => SC.filter(([lo, hi]) => lo <= p && p <= hi);
    const rng = (b) => `${b[0]}–${b[1]}%`;
    const ICDPY = `# ICD 203 (2015): seven likelihood terms; the second word in each row means the same
SCALE = [
    (1, 5, "almost no chance", "remote"),
    (5, 20, "very unlikely", "highly improbable"),
    (20, 45, "unlikely", "improbable"),
    (45, 55, "roughly even chance", "roughly even odds"),
    (55, 80, "likely", "probable"),
    (80, 95, "very likely", "highly probable"),
    (95, 99, "almost certain", "nearly certain"),
]
`;

    // The made-up Alder Valley case: who changed the program at pump station 7?
    const HS = ['Iran-linked', 'Opportunist', 'Insider', 'No attack'];
    const EV = [
      ['E1', 'Alarm logic turned off'],
      ['E2', 'Download from a rented server'],
      ['E3', 'No password on the PLC'],
      ['E4', 'Server scanned 41 utilities'],
      ['E5', 'Persona posted a screenshot'],
      ['E6', 'Server in a federal advisory'],
      ['E7', 'Contractor left angry'],
    ];
    const MODEL = 'CCCC' + 'CCCI' + 'CCCC' + 'CCII' + 'CCCI' + 'CIII' + '--C-';
    const BLANK = '?'.repeat(28);
    const START = MODEL.slice(0, 8) + '?'.repeat(20);
    const NEXT = { '?': 'C', C: 'I', I: '-', '-': 'C' };
    const SHOW = { '?': '·', C: 'C', I: 'I', '-': '–' };
    const cnt = (m, skip = []) => HS.map((_, j) => EV.reduce((a, [id], i) => a + (!skip.includes(id) && m[i * 4 + j] === 'I' ? 1 : 0), 0));
    const AchTable = (m, o = {}) => {
      const rows = [[{ s: 'Evidence' }, ...HS.map((h) => ({ s: h }))]], hi = {}, hide = o.hide || [];
      EV.forEach(([id, lab], i) => {
        if (hide.includes(id)) return;
        const r = [{ s: `${id} ${lab}` }];
        for (let j = 0; j < 4; j++) {
          const k = i * 4 + j, c = m[k];
          r.push({ s: SHOW[c], b: true, cls: c === 'I' ? 'acc' : c === 'C' ? 'blu' : '', set: o.click ? ['m', m.slice(0, k) + NEXT[c] + m.slice(k + 1)] : undefined });
        }
        if (o.hi && o.hi[id]) hi[rows.length] = o.hi[id];
        rows.push(r);
      });
      const c = cnt(m, hide), done = !m.includes('?'), mn = Math.min(...c);
      rows.push([{ s: 'Inconsistent (I)', b: true }, ...c.map((n) => ({ s: String(n), b: true, cls: done && n === mn ? 'ink' : '' }))]);
      return Table(rows, { colW: [128, 82, 90, 62, 74], size: 12, hi });
    };
    const ACHTEXT = `Hypotheses
H1 Iran-linked: Iranian government-affiliated actors, as in the 2026 PLC campaign
H2 Opportunist: a criminal or hacktivist acting on its own
H3 Insider: a current or former employee or contractor
H4 No attack: an equipment fault or a mistaken engineering change

Evidence
E1 The high-pressure alarm block in the PLC program was turned off.
E2 The PLC event log records a program download at 03:41 over the cellular modem, from 203.0.113.45, a rented server abroad.
E3 The PLC accepts program changes without a password.
E4 A partner reports that 203.0.113.45 scanned port 44818 at 41 other water utilities that week.
E5 Two hours later, a persona posted a screenshot of the operator screen at the pump station and claimed control of the whole water system of the district.
E6 A federal advisory lists 203.0.113.45 among servers used by Iranian-affiliated actors.
E7 The district's former SCADA contractor left on bad terms three weeks earlier.`;

    // =====================================================================
    ch('Know, judge, and say how sure');

    const KINDS = {
      fact: ['Observed facts say what a log, a person or a report recorded, and name the source in brackets. They do not carry a likelihood word.', [0]],
      judg: ['Judgments start with "we assess" or carry a likelihood term from a fixed scale, such as "likely" for 55–80%.', [0, 1]],
      conf: ['The confidence sentence says how good the evidence is and why. It stands alone because ICD 203 forbids a confidence level and a likelihood in the same sentence[^icd203].', [1, 2]],
    };
    st({
      text: 'A finished intelligence product keeps three kinds of statement apart: what was observed, what the analyst judges from it with a stated likelihood, and how much [[confidence|confidence]] the evidence supports[^icd203].',
      title: 'One paragraph from a brief (made-up example; click a sentence or a button)',
      state: { kind: 'fact' },
      controls: [{ k: 'kind', type: 'choice', label: 'Highlight', options: [['fact', 'Observed facts'], ['judg', 'Judgments'], ['conf', 'Confidence']] }],
      draw: (f, s) => Doc('Pump station 7: what happened', [
        ['fact', 'At 03:12 on July 26, a server at 203.0.113.45 connected to the pump station\'s PLC through its cellular modem (modem log).'],
        ['fact', 'At 03:41, a changed program was sent to the PLC, and the high-pressure alarm stopped working (PLC event log).'],
        ['judg', 'We assess that an outside actor changed the program on purpose.'],
        ['judg', 'The actor will likely (55–80%) try the district\'s other 13 pump stations within 30 days.'],
        ['conf', 'We have moderate confidence in these judgments: they rest on two logs from the district and one partner report.'],
      ].flatMap(([k, t]) => [{ s: t, cls: s.kind === k ? 'acc' : '', set: ['kind', k] }, '']).slice(0, -1), { width: 400, size: 13, icon: 'doc' }),
      cap: (s) => KINDS[s.kind][0],
      art: {
        title: 'ICD 203, tradecraft standards 2 and 3 (exact wording)', lang: 'text',
        body: '(3) Analytic products should clearly distinguish statements that convey underlying intelligence information used in analysis from statements that convey assumptions or judgments.\n(2) Analytic products should indicate and explain the basis for the uncertainties associated with major analytic judgments, specifically the likelihood of occurrence of an event or development, and the analyst\'s confidence in the basis for this judgment.\n(2)(b) To avoid confusion, products that express an analyst\'s confidence in an assessment or judgment using a "confidence level" (e.g., "high confidence") must not combine a confidence level and a degree of likelihood, which refers to an event or development, in the same sentence.',
        hl: (s) => KINDS[s.kind][1],
      },
    });

    st({
      text: 'Vague probability words fail because readers turn them into different numbers: when a 1951 [[nie|National Intelligence Estimate]] called a Soviet-bloc attack on Yugoslavia a "serious possibility", the officials who had agreed on that wording meant odds anywhere from 20% to 80%[^kent].',
      title: 'What "serious possibility" meant to the people who wrote it (NIE 29-51, March 1951)',
      frames: [
        { cap: 'The estimate said an attack on Yugoslavia in 1951 "should be considered a serious possibility". It did not give a number[^kent].', hl: [0], ms: 2600 },
        { cap: 'Sherman Kent, then deputy head of the board that wrote it, meant odds of about 65 to 35 in favor of an attack. The State Department planning staff had read it as much lower odds[^kent].', hl: [1], ms: 3200 },
        { cap: 'When Kent asked the other board members, their odds ran from 20 to 80 up to 80 to 20: the same two words covered most of the scale[^kent].', hl: [2], ms: 3400 },
      ],
      draw: (f) => Scale({
        min: 0, max: 100, width: 400, ticks: [0, 20, 40, 60, 80], fmt: (v) => v + '%',
        bands: f === 0 ? [{ from: 1, to: 99, label: 'what odds?', cls: 'off' }] : f === 2 ? [{ from: 20, to: 80, label: 'board members: 20% to 80%', cls: 'acc pop' }] : [],
        marks: f >= 1 ? [{ v: 65, label: 'Kent: 65%', cls: 'blu' }] : [],
      }),
      art: {
        title: 'Sherman Kent, "Words of Estimative Probability" (exact wording)', lang: 'text',
        body: 'NIE 29-51: "... an attack on Yugoslavia in 1951 should be considered a serious possibility."\nKent: "I told him that my personal estimate was on the dark side, namely that the odds were around 65 to 35 in favor of an attack. He was somewhat jolted by this; he and his colleagues had read \'serious possibility\' to mean odds very considerably lower."\nKent: "It was another jolt to find that each Board member had had somewhat different odds in mind and the low man was thinking of about 20 to 80, the high of 80 to 20."',
      },
    });

    st({
      text: '[[icd203|ICD 203]] fixes a percentage range for every [[likelihood|likelihood term]][^icd203], so a judgment of {p} is written {w1}.',
      title: 'The ICD 203 likelihood scale (drag the percentage in the sentence)',
      state: { p: 70 },
      controls: [{ k: 'p', type: 'range', min: 1, max: 99, step: 1, label: 'Probability', fmt: (v) => v + '%' }],
      calc: (s) => {
        const t = inBand(s.p);
        return { w1: t.length > 1 ? `"${t[0][2]}" or "${t[1][2]}", because two ranges share the end point ${s.p}%` : `"${t[0][2]}" or, from the second row, "${t[0][3]}"` };
      },
      draw: (f, s) => V([
        Scale({ min: 0, max: 100, width: 400, ticks: [5, 20, 45, 55, 80, 95], bands: SC.map((b) => ({ from: b[0], to: b[1], label: '', cls: b[0] <= s.p && s.p <= b[1] ? 'acc' : '' })), marks: [{ v: s.p, label: s.p + '%', cls: 'acc' }] }),
        Table([['Range', 'Term', 'Same meaning'], ...SC.map((b) => [rng(b), b[2], b[3]])], { size: 13, hi: Object.fromEntries(SC.map((b, i) => [i + 1, b[0] <= s.p && s.p <= b[1] ? 'acc' : '']).filter(([, c]) => c)) }),
      ], { gap: 10 }),
      cap: 'The scale stops at 1% and 99%, so no judgment claims certainty. ICD 203 strongly encourages analysts not to mix terms from the two rows in one product, and a product that does mix them must say they mean the same[^icd203].',
      art: {
        title: 'icd203.py', lang: 'py',
        body: (s) => ICDPY + `
def terms(percent):
    """Every term whose range contains the percentage (ranges share end points)."""
    return [word for low, high, word, _ in SCALE if low <= percent <= high]

print(terms(${s.p}))
# prints [${inBand(s.p).map((b) => `'${b[2]}'`).join(', ')}]`,
        hl: [15, 16],
      },
    });

    const QT = ['remote', 'very unlikely', 'improbable', 'roughly even odds', 'probable', 'very likely', 'nearly certain'];
    const bandOf = (w) => SC.findIndex((b) => b[2] === w || b[3] === w);
    st({
      text: 'Read a likelihood term in someone else\'s product as its fixed range, not as your own feeling: click the range that ICD 203 assigns to "{tq}"[^icd203].',
      title: 'Reverse quiz: pick the range for the term (click a range)',
      state: { tq: 'improbable', pick: '' },
      controls: [{ k: 'tq', type: 'choice', label: 'Term', options: QT.map((w) => [w, w]) }],
      calc: (s) => {
        const [w, i] = String(s.pick).split('|');
        return { picked: w === s.tq ? +i : -1, right: bandOf(s.tq) };
      },
      draw: (f, s) => V(SC.map((b, i) => {
        const shown = s.picked >= 0, cls = shown && i === s.right ? 'blu' : shown && i === s.picked ? 'acc' : '';
        return Box(rng(b), { w: 260, size: 13, cls, set: ['pick', `${s.tq}|${i}`], sub: shown && i === s.right ? `${b[2]} = ${b[3]}` : undefined });
      }), { gap: 6 }),
      cap: (s) => s.picked < 0 ? `Click the range you think "${s.tq}" means.` : s.picked === s.right ? `Right: "${s.tq}" means ${rng(SC[s.right])}. Pick another term above.` : `Not quite: "${s.tq}" means ${rng(SC[s.right])} (blue), not ${rng(SC[s.picked])}.`,
      art: {
        title: 'term_to_range.py', lang: 'py',
        body: (s) => ICDPY + `RANGE = {}
for low, high, word, twin in SCALE:
    RANGE[word] = RANGE[twin] = (low, high)

print(RANGE["${s.tq}"])
# prints (${SC[bandOf(s.tq)][0]}, ${SC[bandOf(s.tq)][1]})`,
        hl: [14, 15],
      },
    });

    const CONF = (n, qu) => (qu === 'doubt' ? 'low' : qu === 'good' && n >= 2 ? 'high' : 'moderate');
    const basis = (n, qu) => {
      const who = { good: n === 1 ? 'a source with a good track record' : 'sources with good track records', cred: n === 1 ? 'a credible source with no track record yet' : 'credible sources with no track record yet', doubt: n === 1 ? 'a source whose reliability is in question' : 'sources whose reliability is in question' }[qu];
      return n === 1 ? `it rests on one report from ${who}` : `${n} independent reports agree, from ${who}`;
    };
    const ConfChart = (p, conf) => {
      const W = 400, lab = 76, pw = W - lab - 8, rows = ['high', 'moderate', 'low'], rh = 34, top = 4, Hh = top + rows.length * rh + 30;
      const X = (v) => lab + (v / 100) * pw;
      return Raw(W, Hh, (x, y) => {
        let s = '';
        rows.forEach((r, i) => {
          const yy = y + top + i * rh;
          s += `<rect x="${x + lab}" y="${yy + 3}" width="${pw}" height="${rh - 6}" rx="4" class="cl ${r === conf ? 'blu' : 'zebra'}"/><text x="${x + lab - 8}" y="${yy + rh / 2 + 4}" text-anchor="end" font-size="12" class="${r === conf ? 'bold bluT' : 'dim'}">${r}</text>`;
        });
        [5, 20, 45, 55, 80, 95].forEach((v) => { s += `<path d="M${x + X(v)} ${y + top} V${y + top + rows.length * rh}" class="rule"/><text x="${x + X(v)}" y="${y + top + rows.length * rh + 13}" text-anchor="middle" font-size="10.5" class="mono dim">${v}</text>`; });
        s += `<text x="${x + lab - 8}" y="${y + top + rows.length * rh + 13}" text-anchor="end" font-size="11" class="dim">likelihood %</text>`;
        s += `<text x="${x + 4}" y="${y + Hh - 1}" font-size="11.5" class="dim">up and down: the evidence · sideways: the event</text>`;
        const ci = rows.indexOf(conf);
        s += `<circle cx="${x + X(p)}" cy="${y + top + ci * rh + rh / 2}" r="8" class="dot acc"/>`;
        return s;
      });
    };
    st({
      text: 'Confidence describes the evidence, not the event: the same likelihood can be held with high confidence when several good, independent sources agree, or with low confidence when it rests on one doubtful report[^ica2017].',
      title: 'Likelihood and confidence are separate measures (made-up example)',
      state: { p: 70, n: 1, qu: 'good' },
      controls: [
        { k: 'p', type: 'range', min: 1, max: 99, step: 1, label: 'Likelihood', fmt: (v) => v + '%' },
        { k: 'n', type: 'range', min: 1, max: 4, step: 1, label: 'Independent reports' },
        { k: 'qu', type: 'choice', label: 'Sources', options: [['good', 'Good track record'], ['cred', 'Credible, no track record'], ['doubt', 'Doubtful or fragmentary']] },
      ],
      calc: (s) => {
        const b = inBand(s.p)[0], term = b[2], conf = CONF(s.n, s.qu);
        const lead = term === 'almost no chance' ? 'there is almost no chance' : term === 'roughly even chance' ? 'there is a roughly even chance' : `it is ${term}`;
        return { conf, s1: `We assess ${lead} (${rng(b)}) that attackers will try another of the district's pump stations within 30 days.`, s2: `We have ${conf} confidence in this judgment because ${basis(s.n, s.qu)}.` };
      },
      draw: (f, s) => V([ConfChart(s.p, s.conf), Doc('The two sentences in the brief', [s.s1, '', { s: s.s2, cls: 'blu' }], { width: 400, size: 13 })], { gap: 12 }),
      cap: 'Dragging the likelihood moves the dot sideways; changing the evidence moves it up or down. The rule used here is a plain reading of the 2017 definitions: high confidence needs high-quality information from multiple sources[^ica2017].',
      art: {
        title: 'Confidence levels, ICA 2017-01D Annex B (exact wording)', lang: 'text',
        body: 'High confidence generally indicates that judgments are based on high-quality information from multiple sources. High confidence in a judgment does not imply that the assessment is a fact or a certainty; such judgments might be wrong.\nModerate confidence generally means that the information is credibly sourced and plausible but not of sufficient quality or corroborated sufficiently to warrant a higher level of confidence.\nLow confidence generally means that the information\'s credibility and/or plausibility is uncertain, that the information is too fragmented or poorly corroborated to make solid analytic inferences, or that reliability of the sources is questionable.',
        hl: (s) => [['high', 'moderate', 'low'].indexOf(s.conf)],
      },
    });

    st({
      text: 'Agencies can agree on a judgment and still differ in confidence: in the January 2017 assessment of Russia\'s election campaign, the [[cia|CIA]], [[fbi|FBI]] and [[nsa|NSA]] all agreed on one key judgment, which the CIA and FBI held with high confidence and the NSA with moderate confidence[^ica2017].',
      title: 'One key judgment, three agencies (ICA 2017-01D, January 6, 2017)',
      draw: () => Table([['Agency', 'Agrees with the judgment', 'Confidence'], ['CIA', 'yes', 'high'], ['FBI', 'yes', 'high'], ['NSA', 'yes', { s: 'moderate', cls: 'acc', b: true }]], { colW: [90, 190, 120], size: 13 }),
      cap: 'A sentence may carry a confidence level with no likelihood term: "We assess with high confidence that Russian military intelligence ... used the Guccifer 2.0 persona" states confidence in a finding about the past[^ica2017].',
      art: {
        title: 'ICA 2017-01D, Key Judgments (exact wording)', lang: 'text', hl: [1],
        body: 'We also assess Putin and the Russian Government aspired to help President-elect Trump\'s election chances when possible by discrediting Secretary Clinton and publicly contrasting her unfavorably to him.\nAll three agencies agree with this judgment. CIA and FBI have high confidence in this judgment; NSA has moderate confidence.\nWe assess with high confidence that Russian military intelligence (General Staff Main Intelligence Directorate or GRU) used the Guccifer 2.0 persona and DCLeaks.com to release US victim data obtained in cyber operations publicly and in exclusives to media outlets and relayed material to WikiLeaks.',
      },
    });

    q({
      q: 'Which sentence follows ICD 203?',
      choices: [
        '"We assess with high confidence that the actor will likely return."',
        '"The actor will likely (55–80%) try again within 30 days. We have moderate confidence in this judgment, which rests on two partner reports."',
        '"There is a serious possibility that the actor will return."',
        '"The actor will probably very likely return."',
      ],
      a: 1,
      why: 'ICD 203 asks for a standard likelihood term and forbids putting a confidence level and a likelihood in the same sentence; the second option uses one term and gives confidence its own sentence[^icd203].',
      hints: ['A confidence level and a likelihood term share one sentence, which ICD 203 forbids.', '', '"Serious possibility" meant anything from 20% to 80% to the people who first wrote it[^kent].', 'Two likelihood terms from different rows and ranges are stacked; use one.'],
    });

    // =====================================================================
    ch('Competing hypotheses: try to rule explanations out');

    const HSTEPS = ['1 List hypotheses', '2 List evidence', '3 Build the matrix', '4 Drop non-diagnostic evidence', '5 Try to disprove each', '6 Test sensitivity', '7 Report all hypotheses', '8 Name what to watch'];
    st({
      text: '[[ach|Analysis of competing hypotheses]] is Heuer\'s eight-step method for choosing between explanations: it starts with every plausible hypothesis instead of a favorite, and it works by trying to disprove each one[^heuer].',
      title: 'The eight steps of ACH (Heuer, 1999)',
      frames: [
        { cap: 'Steps 1 and 2: list every plausible hypothesis, ideally with colleagues who see the problem differently, and every significant item of evidence and argument.', hl: [0, 1], ms: 3000 },
        { cap: 'Steps 3 and 4: build a matrix with hypotheses across the top and evidence down the side, then drop the evidence that has no diagnostic value.', hl: [2, 3], ms: 3000 },
        { cap: 'Steps 5 and 6: try to disprove each hypothesis, then test how much the conclusion depends on a few critical items.', hl: [4, 5], ms: 3000 },
        { cap: 'Steps 7 and 8: report the likelihood of every hypothesis, not only the winner, and name the signs that events are taking a different course.', hl: [6, 7], ms: 3200 },
      ],
      draw: (f) => Stages(HSTEPS, { bw: 200, perRow: 2, cls: (i) => (Math.floor(i / 2) === f ? 'acc' : Math.floor(i / 2) < f ? 'blu' : '') }),
      art: {
        title: 'Heuer, "Step-by-Step Outline of Analysis of Competing Hypotheses" (exact wording)', lang: 'text',
        body: '1. Identify the possible hypotheses to be considered. Use a group of analysts with different perspectives to brainstorm the possibilities.\n2. Make a list of significant evidence and arguments for and against each hypothesis.\n3. Prepare a matrix with hypotheses across the top and evidence down the side. Analyze the "diagnosticity" of the evidence and arguments—that is, identify which items are most helpful in judging the relative likelihood of the hypotheses.\n4. Refine the matrix. Reconsider the hypotheses and delete evidence and arguments that have no diagnostic value.\n5. Draw tentative conclusions about the relative likelihood of each hypothesis. Proceed by trying to disprove the hypotheses rather than prove them.\n6. Analyze how sensitive your conclusion is to a few critical items of evidence. Consider the consequences for your analysis if that evidence were wrong, misleading, or subject to a different interpretation.\n7. Report conclusions. Discuss the relative likelihood of all the hypotheses, not just the most likely one.\n8. Identify milestones for future observation that may indicate events are taking a different course than expected.',
      },
    });

    st({
      text: 'In a made-up case, someone changed a pump station\'s [[plc|PLC]] program at night and its high-pressure alarm stopped working: mark each item of evidence as consistent (C), inconsistent (I) or not applicable (–) with each hypothesis, then count the inconsistencies[^heuer].',
      title: 'ACH matrix: who changed the program at pump station 7? (made-up case; click a cell)',
      state: { m: START },
      controlsTop: true,
      controls: [
        { type: 'button', label: 'Show the model marks', set: { m: MODEL } },
        { type: 'button', label: 'Clear all', set: { m: BLANK } },
      ],
      draw: (f, s) => AchTable(s.m, { click: true }),
      cap: (s) => {
        const c = cnt(s.m), left = (s.m.match(/\?/g) || []).length, list = HS.map((h, j) => `${h} ${c[j]}`).join(', ');
        if (left) return `${28 - left} of 28 cells marked. Click a cell to cycle C → I → –. Inconsistencies so far: ${list}.`;
        const mn = Math.min(...c), win = HS.filter((h, j) => c[j] === mn).join(' and '), diff = [...s.m].filter((ch, i) => ch !== MODEL[i]).length;
        return `Inconsistencies: ${list}. ${win} ${win.includes(' and ') ? 'have' : 'has'} the least evidence against it, so ${win.includes(' and ') ? 'they are' : 'it is'} left standing. ${diff ? `Your marks differ from the model in ${diff} cells; compare with "Show the model marks".` : 'Your marks match the model.'}`;
      },
      note: 'The case is made up. Its pattern follows the 2026 advisory on Iranian-affiliated actors changing PLC logic across US critical infrastructure, including water utilities[^aa26097a].',
      art: { title: 'The hypotheses and the evidence (made-up case)', lang: 'text', body: ACHTEXT },
    });

    st({
      text: 'Evidence that fits every hypothesis, such as the disabled alarm itself, cannot help you choose, so Heuer\'s step 4 sets it aside and leaves the few [[diag|diagnostic]] items that separate the hypotheses[^heuer].',
      title: 'Refining the matrix (model marks)',
      frames: [
        { cap: 'The full matrix: seven items of evidence against four hypotheses.', hl: [], ms: 2400 },
        { cap: 'E1 and E3 are consistent with all four hypotheses, so they cannot help choose between them.', hl: [0], ms: 3000 },
        { cap: 'Step 4 drops E1 and E3. Five items remain, and the counts at the bottom do not change.', hl: [0], ms: 2600 },
        { cap: 'E6 is the only item that separates Iran-linked from Opportunist, so it is the most diagnostic item and the first one to check.', hl: [1], ms: 3200 },
        { cap: 'E7, the angry contractor, is vivid, but no hypothesis is inconsistent with it, so it does not rule any out.', hl: [2], ms: 3200 },
      ],
      draw: (f) => AchTable(MODEL, { hide: f >= 2 ? ['E1', 'E3'] : [], hi: f === 1 ? { E1: 'acc', E3: 'acc' } : f === 3 ? { E6: 'acc' } : f === 4 ? { E7: 'acc' } : {} }),
      art: {
        title: 'Heuer, chapter 8 (exact wording)', lang: 'text',
        body: 'If an item of evidence seems consistent with all the hypotheses, it may have no diagnostic value.\nWhen you do identify items that are highly diagnostic, these should drive your judgment. These are also the items for which you should re-check accuracy and consider alternative interpretations.\nThe pluses, indicating evidence that is consistent with a hypothesis, are far less significant.',
      },
    });

    const DOUBT = ['E2', 'E4', 'E6'];
    st({
      text: 'Before you report, test how much the conclusion rests on a few items: if the address in E6 turns out to belong to a [[vpnsvc|VPN service]] that thousands of people share, nothing rules out an opportunist any more[^heuer].',
      title: 'Inconsistencies per hypothesis, with doubted evidence left out (model marks)',
      state: { d2: false, d4: false, d6: false },
      controls: [
        { k: 'd6', type: 'toggle', label: 'Doubt E6 (the advisory listing)' },
        { k: 'd4', type: 'toggle', label: 'Doubt E4 (the partner\'s scan report)' },
        { k: 'd2', type: 'toggle', label: 'Doubt E2 (the download log)' },
      ],
      calc: (s) => {
        const d = DOUBT.filter((id) => s['d' + id[1]]), c = cnt(MODEL, d), mn = Math.min(...c);
        return { dl: d, c, win: HS.filter((h, j) => c[j] === mn) };
      },
      draw: (f, s) => Bars(HS.map((h, j) => ({ label: h, v: s.c[j], text: String(s.c[j]), cls: s.win.includes(h) ? 'acc' : '' })), { max: 5, width: 240 }),
      cap: (s) => (s.win.length > 1 ? `${s.win.join(' and ')} now tie with the fewest inconsistencies. ` : `${s.win[0]} has the fewest inconsistencies. `) + (s.d6 ? 'E6 is the [[assume|linchpin]] of the judgment: the report must say so, and checking the address comes first.' : 'Turn on "Doubt E6" to see which item the judgment hangs on.'),
      art: {
        title: 'ach.py', lang: 'py',
        body: (s) => `# Scoring an ACH matrix: count the evidence AGAINST each hypothesis (made-up case)
HYPS = ["Iran-linked", "Opportunist", "Insider", "No attack"]
MARKS = {  # C consistent, I inconsistent, - not applicable
    "E1": "CCCC",  # alarm logic turned off
    "E2": "CCCI",  # program download from a rented server
    "E3": "CCCC",  # PLC accepts changes without a password
    "E4": "CCII",  # same server scanned 41 other utilities
    "E5": "CCCI",  # persona posted an operator-screen screenshot
    "E6": "CIII",  # server listed in a federal advisory
    "E7": "--C-",  # former contractor left angry
}
DOUBTED = ${s.dl.length ? '{' + s.dl.map((x) => `"${x}"`).join(', ') + '}' : 'set()'}  # items we no longer trust are left out

def inconsistencies(marks, doubted):
    counts = dict.fromkeys(HYPS, 0)
    for item, row in marks.items():
        if item in doubted:
            continue
        for hyp, mark in zip(HYPS, row):
            if mark == "I":
                counts[hyp] += 1
    return counts

counts = inconsistencies(MARKS, DOUBTED)
print(counts)
# prints {${HS.map((h, j) => `'${h}': ${s.c[j]}`).join(', ')}}
print("fewest:", [h for h in HYPS if counts[h] == min(counts.values())])
# prints fewest: [${s.win.map((h) => `'${h}'`).join(', ')}]`,
        hl: [11, 25, 27],
      },
    });

    st({
      text: 'The written result gives a likelihood for every hypothesis, not only the winner, and names the developments that would change the judgment, so readers know what to watch for[^heuer][^icd203].',
      title: 'Key judgments for the case (made-up example)',
      frames: [
        { cap: 'The main judgment comes first, with a standard likelihood term.', hl: [], ms: 2600 },
        { cap: 'Confidence gets its own sentence and names the item the judgment depends on.', hl: [], ms: 2800 },
        { cap: 'The alternatives get likelihoods too, with the reason each one is less likely.', hl: [0], ms: 3000 },
        { cap: 'The last line names what would change the judgment, which ICD 203 and Heuer\'s step 8 both ask for.', hl: [1, 2], ms: 3000 },
      ],
      draw: (f) => Doc('Key judgments: pump station 7', [
        { s: 'Iranian government-affiliated actors likely (55–80%) changed the program at pump station 7.', cls: f === 0 ? 'acc' : '' }, '',
        { s: 'We have moderate confidence in this judgment. It depends on one item: a federal advisory\'s listing of the server address.', cls: f === 1 ? 'acc' : '' }, '',
        { s: 'An opportunist acting alone is unlikely (20–45%); only the advisory listing argues against it.', cls: f === 2 ? 'acc' : '' }, '',
        { s: 'An insider is very unlikely (5–20%). There is almost no chance (1–5%) that an equipment fault caused the change, because the PLC log records a remote download.', cls: f === 2 ? 'acc' : '' }, '',
        { s: 'We would revise this judgment if the address turns out to be a shared VPN service, or if the same server appears in a criminal case.', cls: f === 3 ? 'acc' : '' },
      ], { width: 400, size: 13, icon: 'doc' }),
      art: {
        title: 'What the standards ask for (exact wording)', lang: 'text',
        body: 'Heuer, step 7: "Report conclusions. Discuss the relative likelihood of all the hypotheses, not just the most likely one."\nICD 203, standard 4: "Products also should identify indicators that, if detected, would affect the likelihood of identified alternatives."\nHeuer, step 8: "Identify milestones for future observation that may indicate events are taking a different course than expected."',
      },
    });

    q({
      q: 'Which single item, if it proved wrong, would most change the Alder Valley judgment?',
      choices: ['E1, the disabled alarm', 'E6, the advisory listing of the server', 'E7, the angry former contractor', 'E3, the PLC without a password'],
      a: 1,
      why: 'E6 is the only item that is consistent with Iran-linked and inconsistent with Opportunist; without it the two tie. Heuer\'s step 6 asks you to find such items and check them first[^heuer].',
      hints: ['E1 fits every hypothesis, so removing it changes nothing.', '', 'No hypothesis is inconsistent with E7, so it does not rule any out.', 'E3 explains how the change was possible, not who made it; it fits every hypothesis.'],
    });

    // =====================================================================
    ch('Requirements: start from the decision');

    const CYC = ['Planning and direction', 'Collection', 'Processing and exploitation', 'Analysis and production', 'Dissemination', 'Evaluation'];
    // six boxes on an ellipse, joined by arrows in order (the kit's Stages has no ring layout)
    const Cycle = (items, on) => {
      const W = 420, Hh = 300, cx = W / 2, cy = Hh / 2, rx = 136, ry = 112, bw = 140;
      const B = items.map((t, i) => Box(t, { w: bw, wrap: bw - 16, size: 13, cls: i === on ? 'acc pop' : i < on ? 'blu' : '' }));
      const C = items.map((_, i) => { const a = (-90 + i * 60) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
      const edge = (i, dx, dy) => { const hw = bw / 2 + 5, hh = B[i].h / 2 + 5, t = Math.min(hw / Math.abs(dx || 1e-9), hh / Math.abs(dy || 1e-9)); return [C[i][0] + dx * t, C[i][1] + dy * t]; };
      return Raw(W, Hh, (x, y) => {
        let s = '';
        items.forEach((_, i) => {
          const j = (i + 1) % items.length, dx = C[j][0] - C[i][0], dy = C[j][1] - C[i][1], [x1, y1] = edge(i, dx, dy), [x2, y2] = edge(j, -dx, -dy), cur = j === on;
          s += `<path d="M${x + x1} ${y + y1} L${x + x2} ${y + y2}" class="ln${cur ? ' acc' : ''}" marker-end="url(#${cur ? 'cbA' : 'cbN'})"/>`;
        });
        B.forEach((b, i) => { s += b.d(x + C[i][0] - bw / 2, y + C[i][1] - b.h / 2); });
        return s;
      });
    };
    st({
      text: 'Intelligence work runs in a [[cycle|cycle]] that starts with a customer\'s requirement and ends with feedback on whether the product met it; US intelligence agencies describe six steps[^odni].',
      title: 'The intelligence cycle, with a made-up water-district example',
      frames: [
        { cap: 'Planning and direction: the water district\'s general manager asks whether the PLC attacks on other utilities could hit the district this month, and needs the answer by Thursday.', hl: [0], ms: 3400 },
        { cap: 'Collection: the analyst gathers federal advisories, partner reports, and the district\'s own modem, firewall and PLC logs.', hl: [1], ms: 3000 },
        { cap: 'Processing and exploitation: the logs are converted to one time zone, addresses are extracted, and a persona\'s posts are translated.', hl: [2], ms: 3000 },
        { cap: 'Analysis and production: the analyst compares the district\'s exposure with the campaign\'s methods and writes the judgment.', hl: [3], ms: 3000 },
        { cap: 'Dissemination: a one-page TLP:AMBER brief goes to the general manager and the SCADA lead on Thursday.', hl: [4], ms: 2800 },
        { cap: 'Evaluation: the general manager says the brief answered the question and asks what removing the modems would cost, which starts the cycle again.', hl: [5], ms: 3400 },
      ],
      draw: (f) => Cycle(CYC, f),
      art: {
        title: 'ODNI, "The Six Steps in the Intelligence Cycle" (exact wording)', lang: 'text',
        body: 'PLANNING AND DIRECTION: Establish the consumer\'s intelligence requirements and plan intelligence activities accordingly.\nCOLLECTION: Gather the raw data required to produce the finished product.\nPROCESSING AND EXPLOITATION: Convert the raw data into a comprehensible format that is usable for production of the finished product.\nANALYSIS AND PRODUCTION: Integrate, evaluate, analyze, and prepare the processed information for inclusion in the finished product.\nDISSEMINATION: Deliver the finished product to the consumer that requested it and to others as applicable.\nEVALUATION: Continually acquire feedback during the Intelligence Cycle and evaluate that feedback to refine each individual step and the cycle as a whole.',
      },
    });

    const PIRS = {
      water: {
        who: 'General manager, Alder Valley Water District',
        dec: 'Take the 14 pump-station modems off the internet this week and run the stations by hand?',
        pir: 'Are actors changing PLC programs at California water utilities, and can anyone on the internet reach the district\'s PLCs? Answer by Thursday 17:00.',
        watch: ['Outside connections to PLC ports 44818, 2222, 102 or 502', 'PLC program changes that match no work order', 'New reports of PLC changes at other water utilities'],
        src: 'Modem and firewall logs, PLC event logs, federal advisories, the water ISAC',
        prod: 'One-page brief to the general manager, TLP:AMBER, Thursday 17:00',
        id: 'PIR-2026-07', due: '2026-07-30T17:00',
      },
      cio: {
        who: 'Chief information officer, Alder County',
        dec: 'Require phishing-resistant MFA for all 300 contractor accounts before the budget vote?',
        pir: 'Are attackers using stolen contractor accounts against California counties, and how are they getting them? Answer in two weeks.',
        watch: ['Partner reports of break-ins through contractor accounts', 'Contractor sign-ins to the county from unusual places or hours', 'Help-desk calls asking to reset a contractor\'s MFA'],
        src: 'County sign-in logs, help-desk tickets, partner reports, MS-ISAC',
        prod: 'Two-page assessment for the CIO and county executive, TLP:AMBER',
        id: 'PIR-2026-08', due: '2026-08-14T12:00',
      },
      elect: {
        who: 'Registrar of voters, Alder County',
        dec: 'Add staff to watch the election-results website on election night?',
        pir: 'Is any group planning to flood or deface California county election websites during the next election? Answer two weeks before election day.',
        watch: ['Online posts naming California election sites as targets', 'Test floods of traffic against the results site', 'Partner reports of attacks on other states\' election sites'],
        src: 'Web server and content-delivery logs, open sources, state and federal partners',
        prod: 'Warning to the elections office and county IT, TLP:GREEN',
        id: 'PIR-2026-09', due: 'two weeks before election day',
      },
    };
    const lbl = (t) => ({ s: t, cls: 'dim', size: 11.5 });
    st({
      text: 'A [[pir|priority intelligence requirement]] turns a decision-maker\'s question into one that collectors and analysts can answer by a deadline; the [[nice|NICE]] Threat Analysis role lists developing such requirements and checking whether they were met as tasks[^nice].',
      title: 'From a decision to a product (made-up examples; pick a customer)',
      state: { who: 'water' },
      controls: [{ k: 'who', type: 'choice', label: 'Customer', options: [['water', 'Water district manager'], ['cio', 'County CIO'], ['elect', 'Registrar of voters']] }],
      draw: (f, s) => {
        const P = PIRS[s.who], bx = (lab, lines, cls) => Box([lbl(lab), ...[].concat(lines).map((t) => ({ s: t }))], { w: 400, wrap: 372, size: 13, cls });
        return V([bx('Decision', P.dec), Arrow({ dir: 'down', len: 22 }), bx('Requirement (PIR)', P.pir, 'acc'), Arrow({ dir: 'down', len: 22 }), bx('What would answer it', P.watch.map((w) => '• ' + w)), Arrow({ dir: 'down', len: 22 }), bx('Where to look', P.src), Arrow({ dir: 'down', len: 22 }), bx('Product and deadline', P.prod, 'blu')], { gap: 2 });
      },
      cap: 'Without the decision, "send me everything" has no end; with it, the analyst knows what to collect, what to leave out and when the answer stops being useful. NICE task T1055 is "Determine if priority information requirements are satisfied"[^nice].',
      art: {
        title: 'Requirement record (made-up)', lang: 'yaml', hl: [2, 3],
        body: (s) => {
          const P = PIRS[s.who];
          return `requirement: ${P.id}
customer: ${P.who}
decision: "${P.dec}"
question: "${P.pir}"
deadline: ${P.due}
indicators:
${P.watch.map((w) => `  - ${w}`).join('\n')}
collection: ${P.src}
product: ${P.prod}
satisfied: pending   # set after the customer reads the product`;
        },
      },
    });

    const RFI = [
      { t: '13:05', s: 'County security team sends an RFI', sub: '"Is 203.0.113.45 known to be malicious? We need an answer by 15:00."' },
      { t: '13:10', s: 'Analyst searches past reports and earlier RFIs', sub: 'no earlier mention of the address' },
      { t: '13:20', s: 'Analyst asks the water ISAC and federal partners' },
      { t: '14:10', s: 'A partner points to a federal advisory that lists the address', sub: 'the advisory is TLP:CLEAR, so it can be passed on' },
      { t: '14:40', s: 'Answer sent: listed as Iranian-affiliated infrastructure; moderate confidence; TLP:AMBER; update by Friday', cls: 'acc' },
    ];
    st({
      text: 'A [[rfi|request for information]] is one specific question with a deadline, such as "Is 203.0.113.45 malicious?"; a useful answer gives what is known, how sure the analyst is, the [[tlp|TLP]] label and the next update. The [[nice|NICE]] Threat Analysis role lists answering such requests as a task[^nice].',
      title: 'Answering an RFI in under two hours (made-up example)',
      frames: RFI.map((e, i) => ({ cap: ['The request names the question, the deadline and, in the record, the decision it serves: whether to block the address.', 'The analyst checks what is already known before asking anyone else.', 'Partners may hold what the analyst does not; NICE lists both generating and answering RFIs as tasks[^nice].', 'The partner\'s answer comes with its own label, which decides how far it can travel.', 'The answer gives the finding, the confidence, the TLP label and an update date, 20 minutes before the deadline.'][i], hl: [[0, 1, 2, 3], [], [], [5, 6], [5, 6, 7, 8, 9, 10]][i], ms: 3000 })),
      draw: (f) => Timeline(RFI.map((e) => ({ t: e.t, s: e.s, sub: e.sub })), { upto: f, on: f, width: 400 }),
      art: {
        title: 'RFI record (made-up)', lang: 'yaml',
        body: `rfi: RFI-2026-0412
from: Alder County security team
question: Is 203.0.113.45 known to be malicious?
purpose: decide whether to block it at the county firewall
needed_by: 2026-07-27T15:00
answer: >
  Listed in a federal advisory as a server used by Iranian-affiliated
  actors against PLCs. Moderate confidence: one listing, no other reports.
tlp: AMBER
answered: 2026-07-27T14:40
update_by: 2026-07-31`,
      },
    });

    // 41 made-up scan times over 48 hours (first scan at hour 0)
    const SCANS = Array.from({ length: 41 }, (_, i) => +(((i * 0.6180339887) % 1) * 48).toFixed(1)).sort((a, b) => a - b);
    const ScanStrip = (d) => {
      const W = 400, x0 = 14, pw = W - 28, X = (h) => x0 + (h / 48) * pw, top = 26, Hh = 118;
      return Raw(W, Hh, (x, y) => {
        let s = `<path d="M${x + x0} ${y + top + 52} H${x + x0 + pw}" class="rule strong"/>`;
        [0, 12, 24, 36, 48].forEach((h) => { s += `<text x="${x + X(h)}" y="${y + top + 66}" text-anchor="${h === 0 ? 'start' : h === 48 ? 'end' : 'middle'}" font-size="11" class="mono dim">${h} h</text>`; });
        SCANS.forEach((h, i) => { s += `<circle cx="${x + X(h)}" cy="${y + top + 8 + (i % 3) * 16}" r="5" class="dot ${h > d ? 'blu' : 'acc'}"/>`; });
        s += `<path d="M${x + X(d)} ${y + 14} V${y + top + 54}" class="ln acc" style="stroke-width:2"/><text x="${x + X(d) + (d > 26 ? -6 : 6)}" y="${y + 11}" text-anchor="${d > 26 ? 'end' : 'start'}" font-size="12" class="bold accT">warning sent at ${d} h</text>`;
        s += `<text x="${x + x0}" y="${y + Hh - 2}" font-size="11.5" class="dim">red: scanned first · blue: warned first</text>`;
        return s;
      });
    };
    st({
      text: 'A [[iw|warning]] helps only the people who get it before the attacker reaches them: in this made-up two-day scan of 41 utilities, a warning sent {d} after the first scan arrives ahead of the scanner at {n} of them[^icd203].',
      title: 'Scan times at 41 utilities (made-up) and the moment the warning goes out',
      state: { d: 12 },
      controls: [{ k: 'd', type: 'range', min: 0, max: 48, step: 1, label: 'Hours until the warning', fmt: (v) => v + ' h' }],
      calc: (s) => ({ n: SCANS.filter((h) => h > s.d).length }),
      draw: (f, s) => ScanStrip(s.d),
      cap: 'ICD 203 calls analysis timely only if it is "disseminated in time for it to be actionable by customers"[^icd203]. A five-line warning can go out in an hour; the full advisory can follow. NICE lists preparing warning reports and notifying people of imminent hostile activity as tasks[^nice].',
      art: {
        title: 'A five-line warning (made-up)', lang: 'text',
        body: (s) => `WARNING · TLP:GREEN · sent ${s.d} h after the first scan
What: 203.0.113.45 is scanning water utilities for PLCs on TCP port 44818.
Do now: block 203.0.113.45 at your firewall; check that no PLC answers on 44818, 2222, 102 or 502 from the internet.
Basis: one partner's firewall logs and our own scan data; moderate confidence.
Next: a full advisory within 48 hours.`,
      },
    });

    q({
      q: 'Alder County\'s CIO emails: "Send me everything you have on ransomware." What do you do first?',
      choices: ['Send the last 30 days of ransomware news and advisories', 'Ask what decision the answer will feed and by when, then write it down as a requirement', 'Pull every ransomware indicator from the threat feed into a spreadsheet', 'Start a full ransomware threat assessment'],
      a: 1,
      why: 'A requirement starts from the decision: "everything" can be neither collected nor finished. Asking "for which decision, and by when?" turns the request into a question you can answer and check[^odni][^nice].',
      hints: ['Thirty days of news gives the CIO more to read but does not answer a question.', '', 'Indicators answer a detection question, which the CIO has not asked.', 'A full assessment may answer the wrong question, and arrive late.'],
    });

    // =====================================================================
    ch('Sources: track record, confirmation and independence');

    const LET = [['A', 'Reliable'], ['B', 'Usually reliable'], ['C', 'Fairly reliable'], ['D', 'Not usually reliable'], ['E', 'Unreliable'], ['F', 'Cannot be judged']];
    const NUM = [['1', 'Confirmed'], ['2', 'Probably true'], ['3', 'Possibly true'], ['4', 'Doubtfully true'], ['5', 'Improbable'], ['6', 'Cannot be judged']];
    const EXR = {
      partner: ['A partner utility whose logs have been accurate most of the time over three years, with a few errors, reports scans from 203.0.113.45. Your own firewall logs show the same scans.', 'B', '1', 'The partner has a history of valid information most of the time (B). Your own logs are an independent source that confirms the report (1).'],
      vendor: ['A security company blog with a good record says 203.0.113.45 belongs to an Iranian-linked group. Nothing else confirms it yet.', 'B', '2', 'A good record makes the source usually reliable (B). The claim is logical and fits other information but is not confirmed (2).'],
      persona: ['A persona that has made false claims before says it controls the district\'s whole water system. Your logs show one PLC changed.', 'E', '5', 'The source has a history of invalid information (E). The claim is contradicted by the district\'s own logs (5).'],
      newacct: ['A forum account created yesterday posts 40 real Alder County employee email addresses and says it has 2,000 more.', 'F', '3', 'With no reporting history the source must be rated F, which does not mean it lies. The 40 real addresses agree with known information, but the 2,000 are unconfirmed (3).'],
    };
    st({
      text: 'Rate every report twice with a [[rel|source reliability rating]]: the source by its track record, from A (reliable) to F (cannot be judged), and the information by whether independent sources confirm it, from 1 (confirmed) to 6 (cannot be judged)[^fm2223].',
      title: 'Rating four reports (made-up examples; pick one)',
      state: { ex: 'partner' },
      controls: [{ k: 'ex', type: 'choice', label: 'Report', options: [['partner', 'Partner\'s logs'], ['vendor', 'Company blog'], ['persona', 'Persona claim'], ['newacct', 'New forum account']] }],
      draw: (f, s) => {
        const [txt, l, n] = EXR[s.ex];
        const tl = Table([['', 'Source'], ...LET], { colW: [28, 150], size: 12.5, hi: { [LET.findIndex((r) => r[0] === l) + 1]: 'acc' } });
        const tn = Table([['', 'Information'], ...NUM], { colW: [28, 140], size: 12.5, hi: { [NUM.findIndex((r) => r[0] === n) + 1]: 'acc' } });
        return V([Doc('The report', [txt], { width: 400 }), H([tl, tn], { gap: 16, align: 'top' }), Pill(`Rating: ${l}${n}`, { cls: 'acc', size: 14 })], { gap: 12 });
      },
      cap: (s) => EXR[s.ex][3] + '[^fm2223]',
      art: {
        title: 'FM 2-22.3, Tables B-1 and B-2 (exact wording)', lang: 'text',
        body: LET.map(([k], i) => `${k}  ${['Reliable: No doubt of authenticity, trustworthiness, or competency; has a history of complete reliability', 'Usually Reliable: Minor doubt about authenticity, trustworthiness, or competency; has a history of valid information most of the time', 'Fairly Reliable: Doubt of authenticity, trustworthiness, or competency but has provided valid information in the past', 'Not Usually Reliable: Significant doubt about authenticity, trustworthiness, or competency but has provided valid information in the past', 'Unreliable: Lacking in authenticity, trustworthiness, and competency; history of invalid information', 'Cannot Be Judged: No basis exists for evaluating the reliability of the source'][i]}`).join('\n') + '\n' + NUM.map(([k], i) => `${k}  ${['Confirmed: Confirmed by other independent sources; logical in itself; Consistent with other information on the subject', 'Probably True: Not confirmed; logical in itself; consistent with other information on the subject', 'Possibly True: Not confirmed; reasonably logical in itself; agrees with some other information on the subject', 'Doubtfully True: Not confirmed; possible but not logical; no other information on the subject', 'Improbable: Not confirmed; not logical in itself; contradicted by other information on the subject', 'Cannot Be Judged: No basis exists for evaluating the validity of the information'][i]}`).join('\n'),
        hl: (s) => [LET.findIndex((r) => r[0] === EXR[s.ex][1]), 6 + NUM.findIndex((r) => r[0] === EXR[s.ex][2])],
      },
    });

    st({
      text: 'Three news stories that all quote the same [[persona|persona]] post are one source, not three ([[circular|circular reporting]]): FM 2-22.3 rates information as confirmed only when other independent sources confirm it[^fm2223].',
      title: 'Tracing a claim back to its source (made-up example)',
      frames: [
        { cap: 'A persona posts that it controls the district\'s whole water system.', hl: [0], ms: 2600 },
        { cap: 'Three outlets repeat the claim: A and C quote the post, and B quotes A.', hl: [1, 2, 3], ms: 3000 },
        { cap: 'A draft brief calls the claim "widely reported", as if three sources had confirmed it.', hl: [1, 2, 3], ms: 2800 },
        { cap: 'Traced back, all three stories rest on the one post, so the claim keeps the persona\'s rating.', hl: [1, 2, 3], ms: 3000 },
        { cap: 'The district\'s own logs are independent, and they show one PLC changed at one station.', hl: [4], ms: 3000 },
      ],
      draw: (f) => Net({
        nodes: {
          post: { at: [0, 1], icon: 'chat', label: 'Persona post', sub: 'claims the whole system', cls: f === 0 || f === 3 ? 'acc' : '' },
          a: { at: [1, 0], icon: 'globe', label: 'Outlet A', cls: f >= 1 ? (f === 3 ? 'off' : '') : 'off' },
          b: { at: [1, 1], icon: 'globe', label: 'Outlet B', cls: f >= 1 ? (f === 3 ? 'off' : '') : 'off' },
          c: { at: [1, 2], icon: 'globe', label: 'Outlet C', cls: f >= 1 ? (f === 3 ? 'off' : '') : 'off' },
          draft: { at: [2, 1], icon: 'doc', label: 'Draft brief', sub: f >= 4 ? 'one PLC, one station' : f >= 2 ? '"widely reported"' : '', cls: f >= 2 ? 'acc' : 'off' },
          logs: { at: [2, 2], icon: 'server', label: 'District logs', sub: 'independent', cls: f >= 4 ? 'blu' : 'off' },
        },
        links: [
          { a: 'post', b: 'a', cls: f >= 1 ? 'acc' : 'off' },
          { a: 'a', b: 'b', cls: f >= 1 ? 'acc' : 'off' },
          { a: 'post', b: 'c', cls: f >= 1 ? 'acc' : 'off' },
          { a: 'b', b: 'draft', cls: f >= 2 ? 'acc' : 'off' },
          { a: 'logs', b: 'draft', cls: f >= 4 ? 'blu' : 'off', pkt: f >= 4 ? 0.5 : undefined },
        ],
      }, { cw: 146, rh: 100 }),
      art: {
        title: 'Source trace (made-up)', lang: 'text',
        body: 'Persona post: the original claim\nOutlet A: quotes the persona post (not independent)\nOutlet B: quotes Outlet A (not independent)\nOutlet C: quotes the persona post (not independent)\nDistrict logs: PLC and modem logs (independent)',
      },
    });

    q({
      q: 'A forum account created yesterday posts 40 email addresses of Alder County employees, all real, and claims it has 2,000 more. How do you rate the report?',
      choices: ['E3: the source is unreliable', 'F3: no track record; agrees with some known information', 'A1: the addresses are real', 'F6: nothing can be judged'],
      a: 1,
      why: 'With no reporting history the source must be rated F, which does not mean it lies. The 40 real addresses agree with known information, but the claim of 2,000 more is unconfirmed, so the information is 3, possibly true[^fm2223].',
      hints: ['E requires a history of invalid information; a new account has no history at all.', '', 'A requires a history of complete reliability, and the 2,000 are unconfirmed.', 'Part of the post can be checked: the 40 addresses are real.'],
    });

    // =====================================================================
    ch('Biases that bend analysis');

    const BIAS = {
      expect: ['The pump tripped at 02:00; given the Iranian PLC campaign, this is likely another attack.', 'The analyst expected an attack and read a routine trip as one. It takes more, and clearer, evidence to recognize an unexpected cause than an expected one.', 'List the ordinary causes first (sensor fault, power dip, operator change) and check the PLC log for a remote download before judging.', 'We tend to perceive what we expect to perceive. A corollary of this principle is that it takes more information, and more unambiguous information, to recognize an unexpected phenomenon than an expected one.'],
      vivid: ['The former contractor\'s angry emails make him our main suspect.', 'A vivid, personal story outweighs duller but stronger evidence, such as a partner\'s scan data from 41 utilities.', 'Put the story into the ACH matrix: it fits one hypothesis and contradicts none, so it does not rule any out.', 'Specifically, information that is vivid, concrete, and personal has a greater impact on our thinking than pallid, abstract information that may actually have substantially greater value as evidence.'],
      absence: ['No other pump stations were affected.', 'Nobody checked: most stations\' modems do not keep logs, so finding nothing says little.', 'Say what was searched and for which dates: "Logs exist for 3 of 14 stations; those 3 show no outside connections from July 1 to 30."', 'We seldom take the absence of evidence into account.'],
      small: ['All five phishing emails we saw came from one sender, so the campaign uses a single sender.', 'Five samples that agree feel convincing, but they may not represent a large campaign.', 'Ask partners how many messages they saw, and keep confidence low until the sample grows.', 'If an analyst is stuck with only a small amount of evidence and cannot determine how representative this evidence is, confidence in judgments based on this evidence should be low regardless of the consistency of the information.'],
      discredit: ['The partner withdrew its report about the address, but the Iranian link still looks strong.', 'The impression created by the withdrawn report outlives the report.', 'Re-run the matrix without the withdrawn item and write down what the remaining evidence supports.', 'Impressions tend to persist even after the evidence that created those impressions has been fully discredited.'],
      anchor: ['Day 1: about 2,000 records exposed. Day 10, after forensics found a full export of the customer database: probably 3,000 to 5,000.', 'Each new estimate moved up from the last one in small steps instead of starting again from the new evidence.', 'Re-estimate from the evidence, not from the last number: a full export means up to all 38,000 customers.', 'Typically, however, the starting point serves as an anchor or drag that reduces the amount of adjustment, so the final estimate remains closer to the starting point than it ought to be.'],
      avail: ['Ransomware is the most likely cause of the outage; we have seen three ransomware cases this year.', 'Recent, memorable cases come to mind easily, so they feel more likely than they are.', 'Count the base rate: of the district\'s outages this year, how many were attacks?', 'People are using the availability rule of thumb whenever they estimate frequency or probability on the basis of how easily they can recall or imagine instances of whatever it is they are trying to estimate.'],
    };
    st({
      text: 'Heuer\'s review of psychology research lists predictable errors: analysts see what they expect, give vivid stories too much weight, overlook missing evidence, trust small samples that agree, keep impressions after the evidence is discredited, and [[anchoring|anchor]] on first numbers[^heuer].',
      title: 'Spot the bias in a draft sentence (made-up drafts; pick a bias)',
      state: { b: 'expect' },
      controls: [{ k: 'b', type: 'choice', label: 'Bias', options: [['expect', 'Expectation'], ['vivid', 'Vividness'], ['absence', 'Missing evidence'], ['small', 'Small sample'], ['discredit', 'Discredited evidence'], ['anchor', 'Anchoring'], ['avail', 'Availability']] }],
      draw: (f, s) => {
        const [d, w, fx] = BIAS[s.b];
        return Doc('Draft sentence', [{ s: d, cls: 'acc' }, '', { s: 'What went wrong', b: true }, w, '', { s: 'Better', b: true }, { s: fx, cls: 'blu' }], { width: 400, size: 13, icon: 'doc' });
      },
      cap: (s) => (s.b === 'avail' ? 'Heuer names this the [[availability|availability]] rule: a shortcut that works until recent or vivid cases distort it[^heuer].' : 'Each draft is plausible on first reading; the fix replaces the shortcut with a check that the reader can repeat[^heuer].'),
      art: { title: 'Heuer, Psychology of Intelligence Analysis (exact wording)', lang: 'text', body: (s) => BIAS[s.b][3] },
    });

    st({
      text: 'Anchoring is measurable: in an experiment Heuer describes, students who started from 10% estimated on average that 25% of United Nations members are in Africa, while students who started from 65% estimated 45%[^heuer].',
      title: 'Same question, different starting numbers (averages)',
      frames: [
        { cap: 'Both groups get the same question: what percentage of United Nations members are in Africa?', hl: [], ms: 2600 },
        { cap: 'Group 1 starts from 10% and adjusts upward. Its average answer is 25%.', hl: [0], ms: 2800 },
        { cap: 'Group 2 starts from 65% and adjusts downward. Its average answer is 45%.', hl: [1], ms: 2800 },
        { cap: 'Arbitrary starting numbers left the two averages 20 points apart. In an incident, the first count of affected systems or records works the same way.', hl: [0, 1], ms: 3400 },
      ],
      draw: (f) => Scale({
        min: 0, max: 100, width: 400, ticks: [0, 20, 40, 60, 80], fmt: (v) => v + '%',
        bands: [f === 0 ? { from: 1, to: 99, label: 'what percentage?', cls: 'off' } : null, f >= 1 ? { from: 10, to: 25, label: 'group 1: 10% → 25%', cls: 'blu' + (f === 1 ? ' pop' : '') } : null, f >= 2 ? { from: 45, to: 65, label: 'group 2: 65% → 45%', cls: 'acc' + (f === 2 ? ' pop' : '') } : null].filter(Boolean),
        marks: [f >= 1 ? { v: 25, label: 'avg 25%', cls: 'blu' } : null, f >= 2 ? { v: 45, label: 'avg 45%', cls: 'acc' } : null].filter(Boolean),
      }),
      art: { title: 'Heuer, chapter 12 (exact wording)', lang: 'text', body: 'When this was done in one experiment that used this question, those starting with an anchor of 10 percent produced adjusted estimates that averaged 25 percent.\nThose who started with an anchor of 65 percent produced adjusted estimates that averaged 45 percent.' },
    });

    const LogWindow = (ret, age) => {
      const W = 400, x0 = 10, pw = W - 20, D = Math.max(ret, age) * 1.08, X = (v) => x0 + pw - (v / D) * pw, Hh = 104;
      const stp = [10, 30, 50, 100, 200].find((k) => D / k <= 5) || 365;
      return Raw(W, Hh, (x, y) => {
        let s = `<rect x="${x + X(ret)}" y="${y + 18}" width="${X(0) - X(ret)}" height="18" rx="3" class="bar blu"/><text x="${x + X(0) - 4}" y="${y + 13}" text-anchor="end" font-size="12" class="bold bluT">logs you can search: ${ret} days</text>`;
        s += `<rect x="${x + X(age)}" y="${y + 52}" width="${Math.max(2, X(0) - X(age))}" height="10" rx="3" class="bar acc"/><text x="${x + (X(age) < W / 2 ? X(age) : X(0) - 4)}" y="${y + 48}" text-anchor="${X(age) < W / 2 ? 'start' : 'end'}" font-size="12" class="bold accT">attacker present: ${age} days</text>`;
        s += `<path d="M${x + x0} ${y + 72} H${x + x0 + pw}" class="rule strong"/>`;
        for (let v = 0; v <= D; v += stp) s += `<text x="${x + X(v)}" y="${y + 86}" text-anchor="${v === 0 ? 'end' : 'middle'}" font-size="11" class="mono dim">${v === 0 ? 'today' : v + ' d ago'}</text>`;
        return s;
      });
    };
    st({
      text: 'A search that finds nothing covers only the dates your logs cover[^heuer]: with {ret} of logs, an intrusion that began {age} ago {v}.',
      title: 'What a clean search can and cannot show (drag the numbers in the sentence)',
      state: { ret: 30, age: 200 },
      controls: [
        { k: 'ret', type: 'range', min: 7, max: 400, step: 1, label: 'Logs kept', fmt: (v) => v + ' days' },
        { k: 'age', type: 'range', min: 1, max: 700, step: 1, label: 'Intrusion began', fmt: (v) => v + ' days' },
      ],
      calc: (s) => ({ v: s.age <= s.ret ? 'shows up from its first day' : `started ${s.age - s.ret} days before your oldest log` }),
      draw: (f, s) => LogWindow(s.ret, s.age),
      cap: 'When the intrusion is older than the logs, a clean search says nothing about how it began. Write the window into the finding: "Firewall logs for the last {ret} show no connections from the address; older logs were not kept." US agencies found Volt Typhoon had kept access to some victims for at least five years[^aa24038a].',
      art: {
        title: 'Hunting for one address (KQL, Microsoft Sentinel)', lang: 'kql', hl: [2, 5],
        body: (s) => `// Did 203.0.113.45 ever reach our network? Searches only what is kept.
CommonSecurityLog
| where TimeGenerated > ago(${s.ret}d)
| where SourceIP == "203.0.113.45" or DestinationIP == "203.0.113.45"
| summarize first_seen = min(TimeGenerated), last_seen = max(TimeGenerated), events = count()
// no rows means "not seen in the last ${s.ret} days", not "never"`,
      },
    });

    q({
      q: 'In the ACH matrix, your team lead keeps returning to the former contractor who left angry (E7). Why does that item count for little?',
      choices: ['It fits the insider hypothesis but contradicts none of the others, so it rules nothing out', 'Former contractors cannot be insiders', 'Three weeks is too long ago to matter', 'It contradicts every hypothesis'],
      a: 0,
      why: 'ACH ranks hypotheses by the evidence against them. E7 is vivid and fits the insider story, but it does not argue against any hypothesis, so it cannot narrow the field; Heuer warns that vivid, personal information gets more weight than its value as evidence[^heuer].',
      hints: ['', 'A former contractor is a standard insider case.', 'Three weeks is recent.', 'E7 is marked C for Insider and not applicable for the other three.'],
    });

    // =====================================================================
    ch('Writing the product');

    const ADV = [
      ['TLP:GREEN · Advisory 2026-07-031 · July 29, 2026', 'For: water and wastewater utilities in the region'],
      ['Bottom line: an outside actor changed a PLC program at a California water district\'s pump station on July 26 and turned off its high-pressure alarm. Utilities should take PLCs off the public internet this week.'],
      ['We assess Iranian government-affiliated actors likely (55–80%) made the change.', 'We have moderate confidence in this judgment, which rests on one federal listing of the server address.', 'Further attempts on exposed PLCs at California water utilities are very likely (80–95%) in the next 30 days.'],
      ['At 03:41 on July 26, a program download reached the PLC through its cellular modem from 203.0.113.45 (PLC event log).', 'The same address scanned port 44818 at 41 other utilities that week (partner report, rated B2).', 'Operators ran the station by hand for six hours; no customer lost water (the district).'],
      ['1. By August 1, remove public addresses from PLC modems, or allow only your SCADA server.', '2. Today, block 203.0.113.45 at your firewall.', '3. Compare each PLC\'s program with your last known-good copy.'],
      ['Indicators: 203.0.113.45; inbound connections to ports 44818, 2222, 102 or 502 from outside your network. Hunt query below.'],
      ['First advisory on this activity. Next update by August 5.'],
    ];
    const SECCAP = [
      'The header gives the [[tlp|TLP]] label first, then a number and date so readers can cite the advisory and spot updates. TLP:GREEN lets utilities share it within their community, but not on public channels[^first].',
      'The bottom line says what happened and what to do in two sentences, so a manager who reads nothing else can act.',
      'Each [[kj|key judgment]] uses a standard likelihood term; confidence gets its own sentence[^icd203].',
      'Facts carry their source in brackets, with a rating where it helps, so readers can tell what was observed from what was judged.',
      'Actions say what, by when and how to check. "Patch and harden your systems" gives a reader nothing to do.',
      'Indicators let defenders search their own logs. The behavior, outside connections to PLC ports, still matches after the attacker changes address.',
      'ICD 203 asks each product to say whether its judgments are new, unchanged or changed from earlier products[^icd203].',
    ];
    st({
      text: 'An advisory puts the bottom line first, then the [[kj|key judgments]] with likelihood and confidence, then facts with their sources, then actions with deadlines; ICD 203 asks for "a clear main analytic message up front"[^icd203], which Army writing calls [[bluf|bottom line up front]][^ar2550].',
      title: 'A complete advisory (made-up example; click a section)',
      state: { sec: 1 },
      draw: (f, s) => Doc('PLC changed at a water district', ADV.flatMap((rows, i) => [...rows.map((t, k) => ({ s: t, b: i === 0 && k === 0, cls: s.sec === i ? 'acc' : '', set: ['sec', i] })), '']).slice(0, -1), { width: 400, icon: 'doc', tag: 'TLP:GREEN', tagCls: 'ink' }),
      cap: (s) => SECCAP[s.sec],
      note: 'Under TLP 2.0, TLP:GREEN information may be shared with peers and partner organizations within the recipients\' community, but not through publicly accessible channels[^first].',
      art: {
        title: 'Hunt query attached to the advisory (KQL, Microsoft Sentinel)', lang: 'kql', hl: (s) => (s.sec === 5 ? [3, 4] : []),
        body: `// Connections to PLC ports from outside the network, last 30 days
CommonSecurityLog
| where TimeGenerated > ago(30d)
| where DestinationPort in (44818, 2222, 102, 502)
| where not(ipv4_is_private(SourceIP))
| summarize hits = count(), first_seen = min(TimeGenerated) by SourceIP, DestinationIP, DestinationPort
| order by hits desc`,
      },
    });

    const FIX = {
      vague: ['Threat actors may be leveraging sophisticated techniques to target critical infrastructure.', 'No actor, action, target, date or likelihood; the reader learns nothing to act on.', 'At 03:41 on July 26, a server at 203.0.113.45 changed the program of a pump-station PLC at a California water district through its cellular modem.', 'ICD 203 (8): "analytic products should express judgments as clearly and precisely as possible, reducing ambiguity by addressing the likelihood, timing, and nature of the outcome or development."'],
      kent: ['There is a serious possibility of further attacks.', '"Serious possibility" can mean 20% or 80%, and "further attacks" has no target or time.', 'Further attempts against internet-exposed PLCs at California water utilities are very likely (80–95%) in the next 30 days.', 'Kent: "The word \'possible\' (and its cognates) must not be modified."'],
      mixed: ['We assess with high confidence that Iran was likely behind the attack.', 'A confidence level and a likelihood share one sentence, and "high confidence" overstates a link that rests on one listing.', 'We assess Iranian government-affiliated actors likely (55–80%) changed the program. We have moderate confidence in this judgment, which rests on one federal listing of the server address.', 'ICD 203 (2)(b): products "must not combine a confidence level and a degree of likelihood, which refers to an event or development, in the same sentence."'],
      claim: ['The hacktivist group took control of the district\'s water system.', 'The group\'s claim is reported as fact, and it is larger than what the logs show.', 'A persona claimed control of the district\'s whole water system. The district\'s logs show one PLC changed at one pump station; operators ran it by hand for six hours.', 'ICD 203 (3): "Analytic products should clearly distinguish statements that convey underlying intelligence information used in analysis from statements that convey assumptions or judgments."'],
      gap: ['No evidence of compromise was found at the other stations.', 'The sentence hides that most stations do not keep logs, so nothing could have been found.', 'Modem logs exist for 3 of the other 13 stations; those 3 show no outside connections from July 1 to 30. The other 10 do not keep logs.', 'Heuer: "We seldom take the absence of evidence into account."'],
      action: ['Organizations should patch and harden their systems.', 'Nobody can tell what to do, by when, or how to check that it is done.', 'By August 1, remove public addresses from pump-station modems. Until then, allow port 44818 only from the SCADA server at 10.40.1.5. Owner: SCADA lead.', 'ICD 203 (5): "Products should add value by addressing prospects, context, threats, or factors affecting opportunities for action."'],
    };
    st({
      text: 'Weak sentences in intelligence products fail in a few repeatable ways: no actor or date, a vague probability, confidence and likelihood in one sentence, a claim reported as fact, an unsearched gap, or an action nobody can carry out.',
      title: 'Fix this sentence (made-up drafts; try your own rewrite first)',
      state: { fx: 'vague', show: false },
      controlsTop: true,
      controls: [
        { k: 'fx', type: 'choice', label: 'Draft', options: [['vague', 'No actor or date'], ['kent', 'Vague probability'], ['mixed', 'Confidence + likelihood'], ['claim', 'Claim as fact'], ['gap', 'Unsearched gap'], ['action', 'Vague action']] },
        { k: 'show', type: 'toggle', label: 'Show the rewrite' },
      ],
      draw: (f, s) => {
        const [d, p, r] = FIX[s.fx];
        return Doc('Draft sentence', [{ s: d, cls: 'acc' }, '', { s: 'Problem', b: true }, p, '', { s: 'Rewrite', b: true }, s.show ? { s: r, cls: 'blu' } : { s: 'Write your own version, then turn on "Show the rewrite".', dim: true }], { width: 400, size: 13, icon: 'doc' });
      },
      cap: (s) => (s.show ? 'The rewrite names who, what, where and when, uses a standard likelihood term where it judges, and leaves nothing for the reader to guess.' : 'Try the rewrite yourself before you look.'),
      art: { title: 'The rule the draft breaks (exact wording)', lang: 'text', body: (s) => FIX[s.fx][3] },
      note: 'Sources for the rules: ICD 203[^icd203], Kent[^kent] and Heuer[^heuer].',
    });

    const AUD = {
      gm: ['TLP:AMBER', 'acc', ['Someone outside the district changed the program at pump station 7 and turned off its high-pressure alarm. Operators ran the station by hand for six hours; no customer lost water.', 'Decision needed today: approve taking all 14 pump-station modems off the public internet. Cost: about two technician days. Risk if we wait: further attempts on exposed PLCs at California water utilities are very likely in the next 30 days.']],
      eng: ['TLP:AMBER', 'acc', ['03:41 UTC July 26: program download to the PS7 PLC (10.40.2.20) through the modem, from 203.0.113.45.', 'Changed: the high-pressure alarm block is disabled. Compare with the June 30 known-good project file.', 'Do now: remove port forwarding on all 14 modems; allow 44818 only from 10.40.1.5.']],
      util: ['TLP:GREEN', 'ink', ['A California water district (name withheld) had a PLC program changed through an internet-exposed cellular modem.', 'Indicator: 203.0.113.45. Hunt for inbound connections to ports 44818, 2222, 102 and 502.', 'Share within the water sector; not on public channels.']],
      pub: ['TLP:CLEAR', 'ink', ['Water service was not interrupted. A control device at one pump station was changed without permission, and staff ran the station by hand while it was fixed.', 'The district has removed internet access to similar devices.']],
    };
    const AUDNOTE = ['General manager: leaves out addresses, ports and program details; keeps the decision, the cost and the risk.', 'SCADA engineers: leaves out the attribution debate; keeps exact times, addresses and settings.', 'Other utilities: leaves out the district\'s name and internal addresses; keeps the method and the indicators.', 'The public: leaves out the method and the indicators; keeps the effect on service and what was done.'];
    st({
      text: 'Write the same finding differently for each reader, at the lowest classification and widest sharing level the sources allow, so it reaches everyone who must act[^bja]; scoping reports to their audiences is a NICE Threat Analysis task[^nice].',
      title: 'One finding, four readers (made-up example; pick a reader)',
      state: { aud: 'gm' },
      controls: [{ k: 'aud', type: 'choice', label: 'Reader', options: [['gm', 'General manager'], ['eng', 'SCADA engineers'], ['util', 'Other utilities'], ['pub', 'The public']] }],
      draw: (f, s) => {
        const [tag, tc, rows] = AUD[s.aud];
        return Doc({ gm: 'Brief for the general manager', eng: 'Note for the SCADA team', util: 'Advisory for regional utilities', pub: 'Public statement' }[s.aud], rows.flatMap((r) => [r, '']).slice(0, -1), { width: 400, size: 13, icon: 'doc', tag, tagCls: tc });
      },
      cap: 'The 2015 fusion-center guidance says products should be written "at the lowest possible classification and dissemination level, in order to share the products as widely as possible," and for decision makers "who are not well-versed in cyber matters"[^bja].',
      art: { title: 'What each version leaves out', lang: 'text', body: AUDNOTE.join('\n'), hl: (s) => [['gm', 'eng', 'util', 'pub'].indexOf(s.aud)] },
    });

    st({
      text: 'Map each action to an [[attack|ATT&CK]] technique and mark whether a log showed it or the analyst inferred it, so defenders hunt for behavior that still works after the attacker changes address[^t0883][^t0845][^t0843][^t0889][^t0878].',
      title: 'ATT&CK for ICS mapping for the case (made-up events)',
      draw: () => Table([
        ['Technique', 'What happened', 'Evidence'],
        ['T0883 Internet Accessible Device', 'PLC reached through the modem\'s public address', 'observed: modem log'],
        ['T0845 Program Upload', 'program copied off the PLC before it was edited', { s: 'inferred: not logged', cls: 'acc', b: true }],
        ['T0843 Program Download', 'changed program sent to the PLC at 03:41', 'observed: PLC event log'],
        ['T0889 Modify Program', 'high-pressure alarm block disabled', 'observed: file comparison'],
        ['T0878 Alarm Suppression', 'no alarm reached operators as pressure rose', 'observed: HMI alarm history'],
      ], { colW: [150, 170, 120], size: 12 }),
      cap: 'An inferred technique still goes in the table, marked as inferred, so readers do not mistake a reasoned guess for a log entry. MITRE lists program upload among the methods of the 2026 water campaign[^t0845].',
    });

    q({
      q: 'Rewrite this sentence from a draft brief so it meets the standards in this chapter: "We assess with high confidence that hacktivists likely compromised the county\'s website and stole all resident data."',
      a: 'Separate the claim, the observed facts, the judgment and the confidence, and keep the scope to what was checked. For example (made-up details): "On March 3, a group calling itself X posted that it stole all resident data from the county website. The county\'s web logs show one database query from 198.51.100.7 that returned 212 records (web server log). We assess the group likely (55–80%) took those 212 records; logs from February 1 to March 5 show no larger theft. We have moderate confidence in this judgment, which rests on the county\'s own logs."',
      why: 'The original puts a confidence level and a likelihood in one sentence, reports a claim as fact and states a scope ("all") that nothing supports[^icd203].',
    });

    // =====================================================================
    ch('The Diamond Model and pivoting', { detail: true });

    const DV = {
      adv: ['Adversary', 'Iranian-affiliated?', 'Adversary: Iranian government-affiliated actors, likely, with moderate confidence. It is the weakest feature: it rests on one listing.', 1],
      infra: ['Infrastructure', '203.0.113.45 + modem', 'Infrastructure: 203.0.113.45, a rented server abroad, and the district\'s own cellular modem. High confidence: both appear in logs.', 2],
      cap: ['Capability', 'engineering software', 'Capability: the vendor\'s engineering software, used to send a changed program; no malware. High confidence: PLC log and file comparison.', 3],
      vic: ['Victim', 'PS7 PLC, Alder Valley', 'Victim: the pump station 7 PLC of the Alder Valley Water District. Confirmed by the district.', 4],
    };
    const Diamond = (sel) => {
      const W = 440, Hh = 250, bw = 150, B = (k) => Box([{ s: DV[k][0], cls: 'bold' }, { s: DV[k][1], size: 12 }], { w: bw, size: 13, cls: sel === k ? 'acc' : '', set: ['v', k] });
      const P = { adv: [(W - bw) / 2, 0], infra: [0, 100], cap: [W - bw, 100], vic: [(W - bw) / 2, 200] };
      const bx = Object.fromEntries(Object.keys(P).map((k) => [k, B(k)]));
      const C = (k) => [P[k][0] + bw / 2, P[k][1] + bx[k].h / 2];
      return Raw(W, Hh, (x, y) => {
        let s = '';
        [['adv', 'infra'], ['adv', 'cap'], ['infra', 'vic'], ['cap', 'vic']].forEach(([a, b]) => { const [x1, y1] = C(a), [x2, y2] = C(b); s += `<path d="M${x + x1} ${y + y1} L${x + x2} ${y + y2}" class="ln"/>`; });
        const [ax, ay] = C('adv'), [vx, vy] = C('vic'), [ix, iy] = C('infra'), [cx, cy] = C('cap');
        s += `<path d="M${x + ax} ${y + ay} L${x + vx} ${y + vy}" class="ln" stroke-dasharray="5 4"/><path d="M${x + ix} ${y + iy} L${x + cx} ${y + cy}" class="ln" stroke-dasharray="5 4"/>`;
        s += `<text x="${x + W / 2 - 8}" y="${y + iy - 6}" text-anchor="end" font-size="11" class="dim" style="paint-order:stroke;stroke:var(--fig);stroke-width:4px">technology</text>`;
        s += `<text x="${x + W / 2 + 6}" y="${y + iy + 30}" font-size="11" class="dim" style="paint-order:stroke;stroke:var(--fig);stroke-width:4px">social-political</text>`;
        Object.keys(P).forEach((k) => { s += bx[k].d(x + P[k][0], y + P[k][1]); });
        return s;
      });
    };
    st({
      text: 'The [[diamond|Diamond Model]] records each intrusion event as four connected features, adversary, infrastructure, capability and victim, each with its own confidence, so an analyst sees what is known and what is missing[^diamond].',
      title: 'One event from the case as a diamond (made-up; click a feature)',
      state: { v: 'adv' },
      draw: (f, s) => Diamond(s.v),
      cap: (s) => DV[s.v][2],
      note: 'Axiom 1 of the model: "For every intrusion event there exists an adversary taking a step towards an intended goal by using a capability over infrastructure against a victim to produce a result." The authors add that "most features are expected to be unknown" when an event is first found[^diamond].',
      art: {
        title: 'Diamond event record (made-up)', lang: 'yaml', hl: (s) => [DV[s.v][3]],
        body: `event: AVWD-2026-07-26-01
adversary: Iranian-affiliated actors            # confidence: moderate
infrastructure: 203.0.113.45 (rented server); PS7 cellular modem   # confidence: high
capability: engineering software; program download                # confidence: high
victim: PS7 PLC, Alder Valley Water District    # confidence: confirmed
timestamp: 2026-07-26T03:41:00Z
phase: actions on objectives
result: success (alarm disabled)
direction: infrastructure-to-victim
methodology: PLC program change
resources: engineering software, rented server`,
      },
    });

    st({
      text: '[[pivot|Pivoting]] uses one known feature to find others[^diamond]: from the server address, partners find other utilities it scanned; at those victims, the same program change; and from that method, a group already described in a federal advisory[^aa26097a].',
      title: 'Three pivots around the diamond (made-up results)',
      frames: [
        { cap: 'Start from what you have: one address in the modem log.', hl: [], ms: 2400 },
        { cap: 'Infrastructure to victims: partners search their logs for 203.0.113.45 and find 41 utilities it scanned, 3 of which it connected to.', hl: [0], ms: 3200 },
        { cap: 'Victims to capability: at the 3 connected sites, the same alarm block was disabled the same way.', hl: [1], ms: 3000 },
        { cap: 'Capability to adversary: the method matches the federal description of Iranian-affiliated actors changing PLC logic. Each pivot adds a link, and each link needs its own confidence[^aa26097a].', hl: [2], ms: 3600 },
      ],
      draw: (f) => Net({
        nodes: {
          adv: { at: [1, 0], icon: 'attacker', label: 'Iranian-affiliated', sub: 'adversary', cls: f >= 3 ? 'acc' : 'off' },
          infra: { at: [0, 1], icon: 'server', label: '203.0.113.45', sub: 'infrastructure', cls: f === 0 ? 'acc' : 'blu' },
          cap: { at: [2, 1], icon: 'code', label: 'Same alarm change', sub: 'capability', cls: f === 2 ? 'acc' : f > 2 ? 'blu' : 'off' },
          vic: { at: [1, 2], icon: 'drop', label: '41 utilities', sub: 'victims', cls: f === 1 ? 'acc' : f > 1 ? 'blu' : 'off' },
        },
        links: [
          { a: 'infra', b: 'vic', label: 'pivot 1', cls: f === 1 ? 'acc' : f > 1 ? 'blu' : 'off', pkt: f === 1 ? 0.5 : undefined },
          { a: 'vic', b: 'cap', label: 'pivot 2', cls: f === 2 ? 'acc' : f > 2 ? 'blu' : 'off', pkt: f === 2 ? 0.5 : undefined },
          { a: 'cap', b: 'adv', label: 'pivot 3', cls: f === 3 ? 'acc' : 'off', pkt: f === 3 ? 0.5 : undefined },
          { a: 'adv', b: 'infra', dash: true, cls: 'off' },
        ],
      }, { cw: 150, rh: 104 }),
      art: {
        title: 'Pivot notes (made-up)', lang: 'text',
        body: 'pivot 1  203.0.113.45 -> partner logs -> 41 utilities scanned, 3 connected\npivot 2  3 connected sites -> program comparison -> same alarm block disabled\npivot 3  method -> federal advisory -> Iranian-affiliated PLC campaign',
      },
    });

    q({
      q: 'In the hallway, your director asks about the Alder Valley case: "So, was it Iran?" Answer in two sentences.',
      a: '"Likely, but not certain: we assess Iranian government-affiliated actors likely (55–80%) made the change, because the server that sent it is listed in a federal advisory on their PLC campaign. We have moderate confidence, because that listing is the only item that ties them to it; if the address turns out to be a shared VPN service, an opportunist fits the evidence just as well."',
      why: 'The answer leads with the bottom line, uses a standard likelihood term, gives confidence its own sentence and names the linchpin item that would change the judgment[^icd203][^heuer].',
    });
  },
});
