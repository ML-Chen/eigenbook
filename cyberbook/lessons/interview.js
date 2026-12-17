// Interview practice: questions for four public-sector cyber roles (security analyst, incident responder,
// threat intelligence analyst, OT security), plus writing questions and questions about the job itself.
// Every scenario, address, account name and number in the practice material is made up unless a source is cited.

// ---- chapter 1: the duty statement and the four roles
const DUTY = [
  ['pd', 'Protection and defense', 30, 'Utilizes cyber defense tools for monitoring and analysis to identify and document malicious activities.', '"An alert shows 38 [[rc4|RC4]] service-ticket requests from one workstation. What does it tell you?" (chapter 2)'],
  ['ia', 'Investigation and analysis', 30, 'Performs highly specialized review and evaluation of incoming cybersecurity information to determine its usefulness for intelligence purposes', '"How confident are you in that assessment, and why?" (chapter 4)'],
  ['ir', 'Incident response and recovery', 15, 'Conducts forensic analysis of compromised systems, networks, and digital evidence to identify the scope, impact, and root cause of the incident.', '"A county calls at 2 a.m. with encrypted files. What do you do in the first hour?" (chapter 3)'],
  ['oc', 'Outreach and consultation', 15, 'Clearly communicates complex technical information in a variety of formats and forums to stakeholders and executives.', '"Rewrite this paragraph for the county administrator." (chapter 6)'],
  ['dev', 'Professional development', 5, 'Maintains expertise in the latest trends, tools, and methodologies in cybersecurity, threat intelligence, and incident response.', '"What have you learned in the last month, and from where?"'],
  ['oth', 'Other duties (marginal)', 5, 'Performs other job-related duties as required to fulfill Cal OES\'s mission, goals and objectives.', '"Have you given a talk about security?" (the marginal duties include public speaking)'],
];
const ROLES = [
  ['dc', 'Security analyst', 'PD-WRL-001', 'Defensive Cybersecurity', 'Responsible for analyzing data collected from various cybersecurity defense tools to mitigate risks.', 'T1112: Validate network alerts', 'nicedc', 2],
  ['ir', 'Incident responder', 'PD-WRL-003', 'Incident Response', 'Responsible for investigating, analyzing, and responding to network cybersecurity incidents.', 'T1252: Determine the scope, urgency, and impact of cyber defense incidents', 'niceir', 3],
  ['ta', 'Threat intelligence analyst', 'PD-WRL-006', 'Threat Analysis', 'Responsible for collecting, processing, analyzing, and disseminating cybersecurity threat assessments.', 'T1054: Scope analysis reports to various audiences that accounts for data sharing classification restrictions', 'niceta', 4],
  ['ot', 'OT security', 'DD-WRL-009', 'Operational Technology (OT) Cybersecurity Engineering', 'Responsible for working within the engineering department to design and create systems, processes, and procedures that maintain the safety, reliability, controllability and security of industrial systems in the face of intentional and incidental cyber events.', 'T1124: Restore essential system capabilities and business functions after catastrophic failure events', 'niceot', 5],
];
const ANSWER = [
  ['Question', 'What does event 4769 with RC4 tell you?'],
  ['Bottom line', 'Someone asked a domain controller for a Kerberos service ticket encrypted with RC4; one such ticket is often an old application, and a burst from one workstation suggests Kerberoasting.'],
  ['Evidence', 'Encryption type 0x17 is RC4-HMAC, and ATT&CK\'s Kerberoasting analytic looks for 4769 events with RC4 and unusual numbers of ticket requests.'],
  ['Next step', 'I would check which account and host made the requests, how many service accounts they covered, and whether those accounts have long passwords and AES enabled.'],
];

// ---- chapter 2: security analyst
const RC4 = 3478.0e6, AES = 2562.9e3;  // hashcat 6.2.6 guesses a second on one RTX 4090: modes 13100 (RC4 TGS) and 19700 (AES256 TGS)
const CHARSETS = { lower: [26, 'lowercase letters'], alnum: [62, 'letters and digits'], all: [95, 'all printable characters'] };
const pyFmt1 = (x) => x.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const human = (s) => {
  if (s >= 1e6 * 31557600) return 'over a million years';
  for (const [u, z] of [['years', 31557600], ['days', 86400], ['hours', 3600], ['minutes', 60]]) if (s >= z) return `${pyFmt1(s / z)} ${u}`;
  return `${pyFmt1(s)} seconds`;
};
const NUMS = [
  ['cvss', 'CVSS', 'How severe is the flaw?', '0.0 to 10.0', '**CVSS** describes a flaw: [[first|FIRST]] calls it "an open framework for communicating the characteristics and severity of software vulnerabilities"[^cvss4]. A base score of 9.8 says the flaw would be bad if exploited; it does not say anyone is exploiting it.'],
  ['epss', 'EPSS', 'How likely is exploitation in the next 30 days?', '0 to 1', '**EPSS** "estimates the probability a vulnerability will be exploited in the wild within the next 30 days", and [[first|FIRST]] adds that it "is not a complete risk score"[^epssfaq].'],
  ['kev', 'KEV', 'Has it been exploited in the wild?', 'listed or not', '**KEV** is CISA\'s list of flaws with a CVE ID, reliable evidence of active exploitation and a clear fix; scanning and proof-of-concept code do not count as exploitation[^kev].'],
];
const ALERTS = {
  vpn: ['VPN appliance', 'At 03:14 a request from 203.0.113.77 matched the path of an exploit for a flaw CISA added to its KEV catalog yesterday; at 03:16 a new local admin account appeared.', 'Exposed to the internet, listed in KEV, and the new admin account suggests the exploit worked. Exposure and KEV status are two of the four decision points in CISA\'s BOD 26-04, whose shortest deadline is three days plus a forensic triage of the device[^bod2604].'],
  krb: ['RC4 ticket burst', 'At 02:10 workstation 10.30.4.22 in the Assessor\'s office requested RC4 service tickets for 38 service accounts in 90 seconds.', 'Password theft in progress inside the network: a cracked service-account password gives the intruder whatever that account can reach[^t1558].'],
  edr: ['Quarantined download', 'At 01:40 EDR quarantined a known password stealer in a file a laptop user downloaded; the file never ran.', 'Blocked before it ran: confirm the quarantine, find where the file came from and check whether other machines received it.'],
};
const EXPORDER = ['vpn', 'krb', 'edr'];

// ---- chapter 3: incident responder
const HOUR = [
  ['02:00', 'Call: two file servers show encrypted files and ransom notes'],
  ['02:05', 'Isolate: take the affected subnets offline at the switch; use the phone, not email'],
  ['02:15', 'Power down only the hosts you cannot disconnect'],
  ['02:25', 'Triage against the critical asset list; check that backups were offline'],
  ['02:40', 'Check EDR and logs for precursor malware; start the threat hunt'],
  ['02:50', 'Report to CISA and the FBI; brief leaders; image a sample of hosts'],
];
const CRIT = [
  ['First I would shut down every server so the encryption stops.', false, 'Powering down loses the evidence in memory. The guide says to isolate first and to power down only devices you cannot disconnect[^stopr].', 'Power down devices if you are unable to disconnect them from the network to avoid further spread of the ransomware infection.'],
  ['I would call the network team, not email them, to pull the affected subnets off the network.', true, 'The guide asks for "out-of-band communication methods such as phone calls" so the intruder is not tipped off[^stopr].', 'Isolate systems in a coordinated manner and use out-of-band communication methods such as phone calls to avoid tipping off actors that they have been discovered and that mitigation actions are being undertaken.'],
  ['Then I would have the backup administrator start restoring tonight so the county is open by morning.', false, 'Too early: precursor malware can reinfect restored systems, so the guide says to identify it "before rebuilding from backups"[^stopr].', 'Care must be taken to identify such dropper malware before rebuilding from backups to prevent continuing compromises.'],
  ['I would capture memory from a few encrypted hosts and save the Security logs.', true, 'The guide asks for "a system image and memory capture of a sample of affected devices"[^stopr].', 'Take a system image and memory capture of a sample of affected devices (e.g., workstations, servers, virtual servers, and cloud servers).'],
  ['I would look for new domain admin accounts, unusual VPN logins and vssadmin use.', true, 'All three are on the guide\'s threat-hunting list[^stopr].', 'Newly created AD accounts or accounts with escalated privileges and recent activity related to privileged accounts such as Domain Admins.\nAnomalous VPN device logins or other suspicious logins.'],
  ['If the backups are gone, I would tell them to pay.', false, 'Not the responder\'s call, and the FBI "does not support paying a ransom"[^ic3]. The guide also says to ask federal law enforcement whether a decryptor exists[^stopr].', 'The FBI does not support paying a ransom in response to a ransomware attack.'],
  ['I would report to CISA and the FBI and keep the county administrator updated.', true, 'The guide lists CISA, the local FBI field office, IC3 and the Secret Service, and asks for regular updates to leaders[^stopr].', 'Report the incident to—and consider requesting assistance from—CISA, your local FBI field office, the FBI Internet Crime Complaint Center (IC3), or your local U.S. Secret Service field office.'],
];
const HUNT = [
  ['vss', 'Shadow copies deleted', 'FS02 Tue 02:31 vssadmin delete shadows', 'Shadow copies were deleted, which the guide calls "a common ransomware technique to inhibit system recovery"[^stopr], so restores must come from offline backups.'],
  ['da', 'New Domain Admin', 'DC01 Tue 01:12 4728 svc-print -> DA group', 'The intruder holds a domain admin account: assume every domain-joined system is reachable, and plan to reset privileged credentials after cleanup.'],
  ['rmm', 'Unknown remote tool', 'FS02 Sun 21:05 new service RemoteSupport', 'Unexpected remote-management software is a way back in; the guide notes intruders use RMM software "to maintain persistence"[^stopr].'],
  ['rcl', 'Rclone upload', 'FS02 Mon 23:40 rclone copy D:\\Shares bk:', 'Rclone is on the guide\'s list of common exfiltration tools[^stopr]: data probably left before encryption, so plan for data-theft extortion and breach notification.'],
];
const VOL = ['Registers, cache', 'Routing table, ARP cache, process table, kernel statistics, memory', 'Temporary file systems', 'Disk', 'Remote logging and monitoring data', 'Physical configuration, network topology', 'Archival media'];
const CONTACTS = [
  ['cisa', 'CISA', '**CISA** takes reports at cisa.gov/report or 1-844-Say-CISA (1-844-729-2472), and the guide says federal agencies offer "remote assistance to identify the extent of the compromise" with containment advice[^stopr].'],
  ['fbi', 'FBI field office', '**FBI field office.** The guide leaves a blank for your local field office\'s phone and email; federal threat response includes "collecting evidence and gathering intelligence; providing attribution; linking related incidents"[^stopr].'],
  ['ic3', 'IC3', '**[[ic3|IC3]]**, the FBI\'s Internet Crime Complaint Center, takes reports at ic3.gov[^stopr][^ic3].'],
  ['usss', 'Secret Service', '**US Secret Service field office**, which the guide lists beside the FBI for reporting[^stopr].'],
  ['msisac', 'MS-ISAC', '**[[msisac|MS-ISAC]]** serves state, local, tribal and territorial governments; the guide gives soc@msisac.org and (866) 787-4722[^stopr].'],
  ['fusion', 'Fusion center', '**Fusion center.** The guide\'s contact table, which it asks organizations to fill in before an incident, has a row for the fusion center[^stopr].'],
  ['ins', 'Cyber insurer', '**Cyber insurer.** The guide lists the cyber insurance company among the stakeholders to engage[^stopr].'],
  ['state', 'Cal-CSIRS', '**[[calcsirs|Cal-CSIRS]].** A California state entity must report an incident "immediately" through Cal-CSIRS; a county is not bound by that state rule[^simm].'],
];

// ---- chapter 4: threat intelligence
const ICD = [['almost no chance', 'remote', 1, 5], ['very unlikely', 'highly improbable', 5, 20], ['unlikely', 'improbable', 20, 45], ['roughly even chance', 'roughly even odds', 45, 55], ['likely', 'probable', 55, 80], ['very likely', 'highly probable', 80, 95], ['almost certain', 'nearly certain', 95, 99]];
const icdOf = (p) => { const x = Math.min(99, Math.max(1, Number(p) || 1)); return ICD.findIndex(([, , lo, hi]) => lo <= x && x <= hi); };
const FJ = [
  ['i', 'On December 9 at 03:14, 203.0.113.77 sent the county\'s VPN appliance a request matching the published exploit\'s URL path.'],
  ['i', 'At 03:16 a new local administrator account, "vpnsupport", appeared on the appliance.'],
  ['a', 'This assessment assumes the appliance\'s logs were not altered.'],
  ['j', 'The intruder almost certainly used the published exploit to get in.'],
  ['i', 'A fusion center bulletin reports the same address scanning VPN appliances at two other California counties that week.'],
  ['j', 'The intruder is probably preparing access for a later ransomware attack.'],
  ['j', 'Other counties running the same appliance are likely to be targeted within weeks.'],
];
const FJNAME = { i: 'information', j: 'judgment', a: 'assumption', '.': 'not marked' };
const FJNEXT = { '.': 'i', i: 'j', j: 'a', a: '.' };
const HYP = ['Hacktivist acting alone', 'State-directed group', 'Insider'];
const ACH = [
  ['e1', 'Logged in to the HMI with a default VNC password', ['C', 'C', 'C']],
  ['e2', 'Same outside address used against a second district', ['C', 'C', 'I']],
  ['e3', 'Posts exaggerate the harm', ['C', 'C', 'N']],
  ['e4', 'PLC program edited so the HMI shows fixed values', ['I', 'C', 'C']],
];
const DIAM = [
  ['adv', [1, 0], 'attacker', 'Adversary', '"GreyHeron Front"'],
  ['inf', [0, 1], 'globe', 'Infrastructure', '203.0.113.45'],
  ['cap', [2, 1], 'code', 'Capability', 'VNC, default password'],
  ['vic', [1, 2], 'drop', 'Victim', 'Alder Valley'],
];
const PYR = [
  ['ttp', 'TTPs', 'Tactics, techniques and procedures: how the intruder works, such as deleting shadow copies before encrypting. A detection here forces the intruder to change behavior, which is the most expensive change.'],
  ['tool', 'Tools', 'The programs the intruder uses, such as Rclone or a remote-management agent. Detecting the tool, not one copy of it, forces the intruder to find or build another tool.'],
  ['art', 'Network and host artifacts', 'Traces such as a service name ("RemoteSupport"), a registry key or a distinctive URL pattern. Changing them takes the intruder some work.'],
  ['dom', 'Domain names', 'Domains cost money and time to register and set up, so blocking one costs the intruder a little more than blocking an address.'],
  ['ip', 'IP addresses', 'The intruder can move to another rented server, such as a new address in place of 203.0.113.77, in minutes.'],
  ['hash', 'Hash values', 'Changing one byte of a file gives it a new hash, so blocking a hash stops only that exact file.'],
];

// ---- chapter 5: OT security
const ITOT = [
  ['avail', 'Availability', 'Responses such as rebooting are acceptable.', 'Responses such as rebooting may not be acceptable because of process availability requirements.', 'So an OT answer never starts with "reboot it" or "reimage it": the process may need the machine running, and the evidence lives in its memory.'],
  ['risk', 'Risk management', 'Data confidentiality and integrity is paramount.', 'Human safety is paramount, followed by protection of the process.', 'So the first question in an OT incident is whether the process is still safe, which is why the tabletop\'s best first move was manual chlorine dosing.'],
  ['change', 'Change management', 'Software changes are applied in a timely fashion…', 'Software changes must be thoroughly tested and deployed incrementally… OT outages must often be planned and scheduled days or weeks in advance.', 'So "just patch it" is not an OT answer; describe compensating controls, such as removing internet exposure, until a planned outage.'],
  ['life', 'Component lifetime', 'Lifetime on the order of three to five years', 'Lifetime on the order of 10 to 15 years', 'So expect old operating systems in OT, and plan protections around devices that will not be replaced soon.'],
];
const SCAN = {
  passive: ['Passive monitoring', 'Devices that are communicating, often with manufacturer, part number and firmware version', 'Devices that stay silent; encrypted traffic', 'None: it does not add traffic to the network', 'Any time; a scan often takes days'],
  safe: ['"Safe" active scanning', 'What passive monitoring finds, plus details asked for in each device\'s own protocol', 'Probably silent devices, since it starts by listening', 'Low: NIST describes it as gaining information "without risk to OT operations"', 'Any time'],
  outage: ['Active scan during a planned outage', 'Every device that answers a probe', 'Devices switched off for the outage', 'Contained: the process is already stopped', 'During a planned OT outage, as NIST advises'],
  live: ['Active scan during operation', 'Every device that answers a probe', 'Devices that do not answer probes', 'High: NIST warns it "may cause device instability or interfere with the device process state"', 'Only with extreme caution; NIST prefers planned outages'],
};
const PATHS = [
  ['inet', 'Scan the internet and find an HMI\'s VNC port', 'Remove OT connections to the public internet'],
  ['pw', 'Log in with the vendor\'s default password', 'Change default passwords immediately and use strong, unique passwords'],
  ['remote', 'Use the integrator\'s remote access with a stolen password', 'Secure remote access to OT networks'],
  ['seg', 'Phish an office PC, then reach the plant network', 'Segment IT and OT networks'],
  ['manual', 'If something still gets through: keep treating water', 'Practice and maintain the ability to operate OT systems manually'],
];
const PURDUE = [
  ['5', 'Level 5: Enterprise networks', 'Corporate services in data centers, such as enterprise Active Directory, email and the enterprise security operations center.'],
  ['4', 'Level 4: Business networks', 'Business workstations and local file and print servers at a site. SANS: "Direct Internet access should not extend below this level."'],
  ['dmz', 'IT/OT boundary (DMZ)', 'Firewalls and a [[dmz|DMZ]] that, in SANS\'s words, "mediate all communication between IT and OT, with the goal of eliminating direct communication between the two environments".'],
  ['3', 'Level 3: Site-wide supervisory', 'Monitoring and supervisory systems for a whole site or region, such as management servers, alarm servers and site-wide historians.'],
  ['2', 'Level 2: Local supervisory', 'Monitoring and supervisory control for one process: HMIs, alarm servers, historians and the control room. The Alder Valley HMI workstation sits here.'],
  ['1', 'Level 1: Local controllers', 'Controllers such as PLCs and [[rtu|RTUs]]. The Alder Valley chlorine PLC sits here.'],
  ['0', 'Level 0: Field devices', 'Sensors and actuators, such as the chlorine analyzer and the dosing pump. SANS: lower levels have "more access to critical processes but fewer intrinsic security capabilities".'],
];

// ---- chapter 6: writing
const VAGUE = ['Over the past several days, our team has been monitoring a variety of activity across the county network, and there have been some indications that could potentially be concerning.', 'After reviewing logs from a number of systems, it appears that certain accounts may have been targeted in some way.', 'We are continuing to look into the situation and will provide more information as it becomes available.'];
const BLUF = ['An intruder probably stole the passwords of 38 county service accounts early on December 9 and could use them to reach county servers.', 'At 02:10 a workstation in the Assessor\'s office requested Kerberos service tickets for all 38 accounts in 90 seconds, a known password-theft technique.', 'We have isolated the workstation and are changing the 38 passwords today; please report any service outage to the help desk.', 'Next update: 4 p.m. today.'];
const LONG = ['Kerberos is the authentication protocol that Windows domains use, and each service account has a service principal name that any domain user can request a ticket for.', 'Tickets encrypted with the older RC4 cipher can be guessed offline much faster than tickets encrypted with AES.', ...BLUF];
const VERS = { vague: ['Vague original', VAGUE], bluf: ['Bottom line up front', BLUF], long: ['Background first', LONG] };
const MAIN = 'stole the passwords';
const wordsBefore = (sents) => { const i = sents.findIndex((t) => t.includes(MAIN)); return i < 0 ? null : sents.slice(0, i).join(' ').split(/\s+/).filter(Boolean).length; };

// ---- chapter 7: the job itself
const COND = [
  ['clr', 'SECRET clearance', 'Selected candidates "must be able to obtain and maintain a Secret-level security clearance"; they apply after hire, and eligibility for a SECRET clearance sponsored by the Department of Homeland Security is mandatory.', 'This position requires access to National Security Information, and therefore, selected candidates must be able to obtain and maintain a Secret-level security clearance. Upon hire, candidates will be required to apply for the clearance, and once granted, they must maintain it as a condition of employment.'],
  ['f700', 'Form 700', 'The position falls under the Conflict of Interest Code, so the new hire files a Form 700 within 30 days of appointment.', 'This position is designated under the Conflict of Interest Code and is required to complete Form 700 within 30 days of appointment.'],
  ['dmv', 'Driver\'s license', 'The posting requires a valid driver\'s license and participation in the DMV Pull Program.', 'Participation in the DMV Pull Program is required. The position(s) require(s) a valid Driver\'s License (DL).'],
  ['emer', 'Emergency deployments', 'Travel for emergency operations "may be extensive in nature (weeks to months), with little advance notice".', 'Travel requirements in support of emergency operations may be extensive in nature (weeks to months), with little advance notice, and you may be required to relocate to emergency sites.'],
  ['soq', 'Written questions', 'Applicants send a Statement of Qualifications of up to two pages answering the posting\'s prompts, which the hiring manager reviews; the prompts are good interview practice too (this lesson\'s advice): one asks how you "ensure the accuracy and reliability of the intelligence you produce".', 'Explain the importance of the analysis and production stage in the intelligence cycle. How do you ensure the accuracy and reliability of the intelligence you produce?'],
  ['tele', 'Hybrid work', 'The job is at the Mather Campus and is eligible for hybrid work of up to two remote days a week; more office days may be required.', 'This position is located at our Mather Campus and is eligible for a hybrid work schedule which may include up to two days of remote work per week. Additional in office days may be required based on the business need.'],
];

LESSON({
  id: 'interview',
  track: 'practice',
  title: 'Interview practice',
  minutes: 40,
  card: 'Practice the questions public-sector cyber interviews ask analysts, incident responders, threat intelligence analysts and OT staff, with model answers and links to the lessons that teach each one.',
  summary: 'Technical, scenario, analytic and writing questions for four public-sector cyber roles, each with a model answer built from primary sources, plus exercises in ranking alerts and separating facts from judgments.',
  keyPoints: [
    'Prepare from the job\'s [[dutystmt|duty statement]]: a 2024 state threat analyst position spends 30% of its time on protection and defense, 30% on investigation and analysis, and 15% each on incident response and outreach[^duty].',
    'Answer in the order a listener needs: the bottom line, then the evidence, then what you would check next; [[icd203|ICD 203]] likewise asks intelligence products for "a clear main analytic message up front"[^icd203].',
    'Name the exact artifact: event 4769 with encryption type 0x17 is an RC4 Kerberos service ticket, and a burst of them from one workstation suggests [[kerberoast|Kerberoasting]][^e4769][^t1558].',
    'For ransomware, follow CISA\'s published checklist: isolate affected systems, power down only what cannot be disconnected, triage, hunt for the earlier intrusion, report, and preserve memory and disk images[^stopr].',
    'Keep likelihood and confidence apart: say how likely an event is in calibrated words, such as "likely" for 55–80%, and say separately how strong your evidence is[^icd203].',
    'In OT answers, safety and the process come first: NIST says "human safety is paramount" and warns that active scans "may cause device instability"[^sp80082].',
  ],
  defs: {
    dutystmt: ['duty statement', 'California state HR document', 'The document that lists a state position\'s essential functions with the share of time each takes. Example: "Protection and defense, 30%" for a state threat analyst.'],
    nice: ['NICE Framework', 'workforce framework', 'NIST\'s Workforce Framework for Cybersecurity (SP 800-181r1). It describes cyber work roles by their tasks and knowledge. Example: Incident Response, PD-WRL-003.'],
    icd203: ['ICD 203', 'US intelligence standard', 'Intelligence Community Directive 203, Analytic Standards (2015). It sets how US intelligence analysts write, including fixed likelihood words with percentage ranges and the rule to keep confidence apart from likelihood.'],
    kerberos: ['Kerberos', 'protocol', 'The ticket-based logon protocol of Windows domains. A user gets a ticket-granting ticket at logon, then asks a domain controller for a service ticket for each service it uses, such as a database.'],
    kerberoast: ['Kerberoasting', 'attack technique', 'Requesting Kerberos service tickets for accounts that run services, then guessing each account\'s password offline from its ticket. MITRE ATT&CK T1558.003. Example: one workstation requests RC4 tickets for 38 service accounts in 90 seconds.'],
    spn: ['service principal name', 'Active Directory attribute', 'The name that ties a Windows service to the account it runs under, such as MSSQLSvc/db01.alder-county.example:1433. Anyone with a valid domain logon can request a service ticket for it.'],
    rc4: ['RC4', 'cipher', 'An old stream cipher. In Kerberos, RC4-HMAC (encryption type 0x17, also called etype 23) uses the account\'s password hash directly as the key, so graphics cards can test password guesses against it very fast.'],
    ev4769: ['event 4769', 'Windows event', '"A Kerberos service ticket was requested", logged by domain controllers. Its TicketEncryptionType field shows the cipher: 0x12 for AES256, 0x17 for RC4.'],
    dc: ['domain controller', 'server', 'A Windows server that holds the Active Directory database for a domain and issues its Kerberos tickets. Example: DC01.alder-county.example.'],
    ad: ['Active Directory', 'directory service', 'Microsoft\'s directory of users, computers and groups for a Windows domain, with Kerberos logon. Example: the domain alder-county.example.'],
    aes: ['AES', 'cipher', 'Advanced Encryption Standard, the standard modern block cipher. In Kerberos, AES keys come from the password through PBKDF2 with 4,096 rounds by default, so each password guess costs far more work than with RC4. Example: encryption type 0x12, AES256.'],
    first: ['FIRST', 'organization', 'The Forum of Incident Response and Security Teams, a global association of incident response teams. It maintains CVSS, EPSS and the Traffic Light Protocol.'],
    ic3: ['IC3', 'FBI service', 'The FBI\'s Internet Crime Complaint Center, which takes online reports of cybercrime from victims at ic3.gov. Example: a county reports a ransomware attack with the variant name and the ransom demand.'],
    calcsirs: ['Cal-CSIRS', 'reporting system', 'The California Compliance and Security Incident Reporting System, where California state entities report security incidents. The reporting rule applies to state entities, not to counties or cities.'],
    rfc: ['RFC', 'standards document', 'Request for Comments: a numbered document in the series the RFC Editor publishes, mostly for the Internet Engineering Task Force. Some are standards; others, like RFC 3227 on evidence collection (a Best Current Practice), are guidance.'],
    ip: ['IP address', 'network address', 'The number that identifies a device on an IP network, such as 203.0.113.45, an address reserved for documentation. Blocking one is quick, and an intruder can move to another just as quickly.'],
    vnc: ['VNC', 'remote-access software', 'Virtual Network Computing: software that shows a computer\'s screen to a remote user and passes their mouse and keyboard back. Left open to the internet with a weak password, it lets anyone operate an HMI.'],
    nist: ['NIST', 'federal agency', 'The National Institute of Standards and Technology, the US agency that publishes security guides such as SP 800-82 on OT security and the NICE Framework.'],
    sans: ['SANS Institute', 'training company', 'A cybersecurity training company, launched in 1989, that runs hands-on courses and GIAC certifications and publishes free articles, such as its introduction to ICS security and the Purdue model.'],
    hashcat: ['hashcat', 'tool', 'A free password-cracking program that uses graphics cards to test billions of guesses a second against captured hashes and tickets.'],
    vpn: ['VPN', 'network service', 'Virtual private network: an encrypted tunnel that lets remote staff or vendors connect into an internal network. Example: a county\'s internet-facing remote-access appliance.'],
    bod: ['BOD 26-04', 'federal directive', 'CISA\'s June 2026 Binding Operational Directive "Prioritizing Security Updates Based on Risk". It binds federal civilian agencies and sets fix deadlines from four decision points: exposure, KEV status, automation and technical impact.'],
    precursor: ['precursor malware', 'malware', 'Malware that gets into a network before ransomware does, often to sell or prepare the access. Examples named by CISA: QakBot, Emotet, Bumblebee.'],
    rmm: ['RMM software', 'software', 'Remote monitoring and management tools that IT providers use to run computers remotely. Intruders install them to keep access. Example: an unexpected "RemoteSupport" service on a file server.'],
    vss: ['shadow copies', 'Windows feature', 'Point-in-time copies of files that Windows keeps for quick restores (Volume Shadow Copy Service). Ransomware often deletes them with vssadmin.exe before encrypting.'],
    volatility: ['order of volatility', 'evidence practice', 'The rule to collect the evidence that disappears fastest first: memory before disk, disk before archives. RFC 3227 gives the standard list.'],
    confidence: ['confidence level', 'analytic term', 'How strong the evidence and reasoning behind a judgment are, usually stated as low, moderate or high. It is separate from how likely the event itself is.'],
    ach: ['analysis of competing hypotheses', 'analytic method', 'Richards Heuer\'s method: list every reasonable hypothesis, test each piece of evidence against all of them, and favor the hypothesis with the least evidence against it.'],
    diamond: ['Diamond Model', 'analysis model', 'A 2013 model of an intrusion event with four corners: adversary, capability, infrastructure and victim. An analyst starts from one known corner and "pivots" to find the others.'],
    pyramid: ['Pyramid of Pain', 'analysis model', 'David Bianco\'s ranking of indicators (2013, revised 2014) by how much it costs an intruder when defenders detect them: hash values at the bottom, tactics, techniques and procedures at the top.'],
    sigma: ['Sigma', 'detection rule format', 'An open, vendor-neutral format for writing log detection rules in YAML that can be converted into queries for many SIEM products.'],
    sp80082: ['SP 800-82', 'NIST guide', 'NIST\'s Guide to Operational Technology (OT) Security. Revision 3, published in September 2023, is the version this lesson quotes.'],
    passive: ['passive monitoring', 'OT practice', 'Finding devices by watching the traffic already on the network, without sending anything to the devices. Example: a sensor on a switch\'s mirror port in a water plant.'],
    rtu: ['RTU', 'device', 'Remote terminal unit: a field controller that collects sensor data and sends commands at a remote site, such as a pump station, and reports to SCADA.'],
    dmz: ['DMZ', 'network zone', 'A buffer network between two zones. In OT, the IT/OT DMZ is the only place IT and OT traffic should meet, through brokers such as a historian copy.'],
    bluf: ['BLUF', 'writing format', 'Bottom line up front: the conclusion or the request comes in the first sentence, and the evidence follows. Example: "Change the 38 service-account passwords today; one workstation requested their tickets overnight."'],
    clearance: ['security clearance', 'federal access', 'A federal decision, after a background investigation, that a person may see classified information up to a level such as SECRET.'],
    form700: ['Form 700', 'California form', 'The Statement of Economic Interests that designated California public officials and employees file, listing investments, income and gifts that could create a conflict of interest.'],
  },
  sources: {
    duty: { t: 'Position Duty Statement: Cyber Threat All Source Analyst (Information Technology Specialist II), position 163-420-1414', by: 'California Governor\'s Office of Emergency Services', d: '2024-06-12', u: 'https://calcareers.ca.gov/CalHrPublic/FileDownload.aspx?aid=23904846&name=163-420-1414-xxx06.24Proposed_Duty_Statement.pdf' },
    jc436954: { t: 'Job Posting: Cyber Threat Intelligence Analyst (Information Technology Specialist II), JC-436954', by: 'California Governor\'s Office of Emergency Services, CalCareers', d: '2024-09-05', u: 'https://calcareers.ca.gov/CalHrPublic/Jobs/JobPostingPrint.aspx?jcid=436954', note: 'Final filing date shown.' },
    nicedc: { t: 'Defensive Cybersecurity (PD-WRL-001) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/defensive-cybersecurity' },
    niceir: { t: 'Incident Response (PD-WRL-003) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/incident-response' },
    niceta: { t: 'Threat Analysis (PD-WRL-006) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/threat-analysis' },
    niceot: { t: 'Operational Technology (OT) Cybersecurity Engineering (DD-WRL-009) [NICE Framework work role]', by: 'CISA NICCS', d: '2026-12-17', u: 'https://niccs.cisa.gov/tools/nice-framework/work-role/operational-technology-ot-cybersecurity-engineering' },
    icd203: { t: 'Intelligence Community Directive 203: Analytic Standards', by: 'Office of the Director of National Intelligence', d: '2015-01-02', u: 'https://www.dni.gov/files/documents/ICD/ICD-203.pdf' },
    e4769: { t: '4769(S, F): A Kerberos service ticket was requested', by: 'Microsoft Learn', d: '2026-12-17', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4769', note: 'Page read on the date shown; it describes the January 2025 update to the event.' },
    t1558: { t: 'Steal or Forge Kerberos Tickets: Kerberoasting (T1558.003)', by: 'MITRE ATT&CK', d: '2026-11-04', u: 'https://attack.mitre.org/techniques/T1558/003/' },
    hashcat: { t: 'Hashcat v6.2.6 benchmark on the Nvidia RTX 4090', by: 'Chick3nman (GitHub gist)', d: '2022-10-14', u: 'https://gist.github.com/Chick3nman/32e662a5bb63bc4f51b847bb422222fd' },
    cvss4: { t: 'CVSS v4.0 Specification Document', by: 'FIRST', d: '2023-11-01', u: 'https://www.first.org/cvss/v4.0/specification-document' },
    epssfaq: { t: 'EPSS Frequently Asked Questions', by: 'FIRST', d: '2026-12-17', u: 'https://www.first.org/epss/faq' },
    kev: { t: 'Reducing the Significant Risk of Known Exploited Vulnerabilities (KEV catalog criteria)', by: 'CISA', d: '2026-12-17', u: 'https://www.cisa.gov/known-exploited-vulnerabilities' },
    bod2604: { t: 'BOD 26-04: Prioritizing Security Updates Based on Risk', by: 'CISA', d: '2026-06-10', u: 'https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk' },
    stopr: { t: '#StopRansomware Guide', by: 'CISA, MS-ISAC, NSA and FBI', d: '2023-09', u: 'https://www.cisa.gov/stopransomware/ransomware-guide' },
    ic3: { t: 'Ransomware', by: 'FBI Internet Crime Complaint Center (IC3)', d: '2026-12-17', u: 'https://www.ic3.gov/CrimeInfo/Ransomware' },
    rfc3227: { t: 'RFC 3227: Guidelines for Evidence Collection and Archiving', by: 'IETF (D. Brezinski and T. Killalea)', d: '2002-02', u: 'https://www.rfc-editor.org/rfc/rfc3227' },
    simm: { t: 'Information Security Incident Response and Reporting (SIMM 5340-A)', by: 'California Department of Technology', d: '2026-02', u: 'https://www.cdt.ca.gov/wp-content/uploads/policy/simm/SIMM-5340-A-Information-Security-Incident-Response-and-Reporting.pdf' },
    heuer: { t: 'Psychology of Intelligence Analysis, chapter 8: Analysis of Competing Hypotheses', by: 'Richards J. Heuer Jr., CIA Center for the Study of Intelligence', d: '1999', u: 'https://www.cia.gov/resources/csi/books-monographs/psychology-of-intelligence-analysis-2' },
    tlp: { t: 'Traffic Light Protocol (TLP) Definitions and Usage', by: 'FIRST', d: '2022-08', u: 'https://www.first.org/tlp/' },
    diamond: { t: 'The Diamond Model of Intrusion Analysis', by: 'Sergio Caltagirone, Andrew Pendergast and Christopher Betz', d: '2013-07', u: 'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf' },
    pyramid: { t: 'The Pyramid of Pain', by: 'David J. Bianco', d: '2014-01-17', u: 'https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html', note: 'First posted March 1, 2013; updated January 17, 2014.' },
    sp80082: { t: 'NIST SP 800-82 Rev. 3: Guide to Operational Technology (OT) Security', by: 'NIST', d: '2023-09-28', u: 'https://csrc.nist.gov/pubs/sp/800/82/r3/final' },
    otmit: { t: 'Primary Mitigations to Reduce Cyber Threats to Operational Technology', by: 'CISA, FBI, EPA and DOE', d: '2025-05-06', u: 'https://www.cisa.gov/resources-tools/resources/primary-mitigations-reduce-cyber-threats-operational-technology' },
    aa25343: { t: 'Pro-Russia Hacktivists Conduct Opportunistic Attacks Against US and Global Critical Infrastructure (AA25-343A)', by: 'CISA, FBI, NSA, DOE, EPA, DC3 and international partners', d: '2025-12-09', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-343a' },
    aa26097: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A)', by: 'FBI, CISA, NSA, EPA, DOE, USCYBERCOM CNMF and Treasury', d: '2026-07-22', u: 'https://www.ic3.gov/CSA/2026/260722.pdf', note: 'First published April 7, 2026; updated July 22, 2026.' },
    purdue: { t: 'Introduction to ICS Security Part 2', by: 'SANS Institute', d: '2021-07-16', u: 'https://www.sans.org/blog/introduction-to-ics-security-part-2' },
    attackics: { t: 'Inhibit Response Function (TA0107)', by: 'MITRE ATT&CK for ICS', d: '2026-12-17', u: 'https://attack.mitre.org/tactics/TA0107/' },
  },
  build(ch, st, q) {
    // ================================================================
    ch('Preparing: what the job asks and how to answer');
    st({
      text: 'A state cyber job\'s [[dutystmt|duty statement]] lists its essential functions and the share of time each takes, so it is the best guide to what the interview may test, and the posting tells applicants to review it[^jc436954]; click a function in this 2024 threat analyst duty statement to see a question it suggests[^duty].',
      title: 'Essential functions of a state Cyber Threat All Source Analyst (% of time)',
      state: { d: 'pd' },
      draw: (f, s) => Bars(DUTY.map(([k, n, p]) => ({ label: n, v: p, text: p + '%', cls: s.d === k ? 'blu' : '', set: ['d', k] })), { max: 30, width: 170 }),
      cap: (s) => { const d = DUTY.find((x) => x[0] === s.d); return `**${d[1]}, ${d[2]}% of the time.** The duty statement: "${d[3]}"[^duty] A question it suggests (this lesson's example): ${d[4]}`; },
      art: { title: 'The same duty statement (excerpts)', lang: 'text', body: DUTY.map(([, n, p, t]) => `${p}% ${n}: ${t}`).join('\n') + '\nEmergency operations: "May be required to work in the State Operations Center (SOC), Regional Emergency Operations Center (REOC), Joint Field Office (JFO) ..."', hl: (s) => [DUTY.findIndex((x) => x[0] === s.d)] },
      note: 'The position sits in the [[calcsic|California Cybersecurity Integration Center]], part of [[caloes|Cal OES]]. The duty statement, updated June 12, 2024, belongs to posting JC-436954, and its separate emergency-operations section says the analyst may work in the State Operations Center (chapter 7)[^duty][^jc436954].',
    });
    st({
      text: 'Public-sector cyber jobs can be mapped to [[nice|NICE Framework]] work roles, and chapters 2 to 5 take four of them in turn: security analyst, incident responder, threat intelligence analyst and [[ot|OT]] security; click a role to read how NICE describes it.',
      title: 'Four roles and their NICE work roles (click one)',
      state: { r: 'dc' },
      draw: (f, s) => {
        const bx = (r) => Box([r[1], r[2]], { w: 190, h: 54, size: 13, set: ['r', r[0]], cls: s.r === r[0] ? 'blu' : '' });
        return V([H([bx(ROLES[0]), bx(ROLES[1])], { gap: 12 }), H([bx(ROLES[2]), bx(ROLES[3])], { gap: 12 })], { gap: 12, align: 'left' });
      },
      cap: (s) => { const r = ROLES.find((x) => x[0] === s.r); return `**${r[3]} (${r[2]}).** "${r[4]}"[^${r[6]}] One of its tasks is ${r[5]}. Chapter ${r[7]} has the questions for this role.`; },
      art: { title: 'One NICE task per role, and a question it leads to', lang: 'text', body: 'Defensive Cybersecurity (PD-WRL-001)\nT1112 Validate network alerts\n  Q: How do you decide an alert is real?\nIncident Response (PD-WRL-003)\nT1252 Determine the scope, urgency, and impact…\n  Q: What do you do in the first hour?\nThreat Analysis (PD-WRL-006)\nT1054 Scope analysis reports to various…\n  Q: Who can you share this report with?\nOT Cybersecurity Engineering (DD-WRL-009)\nT1124 Restore essential system capabilities…\n  Q: How does the plant run without the network?', hl: (s) => { const i = ROLES.findIndex((x) => x[0] === s.r); return [3 * i, 3 * i + 1, 3 * i + 2]; } },
      note: 'Lessons behind each role: [[@detection]] and [[@active-directory]] for analysts, [[@incident-response]] and [[@ransomware]] for responders, [[@tradecraft]] and [[@sharing]] for threat intelligence, [[@ics-basics]] and [[@ot-defense]] for OT.',
    });
    st({
      text: 'This lesson\'s advice: give every answer three parts in a fixed order: the bottom line, the evidence for it, and what you would check or do next; watch one answer to a technical question being built.',
      title: 'Building an answer in three parts',
      draw: (f) => Doc('Your answer', ANSWER.map(([k, t], i) => (i === 0 ? { s: `${k}: ${t}`, b: true } : i <= f ? { s: `${k}: ${t}`, cls: i === f ? 'acc' : '' } : { s: `${k}: ${t}`, dim: true })), { width: 420, icon: 'chat' }),
      frames: [
        { cap: 'Start from the question. "What does event 4769 with [[rc4|RC4]] tell you?" asks for a judgment, not a history of Kerberos.', hl: [0] },
        { cap: 'The bottom line comes first. [[icd203|ICD 203]] asks intelligence products to "present a clear main analytic message up front"[^icd203], and a spoken answer works the same way.', hl: [1] },
        { cap: 'The evidence names exact artifacts: encryption type 0x17 is RC4-HMAC[^e4769], and [[attack|ATT&CK]]\'s Kerberoasting analytic looks for 4769 events with RC4 and unusual request counts[^t1558].', hl: [2] },
        { cap: 'The next step shows you can act on the judgment: which account, which host, how many service accounts, and how strong their passwords are.', hl: [3], ms: 3500 },
      ],
      art: { title: 'The answer, as you would say it', lang: 'text', body: ANSWER.map(([, t]) => t).join('\n') },
    });
    q({
      q: 'An interviewer says: "Our SIEM shows 38 RC4 service-ticket requests from one workstation in 90 seconds. What do you think?" Which opening sentence is strongest?',
      choices: ['Kerberos is a ticket-based logon protocol that Microsoft adopted in Windows 2000.', 'That pattern looks like Kerberoasting, so I would find out which account and process on that workstation made the requests.', 'It could be many things, and I would need more information before saying anything.'],
      a: 1,
      why: 'It gives a judgment and the next action in one sentence, and the evidence can follow. ATT&CK\'s Kerberoasting analytic looks for exactly this pattern: 4769 events with RC4 and an unusual number of service-ticket requests[^t1558].',
      hints: ['History does not answer "what do you think"; start with your judgment.', '', 'An answer without a judgment gives the interviewer nothing to assess; give your best judgment and say what would change it.'],
    });

    // ================================================================
    ch('Security analyst questions');
    st({
      text: 'The question "what does [[ev4769|event 4769]] with [[rc4|RC4]] tell you?" tests whether you read the fields: set the encryption type and the number of requests from one address to see when the same event goes from routine to suspicious.',
      title: 'One event 4769 from DC01 (made up)',
      state: { et: 23, n: 38 },
      controls: [
        { k: 'et', type: 'choice', label: 'TicketEncryptionType', options: [[18, '0x12 AES256'], [23, '0x17 RC4']] },
        { k: 'n', type: 'range', min: 1, max: 60, step: 1, label: 'Requests from 10.30.4.22 in 2 minutes', fmt: (v) => String(v) },
      ],
      calc: (s) => { const rc = s.et === 23; const v = s.n >= 10 ? (rc ? 'likely Kerberoasting: escalate' : 'unusual volume: check the account') : !rc ? 'routine' : s.n >= 3 ? 'unusual: check the account and host' : 'check which service still needs RC4'; return { v, hex: rc ? '0x17' : '0x12', name: rc ? 'RC4-HMAC' : 'AES256-CTS-HMAC-SHA1-96' }; },
      draw: (f, s) => Doc('4769: A Kerberos service ticket was requested', [
        { s: 'TargetUserName  jlopez@ALDER-COUNTY.EXAMPLE', mono: true },
        { s: 'ServiceName     svc-sql01', mono: true },
        { s: `TicketEncryptionType  ${s.hex} (${s.et === 23 ? 'RC4' : 'AES256'})`, mono: true, cls: s.et === 23 ? 'acc' : '' },
        { s: 'IpAddress       ::ffff:10.30.4.22', mono: true },
        { s: `Requests from this address in 2 minutes: ${s.n}`, cls: s.n >= 10 ? 'acc' : '' },
        { s: `Verdict: ${s.v}`, b: true },
      ], { width: 420, icon: 'server', tag: s.et === 23 && s.n >= 10 ? 'escalate' : 'review', tagCls: s.et === 23 && s.n >= 10 ? 'acc' : 'ink' }),
      cap: (s) => `Microsoft lists 0x12 as AES256-CTS-HMAC-SHA1-96 and 0x17 as RC4-HMAC, the "default suite for operating systems before Windows Server 2008 and Windows Vista"[^e4769]. [[attack|ATT&CK]]\'s analytic flags RC4 service tickets and "accounts requesting an unusual number of service tickets in a short period"[^t1558]. Volume alone also counts: intruders have roasted [[aes|AES]] tickets too, which only makes the guessing slower[^t1558]. The thresholds here (3 and 10) are this lesson\'s example; set yours from your own baseline. Now: **${s.v}**.`,
      art: { title: 'The same rule in code (example thresholds)', lang: 'py', body: (s) => `etype = ${s.hex}  # TicketEncryptionType in event 4769\nrequests = ${s.n}  # from 10.30.4.22 in 2 minutes\nNAMES = {0x12: "AES256", 0x17: "RC4-HMAC"}\nif requests >= 10 and etype == 0x17:\n    verdict = "likely Kerberoasting: escalate"\nelif requests >= 10:\n    verdict = "unusual volume: check the account"\nelif etype != 0x17:\n    verdict = "routine"\nelif requests >= 3:\n    verdict = "unusual: check the account and host"\nelse:\n    verdict = "check which service still needs RC4"\nprint(NAMES[etype], "-", verdict)\n# prints ${s.et === 23 ? 'RC4-HMAC' : 'AES256'} - ${s.v}`, hl: [0, 1] },
      note: '[[@active-directory]] explains Kerberos tickets and the move away from RC4; [[@detection]] covers baselines and thresholds.',
    });
    st({
      text: 'Asked "walk me through [[kerberoast|Kerberoasting]]", describe what each system sees: the [[dc|domain controller]] logs every ticket request, but the password guessing happens offline, where county logs do not record it[^t1558].',
      title: 'Kerberoasting at Alder County, step by step (made up)',
      draw: (f) => Seq([['Workstation', 'ws', 'laptop'], ['DC01', 'dc', 'server'], ['Offline GPU', 'gpu', 'chip']], [
        { a: 0, b: 1, label: 'ticket request, RC4' },
        { a: 1, b: 0, label: 'service ticket (4769)', ret: true },
        { a: 0, self: 'repeat for 38 SPNs' },
        { a: 0, b: 2, label: 'copy 38 tickets' },
        { a: 2, self: 'guess offline' },
        { a: 0, b: 1, label: 'log on as svc-sql01' },
      ], f, { gx: 150, rh: 40 }),
      frames: [
        { cap: 'At 02:10 a program on the clerk\'s workstation asks DC01 for a service ticket for svc-sql01 and offers [[rc4|RC4]]. Any user with a valid logon can request a ticket for any [[spn|service principal name]][^t1558].', hl: [0] },
        { cap: 'DC01 returns the ticket, part of which is encrypted with a key derived from svc-sql01\'s password, and logs [[ev4769|event 4769]] with encryption type 0x17[^t1558][^e4769].', hl: [0] },
        { cap: 'The program repeats the request for 38 service accounts in 90 seconds. On DC01 this is the visible part: a burst of RC4 4769 events from one address.', hl: [1, 2, 3] },
        { cap: 'The tickets leave the workstation. From here on, nothing touches the county network.', hl: [] },
        { cap: 'A graphics card guesses the passwords offline. County logs do not record the guessing, so a long password is the only defense at this stage[^t1558].', hl: [] },
        { cap: 'At 04:47 a cracked account logs on: DC01 records a logon ticket request (event 4768) for svc-sql01 from the clerk\'s workstation, a place that account never logs on from.', hl: [4], ms: 3500 },
      ],
      art: { title: 'DC01 Security log (made up)', lang: 'log', body: '02:10:04  4769  jlopez  svc-sql01    0x17\n02:10:05  4769  jlopez  svc-backup   0x17\n02:10:05  4769  jlopez  svc-print    0x17\n...       35 more in 90 seconds, all 0x17\n04:47:31  4768  svc-sql01  from 10.30.4.22' },
    });
    st({
      text: '[[rc4|RC4]] matters because of speed: one RTX 4090 graphics card running [[hashcat]] tests about 3.5 billion RC4 ticket guesses a second but 2.6 million [[aes|AES256]] ones[^hashcat]; drag the password length {len} to see when each falls.',
      title: 'Worst-case time to guess one service-account password on one RTX 4090',
      state: { len: 8, cs: 'alnum' },
      controls: [
        { k: 'len', type: 'range', min: 6, max: 16, step: 1, label: 'Password length', fmt: (v) => v + ' characters' },
        { k: 'cs', type: 'choice', label: 'Made of', options: [['lower', 'lowercase'], ['alnum', 'letters and digits'], ['all', 'all printable']] },
      ],
      calc: (s) => { const n = CHARSETS[s.cs][0] ** s.len; return { trc4: human(n / RC4), taes: human(n / AES) }; },
      draw: (f, s) => {
        const n = CHARSETS[s.cs][0] ** s.len, lg = (t) => Math.max(0.3, Math.log10(Math.max(1, t)) + 0.3);
        return V([
          Bars([{ label: 'RC4 (0x17)', v: lg(n / RC4), text: s.trc4, cls: 'acc' }, { label: 'AES256 (0x12)', v: lg(n / AES), text: s.taes, cls: 'blu' }], { max: 26, width: 150 }),
          T('Log scale: each step is 10 times longer.', { size: 12, cls: 'dim' }),
        ], { gap: 8, align: 'left' });
      },
      cap: (s) => `Trying every ${s.len}-character password made of ${CHARSETS[s.cs][1]} takes **${s.trc4}** against an RC4 ticket and **${s.taes}** against an AES256 one, about 1,357 times longer[^hashcat]. [[attack|ATT&CK]] advises AES instead of RC4 and service-account passwords of "ideally 25+ characters"[^t1558]. A password from a cracking word list falls in seconds either way.`,
      art: { title: 'The arithmetic', lang: 'py', body: (s) => `RC4 = 3478.0e6  # hashcat mode 13100, per second\nAES = 2562.9e3  # hashcat mode 19700, per second\nn = ${CHARSETS[s.cs][0]} ** ${s.len}  # ${CHARSETS[s.cs][1]}\nYEAR = 31557600  # seconds\n\ndef human(s):\n    if s >= 1e6 * YEAR:\n        return "over a million years"\n    units = (("years", YEAR), ("days", 86400),\n             ("hours", 3600), ("minutes", 60))\n    for unit, size in units:\n        if s >= size:\n            return f"{s / size:,.1f} {unit}"\n    return f"{s:.1f} seconds"\n\nprint("RC4:", human(n / RC4))\nprint("AES256:", human(n / AES))\nprint("ratio:", round(RC4 / AES))\n# prints RC4: ${s.trc4}\n# prints AES256: ${s.taes}\n# prints ratio: 1357`, hl: [2] },
    });
    st({
      text: 'Asked how you prioritize vulnerabilities, say which question each number answers: [[cvss|CVSS]] measures severity, [[epss|EPSS]] estimates the chance of exploitation in the next 30 days, and the [[kev|KEV]] catalog records exploitation that has happened; click a row.',
      title: 'Three numbers, three questions (click a row)',
      state: { k: 'cvss' },
      draw: (f, s) => Table([['Number', 'Question it answers', 'Scale'], ...NUMS.map((r) => [{ s: r[1], b: true, set: ['k', r[0]] }, { s: r[2], set: ['k', r[0]] }, { s: r[3], set: ['k', r[0]] }])], { colW: [80, 230, 100], hi: { [NUMS.findIndex((r) => r[0] === s.k) + 1]: 'blu' } }),
      cap: (s) => NUMS.find((r) => r[0] === s.k)[4],
      art: { title: 'One vulnerability record (example values)', lang: 'json', body: '{"cve": "CVE-YYYY-NNNN (example)",\n "cvss": {"version": "4.0", "score": 9.3},\n "epss": {"probability_30_days": 0.02},\n "kev": {"listed": false}}', hl: (s) => [{ cvss: 1, epss: 2, kev: 3 }[s.k]] },
    });
    st({
      text: 'Rank three alerts from one night at Alder County (made up) by clicking them in the order you would work them, then compare with an experienced analyst\'s order, which puts first the alert that two of [[bod|BOD 26-04]]\'s four decision points, internet exposure and [[kev|KEV]] status, mark as most urgent[^bod2604].',
      title: 'Three alerts, one analyst (made up)',
      state: { o: [] },
      controls: [{ type: 'button', label: 'Start over', set: { o: [] } }],
      view: (f, s) => {
        const o = s.o || [];
        const cards = Object.entries(ALERTS).map(([k, a]) => {
          const at = o.indexOf(k), done = at >= 0, nx = done ? o : [...o, k];
          return `<button type="button" data-set="o" data-v="${esc(JSON.stringify(nx))}" style="display:block;width:100%;text-align:left;margin:0 0 6px;padding:8px 10px;border:${done ? 2 : 1}px solid ${done ? 'var(--blu)' : 'var(--line2)'};border-radius:8px;background:var(--card);color:var(--ink);font:inherit;font-size:14px;line-height:1.4;cursor:pointer"><b>${done ? `${at + 1}. ` : ''}${a[0]}.</b> ${a[1]}</button>`;
        }).join('');
        if (o.length < 3) return cards + `<p style="font-size:13.5px;color:var(--ink3);margin:4px 0 0">${o.length ? `Picked ${o.length} of 3.` : 'Click the alert you would work first.'}</p>`;
        const same = o.every((k, i) => k === EXPORDER[i]);
        return cards + `<div style="margin-top:8px;padding:8px 10px;background:var(--card2);border-radius:8px;font-size:14.5px;line-height:1.45"><b>${same ? 'Same order as the expert.' : 'The expert\'s order: ' + EXPORDER.map((k) => ALERTS[k][0]).join(', then ') + '.'}</b>${EXPORDER.map((k, i) => `<div style="margin-top:6px"><b>${i + 1}. ${ALERTS[k][0]}.</b> ${ALERTS[k][2].replace(/\[\^[a-z0-9]+\]/g, '')}</div>`).join('')}</div>`;
      },
      cap: (s) => ((s.o || []).length < 3 ? 'Pick all three, then compare. A good spoken answer gives the order and one reason for each.' : 'In an interview, say the order and one reason for each, as above. Alder County is not bound by [[bod|BOD 26-04]], which covers federal civilian agencies, but CISA urges every organization to prioritize the flaws in its KEV catalog[^kev].'),
      art: { title: 'One way to make the order explicit (example rubric)', lang: 'py', body: '# flags: exposed, KEV, in progress, blocked\nalerts = {\n    "VPN appliance": (1, 1, 1, 0),\n    "RC4 ticket burst": (0, 0, 1, 0),\n    "Quarantined download": (0, 0, 0, 1),\n}\nWEIGHTS = (2, 2, 3, -3)  # example weights\n\ndef score(name):\n    pairs = zip(WEIGHTS, alerts[name])\n    return sum(w * f for w, f in pairs)\n\nranked = sorted(alerts, key=score, reverse=True)\nfor name in ranked:\n    print(score(name), name)\n# prints 7 VPN appliance\n# prints 3 RC4 ticket burst\n# prints -3 Quarantined download' },
    });
    q({
      q: 'An interviewer asks what an EPSS score of 0.05 means. Which answer is right?',
      choices: ['5% of systems running the software are vulnerable.', 'About a 5% chance that exploitation activity for this flaw is seen in the wild in the next 30 days.', 'The flaw is in the top 5% of all flaws by severity.'],
      a: 1,
      why: 'EPSS estimates the probability of exploitation in the wild within the next 30 days; FIRST explains that among many flaws scored about 0.05, exploitation should be seen for about 1 in 20[^epssfaq].',
      hints: ['EPSS says nothing about how many systems are vulnerable; it scores the flaw.', '', 'Severity is CVSS\'s job; EPSS is a probability of exploitation.'],
    });

    // ================================================================
    ch('Incident responder questions');
    st({
      text: 'A common kind of scenario question (this lesson\'s example), "files are encrypted at 2 a.m.; what do you do in the first hour?", has a published answer: [[cisa|CISA]]\'s ransomware checklist says to isolate, power down only what cannot be isolated, then triage, and to "move through the first three steps in sequence"[^stopr].',
      title: 'The first hour at Alder County (made-up times)',
      draw: (f) => Timeline(HOUR.map(([t, s]) => ({ t, s })), { upto: f, on: f, width: 440 }),
      frames: [
        { cap: 'Confirm what is encrypted and open the [[ir|incident response]] plan: the guide\'s first instruction to a victim is to "follow your approved IRP"[^stopr].', hl: [0] },
        { cap: 'Isolate: "If several systems or subnets appear impacted, take the network offline at the switch level," and coordinate by phone so the intruder is not tipped off[^stopr].', hl: [1] },
        { cap: 'Power down only devices you cannot disconnect: the guide warns that doing so loses "potential evidence stored in volatile memory"[^stopr].', hl: [2] },
        { cap: 'Triage against "a predefined critical asset list", and check the backups, because "many ransomware variants attempt to find and subsequently delete or encrypt accessible backups"[^stopr].', hl: [3] },
        { cap: 'Look for [[precursor|precursor malware]] such as QakBot or Emotet: "A ransomware event may be evidence of a previous, unresolved network compromise"[^stopr].', hl: [4] },
        { cap: 'Report to CISA, the [[fbi|FBI]], [[ic3|IC3]] or the Secret Service, keep leaders informed "via regular updates", and "take a system image and memory capture of a sample of affected devices"[^stopr]. A California state agency also reports immediately through [[calcsirs|Cal-CSIRS]][^simm].', hl: [5, 6], ms: 3500 },
      ],
      art: { title: 'Model answer (spoken, about a minute)', lang: 'text', body: 'First I open the incident response plan and confirm which systems are encrypted.\nThen I isolate them: the affected subnets come off at the switch, and we coordinate by phone, not email.\nOnly hosts we cannot disconnect get powered down, because that loses memory evidence.\nI triage against the critical asset list and check that the backups were offline.\nI check EDR and logs for precursor malware and start hunting for how they got in.\nWithin the hour I report to CISA and the FBI and brief the county\'s leaders with a time for the next update.\nThen we image disk and memory on a sample of hosts and save the Security logs.' },
      note: '[[@ransomware]] explains how these intrusions unfold; [[@incident-response]] covers the response plan itself; [[@tabletop]] rehearses a whole incident.',
    });
    st({
      text: 'Expect an interviewer to notice mistakes as well as missing steps (this lesson\'s advice): click each sentence of this candidate\'s answer (made up) to see how an experienced responder would score it.',
      title: 'A candidate\'s answer to the 2 a.m. question (made up; click a sentence)',
      state: { c: 0 },
      view: (f, s) => CRIT.map(([t, ok], i) => {
        const on = s.c === i, col = ok ? 'var(--blu)' : 'var(--acc)';
        return `<button type="button" data-set="c" data-v="${i}" style="display:block;width:100%;text-align:left;margin:0 0 6px;padding:7px 10px;border:${on ? 2 : 1}px solid ${on ? col : 'var(--line2)'};border-radius:8px;background:var(--card);color:var(--ink);font:inherit;font-size:14px;line-height:1.4;cursor:pointer"><b>${i + 1}.</b> ${esc(t)}${on ? ` <b style="color:${col}">${ok ? 'Strong' : 'Weak'}</b>` : ''}</button>`;
      }).join(''),
      cap: (s) => `**${CRIT[s.c][1] ? 'Strong.' : 'Weak.'}** ${CRIT[s.c][2]}`,
      art: { title: 'What the source says', lang: 'text', body: (s) => CRIT[s.c][3] },
    });
    st({
      text: 'A ransomware event "may be evidence of a previous, unresolved network compromise", so a strong answer says where to hunt for the way in; switch on each finding (made up) to see what it changes in the response[^stopr].',
      title: 'Threat-hunt findings at Alder County (made up)',
      state: { vss: true, da: false, rmm: false, rcl: false },
      controls: HUNT.map(([k, l]) => ({ k, type: 'toggle', label: l })),
      draw: (f, s) => Doc('Findings', HUNT.map(([k, l, t]) => (s[k] ? { s: t, cls: 'acc', mono: true } : { s: `${l}: not found`, dim: true })), { width: 400, icon: 'search', tag: HUNT.filter(([k]) => s[k]).length + ' found', tagCls: 'ink' }),
      cap: (s) => { const on = HUNT.filter(([k]) => s[k]); return on.length ? on.map(([, , , w]) => w).join(' ') : 'Nothing found yet. The guide\'s hunting list includes new privileged accounts, unusual VPN logins, misuse of vssadmin.exe and similar tools, remote-management software and exfiltration tools such as Rclone[^stopr].'; },
      art: { title: 'The commands and events behind the findings (made up)', lang: 'log', body: 'Sun 21:05 FS02 new service RemoteSupport\nMon 23:40 FS02 rclone.exe copy D:\\Shares bk:\nTue 01:12 DC01 4728 svc-print > Domain Admins\nTue 02:31 FS02 vssadmin delete shadows /all', hl: (s) => [s.rmm ? 0 : -1, s.rcl ? 1 : -1, s.da ? 2 : -1, s.vss ? 3 : -1].filter((i) => i >= 0) },
    });
    st({
      text: 'Asked "what evidence do you collect first?", name the [[volatility|order of volatility]]: [[rfc|RFC]] 3227 says to "proceed from the volatile to the less volatile", which puts memory before disk and disk before archives[^rfc3227].',
      title: 'RFC 3227\'s example order of volatility',
      draw: (f) => Stages(VOL, { on: [1, 2, 3, 6][f], done: true, bw: 180, perRow: 2 }),
      frames: [
        { cap: 'Memory first: running processes, network connections and decryption keys vanish at power-off. Registers and cache come first in the RFC\'s list, but responders rarely capture them directly.', hl: [1, 2] },
        { cap: 'Temporary file systems next: they are often cleared at reboot.', hl: [3] },
        { cap: 'Then the disk, as a full forensic image rather than a copy of selected files.', hl: [4] },
        { cap: 'Remote logs, the physical setup and archives change slowest, so they come last; a remote log server also keeps what the intruder deleted locally.', hl: [5, 6, 7], ms: 3500 },
      ],
      art: { title: 'RFC 3227, section 2.1 (verbatim)', lang: 'text', body: 'When collecting evidence you should proceed from the volatile to the less volatile. Here is an example order of volatility for a typical system.\n- registers, cache\n- routing table, arp cache, process table, kernel statistics, memory\n- temporary file systems\n- disk\n- remote logging and monitoring data that is relevant to the system in question\n- physical configuration, network topology\n- archival media' },
    });
    st({
      text: 'Asked "whom do you call?", name the partners in [[cisa|CISA]]\'s ransomware guide, which asks organizations to fill in a contact table before an incident and to report to CISA or the [[fbi|FBI]]; click a partner[^stopr].',
      title: 'Whom to call (click one)',
      state: { p: 'cisa' },
      draw: (f, s) => {
        const bx = (p) => Box(p[1], { w: 124, h: 46, wrap: 110, size: 12.5, set: ['p', p[0]], cls: s.p === p[0] ? 'blu' : '' });
        const rows = [];
        for (let i = 0; i < CONTACTS.length; i += 3) rows.push(H(CONTACTS.slice(i, i + 3).map(bx), { gap: 10 }));
        return V(rows, { gap: 10, align: 'left' });
      },
      cap: (s) => CONTACTS.find((p) => p[0] === s.p)[2],
      art: { title: 'The guide\'s Table 1, rows to fill in before an incident', lang: 'text', body: 'Contact | 24x7 contact | Roles\nIT/IT Security Team – Centralized Cyber\n  Incident Reporting\nDepartmental or Elected Leaders\nState and Local Law Enforcement\nFusion Center\nManaged/Security Service Providers\nCyber Insurance', hl: (s) => [{ fusion: 5, ins: 7 }[s.p] ?? -1].filter((i) => i >= 0) },
      note: '[[@who-does-what]] maps which agency does what in California.',
    });
    q({
      q: 'The county administrator asks you at 3 a.m.: "Should we pay?" Answer in three sentences.',
      a: 'That decision belongs to county leadership with county counsel, not to the response team, and the FBI does not support paying, because payment "doesn\'t guarantee you or your organization will get any data back" and encourages more attacks[^ic3]. Before anyone decides, we will ask federal law enforcement whether a decryptor exists for this variant and confirm what the offline backups can restore[^stopr]. I will bring the list of affected systems and a restore estimate by 6 a.m.',
      why: 'The answer gives the bottom line, the evidence and a next step with a time, and it keeps the decision with the people who own it.',
    });

    // ================================================================
    ch('Threat intelligence questions');
    st({
      text: '"How confident are you, and why?" tests whether you keep two things apart: how likely the event is, in fixed words such as "likely" for 55–80%, and how strong your evidence is; drag the probability {p} and switch the evidence[^icd203].',
      title: 'ICD 203 likelihood words, and the two sentences they produce',
      state: { p: 70, two: true, direct: false, assume: false },
      controls: [
        { k: 'p', type: 'range', min: 1, max: 99, step: 1, label: 'Your probability estimate', fmt: (v) => v + '%' },
        { k: 'two', type: 'toggle', label: 'Two independent sources agree' },
        { k: 'direct', type: 'toggle', label: 'You examined the logs yourself' },
        { k: 'assume', type: 'toggle', label: 'Rests on an untested assumption' },
      ],
      calc: (s) => { const i = icdOf(s.p), sc = (s.two ? 1 : 0) + (s.direct ? 1 : 0) - (s.assume ? 1 : 0); return { term: ICD[i][0], rng: `${String(ICD[i][2]).padStart(2, '0')}–${String(ICD[i][3]).padStart(2, '0')}%`, conf: sc >= 2 ? 'high' : sc === 1 ? 'moderate' : 'low', row: i }; },
      draw: (f, s) => V([
        Table([['Likelihood words', 'Alternative', 'Range'], ...ICD.map(([a, b, lo, hi]) => [a, b, { s: `${String(lo).padStart(2, '0')}–${String(hi).padStart(2, '0')}%`, mono: true }])], { colW: [150, 140, 80], hi: { [s.row + 1]: 'blu' } }),
        Doc('Your two sentences', [`We assess it is ${s.term} (${s.rng}) that GreyHeron Front also attacked Pine Hollow.`, `We have ${s.conf} confidence in this judgment.`], { width: 380, icon: 'doc' }),
      ], { gap: 12, align: 'left' }),
      cap: (s) => `[[icd203|ICD 203]] says products "must not combine a confidence level and a degree of likelihood" in the same sentence, because likelihood describes the event and confidence describes the basis for the judgment[^icd203]. The confidence rule here (count the evidence, subtract untested assumptions) is this lesson's example, not ICD 203's; now it gives **${s.conf}**. The ranges overlap at their edges in ICD 203 itself. GreyHeron Front and Pine Hollow are made up, from the tabletop scenario.`,
      art: { title: 'The mapping in code', lang: 'py', body: (s) => `ICD = [("almost no chance", 1, 5),\n       ("very unlikely", 5, 20),\n       ("unlikely", 20, 45),\n       ("roughly even chance", 45, 55),\n       ("likely", 55, 80),\n       ("very likely", 80, 95),\n       ("almost certain", 95, 99)]\np = ${s.p}  # your estimate, in percent\nterm = next(w for w, lo, hi in ICD\n            if lo <= p <= hi)\n# example rule: evidence minus assumptions\nscore = ${s.two ? 1 : 0} + ${s.direct ? 1 : 0} - ${s.assume ? 1 : 0}\nif score >= 2:\n    conf = "high"\nelif score == 1:\n    conf = "moderate"\nelse:\n    conf = "low"\nprint(term)\nprint(conf)\n# prints ${s.term}\n# prints ${s.conf}`, hl: [7, 11] },
      note: '[[@tradecraft]] covers analytic standards and how to write an assessment.',
    });
    st({
      text: '[[icd203|ICD 203]] asks analysts to separate "underlying intelligence information" from "assumptions and judgments"; click each sentence of this assessment (made up) to mark it, then switch on the answers[^icd203].',
      title: 'Mark each sentence: information, judgment or assumption',
      state: { m: '.......', chk: false },
      controls: [{ k: 'chk', type: 'toggle', label: 'Show the answers' }, { type: 'button', label: 'Clear marks', set: { m: '.......', chk: false } }],
      view: (f, s) => {
        const col = { i: 'var(--blu)', j: 'var(--acc)', a: 'var(--ink)', '.': 'var(--line2)' };
        return FJ.map(([ans, t], k) => {
          const mk = s.m[k], nm = s.m.slice(0, k) + FJNEXT[mk] + s.m.slice(k + 1), right = mk === ans;
          const tag = mk === '.' ? 'click to mark' : FJNAME[mk];
          const chk = s.chk ? ` <b style="color:${right ? 'var(--blu)' : 'var(--acc)'}">${right ? '✓' : '✗ ' + FJNAME[ans]}</b>` : '';
          return `<button type="button" data-set="m" data-v="${esc(JSON.stringify(nm))}" style="display:block;width:100%;text-align:left;margin:0 0 6px;padding:7px 10px;border:${mk === '.' ? 1 : 2}px solid ${col[mk]};border-radius:8px;background:var(--card);color:var(--ink);font:inherit;font-size:14px;line-height:1.4;cursor:pointer"><span class="mono" style="font-size:12px;color:${mk === '.' ? 'var(--ink3)' : col[mk]}">${k + 1}. ${tag}</span>${chk}<br>${esc(t)}</button>`;
        }).join('');
      },
      calc: (s) => ({ right: FJ.filter(([a], k) => s.m[k] === a).length, marked: [...s.m].filter((c) => c !== '.').length }),
      cap: (s) => (s.chk ? `You marked ${s.right} of 7 sentences as an analyst following ICD 203 would. Sentences 1, 2 and 5 report information (5 comes from another source and is still information). Sentence 3 is an assumption, which ICD 203 asks products to state explicitly. Sentences 4, 6 and 7 are judgments, and their words ("almost certainly", "probably", "likely") carry the likelihood[^icd203].` : `Click a sentence to cycle its mark: information, judgment, assumption, none. You have marked ${s.marked} of 7.`),
      art: { title: 'ICD 203, analytic standard 3 (verbatim)', lang: 'text', body: 'Analytic products should clearly distinguish statements that convey underlying intelligence information used in analysis from statements that convey assumptions or judgments. Assumptions are defined as suppositions used to frame or support an argument; assumptions affect analytic interpretation of underlying intelligence information. Judgments are defined as conclusions based on underlying intelligence information, analysis, and assumptions. Products should state assumptions explicitly when they serve as the linchpin of an argument or when they bridge key information gaps.' },
    });
    st({
      text: '[[ach|Analysis of competing hypotheses]] answers "how do you avoid jumping to conclusions?": test every piece of evidence against every hypothesis, and favor the hypothesis with the least evidence against it; switch evidence on and off to see which items decide[^heuer].',
      title: 'Who changed the chlorine setpoint? An ACH matrix (made-up judgments)',
      state: { e1: true, e2: true, e3: true, e4: false },
      controls: ACH.map(([k, t]) => ({ k, type: 'toggle', label: { e1: 'Default VNC password', e2: 'Second district hit', e3: 'Exaggerated posts', e4: 'PLC logic edited' }[k] })),
      calc: (s) => { const inc = HYP.map((h, j) => ACH.filter(([k, , v]) => s[k] && v[j] === 'I').length); const best = Math.min(...inc); return { inc, lead: HYP.filter((h, j) => inc[j] === best) }; },
      draw: (f, s) => {
        const cell = (v, on) => ({ s: { C: 'fits', I: 'against', N: 'neutral' }[v], cls: !on ? 'off' : v === 'I' ? 'acc' : '', b: v === 'I' && on });
        return Table([['Evidence', ...HYP], ...ACH.map(([k, t, v]) => [{ s: t, cls: s[k] ? '' : 'off' }, ...v.map((x) => cell(x, s[k]))]), [{ s: 'Evidence against', b: true }, ...s.inc.map((n) => ({ s: String(n), b: true, mono: true }))]], { colW: [160, 90, 90, 70], size: 12 });
      },
      cap: (s) => `With this evidence, ${s.lead.length === 3 ? 'every hypothesis has the same amount of evidence against it' : s.lead.length === 2 ? 'two hypotheses tie for the least evidence against them: ' + s.lead.map((h) => h.toLowerCase()).join(' and ') : 'the hypothesis with the least evidence against it is ' + s.lead[0].toLowerCase()}. The default password fits all three hypotheses, so in Heuer\'s term it does not have "diagnosticity"; he tells analysts to try to disprove hypotheses rather than prove them[^heuer]. The [[plc|PLC]] edit is diagnostic: the 2025 [[hacktivist]] advisory describes changes made through [[hmi|HMI]] screens[^aa25343], while the 2026 PLC advisory describes edited PLC logic[^aa26097].`,
      art: { title: 'Counting evidence against each hypothesis', lang: 'py', body: (s) => `hyp = ["hacktivist", "state", "insider"]\n# C = fits, I = against, N = neutral\nmatrix = {\n${ACH.map(([k, t, v]) => `    "${k}": "${v.join('')}",  # ${s[k] ? 'used' : 'off'}`).join('\n')}\n}\nused = [${ACH.filter(([k]) => s[k]).map(([k]) => `"${k}"`).join(', ')}]\nagainst = [0, 0, 0]\nfor e in used:\n    for j, mark in enumerate(matrix[e]):\n        if mark == "I":\n            against[j] += 1\nfor h, n in zip(hyp, against):\n    print(h, n)\n# prints hacktivist ${s.inc[0]}\n# prints state ${s.inc[1]}\n# prints insider ${s.inc[2]}` },
    });
    st({
      text: 'Asked "how would you pivot from one [[ip|IP address]]?", walk the [[diamond|Diamond Model]]: every intrusion event has an adversary, a capability, infrastructure and a victim, and one known corner leads to the others[^diamond].',
      title: 'Pivoting from one address in the tabletop scenario (made up)',
      draw: (f) => {
        const on = [[], ['inf'], ['inf', 'vic'], ['vic', 'cap'], ['cap', 'inf', 'adv']][f];
        const nodes = Object.fromEntries(DIAM.map(([id, at, icon, label, sub]) => [id, { at, icon, label, sub, cls: on.includes(id) ? (on[on.length - 1] === id ? 'acc' : 'blu') : '' }]));
        const L = (a, b) => ({ a, b, plain: true, cls: on.includes(a) && on.includes(b) ? 'acc' : '' });
        return Net({ nodes, links: [L('adv', 'inf'), L('adv', 'cap'), L('inf', 'vic'), L('cap', 'vic'), L('inf', 'cap')] }, { cw: 150, rh: 86 });
      },
      frames: [
        { cap: 'The model\'s first axiom: "For every intrusion event there exists an adversary taking a step towards an intended goal by using a capability over infrastructure against a victim to produce a result"[^diamond].', hl: [] },
        { cap: 'Start from what you have: the router log at Alder Valley shows [[vnc|VNC]] sessions from 203.0.113.45 (infrastructure).', hl: [0, 1] },
        { cap: 'Infrastructure to victims: ask partners to search their logs for the address. Pine Hollow finds the same sessions, so there are at least two victims.', hl: [2, 3] },
        { cap: 'Victims to capability: both intrusions used VNC with a default password and changed a chlorine setpoint; that combination becomes a detection other utilities can run.', hl: [4, 5] },
        { cap: 'Capability and infrastructure to adversary: the persona claims the attack, but a claim is not attribution; state the judgment with its likelihood and your confidence.', hl: [6, 7], ms: 3500 },
      ],
      art: { title: 'The analyst\'s pivot notes (made up)', lang: 'text', body: 'Start: 203.0.113.45 in Alder Valley router log\n  VNC sessions 03:09-03:16\nPivot 1: partners search for 203.0.113.45\n  -> match in Pine Hollow\'s router log\nPivot 2: both victims: default VNC password\n  and a lowered chlorine setpoint\nPivot 3: "GreyHeron Front" claims the attack\n  -> no independent link yet' },
      note: '[[@tabletop]] plays this scenario from the utility\'s side.',
    });
    st({
      text: '"Why not just block the [[ip|IP address]]?" is answered by the [[pyramid|Pyramid of Pain]]: blocking a hash or an address costs the intruder little, while detecting its tactics, techniques and procedures forces it to change how it works; click a level[^pyramid].',
      title: 'The Pyramid of Pain (click a level)',
      state: { lv: 'ip' },
      draw: (f, s) => V(PYR.map(([k, n], i) => Box(n, { w: 150 + i * 54, h: 32, size: 12.5, set: ['lv', k], cls: s.lv === k ? 'blu' : '' })), { gap: 4 }),
      cap: (s) => { const p = PYR.find((x) => x[0] === s.lv); return `**${p[1]}.** ${p[2]} Bianco orders the levels from hash values at the bottom to [[ttp|TTPs]] at the top[^pyramid].`; },
      art: { title: 'A detection at the TTP level, in Sigma', lang: 'yaml', body: 'title: Shadow copies deleted with vssadmin\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    Image|endswith: \'\\vssadmin.exe\'\n    CommandLine|contains|all:\n      - \'delete\'\n      - \'shadows\'\n  condition: selection\nlevel: high' },
      note: 'The [[sigma|Sigma]] rule catches the behavior whatever address or file hash the intruder uses next. [[@detection]] covers detection engineering.',
    });
    q({
      q: 'Alder County IT receives a report marked TLP:AMBER+STRICT. Can it forward the report to the school districts whose networks it monitors and secures?',
      choices: ['Yes: under TLP, organizations it serves count as its clients.', 'No: AMBER+STRICT limits sharing to the receiving organization; ask the source for permission first.', 'Yes, if the source\'s name is removed first.'],
      a: 1,
      why: 'FIRST: TLP:AMBER allows sharing "within their organization and its clients", but "TLP:AMBER+STRICT restricts sharing to the organization only"[^tlp].',
      hints: ['That is true of plain TLP:AMBER, which includes clients; the STRICT label removes them.', '', 'Removing the source\'s name does not change the label; the restriction applies to the information.'],
    });
    q({
      q: 'An official asks: "Is GreyHeron Front Iranian?" You have one vendor report linking the persona to Iran and no evidence of your own. Answer in two sentences.',
      a: 'One vendor assesses that the persona is linked to Iran, and we have not been able to confirm it, so we would call the link a roughly even chance at most. We have low confidence in that judgment because it rests on a single source; matching infrastructure or a second independent report would raise it.',
      why: 'Likelihood and confidence sit in separate sentences, as ICD 203 requires, and the answer says what evidence would change the judgment[^icd203].',
    });

    // ================================================================
    ch('OT security questions');
    st({
      text: 'A common [[ot|OT]] question (this lesson\'s advice), "how is OT security different from IT security?", has a short answer from [[nist|NIST]]: in OT, "human safety is paramount, followed by protection of the process"; click a category to compare IT and OT[^sp80082].',
      title: 'IT and OT compared, from NIST SP 800-82r3 Table 1',
      state: { c: 'risk' },
      controls: [{ k: 'c', type: 'choice', label: 'Category', options: ITOT.map((r) => [r[0], r[1]]) }],
      draw: (f, s) => { const r = ITOT.find((x) => x[0] === s.c); return Table([[{ s: r[1], b: true }, ''], [{ s: 'IT', b: true }, r[2]], [{ s: 'OT', b: true }, { s: r[3], cls: 'acc' }]], { colW: [50, 330] }); },
      cap: (s) => `${ITOT.find((x) => x[0] === s.c)[4]} The quotes come from [[sp80082|SP 800-82r3]]'s table of typical IT and OT differences[^sp80082].`,
      art: { title: 'SP 800-82r3, executive summary (verbatim)', lang: 'text', body: 'OT security objectives typically prioritize integrity and availability, followed by confidentiality, but also must consider safety as an overarching priority.' },
      note: '[[@ics-basics]] explains how a control system works; [[@ot-defense]] covers the defenses.',
    });
    st({
      text: '"Why not run a vulnerability scan on the plant network?" [[nist|NIST]] warns that active scans "may cause device instability or interfere with the device process state"; pick a discovery method to compare what it finds and what it risks[^sp80082].',
      title: 'Ways to find the devices on an OT network',
      state: { m: 'passive' },
      controls: [{ k: 'm', type: 'choice', label: 'Method', options: [['passive', 'Passive'], ['safe', '"Safe" active'], ['outage', 'Active, in an outage'], ['live', 'Active, while running']] }],
      draw: (f, s) => { const r = SCAN[s.m]; return Table([[{ s: 'Method', b: true }, { s: r[0], b: true }], ['Finds', r[1]], ['Misses', r[2]], ['Risk', { s: r[3], cls: s.m === 'live' ? 'acc' : '' }], ['When', r[4]]], { colW: [70, 320] }); },
      cap: (s) => (s.m === 'live' ? 'NIST asks owners to "exercise extreme caution when permitting active scanning on an operational network" and to schedule active scans "during planned OT outages whenever possible"[^sp80082].' : s.m === 'passive' ? 'NIST says [[passive|passive scanning]] systems "do not introduce any additional traffic to the network", but they miss devices that are "not actively communicating", and a passive scan "will often take days to complete"[^sp80082].' : s.m === 'safe' ? 'NIST: some OT tools first learn about devices passively, then use "device-specific communication" to ask for more[^sp80082].' : 'An outage removes the risk to the running process; NIST recommends scheduling active scans then "whenever possible"[^sp80082].'),
      art: { title: 'SP 800-82r3, appendix E.2.3 (verbatim)', lang: 'text', body: 'Active network scans are a form of network discovery that directly probe the network for attached devices. Systems that employ active scanning introduce traffic to the network and will directly interact with the devices within the scan\'s scope. OT network owners should exercise extreme caution when permitting active scanning on an operational network due to device sensitivity on the target network. Active scans may cause device instability or interfere with the device process state, potentially impacting safety and integrity. Active scans should be scheduled to occur during planned OT outages whenever possible.' },
    });
    st({
      text: 'Asked "what would you do first at a small water utility?", give the five mitigations that [[cisa|CISA]], the [[fbi|FBI]], the Environmental Protection Agency and the Department of Energy published in May 2025; switch each one on to see which attack paths it closes[^otmit].',
      title: 'Attack paths into a small water plant (example)',
      state: { inet: true, pw: false, remote: false, seg: false, manual: false },
      controls: PATHS.map(([k]) => ({ k, type: 'toggle', label: { inet: 'Off the internet', pw: 'No default passwords', remote: 'Secure remote access', seg: 'Segment IT and OT', manual: 'Practice manual operation' }[k] })),
      calc: (s) => ({ open: PATHS.slice(0, 4).filter(([k]) => !s[k]).length }),
      draw: (f, s) => Table([['Attack path or outcome', 'Status'], ...PATHS.map(([k, p]) => [p, k === 'manual' ? { s: s.manual ? 'water keeps flowing' : 'not practiced', cls: s.manual ? 'blu' : 'acc', b: true } : { s: s[k] ? 'closed' : 'open', cls: s[k] ? 'blu' : 'acc', b: true }])], { colW: [250, 130] }),
      cap: (s) => `${s.open ? `${s.open} of 4 attack paths still open.` : 'All four attack paths closed.'} The fact sheet notes that internet-connected [[ot|OT]] devices "are quickly found by searching for open ports on public IP ranges", and it asks for remote access through a [[vpn|VPN]] with phishing-resistant [[mfa|MFA]][^otmit]. The fifth mitigation does not close a path: it keeps water flowing when something gets through. In 2025, hacktivists reached water-plant [[hmi|HMIs]] by exactly the first two paths[^aa25343].`,
      art: { title: 'The fact sheet\'s five mitigations, as a checklist', lang: 'text', body: (s) => PATHS.map(([k, , m]) => `[${s[k] ? 'x' : ' '}] ${m}`).join('\n'), hl: (s) => PATHS.map(([k], i) => (s[k] ? -1 : i)).filter((i) => i >= 0) },
      note: '[[@tabletop]] plays out an intrusion that used the first two paths.',
    });
    st({
      text: '"Where does the HMI sit?" is a [[purdue|Purdue model]] question: an [[hmi|HMI]] for one process sits at Level 2, [[plc|PLCs]] at Level 1, and [[sans|SANS]] writes that direct internet access "should not extend below" Level 4; click a level[^purdue].',
      title: 'The Purdue model, with the tabletop\'s water plant (click a level)',
      state: { lv: '2' },
      draw: (f, s) => V(PURDUE.map(([k, n]) => Box(n, { w: 300, h: 32, size: 12.5, set: ['lv', k], cls: s.lv === k ? 'blu' : k === 'dmz' ? 'ghost' : '' })), { gap: 4 }),
      cap: (s) => { const p = PURDUE.find((x) => x[0] === s.lv); return `**${p[1]}.** ${p[2]}[^purdue]`; },
      art: { title: 'Alder Valley North Plant by level (made up)', lang: 'log', body: 'Level 4  district office PCs, email\nDMZ      none: no IT/OT DMZ at this plant\nLevel 3  none: one small plant\nLevel 2  HMI workstation 10.20.1.15\nLevel 1  PLC 10.20.1.30, skid panel\nLevel 0  dosing pump, chlorine analyzer', hl: (s) => [{ 4: 0, dmz: 1, 3: 2, 2: 3, 1: 4, 0: 5 }[s.lv] ?? -1].filter((i) => i >= 0) },
      note: 'In the tabletop scenario a cellular router connected the internet straight to Level 2, bypassing the upper levels and the [[dmz|DMZ]].',
    });
    q({
      q: 'An intruder switches off a water plant\'s low-chlorine alarm. Which ATT&CK for ICS tactic is that?',
      choices: ['Impair Process Control', 'Inhibit Response Function', 'Evasion'],
      a: 1,
      why: 'In Inhibit Response Function, "the adversary is trying to prevent your safety, protection, quality assurance, and operator intervention functions from responding to a failure, hazard, or unsafe state", and ATT&CK for ICS lists Alarm Suppression under it[^attackics].',
      hints: ['Impair Process Control covers changing the process itself, such as lowering the chlorine setpoint; switching off the alarm stops the response to it.', '', 'Evasion is about avoiding detection by defenders, not about stopping the plant\'s alarms and safety functions.'],
    });

    // ================================================================
    ch('Writing questions');
    st({
      text: 'A writing exercise may hand you a vague paragraph to rewrite (this lesson\'s example): put the bottom line first, replace vague words with times and numbers, and end with the action and the next update; [[icd203|ICD 203]] likewise asks for the main message up front[^icd203].',
      title: 'Rewriting a paragraph for the county administrator (made up)',
      draw: (f) => (f === 0
        ? Doc('Before', VAGUE.map((t) => ({ s: t, cls: 'acc' })), { width: 420, icon: 'doc', tag: VAGUE.join(' ').split(/\s+/).length + ' words', tagCls: 'acc' })
        : Doc('After', BLUF.map((t, i) => (i < f ? { s: t, cls: i === f - 1 ? 'blu' : '', b: i === 0 } : { s: t, dim: true })), { width: 420, icon: 'doc', tag: BLUF.join(' ').split(/\s+/).length + ' words', tagCls: 'blu' })),
      frames: [
        { cap: 'The original says nothing a reader can act on: "several days", "a variety of activity", "some indications", "certain accounts", "in some way".', hl: [1] },
        { cap: 'Bottom line first, in one sentence: who, what, when and why it matters. [[icd203|ICD 203]] asks for "a clear main analytic message up front"[^icd203].', hl: [4] },
        { cap: 'Then the evidence, with the time, the place and the number.', hl: [5] },
        { cap: 'Then what has been done and what the reader should do.', hl: [6] },
        { cap: 'End with when the next update comes, so readers do not chase you for one.', hl: [7], ms: 3500 },
      ],
      art: { title: 'The two versions', lang: 'text', body: 'BEFORE\n' + VAGUE.join(' ') + '\n\nAFTER\n' + BLUF.join('\n') },
    });
    st({
      text: 'Compare three versions of the same note by how many words come before the main point; a reader who stops after one sentence should already know what happened and what to do.',
      title: 'Words before the main point, in three versions',
      state: { v: 'long' },
      controls: [{ k: 'v', type: 'choice', label: 'Version', options: [['vague', 'Vague original'], ['bluf', 'BLUF'], ['long', 'Background first']] }],
      calc: (s) => { const t = VERS[s.v][1]; return { words: t.join(' ').split(/\s+/).length, before: wordsBefore(t) }; },
      draw: (f, s) => Bars(Object.entries(VERS).map(([k, [n, t]]) => { const b = wordsBefore(t); return { label: n, v: b ?? t.join(' ').split(/\s+/).length, text: b == null ? 'never stated' : b + ' words', cls: k === s.v ? (b === 0 ? 'blu' : 'acc') : 'off' }; }), { max: 80, width: 150 }),
      cap: (s) => (s.before == null ? `The vague original runs ${s.words} words and never states the main point.` : s.before === 0 ? `The [[bluf|BLUF]] version states the main point in its first sentence; the whole note is ${s.words} words.` : `The background-first version makes the reader get through ${s.before} words of Kerberos background before the main point; the facts are the same.`),
      art: { title: 'Counting words before the main point', lang: 'py', body: (s) => { const t = VERS[s.v][1], i = t.findIndex((x) => x.includes(MAIN)); return `# words per sentence, ${VERS[s.v][0].toLowerCase()}\nwords = [${t.map((x) => x.split(/\s+/).length).join(', ')}]\nmain = ${i < 0 ? 'None' : i}  # sentence that says what happened\nif main is None:\n    print("main point never stated")\nelse:\n    before = sum(words[:main])\n    print(before, "words before the point")\n# prints ${s.before == null ? 'main point never stated' : s.before + ' words before the point'}`; } },
    });
    q({
      q: 'Write a three-sentence note to the county CIO about the VPN alert from chapter 2 (new admin account at 03:16 after a request matching a KEV exploit).',
      a: 'An intruder probably took control of the county\'s internet-facing VPN appliance at 03:14 today by exploiting a flaw that CISA lists as actively exploited, and created an administrator account at 03:16. We have taken the appliance offline, disabled the new account and saved its logs, and remote staff are using the backup connection until the vendor\'s fix is installed. Next update: 11 a.m., after we check whether the intruder moved beyond the appliance.',
      why: 'The first sentence alone tells the CIO what happened and how sure we are; the second says what was done; the third gives the next update.',
    });

    // ================================================================
    ch('Questions about the job itself', { detail: true });
    st({
      text: 'State cyber jobs come with conditions an interviewer may ask about: a 2024 state threat intelligence posting required a SECRET [[clearance|clearance]], a [[form700|Form 700]], a driver\'s license and readiness for emergency deployments; click one to read the posting\'s words[^jc436954].',
      title: 'Conditions in one state cyber job posting (click one)',
      state: { c: 'clr' },
      draw: (f, s) => V(COND.map(([k, n]) => Box(n, { w: 260, h: 34, size: 13, set: ['c', k], cls: s.c === k ? 'blu' : '' })), { gap: 6 }),
      cap: (s) => { const c = COND.find((x) => x[0] === s.c); return `**${c[1]}.** ${c[2]}[^jc436954] Be ready to say plainly whether you can meet it.`; },
      art: { title: 'From posting JC-436954 (verbatim)', lang: 'text', body: (s) => COND.find((x) => x[0] === s.c)[3] },
      note: 'The posting\'s own duty statement (position 163-420-1414, working title Cyber Threat All Source Analyst) adds that the analyst may be sent to the State Operations Center or a Joint Field Office during an emergency[^duty]. [[@certifications]] covers which certifications state postings name.',
    });
    q({
      q: 'A panel asks: "You do not hold a clearance yet. Is that a problem?" Answer in two sentences, using the posting.',
      a: 'The posting asks candidates to apply for the SECRET clearance after hire and to be able to obtain and maintain it, so not holding one today does not rule me out, although it lists a recent active clearance as a desirable qualification[^jc436954]. I am ready to complete the background investigation forms in my first week.',
      why: 'It answers the question in the first clause, cites the posting\'s own condition and ends with an action.',
    });
  },
});
