// Logs, detection and the base-rate problem
LESSON({
  id: 'detection',
  track: 'respond',
  title: 'Logs, detection and the base-rate problem',
  minutes: 32,
  card: 'Why a rule that is right 99.9% of the time can bury analysts in false alarms, which log answers which question, and how to measure rules and AI triage by precision and recall.',
  summary: 'How analysts turn logs into alerts, and why most alerts are false: which log answers which question, what a SIEM and a Sigma rule do, the base-rate arithmetic behind alert floods, tuning and ATT&CK coverage, and how to judge AI triage.',
  keyPoints: [
    'When attacks are rare, most alerts are false: a rule that catches 90% of attack events and wrongly flags 0.1% of normal ones, run on a million events holding 10 attack events, raises about 1,009 alerts, and 9 are real.',
    'Judge a detection, or an AI that triages alerts, by [[recall]] (share of attacks caught) and [[precision]] (share of alerts that are real), never by accuracy: a rule that never alerts is 99.999% accurate.',
    'Each question needs its own log: sign-in records say who got in, process records say what ran, [[dns]] and [[proxy]] logs say where a machine reached out; by default Windows writes no log event when a program starts[^mscmd][^auditrec].',
    'A [[sigma]] rule states a detection once and compiles to many [[siem|SIEMs]]\' query languages, such as [[kql]]; test it on known-bad and known-good records, and tune it narrowly, because every [[exclusion]] is a blind spot[^sigmaspec][^pysigmak].',
    'An AI agent must not close alerts on its own: in one 2026 study, five common [[llm]] triage designs each missed at least 40.4% of attack-related alerts, more often after a search returned no records[^alertbench].',
  ],
  defs: {
    baserate: ['base rate', 'statistics', 'How common something is before any test is applied; here, the share of logged events that come from an attacker. With 10 attack events among 1,000,000, the base rate is 0.001%.'],
    precision: ['precision', 'metric', 'The share of alerts that are real attacks: true alerts divided by all alerts. If 9 of 1,009 alerts are real, precision is 0.89%. Also called positive predictive value.'],
    recall: ['recall', 'metric', 'The share of real attacks that produce an alert: attacks caught divided by all attacks. A rule that flags 9 of 10 attack events has 90% recall. Also called the true-positive rate or detection rate.'],
    fpr: ['false-positive rate', 'metric', 'The share of normal, harmless events that a rule wrongly flags. A rate of 0.1% sounds small, but on 1,000,000 normal events it means 1,000 false alarms.'],
    falsepos: ['false positive', 'alert outcome', 'An alert on harmless activity, such as a web-shell rule firing on a scheduled batch job. The opposite mistake, a missed attack, is a false negative.'],
    confusion: ['confusion matrix', 'statistics', 'A 2×2 table that sorts every event by the truth (attack or normal) and by the rule\'s verdict (alert or quiet): true positives, false negatives, false positives and true negatives.'],
    f1: ['F1 score', 'metric', 'One number that combines precision and recall: 2 × precision × recall ÷ (precision + recall). It is high only when both are high, and it ignores true negatives.'],
    triage: ['triage', 'SOC task', 'The first look at an alert: gather evidence, decide whether it is real, then close it or escalate it for investigation and response.'],
    soc: ['SOC', 'team', 'Security operations center: the team that watches alerts and logs, triages alerts and starts incident response, often around the clock.'],
    sysmon: ['Sysmon', 'Windows tool', 'System Monitor, a free Microsoft Sysinternals tool that writes detailed records of process starts (event 1), network connections (3), file creation (11) and DNS queries (22) to a Windows event log, following an XML configuration file.'],
    sigma: ['Sigma', 'rule format', 'An open YAML format for detection rules that does not depend on any one SIEM. A compiler such as pySigma turns a Sigma rule into the query language of a specific SIEM, for example KQL for Microsoft Sentinel.'],
    pysigma: ['pySigma', 'software', 'The open-source Python library behind the sigma command-line tool. It reads Sigma rules and converts them into SIEM queries through a backend (such as Kusto, for KQL) and a pipeline that renames fields for one table.'],
    kql: ['KQL', 'query language', 'Kusto Query Language, used by Microsoft Sentinel, Defender XDR advanced hunting and Azure Monitor. A query names a table and pipes it through operators, for example SigninLogs | where ResultType == "50126".'],
    exclusion: ['exclusion', 'rule tuning', 'A condition added to a detection rule so it ignores known harmless activity, such as one scheduled job\'s exact command line. Every exclusion is also a place an attacker can hide.'],
    hunting: ['threat hunting', 'SOC task', 'Searching stored logs for signs of an intruder that no alert caught, usually starting from a new report, such as "did any of our IIS servers write a file with these NemesIIS hashes?"'],
    w3wp: ['w3wp.exe', 'Windows process', 'The IIS worker process: the program that runs web applications on a Microsoft IIS server, normally one per application pool. Commands run by a web shell on IIS appear as children of w3wp.exe.'],
    iis: ['IIS', 'software', 'Internet Information Services, Microsoft\'s web server for Windows. Many county and city websites and permit portals built with ASP.NET run on it.'],
    webshell: ['web shell', 'malware', 'A small script an attacker places on a web server so that later web requests can run commands on that server, for example an .aspx file that runs whatever command arrives in a form field.'],
    nemesiis: ['NemesIIS', 'vulnerability', 'Nickname for CVE-2026-142748, a December 2026 flaw in classic ASP.NET on Microsoft IIS that let attackers run code on a web server without logging in. It was exploited within a day of Microsoft\'s fix.'],
    dns: ['DNS', 'protocol', 'Domain Name System: the service that turns a name such as cdn.example.org into an IP address. DNS logs show which names each machine looked up, which can reveal malware calling home.'],
    proxy: ['web proxy', 'network device', 'A server that makes web requests on behalf of users and servers, so it can block sites and log every URL fetched. Squid is a common open-source example.'],
    vpn: ['VPN', 'network service', 'Virtual private network: an encrypted connection that puts a remote device on the internal network. VPN logs record who connected, when, and from which internet address.'],
    cloudtrail: ['CloudTrail', 'cloud log', 'The AWS service that records API calls and console sign-ins in an AWS account as JSON records, such as a ConsoleLogin event with the user, the source IP address and whether MFA was used.'],
    entra: ['Entra ID', 'cloud identity service', 'Microsoft\'s cloud identity service, formerly Azure Active Directory, which signs users in to Microsoft 365 and other apps. Its sign-in logs record every attempt with a result code.'],
    json: ['JSON', 'data format', 'JavaScript Object Notation: a text format of named fields and lists, such as {"eventName": "ConsoleLogin"}. Most cloud logs use it.'],
    spray: ['password spraying', 'attack technique', 'Trying one or a few common passwords against many accounts, so that no single account fails often enough to lock (ATT&CK T1110.003).'],
    alertbench: ['Alert-Bench', 'research benchmark', 'A test bed described in an October 2026 preprint: it replays four days of enterprise logs, including a multi-stage attack, through a live SIEM and scores LLM triage agents on 1,247 alerts.'],
  },
  sources: {
    alertbench: { t: 'From Investigation Failures to Reliable SOC Agents: Understanding and Improving LLM-Based Alert Triage (arXiv 2610.10608)', by: 'S. A. Tsegai, A. Kantchelian, D. Yao, P. Gao', d: '2026-10-07', u: 'https://arxiv.org/abs/2610.10608' },
    cdtguide: { t: 'Defending at the Speed of AI: An Operational Implementation Guide for Public Sector CIOs, v1.0', by: 'California Department of Technology', d: '2026-06', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/06/CA_Defending_at_Speed_of_AI_Implementation_Guide.pdf' },
    huntress: { t: 'Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET', by: 'Huntress', d: '2026-12-15', u: 'https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet' },
    cisarules: { t: 'Detection_Rules: CISA_SIGMA_261475 for CVE-2026-142748 (NemesIIS), "CISA Threat Hunting"', by: 'CISA (GitHub)', d: '2026-12-11', u: 'https://github.com/cisagov/Detection_Rules' },
    sigmaspec: { t: 'Sigma Rules Specification, version 2.1.0', by: 'SigmaHQ', d: '2025-08-02', u: 'https://github.com/SigmaHQ/sigma-specification/blob/main/specification/sigma-rules-specification.md' },
    sigmatax: { t: 'Sigma Taxonomy, version 2.1.0', by: 'SigmaHQ', d: '2025-08-02', u: 'https://github.com/SigmaHQ/sigma-specification/blob/main/specification/sigma-appendix-taxonomy.md' },
    sigmahq: { t: 'Webshell Detection With Command Line Keywords (rule bed2a484)', by: 'SigmaHQ', d: '2026-07-14', u: 'https://github.com/SigmaHQ/sigma/blob/master/rules/windows/process_creation/proc_creation_win_webshell_recon_commands_and_processes.yml' },
    pysigmak: { t: 'pySigma-backend-kusto 0.4.5 (pipelines microsoft_xdr, azure_monitor, sentinel_asim), run with pySigma 0.11.23', by: 'AttackIQ and contributors (GitHub)', u: 'https://github.com/AttackIQ/pySigma-backend-kusto' },
    kqlstr: { t: 'String operators (Kusto Query Language)', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/kusto/query/datatypes-string-operators' },
    ms4624: { t: '4624(S): An account was successfully logged on', by: 'Microsoft Learn', d: '2026-04-27', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624' },
    ms4625: { t: '4625(F): An account failed to log on', by: 'Microsoft Learn', d: '2026-05-01', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625' },
    ms4688: { t: '4688(S): A new process has been created', by: 'Microsoft Learn', d: '2026-04-27', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688' },
    mscmd: { t: 'Command line process auditing', by: 'Microsoft Learn', d: '2025-09-23', u: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/component-updates/command-line-process-auditing' },
    ms4720: { t: '4720(S): A user account was created', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4720' },
    ms4732: { t: '4732(S): A member was added to a security-enabled local group', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4732' },
    ms4769: { t: '4769(S, F): A Kerberos service ticket was requested', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4769' },
    ms1102: { t: '1102(S): The audit log was cleared', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-1102' },
    auditrec: { t: 'Audit Policy Recommendations', by: 'Microsoft Learn', d: '2025-06-13', u: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/audit-policy-recommendations' },
    gpaudit: { t: 'Configure audit policy (training module, Understand Active Directory security policies)', by: 'Microsoft Learn', d: '2026-07-01', u: 'https://learn.microsoft.com/en-us/training/modules/understand-active-directory-security-policies/5-configure-audit-policy' },
    mdeevents: { t: 'DeviceEvents table in the advanced hunting schema', by: 'Microsoft Learn', d: '2025-06-11', u: 'https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceevents-table' },
    melone: { t: 'Tracking Command and Control Communication', by: 'Michael Melone', d: '2021-01-27', u: 'https://melone.co/2021/01/27/tracking-command-and-control-communication/' },
    sysmon: { t: 'Sysmon v15.31', by: 'Microsoft Sysinternals', d: '2026-12-15', u: 'https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon' },
    dpe: { t: 'DeviceProcessEvents table in the advanced hunting schema', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceprocessevents-table' },
    signin: { t: 'SigninLogs table reference (Azure Monitor)', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/signinlogs' },
    secevent: { t: 'SecurityEvent table reference (Azure Monitor)', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/securityevent' },
    entracodes: { t: 'Microsoft Entra authentication and authorization error codes', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes' },
    squid: { t: 'Squid Log Files: native access.log format', by: 'Squid Cache wiki', u: 'https://wiki.squid-cache.org/Features/LogFormat' },
    asa: { t: 'Cisco Secure Firewall ASA Series Syslog Messages, 101001 to 199027 (message 113039)', by: 'Cisco', d: '2026-11-26', u: 'https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html' },
    ctrail: { t: 'AWS Management Console sign-in events (CloudTrail User Guide)', by: 'Amazon Web Services', u: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-aws-console-sign-in-events.html' },
    attacktac: { t: 'Enterprise tactics (ATT&CK v20.1)', by: 'MITRE', d: '2026-10-13', u: 'https://attack.mitre.org/tactics/enterprise/' },
    attackupd: { t: 'ATT&CK updates, April 2026 (v19)', by: 'MITRE', d: '2026-04-28', u: 'https://attack.mitre.org/resources/updates/updates-april-2026/' },
    apppool: { t: 'Application Pool Identities', by: 'Microsoft Learn (IIS)', d: '2025-12-20', u: 'https://learn.microsoft.com/en-us/iis/manage/configuring-security/application-pool-identities' },
    t1505: { t: 'Server Software Component: Web Shell (T1505.003)', by: 'MITRE ATT&CK', u: 'https://attack.mitre.org/techniques/T1505/003/' },
  },
  build(ch, st, q) {
    // ---------------------------------------------------------------- helpers
    const grp = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const pyInt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '_');
    // Python's f"{x:.{d}f}": correctly rounded, ties (exact in binary) to even; JS toFixed sends ties up
    const pyFixed = (x, d) => {
      const ex = x.toFixed(Math.min(100, d + 70)), i = ex.indexOf('.');
      if (/^50*$/.test(ex.slice(i + 1 + d))) { const cut = ex.slice(0, d ? i + 1 + d : i); if (+cut.slice(-1) % 2 === 0) return cut; }
      return x.toFixed(d);
    };
    const pyf = (x, d, comma) => { const [a, b] = pyFixed(x, d).split('.'); return (comma ? grp(a) : a) + (b != null ? '.' + b : ''); };
    const pc = (p) => { const v = p * 100; if (v > 99 && v < 100) return '>99%'; return (v >= 10 ? Math.round(v) : v >= 1 ? +v.toFixed(1) : +v.toPrecision(2)) + '%'; };
    const fc = (x) => (x >= 100 ? grp(Math.round(x)) : String(+x.toFixed(x >= 10 ? 1 : 2)));
    const cell = (n, lab, cls, w = 150) => Box([{ s: n, size: 17, cls: 'bold' }, { s: lab, size: 11.5, cls: 'dim' }], { w, h: 50, cls });

    // ================================================================ 1
    ch('The base-rate problem');
    const EVS = [1e3, 3e3, 1e4, 3e4, 1e5, 3e5, 1e6, 3e6, 1e7, 3e7, 1e8];
    const FPRS = ['0.1', '0.03', '0.01', '0.003', '0.001', '0.0003', '0.0001', '0.00003', '0.00001', '0.000003', '0.000001'];
    const FPRL = ['10%', '3%', '1%', '0.3%', '0.1%', '0.03%', '0.01%', '0.003%', '0.001%', '0.0003%', '0.0001%'];
    const base = (s) => {
      const N = EVS[s.ev], A = s.atk, r = s.tpr / 100, fpr = +FPRS[s.fp];
      const tp = A * r, fn = A - tp, fp = (N - A) * fpr, tn = N - A - fp, alerts = tp + fp, prec = tp / alerts, hours = alerts * s.min / 60;
      return { N, r, tp, fn, fpN: fp, tn, alerts, prec, hours };
    };
    st({
      text: 'When attacks are rare, even an accurate rule can bury analysts: with {ev} events a day, {atk} of them from an attacker, a rule that flags {tpr} of attack events and {fp} of normal ones raises {nAl} alerts a day, and {precT} of them are real (example).',
      title: 'One day of alerts from one rule (example numbers); drag the numbers in the sentence',
      state: { ev: 6, atk: 10, tpr: 90, fp: 4, min: 10 },
      controls: [
        { k: 'ev', type: 'range', min: 0, max: 10, step: 1, label: 'Events a day', fmt: (v) => grp(EVS[v]) },
        { k: 'atk', type: 'range', min: 1, max: 100, step: 1, label: 'Attack events', fmt: (v) => String(v) },
        { k: 'tpr', type: 'range', min: 50, max: 100, step: 5, label: 'Recall (attacks flagged)', fmt: (v) => v + '%' },
        { k: 'fp', type: 'range', min: 0, max: 10, step: 1, label: 'False-positive rate', fmt: (v) => FPRL[v] },
        { k: 'min', type: 'range', min: 2, max: 30, step: 1, label: 'Minutes per alert', fmt: (v) => v + ' min' },
      ],
      calc: (s) => {
        const b = base(s);
        return { ...b, nAl: fc(b.alerts), precT: pc(b.prec), missT: fc(b.fn), hrsT: fc(b.hours), ftes: fc(b.hours / 8), k100: Math.round(b.prec * 100) };
      },
      draw: (f, s) => {
        const lab = (a, b) => Fixed(Lines(`${a}\n${b}`, { size: 12, cls: 'bold' }), 96, 50);
        return V([
          H([gap(96, 14), Fixed(T('Rule alerts', { size: 12, cls: 'dim' }), 150, 14), Fixed(T('Rule stays quiet', { size: 12, cls: 'dim' }), 150, 14)], { gap: 8 }),
          H([lab('Attack', 'events: ' + grp(s.atk)), cell(fc(s.tp), 'attacks caught', 'blu'), cell(fc(s.fn), 'attacks missed', s.fn > 0 ? 'acc' : '')], { gap: 8 }),
          H([lab('Normal', 'events: ' + fc(s.N - s.atk)), cell(fc(s.fpN), 'false alarms', 'acc'), cell(fc(s.tn), 'correctly quiet', '')], { gap: 8 }),
          gap(1, 4),
          T(`Every 100 alerts in the queue: ${s.k100} real`, { size: 12.5, cls: 'bold' }),
          Raw(20 * 15, 5 * 15, (x, y) => { let o = ''; for (let i = 0; i < 100; i++) o += `<circle cx="${x + (i % 20) * 15 + 7}" cy="${y + Math.floor(i / 20) * 15 + 7}" r="5.5" class="${i < s.k100 ? 'dot acc' : 'tile'}"/>`; return o; }),
          H([Stat(s.nAl, 'alerts a day', { size: 26, lw: 120 }), Stat(s.precT, 'of alerts are real', { size: 26, cls: 'acc', lw: 120 }), Stat(s.hrsT, 'analyst hours a day', { size: 26, lw: 120 })], { gap: 14 }),
        ], { gap: 8 });
      },
      cap: 'Precision **{precT}**; attack events missed: **{missT}**. At {min} per alert, triage takes **{hrsT}** analyst hours a day, the work of **{ftes}** people on 8-hour shifts.',
      art: {
        title: 'The same arithmetic in Python', lang: 'py',
        body: (s) => [
          `events = ${pyInt(s.N)}`.padEnd(22) + '# log events per day (example)',
          `attacks = ${s.atk}`.padEnd(22) + '# events caused by an attacker',
          `tpr = ${s.r}`.padEnd(22) + '# recall: share of attack events flagged',
          `fpr = ${FPRS[s.fp]}`.padEnd(22) + '# share of normal events flagged',
          `minutes = ${s.min}`.padEnd(22) + '# analyst minutes per alert',
          '',
          'tp = attacks * tpr             # attacks caught',
          'fn = attacks - tp              # attacks missed',
          'fp = (events - attacks) * fpr  # false alarms',
          'alerts = tp + fp',
          'precision = tp / alerts        # share of alerts that are real',
          'hours = alerts * minutes / 60',
          'print(f"alerts {alerts:,.0f}  real {precision:.2%}")',
          'print(f"missed {fn:.1f}  analyst hours {hours:,.0f}")',
          `# alerts ${pyf(s.alerts, 0, true)}  real ${pyf(s.prec * 100, 2)}%`,
          `# missed ${pyf(s.fn, 1)}  analyst hours ${pyf(s.hours, 0, true)}`,
        ].join('\n'),
        hl: [0, 1, 2, 3, 4, 14, 15],
      },
      note: 'The four cells form a [[confusion]]. The rule\'s two error rates stay fixed while the [[baserate]] changes, so [[precision]] depends on how rare attacks are, not only on the rule.',
    });

    st({
      text: 'The arithmetic is Bayes\' rule: [[precision]] is the rule\'s hits divided by hits plus false alarms, and with 10 attack events per million even a 0.1% [[fpr]] produces 1,000 false alarms beside 9 real alerts.',
      title: 'How one million events become 1,009 alerts (example)',
      frames: [
        { cap: 'Start with one day of logs: 1,000,000 events.', hl: [0], ms: 2000 },
        { cap: 'Ten events come from an attacker; the other 999,990 are normal. The base rate is 10 in a million.', hl: [0], ms: 2600 },
        { cap: 'The rule flags 90% of attack events (9) and 0.1% of normal events (999.99, about 1,000).', hl: [1], ms: 3000 },
        { cap: 'The queue holds about 1,009 alerts, and only 9 of them, 0.89%, are real.', hl: [2, 3, 4], ms: 3400 },
      ],
      draw: (f) => {
        const col = (a, b, c) => V([Hide(Arrow({ dir: 'down', len: 26 }), f < 1), Hide(a, f < 1), Hide(Arrow({ dir: 'down', len: 26 }), f < 2), Hide(b, f < 2), Hide(c, f < 2)], { gap: 4 });
        return V([
          Box('1,000,000 log events a day', { w: 300, cls: 'ink' }),
          H([
            col(Box(['10 attack events'], { w: 180, cls: 'acc' }), cell('9 alerts', '90% of attack events', 'acc', 180), cell('1 missed', 'quiet', '', 180)),
            col(Box(['999,990 normal events'], { w: 180 }), cell('1,000 alerts', '0.1% of normal events', 'acc', 180), cell('998,990', 'quiet', '', 180)),
          ], { gap: 16, align: 'top' }),
          Hide(Arrow({ dir: 'down', len: 22 }), f < 3),
          Hide(Box([{ s: '1,009 alerts in the queue', cls: 'bold' }, { s: '9 real = 0.89% precision', cls: 'accT' }], { w: 300, cls: 'acc' }), f < 3),
        ], { gap: 4 });
      },
      art: {
        title: 'Precision from Bayes\' rule', lang: 'py',
        body: 'p = 10 / 1_000_000      # base rate: share of events that are attacks\ntpr, fpr = 0.9, 0.001   # the rule\'s hit rate and false-alarm rate\nprecision = tpr * p / (tpr * p + fpr * (1 - p))\nprint(f"{precision:.4f}")\n# 0.0089',
      },
      note: 'Clinicians meet the same effect with screening tests for rare diseases: a test that is right 99.9% of the time still gives mostly false positives when the disease is rarer than the error rate.',
    });

    const R3 = { rule: [9, 1, 999.99, 998990.01], silent: [0, 10, 0, 999990], all: [10, 0, 999990, 0] };
    st({
      text: 'Accuracy is the wrong score for rare events: a rule that never alerts is right on 999,990 of 1,000,000 events, 99.999%, and catches nothing; score a detection by [[recall]], the share of attacks it catches, and [[precision]], the share of alerts that are real.',
      title: 'Three rules on the same million events (example)',
      state: { r: 'rule' },
      controls: [{ k: 'r', type: 'choice', label: 'Rule', options: [['rule', 'The example rule'], ['silent', 'Never alerts'], ['all', 'Always alerts']] }],
      calc: (s) => {
        const [tp, fn, fp, tn] = R3[s.r];
        return { tp, fn, fpN: fp, tn, acc: (tp + tn) / (tp + fn + fp + tn), rec: tp / (tp + fn), pre: tp + fp ? tp / (tp + fp) : null };
      },
      draw: (f, s) => V([
        H([Stat(s.acc > 0.99 ? (s.acc * 100).toFixed(3) + '%' : pc(s.acc), 'accuracy', { size: 26, lw: 120 }), Stat(pc(s.rec), 'recall', { size: 26, cls: s.rec < 0.5 ? 'acc' : 'blu', lw: 120 }), Stat(s.pre == null ? 'none' : pc(s.pre), s.pre == null ? 'precision (no alerts)' : 'precision', { size: 26, cls: 'acc', lw: 120 })], { gap: 14 }),
        H([cell(fc(s.tp), 'attacks caught', 'blu', 120), cell(fc(s.fn), 'attacks missed', s.fn ? 'acc' : '', 120), cell(fc(s.fpN), 'false alarms', s.fpN ? 'acc' : '', 120)], { gap: 8 }),
      ], { gap: 14 }),
      cap: (s) => (s.r === 'silent' ? 'The silent rule scores the highest accuracy and misses every attack.' : s.r === 'all' ? 'Alerting on everything catches every attack and gives analysts a million alerts.' : 'The example rule: high recall, very low precision.'),
      art: {
        title: 'Accuracy, recall and precision for the three rules', lang: 'py',
        body: 'def scores(tp, fn, fp, tn):\n    accuracy = (tp + tn) / (tp + fn + fp + tn)  # verdicts right\n    recall = tp / (tp + fn)                     # attacks caught\n    precision = tp / (tp + fp) if tp + fp else 0.0  # alerts real\n    return f"accuracy {accuracy:.5f}  recall {recall:.2f}  precision {precision:.5f}"\n\nprint(scores(9, 1, 999.99, 998_990.01))  # the example rule\nprint(scores(0, 10, 0, 999_990))         # never alerts\nprint(scores(10, 0, 999_990, 0))         # always alerts\n# accuracy 0.99900  recall 0.90  precision 0.00892\n# accuracy 0.99999  recall 0.00  precision 0.00000\n# accuracy 0.00001  recall 1.00  precision 0.00001',
        hl: (s) => (s.r === 'rule' ? [6, 9] : s.r === 'silent' ? [7, 10] : [8, 11]),
      },
      note: 'A rule that never alerts has no precision at all; the code prints 0 for it.',
    });

    st({
      text: 'For half the alerts to be real when {a} events in a million are attacks, a rule that catches 90% of them must wrongly flag fewer than 1 in {need} normal events; at a [[fpr]] of {fp}, {precT} of alerts are real.',
      title: 'Precision against false-positive rate, 1,000,000 events, recall 90%',
      state: { fp: 4, a: 10 },
      controls: [
        { k: 'fp', type: 'range', min: 0, max: 10, step: 1, label: 'False-positive rate', fmt: (v) => FPRL[v] },
        { k: 'a', type: 'choice', label: 'Attack events per million', options: [[1, '1'], [10, '10'], [100, '100']] },
      ],
      calc: (s) => {
        const N = 1e6, tp = s.a * 0.9, needF = tp / (N - s.a), pr = (a, fpr) => (a * 0.9) / (a * 0.9 + fpr * (N - a));
        return { needF, need: pyf(1 / needF, 0, true), pre: pr(s.a, +FPRS[s.fp]), precT: pc(pr(s.a, +FPRS[s.fp])), pr };
      },
      draw: (f, s) => {
        const W = 400, Hh = 250, L = 44, R = 14, Tp = 30, Bm = 44;
        const X = (fpr) => L + ((-Math.log10(fpr) - 1) / 5) * (W - L - R), Y = (p) => Tp + (1 - p) * (Hh - Tp - Bm);
        return Raw(W, Hh, (x, y) => {
          let o = `<text x="${x}" y="${y + 12}" font-size="12" class="bold">Share of alerts that are real</text>`;
          [0, 0.25, 0.5, 0.75, 1].forEach((p) => { o += `<path d="M${x + L} ${y + Y(p)} H${x + W - R}" class="rule"/><text x="${x + L - 6}" y="${y + Y(p) + 4}" text-anchor="end" font-size="11" class="mono dim">${p * 100}%</text>`; });
          [0, 2, 4, 6, 8, 10].forEach((i) => { o += `<text x="${x + X(+FPRS[i])}" y="${y + Hh - Bm + 16}" text-anchor="middle" font-size="11" class="mono dim">${FPRL[i]}</text>`; });
          o += `<text x="${x + L + (W - L - R) / 2}" y="${y + Hh - 6}" text-anchor="middle" font-size="12" class="bold">False-positive rate (log scale)</text>`;
          o += `<path d="M${x + L} ${y + Y(0.5)} H${x + W - R}" class="ln" stroke-dasharray="4 4" style="opacity:.7"/>`;
          [1, 10, 100].forEach((a) => {
            let d = '';
            for (let k = 0; k <= 100; k++) { const fpr = 10 ** (-1 - (5 * k) / 100); d += `${k ? 'L' : 'M'}${(x + X(fpr)).toFixed(1)} ${(y + Y(s.pr(a, fpr))).toFixed(1)} `; }
            const on = a === s.a;
            o += `<path d="${d}" fill="none" class="ln ${on ? 'acc' : ''}" style="${on ? 'stroke-width:3' : 'opacity:.45'}"/>`;
            const lx = X(1e-6), ly = Y(s.pr(a, 1e-6));
            o += `<text x="${x + lx - 4}" y="${y + ly + (a === 100 ? -7 : 17)}" text-anchor="end" font-size="11" class="${on ? 'accT bold' : 'dim'} halo">${a} in 1M</text>`;
          });
          const mx = x + X(+FPRS[s.fp]), my = y + Y(s.pre);
          o += `<circle cx="${mx}" cy="${my}" r="7" class="dot acc" style="stroke:var(--ink);stroke-width:2"/>`;
          o += `<text x="${mx + (s.fp > 6 ? -10 : 10)}" y="${my - 10}" text-anchor="${s.fp > 6 ? 'end' : 'start'}" font-size="12" class="bold halo">${esc(pc(s.pre))}</text>`;
          return o;
        });
      },
      cap: 'The dashed line marks 50%. Each curve is one base rate; the thick curve is {a} attack events per million.',
      art: {
        title: 'The false-positive rate needed for 50% precision', lang: 'py',
        body: (s) => `events, attacks, tpr = 1_000_000, ${s.a}, 0.9\ntp = attacks * tpr\n# precision = tp / (tp + fp) reaches 50% when fp == tp\nfpr_needed = tp / (events - attacks)\nprint(f"{fpr_needed:.7f} = 1 in {1 / fpr_needed:,.0f}")\n# ${pyf(s.needF, 7)} = 1 in ${pyf(1 / s.needF, 0, true)}`,
        hl: [0, 5],
      },
    });
    q({
      q: 'A vendor says its new detection is "99.9% accurate" on your network, which logs about a million events a day, of which perhaps 10 are attack events. What should you ask before buying?',
      choices: ['How fast it runs', 'Its recall and its false-positive rate, measured on traffic like yours', 'Whether 99.9% beats the current rule\'s accuracy'],
      a: 1,
      why: 'With 10 attack events in a million, a rule can be 99.9% accurate and still produce about 1,000 false alarms for every 9 real alerts. Only recall and the false-positive rate, at your base rate, tell you how many alerts are real and how many attacks you miss.',
      hints: ['Speed does not tell you whether the alerts are real.', '', 'A rule that never alerts would score 99.999% on the same data.'],
    });

    // ================================================================ 2
    ch('Which log answers which question');
    const W3 = String.raw`C:\Windows\System32\inetsrv\w3wp.exe`;
    const LOGS = [
      ['win', 'Windows 4624', 'Who logged on to this machine, how (logon type) and from which machine or address?',
        String.raw`<EventID>4624</EventID>
<TimeCreated SystemTime="2026-12-09T03:41:12.5512340Z"/>
<Channel>Security</Channel>
<Computer>AC-FS01.alder-county.example</Computer>
<Data Name="TargetUserName">svc_backup</Data>
<Data Name="TargetDomainName">ALDER</Data>
<Data Name="LogonType">3</Data>
<Data Name="AuthenticationPackageName">NTLM</Data>
<Data Name="WorkstationName">AC-WEB02</Data>
<Data Name="IpAddress">10.20.4.15</Data>`, [4, 6, 8, 9]],
      ['sys', 'Sysmon 1', 'Which program started, with what command line, and which program started it?',
        String.raw`<EventID>1</EventID>
<Channel>Microsoft-Windows-Sysmon/Operational</Channel>
<Computer>AC-WEB02.alder-county.example</Computer>
<Data Name="UtcTime">2026-12-09 03:37:05.118</Data>
<Data Name="Image">C:\Windows\System32\whoami.exe</Data>
<Data Name="CommandLine">whoami /all</Data>
<Data Name="User">IIS APPPOOL\PermitsPool</Data>
<Data Name="ParentImage">` + W3 + '</Data>', [4, 5, 7]],
      ['edr', 'EDR (Defender)', 'The same, for every managed device, searchable in one place; the EDR can also isolate the device.',
        String.raw`DeviceProcessEvents   (one row, example)
Timestamp                    2026-12-09T03:37:05.118Z
DeviceName                   ac-web02.alder-county.example
FileName                     whoami.exe
FolderPath                   C:\Windows\System32\whoami.exe
ProcessCommandLine           whoami /all
InitiatingProcessFileName    w3wp.exe
InitiatingProcessFolderPath  ` + W3.toLowerCase(), [3, 5, 6]],
      ['dns', 'DNS (Sysmon 22)', 'Which names did a machine look up, what came back, and which program asked?',
        String.raw`<EventID>22</EventID>
<Computer>AC-WEB02.alder-county.example</Computer>
<Data Name="UtcTime">2026-12-09 03:38:40.902</Data>
<Data Name="QueryName">cdn.example.org</Data>
<Data Name="QueryStatus">0</Data>
<Data Name="QueryResults">::ffff:203.0.113.45;</Data>
<Data Name="Image">C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe</Data>`, [3, 5, 6]],
      ['prx', 'Web proxy (Squid)', 'Which URLs did a machine fetch, what was the answer, and how many bytes came back?',
        '# time  elapsed(ms)  client  code/status  bytes  method  URL  user  hierarchy/peer  type\n1796787521.204    388 10.20.4.15 TCP_MISS/200 48213 GET http://cdn.example.org/u.ps1 - HIER_DIRECT/203.0.113.45 text/plain', [1]],
      ['vpn', 'VPN (Cisco ASA)', 'Who connected from outside, with which account, and from which internet address?',
        'Dec 09 2026 02:58:14: %ASA-6-113039: Group <AlderVPN> User <jlee> IP <203.0.113.77> AnyConnect parent session started.', [0]],
      ['aws', 'AWS CloudTrail', 'Who signed in to the AWS console, from where, and was MFA used?',
        '{"eventTime": "2026-12-09T04:12:09Z",\n "eventSource": "signin.amazonaws.com",\n "eventName": "ConsoleLogin",\n "userIdentity": {"type": "IAMUser", "userName": "permits-admin"},\n "sourceIPAddress": "198.51.100.23",\n "responseElements": {"ConsoleLogin": "Success"},\n "additionalEventData": {"MobileVersion": "No", "MFAUsed": "No"}}', [3, 4, 6]],
      ['ent', 'Entra ID sign-ins', 'Which cloud sign-ins failed, for which accounts, from which address?',
        'SigninLogs   (three rows, example)\nTimeGenerated         UserPrincipalName              IPAddress     ResultType\n2026-12-09T05:02:11Z  agarcia@alder-county.example   198.51.100.9  50126\n2026-12-09T05:02:13Z  bnguyen@alder-county.example   198.51.100.9  50126\n2026-12-09T05:02:16Z  cpatel@alder-county.example    198.51.100.9  50126', [2, 3, 4]],
    ];
    const LI = Object.fromEntries(LOGS.map((l, i) => [l[0], i]));
    st({
      text: 'Each log answers one kind of question: sign-in records say who got in, process records say what ran, [[dns]] and [[proxy]] logs say where a machine reached out, and cloud audit logs say who signed in to the cloud; pick a log to see one record in its real format[^ms4624][^sysmon][^squid][^ctrail].',
      title: 'Eight logs and the question each answers (records are examples)',
      state: { src: 'sys' },
      controls: [{ k: 'src', type: 'choice', label: 'Log', options: LOGS.map((l) => [l[0], l[1]]) }],
      calc: (s) => ({ i: LI[s.src] }),
      draw: (f, s) => Table([['Log', 'Answers'], ...LOGS.map((l, i) => [{ s: l[1], b: true, set: ['src', l[0]], cls: i === s.i ? 'acc' : '' }, { s: l[2], set: ['src', l[0]], cls: i === s.i ? 'acc' : '' }])], { colW: [122, 286], size: 12 }),
      cap: (s) => `**${LOGS[s.i][1]}**: ${LOGS[s.i][2]}`,
      art: { title: 'One record (example values, real field names)', lang: 'log', body: (s) => LOGS[s.i][3], hl: (s) => LOGS[s.i][4] },
      note: 'Formats: Microsoft event documentation and Sysmon[^ms4624][^sysmon], Defender\'s DeviceProcessEvents table[^dpe], Squid\'s native access.log[^squid], Cisco ASA message 113039 (Cisco\'s guide writes the text as "AnyConnect_parent session started")[^asa], AWS CloudTrail[^ctrail] and Entra\'s SigninLogs table, where ResultType 50126 means an invalid user name or password[^signin][^entracodes].',
    });

    st({
      text: 'Process records name each program\'s parent, and the parent exposes a [[webshell]]: the [[iis]] worker process [[w3wp]] seldom starts a shell, and on servers hit by [[nemesiis]], Huntress saw it start whoami.exe[^huntress].',
      title: 'Programs started by w3wp.exe on AC-WEB02 (example)',
      frames: [
        { cap: 'w3wp.exe runs the county\'s permit application under the identity IIS APPPOOL\\PermitsPool.', hl: [0], ms: 2400 },
        { cap: 'ASP.NET compiles pages at run time, so w3wp.exe can start a compiler such as vbc.exe in normal use; NemesIIS abused that same "runtime VB.NET compilation behavior"[^cisarules].', hl: [1], ms: 3400 },
        { cap: 'A web request makes w3wp.exe start whoami.exe /all directly: a web shell is running commands, and its first question is which account it runs as.', hl: [2], ms: 3200 },
        { cap: 'Next w3wp.exe starts powershell.exe, which looks up cdn.example.org and fetches a script from it.', hl: [3], ms: 3000 },
        { cap: 'A rule can test exactly this pattern: parent w3wp.exe, child a shell or a reconnaissance tool.', hl: [2, 3], ms: 3200 },
      ],
      draw: (f) => {
        const k = (i) => (f === i ? 'acc' : '');
        return V([
          Box([{ s: 'w3wp.exe', mono: true, cls: 'bold' }, { s: 'IIS worker, PermitsPool', size: 11.5, cls: 'dim' }], { w: 220, cls: f === 0 ? 'acc' : 'ink' }),
          H([
            V([Hide(Arrow({ dir: 'down', len: 26 }), f < 1), Hide(Box([{ s: 'vbc.exe', mono: true, size: 12.5 }, { s: 'page build: normal', size: 11.5, cls: 'dim' }], { w: 136, cls: f === 1 ? 'blu' : '' }), f < 1)], { gap: 2 }),
            V([Hide(Arrow({ dir: 'down', len: 26, cls: 'acc' }), f < 2), Hide(Box([{ s: 'whoami.exe', mono: true, size: 12.5 }, { s: 'recon: who am I?', size: 11.5, cls: 'dim' }], { w: 136, cls: f >= 2 ? 'acc' : '' }), f < 2)], { gap: 2 }),
            V([Hide(Arrow({ dir: 'down', len: 26, cls: 'acc' }), f < 3), Hide(Box([{ s: 'powershell.exe', mono: true, size: 12.5 }, { s: 'shell: gets a script', size: 11.5, cls: 'dim' }], { w: 136, cls: f >= 3 ? 'acc' : '' }), f < 3)], { gap: 2 }),
          ], { gap: 10, align: 'top' }),
          Hide(Box('Rule: parent w3wp.exe AND child is a shell or whoami.exe', { w: 428, wrap: 404, cls: k(4) || 'ghost' }), f < 4),
        ], { gap: 4 });
      },
      art: { title: 'The same process tree, from Sysmon event 1 records (example)', lang: 'log', body: '03:36:12  w3wp.exe -ap "PermitsPool"        (IIS worker)\n03:36:59  ├─ vbc.exe /noconfig @"...cmdline"  (page build)\n03:37:05  ├─ whoami.exe /all\n03:38:40  └─ powershell.exe                   (fetches u.ps1)' },
    });

    const QL = [
      ['Did w3wp.exe start a program?', (s) => s.aud || s.sym || s.edr],
      ['What command line did it run?', (s) => (s.aud && s.cmd) || s.sym || s.edr],
      ['Which machine looked up cdn.example.org?', (s) => s.dns || s.sym || s.edr],
      ['Which program made that lookup?', (s) => s.sym || s.edr],
      ['Which URL did the machine fetch?', (s) => s.prx],
    ];
    st({
      text: 'Windows writes no event when a program starts until an administrator turns it on: Audit Process Creation (event 4688) and the setting that adds each command line are both off by default, so a default server\'s logs cannot show what a [[webshell]] ran[^mscmd][^ms4688]. Switch logs on to see which questions become answerable.',
      title: 'Questions about the AC-WEB02 intrusion, answerable or not',
      state: { aud: false, cmd: false, sym: false, edr: false, dns: false, prx: false },
      controls: [
        { k: 'aud', type: 'toggle', label: 'Audit Process Creation (4688)' },
        { k: 'cmd', type: 'toggle', label: 'Include command line in 4688' },
        { k: 'sym', type: 'toggle', label: 'Sysmon installed' },
        { k: 'edr', type: 'toggle', label: 'EDR agent' },
        { k: 'dns', type: 'toggle', label: 'DNS server query log' },
        { k: 'prx', type: 'toggle', label: 'Web proxy log' },
        { type: 'button', label: 'Windows defaults', set: { aud: false, cmd: false, sym: false, edr: false, dns: false, prx: false } },
      ],
      calc: (s) => { const n = QL.filter((x) => x[1](s)).length; return { n }; },
      draw: (f, s) => V(QL.map(([qq, fn]) => { const ok = fn(s); return H([Box(qq, { w: 300, wrap: 280, cls: ok ? 'blu' : 'ghost' }), Fixed(Pill(ok ? 'yes' : 'blind', { cls: ok ? 'blu' : 'acc', size: 12 }), 64)], { gap: 10 }); }), { gap: 7 }),
      cap: '{n} of 5 questions answerable. The command line needs both 4688 settings; a DNS server log names the machine but not the program.',
      art: {
        title: 'The two Windows settings (Microsoft Learn)', lang: 'text',
        body: 'Audit Process Creation (writes event 4688)\nComputer Configuration > Policies > Windows Settings > Security Settings > Advanced Audit Policy Configuration > Audit Policies > Detailed Tracking\nDefault: Not configured\n\nInclude command line in process creation events\nAdministrative Templates\\System\\Audit Process Creation\nDefault: Not Configured (not enabled)',
        hl: (s) => [...(s.aud ? [0, 1, 2] : []), ...(s.cmd ? [4, 5, 6] : [])],
      },
      note: 'Microsoft warns that once command lines are logged, anyone who can read the Security log can read them, and command lines can contain passwords[^mscmd]. Sysmon\'s network-connection event is also off by default[^sysmon]. In Group Policy, Detailed Tracking sits under Advanced Audit Policy Configuration > Audit Policies[^gpaudit]. Defender for Endpoint, this lesson\'s EDR, also records DNS lookups with the program that asked (DeviceEvents, ActionType DnsQueryResponse)[^melone][^mdeevents].',
    });

    const RET = [['Security log, on server', 4], ['DNS server', 7], ['Firewall', 14], ['Web proxy', 30], ['EDR', 30], ['VPN', 90], ['SIEM: sign-ins', 365]];
    st({
      text: 'A log helps only if it still exists when the intrusion is found: in this made-up county, an intrusion found {d} later can be traced in {kept} of 7 logs; [[cdt|CDT]] tells state entities to standardize retention first, since "inconsistent retention is often worse than short retention"[^cdtguide].',
      title: 'Days each log is kept (made-up retention for Alder County)',
      state: { d: 45 },
      controls: [{ k: 'd', type: 'range', min: 1, max: 365, step: 1, label: 'Days from intrusion to discovery', fmt: (v) => v + (v === 1 ? ' day' : ' days') }],
      calc: (s) => ({ kept: RET.filter((r) => r[1] >= s.d).length }),
      draw: (f, s) => Bars(RET.map(([l, v]) => ({ label: l, v, text: v + ' d', cls: v >= s.d ? 'blu' : 'off' })), { width: 170, max: 365 }),
      cap: 'Blue logs still hold the day of the intrusion; faded ones have already deleted it.',
      art: {
        title: 'Which logs still cover the intrusion?', lang: 'py',
        body: (s) => `kept_days = {  # made-up retention, in days\n${RET.map(([l, v]) => `    "${l}": ${v},`).join('\n')}\n}\nfound_after = ${s.d}  # days from intrusion to discovery\nleft = [log for log, days in kept_days.items() if days >= found_after]\nprint(len(left), left)\n# ${RET.filter((r) => r[1] >= s.d).length} [${RET.filter((r) => r[1] >= s.d).map((r) => `'${r[0]}'`).join(', ')}]`,
        hl: [9, 12],
      },
      note: 'The same guide tells entities to audit SaaS logging, "many entities pay for audit logs they never turned on", and to protect the logs, because "an attacker who can disable or alter logs can evade behavioral detection"[^cdtguide].',
    });
    q({
      q: 'Alder County\'s web servers send event 4688 to the SIEM, and a new rule needs the command line of each process w3wp.exe starts. Every 4688 record arrives with an empty command-line field. What is the likely cause?',
      choices: ['The web shell erased the field', 'The policy "Include command line in process creation events" is not enabled', 'Event 4688 never contains command lines'],
      a: 1,
      why: 'Audit Process Creation produces 4688, but the command line stays empty until the second policy, "Include command line in process creation events", is enabled; it is off by default[^mscmd][^ms4688].',
      hints: ['An intruder who could alter the record would more likely delete it, and every record is empty, not only the suspicious ones.', '', 'The field exists in 4688; it is empty by default.'],
    });

    // ================================================================ 3
    ch('Rules: from a question to a query');
    st({
      text: 'A [[siem]] collects records from every source, parses each into named fields, stores them for search, runs detection rules over new records, and turns each match into an alert that a [[soc]] analyst triages.',
      title: 'From a log line to an alert',
      frames: [
        { cap: 'Collect: an agent on AC-WEB02 forwards the Sysmon event to the SIEM.', hl: [], ms: 2400 },
        { cap: 'Parse: the SIEM splits the record into named fields with types and a timestamp.', hl: [0, 1, 2, 3, 4, 5, 6], ms: 2800 },
        { cap: 'Store: the record lands in a table, kept as long as the retention setting allows.', hl: [0], ms: 2400 },
        { cap: 'Detect: a rule compares fields, here ParentImage and Image, on every new record.', hl: [3, 4], ms: 2800 },
        { cap: 'Alert: a match becomes an alert with the rule\'s name and severity.', hl: [3, 4], ms: 2400 },
        { cap: 'Triage: an analyst, or an AI agent with a human check, decides whether the alert is real.', hl: [], ms: 2800 },
      ],
      draw: (f) => Stages(['Collect', 'Parse', 'Store', 'Detect', 'Alert', 'Triage'], { on: f, done: true, bw: 112, perRow: 3 }),
      art: { title: 'The Sysmon event after parsing (example)', lang: 'json', body: String.raw`{"TimeGenerated": "2026-12-09T03:37:05.118Z",
 "Computer": "AC-WEB02.alder-county.example",
 "EventID": 1,
 "ParentImage": "C:\\Windows\\System32\\inetsrv\\w3wp.exe",
 "Image": "C:\\Windows\\System32\\whoami.exe",
 "CommandLine": "whoami /all",
 "User": "IIS APPPOOL\\PermitsPool"}` },
    });

    const TL6 = [
      { t: '03:36:58', s: 'Web log: POST /permits/upload.aspx', sub: 'IIS on AC-WEB02, from 198.51.100.4' },
      { t: '03:37:05', s: 'Sysmon 1: w3wp.exe starts whoami.exe', sub: 'AC-WEB02' },
      { t: '03:38:40', s: 'Sysmon 22: powershell.exe looks up cdn.example.org', sub: 'AC-WEB02; answer 203.0.113.45' },
      { t: '03:38:41', s: 'Proxy: GET http://cdn.example.org/u.ps1', sub: 'client 10.20.4.15 (AC-WEB02), 48,213 bytes' },
      { t: '03:41:12', s: '4624: svc_backup logs on to AC-FS01', sub: 'logon type 3, from AC-WEB02' },
      { t: '03:44:30', s: '4720: new local account on AC-WEB02', sub: 'account "permitsvc2"' },
    ];
    st({
      text: 'One intrusion leaves a line or two in each of several logs; lined up by time, host, address and account, they tell one story that no single log tells (made-up example on Alder County\'s permit server, December 9, 2026, UTC).',
      title: 'Six records from five logs, joined (example)',
      frames: [
        { cap: 'The web log shows a request to the permit application from an outside address.', hl: [0], ms: 2600 },
        { cap: 'Seven seconds later Sysmon shows the IIS worker starting whoami.exe on the same host.', hl: [1], ms: 2800 },
        { cap: 'PowerShell on the same host looks up a domain; DNS answers 203.0.113.45.', hl: [2], ms: 2800 },
        { cap: 'The proxy log shows AC-WEB02\'s address fetching a script from that same 203.0.113.45.', hl: [3], ms: 2800 },
        { cap: 'A service account logs on to the file server from AC-WEB02: the intruder is moving.', hl: [4], ms: 2800 },
        { cap: 'A new local account on AC-WEB02 gives the intruder a way back in after a patch.', hl: [5], ms: 3000 },
      ],
      draw: (f) => Timeline(TL6, { upto: f, on: f, width: 400 }),
      art: { title: 'The same records after the SIEM normalized them (example)', lang: 'log', body: '03:36:58  IIS     AC-WEB02    POST /permits/upload.aspx from 198.51.100.4\n03:37:05  Sysmon  AC-WEB02    w3wp.exe starts whoami.exe /all\n03:38:40  Sysmon  AC-WEB02    powershell.exe: cdn.example.org -> 203.0.113.45\n03:38:41  Proxy   10.20.4.15  GET http://cdn.example.org/u.ps1 48213 bytes\n03:41:12  4624    AC-FS01     svc_backup, type 3, from AC-WEB02\n03:44:30  4720    AC-WEB02    account "permitsvc2" created' },
    });

    const RULE = String.raw`title: Shell or Recon Tool Started by the IIS Worker Process
id: 3f6f7c1e-9b2a-4c55-8d1e-2a6c0b7d4e91
status: experimental
description: Detects w3wp.exe, the IIS worker process, starting a shell or whoami.exe. A web shell planted through a flaw such as NemesIIS runs commands this way.
references:
    - https://attack.mitre.org/techniques/T1505/003/
author: Cyberbook (example)
date: 2026-12-17
tags:
    - attack.persistence
    - attack.t1505.003
logsource:
    category: process_creation
    product: windows
detection:
    selection_parent:
        ParentImage|endswith: '\w3wp.exe'
    selection_child:
        Image|endswith:
            - '\cmd.exe'
            - '\powershell.exe'
            - '\pwsh.exe'
            - '\whoami.exe'
    condition: selection_parent and selection_child
falsepositives:
    - Web applications that run shell commands by design
level: high`;
    st({
      text: 'A [[sigma]] rule states a detection once, in YAML, without tying it to one SIEM; this example fires when the [[iis]] worker process [[w3wp]] starts a shell or whoami.exe, as a [[webshell]] does ([[attack|ATT&CK]] T1505.003)[^sigmaspec][^t1505].',
      title: 'The rule\'s parts',
      frames: [
        { cap: 'The header: a title, a unique id, and ATT&CK tags for the tactic (persistence) and the technique (T1505.003, Web Shell).', hl: [0, 1, 8, 9, 10], ms: 3000 },
        { cap: 'logsource says which records to read: Windows process creation, which Sigma maps to Sysmon event 1 by default[^sigmatax].', hl: [11, 12, 13], ms: 3000 },
        { cap: 'selection_parent matches when the parent\'s path ends with \\w3wp.exe; Sigma compares values without regard to case[^sigmaspec].', hl: [15, 16], ms: 3000 },
        { cap: 'selection_child lists four programs; a list of values means any one of them matches.', hl: [17, 18, 19, 20, 21, 22], ms: 3000 },
        { cap: 'condition joins the two selections with "and": both must match in the same record.', hl: [23], ms: 2600 },
        { cap: 'falsepositives and level tell the analyst what else can fire the rule and how urgent a match is.', hl: [24, 25, 26], ms: 3000 },
      ],
      draw: (f) => V([
        Box(['logsource', 'Windows process creation'], { w: 300, cls: f === 1 ? 'acc' : '' }),
        Arrow({ dir: 'down', len: 22 }),
        H([
          Box([{ s: 'selection_parent', cls: 'bold' }, 'ParentImage ends with', { s: '\\w3wp.exe', mono: true }], { w: 170, cls: f === 2 ? 'acc' : '' }),
          Fixed(Pill('and', { cls: f === 4 ? 'acc' : 'ink' }), 44),
          Box([{ s: 'selection_child', cls: 'bold' }, 'Image ends with', { s: '\\cmd.exe \\powershell.exe', mono: true, size: 11.5 }, { s: '\\pwsh.exe \\whoami.exe', mono: true, size: 11.5 }], { w: 196, cls: f === 3 ? 'acc' : '' }),
        ], { gap: 4 }),
        Arrow({ dir: 'down', len: 22 }),
        Box([{ s: 'alert, level high', cls: 'bold' }, 'tags: attack.persistence, attack.t1505.003'], { w: 300, cls: f === 5 || f === 0 ? 'acc' : 'ink' }),
      ], { gap: 4 }),
      art: { title: 'w3wp.yml (sigma check: no errors)', lang: 'sigma', body: RULE },
      note: 'SigmaHQ\'s public rule set has a broader rule of the same kind, which also covers other web server processes and reconnaissance commands[^sigmahq].',
    });

    const KQ = {
      xdr: ['microsoft_xdr', 'Defender XDR', 'DeviceProcessEvents', 'InitiatingProcessFolderPath', 'FolderPath', String.raw`DeviceProcessEvents
| where InitiatingProcessFolderPath endswith "\\w3wp.exe" and (FolderPath endswith "\\cmd.exe" or FolderPath endswith "\\powershell.exe" or FolderPath endswith "\\pwsh.exe" or FolderPath endswith "\\whoami.exe")`],
      sec: ['azure_monitor', 'Sentinel, SecurityEvent', 'SecurityEvent', 'ParentProcessName', 'NewProcessName', String.raw`SecurityEvent
| where ParentProcessName endswith "\\w3wp.exe" and (NewProcessName endswith "\\cmd.exe" or NewProcessName endswith "\\powershell.exe" or NewProcessName endswith "\\pwsh.exe" or NewProcessName endswith "\\whoami.exe")`],
      asim: ['sentinel_asim', 'Sentinel, ASIM', 'imProcessCreate', 'ParentProcessName or ActingProcessName', 'TargetProcessName', String.raw`imProcessCreate
| where (ParentProcessName endswith "\\w3wp.exe" or ActingProcessName endswith "\\w3wp.exe") and (TargetProcessName endswith "\\cmd.exe" or TargetProcessName endswith "\\powershell.exe" or TargetProcessName endswith "\\pwsh.exe" or TargetProcessName endswith "\\whoami.exe")`],
    };
    st({
      text: 'The [[pysigma]] compiler turns the same rule into [[kql]] for Microsoft\'s tools and renames the fields to match each table: ParentImage becomes InitiatingProcessFolderPath in Defender and ParentProcessName in Sentinel\'s SecurityEvent table[^pysigmak].',
      title: 'One Sigma rule, three compiled queries',
      state: { p: 'xdr' },
      controls: [{ k: 'p', type: 'choice', label: 'Target', options: Object.entries(KQ).map(([k, v]) => [k, v[1]]) }],
      draw: (f, s) => Table([
        ['Sigma', 'Becomes'],
        ['(log source)', { s: KQ[s.p][2], mono: true, cls: 'blu' }],
        [{ s: 'ParentImage', mono: true }, { s: KQ[s.p][3], mono: true, cls: 'blu' }],
        [{ s: 'Image', mono: true }, { s: KQ[s.p][4], mono: true, cls: 'blu' }],
        ['|endswith', { s: 'endswith (ignores case)', mono: true }],
      ], { colW: [120, 290], size: 12 }),
      art: { title: 'Compiled with pySigma 0.11.23 and the Kusto backend 0.4.5', lang: 'kql', wrap: true, body: (s) => `// sigma convert -t kusto -p ${KQ[s.p][0]} w3wp.yml\n${KQ[s.p][5]}`, hl: [2] },
      note: 'KQL\'s endswith ignores case, as Sigma does[^kqlstr]. The SecurityEvent query reads event 4688, so it finds nothing unless Audit Process Creation is on[^secevent][^mscmd].',
    });

    const CH0 = ['cmd', 'powershell', 'pwsh'];
    const SAMP = [
      ['web shell runs whoami', true, W3, String.raw`C:\Windows\System32\whoami.exe`],
      ['ASP.NET compiles a page', false, W3, String.raw`C:\Windows\Microsoft.NET\Framework64\v4.0.30319\vbc.exe`],
      ['admin starts PowerShell', false, String.raw`C:\Windows\explorer.exe`, String.raw`C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe`],
    ];
    const kids = (s) => [...CH0, ...(s.who ? ['whoami'] : []), ...(s.vbc ? ['vbc'] : [])];
    const fires = (s, smp) => smp[2].toLowerCase().endsWith('\\w3wp.exe') && kids(s).some((c) => smp[3].toLowerCase().endsWith('\\' + c + '.exe'));
    st({
      text: 'Test a rule like code before it goes live: replay known-bad and known-good records through it. Take whoami.exe out of the list and the rule misses the web shell; add vbc.exe and it fires every time ASP.NET compiles a VB.NET page.',
      title: 'Three test records and the rule\'s verdict',
      state: { who: true, vbc: false },
      controls: [
        { k: 'who', type: 'toggle', label: 'whoami.exe in the rule' },
        { k: 'vbc', type: 'toggle', label: 'vbc.exe in the rule' },
      ],
      calc: (s) => { const res = SAMP.map((smp) => fires(s, smp) === smp[1]); return { res, nPass: res.filter(Boolean).length }; },
      draw: (f, s) => V(SAMP.map((smp, i) => H([Box([{ s: smp[0], cls: 'bold' }, { s: smp[1] ? 'should alert' : 'should stay quiet', size: 11.5, cls: 'dim' }], { w: 250 }), Fixed(Pill(s.res[i] ? 'PASS' : 'FAIL', { cls: s.res[i] ? 'blu' : 'acc', size: 12.5 }), 70)], { gap: 10 })), { gap: 8 }),
      cap: '{nPass} of 3 tests pass.',
      art: {
        title: 'The rule\'s logic in Python, with three test records (example)', lang: 'py',
        body: (s) => String.raw`# the Sigma rule's logic, tested on sample records
CHILDREN = (` + kids(s).map((c) => `"\\\\${c}.exe"`).join(', ') + String.raw`)

def rule(e):  # Sigma compares values without regard to case
    return (e["ParentImage"].lower().endswith("\\w3wp.exe")
            and e["Image"].lower().endswith(CHILDREN))

W3WP = r"C:\Windows\System32\inetsrv\w3wp.exe"
SAMPLES = [  # (name, should alert, record)
    ("web shell runs whoami", True,
     {"ParentImage": W3WP, "Image": r"C:\Windows\System32\whoami.exe"}),
    ("ASP.NET compiles a page", False,
     {"ParentImage": W3WP,
      "Image": r"C:\Windows\Microsoft.NET\Framework64\v4.0.30319\vbc.exe"}),
    ("admin starts PowerShell", False,
     {"ParentImage": r"C:\Windows\explorer.exe",
      "Image": r"C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe"}),
]
for name, expected, record in SAMPLES:
    print("PASS" if rule(record) == expected else "FAIL", name)
` + SAMP.map((smp, i) => `# ${s.res[i] ? 'PASS' : 'FAIL'} ${smp[0]}`).join('\n'),
        hl: [1, 20, 21, 22],
      },
      note: 'During NemesIIS attacks on Exchange servers, Huntress flagged vbc.exe started by the Exchange Web Services application pool, and cautions: "A compiler launch on its own does not confirm that an attacker obtained the key," meaning the server\'s ASP.NET machine key[^huntress]. A compiler belongs in a separate rule with more context.',
    });

    st({
      text: '[[cisa|CISA]]\'s NemesIIS rule is for [[hunting]], not live alerting: it matches keywords anywhere in a record, such as file hashes or "w3wp.exe" together with "whoami.exe", and CISA says to use it "in an infected environment/logs"[^cisarules].',
      title: 'An alerting rule and a hunting rule',
      draw: () => Table([
        ['', 'Alerting rule (w3wp.yml)', 'Hunting rule (CISA)'],
        [{ s: 'Runs', b: true }, 'on every new record', 'once, over stored logs'],
        [{ s: 'Matches', b: true }, 'named fields', 'keywords anywhere in a record'],
        [{ s: 'Goal', b: true }, 'few false alarms', 'find every trace'],
        [{ s: 'Cost', b: true }, 'light', { s: '"May take longer to run"', cls: 'acc' }],
      ], { colW: [80, 160, 170], size: 12 }),
      art: {
        title: 'CISA_SIGMA_261475 for CVE-2026-142748 (excerpt)', lang: 'sigma',
        body: "## Edit rules and queries as needed for your hunt and based on your environment.\n## Ensure your EDR/SIEM instance has enough memory to run these AND/OR condition based queries. May take longer to run than conventional Sigma rule query.\nlogsource:\n    product: cisa\ndetection:\n    keywords:\n        - '9bafd61523102b2ea0501f3a7b56f53a547aecbee3e5d180aaa85c265ae9aef5'\n        # (excerpt: more hashes, file names and tool names cut here)\n    keywords_16:\n        - 'w3wp.exe'\n    keywords_17:\n        - 'whoami.exe'\n    condition: keywords or ... or (keywords_16 and keywords_17) or ...\nfalsepositives:\n    - Use this rule in an infected environment/logs.\nlevel: critical",
        hl: [8, 9, 10, 11, 14],
      },
      note: 'The two "..." in the condition stand for branches cut from this excerpt. CISA\'s rule file[^cisarules] is dated December 10, 2026, and was revised a day later.',
    });
    q({
      q: 'The new rule fires 600 times a day on AC-PERMIT01, where the permit application runs `cmd.exe /c "D:\\PermitApp\\nightly.bat"` by design. Which change keeps the most detection?',
      choices: ['Turn the rule off on AC-PERMIT01', 'Exclude that exact command line', 'Lower the rule\'s level so nobody looks at it'],
      a: 1,
      why: 'An exclusion for one exact command line removes the 600 false alarms and leaves every other shell started by w3wp.exe, on every server, still detected. The remaining blind spot is small: an intruder who edits nightly.bat.',
      hints: ['AC-PERMIT01 is a public web server: turning the rule off there leaves the most exposed host unwatched.', '', 'A rule nobody reads is the same as no rule, and it still costs storage and compute.'],
    });

    // ================================================================ 4
    ch('Tuning and coverage');
    const FILT = [
      { k: 'f1', name: 'filter_permit_job', y: ["        CommandLine: 'cmd.exe /c \"D:\\PermitApp\\nightly.bat\"'"], lab: 'Exact command line of the nightly job', hole: 'an intruder who edits nightly.bat runs unseen.' },
      { k: 'f2', name: 'filter_scripts', y: ["        CommandLine|contains: '\\Scripts\\'"], lab: 'Any command line containing \\Scripts\\', hole: 'anything an intruder runs from any Scripts folder.' },
      { k: 'f3', name: 'filter_cmd', y: ["        Image|endswith: '\\cmd.exe'"], lab: 'Every cmd.exe', hole: 'every command a web shell runs through cmd.exe.' },
      { k: 'f4', name: 'filter_apppool', y: ["        User|contains: 'IIS APPPOOL'"], lab: 'Every process run by an app pool account', hole: 'every web shell, because w3wp.exe and its children run as an app pool account.' },
    ];
    // made-up alert sources: [count a day, removed by these filters]
    const CATS = [[600, ['f1', 'f3', 'f4']], [250, ['f2', 'f3', 'f4']], [140, ['f4']]];
    st({
      text: 'Every [[exclusion]] removes false alarms and opens a blind spot: excluding one job\'s exact command line hides little, while excluding the app pool account removes every alert, including every real [[webshell]] (made-up numbers).',
      title: 'Exclusions on the w3wp.exe rule, Alder County (made-up alert counts)',
      state: { f1: false, f2: false, f3: false, f4: false },
      controls: FILT.map((x) => ({ k: x.k, type: 'toggle', label: x.lab })),
      calc: (s) => ({ left: CATS.filter(([, by]) => !by.some((k) => s[k])).reduce((a, [n]) => a + n, 0), caught: !s.f4 }),
      draw: (f, s) => V([
        H([Stat(grp(s.left), 'false alarms a day', { size: 26, cls: s.left ? 'acc' : 'blu', lw: 130 }), Stat(s.caught ? (s.f3 ? 'partly' : 'yes') : 'no', 'test web shell detected?', { size: 26, cls: s.caught ? 'blu' : 'acc', lw: 150 })], { gap: 30 }),
        ...FILT.map((x) => Box([{ s: x.lab, cls: 'bold' }, { s: 'Blind spot: ' + x.hole, size: 11.5 }], { w: 380, wrap: 356, cls: s[x.k] ? 'acc' : 'ghost', tog: x.k })),
      ], { gap: 8 }),
      cap: (s) => (s.f4 ? 'The app pool exclusion silences the rule completely: no false alarms, and no web shells either.' : s.f3 ? 'Without cmd.exe the rule still sees whoami.exe, but misses every command run through cmd.exe.' : 'Click an exclusion to add it to the rule.'),
      art: {
        title: 'The rule\'s detection section with the chosen exclusions', lang: 'sigma',
        body: (s) => {
          const on = FILT.filter((x) => s[x.k]);
          return ['detection:', '    selection_parent:', "        ParentImage|endswith: '\\w3wp.exe'", '    selection_child:', '        Image|endswith:', "            - '\\cmd.exe'", "            - '\\powershell.exe'", "            - '\\pwsh.exe'", "            - '\\whoami.exe'",
            ...on.flatMap((x) => ['    ' + x.name + ':', ...x.y]), '    condition: selection_parent and selection_child' + (on.length ? ' and not 1 of filter_*' : '')].join('\n');
        },
        hl: (s) => { const on = FILT.filter((x) => s[x.k]).length; return on ? [...Array(on * 2 + 1).keys()].map((i) => 9 + i) : []; },
      },
      note: 'In Sigma, `1 of filter_*` matches any search whose name starts with `filter_`[^sigmaspec]. Since Windows Server 2008 R2, IIS runs each application pool by default as its own identity, such as `IIS AppPool\\DefaultAppPool`, and w3wp.exe\'s children inherit it[^apppool].',
    });

    const NORMAL = [[1, 3900], [2, 640], [3, 150], [4, 60], [5, 30], [6, 18], [7, 12], [8, 8], [9, 6], [10, 5], [12, 4], [15, 3], [18, 2], [24, 1]];
    const SPRAY = [8, 14, 25, 40, 60];
    st({
      text: 'A threshold trades false alarms against misses: alerting when one address fails sign-ins for {k} or more accounts in 10 minutes gives {fpT} on this made-up day and catches {caught} of 5 [[spray|password-spraying]] addresses; slow sprayers that try few accounts per address look like normal users.',
      title: 'Failed sign-ins per address per 10 minutes, one made-up day',
      state: { k: 20 },
      controls: [{ k: 'k', type: 'range', min: 2, max: 40, step: 1, label: 'Alert at this many accounts or more', fmt: (v) => String(v) }],
      calc: (s) => { const fpN = NORMAL.filter(([a]) => a >= s.k).reduce((t, [, n]) => t + n, 0); return { fpN, fpT: fpN === 1 ? '1 false alarm' : grp(fpN) + ' false alarms', caught: SPRAY.filter((a) => a >= s.k).length }; },
      draw: (f, s) => {
        const W = 400, Hh = 200, L = 12, R = 12, Tp = 34, Bm = 42, X = (a) => L + ((a - 0.5) / 62) * (W - L - R), base = Hh - Bm, Hb = (n) => (Math.log10(n + 1) / Math.log10(4000)) * 100;
        return Raw(W, Hh, (x, y) => {
          let o = `<rect x="${x + X(s.k - 0.5)}" y="${y + Tp - 8}" width="${X(62) - X(s.k - 0.5)}" height="${base - Tp + 8}" class="zone acc" style="opacity:.35"/>`;
          NORMAL.forEach(([a, n]) => { o += `<rect x="${x + X(a) - 3}" y="${y + base - Hb(n)}" width="6" height="${Hb(n)}" class="bar ${a >= s.k ? 'acc' : ''}"/>`; });
          SPRAY.forEach((a) => { o += `<circle cx="${x + X(a)}" cy="${y + base - 12}" r="6" class="dot ${a >= s.k ? 'acc' : ''}" style="${a >= s.k ? '' : 'fill:none;stroke:var(--acc);stroke-width:2'}"/>`; });
          o += `<path d="M${x + L} ${y + base} H${x + W - R}" class="ln"/>`;
          [1, 10, 20, 30, 40, 50, 60].forEach((a) => { o += `<text x="${x + X(a)}" y="${y + base + 15}" text-anchor="middle" font-size="11" class="mono dim">${a}</text>`; });
          o += `<text x="${x + W / 2}" y="${y + Hh - 6}" text-anchor="middle" font-size="12" class="bold">Accounts tried from one address in 10 minutes</text>`;
          o += `<path d="M${x + X(s.k - 0.5)} ${y + Tp - 8} V${y + base}" class="ln acc" style="stroke-width:2.5"/>`;
          o += `<text x="${x + X(s.k - 0.5) + 6}" y="${y + Tp + 6}" font-size="12" class="bold accT halo">alert at ≥ ${s.k}</text>`;
          o += `<rect x="${x}" y="${y + 2}" width="12" height="12" class="bar"/><text x="${x + 17}" y="${y + 12}" font-size="11.5">normal addresses (log height)</text>`;
          o += `<circle cx="${x + 236}" cy="${y + 8}" r="6" class="dot acc"/><text x="${x + 247}" y="${y + 12}" font-size="11.5">spraying addresses</text>`;
          return o;
        });
      },
      cap: 'Bars: address-and-10-minute windows from normal users, many behind shared school and office addresses. Dots: the five sprayers.',
      art: {
        title: 'The rule in KQL (Entra ID sign-in logs)', lang: 'kql',
        body: (s) => `SigninLogs\n| where TimeGenerated > ago(1d)\n| where ResultType == "50126"   // invalid user name or password\n| summarize Accounts = dcount(UserPrincipalName), Attempts = count()\n    by IPAddress, bin(TimeGenerated, 10m)\n| where Accounts >= ${s.k}`,
        hl: [5],
      },
      note: 'ResultType is a text field in SigninLogs, so the code is compared as the string "50126"[^signin][^entracodes].',
    });

    const TAC = [['TA0043', 'Reconnaissance'], ['TA0042', 'Resource Development'], ['TA0001', 'Initial Access'], ['TA0002', 'Execution'], ['TA0003', 'Persistence'], ['TA0004', 'Privilege Escalation'], ['TA0005', 'Stealth'], ['TA0112', 'Defense Impairment'], ['TA0006', 'Credential Access'], ['TA0007', 'Discovery'], ['TA0008', 'Lateral Movement'], ['TA0009', 'Collection'], ['TA0011', 'Command and Control'], ['TA0010', 'Exfiltration'], ['TA0040', 'Impact']];
    const RS = [
      ['Exploit pattern in a web request', 'Initial Access', 'web'],
      ['VPN sign-in from a new country', 'Initial Access', 'vpn'],
      ['Encoded PowerShell command', 'Execution', 'endpoint'],
      ['w3wp.exe starts a shell', 'Persistence', 'endpoint'],
      ['New local account (4720)', 'Persistence', 'security'],
      ['Added to local Administrators (4732)', 'Privilege Escalation', 'security'],
      ['Password spray (Entra 50126)', 'Credential Access', 'signin'],
      ['LSASS memory read', 'Credential Access', 'endpoint'],
      ['whoami or net user from a server process', 'Discovery', 'endpoint'],
      ['Remote Desktop between servers (4624 type 10)', 'Lateral Movement', 'security'],
      ['7-Zip archive on a file server', 'Collection', 'endpoint'],
      ['PowerShell downloads a file', 'Command and Control', 'endpoint'],
      ['Large upload to a file-sharing site', 'Exfiltration', 'proxy'],
      ['Mass file renames', 'Impact', 'endpoint'],
    ];
    st({
      text: 'Tagging every rule with its [[attack|ATT&CK]] tactic shows where analysts are blind: this made-up rule set covers {cov} of the 15 Enterprise tactics[^attacktac], and without endpoint process and file records it covers {covOff}.',
      title: 'Rules per ATT&CK tactic (made-up rule set of 14)',
      state: { ep: true },
      controls: [{ k: 'ep', type: 'toggle', label: 'Endpoint records (Sysmon or EDR)' }],
      calc: (s) => {
        const cnt = (on) => TAC.filter(([, t]) => RS.some((r) => r[1] === t && (on || r[2] !== 'endpoint'))).length;
        return { cov: cnt(true), covOff: cnt(false), now: cnt(s.ep) };
      },
      draw: (f, s) => Raw(400, TAC.length * 22, (x, y) => {
        let o = '';
        TAC.forEach(([id, t], i) => {
          const rs = RS.filter((r) => r[1] === t), live = rs.filter((r) => s.ep || r[2] !== 'endpoint').length, cy = y + i * 22;
          o += `<text x="${x}" y="${cy + 15}" font-size="11" class="mono dim">${id}</text><text x="${x + 60}" y="${cy + 15}" font-size="12.5" class="${live ? '' : 'accT bold'}">${esc(t)}</text>`;
          rs.forEach((r, j) => { const on = s.ep || r[2] !== 'endpoint'; o += `<circle cx="${x + 232 + j * 20}" cy="${cy + 11}" r="7" class="dot ${on ? (r[2] === 'endpoint' ? 'acc' : 'blu') : ''}" style="${on ? '' : 'fill:none;stroke:var(--ink3);stroke-dasharray:3 2'}"/>`; });
          if (!live) o += `<text x="${x + 232 + rs.length * 20}" y="${cy + 15}" font-size="11.5" class="accT">no rule</text>`;
        });
        return o;
      }),
      cap: 'Red dots: rules that need endpoint records. Blue dots: rules that read sign-in, web, VPN, proxy or Security logs. Now covered: **{now}** of 15.',
      art: {
        title: 'Counting coverage from the rules\' tags', lang: 'py',
        body: (s) => `RULES = [  # (rule, ATT&CK tactic, records it needs), made-up\n${RS.map((r) => `    ("${r[0]}", "${r[1]}", "${r[2]}"),`).join('\n')}\n]\nTACTICS = [${TAC.map(([, t]) => `"${t}"`).join(', ')}]\nendpoint_records = ${s.ep ? 'True' : 'False'}\nusable = [r for r in RULES if endpoint_records or r[2] != "endpoint"]\ncovered = {tactic for _, tactic, _ in usable}\nprint(len(covered), "of", len(TACTICS), "tactics have a rule")\n# ${s.now} of 15 tactics have a rule`,
        hl: [17, 21],
      },
      note: 'ATT&CK v20.1 lists 15 Enterprise tactics[^attacktac]. Version 19 split Defense Evasion into Stealth (TA0005) and Defense Impairment (TA0112)[^attackupd]. A tactic with a rule is not covered well: one rule may catch one technique out of dozens.',
    });
    q({
      q: 'In the password-spray example, raising the threshold from 10 to 20 accounts per address cuts false alarms from 15 to 1 a day. What does the change cost?',
      choices: ['Nothing; the sprayers all try more than 20 accounts', 'The sprayer that tried 14 accounts from one address is no longer caught', 'Analysts now see more alerts'],
      a: 1,
      why: 'Every threshold has a price on the other side: at 10 the rule catches 4 of the 5 sprayers, at 20 only 3. The slowest sprayer (8 accounts) is missed at both thresholds, which is why spraying needs other signals too, such as many failures for one password or sign-ins from new places after failures.',
      hints: ['Two of the five sprayers stay under 20 accounts per address.', '', 'A higher threshold fires less often, not more.'],
    });

    // ================================================================ 5
    ch('Measuring AI triage');
    st({
      text: 'Judge an AI [[triage]] agent by the real alerts it closes: on 30 days of the example rule\'s alerts, 270 real and 30,000 false, an agent that escalates {r} of real alerts and {e} of false ones leaves analysts {seeT} alerts and closes {fnT} real ones (example).',
      title: 'An AI agent triaging 30 days of alerts (example)',
      state: { r: 60, e: 10 },
      controls: [
        { k: 'r', type: 'range', min: 40, max: 100, step: 1, label: 'Real alerts it escalates (recall)', fmt: (v) => v + '%' },
        { k: 'e', type: 'range', min: 1, max: 50, step: 1, label: 'False alerts it escalates', fmt: (v) => v + '%' },
      ],
      calc: (s) => {
        const rr = s.r / 100, ee = s.e / 100, tp = 270 * rr, fn = 270 - tp, fp = 30000 * ee, prec = tp / (tp + fp), f1 = 2 * prec * rr / (prec + rr);
        return { rr, ee, tp, fn, fpN: fp, prec, f1, seeT: pyf(tp + fp, 0, true), fnT: pyf(fn, 0) };
      },
      draw: (f, s) => V([
        H([Stat(s.seeT, 'alerts analysts see', { size: 26, lw: 120 }), Stat(s.fnT, 'real alerts closed by the agent', { size: 26, cls: s.fn >= 0.5 ? 'acc' : 'blu', lw: 120 }), Stat(pyf(s.f1, 3), 'F1 score', { size: 26, lw: 120 })], { gap: 14 }),
        Bars([
          { label: 'Real, escalated', v: s.tp, text: pyf(s.tp, 0), cls: 'blu' },
          { label: 'Real, closed by agent', v: s.fn, text: pyf(s.fn, 0), cls: 'acc' },
        ], { width: 160, max: 270, title: 'The 270 real alerts' }),
      ], { gap: 14 }),
      cap: 'An agent that sends analysts few alerts looks efficient; the red bar is what it costs.',
      art: {
        title: 'Precision, recall and F1 for the agent', lang: 'py',
        body: (s) => [
          'real, false = 270, 30_000'.padEnd(31) + '# alerts in 30 days (example)',
          `recall = ${s.rr}`.padEnd(31) + '# share of real alerts it escalates',
          `escalate_false = ${s.ee}`.padEnd(31) + '# share of false alerts it escalates',
          '',
          'tp = real * recall'.padEnd(31) + '# real alerts sent to analysts',
          'fn = real - tp'.padEnd(31) + '# real alerts the agent closed',
          'fp = false * escalate_false'.padEnd(31) + '# false alerts sent to analysts',
          'precision = tp / (tp + fp)',
          'f1 = 2 * precision * recall / (precision + recall)',
          'print(f"analysts see {tp + fp:,.0f}; agent closes {fn:.0f} real alerts")',
          'print(f"precision {precision:.3f}  recall {recall:.2f}  F1 {f1:.3f}")',
          `# analysts see ${pyf(s.tp + s.fpN, 0, true)}; agent closes ${pyf(s.fn, 0)} real alerts`,
          `# precision ${pyf(s.prec, 3)}  recall ${pyf(s.rr, 2)}  F1 ${pyf(s.f1, 3)}`,
        ].join('\n'),
        hl: [1, 2, 11, 12],
      },
      note: 'The [[f1]] rises as the agent closes more false alerts, but it hides how many real attacks were closed. Report both numbers.',
    });

    st({
      text: 'One study, the [[alertbench]] preprint of October 2026, replayed four days of logs containing a multi-stage attack through a live [[siem]]: each of five common designs for [[llm]] triage agents missed at least 40.4% of attack-related alerts, and a design by the same authors missed 3.1%[^alertbench].',
      title: 'Alert-Bench results as reported by its authors (1,247 alerts)',
      frames: [
        { cap: 'Every one of five approaches, from single-pass tool use to explicit verification, missed at least 40.4% of attack-related alerts[^alertbench].', hl: [0], ms: 3400 },
        { cap: 'According to the paper[^alertbench], their F1 scores ranged from 0.371 to 0.744, and the authors\' own design, AIDA, scored 0.958.', hl: [2], ms: 3400 },
        { cap: 'AIDA demands stronger evidence before it dismisses an alert, and it sent 18.4% of all alerts to analysts[^alertbench].', hl: [2], ms: 3400 },
      ],
      draw: (f) => V([
        Bars([{ label: 'Each of 5 common designs', v: 40.4, text: '≥ 40.4%', cls: 'acc' }, { label: 'AIDA (the authors\')', v: 3.1, text: '3.1%', cls: 'blu' }], { width: 150, max: 50, title: 'Attack-related alerts missed (false-negative rate)' }),
        Hide(Bars([{ label: '5 common designs', v: 0.744, text: '0.371 to 0.744', cls: 'acc' }, { label: 'AIDA (the authors\')', v: 0.958, text: '0.958', cls: 'blu' }], { width: 150, max: 1, title: 'F1 score' }), f < 1),
        Hide(Bars([{ label: 'AIDA (the authors\')', v: 18.4, text: '18.4%', cls: 'blu' }], { width: 150, max: 50, title: 'Share of all alerts sent to analysts' }), f < 2),
      ], { gap: 16, align: 'left' }),
      art: {
        title: 'From the paper\'s abstract', lang: 'text',
        body: '"Across 1,247 alerts from a four-day multi-stage attack scenario, every approach missed at least 40.4% of attack-related alerts."\n"Trace analysis shows that attack alerts are more likely to be dismissed when searches return no records, same-context review has negative net correction, and dismissal receives no consistently stronger investigation than escalation."\n"On the same alerts, AIDA achieves an F1 score of 0.958, compared with 0.371–0.744 for the studied approaches, and reduces the false-negative rate from 40.4% to 3.1% while escalating 18.4% of alerts to analysts."',
      },
      note: 'These are one team\'s measurements on one simulated scenario, including a design the same team built. Treat them as a claim to test on your own alerts, not as a property of every AI triage product.',
    });

    st({
      text: 'An AI agent should not close alerts on its own: in [[alertbench]], attack alerts were dismissed more often when searches returned no records, and a search of a log that was never collected also returns no records[^alertbench].',
      title: 'One alert, two ways to handle the agent\'s verdict (example)',
      state: { logs: false, auto: false },
      controls: [
        { k: 'logs', type: 'toggle', label: 'Process records collected on AC-WEB02' },
        { k: 'auto', type: 'toggle', label: 'Agent may close alerts by itself' },
      ],
      calc: (s) => ({ out: s.logs ? 'Escalated: an analyst investigates' : s.auto ? 'Closed by the agent: the attack goes unseen' : 'Analyst reviews the proposed closure' }),
      draw: (f, s) => V([
        Box('Alert from the web log: exploit pattern in a request to AC-WEB02', { w: 340, wrap: 316, cls: 'ink' }),
        Arrow({ dir: 'down', len: 22 }),
        Box('Agent searches for programs w3wp.exe started next', { w: 340, wrap: 316 }),
        Arrow({ dir: 'down', len: 22 }),
        Box(s.logs ? 'Result: 3 records (vbc.exe, whoami.exe, powershell.exe)' : 'Result: 0 records, because nobody collects process records there', { w: 340, wrap: 316, cls: s.logs ? 'acc' : 'ghost' }),
        Arrow({ dir: 'down', len: 22 }),
        Box(s.logs ? 'Agent proposes: escalate, likely attack' : 'Agent proposes: close, "no follow-on activity"', { w: 340, wrap: 316, cls: s.logs ? 'acc' : '' }),
        Arrow({ dir: 'down', len: 22 }),
        Box(s.out, { w: 340, wrap: 316, cls: s.logs ? 'blu' : s.auto ? 'acc' : 'blu' }),
      ], { gap: 2 }),
      cap: (s) => (!s.logs && s.auto ? 'With missing logs and the power to close, the agent closes a real intrusion.' : !s.logs ? 'The agent may propose closing, but a person decides, and can ask why the search came back empty.' : 'With the records collected, the evidence is visible and the agent escalates.'),
      art: {
        title: 'The agent\'s trace (example)', lang: 'log',
        body: (s) => `alert   4821  "Exploit pattern in web request" on AC-WEB02, 03:36:58\nquery   DeviceProcessEvents | where DeviceName startswith "ac-web02" and InitiatingProcessFileName =~ "w3wp.exe"\nresult  ${s.logs ? '3 rows: vbc.exe, whoami.exe, powershell.exe' : '0 rows'}\nagent   ${s.logs ? 'ESCALATE: recon and a download after the request' : 'CLOSE: no follow-on activity found'}\npolicy  ${s.auto ? 'agent may close alerts' : 'closing needs an analyst\'s approval'}\noutcome ${s.out}`,
        hl: (s) => (s.logs ? [2, 3] : s.auto ? [2, 3, 5] : [2, 4, 5]),
      },
      note: '[[cdt|CDT]]\'s guide asks for "human oversight on high-impact actions" and says: "AI for defense is not AI instead of defense."[^cdtguide]',
    });
    q({
      q: 'A vendor says its AI triage agent "closes 90% of alerts automatically with 99% accuracy." Which measurement do you ask for first?',
      choices: ['Alerts handled per hour', 'Recall: the share of real attacks it escalated, measured on your own alerts', 'Its score on a public benchmark'],
      a: 1,
      why: 'When nearly all alerts are false, an agent can close almost everything and still be "99% accurate" while closing real attacks. Recall on your own alerts, with known attacks among them, shows what it misses.',
      hints: ['Speed matters only after you know what it misses.', '', 'A benchmark is not your network, your logs or your base rate.'],
    });

    // ================================================================ 6
    ch('Reading the records', { detail: true });
    const LT = [[0, 'System', 'Used only by the System account, for example at system startup.'], [2, 'Interactive', 'A user logged on to this computer.'], [3, 'Network', 'A user or computer logged on to this computer from the network.'], [4, 'Batch', 'Used by batch servers, where processes run on behalf of a user without their direct intervention.'], [5, 'Service', 'The Service Control Manager started a service.'], [7, 'Unlock', 'This workstation was unlocked.'], [8, 'NetworkCleartext', 'A network logon where the password reached the authentication package in unhashed form.'], [9, 'NewCredentials', 'A caller cloned its token and set new credentials for outbound connections.'], [10, 'RemoteInteractive', 'A user logged on remotely using Terminal Services or Remote Desktop.'], [11, 'CachedInteractive', 'A logon with credentials stored on the computer; no domain controller was contacted.'], [12, 'CachedRemoteInteractive', 'Same as RemoteInteractive; used for internal auditing.'], [13, 'CachedUnlock', 'Workstation logon.']];
    st({
      text: 'Event 4624 records each successful logon on the machine logged on to, and LogonType says how: 2 at the keyboard, 3 over the network, 10 by Remote Desktop; Microsoft suggests watching for mismatches, such as a domain administrator logging on as type 4 (batch) or 5 (service)[^ms4624].',
      title: 'Logon types in event 4624 (Microsoft\'s table)',
      state: { lt: 2 },
      controls: [{ k: 'lt', type: 'range', min: 0, max: LT.length - 1, step: 1, label: 'Logon type', fmt: (v) => String(LT[v][0]) }],
      draw: (f, s) => V([
        Table([['Type', 'Name'], ...LT.map((r, i) => [{ s: String(r[0]), mono: true, set: ['lt', i], cls: i === s.lt ? 'acc' : '' }, { s: r[1], set: ['lt', i], cls: i === s.lt ? 'acc' : '' }])], { colW: [60, 200], size: 12 }),
        Box(LT[s.lt][2], { w: 300, wrap: 276, size: 12.5, cls: 'acc' }),
      ], { gap: 10 }),
      art: {
        title: 'Event 4624, EventData (example values)', lang: 'log',
        body: (s) => `<Data Name="TargetUserName">svc_backup</Data>\n<Data Name="TargetDomainName">ALDER</Data>\n<Data Name="LogonType">${LT[s.lt][0]}</Data>\n<Data Name="AuthenticationPackageName">NTLM</Data>\n<Data Name="WorkstationName">AC-WEB02</Data>\n<Data Name="IpAddress">10.20.4.15</Data>`,
        hl: [2],
      },
    });

    st({
      text: 'Failed logons carry a reason code: Windows event 4625 with SubStatus 0xC0000064 means the user name does not exist and 0xC000006A means a wrong password; in [[entra]] sign-in logs, ResultType 50126 means an invalid user name or password[^ms4625][^entracodes].',
      title: 'Reason codes for failed sign-ins',
      frames: [
        { cap: 'Many 0xC0000064 failures in a row from one source can mean someone is guessing user names; Microsoft calls it a possible sign of user enumeration[^ms4625].', hl: [], ms: 3400 },
        { cap: 'Many 0xC000006A failures for one account mean repeated wrong passwords for a real account[^ms4625].', hl: [3], ms: 3000 },
        { cap: '50126 across many accounts from one address in minutes is the pattern of [[spray|password spraying]].', hl: [7, 8, 9], ms: 3200 },
        { cap: '50053 means the account is locked after too many failures, or the sign-in came from an address with malicious activity[^entracodes].', hl: [], ms: 3200 },
      ],
      draw: (f) => Table([
        ['Log', 'Code', 'Meaning'],
        ['Windows 4625', { s: 'SubStatus 0xC0000064', mono: true }, 'user name does not exist'],
        ['Windows 4625', { s: 'SubStatus 0xC000006A', mono: true }, 'wrong password'],
        ['Entra sign-in', { s: 'ResultType 50126', mono: true }, 'invalid user name or password'],
        ['Entra sign-in', { s: 'ResultType 50053', mono: true }, 'account locked, or blocked address'],
      ], { colW: [100, 160, 150], size: 12, hi: { [f + 1]: 'acc' } }),
      art: {
        title: 'A 4625 record and three Entra sign-in rows (examples)', lang: 'log',
        body: '<EventID>4625</EventID>\n<Data Name="TargetUserName">jlee</Data>\n<Data Name="Status">0xc000006d</Data>\n<Data Name="SubStatus">0xc000006a</Data>\n<Data Name="LogonType">3</Data>\n<Data Name="IpAddress">10.20.9.31</Data>\nTimeGenerated         UserPrincipalName              IPAddress     ResultType\n2026-12-09T05:02:11Z  agarcia@alder-county.example   198.51.100.9  50126\n2026-12-09T05:02:13Z  bnguyen@alder-county.example   198.51.100.9  50126\n2026-12-09T05:02:16Z  cpatel@alder-county.example    198.51.100.9  50126',
      },
      note: 'Status 0xC000006D, which sits above the SubStatus, is the general code for a bad user name or bad authentication information[^ms4625].',
    });

    const CT = '{\n  "eventVersion": "1.08",\n  "userIdentity": {\n    "type": "IAMUser",\n    "principalId": "EXAMPLE6E4XEGITWATV6R",\n    "arn": "arn:aws:iam::999999999999:user/permits-admin",\n    "accountId": "999999999999",\n    "userName": "permits-admin"\n  },\n  "eventTime": "2026-12-09T04:12:09Z",\n  "eventSource": "signin.amazonaws.com",\n  "eventName": "ConsoleLogin",\n  "awsRegion": "us-west-1",\n  "sourceIPAddress": "198.51.100.23",\n  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0",\n  "requestParameters": null,\n  "responseElements": {\n    "ConsoleLogin": "Success"\n  },\n  "additionalEventData": {\n    "MobileVersion": "No",\n    "MFAUsed": "No"\n  },\n  "eventType": "AwsConsoleSignIn",\n  "recipientAccountId": "999999999999"\n}';
    const CTF = [['Who', 'IAMUser permits-admin'], ['What', 'ConsoleLogin, 2026-12-09 04:12:09 UTC'], ['From where', '198.51.100.23, Firefox on Windows'], ['Result', 'Success'], ['MFA used', 'No']];
    st({
      text: 'An AWS [[cloudtrail]] ConsoleLogin record answers who signed in (userIdentity), from where (sourceIPAddress), whether it worked (responseElements) and whether [[mfa|MFA]] was used (additionalEventData)[^ctrail].',
      title: 'ConsoleLogin, read field by field (example account)',
      frames: [
        { cap: 'userIdentity: an IAM user named permits-admin in account 999999999999.', hl: [3, 7], ms: 2800 },
        { cap: 'eventName ConsoleLogin from signin.amazonaws.com, with the time in UTC.', hl: [9, 10, 11], ms: 2800 },
        { cap: 'sourceIPAddress and userAgent: where the browser was.', hl: [13, 14], ms: 2800 },
        { cap: 'responseElements: "Success". A failed sign-in says "Failure" and adds errorMessage "Failed authentication"[^ctrail].', hl: [17], ms: 3200 },
        { cap: 'MFAUsed "No": a password alone opened the console. Where every console user must use MFA, this field alone justifies an alert.', hl: [21], ms: 3400 },
      ],
      draw: (f) => Doc('ConsoleLogin, as an analyst reads it', CTF.map(([a, b], i) => ({ s: `${a}: ${b}`, cls: i === f ? (i === 4 ? 'acc' : 'blu') : '', b: i === f })), { width: 360, icon: 'cloud' }),
      art: { title: 'CloudTrail record in JSON (example values, AWS field names)', lang: 'json', body: CT },
    });

    const EV = [
      ['Security', '4624', 'An account was successfully logged on', 'ms4624'],
      ['Security', '4625', 'An account failed to log on', 'ms4625'],
      ['Security', '4688', 'A new process has been created (off by default)', 'ms4688'],
      ['Security', '4720', 'A user account was created', 'ms4720'],
      ['Security', '4732', 'A member was added to a security-enabled local group', 'ms4732'],
      ['Security', '4769', 'A Kerberos service ticket was requested', 'ms4769'],
      ['Security', '1102', 'The audit log was cleared', 'ms1102'],
      ['Sysmon', '1', 'Process creation', 'process_creation'],
      ['Sysmon', '3', 'Network connection (off by default)', 'network_connection'],
      ['Sysmon', '11', 'File created', 'file_event'],
      ['Sysmon', '22', 'DNS query', 'dns_query'],
    ];
    st({
      text: 'A few Windows event IDs answer most first questions in an investigation; most Security log events depend on an audit policy (logons are audited by default, process creation is not, and 1102 is always written), and [[sysmon]] events need Sysmon installed with a configuration that keeps them[^auditrec][^ms1102][^sysmon].',
      title: 'Event IDs worth knowing by heart',
      state: { e: 6 },
      controls: [{ k: 'e', type: 'range', min: 0, max: EV.length - 1, step: 1, label: 'Event', fmt: (v) => EV[v][0] + ' ' + EV[v][1] }],
      draw: (f, s) => Table([['Log', 'ID', 'Records'], ...EV.map((r, i) => [{ s: r[0], set: ['e', i], cls: i === s.e ? 'acc' : '' }, { s: r[1], mono: true, b: true, set: ['e', i], cls: i === s.e ? 'acc' : '' }, { s: r[2], set: ['e', i], cls: i === s.e ? 'acc' : '' }])], { colW: [72, 50, 280], size: 12 }),
      art: {
        title: 'The matching Sigma log source', lang: 'sigma',
        body: (s) => (EV[s.e][0] === 'Security'
          ? `logsource:\n    product: windows\n    service: security\ndetection:\n    selection:\n        EventID: ${EV[s.e][1]}\n    condition: selection`
          : `logsource:\n    category: ${EV[s.e][3]}\n    product: windows\n# Sigma reads this as Sysmon event ${EV[s.e][1]}\n# (channel Microsoft-Windows-Sysmon/Operational)`),
        hl: (s) => (EV[s.e][0] === 'Security' ? [5] : [1, 3]),
      },
      note: 'Event names from Microsoft[^ms4624][^ms4625][^ms4688][^ms4720][^ms4732][^ms4769][^ms1102] and Sysmon[^sysmon]; Sigma log source names from the Sigma taxonomy[^sigmatax].',
    });

    st({
      text: 'You can count [[precision]] from closed alerts, but [[recall]] needs the attacks the rule missed, which you learn only from incident reviews, [[hunting]] or tests where your own team runs the attack; precision, recall and [[f1]] all ignore the true negatives.',
      title: 'Scoring a rule from a month of triage (example)',
      state: { tp: 9, fn: 3, fp: 300 },
      controls: [
        { k: 'tp', type: 'range', min: 1, max: 40, step: 1, label: 'Alerts confirmed real', fmt: (v) => String(v) },
        { k: 'fn', type: 'range', min: 0, max: 40, step: 1, label: 'Attacks found later that it missed', fmt: (v) => String(v) },
        { k: 'fp', type: 'range', min: 0, max: 1000, step: 10, label: 'Alerts closed as false', fmt: (v) => String(v) },
      ],
      calc: (s) => { const p = s.tp / (s.tp + s.fp), r = s.tp / (s.tp + s.fn), f1 = 2 * p * r / (p + r); return { p, rcl: r, f1v: f1 }; },
      draw: (f, s) => V([
        H([Stat(pyf(s.p, 3), 'precision', { size: 26, lw: 110 }), Stat(pyf(s.rcl, 3), 'recall', { size: 26, lw: 110 }), Stat(pyf(s.f1v, 3), 'F1', { size: 26, lw: 110 })], { gap: 16 }),
        H([cell(String(s.tp), 'alerts confirmed real', 'blu', 126), cell(String(s.fn), 'missed, found later', s.fn ? 'acc' : '', 126), cell(String(s.fp), 'closed as false', s.fp ? 'acc' : '', 126)], { gap: 8 }),
      ], { gap: 14 }),
      cap: 'Set "missed" to 0 and recall reads 100%: a rule looks perfect when nobody looks for what it missed.',
      art: {
        title: 'Scores from three counts', lang: 'py',
        body: (s) => `tp, fn, fp = ${s.tp}, ${s.fn}, ${s.fp}   # one month (example)\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nf1 = 2 * precision * recall / (precision + recall)\nprint(f"precision {precision:.3f}  recall {recall:.3f}  F1 {f1:.3f}")\n# precision ${pyf(s.p, 3)}  recall ${pyf(s.rcl, 3)}  F1 ${pyf(s.f1v, 3)}`,
        hl: [0, 5],
      },
    });
    q({
      q: 'Last month Alder County\'s password-spray rule raised 300 alerts; analysts closed 297 as false and 3 were real sprays. A manager wants to turn the rule off. What do you need to know, and what would you change instead?',
      a: 'Precision is 1% (3 of 300), but the 3 real sprays matter: each was an attempt to take over accounts. Before deciding, find out the rule\'s recall (did any sprays go unalerted? check sign-in logs for many 50126 failures across accounts from one address, and incident reports), what the false alarms have in common (shared school or office addresses, a misconfigured app), and what each alert costs to triage. Then tune instead of deleting: exclude known shared addresses narrowly, raise the threshold only as far as the known sprays allow, add a second signal such as a success after many failures, and let enrichment (address reputation, country, MFA result) sort the queue. Measure precision and recall again a month later.',
      why: 'The question tests the lesson\'s core: precision alone does not justify removing a rule, recall needs evidence from outside the rule, and every tuning change has a blind spot.',
    });
  },
});
