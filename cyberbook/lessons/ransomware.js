// Ransomware and extortion: the business, the cryptography, backups, the decision to pay, and the 2026 numbers.
LESSON({
  id: 'ransomware',
  track: 'threats',
  title: 'Ransomware and extortion',
  minutes: 35,
  card: 'Who gets paid, why victims cannot decrypt, why backups fail, and how to decide about paying.',
  summary: 'How the ransomware business splits the money, how the encryption locks files, which backups survive, how long recovery takes, and what federal guidance says about paying.',
  keyPoints: [
    'Ransomware is a business with separate jobs: [[iab|access brokers]] sell a way in, [[affiliate|affiliates]] break in and extort, and developers rent out the encryptor for a share of each ransom (20% for LockBit)[^lockbit].',
    'Most attackers copy data out before encrypting ([[dblx]]), so restoring from backup ends the outage but not the threat to publish: BlackFog found confirmed data theft in 345 of the 353 attacks publicly reported in Q3 2026[^blackfog].',
    'Encryptors such as Akira\'s lock files with a fast cipher and lock the cipher\'s keys with the attacker\'s public key, so unless the encryptor has a flaw, the files stay locked without the private key or a backup[^cisaakira].',
    'Attackers go after backups (99% of state and local government victims in a 2024 Sophos survey said they tried), so keep at least one copy that is [[immutable|immutable]], offline or managed with separate credentials, and only a tested restore proves it works[^sophosbk][^cisaguide].',
    'The US government strongly discourages paying: paying a sanctioned person can violate [[ofac]] rules even unknowingly, and paying does not guarantee a working key or deletion of stolen data[^ofac][^cisaguide].',
    'Counts of victims on [[leaksite|leak sites]] are claims: for every attack publicly reported in Q3 2026, BlackFog counted more than seven leak-site claims that had not been publicly reported or independently verified[^blackfog].',
  ],
  defs: {
    raas: ['ransomware as a service', 'business model', 'An arrangement in which a developer writes the encryptor, runs the payment and leak sites, and rents them to affiliates who carry out attacks, in exchange for a share of each ransom. LockBit\'s developer took 20% of each payment.'],
    affiliate: ['affiliate', 'criminal role', 'A criminal or crew that rents a ransomware brand\'s encryptor and leak site, breaks into victims, steals data, encrypts systems and negotiates the ransom, keeping most of the payment (80% in LockBit\'s case).'],
    leaksite: ['leak site', 'attacker website', 'A website, usually reachable only over Tor, where a ransomware group lists victims and publishes their stolen files if they do not pay. A listing is the group\'s claim, not proof of an attack.'],
    dblx: ['double extortion', 'extortion technique', 'Stealing a victim\'s data and then encrypting its systems, so the attacker can demand payment both for a decryption key and for not publishing the data. Restoring from backup answers the first demand but not the second.'],
    symkey: ['symmetric key', 'cryptography', 'A secret key that both encrypts and decrypts, as in AES or ChaCha20. Fast enough to encrypt terabytes; anyone holding the key can decrypt, so ransomware must hide it.'],
    pubkey: ['public-key encryption', 'cryptography', 'Encryption with a key pair: anything locked with the public key can be unlocked only with the matching private key, as in RSA. Ransomware carries the attacker\'s public key and uses it to lock the file keys.'],
    wrap: ['key wrapping', 'cryptography', 'Encrypting one key with another. Ransomware wraps each file key with the attacker\'s public key and stores the result in the file, so the file carries its own locked key.'],
    intermittent: ['intermittent encryption', 'ransomware technique', 'Encrypting only parts of each file, such as every other 16 bytes or a set percentage, to lock files faster and look less like ransomware to detection tools. The file is still unusable.'],
    shadow: ['shadow copies', 'Windows feature', 'Point-in-time snapshots of a Windows volume, kept by the Volume Shadow Copy Service so files can be rolled back. Ransomware deletes them before encrypting (ATT&CK T1490, Inhibit System Recovery).'],
    immutable: ['immutable backup', 'control', 'A backup copy that cannot be changed or deleted, even by an administrator, until a set retention period ends (for example 30 days). An attacker who steals admin rights still cannot erase it.'],
    airgap: ['offline copy', 'control', 'A backup that cannot be reached from the network at all, such as a tape on a shelf or a disk that is unplugged after each backup. Also called an air-gapped copy.'],
    r32110: ['3-2-1-1-0 rule', 'backup practice', 'Keep 3 copies of data, on 2 kinds of media, 1 of them off site, 1 offline or immutable, and 0 errors when a restore is tested. Veeam\'s extension of the older 3-2-1 rule.'],
    domainadmin: ['domain admin', 'Windows privilege', 'Membership in the Domain Admins group of a Windows Active Directory domain: control of every computer joined to the domain, including any backup server joined to it.'],
    ofac: ['OFAC', 'US federal office', 'The Treasury Department\'s Office of Foreign Assets Control. It keeps the sanctions lists; sending money to a listed person, group or country can be a violation even if the sender did not know.'],
    negotiator: ['ransom negotiator', 'role', 'A specialist, usually hired through the victim\'s incident response firm or insurer, who talks to the attacker, tests whether a decryptor works and, if the victim decides to pay, arranges the payment.'],
  },
  sources: {
    lockbit: { t: 'U.S. Charges Russian National with Developing and Operating LockBit Ransomware (and the indictment, United States v. Khoroshev)', by: 'US Department of Justice, District of New Jersey', d: '2024-05-07', u: 'https://www.justice.gov/usao-nj/pr/us-charges-russian-national-developing-and-operating-lockbit-ransomware' },
    blackfog: { t: 'BlackFog Q3 2026 Ransomware Report: Publicly disclosed ransomware attacks reach highest Q3 total on record', by: 'BlackFog', d: '2026-11-19', u: 'https://www.blackfog.com/blackfog-q3-2026-ransomware-report-press-release/' },
    coveware: { t: 'The Silent Ransom Group Leak Shows Why Paying for Silence Fails (Q3 2026 report)', by: 'Coveware by Veeam', d: '2026-10-28', u: 'https://coveware.com/2026/10/the-silent-ransom-group-leak-shows-why-paying-for-silence-fails/' },
    bcavast: { t: 'Free Akira ransomware decryptor helps recover your files', by: 'BleepingComputer', d: '2023-06-30', u: 'https://www.bleepingcomputer.com/news/security/free-akira-ransomware-decryptor-helps-recover-your-files/' },
    bcgpu: { t: 'New Akira ransomware decryptor cracks encryptions keys using GPUs', by: 'BleepingComputer', d: '2025-03-15', u: 'https://www.bleepingcomputer.com/news/security/gpu-powered-akira-ransomware-decryptor-released-on-github/' },
    cisaakira: { t: '#StopRansomware: Akira Ransomware (AA24-109A)', by: 'CISA, FBI and partners', d: '2025-11-13', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a' },
    nbcba: { t: 'Hackers demanded millions in ransom, stole sensitive data from Bay Area cities', by: 'NBC Bay Area', d: '2026-11-24', u: 'https://www.nbcbayarea.com/news/local/hackers-stealing-millions-bay-area/4181424/' },
    europol: { t: 'Ransomware group \u2018Akira\u2019 targeted in global operation', by: 'Europol', d: '2026-12-14', u: 'https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation' },
    record: { t: 'International law enforcement maneuver takes down Akira ransomware gang', by: 'The Record', d: '2026-12-14', u: 'https://therecord.media/akira-ransomware-takedown' },
    bc: { t: 'Akira ransomware disrupted in global takedown of 300 servers, domains', by: 'BleepingComputer', d: '2026-12-14', u: 'https://www.bleepingcomputer.com/news/security/akira-ransomware-disrupted-in-global-takedown-of-300-servers-domains/' },
    nmr: { t: 'No More Ransom: law enforcement and IT security companies join forces to fight ransomware', by: 'Europol', d: '2016-07-25', u: 'https://www.europol.europa.eu/media-press/newsroom/news/no-more-ransom-law-enforcement-and-it-security-companies-join-forces-to-fight-ransomware' },
    s1: { t: 'Crimeware Trends: Ransomware Developers Turn to Intermittent Encryption to Evade Detection', by: 'SentinelLabs', d: '2022-09-08', u: 'https://www.sentinelone.com/labs/crimeware-trends-ransomware-developers-turn-to-intermittent-encryption-to-evade-detection/' },
    sophosbk: { t: 'The impact of compromised backups on ransomware outcomes', by: 'Sophos', d: '2024-03-26', u: 'https://www.sophos.com/en-us/blog/the-impact-of-compromised-backups-on-ransomware-outcomes' },
    sophos26: { t: 'The State of Ransomware 2026', by: 'Sophos', d: '2026-07-15', u: 'https://assets.sophos.com/X24WTUEQ/at/jbww7pmb8n3gp99wr6hfq4/sophos-state-ransomware-report-2026.pdf' },
    veeam: { t: 'What is the 3-2-1 Backup Rule? (the 3-2-1-1-0 rule)', by: 'Veeam', d: '2026-07-03', u: 'https://www.veeam.com/blog/321-backup-rule.html' },
    cisaguide: { t: '#StopRansomware Guide', by: 'CISA, MS-ISAC, NSA and FBI', d: '2023-10-19', u: 'https://www.cisa.gov/resources-tools/resources/stopransomware-guide' },
    ofac: { t: 'Updated Advisory on Potential Sanctions Risks for Facilitating Ransomware Payments', by: 'US Treasury, Office of Foreign Assets Control', d: '2021-09-21', u: 'https://ofac.treasury.gov/media/912981/download' },
    meritalk: { t: 'CISA Updates Cyber Incident Reporting Form as CIRCIA Rule Awaits White House Review', by: 'MeriTalk', d: '2026-11-11', u: 'https://www.meritalk.com/articles/cisa-updates-cyber-incident-reporting-form-as-circia-rule-awaits-white-house-review/' },
    checkpoint: { t: 'Ransomware Reaches Record Highs in Q3 2026 as the Threat Landscape Fragments', by: 'Check Point Research', d: '2026-11-18', u: 'https://blog.checkpoint.com/security/ransomware-reaches-record-highs-in-q3-2026-as-the-threat-landscape-fragments/' },
    bridewell: { t: 'The State of Ransomware Q3 2026', by: 'Bridewell (data from ransomware.live)', d: '2026-10-29', u: 'https://www.bridewell.com/insights/blogs/detail/the-state-of-ransomware-q3-2026' },
    caloes: { t: 'Cal-CSIC Activities and Outcomes Report, 2021 to 2023 (report to the Legislature)', by: 'California Governor\'s Office of Emergency Services', d: '2024-05-15', u: 'https://www.caloes.ca.gov/wp-content/uploads/Legislative-Affiars/Documents/Cal-CSIC-Activities-and-Outcomes-Report.pdf' },
    nbc7: { t: 'Suspected cyberattack targets city of El Cajon', by: 'NBC 7 San Diego', d: '2026-11-23', u: 'https://www.nbcsandiego.com/news/local/suspected-cyberattack-targets-city-el-cajon/4105754/' },
    cbschi: { t: 'Cyberattack blamed for outages of Cook County\'s online court system, GIS mapping service', by: 'CBS News Chicago', d: '2026-12-02', u: 'https://www.cbsnews.com/chicago/news/cook-county-court-cyberattack-gis-mapping-service-ransomware/' },
    npm: { t: 'FBI investigating cyberattack on Omaha, Douglas County IT systems', by: 'Nebraska Public Media', d: '2026-12-15', u: 'https://nebraskapublicmedia.org/en/news/news-articles/fbi-investigating-cyberattack-on-omaha-douglas-county-it-systems/' },
  },
  build(ch, st, q) {
    // ---------- helpers
    const usd = (v) => '$' + Math.round(v).toLocaleString('en-US');
    // Python-style formatting (round half to even on exact ties), so live code comments match what python3 prints
    const pyF = (x, f) => {
      const ex = x.toFixed(f + 40), tail = ex.slice(ex.indexOf('.') + 1 + f);
      if (!/^50*$/.test(tail)) return x.toFixed(f);
      const n = Math.floor(x * 10 ** f);
      return ((n % 2 === 0 ? n : n + 1) / 10 ** f).toFixed(f);
    };
    const pyC = (x) => Number(pyF(x, 0)).toLocaleString('en-US');
    const pyE = (x) => { const [m, e] = x.toExponential(1).split('e'); const d = e.replace(/[+-]/, ''); return m + 'e' + (e[0] === '-' ? '-' : '+') + (d.length < 2 ? '0' + d : d); };
    const sup = (n) => String(n).replace(/-/g, '\u207b').replace(/\d/g, (d) => '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[d]);
    const under = (n) => n.toLocaleString('en-US').replace(/,/g, '_');

    // =====================================================================
    ch('How the ransomware business works');
    const ECON = (f) => {
      const on = (k) => f === k, pk = (k) => (f === k ? 0.55 : null);
      return {
        nodes: {
          iab: { at: [0, 0], icon: 'key', label: 'Access broker', sub: 'sells a way in', cls: on(0) ? 'acc' : '' },
          aff: { at: [1, 0], icon: 'attacker', label: 'Affiliate', sub: 'the attacker', cls: 'acc' },
          dev: { at: [2, 0], icon: 'code', label: 'Developer', sub: 'rents the tools', cls: on(1) || on(4) || on(5) ? 'acc' : '' },
          neg: { at: [0, 1], icon: 'chat', label: 'Negotiator', sub: 'works for the victim', cls: on(3) ? 'blu' : '' },
          leak: { at: [2, 1], icon: 'globe', label: 'Leak site', cls: on(5) ? 'acc' : '' },
          vic: { at: [1, 2], icon: 'gov', label: 'Victim', sub: 'county, school, hospital', cls: f >= 2 ? 'blu' : '' },
        },
        links: [
          { a: 'iab', b: 'aff', label: 'access', cls: on(0) ? 'acc' : '', pkt: pk(0) },
          f >= 4 ? { a: 'aff', b: 'dev', label: '20%', cls: on(4) ? 'acc' : '', pkt: pk(4) } : { a: 'dev', b: 'aff', label: 'encryptor', cls: on(1) ? 'acc' : '', pkt: pk(1) },
          { a: 'aff', b: 'vic', label: 'steals, encrypts', cls: on(2) ? 'acc' : '', pkt: pk(2), lpos: 0.62 },
          { a: 'vic', b: 'neg', label: 'hires', cls: on(3) ? 'blu' : '', dash: true },
          { a: 'neg', b: 'aff', label: 'ransom', cls: on(3) ? 'acc' : '', pkt: pk(3) },
          { a: 'dev', b: 'leak', label: 'posts files', cls: on(5) ? 'acc' : '', pkt: pk(5) },
          { a: 'leak', b: 'vic', label: 'pressure', cls: on(5) ? 'acc' : '', dash: true },
        ],
      };
    };
    st({
      text: 'Ransomware is a business with separate jobs: [[iab|access brokers]] sell a way in, [[affiliate|affiliates]] break in and extort, and developers rent out the encryptor and the [[leaksite]] for a share of each ransom ([[raas]])[^lockbit].',
      title: 'Who does what, and who pays whom',
      frames: [
        { cap: 'An access broker sells a way into a network. LockBit affiliates often used "stolen access credentials purchased from third parties"[^lockbit].', hl: [] },
        { cap: 'The affiliate rents the encryptor and the leak site from the developer.', hl: [] },
        { cap: 'The affiliate copies data out, then encrypts the servers.', hl: [] },
        { cap: 'The victim, or its insurer, hires a [[negotiator]]. If the victim decides to pay, the money goes to a cryptocurrency address the affiliate gives.', hl: [0] },
        { cap: 'The affiliate and the developer split the payment: LockBit\'s developer typically took 20%[^lockbit].', hl: [0] },
        { cap: 'If the victim does not pay, the leak site publishes the stolen files, which also shows the next victims what refusing costs.', hl: [] },
      ],
      draw: (f) => Net(ECON(f), { cw: 140, rh: 112 }),
      art: { title: 'United States v. Khoroshev (LockBit), indictment, paragraph s', lang: 'text', body: 'If the victim ultimately agreed to make a ransom payment, the affiliate typically provided the victim with a Bitcoin address to send the demanded ransom. The affiliate and the developer then split the payment between themselves. KHOROSHEV, as the LockBit developer, typically received 20 percent of each ransom payment, and the affiliate received the remaining 80 percent of each ransom payment.' },
    });

    st({
      text: 'On a {ransom} ransom, a developer that takes {cut} receives {devS} and the affiliate keeps {affS}. LockBit\'s developer took 20%[^lockbit]; BlackFog reports that The Gentlemen gives affiliates 90%, against the 70 to 80% that other programs give[^blackfog].',
      title: 'Splitting one ransom (drag the numbers)',
      state: { ransom: 400, cut: 20 },
      controls: [
        { k: 'ransom', type: 'range', min: 50, max: 2000, step: 50, label: 'Ransom paid', fmt: (v) => usd(v * 1000) },
        { k: 'cut', type: 'range', min: 5, max: 40, step: 5, label: 'Developer\'s share', fmt: (v) => v + '%' },
      ],
      calc: (s) => { const dev = s.ransom * 1000 * s.cut / 100, aff = s.ransom * 1000 - dev; return { dev, aff, devS: usd(dev), affS: usd(aff) }; },
      cap: 'The starting value, $400,000, is the median ransom payment in Q3 2026 among the cases Coveware handled[^coveware].',
      draw: (f, s) => Bars([{ label: 'Developer', v: s.dev, text: usd(s.dev) }, { label: 'Affiliate', v: s.aff, text: usd(s.aff), cls: 'acc' }], { max: s.ransom * 1000, width: 260 }),
      art: {
        title: 'The split in Python (live)', lang: 'py',
        body: (s) => `ransom = ${under(s.ransom * 1000)}             # dollars\ndeveloper_share = ${(s.cut / 100).toFixed(2)}        # LockBit's developer took 0.20\ndeveloper = ransom * developer_share\naffiliate = ransom - developer\nprint(f"developer \${developer:,.0f}, affiliate \${affiliate:,.0f}")\n# developer $${pyC(s.dev)}, affiliate $${pyC(s.aff)}`,
        hl: [0, 1, 5],
      },
    });

    const STG = ['Log in with a stolen VPN password', 'Get a domain admin password', 'Copy files out', 'Delete backups', 'Encrypt servers', 'Leave a ransom note', 'List the victim on the leak site'];
    st({
      text: 'Most attackers copy data out before they encrypt, so the victim faces two threats at once: locked servers and a public leak ([[dblx]])[^blackfog][^cisaakira].',
      title: 'One intrusion at Alder County, stage by stage (example)',
      frames: [
        { cap: 'Akira\'s attackers often log in through a VPN that does not require [[mfa]][^cisaakira].', hl: [0] },
        { cap: 'With a [[domainadmin]] password the attacker controls every server joined to the domain.', hl: [1] },
        { cap: 'In some incidents, Akira\'s attackers had copied data out ([[exfil]]) just over two hours after getting in[^cisaakira].', hl: [2] },
        { cap: 'Backups are deleted next, so the victim cannot restore from them.', hl: [3] },
        { cap: 'Encryption runs last, often at night or on a holiday, when fewer people are watching.', hl: [4] },
        { cap: 'A note in each folder gives a contact address. Akira\'s note does not state a price; the victim must make contact over Tor[^cisaakira].', hl: [5] },
        { cap: 'If talks fail, the group lists the victim with a countdown, then publishes the files.', hl: [6] },
      ],
      draw: (f) => Stages(STG, { on: f, done: true, bw: 100, perRow: 4, gap: 18 }),
      art: { title: 'Alder County logs, condensed (example, UTC)', lang: 'log', body: '2026-12-12T02:04:51Z asa01 auth user=jlee src=203.0.113.77 result=success mfa=none\n2026-12-12T06:04:41Z dc01  4624 logon user=ALDER\\adm_rgarcia type=3 src=10.20.250.14\n2026-12-13T04:04:10Z fs01  4688 proc=rclone.exe cmd="rclone copy \\\\FS01\\HR mega:alder-hr"\n2026-12-13T18:31:50Z bk01  job.delete user=ALDER\\itadmin job=Nightly-Servers points=31\n2026-12-14T06:09:49Z fs01  file.rename count=184212 proc=svc64.exe\n2026-12-14T06:09:50Z fs01  file.create path=\\\\FS01\\HR\\README_ALDER.txt\n2026-12-16T17:00:00Z leak  post victim="Alder County" countdown=3d' },
      note: '[[@intrusion|The intrusion lesson]] follows this made-up Alder County case hour by hour: the VPN login is on Friday at 18:04 Pacific time, and the encryption starts on Sunday at 22:04, 52 hours later. The log times are in UTC, 8 hours ahead of Pacific time.',
    });

    const LEVER = { 'false,false': 'One lever: the decryption key.', 'false,true': 'Two levers: the key and the threat to publish.', 'true,false': 'No lever: restore and rebuild.', 'true,true': 'One lever: the threat to publish the stolen data.' };
    st({
      text: 'Restoring from backups takes away the attacker\'s first lever, the decryption key, but not the second, the stolen data: BlackFog found confirmed data theft in 345 of the 353 attacks publicly reported in Q3 2026[^blackfog].',
      title: 'What the attacker can still threaten',
      state: { bk: true, stolen: true },
      controls: [{ k: 'bk', type: 'toggle', label: 'Backups survived' }, { k: 'stolen', type: 'toggle', label: 'Data was stolen' }],
      calc: (s) => ({ lever: LEVER[`${s.bk},${s.stolen}`] }),
      cap: 'The attacker holds **{lever}**',
      draw: (f, s) => {
        const c = (b, x) => ({ s: LEVER[`${b},${x}`], cls: s.bk === b && s.stolen === x ? (b && !x ? 'blu' : 'acc') : '' });
        return Table([['', 'Data not stolen', 'Data stolen'], [{ s: 'Backups lost', b: true }, c(false, false), c(false, true)], [{ s: 'Backups survived', b: true }, c(true, false), c(true, true)]], { colW: [100, 180, 180], size: 12.5 });
      },
      art: { title: 'Coveware, Q3 2026 report', lang: 'text', body: 'Data that has already left the network cannot be recovered, but an organization that can rebuild on its own terms removes the attacker\'s strongest lever and turns a data-theft demand into a decision it can make deliberately rather than under duress.' },
    });

    st({
      text: 'A small city can lose every department at once: after [[ransomware]] hit Suisun City in August 2026, the city declared a state of emergency and moved 911 dispatch to Solano County\'s center, where it still was in late November[^nbcba].',
      title: 'Suisun City (about 29,000 residents), 2026',
      frames: [
        { cap: 'The city cut off its own network so the attackers could not move around in it, which also left staff without their systems.', hl: [1] },
        { cap: 'Dispatchers kept taking 911 calls from the county\'s center while the rest of the city ran in what its manager called "analog mode".', hl: [0] },
        { cap: 'More than three months later, the city was still recovering.', hl: [] },
      ],
      draw: (f) => Timeline([
        { t: 'August', s: 'Attackers encrypt the city\'s files and demand a ransom', sub: 'The city shuts down its network and declares a state of emergency.', cls: 'acc' },
        { t: 'August', s: '911 dispatchers move to Solano County\'s Emergency Communications Center', sub: 'Public counters at city hall close for weeks; every department is disrupted.' },
        { t: 'Nov 24', s: 'Still recovering, with 911 still at the county center', sub: 'The city manager hopes city hall will be fully back online by the new year. He declines to say what was demanded or whether the city paid, citing the FBI investigation.' },
      ], { width: 460, upto: f, on: f }),
      art: { title: 'Bret Prebula, Suisun City manager, to NBC Bay Area', lang: 'text', body: '"We went into essentially an analog mode."\n"We intentionally cut off our access just so [hackers] couldn\'t move around."' },
    });

    st({
      text: 'Not every group rents out its encryptor: Europol says Akira hired and vetted members for set roles and pooled its revenue, and links the group to more than 12,000 victims and about \u20ac355 million in ransoms[^europol].',
      title: 'Two ways to organize a ransomware group',
      draw: () => Table([
        ['', 'Ransomware as a service', 'Closed group'],
        [{ s: 'Who writes the encryptor', b: true }, 'The developer', 'Members with set roles'],
        [{ s: 'Who breaks in', b: true }, 'Any affiliate the developer accepts', 'Hired, vetted members'],
        [{ s: 'How money moves', b: true }, 'The affiliate pays the developer a share (LockBit: 20%)', 'Revenue pooled for servers, recruiting and pay'],
        [{ s: 'Examples', b: true }, 'LockBit; The Gentlemen', 'Akira (per Europol)'],
      ], { colW: [120, 180, 180] }),
      note: 'Police in 13 countries acted against Akira on December 9, 2026[^bc]; the last chapter covers what that changed.',
    });

    q({
      q: 'Police seize a ransomware developer\'s servers but do not arrest its affiliates. What is most likely within weeks?',
      choices: ['Attacks by those affiliates stop for good', 'The affiliates move to another brand and keep attacking', 'Victims receive free keys for every past attack'],
      a: 1,
      why: 'Affiliates keep their skills and stolen access. Members of Akira had earlier worked for Conti, Karakurt and Royal, among others[^record].',
      hints: ['The affiliates still have their skills, tools and stolen logins.', '', 'Keys are recovered only if the seized servers held them, and modern designs keep the private key elsewhere.'],
    });

    // =====================================================================
    ch('How the encryption locks files');
    const WRAP = 'import hashlib, secrets\n\n# Toy key pair. Real encryptors use RSA-2048 or larger, or Curve25519.\np, q = 1_000_003, 1_000_033\nn, e = p * q, 65537                       # public key: built into the encryptor\nd = pow(e, -1, (p - 1) * (q - 1))         # private key: stays on the attacker\'s server\n\ndef stream(k, size):                      # stand-in for ChaCha20: SHA-256 in counter mode\n    out = b""\n    for i in range(0, size, 32):\n        out += hashlib.sha256(k.to_bytes(8, "big") + i.to_bytes(8, "big")).digest()\n    return out[:size]\n\ndef encrypt_file(data):\n    k = secrets.randbelow(n)              # 1. a fresh key for this file only\n    body = bytes(a ^ b for a, b in zip(data, stream(k, len(data))))  # 2. encrypt\n    w = pow(k, e, n)                      # 3. wrap k with the PUBLIC key\n    return body + w.to_bytes(8, "big")    # 4. append w; k is never saved\n\nlocked = encrypt_file(b"Payroll, December 2026")\nprint(locked[:-8] == b"Payroll, December 2026")   # False: contents unreadable\nw = int.from_bytes(locked[-8:], "big")    # the victim can read w ...\nk = pow(w, d, n)                          # 5. ... but only d unwraps it\nprint(bytes(a ^ b for a, b in zip(locked[:-8], stream(k, len(locked) - 8))))\n# b\'Payroll, December 2026\'';
    const LANES = [['Encryptor', null, 'bug'], ['Encrypted file', null, 'doc'], ['Attacker', null, 'server']];
    const MSGS = [
      { a: 0, self: 'k = random key' },
      { a: 0, b: 1, label: 'encrypt with k' },
      { a: 0, self: 'w = wrap(k)' },
      { a: 0, b: 1, label: 'append w, erase k' },
      { a: 1, b: 2, label: 'w, if a deal is made' },
      { a: 2, self: 'k = unwrap(w)', left: true },
    ];
    st({
      text: 'A typical encryptor gives each file its own random [[symkey]] and locks that key with the attacker\'s public key ([[wrap]]). Akira combines the ChaCha20 cipher with RSA this way[^cisaakira], so unless the encryptor is flawed, only the attacker\'s private key, which never touches the victim\'s network, can unlock the files.',
      title: 'Hybrid encryption, one step per frame (toy Python, standard library only)',
      frames: [
        { cap: 'Step 1: a fresh random key for this file only. Real encryptors use 256-bit keys.', hl: [14] },
        { cap: 'Step 2: the contents are encrypted with that key. Symmetric ciphers are fast enough for terabytes.', hl: [15] },
        { cap: 'Step 3: the file key is locked with the attacker\'s public key ([[pubkey]]).', hl: [4, 16] },
        { cap: 'Step 4: the locked key is stored with the file and the plain key is erased.', hl: [17, 19, 20] },
        { cap: 'The victim can read the locked key but cannot use it. It goes to the attacker only if a deal is made.', hl: [21] },
        { cap: 'Step 5: the private key, held only by the attacker, unlocks the file key, and the file opens.', hl: [5, 22, 23, 24] },
      ],
      draw: (f) => Seq(LANES, MSGS, f, { gx: 150 }),
      art: { title: 'Key wrapping in 25 lines (prints False, then the original text)', lang: 'py', body: WRAP },
      note: 'A teaching sketch, not malware: tiny primes, no padding, and a hash function in place of ChaCha20. Akira\'s own encryptor has had flaws: Avast released a free decryptor for an early version in June 2023[^bcavast], and in March 2025 a researcher brute-forced file keys that the Linux version derived from timestamps[^bcgpu].',
    });

    st({
      text: 'Guessing a {bits} file key, at an example rate of a trillion guesses a second, takes {yearsS} on average, so victims cannot brute-force their way out.',
      title: 'Average time to guess one key, in years (log scale)',
      state: { bits: 256 },
      controls: [{ k: 'bits', type: 'range', min: 32, max: 256, step: 8, label: 'Key length', fmt: (v) => v + '-bit' }],
      calc: (s) => {
        const secs = 2 ** s.bits / 2 / 1e12, years = secs / 31557600;
        const [m, e] = years.toExponential(1).split('e+');
        const yearsS = secs < 1 ? `${secs.toPrecision(2)} seconds` : secs < 120 ? `${Math.round(secs)} seconds` : secs < 7200 ? `${Math.round(secs / 60)} minutes` : secs < 172800 ? `${Math.round(secs / 3600)} hours` : years < 2 ? `${Math.round(secs / 86400)} days` : years < 1e6 ? `${Math.round(years).toLocaleString('en-US')} years` : `${m} \u00d7 10${sup(e)} years`;
        return { years, yearsS };
      },
      cap: 'The universe is about 1.4 \u00d7 10\u00b9\u2070 years old. Each extra bit doubles the work.',
      draw: (f, s) => Scale({
        min: -12, max: 60, width: 470,
        bands: [{ from: -12, to: 2, label: 'within a lifetime', cls: 'acc' }, { from: 2, to: 60, label: 'longer than a lifetime', cls: 'blu' }],
        marks: [{ v: Math.max(-12, Math.min(60, Math.log10(s.years))), label: `${s.bits}-bit key` }],
        ticks: [-10, 0, 10, 30, 50], fmt: (v) => (v === 0 ? '1' : `10${sup(v)}`),
      }),
      art: {
        title: 'The arithmetic (live)', lang: 'py',
        body: (s) => `bits = ${s.bits}                        # ChaCha20 and AES-256 keys are 256 bits\nguesses_per_second = 10**12       # example: a very large cracking cluster\nseconds = 2**bits / 2 / guesses_per_second   # on average, half the keys are tried\nprint(f"{seconds / 31_557_600:.1e} years")   # ${pyE(2 ** s.bits / 2 / 1e12 / 31557600)} years`,
        hl: [0, 3],
      },
    });

    const DESIGN = {
      shared: { steps: ['One key encrypts every file', 'The key sits in memory or on disk'], verdict: 'Anyone who finds the key can open every file.', cls: 'blu', act: 'Capture the memory of an infected machine before shutting it down; the key may still be in it.' },
      server: { steps: ['The encryptor gets keys from the attacker\'s server', 'Keys pile up on that server'], verdict: 'Seizing the server recovers every key stored on it.', cls: 'blu', act: 'A seizure frees every victim\'s key at once, as with Shade.' },
      wrap: { steps: ['A fresh key per file, locked with a public key built into the encryptor', 'Works offline and does not leave a usable key on the victim\'s side'], verdict: 'Only the attacker\'s private key decrypts.', cls: 'acc', act: 'Recovery depends on a backup, a flaw in the encryptor, or the attacker\'s private key.' },
    };
    st({
      text: 'Older designs sometimes left keys where responders or police could find them: a seized server used by the Shade ransomware yielded more than 160,000 keys[^nmr]. Wrapping a fresh key per file does not leave a usable key anywhere the victim can reach.',
      title: 'Three ways to manage keys, and what defenders can do about each',
      state: { design: 'wrap' },
      controls: [{ k: 'design', type: 'choice', label: 'Design', options: [['shared', 'One shared key'], ['server', 'Keys on a server'], ['wrap', 'Per-file key, wrapped']] }],
      calc: (s) => ({ act: DESIGN[s.design].act }),
      cap: 'What defenders can do: **{act}**',
      draw: (f, s) => { const d = DESIGN[s.design]; return V([Box(d.steps[0], { w: 330, wrap: 300 }), Arrow({ dir: 'down' }), Box(d.steps[1], { w: 330, wrap: 300 }), Arrow({ dir: 'down' }), Box(d.verdict, { w: 330, wrap: 300, cls: d.cls + ' pop' })], { gap: 2 }); },
      note: 'No More Ransom, run by Europol, the Dutch police and security companies, publishes free decryptors when a flaw or a seizure makes one possible. Check it before assuming files are lost.',
    });

    st({
      text: 'Encrypting {pct} of each file instead of all of it ([[intermittent]]) locks {tb} of data in {partS} instead of {fullS} at an example disk speed of 500 MB/s, and the files are still unusable[^s1].',
      title: 'One file in 20 blocks (dark = encrypted), and the time to lock a server',
      state: { pct: 20, tb: 10 },
      controls: [
        { k: 'pct', type: 'range', min: 10, max: 90, step: 10, label: 'Share of each file encrypted', fmt: (v) => v + '%' },
        { k: 'tb', type: 'range', min: 1, max: 50, step: 1, label: 'Data on the server', fmt: (v) => v + ' TB' },
      ],
      calc: (s) => { const full = s.tb * 1e6 / 500 / 3600, part = full * s.pct / 100, h = (x) => (x < 1 ? Math.round(x * 60) + ' minutes' : x.toFixed(1) + ' hours'); return { full, part, fullS: h(full), partS: h(part) }; },
      cap: 'Earlier versions of Akira\'s encryptor took the percentage as a command-line option, `-n`[^cisaakira].',
      draw: (f, s) => V([
        Grid(['A file'], [], [[...Array(20).keys()].map((j) => ((j * s.pct) % 100 < s.pct ? 'ink' : ''))], { cs: 20 }),
        Bars([{ label: 'Whole files', v: s.full, text: s.fullS }, { label: `${s.pct}% of each`, v: s.part, text: s.partS, cls: 'acc' }], { max: 50 * 1e6 / 500 / 3600, width: 220 }),
      ], { gap: 14, align: 'left' }),
      art: { title: 'Options of earlier Akira encryptors, as listed in CISA advisory AA24-109A', lang: 'sh', body: '-p, --encryption_path      targeted file/folder paths\n-s, --share_file           targeted network drive path\n-n, --encryption_percent   percentage of encryption\n    --fork                 create a child process for encryption', hl: [2] },
    });

    const PLOG = [
      '00:12:03 AUSD-FS1 4688 AUSD\\adm_pwalker C:\\ProgramData\\rclone.exe copy D:\\Finance mega:fin --transfers 16',
      '00:12:44 AUSD-FS1 4688 AUSD\\svc_av      C:\\Program Files\\AV\\update.exe /silent',
      '01:58:10 AUSD-FS1 4688 AUSD\\adm_pwalker C:\\ProgramData\\rclone.exe copy D:\\HR mega:hr --transfers 16',
      '02:10:41 AUSD-FS1 4688 AUSD\\adm_pwalker powershell.exe -Command "Get-WmiObject Win32_Shadowcopy | Remove-WmiObject"',
      '02:11:02 AUSD-FS1 4688 AUSD\\adm_pwalker vssadmin.exe list shadows',
      '02:30:55 AUSD-FS1 4688 AUSD\\adm_pwalker C:\\ProgramData\\w.exe -n 50 -p D:\\',
      '02:31:10 AUSD-FS1 Sysmon 11 FileCreate C:\\akira_readme.txt',
      '08:01:13 AUSD-FS1 4688 AUSD\\tkim        C:\\Program Files\\Microsoft Office\\root\\Office16\\EXCEL.EXE',
    ];
    const match = (s) => PLOG.filter((l) => l.toLowerCase().includes((s.q || '').toLowerCase()));
    st({
      text: 'Three commands in a file server\'s process log give away the hours before encryption: rclone copying files out, PowerShell deleting the [[shadow]], and the encryptor itself[^cisaakira]. Type rclone, Shadowcopy or w.exe to find each one.',
      title: 'Process creation (event 4688) on an Alder Unified School District file server, October 6, 2026 (made-up)',
      state: { q: 'Shadowcopy' },
      controls: [{ k: 'q', type: 'text', label: 'Search the log', placeholder: 'rclone' }],
      calc: (s) => ({ hits: match(s).length, total: PLOG.length }),
      cap: '{hits} of {total} lines match. An alert on any of these three at 2 a.m. is a reason to isolate the server at once.',
      view: (f, s) => `<pre class="mono" style="margin:0;font-size:12.5px;white-space:pre-wrap;word-break:break-all">${match(s).map(esc).join('\n') || 'no match'}</pre>`,
      art: { title: 'A hunting query for the same signs (Microsoft Defender advanced hunting, KQL)', lang: 'kql', body: 'DeviceProcessEvents\n| where Timestamp > ago(1d)\n| where ProcessCommandLine has_any ("Win32_Shadowcopy", "delete shadows", "rclone")\n| project Timestamp, DeviceName, AccountName, ProcessCommandLine\n| sort by Timestamp asc' },
      note: '[[attack|ATT&CK]] names for these steps: T1567.002 Exfiltration to Cloud Storage, T1490 Inhibit System Recovery, T1486 Data Encrypted for Impact.',
    });

    q({
      q: 'Every encrypted file ends with its wrapped key `w`. An analyst copies `w` from a file. What can the analyst do with it?',
      choices: ['Decrypt the file, because the key is right there', 'Nothing useful without the attacker\'s private key', 'Work out the private key from `w` in a few days'],
      a: 1,
      why: '`w` is the file key locked with the public key; only the matching private key unlocks it, and that key never left the attacker\'s side.',
      hints: ['`w` is not the file key; it is the file key locked with the attacker\'s public key.', '', 'With a 2048-bit RSA key, recovering the private key from public data is far beyond any known computer.'],
    });

    // =====================================================================
    ch('Why backups fail, and what survives');
    st({
      text: 'In a 2024 survey, 94% of ransomware victims said the attackers tried to compromise their backups (99% in state and local government), and 57% of those attempts succeeded[^sophosbk].',
      title: 'Attacks on backups, and their effect on paying (Sophos survey, 2024)',
      draw: () => V([
        Bars([{ label: 'All sectors', v: 94, text: '94%' }, { label: 'State and local government', v: 99, text: '99%', cls: 'acc' }], { max: 100, width: 200, title: 'Attackers tried to compromise the backups' }),
        Bars([{ label: 'All sectors', v: 57, text: '57%', cls: 'acc' }], { max: 100, width: 200, title: 'Attempts that succeeded' }),
        Bars([{ label: 'Backups compromised', v: 67, text: '67%', cls: 'acc' }, { label: 'Backups intact', v: 36, text: '36%', cls: 'blu' }], { max: 100, width: 200, title: 'Victims who paid to get their data back' }),
      ], { gap: 16, align: 'left' }),
      art: { title: '#StopRansomware Guide (CISA, MS-ISAC, NSA, FBI)', lang: 'text', body: 'Maintain offline, encrypted backups of critical data, and regularly test the availability and integrity of backups in a disaster recovery scenario [CPG 2.R]. Test backup procedures on a regular basis. It is important that backups are maintained offline, as most ransomware actors attempt to find and subsequently delete or encrypt accessible backups to make restoration impossible unless the ransom is paid. Ransomware actors often hunt for and collect credentials stored in the targeted environment and use those credentials to attempt to access backup solutions; they also use publicly available exploits to target unpatched backup solutions.' },
    });

    const BKN = (f) => ({
      nodes: {
        atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', cls: 'acc' },
        vpn: { at: [1, 0], icon: 'vpn', label: 'VPN', cls: 'acc' },
        dc: { at: [2, 0], icon: 'server', label: 'Domain controller', cls: f >= 1 ? 'acc' : '' },
        cl: { at: [0, 1], icon: 'cloud', label: 'Cloud sync folder', cls: f >= 4 ? 'acc' : '' },
        fs: { at: [1, 1], icon: 'server', label: 'File server', cls: f >= 4 ? 'acc' : '' },
        bk: { at: [2, 1], icon: 'db', label: 'Backup server', sub: 'joined to the domain', cls: f >= 2 ? 'acc' : '' },
      },
      links: [
        { a: 'atk', b: 'vpn', label: 'password', cls: 'acc', pkt: f === 0 ? 0.55 : null },
        { a: 'vpn', b: 'dc', label: 'admin rights', cls: f >= 1 ? 'acc' : '', pkt: f === 1 ? 0.55 : null },
        { a: 'dc', b: 'bk', label: 'same login', cls: f >= 2 ? 'acc' : '', pkt: f === 2 ? 0.55 : null },
        { a: 'bk', b: 'fs', label: f >= 3 ? 'restore points gone' : '', cls: f >= 3 ? 'acc' : '', dash: true, plain: true },
        { a: 'fs', b: 'cl', label: 'syncs locked files', cls: f >= 4 ? 'acc' : '', pkt: f === 4 ? 0.55 : null },
      ],
    });
    st({
      text: 'Backups fail when the attacker\'s stolen admin account can reach them: a backup server joined to the Windows domain accepts the same [[domainadmin]] login that the attacker already holds. CISA warns that attackers hunt for stored credentials and use them to reach backup systems[^cisaguide].',
      title: 'How an attacker reaches the backups (example network)',
      frames: [
        { cap: 'A VPN login with a stolen password and no [[mfa]].', hl: [0] },
        { cap: 'Password dumping on a desktop gives the attacker a domain admin account; with it, the attacker adds a new account, itadmin, to Domain Admins.', hl: [1] },
        { cap: 'The backup console accepts itadmin, because the backup server is joined to the domain. Akira\'s attackers have also exploited two [[vuln|vulnerabilities]] in Veeam backup servers, CVE-2023-27532 and CVE-2024-40711[^cisaakira].', hl: [2, 3] },
        { cap: 'The attacker deletes the restore points and the backup job, and the shadow copies on each server.', hl: [4, 5] },
        { cap: 'The servers are encrypted, and the cloud sync folder copies the encrypted files over the good ones, as CISA warns can happen[^cisaguide].', hl: [6] },
      ],
      draw: (f) => Net(BKN(f), { cw: 150, rh: 116 }),
      art: { title: 'Alder County: backup server audit log and related events (example, UTC)', lang: 'log', body: '2026-12-12T02:04:51Z asa01 auth user=jlee result=success mfa=none\n2026-12-12T07:05:44Z dc01  4728 group.add member=ALDER\\itadmin group="Domain Admins"\n2026-12-13T18:29:58Z bk01  console.login user=ALDER\\itadmin src=10.20.31.114 result=success\n2026-12-13T18:30:21Z bk01  repository.list user=ALDER\\itadmin\n2026-12-13T18:31:50Z bk01  restorepoints.delete user=ALDER\\itadmin count=31\n2026-12-13T18:31:50Z bk01  job.delete user=ALDER\\itadmin job=Nightly-Servers\n2026-12-14T06:44:30Z sync  upload host=fs01 files=184212 content=encrypted' },
    });

    const COPIES = (s) => [
      { name: 'The servers', ok: false, why: 'encrypted' },
      { name: 'Copy 1: backup appliance on site', ok: s.sep || s.imm, why: s.imm ? 'locked: deletion refused' : s.sep ? 'separate login: the attacker cannot sign in' : 'deleted with the domain admin account' },
      { name: 'Copy 2: cloud copy', ok: s.imm, why: s.imm ? 'locked for 30 days' : 'deleted, or overwritten by sync' },
      { name: 'Copy 3: offline copy', ok: s.off, none: !s.off, why: s.off ? 'unplugged: out of reach' : 'not kept' },
    ];
    st({
      text: 'Against an attacker with domain admin rights, only copies that are [[airgap|offline]], [[immutable|immutable]] or managed with separate credentials survive, and only a tested restore proves they work ([[r32110]])[^veeam][^cisaguide].',
      title: 'Build a backup set, then let the attacker in',
      state: { sep: false, imm: false, off: false, test: false },
      controls: [
        { k: 'sep', type: 'toggle', label: 'Backup admin account outside the domain' },
        { k: 'imm', type: 'toggle', label: 'Backups immutable for 30 days' },
        { k: 'off', type: 'toggle', label: 'Keep an offline copy' },
        { k: 'test', type: 'toggle', label: 'Restore tested this quarter' },
      ],
      calc: (s) => {
        const n = COPIES(s).filter((c) => c.ok).length, cp = n > 1 ? `${n} copies` : '1 copy';
        return { n, verdict: !n ? 'No clean copy survives: the choice is to pay or to rebuild without the data.' : !s.test ? `${cp} survived, but no one has tested a restore, so recovery is a guess.` : `${cp} survived and a restore has been tested, so recovery can start.` };
      },
      cap: '**{verdict}**',
      draw: (f, s) => {
        const rule = [['3 copies', true], ['2 media', true], ['1 off site', true], ['1 offline or immutable', s.off || s.imm], ['0 restore errors', s.test]];
        const pill = ([t, ok]) => Pill(t, { cls: ok ? 'blu' : 'off', size: 11 });
        const boxes = COPIES(s).map((c) => Box([{ s: c.name, cls: 'bold' }, { s: c.why }], { w: 230, wrap: 206, size: 12.5, cls: c.none ? 'ghost' : c.ok ? 'blu' : 'acc' }));
        return V([
          H(rule.slice(0, 3).map(pill), { gap: 6 }),
          H(rule.slice(3).map(pill), { gap: 6 }),
          H([boxes[0], boxes[1]], { gap: 10, align: 'top' }),
          H([boxes[2], boxes[3]], { gap: 10, align: 'top' }),
        ], { gap: 8 });
      },
    });

    const CALC = (s) => {
      const link = s.kind === 'cloud' ? 125 : null, fetch = s.kind === 'tape' ? 24 : 0, data = s.kind === 'none' ? 0 : s.tb;
      const speed = Math.min(s.mbps, link || s.mbps), restoreH = data * 1000000 / speed / 3600, rebuildH = s.servers * 3 / 4;
      const days = s.invest + (fetch + rebuildH + restoreH) / 24;
      return { link, fetch, data, restoreH, rebuildH, days, dollars: days * (s.cost * 1000) };
    };
    st({
      text: 'Restoring {tb} at {mbps} after {invest} of investigation, and rebuilding {servers}, takes about {daysS} and costs {costS} in downtime at {cost}. These are example numbers; set your own.',
      title: 'Recovery calculator (example numbers)',
      state: { tb: 20, mbps: 400, kind: 'local', servers: 40, invest: 3, cost: 50 },
      controls: [
        { k: 'kind', type: 'choice', label: 'Where the clean copy is', options: [['local', 'Immutable, on site'], ['cloud', 'Cloud, 1 Gb/s link'], ['tape', 'Tape, off site'], ['none', 'No clean copy']] },
        { k: 'tb', type: 'range', min: 1, max: 200, step: 1, label: 'Data to restore', fmt: (v) => v + ' TB' },
        { k: 'mbps', type: 'range', min: 50, max: 2000, step: 50, label: 'Restore speed', fmt: (v) => v + ' MB/s' },
        { k: 'servers', type: 'range', min: 5, max: 200, step: 5, label: 'Servers to rebuild', fmt: (v) => v + ' servers' },
        { k: 'invest', type: 'range', min: 0, max: 14, step: 1, label: 'Investigation before restoring', fmt: (v) => v + (v === 1 ? ' day' : ' days') },
        { k: 'cost', type: 'range', min: 5, max: 500, step: 5, label: 'Cost of downtime', fmt: (v) => usd(v * 1000) + '/day' },
      ],
      calc: (s) => { const c = CALC(s); return { daysS: `${pyF(c.days, 1)} days`, costS: usd(c.dollars), c }; },
      cap: (s) => (s.kind === 'none' ? '**With no clean copy the servers come back empty, and the data is lost or must be re-entered.** ' : '') + 'In Sophos\'s 2026 survey, victims took three weeks on average to recover, and the mean recovery cost, not counting any ransom, was $1.7 million[^sophos26].',
      draw: (f, s) => {
        const c = s.c, d = (h) => h / 24;
        return V([
          H([Stat(pyF(c.days, 1), 'days to recover', { cls: 'acc' }), Stat(usd(c.dollars), 'cost of downtime', { cls: 'acc', lw: 170 })], { gap: 36 }),
          Bars([
            { label: 'Investigate first', v: s.invest, text: s.invest.toFixed(1) + ' d' },
            { label: 'Bring tapes back', v: d(c.fetch), text: d(c.fetch).toFixed(1) + ' d' },
            { label: 'Rebuild servers', v: d(c.rebuildH), text: d(c.rebuildH).toFixed(1) + ' d' },
            { label: s.kind === 'cloud' ? 'Restore at 125 MB/s' : 'Restore data', v: d(c.restoreH), text: d(c.restoreH).toFixed(1) + ' d', cls: 'acc' },
          ], { max: Math.max(1, s.invest, d(c.fetch), d(c.rebuildH), d(c.restoreH)), width: 210 }),
        ], { gap: 14 });
      },
      art: {
        title: 'The same model in Python (live)', lang: 'py',
        body: (s) => {
          const c = s.c;
          return `data_tb = ${c.data}${s.kind === 'none' ? '                 # no clean copy: nothing to restore' : '                # terabytes to restore'}\nspeed_mb_s = ${s.mbps}             # restore speed\nlink_cap = ${c.link || 'None'}${c.link ? '                # a 1 Gb/s internet link moves 125 MB/s' : '               # copy on site: no link limit'}\nfetch_hours = ${c.fetch}${c.fetch ? '             # bring the tapes back' : '              # nothing to fetch'}\nservers, hours_each, admins = ${s.servers}, 3, 4   # rebuild clean servers first\ninvestigate_days, cost_per_day = ${s.invest}, ${under(s.cost * 1000)}\n\nspeed = min(speed_mb_s, link_cap or speed_mb_s)\nrestore_h = data_tb * 1_000_000 / speed / 3600\nrebuild_h = servers * hours_each / admins\ndays = investigate_days + (fetch_hours + rebuild_h + restore_h) / 24\nprint(f"{days:.1f} days, \${days * cost_per_day:,.0f}")   # ${pyF(c.days, 1)} days, $${pyC(c.dollars)}`;
        },
        hl: [11],
      },
      note: 'The model runs the steps one after another and assumes 4 administrators rebuild servers at 3 hours each, around the clock. Real recoveries overlap some steps and stall on others, such as waiting for new hardware or for the investigation to find how the attacker got in.',
    });

    st({
      text: 'A restore test finds a backup that quietly stopped covering a system before an attack does; that is the "0" in 3-2-1-1-0[^veeam]. The story below is an example.',
      title: 'Alder County\'s finance database, with and without a quarterly restore test (example)',
      state: { test: false },
      controls: [{ k: 'test', type: 'toggle', label: 'Test a restore every quarter' }],
      calc: (s) => ({ out: s.test ? 'The test found the gap in November, and the attack cost one day of data.' : 'The gap was found during the attack, and four months of payments had to be re-entered by hand.' }),
      cap: '**{out}**',
      draw: (f, s) => Timeline([
        { t: 'Aug 2', s: 'The finance database moves to a new disk, E:', sub: 'No one adds E: to the nightly backup job.' },
        ...(s.test ? [{ t: 'Nov 14', s: 'Quarterly restore test: the finance database restores empty', sub: 'The job is fixed the same day.', cls: 'blu' }] : []),
        { t: 'Dec 12', s: 'Ransomware encrypts the servers', cls: 'acc' },
        s.test ? { t: 'Dec 14', s: 'Finance restored from the Dec 11 backup', cls: 'blu' } : { t: 'Dec 14', s: 'Restore fails: the newest copy of the finance data is from Aug 1', cls: 'acc' },
      ], { width: 460 }),
      art: { title: 'Restore test report (example)', lang: 'log', body: (s) => (s.test ? '2026-11-14T10:02:00Z restore-test job=nightly-fin target=sandbox-07\n2026-11-14T10:41:19Z volume C: restored files=12880 status=ok\n2026-11-14T10:41:20Z volume E: not in backup set status=FAIL\n2026-11-14T10:41:21Z result errors=1 ticket=CHG-20431 (add E: to job)' : '# no restore test on record since 2026-05-20'), hl: (s) => (s.test ? [2, 3] : [0]) },
    });

    q({
      q: 'An attacker holds a domain admin account. Which copy is most likely to survive?',
      choices: ['A second backup server in the same domain', 'An immutable copy whose admin account is not in the domain', 'Shadow copies on each file server'],
      a: 1,
      why: 'The immutable copy refuses deletion for its retention period, and its admin login is not one the attacker holds.',
      hints: ['The same domain admin account logs in to it and deletes its restore points.', '', 'Ransomware deletes shadow copies first, often with one PowerShell command.'],
    });

    // =====================================================================
    ch('Deciding whether to pay');
    const QS = [
      ['sanc', 'Could the payment reach a sanctioned person, group or country?'],
      ['restore', 'Can clean, tested backups bring critical services back in time?'],
      ['stolen', 'Was data stolen?'],
    ];
    const OUT = (s) => (s.sanc ? ['Do not pay. Paying a sanctioned person can violate OFAC rules even without knowing. Call the FBI and counsel.', 'acc']
      : s.restore ? [s.stolen ? 'Restore and rebuild; there is no key to buy. Treat the theft as a data breach and notify people as the law requires.' : 'Restore and rebuild; there is nothing to buy.', 'blu']
        : ['No clean copy. Leadership, counsel and the FBI weigh payment as a last resort; the key may be slow or broken, and paying does not get the stolen data back.', 'acc']);
    st({
      text: 'The US government strongly discourages paying, and paying a sanctioned person can violate [[ofac]] rules even if the payer did not know[^ofac]. Click a question to change its answer.',
      title: 'The questions, in the order they decide the answer',
      state: { sanc: false, restore: false, stolen: true },
      cap: (s) => (s.sanc ? 'OFAC applies strict liability: not knowing who the payee was is not a defense[^ofac].'
        : s.restore ? 'CISA, the FBI and their partners do not recommend paying, and a payment would not undo the data theft[^cisaguide].'
          : 'Even here, CISA, the FBI and their partners do not recommend paying, and paying does not ensure the data is decrypted[^cisaguide].'),
      draw: (f, s) => {
        const stop = s.sanc ? 0 : s.restore ? 2 : 1;
        const rows = QS.map(([k, t], i) => H([Box(t, { w: 290, wrap: 266, cls: i <= stop ? '' : 'ghost', tog: k }), Pill(s[k] ? 'Yes' : 'No', { cls: i <= stop ? (s[k] ? 'acc' : 'blu') : 'off', tog: k })], { gap: 10 }));
        const [txt, cls] = OUT(s);
        return V([...rows.flatMap((r) => [r, Arrow({ dir: 'down', len: 18 })]), Box(txt, { w: 350, wrap: 320, cls: cls + ' pop' })], { gap: 2 });
      },
      art: { title: 'OFAC, Updated Advisory on Potential Sanctions Risks for Facilitating Ransomware Payments (2021)', lang: 'text', body: 'OFAC may impose civil penalties for sanctions violations based on strict liability, meaning that a person subject to U.S. jurisdiction may be held civilly liable even if such person did not know or have reason to know that it was engaging in a transaction that was prohibited under sanctions laws and regulations administered by OFAC.' },
      note: 'A summary of federal guidance, not legal advice. Breach-notification duties under state law apply whatever the decision about paying.',
    });

    st({
      text: 'A payment buys promises that cannot be enforced: CISA says paying does not ensure decryption or prevent a leak[^cisaguide], and leaked chat logs of one extortion group identified victims who had paid to keep their incidents quiet[^coveware].',
      title: 'What a payment is supposed to buy, and what it delivers',
      draw: () => Table([
        ['The attacker promises', 'What happens'],
        ['A key that decrypts the files', 'Not guaranteed; decryptors can be slow or broken'],
        ['The stolen data will be deleted', 'Cannot be checked; the copy may be sold or reused'],
        ['The incident stays private', 'Silent Ransom Group\'s leaked chats identified paying victims'],
        ['No further attacks', 'No guarantee, and the money funds more attacks'],
      ], { colW: [190, 280], hi: { 3: 'acc' } }),
      art: { title: '#StopRansomware Guide, response checklist', lang: 'text', body: 'The authoring organizations do not recommend paying ransom. Paying ransom will not ensure your data is decrypted, that your systems or data will no longer be compromised, or that your data will not be leaked.' },
    });

    st({
      text: 'In Q3 2026 the median ransom payment in Coveware\'s cases was $400,000 and the average $1,025,278[^coveware]. An average that far above the median means a smaller number of large payments raise it.',
      title: 'Ransom payments in 2026',
      draw: () => V([
        H([Stat('$400,000', 'median payment, Q3 2026 (Coveware)'), Stat('$1,025,278', 'average payment, Q3 2026 (Coveware)', { lw: 170 })], { gap: 30 }),
        H([Stat('48%', 'of victims whose data was encrypted paid (Sophos)', { cls: 'acc' }), Stat('90%', 'median payment as a share of the demand (Sophos)')], { gap: 30 }),
      ], { gap: 18 }),
      cap: 'Sophos surveyed 2,158 organizations hit by ransomware in the previous 12 months; among the 530 that paid and disclosed the amount, the median payment was $769,000[^sophos26].',
    });

    st({
      text: 'California agencies have decided both ways: UC San Francisco\'s School of Medicine paid more than $1 million in 2020, and Oakland refused an $8 million demand in 2023, after which the attackers released data on thousands of current and former employees[^nbcba].',
      title: 'Three California decisions',
      draw: () => Timeline([
        { t: '2020', s: 'UC San Francisco School of Medicine pays more than $1 million', sub: 'To regain access to critical scientific data encrypted by hackers, according to the university.', cls: 'blu' },
        { t: '2023', s: 'Oakland refuses an $8 million demand', sub: 'The attackers release personal data of thousands of current and former city employees, including police officers.', cls: 'acc' },
        { t: '2026', s: 'Suisun City does not say what was demanded or whether it paid', sub: 'The city manager cites the FBI investigation.' },
      ], { width: 460 }),
    });

    st({
      text: 'OFAC counts a prompt, complete report to law enforcement or [[cisa]] as a significant mitigating factor[^ofac], and the final [[circia]] rule, still under White House review, would require some ransom payments to be reported within 24 hours[^meritalk].',
      title: 'Who to tell (as of December 2026)',
      draw: () => Doc('Ransomware: reporting checklist', [
        { s: 'FBI: the local field office, or ic3.gov', b: true },
        { s: 'CISA: cisa.gov/report', b: true },
        'OFAC: before any payment, if the payee could be sanctioned',
        'Your insurer and counsel: before anyone talks to the attacker',
        '',
        { s: 'CIRCIA: 72-hour incident reports and 24-hour ransom payment reports for covered critical infrastructure. The final rule went to the White House for review on Oct 1, 2026, and is not yet in effect.', cls: 'acc' },
      ], { icon: 'doc', width: 440 }),
    });

    q({
      q: 'Alder County\'s 911 dispatch system is encrypted and its backups were deleted. The board asks whether to pay. What do you check first, and why?',
      a: 'First, whether the payment could reach a sanctioned person, wallet or country, because that can make paying unlawful whatever else is true. Second, whether any clean copy exists anywhere (an offline tape, a vendor-hosted copy, an immutable snapshot), because that removes the need for a key. Third, whether 911 can run elsewhere in the meantime, as Suisun City did by moving dispatch to the county center. Bring in counsel and the FBI before anyone contacts the attacker.',
      why: 'A good answer names the sanctions check, the search for a clean copy and keeping the emergency service running, in that order.',
    });

    // =====================================================================
    ch('Reading the 2026 numbers', { detail: true });
    const TRK = { cp: { name: 'Check Point', m: [964, 1042, 824], tot: '2,830' }, bw: { name: 'Bridewell (ransomware.live)', m: [970, 1064, 855], tot: '2,889' } };
    st({
      text: 'Two trackers counted 2,830 and 2,889 leak-site victims for Q3 2026[^checkpoint][^bridewell]. Both count what ransomware groups claim on their leak sites, not attacks anyone has confirmed.',
      title: 'Leak-site victims per month, Q3 2026 (claims)',
      state: { src: 'cp' },
      controls: [{ k: 'src', type: 'choice', label: 'Tracker', options: [['cp', 'Check Point'], ['bw', 'Bridewell']] }],
      calc: (s) => ({ name: TRK[s.src].name, tot: TRK[s.src].tot }),
      cap: '{name} counted {tot} for the quarter. Bridewell calls leak-site postings "a proxy" for attacks[^bridewell].',
      draw: (f, s) => Bars(['July', 'August', 'September'].map((m, i) => ({ label: m, v: TRK[s.src].m[i], text: TRK[s.src].m[i].toLocaleString('en-US'), cls: 'acc' })), { max: 1100, width: 260 }),
    });

    st({
      text: 'For every ransomware attack publicly reported in Q3 2026, BlackFog counted more than seven leak-site claims that had not been publicly reported or verified[^blackfog].',
      title: 'Q3 2026, as counted by BlackFog',
      draw: () => Bars([{ label: 'Publicly reported', v: 353, text: '353', cls: 'blu' }, { label: 'Leak-site claims only', v: 2668, text: '2,668', cls: 'acc' }], { max: 2668, width: 240 }),
      cap: 'Of the 353 publicly reported attacks, 41 hit government bodies, 24 of them in the US, and data theft was confirmed in 345[^blackfog].',
      note: 'BlackFog counts an attack as publicly reported when news outlets or other public sources report it, whether or not the victim confirms it.',
    });

    const CAL = { rw: { lab: 'Ransomware', v: [185, 169, 290] }, all: { lab: 'All incidents', v: [410, 461, 666] }, gov: { lab: 'Incidents targeting government facilities', v: [53, 54, 163] } };
    st({
      text: 'California\'s statewide count of ransomware incidents rose from 185 in 2021 to 290 in 2023, though the state\'s report credits much of the rise to better tracking[^caloes].',
      title: 'Incidents counted by California\'s state cyber center, 2021 to 2023',
      state: { which: 'rw' },
      controls: [{ k: 'which', type: 'choice', label: 'Count', options: [['rw', 'Ransomware'], ['all', 'All incidents'], ['gov', 'Government targets']] }],
      calc: (s) => ({ lab: CAL[s.which].lab }),
      cap: '{lab}, by year, from the state\'s 2024 report to the Legislature.',
      draw: (f, s) => Bars([2021, 2022, 2023].map((y, i) => ({ label: String(y), v: CAL[s.which].v[i], text: String(CAL[s.which].v[i]), cls: i === 2 ? 'acc' : '' })), { max: 700, width: 280 }),
      art: { title: 'Cal OES report to the Legislature, 2024', lang: 'text', body: 'Ransomware attacks grew by 57% from 2021 to 2023. The increase in attacks is accounted for by [the center\'s] improved operational processes which captured more information. However, it should be noted there continues to be a significant upward trend in ransomware attacks.' },
    });

    const LG = [
      { t: 'August', s: 'Suisun City, California', st: 'Confirmed ransomware: the city manager says files were encrypted and a ransom demanded.', src: 'nbcba' },
      { t: 'Sep 27', s: 'El Cajon, California', st: 'The city confirmed a "network security incident". About 8 TB of files appeared on a leak site; watchdogs attribute the listing to Rhysida. That is the group\'s claim, not the city\'s.', src: 'nbc7' },
      { t: 'Nov 26', s: 'Cook County Circuit Court Clerk, Illinois', st: 'Confirmed ransomware: the clerk\'s office said so on Dec 2, after the online court portal went down on Thanksgiving.', src: 'cbschi' },
      { t: 'Dec 13', s: 'Omaha and Douglas County, Nebraska', st: 'A cyberattack on DOTComm, the shared IT provider for 70 city and county agencies. Officials declined to say what kind or whether there was a ransom demand.', src: 'npm' },
    ];
    st({
      text: 'A government\'s confirmation, a leak-site claim and an unexplained "cyberattack" carry different levels of certainty. Click each 2026 event to see which one it is.',
      title: 'Local governments hit in 2026',
      state: { ev: 1 },
      cap: (s) => `**${LG[s.ev].s}.** ${LG[s.ev].st}[^${LG[s.ev].src}]`,
      draw: (f, s) => Timeline(LG.map((e, i) => ({ t: e.t, s: e.s, cls: i === 1 ? 'ghost' : '', set: ['ev', i] })), { on: s.ev, width: 420 }),
      note: 'Sources: Suisun City[^nbcba], El Cajon[^nbc7], Cook County[^cbschi], Omaha and Douglas County[^npm].',
    });

    st({
      text: 'Law enforcement disrupts groups without ending them: after the December 9, 2026 operation against Akira seized or disrupted more than 300 servers and domains, the group\'s leak site was still online[^bc][^europol].',
      title: 'Share of leak-site victims claimed by the 10 busiest groups, 2026',
      draw: () => Bars([{ label: 'Q1 2026', v: 71, text: '71%' }, { label: 'Q2 2026', v: 58, text: '58%' }, { label: 'Q3 2026', v: 49, text: '49%', cls: 'acc' }], { max: 100, width: 260 }),
      cap: 'Victims are spread over more brands: 117 brands claimed victims in Q3, 42 of them for the first time[^checkpoint].',
      art: { title: 'Europol, December 14, 2026: results of the action against Akira (summary)', lang: 'text', body: '- 1 arrest in Romania: a bulletproof hosting provider\n- more than 1,650 victim notifications sent by Germany\n- more than 300 servers and domains seized or disrupted\n- more than 750 servers imaged\n- more than EUR 3 million seized' },
    });

    q({
      q: 'At 7 a.m. a tracker reports that a ransomware group has listed a California county on its leak site. What do you write in the morning brief?',
      a: 'That a group claims an attack on the county, with the group\'s name, the date of the post and what it says it took; that the claim is not confirmed; what the county has said, if anything; and what you are doing to confirm it (contacting the county, checking for related reports). Do not repeat the stolen data or link to the leak site.',
      why: 'Leak-site listings are claims, and some recycle old data. El Cajon\'s listing, for example, stays a claim until the city says what was taken.',
    });
  },
});
