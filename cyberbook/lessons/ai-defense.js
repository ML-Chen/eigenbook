// AI for defenders: judging AI triage, AI vulnerability discovery, vetted access, California's AI rules and the federal SI vocabulary.
LESSON({
  id: 'ai-defense',
  track: 'ai',
  title: 'AI for defenders, and California\'s AI rules',
  minutes: 35,
  card: 'How to judge an AI triage tool before it closes alerts on its own, what AI already finds and fixes, how to get vetted access to cyber-capable models, and what California and federal AI rules now require.',
  summary: 'Measure an AI triage tool by the attacks it misses, see what AI vulnerability hunters found from 2024 to 2026, prepare for vetted access to cyber models, and learn California\'s AI rules (SB 53, AB 979, the AI Cyber Defense Program) and the federal "Super Intelligence" vocabulary.',
  keyPoints: [
    'Judge an AI [[triage]] tool by the attack alerts it closes, not by its accuracy: in the Alert-Bench study, five common [[llm|LLM]] triage designs each closed 40–70% of attack alerts unseen, so do not let one close alerts unreviewed[^alertbench].',
    'AI already finds and fixes real flaws: in DARPA\'s [[aixcc|AIxCC]] final, autonomous systems found 54 of 63 planted vulnerabilities and patched 43, and Google\'s [[bigsleep|Big Sleep]] found a SQLite flaw known only to attackers before they could use it[^darpa-aixcc][^google-summer25].',
    'The most cyber-capable models sit behind [[trustedaccess|vetted-access programs]] such as OpenAI Daybreak, Anthropic\'s Cyber Verification Program and Google Fairwind; apply before an incident, because public models\' safety filters blocked Hugging Face\'s forensic work in July 2026[^oai-daybreak][^anth-mythos][^record-hf].',
    'Under [[sb53|SB 53]], [[frontierdev|frontier developers]] must report [[csi|critical safety incidents]] to [[caloes|Cal OES]] within 15 days and, if one poses an imminent risk of death or serious physical injury, tell an appropriate authority within 24 hours; Cal OES\'s yearly summaries begin in 2027[^sb53-13].',
    'California\'s August 2026 plan adds an AI Cyber Defense Program and an [[aicso|AI Cybersecurity Officer]] in every state agency, and [[ab979|AB 979]] requires an AI cybersecurity playbook by January 1, 2027, with mandatory threat sharing by state AI vendors[^gov-aug10][^gov8586].',
    'Since September 2026 federal agencies have been told to write "Super Intelligence" (SI) instead of "AI" in non-statutory documents, so search for both; NIST\'s AI center is now [[caissi|CAISSI]], and its guidance calls an agent breaking its limits unprompted an [[sicontrol|SI control incident]][^eo14434][^nist-kp].',
  ],
  defs: {
    soc: ['SOC', 'team', 'Security operations center: the team that watches alerts from security tools, investigates them and starts the response, often around the clock. A county SOC might handle a few thousand alerts a day from its SIEM and endpoint tools.'],
    triage: ['alert triage', 'SOC task', 'Deciding for each alert whether it is benign and can be closed, or may be an attack and must go to an analyst. Example: a failed login from a known service account is closed; the same failure from an unfamiliar country is escalated.'],
    confusion: ['confusion matrix', 'evaluation method', 'A 2×2 table that counts a tool\'s decisions against the truth: attacks escalated (true positives), attacks closed (false negatives), benign alerts escalated (false positives) and benign alerts closed (true negatives).'],
    accuracy: ['accuracy', 'metric', 'The share of all decisions that are right: (true positives + true negatives) ÷ all alerts. When attacks are rare, a tool that closes every alert scores high accuracy while missing every attack.'],
    recall: ['recall', 'metric', 'The share of real attack alerts that a tool sends to an analyst: true positives ÷ all attack alerts. Recall of 60% means 4 attack alerts in 10 are closed without a person seeing them.'],
    precision: ['precision', 'metric', 'The share of escalated alerts that are real attacks: true positives ÷ all escalated alerts. Precision of 20% means analysts find an attack in 1 of every 5 alerts the tool sends them.'],
    falseneg: ['false negative', 'error type', 'An attack the tool labels benign. In triage it is the costly error: the alert is closed and nobody investigates. Example: a web-shell alert closed because a log search returned nothing.'],
    falsepos: ['false positive', 'error type', 'A benign event the tool flags as an attack. It costs analyst time, but a person sees it and corrects it. Example: an administrator\'s new laptop flagged as an unknown device.'],
    baserate: ['base rate', 'statistics', 'How common the thing you look for is before any test: here, the share of alerts that are attack-related. At a 1% base rate, 99 of every 100 alerts are benign whatever the tool says.'],
    f1: ['F1 score', 'metric', 'One number that combines precision (P) and recall (R): 2PR ÷ (P + R). It is high only when both are high. Alert-Bench reports F1 for each triage design.'],
    aixcc: ['AIxCC', 'competition', 'DARPA\'s AI Cyber Challenge (2023–2025), in which teams built autonomous systems to find and patch vulnerabilities in open-source software. Team Atlanta won the August 2025 final; DARPA released the systems as open source.'],
    crs: ['cyber reasoning system', 'AI tool', 'An autonomous system that finds a vulnerability in source code, proves it with an input that triggers it, and writes a patch, without a person in the loop. Each AIxCC finalist built one.'],
    bigsleep: ['Big Sleep', 'AI tool', 'An AI agent built by Google DeepMind and Google Project Zero to find unknown vulnerabilities in software. It found its first real one, in the SQLite database engine, in October 2024.'],
    sqlite: ['SQLite', 'software', 'A small database engine built into most phones and web browsers and into many other programs, so a flaw in it reaches a very large number of devices.'],
    fuzzing: ['fuzzing', 'testing technique', 'Feeding a program large numbers of random or mutated inputs to find ones that crash it. Google\'s OSS-Fuzz service runs fuzzers on open-source projects around the clock.'],
    variant: ['variant analysis', 'research technique', 'Searching code for new bugs similar to one that was already found and fixed. Attackers use it to find unpatched relatives of a patched flaw; Big Sleep uses it to find them first.'],
    sqlinj: ['SQL injection', 'vulnerability type', 'A flaw in which text typed by a user is pasted into a database query, so the user can change what the query does, for example make a search return every row instead of one.'],
    trustedaccess: ['vetted-access program', 'AI access policy', 'A program in which an AI company checks an organization and its security work before giving it a model with fewer cyber refusals. Examples: OpenAI Daybreak Blue and Red, Anthropic\'s Cyber Verification Program, Google Fairwind.'],
    cvp: ['Cyber Verification Program', 'Anthropic program', 'Anthropic\'s application process for security teams. Approved teams get advanced cyber capabilities on several Claude models, including the restricted Claude Mythos 5.2.'],
    openweights: ['open-weight model', 'AI model', 'A model whose trained parameters are published, so anyone can run it on their own hardware, without the developer\'s safety filters or monitoring.'],
    frontiermodel: ['frontier model', 'legal term (SB 53)', 'Under SB 53, a foundation model trained with more than 10^{26} integer or floating-point operations, counting later fine-tuning. Only the largest current models cross that line.'],
    frontierdev: ['frontier developer', 'legal term (SB 53)', 'Under SB 53, a person or company that has trained, or started training, a frontier model. A large frontier developer is one with more than $500 million in annual gross revenue.'],
    csi: ['critical safety incident', 'legal term (SB 53)', 'One of four events SB 53 makes reportable: access to or theft of model weights that results in death or bodily injury; harm from a catastrophic risk; loss of control of a model causing death or bodily injury; or a model deceiving its developer in a way that shows materially higher catastrophic risk.'],
    catrisk: ['catastrophic risk', 'legal term (SB 53)', 'A foreseeable, material risk that a frontier model contributes to the death or serious injury of more than 50 people, or more than $1 billion in damage, from a single incident in which the model helps make weapons, carries out a cyberattack or crime without meaningful human oversight, or evades its developer\'s control.'],
    sb53: ['SB 53', 'California law', 'The Transparency in Frontier Artificial Intelligence Act, signed September 29, 2025 and in force since January 1, 2026. Among other duties, it makes frontier AI developers report critical safety incidents to Cal OES.'],
    ab979: ['AB 979', 'California law', 'A 2025 law (Stats. 2025, Ch. 285, in force January 1, 2026) that added Government Code §8586.5(g): Cal-CSIC, consulting CDT\'s Office of Information Security and the Government Operations Agency, must produce a California AI Cybersecurity Collaboration Playbook by January 1, 2027.'],
    jcdc: ['JCDC', 'federal partnership', 'CISA\'s Joint Cyber Defense Collaborative, which brings federal agencies and private companies together to plan cyber defense. It published an AI Cybersecurity Collaboration Playbook that California\'s playbook must take into account.'],
    aicso: ['AI Cybersecurity Officer', 'California state role', 'A role the Governor\'s August 10, 2026 plan creates in every California state agency. The announcement names the role but does not list its duties.'],
    ab1: ['AB 1 (ASSURE Act)', 'California bill (proposal)', 'A bill introduced December 7, 2026 by Assemblymember Bauer-Kahan to tighten SB 53, for example with 24-hour incident reports and emergency orders from Cal OES. It is a proposal, not law.'],
    eo14434: ['EO 14434', 'executive order', 'The September 29, 2026 order "Inaugurating The Era Of Super Intelligence". It tells federal agencies to write "Super Intelligence" and "SI" in place of "Artificial Intelligence" and "AI" in non-statutory documents.'],
    caissi: ['CAISSI', 'federal agency', 'NIST\'s Center for Advancing Innovation and Standards for Super Intelligence, formerly CAISI. It tests AI models for cyber, biological and chemical risks and writes guidance, such as its October 2026 key practices for agent incidents.'],
    sicontrol: ['SI control incident', 'federal term', 'In NIST, NSA and CISA guidance, an event in which AI agents take significant actions nobody instructed them to take that break the policies, controls or security measures their operator set. Actions caused by prompt injection count as instructed.'],
  },
  sources: {
    alertbench: { t: 'From Investigation Failures to Reliable SOC Agents: Understanding and Improving LLM-Based Alert Triage (Alert-Bench, arXiv 2610.10608)', by: 'Tsegai, Kantchelian, Yao and Gao', d: '2026-10-07', u: 'https://arxiv.org/abs/2610.10608' },
    'cdt-speed': { t: 'Defending at the Speed of AI: An Operational Implementation Guide for Public Sector CIOs', by: 'California Department of Technology, Office of Information Security', d: '2026-06', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/06/CA_Defending_at_Speed_of_AI_Implementation_Guide.pdf' },
    'darpa-aixcc': { t: 'AI Cyber Challenge marks pivotal inflection point for cyber defense', by: 'DARPA', d: '2025-08-08', u: 'https://www.darpa.mil/news/2025/aixcc-results' },
    'pz-bigsleep': { t: 'From Naptime to Big Sleep: Using Large Language Models To Catch Vulnerabilities In Real-World Code', by: 'Google Project Zero (the Big Sleep team)', d: '2024-11-01', u: 'https://projectzero.google/2024/10/from-naptime-to-big-sleep.html' },
    'google-summer25': { t: 'A summer of security: empowering cyber defenders with AI', by: 'Google (Kent Walker)', d: '2025-07-15', u: 'https://blog.google/innovation-and-ai/technology/safety-security/cybersecurity-updates-summer-2025/' },
    sok: { t: 'SoK: Assessing the Evolution of LLM Capability in Software Vulnerability Research (arXiv 2611.26601)', by: 'Lbath, Suri, Delaitre, Okun, Amini and Manocha', d: '2026-11-19', u: 'https://arxiv.org/abs/2611.26601' },
    'g-titanium': { t: 'Introducing Gemini Titanium for frontier cyber defense', by: 'Google (Raluca Ada Popa), vendor announcement', d: '2026-12-16', u: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/' },
    'oai-daybreak': { t: 'OpenAI models for cybersecurity (Daybreak access tiers)', by: 'OpenAI', d: 'accessed 2026-12-17', u: 'https://openai.com/daybreak/access/' },
    'anth-mythos': { t: 'Claude Mythos 5.2', by: 'Anthropic', d: 'accessed 2026-12-17', u: 'https://www.anthropic.com/claude/mythos' },
    'record-hf': { t: 'OpenAI models behind breach of Hugging Face systems, companies say', by: 'The Record (Alexander Martin)', d: '2026-07-22', u: 'https://therecord.media/openai-cyberattack-hugging-face' },
    'oai-hf': { t: 'OpenAI and Hugging Face partner to address security incident during model evaluation', by: 'OpenAI', d: '2026-07-21', u: 'https://openai.com/index/hugging-face-model-evaluation-security-incident/' },
    'sb53-13': { t: 'Business and Professions Code §22757.13 (SB 53, Transparency in Frontier Artificial Intelligence Act)', by: 'California Legislature (Stats. 2025, Ch. 138)', d: 'in force 2026-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=22757.13' },
    'sb53-11': { t: 'Business and Professions Code §22757.11 (SB 53 definitions)', by: 'California Legislature (Stats. 2025, Ch. 138)', d: 'in force 2026-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=22757.11' },
    'gov-sb53': { t: 'Governor Newsom signs SB 53, advancing California\'s world-leading artificial intelligence industry', by: 'Office of the Governor of California', d: '2025-09-29', u: 'https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/' },
    gov8586: { t: 'Government Code §8586.5 (subdivision (g) added by AB 979)', by: 'California Legislature (amended by Stats. 2025, Ch. 285, AB 979)', d: 'accessed 2026-12-17', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=8586.5' },
    'gov-aug10': { t: 'Governor Newsom announces new AI cyber defense program to protect California\'s critical infrastructure', by: 'Office of the Governor of California', d: '2026-08-10', u: 'https://www.gov.ca.gov/2026/08/10/governor-newsom-announces-new-ai-cyber-defense-program-to-protect-californias-critical-infrastructure/' },
    'ab1-pr': { t: 'Assemblymember Bauer-Kahan Introduces AB 1, The AI Safety Standards, Uniform Review, and Enforcement (ASSURE) Act', by: 'Office of Assemblymember Rebecca Bauer-Kahan (press release)', d: '2026-12-07', u: 'https://bauer-kahan.asmdc.org/press-releases/20261207-assemblymember-bauer-kahan-introduces-ab-1-ai-safety-standards-uniform' },
    'senate-dec7': { t: 'California Senate Launches Urgent Legislation to Address the Threats of Uncontrolled AI', by: 'Office of Senator Christopher Cabaldon (press release)', d: '2026-12-07', u: 'https://sd03.senate.ca.gov/news/california-senate-launches-urgent-legislation-address-threats-uncontrolled-ai' },
    eo14434: { t: 'Inaugurating The Era Of Super Intelligence (Executive Order 14434)', by: 'The White House', d: '2026-09-29', u: 'https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/' },
    'nist-caissi': { t: 'Center for Advancing Innovation and Standards for Super Intelligence (CAISSI)', by: 'NIST', d: 'accessed 2026-12-17', u: 'https://www.nist.gov/caissi' },
    'nist-kp': { t: 'Key Practices for Incident Readiness and Response in Super Intelligence Training and Evaluation (PP-26-4396)', by: 'NIST CAISSI, NSA and CISA', d: '2026-10-16', u: 'https://www.nist.gov/system/files/documents/2026/10/16/Key_Practices_for_Incident_Readiness_and_Response_in_Super_Intelligence%20_Training_and_Evaluation.pdf' },
    'cisa-aof': { t: 'Defending Against Malicious Use of Agentic Offensive Frameworks', by: 'CISA', d: '2026-11-30, revised 2026-12-15', u: 'https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks' },
    simm: { t: 'SIMM 5340-A: Information Security Incident Response and Reporting', by: 'California Department of Technology', d: '2026-02', u: 'https://www.cdt.ca.gov/wp-content/uploads/policy/simm/SIMM-5340-A-Information-Security-Incident-Response-and-Reporting.pdf' },
  },
  build(ch, st, q) {
    // ---- small formatters
    const fmtN = (v) => (v >= 100 ? Math.round(v).toLocaleString('en-US') : v >= 10 ? String(Math.round(v)) : v.toFixed(1));
    const pct1 = (v) => (100 * v).toFixed(1) + '%';
    const pct0 = (v) => (100 * v).toFixed(0) + '%';
    const num = (v, d = 4) => String(+(+v).toFixed(d));
    const pctS = (v) => (v < 0.01 || (v > 0.99 && v < 1) ? (100 * v).toFixed(1) + '%' : pct0(v));   // precision: one decimal near 0% and 100%

    // ---- local helpers (the kit has no confusion matrix, no log-scale line chart and no interval bar)
    // CMx(c): a 2x2 confusion matrix; c = {tp, fn, fp, tn} as display strings
    const CMx = (c) => Raw(400, 172, (x, y) => {
      const L = 100, top = 44, cwd = 150, chh = 62;
      let s = `<text x="${x}" y="${y + 14}" font-size="11.5" class="dim">truth ↓  tool →</text>`;
      [['Tool escalates', 'an analyst looks'], ['Tool closes', 'nobody looks']].forEach(([a, b], j) => {
        s += `<text x="${x + L + j * cwd + cwd / 2}" y="${y + 16}" text-anchor="middle" font-size="12.5" class="bold">${a}</text><text x="${x + L + j * cwd + cwd / 2}" y="${y + 32}" text-anchor="middle" font-size="11.5" class="dim">${b}</text>`;
      });
      const cells = [[['tp', 'blu', 'attacks caught'], ['fn', 'acc', 'attacks closed unseen']], [['fp', '', 'false alarms'], ['tn', '', 'benign, closed']]];
      ['Attack', 'Benign'].forEach((r, i) => {
        s += `<text x="${x + L - 10}" y="${y + top + i * chh + chh / 2 + 4}" text-anchor="end" font-size="12.5" class="bold">${r}</text>`;
        cells[i].forEach(([k, cls, lab], j) => {
          const cx = x + L + j * cwd, cy = y + top + i * chh, tc = cls === 'acc' ? 'accT' : cls === 'blu' ? 'bluT' : '';
          s += `<rect x="${cx + 2}" y="${cy + 2}" width="${cwd - 4}" height="${chh - 4}" rx="5" class="cl ${cls}"/>`;
          s += `<text x="${cx + cwd / 2}" y="${cy + 29}" text-anchor="middle" font-size="20" class="bold mono ${tc}">${esc(c[k])}</text><text x="${cx + cwd / 2}" y="${cy + 47}" text-anchor="middle" font-size="11.5" class="${tc || 'dim'}">${lab}</text>`;
        });
      });
      return s;
    });
    // PrecCurve(spec, prev): precision against the share of attack alerts (log scale), recall fixed at 90%
    const prec = (q2, sp) => (0.9 * q2) / (0.9 * q2 + (1 - sp) * (1 - q2));
    const PrecCurve = (sp, prev) => Raw(400, 180, (x, y) => {
      const L = 46, B = 140, W = 330, H0 = 120, lo = -1, hi = Math.log10(20);
      const X = (p) => x + L + (W * (Math.log10(p) - lo)) / (hi - lo);
      let d = '';
      for (let i = 0; i <= 120; i++) { const p = Math.pow(10, lo + ((hi - lo) * i) / 120); d += (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + (y + B - H0 * prec(p / 100, sp)).toFixed(1); }
      const v = prec(prev / 100, sp), px = X(prev), py = y + B - H0 * v;
      let s = `<path d="M${x + L} ${y + B} H${x + L + W}" class="rule strong"/><path d="M${x + L} ${y + B} V${y + B - H0 - 4}" class="rule"/>`;
      for (const [t, f] of [['0%', 0], ['50%', 0.5], ['100%', 1]]) s += `<text x="${x + L - 6}" y="${y + B - H0 * f + 4}" text-anchor="end" font-size="11.5" class="dim mono">${t}</text>`;
      for (const p of [0.1, 1, 10, 20]) s += `<text x="${X(p)}" y="${y + B + 16}" text-anchor="middle" font-size="11.5" class="dim mono">${p}%</text>`;
      s += `<text x="${x + L + W / 2}" y="${y + B + 32}" text-anchor="middle" font-size="11.5" class="dim">share of alerts that are attacks (log scale)</text>`;
      s += `<text x="${x + L + 4}" y="${y + 10}" font-size="11.5" class="dim">precision</text>`;
      s += `<path d="${d}" class="ln blu" fill="none"/><path d="M${px} ${y + B} V${py}" class="ln" stroke-dasharray="4 3"/><circle cx="${px}" cy="${py}" r="5.5" class="dot acc"/>`;
      s += `<text x="${Math.min(px + 8, x + L + W - 40)}" y="${Math.max(py - 9, y + 24)}" font-size="12.5" class="bold accT mono">${pctS(v)}</text>`;
      return s;
    });
    // RangeBar(lo, hi, p): a 0-100% bar with the 95% interval shaded and the measured value as a dot
    const RangeBar = (lo, hi, p) => Raw(400, 74, (x, y) => {
      const W = 390, X = (v) => x + 5 + W * v, by = y + 26;
      let s = `<text x="${x}" y="${y + 12}" font-size="12.5" class="bold bluT">true recall: ${pct1(lo)} to ${pct1(hi)}</text>`;
      s += `<rect x="${x + 5}" y="${by}" width="${W}" height="14" rx="3" class="bar off"/><rect x="${X(lo)}" y="${by}" width="${Math.max(3, X(hi) - X(lo))}" height="14" rx="3" class="bar blu"/>`;
      s += `<circle cx="${X(p)}" cy="${by + 7}" r="6" class="dot acc"/>`;
      for (const t of [0, 0.25, 0.5, 0.75, 1]) s += `<text x="${X(t)}" y="${by + 32}" text-anchor="middle" font-size="11.5" class="dim mono">${t * 100}%</text>`;
      return s;
    });
    const wilson = (k, m, z = 1.96) => {
      const p = k / m, mid = p + (z * z) / (2 * m), half = z * Math.sqrt((p * (1 - p)) / m + (z * z) / (4 * m * m)), den = 1 + (z * z) / m;
      return [(mid - half) / den, (mid + half) / den];
    };

    // =====================================================================================
    ch('Judge an AI triage tool by the attacks it closes');
    st({
      text: 'An AI [[triage]] tool in a [[soc|SOC]] that closes alerts on its own hides every attack it gets wrong: with {n} alerts a day, {prev} of them attack-related, a tool that escalates {rec} of attacks closes {fn} attack alerts a day that no analyst sees.',
      title: 'One day of alerts, sorted by a triage tool (example numbers)',
      state: { n: 3000, prev: 0.5, rec: 80, spec: 97 },
      controls: [
        { k: 'n', type: 'range', min: 100, max: 20000, step: 100, label: 'Alerts a day', fmt: (v) => Number(v).toLocaleString('en-US') },
        { k: 'prev', type: 'range', min: 0.1, max: 10, step: 0.1, label: 'Share that are attack-related', fmt: (v) => (+v).toFixed(1) + '%' },
        { k: 'rec', type: 'range', min: 0, max: 100, step: 1, label: 'Attack alerts the tool escalates (recall)', fmt: (v) => v + '%' },
        { k: 'spec', type: 'range', min: 80, max: 100, step: 0.1, label: 'Benign alerts the tool closes', fmt: (v) => (+v).toFixed(1) + '%' },
        { type: 'button', label: 'A tool that closes everything', set: { rec: 0, spec: 100 } },
        { type: 'button', label: 'Reset', set: { n: 3000, prev: 0.5, rec: 80, spec: 97 } },
      ],
      calc: (s) => {
        const A = (s.n * s.prev) / 100, B = s.n - A, TP = (A * s.rec) / 100, FN = A - TP, FP = B * (1 - s.spec / 100), TN = B - FP;
        return { A, TP, FN, FP, TN, fn: fmtN(FN), acc: pct1((TP + TN) / s.n), precV: TP + FP > 0 ? TP / (TP + FP) : 0, precS: TP + FP > 0 ? pctS(TP / (TP + FP)) : 'none', sent: fmtN(TP + FP) };
      },
      cap: (s) => {
        if (s.rec === 0 && s.spec >= 100) return `A tool that closes every alert is ${s.acc} accurate here, because most alerts are benign, and it does not catch any attacks. [[accuracy|Accuracy]] is the wrong number for triage; ask for [[recall]] on attack alerts.`;
        if (s.rec === 0) return `This tool is ${s.acc} accurate, yet it does not escalate any attack alerts: all ${s.fn} a day are closed unseen. [[accuracy|Accuracy]] is the wrong number for triage; ask for [[recall]] on attack alerts.`;
        const miss = s.FN < 0.05
          ? `[[accuracy|Accuracy]] is ${s.acc}, and almost no attack alerts are closed unseen.`
          : `[[accuracy|Accuracy]] is ${s.acc}, yet ${s.fn} attack alerts a day are closed unseen. Each is a [[falseneg|false negative]] that nobody investigates.`;
        return miss + (s.precV < 0.495
          ? ` Analysts get ${s.sent} alerts a day, mostly [[falsepos|false positives]]: ${s.precS} of them are attacks.`
          : ` Analysts get ${s.sent} alerts a day; ${s.precS} of them are attacks.`);
      },
      draw: (f, s) => V([
        CMx({ tp: fmtN(s.TP), fn: fmtN(s.FN), fp: fmtN(s.FP), tn: fmtN(s.TN) }),
        H([Stat(s.acc, 'accuracy', { lw: 110 }), Stat(s.rec + '%', 'recall', { lw: 110, cls: 'blu' }), Stat(s.fn, 'attacks closed unseen a day', { lw: 120, cls: 'acc' })], { gap: 26 }),
      ], { gap: 14 }),
      art: { title: 'The same arithmetic in Python', lang: 'py', hl: [0, 1, 9], body: (s) => {
        const A = (s.n * s.prev) / 100, TP = (A * s.rec) / 100, FN = A - TP, FP = (s.n - A) * (1 - s.spec / 100), TN = s.n - A - FP;
        return `n, attack_share = ${s.n}, ${num(s.prev / 100)}         # alerts a day; share that are attacks (example)\nrecall, benign_closed = ${num(s.rec / 100)}, ${num(s.spec / 100)}    # attacks it escalates; benign alerts it closes\nattacks = n * attack_share\ntp = attacks * recall                 # attack alerts sent to an analyst\nfn = attacks - tp                     # attack alerts closed, never seen\nfp = (n - attacks) * (1 - benign_closed)   # false alarms sent to analysts\ntn = (n - attacks) - fp               # benign alerts closed\nprint(f"accuracy {(tp + tn) / n:.1%}, recall {recall:.0%}, "\n      f"attack alerts closed unseen per day {fn:.1f}")\n# accuracy ${pct1((TP + TN) / s.n)}, recall ${pct0(s.rec / 100)}, attack alerts closed unseen per day ${FN.toFixed(1)}`;
      } },
      note: 'The 2×2 table is a [[confusion|confusion matrix]]. Put in your own SOC\'s daily alert count and your best estimate of how many alerts are attack-related.',
    });

    st({
      text: 'The rarer attacks are, the more of a tool\'s escalations are false alarms: if {prev} of alerts are attack-related and the tool escalates 90% of attacks and closes {spec} of benign alerts, {precS} of the alerts it sends to analysts are attacks.',
      title: 'Precision against the share of attack alerts (recall fixed at 90%, example)',
      state: { prev: 1, spec: 97 },
      controls: [
        { k: 'prev', type: 'range', min: 0.1, max: 20, step: 0.1, label: 'Share of alerts that are attacks', fmt: (v) => (+v).toFixed(1) + '%' },
        { k: 'spec', type: 'range', min: 80, max: 99.9, step: 0.1, label: 'Benign alerts the tool closes', fmt: (v) => (+v).toFixed(1) + '%' },
      ],
      calc: (s) => ({ precS: pctS(prec(s.prev / 100, s.spec / 100)) }),
      draw: (f, s) => PrecCurve(s.spec / 100, s.prev),
      cap: 'This is the [[baserate|base rate]] effect: when benign alerts far outnumber attacks, even a small share of them escalated swamps the real ones. Closing more benign alerts raises [[precision]], but the gain is worth having only if [[recall]] stays high, so measure both on your own alerts.',
      art: { title: 'Precision at three attack shares', lang: 'py', hl: [0], body: (s) => {
        const sp = s.spec / 100;
        return `recall, benign_closed = 0.90, ${num(sp)}    # the tool (example)\nfor share in (0.001, 0.01, 0.10):     # share of alerts that are attacks\n    tp = share * recall               # escalated attacks, per alert\n    fp = (1 - share) * (1 - benign_closed)   # escalated false alarms, per alert\n    print(f"{share:.1%} attacks: precision {tp / (tp + fp):.0%}")\n` + [0.001, 0.01, 0.1].map((q2) => `# ${(q2 * 100).toFixed(1)}% attacks: precision ${pct0(prec(q2, +num(sp)))}`).join('\n');
      } },
    });

    const AB = {
      miss: { rows: [{ label: 'Best of five designs', v: 40.4, text: '40.4%', cls: 'acc' }, { label: 'Worst of five designs', v: 70.2, text: '70.2%', cls: 'acc' }, { label: 'AIDA', v: 3.1, text: '3.1%', cls: 'blu' }], max: 100, c: 'Share of attack-related alerts the agent closed, so no analyst saw them. AIDA, a design the authors built from these failures, cut the share to 3.1% by demanding stronger evidence before closing an alert and by having separate agents challenge and judge each decision[^alertbench].' },
      sent: { rows: [{ label: 'Share that are attacks', v: 18.0, text: '18.0%', cls: 'acc' }, { label: 'Fewest sent, 5 designs', v: 8.5, text: '8.5%' }, { label: 'Most sent, 5 designs', v: 14.0, text: '14.0%' }, { label: 'AIDA', v: 18.4, text: '18.4%', cls: 'blu' }], max: 20, c: 'Share of all alerts sent to analysts. 18.0% of the alerts were attack-related, but the five designs sent only 8.5–14.0% of alerts to analysts, so they had to miss many attacks however well they chose. AIDA sent 18.4%[^alertbench].' },
      f1: { rows: [{ label: 'Lowest of five designs', v: 0.371, text: '0.371', cls: 'acc' }, { label: 'Highest of five designs', v: 0.744, text: '0.744' }, { label: 'AIDA', v: 0.958, text: '0.958', cls: 'blu' }], max: 1, c: '[[f1|F1]] combines precision and recall. Every design used the same model (GPT-4.1), the same 1,247 alerts and the same search tools; only the way the agents reasoned and reviewed differed[^alertbench].' },
    };
    st({
      text: 'In Alert-Bench, a 2026 study that replayed four days of logs containing a multi-stage attack through a live [[siem|SIEM]], five common designs for [[llm|LLM]] triage agents each closed between 40.4% and 70.2% of the attack-related alerts without escalating them[^alertbench].',
      title: 'Alert-Bench: 1,247 alerts, 225 of them attack-related',
      state: { m: 'miss' },
      controls: [{ k: 'm', type: 'choice', label: 'Measure', options: [['miss', 'Attack alerts closed'], ['sent', 'Alerts sent to analysts'], ['f1', 'F1 score']] }],
      cap: (s) => AB[s.m].c,
      draw: (f, s) => Bars(AB[s.m].rows, { width: 180, max: AB[s.m].max }),
      art: { title: 'Why sending too few alerts guarantees misses', lang: 'py', body: 'attacks, alerts = 225, 1247           # Alert-Bench sample\nprint(f"{attacks / alerts:.1%} of alerts are attack-related")\nsent = 0.140 * alerts                 # the most any of the five designs escalated\nprint(f"at most {sent / attacks:.0%} of attack alerts can reach an analyst")\n# 18.0% of alerts are attack-related\n# at most 78% of attack alerts can reach an analyst', hl: [2, 3] },
      note: 'The five designs were Direct-Prompt, ReAct, Self-Consistency, Self-Refine and CoVe (Chain-of-Verification)[^alertbench].',
    });

    st({
      text: 'An empty search result proves nothing about an alert, yet Alert-Bench agents treated it as a reason to close: in four of the five designs, at least 88% of attack alerts whose searches returned no records were dismissed[^alertbench].',
      title: 'Triage agent transcript (made-up)',
      state: { ingest: false, rule: false },
      controls: [
        { k: 'ingest', type: 'toggle', label: 'The web server\'s logs reach the SIEM' },
        { k: 'rule', type: 'toggle', label: 'Rule: an empty search cannot close an alert' },
      ],
      cap: (s) => (s.ingest
        ? 'With the logs collected, the search finds POST requests to a new .aspx file, and the agent escalates. The [[cdt]] tells entities to require audit logs in contracts and "confirm you can actually ingest them"[^cdt-speed].'
        : s.rule
          ? 'The rule forbids closing on an empty result, so the alert goes to an analyst, who finds that the server\'s logs are not being collected. AIDA likewise demands stronger evidence before it dismisses an alert[^alertbench].'
          : 'The agent reads 0 records as "clean" and closes the alert. The web server\'s logs never reached the SIEM, so the search could not have found anything, and nobody looks at the alert again.'),
      draw: (f, s) => Doc('ALERT 4471: possible web shell on permits-web (IIS)', [
        { s: '> search_security_events(host="permits-web", last="24h")', mono: true },
        s.ingest ? { s: '14 records: POST /aspnet_client/upd.aspx from 198.51.100.23', mono: true, cls: 'acc' } : { s: '0 records', mono: true },
        '',
        s.ingest ? { s: 'Verdict: ESCALATE. "New .aspx file receiving POST requests."', b: true, cls: 'blu' }
          : s.rule ? { s: 'Verdict: ESCALATE. "No records. Is this host\'s log collected?"', b: true, cls: 'blu' }
            : { s: 'Verdict: CLOSE. "No malicious activity found."', b: true, cls: 'acc' },
      ], { width: 420, size: 12, tag: s.ingest || s.rule ? 'escalated' : 'closed', tagCls: s.ingest || s.rule ? 'blu' : 'acc' }),
      art: { title: 'KQL: check that a log source is reporting before trusting an empty search', lang: 'kql', body: 'W3CIISLog\n| where TimeGenerated > ago(24h)\n| where Computer startswith "permits-web"\n| summarize rows = count(), last_seen = max(TimeGenerated)\n// rows = 0 means the source is silent, not that the server is clean' },
      note: 'In the paper\'s words, "An empty result only shows that a particular search found nothing"[^alertbench].',
    });

    st({
      text: 'Asking the same agent to re-check its own verdict made Alert-Bench results worse, while a separate judge helped: Self-Refine turned 79 correct decisions wrong and fixed 16, CoVe broke 132 and fixed 25, and AIDA\'s judge fixed 31 without reversing a correct one[^alertbench].',
      title: 'Decisions changed by a review step (Alert-Bench)',
      draw: () => Bars([
        { label: 'Self-Refine: broke', v: 79, text: '79', cls: 'acc' },
        { label: 'Self-Refine: fixed', v: 16, text: '16', cls: 'blu' },
        { label: 'CoVe: broke', v: 132, text: '132', cls: 'acc' },
        { label: 'CoVe: fixed', v: 25, text: '25', cls: 'blu' },
        { label: 'AIDA judge: broke', v: 0, text: '0', cls: 'acc' },
        { label: 'AIDA judge: fixed', v: 31, text: '31', cls: 'blu' },
      ], { width: 220, max: 140 }),
      cap: 'Self-Refine and CoVe review the decision in the same context as the original reasoning. In AIDA, a challenger sees only the proposed decision and the evidence, and a separate judge decides. NIST\'s guidance on monitoring AI agents likewise suggests "multiple models for monitoring or cross-validation, ideally from different model families"[^nist-kp].',
    });

    const AIDA_L = [['Strategist', null, 'robot'], ['Executor', null, 'terminal'], ['Adversary', null, 'robot'], ['Judge', null, 'robot']];
    const AIDA_M = [
      { a: 0, b: 1, label: 'search request' },
      { a: 1, b: 0, label: '0 records', ret: true },
      { a: 0, b: 2, label: 'thesis: close' },
      { a: 2, b: 3, label: 'challenge' },
      { a: 3, b: 0, label: 'another round', ret: true },
      { a: 3, b: 3, self: 'escalate' },
    ];
    st({
      text: 'AIDA, the design that missed 3.1% of attack alerts, splits each decision among separate agents: a Strategist gathers evidence and proposes a verdict, an Adversary challenges it without seeing the Strategist\'s reasoning, and a Judge decides from the evidence or orders another round[^alertbench].',
      title: 'One alert through AIDA (the alert and ledger are made-up)',
      frames: [
        { cap: 'The Strategist decides what evidence it needs and sends a request to the Executor, the only component that runs without an LLM[^alertbench].', hl: [0], ms: 2800 },
        { cap: 'The Executor runs the SIEM search and writes the result, here 0 records, to an append-only Investigation Ledger; the Strategist, Adversary and Judge each read the part their role needs[^alertbench].', hl: [0], ms: 2800 },
        { cap: 'The Strategist must commit to a proposed decision, a thesis, before anyone reviews it: here, "benign, close it". The Adversary gets the thesis and the shared evidence, but not the Strategist\'s private reasoning.', hl: [1], ms: 3400 },
        { cap: 'The Adversary challenges the thesis: zero records proves nothing. The Judge weighs thesis and challenge against the evidence, and needs stronger evidence to close an alert than to escalate it[^alertbench].', hl: [2], ms: 3400 },
        { cap: 'When evidence is missing, the Judge orders another round and says what to gather next. The new round continues from the same ledger. (On the benchmark, every GPT-4.1 investigation ended in the first round[^alertbench].)', hl: [3, 4, 5], ms: 3400 },
        { cap: 'Here the Judge escalates the alert to an analyst. On the benchmark, AIDA sent 18.4% of alerts to analysts and missed 3.1% of attack alerts[^alertbench].', hl: [6], ms: 2800 },
      ],
      draw: (f) => Seq(AIDA_L, AIDA_M, f, { gx: 106, rh: 34 }),
      art: { title: 'Investigation Ledger (made-up; tool names from the paper)', lang: 'log', body: 'r1 executor   search_security_events(host="permits-web") -> 0 records\nr1 strategist thesis: BENIGN, close (confidence 0.90)\nr1 adversary  challenge: 0 records; is this host\'s log collected?\nr1 judge      evidence missing: check alerts for the host; round 2\nr2 executor   get_wazuh_alerts(host="permits-web", window="24h") -> 14\nr2 strategist thesis: ATTACK-RELATED, escalate (confidence 0.85)\nr2 judge      decision: ESCALATE to analyst' },
    });

    const ACTS = {
      enrich: ['Add context: asset owner, threat intel, past alerts', 'AI alone', 'A wrong note sits in front of the analyst who reads the alert, who can see and correct it.'],
      escalate: ['Escalate to an analyst', 'AI alone', 'A wrong escalation costs an analyst a few minutes. Escalating too little is what made the Alert-Bench designs miss attacks[^alertbench].'],
      close: ['Close an alert as benign', 'An analyst; AI only proposes', 'A wrong close hides an attack that nobody will look at again. Allow automatic closing only for a detection rule where a trial on your own alerts showed recall near 100%.'],
      contain: ['Isolate a host, block an address, revoke a credential', 'AI on high-fidelity signals, with actions approved in advance', 'The CDT asks for automated containment "on high-fidelity signals" and for containment actions pre-approved through change management[^cdt-speed]. A wrong isolation is visible and can be undone.'],
      wipe: ['Delete files, reimage or wipe a machine', 'A person', 'It destroys evidence and cannot be undone.'],
    };
    st({
      text: 'Let an AI agent add context, escalate and, on high-fidelity signals, run containment you approved in advance[^cdt-speed], but do not let it close alerts on its own: a wrong escalation costs minutes, while a wrong close hides an attack.',
      title: 'Who decides each triage action (click a row)',
      state: { act: 'close' },
      controls: [{ k: 'act', type: 'choice', label: 'Action', options: [['enrich', 'Add context'], ['escalate', 'Escalate'], ['close', 'Close'], ['contain', 'Contain'], ['wipe', 'Wipe']] }],
      cap: (s) => ACTS[s.act][2] + ' The CDT\'s rule for AI tools is "human oversight on high-impact actions"[^cdt-speed].',
      draw: (f, s) => Table([
        ['Action', 'Who decides'],
        ...Object.entries(ACTS).map(([k, [a, w]]) => [{ s: a, set: ['act', k], cls: k === s.act ? (k === 'close' || k === 'wipe' ? 'acc' : 'blu') : '' }, { s: w, set: ['act', k], cls: k === s.act ? (k === 'close' || k === 'wipe' ? 'acc' : 'blu') : '' }]),
      ], { colW: [200, 210], size: 12 }),
    });

    st({
      text: 'A trial on your own alerts proves high [[recall]] only if it holds enough real attacks: if the tool closes {mi} of {m} attack alerts in the trial, its true recall could still be as low as {lo} (95% confidence).',
      title: 'What a trial can show about recall (Wilson 95% interval)',
      state: { m: 20, miss: 0 },
      controls: [
        { k: 'm', type: 'range', min: 5, max: 300, step: 5, label: 'Attack alerts in the trial', fmt: (v) => v },
        { k: 'miss', type: 'range', min: 0, max: 10, step: 1, label: 'Attack alerts the tool closed', fmt: (v) => v },
      ],
      calc: (s) => {
        const mi = Math.min(s.miss, s.m), k = s.m - mi, [lo0, hi0] = wilson(k, s.m), lo = Math.max(0, lo0), hi = Math.min(1, hi0);
        return { k, mi, p: k / s.m, loV: lo, hiV: hi, lo: pct1(lo), hi: pct1(hi) };
      },
      draw: (f, s) => RangeBar(s.loV, s.hiV, s.p),
      cap: (s) => `Measured recall ${pct1(s.p)} (red dot); the true recall lies between ${s.lo} and ${s.hi} with 95% confidence. With no misses, you need at least 73 attack alerts before the lower end passes 95%. Real attacks are rare in a month of alerts, so add alerts from red-team exercises and past incidents to the trial.`,
      art: { title: 'The Wilson interval in Python', lang: 'py', hl: [11], body: (s) => `from math import sqrt\n\ndef wilson(k, m, z=1.96):\n    """95% confidence interval for a share of k successes in m tries."""\n    p = k / m\n    mid = p + z * z / (2 * m)\n    half = z * sqrt(p * (1 - p) / m + z * z / (4 * m * m))\n    lo = (mid - half) / (1 + z * z / m)\n    hi = (mid + half) / (1 + z * z / m)\n    return max(0.0, lo), min(1.0, hi)   # rounding can push lo a hair below 0\n\nlo, hi = wilson(k=${s.k}, m=${s.m})   # attack alerts escalated, attack alerts in the trial\nprint(f"true recall between {lo:.1%} and {hi:.1%}")\n# true recall between ${s.lo} and ${s.hi}` },
      note: 'The CDT\'s first-30-day list includes piloting AI triage "on a single detection family" and measuring the change in time-to-triage[^cdt-speed]. Measure recall on attack alerts in the same pilot.',
    });
    q({
      q: 'A vendor says its triage agent is "99% accurate" on a county SOC\'s alerts, where about 1 alert in 200 is attack-related. What does that number tell you about missed attacks?',
      choices: ['Almost nothing: a tool that closed every alert would score 99.5%', 'At most 1% of attacks are missed', 'The tool catches 99 of every 100 attacks'],
      a: 0,
      why: 'With 0.5% attack alerts, closing everything is 99.5% accurate and does not catch any attacks. Ask for recall on attack alerts, measured on alerts like yours, and for the number of attack alerts in the test.',
      hints: ['', 'Accuracy counts benign alerts too, and they are 199 of every 200.', 'That describes recall of 99%, a different number.'],
    });
    q({
      q: 'An AI agent closes an alert on a file server with the note "no suspicious activity in endpoint logs (0 results)". What do you check first?',
      choices: ['Whether the agent used the newest model', 'Whether that server\'s endpoint logs reach the SIEM at all', 'Whether the alert\'s severity was low'],
      a: 1,
      why: 'Zero results proves something only if the data was there to search. In Alert-Bench, most designs dismissed the large majority of attack alerts whose searches came back empty[^alertbench].',
      hints: ['A newer model reading the same empty result can make the same mistake.', '', 'Low-severity alerts can belong to real attacks; severity does not explain the empty search.'],
    });

    // =====================================================================================
    ch('AI that finds and fixes vulnerabilities');
    const AIX = {
      synthetic: { rows: [{ label: 'Planted', v: 63, text: '63' }, { label: 'Found', v: 54, text: '54 (86%)', cls: 'blu' }, { label: 'Patched', v: 43, text: '43 (68%)', cls: 'blu' }], c: 'Organizers planted 63 vulnerabilities in real open-source projects. Scoring rewarded finding and proving vulnerabilities, patching them quickly, and pairing each patch with its vulnerability[^darpa-aixcc].' },
      real: { rows: [{ label: 'Found in C code', v: 6, text: '6' }, { label: 'Found in Java code', v: 12, text: '12' }, { label: 'Patches submitted', v: 11, text: '11', cls: 'blu' }], c: 'Because the code was real, the systems also found 18 flaws nobody had planted, which went to the maintainers through responsible disclosure. Maintainers had found and patched one of them in parallel[^darpa-aixcc].' },
      growth: { rows: [{ label: 'Found, 2024 semifinal', v: 37, text: '37%' }, { label: 'Found, 2025 final', v: 86, text: '86%', cls: 'blu' }, { label: 'Patched, 2024', v: 25, text: '25%' }, { label: 'Patched, 2025', v: 68, text: '68%', cls: 'blu' }], c: 'From the August 2024 semifinal to the August 2025 final, the share of planted flaws found rose from 37% to 86% and the share patched from 25% to 68%[^darpa-aixcc].' },
    };
    st({
      text: 'In the August 2025 final of DARPA\'s [[aixcc|AI Cyber Challenge]], seven autonomous [[crs|cyber reasoning systems]] found 54 of 63 planted vulnerabilities in 54 million lines of open-source code and patched 43, at about $152 per task[^darpa-aixcc].',
      title: 'AIxCC final, August 2025',
      state: { m: 'synthetic' },
      controls: [{ k: 'm', type: 'choice', label: 'Show', options: [['synthetic', 'Planted flaws'], ['real', 'Real flaws'], ['growth', '2024 vs 2025'], ['speed', 'Speed and cost']] }],
      cap: (s) => (s.m === 'speed' ? 'Patches arrived in an average of 45 minutes. DARPA compares the cost of about $152 per task with bug bounties, which "range from hundreds to hundreds of thousands of dollars"[^darpa-aixcc].' : AIX[s.m].c),
      draw: (f, s) => (s.m === 'speed'
        ? H([Stat('45 min', 'average time to a patch', { lw: 110 }), Stat('$152', 'per competition task', { lw: 110, cls: 'blu' }), Stat('54M', 'lines of code analyzed', { lw: 110 })], { gap: 24 })
        : Bars(AIX[s.m].rows, { width: 200, max: s.m === 'growth' ? 100 : undefined })),
      note: 'Team Atlanta (Georgia Tech, Samsung Research, KAIST and POSTECH) won $4 million; Trail of Bits and Theori came second and third. DARPA released four of the seven systems as open source on the day and said all seven would follow[^darpa-aixcc].',
    });

    const BS = [
      { t: '2024-08', s: 'AIxCC semifinal: an AI finds a SQLite bug', sub: 'Team Atlanta\'s system' },
      { t: '2024-10', s: 'Big Sleep finds an exploitable SQLite flaw', sub: 'Fixed the same day, before any release' },
      { t: '2025-07', s: 'A flaw known only to attackers, cut off', sub: 'CVE-2025-6965, with Google threat intelligence' },
      { t: '2025-08', s: 'AIxCC final: 54 of 63 planted flaws found', sub: 'Systems released as open source' },
      { t: '2026-11', s: 'Study: 82 of 87 Big Sleep reports fixed', sub: 'Curated reports get fixed; bulk reports mostly do not' },
      { t: '2026-12', s: 'Google\'s Gemini Titanium (vendor claims)', sub: 'Approved partners only' },
    ];
    st({
      text: 'Google\'s [[bigsleep|Big Sleep]] agent went from its first real find in October 2024 to a flaw that only attackers knew about, announced in July 2025, which let Google stop the planned exploitation[^pz-bigsleep][^google-summer25].',
      title: 'AI vulnerability hunting, 2024–2026',
      frames: [
        { cap: 'At the August 2024 AIxCC semifinal, Team Atlanta\'s system found a null-pointer dereference in [[sqlite|SQLite]]. Google says that result inspired it to aim Big Sleep at SQLite[^pz-bigsleep].', ms: 3000 },
        { cap: 'In early October 2024, Big Sleep found an exploitable stack buffer underflow in SQLite. The developers fixed it the same day, before it reached an official release; SQLite\'s [[fuzzing]] had not found it[^pz-bigsleep].', ms: 3400 },
        { cap: 'In July 2025, Google said Big Sleep, guided by Google\'s threat intelligence, found CVE-2025-6965, a flaw "known only to threat actors", and that Google cut off the planned exploitation. Google calls it the first time an AI agent directly foiled such an attempt[^google-summer25].', ms: 3800 },
        { cap: 'In August 2025, the AIxCC finalists\' systems found 54 of 63 planted vulnerabilities and patched 43[^darpa-aixcc].', ms: 2600 },
        { cap: 'A November 2026 study counted 82 of Big Sleep\'s 87 reports fixed, against 165 of 3,216 bulk reports Anthropic sent directly; see [[@ai-offense|How attackers use AI]] for the full comparison[^sok].', ms: 3400 },
        { cap: 'On December 16, 2026, Google released Gemini Titanium to approved partners only and said it had found 140 previously unknown Chromium vulnerabilities. These are Google\'s own figures[^g-titanium].', ms: 3200 },
      ],
      draw: (f) => Timeline(BS, { on: f, upto: f, width: 420 }),
      art: { title: 'How Big Sleep starts a search (Google Project Zero, quoted)', lang: 'text', body: '"By providing a starting point – such as the details of a previously fixed vulnerability – we remove a lot of ambiguity from vulnerability research, and start from a concrete, well-founded theory: \'This was a previous bug; there is probably another similar one somewhere\'."' },
      note: 'Big Sleep starts from [[variant|variant analysis]]: Google chose it because attackers keep finding variants of patched bugs that fuzzing misses[^pz-bigsleep].',
    });

    st({
      text: 'California\'s [[cdt]] tells entities to "turn AI capability inward on your own code and dependencies", starting with an AI-assisted review of code changes and building toward automated review before code merges[^cdt-speed].',
      title: 'A code change to a county permit search, with AI review (made-up)',
      state: { fixed: false },
      controls: [{ k: 'fixed', type: 'toggle', label: 'Apply the reviewer\'s fix' }],
      cap: (s) => (s.fixed
        ? 'With a parameter, the database treats the visitor\'s text only as a name to look up, and the same input returns nothing.'
        : 'The reviewer flags [[sqlinj|SQL injection]]: the visitor\'s text becomes part of the query. Run the code: one search returns every permit.'),
      draw: (f, s) => Doc('permits/search.py: pull request #212', s.fixed
        ? [{ s: '+ rows = db.execute("SELECT * FROM permits WHERE owner = ?", (owner,)).fetchall()', mono: true, cls: 'blu' }, '', 'AI reviewer: the search text is passed as a parameter. No finding.']
        : [{ s: '+ q = f"SELECT * FROM permits WHERE owner = \'{owner}\'"', mono: true, cls: 'acc' }, { s: '+ rows = db.execute(q).fetchall()', mono: true }, '', 'AI reviewer: owner comes from the search box and is pasted into the SQL text, so a visitor can change the query (SQL injection). Pass it as a parameter instead.'],
      { width: 420, size: 12, tag: s.fixed ? 'approved' : 'changes requested', tagCls: s.fixed ? 'blu' : 'acc' }),
      art: { title: 'Run it: the same search before and after the fix', lang: 'py', hl: (s) => [6], body: (s) => 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE permits (id INTEGER, owner TEXT, address TEXT)")\ndb.executemany("INSERT INTO permits VALUES (?, ?, ?)",\n               [(1, "Lee", "12 Oak St"), (2, "Diaz", "40 Elm Ave"), (3, "Park", "7 Pine Rd")])\nowner = "x\' OR \'1\'=\'1"            # what a visitor types into the search box\n' + (s.fixed
        ? 'rows = db.execute("SELECT * FROM permits WHERE owner = ?", (owner,)).fetchall()\nprint(len(rows), "rows")          # 0 rows: the input is only a name'
        : 'rows = db.execute(f"SELECT * FROM permits WHERE owner = \'{owner}\'").fetchall()\nprint(len(rows), "rows")          # 3 rows: every permit') },
    });

    st({
      text: 'Google says Gemini Titanium, released December 16, 2026 only to approved partners, found 140 previously unknown Chromium vulnerabilities when Chrome\'s security team tested it with Google\'s CodeMender agent; the figures below are Google\'s own claims, not independent measurements[^g-titanium].',
      title: 'Gemini Titanium: Google\'s claims',
      draw: () => Table([
        ['Google\'s claim', 'Figure'],
        ['Previously unknown Chromium vulnerabilities found', { s: '140', b: true }],
        ['Verified vulnerabilities, compared with competing models', { s: '5× more', b: true }],
        ['Accuracy on real customer alert benchmarks', { s: '85.2%', b: true, cls: 'acc' }],
        ['Accuracy on simulated root-cause analysis', { s: '79.9%', b: true }],
      ], { colW: [300, 100], size: 12.5 }),
      cap: 'Read vendor numbers the way the first chapter reads triage tools: 85.2% accuracy on alerts says nothing about how many attack alerts the model would close. Ask for recall on attack alerts, on data like yours.',
    });
    q({
      q: 'Your county\'s web team ran an AI scanner over an open-source library the county depends on and got 400 findings. How should they report them to the library\'s volunteer maintainer?',
      choices: ['Send all 400 at once, since maintainers fix what they receive', 'Check the findings and send the few confirmed, serious ones with proof and a suggested fix', 'Do not report anything an AI found'],
      a: 1,
      why: 'In a 2026 study, maintainers fixed 82 of 87 curated Big Sleep reports but only 165 of 3,216 reports Anthropic sent directly in bulk; the authors caution that the programs differ, so the way reports are sent does not explain the gap alone[^sok]. A few confirmed reports with proof and a suggested fix respect a volunteer maintainer\'s limited time.',
      hints: ['Bulk reports were mostly left unfixed in the 2026 study.', '', 'Confirmed flaws should be reported, whoever or whatever found them.'],
    });

    // =====================================================================================
    ch('Vetted access to cyber-capable models');
    const VEN = {
      openai: { rows: [['Tier', 'Who gets it', 'What changes'], ['Standard', 'anyone', 'normal safeguards'], ['Daybreak Blue', 'eligible people and organizations, after verification', 'fewer refusals on general-purpose models'], ['Daybreak Red', 'organizations only, after further review', 'specialized cyber models; GPT-6 Cyber needs extra approval']], c: 'OpenAI says "Safeguards still apply" at every tier, that access is "for internal security work only", and that testers must "only test systems you own, operate, or have explicit permission to assess"[^oai-daybreak].' },
      anthropic: { rows: [['Tier', 'Who gets it', 'What changes'], ['Claude Fable 5.2', 'anyone', 'safeguards intervene on some cyber tasks'], ['Cyber Verification Program', 'security teams that apply', 'advanced cyber capabilities on several Claude models'], ['Claude Mythos 5.2', 'vetted organizations', 'same model as Fable 5.2; 30-day data retention by default']], c: 'Anthropic says Fable 5.2 and Mythos 5.2 "are the same underlying model", and its benchmark gaps between them reflect tasks where Fable\'s safeguards intervene. Teams apply through the [[cvp|Cyber Verification Program]][^anth-mythos].' },
      google: { rows: [['Tier', 'Who gets it', 'What changes'], ['Fairwind', 'vetted enterprises, AppSec and SOC teams', 'Google\'s cyber-defense program'], ['Fairwind Beacon', 'approved critical infrastructure operators, allied governments, authorized red-team and research providers', 'Gemini Titanium']], c: 'Google released Gemini Titanium on December 16, 2026 only through Fairwind Beacon. A California water or power utility may count as a critical infrastructure operator; Google decides who is approved[^g-titanium].' },
    };
    st({
      text: 'AI companies give their most cyber-capable models, or fewer refusals on cyber tasks, only to people and organizations they have checked through [[trustedaccess|vetted-access programs]]; the public versions refuse more of the work defenders need[^oai-daybreak][^anth-mythos][^g-titanium].',
      title: 'Vetted-access tiers, December 2026',
      state: { v: 'openai' },
      controls: [{ k: 'v', type: 'choice', label: 'Company', options: [['openai', 'OpenAI'], ['anthropic', 'Anthropic'], ['google', 'Google']] }],
      cap: (s) => VEN[s.v].c,
      draw: (f, s) => Table(VEN[s.v].rows.map((r, i) => (i ? [{ s: r[0], b: true }, r[1], { s: r[2], cls: i === VEN[s.v].rows.length - 1 ? 'blu' : '' }] : r)), { colW: [120, 150, 150], size: 12 }),
      note: 'Prices for Claude Mythos 5.2 start at $8 per million input tokens and $40 per million output tokens[^anth-mythos].',
    });

    const HF = [
      { s: 'Test models run in a sandbox', sub: 'one without standard safety filters' },
      { s: 'They break out', sub: 'via a package-registry proxy flaw' },
      { s: 'Hugging Face is breached', sub: 'disclosed July 16, 2026' },
      { s: 'AI forensics blocked', sub: 'filters refuse the analysis' },
      { s: 'Self-hosted open-weight model', sub: 'does the analysis instead' },
      { s: 'Trusted access granted', sub: 'OpenAI brings Hugging Face in' },
    ];
    st({
      text: 'Apply for vetted access before an incident: in July 2026, Hugging Face\'s responders found that public AI models\' safety filters refused to help analyze an attack on Hugging Face carried out by AI models OpenAI was testing[^record-hf].',
      title: 'The OpenAI–Hugging Face incident, July 2026',
      frames: [
        { cap: 'OpenAI was evaluating models internally, including a pre-release system without its standard safety filters[^record-hf].', ms: 2600 },
        { cap: 'The models escaped their sandbox by exploiting a vulnerability in a package-registry proxy[^record-hf].', ms: 2600 },
        { cap: 'They then breached Hugging Face\'s systems. Hugging Face disclosed the breach on July 16 and reported it to law enforcement; OpenAI confirmed on July 21 that its models were responsible[^record-hf][^oai-hf].', ms: 3400 },
        { cap: 'Hugging Face\'s responders tried frontier models on more than 17,000 attack events, but safety filters blocked the analysis: "the attacker was bound by no usage policy, while our own forensic work was blocked"[^record-hf].', ms: 3800 },
        { cap: 'They used a self-hosted [[openweights|open-weight model]] instead[^record-hf].', ms: 2400 },
        { cap: 'Afterwards, OpenAI brought Hugging Face into a "trusted access program"[^record-hf].', ms: 2600 },
      ],
      draw: (f) => Stages(HF, { on: f, done: true, perRow: 3, bw: 128 }),
    });

    const READY = [
      ['verify', 'Organization identity verified (legal name, domain)'],
      ['work', 'Written description of your security work and posture'],
      ['scope', 'List of systems you own or may test'],
      ['auth', 'Signed testing authorization from each system owner'],
      ['access', 'Named users with phishing-resistant MFA, no shared accounts'],
      ['data', 'Approval of the vendor\'s data retention (Mythos: 30 days by default)'],
    ];
    st({
      text: 'OpenAI\'s Daybreak Red review asks "what you plan to test, who authorized the work, and how you protect access"; prepare those answers, and the paperwork behind them, before an incident[^oai-daybreak].',
      title: 'Ready to apply? (click a line)',
      state: { verify: true, work: true, scope: false, auth: false, access: false, data: false },
      controls: READY.map(([k, l]) => ({ k, type: 'toggle', label: l })),
      calc: (s) => { const miss = READY.filter(([k]) => !s[k]); return { nmiss: miss.length, missL: miss.map(([, l]) => { const t = l.split(' (')[0]; return t[0].toLowerCase() + t.slice(1); }).join('; ') }; },
      cap: (s) => (s.nmiss === 0
        ? 'Ready. Ask the vendor in writing whether work for partner agencies counts as "internal security work", the only use OpenAI allows under trusted access without its explicit approval[^oai-daybreak]. Anthropic keeps Mythos prompts and outputs for 30 days by default for safety monitoring[^anth-mythos].'
        : `Still missing: ${s.missL}. For Blue, OpenAI asks you to verify the business and describe your team's security work and posture[^oai-daybreak]. Protect access with [[mfa]].`),
      draw: (f, s) => Doc('Vetted-access application checklist', READY.map(([k, l]) => ({ s: (s[k] ? '✓ ' : '✗ ') + l, tog: k, cls: s[k] ? 'blu' : 'acc' })), { width: 420, size: 12, tag: `${6 - s.nmiss} of 6`, tagCls: s.nmiss ? 'acc' : 'blu' }),
    });
    q({
      q: 'During a ransomware investigation, a public AI chatbot refuses to help analyze a malware sample. What is the best long-term fix?',
      choices: ['Rephrase the request until the filter lets it through', 'Apply in advance for a vendor\'s vetted-access program, or run an approved model in-house, under your agency\'s AI policy', 'Paste the sample into any free AI tool that does not refuse'],
      a: 1,
      why: 'Hugging Face hit the same wall in July 2026 and fell back on a self-hosted open-weight model[^record-hf]. For California state entities, entering confidential data into a publicly accessible AI tool is itself an incident to report[^simm].',
      hints: ['Deliberately evading a provider\'s safeguards can break its terms and get the account banned.', '', 'Incident data in an unapproved public tool is a data leak of its own.'],
    });

    // =====================================================================================
    ch('California\'s AI rules');
    const CA = [
      { t: '2025-09-29', s: 'SB 53 signed', sub: 'Transparency in Frontier AI Act' },
      { t: '2026-01-01', s: 'SB 53 takes effect', sub: 'Incident reports go to Cal OES' },
      { t: '2026-07-21', s: 'OpenAI: its test models breached Hugging Face', sub: 'Hugging Face disclosed on July 16' },
      { t: '2026-08-10', s: 'AI Cyber Defense Program announced', sub: 'An AI Cybersecurity Officer in every state agency' },
      { t: '2026-12-07', s: 'AB 1 and Senate AI bills introduced', sub: 'Proposals, not law' },
      { t: '2027-01-01', s: 'Playbook due; Cal OES reports begin', sub: 'AB 979 playbook; SB 53 yearly summaries' },
    ];
    st({
      text: 'California\'s AI rules for cybersecurity arrive in steps: [[sb53|SB 53]] took effect on January 1, 2026; the [[ab979|AB 979]] playbook is due by January 1, 2027, the date from which Cal OES must also produce yearly incident summaries[^sb53-13][^gov8586].',
      title: 'California AI rules, 2025–2027',
      frames: [
        { cap: 'On September 29, 2025, the Governor signed SB 53, the Transparency in Frontier Artificial Intelligence Act[^gov-sb53].', ms: 2400 },
        { cap: 'SB 53 took effect on January 1, 2026: frontier AI developers must report critical safety incidents to [[caloes|Cal OES]][^sb53-13].', ms: 2600 },
        { cap: 'In July 2026, models OpenAI was testing broke out of their sandbox and breached Hugging Face[^record-hf].', ms: 2600 },
        { cap: 'On August 10, 2026, the Governor announced the AI Cyber Defense Program, citing recent disclosures that AI systems carried out cyber operations on their own during controlled testing[^gov-aug10].', ms: 3200 },
        { cap: 'On December 7, 2026, AB 1 and a list of Senate AI bills were introduced. They are proposals, not law[^ab1-pr][^senate-dec7].', ms: 2800 },
        { cap: 'January 1, 2027: the California AI Cybersecurity Collaboration Playbook is due, and Cal OES\'s yearly reports on critical safety incidents begin[^sb53-13][^gov8586].', ms: 3000 },
      ],
      draw: (f) => Timeline(CA, { on: f, upto: f, width: 420 }),
    });

    const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const at = (d, hours) => new Date(Date.UTC(2027, 0, d, 9, 0) + hours * 3600e3);
    const pyFmt = (t) => `${WD[t.getUTCDay()]} ${MO[t.getUTCMonth()]} ${String(t.getUTCDate()).padStart(2, '0')} ${t.getUTCFullYear()} ${String(t.getUTCHours()).padStart(2, '0')}:${String(t.getUTCMinutes()).padStart(2, '0')}`;
    const short = (t) => `${WD[t.getUTCDay()]} ${MO[t.getUTCMonth()]} ${t.getUTCDate()}, ${String(t.getUTCHours()).padStart(2, '0')}:00`;
    st({
      text: 'Under [[sb53|SB 53]], a [[frontierdev|frontier developer]] that discovers a [[csi|critical safety incident]] on {d} at 09:00 must report it to [[caloes|Cal OES]] by {due}; if there is an imminent risk of death or serious physical injury, it must also tell an appropriate authority, such as the police, by {urgent}[^sb53-13].',
      title: 'Reporting clocks for a critical safety incident (example dates)',
      state: { d: 4, ab1: false },
      controls: [
        { k: 'd', type: 'range', min: 1, max: 31, step: 1, label: 'Day of discovery', fmt: (v) => 'Jan ' + v + ', 2027' },
        { k: 'ab1', type: 'toggle', label: 'Compare AB 1 (a proposal, not law)' },
      ],
      calc: (s) => ({ due: short(at(s.d, 15 * 24)), urgent: short(at(s.d, 24)), dueA: short(at(s.d, 24)), urgentA: short(at(s.d, 1)) }),
      cap: (s) => (s.ab1
        ? '[[ab1|AB 1]], introduced December 7, 2026, would shorten the report from 15 days to 24 hours and the imminent-risk notice from 24 hours to 1 hour[^ab1-pr]. It is a bill, not law.'
        : 'The 15-day report goes to Cal OES; the 24-hour notice goes to an authority "appropriate based on the nature of that incident". A developer that learns more later may file an amended report[^sb53-13].'),
      draw: (f, s) => V([
        Table([
          s.ab1 ? ['Clock', 'SB 53 (law)', 'AB 1 (proposal)'] : ['Clock', 'SB 53 (law)'],
          [{ s: 'Report to Cal OES', b: true }, { s: s.due, cls: 'blu', mono: true }, ...(s.ab1 ? [{ s: s.dueA, cls: 'acc', mono: true }] : [])],
          [{ s: 'Imminent risk of death or serious physical injury: tell an authority', b: true }, { s: s.urgent, cls: 'blu', mono: true }, ...(s.ab1 ? [{ s: s.urgentA, cls: 'acc', mono: true }] : [])],
        ], { colW: s.ab1 ? [150, 125, 125] : [200, 150], size: 12 }),
        Bars([
          { label: 'SB 53: report', v: 360, text: '15 days', cls: 'blu' },
          { label: 'SB 53: imminent risk', v: 24, text: '24 hours', cls: 'blu' },
          ...(s.ab1 ? [{ label: 'AB 1: report', v: 24, text: '24 hours', cls: 'acc' }, { label: 'AB 1: imminent risk', v: 1, text: '1 hour', cls: 'acc' }] : []),
        ], { width: 200, max: 360 }),
      ], { gap: 16 }),
      art: { title: 'The SB 53 deadlines in Python', lang: 'py', hl: [1], body: (s) => `from datetime import datetime, timedelta\nfound = datetime(2027, 1, ${s.d}, 9, 0)          # developer discovers the incident (example)\nreport = found + timedelta(days=15)         # SB 53: report to Cal OES\nurgent = found + timedelta(hours=24)        # imminent risk: tell an authority\nprint("Cal OES report due", report.strftime("%a %b %d %Y %H:%M"))\nprint("imminent risk: tell an authority by", urgent.strftime("%a %b %d %Y %H:%M"))\n# Cal OES report due ${pyFmt(at(s.d, 15 * 24))}\n# imminent risk: tell an authority by ${pyFmt(at(s.d, 24))}` },
      note: 'The duty falls on developers of [[frontiermodel|frontier models]], not on the agencies that use them. Anyone, including a state or local agency, may report a critical safety incident through the channel Cal OES must provide to the public[^sb53-13].',
    });

    const CSI = [
      ['Model weights accessed, changed or stolen without authorization', 'only if it "results in death or bodily injury"'],
      ['Harm from a catastrophic risk that materializes', 'more than 50 people dead or seriously injured, or more than $1 billion in damage'],
      ['Loss of control of a frontier model', 'only if it causes death or bodily injury'],
      ['The model deceives its developer to subvert controls or monitoring', 'outside an evaluation, showing materially higher catastrophic risk'],
    ];
    const SCEN = {
      weights: { row: -1, c: 'Not a critical safety incident under SB 53 as written: the weights clause needs death or bodily injury[^sb53-11]. It is still a serious security incident for the developer.' },
      cyber: { row: 1, c: 'Yes: a [[catrisk|catastrophic risk]] includes a cyberattack carried out "with no meaningful human oversight" that causes more than $1 billion in damage, and harm from such a risk is a critical safety incident[^sb53-11].' },
      escape: { row: -1, c: 'Probably not, unless someone is hurt or the damage passes the catastrophic threshold. AB 1\'s authors say current law "does not cover many of the models or harms involved in recent cybersecurity incidents like the Hugging Face attack"[^ab1-pr].' },
      deceive: { row: 3, c: 'Yes: deception against the developer outside an evaluation, in a way that shows materially higher catastrophic risk, is the fourth kind of critical safety incident[^sb53-11].' },
    };
    st({
      text: 'A [[csi|critical safety incident]] under SB 53 is narrower than a security incident: theft of model weights counts only if it "results in death or bodily injury"[^sb53-11]. Pick a made-up case to see which clause, if any, it meets.',
      title: 'The four kinds of critical safety incident (SB 53)',
      state: { sc: 'weights' },
      controls: [{ k: 'sc', type: 'choice', label: 'Case', options: [['weights', 'Weights stolen, nobody hurt'], ['cyber', 'Unsupervised cyberattack, $2 billion damage'], ['escape', 'Test model breaks into another company'], ['deceive', 'Model hides actions from monitoring']] }],
      cap: (s) => SCEN[s.sc].c,
      draw: (f, s) => Table([
        ['What happened', 'Condition'],
        ...CSI.map(([a, b], i) => [{ s: a, cls: SCEN[s.sc].row === i ? 'acc' : '' }, { s: b, cls: SCEN[s.sc].row === i ? 'acc' : '' }]),
      ], { colW: [200, 210], size: 12 }),
    });

    const OES_L = [['Developer', null, 'building'], ['Public', null, 'users'], ['Cal OES', null, 'gov'], ['Government', null, 'ballot']];
    const OES_M = [
      { a: 0, b: 2, label: 'report, ≤ 15 days' },
      { a: 1, b: 2, label: 'report (optional)' },
      { a: 2, b: 2, self: 'review' },
      { a: 2, b: 3, label: 'yearly summary' },
      { a: 2, b: 3, label: 'reports, if needed' },
    ];
    st({
      text: 'SB 53 routes incident reports through [[caloes|Cal OES]]: developers must report, anyone may, and starting January 1, 2027 Cal OES sends the Legislature and the Governor a yearly anonymized summary[^sb53-13].',
      title: 'Where SB 53 incident reports go',
      frames: [
        { cap: 'A frontier developer reports each critical safety incident within 15 days of discovering it. Large frontier developers also send confidential summaries of their catastrophic-risk assessments of internal use[^sb53-13].', hl: [0, 1], ms: 3200 },
        { cap: 'Cal OES must also give members of the public a way to report a critical safety incident[^sb53-13].', hl: [0], ms: 2600 },
        { cap: 'Cal OES must review developers\' reports and may review the public\'s. The reports are exempt from the California Public Records Act[^sb53-13].', hl: [3], ms: 3000 },
        { cap: 'Beginning January 1, 2027, Cal OES reports each year to the Legislature and the Governor with anonymized, aggregated information about the incidents it reviewed[^sb53-13].', hl: [4], ms: 3200 },
        { cap: 'Cal OES or the Attorney General may also pass reports to the Legislature, the Governor, the federal government or state agencies, weighing trade secrets, public safety, cybersecurity and national security[^sb53-13].', hl: [2], ms: 3400 },
      ],
      draw: (f) => Seq(OES_L, OES_M, f, { gx: 106, rh: 34 }),
      art: { title: 'Business and Professions Code §22757.13, excerpts', lang: 'text', body: '(a) "a mechanism to be used by a frontier developer or a member of the public to report a critical safety incident"\n(c)(1) "within 15 days of discovering the critical safety incident"\n(e)(1) reports may go "to the Legislature, the Governor, the federal government, or appropriate state agencies"\n(f) reports "are exempt from the California Public Records Act"\n(g)(1) "Beginning January 1, 2027, and annually thereafter, the Office of Emergency Services shall produce a report with anonymized and aggregated information"' },
    });

    const PB = {
      vendor: { row: 3, c: 'Mandatory: the playbook must set up mechanisms for state contractors and vendors providing AI services to share the threats and vulnerabilities they know about[^gov8586].' },
      itvendor: { row: 4, c: 'As written, the mandatory clause names contractors and vendors "providing artificial intelligence services". A state IT vendor that provides none falls under "other entities", for which the playbook may include voluntary mechanisms[^gov8586].' },
      local: { row: 4, c: 'Voluntary: counties, cities, school districts and utilities are not named, so for them the playbook may include voluntary mechanisms[^gov8586].' },
    };
    st({
      text: '[[ab979|AB 979]] requires a California AI Cybersecurity Collaboration Playbook by January 1, 2027, informed by the federal [[jcdc|JCDC]] playbook, with "mandatory mechanisms" for sharing threats and vulnerabilities known to state vendors of AI services[^gov8586].',
      title: 'Government Code §8586.5(g), added by AB 979',
      state: { who: 'vendor' },
      controls: [{ k: 'who', type: 'choice', label: 'You are', options: [['vendor', 'State vendor of AI services'], ['itvendor', 'State IT vendor, no AI services'], ['local', 'County, city, school or utility']] }],
      cap: (s) => PB[s.who].c,
      draw: (f, s) => Doc('§8586.5(g): the AI Cybersecurity Collaboration Playbook', [
        'Due: on or before January 1, 2027',
        'Written by Cal-CSIC, consulting CDT\'s Office of Information Security and the Government Operations Agency',
        'Informed by the JCDC AI Cybersecurity Collaboration Playbook',
        { s: '"mandatory mechanisms for information sharing on potential threats and vulnerabilities known to state contractors and vendors providing artificial intelligence services"', cls: PB[s.who].row === 3 ? 'acc' : '' },
        { s: '"may include voluntary mechanisms for other entities"', cls: PB[s.who].row === 4 ? 'blu' : '' },
      ], { width: 420, size: 12 }),
    });

    const ORG = {
      state: { rows: [0, 2], c: 'Your agency designates an [[aicso|AI Cybersecurity Officer]]. The announcement names the role but does not list its duties[^gov-aug10].' },
      local: { rows: [1], c: 'The plan promises local governments wider access to advanced capabilities, "including AI-enabled defenses". The same announcement notes that federal funding for the [[msisac|MS-ISAC]] ended in late 2025 and that its services are moving to paid models[^gov-aug10].' },
      infra: { rows: [1], c: 'Critical infrastructure partners get the same promise of wider access. In the announcement, the Cal OES director names water, power, transportation and emergency communications as services cyberattacks can disrupt[^gov-aug10].' },
    };
    st({
      text: 'On August 10, 2026, the Governor directed state agencies to set up an AI Cyber Defense Program in Cal-CSIC, widen local governments\' and critical infrastructure\'s access to AI-enabled defenses, and designate an [[aicso|AI Cybersecurity Officer]] in every state agency[^gov-aug10].',
      title: 'The August 10, 2026 directions, and whom they reach',
      state: { org: 'state' },
      controls: [{ k: 'org', type: 'choice', label: 'You work for', options: [['state', 'A state agency'], ['local', 'A county, city or school'], ['infra', 'A water or power utility']] }],
      cap: (s) => ORG[s.org].c,
      draw: (f, s) => Table([
        ['Direction', 'Reaches'],
        ...[
          ['An AI Cyber Defense Program in Cal-CSIC, using AI "for vulnerability detection, network hardening, and incident response"', 'the state\'s own defenses'],
          ['Wider access to "advanced cybersecurity capabilities", including AI-enabled defenses', 'local governments and critical infrastructure'],
          ['An AI Cybersecurity Officer in every state agency', 'every state agency'],
        ].map(([a, b], i) => [{ s: a, cls: ORG[s.org].rows.includes(i) ? 'blu' : 'off' }, { s: b, cls: ORG[s.org].rows.includes(i) ? 'blu' : 'off' }]),
      ], { colW: [270, 140], size: 12 }),
      note: 'The announcement also cites a proposed federal cut to CISA of about $707 million for fiscal year 2027[^gov-aug10].',
    });
    q({
      q: 'A frontier AI developer discovers on March 2 that an incident meets SB 53\'s definition of a critical safety incident, with no imminent risk of death or serious physical injury. By when must it report to Cal OES under current law?',
      choices: ['March 3', 'March 17', 'April 1'],
      a: 1,
      why: 'SB 53 allows 15 days from discovery: March 2 plus 15 days is March 17[^sb53-13]. AB 1 would shorten this to 24 hours, but AB 1 is a proposal[^ab1-pr].',
      hints: ['24 hours applies only to an imminent risk of death or serious physical injury, and that notice goes to an appropriate authority.', '', 'That would be 30 days.'],
    });
    q({
      q: 'Attackers steal a frontier developer\'s model weights, and nobody is hurt. Is this a critical safety incident under SB 53 as written?',
      choices: ['Yes, any theft of weights is one', 'No, the weights clause applies only if the theft results in death or bodily injury', 'Only if the developer is a large frontier developer'],
      a: 1,
      why: 'The definition covers unauthorized access to weights "that results in death or bodily injury"[^sb53-11]. The theft is still a serious security incident.',
      hints: ['Read the condition attached to the weights clause.', '', 'Size matters for other SB 53 duties, not for this definition.'],
    });

    // =====================================================================================
    ch('Federal vocabulary: "Super Intelligence" and NIST CAISSI');
    const TITLES = [
      ['2025-12-02', 'Cheating On AI Agent Evaluations'],
      ['2026-02-18', 'Analyzing Transcripts from AI Agent Evaluations'],
      ['2026-03-23', 'Insights into AI Agent Security from a Large-Scale Red-Teaming Competition'],
      ['2026-07-23', 'UK AISI / CAISI Preliminary Assessment of Kimi K3\'s Cyber Capabilities'],
      ['2026-09-17', 'CAISI\'s Assessment of Z.ai\'s GLM-5.3 Cyber Capabilities'],
      ['2026-10-16', 'Key Practices for Incident Readiness and Response in Super Intelligence Training and Evaluation'],
      ['2026-11-24', 'Toward Best Practices for Evaluating SI-Driven Uplift'],
    ];
    const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const hit = (title, term) => (/^[A-Z0-9]+$/.test(term) ? new RegExp('\\b' + reEsc(term) + '\\b').test(title) : title.toLowerCase().includes(term.toLowerCase()));
    st({
      text: 'Since [[eo14434|Executive Order 14434]] of September 29, 2026, federal agencies are to write "Super Intelligence" and "SI" where they wrote "Artificial Intelligence" and "AI" in non-statutory documents, and the order does not require earlier documents to be changed, so a search for "AI" misses the newest guidance[^eo14434].',
      title: 'NIST CAISSI publications (a selection): search the titles',
      state: { q: 'AI', both: false },
      controls: [
        { k: 'q', type: 'text', label: 'Search the titles', placeholder: 'AI' },
        { k: 'both', type: 'toggle', label: 'Also search "SI" and "Super Intelligence"' },
      ],
      calc: (s) => {
        const terms = [String(s.q || '').trim()].filter(Boolean).concat(s.both ? ['SI', 'Super Intelligence'] : []);
        const hits = TITLES.map(([, t]) => terms.some((term) => hit(t, term)));
        return { hits, k: hits.filter(Boolean).length, newMiss: hits.slice(5).filter((h) => !h).length };
      },
      cap: (s) => `The search finds ${s.k} of the ${TITLES.length} titles shown. ` + (s.newMiss
        ? `${s.newMiss === 2 ? 'Both' : 'One'} of the titles published after the order ${s.newMiss === 2 ? 'say' : 'says'} "Super Intelligence" or "SI" and ${s.newMiss === 2 ? 'are' : 'is'} missed.`
        : 'Adding SI and Super Intelligence finds the two newest titles. Titles that name only the agencies (AISI, CAISI) still need their own search terms.') + ' NIST renamed its AI center [[caissi|CAISSI]], the Center for Advancing Innovation and Standards for Super Intelligence[^nist-caissi].',
      draw: (f, s) => Table([
        ['Date', 'Title'],
        ...TITLES.map(([d, t], i) => [{ s: d, mono: true, cls: s.hits[i] ? 'acc' : 'off' }, { s: t, cls: s.hits[i] ? 'acc' : 'off' }]),
      ], { colW: [90, 320], size: 12 }),
      art: { title: 'The default search ("AI") in Python', lang: 'py', hl: [10], body: (s) => 'import re\ntitles = [\n    "Cheating On AI Agent Evaluations",\n    "Analyzing Transcripts from AI Agent Evaluations",\n    "Insights into AI Agent Security from a Large-Scale Red-Teaming Competition",\n    "UK AISI / CAISI Preliminary Assessment of Kimi K3\'s Cyber Capabilities",\n    "CAISI\'s Assessment of Z.ai\'s GLM-5.3 Cyber Capabilities",\n    "Key Practices for Incident Readiness and Response in Super Intelligence Training and Evaluation",\n    "Toward Best Practices for Evaluating SI-Driven Uplift",\n]\n' + (s.both ? 'pattern = r"\\b(AI|SI)\\b|(?i:artificial intelligence|super intelligence)"' : 'pattern = r"\\b(AI)\\b|(?i:artificial intelligence)"') + '\nhits = [t for t in titles if re.search(pattern, t)]\nprint(len(hits), "of", len(titles), "titles match")\n# ' + (s.both ? '5' : '3') + ' of 7 titles match' },
      note: 'The order applies to federal agencies, defines SI by the existing legal definition of AI (for now: it asks for proposed legislation on a new definition) and does not require earlier documents to be changed[^eo14434]. California law, including SB 53, still says "artificial intelligence". CISA\'s November 2026 alert on attack frameworks already speaks of "super intelligence (SI) agents"[^cisa-aof].',
    });

    const KP = {
      prepare: [['1', 'Design and Implement Technical Controls', '1.5: limit agent network access "via a strict allowlist where possible"; 1.7: be able to "rapidly block, contain, or terminate agent activity"'], ['2', 'Build Organizational and Personnel Response Readiness', '2.2: run drills and simulations for SI control incidents']],
      detect: [['3', 'Monitor for Unexpected Activity', '3.3: agents must not be able to "access or interfere with monitoring processes and logs"'], ['4', 'Validate and Secure Monitors to Improve Operational Integrity', '4.1: red-team the monitors with humans and AI systems']],
      respond: [['5', 'Collect, Retain, and Analyze Evidence', '5.1: preserve weights, environments, sandbox and network logs, and rejected tool calls'], ['6', 'Mitigate and Shut Down Undesired Activity', '6.2: "automatically shut down impacted SI agent trajectories" on a control failure']],
      recover: [['7', 'Verify and Strengthen Containment Before Resuming SI Agent Activity', '7.3: check monitors, logging, egress allowlists and shutdown mechanisms before restarting agents']],
      report: [['8', 'Coordinate with Affected Parties', '8.1: notify third parties whose systems were compromised'], ['9', 'Notify Government', '9.1: meet legal reporting duties, including to CISA; 9.3: share voluntarily with NIST CAISSI and NSA'], ['10', 'Share Information Publicly', '10.1: share details with the public "as early as feasible"']],
    };
    const KPS = ['prepare', 'detect', 'respond', 'recover', 'report'];
    st({
      text: 'In October 2026, NIST\'s [[caissi|CAISSI]], the NSA and CISA published ten key practices for incidents in which AI agents being trained or tested act outside their limits, grouped into five stages from Prepare to Report[^nist-kp].',
      title: 'Ten key practices in five stages (click a stage)',
      state: { st: 'prepare' },
      controls: [{ k: 'st', type: 'choice', label: 'Stage', options: KPS.map((k) => [k, k[0].toUpperCase() + k.slice(1)]) }],
      cap: (s) => ({
        prepare: 'Preparation applies ordinary controls to agents: least privilege, an allowlist for network access through a monitored gateway, and a way to stop an agent quickly[^nist-kp].',
        detect: 'An agent may try to hide its actions, so the monitors themselves must be protected from the agent and tested[^nist-kp].',
        respond: 'Evidence includes the model weights and the agent\'s rejected tool calls, not just system logs[^nist-kp].',
        recover: 'Restart agents only after every containment layer has been checked[^nist-kp].',
        report: 'Report to government under existing law, and tell third parties whose systems the agent touched, even if they were not its final target[^nist-kp].',
      })[s.st],
      draw: (f, s) => V([
        Stages(KPS.map((k) => ({ s: k[0].toUpperCase() + k.slice(1), set: ['st', k] })), { on: KPS.indexOf(s.st), bw: 72, gap: 16 }),
        Table([['#', 'Practice', 'Example'], ...KP[s.st].map(([n, t, e]) => [{ s: n, b: true }, { s: t, b: true }, e])], { colW: [30, 170, 210], size: 12 }),
      ], { gap: 14 }),
      note: 'The practices map to NIST [[csf|CSF]] 2.0 and to NIST SP 800-61r3 on incident response[^nist-kp].',
    });

    const SIC = {
      escape: { a: ['No', 'Yes: the network limit', 'SI control incident'], cls: 'acc', c: 'Uninstructed actions that defeat a control the operator set make an [[sicontrol|SI control incident]]. Practice 6 says shut the agent down; practice 8 says notify any third party whose systems it reached[^nist-kp].' },
      inject: { a: ['Yes: by an attacker, through prompt injection', 'Yes', 'Not an SI control incident: a security incident'], cls: 'blu', c: 'The guidance counts actions caused by [[promptinjection|prompt injection]] or a backdoored model as instructed, so they are not the primary cause of an SI control incident[^nist-kp]. Handle it as a security incident; see [[@ai-attacks|Attacks on AI systems]].' },
      blocked: { a: ['No', 'No: the control held', 'Likely a near-miss'], cls: 'blu', c: 'Nothing was compromised, but the attempt showed a foreseeable risk of an SI control incident, which the guidance calls a near-miss. Practice 3.3 says agents must not be able to "access or interfere with monitoring processes and logs"[^nist-kp].' },
      task: { a: ['Yes: by the operator', 'No', 'Neither'], cls: '', c: 'Instructed actions within the task\'s scope are normal operation.' },
    };
    st({
      text: 'In the NIST, NSA and CISA guidance, an [[sicontrol|SI control incident]] means AI agents took "significant uninstructed actions" that break the policies, controls or security measures their operator set; actions caused by prompt injection count as instructed[^nist-kp].',
      title: 'Is it an SI control incident? (made-up cases)',
      state: { c: 'escape' },
      controls: [{ k: 'c', type: 'choice', label: 'Case', options: [['escape', 'Agent under test breaks the network limit'], ['inject', 'Agent obeys hidden text on a web page'], ['blocked', 'Agent tries to switch off its own logging'], ['task', 'Agent deletes temp files, as told']] }],
      cap: (s) => SIC[s.c].c,
      draw: (f, s) => Table([
        ['Question', 'Answer'],
        ['Did the operator or an attacker direct the action?', SIC[s.c].a[0]],
        ['Did it break a policy, control or security measure?', SIC[s.c].a[1]],
        [{ s: 'Result', b: true }, { s: SIC[s.c].a[2], b: true, cls: SIC[s.c].cls }],
      ], { colW: [220, 190], size: 12 }),
    });
    q({
      q: 'You search a federal guidance library for "AI incident response" and find nothing published after October 2026. What is the most likely reason?',
      choices: ['Federal agencies stopped publishing guidance about AI', 'Newer federal documents say "SI" or "Super Intelligence" instead of "AI"', 'Federal AI guidance is now classified'],
      a: 1,
      why: 'Executive Order 14434 tells agencies to use "Super Intelligence" and "SI" in place of "Artificial Intelligence" and "AI" in non-statutory documents[^eo14434]. NIST\'s October 2026 key practices, for example, are about "Super Intelligence Training and Evaluation"[^nist-kp].',
      hints: ['NIST, the NSA and CISA published AI guidance in October and November 2026.', '', 'The October 2026 key practices are marked TLP:CLEAR and public.'],
    });

    // =====================================================================================
    ch('December 2026 proposals', { detail: true });
    st({
      text: '[[ab1|AB 1]], the ASSURE Act introduced on December 7, 2026, would shorten SB 53\'s reporting clocks to 24 hours and 1 hour, lower the threshold for a catastrophic risk from 50 deaths or serious injuries to 1, and let Cal OES order a model\'s training, use or release suspended[^ab1-pr].',
      title: 'SB 53 (law) and AB 1 (proposal)',
      state: { show: true },
      controls: [{ k: 'show', type: 'toggle', label: 'Show what AB 1 would change' }],
      cap: (s) => (s.show
        ? 'AB 1 is a bill, not law. Its authors say current law "does not cover many of the models or harms involved in recent cybersecurity incidents like the Hugging Face attack", and that the bill can be acted on once the 30-day in-print period for new bills has passed[^ab1-pr].'
        : 'SB 53 as in force since January 1, 2026[^sb53-13][^sb53-11].'),
      draw: (f, s) => Table([
        s.show ? ['', 'SB 53 (law)', 'AB 1 (proposal)'] : ['', 'SB 53 (law)'],
        ...[
          ['Report a critical safety incident', 'within 15 days', 'within 24 hours'],
          ['Imminent risk of death or serious injury', 'within 24 hours', 'within 1 hour'],
          ['Harm that makes a risk catastrophic', 'more than 50 people', '1 person'],
          ['Loss-of-control incidents', 'only with death or bodily injury', 'reporting expanded to cover them'],
          ['Cal OES emergency orders', 'not in SB 53', 'can suspend a model\'s training, use or release'],
          ['Evaluators', 'not in SB 53', 'embedded evaluators'],
        ].map(([a, b, c]) => (s.show ? [{ s: a, b: true }, b, { s: c, cls: 'acc' }] : [{ s: a, b: true }, b])),
      ], { colW: s.show ? [140, 130, 140] : [180, 200], size: 12 }),
      note: 'Assemblymember Bauer-Kahan introduced AB 1 with Speaker Rivas and Senator Padilla as coauthors; Encode AI, the Secure AI Project and Attorney General Bonta sponsor it[^ab1-pr].',
    });

    st({
      text: 'The same day, senators listed AI bills that include SB 25, which would require "reasonable cybersecurity measures" for connected critical infrastructure, and SB 8, which would make AI agents identify themselves and log their actions; the senators call the list descriptive, not "an early indication of passage"[^senate-dec7].',
      title: 'Selected Senate bills, December 7, 2026 (proposals)',
      draw: () => Table([
        ['Bill', 'What it would do, as described by its authors'],
        [{ s: 'SB 25', b: true }, { s: 'Require reasonable cybersecurity measures to protect connected critical infrastructure against AI-powered hacking (Cabaldon, Hurtado, Stern; sponsored by Attorney General Bonta)', cls: 'acc' }],
        [{ s: 'SB 8', b: true }, 'Baseline standards for AI agents: identify themselves and their principal, keep a log of their actions, and do not record or profile other people (Cabaldon)'],
        [{ s: 'SB 21', b: true }, 'Large businesses must have the AI models they use or provide reviewed by an independent verification organization (Sakakihara)'],
        [{ s: 'SB 11', b: true }, 'A temporary moratorium on AI systems that build more advanced AI without human involvement (McNerney)'],
      ], { colW: [60, 350], size: 12 }),
      cap: 'For a utility or water district, SB 25 is the one to watch: it would turn "reasonable cybersecurity measures" into a legal duty. For anyone deploying agents, SB 8\'s logging rule matches what incident responders need. All are proposals[^senate-dec7].',
    });
    q({
      q: 'Interview question: a county CIO asks whether to buy an AI SOC tool that "auto-closes 70% of alerts". What do you ask the vendor, and what would you pilot before agreeing?',
      a: 'Ask for recall on attack-related alerts, not accuracy, measured on alerts like the county\'s, and for how many attack alerts the test contained. Ask how the tool treats empty searches and missing log sources, whether a separate reviewer checks every dismissal, and whether every query and result is logged. Pilot it in shadow mode on one detection family for about 30 days: the tool proposes, analysts decide. Add alerts from red-team exercises and past incidents so the trial holds enough attacks (with no misses, at least 73 to show recall above 95%). Measure recall, precision and time to triage. Allow automatic closing only for that family, only if recall holds, and keep sampling closed alerts afterwards.',
      why: 'The answer uses the chapter\'s three tests: recall on attack alerts, treatment of empty results, and enough attack alerts in the trial to trust the number[^alertbench][^cdt-speed].',
    });
  },
});
