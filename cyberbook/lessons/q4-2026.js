// The threat picture, December 2026: what happened in October to December 2026 and what a California defender does about it.
LESSON({
  id: 'q4-2026',
  track: 'start',
  title: 'The threat picture, December 2026',
  minutes: 35,
  card: 'October to December 2026 on one filterable timeline: exploits within hours, AI-driven attacks, Iran and China, ransomware and new cryptography deadlines.',
  summary: 'A briefing on the last quarter of 2026 for California state and local defenders: what happened, how each attack works, what is confirmed and what is only claimed, and what to do this week.',
  keyPoints: [
    'A working exploit now exists within a day of a flaw becoming known, against about 23 days in 2025, so internet-facing systems need fixes within hours, ranked by exploitation and exposure[^cdtai].',
    'Attackers exploited [[nemesiis]] in Microsoft [[iis]] within hours of the December 8 fix and copied [[machinekey|machine keys]] from some servers, so a patched server can stay open to them until its keys are rotated[^bcnem][^huntress].',
    'AI agent frameworks such as [[artex]] reached privileged access in under three hours in some intrusions, and [[cisa]] has responded to such incidents at state and local governments[^bcartex][^cisaaof].',
    'In early December, attacks or disruptions hit unemployment systems in at least 17 states, and at least seven took their portals offline; California was not among the states named[^ssui][^cbsui].',
    'Chrome plans to stop trusting [[p256]] certificate authorities in public certificate chains from March 15, 2027, and California state entities must move their public certificates off them by March 8, 2027[^chrome][^tl2605].',
    'Iranian units have disrupted equipment through internet-exposed controllers while Iran-linked personas overstate their hacks, and Lumen\'s Black Lotus Labs found that China\'s [[volt]] targeted Hawaii, California and Texas most[^aa26097a][^swcalwater][^nextgov].',
  ],
  defs: {
    nemesiis: ['NemesIIS', 'vulnerability', 'The name researchers gave CVE-2026-142748, a flaw in how ASP.NET on Microsoft IIS compiles pages, fixed on December 8, 2026. One crafted web request lets an attacker run code on an IIS server that hosts classic ASP.NET, including Exchange Outlook on the web and SharePoint.'],
    iis: ['IIS', 'software', 'Internet Information Services: the web server built into Windows Server. It hosts ASP.NET applications such as Exchange Outlook on the web, SharePoint and many county and court portals.'],
    machinekey: ['machine key', 'secret', 'The ASP.NET validation and decryption keys a server uses to sign and encrypt ViewState and login cookies. Anyone who holds them can forge data the server will trust.'],
    viewstate: ['ViewState', 'data format', 'A hidden form field in which an ASP.NET Web Forms page carries its state between requests, signed with the machine key. A forged ViewState signed with a stolen key can make the server load an attacker\'s object and run code.'],
    webshell: ['web shell', 'malware', 'A small script an attacker places on a web server, such as an .aspx file, that runs commands sent in web requests. It gives the attacker a way back in.'],
    artex: ['ARTEX', 'attack tool', 'An open-source AI agent framework for penetration testing, written in Go and published on GitHub in July 2026. It connects to commercial LLMs and runs reconnaissance, exploitation, privilege escalation and data theft; the FBI says attackers have used it since at least August 2026.'],
    volt: ['Volt Typhoon', 'threat actor', 'A Chinese state-sponsored group that US agencies say hides inside US infrastructure networks so it can disrupt them in a crisis. It routes its traffic through hijacked routers and other small devices.'],
    handala: ['Handala', 'threat actor', 'A persona that presents itself as pro-Palestinian hacktivists and is widely linked to Iran\'s intelligence ministry. It often claims more access and damage than investigators later confirm.'],
    turntag: ['TURNTAG', 'malware', 'A small Python tool, named by Dragos in December 2026, that reads and overwrites values in internet-reachable Rockwell controllers over EtherNet/IP. It does not need an exploit or a password.'],
    tag: ['tag', 'controller term', 'A named value in a Rockwell Logix controller\'s memory, such as a timer preset, an alarm-enable bit or a pump command. The control program reads its tags as it runs, so changing a tag changes the process.'],
    enip: ['EtherNet/IP', 'industrial protocol', 'An industrial protocol that carries the Common Industrial Protocol (CIP) over ordinary Ethernet and TCP/IP, on TCP port 44818. HMIs and engineering tools use it to read and write values in Rockwell controllers.'],
    p256: ['P-256', 'elliptic curve', 'The NIST elliptic curve also called secp256r1 or prime256v1, used with ECDSA for signatures in many TLS certificates. Chrome plans to stop trusting certificate authority keys on this curve from March 15, 2027.'],
    certauth: ['certificate authority', 'organization', 'An organization or system that signs certificates, vouching that a public key belongs to a domain name. A browser trusts a site\'s certificate only if it chains up to a root certificate authority in the browser\'s trust store.'],
    hybridkx: ['hybrid key exchange', 'TLS feature', 'A TLS key agreement that combines a classical algorithm with a post-quantum one, such as X25519MLKEM768 (X25519 plus ML-KEM-768), so a session stays secret unless both are broken.'],
  },
  sources: {
    cdtai: { t: 'Defending at the Speed of AI: An Operational Implementation Guide for Public Sector CIOs, v1.0', by: 'California Department of Technology', d: '2026-06', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/06/CA_Defending_at_Speed_of_AI_Implementation_Guide.pdf' },
    talos: { t: 'There\'s only so much code: the rise in vulnerability numbers', by: 'Cisco Talos', d: '2026-10-20', u: 'https://blog.talosintelligence.com/theres-only-so-much-code-the-rise-in-vulnerability-numbers/' },
    zdi: { t: 'The December 2026 Security Update Review', by: 'Zero Day Initiative', d: '2026-12-08', u: 'https://www.thezdi.com/blog/2026/12/8/the-december-2026-security-update-review' },
    swpatch: { t: 'Microsoft\'s December Patches Fix 1,300 Flaws but Not the Exchange Zero-Day', by: 'SecurityWeek', d: '2026-12-08', u: 'https://www.securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day/' },
    bcnem: { t: 'Critical NemesIIS Microsoft flaw now widely exploited in attacks', by: 'BleepingComputer', d: '2026-12-10', u: 'https://www.bleepingcomputer.com/news/security/critical-nemesiis-microsoft-flaw-now-widely-exploited-in-attacks/' },
    huntress: { t: 'Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET', by: 'Huntress', d: '2026-12-15', u: 'https://huntress.com/blog/nemesiis-exploitation-iis-aspnet' },
    darkread: { t: 'NemesIIS Exploitation Surges as Attackers Hunt for ASP.NET Keys', by: 'Dark Reading', d: '2026-12-11', u: 'https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys' },
    sdcourt: { t: 'San Diego Superior Court Computer Systems Affected by Global Cybersecurity Incident', by: 'Superior Court of California, County of San Diego', d: '2026-12-14', u: 'https://www.sdcourt.ca.gov/news/san-diego-superior-court-computer-systems-affected-global-cybersecurity-incident' },
    msmk: { t: 'Code injection attacks using publicly disclosed ASP.NET machine keys', by: 'Microsoft Threat Intelligence', d: '2025-02-06', u: 'https://www.microsoft.com/en-us/security/blog/2025/02/06/code-injection-attacks-using-publicly-disclosed-asp-net-machine-keys/' },
    ciscoadv: { t: 'Cisco Secure Firewall Adaptive Security Appliance and Secure Firewall Threat Defense Software VPN Web Server Remote Code Execution Vulnerability', by: 'Cisco', d: '2026-12-16', u: 'https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV' },
    thncisco: { t: 'Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls', by: 'The Hacker News', d: '2026-12-16', u: 'https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html' },
    hivepro: { t: 'AI-Driven Actor Hijacks vCenter SSO via CVE-2026-123903', by: 'Hive Pro (HiveForce Labs)', d: '2026-12-10', u: 'https://www.hivepro.com/threat-advisory/ai-driven-actor-hijacks-vcenter-sso-via-cve-2026-123903' },
    bcvc: { t: 'CISA warns of critical VMware vCenter Server flaw exploited in attacks', by: 'BleepingComputer', d: '2026-12-16', u: 'https://www.bleepingcomputer.com/news/security/cisa-warns-of-critical-vmware-vcenter-server-flaw-exploited-in-attacks/' },
    kev: { t: 'Known Exploited Vulnerabilities Catalog, version 2026.12.16', by: 'CISA', d: '2026-12-16', u: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
    bcartex: { t: 'FBI warns ARTEX AI hacking tool is powering global cyberattacks', by: 'BleepingComputer', d: '2026-11-15', u: 'https://www.bleepingcomputer.com/news/security/fbi-warns-artex-ai-hacking-tool-is-powering-global-cyberattacks/' },
    ipartex: { t: 'CISA and FBI Issue Alerts on Malicious Use of Agentic AI Frameworks', by: 'Covington, Inside Privacy', d: '2026-12-15', u: 'https://www.insideprivacy.com/artificial-intelligence/cisa-and-fbi-issue-alerts-on-malicious-use-of-agentic-ai-frameworks/' },
    cisaaof: { t: 'Defending Against Malicious Use of Agentic Offensive Frameworks', by: 'CISA', d: '2026-12-15', u: 'https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks' },
    apui: { t: 'Maryland becomes first state to declare emergency over cyberattacks targeting government agencies', by: 'Associated Press', d: '2026-12-11', u: 'https://apnews.com/article/unemployment-systems-offline-cyberattacks-ai-states-f1b7a062c2e6266ad4f1fb999c92f292' },
    ssui: { t: 'Two more states report unemployment system cyberattacks as others ramp up defenses amid barrage', by: 'StateScoop', d: '2026-12-15', u: 'https://statescoop.com/two-more-states-report-unemployment-system-cyberattacks-as-others-ramp-up-defenses-amid-barrage/' },
    cbsui: { t: 'Suspected AI cyberattacks hit multiple state unemployment websites', by: 'CBS News', d: '2026-12-10', u: 'https://www.cbsnews.com/news/outages-hit-multiple-state-unemployment-websites/' },
    njdol: { t: 'Directed by Governor Sherrill, New Jersey Department of Labor Proactively Protects Workers and Families after Systems Incident', by: 'New Jersey Department of Labor and Workforce Development', d: '2026-12-10', u: 'https://www.nj.gov/labor/lwdhome/press/2026/20261210_cybersecurity_incident.shtml' },
    ssssa: { t: 'Social Security disables connections with state unemployment insurance systems following slew of cyberattacks', by: 'StateScoop', d: '2026-12-14', u: 'https://statescoop.com/social-security-disables-connections-with-state-unemployment-insurance-systems-following-slew-of-cyberattacks/' },
    mdgov: { t: 'Governor Moore Declares State of Emergency to Protect Marylanders Against Recent AI-Driven Cyber Incidents', by: 'Office of Governor Wes Moore', d: '2026-12-11', u: 'https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc' },
    dragos: { t: 'TURNTAG ICS Malware: What Asset Owners Should Do', by: 'Dragos', d: '2026-12-09', u: 'https://www.dragos.com/blog/turntag-ics-malware-struvite' },
    dragosbrief: { t: 'TURNTAG: The Tenth ICS Malware and the Threat Group Behind It', by: 'Dragos', d: '2026-12', u: 'https://hub.dragos.com/hubfs/Reports/dragos-intel-brief-turntag-2026.pdf' },
    aa26097a: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A)', by: 'CISA, FBI, NSA, EPA, DOE, US Cyber Command and Treasury', d: '2026-07-22', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-097a' },
    record: { t: 'EU sanctions Iranian cyber unit over fridge sabotage attacks in France', by: 'The Record', d: '2026-12-14', u: 'https://therecord.media/iran-cyberattacks-france-eu' },
    reuters: { t: 'Iran-linked hackers steal US inmate data, send bomb threats to jails', by: 'Reuters', d: '2026-12-04', u: 'https://www.reuters.com/3fec1b0a85a0/world/us/iran-linked-hackers-steal-us-inmate-data-send-bomb-threats-jails-2026-12-04/' },
    swcalwater: { t: 'Cal Water Says No OT Systems Breached in Iranian Handala Cyberattack', by: 'SecurityWeek', d: '2026-06-25', u: 'https://www.securityweek.com/cal-water-finds-no-evidence-of-ot-activity-after-hackers-claimed-they-could-disrupt-water-supply/' },
    metro: { t: 'Iranian hackers responsible for Los Angeles transit system breach, Israeli researchers say', by: 'Reuters', d: '2026-05-26', u: 'https://www.reuters.com/legal/litigation/iranian-hackers-responsible-los-angeles-transit-system-breach-israeli-2026-05-26/' },
    swmetro: { t: 'LA Metro Cyberattack Linked to Iranian State-Sponsored Hackers', by: 'SecurityWeek', d: '2026-05-27', u: 'https://www.securityweek.com/la-metro-cyberattack-linked-to-iranian-state-sponsored-hackers/' },
    cyberscoop: { t: 'Researchers uncover Volt Typhoon\'s covert, ephemeral network', by: 'CyberScoop', d: '2026-10-28', u: 'https://cyberscoop.com/volt-typhoon-silent-train-covert-ephemeral-network-black-lotus-labs/' },
    nextgov: { t: 'China\'s \'Volt Typhoon\' quietly built another hacking network following US crackdown, new findings say', by: 'Nextgov/FCW', d: '2026-10-28', u: 'https://www.nextgov.com/cybersecurity/2026/10/chinas-volt-typhoon-quietly-built-another-hacking-network-following-us-crackdown-new-findings-say/416848/' },
    checkpoint: { t: 'State of Ransomware Q3 2026: Record 2,830 Victims', by: 'Check Point Research', d: '2026-11-18', u: 'https://blog.checkpoint.com/security/ransomware-reaches-record-highs-in-q3-2026-as-the-threat-landscape-fragments/' },
    guidepoint: { t: 'GRIT Q3 2026 Ransomware Report: Top Takeaways', by: 'GuidePoint Security', d: '2026-10-08', u: 'https://www.guidepointsecurity.com/blog/ransomware-insights-q3-2026/' },
    coveware: { t: 'The Silent Ransom Group Leak Shows Why Paying for Silence Fails', by: 'Coveware by Veeam', d: '2026-10-28', u: 'https://coveware.com/2026/10/the-silent-ransom-group-leak-shows-why-paying-for-silence-fails/' },
    nbc7: { t: 'Suspected cyberattack targets City of El Cajon', by: 'NBC 7 San Diego', d: '2026-11-23', u: 'https://www.nbcsandiego.com/news/local/suspected-cyberattack-targets-city-el-cajon/4105754/' },
    vcstar: { t: 'Oxnard Union cyber attack takes out systems, possibly exposes data', by: 'Ventura County Star', d: '2026-12-08', u: 'https://www.vcstar.com/story/news/education/schoolwatch/2026/12/08/oxnard-union-cyber-attack-takes-out-systems-possibly-exposes-data/93146399007/' },
    oxnard: { t: 'Cyber Incident Update', by: 'Oxnard Union High School District', d: '2026-12-14', u: 'https://www.oxnardunion.org/about-us/cyber-incident-2026/cyber-incident-update' },
    latimes: { t: 'LADWP shuts down billing website after attempted cyberattack', by: 'Los Angeles Times', d: '2026-12-11', u: 'https://www.latimes.com/california/story/2026-12-11/ladwp-shuts-down-billing-website-after-attempted-cyberattack' },
    cisajoint: { t: 'Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities', by: 'ONCD, NSA and CISA', d: '2026-12-02', u: 'https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities' },
    nsa: { t: 'NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems', by: 'National Security Agency', d: '2026-12-02', u: 'https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/' },
    nist: { t: 'NIST Statement on Implications of Recent Research on Cryptographic Security', by: 'NIST', d: '2026-12-03', u: 'https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security' },
    recordcrypto: { t: 'Feds: AI firms disclosed \'recent discoveries\' on cryptography; NSA wants quicker move to quantum resistance', by: 'The Record', d: '2026-12-02', u: 'https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance' },
    chrome: { t: 'Keeping HTTPS Connections Safe in Chrome', by: 'Google', d: '2026-12-03', u: 'https://blog.google/security/keeping-https-connections-safe-in-chrome/' },
    eo: { t: 'Executive Order N-16-26', by: 'Governor of California', d: '2026-12-11', u: 'https://www.gov.ca.gov/wp-content/uploads/2026/12/N-16-26-AI-Implementation.FINAL-SIGNED.pdf' },
    tl2605: { t: 'Technology Letter 26-05', by: 'California Department of Technology', d: '2026-12-14', u: 'https://www.cdt.ca.gov/policy/technology-letters/technology-letter-26-05/' },
    hr1520: { t: 'H.R. 1520 (119th Congress), enrolled text', by: 'Congress.gov', d: '2026-12-12', u: 'https://www.congress.gov/bill/119th-congress/house-bill/1520/text' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------ the quarter on one timeline
    ch('The quarter on one timeline');
    const CAT = [['all', 'All'], ['exploit', 'Exploited flaws'], ['ai', 'AI-driven attacks'], ['nation', 'Nation-states'], ['ics', 'Industrial controls'], ['crime', 'Ransomware and crime'], ['policy', 'Policy and cryptography']];
    const CATN = Object.fromEntries(CAT);
    const EV = [
      { d: 'Oct 20', cat: 'exploit', ca: false, st: 'assessment', src: ['talos'], t: 'Published flaws double; exploited flaws grow far less', what: 'Cisco Talos counted 105% more published CVEs than a year earlier but only 37% more additions to CISA\'s list of known-exploited flaws. Microsoft fixed 1,415 flaws in October, against about 100 a month before June.', why: 'A team that patches by CVSS score alone now faces ten times the old monthly volume or more, very little of it exploited.', todo: 'Rank fixes by known exploitation and internet exposure first.', status: 'Counted by Cisco Talos.' },
      { d: 'Oct 28', cat: 'nation', ca: true, st: 'assessment', src: ['cyberscoop', 'nextgov'], t: 'Volt Typhoon\'s "Silent Train" relay network exposed', what: 'Lumen\'s Black Lotus Labs said China\'s Volt Typhoon has routed its intrusions through rotating chains of hijacked devices since late 2023, and that Hawaii, California and Texas were its main US focus.', why: 'The group\'s victims include utilities, transport and emergency services, and US officials say it prepares to disrupt infrastructure in a crisis.', todo: 'Keep management interfaces off the internet and alert on administrator logins from unusual addresses.', status: 'Assessment by Lumen\'s Black Lotus Labs.' },
      { d: 'Nov 13', cat: 'ai', ca: false, st: 'confirmed', src: ['bcartex'], t: 'FBI warns about the ARTEX attack framework', what: 'An FBI FLASH said attackers have used ARTEX, an open-source AI agent framework, since at least August 2026, and that some intrusions went from first targeting to privileged access in under three hours.', why: 'A defender who takes days to respond is too late for intrusions that reach privileged access in under three hours.', todo: 'List your internet-facing applications and alert on bursts of automated requests.', status: 'FBI advisory.' },
      { d: 'Nov 18', cat: 'crime', ca: false, st: 'assessment', src: ['checkpoint', 'guidepoint'], t: 'Record ransomware quarter: 2,830 victims', what: 'Check Point counted a record 2,830 victims listed on ransomware leak sites in July to September 2026, posted by 117 groups.', why: 'Victim counts keep rising even as fewer victims pay, so attack volume is not falling.', todo: 'Test a restore from offline backups and confirm EDR runs on every server.', status: 'Leak-site counts compiled by Check Point.' },
      { d: 'Nov 23', cat: 'crime', ca: true, st: 'claim', src: ['nbc7'], t: 'Ransomware group lists El Cajon data', what: 'The Rhysida group claimed about 8 TB of El Cajon city data, including W-2 forms, 911 recordings and undercover police rosters. The city had confirmed a "network security incident" on September 27.', why: 'Stolen police and 911 data can endanger officers and callers long after systems are restored.', todo: 'Know where your most sensitive records live and who can reach them.', status: 'Incident confirmed by the city; the data claims are Rhysida\'s.' },
      { d: 'Nov 30', cat: 'ai', ca: false, st: 'confirmed', src: ['cisaaof'], t: 'CISA alert on AI-driven attack frameworks', what: 'CISA said it has responded to numerous incidents involving frameworks such as ARTEX at federal agencies, state and local governments and critical infrastructure.', why: 'CISA says the frameworks use known techniques, faster and against more targets.', todo: 'Apply CISA\'s list: reduce exposure, patch by risk, phishing-resistant MFA, central logs and rehearsed playbooks.', status: 'CISA alert, updated December 8 and 15.' },
      { d: 'Dec 2', cat: 'policy', ca: false, st: 'confirmed', src: ['cisajoint', 'nsa'], t: 'US agencies: AI firms found weaknesses in some cryptography', what: 'ONCD, NSA and CISA said AI companies had disclosed discoveries that affect some cryptography in use, and that their current assessment is that these advances "do not present an immediate and widespread threat" to that cryptography. NSA told national security system owners to speed up the move to post-quantum cryptography immediately.', why: 'Public-key systems that last for years, from certificates to device firmware, may need replacing sooner than planned.', todo: 'Start or finish an inventory of where your systems use public-key cryptography.', status: 'Joint government statement; it did not describe the discoveries.' },
      { d: 'Dec 2', cat: 'ai', ca: false, st: 'confirmed', src: ['ssui', 'cbsui', 'njdol', 'apui'], t: 'Attacks hit state unemployment systems', what: 'In early December, attacks or disruptions hit unemployment systems in at least 17 states, and at least seven took their portals offline; New Jersey took its systems offline on December 2. An official in one affected state told AP of spikes in claims filed in dead people\'s names and unusual changes to claimants\' email and bank details.', why: 'Benefit portals in every state, California\'s included, are exposed to the same kind of attack.', todo: 'Alert on bank-account and email changes shortly before a payment, and rate-limit claim and login pages.', status: 'Outages confirmed by states; many have not confirmed that AI was involved.' },
      { d: 'Dec 3', cat: 'policy', ca: false, st: 'confirmed', src: ['chrome'], t: 'Chrome to distrust P-256 certificate authorities', what: 'Google said that from March 15, 2027 Chrome intends to stop trusting certificate authority keys that use ECDSA P-256 in chains to its root store, and plans to show a full-page warning on affected sites.', why: 'A public website whose certificate chains to a P-256 certificate authority will look broken to most visitors.', todo: 'Check every public site\'s certificate chain and order replacements now.', status: 'Google announcement, updated December 11.' },
      { d: 'Dec 4', cat: 'nation', ca: false, st: 'claim', src: ['reuters'], t: 'Iran-linked Handala claims jail tablet hacks', what: 'Officials at jails in Texas, Iowa and Oklahoma confirmed that bomb threats appeared on inmate tablets. Handala claimed the access and shared 130 GB of jail-linked data with Reuters.', why: 'A vendor that serves many counties can expose all of them at once.', todo: 'List vendors with remote access to county systems and check how they log in.', status: 'Threats confirmed by jail officials; how the attackers got in rests on Handala\'s claims.' },
      { d: 'Dec 4', cat: 'crime', ca: true, st: 'confirmed', src: ['oxnard', 'vcstar'], t: 'Oxnard Union High School District takes systems offline', what: 'The district shut down parts of its network after unauthorized activity connected to its student information system; teachers lost access on December 4, the Ventura County Star reported. As of December 14 it had not determined whether personal data was taken.', why: 'Student information systems hold data on thousands of minors.', todo: 'Check MFA and administrator access on your student information system and at its vendor.', status: 'Confirmed by the district; the December 4 date comes from local reporting.' },
      { d: 'Dec 6', cat: 'crime', ca: true, st: 'confirmed', src: ['latimes'], t: 'LADWP takes its billing portal offline', what: 'The Los Angeles Department of Water and Power removed servers after "attempted malicious activity" on its customer self-service portal and found no evidence of access to customer data.', why: 'Taking a portal down fast can be the right call even when customers lose online payments for days.', todo: 'Plan a temporary payment path before you need one.', status: 'Confirmed by LADWP.' },
      { d: 'Dec 8', cat: 'exploit', ca: false, st: 'confirmed', src: ['zdi', 'swpatch'], t: 'Microsoft\'s December release covers 1,329 flaws', what: 'December\'s Patch Tuesday covered 1,329 CVEs. Two were listed as under active attack, but one, an Exchange flaw, got only a mitigation, not a patch.', why: 'Volume like this cannot be triaged by hand or by CVSS score alone.', todo: 'Apply Microsoft\'s Exchange mitigation if you run Exchange on premises; patch exploited and internet-facing flaws first.', status: 'Counted by ZDI and SecurityWeek.' },
      { d: 'Dec 8', cat: 'exploit', ca: false, st: 'confirmed', src: ['bcnem', 'huntress', 'kev'], t: 'NemesIIS: IIS flaw exploited within hours', what: 'Attackers exploited CVE-2026-142748 in ASP.NET on IIS within hours of the December 8 fix. Huntress counted 3,722 affected servers at about 3,354 organizations by December 15.', why: 'On some servers attackers copied the ASP.NET machine keys, which can let them back in after the patch.', todo: 'Patch, rotate machine keys and hunt for web shells on every IIS server.', status: 'In CISA\'s KEV catalog, marked as used by ransomware.' },
      { d: 'Dec 9', cat: 'ics', ca: false, st: 'assessment', src: ['dragosbrief', 'dragos'], t: 'Dragos names TURNTAG, the tenth known ICS malware', what: 'Dragos said a group it calls STRUVITE tried to lock operators out of about 1,800 internet-exposed Rockwell MicroLogix controllers in late July 2026, then used TURNTAG to overwrite values on more than 300 CompactLogix controllers.', why: 'The tool did not use an exploit or a password: it wrote to controllers that anyone on the internet could reach.', todo: 'Take controllers off the internet and turn on CIP Security where it is supported.', status: 'Dragos assessment; Dragos does not attribute STRUVITE to any country.' },
      { d: 'Dec 11', cat: 'ai', ca: false, st: 'confirmed', src: ['mdgov'], t: 'Maryland declares a cyber state of emergency', what: 'Governor Wes Moore declared a state of emergency over "AI-driven" cyber incidents, including one that took Maryland\'s unemployment system offline, and the state is working with the Maryland National Guard.', why: 'Maryland said vendor backlogs limited the outside technical help it could bring in.', todo: 'Line up incident response help now, before a wave of attacks ties up every vendor.', status: 'Announced by the Governor\'s office.' },
      { d: 'Dec 11', cat: 'policy', ca: true, st: 'confirmed', src: ['eo'], t: 'California Executive Order N-16-26', what: 'Governor Newsom ordered CDT to direct state entities, within 72 hours, to retire weak encryption, and ordered Cal OES to update its risk assessment for critical infrastructure.', why: 'The order led to the deadlines in CDT\'s Technology Letter 26-05.', todo: 'State entities: read Technology Letter 26-05 and assign an owner for each deadline.', status: 'Signed executive order.' },
      { d: 'Dec 12', cat: 'policy', ca: false, st: 'confirmed', src: ['hr1520'], t: 'Stopgap law funds CISA to March 19, 2027', what: 'A funding law signed December 12 keeps CISA funded and extends the Cybersecurity Information Sharing Act of 2015 to March 19, 2027.', why: 'Federal funding, and legal protection for sharing threat data, could lapse again in March.', todo: 'Keep sharing channels that do not depend on federal funding.', status: 'Public Law 119-163.' },
      { d: 'Dec 14', cat: 'exploit', ca: true, st: 'confirmed', src: ['sdcourt'], t: 'San Diego Superior Court disrupted by NemesIIS', what: 'The court said the Microsoft web server flaw caused temporary disruptions to public-facing services, with no confirmed compromise of sensitive data.', why: 'NemesIIS has reached California public institutions.', todo: 'Check every IIS server you run, including servers a vendor manages for you.', status: 'Confirmed by the court.' },
      { d: 'Dec 14', cat: 'nation', ca: false, st: 'confirmed', src: ['record'], t: 'EU sanctions Iranian unit over refrigeration sabotage', what: 'The EU sanctioned the IRGC cyber unit Shahid Kaveh, which France blamed for disrupting refrigeration at about 700 supermarkets, causing stock losses and at least 15 fires.', why: 'An Iranian unit has caused physical damage through exposed building and industrial controls.', todo: 'Find refrigeration, HVAC and building controllers reachable from the internet.', status: 'Attribution by France and the EU.' },
      { d: 'Dec 14', cat: 'policy', ca: true, st: 'confirmed', src: ['tl2605'], t: 'CDT Technology Letter 26-05 sets cryptography deadlines', what: 'State entities must inventory cryptography on priority systems by February 15, 2027, and move public certificates off P-256 chains and replace weak cryptography on priority systems by March 8, 2027.', why: 'A public certificate left on a P-256 chain will show up as a browser warning on a public state service.', todo: 'Find every public certificate your entity owns and who renews it.', status: 'Issued by CDT.' },
      { d: 'Dec 15', cat: 'exploit', ca: false, st: 'confirmed', src: ['hivepro', 'bcvc', 'kev'], t: 'vCenter login flaw exploited five days after its fix', what: 'Broadcom fixed CVE-2026-123903, a CVSS 9.8 login bypass in the directory behind vCenter single sign-on, on November 24. Hive Pro reported that on November 29 an attacker used a public exploit against an internet-facing vCenter in Japan, added an administrator account named svcmon and copied the key that signs vCenter\'s login tokens. CISA added the flaw to KEV on December 15.', why: 'With that signing key an attacker can forge a login for any vCenter user, and Hive Pro says the forgery keeps working after patching and password resets until the key is replaced.', todo: 'Patch vCenter, keep it off the internet, remove unknown single sign-on administrators and, if it was exposed before the patch, replace its token-signing certificate.', status: 'Exploitation confirmed by the KEV listing; Hive Pro calls the attacker AI-assisted but has not published its evidence for that.' },
      { d: 'Dec 16', cat: 'exploit', ca: false, st: 'confirmed', src: ['ciscoadv', 'kev'], t: 'Cisco firewall VPN flaw exploited', what: 'Cisco disclosed CVE-2026-131524, a CVSS 10.0 flaw in the VPN web server of its ASA and FTD firewalls. Cisco learned of exploitation in November; the fix had shipped in September.', why: 'A firewall patched in September is protected against this flaw but may still need newer VPN fixes; one left unpatched may already hold an intruder.', todo: 'Confirm a fixed release on every ASA and FTD with remote-access VPN, and check exposed ones for compromise.', status: 'Confirmed by Cisco; CISA set December 19 as the federal deadline.' },
    ];
    const visible = (s) => EV.map((e, i) => ({ ...e, i })).filter((e) => (s.cat === 'all' || e.cat === s.cat) && (!s.ca || e.ca) && (!s.conf || e.st === 'confirmed'));
    const pick = (s) => { const v = visible(s); return v.find((e) => e.i === s.sel) || v[0] || null; };
    const TAGC = { confirmed: 'var(--ink3)', assessment: 'var(--bluT)', claim: 'var(--accT)' };
    const evRow = (e, open) => `<div class="clk" data-set="sel" data-v="${e.i}" style="cursor:pointer;border:1px solid var(--line2);border-left:5px solid ${open ? 'var(--acc)' : e.ca ? 'var(--blu)' : 'var(--line2)'};border-radius:7px;padding:5px 9px;margin:0 0 5px;background:var(--card);line-height:1.35">`
      + `<div style="font-size:12px;color:var(--ink3)"><span class="mono">${esc(e.d)}</span> · ${esc(CATN[e.cat])}${e.ca ? ' · <b style="color:var(--bluT)">California</b>' : ''} · <b style="color:${TAGC[e.st]}">${esc(e.st)}</b></div>`
      + `<div style="font-size:14.5px;font-weight:600">${esc(e.t)}</div>`
      + (open ? `<div style="font-size:13.5px;margin-top:5px">${esc(e.what)}</div>`
        + `<div style="font-size:13.5px;margin-top:5px"><b>Why it matters:</b> ${esc(e.why)}</div>`
        + `<div style="font-size:13.5px;margin-top:5px;color:var(--accT)"><b>What to do:</b> ${esc(e.todo)}</div>`
        + `<div style="font-size:12.5px;margin-top:5px;color:var(--ink3)">${esc(e.status)}</div>` : '')
      + '</div>';
    st({
      text: 'Filter the quarter\'s main events by kind, by California or by how well they are confirmed, then click an event to see what happened, why it matters and what to do.',
      title: 'October 20 to December 16, 2026',
      state: { cat: 'all', ca: false, conf: false, sel: 13 },
      controlsTop: true,
      controls: [
        { k: 'cat', type: 'choice', label: 'Show', options: CAT },
        { k: 'ca', type: 'toggle', label: 'Only California' },
        { k: 'conf', type: 'toggle', label: 'Hide claims and single-company assessments' },
      ],
      calc: (s) => ({ n: visible(s).length }),
      cap: (s) => { const e = pick(s); return e ? '{n} events shown. Sources for the open event: ' + e.src.map((k) => '[^' + k + ']').join('') : 'No events match these filters.'; },
      view: (f, s) => { const e = pick(s); const v = visible(s); return v.length ? v.map((x) => evRow(x, e && x.i === e.i)).join('') : '<p style="color:var(--ink3)">No events match these filters.</p>'; },
      note: 'A blue edge marks an event in California or one that binds California entities. "Claim" marks an attacker\'s statement; "assessment" marks one company\'s research.',
    });

    const WHO = {
      oxn: ['Oxnard Union High School District took systems offline after unauthorized activity.', 'The district itself', 'confirmed', 'The victim describes its own incident.', 'Oxnard Union says unauthorized activity forced it to take systems offline.', 'oxnard'],
      ecj: ['Attackers stole 911 recordings from El Cajon.', 'The Rhysida ransomware group, on its leak site', 'claim', 'An attacker\'s statement, made to pressure the victim into paying.', 'Rhysida claims it stole 911 recordings; the city has not said what was taken.', 'nbc7'],
      volt: ['Volt Typhoon targeted California more than most states.', 'Lumen\'s Black Lotus Labs', 'assessment', 'One company\'s research, based on what its own network can see.', 'Lumen\'s Black Lotus Labs reports that California was one of the three US states Volt Typhoon focused on most.', 'nextgov'],
      fr: ['An IRGC unit sabotaged refrigeration at about 700 French supermarkets.', 'The governments of France and the EU', 'confirmed', 'A formal government attribution, backed by sanctions.', 'France and the EU attribute the sabotage to the IRGC unit Shahid Kaveh.', 'record'],
      ui: ['AI drove the attacks on state unemployment systems.', 'Maryland\'s governor; many affected states have not said so', 'mixed', 'The outages are confirmed; the role of AI is confirmed by only some states.', 'Maryland calls the attacks AI-driven; many other affected states have not confirmed that AI was involved.', 'ssui'],
    };
    st({
      text: 'Each statement in this briefing is labeled by who stands behind it: the victim or a government (confirmed), one security company (assessment) or the attacker (claim)[^nbc7][^nextgov][^record].',
      title: 'Who says so?',
      state: { w: 'ecj' },
      controls: [{ k: 'w', type: 'choice', label: 'Statement', options: [['oxn', 'Oxnard'], ['ecj', 'El Cajon'], ['volt', 'Volt Typhoon'], ['fr', 'France'], ['ui', 'Unemployment']] }],
      cap: (s) => 'Write it as: ' + WHO[s.w][4] + '[^' + WHO[s.w][5] + ']',
      view: (f, s) => { const w = WHO[s.w], col = w[2] === 'claim' ? 'var(--accT)' : w[2] === 'confirmed' ? 'var(--ink3)' : 'var(--bluT)'; return `<div style="border:1px solid var(--line2);border-radius:8px;padding:8px 11px;background:var(--card);line-height:1.4"><div style="font-size:12px;color:var(--ink3)">Statement · <b style="color:${col}">${esc(w[2])}</b></div><div style="font-size:15px;font-weight:600;margin-top:2px">${esc(w[0])}</div><div style="font-size:13.5px;margin-top:6px"><b>Who says so:</b> ${esc(w[1])}</div><div style="font-size:13.5px;margin-top:4px"><b>Weight:</b> ${esc(w[3])}</div></div>`; },
    });
    q({
      q: 'Which of these is a claim rather than a confirmed fact?',
      choices: ['Bomb threats appeared on inmate tablets in jails in Texas, Iowa and Oklahoma', 'Handala got into the jails\' systems through the tablet vendors', 'Maryland\'s governor declared a state of emergency on December 11'],
      a: 1,
      why: 'Jail officials confirmed the threats on the tablets; how the attackers got in rests on Handala\'s own statements and the files it chose to share[^reuters].',
      hints: ['Jail officials confirmed the threats to Reuters.', '', 'The Governor\'s office announced the declaration.'],
    });

    // ------------------------------------------------------------ speed of exploitation
    ch('Exploits now arrive within a day');
    st({
      text: 'The time from a flaw becoming known to a working exploit fell from about eight months in 2018 to about 23 days in 2025 and under one day in 2026, according to CDT[^cdtai].',
      title: 'Days from a known flaw to a working exploit',
      frames: [
        { cap: '2018: roughly eight months.', hl: [0] },
        { cap: '2025: about 23 days.', hl: [1] },
        { cap: '2026: under one day. CDT calls a manual approval cycle measured in weeks a security risk in itself.', hl: [1, 2] },
      ],
      draw: (f) => Bars([
        { label: '2018', v: 240, text: '~8 months', cls: f === 0 ? 'acc pop' : '' },
        { label: '2025', v: 23, text: '~23 days', cls: f === 1 ? 'acc pop' : f > 1 ? '' : 'off' },
        { label: '2026', v: 1, text: '< 1 day', cls: f === 2 ? 'acc pop' : 'off' },
      ], { max: 240, width: 280 }),
      art: { title: 'CDT, Defending at the Speed of AI (June 2026), quoted', lang: 'text', body: '"roughly eight months in 2018, about twenty-three days in 2025,\n and under one day in 2026."\n"A manual approval cycle measured in weeks is now itself a security risk."' },
    });

    st({
      text: 'Microsoft fixed 975 flaws in September, 1,415 in October and 1,329 in December 2026, against about 100 a month before June, yet only three of September\'s 975 were exploited in the wild[^talos][^zdi][^swpatch].',
      title: 'Microsoft flaws fixed per month, 2026',
      draw: () => Bars([{ label: 'Before June (average)', v: 100, text: '~100' }, { label: 'September', v: 975, text: '975' }, { label: 'October', v: 1415, text: '1,415', cls: 'acc' }, { label: 'December', v: 1329, text: '1,329' }], { width: 220 }),
      cap: 'Talos counts published CVEs up 105% from a year earlier but additions to CISA\'s [[kev]] catalog up only 37%[^talos].',
      art: { title: 'Share of September\'s flaws exploited (Python)', lang: 'py', body: 'fixed, exploited = 975, 3\nprint(f"{exploited / fixed:.1%} exploited")  # 0.3% exploited\nprint(fixed - exploited, "fixed flaws not exploited")  # 972 fixed flaws not exploited' },
    });

    const VUL = [
      ['Firewall VPN overflow', 10.0, true, true], ['Print driver flaw', 9.8, false, false], ['Image library overflow', 9.6, false, false],
      ['Internal database flaw', 9.4, false, false], ['Hypervisor escape', 9.0, false, false], ['Office macro flaw', 8.8, false, false],
      ['Collaboration server flaw', 8.8, false, true], ['Browser sandbox escape', 8.3, false, false], ['Web server request flaw', 8.1, true, true],
      ['Domain controller privilege flaw', 7.8, true, false], ['VPN gateway memory leak', 7.5, true, true], ['File-transfer server injection', 7.2, true, true],
    ];
    const byCvss = [...VUL].sort((a, b) => b[1] - a[1]);
    const rkey = (v) => [-(v[2] && v[3] ? 1 : 0), -(v[2] ? 1 : 0), -(v[3] ? 1 : 0), -v[1]];
    const byRisk = [...VUL].sort((a, b) => { const ka = rkey(a), kb = rkey(b); for (let i = 0; i < 4; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i]; return 0; });
    const nFix = (order, c) => order.slice(0, c).filter((v) => v[2]).length;
    st({
      text: 'Ranking Alder County\'s 12 open flaws by CVSS score fixes {fc} of the 5 exploited ones in the first {cap} fixes, while ranking by known exploitation and internet exposure fixes {fr}.',
      title: 'Two patch orders for the same 12 flaws (made-up example)',
      state: { cap: 4 },
      controls: [{ k: 'cap', type: 'range', min: 1, max: 12, step: 1, label: 'Fixes the team can ship this week' }],
      calc: (s) => ({ fc: nFix(byCvss, s.cap), fr: nFix(byRisk, s.cap) }),
      cap: 'Blue: fixed this week. Red: exploited and still open. **KEV** marks a known-exploited flaw; **net** marks one reachable from the internet. CDT\'s guide: "Move beyond severity score alone"[^cdtai].',
      draw: (f, s) => {
        const cell = (v, i) => ({ s: v[0] + ' ' + v[1].toFixed(1) + (v[2] ? ' KEV' : '') + (v[3] ? ' net' : ''), cls: i < s.cap ? 'blu' : v[2] ? 'acc' : '', b: v[2] });
        return Table([['#', 'Ranked by CVSS', 'Ranked by risk'], ...byCvss.map((v, i) => [String(i + 1), cell(v, i), cell(byRisk[i], i)])], { colW: [24, 188, 188], size: 11.5 });
      },
      art: {
        title: 'The same comparison in Python (made-up flaws)', lang: 'py',
        body: (s) => 'vulns = [  # (name, cvss, known_exploited, internet_facing)\n' + VUL.map((v) => `    ("${v[0]}", ${v[1].toFixed(1)}, ${v[2] ? 'True' : 'False'}, ${v[3] ? 'True' : 'False'}),`).join('\n') + '\n]\nby_cvss = sorted(vulns, key=lambda v: -v[1])\nby_risk = sorted(vulns, key=lambda v: (-(v[2] and v[3]), -v[2], -v[3], -v[1]))\n\ncapacity = ' + s.cap + '  # fixes the team can ship this week\nfor name, order in (("CVSS", by_cvss), ("Risk", by_risk)):\n    fixed = sum(v[2] for v in order[:capacity])\n    print(f"{name}: {fixed} of 5 exploited flaws fixed")\n# CVSS: ' + nFix(byCvss, s.cap) + ' of 5 exploited flaws fixed\n# Risk: ' + nFix(byRisk, s.cap) + ' of 5 exploited flaws fixed',
        hl: [15, 17, 21, 22],
      },
    });

    st({
      text: 'CDT\'s guide suggests fix times by exposure: critical flaws on internet-facing systems within hours, critical internal ones within days and high-severity ones within a week[^cdtai].',
      title: 'Fix-time targets from CDT\'s guide',
      draw: () => Table([['Flaw', 'Target time'], [{ s: 'Critical, internet-facing', b: true, cls: 'acc' }, { s: 'Hours', b: true, cls: 'acc' }], ['Critical, internal', 'Days'], ['High severity', 'Within a week']], { colW: [220, 200] }),
      cap: 'CISA gave federal agencies three days for each of the two entries below, and asked for a forensic check for earlier compromise[^kev].',
      art: { title: 'Two entries from CISA\'s KEV catalog (JSON, fields shortened)', lang: 'json', body: '[\n  { "cveID": "CVE-2026-142748", "product": ".NET Framework",\n    "dateAdded": "2026-12-09", "dueDate": "2026-12-12",\n    "knownRansomwareCampaignUse": "Known", "forensicTriage": "Yes" },\n  { "cveID": "CVE-2026-131524", "vendorProject": "Cisco",\n    "dateAdded": "2026-12-16", "dueDate": "2026-12-19",\n    "knownRansomwareCampaignUse": "Unknown", "forensicTriage": "Yes" }\n]', hl: [2, 5] },
    });

    const CIS = [
      { t: 'Sept 16', s: 'Fix ships in scheduled releases', sub: 'before any advisory names the flaw' },
      { t: 'November', s: 'Cisco learns of exploitation', cls: 'acc' },
      { t: 'Dec 16', s: 'Advisory published; CISA adds it to KEV', sub: 'CVSS 10.0, no login needed; affects SSL VPN or IKEv2 remote-access VPN' },
      { t: 'Dec 19', s: 'Deadline for federal agencies', sub: 'with a forensic check for compromise' },
    ];
    st({
      text: 'Cisco\'s exploited firewall flaw (CVE-2026-131524) shows that a patch does not remove an intruder who got in first: the fix shipped in September and Cisco learned of attacks in November[^ciscoadv][^thncisco].',
      title: 'CVE-2026-131524 in Cisco ASA and FTD firewalls',
      frames: [
        { cap: 'September 16: Cisco ships the fix inside scheduled releases.' },
        { cap: 'November: Cisco learns that attackers are exploiting the flaw.' },
        { cap: 'December 16: Cisco publishes the advisory and CISA adds the flaw to KEV[^kev].' },
        { cap: 'December 19: the federal deadline. A firewall patched in September is protected against this flaw but may still need the newer VPN fixes; one patched now may already hold an intruder.' },
      ],
      draw: (f) => Timeline(CIS, { upto: f, on: f, width: 420 }),
    });
    q({
      q: 'Your team can ship four fixes this week. Which of these goes first?',
      choices: ['A print driver flaw, CVSS 9.8, internal, not known to be exploited', 'A VPN gateway memory leak, CVSS 7.5, internet-facing, in CISA\'s KEV catalog', 'A hypervisor escape, CVSS 9.0, internal, not known to be exploited'],
      a: 1,
      why: 'Known exploitation plus internet exposure outranks a higher CVSS score: attackers are using the VPN flaw, on a system they can reach[^cdtai][^talos].',
      hints: ['A high CVSS score measures possible damage, not the chance of attack.', '', 'Internal and not exploited: schedule it after the exploited, exposed flaws.'],
    });

    // ------------------------------------------------------------ NemesIIS
    ch('NemesIIS: patch, then rotate the keys');
    const NEM = [
      { t: 'Dec 8', s: 'Microsoft fixes CVE-2026-142748', sub: 'any IIS server with classic ASP.NET is exposed by default' },
      { t: 'Dec 8-9', s: 'Exploitation starts within hours', sub: 'attackers take ASP.NET machine keys from some compromised servers', cls: 'acc' },
      { t: 'Dec 10', s: 'Huntress: 3,247 affected servers', sub: 'at about 2,945 organizations' },
      { t: 'Dec 12', s: 'Huntress sees ransomware deployed on Windows Server 2012 R2 hosts' },
      { t: 'Dec 14', s: 'San Diego Superior Court services disrupted', cls: 'blu' },
      { t: 'Dec 15', s: 'Huntress: 3,722 affected servers', sub: 'at about 3,354 organizations' },
    ];
    st({
      text: '[[nemesiis]] (CVE-2026-142748) let one crafted web request run code on Microsoft [[iis]] servers with classic ASP.NET, and attackers hit thousands of servers within a week of the December 8 fix[^bcnem][^huntress][^sdcourt].',
      title: 'NemesIIS, December 8 to 15, 2026',
      frames: NEM.map((e) => ({ cap: e.t + ': ' + e.s + '.' })),
      draw: (f) => Timeline(NEM, { upto: f, on: f, width: 440 }),
      note: 'Censys counted about 1.49 million internet-facing IIS hosts running classic ASP.NET[^darkread].',
    });

    st({
      text: 'Attackers used [[nemesiis]] to plant [[webshell|web shells]] and to copy servers\' [[machinekey|machine keys]], which stay valid after the patch unless someone changes them[^bcnem][^darkread].',
      title: 'How NemesIIS turns into lasting access (simplified)',
      frames: [
        { cap: 'One web request combines a URL path longer than 259 characters, Unicode characters and an ASP.NET cookieless token.' },
        { cap: 'Logic flaws in how ASP.NET compiles pages at run time let that request run the attacker\'s code in the IIS worker process.' },
        { cap: 'The attacker writes a web shell and copies the machine keys.' },
        { cap: 'The administrator installs the December 8 patch and deletes the web shell.' },
        { cap: 'Later the attacker can send a ViewState signed with the stolen key; the patched server would accept it and run the attacker\'s object.' },
      ],
      draw: (f) => Seq([['Attacker', null, 'attacker'], ['IIS server', null, 'server'], ['Keys', null, 'key']], [
        { a: 0, b: 1, label: 'crafted request' },
        { a: 1, b: 1, self: 'code runs in w3wp.exe' },
        { a: 1, b: 2, label: 'copy machine keys' },
        { a: 1, b: 1, self: 'patched Dec 8', keep: 'blu' },
        { a: 0, b: 1, label: 'forged ViewState' },
      ], f, { gx: 150 }),
    });

    st({
      text: 'A server accepts any [[viewstate]] whose signature matches its [[machinekey]], so an attacker who copied the key can forge accepted ViewState until the key is rotated, patched or not[^huntress][^msmk].',
      title: 'Forged ViewState against a patched server',
      state: { patched: true, rotated: false },
      controls: [
        { k: 'patched', type: 'toggle', label: 'December 8 patch installed' },
        { k: 'rotated', type: 'toggle', label: 'Machine keys rotated after cleanup' },
      ],
      calc: (s) => ({ res: s.rotated ? 'rejected: the signature no longer matches' : 'accepted: the attacker\'s object runs' }),
      cap: (s) => 'Forged ViewState is **{res}**.' + (s.patched && !s.rotated ? ' The patch closed the attacker\'s first way in, not this one.' : ''),
      draw: (f, s) => V([
        H([Node('attacker', 'Attacker', { sub: 'stolen key 6a1f0c9e...', cls: 'acc' }), Arrow({ len: 70, label: 'forged ViewState', cls: 'acc' }), Node('server', 'IIS server', { sub: (s.patched ? 'patched' : 'unpatched') + ', key ' + (s.rotated ? 'd4c27b15...' : '6a1f0c9e...'), cls: s.rotated ? 'blu' : 'acc' })], { gap: 10 }),
        Pill(s.rotated ? 'REJECTED' : 'ACCEPTED: code runs', { cls: s.rotated ? 'blu' : 'acc', size: 13 }),
      ], { gap: 14 }),
      art: {
        title: 'Why the stolen key still works (Python; simplified: real ASP.NET also mixes in the page path and may encrypt)', lang: 'py',
        body: (s) => 'import base64, hashlib, hmac\n\ndef sign(state: bytes, key: bytes) -> str:\n    mac = hmac.new(key, state, hashlib.sha256).digest()\n    return base64.b64encode(state + mac).decode()\n\ndef server_accepts(viewstate: str, key: bytes) -> bool:\n    raw = base64.b64decode(viewstate)\n    state, mac = raw[:-32], raw[-32:]\n    good = hmac.new(key, state, hashlib.sha256).digest()\n    return hmac.compare_digest(mac, good)\n\nserver_key = bytes.fromhex("' + (s.rotated ? 'd4c27b15' : '6a1f0c9e') + '" * 8)   # validation key' + (s.rotated ? ' (rotated)' : ' (example)') + '\nstolen_key = bytes.fromhex("6a1f0c9e" * 8)   # copied by the attacker on Dec 9\n\nforged = sign(b"<object that runs: cmd /c whoami>", stolen_key)\nprint(server_accepts(forged, server_key))  # ' + (s.rotated ? 'False' : 'True'),
        hl: [12, 13, 16],
      },
    });

    const IISLOG = [
      '2026-12-09 03:14:07 10.20.5.10 GET /owa/auth/logon.aspx - 443 198.51.100.23 Mozilla/5.0 200',
      '2026-12-09 03:14:09 10.20.5.10 POST /owa/(X(A))/.../.../[270 more characters]/Windows/WinSxS/[folder 1]/default.aspx - 443 203.0.113.45 - 404',
      '2026-12-09 03:14:09 10.20.5.10 POST /owa/(X(A))/.../.../[270 more characters]/Windows/WinSxS/[folder 2]/default.aspx - 443 203.0.113.45 - 200',
      '2026-12-09 03:14:10 10.20.5.10 GET /owa/(X(B))/.../[path naming o_k3v9qa.txt] - 443 203.0.113.45 - 200',
      '2026-12-09 07:42:18 10.20.5.10 GET /owa/ - 443 192.0.2.80 Mozilla/5.0 200',
      '2026-12-16 22:05:44 10.20.5.10 POST /owa/auth/logon.aspx - 443 203.0.113.45 - 500',
    ];
    st({
      text: 'In [[iis]] logs, NemesIIS attempts show up as very long URL paths that carry a cookieless token and lead through many /.../ segments to a default.aspx under Windows/WinSxS, sometimes followed by requests that read back an o_xxxxxx.txt output file[^huntress].',
      title: 'Search an IIS log (made-up lines)',
      state: { q: '203.0.113.45' },
      controls: [{ k: 'q', type: 'text', label: 'Search', placeholder: 'WinSxS' }],
      calc: (s) => ({ hits: IISLOG.filter((l) => l.includes(s.q)).length }),
      cap: '{hits} of 6 lines match. Try `(X(`, `WinSxS`, `o_` or `logon.aspx`. The last line is the same address returning a week later; IIS logs do not show what a POST carried.',
      view: (f, s) => `<pre class="mono" style="margin:0;font-size:12px;line-height:1.5;white-space:pre-wrap;word-break:break-all">${IISLOG.filter((l) => l.includes(s.q)).map(esc).join('\n') || 'no match'}</pre>`,
      art: { title: 'Hunting queries (KQL: query 1 in Microsoft Sentinel, query 2 in Defender advanced hunting)', lang: 'kql', body: '// 1. Exploit-shaped paths since the patch\nW3CIISLog\n| where TimeGenerated > datetime(2026-12-08)\n| where strlen(csUriStem) > 259\n    or csUriStem matches regex @"/\\([A-Z]\\("\n    or csUriStem has "WinSxS"\n    or csUriStem matches regex @"o_\\w{6}\\.txt"\n| summarize hits = count() by cIP, sComputerName\n\n// 2. The web server process starting shells or compilers\nDeviceProcessEvents\n| where InitiatingProcessFileName =~ "w3wp.exe"\n| where FileName in~ ("cmd.exe", "powershell.exe", "csc.exe", "vbc.exe")\n| project Timestamp, DeviceName, FileName, ProcessCommandLine' },
    });

    st({
      text: 'Cleaning up after [[nemesiis]] takes several steps, and the one most easily skipped is rotating the [[machinekey|machine keys]] on every server that shares them[^huntress][^bcnem][^kev].',
      title: 'NemesIIS remediation checklist',
      draw: () => Doc('After NemesIIS: every IIS server with classic ASP.NET', [
        { s: '1. Install the December 8 .NET Framework update, the December cumulative update (it fixes CVE-2026-145705, an HTTP.sys flaw that can leak machine keys) and the December 10 out-of-band IIS update (CVE-2026-105519), then reboot.', b: true },
        '2. Treat any server left unpatched on December 8 and 9 as possibly compromised.',
        '3. Hunt for web shells and for w3wp.exe starting cmd, PowerShell or the C# and VB compilers.',
        { s: '4. After cleanup, rotate the ASP.NET machine keys on every server in a farm that shares them.', cls: 'acc', b: true },
        '5. Give Windows Server 2012 R2 hosts extra scrutiny: Huntress saw ransomware deployed on them from December 12.',
      ], { width: 400, icon: 'server' }),
      cap: 'Huntress lists key rotation as part of remediation. In February 2025 Microsoft warned that attackers were using machine keys published online, and said it had found more than 3,000 such keys[^huntress][^msmk].',
    });
    q({
      q: 'An IIS server was patched on December 10 and a scan found no web shell. Why rotate its machine keys anyway?',
      choices: ['The patch resets the keys, so rotation only confirms it', 'If attackers copied the keys before the patch, they can still forge ViewState that the server accepts', 'New keys make the server faster after the update'],
      a: 1,
      why: 'The patch closes the entry point but does not change the keys, and a server left unpatched for two days may have had them copied[^huntress][^darkread].',
      hints: ['The update does not change the machine keys.', '', 'The keys have nothing to do with speed.'],
    });

    // ------------------------------------------------------------ AI-driven attacks
    ch('AI agents run intrusions at machine speed');
    st({
      text: '[[artex]] hands reconnaissance, exploitation, privilege escalation and data theft to AI agents, and the FBI says some intrusions went from first targeting to privileged access in under three hours[^bcartex][^ipartex].',
      title: 'What an ARTEX operator automates',
      frames: [
        { cap: 'The operator picks targets and goals; ARTEX hands tasks to AI agents that call commercial LLMs.', hl: [] },
        { cap: 'Agents run reconnaissance and look for vulnerable services.', hl: [] },
        { cap: 'Agents exploit the flaws they find; the FBI lists "artex" in user-agent strings and file names as one sign.', hl: [1, 2] },
        { cap: 'Agents escalate privileges; the FBI says accounts can be created within seconds of each other.', hl: [] },
        { cap: 'Agents take data. In some FBI cases the path to privileged access took under three hours.', hl: [] },
      ],
      draw: (f) => Stages(['Goals in', 'Map the target', 'Exploit', 'Escalate', 'Take data'], { on: f, done: true, bw: 112, perRow: 3 }),
      art: { title: 'Hunting for ARTEX traits (KQL; the burst threshold is an example)', lang: 'kql', body: '// "artex" in the user agent of web requests\nW3CIISLog\n| where csUserAgent has "artex"\n\n// bursts: hundreds of requests a minute from one address\nW3CIISLog\n| summarize n = count() by cIP, bin(TimeGenerated, 1m)\n| where n > 300' },
    });

    st({
      text: 'An attacker who reaches privileged access in {atk} hours beats any defender whose detection and containment take longer, which is why the FBI advises containment that runs automatically[^ipartex][^cisaaof].',
      title: 'A race against the clock (made-up times, except the FBI\'s 3 hours)',
      state: { who: 'agent', resp: 8, auto: false },
      controls: [
        { k: 'who', type: 'choice', label: 'Attacker', options: [['agent', 'AI framework (3 h)'], ['human', 'Human team (48 h, example)']] },
        { k: 'resp', type: 'range', min: 1, max: 72, step: 1, label: 'Hours from first alert to containment', fmt: (v) => v + ' h' },
        { k: 'auto', type: 'toggle', label: 'Automatic containment of flagged accounts (15 min)' },
      ],
      calc: (s) => { const atk = s.who === 'agent' ? 3 : 48, t = s.auto ? 0.25 : s.resp; return { atk, t, win: t < atk ? 'contained before privileged access' : 'attacker reaches privileged access first' }; },
      cap: 'Containment after {t} h: **{win}**.',
      draw: (f, s) => { const atk = s.who === 'agent' ? 3 : 48, t = s.auto ? 0.25 : s.resp; return Bars([{ label: 'Attacker: privileged access', v: atk, text: atk + ' h', cls: 'acc' }, { label: 'Defender: containment', v: t, text: t + ' h', cls: t < atk ? 'blu' : '' }], { max: Math.max(atk, t), width: 220 }); },
    });

    st({
      text: 'In early December, attacks or disruptions hit unemployment systems in at least 17 states, and at least seven took their portals offline; California was not among the states named, and many affected states have not confirmed that AI was used[^ssui][^apui][^cbsui].',
      title: 'Unemployment system attacks, December 2026',
      draw: () => V([
        Doc('States named by StateScoop, December 15', ['Connecticut, Kansas, Maine, Maryland, Michigan, Mississippi, Missouri, New Jersey, Ohio, Pennsylvania, South Carolina, South Dakota, Texas, Utah, Virginia, Wisconsin, Wyoming', { s: 'California: not named.', b: true, cls: 'blu' }], { width: 400, icon: 'gov', tag: '17 states', tagCls: 'acc' }),
        Table([['Statement', 'Who says so'], ['At least seven states took their portals offline', 'Confirmed by states'], ['New Jersey: personal information of 112 people compromised; no bank account information exposed', 'Confirmed by New Jersey'], ['Social Security cut its connections to state unemployment systems', 'Confirmed by Social Security'], ['Spikes in claims in dead people\'s names; unusual email and bank changes', { s: 'One unnamed state official, to AP', cls: 'blu' }], ['AI drove the attacks', { s: 'Maryland says so; many states have not', cls: 'blu' }], ['Who is behind the attacks', { s: 'Not publicly known', cls: 'acc' }]], { colW: [230, 170], size: 12 }),
      ], { gap: 12 }),
      cap: 'Sources: StateScoop, AP and CBS News on the wave[^ssui][^apui][^cbsui], New Jersey\'s labor department[^njdol] and StateScoop on Social Security[^ssssa]. Maryland declared a state of emergency on December 11[^mdgov].',
    });

    st({
      text: 'The fraud pattern one state official described to AP, changes to a claimant\'s bank account and email, can be flagged with one query before the money goes out[^cbsui].',
      title: 'Hold payments that follow account changes (example schema)',
      draw: () => Stages(['Email changed', 'Bank account changed', 'Payment scheduled', 'Hold and call the claimant'], { on: 3, bw: 120, perRow: 2 }),
      art: { title: 'SQL (PostgreSQL; made-up table names and 48-hour window)', lang: 'sql', body: '-- scheduled payments within 48 hours of both a bank and an email change\nSELECT p.claim_id, p.claimant_id, p.due_at\nFROM payments p\nJOIN profile_changes b\n  ON b.claimant_id = p.claimant_id AND b.field = \'bank_account\'\nJOIN profile_changes e\n  ON e.claimant_id = p.claimant_id AND e.field = \'email\'\nWHERE p.status = \'scheduled\'\n  AND b.changed_at BETWEEN p.due_at - INTERVAL \'48 hours\' AND p.due_at\n  AND e.changed_at BETWEEN p.due_at - INTERVAL \'48 hours\' AND p.due_at;' },
    });
    q({
      q: 'CISA says AI agent frameworks do not change attackers\' techniques but increase their speed and scale. What follows for a county defender?',
      choices: ['Buy AI-specific security tools before anything else', 'The same controls still work, but detection and containment must be much faster and partly automatic', 'Blocking LLM providers\' websites at the county firewall stops these attacks'],
      a: 1,
      why: 'The frameworks speed up known techniques, so reducing exposure, patching by risk, MFA and central logging still apply; what changes is the time defenders have[^cisaaof].',
      hints: ['CISA\'s list is the familiar one: reduce exposure, patch, MFA, segment, log.', '', 'The attacker\'s agents call the LLMs from the attacker\'s own computers.'],
    });

    // ------------------------------------------------------------ cryptography
    ch('Cryptography deadlines for public websites');
    st({
      text: 'On December 2, US agencies said AI companies had disclosed discoveries that affect some cryptography in use, without naming it, and that the agencies\' current assessment is that these advances "do not present an immediate and widespread threat" to that cryptography[^cisajoint][^recordcrypto].',
      title: 'What the December 2 and 3 statements said, and did not say',
      draw: () => Table([['Said', 'Not said'], ['AI companies disclosed "discoveries that impact the security of some cryptography currently in use"', 'Which algorithms are affected, or what the discoveries were'], ['NSA: national security systems should "immediately accelerate" the move to post-quantum cryptography', 'That any algorithm is broken'], ['NIST is confident in its post-quantum standards and will publish a faster schedule for retiring older algorithms', 'When the new schedule takes effect']], { colW: [220, 180], size: 12 }),
      cap: 'Sources: the joint statement[^cisajoint], NSA[^nsa] and NIST[^nist].',
    });

    const CRY = [
      { t: 'Dec 2', s: 'US joint statement; NSA advisory', d: 0 },
      { t: 'Dec 3', s: 'Chrome announces P-256 CA distrust', d: 1 },
      { t: 'Dec 11', s: 'Executive Order N-16-26', d: 9 },
      { t: 'Dec 14', s: 'CDT Technology Letter 26-05', d: 12 },
      { t: 'Jan 15', s: 'Browsers and operating systems begin phasing out P-256 CA trust', d: 44 },
      { t: 'Feb 15', s: 'State entities: cryptography inventory of priority systems', d: 75 },
      { t: 'Mar 8', s: 'State entities: public certificates off P-256 chains, hybrid key exchange at the network edge, weak cryptography replaced', d: 96 },
      { t: 'Mar 15', s: 'Chrome plans to stop trusting P-256 CA keys', d: 103 },
      { t: 'Dec 31', s: 'State entities: post-quantum requirements in procurement and roadmaps', d: 394 },
    ];
    st({
      text: 'CDT\'s Technology Letter 26-05 gives state entities until February 15, 2027 to inventory cryptography on priority systems and until March 8, 2027 to move public certificates off [[p256]] chains and add [[hybridkx]] at the network edge[^tl2605][^eo].',
      title: 'Cryptography deadlines, December 2026 to December 2027',
      state: { now: 3 },
      controls: [{ k: 'now', type: 'range', min: 0, max: 8, step: 1, label: 'Move to milestone' }],
      calc: (s) => ({ left: Math.max(0, CRY[6].d - CRY[s.now].d) }),
      cap: (s) => (CRY[s.now].d < CRY[6].d ? 'From ' + CRY[s.now].t + ', **{left} days** remain to the March 8 state deadline.' : 'The March 8 state deadline has passed.'),
      draw: (f, s) => Timeline(CRY.map((e, i) => ({ t: e.t, s: e.s, cls: i <= s.now ? '' : i === 6 ? 'acc' : 'blu' })), { on: s.now, width: 440 }),
      note: 'Dates from January on are in 2027. Technology Letter 26-05 binds state entities; Chrome\'s change affects every public website.',
    });

    st({
      text: 'Chrome\'s change applies to the keys of the [[certauth|certificate authorities]] in a site\'s chain, so a site with a P-384 key still breaks if the intermediate certificate authority that signed it has a [[p256]] key[^chrome].',
      title: 'Which key matters (example chain)',
      state: { inter: true, after: true },
      controls: [
        { k: 'inter', type: 'toggle', label: 'Intermediate CA key is P-256' },
        { k: 'after', type: 'toggle', label: 'Date is after March 15, 2027' },
      ],
      calc: (s) => ({ res: s.inter && s.after ? 'Chrome shows a full-page warning' : 'Chrome loads the site normally' }),
      cap: '**{res}.** Chrome\'s change covers chains to roots in the Chrome Root Store, not private certificate authorities.',
      draw: (f, s) => V([
        Box(['Root CA', 'key: P-384'], { w: 220 }),
        Arrow({ dir: 'down', label: 'signs' }),
        Box(['Intermediate CA', 'key: ' + (s.inter ? 'P-256' : 'P-384')], { w: 220, cls: s.inter ? 'acc' : 'blu' }),
        Arrow({ dir: 'down', label: 'signs' }),
        Box(['www.example.org', 'key: P-384'], { w: 220 }),
        Pill(s.inter && s.after ? 'warning page' : 'trusted', { cls: s.inter && s.after ? 'acc' : 'blu', size: 13 }),
      ], { gap: 4 }),
      art: {
        title: 'Check a site\'s chain (sh, OpenSSL 3)', lang: 'sh',
        body: (s) => 'openssl s_client -connect www.example.org:443 -showcerts </dev/null 2>/dev/null \\\n  | awk \'/BEGIN CERT/{n++; p=1} p{print > ("cert" n ".pem")} /END CERT/{p=0}\'\nfor f in cert*.pem; do\n  openssl x509 -in "$f" -noout -subject -text | grep -E "^subject=|NIST CURVE"\ndone\n# subject=CN = www.example.org          <- the site\n#                 NIST CURVE: P-384\n# subject=CN = Example ' + (s.inter ? 'P-256' : 'P-384') + ' CA         <- the CA that signed it\n#                 NIST CURVE: ' + (s.inter ? 'P-256      <- distrusted from Mar 15, 2027' : 'P-384'),
        hl: (s) => (s.inter ? [7, 8] : [5, 6]),
      },
    });
    q({
      q: 'A state agency\'s website has a P-384 key, issued by an intermediate CA whose key is P-256. Under Google\'s announced plan, what happens in Chrome after March 15, 2027?',
      choices: ['Nothing, because the site\'s own key is P-384', 'Chrome shows a full-page warning until the site gets a certificate from a CA without a P-256 key', 'Chrome blocks only sites whose own key is P-256'],
      a: 1,
      why: 'Chrome\'s change targets certificate authority keys in the chain, so the fix is a certificate issued by a CA that does not use a P-256 key[^chrome][^tl2605].',
      hints: ['Chrome looks at the CA keys in the chain.', '', 'The site\'s own key is not what this change checks.'],
    });

    // ------------------------------------------------------------ nation-states
    ch('Iran, China and exposed controllers');
    const IR = [
      ['Cal Water (June)', 'Handala: it could disrupt the water supply', 'Mandiant: access limited to accounts on two third-party platforms; no activity in Cal Water\'s operational systems'],
      ['LA Metro (March)', 'Ababil of Minab: wiped hundreds of terabytes, took over 1 TB of files', 'LA Metro: internal disruption, hundreds of servers checked; rail and bus kept running. Gambit Security links the persona to Iran\'s intelligence ministry'],
      ['US jails (December)', 'Handala: access through tablet vendors; 130 GB of jail data', 'Officials in Texas, Iowa and Oklahoma confirmed bomb threats shown on inmate tablets'],
    ];
    st({
      text: 'Iran-linked personas such as [[handala]] mix real intrusions with inflated claims, so a briefing has to say which part of each story comes from the attacker and which from investigators[^swcalwater][^swmetro][^metro][^reuters].',
      title: 'Claimed versus found: guess, then reveal',
      state: { ev: false },
      controls: [{ k: 'ev', type: 'toggle', label: 'Show what victims and investigators found' }],
      view: (f, s) => IR.map((r) => `<div style="border:1px solid var(--line2);border-radius:8px;padding:6px 10px;margin:0 0 6px;background:var(--card);line-height:1.4"><div style="font-size:14.5px;font-weight:600">${esc(r[0])}</div><div style="font-size:13.5px;margin-top:3px"><b style="color:var(--accT)">Claimed:</b> ${esc(r[1])}</div><div style="font-size:13.5px;margin-top:3px"><b style="color:var(--bluT)">Found:</b> ${s.ev ? esc(r[2]) : '?'}</div></div>`).join(''),
      cap: (s) => (s.ev ? 'At Cal Water investigators found far less than the claim; at LA Metro and the jails part of the claim was confirmed. Separately, France and the EU blame an IRGC unit for refrigeration sabotage at about 700 supermarkets[^record].' : 'Guess first: in which case did investigators find the least?'),
    });

    const TAGS = [['Tank1_HiLevel_AlarmDelay', '5 s', '3600 s'], ['Tank1_HiLevel_AlarmEnable', '1', '0'], ['Pump2_Run', '0', '1'], ['Valve3_Open', '0', '1']];
    st({
      text: '[[turntag]] did not use an exploit: it connected to internet-reachable controllers over [[enip]] and overwrote [[tag|tags]], the named values the control program reads as it runs[^dragosbrief][^dragos].',
      title: 'What a TURNTAG run does to one controller (made-up tag names)',
      frames: [
        { cap: 'TURNTAG connects to the controller on TCP port 44818; in this example the site\'s firewall forwards that port from the internet.', hl: [0] },
        { cap: 'It reads and records the current value of each tag on the operator\'s prepared list; no password is needed.', hl: [1] },
        { cap: 'It writes new values: alarm timers stretched, alarms off, a pump and a valve started.', hl: [2] },
        { cap: 'It reconnects and reads the tags back to check that the new values stuck.', hl: [3] },
      ],
      draw: (f) => Table([['Tag', 'Before', 'After'], ...TAGS.map((t) => [{ s: t[0], mono: true }, f >= 1 ? t[1] : '', { s: f >= 2 ? t[2] : '', cls: f >= 2 ? 'acc' : '' }])], { colW: [230, 90, 100], size: 11.5 }),
      art: { title: 'Firewall log of one TURNTAG run (made-up example)', lang: 'log', body: '2026-07-29T02:11:03Z fw01 allow tcp 198.51.100.77:51122 -> 203.0.113.20:44818 nat 10.60.1.20\n2026-07-29T02:11:04Z fw01 app=cip 198.51.100.77 -> 10.60.1.20 read_tag x4\n2026-07-29T02:11:06Z fw01 app=cip 198.51.100.77 -> 10.60.1.20 write_tag x4\n2026-07-29T02:11:09Z fw01 app=cip 198.51.100.77 -> 10.60.1.20 read_tag x4' },
      note: 'In Dragos\'s tests TURNTAG failed against controllers with CIP Security turned on; Dragos does not tie the group behind it to any country[^dragosbrief][^dragos]. Separately, US agencies warn that Iranian-affiliated actors have disrupted internet-exposed controllers in several US infrastructure sectors since at least March 2026[^aa26097a].',
    });

    st({
      text: 'Lumen\'s Black Lotus Labs found that [[volt]] reaches its targets through rotating chains of hijacked routers and devices, with sessions of about four hours, and that Hawaii, California and Texas were its main US focus[^cyberscoop][^nextgov].',
      title: 'Silent Train: a relay chain that keeps changing',
      frames: [
        { cap: 'Volt Typhoon strings together compromised devices: a home router, an internet-connected device, a hijacked enterprise appliance.' },
        { cap: 'Through the chain it reaches a management platform at the target; sessions last about four hours.' },
        { cap: 'It drops the chain. The target\'s logs show only the last device\'s address.' },
        { cap: 'It can build a new chain from different devices in under two minutes.' },
      ],
      draw: (f) => Net({
        nodes: {
          vt: { at: [0, 0], icon: 'attacker', label: 'Volt Typhoon', cls: 'acc' },
          r1: { at: [1, 0], icon: f === 3 ? 'wifi' : 'router', label: f === 3 ? 'Another device' : 'Home router', cls: f === 2 ? 'off' : 'acc' },
          r2: { at: [2, 0], icon: f === 3 ? 'router' : 'wifi', label: f === 3 ? 'Another router' : 'Internet device', cls: f === 2 ? 'off' : 'acc' },
          r3: { at: [2, 1], icon: 'firewall', label: f === 3 ? 'Another appliance' : 'Hijacked appliance', cls: f === 2 ? 'off' : 'acc' },
          tgt: { at: [1, 1], icon: 'server', label: 'Management platform', sub: 'at the target', cls: f === 1 ? 'acc' : '' },
        },
        links: [
          { a: 'vt', b: 'r1', cls: f === 2 ? 'ghost' : 'acc', pkt: f === 0 || f === 3 ? 0.5 : null },
          { a: 'r1', b: 'r2', cls: f === 2 ? 'ghost' : 'acc' },
          { a: 'r2', b: 'r3', cls: f === 2 ? 'ghost' : 'acc' },
          { a: 'r3', b: 'tgt', cls: f === 1 ? 'acc' : 'ghost', pkt: f === 1 ? 0.5 : null },
        ],
      }, { cw: 140, rh: 108 }),
      note: 'Lumen tied the group to zero-day campaigns against Versa Director, N-able N-central, Cisco Catalyst SD-WAN and VeloCloud Orchestrator, all tools that manage many other devices[^cyberscoop].',
    });
    q({ q: 'A news site reports that Handala "could have shut off water to a California city but chose not to". Write the one-sentence version for a briefing.', a: 'Handala, an Iran-linked persona, claims it could have disrupted a California water utility; the utility\'s investigators found access only to accounts on third-party platforms and no activity in its operational systems.', why: 'Say whose statement each part is, and put the confirmed finding next to the claim[^swcalwater].' });

    // ------------------------------------------------------------ this week
    ch('What to do this week');
    const DO = [
      ['keys', 'Machine keys rotated on every patched IIS server', 'NemesIIS'],
      ['asa', 'Cisco ASA and FTD on a fixed release; exposed ones checked', 'CVE-2026-131524'],
      ['mgmt', 'Management interfaces off the internet', 'Volt Typhoon, ARTEX'],
      ['plc', 'No controllers reachable from the internet', 'TURNTAG, Iranian units'],
      ['pay', 'Holds on payments that follow bank and email changes', 'Benefit portal fraud'],
      ['cert', 'Public certificate chains checked for P-256 CAs', 'Chrome, Technology Letter 26-05'],
    ];
    st({
      text: 'Six actions answer the main threats in this briefing; switch on the ones your organization has done to see which threats remain open[^huntress][^ciscoadv][^cisaaof][^dragos][^chrome].',
      title: 'This week\'s checklist',
      state: { keys: false, asa: false, mgmt: false, plc: false, pay: false, cert: false },
      controlsTop: true,
      controls: DO.map(([k, l]) => ({ k, type: 'toggle', label: l })),
      calc: (s) => { const open = DO.filter(([k]) => !s[k]); return { done: 6 - open.length, nopen: open.length }; },
      cap: '**{done} of 6** done; {nopen} threats still open.',
      draw: (f, s) => Table([['Threat', 'Status (click to change)'], ...DO.map(([k, l, t]) => [{ s: t, b: true, tog: k }, { s: s[k] ? 'covered' : 'open', tog: k, cls: s[k] ? 'blu' : 'acc' }])], { colW: [230, 170], size: 12.5 }),
    });

    st({
      text: 'Some of this quarter\'s attacks came through suppliers, such as the ARTEX operators\' breach of a ConnectWise cloud service, so this week\'s list ends with questions for the vendors that run systems for you[^bcartex].',
      title: 'Questions for your vendors',
      draw: () => Doc('Email to vendors that host or manage our systems', [
        'Do you run IIS with classic ASP.NET for us? Did you install the December .NET, cumulative and IIS updates, reboot and rotate the machine keys?',
        'Do you have remote access to our network? Does it require phishing-resistant MFA, and who on your side can use it?',
        'Which certificate authority issues our public certificates, and does its key use P-256?',
        'Who do we call, day or night, if one of your systems that serves us is attacked?',
      ], { width: 400, icon: 'email' }),
      note: 'Plan for thinner federal help: CISA\'s funding and the 2015 law that protects threat-data sharing both run only to March 19, 2027 under a stopgap law[^hr1520].',
    });
    q({ q: 'Write the three-line "this week" brief for a county IT director.', a: 'Patch and rotate: install the December updates on IIS servers and reboot, rotate ASP.NET machine keys on every IIS server, and confirm Cisco ASA and FTD firewalls run fixed releases. Reduce exposure: take management interfaces and any controllers off the internet, and hold payments that follow bank or email changes. Plan: list every public certificate and check its chain for P-256 certificate authorities before March 2027.', why: 'Each line answers an event reported this quarter: NemesIIS, the Cisco flaw, Volt Typhoon and ARTEX, TURNTAG, the unemployment attacks and Chrome\'s P-256 change[^huntress][^ciscoadv][^cisaaof][^dragos][^chrome].' });

    // ------------------------------------------------------------ ransomware and local government
    ch('Details: ransomware and California local incidents', { detail: true });
    st({
      text: 'Ransomware leak sites listed a record 2,830 victims in the third quarter of 2026, posted by 117 groups, according to Check Point[^checkpoint].',
      title: 'Victims posted on ransomware leak sites, Q3 2026',
      draw: () => V([Bars([{ label: 'July', v: 964, text: '964' }, { label: 'August', v: 1042, text: '1,042', cls: 'acc' }, { label: 'September', v: 824, text: '824' }], { width: 240 }), H([Stat('117', 'groups posted victims (Check Point)', { size: 28 }), Stat('$400,000', 'median payment (Coveware)', { size: 28 })], { gap: 24 })], { gap: 16 }),
      cap: 'GuidePoint counted 2,760 victims and saw the payment rate drop from 50% to just under 21%[^guidepoint]. Coveware saw the median payment rise 167% from the second quarter while the average fell 45%[^coveware].',
    });

    st({
      text: 'Coveware says nearly 80% of the incidents it handled in the third quarter ended without a ransom payment, and that a promise to delete stolen data cannot be verified[^coveware].',
      title: 'Outcomes of incidents Coveware handled, Q3 2026',
      draw: () => Split([{ label: 'Resolved without payment (nearly 80%)', v: 80, cls: 'blu' }, { label: 'Paid', v: 20, cls: 'acc' }], { width: 440, pct: false }),
      cap: 'Coveware also notes that paying rarely removes legal duties to notify the people whose data was taken. State entities face extra rules before any payment: see [[@who-does-what|Who does what in a California cyber incident]].',
    });

    st({
      text: 'Four California public bodies have dealt with incidents since late September 2026; the table separates what each victim confirmed from what others claimed[^nbc7][^oxnard][^vcstar][^latimes][^sdcourt].',
      title: 'California local incidents, fall 2026',
      draw: () => Table([['Victim', 'Confirmed by the victim', 'Claimed by others'], [{ s: 'City of El Cajon', b: true }, 'Network security incident (Sept 27); city fully operational', 'Rhysida: about 8 TB, including 911 recordings and police rosters'], [{ s: 'Oxnard Union High School District', b: true }, 'Unauthorized activity tied to its student information system; systems back', 'Unnamed sender messaged students, appearing to threaten a data release'], [{ s: 'LADWP', b: true }, 'Attempted malicious activity on its customer portal (Dec 6); no evidence of data access', 'No claim reported'], [{ s: 'San Diego Superior Court', b: true }, 'Public services disrupted by NemesIIS; no confirmed data compromise', 'No claim reported']], { colW: [110, 160, 130], size: 12 }),
    });
    q({
      q: 'A reporter asks whether 911 recordings from El Cajon were stolen. What can you say on the record?',
      choices: ['Yes, the city confirmed the theft of 911 recordings', 'The city confirmed a network security incident; the claim about 911 recordings comes from the Rhysida group, and the city has not confirmed what was taken', 'No data was taken, because the city is fully operational'],
      a: 1,
      why: 'The leak-site listing is Rhysida\'s claim; the city confirmed only an incident[^nbc7].',
      hints: ['The city has not said what was taken.', '', 'Being back in operation says nothing about whether data was copied.'],
    });
  },
});
