// The threat picture, December 2026: what happened in October to December 2026 and what a California defender does about it.
LESSON({
  id: 'q4-2026',
  track: 'start',
  title: 'The threat picture, December 2026',
  minutes: 35,
  card: 'October to December 2026 on one filterable timeline: exploits within hours, AI-driven attacks, Iran and China, ransomware and new cryptography deadlines.',
  summary: 'A briefing on the last quarter of 2026 for California state and local defenders: what happened, how each attack works, what is confirmed and what is only claimed, and what to do this week.',
  keyPoints: [
    'New flaws are now exploited within a day of disclosure, against about 23 days in 2025, so internet-facing systems need fixes in hours, ranked by known exploitation and exposure[^cdtai].',
    'Attackers exploited [[nemesiis]] in Microsoft [[iis]] hours after the December 8 fix and copied [[machinekey|machine keys]], so a patched server stays open until its keys are rotated[^bcnem][^huntress].',
    'AI agent frameworks such as [[artex]] reach privileged access in under three hours in some intrusions; [[cisa]] has responded to such attacks at state and local governments[^bcartex][^cisaaof].',
    'Since December 4, attacks took unemployment or payment portals offline in at least 17 states; California was not among the states named[^apui][^ssui].',
    'Chrome will distrust [[p256]] certificate authorities on March 15, 2027, and California state entities must move their public certificates off them by March 8, 2027[^chrome][^tl2605].',
    'Iran-linked groups attack exposed industrial controllers and exaggerate their results, while China\'s [[volt]] targeted Hawaii, California and Texas most[^dragos][^record][^nextgov].',
  ],
  defs: {
    nemesiis: ['NemesIIS', 'vulnerability', 'The name researchers gave CVE-2026-142748, a chain of three logic flaws in how Microsoft IIS and ASP.NET compile pages, fixed on December 8, 2026. One crafted web request lets an attacker run code on an IIS server that hosts classic ASP.NET, including Exchange Outlook on the web and SharePoint.'],
    iis: ['IIS', 'software', 'Internet Information Services: the web server built into Windows Server. It hosts ASP.NET applications such as Exchange Outlook on the web, SharePoint and many county and court portals.'],
    machinekey: ['machine key', 'secret', 'The ASP.NET validationKey and decryptionKey, usually stored in a web.config file. The server uses them to sign and encrypt ViewState and login cookies, so anyone who holds them can forge data the server will trust.'],
    viewstate: ['ViewState', 'data format', 'A hidden form field in which an ASP.NET Web Forms page carries its state between requests, signed with the machine key. A forged ViewState signed with a stolen key can make the server load an attacker\'s object and run code.'],
    webshell: ['web shell', 'malware', 'A small script an attacker places on a web server, such as an .aspx file, that runs commands sent in web requests. It gives the attacker a way back in.'],
    patchtue: ['Patch Tuesday', 'release schedule', 'Microsoft\'s monthly security update, released on the second Tuesday of each month. In December 2026 it fell on December 8.'],
    artex: ['ARTEX', 'attack tool', 'An open-source AI agent framework for penetration testing, published on GitHub in July 2026. It connects to commercial LLMs and runs reconnaissance, exploitation, privilege escalation and data theft with little human help; the FBI says attackers have used it since August 2026.'],
    aof: ['agentic offensive framework', 'kind of attack tool', 'CISA\'s term for LLM-driven tools that automate stages of an attack with AI agents, such as ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI.'],
    ui: ['unemployment insurance', 'public benefit', 'State-run payments to people who lose their jobs, claimed and certified online. Fraudsters file claims with stolen identities or change a real claimant\'s bank account to divert payments.'],
    volt: ['Volt Typhoon', 'threat actor', 'A Chinese state-sponsored group that US agencies say hides inside US infrastructure networks so it can disrupt them in a crisis. It routes its traffic through hijacked routers and other small devices.'],
    handala: ['Handala', 'threat actor', 'A group that presents itself as hacktivists and is widely believed to be a front for Iranian government hacking. It often claims more access and damage than investigators later confirm.'],
    turntag: ['TURNTAG', 'malware', 'A small Python tool, named by Dragos in December 2026, that reads and overwrites values on internet-reachable Rockwell CompactLogix and ControlLogix controllers over EtherNet/IP. It needs no exploit and no password.'],
    tag: ['tag', 'controller term', 'A named value in a Rockwell Logix controller\'s memory, such as a setpoint, a timer preset or an alarm-enable bit. The control program reads its tags as it runs, so changing a tag changes the process.'],
    enip: ['EtherNet/IP', 'industrial protocol', 'An industrial protocol that carries the Common Industrial Protocol over ordinary Ethernet and TCP/IP, on TCP port 44818. HMIs and engineering tools use it to read and write values in Rockwell controllers.'],
    p256: ['P-256', 'elliptic curve', 'The NIST elliptic curve also called secp256r1 or prime256v1, used with ECDSA for signatures in many TLS certificates. Chrome plans to stop trusting certificate authority keys on this curve from March 15, 2027.'],
    certauth: ['certificate authority', 'organization', 'An organization or system that signs certificates, vouching that a public key belongs to a domain name. A browser trusts a site\'s certificate only if it chains up to a root certificate authority in the browser\'s trust store.'],
    hybridkx: ['hybrid key exchange', 'TLS feature', 'A TLS key agreement that combines a classical algorithm with a post-quantum one, such as X25519MLKEM768 (X25519 plus ML-KEM-768), so a session stays secret unless both are broken.'],
    alder: ['Alder County', 'example', 'A made-up California county with 2,400 employees, used as a running example.'],
  },
  sources: {
    cdtai: { t: 'Defending at the Speed of AI: Implementation Guide (v1.0)', by: 'California Department of Technology, Office of Information Security, and Cal-CSIC', d: '2026-06-01', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/06/CA_Defending_at_Speed_of_AI_Implementation_Guide.pdf' },
    talos: { t: 'There\'s only so much code: the rise in vulnerability numbers', by: 'Cisco Talos', d: '2026-10-20', u: 'https://blog.talosintelligence.com/theres-only-so-much-code-the-rise-in-vulnerability-numbers/' },
    zdi: { t: 'The December 2026 Security Update Review', by: 'Zero Day Initiative', d: '2026-12-08', u: 'https://www.thezdi.com/blog/2026/12/8/the-december-2026-security-update-review' },
    swpatch: { t: 'Microsoft\'s December patches fix 1,300 flaws, but not the Exchange zero-day', by: 'SecurityWeek', d: '2026-12-09', u: 'https://www.securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day/' },
    bcnem: { t: 'Critical NemesIIS Microsoft flaw now widely exploited in attacks', by: 'BleepingComputer', d: '2026-12-10', u: 'https://www.bleepingcomputer.com/news/security/critical-nemesiis-microsoft-flaw-now-widely-exploited-in-attacks/' },
    huntress: { t: 'NemesIIS exploitation of IIS and ASP.NET', by: 'Huntress', d: '2026-12-15', u: 'https://huntress.com/blog/nemesiis-exploitation-iis-aspnet' },
    darkread: { t: 'NemesIIS exploitation surges as attackers steal ASP.NET keys', by: 'Dark Reading', d: '2026-12-11', u: 'https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys' },
    sdcourt: { t: 'San Diego Superior Court computer systems affected by global cybersecurity incident', by: 'Superior Court of California, County of San Diego', d: '2026-12-14', u: 'https://www.sdcourt.ca.gov/news/san-diego-superior-court-computer-systems-affected-global-cybersecurity-incident' },
    msmk: { t: 'Code injection attacks using publicly disclosed ASP.NET machine keys', by: 'Microsoft Threat Intelligence', d: '2025-02-06', u: 'https://www.microsoft.com/en-us/security/blog/2025/02/06/code-injection-attacks-using-publicly-disclosed-asp-net-machine-keys/' },
    ciscoadv: { t: 'Cisco Secure Firewall ASA and FTD Software VPN Web Server Remote Code Execution Vulnerability (CVE-2026-131524)', by: 'Cisco', d: '2026-12-16', u: 'https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV' },
    thncisco: { t: 'Cisco discloses actively exploited CVSS 10.0 VPN RCE flaw in ASA and FTD firewalls', by: 'The Hacker News', d: '2026-12-16', u: 'https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html' },
    kev: { t: 'Known Exploited Vulnerabilities Catalog (entry CVE-2026-131524)', by: 'CISA', d: '2026-12-16', u: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
    bcartex: { t: 'FBI warns ARTEX AI hacking tool is powering global cyberattacks', by: 'BleepingComputer', d: '2026-11-15', u: 'https://www.bleepingcomputer.com/news/security/fbi-warns-artex-ai-hacking-tool-is-powering-global-cyberattacks/' },
    ipartex: { t: 'CISA and FBI issue alerts on malicious use of agentic AI frameworks', by: 'Covington, Inside Privacy', d: '2026-12-15', u: 'https://www.insideprivacy.com/artificial-intelligence/cisa-and-fbi-issue-alerts-on-malicious-use-of-agentic-ai-frameworks/' },
    cisaaof: { t: 'Defending Against Malicious Use of Agentic Offensive Frameworks', by: 'CISA', d: '2026-12-15', u: 'https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks' },
    msartex: { t: 'What defenders need to know about ARTEX, the agentic AI framework threat actors abuse', by: 'Microsoft Threat Intelligence', d: '2026-11-25', u: 'https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/' },
    apui: { t: 'Maryland becomes first state to declare emergency over cyberattacks targeting government agencies', by: 'Associated Press', d: '2026-12-11', u: 'https://apnews.com/article/unemployment-systems-offline-cyberattacks-ai-states-f1b7a062c2e6266ad4f1fb999c92f292' },
    ssui: { t: 'Two more states report unemployment system cyberattacks as others ramp up defenses amid barrage', by: 'StateScoop', d: '2026-12-15', u: 'https://statescoop.com/two-more-states-report-unemployment-system-cyberattacks-as-others-ramp-up-defenses-amid-barrage/' },
    cbsui: { t: 'Outages hit multiple state unemployment websites', by: 'CBS News and the Associated Press', d: '2026-12-10', u: 'https://www.cbsnews.com/news/outages-hit-multiple-state-unemployment-websites/' },
    njdol: { t: 'NJDOL cybersecurity incident update', by: 'New Jersey Department of Labor and Workforce Development', d: '2026-12-10', u: 'https://www.nj.gov/labor/lwdhome/press/2026/20261210_cybersecurity_incident.shtml' },
    ssssa: { t: 'Social Security disables connections with state unemployment insurance systems following slew of cyberattacks', by: 'StateScoop', d: '2026-12-14', u: 'https://statescoop.com/social-security-disables-connections-with-state-unemployment-insurance-systems-following-slew-of-cyberattacks/' },
    mdgov: { t: 'Governor Moore Declares State of Emergency to Protect Marylanders Against Recent AI-Driven Cyber Incidents', by: 'Office of Governor Wes Moore', d: '2026-12-11', u: 'https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc' },
    dragos: { t: 'TURNTAG: The Tenth ICS Malware and the Threat Group Behind It', by: 'Dragos', d: '2026-12-09', u: 'https://hub.dragos.com/hubfs/Reports/dragos-intel-brief-turntag-2026.pdf' },
    record: { t: 'EU sanctions Iranian cyber unit over fridge sabotage attacks in France', by: 'The Record', d: '2026-12-14', u: 'https://therecord.media/iran-cyberattacks-france-eu' },
    reuters: { t: 'Iran-linked hackers steal US inmate data, send bomb threats to jails', by: 'Reuters', d: '2026-12-04', u: 'https://www.reuters.com/3fec1b0a85a0/world/us/iran-linked-hackers-steal-us-inmate-data-send-bomb-threats-jails-2026-12-04/' },
    cdive: { t: 'California water utility probes breach claim by Iran-linked actor', by: 'Cybersecurity Dive', d: '2026-06-17', u: 'https://www.cybersecuritydive.com/news/california-water-utility-breach-iran-hacker/823148/' },
    swcalwater: { t: 'Cal Water Says No OT Systems Breached in Iranian Handala Cyberattack', by: 'SecurityWeek', d: '2026-06-25', u: 'https://www.securityweek.com/cal-water-finds-no-evidence-of-ot-activity-after-hackers-claimed-they-could-disrupt-water-supply/' },
    metro: { t: 'Iranian hackers responsible for Los Angeles transit system breach, Israeli researchers say', by: 'Reuters', d: '2026-05-26', u: 'https://www.reuters.com/legal/litigation/iranian-hackers-responsible-los-angeles-transit-system-breach-israeli-2026-05-26/' },
    swmetro: { t: 'LA Metro Cyberattack Linked to Iranian State-Sponsored Hackers', by: 'SecurityWeek', d: '2026-05-27', u: 'https://www.securityweek.com/la-metro-cyberattack-linked-to-iranian-state-sponsored-hackers/' },
    cyberscoop: { t: 'Researchers uncover Volt Typhoon\'s covert, ephemeral network', by: 'CyberScoop', d: '2026-10-28', u: 'https://cyberscoop.com/volt-typhoon-silent-train-covert-ephemeral-network-black-lotus-labs/' },
    nextgov: { t: 'China\'s Volt Typhoon quietly built another hacking network following US crackdown, new findings say', by: 'Nextgov/FCW', d: '2026-10-28', u: 'https://www.nextgov.com/cybersecurity/2026/10/chinas-volt-typhoon-quietly-built-another-hacking-network-following-us-crackdown-new-findings-say/416848/' },
    checkpoint: { t: 'Ransomware Reaches Record Highs in Q3 2026 as the Threat Landscape Fragments', by: 'Check Point Research', d: '2026-11-18', u: 'https://blog.checkpoint.com/security/ransomware-reaches-record-highs-in-q3-2026-as-the-threat-landscape-fragments/' },
    guidepoint: { t: 'GRIT Q3 2026 Ransomware Report: Top Takeaways', by: 'GuidePoint Security', d: '2026-10-08', u: 'https://www.guidepointsecurity.com/blog/ransomware-insights-q3-2026/' },
    coveware: { t: 'The Silent Ransom Group Leak Shows Why Paying for Silence Fails', by: 'Coveware by Veeam', d: '2026-10-28', u: 'https://coveware.com/2026/10/the-silent-ransom-group-leak-shows-why-paying-for-silence-fails/' },
    nbc7: { t: 'Suspected cyberattack targets city of El Cajon', by: 'NBC 7 San Diego', d: '2026-11-23', u: 'https://www.nbcsandiego.com/news/local/suspected-cyberattack-targets-city-el-cajon/4105754/' },
    oxnard: { t: 'Cyber Incident Update', by: 'Oxnard Union High School District', d: '2026-12-14', u: 'https://www.oxnardunion.org/about-us/cyber-incident-2026/cyber-incident-update' },
    latimes: { t: 'LADWP shuts down billing website after attempted cyberattack', by: 'Los Angeles Times', d: '2026-12-11', u: 'https://www.latimes.com/california/story/2026-12-11/ladwp-shuts-down-billing-website-after-attempted-cyberattack' },
    cisajoint: { t: 'Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities', by: 'ONCD, NSA and CISA', d: '2026-12-02', u: 'https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities' },
    nsa: { t: 'NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems', by: 'National Security Agency', d: '2026-12-02', u: 'https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/' },
    nist: { t: 'NIST Statement on Implications of Recent Research on Cryptographic Security', by: 'NIST', d: '2026-12-03', u: 'https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security' },
    recordcrypto: { t: 'Feds: AI firms disclosed "recent discoveries" on cryptography; NSA wants quicker move to quantum resistance', by: 'The Record', d: '2026-12-02', u: 'https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance' },
    chrome: { t: 'Keeping HTTPS Connections Safe in Chrome', by: 'Google Chrome Security Team', d: '2026-12-03', u: 'https://blog.google/security/keeping-https-connections-safe-in-chrome/' },
    eo: { t: 'Executive Order N-16-26', by: 'Governor of California', d: '2026-12-11', u: 'https://www.gov.ca.gov/wp-content/uploads/2026/12/N-16-26-AI-Implementation.FINAL-SIGNED.pdf' },
    tl2605: { t: 'Technology Letter 26-05: Retiring Weak Encryption Under Executive Order N-16-26', by: 'California Department of Technology', d: '2026-12-14', u: 'https://www.cdt.ca.gov/policy/technology-letters/technology-letter-26-05/' },
    hr1520: { t: 'H.R. 1520, Further Continuing Appropriations, Legislative Branch, Military Construction and Veterans Affairs, and Extensions Act, 2027', by: 'Congress.gov', d: '2026-12-12', u: 'https://www.congress.gov/bill/119th-congress/house-bill/1520/text' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------ the quarter on one timeline
    const CAT = [['all', 'All'], ['exploit', 'Exploited flaws'], ['ai', 'AI and automation'], ['nation', 'Nation-states'], ['crime', 'Ransomware and crime'], ['policy', 'Policy and cryptography']];
    const EV = [
      { d: 'Oct 20', cat: 'exploit', ca: false, st: 'confirmed', src: ['talos'], t: 'Published flaws double; exploited flaws grow far less', what: 'Cisco Talos counted 105% more CVEs than a year earlier but only 37% more known-exploited ones. Microsoft\'s October release fixed 1,415 flaws, against about 100 a month before June.', why: 'A team that patches by CVSS score alone now faces about ten times the old monthly volume, almost none of it exploited.', todo: 'Rank fixes by known exploitation and internet exposure first.', status: 'Measured by Cisco Talos.' },
      { d: 'Oct 28', cat: 'nation', ca: true, st: 'assessment', src: ['cyberscoop', 'nextgov'], t: 'Volt Typhoon\'s "Silent Train" network exposed', what: 'Lumen\'s Black Lotus Labs said China\'s Volt Typhoon has routed attacks through rotating chains of hijacked devices since late 2023, and targeted Hawaii, California and Texas most.', why: 'California networks tied to defense, telecom and logistics are a focus of a group US officials say prepares to disrupt infrastructure in a crisis.', todo: 'Keep management interfaces off the internet, keep logs longer and watch for unusual administrator activity.', status: 'Assessment by Lumen\'s Black Lotus Labs.' },
      { d: 'Nov 13', cat: 'ai', ca: false, st: 'confirmed', src: ['bcartex', 'ipartex'], t: 'FBI warns about the ARTEX attack framework', what: 'An FBI FLASH said several groups have used ARTEX, an open-source AI agent framework, since at least August 2026, and that some intrusions reached privileged access in under three hours.', why: 'A defender who responds in days is too slow for an attacker who works in hours.', todo: 'Inventory internet-facing applications, rate-limit sensitive APIs and alert on bursts of automated requests.', status: 'FBI advisory.' },
      { d: 'Nov 18', cat: 'crime', ca: false, st: 'confirmed', src: ['checkpoint'], t: 'Record ransomware quarter: 2,830 victims', what: 'Check Point counted 2,830 victims on ransomware leak sites in July to September 2026, the most of any quarter in its reports, posted by 117 groups.', why: 'More and smaller groups mean more attacks on mid-size targets such as cities and school districts.', todo: 'Test a restore from offline backups and confirm EDR runs on every server.', status: 'Leak-site counts compiled by Check Point.' },
      { d: 'Nov 23', cat: 'crime', ca: true, st: 'claim', src: ['nbc7'], t: 'El Cajon data posted on a ransomware leak site', what: 'The Rhysida group claimed nearly 8 TB of El Cajon city data, including W-2s, 911 recordings and undercover police rosters. The city had confirmed a "network security incident" on September 27.', why: 'Stolen police and 911 data can endanger officers and callers long after systems are restored.', todo: 'Know where your most sensitive records live and who can reach them.', status: 'Incident confirmed by the city; the data claims are Rhysida\'s.' },
      { d: 'Nov 30', cat: 'ai', ca: false, st: 'confirmed', src: ['cisaaof'], t: 'CISA alert on AI-driven attack frameworks', what: 'CISA said it has responded to incidents involving frameworks such as ARTEX at federal agencies, state and local governments and critical infrastructure.', why: 'The frameworks do not use new techniques; they run known ones faster and against more targets.', todo: 'Apply CISA\'s list: reduce exposure, patch by risk, phishing-resistant MFA, central logs and rehearsed playbooks.', status: 'CISA alert, updated December 15.' },
      { d: 'Dec 2', cat: 'policy', ca: false, st: 'confirmed', src: ['cisajoint', 'nsa'], t: 'US agencies: AI firms found weaknesses in some cryptography', what: 'ONCD, NSA and CISA said AI companies had disclosed discoveries that affect some cryptography in use, but not "an immediate and widespread threat". NSA told national security system owners to move to post-quantum cryptography now.', why: 'Long-lived public-key systems, from certificates to device firmware, may need replacing sooner than planned.', todo: 'Start or finish an inventory of where your systems use public-key cryptography.', status: 'Joint government statement; it did not describe the discoveries.' },
      { d: 'Dec 3', cat: 'policy', ca: false, st: 'confirmed', src: ['chrome'], t: 'Chrome to distrust P-256 certificate authorities', what: 'Google said that from March 15, 2027 Chrome will stop trusting CA keys that use ECDSA P-256 in chains to its root store, and will show a full-page warning on affected sites.', why: 'A public website whose certificate chains to a P-256 CA will look broken to most visitors.', todo: 'Check every public site\'s certificate chain and order replacements now.', status: 'Google announcement; updated December 11 to exclude private PKIs.' },
      { d: 'Dec 4', cat: 'ai', ca: false, st: 'confirmed', src: ['apui', 'ssui'], t: 'Attacks hit state unemployment systems', what: 'Starting December 4, attacks took unemployment or payment portals offline in at least 17 states, with spikes in claims filed in dead people\'s names and changes to claimants\' bank details.', why: 'Benefit portals in every state, including California, are exposed to the same attack.', todo: 'Alert on bank-account and email changes shortly before payment, and rate-limit claim and login pages.', status: 'Outages confirmed by states; many have not confirmed that AI was involved.' },
      { d: 'Dec 4', cat: 'nation', ca: false, st: 'claim', src: ['reuters'], t: 'Iran-linked Handala claims jail tablet hacks', what: 'Jails in Texas, Oklahoma and Iowa confirmed that bomb threats appeared on inmate tablets. Handala claimed it broke into the tablet vendors and stole inmate data.', why: 'One small vendor that serves many counties can expose all of them at once.', todo: 'List vendors with remote access to county systems and check how they log in.', status: 'Threats confirmed by jail officials; the intrusion claims are Handala\'s.' },
      { d: 'Dec 4', cat: 'crime', ca: true, st: 'confirmed', src: ['oxnard'], t: 'Oxnard Union High School District shuts down systems', what: 'The district shut down parts of its network after unauthorized activity tied to its student information system, and is still finding out whether personal data was taken.', why: 'Student information systems hold data on thousands of minors.', todo: 'Check MFA and administrator access on your student information system and its vendor.', status: 'Confirmed by the district.' },
      { d: 'Dec 6', cat: 'crime', ca: true, st: 'confirmed', src: ['latimes'], t: 'LADWP takes its billing portal offline', what: 'The Los Angeles Department of Water and Power removed servers after "attempted malicious activity" on its customer portal and found no evidence of access to customer data.', why: 'Taking a portal down fast can be right even when customers lose online payments for days.', todo: 'Plan a temporary payment path before you need one.', status: 'Confirmed by LADWP.' },
      { d: 'Dec 8', cat: 'exploit', ca: false, st: 'confirmed', src: ['zdi', 'swpatch'], t: 'Microsoft fixes 1,329 flaws in one month', what: 'December\'s Patch Tuesday fixed 1,329 CVEs by the Zero Day Initiative\'s count; two were under active attack when released.', why: 'Volume like this cannot be triaged by hand or by CVSS score alone.', todo: 'Patch the exploited and internet-facing flaws within days; schedule the rest.', status: 'Counts differ slightly between trackers (1,323 to 1,541).' },
      { d: 'Dec 8', cat: 'exploit', ca: false, st: 'confirmed', src: ['bcnem', 'huntress'], t: 'NemesIIS: IIS flaw exploited within hours', what: 'Attackers exploited CVE-2026-142748 in IIS and ASP.NET hours after the December 8 fix. Huntress counted 3,722 compromised servers at about 3,354 organizations by December 15.', why: 'Attackers copy each server\'s ASP.NET machine keys, which let them back in after the patch.', todo: 'Patch, rotate machine keys and hunt for web shells on every IIS server.', status: 'Confirmed by CISA and several security firms.' },
      { d: 'Dec 9', cat: 'nation', ca: false, st: 'assessment', src: ['dragos'], t: 'Dragos names TURNTAG, the tenth known ICS malware', what: 'Dragos said a group it calls STRUVITE targeted more than 2,000 internet-exposed Rockwell controllers in July 2026 and overwrote values on more than 300 of them.', why: 'The tool used no exploit and no password: it wrote to controllers that anyone on the internet could reach.', todo: 'Take controllers off the internet and turn on CIP Security where it is supported.', status: 'Dragos assessment; Dragos does not attribute STRUVITE to a state.' },
      { d: 'Dec 11', cat: 'ai', ca: false, st: 'confirmed', src: ['mdgov'], t: 'Maryland declares a cyber state of emergency', what: 'Governor Wes Moore declared a state of emergency over "AI-driven" attacks after Maryland\'s unemployment portal went offline, and brought in the National Guard\'s cyber units.', why: 'States now use emergency powers for cyber incidents.', todo: 'Know who in your government can request an emergency proclamation for a cyber incident.', status: 'Confirmed by the Governor\'s office.' },
      { d: 'Dec 11', cat: 'policy', ca: true, st: 'confirmed', src: ['eo'], t: 'California Executive Order N-16-26', what: 'Governor Newsom ordered CDT to direct state entities, within 72 hours, to retire weak encryption, and ordered Cal OES to update its risk assessment for critical infrastructure.', why: 'The order led to the deadlines in CDT\'s Technology Letter 26-05.', todo: 'State entities: read Technology Letter 26-05 and its confidential addendum.', status: 'Signed executive order.' },
      { d: 'Dec 12', cat: 'policy', ca: false, st: 'confirmed', src: ['hr1520'], t: 'Stopgap law funds CISA to March 19, 2027', what: 'A continuing resolution signed December 12 keeps CISA funded and extends the Cybersecurity Information Sharing Act of 2015 to March 19, 2027.', why: 'Federal help, and legal cover for sharing threat data, could lapse again in March.', todo: 'Keep sharing channels that do not depend on federal funding.', status: 'Public Law 119-163.' },
      { d: 'Dec 14', cat: 'exploit', ca: true, st: 'confirmed', src: ['sdcourt'], t: 'San Diego Superior Court disrupted by NemesIIS', what: 'The court said the IIS flaw caused temporary disruptions to public-facing services, with no confirmed compromise of sensitive data.', why: 'NemesIIS has reached California public institutions.', todo: 'Check every IIS server you run, including those a vendor manages for you.', status: 'Confirmed by the court.' },
      { d: 'Dec 14', cat: 'nation', ca: false, st: 'confirmed', src: ['record'], t: 'EU sanctions Iranian unit over refrigeration sabotage', what: 'The EU sanctioned the IRGC cyber unit Shahid Kaveh, which France blamed for disrupting refrigeration at about 700 supermarkets, causing stock losses and at least 15 fires.', why: 'An Iranian unit has caused physical damage through exposed industrial controls.', todo: 'Find refrigeration, HVAC and building controllers reachable from the internet.', status: 'Attribution by France and the EU.' },
      { d: 'Dec 14', cat: 'policy', ca: true, st: 'confirmed', src: ['tl2605'], t: 'CDT Technology Letter 26-05 sets cryptography deadlines', what: 'State entities must inventory cryptography on priority systems by February 15, 2027, and move public certificates off P-256 chains and retire weak cryptography by March 8, 2027.', why: 'A missed deadline will show as a browser warning on a public state service.', todo: 'Find every public certificate your entity owns and who renews it.', status: 'Issued by CDT.' },
      { d: 'Dec 16', cat: 'exploit', ca: false, st: 'confirmed', src: ['ciscoadv', 'kev'], t: 'Cisco firewall VPN flaw exploited', what: 'Cisco disclosed CVE-2026-131524, a CVSS 10.0 flaw in its ASA and FTD firewalls\' VPN web server, exploited since at least November; the fix had shipped in September.', why: 'A firewall patched in September is protected, but one left unpatched may already hold an intruder.', todo: 'Confirm a fixed release on every ASA and FTD with remote-access VPN, and check exposed ones for compromise.', status: 'Confirmed by Cisco; CISA set December 19 as the federal deadline.' },
    ];
    const visible = (s) => EV.map((e, i) => ({ ...e, i })).filter((e) => (s.cat === 'all' || e.cat === s.cat) && (!s.ca || e.ca) && (!s.conf || e.st === 'confirmed'));
    const pick = (s) => { const v = visible(s); return v.find((e) => e.i === s.sel) || v[0] || null; };
    st({
      text: 'October to December 2026 on one timeline: filter by kind, by California or by confirmed fact, then click an event to see what happened, why it matters and what to do.',
      title: 'The quarter, October 20 to December 16, 2026',
      state: { cat: 'all', ca: false, conf: false, sel: 13 },
      controlsTop: true,
      controls: [
        { k: 'cat', type: 'choice', label: 'Show', options: CAT },
        { k: 'ca', type: 'toggle', label: 'Only events in California' },
        { k: 'conf', type: 'toggle', label: 'Only confirmed facts' },
      ],
      calc: (s) => { const e = pick(s); return { n: visible(s).length, srcs: e ? e.src.map((k) => '[^' + k + ']').join('') : '' }; },
      cap: (s) => (pick(s) ? '{n} events shown. Sources for the selected event: {srcs}' : 'No events match these filters.'),
      draw: (f, s) => {
        const v = visible(s), e = pick(s);
        const tl = v.length ? Timeline(v.map((x) => ({ t: x.d, s: x.t + (x.st === 'claim' ? ' (claim)' : x.st === 'assessment' ? ' (assessment)' : ''), cls: x.ca ? 'blu' : '', set: ['sel', x.i] })), { on: e ? v.indexOf(e) : null, width: 440 }) : T('No events', { cls: 'dim' });
        const doc = e ? Doc(e.d + ', 2026: ' + e.t, [{ s: e.what }, '', { s: 'Why it matters: ' + e.why }, '', { s: 'What to do: ' + e.todo, cls: 'blu' }, '', { s: 'Status: ' + e.status, dim: true }], { width: 440, icon: { exploit: 'bug', ai: 'robot', nation: 'flag', crime: 'money', policy: 'lock' }[e.cat], tag: e.st, tagCls: e.st === 'confirmed' ? 'ink' : 'acc' }) : gap(1, 1);
        return V([tl, doc], { gap: 14 });
      },
      note: 'Blue events happened in California or bind California entities. "Claim" marks an attacker\'s or unverified statement; "assessment" marks one company\'s research.',
    });
    q({
      q: 'Which of these is a claim rather than a confirmed fact?',
      choices: ['Bomb threats appeared on inmate tablets in jails in Texas, Oklahoma and Iowa', 'Handala stole inmate data by breaking into the tablet vendors', 'Maryland\'s governor declared a state of emergency on December 11'],
      a: 1,
      why: 'Jail officials confirmed the threats on the tablets; how they got there, and what data was taken, rests on Handala\'s own statements and the files it chose to share[^reuters].',
      hints: ['Jail officials confirmed the threats to Reuters.', '', 'The Governor\'s office announced the declaration.'],
    });

    // ------------------------------------------------------------ speed of exploitation
    ch('Flaws are exploited within hours');
    st({
      text: 'The time from a flaw\'s disclosure to its exploitation fell from about eight months in 2018 to about 23 days in 2025 and under one day in 2026, according to CDT[^cdtai].',
      title: 'Days from disclosure to exploitation',
      frames: [
        { cap: '2018: about eight months between disclosure and exploitation.', hl: [0] },
        { cap: '2025: about 23 days.', hl: [0] },
        { cap: '2026: under one day. A patch cycle measured in weeks now leaves systems exposed for most of their exposure window.', hl: [1, 2] },
      ],
      draw: (f) => Bars([{ label: '2018', v: 240, text: '~240 days', cls: f === 0 ? 'acc pop' : '' }, { label: '2025', v: 23, text: '~23 days', cls: f === 1 ? 'acc pop' : f > 1 ? '' : 'off' }, { label: '2026', v: 1, text: '< 1 day', cls: f === 2 ? 'acc pop' : 'off' }], { max: 240, width: 280 }),
      art: { title: 'CDT, "Defending at the Speed of AI" (June 2026)', lang: 'text', body: '"roughly eight months in 2018, about twenty-three days in 2025,\n and under one day in 2026"\n"A manual approval cycle measured in weeks is now itself a\n security risk."' },
    });

    st({
      text: 'Microsoft fixed 975 flaws in September, 1,415 in October and 1,329 in December 2026, against about 100 a month before June, yet only three of September\'s 975 were exploited in the wild[^talos][^zdi].',
      title: 'Microsoft flaws fixed per month, 2026',
      draw: () => Bars([{ label: 'Before June (average)', v: 100, text: '~100' }, { label: 'September', v: 975, text: '975' }, { label: 'October', v: 1415, text: '1,415', cls: 'acc' }, { label: 'December', v: 1329, text: '1,329' }], { width: 220 }),
      cap: 'Talos counts CVEs up 105% year over year but additions to CISA\'s [[kev]] catalog up only 37%[^talos].',
      art: { title: 'Share of September\'s flaws exploited (Python)', lang: 'py', body: 'fixed, exploited = 975, 3\nprint(f"{exploited / fixed:.1%} exploited")  # 0.3% exploited\nprint(fixed - exploited, "fixed flaws not exploited")  # 972' },
    });

    const VUL = [
      ['Firewall VPN overflow', 10.0, true, true], ['Print driver flaw', 9.8, false, false], ['Image library overflow', 9.6, false, false],
      ['Internal database flaw', 9.4, false, false], ['Hypervisor escape', 9.0, false, false], ['Office macro flaw', 8.8, false, false],
      ['Collaboration server flaw', 8.8, false, true], ['Browser sandbox escape', 8.3, false, false], ['Web server request flaw', 8.1, true, true],
      ['Domain controller privilege flaw', 7.8, true, false], ['VPN gateway memory leak', 7.5, true, true], ['File-transfer server injection', 7.2, true, true],
    ];
    const byCvss = [...VUL].sort((a, b) => b[1] - a[1]);
    const key = (v) => [-(v[2] && v[3] ? 1 : 0), -(v[2] ? 1 : 0), -(v[3] ? 1 : 0), -v[1]];
    const byRisk = [...VUL].sort((a, b) => { const ka = key(a), kb = key(b); for (let i = 0; i < 4; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i]; return 0; });
    const nFix = (order, c) => order.slice(0, c).filter((v) => v[2]).length;
    st({
      text: 'Ranking fixes by CVSS score fixes only {fc} of the 5 exploited flaws in Alder County\'s first {cap} fixes, while ranking by known exploitation and internet exposure fixes {fr}.',
      title: 'Two patch orders for the same 12 flaws (made-up example)',
      state: { cap: 4 },
      controls: [{ k: 'cap', type: 'range', min: 1, max: 12, step: 1, label: 'Fixes the team can ship this week' }],
      calc: (s) => ({ fc: nFix(byCvss, s.cap), fr: nFix(byRisk, s.cap) }),
      cap: 'Red: exploited and still open. Blue: fixed this week. **KEV** marks a known-exploited flaw; **net** marks one reachable from the internet.',
      draw: (f, s) => {
        const cell = (v, i) => ({ s: v[0] + ' ' + v[1].toFixed(1) + (v[2] ? ' KEV' : '') + (v[3] ? ' net' : ''), cls: i < s.cap ? 'blu' : v[2] ? 'acc' : '', b: v[2] });
        return Table([['#', 'Ranked by CVSS', 'Ranked by risk'], ...byCvss.map((v, i) => [String(i + 1), cell(v, i), cell(byRisk[i], i)])], { colW: [26, 207, 207], size: 11.5 });
      },
      art: {
        title: 'The same comparison in Python (made-up flaws)', lang: 'py',
        body: (s) => 'vulns = [  # (name, cvss, known_exploited, internet_facing)\n' + VUL.map((v) => `    ("${v[0]}", ${v[1].toFixed(1)}, ${v[2] ? 'True' : 'False'}, ${v[3] ? 'True' : 'False'}),`).join('\n') + '\n]\nby_cvss = sorted(vulns, key=lambda v: -v[1])\nby_risk = sorted(vulns, key=lambda v: (-(v[2] and v[3]), -v[2], -v[3], -v[1]))\n\ncapacity = ' + s.cap + '  # fixes the team can ship this week\nfor name, order in (("CVSS", by_cvss), ("Risk", by_risk)):\n    fixed = sum(v[2] for v in order[:capacity])\n    print(f"{name}: {fixed} of 5 exploited flaws fixed")\n# CVSS: ' + nFix(byCvss, s.cap) + ' of 5 exploited flaws fixed\n# Risk: ' + nFix(byRisk, s.cap) + ' of 5 exploited flaws fixed',
        hl: [17, 22, 23],
      },
    });

    st({
      text: 'CDT\'s guide sets target times by exposure: critical flaws on internet-facing systems in hours, critical internal ones in days and high-severity ones within a week[^cdtai].',
      title: 'Fix-time targets, and a real KEV entry',
      draw: () => Table([['Flaw', 'Target time (CDT guide)'], [{ s: 'Critical, internet-facing', b: true, cls: 'acc' }, { s: 'Hours', b: true, cls: 'acc' }], ['Critical, internal', 'Days'], ['High severity', 'Within a week']], { colW: [220, 200] }),
      cap: 'Federal agencies got three days for the Cisco firewall flaw below, plus a forensic check for prior compromise[^kev].',
      art: { title: 'CISA KEV catalog entry (JSON fields, December 16, 2026)', lang: 'json', body: '{\n  "cveID": "CVE-2026-131524",\n  "vendorProject": "Cisco",\n  "product": "Secure Firewall ASA and FTD Software",\n  "dateAdded": "2026-12-16",\n  "dueDate": "2026-12-19",\n  "knownRansomwareCampaignUse": "Unknown",\n  "cwes": ["CWE-122"]\n}', hl: [4, 5] },
    });

    st({
      text: 'Cisco\'s exploited firewall flaw shows why patching is not the end: the fix shipped in September, attacks were seen in November, and a device that sat unpatched needs a check for an intruder as well as the update[^ciscoadv][^thncisco].',
      title: 'CVE-2026-131524 in Cisco ASA and FTD firewalls',
      frames: [
        { cap: 'September 16: Cisco ships the fix inside a scheduled hardening release, without a separate CVE.' },
        { cap: 'November: Cisco learns of active exploitation while working a support case.' },
        { cap: 'December 16: Cisco publishes the CVE (CVSS 10.0, no login needed) and CISA adds it to KEV.' },
        { cap: 'December 19: deadline for federal agencies. A device patched in September is safe; one patched now may already hold an intruder.' },
      ],
      draw: (f) => Timeline([
        { t: 'Sept 16', s: 'Fix ships in a hardening release', sub: 'no CVE of its own yet' },
        { t: 'November', s: 'Exploitation observed', sub: 'attacker, victims and start date not disclosed', cls: 'acc' },
        { t: 'Dec 16', s: 'CVE published; added to KEV', sub: 'affects SSL VPN or IKEv2 remote-access VPN' },
        { t: 'Dec 19', s: 'Federal deadline, with forensic triage' },
      ], { upto: f, on: f, width: 420 }),
    });
    q({
      q: 'Your team can ship four fixes this week. Which of these goes first?',
      choices: ['A print driver flaw, CVSS 9.8, internal, not known to be exploited', 'A VPN gateway memory leak, CVSS 7.5, internet-facing, in CISA\'s KEV catalog', 'A hypervisor escape, CVSS 9.0, internal, not known to be exploited'],
      a: 1,
      why: 'Known exploitation plus internet exposure beats a higher CVSS score: the VPN flaw is the one attackers are using, on a system they can reach[^cdtai][^talos].',
      hints: ['A high CVSS score measures potential damage, not the chance of attack.', '', 'Internal and not exploited: schedule it after the exploited, exposed flaws.'],
    });

    // ------------------------------------------------------------ NemesIIS
    ch('NemesIIS: patch, then rotate the keys');
    const NEM = [
      { t: 'Dec 8', s: 'Microsoft fixes CVE-2026-142748', sub: 'any IIS server with classic ASP.NET is exposed by default' },
      { t: 'Dec 8-9', s: 'Exploitation starts within hours', sub: 'attackers read ASP.NET machine keys from compromised servers', cls: 'acc' },
      { t: 'Dec 10', s: 'Huntress: 3,247 compromised servers', sub: 'at about 2,945 organizations' },
      { t: 'Dec 12', s: 'Ransomware on unpatched Windows Server 2012 R2', sub: 'a version past its final paid support' },
      { t: 'Dec 14', s: 'San Diego Superior Court services disrupted', cls: 'blu' },
      { t: 'Dec 15', s: 'Huntress: 3,722 compromised servers', sub: 'at about 3,354 organizations' },
    ];
    st({
      text: '[[nemesiis]] (CVE-2026-142748) let one crafted web request run code on Microsoft [[iis]] servers with classic ASP.NET, and attackers compromised thousands of servers within a week of the December 8 fix[^bcnem][^huntress][^sdcourt].',
      title: 'NemesIIS, December 8 to 15, 2026',
      frames: NEM.map((e) => ({ cap: e.t + ': ' + e.s + '.' })),
      draw: (f) => Timeline(NEM, { upto: f, on: f, width: 440 }),
      note: 'Censys counted about 1.49 million internet-facing IIS hosts running classic ASP.NET[^darkread].',
    });

    st({
      text: 'Attackers used [[nemesiis]] to plant [[webshell|web shells]] and to copy each server\'s [[machinekey|machine keys]], which stay valid after the patch unless someone changes them[^bcnem][^darkread].',
      title: 'How NemesIIS turns into persistence (simplified)',
      frames: [
        { cap: 'One GET request combines a very long URL path, Unicode characters and an ASP.NET cookieless session token.' },
        { cap: 'Three logic flaws in ASP.NET\'s on-the-fly compilation let that request run the attacker\'s code in the web server process.' },
        { cap: 'The attacker writes a web shell and reads the machine keys from the server\'s configuration.' },
        { cap: 'The administrator installs the December 8 patch; the web shell can be found and deleted.' },
        { cap: 'Later the attacker sends a ViewState signed with the stolen key; the patched server accepts it and runs the attacker\'s object.' },
      ],
      draw: (f) => Seq([['Attacker', null, 'attacker'], ['IIS server', null, 'server'], ['web.config', null, 'key']], [
        { a: 0, b: 1, label: 'crafted GET' },
        { a: 1, b: 1, self: 'code runs in w3wp.exe' },
        { a: 1, b: 2, label: 'read machineKey' },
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
        { k: 'rotated', type: 'toggle', label: 'Machine keys rotated after the patch' },
      ],
      calc: (s) => ({ res: s.rotated ? 'rejected: the signature no longer matches' : 'accepted: the attacker\'s object runs' }),
      cap: (s) => 'Forged ViewState is **{res}**.' + (s.patched && !s.rotated ? ' The patch closed the door the attacker used first, not this one.' : ''),
      draw: (f, s) => V([
        H([Node('attacker', 'Attacker', { sub: 'stolen key 6a1f0c9e...', cls: 'acc' }), Arrow({ len: 70, label: 'forged ViewState', cls: 'acc' }), Node('server', 'IIS server', { sub: (s.patched ? 'patched' : 'unpatched') + ', key ' + (s.rotated ? 'd4c27b15...' : '6a1f0c9e...'), cls: s.rotated ? 'blu' : 'acc' })], { gap: 10 }),
        Pill(s.rotated ? 'REJECTED' : 'ACCEPTED: code runs', { cls: s.rotated ? 'blu' : 'acc', size: 13 }),
      ], { gap: 14 }),
      art: {
        title: 'Why the stolen key still works (Python; simplified: real ASP.NET also mixes in the page path and may encrypt)', lang: 'py',
        body: (s) => 'import base64, hashlib, hmac\n\ndef sign(state: bytes, key: bytes) -> str:\n    mac = hmac.new(key, state, hashlib.sha256).digest()\n    return base64.b64encode(state + mac).decode()\n\ndef server_accepts(viewstate: str, key: bytes) -> bool:\n    raw = base64.b64decode(viewstate)\n    state, mac = raw[:-32], raw[-32:]\n    good = hmac.new(key, state, hashlib.sha256).digest()\n    return hmac.compare_digest(mac, good)\n\nserver_key = bytes.fromhex("' + (s.rotated ? 'd4c27b15' : '6a1f0c9e') + '" * 8)   # validationKey' + (s.rotated ? ' (rotated)' : ' (example)') + '\nstolen_key = bytes.fromhex("6a1f0c9e" * 8)   # read from web.config on Dec 9\n\nforged = sign(b"<object that runs: cmd /c whoami>", stolen_key)\nprint(server_accepts(forged, server_key))  # ' + (s.rotated ? 'False' : 'True'),
        hl: (s) => [13, 18],
      },
    });

    const IISLOG = [
      '2026-12-09 03:14:07 10.20.5.10 GET /owa/auth/logon.aspx - 443 198.51.100.23 Mozilla/5.0 200',
      '2026-12-09 03:14:09 10.20.5.10 GET /owa/(S(a1b2c3))/...[312-character path]... - 443 203.0.113.45 python-httpx/0.27 500',
      '2026-12-09 03:14:31 10.20.5.10 POST /owa/auth/zq.aspx - 443 203.0.113.45 python-httpx/0.27 200',
      '2026-12-09 03:16:02 10.20.5.10 POST /owa/auth/zq.aspx - 443 203.0.113.45 python-httpx/0.27 200',
      '2026-12-09 07:42:18 10.20.5.10 GET /owa/ - 443 192.0.2.80 Mozilla/5.0 200',
      '2026-12-20 22:05:44 10.20.5.10 POST /owa/auth/logon.aspx __VIEWSTATE=[1,904 bytes] 443 203.0.113.45 python-httpx/0.27 500',
    ];
    st({
      text: 'In [[iis]] logs, NemesIIS attempts show up as unusually long URL paths with a cookieless session token, followed by requests to a new .aspx file from the same address[^bcnem][^huntress].',
      title: 'Search an IIS log (made-up lines)',
      state: { q: '203.0.113.45' },
      controls: [{ k: 'q', type: 'text', label: 'Search', placeholder: 'zq.aspx' }],
      calc: (s) => ({ hits: IISLOG.filter((l) => l.includes(s.q)).length }),
      cap: '{hits} of 6 lines match. Try `(S(`, `zq.aspx` or `VIEWSTATE`.',
      view: (f, s) => `<pre class="mono" style="margin:0;font-size:12px;line-height:1.5;white-space:pre-wrap;word-break:break-all">${IISLOG.filter((l) => l.includes(s.q)).map(esc).join('\n') || 'no match'}</pre>`,
      art: { title: 'Hunting queries (KQL, Microsoft Sentinel and Defender)', lang: 'kql', body: '// 1. Long or cookieless paths since the patch\nW3CIISLog\n| where TimeGenerated > datetime(2026-12-08)\n| where strlen(csUriStem) > 259 or csUriStem contains "(S("\n| summarize hits = count() by cIP, sComputerName\n// 2. The web server process starting shells or compilers\nDeviceProcessEvents\n| where InitiatingProcessFileName =~ "w3wp.exe"\n| where FileName in~ ("cmd.exe", "powershell.exe", "csc.exe", "vbc.exe")\n| project Timestamp, DeviceName, FileName, ProcessCommandLine' },
    });

    st({
      text: 'Cleaning up after [[nemesiis]] takes four steps, and the step most often skipped is rotating the [[machinekey|machine keys]] on every server that shares them[^huntress][^bcnem].',
      title: 'NemesIIS remediation checklist',
      draw: () => Doc('After NemesIIS: for every IIS server with classic ASP.NET', [
        { s: '1. Install the December 8 update (and the December 10 fix if you use Forms authentication).', b: true },
        '2. Treat any server left unpatched on December 8-9 as possibly compromised (Cynet, via BleepingComputer).',
        '3. Hunt for web shells and for w3wp.exe starting cmd, PowerShell or the C# and VB compilers.',
        { s: '4. Rotate the ASP.NET machine keys, on every server in a farm that shares them, after cleanup.', cls: 'acc', b: true },
        '5. Move off Windows Server 2012 R2: ransomware hit those hosts from December 12.',
      ], { width: 440, icon: 'server' }),
      cap: 'Huntress lists key rotation as part of remediation; Microsoft had already warned in February 2025 of attacks that used more than 3,000 machine keys published online[^huntress][^msmk].',
    });
    q({
      q: 'An IIS server was patched on December 10 and a scan found no web shell. Why rotate its machine keys anyway?',
      choices: ['The patch resets the keys, so rotation only confirms it', 'If attackers copied the keys before the patch, they can still forge ViewState the server accepts', 'New keys make the server faster after the update'],
      a: 1,
      why: 'The patch closes the entry point but does not change the keys; a server unpatched for two days may have had them copied[^huntress][^darkread].',
      hints: ['The update does not touch web.config keys.', '', 'Keys have nothing to do with speed.'],
    });

    // ------------------------------------------------------------ AI-driven attacks
    ch('AI agents run intrusions at machine speed');
    st({
      text: '[[artex]] chains reconnaissance, exploitation, privilege escalation and data theft with AI agents, and the FBI says some intrusions went from first targeting to privileged access in under three hours[^bcartex][^ipartex].',
      title: 'What an ARTEX operator automates',
      frames: [
        { cap: 'The operator gives goals and targets; ARTEX turns them into tasks for AI agents that call commercial LLMs.', hl: [] },
        { cap: 'Agents map partner portals, employee apps, legacy services and third-party integrations.', hl: [] },
        { cap: 'Agents try known flaws and misconfigurations, rewriting failed requests within seconds.', hl: [0, 1, 2] },
        { cap: 'With new credentials the agents create accounts and add privileges, sometimes within seconds of each other.', hl: [3, 4, 5] },
        { cap: 'Data leaves. In some FBI cases the whole path to privileged access took under three hours.', hl: [] },
      ],
      draw: (f) => Stages(['Goals in', 'Map the target', 'Exploit', 'Escalate', 'Steal data'], { on: f, done: true, bw: 112, perRow: 3 }),
      art: { title: 'Hunt for ARTEX traits the FBI lists (KQL)', lang: 'kql', body: '// "artex" in the user agent of web requests\nW3CIISLog\n| where csUserAgent has "artex"\n// bursts: hundreds of requests a minute from one address\nW3CIISLog\n| summarize n = count() by cIP, bin(TimeGenerated, 1m)\n| where n > 300' },
    });

    st({
      text: 'An attacker who reaches privileged access in {atk} hours beats any defender whose detection and containment take longer, which is why the FBI advises containment actions that run automatically[^ipartex][^cisaaof].',
      title: 'A race against the clock (made-up times, except the FBI\'s 3 hours)',
      state: { who: 'agent', resp: 8, auto: false },
      controls: [
        { k: 'who', type: 'choice', label: 'Attacker', options: [['agent', 'AI framework (about 3 h)'], ['human', 'Human team (48 h, example)']] },
        { k: 'resp', type: 'range', min: 1, max: 72, step: 1, label: 'Hours from first alert to containment', fmt: (v) => v + ' h' },
        { k: 'auto', type: 'toggle', label: 'Automatic containment of flagged accounts' },
      ],
      calc: (s) => { const atk = s.who === 'agent' ? 3 : 48, t = s.auto ? 0.25 : s.resp; return { atk, t, win: t < atk ? 'contained before privileged access' : 'attacker reaches privileged access first' }; },
      cap: 'Containment after {t} h: **{win}**.',
      draw: (f, s) => { const atk = s.who === 'agent' ? 3 : 48, t = s.auto ? 0.25 : s.resp; return Scale({ min: 0, max: 72, width: 440, bands: [{ from: 0, to: atk, label: 'attacker working', cls: 'acc' }, { from: atk, to: 72, label: 'privileged access', cls: 'ink' }], marks: [{ v: t, label: 'contained at ' + t + ' h', cls: t < atk ? 'blu' : 'acc' }], ticks: [0, 3, 12, 24, 48, 72], fmt: (v) => v + ' h' }); },
    });

    st({
      text: 'Attacks that began December 4 took unemployment or payment portals offline in at least 17 states; California was not among the states named, and many affected states have not confirmed that AI was used[^ssui][^apui][^cbsui].',
      title: 'Unemployment system attacks, December 4 to 15, 2026',
      draw: () => V([
        Doc('States named by StateScoop, December 15', ['Connecticut, Kansas, Maine, Maryland, Michigan, Mississippi, Missouri, New Jersey, Ohio, Pennsylvania, South Carolina, South Dakota, Texas, Utah, Virginia, Wisconsin, Wyoming', { s: 'California: not named.', b: true, cls: 'blu' }], { width: 440, icon: 'gov', tag: '17 states', tagCls: 'acc' }),
        Table([['Confirmed', 'Not confirmed'], ['Portals offline; spikes in claims in dead people\'s names; changed bank and email details', 'Who is behind it; whether AI drove the attacks'], ['New Jersey: 112 people\'s data taken, no bank data', 'Whether the states share one vendor flaw'], ['Social Security cut its links to state systems', '']], { colW: [230, 210], size: 12 }),
      ], { gap: 12 }),
      cap: 'Sources: StateScoop and AP on the wave[^ssui][^apui], New Jersey\'s labor department[^njdol] and StateScoop on Social Security[^ssssa].',
    });

    st({
      text: 'The fraud pattern in the unemployment attacks, a changed bank account and email shortly before a payment, can be caught with one query on the claims database[^cbsui].',
      title: 'Flag payments right after account changes (example schema)',
      draw: () => Stages(['Email changed', 'Bank account changed', 'Payment due', 'Hold and verify'], { on: 3, bw: 100, perRow: 2 }),
      art: { title: 'SQL (PostgreSQL; made-up table names)', lang: 'sql', body: '-- payments within 48 hours of both a bank and an email change\nSELECT p.claim_id, p.claimant_id, p.due_at\nFROM payments p\nJOIN profile_changes b\n  ON b.claimant_id = p.claimant_id AND b.field = \'bank_account\'\nJOIN profile_changes e\n  ON e.claimant_id = p.claimant_id AND e.field = \'email\'\nWHERE p.status = \'scheduled\'\n  AND b.changed_at > p.due_at - INTERVAL \'48 hours\'\n  AND e.changed_at > p.due_at - INTERVAL \'48 hours\';' },
    });
    q({
      q: 'CISA says AI-driven frameworks "do not change the TTPs" attackers use. What follows for a county defender?',
      choices: ['Buy AI-specific security tools before anything else', 'The same controls still work, but detection and containment must be much faster and partly automatic', 'Blocking LLM providers\' websites at the firewall stops these attacks'],
      a: 1,
      why: 'The frameworks speed up known techniques, so exposure reduction, risk-based patching, MFA and logging still apply; what changes is the time defenders have[^cisaaof].',
      hints: ['CISA\'s list is the usual one: reduce exposure, patch, MFA, segment, log.', '', 'The attacker\'s agents call the LLMs from the attacker\'s own infrastructure.'],
    });

    // ------------------------------------------------------------ cryptography
    ch('Cryptography: deadlines for California\'s public websites');
    st({
      text: 'On December 2, US agencies said AI companies had found weaknesses in some cryptography in use, without naming them, and said the findings "do not present an immediate and widespread threat"[^cisajoint][^recordcrypto].',
      title: 'What the December 2 statements said, and did not say',
      draw: () => Table([['Said', 'Not said'], ['AI firms disclosed "discoveries that impact the security of some cryptography currently in use"', 'Which algorithms, or what the discoveries were'], ['NSA: national security systems must "immediately accelerate" the move to post-quantum cryptography', 'That any algorithm is broken'], ['NIST remains confident in its post-quantum standards and will speed up retirement of older ones', 'A date for the new retirement schedule']], { colW: [240, 200], size: 12 }),
      cap: 'Sources: the joint statement[^cisajoint], NSA[^nsa] and NIST[^nist].',
    });

    const CRY = [
      { t: 'Dec 2', s: 'US joint statement; NSA advisory', d: 0 },
      { t: 'Dec 3', s: 'Chrome announces P-256 CA distrust', d: 1 },
      { t: 'Dec 11', s: 'Executive Order N-16-26', d: 9 },
      { t: 'Dec 14', s: 'CDT Technology Letter 26-05', d: 12 },
      { t: 'Jan 15', s: 'Browsers and operating systems begin phasing out P-256 CA trust', d: 44 },
      { t: 'Feb 15', s: 'State entities: inventory cryptography on priority systems', d: 75 },
      { t: 'Mar 8', s: 'State entities: certificates off P-256 chains, hybrid key exchange at the edge, weak cryptography retired', d: 96 },
      { t: 'Mar 15', s: 'Chrome stops trusting P-256 CA keys', d: 103 },
      { t: 'Dec 31', s: 'State entities: post-quantum requirements in procurement and roadmaps', d: 394 },
    ];
    st({
      text: 'CDT\'s Technology Letter 26-05 gives state entities until February 15, 2027 to inventory their cryptography and until March 8, 2027 to move public certificates off [[p256]] chains and add [[hybridkx]] at the network edge[^tl2605][^eo].',
      title: 'Cryptography deadlines, December 2026 to December 2027',
      state: { now: 3 },
      controls: [{ k: 'now', type: 'range', min: 0, max: 8, step: 1, label: 'Move to milestone' }],
      calc: (s) => ({ left: Math.max(0, CRY[6].d - CRY[s.now].d) }),
      cap: (s) => (CRY[s.now].d < CRY[6].d ? 'From ' + CRY[s.now].t + ', **{left} days** remain to the March 8 state deadline.' : 'The March 8 state deadline has passed.'),
      draw: (f, s) => Timeline(CRY.map((e, i) => ({ ...e, cls: i <= s.now ? '' : i === 6 ? 'acc' : 'blu' })), { on: s.now, width: 440 }),
      note: 'Dates from January on are in 2027. Technology Letter 26-05 applies to state entities; Chrome\'s change affects every public website.',
    });

    st({
      text: 'Chrome checks the keys of the [[certauth|certificate authorities]] in a site\'s chain, not the site\'s own key, so a site with a P-384 key still breaks if an intermediate CA signs with [[p256]][^chrome].',
      title: 'Which key matters (example chain)',
      state: { inter: true, after: true },
      controls: [
        { k: 'inter', type: 'toggle', label: 'Intermediate CA key is P-256' },
        { k: 'after', type: 'toggle', label: 'Date is after March 15, 2027' },
      ],
      calc: (s) => ({ res: s.inter && s.after ? 'Chrome shows a full-page warning' : 'Chrome loads the site normally' }),
      cap: '**{res}.** Chrome\'s change covers chains to roots in the Chrome Root Store, not private PKIs.',
      draw: (f, s) => V([
        Box(['Root CA', 'key: P-384'], { w: 220 }),
        Arrow({ dir: 'down', label: 'signs' }),
        Box(['Intermediate CA', 'key: ' + (s.inter ? 'P-256' : 'P-384')], { w: 220, cls: s.inter ? 'acc' : 'blu' }),
        Arrow({ dir: 'down', label: 'signs' }),
        Box(['www.example.org', 'key: P-384'], { w: 220 }),
        Pill(s.inter && s.after ? 'warning page' : 'trusted', { cls: s.inter && s.after ? 'acc' : 'blu', size: 13 }),
      ], { gap: 4 }),
      art: { title: 'Check a site\'s chain (sh, OpenSSL 3)', lang: 'sh', body: 'openssl s_client -connect www.example.org:443 -showcerts </dev/null 2>/dev/null \\\n  | awk \'/BEGIN CERT/{n++; p=1} p{print > ("cert" n ".pem")} /END CERT/{p=0}\'\nfor f in cert*.pem; do\n  openssl x509 -in "$f" -noout -subject -text | grep -E "^subject=|NIST CURVE"\ndone\n# subject=CN = www.example.org      <- the site (leaf)\n#                 NIST CURVE: P-384\n# subject=CN = Example P-256 CA     <- the CA that signed it\n#                 NIST CURVE: P-256  <- distrusted from Mar 15, 2027', hl: (s) => (s.inter ? [7, 8] : [5, 6]) },
    });
    q({
      q: 'A state agency\'s website has a P-384 key, issued by an intermediate CA whose key is P-256. What happens in Chrome after March 15, 2027?',
      choices: ['Nothing, because the site\'s own key is P-384', 'Chrome shows a full-page warning until the site gets a certificate from a CA without a P-256 key', 'Chrome blocks only sites whose own key is P-256'],
      a: 1,
      why: 'Chrome\'s change targets CA keys in the chain; the fix is a certificate issued by a CA that does not use a P-256 key[^chrome][^tl2605].',
      hints: ['Chrome looks at the CA keys, not only the leaf.', '', 'The leaf key is not the target of this change, although Google encourages moving it too.'],
    });

    // ------------------------------------------------------------ nation-states
    ch('Iran and China', { detail: true });
    const IR = [
      ['Cal Water (June)', 'Handala: it could have disrupted the water supply', 'Mandiant: access limited to accounts on two third-party platforms; no activity in Cal Water\'s IT or OT networks', 'swcalwater'],
      ['LA Metro (March)', 'Ababil of Minab: wiped hundreds of terabytes', 'LA Metro confirmed a breach of internal systems; rail and bus kept running; Gambit Security links the persona to Iran\'s intelligence ministry', 'swmetro'],
      ['US jails (Nov-Dec)', 'Handala: bomb threats to prisons across the US, inmate data stolen', 'Officials at three jails in Texas, Oklahoma and Iowa confirmed the threats on tablets', 'reuters'],
      ['French supermarkets (Nov)', 'none', 'France and the EU blame IRGC unit Shahid Kaveh: about 700 stores, at least 15 fires', 'record'],
      ['US water controllers (July)', 'personas claimed attacks on water utilities', 'Dragos verified logs: over 2,000 controllers targeted; no state attribution by Dragos', 'dragos'],
    ];
    st({
      text: 'Iran-linked personas such as [[handala]] often claim more than investigators confirm, while government attributions describe real physical damage, so a briefing must say which statement is whose[^swcalwater][^swmetro][^reuters][^record][^dragos].',
      title: 'Claimed versus found: click to reveal the evidence',
      state: { ev: false },
      controls: [{ k: 'ev', type: 'toggle', label: 'Show what investigators found' }],
      draw: (f, s) => Table([['Target', 'Claimed', s.ev ? 'Found' : 'Found (hidden)'], ...IR.map((r) => [{ s: r[0], b: true }, r[1], { s: s.ev ? r[2] : '?', cls: s.ev ? 'blu' : '' }])], { colW: [110, 150, 180], size: 11.5 }),
      cap: (s) => (s.ev ? 'Investigators found less than claimed in the California cases and more than claimed in France.' : 'Guess first: in which cases did investigators find less than the claim?'),
    });

    const TAGS = [['Tank1_HiLevel_AlarmDelay', '5 s', '3600 s'], ['Tank1_HiLevel_AlarmEnable', '1', '0'], ['Pump2_Run', '0', '1'], ['Outlet_Pressure_HiLimit', '80 psi', '999 psi']];
    st({
      text: '[[turntag]] used no exploit: it connected to controllers reachable from the internet over [[enip]] and overwrote [[tag|tags]], the named values the control program reads as it runs[^dragos].',
      title: 'What a TURNTAG run does to one controller (made-up tag names)',
      frames: [
        { cap: 'The operator lists target controllers, tags and new values, picked by guessing from tag names.', hl: [0] },
        { cap: 'The script connects on TCP port 44818 and records each tag\'s current value; no password is needed.', hl: [1] },
        { cap: 'It writes the new values: alarms delayed or off, a pump on, a pressure limit out of range.', hl: [2] },
        { cap: 'A second script reads the tags back to confirm. Dragos found that about 97% of targeted controllers had at least one value changed.', hl: [3] },
      ],
      draw: (f) => Table([['Tag', 'Before', 'After'], ...TAGS.map((t) => [{ s: t[0], mono: true }, t[1], { s: f >= 2 ? t[2] : f === 1 ? '(read)' : '', cls: f >= 2 ? 'acc' : '' }])], { colW: [230, 90, 100], size: 11.5 }),
      art: { title: 'Firewall log: the plant\'s controller reachable from the internet (example)', lang: 'log', body: '2026-07-29T02:11:03Z fw01 allow tcp 198.51.100.77:51122 -> 203.0.113.20:44818 nat 10.60.1.20\n2026-07-29T02:11:04Z fw01 session 198.51.100.77 -> 10.60.1.20 enip ListTags\n2026-07-29T02:11:06Z fw01 session 198.51.100.77 -> 10.60.1.20 enip WriteTag x4\n2026-07-29T02:11:09Z fw01 session 198.51.100.77 -> 10.60.1.20 enip ReadTag x4' },
      note: 'In Dragos\'s tests TURNTAG failed against CompactLogix controllers with CIP Security turned on.',
    });

    st({
      text: 'Lumen\'s Black Lotus Labs found that [[volt]] reaches its targets through chains of hijacked home routers and devices that it builds, uses for about four hours and tears down, and that it targeted Hawaii, California and Texas most[^cyberscoop][^nextgov].',
      title: 'Silent Train: a relay chain that keeps changing',
      frames: [
        { cap: 'Volt Typhoon builds a chain of compromised devices: a home router, an internet-connected device, a hijacked enterprise appliance.' },
        { cap: 'Through the chain it reaches a management platform at the target; sessions average about four hours.' },
        { cap: 'It cleans up and tears the chain down; the target sees traffic only from the last device.' },
        { cap: 'It can rebuild a new chain from different devices in under two minutes.' },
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
      note: 'Lumen named confirmed zero-day campaigns against Versa Director, N-able N-central, Cisco Catalyst SD-WAN and VeloCloud Orchestrator[^cyberscoop].',
    });
    q({ q: 'A news site reports that Handala "could have shut off water to a California city but chose not to". Write the one-sentence version for a briefing.', a: 'Handala, an Iran-linked persona, claims it could have disrupted a California water utility; the utility\'s investigator found access only to accounts on third-party platforms and no activity in its operational systems.', why: 'Name whose statement each part is, and put the confirmed finding next to the claim[^swcalwater].' });

    // ------------------------------------------------------------ ransomware and local government
    ch('Ransomware and California local government', { detail: false });
    st({
      text: 'Ransomware leak sites listed a record 2,830 victims in the third quarter of 2026, while fewer victims paid: GuidePoint saw the payment rate fall from 50% to just under 21% in a year[^checkpoint][^guidepoint].',
      title: 'Victims posted on ransomware leak sites, Q3 2026',
      draw: () => V([Bars([{ label: 'July', v: 964, text: '964' }, { label: 'August', v: 1042, text: '1,042', cls: 'acc' }, { label: 'September', v: 824, text: '824' }], { width: 240 }), H([Stat('117', 'groups posted victims (Check Point)', { size: 28 }), Stat('$400,000', 'median payment (Coveware)', { size: 28 })], { gap: 24 })], { gap: 16 }),
      cap: 'Coveware reports the median payment up 167% from the second quarter and the average down 45%[^coveware].',
    });

    st({
      text: 'Four California public bodies reported incidents in the last quarter of 2026, and in each case the confirmed facts are narrower than the headlines[^nbc7][^oxnard][^latimes][^sdcourt].',
      title: 'California local incidents, fall 2026',
      draw: () => Table([['Victim', 'Confirmed by the victim', 'Claimed by others'], [{ s: 'City of El Cajon', b: true }, 'Network security incident (Sept 27); city fully operational', 'Rhysida: about 8 TB, including 911 recordings and police rosters'], [{ s: 'Oxnard Union High School District', b: true }, 'Activity tied to its student information system; systems restored', 'People claiming the attack contacted students and staff'], [{ s: 'LADWP', b: true }, 'Attempted malicious activity on its customer portal (Dec 6); no evidence of data access', ''], [{ s: 'San Diego Superior Court', b: true }, 'Public services disrupted by NemesIIS; no confirmed data compromise', '']], { colW: [120, 170, 150], size: 11.5 }),
    });
    q({
      q: 'A reporter asks whether 911 recordings from El Cajon were stolen. What can you say on the record?',
      choices: ['Yes, the city confirmed the theft of 911 recordings', 'The city confirmed a network security incident; the claim about 911 recordings comes from the Rhysida group, and the city has not confirmed what was taken', 'No data was taken, because the city is fully operational'],
      a: 1,
      why: 'The leak-site listing is Rhysida\'s claim; the city confirmed only an incident and an investigation[^nbc7].',
      hints: ['The city has not said what was taken.', '', 'Being operational says nothing about whether data was copied.'],
    });

    // ------------------------------------------------------------ this week
    ch('What to do this week');
    const DO = [
      ['keys', 'Machine keys rotated on every patched IIS server', 'NemesIIS persistence'],
      ['asa', 'Cisco ASA and FTD on a fixed release, exposed ones checked', 'CVE-2026-131524'],
      ['mgmt', 'Management interfaces and VPN admin pages off the internet', 'Volt Typhoon, ARTEX'],
      ['plc', 'No controllers reachable from the internet', 'TURNTAG, Iranian units'],
      ['pay', 'Holds on payments after bank and email changes', 'Benefit portal fraud'],
      ['cert', 'Public certificate chains checked for P-256 CAs', 'Chrome, Technology Letter 26-05'],
    ];
    st({
      text: 'Six actions cover most of this quarter\'s threats to a California public body; switch on the ones you have done to see which threats remain open.',
      title: 'This week\'s checklist',
      state: { keys: false, asa: false, mgmt: false, plc: false, pay: false, cert: false },
      controlsTop: true,
      controls: DO.map(([k, l]) => ({ k, type: 'toggle', label: l })),
      calc: (s) => { const open = DO.filter(([k]) => !s[k]); return { done: 6 - open.length, open: open.length ? open.map((d) => d[2]).join('; ') : 'none' }; },
      cap: '**{done} of 6** done. Still open: {open}.',
      draw: (f, s) => Table([['Action', 'Threat it answers'], ...DO.map(([k, l, t]) => [{ s: l, tog: k, cls: s[k] ? 'blu' : 'acc' }, { s: t, tog: k }])], { colW: [270, 170], size: 12 }),
    });
    q({ q: 'Write the three-line "this week" brief for a county IT director.', a: 'Patch and rotate: install the December IIS updates and rotate ASP.NET machine keys on every IIS server, and confirm Cisco ASA and FTD firewalls are on fixed releases. Reduce exposure: take management interfaces and any controllers off the internet, and add holds on payments that follow bank or email changes. Plan: list every public certificate and check its chain for P-256 certificate authorities before March 2027.', why: 'Each line ties to a confirmed event this quarter: NemesIIS, the Cisco flaw, Volt Typhoon and ARTEX, TURNTAG, the unemployment attacks and Chrome\'s P-256 change[^huntress][^ciscoadv][^cisaaof][^dragos][^chrome].' });
  },
});
