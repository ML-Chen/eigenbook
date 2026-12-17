// China, Russia, Iran and North Korea: what each wants, what its groups did in 2026, and how to read an attribution.
LESSON({
  id: 'nation-states',
  track: 'threats',
  title: 'China, Russia, Iran and North Korea',
  minutes: 35,
  card: 'What each state wants from hacking, what its named groups did in 2026, and how to judge who is behind an attack.',
  summary: 'The goals, named groups, methods and 2026 operations of the four states behind the government-backed attacks in this course, what they mean for California, and how to read an attribution.',
  keyPoints: [
    'China prepares to disrupt US infrastructure, not only to spy on it: US agencies assess with high confidence that Volt Typhoon [[prepos|pre-positions]] in infrastructure networks[^aa24038a], and Lumen found its 2023–2026 relay operations concentrated on Hawaii, California and Texas[^lumen].',
    'Iran attacks whatever is exposed and exaggerates: Iranian-affiliated actors rewrote logic on internet-exposed [[plc|PLCs]] at US water, energy and local government sites in 2026[^aa26097a], while Handala, a [[persona]] the Justice Department ties to Iran\'s intelligence ministry, claimed more access than investigators found[^swCalWater][^dojHandala].',
    'North Korea steals money by fooling people: the [[fbi|FBI]] attributed the theft of more than $6 billion from Binance to North Korea[^apBinance], and Binance traced the break-in to a fake job interview[^binance]; North Korean [[it|IT]] workers also get hired under stolen identities[^dojIT].',
    'APT28, which the US government calls a unit of Russia\'s military intelligence, spies on [[nato|NATO]] defense firms[^symantec]; Russian state hackers attacked Polish energy sites in December 2025, though investigators disagree on which group[^eset][^certpl]; pro-Russia [[hacktivist|hacktivists]] tamper with US operator screens reachable from the internet[^aa25343a].',
    'Before you repeat an [[attribution]], say who made it, on what evidence and with what [[confidence|confidence]]: a group\'s own claim, one company\'s assessment and a government court filing are different things, and each company uses its own names for the same group.',
  ],
  defs: {
    prepos: ['pre-positioning', 'strategy', 'Breaking into a network and staying hidden, not to steal or damage anything now but to be ready to disrupt it later, for example in a war. US agencies say Volt Typhoon pre-positions in US water, energy, transport and telecom networks.'],
    attribution: ['attribution', 'analysis', 'The judgment of who carried out an attack: a named group, a government unit or a country. It rests on evidence such as shared malware, infrastructure and targets, and it carries a confidence level. Example: ESET attributed the December 2025 Polish wiper attacks to Sandworm with medium confidence.'],
    confidence: ['confidence level', 'analysis', 'How sure an analyst is of a judgment, usually stated as high, moderate (medium) or low, depending on how good and how complete the evidence is. Example: US agencies assess "with high confidence" that Volt Typhoon pre-positions in US networks.'],
    persona: ['persona', 'deception', 'A made-up public identity, such as a "hacktivist" group with its own name, logo and Telegram channel, that a government team uses to claim attacks, leak data and frighten people while hiding who is behind them. Example: the US Justice Department says Iran\'s intelligence ministry runs the Handala persona.'],
    irgc: ['IRGC', 'organization', 'Iran\'s Islamic Revolutionary Guard Corps, a military force separate from the regular army. Its Cyber-Electronic Command runs hacking units; US agencies link the CyberAv3ngers group, also called Shahid Kaveh, to it.'],
    mois: ['MOIS', 'organization', 'Iran\'s Ministry of Intelligence and Security, its civilian spy agency. The US Justice Department says MOIS runs the Handala and Homeland Justice personas.'],
    gru: ['GRU', 'organization', 'Russia\'s military intelligence agency. Two of its units are among the best-known hacking groups: Unit 26165 (APT28, also called Fancy Bear) and Unit 74455 (Sandworm).'],
    nsa: ['NSA', 'agency', 'The US National Security Agency. It collects signals intelligence and co-writes cybersecurity advisories with CISA and the FBI, such as the 2024 advisory on Volt Typhoon.'],
    nato: ['NATO', 'alliance', 'The North Atlantic Treaty Organization, a military alliance of the US, Canada and most of Europe. Defense firms in its member countries are targets for Russian spies; APT28 broke into a naval shipbuilder in one of them in 2026.'],
    it: ['IT', 'kind of system', 'Information technology: the computers that handle data, such as email, file servers, laptops and the domain controller. Attackers usually get into the IT network first and move toward [[ot|OT]] from there.'],
    edge: ['edge device', 'device', 'A device at the border between an organization\'s network and the internet, such as a firewall, [[vpn|VPN]] gateway, router or [[sdwan|SD-WAN]] box. Edge devices can be reached from anywhere and rarely run [[edr|EDR]], so state groups such as Volt Typhoon exploit them to get in.'],
    relay: ['relay network', 'infrastructure', 'A chain of rented servers and hacked devices that an attacker sends traffic through, so the victim sees only the last device\'s address. Lumen calls Volt Typhoon\'s relay network "Silent Train".'],
    lotl: ['living off the land', 'technique', 'Attacking with tools already built into the system, such as `netsh`, `wmic` and `ntdsutil` on Windows, instead of bringing malware. Defenders cannot remove the tools, so they must notice unusual use of them.'],
    dc: ['domain controller', 'server', 'The Windows server that runs Active Directory: it checks every login in the organization and holds the password hashes of every account. An attacker who controls it controls every account.'],
    ntds: ['ntds.dit', 'file', 'The Active Directory database file on a domain controller. It holds the password hashes for every account in the domain, so an attacker who copies it can crack or reuse those passwords.'],
    sdwan: ['SD-WAN', 'system', 'Software-defined wide area network: a system that links an organization\'s sites over the internet and is run from one central controller. Whoever controls the controller controls the network paths of every site.'],
    rmm: ['RMM tool', 'software', 'Remote monitoring and management software that IT staff use to control many computers from one console, such as N-able N-central or AnyDesk. An attacker who takes over the console, or installs such a tool, gets the same remote control.'],
    vps: ['VPS', 'infrastructure', 'Virtual private server: a computer rented by the month from a hosting company. Attackers use them to scan and connect to victims; the 2026 Iranian [[plc|PLC]] campaign used servers leased from European hosting providers.'],
    projfile: ['project file', 'file', 'The file that holds a PLC\'s program (its logic), settings and tag names. Engineers upload it from the PLC to a workstation and download changed versions to the PLC with the vendor\'s software, such as Rockwell\'s Studio 5000 Logix Designer.'],
    vpn: ['VPN', 'remote access', 'A virtual private network gateway: the device that lets staff connect to the internal network from outside. Anyone with a valid password can log in through it too, unless it also requires [[mfa|MFA]].'],
    ipaddr: ['IP address', 'network', 'The number that identifies a device on a network, such as 198.51.100.23. Logs record the address that connected, which is the last relay in a chain, not necessarily the attacker.'],
    wiper: ['wiper', 'malware', 'Malware that destroys data or makes disks unreadable, with no offer of recovery. Example: DynoWiper, used against Polish energy companies in December 2025.'],
    ai: ['AI', 'technology', 'Artificial intelligence: software that learns patterns from data, such as large language models that write text and code from a prompt. Example: the AI coding tool a Binance engineer was installing when he downloaded a tampered installer.'],
    deepfake: ['deepfake', 'technique', 'A fake video or voice made with [[ai|AI]] to look and sound like a real person. North Korean hackers used deepfakes of well-known cryptocurrency figures in fake video meetings.'],
    laptopfarm: ['laptop farm', 'fraud', 'A house where a paid helper keeps laptops that employers mailed to a "remote worker", so a worker abroad can log in to them and appear to work from the US. In September 2026 the FBI searched more than 40 suspected laptop farms in Texas.'],
    hotwallet: ['hot wallet', 'cryptocurrency', 'A cryptocurrency wallet whose signing keys stay online so an exchange can pay out withdrawals quickly. In October 2026 the attackers made Binance\'s hot wallets send them funds.'],
    homebrew: ['Homebrew', 'software', 'A widely used package manager for macOS that installs developer tools from the command line. A tampered copy, found through a web search, infected a Binance engineer\'s computer in June 2026.'],
    ssh: ['SSH', 'protocol', 'Secure Shell: an encrypted protocol for logging in to a remote computer and running commands, usually on TCP port 22. It can also carry tunnels, which APT28 used to reach a victim\'s internal network.'],
    ntlm: ['NTLM', 'protocol', 'An older Windows sign-in protocol. A captured NTLM exchange can be cracked offline to recover the password or relayed to another server.'],
    macro: ['macro', 'technique', 'A small program stored inside a Word or Excel file. When a user enables it, it runs with that user\'s rights, so attackers send documents whose macros install a backdoor.'],
    backdoor: ['backdoor', 'malware', 'Malware that gives an attacker a hidden way to send commands to a computer. Example: HOOKEDGE, a backdoor written as a Windows batch script and used by APT28.'],
    vnc: ['VNC', 'protocol', 'Virtual Network Computing: software for viewing and controlling another computer\'s screen, usually on TCP port 5900. An operator screen exposed through VNC lets anyone who connects press its buttons.'],
  },
  sources: {
    aa24038a: { t: 'PRC State-Sponsored Actors Compromise and Maintain Persistent Access to U.S. Critical Infrastructure (AA24-038A)', by: 'CISA, NSA, FBI and partners', d: '2024-02-07', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a' },
    aa23144a: { t: 'People\'s Republic of China State-Sponsored Cyber Actor Living off the Land to Evade Detection (AA23-144A)', by: 'CISA, NSA, FBI and partners', d: '2023-05-24', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-144a' },
    lumen: { t: 'Silent Train: Volt Typhoon\'s Zero-Day Exploitation', by: 'Lumen Black Lotus Labs', d: '2026-10-28', u: 'https://www.lumen.com/blog/en-us/silent-train-volt-typhoon-operational-framework' },
    cyberscoopST: { t: 'Researchers uncover Volt Typhoon\'s covert, ephemeral network', by: 'CyberScoop', d: '2026-10-28', u: 'https://cyberscoop.com/volt-typhoon-silent-train-covert-ephemeral-network-black-lotus-labs/' },
    nextgovST: { t: 'China\'s \'Volt Typhoon\' quietly built another hacking network following US crackdown, new findings say', by: 'Nextgov/FCW', d: '2026-10-28', u: 'https://www.nextgov.com/cybersecurity/2026/10/chinas-volt-typhoon-quietly-built-another-hacking-network-following-us-crackdown-new-findings-say/416848/' },
    thnST: { t: 'Volt Typhoon Used Covert Silent Train Network in Four Zero-Day Exploitation Campaigns', by: 'The Hacker News', d: '2026-10-28', u: 'https://thehackernews.com/2026/10/volt-typhoon-used-covert-silent-train.html' },
    dragosYIR: { t: 'Dragos 2026 OT Report Shows Surge in Threat Groups and Ransomware', by: 'Dragos', d: '2026-02-17', u: 'https://www.dragos.com/resources/press-release/dragos-2026-year-in-review-new-ot-threats-ransomware' },
    cisaSalt: { t: 'Joint Statement from FBI and CISA on the People\'s Republic of China (PRC) Targeting of Commercial Telecommunications Infrastructure', by: 'FBI and CISA', d: '2024-11-13', u: 'https://www.cisa.gov/news-events/news/joint-statement-fbi-and-cisa-peoples-republic-china-prc-targeting-commercial-telecommunications' },
    cyberscoopSalt: { t: 'FBI: Threats from Salt Typhoon are \'still very much ongoing\'', by: 'CyberScoop', d: '2026-02-19', u: 'https://cyberscoop.com/fbi-salt-typhoon-ongoing-threat-cybertalks-2026/' },
    cisaIntegrity: { t: 'CISA, FBI, NSA and International Partners Warn of China-based Cybersecurity Company Enabling Threat Actors to Target Multiple Critical Infrastructure Sectors Worldwide', by: 'CISA', d: '2026-10-08', u: 'https://www.cisa.gov/news-events/news/cisa-fbi-nsa-and-international-partners-warn-china-based-cybersecurity-company-enabling-threat' },
    aa26097a: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A, updated July 22, 2026)', by: 'FBI, CISA, NSA, EPA, DOE, CNMF and Treasury', d: '2026-07-22', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-097a' },
    unit42: { t: 'The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting', by: 'Palo Alto Networks Unit 42', d: '2026-11-30', u: 'https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/' },
    mitreC0066: { t: '2026 U.S. Water Utilities Attacks, Campaign C0066', by: 'MITRE ATT&CK', d: '2026-10-13', u: 'https://attack.mitre.org/campaigns/C0066/' },
    talos: { t: 'Russian state-sponsored espionage group Static Tundra compromises unpatched end-of-life network devices', by: 'Cisco Talos', d: '2025-08-20', u: 'https://blog.talosintelligence.com/static-tundra/' },
    fbiFSB: { t: 'Russian Government Cyber Actors Targeting Networking Devices, Critical Infrastructure (PSA250820)', by: 'FBI', d: '2025-08-20', u: 'https://www.ic3.gov/PSA/2025/PSA250820' },
    bleepingAA26: { t: 'US warns of Iranian hackers targeting critical infrastructure', by: 'BleepingComputer', d: '2026-04-07', u: 'https://www.bleepingcomputer.com/news/security/us-warns-of-iranian-hackers-targeting-critical-infrastructure/' },
    npr: { t: 'Hacks on water facilities more widespread than previously thought, new research finds', by: 'NPR', d: '2026-12-09', u: 'https://www.npr.org/2026/12/09/nx-s1-6069939/cyberattack-water-facilities-research' },
    recordFrance: { t: 'France blames Iran for fridge cyberattacks, says some caused fires', by: 'The Record', d: '2026-11-09', u: 'https://therecord.media/france-blames-iran-for-fridge-cyberattacks' },
    dojHandala: { t: 'Justice Department Disrupts Iranian Cyber Enabled Psychological Operations', by: 'US Department of Justice', d: '2026-03-19', u: 'https://www.justice.gov/opa/pr/justice-department-disrupts-iranian-cyber-enabled-psychological-operations' },
    techcrunch: { t: 'US accuses Iran\'s government of operating hacktivist group that hacked Stryker', by: 'TechCrunch', d: '2026-03-20', u: 'https://techcrunch.com/2026/03/20/u-s-accuses-irans-government-of-operating-hacktivist-group-that-hacked-stryker/' },
    reutersRestore: { t: 'Iran-linked hackers restore website after US seizes domains', by: 'Reuters', d: '2026-03-20', u: 'https://www.reuters.com/technology/iran-linked-hackers-restore-website-after-us-seizes-domains-2026-03-20/' },
    cpHandala: { t: '"Handala Hack": Unveiling Group\'s Modus Operandi', by: 'Check Point Research', d: '2026-03-12', u: 'https://research.checkpoint.com/2026/handala-hack-unveiling-groups-modus-operandi/' },
    swCalWater: { t: 'Cal Water Says No OT Systems Breached in Iranian Handala Cyberattack', by: 'SecurityWeek', d: '2026-06-25', u: 'https://www.securityweek.com/cal-water-finds-no-evidence-of-ot-activity-after-hackers-claimed-they-could-disrupt-water-supply/' },
    reutersMetro: { t: 'Iranian hackers responsible for Los Angeles transit system breach, Israeli researchers say', by: 'Reuters (via NBC News)', d: '2026-05-26', u: 'https://www.nbcnews.com/tech/security/iranian-hackers-responsible-los-angeles-transit-system-breach-israeli-rcna346881' },
    gambit: { t: 'Ababil of Minab: An Iran-Linked Destruction and Exfiltration Campaign', by: 'Gambit Security', d: '2026-05-26', u: 'https://gambit.security/ababil-of-minab' },
    reutersJails: { t: 'Iran-linked hackers steal US inmate data, send bomb threats to jails', by: 'Reuters', d: '2026-12-04', u: 'https://www.reuters.com/3fec1b0a85a0/world/us/iran-linked-hackers-steal-us-inmate-data-send-bomb-threats-jails-2026-12-04/' },
    binance: { t: '29 October 2026 Binance Security Incident: Initial Findings and Response Update', by: 'Binance', d: '2026-11-03', u: 'https://www.binance.com/en/blog/community/3229153443759566763' },
    apBinance: { t: 'FBI says North Korean hackers behind Binance crypto heist', by: 'AP', d: '2026-10-31', u: 'https://apnews.com/article/binance-crypto-hack-north-korea-fbi-883f18140c1e21ce0c38781e72cbe315' },
    recordBinance: { t: 'FBI blames N. Korea\'s TraderTraitor for Binance theft, urges crypto industry to block transactions', by: 'The Record', d: '2026-11-02', u: 'https://therecord.media/fbi-blames-tradertraitor-for-binance-hack' },
    infosecBinance: { t: 'FBI Attributes Binance Heist to North Korea\'s TraderTraitor', by: 'Infosecurity Magazine', d: '2026-11-02', u: 'https://www.infosecurity-magazine.com/news/fbi-attributes-binance-north/' },
    dojFace: { t: 'Justice Department Announces Actions to Disrupt North Korea\'s Massive Theft of Cryptocurrency', by: 'US Department of Justice', d: '2026-11-12', u: 'https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency' },
    dojIT: { t: 'Justice Department Announces Coordinated Actions to Combat North Korean Remote IT Worker Schemes Affecting More than 70 U.S. Companies', by: 'US Department of Justice', d: '2026-10-13', u: 'https://www.justice.gov/opa/pr/justice-department-announces-coordinated-actions-combat-north-korean-remote-it-worker' },
    msJasper: { t: 'Jasper Sleet: North Korean remote IT workers\' evolving tactics to infiltrate organizations', by: 'Microsoft Threat Intelligence', d: '2025-06-30', u: 'https://www.microsoft.com/en-us/security/blog/2025/06/30/jasper-sleet-north-korean-remote-it-workers-evolving-tactics-to-infiltrate-organizations/' },
    symantec: { t: 'Swallowtail: Russian Espionage Group Targets Defense Firms in Two NATO Countries', by: 'Symantec (Broadcom)', d: '2026-10-20', u: 'https://www.broadcom.com/support/security-center/protection-bulletin/swallowtail-russian-espionage-group-targets-defense-firms-in-two-nato-countries' },
    thnAPT28: { t: 'Russian APT28 Breaches NATO Naval Shipbuilder in NATO Country, Deploys New Reflective Loader', by: 'The Hacker News', d: '2026-10-20', u: 'https://thehackernews.com/2026/10/russian-apt28-breaches-nato-naval.html' },
    eset: { t: 'ESET Research: Sandworm behind cyberattack on Poland\'s power grid in late 2025', by: 'ESET', d: '2026-01-23', u: 'https://www.eset.com/blog/en/research/eset-research-sandworm-cyberattack-poland-power-grid-late-2025/' },
    certpl: { t: 'Energy Sector Incident Report: 29 December 2025', by: 'CERT Polska', d: '2026-01-30', u: 'https://cert.pl/en/uploads/docs/CERT_Polska_Energy_Sector_Incident_Report_2025.pdf' },
    aa25343a: { t: 'Pro-Russia Hacktivists Conduct Opportunistic Attacks Against US and Global Critical Infrastructure (AA25-343A)', by: 'FBI, CISA, NSA and partners', d: '2025-12-09', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-343a' },
    msNames: { t: 'How Microsoft names threat actors', by: 'Microsoft', d: '2026-11-12', u: 'https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming' },
    csNames: { t: 'Naming Adversaries and Why It Matters to Your Security Team', by: 'CrowdStrike', d: '2022-05-31', u: 'https://www.crowdstrike.com/en-us/blog/naming-adversaries-and-why-it-matters-to-security-teams/' },
    csGTR: { t: '2019 Global Threat Report (naming conventions table)', by: 'CrowdStrike', d: '2019-02-19', u: 'https://go.crowdstrike.com/rs/281-OBQ-266/images/Report2019GlobalThreatReport.pdf' },
    csPressure: { t: 'Pressure Chollima adversary profile', by: 'CrowdStrike', d: '2026-01-14', u: 'https://www.crowdstrike.com/en-us/adversaries/pressure-chollima/' },
    csFamous: { t: 'Famous Chollima adversary profile', by: 'CrowdStrike', d: '2026-11-01', u: 'https://www.crowdstrike.com/en-us/adversaries/famous-chollima/' },
    mandiantUNC: { t: 'DebUNCing Attribution: How Mandiant Tracks Uncategorized Threat Actors', by: 'Mandiant (Google Cloud)', d: '2020-12-17', u: 'https://cloud.google.com/blog/topics/threat-intelligence/how-mandiant-tracks-uncategorized-threat-actors' },
    mandiantIT: { t: 'Staying a Step Ahead: Mitigating the DPRK IT Worker Threat', by: 'Mandiant (Google Cloud)', d: '2024-09-23', u: 'https://cloud.google.com/blog/topics/threat-intelligence/mitigating-dprk-it-worker-threat' },
    dragosBauxite: { t: 'BAUXITE threat group profile', by: 'Dragos', d: '2025-09-03', u: 'https://www.dragos.com/threat/bauxite' },
    dragosEK: { t: 'ELECTRUM and KAMACITE: Ten Years of Adversary Tradecraft in ICS Operations', by: 'Dragos', d: '2026-01-01', u: 'https://5943619.hs-sites.com/hubfs/Reports/electrum-kamacite-ten-years-adversary-tradecraft-intel-report-01-26.pdf' },
    mitreVolt: { t: 'Volt Typhoon, Group G1017', by: 'MITRE ATT&CK', d: '2026-07-31', u: 'https://attack.mitre.org/groups/G1017/' },
    mitreSalt: { t: 'Salt Typhoon, Group G1045', by: 'MITRE ATT&CK', d: '2026-10-07', u: 'https://attack.mitre.org/groups/G1045/' },
    mitreAPT28: { t: 'APT28, Group G0007', by: 'MITRE ATT&CK', d: '2026-10-07', u: 'https://attack.mitre.org/groups/G0007/' },
    mitreSandworm: { t: 'Sandworm Team, Group G0034', by: 'MITRE ATT&CK', d: '2026-10-07', u: 'https://attack.mitre.org/groups/G0034/' },
  },
  build(ch, st, q) {
    // ---------- shared helpers
    const pad = (s, n) => (s + ' '.repeat(n)).slice(0, Math.max(n, s.length));

    // ================================================================ 1. goals
    ch('Four states, four different goals');
    const ST4 = [['cn', 'China'], ['ru', 'Russia'], ['ir', 'Iran'], ['kp', 'North Korea']];
    const GOALS = [['spy', 'Spy'], ['pre', 'Prepare to disrupt'], ['dis', 'Disrupt now'], ['mon', 'Steal money'], ['fri', 'Frighten']];
    const CELL = {
      'cn-spy': { n: 'Salt Typhoon', st: 'China', goal: 'spy',
        what: 'Salt Typhoon broke into US telecom carriers to steal call records and copy information about US law enforcement requests made under court orders, and in February 2026 the FBI called the threat "still very, very much ongoing"', cite: '[^cisaSalt][^cyberscoopSalt]',
        rec: ['what: stole call records; copied data on court-ordered law enforcement requests', 'when: made public in 2024; still ongoing in February 2026', 'attributed_by: FBI and CISA (US government)', 'wording: "PRC-affiliated actors"'] },
      'cn-pre': { n: 'Volt Typhoon', st: 'China', goal: 'prepare to disrupt',
        what: 'Volt Typhoon\'s relay network, which Lumen calls Silent Train, targeted organizations most heavily in Hawaii, California and Texas', cite: '[^lumen]',
        rec: ['what: relay network "Silent Train"; targets concentrated in HI, CA, TX', 'when: November 2023 to July 2026', 'attributed_by: Lumen Black Lotus Labs (a company)', 'basis: watching the relay network from inside a large internet backbone'] },
      'ru-spy': { n: 'APT28', st: 'Russia', goal: 'spy',
        what: 'APT28 broke into a naval shipbuilder, a military aircraft engine maker and a law enforcement agency in two NATO countries', cite: '[^symantec]',
        rec: ['what: espionage at a shipbuilder, an engine maker and a police agency', 'when: July to September 2026', 'attributed_by: Symantec (a company), which calls the group Swallowtail', 'context: the US government says APT28 is a unit of Russia\'s GRU'] },
      'ru-dis': { n: 'Poland attack', st: 'Russia', goal: 'disrupt now',
        what: 'destructive attacks hit at least 30 Polish wind and solar farms and a heat plant; ESET blames Sandworm, while CERT Polska\'s evidence points to a cluster that Cisco and the FBI tie to Russia\'s FSB', cite: '[^certpl][^eset][^talos][^fbiFSB]',
        rec: ['what: wipers against at least 30 wind and solar farms, a manufacturer, a heat plant', 'when: 2025-12-29', 'attributed_by: ESET says Sandworm (medium confidence)', 'disputed_by: CERT Polska, whose evidence points to Static Tundra, a cluster tied to the FSB'] },
      'ir-dis': { n: 'CyberAv3ngers', st: 'Iran', goal: 'disrupt now',
        what: 'Iranian-affiliated actors rewrote the logic of internet-exposed PLCs at US water, energy and local government sites and disabled shutdown and alarm logic', cite: '[^aa26097a]',
        rec: ['what: changed PLC logic; disabled shutdown and alarm logic', 'when: since at least March 2026', 'attributed_by: FBI, CISA, NSA, EPA, DOE, Cyber Command, Treasury', 'wording: "Iranian-affiliated APT actors"; earlier similar activity by CyberAv3ngers'] },
      'ir-fri': { n: 'Handala', st: 'Iran', goal: 'frighten',
        what: 'bomb threats appeared on inmate tablets in jails in Texas, Iowa and Oklahoma; Handala, a persona the Justice Department says Iran\'s MOIS runs, claimed access to the jails\' data', cite: '[^reutersJails][^dojHandala]',
        rec: ['what: bomb threats on inmate tablets; 130 GB of jail data given to Reuters', 'when: reported 2026-12-04', 'attributed_by: Handala\'s own claim, reported by Reuters', 'confirmed: officials in three states confirmed the threats, not who sent them'] },
      'kp-mon': { n: 'TraderTraitor', st: 'North Korea', goal: 'steal money',
        what: 'North Korean hackers stole more than $6 billion from Binance, apparently the largest cryptocurrency theft on record', cite: '[^apBinance][^recordBinance]',
        rec: ['what: more than $6 billion taken from Binance hot wallets', 'when: 2026-10-29', 'attributed_by: FBI (statement on 2026-10-31)', 'aliases: Jade Sleet, PRESSURE CHOLLIMA, UNC4899'] },
    };
    st({
      text: 'Each of the four states hacks mainly for different goals, and the goal predicts the target: China spies and prepares to disrupt, Russia spies and sabotages, Iran disrupts and frightens, and North Korea steals money.',
      title: '2026 examples by state and goal',
      state: { cell: 'cn-pre' },
      cap: (s) => `**${CELL[s.cell].st}, ${CELL[s.cell].goal}:** ${CELL[s.cell].what}${CELL[s.cell].cite}. Click another name in the table.`,
      draw: (f, s) => Table([
        ['', ...ST4.map(([, n]) => n)],
        ...GOALS.map(([g, gl]) => [{ s: gl, b: true }, ...ST4.map(([c]) => {
          const k = c + '-' + g, e = CELL[k];
          return e ? { s: e.n, set: ['cell', k], cls: s.cell === k ? 'acc' : '' } : { s: '·', cls: '' };
        })]),
      ], { colW: [80, 80, 82, 98, 96], size: 11.5 }),
      art: { title: 'Attribution record for the selected example', lang: 'yaml', body: (s) => [`state: ${CELL[s.cell].st}`, `goal: ${CELL[s.cell].goal}`, `group: ${CELL[s.cell].n}`, ...CELL[s.cell].rec].join('\n'), hl: [5] },
    });

    // ---- filterable state x sector picture
    const SECT = [['water', 'Water and energy'], ['tel', 'Telecoms'], ['gov', 'Government and schools'], ['law', 'Police and jails'], ['tech', 'Tech firms, employers'], ['def', 'Defense industry']];
    const EV = [
      ['2026-10-28', 'cn', ['def', 'tel'], 'Lumen: Volt Typhoon targeting concentrated in HI, CA, TX'],
      ['2026-02-19', 'cn', ['tel'], 'FBI: Salt Typhoon threat to telecoms still ongoing'],
      ['2026-10-08', 'cn', ['gov', 'law'], 'US advisory: Integrity Tech-enabled actors hit government, police, schools'],
      ['2026-02-17', 'cn', ['water'], 'Dragos: VOLTZITE took alarm data to learn what triggers shutdowns'],
      ['2026-07-22', 'ir', ['water', 'gov'], 'US advisory: Iranian-affiliated actors rewrote PLC logic'],
      ['2026-06-25', 'ir', ['water'], 'Cal Water: Handala claim; investigators found no IT or OT access'],
      ['2026-05-26', 'ir', ['gov'], 'Gambit: LA Metro breach tied to an Iran MOIS-linked group'],
      ['2026-12-04', 'ir', ['law'], 'Reuters: bomb threats on jail tablets in TX, IA, OK'],
      ['2026-11-09', 'ir', ['water'], 'France: IRGC unit sabotaged store refrigeration, probed hydro plants'],
      ['2026-10-31', 'kp', ['tech'], 'FBI: TraderTraitor stole more than $6 billion from Binance'],
      ['2026-10-13', 'kp', ['tech'], 'Justice Dept.: North Korean IT workers at more than 70 US companies'],
      ['2026-11-12', 'kp', ['tech'], 'Justice Dept.: FaceStealer fake video calls stole over $400 million'],
      ['2026-10-20', 'ru', ['def', 'law'], 'Symantec: APT28 in a shipbuilder, engine maker, police agency'],
      ['2025-12-29', 'ru', ['water'], 'Poland: destructive attacks on at least 30 wind and solar farms, heat plant'],
      ['2025-12-09', 'ru', ['water'], 'US advisory: pro-Russia hacktivists change settings on exposed HMIs'],
    ];
    const match = (e, s) => (s.who === 'all' || e[1] === s.who) && (s.sec === 'all' || e[2].includes(s.sec));
    const Bip = (s) => {
      const lw = 100, rw = 176, gx = 96, rowH = 40, H1 = SECT.length * rowH;
      const L = ST4.map(([id, nm]) => Box(nm, { w: lw, size: 12.5, cls: s.who === id ? 'acc' : '', set: ['who', s.who === id ? 'all' : id] }));
      const R = SECT.map(([id, nm]) => Box(nm, { w: rw, size: 12.5, cls: s.sec === id ? 'acc' : '', set: ['sec', s.sec === id ? 'all' : id] }));
      const ly = (i) => (H1 / ST4.length) * i + (H1 / ST4.length - L[i].h) / 2, ry = (j) => j * rowH + (rowH - R[j].h) / 2;
      const pairs = {};
      EV.forEach((e) => e[2].forEach((sc) => { const k = e[1] + '|' + sc; pairs[k] = pairs[k] || match(e, s); }));
      return Raw(lw + gx + rw, H1, (x, y) => {
        let out = '';
        for (const [k, on] of Object.entries(pairs)) {
          const [a, b] = k.split('|'), i = ST4.findIndex(([id]) => id === a), j = SECT.findIndex(([id]) => id === b);
          const y1 = y + ly(i) + L[i].h / 2, y2 = y + ry(j) + R[j].h / 2;
          out += `<path d="M${x + lw + 2} ${y1} C${x + lw + gx / 2} ${y1} ${x + lw + gx / 2} ${y2} ${x + lw + gx - 2} ${y2}" class="ln${on ? ' acc' : ''}" fill="none" style="${on ? 'stroke-width:2.5' : 'opacity:.18'}"/>`;
        }
        L.forEach((b, i) => { out += b.d(x, y + ly(i)); });
        R.forEach((b, j) => { out += b.d(x + lw + gx, y + ry(j)); });
        return out;
      });
    };
    st({
      text: 'Filter the events of December 2025 to December 2026 by state or by sector to see which states reached the kinds of organizations California has: water and energy utilities, telecoms, government and schools, police and jails, tech employers and defense firms.',
      title: 'Which state reached which sector, Dec 2025 to Dec 2026 (click a box to filter)',
      state: { who: 'all', sec: 'all' },
      controls: [
        { k: 'who', type: 'choice', label: 'State', options: [['all', 'All'], ...ST4] },
        { k: 'sec', type: 'choice', label: 'Sector', options: [['all', 'All'], ...SECT] },
      ],
      calc: (s) => ({ n: EV.filter((e) => match(e, s)).length }),
      cap: '{n} of 15 events match. Each line joins a state to a sector it reached; the list under the picture gives the events.',
      draw: (f, s) => Bip(s),
      art: { title: 'Matching events (date, state, what happened)', lang: 'text', body: (s) => EV.filter((e) => match(e, s)).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map((e) => `${e[0]}  ${pad(ST4.find(([id]) => id === e[1])[1], 11)} ${e[3]}`).join('\n') || 'no event matches this filter' },
    });

    st({
      text: 'Each state\'s 2026 methods point to a different first fix: patch [[edge|edge devices]] fast (China), take [[plc|PLCs]] off the internet (Iran), keep interview code off work computers (North Korea) and close exposed [[vnc|VNC]] screens (pro-Russia hacktivists)[^aa24038a][^aa26097a][^binance][^aa25343a].',
      title: 'Way in seen in 2026, and the first fix',
      draw: () => Table([
        ['State', 'Way in seen in 2026', 'First fix'],
        [{ s: 'China', b: true }, 'Exploits in firewalls, VPNs and SD-WAN controllers, reached through hacked home routers', 'Patch internet-facing devices first; allow admin logins only from an admin network'],
        [{ s: 'Iran', b: true }, 'PLCs reachable from the internet on ports 44818, 2222, 102 and 502', 'No PLC reachable from the internet; remote access only through a VPN with MFA'],
        [{ s: 'North Korea', b: true }, 'Fake job interviews, tampered downloads, fake remote hires', 'Interview tasks never run on work computers; verify remote hires\' identities'],
        [{ s: 'Russia-aligned', b: true }, 'Operator screens exposed through VNC; Word documents with macros', 'Close VNC to the internet; block macros in documents from the internet'],
      ], { colW: [92, 180, 190], size: 11.5 }),
    });
    q({
      q: 'An Alder Valley Water District operator finds that the alarm logic in a pump station PLC was changed overnight. The PLC is reachable from the internet through a cellular modem. Which 2026 pattern does this match most closely?',
      choices: ['Volt Typhoon pre-positioning', 'The Iranian-affiliated PLC campaign', 'North Korean IT workers', 'APT28 espionage'],
      a: 1,
      why: 'US agencies reported Iranian-affiliated actors connecting to internet-exposed PLCs, changing their logic and disabling shutdown and alarm logic[^aa26097a]. A matching pattern does not prove who did it: report what happened and which advisory it resembles.',
      hints: ['In public reporting, Volt Typhoon studies OT systems and keeps quiet; its goal is access for later[^aa24038a].', '', 'IT workers are after salaries and data, not PLC logic.', 'APT28 steals information from defense and government targets.'],
    });

    // ================================================================ 2. attribution
    ch('Who says so? Reading an attribution');
    const RUNG = [
      { s: 'The group claims it', sub: 'a post on Telegram, X or a leak site', say: 'Handala claims …',
        ex: 'Handala said it reached Cal Water\'s systems and could have disrupted the water supply; Mandiant found access to a few accounts on two outside providers\' platforms and nothing in Cal Water\'s own IT or OT', cite: '[^swCalWater]',
        quote: 'SecurityWeek, describing the claim (2026-06-25): Handala "said it could have disrupted the water supply after gaining access to Cal Water systems but decided not to do so."\n\nCal Water, describing Mandiant\'s finding: "the threat actor activity was limited to unauthorized access to a small number of specific user accounts within two third-party service provider platforms."' },
      { s: 'One security company assesses it', sub: 'a vendor report or blog', say: 'Gambit Security assesses …',
        ex: 'Gambit Security, a Tel Aviv company, tied the LA Metro breach to Black Shadow, a group linked to Iran\'s MOIS; the FBI declined to comment and LA Metro would not speculate', cite: '[^reutersMetro][^gambit]',
        quote: 'Gambit Security (2026-05-26): "Our investigation found that Ababil of Minab is unlikely to be a new, standalone hacktivist crew, as they claim."\n\nLA Metro (public statement, April 2026, quoted by Reuters): "Attribution is part of the investigation and we will not speculate."' },
      { s: 'A government agency assesses it', sub: 'a joint advisory or a national agency report', say: 'US agencies assess …',
        ex: 'Seven US agencies "assess" that Iranian-affiliated actors disrupted PLCs; the July 2026 attacks on Minnesota water utilities have not been formally attributed', cite: '[^aa26097a][^mitreC0066]',
        quote: 'AA26-097A (FBI, CISA, NSA, EPA, DOE, CNMF, Treasury): "The authoring agencies assess a group of Iranian-affiliated APT actors is conducting this activity to cause disruptive effects within the United States."' },
      { s: 'Legal action lays out evidence', sub: 'indictment, domain seizure or sanctions', say: 'According to a Justice Department affidavit, …',
        ex: 'The Justice Department seized four domains and said in court papers that Iran\'s MOIS ran the Handala persona; an affidavit is an allegation, tested only if a case goes to trial', cite: '[^dojHandala]',
        quote: 'Justice Department (2026-03-19): the seized domains "were used by the MOIS in furtherance of attempted psychological operations targeting adversaries of the regime by claiming credit for hacking activity"' },
    ];
    st({
      text: 'Before you repeat an [[attribution]], ask who made it and on what evidence: a group\'s own claim, one company\'s assessment, a government assessment and a court filing carry very different weight.',
      title: 'Four kinds of attribution, strongest at the top',
      state: { rung: 1 },
      cap: (s) => `**${RUNG[s.rung].s}.** ${RUNG[s.rung].ex}${RUNG[s.rung].cite}. When you repeat it, write {{${RUNG[s.rung].say}}}. Click another level.`,
      draw: (f, s) => V([3, 2, 1, 0].map((i) => Box(RUNG[i].s, { w: 420, wrap: 380, sub: RUNG[i].sub, cls: s.rung === i ? 'acc' : '', set: ['rung', i] })), { gap: 8 }),
      art: { title: 'The exact wording', lang: 'text', body: (s) => RUNG[s.rung].quote },
    });

    st({
      text: 'Iran hides some state hacking teams behind "hacktivist" [[persona|personas]]: the persona claims the attack and leaks the data, while a team tied to Iran\'s [[mois|MOIS]] does the hacking[^cpHandala][^dojHandala].',
      title: 'How the Handala persona was traced to MOIS, March 2026',
      frames: [
        { cap: 'March 11: Handala claims a destructive attack on a US medical technology firm, which TechCrunch identifies as Stryker[^techcrunch].', hl: [0] },
        { cap: 'March 12: Check Point reports that Handala is a persona operated by Void Manticore, an actor affiliated with Iran\'s MOIS[^cpHandala].', hl: [1] },
        { cap: 'March 19: the Justice Department seizes four domains and says MOIS used them to claim credit for hacks and publish stolen data[^dojHandala].', hl: [2] },
        { cap: 'March 20: Handala\'s website is back online; seizing a persona\'s website does not remove the team behind it[^reutersRestore].', hl: [3] },
      ],
      draw: (f) => Net({
        nodes: {
          persona: { at: [0, 0], icon: 'chat', label: 'Handala Hack', sub: 'persona', cls: f === 0 || f === 3 ? 'acc pop' : '' },
          victim: { at: [1, 0], icon: 'building', label: 'Stryker', sub: 'medical technology' },
          team: { at: [0, 1], icon: 'attacker', label: 'Void Manticore', sub: 'hacking team', cls: f < 1 ? 'off' : f === 1 ? 'acc pop' : '' },
          agency: { at: [1, 1], icon: 'gov', label: 'MOIS', sub: 'Iran\'s intelligence ministry', cls: f < 2 ? 'off' : f === 2 ? 'acc pop' : '' },
        },
        links: [
          { a: 'persona', b: 'victim', label: 'claims it', cls: f === 0 ? 'acc' : '', dash: true },
          { a: 'team', b: 'persona', label: 'runs', cls: f < 1 ? 'off' : f === 1 ? 'acc' : '' },
          { a: 'agency', b: 'team', label: 'directs', cls: f < 2 ? 'off' : f === 2 ? 'acc' : '' },
        ],
      }, { cw: 170, rh: 120 }),
      art: { title: 'The record, in the sources\' words', lang: 'text', body: [
        '2026-03-11  Handala-hack[.]to claims a destructive malware attack on a US medical technology firm',
        '2026-03-12  Check Point: "Handala Hack is an online persona operated by Void Manticore (aka Red Sandstorm, Banished Kitten), an actor affiliated with Iranian Ministry of Intelligence and Security (MOIS)"',
        '2026-03-19  Justice Department seizes Justicehomeland[.]org, Handala-Hack[.]to, Karmabelow80[.]org and Handala-Redwanted[.]to',
        '2026-03-20  Reuters: Handala\'s website is back up a day after the seizure',
      ].join('\n') },
    });

    const STM = {
      eset: { title: 'ESET on the Polish energy attacks (2026-01-23)', who: 'ESET Research, a security company', verb: '"attribute"', conf: 'medium', ev: 'overlap with earlier Sandworm wiper attacks that ESET analyzed', miss: 'which Russian agency ordered it; ESET adds it is not aware of any successful disruption', cite: '[^eset]',
        quote: '"Based on our analysis of the malware and associated TTPs, we attribute the attack to the Russia-aligned Sandworm APT with medium confidence due to a strong overlap with numerous previous Sandworm wiper activity we analyzed"' },
      cisa: { title: 'US agencies on Volt Typhoon (2024-02-07)', who: 'CISA, NSA and FBI, with allied agencies', verb: '"assess"', conf: 'high', ev: 'incident response at infrastructure organizations Volt Typhoon compromised', miss: 'the names of the victims', cite: '[^aa24038a]',
        quote: '"the U.S. authoring agencies assess with high confidence that Volt Typhoon actors are pre-positioning themselves on IT networks to enable lateral movement to OT assets to disrupt functions."' },
      lumen: { title: 'Lumen on a Quest KACE zero-day (2026-10-28)', who: 'Lumen Black Lotus Labs, a company', verb: '"supports a … assessment"', conf: 'moderate', ev: 'timing of the activity and the vendor\'s fixes; logs were limited', miss: 'the vulnerability itself, which the logs did not show', cite: '[^lumen]',
        quote: '"Despite limited forensic evidence, the available data supports a moderate-confidence assessment that Volt Typhoon exploited a zero-day vulnerability."' },
      fbi: { title: 'FBI on the Binance theft (2026-10-31)', who: 'FBI, with the Secret Service and IRS-CI', verb: 'names TraderTraitor as the actor', conf: 'not stated', ev: 'not published; the FBI listed wallet addresses used to launder the funds', miss: 'any confidence level or evidence', cite: '[^infosecBinance]',
        quote: '"The FBI, together with partners at the US Secret Service and the Internal Revenue Service Criminal Investigation (IRS-CI), has observed TraderTraitor actors converting stolen assets primarily into Ethereum (ETH)."' },
      gambit: { title: 'Gambit Security on LA Metro (2026-05-26)', who: 'Gambit Security, a Tel Aviv company', verb: '"found … unlikely"', conf: 'not stated as a level', ev: 'server and tool overlaps with the Iranian group Black Shadow', miss: 'access to the victims\' own systems: Gambit worked from the persona\'s videos and the attackers\' servers', cite: '[^gambit]',
        quote: '"Our investigation found that Ababil of Minab is unlikely to be a new, standalone hacktivist crew, as they claim. Forensic evidence ties the operation to infrastructure and activity associated with Black Shadow"' },
    };
    st({
      text: 'A well-formed attribution names who is speaking, the verb they chose ("claims", "assesses", "attributes"), a [[confidence|confidence level]] and the evidence; pick a real statement to see which of these parts it has.',
      title: 'One statement, taken apart',
      state: { stm: 'eset' },
      controls: [{ k: 'stm', type: 'choice', label: 'Statement', options: [['eset', 'ESET'], ['cisa', 'US agencies'], ['lumen', 'Lumen'], ['fbi', 'FBI'], ['gambit', 'Gambit']] }],
      cap: (s) => `Source: ${STM[s.stm].title}${STM[s.stm].cite}. A missing confidence level is marked in red.`,
      draw: (f, s) => { const m = STM[s.stm]; return Doc(m.title, [
        { s: 'Who: ' + m.who, cls: 'blu' },
        { s: 'Verb: ' + m.verb },
        { s: 'Confidence: ' + m.conf, cls: /not stated/.test(m.conf) ? 'acc' : '', b: true },
        { s: 'Evidence: ' + m.ev },
        { s: 'Not said: ' + m.miss, dim: true },
      ], { width: 420, icon: 'doc' }); },
      art: { title: 'The statement', lang: 'text', body: (s) => STM[s.stm].quote },
    });
    q({
      q: 'Which sentence reports the LA Metro attribution accurately?',
      choices: ['Iran hacked LA Metro.', 'Gambit Security, an Israeli company, assesses that the LA Metro breach was carried out by an Iran-linked group tied to MOIS; US agencies have not attributed it.', 'The FBI confirmed that Iran hacked LA Metro.', 'Ababil of Minab, an independent hacktivist group, hacked LA Metro.'],
      a: 1,
      why: 'One company made the attribution, and the FBI declined to comment[^reutersMetro]. The sentence names the source, its verb, and what the government has not said.',
      hints: ['The sentence does not say who made the claim, so it presents one company\'s assessment as a fact.', '', 'The FBI said only that it was aware of the incident and coordinating with partners.', 'That repeats the persona\'s own claim, which Gambit\'s evidence contradicts.'],
    });

    // ================================================================ 3. China
    ch('China: hiding in networks to disrupt them later');
    st({
      text: 'US agencies assess "with high confidence" that Volt Typhoon breaks into US infrastructure networks to [[prepos|pre-position]] for disruption in a crisis, and in some victims it stayed hidden for at least five years[^aa24038a].',
      title: 'How Volt Typhoon works inside a network (example: a water district)',
      frames: [
        { cap: 'It gets in by exploiting an [[edge|edge device]] such as a firewall or [[vpn|VPN]], connecting through a hacked home router[^aa24038a].', hl: [0] },
        { cap: 'It explores with Windows\' own commands ([[lotl|living off the land]]) and copies [[ntds|ntds.dit]], the password database, from the [[dc|domain controller]][^aa23144a].', hl: [1, 2, 3, 4, 5] },
        { cap: 'It studies the [[ot|OT]] side: Dragos saw VOLTZITE, a group that overlaps with Volt Typhoon, take configuration files and alarm data to learn what would trigger a shutdown[^dragosYIR].', hl: [6] },
        { cap: 'It keeps a quiet way back in, such as a port proxy, and waits; it does not disrupt anything yet[^aa23144a].', hl: [7] },
      ],
      draw: (f) => Net({
        nodes: {
          atk: { at: [0, 1], icon: 'attacker', label: 'Volt Typhoon', cls: 'acc' },
          relay: { at: [0, 0], icon: 'router', label: 'Hacked home router', cls: f === 0 ? 'acc' : '' },
          fw: { at: [1, 0], icon: 'firewall', label: 'Firewall / VPN', cls: f >= 0 ? 'acc' : '' },
          dc: { at: [2, 0], icon: 'server', label: 'Domain controller', cls: f >= 1 ? 'acc' : 'off' },
          ews: { at: [2, 1], icon: 'desktop', label: 'Engineering workstation', cls: f >= 2 ? 'acc' : 'off' },
          ot: { at: [1, 1], icon: 'plc', label: 'PLCs and SCADA', sub: f >= 3 ? 'reachable later' : '', cls: f >= 3 ? 'ghost' : 'off' },
        },
        links: [
          { a: 'atk', b: 'relay', cls: 'acc', pkt: f === 0 ? 0.5 : null },
          { a: 'relay', b: 'fw', label: 'exploit', cls: 'acc', pkt: f === 0 ? 0.6 : null },
          { a: 'fw', b: 'dc', label: 'admin tools', cls: f >= 1 ? 'acc' : 'off', pkt: f === 1 ? 0.5 : null },
          { a: 'dc', b: 'ews', cls: f >= 2 ? 'acc' : 'off', pkt: f === 2 ? 0.5 : null },
          { a: 'ews', b: 'ot', label: 'waits', cls: f >= 3 ? 'acc' : 'off', dash: true },
        ],
        zones: [{ from: [1, 0], to: [2, 1], label: 'utility network (example)' }],
      }, { cw: 140, rh: 112 }),
      art: { title: 'Volt Typhoon commands published by CISA (AA23-144A), with step notes', lang: 'sh', body: String.raw`# 1. Entry: an exploited firewall or VPN leaves no command on Windows hosts
ipconfig /all
net group "Domain Admins" /dom
Get-EventLog security -instanceid 4624
cmd /c vssadmin create shadow /for=C: > C:\Windows\Temp\<filename>.tmp
wmic process call create "cmd.exe /c ntdsutil \"ac i ntds\" ifm \"create full C:\Windows\Temp\Pro"
# 3. OT study (Dragos, VOLTZITE): configuration files and alarm data are copied out
netsh interface portproxy add v4tov4 listenaddress=0.0.0.0 listenport=9999 connectaddress=<rfc1918 internal ip address> connectport=8443 protocol=tcp` },
    });

    const HOPS = [
      ['router', 'Hacked TP-Link router', '203.0.113.18'],
      ['firewall', 'Hacked Fortinet appliance', '192.0.2.77'],
      ['wifi', 'Hacked Netgear Orbi router', '203.0.113.140'],
      ['server', 'Hacked CyberPanel server', '192.0.2.201'],
      ['router', 'Hacked Zyxel device', '203.0.113.66'],
      ['tower', 'Hacked Cambium device', '198.51.100.23'],
    ];
    const Chain = (n) => {
      const rows = [['attacker', 'Volt Typhoon operator', 'never seen by the victim', 'acc'], ['server', 'Rented server outside the US', 'leased, not hacked', ''], ...HOPS.slice(0, n).map(([ic, l, ip], i) => [ic, l, ip, i === n - 1 ? 'acc' : '']), ['firewall', 'Alder County firewall', 'logs only the last address', 'blu']];
      const rh = 44, W = 360;
      return Raw(W, rows.length * rh - 10, (x, y) => rows.map(([ic, l, ip, cls], i) => {
        const yy = y + i * rh;
        let o = Icon(ic, { size: 26, cls }).d(x, yy);
        o += `<text x="${x + 38}" y="${yy + 12}" font-size="12.5" class="bold ${cls === 'acc' ? 'accT' : cls === 'blu' ? 'bluT' : ''}">${esc(l)}</text>`;
        o += `<text x="${x + 38}" y="${yy + 27}" font-size="11.5" class="${/^\d/.test(ip) ? 'mono' : ''} dim">${esc(ip)}${i === n + 1 && cls === 'acc' ? '  ← the address in your log' : ''}</text>`;
        if (i < rows.length - 1) o += `<path d="M${x + 13} ${yy + 29} V${yy + rh - 2}" class="ln ${i === n + 1 ? 'acc' : ''}" marker-end="url(#${i === n + 1 ? 'cbA' : 'cbN'})"/>`;
        return o;
      }).join(''));
    };
    st({
      text: 'Volt Typhoon reaches victims through a [[relay|relay network]]: a rented [[vps|server]], then {hops} hacked devices, so the [[ipaddr|IP address]] in the victim\'s log belongs to the last hacked device, often one in the US, not to anything in China[^lumen].',
      title: 'A relay chain (made-up example addresses)',
      state: { hops: 4 },
      controls: [{ k: 'hops', type: 'range', min: 1, max: 6, step: 1, label: 'Hacked devices in the chain' }],
      cap: 'Lumen saw chains of four to six hops, rebuilt in under two minutes, with access windows of about four hours on average[^lumen][^cyberscoopST][^nextgovST].',
      draw: (f, s) => Chain(s.hops),
      art: { title: 'Alder County firewall admin log (example)', lang: 'log', hl: [1], body: (s) => `# what the victim sees\n2026-11-03T14:22:08Z fw01 admin-login user=admin src=${HOPS[s.hops - 1][2]} result=success\n# not in your logs: ${s.hops === 1 ? 'the operator and the rented server' : `the operator, the rented server\n# and the other ${s.hops - 1} hacked devices`}` },
    });

    const ZD = [
      { p: 'Versa Director', cve: 'CVE-2024-39717', role: 'SD-WAN for providers and their customers', flaw: 'file upload vulnerability', d: 'Versa Director: after exploiting it in 2024, Volt Typhoon used an in-memory web shell to reach the provider\'s downstream customers.' },
      { p: 'N-able N-central', cve: 'CVE-2025-8875, CVE-2025-8876', role: 'remote management of many customers\' computers', flaw: 'insecure deserialization and command injection', d: 'N-able N-central: Lumen writes that "a compromise grants control over hundreds or thousands of downstream assets, including customer environments."' },
      { p: 'Cisco Catalyst SD-WAN', cve: 'CVE-2026-20127', role: 'SD-WAN control plane', flaw: 'authentication bypass (CVSS 10.0)', d: 'Cisco Catalyst SD-WAN: exploitation of the control-plane flaw continued well after Cisco disclosed it in February 2026.' },
      { p: 'VeloCloud Orchestrator', cve: 'CVE-2026-16812', role: 'SD-WAN orchestration', flaw: 'operating system command injection', d: 'VeloCloud Orchestrator: the third SD-WAN platform Volt Typhoon exploited, through a flaw later numbered CVE-2026-16812.' },
      { p: 'Quest KACE (likely)', cve: 'not identified', role: 'endpoint management', flaw: 'unknown; logs were limited', d: 'Quest KACE: more than 30 victims; Lumen calls this zero-day a "moderate-confidence assessment" because the logs were limited.' },
    ];
    st({
      text: 'Through Silent Train, Lumen watched Volt Typhoon exploit four confirmed [[zeroday|zero-days]] and one likely one, each in a platform that manages many other devices, such as [[sdwan|SD-WAN]] controllers and [[rmm|RMM]] consoles[^lumen][^thnST].',
      title: 'Zero-days Volt Typhoon exploited (click a row)',
      state: { z: 1 },
      cap: (s) => ZD[s.z].d + '[^lumen]',
      draw: (f, s) => Table([
        ['Product', 'CVE', 'What it manages'],
        ...ZD.map((z, i) => [{ s: z.p, set: ['z', i], b: true }, { s: z.cve, mono: true, set: ['z', i] }, { s: z.role, set: ['z', i] }]),
      ], { colW: [146, 126, 180], size: 11.5, hi: { [s.z + 1]: 'acc' } }),
      art: { title: 'Selected record', lang: 'yaml', body: (s) => `product: ${ZD[s.z].p}\ncve: ${ZD[s.z].cve}\nflaw: ${ZD[s.z].flaw}\nmanages: ${ZD[s.z].role}\nsource: Lumen Black Lotus Labs, 2026-10-28` },
    });

    st({
      text: 'Salt Typhoon, a different Chinese group, broke into US telecom carriers to steal call records, reach a few people\'s private communications and copy information about US law enforcement requests made under court orders; in February 2026 the [[fbi|FBI]] called the threat "still very, very much ongoing"[^cisaSalt][^cyberscoopSalt].',
      title: 'What Salt Typhoon took from carriers',
      frames: [
        { cap: 'It gets in through carriers\' network equipment; an FBI official said basic, unpatched weaknesses were the way in, not zero-days[^cyberscoopSalt].', hl: [0] },
        { cap: 'It takes customer call records: who called whom, and when[^cisaSalt].', hl: [1, 2] },
        { cap: 'It reaches the private communications of a limited number of people, mostly in government or politics[^cisaSalt].', hl: [3] },
        { cap: 'It copies information about US law enforcement requests made under court orders[^cisaSalt].', hl: [4] },
      ],
      draw: (f) => Net({
        nodes: {
          st: { at: [0, 0], icon: 'attacker', label: 'Salt Typhoon', cls: 'acc' },
          edge: { at: [1, 0], icon: 'router', label: 'Carrier router', cls: 'acc' },
          cdr: { at: [2, 0], icon: 'db', label: 'Call records', cls: f >= 1 ? 'acc' : 'off' },
          comm: { at: [2, 1], icon: 'phone', label: 'Private calls and texts', cls: f >= 2 ? 'acc' : 'off' },
          li: { at: [1, 1], icon: 'gov', label: 'Court-ordered request data', cls: f >= 3 ? 'acc' : 'off' },
        },
        links: [
          { a: 'st', b: 'edge', label: 'unpatched flaw', cls: 'acc', pkt: f === 0 ? 0.5 : null },
          { a: 'edge', b: 'cdr', cls: f >= 1 ? 'acc' : 'off', pkt: f === 1 ? 0.5 : null },
          { a: 'edge', b: 'comm', cls: f >= 2 ? 'acc' : 'off', pkt: f === 2 ? 0.5 : null },
          { a: 'edge', b: 'li', cls: f >= 3 ? 'acc' : 'off', pkt: f === 3 ? 0.5 : null },
        ],
      }, { cw: 140, rh: 112 }),
      note: 'The FBI estimates that Salt Typhoon\'s intrusions reached more than 80 countries[^cyberscoopSalt].',
      art: { title: 'The official wording', lang: 'text', body: [
        'FBI official, 2026-02-19: "despite all the advances in cybersecurity tools and strategies, it is still the most basic vulnerabilities that provide entry points."',
        'FBI and CISA, 2024-11-13: PRC-affiliated actors compromised networks at multiple telecommunications companies "to enable',
        '- the theft of customer call records data,',
        '- the compromise of private communications of a limited number of individuals who are primarily involved in government or political activity,',
        '- and the copying of certain information that was subject to U.S. law enforcement requests pursuant to court orders."',
      ].join('\n') },
    });

    st({
      text: 'China also hacks through companies: in October 2026, [[cisa|CISA]], the [[fbi|FBI]], [[nsa|NSA]] and allies named Integrity Technology Group, a China-based firm with ties to the Chinese government, as an enabler that builds tools, hosts infrastructure and breaks into networks for actors like Flax Typhoon[^cisaIntegrity].',
      title: 'A company as an enabler (October 8, 2026 advisory)',
      frames: [
        { cap: 'The advisory names the company and its ties to the Chinese government.', hl: [0] },
        { cap: 'The company acquires or develops tools, hosts infrastructure such as botnets and VPN servers, and compromises networks.', hl: [1] },
        { cap: 'Actors using that support show methods matching Flax Typhoon, Ethereal Panda and RedJuliett, and target edge devices that the victims do not closely monitor.', hl: [2] },
        { cap: 'Their targets include government, critical manufacturing, healthcare, US law enforcement and education.', hl: [3] },
      ],
      draw: (f) => V([
        Box('Integrity Technology Group', { w: 300, cls: f === 0 ? 'acc' : 'ink' }),
        Arrow({ dir: 'down', len: 22 }),
        Fade(H([Box('cyber tools', { w: 128, cls: f === 1 ? 'acc' : '' }), Box(['botnets and', 'VPN servers'], { w: 128, cls: f === 1 ? 'acc' : '' }), Box(['network', 'intrusions'], { w: 128, cls: f === 1 ? 'acc' : '' })], { gap: 10 }), f < 1),
        Arrow({ dir: 'down', len: 22 }),
        Fade(Box(['Actors matching Flax Typhoon,', 'Ethereal Panda, RedJuliett'], { w: 300, cls: f === 2 ? 'acc' : '' }), f < 2),
        Arrow({ dir: 'down', len: 22 }),
        Fade(H(['government', 'manufacturing', 'healthcare'].map((t) => Pill(t, { cls: f === 3 ? 'acc' : '' })), { gap: 8 }), f < 3),
        Fade(H(['US law enforcement', 'education'].map((t) => Pill(t, { cls: f === 3 ? 'acc' : '' })), { gap: 8 }), f < 3),
      ], { gap: 4 }),
      art: { title: 'CISA release, 2026-10-08', lang: 'text', body: [
        'Company: "With ties to the Chinese government, Integrity Tech is a key enabler of malicious cyber activity',
        'Support: by acquiring or developing cyber tools, hosting infrastructure, and compromising networks globally."',
        'Actors: "These Integrity Tech-enabled threat actors are using TTPs consistent with the activity publically known as Flax Typhoon, Ethereal Panda, and Red Juliett."',
        'Targets: government, critical manufacturing, healthcare, US law enforcement, education',
      ].join('\n') },
    });

    const LOGINS = [
      ['11-03 09:14', 'fw01', 'admin', '10.20.9.15'],
      ['11-03 14:22', 'fw01', 'admin', '198.51.100.23'],
      ['11-04 02:51', 'sdwan-mgr', 'svc_net', '203.0.113.140'],
      ['11-04 08:03', 'sdwan-mgr', 'jlee', '10.20.9.31'],
      ['11-04 10:40', 'fw01', 'jlee', '10.20.4.118'],
    ];
    const ip2n = (ip) => ip.split('.').reduce((a, b) => a * 256 + Number(b), 0);
    const inNet = (ip, cidr) => { const [base, bits] = cidr.split('/'); const m = Number(bits); if (m === 0) return true; const div = 2 ** (32 - m); return Math.floor(ip2n(ip) / div) === Math.floor(ip2n(base) / div); };
    st({
      text: 'For a California agency, the Chinese pattern means watching [[edge|edge devices]] and management consoles: an admin login from an address outside the admin network is what a relay hop looks like in your own logs.',
      title: 'Admin logins to the firewall and SD-WAN manager (example data, UTC)',
      state: { net: '10.20.9.0/24' },
      controls: [{ k: 'net', type: 'choice', label: 'Admin logins allowed from', options: [['10.20.9.0/24', 'Admin network'], ['10.20.0.0/16', 'Whole county network'], ['0.0.0.0/0', 'Anywhere']] }],
      calc: (s) => ({ n: LOGINS.filter((l) => !inNet(l[3], s.net)).length }),
      cap: (s) => `**{n} of 5 logins** need a check when admin logins are allowed only from ${s.net}. ${s.net === '0.0.0.0/0' ? 'Allowing logins from anywhere hides both outside addresses.' : s.net === '10.20.0.0/16' ? 'The wider rule misses a login from a clerk\'s subnet, which could be an attacker moving inside.' : 'The narrow rule also catches a login from a clerk\'s subnet.'}`,
      draw: (f, s) => Table([
        ['Time', 'Device', 'User', 'Source', 'Verdict'],
        ...LOGINS.map((l) => { const bad = !inNet(l[3], s.net); return [{ s: l[0], mono: true }, { s: l[1], mono: true }, { s: l[2], mono: true }, { s: l[3], mono: true, cls: bad ? 'acc' : '' }, { s: bad ? 'check' : 'ok', b: bad, cls: bad ? 'acc' : '' }]; }),
      ], { colW: [94, 84, 70, 116, 64], size: 11.5 }),
      art: { title: 'flag_admin_logins.py', lang: 'py', hl: [2], body: (s) => {
        const n = LOGINS.filter((l) => !inNet(l[3], s.net)).length;
        return `import ipaddress

ALLOWED = ipaddress.ip_network("${s.net}")  # where admins may log in from

logins = [  # firewall and SD-WAN admin logins (example)
    ("2026-11-03T09:14:02Z", "fw01", "admin", "10.20.9.15"),
    ("2026-11-03T14:22:08Z", "fw01", "admin", "198.51.100.23"),
    ("2026-11-04T02:51:40Z", "sdwan-mgr", "svc_net", "203.0.113.140"),
    ("2026-11-04T08:03:11Z", "sdwan-mgr", "jlee", "10.20.9.31"),
    ("2026-11-04T10:40:55Z", "fw01", "jlee", "10.20.4.118"),
]

for when, device, user, src in logins:
    if ipaddress.ip_address(src) not in ALLOWED:
        print("CHECK", when, device, user, src)
# prints ${n} CHECK line${n === 1 ? '' : 's'}`; } },
    });
    q({
      q: 'Alder County\'s firewall log shows a successful admin login from 198.51.100.23, a home internet address in Sacramento. A colleague says this rules out Volt Typhoon because the address is in California. What is wrong with that reasoning?',
      choices: ['Nothing: Chinese groups connect from Chinese addresses', 'Volt Typhoon routes traffic through hacked routers and servers, so a nearby home address is exactly what its traffic can look like', 'Volt Typhoon never logs in; it uses only malware', 'Home addresses cannot reach firewall admin pages'],
      a: 1,
      why: 'Lumen found Volt Typhoon\'s relay chains built from hacked home routers, appliances and servers, with targeting concentrated in Hawaii, California and Texas[^lumen]. Judge the login by whether it should happen at all, not by where the address is.',
      hints: ['A relay network exists to hide the real origin.', '', 'Volt Typhoon is known for valid accounts and built-in tools[^aa24038a].', 'Any address on the internet can reach an exposed admin page.'],
    });

    // ================================================================ 4. Iran
    ch('Iran: sabotaging exposed controllers, and claiming more than it did');
    st({
      text: 'Since at least March 2026, Iranian-affiliated actors have connected to internet-exposed [[plc|PLCs]] at US water, energy and local government sites, copied their [[projfile|project files]] and changed the logic so that shutdown and alarm functions stopped working[^aa26097a].',
      title: 'The 2026 PLC attack path (example: a pump station)',
      frames: [
        { cap: 'The actors find PLCs reachable from the internet, sometimes through a cellular modem, on ports 44818 and 2222 (Rockwell), 102 (Siemens) and 502 ([[modbus|Modbus]], used by Schneider)[^aa26097a].', hl: [0, 1] },
        { cap: 'From a rented [[vps|server]] abroad, they use the vendor\'s own engineering software to copy the PLC\'s project file to their server[^aa26097a][^unit42].', hl: [2] },
        { cap: 'They send changed logic back to the PLC (a "download" in vendor terms) that overrides the instructions keeping the process within safe operating limits[^aa26097a].', hl: [3] },
        { cap: 'Values on the [[hmi|HMI]] are manipulated and alarms are disabled, so operators are not warned when the process becomes unsafe[^aa26097a].', hl: [4] },
      ],
      draw: (f) => Net({
        nodes: {
          vps: { at: [0, 0], icon: 'server', label: 'Rented server abroad', cls: 'acc' },
          modem: { at: [1, 0], icon: 'router', label: 'Cellular modem', sub: 'public address', cls: f === 0 ? 'acc' : '' },
          plc: { at: [2, 0], icon: 'plc', label: 'PLC', cls: f >= 1 ? 'acc' : '' },
          pump: { at: [2, 1], icon: 'pump', label: 'Pump and pressure', cls: f >= 2 ? 'acc' : '' },
          hmi: { at: [1, 1], icon: 'hmi', label: 'Operator screen', sub: f >= 3 ? 'shows false values' : '', cls: f >= 3 ? 'acc' : '' },
        },
        links: [
          { a: 'vps', b: 'modem', label: f === 0 ? 'scan :44818' : '', cls: 'acc', pkt: f === 0 ? 0.5 : null },
          { a: 'modem', b: 'plc', label: f === 1 ? 'download' : f === 2 ? 'upload' : '', cls: f >= 1 ? 'acc' : '', pkt: f === 1 || f === 2 ? 0.5 : null, both: f === 1 },
          { a: 'plc', b: 'pump', label: f >= 2 ? 'limits off' : '', cls: f >= 2 ? 'acc' : '' },
          { a: 'plc', b: 'hmi', label: f >= 3 ? 'no alarm' : '', cls: f >= 3 ? 'acc' : '' },
        ],
      }, { cw: 140, rh: 112 }),
      art: { title: 'Modem and HMI log at the pump station (made-up example)', lang: 'log', body: [
        '2026-07-26T03:12:07Z modem01 ALLOW tcp 203.0.113.45:51544 -> 10.40.2.20:44818',
        '2026-07-26T03:12:09Z modem01 ALLOW udp 203.0.113.45:2222 -> 10.40.2.20:2222',
        '2026-07-26T03:14:30Z modem01 ALLOW tcp 203.0.113.45:51560 -> 10.40.2.20:44818 bytes_from_plc=412890',
        '2026-07-26T03:41:02Z modem01 ALLOW tcp 203.0.113.45:51601 -> 10.40.2.20:44818 bytes_to_plc=398112',
        '2026-07-26T03:43:55Z hmi01 alarm_config tag=PS7_HighPressure enabled=false',
      ].join('\n') },
    });

    const EXPO = (s) => (!s.pubip ? 0 : !s.fwonly ? 1 : !s.mfa ? 2 : 3);
    const EXPO_TXT = ['Not on the internet: the campaign\'s method fails', 'Exposed: anyone scanning can connect, as in the 2026 campaign', 'Behind the VPN: a stolen VPN password still opens it', 'Behind the VPN with MFA: needs a password and a second factor'];
    st({
      text: 'The 2026 PLC campaign needed only one condition: a controller reachable from the internet[^unit42]. Switch the pump station\'s settings to see whether the campaign could reach its [[plc|PLC]].',
      title: 'Can the campaign reach this PLC? (example pump station)',
      state: { pubip: true, fwonly: false, mfa: false },
      controls: [
        { k: 'pubip', type: 'toggle', label: 'Cellular modem gives the PLC a public address' },
        { k: 'fwonly', type: 'toggle', label: 'Modem firewall allows only the utility VPN' },
        { k: 'mfa', type: 'toggle', label: 'VPN login requires MFA' },
      ],
      calc: (s) => ({ verdict: EXPO_TXT[EXPO(s)] }),
      cap: '**{verdict}.**',
      draw: (f, s) => { const e = EXPO(s); return Net({
        nodes: {
          scan: { at: [0, 0], icon: 'attacker', label: 'Internet scanner', cls: 'acc' },
          modem: { at: [1, 0], icon: 'router', label: 'Cellular modem', sub: s.pubip ? 'public address' : 'private address only', cls: e === 1 ? 'acc' : '' },
          plc: { at: [2, 0], icon: 'plc', label: 'PLC', cls: e === 1 ? 'acc' : 'blu' },
          op: { at: [0, 1], icon: 'user', label: 'Operator at home' },
          vpn: { at: [1, 1], icon: 'vpn', label: 'Utility VPN', sub: s.mfa ? 'password + MFA' : 'password only', cls: e === 2 ? 'acc' : '' },
        },
        links: [
          { a: 'scan', b: 'modem', label: e === 1 ? 'ports open' : 'blocked', cls: e === 1 ? 'acc' : 'off', dash: e !== 1, pkt: e === 1 ? 0.6 : null },
          { a: 'modem', b: 'plc', cls: e === 1 ? 'acc' : '' },
          { a: 'op', b: 'vpn', label: s.mfa ? 'MFA' : 'password', cls: 'blu' },
          { a: 'vpn', b: 'modem', cls: s.pubip && s.fwonly ? 'blu' : 'off', dash: !(s.pubip && s.fwonly) },
        ],
      }, { cw: 140, rh: 112 }); },
      art: { title: 'exposure_check.py (made-up example)', lang: 'py', hl: (s) => [[8, 10, 12, 14][EXPO(s)]], body: (s) => `# One pump station at Alder Valley Water District (made-up example)
CAMPAIGN_PORTS = {44818: "EtherNet/IP", 2222: "EtherNet/IP I/O", 102: "Siemens S7", 502: "Modbus/TCP"}

plc_has_public_address = ${s.pubip ? 'True ' : 'False'}  # the cellular modem forwards internet traffic to the PLC
modem_allows_only_vpn = ${s.fwonly ? 'True ' : 'False'}   # the modem's firewall drops everything except the utility's VPN
vpn_requires_mfa = ${s.mfa ? 'True ' : 'False'}        # a VPN login needs a second factor

if not plc_has_public_address:
    print("NOT ON THE INTERNET: the 2026 campaign's method fails")
elif not modem_allows_only_vpn:
    print("EXPOSED: anyone scanning can reach ports", sorted(CAMPAIGN_PORTS))
elif not vpn_requires_mfa:
    print("BEHIND THE VPN: one stolen VPN password still opens it")
else:
    print("BEHIND THE VPN WITH MFA: needs a password and a second factor")` },
    });

    const TL = [
      { t: 'Feb 28', s: 'US–Iran conflict begins', sub: 'date as given by the Justice Department', who: 'Justice Department', cite: '[^dojHandala]' },
      { t: 'Mar 11', s: 'Handala claims a wiper attack on Stryker', sub: 'a claim; the persona is tied to MOIS', who: 'claim by Handala', cite: '[^techcrunch]' },
      { t: 'Mar 16', s: 'LA Metro detects a breach; Ababil of Minab later claims it', sub: 'one company ties it to MOIS', who: 'claim, then one company (Gambit)', cite: '[^reutersMetro]' },
      { t: 'Apr 7', s: 'US advisory: Iranian-affiliated actors disrupting PLCs', sub: 'six US agencies', who: 'US government assessment', cite: '[^aa26097a][^bleepingAA26]' },
      { t: 'Jun 25', s: 'Cal Water: Handala\'s claim far larger than what happened', sub: 'the victim\'s investigation', who: 'victim and Mandiant', cite: '[^swCalWater]' },
      { t: 'Jul 22', s: 'Advisory update: Siemens and Schneider PLCs; safety logic overridden', sub: 'seven US agencies: Treasury joined', who: 'US government assessment', cite: '[^aa26097a][^bleepingAA26]' },
      { t: 'Jul 27', s: 'More than 30 Minnesota water utilities locked out of PLCs', sub: 'not formally attributed', who: 'nobody (not formally attributed)', cite: '[^mitreC0066][^npr]' },
      { t: 'Oct', s: 'Refrigeration sabotaged at about 700 French stores', sub: 'France names the IRGC unit Shahid Kaveh on Nov 9', who: 'French government', cite: '[^recordFrance]' },
      { t: 'Nov 30', s: 'Unit 42: CyberAv3ngers had servers ready since January 2024', sub: 'one company', who: 'one company (Unit 42)', cite: '[^unit42]' },
      { t: 'Dec 4', s: 'Bomb threats on jail tablets in Texas, Iowa and Oklahoma', sub: 'Handala claims; officials confirm the threats', who: 'claim by Handala', cite: '[^reutersJails]' },
      { t: 'Dec 9', s: 'Dragos finds a second July wave with new malware, TURNTAG', sub: 'Dragos names the group STRUVITE; no clear link to CyberAv3ngers', who: 'nobody: Dragos does not link STRUVITE to any state', cite: '[^npr]' },
    ];
    st({
      text: 'Iran\'s operations against US targets followed the start of the US–Iran conflict on February 28, 2026, and spread from one company to water systems, transit, jails and French stores; drag the event number {upto} to step through the year.',
      title: 'Iran-linked operations and unattributed PLC attacks, 2026',
      state: { upto: 6 },
      controls: [{ k: 'upto', type: 'range', min: 1, max: TL.length, step: 1, label: 'Events shown' }],
      cap: (s) => `**${TL[s.upto - 1].t}:** ${TL[s.upto - 1].s}. Attributed by: ${TL[s.upto - 1].who}${TL[s.upto - 1].cite}.`,
      draw: (f, s) => Timeline(TL.map(({ t, s: tx, sub }) => ({ t, s: tx, sub })), { upto: s.upto - 1, on: s.upto - 1, width: 440 }),
      art: { title: 'Who made each attribution', lang: 'text', hl: (s) => [s.upto - 1], body: (s) => TL.slice(0, s.upto).map((e) => `${pad(e.t, 7)} ${e.who}`).join('\n') },
    });

    const CASE = {
      calwater: { claimT: 'Handala\'s claim (June 2026)', claim: ['Says it reached Cal Water\'s systems.', 'Says it could have disrupted the water supply but chose not to.', 'Leaks 5 GB of data.'],
        findT: 'Cal Water\'s finding, with Mandiant', find: ['Access to a small number of user accounts on two outside providers\' platforms.', 'One customer\'s online account, opened with a stolen password.', 'No activity in Cal Water\'s own IT or OT networks.'],
        verdict: 'The claim was much larger than what happened', cite: '[^swCalWater]',
        brief: 'Handala claims it reached Cal Water\'s systems and could have disrupted the water supply.\nCal Water says Mandiant found access to a small number of accounts on two third-party\nplatforms and one customer account, and no activity in its own IT or OT networks.' },
      metro: { claimT: 'Ababil of Minab\'s claim (spring 2026)', claim: ['Presents itself as a new hacktivist group.', 'Says it wiped a huge amount of LA Metro data.', 'Posts videos of its actions.'],
        findT: 'What investigators and reporters found', find: ['LA Metro detected the breach around March 16.', 'Trains and buses kept running; fare loading in the TAP app failed.', 'Gambit Security ties the operators to an MOIS-linked group; the FBI has not attributed it.'],
        verdict: 'Real disruption, attributed by one company only', cite: '[^reutersMetro][^gambit]',
        brief: 'A persona called Ababil of Minab claims a destructive attack on LA Metro, which detected a\nbreach around March 16; trains and buses kept running. Gambit Security, an Israeli firm,\nties the operators to an Iran MOIS-linked group; US agencies have not attributed it.' },
      jails: { claimT: 'Handala\'s claim (December 2026)', claim: ['Says it got into jail systems in several states.', 'Gives Reuters 130 GB of jail-related data.'],
        findT: 'What officials confirmed', find: ['Officials in Texas, Iowa and Oklahoma confirmed that inmate tablets displayed bomb threats.', 'Leaked files included inmate calls, body-camera video and warrant data with partial Social Security numbers.'],
        verdict: 'The threats are confirmed; who sent them rests on Handala\'s claim and Reuters\' reporting', cite: '[^reutersJails]',
        brief: 'Officials in Texas, Iowa and Oklahoma confirmed that inmate tablets displayed bomb threats.\nHandala, a persona the Justice Department says Iran\'s MOIS runs, claims responsibility and\ngave Reuters 130 GB of jail-related data.' },
    };
    st({
      text: 'Iranian personas claim more than they achieve, so compare each claim with what the victim\'s investigators found before you brief anyone.',
      title: 'Claim against finding',
      state: { cs: 'calwater', reveal: false },
      controls: [
        { k: 'cs', type: 'choice', label: 'Case', options: [['calwater', 'Cal Water'], ['metro', 'LA Metro'], ['jails', 'Jail tablets']] },
        { k: 'reveal', type: 'toggle', label: 'Show what investigators found' },
      ],
      cap: (s) => s.reveal ? `**${CASE[s.cs].verdict}.**${CASE[s.cs].cite}` : 'Read the claim, decide how much of it you would repeat, then show the finding.',
      draw: (f, s) => { const c = CASE[s.cs]; return V([
        Doc(c.claimT, c.claim.map((x) => ({ s: '• ' + x })), { width: 420, icon: 'chat', tag: 'CLAIM', tagCls: 'acc' }),
        Arrow({ dir: 'down', len: 24 }),
        s.reveal ? Doc(c.findT, c.find.map((x) => ({ s: '• ' + x })), { width: 420, icon: 'search', tag: 'FOUND', tagCls: 'blu' }) : Box('Switch on "Show what investigators found"', { w: 420, cls: 'ghost' }),
      ], { gap: 4 }); },
      art: { title: 'How to write it in a brief', lang: 'text', body: (s) => s.reveal ? CASE[s.cs].brief : '(switch on the finding to see the brief)' },
      note: 'Sources for the three cases: Cal Water[^swCalWater], LA Metro[^reutersMetro][^gambit], jail tablets[^reutersJails].',
    });

    st({
      text: 'An [[irgc|IRGC]] unit tied to attacks on US water utilities reached beyond water: France\'s Cyber Crisis Coordination Centre says Shahid Kaveh, which US agencies call CyberAv3ngers, sabotaged refrigeration at about 700 French grocery stores in October 2026, causing food losses and at least 15 fires[^recordFrance][^aa26097a].',
      title: 'France\'s attribution report, November 9, 2026 (summary)',
      draw: () => Doc('Refrigeration sabotage, France', [
        { s: 'Who attributes: France\'s Cyber Crisis Coordination Centre (national cyber agency, military cyber command, two intelligence services)', b: true },
        'Target: refrigeration at about 700 stores, a slaughterhouse and food-processing plants; Schneider Electric equipment at small hydroelectric sites',
        { s: 'Effect: extensive food losses and at least 15 fires', cls: 'acc' },
        'Attributed to: Shahid Kaveh, an IRGC cyber unit; US agencies call the same group CyberAv3ngers',
        'Evidence: Farsi text in artifacts, tools, and infrastructure used to scout other industrial equipment',
        'Named: Hamid Reza Lashgarian, Mahdi Lashgarian, Reza Salarvand',
        { s: 'Not covered: a second wave in early November in at least 11 European countries', dim: true },
      ], { width: 440, icon: 'fridge', tag: 'GOVERNMENT', tagCls: 'ink' }),
      note: 'US agencies identify Shahid Kaveh as another name for CyberAv3ngers[^aa26097a].',
    });
    q({
      q: 'An Alder Valley Water District PLC is reachable from the internet through a cellular modem. Which single change most directly defeats the method used in the 2026 Iranian campaign?',
      choices: ['Change the HMI\'s screen password', 'Let only the utility\'s VPN reach the modem, so the PLC is no longer reachable from the internet', 'Replace the PLC with a newer model from the same vendor', 'Give the PLC a less obvious device name'],
      a: 1,
      why: 'The campaign relied only on PLCs being reachable from the internet[^unit42]. Once only the VPN can reach the modem, scanning for ports 44818, 2222, 102 and 502 finds nothing; add MFA to the VPN so a stolen password is not enough.',
      hints: ['The actors connected to the PLC itself with engineering software, not through the HMI screen.', '', 'A newer PLC on the internet is still reachable; the advisory covers several vendors.', 'Scanners find ports, not names.'],
    });
    q({
      q: 'Handala posts that it controls a Southern California water district\'s [[scada|SCADA]] system and could poison the water. Write the first two sentences of your note to the district\'s general manager.',
      a: 'Handala, a persona that the Justice Department says Iran\'s intelligence ministry runs, claims access to your SCADA system; we have not confirmed the claim, and in June Handala claimed similar access to Cal Water that an investigation did not find. Please have operations check for unexpected changes to setpoints, logic and alarms today, confirm no PLC or HMI is reachable from the internet, and tell us what you find.',
      why: 'The note separates claim from fact, names the source and its sponsor, gives one precedent[^swCalWater][^dojHandala], and asks for checks the operators can do now.',
    });

    // ================================================================ 5. North Korea
    ch('North Korea: stealing money by fooling people');
    const BN = [
      { s: 'June: tampered Homebrew', sub: 'engineer A, found by web search' },
      { s: 'September: fake job interview', sub: 'engineer B runs an "assignment"' },
      { s: 'October 20: internal AI tool', sub: 'used to control engineers A and C' },
      { s: 'Deployment token', sub: 'found on engineer A\'s computer' },
      { s: 'October 29: signing service', sub: 'hot wallets pay the attacker' },
      { s: 'Containment', sub: '$2.85 billion frozen' },
    ];
    st({
      text: 'North Korea\'s largest 2026 theft, more than $6 billion from Binance on October 29, started months earlier with people: a tampered download in June and a fake job interview in September[^binance]. The [[fbi|FBI]] attributed the theft to North Korea\'s TraderTraitor group[^recordBinance].',
      title: 'The Binance attack chain, from Binance\'s report',
      frames: [
        { cap: 'June: a wallet engineer installs a tampered copy of [[homebrew|Homebrew]] found through a search engine while setting up an [[ai|AI]] coding tool; Binance replaces the device, but the attackers now know the wallet team.', hl: [] },
        { cap: 'September: a fake "Project Director" on a real job site sets up two interviews; in the second, engineer B runs an "assignment" on his work computer, and its setup code installs malware that endpoint tools miss.', hl: [1, 2, 3, 4, 5, 6] },
        { cap: 'October 20: from engineer B\'s computer, the attackers use an internal AI tool to gain control over engineers A and C.', hl: [] },
        { cap: 'They find a container deployment permission token on engineer A\'s computer.', hl: [] },
        { cap: 'October 29: through an internal wallet signing service, [[hotwallet|hot wallets]] send funds to attacker addresses between 20:05 and 23:56 UTC.', hl: [] },
        { cap: 'Binance reports about $6.34 billion affected and $2.85 billion frozen or intercepted; the FBI names TraderTraitor on October 31[^apBinance].', hl: [] },
      ],
      draw: (f) => Stages(BN, { on: f, done: true, bw: 132, perRow: 3 }),
      art: { title: 'Binance\'s published record of what the "assignment" did', lang: 'text', body: [
        '# replaces the developer tool pyenv with a malicious copy (Binance, 2026-11-03)',
        'CREATE /opt/homebrew/Cellar/pyenv/2.8.0/libexec/pyenv_',
        'MODIFY pyenv_ → 3,414 B',
        'DELETE .../libexec/pyenv (3,344 B) ← remove the valid pyenv',
        'RENAME pyenv_ → pyenv (3,414 B) ← replace it with a malicious version',
        'DELETE /opt/homebrew/bin/pyenv (3,414 B)',
        'ln (create a new symlink) + spawn zsh',
      ].join('\n') },
    });

    st({
      text: 'In the FaceStealer scheme, North Korean hackers send video-meeting invitations from stolen accounts, show recordings or [[deepfake|deepfakes]] of people the target trusts, then offer a fake fix for an audio problem that installs malware; the [[fbi|FBI]] counts more than $400 million stolen in 18 months[^dojFace].',
      title: 'A FaceStealer meeting, step by step',
      frames: [
        { cap: 'An invitation arrives from an account stolen from an earlier victim, often someone the target knows[^dojFace].', hl: [] },
        { cap: 'In the meeting, the hackers play recorded video of earlier victims or deepfakes of well-known cryptocurrency figures.', hl: [] },
        { cap: 'They stage a technical error, such as claiming the target cannot be heard.', hl: [1] },
        { cap: 'They send a link or prompt that supposedly fixes the error.', hl: [2, 3] },
        { cap: 'The "fix" quietly installs malware on the target\'s computer.', hl: [] },
        { cap: 'The hackers steal cryptocurrency or use the target\'s access, including access to open-source software projects[^dojFace].', hl: [] },
      ],
      draw: (f) => Seq([['Stolen account', null, 'chat'], ['Target', null, 'user'], ['Hacker', null, 'attacker']], [
        { a: 0, b: 1, label: 'meeting invite' },
        { a: 2, b: 1, label: 'video of known people' },
        { a: 2, b: 1, label: '"we can\'t hear you"' },
        { a: 2, b: 1, label: 'link to "fix"' },
        { a: 1, b: 1, self: 'malware runs' },
        { a: 1, b: 2, label: 'wallets, access', ret: true },
      ], f, { gx: 150 }),
      art: { title: 'Meeting chat (made-up example)', lang: 'text', body: [
        '[meeting chat]',
        'Host (10:02): We cannot hear you. Your audio driver is not detected.',
        'Host (10:03): Run the fix from our support page and rejoin:',
        '              https://meet-support.example.org/audio-fix',
      ].join('\n') },
    });

    st({
      text: 'North Korea also places [[it|IT]] workers in US jobs under stolen or borrowed identities; a paid US helper keeps the employer\'s laptop in a [[laptopfarm|laptop farm]] so the worker abroad can log in with remote-access tools[^msJasper][^dojIT].',
      title: 'How a North Korean IT worker scheme runs',
      frames: [
        { cap: 'The worker applies for a remote job with a stolen or borrowed US identity, sometimes with [[ai|AI]]-edited photos and voice-changing software[^msJasper].', hl: [] },
        { cap: 'The employer mails the work laptop to the "employee", which is a helper\'s house in the US[^dojIT].', hl: [] },
        { cap: 'The worker, usually in North Korea, China or Russia, connects to the laptop through [[vpn|VPNs]] and [[rmm|remote-access tools]][^msJasper].', hl: [1, 2, 3] },
        { cap: 'Salaries flow to the regime. The October 2026 cases involved more than 70 US companies, 14 people charged and about 187 devices seized[^dojIT].', hl: [] },
      ],
      draw: (f) => Net({
        nodes: {
          id: { at: [0, 1], icon: 'badge', label: 'Stolen US identity', cls: f === 0 ? 'acc' : '' },
          emp: { at: [0, 0], icon: 'building', label: 'Employer' },
          farm: { at: [1, 0], icon: 'laptop', label: 'Laptop farm', sub: 'helper\'s US home', cls: f >= 1 ? 'acc' : 'off' },
          wk: { at: [2, 0], icon: 'user', label: 'IT worker', sub: 'abroad', cls: f >= 2 ? 'acc' : 'off' },
          kp: { at: [2, 1], icon: 'money', label: 'North Korea', sub: 'salaries', cls: f >= 3 ? 'acc' : 'off' },
        },
        links: [
          { a: 'id', b: 'emp', label: 'applies as', cls: 'acc', pkt: f === 0 ? 0.5 : null },
          { a: 'emp', b: 'farm', label: 'ships laptop', cls: f >= 1 ? 'acc' : 'off', pkt: f === 1 ? 0.5 : null },
          { a: 'wk', b: 'farm', label: 'remote access', cls: f >= 2 ? 'acc' : 'off', pkt: f === 2 ? 0.5 : null },
          { a: 'wk', b: 'kp', label: 'pay', cls: f >= 3 ? 'acc' : 'off', pkt: f === 3 ? 0.5 : null },
        ],
      }, { cw: 140, rh: 112 }),
      art: { title: 'EDR events on a new contractor\'s laptop (made-up example)', lang: 'log', body: [
        '# every working session starts with a remote-access tool, not a local login',
        '2026-09-14T16:02:09Z ALDER-LT-0412 process=AnyDesk.exe parent=explorer.exe user=j.doe',
        '2026-09-14T16:02:40Z ALDER-LT-0412 conn=out dst=192.0.2.88:443 process=AnyDesk.exe',
        '2026-09-15T16:01:51Z ALDER-LT-0412 process=AnyDesk.exe parent=explorer.exe user=j.doe',
      ].join('\n') },
    });

    st({
      text: 'For a California agency, North Korea\'s methods aim at people more than systems: developers and [[it|IT]] staff meet fake recruiters and fake meetings, and hiring managers meet fake applicants[^binance][^dojFace][^dojIT].',
      title: 'Who is exposed, and the check that stops each method',
      draw: () => Table([
        ['Method', 'Who is exposed', 'Check'],
        ['Fake job interview with a coding "assignment"', 'Developers, IT staff', 'Interview tasks never run on a work computer'],
        ['Fake video meeting with an audio "fix"', 'Anyone who joins outside meetings', 'Never run a command or installer offered in a meeting'],
        ['Fake remote hire', 'Hiring managers', 'Verify identity on camera; ship laptops only to a verified home address'],
        ['Tampered installer found by search', 'Admins installing tools', 'Install only from the vendor\'s site or an internal mirror'],
      ], { colW: [150, 120, 190], size: 11.5 }),
    });
    q({
      q: 'In the Binance case, which control would most likely have stopped the September step?',
      choices: ['Longer passwords for engineers', 'A rule, enforced on devices, that code from interviews or other outside parties never runs on work computers', 'Blocking internet addresses in North Korea', 'Faster antivirus signature updates'],
      a: 1,
      why: 'Engineer B ran the attackers\' "assignment" on his work computer, and Binance says endpoint tools did not detect the malware[^binance]. Keeping outside code off work devices removes the step no matter how new the malware is.',
      hints: ['The attackers did not guess a password; the engineer ran their code.', '', 'North Korean operators work through relays and rented servers, not North Korean addresses.', 'Binance says the malware was new and endpoint tools missed it.'],
    });

    // ================================================================ 6. Russia
    ch('Russia: spying on NATO and sabotage in Europe');
    const A28 = [
      { s: 'Word file with a macro', sub: 'installs HOOKEDGE' },
      { s: 'Tasks via webhook[.]site', sub: 'hidden Edge window' },
      { s: 'Two credential thefts', sub: 'SSH tunnel; NTLM capture' },
      { s: 'New loader ld.exe', sub: 'decrypts in memory' },
      { s: 'Last seen Sept 24', sub: 'report Oct 20' },
    ];
    st({
      text: 'APT28, which the US government says is a unit of Russia\'s [[gru|GRU]], spent from late July to late September 2026 inside a naval shipbuilder in a [[nato|NATO]] country, entering through a Word document with a [[macro]] and leaving an [[ssh|SSH]] tunnel into the internal network[^symantec][^thnAPT28].',
      title: 'APT28 at the shipbuilder, from Symantec\'s report',
      frames: [
        { cap: 'A macro-enabled Word document installs HOOKEDGE, a [[backdoor]] written as a Windows batch script[^thnAPT28].', hl: [0] },
        { cap: 'HOOKEDGE fetches tasks from webhook[.]site through a hidden, off-screen Microsoft Edge window; a later variant uses the attackers\' own server.', hl: [1, 2] },
        { cap: 'Over a week, operators steal credentials two ways: an SSH key that opens a tunnel back to their server, and a captured [[ntlm|NTLM]] exchange[^symantec].', hl: [3, 4] },
        { cap: 'They drop ld.exe, a new loader that decrypts a file in memory with a key given at run time; Symantec did not recover the payload.', hl: [5] },
        { cap: 'The launcher is last seen on September 24, and Symantec publishes on October 20; whether data was stolen is unclear[^thnAPT28].', hl: [6] },
      ],
      draw: (f) => Stages(A28, { on: f, done: true, bw: 132, perRow: 3 }),
      art: { title: 'The intrusion, as Symantec describes it', lang: 'text', body: [
        'delivery   macro-enabled Word document -> HOOKEDGE (batch-script backdoor)',
        'tasking    webhook[.]site, fetched by a hidden off-screen Microsoft Edge window',
        'tasking    later variant: 185.82.218[.]119:443 (attackers\' own server)',
        'creds 1    SSH private key pushed to the host -> persistent background tunnel',
        'creds 2    PowerShell loopback listener captures an NTLM handshake',
        'loader     ld.exe decrypts a file in memory with a key given on the command line',
        'last seen  2026-09-24 (HOOKEDGE launcher on the host)',
      ].join('\n') },
    });

    st({
      text: 'On December 29, 2025, destructive attacks hit at least 30 Polish wind and solar farms, a manufacturer and a heat plant serving almost half a million customers; power and heat kept flowing, and investigators still disagree on which Russian group did it[^certpl][^eset][^talos].',
      title: 'Three investigators, three answers',
      frames: [
        { cap: 'ESET attributes the [[wiper]] to Sandworm with medium confidence, from overlap with earlier Sandworm wipers[^eset].', hl: [0] },
        { cap: 'Dragos reports that ELECTRUM, a group that overlaps with Sandworm, targeted Polish heat plants and renewable energy systems[^dragosYIR].', hl: [1] },
        { cap: 'CERT Polska finds that the attack infrastructure overlaps the Static Tundra cluster, and says it cannot conclusively determine whether Sandworm took part[^certpl].', hl: [2] },
        { cap: 'Each answer leads to Russia by a different route: ESET calls Sandworm Russia-aligned, ELECTRUM overlaps Sandworm, and Cisco and the FBI tie Static Tundra to Russia\'s FSB[^eset][^dragosYIR][^talos][^fbiFSB]. They weigh different evidence, malware for ESET and infrastructure for CERT Polska, so a brief should report both.', hl: [] },
      ],
      draw: (f) => Table([
        ['Source', 'Names', 'Main evidence', 'Confidence'],
        ['ESET', 'Sandworm', 'Wiper code and methods match earlier Sandworm wipers', 'medium'],
        ['Dragos', 'ELECTRUM (overlaps Sandworm)', 'Its own tracking of industrial attacks', 'not stated'],
        ['CERT Polska', '"Static Tundra" infrastructure (Berserk Bear, Ghost Blizzard, Dragonfly)', 'Hacked servers and Cisco routers used in the attack', 'cannot conclude Sandworm took part'],
      ], { colW: [84, 124, 150, 100], size: 11.5, hi: f < 3 ? { [f + 1]: 'acc' } : { 1: 'blu', 3: 'blu' } }),
      art: { title: 'In their words', lang: 'text', body: [
        'ESET: "we attribute the attack to the Russia-aligned Sandworm APT with medium confidence due to a strong overlap with numerous previous Sandworm wiper activity we analyzed"',
        'Dragos: "In December 2025, ELECTRUM targeted combined heat and power (CHP) facilities and renewable energy management systems in Poland"',
        'CERT Polska: the infrastructure "overlaps with the \'Static Tundra\' infrastructure." and "CERT Polska cannot conclusively determine whether the actor behind the \'Sandworm\' activity cluster participated in the attack to any extent."',
      ].join('\n') },
    });

    st({
      text: 'In the US, pro-Russia hacktivist groups such as Cyber Army of Russia Reborn, Z-Pentest, NoName057(16) and Sector16 log in to operator screens exposed to the internet through [[vnc|VNC]], change settings, and often exaggerate what they did[^aa25343a].',
      title: 'A hacktivist VNC intrusion (example: a storage tank)',
      frames: [
        { cap: 'They scan the internet for VNC services and connect to one that answers[^aa25343a].', hl: [0] },
        { cap: 'On the [[hmi|HMI]] screen they change [[setpoint|setpoints]] and other settings through the normal buttons, without knowing the process well.', hl: [1] },
        { cap: 'Operators lose view of the process and switch to manual control, the impact victims reported most often.', hl: [1, 2] },
        { cap: 'They post screenshots and claims, which the advisory says are often false or exaggerated.', hl: [2] },
      ],
      draw: (f) => Net({
        nodes: {
          hk: { at: [0, 0], icon: 'attacker', label: 'Hacktivist', cls: 'acc' },
          hmi: { at: [1, 0], icon: 'hmi', label: 'HMI with VNC', sub: 'port 5900 open', cls: 'acc' },
          tank: { at: [2, 0], icon: 'tank', label: 'Tank and pumps', cls: f >= 1 ? 'acc' : '' },
          op: { at: [2, 1], icon: 'user', label: 'Operator', sub: f >= 2 ? 'manual control' : '', cls: f >= 2 ? 'blu' : '' },
          post: { at: [0, 1], icon: 'chat', label: 'Online post', sub: f >= 3 ? '"we flooded it"' : '', cls: f >= 3 ? 'acc pop' : 'off' },
        },
        links: [
          { a: 'hk', b: 'hmi', label: 'VNC', cls: 'acc', pkt: f === 0 ? 0.5 : null },
          { a: 'hmi', b: 'tank', label: f >= 1 ? 'new setpoint' : '', cls: f >= 1 ? 'acc' : '', pkt: f === 1 ? 0.5 : null },
          { a: 'op', b: 'tank', label: f >= 2 ? 'by hand' : '', cls: f >= 2 ? 'blu' : 'off' },
          { a: 'hk', b: 'post', cls: f >= 3 ? 'acc' : 'off' },
        ],
      }, { cw: 140, rh: 112 }),
      art: { title: 'Firewall and HMI log (made-up example)', lang: 'log', body: [
        '2026-08-02T19:40:11Z fw-ps3 ALLOW tcp 198.51.100.61:49822 -> 10.40.3.15:5900',
        '2026-08-02T19:41:37Z hmi-ps3 setpoint_change tag=Tank2_HighLevel old=18.5 new=31.0 user=operator',
        '2026-08-02T19:44:02Z hmi-ps3 vnc_session_end src=198.51.100.61',
      ].join('\n') },
      note: 'In the made-up log, the setpoint change shows the operator account, because VNC drives the screen of whoever is logged in.',
    });
    q({
      q: 'ESET attributes the December 2025 Polish attacks to Sandworm with medium confidence; CERT Polska says the infrastructure overlaps Static Tundra, a cluster that Cisco and the FBI tie to Russia\'s FSB, and cannot confirm Sandworm. How should a brief for California utilities describe who did it?',
      choices: ['Sandworm attacked Poland.', 'Investigators attribute the attacks to Russian state actors but disagree on the unit: ESET says Sandworm (medium confidence), CERT Polska points to the cluster known as Static Tundra.', 'Nobody knows who attacked Poland.', 'CERT Polska proved ESET wrong.'],
      a: 1,
      why: 'The brief keeps what the sources point to (Russian state actors), names each source with its judgment and confidence, and leaves the disagreement visible[^eset][^certpl][^talos].',
      hints: ['That drops the medium confidence and CERT Polska\'s disagreement.', '', 'Each source leads to a group tied to Russia.', 'CERT Polska says it cannot conclusively determine Sandworm\'s role, which is not the same as disproving it.'],
    });

    // ================================================================ 7. names (detail)
    ch('One group, many names', { detail: true });
    const NAMES = [
      { cty: 'China', ms: 'Volt Typhoon', cs: 'VANGUARD PANDA', md: 'UNC3236', oth: 'VOLTZITE (Dragos), BRONZE SILHOUETTE', src: '[^mitreVolt][^msNames]' },
      { cty: 'China', ms: 'Salt Typhoon', cs: 'OPERATOR PANDA', md: 'UNC5807', oth: 'GhostEmperor (Kaspersky), RedMike (Recorded Future)', src: '[^mitreSalt]' },
      { cty: 'China', ms: 'Flax Typhoon', cs: 'ETHEREAL PANDA', md: '—', oth: 'RedJuliett', src: '[^msNames][^cisaIntegrity]' },
      { cty: 'Russia', ms: 'Forest Blizzard', cs: 'FANCY BEAR', md: 'APT28', oth: 'Swallowtail (Symantec); GRU Unit 26165', src: '[^mitreAPT28]' },
      { cty: 'Russia', ms: 'Seashell Blizzard', cs: 'VOODOO BEAR', md: 'APT44', oth: 'Sandworm; ELECTRUM (Dragos); GRU Unit 74455', src: '[^mitreSandworm]' },
      { cty: 'Iran', ms: 'Storm-0784', cs: 'HYDRO KITTEN', md: 'UNC5691', oth: 'CyberAv3ngers, Shahid Kaveh; BAUXITE (Dragos); TGR-STA-1128 (Unit 42)', src: '[^aa26097a][^unit42]' },
      { cty: 'Iran', ms: 'Red Sandstorm', cs: 'BANISHED KITTEN', md: '—', oth: 'Void Manticore (Check Point); runs the Handala persona', src: '[^msNames][^cpHandala]' },
      { cty: 'North Korea', ms: 'Jade Sleet', cs: 'PRESSURE CHOLLIMA', md: 'UNC4899', oth: 'TraderTraitor (FBI), Slow Pisces', src: '[^csPressure]' },
      { cty: 'North Korea', ms: 'Sapphire Sleet', cs: 'STARDUST CHOLLIMA', md: 'UNC1069', oth: 'BlueNoroff, APT38; FaceStealer scheme', src: '[^dojFace][^msNames]' },
      { cty: 'North Korea', ms: 'Jasper Sleet', cs: 'FAMOUS CHOLLIMA', md: 'UNC5267', oth: 'North Korean IT workers', src: '[^csFamous][^mandiantIT]' },
    ];
    const findRow = (qq) => { const t = String(qq || '').trim().toLowerCase(); if (!t) return -1; return NAMES.findIndex((r) => [r.ms, r.cs, r.md, r.oth].some((x) => x.toLowerCase().includes(t))); };
    st({
      text: 'Each security company names groups its own way, so one group can have five or more names; type any name to find the others.',
      title: 'Name translation table',
      state: { qq: 'Fancy Bear' },
      controls: [{ k: 'qq', type: 'text', label: 'Look up a name', placeholder: 'e.g. Sandworm, UNC4899, Handala' }],
      cap: (s) => { const i = findRow(s.qq); return i < 0 ? 'No row matches. Try Sandworm, CyberAv3ngers, TraderTraitor or Volt.' : `**${NAMES[i].ms}** (${NAMES[i].cty}) is also ${NAMES[i].cs}, ${NAMES[i].md === '—' ? '' : NAMES[i].md + ', '}${NAMES[i].oth}${NAMES[i].src}.`; },
      draw: (f, s) => { const i = findRow(s.qq); return Table([
        ['Microsoft', 'CrowdStrike', 'Mandiant', 'Others'],
        ...NAMES.map((r) => [r.ms, r.cs, r.md, r.oth]),
      ], { colW: [104, 118, 74, 168], size: 11, hi: i >= 0 ? { [i + 1]: 'acc' } : {} }); },
      note: 'Name lists from MITRE ATT&CK[^mitreVolt][^mitreSalt][^mitreAPT28][^mitreSandworm], Microsoft[^msNames], CrowdStrike[^csPressure][^csFamous], Mandiant[^mandiantIT], Unit 42[^unit42], Check Point[^cpHandala] and the April 2026 US advisory[^aa26097a]. A dash means these sources do not give a name from that company.',
      art: { title: 'Selected group', lang: 'yaml', body: (s) => { const i = findRow(s.qq); if (i < 0) return '# no match'; const r = NAMES[i]; return `country: ${r.cty}\nmicrosoft: ${r.ms}\ncrowdstrike: ${r.cs}\nmandiant: ${r.md}\nothers: ${r.oth}`; } },
    });

    const RULES = [
      [/^storm-\d{4}$/, 'Microsoft', 'group in development, attribution not finished', 'Storm-####'],
      [/typhoon$/, 'Microsoft', 'China', '… Typhoon'],
      [/blizzard$/, 'Microsoft', 'Russia', '… Blizzard'],
      [/sandstorm$/, 'Microsoft', 'Iran', '… Sandstorm'],
      [/sleet$/, 'Microsoft', 'North Korea', '… Sleet'],
      [/tempest$/, 'Microsoft', 'financially motivated', '… Tempest'],
      [/panda$/, 'CrowdStrike', 'China', '… PANDA'],
      [/bear$/, 'CrowdStrike', 'Russia', '… BEAR'],
      [/kitten$/, 'CrowdStrike', 'Iran', '… KITTEN'],
      [/chollima$/, 'CrowdStrike', 'North Korea', '… CHOLLIMA'],
      [/spider$/, 'CrowdStrike', 'criminal', '… SPIDER'],
      [/jackal$/, 'CrowdStrike', 'hacktivist', '… JACKAL'],
      [/^unc\d+$/, 'Mandiant', 'uncategorized cluster, attribution not finished', 'UNC####'],
      [/^apt\d+$/, 'Mandiant', 'named state-backed group', 'APT##'],
      [/^fin\d+$/, 'Mandiant', 'named financially motivated group', 'FIN##'],
    ];
    const decode = (nm) => { const n = String(nm).trim().toLowerCase(); const i = RULES.findIndex(([re]) => re.test(n)); return { i, out: i < 0 ? `${nm}: no naming rule matched, look it up` : `${nm}: ${RULES[i][1]} name, ${RULES[i][2]}` }; };
    st({
      text: 'A name often tells you the country or motive: Microsoft uses weather (Typhoon is China), CrowdStrike uses animals (BEAR is Russia), Mandiant numbers its groups, and a Storm- or UNC name means the company has not finished its attribution[^msNames][^csNames][^csGTR][^mandiantUNC].',
      title: 'Naming rules (the matching rule is highlighted)',
      state: { nm: 'Storm-0784' },
      controls: [{ k: 'nm', type: 'text', label: 'Decode a name', placeholder: 'e.g. Hydro Kitten' }],
      calc: (s) => ({ res: decode(s.nm).out }),
      cap: '{res}. Dragos uses mineral names such as BAUXITE and ELECTRUM and does not attribute groups to countries[^dragosBauxite].',
      draw: (f, s) => { const i = decode(s.nm).i; return Table([
        ['Company', 'Pattern', 'Means'],
        ...RULES.map(([, co, mean, pat]) => [co, { s: pat, mono: true }, mean]),
      ], { colW: [94, 104, 232], size: 11, hi: i >= 0 ? { [i + 1]: 'acc' } : {} }); },
      art: { title: 'decode_name.py', lang: 'py', hl: [27, 28], body: (s) => `import re

RULES = [  # (name pattern, company that uses it, what it tells you)
    (r"^storm-\\d{4}$", "Microsoft", "group in development, attribution not finished"),
    (r"typhoon$", "Microsoft", "China"),
    (r"blizzard$", "Microsoft", "Russia"),
    (r"sandstorm$", "Microsoft", "Iran"),
    (r"sleet$", "Microsoft", "North Korea"),
    (r"tempest$", "Microsoft", "financially motivated"),
    (r"panda$", "CrowdStrike", "China"),
    (r"bear$", "CrowdStrike", "Russia"),
    (r"kitten$", "CrowdStrike", "Iran"),
    (r"chollima$", "CrowdStrike", "North Korea"),
    (r"spider$", "CrowdStrike", "criminal"),
    (r"jackal$", "CrowdStrike", "hacktivist"),
    (r"^unc\\d+$", "Mandiant", "uncategorized cluster, attribution not finished"),
    (r"^apt\\d+$", "Mandiant", "named state-backed group"),
    (r"^fin\\d+$", "Mandiant", "named financially motivated group"),
]

def decode(name):
    n = name.strip().lower()
    for pattern, company, meaning in RULES:
        if re.search(pattern, n):
            return f"{name}: {company} name, {meaning}"
    return f"{name}: no naming rule matched, look it up"

print(decode(${JSON.stringify(String(s.nm))}))
# prints: ${decode(s.nm).out}` },
    });

    st({
      text: 'Read a name translation as "overlaps with", not "equals": companies draw clusters differently, so Dragos splits Sandworm\'s work into two groups, and CrowdStrike formally split PRESSURE CHOLLIMA off as its own group on January 14, 2026[^dragosEK][^csPressure].',
      title: 'Where the names do not line up',
      draw: () => V([
        H([Box(['Sandworm', '(APT44, Seashell Blizzard)'], { w: 200, cls: 'ink' }), Arrow({ len: 40, label: 'Dragos' }), V([Box(['KAMACITE', 'gets access'], { w: 150 }), Box(['ELECTRUM', 'attacks OT'], { w: 150, cls: 'acc' })], { gap: 8 })], { gap: 6 }),
        gap(1, 6),
        H([Box(['LABYRINTH CHOLLIMA', '(CrowdStrike, before 2026)'], { w: 200, cls: 'ink' }), Arrow({ len: 40, label: 'split' }), V([Box(['PRESSURE CHOLLIMA', 'TraderTraitor'], { w: 150, cls: 'acc' }), Box(['Microsoft still maps', 'Jade Sleet to', 'LABYRINTH CHOLLIMA'], { w: 150, cls: 'ghost' })], { gap: 8 })], { gap: 6 }),
      ], { gap: 10 }),
      art: { title: 'In their words', lang: 'text', body: [
        'Dragos (January 2026): "Dragos tracks ELECTRUM and KAMACITE as distinct threat groups based on their roles, tradecraft, and operational focus within intrusion campaigns"',
        'CrowdStrike: "PRESSURE CHOLLIMA is a DPRK-nexus adversary that split off from LABYRINTH CHOLLIMA and STARDUST CHOLLIMA around 2019. CrowdStrike Intelligence formally designated it a standalone adversary on 14 January 2026"',
        'Microsoft (naming page): Jade Sleet | North Korea | Storm-0954, LABYRINTH CHOLLIMA',
      ].join('\n') },
      note: 'Microsoft\'s table is from its naming page as published in November 2026[^msNames].',
    });
    q({
      q: 'Your director asks: "Is Volt Typhoon the same group as VOLTZITE?" Answer in two sentences.',
      a: 'They are two companies\' names for overlapping activity: Microsoft named Volt Typhoon, and Dragos says its OT-focused group VOLTZITE shares technical overlaps with it. For defense, treat them as one threat and use both companies\' reporting; when you cite a finding, use the name the source used.',
      why: 'Dragos describes VOLTZITE as sharing "technical overlaps" with Volt Typhoon, and Dragos does not do political attribution itself[^dragosYIR][^dragosBauxite].',
    });
  },
});
