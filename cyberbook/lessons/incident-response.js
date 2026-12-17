// Incident response: the first 72 hours, on the same made-up Alder County ransomware case as the 'intrusion' lesson.
LESSON({
  id: 'incident-response',
  track: 'respond',
  title: 'Incident response: the first 72 hours',
  minutes: 40,
  card: 'Respond to the Alder County ransomware attack hour by hour: isolate, close every way back in, scope, keep the evidence, notify, and rebuild.',
  summary: 'Monday 07:00: ransom notes on 42 county servers. Choose the containment actions, scope the damage, keep the evidence and decide who to tell, and see what each choice does to the attacker and to county services.',
  keyPoints: [
    'In the first hours, cut infected machines off the network but leave them running, plan by phone rather than county email, and call the FBI and CISA: powering off destroys memory evidence, and an attacker who reads the plan can strike first[^srguide].',
    'Containment must close every way back in at once: remote access, back doors such as AnyDesk, the accounts the attacker used and, after a [[dcsync|DCSync]], every password in the domain plus the [[krbtgt]] key, reset twice 10 hours apart[^krbtgt][^krbfaq].',
    'Patching and restoring do not evict an attacker: stolen machine keys keep working after a patch and come back with a restore[^sophosn][^huntress], and a backup made after the break-in also brings back accounts the attacker added.',
    'Collect evidence from the most volatile first (memory, then disk, then logs that expire), record a checksum such as a [[sha256|SHA-256]] hash of each copy, and do not reimage before that; state agencies need approval first[^rfc3227][^simm].',
    'California agencies, counties included, must tell residents whose personal information was taken "in the most expedient time possible and without unreasonable delay"; paying a ransom does not remove that duty and risks sanctions penalties[^civ][^ofac].',
  ],
  defs: {
    alder: ['Alder County', 'example', 'A made-up California county with 2,400 employees, courts, a sheriff and an elections office, used as the running example in this course.'],
    vpn: ['VPN', 'remote access', 'A virtual private network gateway: the device that lets staff connect to the county network from home. Anyone with a valid password can log in through it too, unless it also requires MFA. Example: Alder County\'s gateway asa01.'],
    dc: ['domain controller', 'server', 'A Windows server that runs Active Directory: it holds every account and password hash in the domain and approves sign-ins. Example: Alder County\'s DC01 and DC02.'],
    domainadmin: ['Domain Admins', 'Windows group', 'The built-in Active Directory group whose members can administer every computer and account in the domain. Attackers aim to join it or to steal a member\'s credentials.'],
    krbtgt: ['krbtgt', 'Windows account', 'The hidden Active Directory account whose password key signs every Kerberos ticket in the domain. An attacker who has that key can forge tickets for any account, so responders reset its password twice.'],
    kerberos: ['Kerberos', 'protocol', 'The main sign-in protocol of a Windows domain: a domain controller issues tickets that prove a user\'s identity to other servers. The tickets are signed with the key of the krbtgt account.'],
    dcsync: ['DCSync', 'attack technique', 'Pretending to be a domain controller and asking a real one to replicate account data, which returns every password hash. It needs replication rights, which Domain Admins have. ATT&CK T1003.006.'],
    hash: ['password hash', 'credential', 'A fixed-length fingerprint computed from a password; Windows stores and checks hashes instead of passwords. A stolen hash can often be used to sign in without knowing the password (pass-the-hash).'],
    anydesk: ['AnyDesk', 'remote access tool', 'Commercial remote-support software that lets someone control a computer over the internet through AnyDesk\'s own servers. Attackers install it as a back door that keeps working when the VPN is shut.'],
    psexec: ['PsExec', 'admin tool', 'A free Microsoft Sysinternals tool that runs a program on another Windows machine by installing a temporary service named PSEXESVC. Administrators and ransomware groups both use it.'],
    oob: ['out-of-band', 'communication', 'Using a channel the attacker cannot see, such as personal phones or a separate chat service, instead of the county\'s own email and chat while the network may be compromised.'],
    memimg: ['memory image', 'evidence', 'A copy of everything in a computer\'s RAM at one moment: running programs, open network connections, and sometimes passwords and keys. It is lost when the machine is shut down.'],
    reimage: ['reimage', 'IT action', 'Erasing a computer\'s disk and reinstalling it from a standard image. It removes malware and also every trace of how the attacker got in.'],
    machinekey: ['machine key', 'secret', 'The pair of secret keys (validationKey and decryptionKey) an ASP.NET website uses to sign and encrypt data it sends to browsers, such as ViewState. Whoever holds them can forge data the server trusts.'],
    viewstate: ['ViewState', 'web data', 'A block of data an ASP.NET page sends to the browser and gets back on the next request, signed with the machine key. A forged ViewState signed with a stolen key can make the server run code.'],
    eoc: ['EOC', 'emergency facility', 'Emergency Operations Center: the place where a city or county\'s leaders and departments coordinate during a disaster, under California\'s Standardized Emergency Management System.'],
    powershell: ['PowerShell', 'command shell', 'The command-line shell and scripting language built into Windows. Administrators and responders use it to query event logs, services and Active Directory, for example Get-WinEvent and Get-ADUser.'],
    eventid: ['Windows event ID', 'log record', 'The number that identifies a kind of record in a Windows event log. Examples: 4624 (successful sign-in), 4688 (process started), 7045 (service installed), 1102 (Security log cleared).'],
    rclone: ['rclone', 'file-copy tool', 'A free command-line program that copies files to and from cloud storage services such as MEGA, Google Drive or Amazon S3. Ransomware groups use it to copy stolen files out quickly.'],
    mega: ['MEGA', 'cloud storage service', 'A commercial file storage service on the internet. Several ransomware groups have copied stolen data to MEGA accounts with rclone.'],
    gib: ['GiB', 'unit', 'Gibibyte: 1,073,741,824 bytes, about 7% more than a gigabyte (GB).'],
    kql: ['KQL', 'query language', 'Kusto Query Language: the language for searching logs in Microsoft Sentinel and Defender. A query pipes a table through steps such as where, summarize and project.'],
    volatility: ['order of volatility', 'forensics rule', 'The rule from RFC 3227 that evidence is collected from the shortest-lived to the longest-lived: memory before disk, disk before logs kept elsewhere, and backups last.'],
    custody: ['chain of custody', 'evidence record', 'A written record of who collected each piece of evidence, when and how, and everyone who held it since. It lets a court or an insurer trust that the evidence was not altered.'],
    sha256: ['SHA-256', 'hash function', 'A function that turns any file into a 64-character fingerprint. Changing a single bit of the file gives a completely different fingerprint, so a matching SHA-256 shows a copy is unchanged.'],
    utc: ['UTC', 'time standard', 'Coordinated Universal Time: the time zone logs should use so events from different machines line up. California is UTC−8 in winter (PST) and UTC−7 in summer (PDT).'],
    ofac: ['OFAC', 'US federal office', 'The Office of Foreign Assets Control of the US Treasury: it keeps the list of sanctioned people and groups and can fine anyone subject to US law who pays them, including through a ransom.'],
    ic3: ['IC3', 'FBI service', 'The FBI\'s Internet Crime Complaint Center, at ic3.gov: the online form where victims report cybercrime, including ransomware, to the FBI.'],
    pio: ['PIO', 'role', 'Public information officer: the person who speaks for a government agency to the press and the public, and who writes and posts its statements during an emergency.'],
    calcsirs: ['Cal-CSIRS', 'reporting system', 'The California Compliance and Security Incident Reporting System: the online system where state agencies must report security incidents. A report there reaches the state\'s Office of Information Security, Cal-CSIC and the California Highway Patrol.'],
    simm: ['SIMM 5340-A', 'state policy', 'The California Department of Technology\'s incident response and reporting rules for state agencies (Statewide Information Management Manual 5340-A). Counties and cities are not bound by it.'],
    ois: ['OIS', 'state office', 'The Office of Information Security in the California Department of Technology: it sets security policy for state agencies and reviews their incident reports and breach notices.'],
    restorepoint: ['restore point', 'backup', 'The moment a backup copy was made. Restoring it brings back everything as it was then, including anything an attacker had already added.'],
    aar: ['after-action report', 'document', 'The written review made after an incident: what happened and when, what went well, what did not, and a list of fixes, each with an owner and a date.'],
    rmm: ['remote access tool', 'software', 'Software such as AnyDesk, TeamViewer or ScreenConnect that lets someone control a computer over the internet. IT staff use it for support; attackers install it as a back door. Also called RMM (remote monitoring and management) software.'],
    esf18: ['CA-ESF 18', 'state plan', 'The Cybersecurity Annex to California\'s State Emergency Plan (Cal OES, 2020). It sets how the state coordinates its response to cyber incidents and defines severity levels 0 to 5.'],
    sp80061: ['SP 800-61 Rev. 3', 'NIST guideline', 'NIST\'s incident response guide, revised in April 2025. It organizes its guidance around the six functions of the NIST Cybersecurity Framework 2.0 instead of the old four-phase lifecycle, though organizations may use any model that suits them.'],
    lsaprot: ['LSA protection', 'Windows setting', 'A Windows setting (RunAsPPL) that runs LSASS, the process holding signed-in users\' credentials, as a protected process, so other programs cannot read its memory.'],
  },
  sources: {
    srguide: { t: '#StopRansomware Guide', by: 'CISA, FBI, NSA and MS-ISAC', d: '2023-10', u: 'https://www.cisa.gov/stopransomware/ransomware-guide' },
    krbtgt: { t: 'Active Directory Forest Recovery: Reset the krbtgt password', by: 'Microsoft Learn', d: '2025-05-22', u: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-reset-the-krbtgt-password' },
    rfc3227: { t: 'RFC 3227: Guidelines for Evidence Collection and Archiving', by: 'D. Brezinski and T. Killalea, IETF', d: '2002-02', u: 'https://www.rfc-editor.org/rfc/rfc3227' },
    suisun: { t: 'Suisun City Council Declares State of Emergency', by: 'City of Suisun City', d: '2026-08-08', u: 'https://www.suisun.com/News-articles/Suisun-City-Council-Declares-State-of-Emergency-in-response-to-Cybersecurity-Incident' },
    civ: { t: 'Civil Code section 1798.29', by: 'California Legislature', d: '2022-09-18', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.29' },
    krbfaq: { t: 'FAQs from the Field on KRBTGT Reset', by: 'Microsoft Tech Community', d: '2021-05-26', u: 'https://techcommunity.microsoft.com/blog/coreinfrastructureandsecurityblog/faqs-from-the-field-on-krbtgt-reset/2367838' },
    hive: { t: 'U.S. Department of Justice Disrupts Hive Ransomware Variant', by: 'US Department of Justice', d: '2023-01-26', u: 'https://www.justice.gov/archives/opa/pr/us-department-justice-disrupts-hive-ransomware-variant' },
    ofac: { t: 'Updated Advisory on Potential Sanctions Risks for Facilitating Ransomware Payments', by: 'US Treasury, OFAC', d: '2021-09-21', u: 'https://ofac.treasury.gov/system/files/126/ofac_ransomware_advisory.pdf' },
    coveware: { t: 'The Silent Ransom Group Leak Shows Why Paying for Silence Fails', by: 'Coveware', d: '2026-10-28', u: 'https://coveware.com/2026/10/the-silent-ransom-group-leak-shows-why-paying-for-silence-fails/' },
    dbir: { t: '2026 Data Breach Investigations Report', by: 'Verizon', d: '2026-05-19', u: 'https://www.verizon.com/business/resources/Te3f/reports/2026-dbir-data-breach-investigations-report.pdf' },
    simm: { t: 'SIMM 5340-A: Information Security Incident Response and Reporting', by: 'California Department of Technology', d: '2026-02', u: 'https://www.cdt.ca.gov/wp-content/uploads/policy/simm/SIMM-5340-A-Information-Security-Incident-Response-and-Reporting.pdf' },
    nist: { t: 'SP 800-61 Rev. 3: Incident Response Recommendations and Considerations for Cybersecurity Risk Management', by: 'NIST', d: '2025-04-03', u: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
    esf18: { t: 'CA-ESF 18 Cybersecurity Annex', by: 'California Governor\'s Office of Emergency Services', d: '2020-01', u: 'https://www.caloes.ca.gov/wp-content/uploads/Preparedness/Documents/18-CalOES-CA-ESF-18-Cybersecurity-Annex.pdf' },
    huntress: { t: 'Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET', by: 'Huntress', d: '2026-12-15', u: 'https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet' },
    sophosn: { t: 'NemesIIS (CVE-2026-142748) exploitation targets ASP.NET machine keys', by: 'Sophos X-Ops', d: '2026-12-16', u: 'https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys' },
    sophos: { t: 'Nowhere, man: The 2026 Active Adversary Report', by: 'Sophos', d: '2026-02-24', u: 'https://www.sophos.com/en-us/blog/2026-sophos-active-adversary-report' },
    calcsic: { t: 'California Cybersecurity Integration Center: Report Cyber Incidents', by: 'California Governor\'s Office of Emergency Services', u: 'https://www.caloes.ca.gov/cyber' },
  },
  build(ch, st, q) {
    // ============================================================ chapter 1
    ch('The first hours: isolate, preserve, call');

    const R72 = [
      { t: 'Mon 07:00', s: 'Ransom notes on 42 county servers', sub: 'The help desk calls the IT director at home' },
      { t: 'Mon 07:20', s: 'Incident declared; phone bridge opened', sub: 'Personal phones, not county email; a scribe starts the incident log' },
      { t: 'Mon 07:45', s: 'Server switch ports shut; VPN and internet off', sub: 'The infected servers stay powered on' },
      { t: 'Mon 09:00', s: 'FBI, CISA and the state notified', sub: '911 calls already go to the neighboring county\'s dispatch center' },
      { t: 'Mon 10:05', s: 'Memory and logs collected', sub: 'From FS01, PKS-WS-114 and DC01, with a SHA-256 hash for each file' },
      { t: 'Tue 14:00', s: 'Scope found: itadmin, AnyDesk, DCSync', sub: 'Every password in the domain must be treated as stolen' },
      { t: 'Wed 04:00', s: 'Second krbtgt reset; password resets begin', sub: 'The first krbtgt reset was Tuesday at 18:00' },
      { t: 'Thu 07:00', s: 'Hour 72: dispatch and office email back', sub: 'Dispatch rebuilt from clean images and the December 5 offline copy; court e-filing still down' },
    ];
    st({
      text: 'The response to the [[alder]] [[ransomware]] attack traced in [[@intrusion|the intrusion lesson]] starts when staff find the ransom notes, and its first 72 hours decide whether the attacker is gone and how much evidence survives.',
      title: 'Monday 07:00 to Thursday 07:00, Pacific time (example)',
      frames: [
        { cap: 'Monday 07:00: staff find README_ALDER.txt on 42 servers. The attacker got in through the VPN on Friday at 18:04, 61 hours earlier.', hl: [1], ms: 2600 },
        { cap: '07:20: the IT director declares an incident and opens a phone bridge on personal phones, because the attacker may read county email. A scribe keeps a timed log.', hl: [2], ms: 2800 },
        { cap: '07:45: the server switch ports are shut and the VPN and internet link are turned off. The servers stay powered on, so their memory survives.', hl: [3], ms: 2800 },
        { cap: '09:00: the county reports to the FBI, CISA and the state. The sheriff\'s 911 calls already go to the neighboring county\'s dispatch center.', hl: [4, 5], ms: 2800 },
        { cap: '10:05: responders copy the memory and event logs of three key machines and record a SHA-256 hash of every file.', hl: [6], ms: 2600 },
        { cap: 'Tuesday 14:00: scoping finds the itadmin account, AnyDesk on FS01 and the DCSync, so every password in the domain counts as stolen.', hl: [7], ms: 3000 },
        { cap: 'Tuesday 18:00 and Wednesday 04:00: the krbtgt password is reset twice, 10 hours apart, and every other password reset begins.', hl: [8, 9], ms: 3000 },
        { cap: 'Thursday 07:00, hour 72: dispatch runs again on rebuilt servers, and staff can reach email from county offices again. Full recovery will take weeks.', hl: [10], ms: 3000 },
      ],
      draw: (f) => Timeline(R72, { upto: f, on: f, width: 460 }),
      art: {
        title: 'The incident log kept by the scribe (example)',
        lang: 'log',
        body: `INCIDENT LOG AC-2026-014   times PST (UTC-8)
Mon 07:00  Help desk: README_ALDER.txt on FS01 and other servers
Mon 07:20  IT director declares incident; bridge on personal phones; no county email
Mon 07:45  Server switch ports shut, VPN and internet link off; servers left powered on
Mon 08:10  Sheriff: 911 calls routed to the neighboring county's dispatch center
Mon 09:00  Reported: FBI field office, CISA (cisa.gov/report), state cyber center; insurer called
Mon 10:05  Memory images: FS01, PKS-WS-114, DC01; SHA-256 recorded for each
Tue 14:00  Found: itadmin in Domain Admins, AnyDesk on FS01, 4662 replication by adm_rgarcia
Tue 18:00  krbtgt reset 1
Wed 04:00  krbtgt reset 2; password resets begin
Thu 07:00  Dispatch (CAD) rebuilt; email reachable from offices; court e-filing pending`,
      },
    });

    const FH = [
      ['Shut the infected servers\' switch ports; leave them on', 'do', 'It stops the spread and keeps what is in memory. CISA: when several systems are hit, take the network offline at the switch level[^srguide].', [0]],
      ['Power off every server', 'last resort', 'CISA: power down only if you cannot disconnect a device, because powering down loses the evidence in its memory[^srguide].', [1, 2]],
      ['Reimage FS01 to get files back fast', 'not yet', 'Reimaging wipes the evidence of how the attacker got in, while their accounts and back doors elsewhere remain. State agencies need approval before reimaging[^simm].', []],
      ['Email the response plan to IT staff', 'no', 'The attacker holds a Domain Admin account and may be reading county email. CISA advises out-of-band methods such as phone calls[^srguide].', [3]],
      ['Open a phone bridge; start a timed log', 'do', 'RFC 3227: keep detailed notes with dates and times, and record whether each time is UTC or local[^rfc3227].', []],
      ['Report to the FBI and CISA', 'do', 'They can help analyze the attack and may know of a decryptor; reporting early also counts in the county\'s favor with OFAC[^srguide][^ofac].', [4]],
      ['Block 203.0.113.77 and call it contained', 'not enough', 'The attacker still has working passwords and AnyDesk, which reaches the county through AnyDesk\'s own servers, not from that address.', []],
    ];
    st({
      text: 'The first hour\'s choices trade speed against evidence: cutting infected servers off the network stops the spread and keeps their memory, while powering them off or [[reimage|reimaging]] them destroys what investigators need[^srguide].',
      title: 'Click an action someone proposes at 07:10',
      state: { a: 0 },
      cap: (s) => `Verdict: **${FH[s.a][1]}**. ${FH[s.a][2]}`,
      draw: (f, s) => Table([['Proposed action', 'Verdict'], ...FH.map((r, i) => [{ s: r[0], set: ['a', i] }, { s: r[1], set: ['a', i], b: true }])], { colW: [320, 110], hi: { [s.a + 1]: FH[s.a][1] === 'do' ? 'blu' : 'acc' } }),
      art: {
        title: 'CISA\'s ransomware checklist, quoted',
        lang: 'text',
        body: `1. If several systems or subnets appear impacted, take the network offline at the switch level.
2. Power down devices if you are unable to disconnect them from the network to avoid further spread of the ransomware infection.
3. Note: This step will prevent your organization from maintaining ransomware infection artifacts and potential evidence stored in volatile memory.
4. ... use out-of-band communication methods such as phone calls to avoid tipping off actors that they have been discovered ...
5. Report the incident to - and consider requesting assistance from - CISA, your local FBI field office, the FBI Internet Crime Complaint Center (IC3), or your local U.S. Secret Service field office.`,
        hl: (s) => FH[s.a][3],
      },
    });

    st({
      text: 'Responders plan [[oob|out of band]], on phones the attacker cannot reach, because CISA warns that attackers watch a victim\'s communications and, once tipped off, may spread further or launch ransomware before the network is cut off[^srguide].',
      title: 'Two ways to share the plan (example)',
      frames: [
        { cap: 'Monday 07:30, in a version of the story that goes wrong: the IT director emails the containment plan to the IT team.', ms: 2600 },
        { cap: 'The attacker controls itadmin, a Domain Admin account, and reads the plan in the county\'s email system.', ms: 2800 },
        { cap: 'Warned, the attacker moves first: re-running the encryptor on machines that were missed, or adding a back door the plan does not cover.', ms: 3000 },
        { cap: 'The version that works: the team plans on a phone bridge using personal phones, which the attacker cannot see.', ms: 2800 },
      ],
      draw: (f) => Seq([['IT director', 'i', 'user'], ['County email', 'e', 'email'], ['Attacker', 'a', 'attacker'], ['Phone bridge', 'p', 'phone']], [
        { a: 0, b: 1, label: 'plan' },
        { a: 1, b: 2, label: 'copy' },
        { a: 2, self: 'acts first' },
        { a: 0, b: 3, label: 'plan, by phone', cls: 'blu' },
      ], f, { gx: 116 }),
      art: {
        title: 'From CISA\'s ransomware checklist (quoted)',
        lang: 'text',
        body: 'After an initial compromise, malicious actors may monitor your organization\'s activity or communications to understand if their actions have been detected. Isolate systems in a coordinated manner and use out-of-band communication methods such as phone calls to avoid tipping off actors that they have been discovered and that mitigation actions are being undertaken. Not doing so could cause actors to move laterally to preserve their access or deploy ransomware widely prior to networks being taken offline.',
      },
    });

    q({
      q: 'At 07:05 the help desk reports that FS01 shows a ransom note and is still running. What is the best first move?',
      choices: ['Shut FS01 down to stop the encryption', 'Cut FS01 off the network at its switch port, leave it running, and write down the time', 'Restore FS01 from last night\'s backup so staff can work'],
      a: 1,
      why: 'Cutting the network stops the spread and the attacker\'s access while keeping the memory evidence; the log entry records when it happened. CISA reserves powering down for devices that cannot be disconnected.',
      hints: ['Shutting down loses everything in memory, and the network cut does the same job without that loss.', '', 'Restoring now wipes evidence and brings back a machine the attacker can still reach, from a backup that may already hold their tools.'],
    });

    // ============================================================ chapter 2
    ch('Containment: close every way back in');

    const WAYS = [
      { s: 'VPN login with jlee\'s password', short: 'jlee\'s VPN login', open: (s) => !(s.vpn || s.net || s.dis || s.rst) },
      { s: 'VPN login as itadmin', short: 'the itadmin VPN login', open: (s) => !(s.vpn || s.net || s.dis || s.rst) },
      { s: 'AnyDesk on FS01, through the internet', short: 'AnyDesk on FS01', open: (s) => !(s.iso || s.net || s.off) },
    ];
    const KEYS = [
      { s: 'adm_rgarcia\'s stolen hash', short: 'adm_rgarcia\'s hash', ok: (s) => !(s.dis || s.rst) },
      { s: 'Every hash from the DCSync', short: 'every hash from the DCSync', ok: (s) => !s.rst },
      { s: 'krbtgt key, for forged tickets', short: 'the krbtgt key', ok: (s) => s.krb !== '2' },
    ];
    const SVC = [
      ['Remote work over the VPN', (s) => (s.vpn || s.net ? 'off' : 'up')],
      ['Email (Microsoft 365)', (s) => (s.net ? 'off in offices' : 'up')],
      ['Website and online payments', (s) => (s.net || s.off ? 'off' : 'up')],
      ['Staff sign-in', (s) => (s.rst ? '2,400 new passwords' : 'as usual')],
      ['Memory evidence on 42 servers', (s) => (s.off ? 'lost' : 'kept')],
    ];
    const ACT = [['iso', 'Isolate the 42 infected servers at the switch'], ['net', 'Cut the county\'s internet link'], ['vpn', 'Turn off the VPN'], ['dis', 'Disable jlee, adm_rgarcia and itadmin'], ['rst', 'Reset every password'], ['off', 'Shut down every server'], ['blk', 'Block 203.0.113.77 at the firewall']];
    const KRB = { 0: 'not reset', 1: 'reset once', 2: 'twice, 10 h apart' };
    const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
    st({
      text: 'Containment works only if it closes every way back in at once: with the actions chosen here, {nOpen} of 3 ways in stay open and {nKeys} of 3 stolen credentials still work[^srguide][^krbtgt].',
      title: 'Click an action to switch it on or off (example)',
      state: { iso: false, net: false, vpn: false, dis: false, rst: false, krb: '0', off: false, blk: false },
      controls: [{ type: 'button', label: 'Undo all actions', set: { iso: false, net: false, vpn: false, dis: false, rst: false, krb: '0', off: false, blk: false } }],
      calc: (s) => {
        const ways = WAYS.filter((w) => w.open(s)).map((w) => w.short), keys = KEYS.filter((k) => k.ok(s)).map((k) => k.short);
        let out = ways.length && s.rst ? `The passwords were reset while the attacker could still get in through ${list(ways)}, so the attacker can collect the new ones as administrators use them; CISA advises resetting once the network is clean.`
          : ways.length ? `The attacker can still get in through ${list(ways)}.`
          : keys.length ? `No way in for now, but the attacker still holds ${list(keys)}, which work again as soon as the VPN or the internet link comes back.`
          : 'Every known way back in is closed and every stolen credential is useless. Next: hunt for ways in that nobody has found yet.';
        if (s.blk) out += ' Blocking 203.0.113.77 did not close any way in: AnyDesk runs through AnyDesk\'s servers, and the attacker can rent another address in minutes.';
        return { out, nOpen: ways.length, nKeys: keys.length };
      },
      cap: (s) => s.out,
      draw: (f, s) => V([
        Table([['Containment action', 'Done?'], ...ACT.map(([k, lab]) => [{ s: lab, tog: k }, { s: s[k] ? 'yes' : 'no', tog: k, b: true }]),
          [{ s: 'Reset the krbtgt password', set: ['krb', String((+s.krb + 1) % 3)] }, { s: KRB[s.krb], set: ['krb', String((+s.krb + 1) % 3)], b: true }]],
        { colW: [270, 130], hi: Object.fromEntries([...ACT.map(([k], i) => [i + 1, s[k] ? 'blu' : '']), [ACT.length + 1, s.krb === '0' ? '' : 'blu']]) }),
        Table([['Way back in', 'Now'], ...WAYS.map((w) => [w.s, w.open(s) ? 'open' : 'closed'])], { colW: [270, 130], hi: Object.fromEntries(WAYS.map((w, i) => [i + 1, w.open(s) ? 'acc' : 'blu'])) }),
        Table([['Stolen credential', 'Now'], ...KEYS.map((k) => [k.s, k.ok(s) ? 'works' : 'useless'])], { colW: [270, 130], hi: Object.fromEntries(KEYS.map((k, i) => [i + 1, k.ok(s) ? 'acc' : 'blu'])) }),
        Table([['County service', 'Now'], ...SVC.map(([n, fn]) => [n, fn(s)])], { colW: [270, 130], hi: Object.fromEntries(SVC.map(([, fn], i) => [i + 1, /off|lost/.test(fn(s)) ? 'acc' : ''])) }),
      ], { gap: 14 }),
      art: {
        title: 'Containment runbook so far (example; PS> is PowerShell)',
        lang: 'text',
        body: (s) => {
          const L = [];
          if (s.iso) L.push('sw-srv-01(config)# interface range GigabitEthernet1/0/1 - 24', 'sw-srv-01(config-if-range)# shutdown', '  (same on sw-srv-02; the servers stay powered on)');
          if (s.net) L.push('edge router: shut the link to the internet provider');
          if (s.vpn) L.push('asa01: stop accepting AnyConnect logins');
          if (s.dis) L.push('PS> Disable-ADAccount -Identity jlee', 'PS> Disable-ADAccount -Identity adm_rgarcia', 'PS> Disable-ADAccount -Identity itadmin');
          if (s.rst) L.push('reset every user, service and computer password (chapter 6)');
          if (s.krb === '1') L.push('krbtgt: reset 1 done; reset 2 due 10 hours later');
          if (s.krb === '2') L.push('krbtgt: reset twice, 10 hours apart');
          if (s.off) L.push('shut down every server (memory evidence lost)');
          if (s.blk) L.push('asa01(config)# access-list outside_in line 1 extended deny ip host 203.0.113.77 any');
          return L.length ? L.join('\n') : 'nothing done yet: every way back in is open';
        },
      },
      note: 'A simplification: the services, counts and the attacker\'s three ways in come from the example. Real containment also hunts for ways in nobody has found yet.',
    });

    st({
      text: 'The [[krbtgt]] password is reset twice, 10 hours apart, because the account keeps its two most recent passwords: after one reset, tickets the attacker forges with the stolen key still work[^krbtgt][^krbfaq].',
      title: 'Forged Kerberos tickets against two resets (K1 to K3 label the keys)',
      frames: [
        { cap: 'Since the DCSync on Friday the attacker holds the krbtgt key K1 and can forge a [[kerberos|Kerberos]] ticket for any account, such as a Domain Admin.', ms: 2800 },
        { cap: 'DC01 accepts the ticket: it signs real tickets with K1 too.', ms: 2400 },
        { cap: 'Tuesday 18:00, reset 1: krbtgt gets the new key K2. Its password history holds two passwords, so K1 is kept.', ms: 3000 },
        { cap: 'The attacker forges another ticket with K1.', ms: 2200 },
        { cap: 'Still accepted, because K1 is still in the history.', ms: 2600 },
        { cap: 'Wednesday 04:00, reset 2, after waiting 10 hours: the history now holds K3 and K2, and K1 is gone. The wait lets real tickets made with K1 expire first; 10 hours is their default maximum lifetime[^krbtgt].', ms: 3600 },
        { cap: 'The attacker tries K1 once more.', ms: 2200 },
        { cap: 'Rejected. Forged tickets now need a key the attacker does not have.', ms: 2800 },
      ],
      draw: (f) => Seq([['Attacker', 'a', 'attacker'], ['DC01', 'd', 'server']], [
        { a: 0, b: 1, label: 'forged ticket, K1', time: 'Fri' },
        { a: 1, b: 0, label: 'accepted', ret: true },
        { a: 1, self: 'reset 1: K2 (K1 kept)', left: true, time: 'Tue 18:00' },
        { a: 0, b: 1, label: 'forged ticket, K1' },
        { a: 1, b: 0, label: 'still accepted', ret: true },
        { a: 1, self: 'reset 2: K3 (K2 kept)', left: true, time: 'Wed 04:00' },
        { a: 0, b: 1, label: 'forged ticket, K1' },
        { a: 1, b: 0, label: 'rejected', ret: true, cls: 'blu' },
      ], f, { gx: 230, tw: 80 }),
      art: {
        title: 'Checking the resets in PowerShell (example output of three runs)',
        lang: 'sh',
        body: String.raw`PS> Get-ADUser krbtgt -Properties PasswordLastSet | Select-Object Name, PasswordLastSet
# run before the resets and after each one; the three results:

Name   PasswordLastSet
----   ---------------
krbtgt 3/14/2019 10:12:05 AM      # before: unchanged since 2019
krbtgt 12/15/2026 6:00:12 PM      # after reset 1
krbtgt 12/16/2026 4:01:30 AM      # after reset 2, 10 hours later`,
      },
      note: 'Microsoft\'s steps: in Active Directory Users and Computers, turn on View > Advanced Features, right-click krbtgt in Users and choose Reset Password; Windows generates a strong password whatever you type[^krbtgt].',
    });

    st({
      text: 'Patching does not evict an attacker: in December 2026 attackers exploiting NemesIIS ([[cve|CVE]]-2026-142748) in ASP.NET stole servers\' [[machinekey|machine keys]], which could let them run code again even on servers patched afterward[^sophosn][^huntress].',
      title: 'A county web server, web01, after a NemesIIS break-in (example)',
      state: { patch: false, rot: false },
      controls: [
        { k: 'patch', type: 'toggle', label: 'Install the December 8 .NET update and restart' },
        { k: 'rot', type: 'toggle', label: 'Generate new machine keys' },
      ],
      cap: (s) => (!s.patch && !s.rot ? 'Both ways in work: the flaw is open and the attacker holds the server\'s keys.'
        : s.patch && !s.rot ? 'Patched, but the attacker still gets in: it signs a [[viewstate|ViewState]] with the stolen key and the server runs it. Sophos: the keys "could allow attackers to execute code even on patched systems"[^sophosn].'
        : !s.patch ? 'New keys, but the flaw is still open, so the attacker exploits it again and copies the new keys.'
        : 'Closed: the flaw is fixed and the stolen keys no longer match. Restoring web01 from a backup would bring the old keys back[^huntress].'),
      draw: (f, s) => Seq([['Attacker', 'a', 'attacker'], ['web01 (IIS)', 'w', 'server']], [
        { a: 0, b: 1, label: 'exploit request' },
        { a: 1, b: 0, label: s.patch ? 'rejected' : 'code runs', ret: true, cls: s.patch ? 'blu' : 'acc' },
        { a: 0, b: 1, label: 'forged ViewState' },
        { a: 1, b: 0, label: s.rot ? 'rejected' : 'code runs', ret: true, cls: s.rot ? 'blu' : 'acc' },
      ], 0, { all: true, gx: 240 }),
      art: {
        title: 'web.config on web01 (made-up, shortened key values)',
        lang: 'text',
        body: (s) => (s.rot
          ? '<!-- new keys, generated after the break-in -->\n<machineKey validationKey="E2B70D…5A93" decryptionKey="7C1F…02DE" validation="HMACSHA256" decryption="AES" />'
          : '<!-- the keys the attacker copied -->\n<machineKey validationKey="9F3A61…C07E" decryptionKey="41C2…8B1D" validation="HMACSHA256" decryption="AES" />'),
        hl: [1],
      },
    });

    const SUI = [
      { t: 'Aug 7', s: 'About 5:45 a.m.: malicious software infects city IT systems', sub: '911 routing, police and fire dispatch, records and city services are hit' },
      { t: 'by Aug 8', s: 'The city shuts down its entire IT network', sub: 'To contain the threat and preserve evidence for a federal investigation' },
      { t: 'Aug 8', s: 'Dispatchers take calls through the Solano County dispatch center', sub: 'Police and fire keep responding; online city services are down' },
      { t: 'Aug 8', s: '11 a.m.: City Council declares a State of Emergency', sub: 'Under Government Code 8630, to get emergency support quickly and recover costs' },
      { t: 'by Aug 8', s: 'Emergency Operations Center activated', sub: 'Working with the FBI, DHS and Cal OES' },
    ];
    st({
      text: 'A real California city made the same trade in August 2026: Suisun City shut down its entire IT network to contain malware and preserve evidence, moved 911 calls to the county dispatch center, and declared a local emergency[^suisun].',
      title: 'Suisun City, August 2026',
      frames: SUI.map((e, i) => ({ cap: ['The city says malicious software infected and compromised its IT systems at about 5:45 a.m. on August 7[^suisun].', 'Shutting everything down stops the attack and keeps the evidence, and also stops every online city service.', 'Public safety keeps working without the city\'s own systems: calls go through the Solano County dispatch center.', 'A local emergency lets the city get emergency support services quickly and recover its costs[^suisun].', 'The city runs the incident like any other disaster, from its [[eoc|EOC]], with federal and state partners.'][i], ms: 3000 })),
      draw: (f) => Timeline(SUI, { upto: f, on: f, width: 460 }),
      art: {
        title: 'From the city\'s statement of August 8, 2026 (quoted)',
        lang: 'text',
        body: 'The cybersecurity incident hit critical public safety operations, including 911 routing, police and fire dispatch, records and City services. To contain the threat and preserve evidence for a federal investigation, the City shut down its entire IT network.\n\nSuisun City dispatchers are continuing to take calls through the Solano County dispatch center, and Suisun City PD and Fire continue to respond to calls for service.',
      },
    });

    q({
      q: 'Alder County turns off the VPN and disables jlee, adm_rgarcia and itadmin. Which way back in is still open?',
      choices: ['None: without the VPN the attacker cannot reach the network', 'AnyDesk on FS01, until FS01 is isolated or the internet link is cut', 'jlee\'s VPN login'],
      a: 1,
      why: 'AnyDesk on FS01 connects out to AnyDesk\'s servers over the internet, so it does not need the VPN or any domain account. Only isolating FS01, cutting the internet link or removing AnyDesk closes it.',
      hints: ['The VPN is only one way in; a back door that calls out through the internet does not use it.', '', 'Disabling jlee\'s account already closed her VPN login.'],
    });

    q({
      q: 'An administrator resets the krbtgt password at 18:00 and again at 18:05. What goes wrong?',
      choices: ['Nothing: two resets are what Microsoft recommends', 'Tickets made with the old key stop working at once, so users and services that hold valid tickets fail until they get new ones', 'The attacker\'s forged tickets keep working'],
      a: 1,
      why: 'The second reset removes the old key from the history while real tickets made with it can still be up to 10 hours old. Microsoft says to wait at least the maximum ticket lifetime, 10 hours by default, between resets.',
      hints: ['Microsoft says twice, but also says to wait 10 hours between the resets.', '', 'Two resets do remove the stolen key K1; the forged tickets fail.'],
    });

    // ============================================================ chapter 3
    ch('Scoping: which accounts, which machines, which files');

    const ENT = [['VPN 10.20.250.14', 'address', 0], ['jlee', 'account', 1], ['adm_rgarcia', 'account', 1], ['PKS-WS-114', 'machine', 1], ['DC01', 'machine', 1], ['itadmin', 'account', 2], ['FS01', 'machine', 2], ['BK01', 'machine', 2], ['FIN-APP01', 'machine', 2], ['svc_backup', 'account', 3], ['HD-WS-07', 'machine', null], ['HR-WS-201', 'machine', null], ['mlopez', 'account', null]];
    const ROUT = [
      'round 1: accounts [\'adm_rgarcia\', \'jlee\'] hosts [\'DC01\', \'PKS-WS-114\']',
      'round 2: accounts [\'itadmin\'] hosts [\'BK01\', \'FIN-APP01\', \'FS01\']',
      'round 3: accounts [\'svc_backup\'] hosts []',
      'round 4: accounts [] hosts []',
    ];
    const RCAP = [
      'Start from the one thing known for certain: the attacker\'s VPN address, 10.20.250.14.',
      'Round 1: jlee and adm_rgarcia signed in from the VPN address, which leads to PKS-WS-114 and DC01.',
      'Round 2: itadmin signed in from PKS-WS-114, which leads to FS01, BK01 and FIN-APP01.',
      'Round 3: svc_backup, the nightly backup job, signed in from BK01. It is probably innocent, but BK01 was in the attacker\'s hands, so its password must be reset too.',
      'Round 4 finds nothing new, so the loop stops. In the real logs the same loop also reaches the other servers; and because of the DCSync, every password in the domain counts as stolen anyway.',
    ];
    st({
      text: 'Scoping is a loop: each account the attacker used leads to the machines it signed in to, and each of those machines leads to more accounts; after {r} the list holds {na} accounts and {nh} machines.',
      title: 'Sign-ins from December 11 to 14 (example)',
      state: { r: 2 },
      controls: [{ k: 'r', type: 'range', min: 0, max: 4, step: 1, label: 'Rounds', fmt: (v) => v + (v === 1 ? ' round' : ' rounds') }],
      calc: (s) => {
        const hit = ENT.filter((e) => e[2] != null && e[2] > 0 && e[2] <= s.r);
        return { na: hit.filter((e) => e[1] === 'account').length, nh: hit.filter((e) => e[1] === 'machine').length, rc: RCAP[s.r] };
      },
      cap: (s) => RCAP[s.r],
      draw: (f, s) => Table([['Name', 'Kind', 'Found in'], ...ENT.map((e) => [{ s: e[0], mono: true }, e[1], e[2] === 0 ? 'start' : e[2] != null && e[2] <= s.r ? 'round ' + e[2] : '—'])],
        { colW: [170, 90, 110], hi: Object.fromEntries(ENT.map((e, i) => [i + 1, e[2] != null && e[2] <= s.r ? 'acc' : ''])) }),
      art: {
        title: 'scope.py (Python 3, standard library)',
        lang: 'py',
        body: (s) => `# 4624 sign-ins as (machine signed in to, account, source), Dec 11-14 (Alder County example)
logons = [
    ("PKS-WS-114", "jlee", "VPN 10.20.250.14"),
    ("DC01", "adm_rgarcia", "VPN 10.20.250.14"),
    ("PKS-WS-114", "adm_rgarcia", "HD-WS-07"),   # help desk fixing a printer, Friday
    ("DC01", "itadmin", "PKS-WS-114"),
    ("FS01", "itadmin", "PKS-WS-114"),
    ("BK01", "itadmin", "PKS-WS-114"),
    ("FIN-APP01", "itadmin", "PKS-WS-114"),
    ("FS01", "svc_backup", "BK01"),              # the nightly backup job
    ("HR-WS-201", "mlopez", "HR-WS-201"),        # an ordinary sign-in
]
ROUNDS = ${s.r}
bad_hosts, bad_accounts = {"VPN 10.20.250.14"}, set()  # start from the attacker's VPN address

for rnd in range(1, ROUNDS + 1):
    accounts = {a for h, a, src in logons if src in bad_hosts} - bad_accounts
    bad_accounts |= accounts
    hosts = {h for h, a, src in logons if a in bad_accounts} - bad_hosts
    bad_hosts |= hosts
    print(f"round {rnd}: accounts {sorted(accounts)} hosts {sorted(hosts)}")
# prints:${s.r ? '\n' + ROUT.slice(0, s.r).map((l) => '# ' + l).join('\n') : ' nothing (no rounds run)'}`,
        hl: [12],
      },
    });

    const HUNT = [
      ['New services, last 7 days', 'FS01', String.raw`PS> Get-WinEvent -FilterHashtable @{LogName='System'; Id=7045; StartTime=(Get-Date).AddDays(-7)} |
      Select-Object TimeCreated, @{n='Service';e={$_.Properties[0].Value}}, @{n='Path';e={$_.Properties[1].Value}}

TimeCreated            Service  Path
-----------            -------  ----
12/13/2026 10:04:31 PM PSEXESVC %SystemRoot%\PSEXESVC.exe
12/12/2026 5:15:41 AM  AnyDesk  "C:\ProgramData\AnyDesk\AnyDesk.exe"
12/12/2026 12:04:22 AM PSEXESVC %SystemRoot%\PSEXESVC.exe`, 'AnyDesk and PsExec\'s PSEXESVC, installed by the attacker early on Saturday, and PSEXESVC again at 22:04 on Sunday, when PsExec launched the encryptor ([[eventid|event]] 7045).'],
      ['Scheduled tasks not from Microsoft', 'FS01', String.raw`PS> Get-ScheduledTask | Where-Object TaskPath -notlike '\Microsoft\*' |
      Select-Object TaskName, TaskPath, State

TaskName           TaskPath State
--------           -------- -----
AlderInventoryScan \        Ready`, 'One task, the county\'s own inventory script. This attacker did not add any, but each line still has to be checked with its owner.'],
      ['Accounts created in the last 7 days', 'DC02', String.raw`PS> $d = (Get-Date).AddDays(-7)
PS> Get-ADUser -Filter {whenCreated -ge $d} -Properties whenCreated | Select-Object Name, whenCreated

Name    whenCreated
----    -----------
itadmin 12/11/2026 11:05:19 PM`, 'itadmin, created at 23:05 on Friday with adm_rgarcia\'s stolen credentials.'],
      ['Members of Domain Admins', 'DC02', String.raw`PS> Get-ADGroupMember -Identity "Domain Admins" | Select-Object Name, SamAccountName

Name          SamAccountName
----          --------------
Administrator Administrator
adm_rgarcia   adm_rgarcia
adm_tchen     adm_tchen
adm_mortiz    adm_mortiz
adm_akim      adm_akim
adm_bnguyen   adm_bnguyen
itadmin       itadmin`, 'Seven members: the six the county expects, plus itadmin.'],
      ['Remote desktop sign-ins (4624, type 10)', 'BK01', String.raw`PS> Get-WinEvent -LogName Security -FilterXPath "*[System[EventID=4624] and EventData[Data[@Name='LogonType']='10']]" |
      Select-Object TimeCreated, @{n='User';e={$_.Properties[5].Value}}, @{n='From';e={$_.Properties[18].Value}}

Get-WinEvent : No events were found that match the specified selection criteria.`, 'Nothing, because the attacker cleared BK01\'s Security log on Sunday (event 1102). Only a copy already sent to a [[siem|SIEM]] still shows itadmin\'s remote desktop sign-in from 10.20.31.114 on Saturday.'],
      ['Remote access tools running as services', 'FS01', String.raw`PS> Get-CimInstance Win32_Service | Where-Object PathName -match 'AnyDesk|TeamViewer|ScreenConnect' |
      Select-Object Name, State, PathName

Name    State   PathName
----    -----   --------
AnyDesk Running "C:\ProgramData\AnyDesk\AnyDesk.exe"`, 'AnyDesk again, which the county never approved.'],
    ];
    st({
      text: 'A few standard [[powershell]] commands find most of what this attacker left behind, following CISA\'s hunting list: new accounts, changes to Domain Admins, new services, unexpected scheduled tasks and [[rmm|remote access tools]][^srguide].',
      title: 'Click a check (example output, Tuesday)',
      state: { h: 0 },
      cap: (s) => `On ${HUNT[s.h][1]}: ${HUNT[s.h][3]}`,
      draw: (f, s) => Table([['Check', 'Run on'], ...HUNT.map((r, i) => [{ s: r[0], set: ['h', i] }, { s: r[1], mono: true, set: ['h', i] }])], { colW: [320, 90], hi: { [s.h + 1]: 'acc' } }),
      art: { title: 'PowerShell (example output)', lang: 'sh', body: (s) => HUNT[s.h][2] },
      note: 'In this example the encryptor left Windows itself running, so DC02 still answers Active Directory queries. The AD commands need the ActiveDirectory module of the Remote Server Administration Tools.',
    });

    st({
      text: 'Firewall byte counts show how much data left and where it went, but only records such as 4688 command lines show which folders, and the folders decide whose personal information was taken and who must be notified[^civ].',
      title: 'What Alder County can say about the stolen files (example)',
      state: { cmd: true },
      controls: [{ k: 'cmd', type: 'toggle', label: 'Command lines were recorded in event 4688' }],
      cap: (s) => (s.cmd ? 'The [[rclone]] command lines name the two shares, so notification covers the people in the HR and Finance files.' : 'Without command lines the county knows that 380 [[gib|GiB]] went to [[mega|MEGA]] but not from which folders, so it must assume every file on FS01 was taken.'),
      draw: (f, s) => Table([['Question', 'Answer', 'From'],
        ['Where did the files go?', 'a MEGA storage account', 'firewall log'],
        ['How much?', '380 GiB, Saturday 20:04 to Sunday 05:04', 'firewall log'],
        ['Which folders?', s.cmd ? '\\\\FS01\\HR and \\\\FS01\\Finance' : 'unknown: assume all of FS01, including Elections', s.cmd ? '4688 command lines' : 'nothing'],
        ['Whose information?', s.cmd ? 'people named in HR and Finance files' : 'anyone named in any file on FS01', s.cmd ? 'listing of those shares' : 'nothing'],
      ], { colW: [130, 200, 120], hi: { 3: s.cmd ? 'blu' : 'acc', 4: s.cmd ? 'blu' : 'acc' } }),
      art: {
        title: 'KQL in the SIEM (example results as comments)',
        lang: 'kql',
        body: (s) => String.raw`// bytes sent from FS01 (10.20.40.11), by destination
CommonSecurityLog
| where TimeGenerated between (datetime(2026-12-12) .. datetime(2026-12-15))
| where SourceIP == "10.20.40.11"
| summarize GiB = round(sum(SentBytes) / 1073741824.0, 1) by DestinationIP
| top 3 by GiB
// 198.51.100.200   380.2    (MEGA storage, example address)

SecurityEvent
| where EventID == 4688 and NewProcessName endswith "rclone.exe"
| project TimeGenerated, Computer, CommandLine
` + (s.cmd ? String.raw`// 2026-12-13T04:04:10Z  FS01  rclone.exe copy \\FS01\HR mega:alder-hr --transfers 16 ...
// 2026-12-13T04:04:31Z  FS01  rclone.exe copy \\FS01\Finance mega:alder-fin --transfers 16 ...` : '// 2026-12-13T04:04:10Z  FS01  (empty: command-line auditing was off)\n// 2026-12-13T04:04:31Z  FS01  (empty)'),
        hl: [11, 12],
      },
    });

    q({
      q: 'Round 3 of the scoping loop flags svc_backup, which has signed in to FS01 from BK01 every night for years. What should the responders do?',
      choices: ['Ignore it: the sign-ins are a normal backup job', 'Reset its password and update the backup job, because BK01 was under the attacker\'s control', 'Delete the account so it cannot be misused'],
      a: 1,
      why: 'The sign-ins are normal, but the attacker controlled BK01, where svc_backup\'s credentials are used every night, and the DCSync copied its hash anyway. Resetting it and updating the job removes the risk without breaking backups.',
      hints: ['Normal behavior does not mean the password is still secret.', '', 'Deleting it breaks the nightly backup, which the county needs during recovery.'],
    });

    // ============================================================ chapter 4
    ch('Evidence: collect before you clean');

    const VOL = [
      ['Registers, cache', 'CPU state', ['off', 'wipe']],
      ['Routing table, ARP cache, process table, kernel statistics, memory', 'running svc64.exe and AnyDesk, open connections, keys in memory', ['off', 'wipe']],
      ['Temporary file systems', 'file systems held in memory', ['off', 'wipe']],
      ['Disk', 'encrypted files, svc64.exe, local event logs', ['wipe']],
      ['Remote logging and monitoring data', 'SIEM, firewall and VPN logs', []],
      ['Physical configuration, network topology', 'cabling, switch settings', []],
      ['Archival media', 'the offline backup copies', []],
    ];
    st({
      text: 'Collect evidence from the most volatile to the least: memory is gone at shutdown and the disk at reimaging, so the [[volatility|order of volatility]] decides what survives[^rfc3227].',
      title: 'What survives on FS01',
      state: { act: 'run' },
      controls: [{ k: 'act', type: 'choice', label: 'Responder', options: [['run', 'leaves it running, isolated'], ['off', 'shuts it down'], ['wipe', 'reimages it']] }],
      cap: (s) => ({
        run: 'Everything is still there. Collect a [[memimg|memory image]] first, then the disk.',
        off: 'Shutting down loses everything in memory, including the running encryptor and the AnyDesk session. RFC 3227 also warns that an attacker may have changed shutdown scripts to destroy evidence[^rfc3227].',
        wipe: 'Reimaging also destroys the disk: only logs kept elsewhere and the offline backups remain. A state agency must get approval before reimaging any system[^simm].',
      }[s.act]),
      draw: (f, s) => Table([['RFC 3227 order, most volatile first', 'On FS01', 'Kept?'], ...VOL.map((v) => [v[0], v[1], v[2].includes(s.act) ? 'lost' : 'kept'])],
        { colW: [190, 196, 54], size: 12, hi: Object.fromEntries(VOL.map((v, i) => [i + 1, v[2].includes(s.act) ? 'acc' : ''])) }),
      art: {
        title: 'RFC 3227, sections 2.1 and 2.2 (quoted)',
        lang: 'text',
        body: `When collecting evidence you should proceed from the volatile to the less volatile. Here is an example order of volatility for a typical system.
  - registers, cache
  - routing table, arp cache, process table, kernel statistics, memory
  - temporary file systems
  - disk
  - remote logging and monitoring data that is relevant to the system in question
  - physical configuration, network topology
  - archival media

Don't shutdown until you've completed evidence collection. Much evidence may be lost and the attacker may have altered the startup/shutdown scripts/services to destroy evidence.`,
      },
    });

    const COL = [
      ['Memory images of FS01, PKS-WS-114, DC01', 'what was running; live connections', 'Run a memory acquisition tool from a USB drive and write the image to that drive, never to the suspect disk. RFC 3227: "Don\'t trust the programs on the system."', '# run the acquisition tool from E:\\ (USB drive), output to E:\\IR\\FS01-mem.raw\nPS> Get-FileHash -Algorithm SHA256 E:\\IR\\FS01-mem.raw'],
      ['Windows event logs', 'sign-ins, new services, process starts', 'Export each log to a file, then hash the files.', String.raw`C:\> wevtutil epl Security E:\IR\FS01-Security.evtx
C:\> wevtutil epl System E:\IR\FS01-System.evtx
PS> Get-FileHash -Algorithm SHA256 E:\IR\*.evtx`],
      ['VPN gateway logs', 'when and from where each session came', 'Copy asa01\'s syslog files for December from the syslog server; they hold the 113039 and 722051 records that tie 10.20.250.14 to jlee.', '# copy asa01 syslog files for 2026-12-01 to 2026-12-14 from the syslog server to E:\\IR\\vpn\\'],
      ['Firewall logs', 'how much data left, and to where', 'Export now: in this example the firewall keeps only 7 days, so the logs from Friday disappear next Friday.', '# export fw01 logs for 2026-12-11 to 2026-12-14 to E:\\IR\\fw\\ today'],
      ['The encryptor, a ransom note, some encrypted files', 'which ransomware family; whether a decryptor exists', 'Federal partners may know a decryptor for the family; CISA advises asking them even if mitigation actions are possible[^srguide].', String.raw`PS> Get-FileHash -Algorithm SHA256 C:\Windows\svc64.exe, \\FS01\HR\README_ALDER.txt`],
      ['SIEM and EDR records', 'events copied off machines before logs were cleared', 'Export the SIEM\'s copy for the affected machines, from before the first login to now.', 'SecurityEvent\n| where TimeGenerated > datetime(2026-12-11)\n| where Computer in ("FS01", "BK01", "DC01", "PKS-WS-114")'],
    ];
    st({
      text: 'Each kind of evidence answers a different question; CISA asks for a system image and memory capture of a sample of affected machines, the relevant logs, and samples of any "precursor" malware that came before the ransomware[^srguide].',
      title: 'Click an item to see how it is collected (example)',
      state: { c: 0 },
      cap: (s) => COL[s.c][2],
      draw: (f, s) => Table([['Evidence', 'Answers'], ...COL.map((r, i) => [{ s: r[0], set: ['c', i] }, { s: r[1], set: ['c', i] }])], { colW: [230, 210], hi: { [s.c + 1]: 'acc' } }),
      art: { title: 'Commands (example paths; E: is the evidence drive)', lang: 'sh', body: (s) => COL[s.c][3] },
    });

    st({
      text: 'Logs that roll over delete the oldest evidence first: exporting {wait} after Monday 07:00, with a firewall that keeps {fw}, leaves {fwPct}% of the 52-hour intrusion in the firewall log and {dcPct}% in DC01\'s Security log.',
      title: 'Share of the intrusion still on record when the logs are exported (example retention)',
      state: { wait: 0, fw: 7 },
      controls: [
        { k: 'wait', type: 'range', min: 0, max: 10, step: 1, label: 'Export the logs after', fmt: (v) => v + (v === 1 ? ' day' : ' days') },
        { k: 'fw', type: 'range', min: 1, max: 30, step: 1, label: 'Firewall keeps logs for', fmt: (v) => v + (v === 1 ? ' day' : ' days') },
      ],
      calc: (s) => {
        const at = 61 + 24 * s.wait, pct = (h) => Math.round((Math.max(0, 52 - Math.max(0, at - h)) / 52) * 100);
        return { fwPct: pct(24 * s.fw), vpnPct: pct(24 * 90), dcPct: pct(24 * 4) };
      },
      cap: 'Missing logs were the second most common contributing problem in Sophos\'s 2025 cases, and retention problems doubled from the year before, a rise driven largely by firewalls that kept logs for 7 days by default, or even 24 hours[^sophos]. CISA asks responders to preserve evidence that is "highly volatile in nature—or limited in retention", such as data in firewall log buffers[^srguide].',
      draw: (f, s) => Bars([
        { label: 'Firewall', v: s.fwPct, text: s.fwPct + '%', cls: s.fwPct < 100 ? 'acc' : 'blu' },
        { label: 'VPN gateway (90 days)', v: s.vpnPct, text: s.vpnPct + '%', cls: 'blu' },
        { label: 'DC01 Security log (4 days)', v: s.dcPct, text: s.dcPct + '%', cls: s.dcPct < 100 ? 'acc' : 'blu' },
      ], { width: 220, max: 100 }),
      art: {
        title: 'retention.py (live)',
        lang: 'py',
        body: (s) => `wait = ${s.wait}   # days after Monday 07:00 before the logs are exported
fw = ${s.fw}   # days the firewall keeps its logs

# hours after the first VPN login (Friday 18:04); the intrusion ran from hour 0 to hour 52
export_at = 61 + 24 * wait                        # Monday 07:00 is hour 61
keeps = {"firewall": 24 * fw, "VPN gateway": 24 * 90, "DC01 Security log": 24 * 4}
for name, hours in keeps.items():
    oldest = max(0, export_at - hours)            # older records are already overwritten
    print(f"{name}: {max(0, 52 - oldest) / 52:.0%} of the intrusion on record")
# prints:
# firewall: ${s.fwPct}% of the intrusion on record
# VPN gateway: ${s.vpnPct}% of the intrusion on record
# DC01 Security log: ${s.dcPct}% of the intrusion on record`,
        hl: [0, 1],
      },
    });

    const H41 = 'cee5eccca3c8a8361071bfbe1957f647bc1b8985874892497af671cb7b301bea', H42 = '4082722c469ff096da035957bc516add9d3da60062cac98be5ed7c7f566a3ca8';
    const short = (h) => h.slice(0, 12) + '…' + h.slice(-4);
    st({
      text: 'A [[custody|chain-of-custody]] record lists who collected each item, when, and who has held it since; RFC 3227 also advises a checksum at collection, such as a [[sha256]] hash, and recomputing it later shows the copy is unchanged[^rfc3227].',
      title: 'Chain-of-custody form (example)',
      state: { edit: false },
      controls: [{ k: 'edit', type: 'toggle', label: 'Someone changes one character in the file' }],
      cap: (s) => (s.edit ? 'One changed character gives a completely different hash, so the change shows, whether it was deliberate or an accident.' : 'The hash today matches the one recorded at collection, so the file is the one collected on Monday.'),
      draw: (f, s) => Doc('Evidence item 7: FS01-Security.evtx', [
        'Collected Mon 2026-12-14 10:41 PST from FS01 (isolated, running)',
        'Collected by: Alder County IT security analyst (example)',
        { s: 'SHA-256 at collection: ' + short(H41), mono: true },
        'Transferred 15:10 PST to an outside forensic firm; both signed',
        { s: 'SHA-256 today:         ' + short(s.edit ? H42 : H41), mono: true, cls: s.edit ? 'acc' : 'blu' },
        { s: s.edit ? 'Result: does not match' : 'Result: matches', b: true, cls: s.edit ? 'acc' : 'blu' },
      ], { width: 440, icon: 'doc', tag: 'example', tagCls: 'ink' }),
      art: {
        title: 'hash.py (Python 3, standard library)',
        lang: 'py',
        body: (s) => `import hashlib

image = b"FS01 Security log export, 2026-12-14 ${s.edit ? '10:42' : '10:41'}"   # stands in for the file
print(hashlib.sha256(image).hexdigest())
# prints: ${s.edit ? H42 : H41}`,
        hl: [2, 4],
      },
    });

    q({
      q: 'FS01 is isolated and still running. Which do you collect first?',
      choices: ['A full disk image', 'A memory image', 'A copy of the offline backups'],
      a: 1,
      why: 'Memory is the most volatile: it is lost at the first shutdown, crash or reboot, and it holds what the disk does not, such as the running encryptor and live connections. The disk and the backups keep.',
      hints: ['The disk survives a reboot; memory does not.', '', 'The offline backups are the least volatile evidence of all.'],
    });

    // ============================================================ chapter 5
    ch('Who to tell, and the ransom question');

    const NOTE = {
      county: [
        ['FBI field office, or IC3', 'right away (voluntary)', 'phone the field office; ic3.gov'],
        ['CISA', 'right away (voluntary)', 'cisa.gov/report or 1-844-729-2472'],
        ['Cal-CSIC, the state cyber center', 'right away (voluntary)', '(916) 636-2997 or its online portal'],
        ['Insurer and lawyers', 'as the policy requires', 'the policy\'s claims line'],
        ['Board, county executive, PIO', 'first hours', 'phone bridge, then briefings'],
        ['Residents whose data was taken', 'most expedient time possible', 'letter titled "Notice of Data Breach"'],
        ['California Attorney General', 'if over 500 residents', 'a sample copy of the notice'],
      ],
      state: [
        ['Cal-CSIRS report', 'immediately', 'reaches OIS, Cal-CSIC and the CHP'],
        ['Cal-CSIRS updates', 'every 48 hours', 'until the incident is closed'],
        ['Approval before reimaging', 'before any rebuild', 'Cal-CSIC, or the CHP if it asks'],
        ['FBI and CISA', 'right away', 'as for a county'],
        ['OIS review of breach notices', 'before they are sent', 'per SIMM 5340-C'],
        ['Residents, Attorney General', 'as for a county', 'Civil Code 1798.29'],
        ['Post-incident report', 'at closure', 'timeline, scope, impact, root cause, fixes, cost'],
      ],
    };
    st({
      text: 'Who must be told depends on who you are: a county reports to the FBI, CISA and the state voluntarily but owes residents a breach notice under Civil Code 1798.29, while a state agency must also report in [[calcsirs|Cal-CSIRS]] immediately and update it every 48 hours[^civ][^simm].',
      title: 'Notifications for a ransomware attack with stolen personal data',
      state: { who: 'county' },
      controls: [{ k: 'who', type: 'choice', label: 'The victim is', options: [['county', 'a county (Alder)'], ['state', 'a state agency']] }],
      cap: (s) => (s.who === 'county'
        ? 'Residents get notice "in the most expedient time possible and without unreasonable delay", which may wait if law enforcement says notice would impede its investigation; the law counts counties as agencies[^civ]. The FBI, [[ic3|IC3]] and CISA routes are from CISA\'s guide[^srguide]; the state line is Cal-CSIC\'s[^calcsic].'
        : 'A state agency follows [[simm|SIMM 5340-A]]: a report outside Cal-CSIRS does not count, and [[ois|OIS]] reviews notices to residents before they go out[^simm].'),
      draw: (f, s) => Table([['Who', 'When', 'How'], ...NOTE[s.who]], { colW: [170, 140, 150], size: 12, hi: s.who === 'county' ? { 6: 'acc', 7: 'acc' } : { 1: 'acc', 2: 'acc', 3: 'acc' } }),
      art: {
        title: 'Title and headings the breach notice must use, Civil Code 1798.29(d)(1)',
        lang: 'text',
        body: `Notice of Data Breach
What Happened
What Information Was Involved
What We Are Doing
What You Can Do
For More Information`,
      },
    });

    const HIVE = [
      { t: 'Jun 2021', s: 'Hive starts attacking', sub: 'More than 1,500 victims in over 80 countries, including hospitals and school districts' },
      { t: 'Jul 2022', s: 'The FBI gets inside Hive\'s network', sub: 'and captures its decryption keys' },
      { t: '2022–23', s: 'Keys go to victims', sub: 'Over 300 to victims under attack, over 1,000 to earlier victims' },
      { t: 'Jan 26, 2023', s: 'Hive\'s servers and websites seized', sub: 'With German and Dutch police' },
    ];
    st({
      text: 'Calling the FBI early can bring a decryption key: after getting inside the Hive ransomware group\'s network in July 2022, the FBI handed out its keys for six months before seizing the group\'s servers[^hive][^srguide].',
      title: 'The FBI and the Hive ransomware group',
      frames: [
        { cap: 'Hive gets in through, among other routes, single-factor logins to remote desktop and VPNs, the same opening as at Alder County[^hive].', ms: 3000 },
        { cap: 'July 2022: the FBI penetrates Hive\'s computer networks and captures its decryption keys[^hive].', ms: 2800 },
        { cap: 'Victims who got a key did not have to pay; the Justice Department puts the ransom demands they avoided at $130 million[^hive].', ms: 2800 },
        { cap: 'January 2023: the Justice Department announces the seizure of the servers and websites Hive used to talk with its members[^hive].', ms: 3000 },
      ],
      draw: (f) => Timeline(HIVE, { upto: f, on: f, width: 460 }),
      art: {
        title: 'From CISA\'s ransomware checklist (quoted)',
        lang: 'text',
        body: 'Consult federal law enforcement, even if mitigation actions are possible, regarding possible decryptors available, as security researchers may have discovered encryption flaws for some ransomware variants and released decryption or other types of tools.',
      },
    });

    const PAY = {
      none: { rows: ['rebuilt from clean images and offline copies: weeks', 'may be published', 'none', 'still required', 'removed by the response'], cap: 'Most victims do not pay: 69% of ransomware victims in Verizon\'s 2026 data[^dbir], and nearly 80% of the incidents Coveware handled in the third quarter of 2026 were resolved without payment[^coveware].' },
      decrypt: { rows: ['maybe faster, but OFAC: "there is no guarantee"', 'may still be published', 'a civil penalty if the group is sanctioned, even unknowingly', 'still required', 'still there: paying does not remove them'], cap: 'OFAC "may impose civil penalties for sanctions violations based on strict liability", even if the payer "did not know or have reason to know"[^ofac]. The median payment in Coveware\'s cases that quarter was $400,000[^coveware].' },
      delete: { rows: ['not addressed: rebuild anyway', 'deletion cannot be verified', 'a civil penalty if the group is sanctioned, even unknowingly', 'still required', 'still there: paying does not remove them'], cap: 'Coveware: "threat actors\' promises to delete stolen data cannot be verified", and a leak of one group\'s chats named victims who had paid to keep their incident out of the public domain[^coveware].' },
    };
    st({
      text: 'Paying a ransom does not end the incident: the county still rebuilds, still notifies the people whose data was taken, and risks a federal sanctions penalty if the group turns out to be sanctioned[^ofac][^coveware].',
      title: 'What each choice gets the county',
      state: { pay: 'none' },
      controls: [{ k: 'pay', type: 'choice', label: 'The county', options: [['none', 'does not pay'], ['decrypt', 'pays for a decryptor'], ['delete', 'pays to have data deleted']] }],
      cap: (s) => PAY[s.pay].cap,
      draw: (f, s) => Table([['Question', 'Result'], ...['Servers back?', 'Stolen files?', 'Sanctions risk', 'Breach notices?', 'Attacker\'s back doors?'].map((qq, i) => [qq, PAY[s.pay].rows[i]])],
        { colW: [140, 260], hi: s.pay === 'none' ? {} : { 3: 'acc', 5: 'acc' } }),
      art: {
        title: 'OFAC advisory of September 21, 2021 (quoted)',
        lang: 'text',
        body: 'OFAC may impose civil penalties for sanctions violations based on strict liability, meaning that a person subject to U.S. jurisdiction may be held civilly liable even if such person did not know or have reason to know that it was engaging in a transaction that was prohibited under sanctions laws and regulations administered by OFAC.',
      },
    });

    const STMT = {
      draft: [
        ['A sophisticated cyberattack hit county systems early Monday.', 'acc', '"Sophisticated" is unverified and sounds like an excuse; the attack also started before Monday.'],
        ['No personal information was accessed.', 'acc', 'Not known, and the firewall already shows 380 GiB leaving. Taking it back later costs more trust than saying "we are investigating".'],
        ['The attack was carried out by a well-known ransomware gang.', 'acc', 'Attribution is not confirmed, and naming the group gives it publicity it wants.'],
        ['All systems will be restored by Wednesday.', 'acc', 'Recovery usually takes weeks, and a missed date becomes news.'],
        ['Call 911 as usual: emergency calls are answered.', '', 'Right: the most useful line for residents.'],
        ['Next update: 5 p.m. today at alder-county.example/update.', '', 'Right: a time and a place for the next update.'],
      ],
      final: [
        ['On Monday morning Alder County found a cybersecurity incident affecting county computer systems.', 'blu', 'Only what is confirmed: what, when found, what is affected.'],
        ['To contain it and preserve evidence, the county has taken many systems offline. Online payments and some offices are unavailable.', 'blu', 'Explains the outage residents see, in the words Suisun City used[^suisun].'],
        ['The county is working with the FBI, CISA and Cal OES.', 'blu', 'Shows the response is serious without giving details an attacker could use.'],
        ['We are investigating whether personal information was taken and will notify anyone affected.', 'blu', 'True now, and stays true whatever the investigation finds.'],
        ['Call 911 as usual: emergency calls are answered and deputies are responding.', '', 'The most useful line for residents.'],
        ['Be wary of calls or emails claiming to be the county and asking for payments or passwords.', 'blu', 'Criminals use public incidents as cover for fraud.'],
        ['Next update: 5 p.m. today at alder-county.example/update.', '', 'A time and a place for the next update.'],
      ],
    };
    st({
      text: 'The first public statement should say only what is confirmed, explain what residents will notice and what to do, and promise the next update; guesses about stolen data or restore dates may have to be taken back.',
      title: 'The county\'s first statement, Monday noon (example)',
      state: { ver: 'draft', row: 1 },
      controls: [{ k: 'ver', type: 'choice', label: 'Version', options: [['draft', 'first draft'], ['final', 'revised']] }],
      cap: (s) => { const R = STMT[s.ver]; return 'Click a line. ' + R[Math.min(s.row, R.length - 1)][2]; },
      draw: (f, s) => Doc('Alder County: cybersecurity incident', STMT[s.ver].map((r, i) => ({ s: r[0], cls: r[1] || (i === Math.min(s.row, STMT[s.ver].length - 1) ? 'blu' : ''), set: ['row', i], b: i === Math.min(s.row, STMT[s.ver].length - 1) })), { width: 400, icon: 'gov', tag: s.ver === 'draft' ? 'first draft' : 'revised', tagCls: s.ver === 'draft' ? 'acc' : 'blu' }),
    });

    q({
      q: 'A supervisor asks: "If we pay and the group later turns out to be on a sanctions list, are we safe because we did not know?"',
      choices: ['Yes: penalties require knowing the group was sanctioned', 'No: OFAC can impose civil penalties on strict liability, though an early, complete report to law enforcement or CISA and full cooperation count in the payer\'s favor', 'Yes, as long as the insurer makes the payment'],
      a: 1,
      why: 'OFAC\'s 2021 advisory says a person may be held civilly liable even without knowing the transaction was prohibited. It treats a self-initiated, timely and complete report to law enforcement or CISA, and full cooperation, as mitigating factors.',
      hints: ['That is exactly what "strict liability" rules out.', '', 'The advisory names cyber insurers among the companies that may risk violating OFAC rules by facilitating payments.'],
    });

    // ============================================================ chapter 6
    ch('Recovery: restore, rebuild identity, learn');

    const RP = [
      { t: 'Sat Nov 21', lost: '22.9', back: [], d: '2026, 11, 21' },
      { t: 'Sat Nov 28', lost: '15.9', back: [], d: '2026, 11, 28' },
      { t: 'Sat Dec 5', lost: '8.9', back: [], d: '2026, 12, 5' },
      { t: 'Sat Dec 12', lost: '1.9', back: ['the itadmin account (Domain Admin)'], d: '2026, 12, 12' },
    ];
    st({
      text: 'Choosing a [[restorepoint|restore point]] is a trade: the {cp} copy loses {lost} days of work and brings back {backs}; and restoring never changes a stolen password, so every password is reset after any restore.',
      title: 'Weekly offline copies, made Saturdays at 01:00 (example)',
      state: { rp: 2 },
      controls: [{ k: 'rp', type: 'range', min: 0, max: 3, step: 1, label: 'Restore from', fmt: (v) => RP[v].t }],
      calc: (s) => ({ cp: RP[s.rp].t, lost: RP[s.rp].lost, backs: RP[s.rp].back.length ? list(RP[s.rp].back) : 'nothing the attacker added' }),
      cap: (s) => (s.rp === 3 ? 'The newest copy was made 7 hours after the break-in, so restoring it brings back the attacker\'s own Domain Admin account.' : 'This copy predates the break-in on Friday, December 11, so it is clean of the attacker\'s additions, but almost every hash in it is one the attacker already holds.'),
      draw: (f, s) => Table([['Offline copy', 'Work lost', 'Brings back'], ...RP.map((r, i) => [{ s: r.t, set: ['rp', i] }, { s: r.lost + ' days', set: ['rp', i] }, { s: r.back.length ? r.back.join('; ') : 'nothing the attacker added', set: ['rp', i] }])],
        { colW: [110, 90, 250], hi: { [s.rp + 1]: s.rp === 3 ? 'acc' : 'blu' } }),
      art: {
        title: 'restore.py (live)',
        lang: 'py',
        body: (s) => `from datetime import datetime

encrypted = datetime(2026, 12, 13, 22, 4)        # Sunday 22:04 PST
planted = {                                       # what the attacker added, and when (PST)
    "the itadmin account (Domain Admin)": datetime(2026, 12, 11, 23, 5),
    "AnyDesk on FS01": datetime(2026, 12, 12, 5, 15),
}
restore_point = datetime(${RP[s.rp].d}, 1, 0)     # weekly offline copy, Saturday 01:00

lost = (encrypted - restore_point).total_seconds() / 86400
print(f"work lost: {lost:.1f} days")
for thing, when in planted.items():
    if when < restore_point:
        print("comes back with the copy:", thing)
# prints:
# work lost: ${RP[s.rp].lost} days${RP[s.rp].back.map((b) => '\n# comes back with the copy: ' + b).join('')}`,
        hl: [7],
      },
    });

    const IDN = [
      ['krbtgt', '1', 'reset twice, 10 hours apart', 'little with the 10-hour wait, because tickets made before the first reset expire before the second; Microsoft\'s field team has seen some non-Windows clients unable to get new tickets until their old ones expire[^krbfaq].', 'reset in Active Directory Users and Computers (View > Advanced Features > Users > krbtgt > Reset Password), wait 10 hours, reset again'],
      ['Admin accounts', '9', 'new accounts made from a clean admin workstation; old ones disabled', 'admin tools and scripts, until they use the new accounts.', String.raw`PS> Disable-ADAccount -Identity adm_rgarcia`],
      ['Service accounts', '85', 'new random password, then update each program that uses the account', 'each program that uses the account, such as the backup job, until it has the new password.', String.raw`PS> Set-ADAccountPassword -Identity svc_backup -Reset -NewPassword (Read-Host -AsSecureString "New password")
C:\> sc.exe config AlderBackup obj= "ALDER\svc_backup" password= "<new password>"`],
      ['User accounts', '2,400', 'new random password, then the user chooses one at next sign-in', 'staff cannot sign in until they get a temporary password, and the help desk must check who each caller is.', String.raw`PS> Set-ADAccountPassword -Identity jlee -Reset -NewPassword (Read-Host -AsSecureString "Temporary password")
PS> Set-ADUser -Identity jlee -ChangePasswordAtLogon $true`],
      ['Computer accounts', '2,950', 'reset each machine\'s account password, or rebuild the machine', 'a machine whose reset fails loses its trust with the domain until it is rejoined.', String.raw`PS> Reset-ComputerMachinePassword   # run on each computer`],
    ];
    st({
      text: 'After a [[dcsync|DCSync]] every [[hash|password hash]] in the domain is in the attacker\'s hands, so rebuilding identity means new passwords for five kinds of account, each with its own reset method and its own thing that breaks[^srguide][^krbtgt].',
      title: 'Click a kind of account (example counts)',
      state: { k: 3 },
      cap: (s) => `How to reset: ${IDN[s.k][2]}. What breaks: ${IDN[s.k][3]}`,
      draw: (f, s) => Table([['Account kind', 'How many'], ...IDN.map((r, i) => [{ s: r[0], set: ['k', i] }, { s: r[1], set: ['k', i], mono: true }])], { colW: [220, 110], hi: { [s.k + 1]: 'acc' } }),
      art: { title: 'Commands (example)', lang: 'sh', body: (s) => IDN[s.k][4] },
      note: 'CISA advises issuing the password resets once the environment has been fully cleaned and rebuilt[^srguide]; Alder County starts them once every known way in is closed and the domain controllers are clean, so the attacker cannot collect the new passwords.',
    });

    const WCOL = [['Clean domain controllers'], ['krbtgt reset twice', 'Backup server'], ['Sheriff dispatch (CAD)', 'Payroll', 'Court e-filing', 'Email']];
    const WDEP = [[0, 0, 1, 0], [0, 0, 1, 1], [1, 0, 2, 0], [1, 1, 2, 0], [1, 0, 2, 1], [1, 1, 2, 1], [1, 0, 2, 2], [1, 1, 2, 2], [1, 0, 2, 3]];
    const WAVE = (f) => {
      const bw = 124, bh = 40, gx = 34, gy = 14, H4 = 4 * bh + 3 * gy;
      const bx = (c) => c * (bw + gx), by = (c, r) => (H4 - (WCOL[c].length * bh + (WCOL[c].length - 1) * gy)) / 2 + r * (bh + gy);
      const cls = (c) => (c < f ? 'blu' : c === f ? 'acc pop' : 'off');
      return V([
        Raw(3 * bw + 2 * gx, H4, (x, y) => {
          let o = '';
          for (const [c1, r1, c2, r2] of WDEP) {
            const on = c2 === f;
            o += `<path d="M${x + bx(c1) + bw + 2} ${y + by(c1, r1) + bh / 2} L${x + bx(c2) - 4} ${y + by(c2, r2) + bh / 2}" class="ln ${on ? 'acc' : ''}" marker-end="url(#${on ? 'cbA' : 'cbN'})"${on ? '' : ' style="opacity:.45"'}/>`;
          }
          WCOL.forEach((col, c) => col.forEach((nm, r) => { o += Box(nm, { w: bw, h: bh, size: 12, wrap: bw - 12, cls: cls(c) }).d(x + bx(c), y + by(c, r)); }));
          return o;
        }),
        H(['Wave 1', 'Wave 2', 'Wave 3'].map((w, c) => Fixed(T(w, { size: 12, cls: c === f ? 'accT bold' : 'dim' }), bw + (c < 2 ? gx : 0), 18)), { gap: 0 }),
      ], { gap: 8, align: 'left' });
    };
    st({
      text: 'Recovery runs in waves set by dependencies: nothing can sign in until there are clean [[dc|domain controllers]], and CISA advises restoring first the systems critical for health and safety, along with the systems they depend on[^srguide].',
      title: 'Recovery waves (example)',
      frames: [
        { cap: 'Wave 1: build new domain controllers on a clean, isolated network, from standard images.', hl: [3, 20], ms: 3000 },
        { cap: 'Wave 2: reset krbtgt twice, and rebuild the backup server so restores can begin.', hl: [4, 5, 21], ms: 3000 },
        { cap: 'Wave 3: sheriff dispatch first, then payroll, court e-filing and email. NIST notes that recovery often takes weeks or months[^nist].', hl: [6, 7, 8, 9, 22], ms: 3400 },
      ],
      draw: (f) => WAVE(f),
      art: {
        title: 'waves.py (Python 3, standard library)',
        lang: 'py',
        body: `from graphlib import TopologicalSorter

needs = {  # system: what must be clean and running first (Alder County example)
    "clean domain controllers": [],
    "krbtgt reset twice": ["clean domain controllers"],
    "backup server": ["clean domain controllers"],
    "sheriff dispatch (CAD)": ["krbtgt reset twice", "backup server"],
    "payroll": ["krbtgt reset twice", "backup server"],
    "court e-filing": ["krbtgt reset twice", "backup server"],
    "email": ["krbtgt reset twice"],
}
ts = TopologicalSorter(needs)
ts.prepare()
wave = 1
while ts.is_active():
    ready = sorted(ts.get_ready())
    print(f"wave {wave}: " + ", ".join(ready))
    ts.done(*ready)
    wave += 1
# prints:
# wave 1: clean domain controllers
# wave 2: backup server, krbtgt reset twice
# wave 3: court e-filing, email, payroll, sheriff dispatch (CAD)`,
      },
      note: 'Sorted alphabetically within a wave; the county still chooses which wave-3 system to bring up first, and dispatch comes first because lives depend on it.',
    });

    const LL = [
      ['The VPN accepted a password alone', 'MFA on every remote access login', 'at hour 0, the stolen password alone opened the VPN.', 'IT security, 2027-01-15'],
      ['Desktop users were local administrators', 'Remove local admin rights; turn on LSA protection', 'at hour 3.5, jlee\'s rights let the attacker copy LSASS memory.', 'Desktop team, 2027-02-28'],
      ['The help desk signed in to desktops as Domain Admins', 'Separate desktop-only admin accounts', 'at hour 3.5, a Domain Admin\'s hash was waiting in that memory.', 'IT security, 2027-01-31'],
      ['No alarm when Domain Admins changed', 'Alert on event 4728 for Domain Admins', 'at hour 5, itadmin joined Domain Admins unnoticed.', 'SIEM team, 2027-01-15'],
      ['Command-line auditing and SIEM forwarding on only some servers; firewall logs kept 7 days', 'Command-line auditing on every server; send all server logs to the SIEM; keep firewall logs 90 days', 'from hour 26 to 40, the story could be rebuilt only from the servers that happened to forward their logs.', 'SIEM team, 2027-03-31'],
      ['Backups deletable with a domain account', 'Keep offline or immutable copies, managed outside the domain', 'at hour 40, the backups on BK01 were deleted; only the offline copies survived.', 'Infrastructure, 2027-03-31'],
    ];
    st({
      text: 'A lessons-learned review turns each cause into a dated fix with an owner; NIST SP 800-61 Rev. 3 files this under Improvement (ID.IM), which feeds every other part of the security program[^nist].',
      title: 'Click a cause (example corrective action plan)',
      state: { l: 0 },
      cap: (s) => `Fix: ${LL[s.l][1]}. In the intrusion, ${LL[s.l][2]} The [[@intrusion|intrusion lesson]] shows each stage.`,
      draw: (f, s) => Table([['Cause', 'Fix'], ...LL.map((r, i) => [{ s: r[0], set: ['l', i] }, { s: r[1], set: ['l', i] }])], { colW: [210, 240], size: 12, hi: { [s.l + 1]: 'acc' } }),
      art: {
        title: 'Corrective action plan, from the after-action report (example)',
        lang: 'text',
        body: LL.map((r, i) => `${i + 1}. ${r[1]}  (owner and due date: ${r[3]})`).join('\n'),
        hl: (s) => [s.l],
      },
    });

    q({
      q: 'The recovery lead wants to restore DC01 from the December 12 copy because it loses the least work. What else must happen?',
      choices: ['Nothing: a copy from before the encryption is clean', 'Remove itadmin, which the copy brings back, and reset every password including krbtgt twice, because the copy holds the stolen hashes', 'Use the November 21 copy instead, which makes the password resets unnecessary'],
      a: 1,
      why: 'The December 12 copy was made after the attacker created itadmin, so it brings the account back. Every copy holds the password hashes the attacker took on Friday, or older ones for the few passwords changed since, so resets are needed whatever copy is used.',
      hints: ['The encryption was Sunday, but the break-in was Friday.', '', 'An older copy avoids itadmin, but its passwords are still the ones the attacker stole.'],
    });

    // ============================================================ chapter 7 (detail)
    ch('The frameworks and rules behind the playbook', { detail: true });

    const CSF = [
      ['Govern (GV)', 'Preparation', 'the organization\'s cybersecurity risk strategy, expectations and policy are set', 'who may declare an incident, and who decides on a ransom'],
      ['Identify (ID)', 'Preparation; Improvement (ID.IM) in every phase', 'the organization\'s current cybersecurity risks are understood', 'the critical asset list that put dispatch first; the corrective action plan'],
      ['Protect (PR)', 'Preparation', 'safeguards to manage those risks are used', 'MFA, LSA protection and offline backups'],
      ['Detect (DE)', 'Detection and Analysis', 'possible attacks and compromises are found and analyzed', 'the ransom notes, then scoping'],
      ['Respond (RS)', 'Containment, Eradication and Recovery', 'actions regarding a detected incident are taken', 'isolation, disabling accounts, notifications'],
      ['Recover (RC)', 'Containment, Eradication and Recovery', 'assets and operations affected by an incident are restored', 'the recovery waves'],
    ];
    st({
      text: '[[sp80061]] builds its guidance on the six functions of the [[csf]] instead of the old four-phase lifecycle: Govern, Identify and Protect prepare, Detect, Respond and Recover handle the incident, and improvement runs through all of them; organizations may still use any model that suits them[^nist].',
      title: 'Click a CSF 2.0 function',
      state: { fn: 4 },
      cap: (s) => `${CSF[s.fn][0]}: ${CSF[s.fn][2]}. At Alder County: ${CSF[s.fn][3]}.`,
      draw: (f, s) => Table([['CSF 2.0 function', 'Old phase (Rev. 2)'], ...CSF.map((r, i) => [{ s: r[0], set: ['fn', i], b: true }, { s: r[1], set: ['fn', i] }])], { colW: [170, 270], hi: { [s.fn + 1]: 'acc' } }),
      art: {
        title: 'SP 800-61 Rev. 3, Table 1: old phases and CSF 2.0 functions',
        lang: 'text',
        body: `Preparation                              -> Govern, Identify, Protect
Detection and Analysis                   -> Detect, Identify (Improvement)
Containment, Eradication and Recovery    -> Respond, Recover, Identify (Improvement)
Post-Incident Activity                   -> Identify (Improvement)`,
        hl: (s) => (s.fn <= 2 ? [0] : s.fn === 3 ? [1] : [2]),
      },
    });

    const SIMMT = [
      { t: 'At once', s: 'Report the incident in Cal-CSIRS', sub: 'The report reaches OIS, Cal-CSIC and the CHP\'s Computer Crimes Investigation Unit' },
      { t: 'Before rebuilding', s: 'Get approval before reimaging any system', sub: 'From Cal-CSIC, or from the CHP if it asks' },
      { t: 'Every 48 hours', s: 'Update the Cal-CSIRS report', sub: 'Unless OIS sets another schedule' },
      { t: 'Before mailing', s: 'OIS reviews notices to residents', sub: 'Under SIMM 5340-C' },
      { t: 'At closure', s: 'File a post-incident report', sub: 'Timeline, scope, impact, root cause, corrective actions and financial loss' },
    ];
    st({
      text: 'State agencies run on a stricter clock than counties: under [[simm|SIMM 5340-A]] they must report in [[calcsirs|Cal-CSIRS]] immediately, update the report every 48 hours, and get approval before reimaging any system[^simm].',
      title: 'If a state agency were in Alder County\'s place',
      frames: SIMMT.map((e, i) => ({ cap: ['Reports made any other way are not an acceptable substitute for Cal-CSIRS[^simm].', 'The approval rule protects the evidence that reimaging would destroy[^simm].', 'If the response runs past 10 business days, the new closure date goes into Cal-CSIRS[^simm].', 'Breach notices to residents still follow Civil Code 1798.29, with OIS review first[^simm][^civ].', 'OIS approves the closure; fixes that cannot be finished right away go into the agency\'s Risk Register and Plan of Action and Milestones[^simm].'][i], ms: 3000 })),
      draw: (f) => Timeline(SIMMT, { upto: f, on: f, width: 460 }),
    });

    const PUB = 'public health or safety, national or economic security, foreign relations, civil liberties or public confidence';
    const SEV = [
      ['0', 'Steady state', 'unsubstantiated or inconsequential', 'an unsubstantiated or inconsequential event; routine watch and warning'],
      ['1', 'Low', 'unlikely to affect the public', 'unlikely to affect ' + PUB],
      ['2', 'Medium', 'may affect the public', 'may affect ' + PUB],
      ['3', 'High', 'likely demonstrable effect', 'likely to have a demonstrable effect on ' + PUB + '; federal involvement possible'],
      ['4', 'Severe', 'likely significant effect', 'likely to have a significant effect on public health or safety, national or economic security, foreign relations or civil liberties'],
      ['5', 'Emergency', 'imminent threat', 'an imminent threat to wide-scale critical infrastructure services, state government security or the lives of Californians'],
    ];
    st({
      text: 'California\'s [[esf18|cyber emergency plan]] grades incidents from level 0 to level 5 by their likely effect on public safety, security and public confidence, and the level sets how much of the state\'s emergency structure joins the response[^esf18].',
      title: 'Click a severity level (CA-ESF 18, summarized)',
      state: { lv: 3 },
      cap: (s) => `Level ${s.lv}, ${SEV[s.lv][1]}: ${SEV[s.lv][3]}.` + (s.lv === 3 ? ' Alder County\'s case fits here in this example\'s judgment: 911 dispatch had to move and residents\' data was stolen, but lives were not at imminent risk.' : ''),
      draw: (f, s) => Table([['Level', 'Name', 'Likely effect'], ...SEV.map((r, i) => [{ s: r[0], mono: true, set: ['lv', i] }, { s: r[1], set: ['lv', i], b: true }, { s: r[2], set: ['lv', i] }])], { colW: [56, 116, 230], hi: { [s.lv + 1]: s.lv >= 3 ? 'acc' : 'blu' } }),
      note: 'A city or county can also proclaim a local emergency, as Suisun City did under Government Code 8630, to get emergency support quickly and recover its costs[^suisun].',
    });

    q({
      q: 'Tuesday 13:00, hour 30 of the response. A reporter asks the county\'s PIO: "Was residents\' personal data stolen?" The team knows 380 GiB went to a cloud storage account but has not yet listed the files. What should the PIO say?',
      a: 'Something like: "We know data was copied from one of our file servers. We are working with the FBI and CISA to identify exactly what was taken, and we will notify every person whose personal information was involved, as state law requires. The next update is at 5 p.m." It confirms what is known (data left), does not guess at what is not (whose data), does not deny, and commits to notification and a next update.',
      why: 'Denying too early ("no personal data was accessed") is the mistake most likely to have to be taken back; Civil Code 1798.29 requires notice once personal information is reasonably believed to have been taken.',
    });
  },
});
