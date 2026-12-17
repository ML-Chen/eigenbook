// Defending control systems: five controls first, zones and conduits, remote access, monitoring, logic integrity, incident response.
LESSON({
  id: 'ot-defense',
  track: 'ot',
  title: 'Defending control systems',
  minutes: 40,
  card: 'Five controls that block the common attacks, zones and conduits on a water district you can rewire, and how to keep water flowing when the network must be cut.',
  summary: 'Five basic controls block the attacks that hit control systems in 2026. Zones and conduits decide which paths an attacker can still use, monitoring shows when someone uses one, and practiced manual operation keeps the water flowing when everything else fails.',
  keyPoints: [
    'Five controls come first: take controllers off the internet, change default passwords, put remote access behind MFA, separate office and plant networks, and practice running by hand. CISA, FBI, EPA and DOE list exactly these five[^cisa_pm].',
    'Draw the plant as [[zone|zones]] joined by [[conduit|conduits]], the only connections allowed between zones; each conduit you remove deletes every attack path that ran through it[^isa_qs].',
    'Remote access belongs behind one gateway with MFA and a [[jumphost|jump host]], opened only for approved work; the 2026 PLC advisory adds: never expose a controller directly, and keep Rockwell key switches in RUN[^aa26].',
    '[[insm|Passive monitoring]] watches a copy of plant traffic for program downloads, mode changes and writes from unexpected computers; only 13% of organizations in SANS\'s 2026 survey said they had full IT/OT visibility[^sans26].',
    'Plan to run isolated: CISA and partners ask operators to be able to cut vital systems off from all other networks for 3 months, yet only 15% of SANS respondents say they can run critical operations by hand for more than 48 hours[^cif_iso][^sans26].',
  ],
  defs: {
    ews: ['engineering workstation', 'computer', 'The computer engineers use to write, download and change PLC programs with the vendor\'s software, such as Rockwell Studio 5000. Whoever controls it can reprogram every controller it reaches.'],
    zone: ['zone', 'architecture', 'In ISA/IEC 62443, a group of devices with the same security requirements, protected as one unit. Example: all PLCs at a utility\'s pump stations.'],
    conduit: ['conduit', 'architecture', 'In ISA/IEC 62443, the grouped communication channels allowed between zones, under one set of security rules, usually enforced by a firewall. Example: SCADA servers polling pump-station PLCs on port 44818 and nothing else.'],
    dmz: ['DMZ', 'architecture', 'Demilitarized zone: a small network between the office and the plant where data and remote sessions stop and are handed over, so no connection crosses straight through. Example: a copy of the plant historian that office staff read reports from.'],
    jumphost: ['jump host', 'device', 'A hardened computer in the DMZ that remote users log in to first; from there they reach plant systems, and the session can be recorded. Example: vendors log in to `jump01` with MFA, then open a remote desktop to one HMI.'],
    iec62443: ['ISA/IEC 62443', 'standard', 'The international series of standards for securing industrial automation and control systems, written by the ISA99 committee and IEC. It defines zones and conduits, seven foundational requirements and security levels 1 to 4.'],
    sl: ['security level', 'standard', 'In ISA/IEC 62443, how strong an attacker a zone or conduit is built to resist, from SL 1 (casual or accidental violation) to SL 4 (sophisticated means, extended resources, high motivation).'],
    insm: ['passive monitoring', 'practice', 'Watching a copy of network traffic, taken from a switch mirror port or a network tap, with a sensor that understands industrial protocols. The sensor sends nothing to the controllers. NERC calls it internal network security monitoring (INSM).'],
    mirror: ['mirror port', 'device', 'A switch port that receives a copy of the traffic on other ports (Cisco calls it SPAN). A monitoring sensor plugged into it sees plant traffic without sitting in its path.'],
    keyswitch: ['key switch', 'device', 'A physical switch on many PLCs with positions such as RUN, REM (remote) and PROG. On a Rockwell Logix controller in RUN, program downloads, online edits and mode changes from software are refused.'],
    projfile: ['project file', 'PLC data', 'The file that holds a PLC\'s whole program and settings (an .ACD file for Rockwell Logix). Engineering software uploads it, edits it and downloads it back.'],
    tag: ['tag', 'PLC data', 'A named variable in a controller\'s memory, such as `PUMP2_RUN` or `HI_ALARM_SP`. Writing a tag changes what the controller does without changing its program.'],
    apn: ['private APN', 'network', 'A private access point name: a cellular data network that a carrier provides to one customer\'s devices only, so field modems get private addresses and cannot be reached from the internet.'],
    nercip: ['NERC CIP', 'regulation', 'Critical Infrastructure Protection standards: mandatory cybersecurity rules for the North American bulk power system, written by NERC and approved by FERC. Example: CIP-015 requires monitoring inside trusted network zones.'],
    cifortify: ['CI Fortify', 'program', 'A CISA initiative launched in May 2026 that asks critical infrastructure operators to prepare to isolate vital systems, keep delivering service without telecommunications, internet, vendors or service providers, and recover compromised systems while isolated.'],
  },
  sources: {
    cisa_pm: { t: 'Primary Mitigations to Reduce Cyber Threats to Operational Technology', by: 'CISA, FBI, EPA, DOE', d: '2025-05-06', u: 'https://www.cisa.gov/resources-tools/resources/primary-mitigations-reduce-cyber-threats-operational-technology' },
    aa26: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A, updated July 22, 2026)', by: 'FBI, CISA, NSA, EPA, DOE, CNMF, Treasury', d: '2026-07-22', u: 'https://www.ic3.gov/CSA/2026/260722.pdf' },
    isa_qs: { t: 'Quick Start Guide: An Overview of the ISA/IEC 62443 Standards', by: 'ISA Global Cybersecurity Alliance', d: '2025-06', u: 'https://www.isa.org/documents/d/isa-public/isagca-quick-start-guide' },
    cisa_inv: { t: 'Foundations for OT Cybersecurity: Asset Inventory Guidance for Owners and Operators', by: 'CISA, EPA, NSA, FBI and international partners', d: '2025-08-13', u: 'https://www.cisa.gov/resources-tools/resources/foundations-ot-cybersecurity-asset-inventory-guidance-owners-and-operators' },
    ncsc_conn: { t: 'Secure connectivity principles for Operational Technology (OT)', by: 'UK NCSC with ASD\'s ACSC, Cyber Centre, CISA, FBI, BSI, NCSC-NL, NCSC-NZ', d: '2026-01-15', u: 'https://www.cyber.gov.au/business-government/secure-design/operational-technology-environments/secure-connectivity-principles-for-operational-technology' },
    cif_news: { t: 'CISA Unveils New Initiative to Fortify America\'s Critical Infrastructure', by: 'CISA', d: '2026-05-05', u: 'https://www.cisa.gov/news-events/news/cisa-unveils-new-initiative-fortify-americas-critical-infrastructure' },
    cif_page: { t: 'CI Fortify: Strengthening Resilience Across Critical Infrastructure', by: 'CISA', d: '2026', u: 'https://www.cisa.gov/topics/industrial-control-systems/ci-fortify' },
    cif_iso: { t: 'CI Fortify – Advice for isolating vital systems', by: 'ASD\'s ACSC, CISA, FBI and partners', d: '2026-07-28', u: 'https://www.cyber.gov.au/business-government/secure-design/operational-technology-environments/ci-fortify/ci-fortify-advice-for-isolating-vital-systems' },
    sans26: { t: 'OT Incidents Hit a Third of Industrial Organizations, SANS Finds', by: 'Infosecurity Magazine', d: '2026-11-11', u: 'https://www.infosecurity-magazine.com/news/ot-incidents-third-industrial/' },
    sans5: { t: 'Essential Cybersecurity Practices for Protecting Industrial Infrastructure (the five ICS critical controls)', by: 'SANS Institute', d: '2024-06-05', u: 'https://www.sans.org/blog/essential-cybersecurity-practices-for-protecting-industrial-infrastructure' },
    dragos_cip: { t: 'FERC Approves NERC CIP-015-2: What It Means for Your INSM Program', by: 'Dragos', d: '2026-08-24', u: 'https://www.dragos.com/blog/ferc-approves-nerc-cip-015-2-insm-expansion' },
    nist82: { t: 'Guide to Operational Technology (OT) Security: NIST Requests Comments on Draft SP 800-82r4', by: 'NIST', d: '2026-09-21', u: 'https://www.nist.gov/news-events/news/2026/09/guide-operational-technology-ot-security-nist-requests-comments-draft-sp' },
    rockwell: { t: 'ControlLogix 5590 Controller User Manual: Controller Operation Modes', by: 'Rockwell Automation', d: '2026', u: 'https://www.rockwellautomation.com/en-us/docs/technical/logix5000/_online/1756-um900/controllogix-5590-controller-user-manual-ditamap/create-a-controller-project/controller-operation-modes.html' },
    fridge_fs: { t: 'US agencies warn attackers are targeting refrigeration systems that protect food and medicine', by: 'Help Net Security', d: '2026-11-06', u: 'https://www.helpnetsecurity.com/2026/11/06/cyberattacks-refrigeration-systems-cisa-fbi/' },
    bc_turntag: { t: 'New TurnTag ICS malware changed settings in attacks on water utilities', by: 'BleepingComputer', d: '2026-12-10', u: 'https://www.bleepingcomputer.com/news/security/new-turntag-ics-malware-changed-settings-in-attacks-on-water-utilities/' },
    senat: { t: '« Des défauts de sécurisation élémentaire et des mots de passe faibles » ont permis la cyberattaque contre les frigos de supermarchés (ANSSI director\'s Senate testimony)', by: 'Public Sénat', d: '2026-10-21', u: 'https://www.publicsenat.fr/actualites/politique/des-defauts-de-securisation-elementaire-et-des-mots-de-passe-faibles-ont-permis-la-cyberattaque-contre-les-frigos-de-supermarches' },
    unitronics: { t: 'Exploitation of Unitronics PLCs used in Water and Wastewater Systems', by: 'CISA', d: '2023-11-28', u: 'https://www.cisa.gov/news-events/alerts/2023/11/28/exploitation-unitronics-plcs-used-water-and-wastewater-systems' },
    cbs_aliq: { t: 'Pennsylvania lawmakers call for action after cyberattack on Aliquippa water system', by: 'CBS Pittsburgh (KDKA)', d: '2023-11-29', u: 'https://www.cbsnews.com/pittsburgh/news/pennsylvania-lawmakers-action-cyberattack-aliquippa-water-system/' },
    certpl: { t: 'Energy Sector Incident Report – 29 December 2025', by: 'CERT Polska', d: '2026-01-30', u: 'https://cert.pl/en/posts/2026/01/incident-report-energy-sector-2025/' },
    carmakal: { t: 'Testimony of Charles Carmakal, Mandiant, House Homeland Security Committee', by: 'US House of Representatives', d: '2021-06-09', u: 'https://docs.house.gov/meetings/HM/HM00/20210609/112689/HHRG-117-HM00-Wstate-CarmakalC-20210609.pdf' },
    blount: { t: 'Testimony of Joseph Blount, CEO, Colonial Pipeline Company, Senate Homeland Security and Governmental Affairs Committee', by: 'US Senate', d: '2021-06-08', u: 'https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf' },
    crs_water: { t: 'July 2026 Water System Cyber Incidents: Considerations for Congress (IF13298)', by: 'Congressional Research Service', d: '2026-08-27', u: 'https://www.everycrsreport.com/reports/IF13298.html' },
    ua15: { t: 'Cyber-Attack Against Ukrainian Critical Infrastructure (IR-ALERT-H-16-056-01)', by: 'CISA (ICS-CERT)', d: '2016-02-25', u: 'https://www.cisa.gov/news-events/ics-alerts/ir-alert-h-16-056-01' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------------ chapter 1: five controls first
    ch('Five controls first');
    const CTRL = [['internet', 'Off the internet', 'Internet'], ['pw', 'No default passwords', 'Passwords'], ['mfa', 'MFA on remote access', 'MFA'], ['seg', 'Office and plant separated', 'Separated'], ['manual', 'Practiced manual operation', 'Manual']];
    const INC = [
      { name: 'US water utilities, Jul 2026', short: 'US water, 2026', stop: ['internet'], limit: ['manual'], src: ['bc_turntag'], how: 'scripted commands went straight to PLCs that answered from the internet; utilities that lost pressure ran by hand' },
      { name: 'French supermarkets, Oct 2026', short: 'French fridges, 2026', stop: ['internet', 'pw'], limit: [], src: ['senat'], how: 'refrigeration controllers sat directly on the internet behind weak passwords' },
      { name: 'Aliquippa, Pennsylvania, 2023', short: 'Aliquippa, 2023', stop: ['internet', 'pw'], limit: ['manual'], src: ['cbs_aliq', 'unitronics'], how: 'an internet-facing PLC with weak password security, CISA said, warning against the default "1111"; the authority switched to manual operation' },
      { name: 'Polish wind and solar, 2025', short: 'Poland, 2025', stop: [], limit: ['mfa', 'pw'], src: ['certpl'], how: 'FortiGate VPNs accepted logins without a second factor, but the logs could not show how the attackers got in; then RTU accounts named "Default"' },
      { name: 'Colonial Pipeline, 2021', short: 'Colonial, 2021', stop: ['mfa'], limit: ['seg', 'manual'], src: ['carmakal', 'blount'], how: 'a VPN profile with only a password; the pipeline stopped because spread to the control network could not be ruled out' },
      { name: 'Ukraine grid, 2015', short: 'Ukraine, 2015', stop: ['mfa'], limit: ['seg', 'manual'], src: ['ua15'], how: 'legitimate credentials obtained beforehand and used over VPN, then the operators\' own software; scheduled backup-power outages to hinder restoration' },
    ];
    const blocked = (s, x) => x.stop.some((c) => s[c]);
    st({
      text: 'Five controls would have blocked the documented way in for five of these six incidents; in Poland the logs could not show the way in. Switch the controls off and on to see which incidents each one covers. The columns are the five mitigations that CISA, FBI, EPA and DOE published in May 2025[^cisa_pm].',
      title: 'Which control blocks each incident\'s way in (this course\'s reading of the incident reports)',
      state: { internet: true, pw: true, mfa: true, seg: true, manual: true, i: 0 },
      controls: CTRL.map(([k, label]) => ({ k, type: 'toggle', label })),
      controlsTop: true,
      calc: (s) => ({ nb: INC.filter((x) => blocked(s, x)).length }),
      cap: (s) => `**{nb} of 6** blocked at the way in. Selected: ${INC[s.i].name}: ${INC[s.i].how}${INC[s.i].src.map((k) => `[^${k}]`).join('')}. Click a row.`,
      draw: (f, s) => Table([[{ s: 'Incident' }].concat(CTRL.map(([k, , sh]) => ({ s: sh, tog: k })))].concat(INC.map((x, i) => [{ s: x.short, b: i === s.i, cls: blocked(s, x) ? 'blu' : 'acc', set: ['i', i] }].concat(CTRL.map(([k]) => {
        const st0 = x.stop.includes(k) ? 'stops' : x.limit.includes(k) ? 'limits' : '';
        return { s: st0, cls: st0 && s[k] ? (st0 === 'stops' ? 'blu' : '') : st0 ? 'off' : '', set: ['i', i] };
      })))), { colW: [124, 60, 66, 52, 66, 56], size: 12 }),
      art: {
        title: 'The same check in Python (stops = would have blocked the documented way in)', lang: 'py',
        body: (s) => { const kv = CTRL.map(([k]) => `"${k}": ${s[k] ? 'True' : 'False'}`); return `on = {${kv.slice(0, 3).join(', ')},\n      ${kv.slice(3).join(', ')}}\nstops = {\n${INC.map((x) => `    "${x.short.split(',')[0]}": ${JSON.stringify(x.stop)},`).join('\n')}\n}\nmissed = [i for i, need in stops.items()\n          if not any(on[c] for c in need)]\nprint(6 - len(missed), "of 6")   # ${s.nb} of 6\nprint(missed)   # [${INC.filter((x) => !blocked(s, x)).map((x) => `'${x.short.split(',')[0]}'`).join(', ')}]`; },
        hl: (s) => [0, 1],
      },
      note: '"Stops" means the control would have blocked the way in that the incident report describes; "limits" means it would have reduced the harm. Manual operation does not block a way in, but it keeps service running. Sources: US water[^bc_turntag]; France[^senat]; Aliquippa[^cbs_aliq][^unitronics]; Poland[^certpl]; Colonial[^carmakal][^blount]; Ukraine[^ua15].',
    });

    const IMM = [
      { s: 'Disconnect the PLC from the public-facing internet.', why: 'Removes the route the advisory describes: actors on leased, third-party hosted infrastructure connecting straight to internet-facing PLCs with the vendors\' programming software.' },
      { s: 'Allow remote access only through a secure gateway (jump host) that brokers the connection.', why: 'One gateway can enforce MFA and log every session, even for a PLC that supports neither.' },
      { s: 'Secure cellular modems: strong authentication, updates, logs; consider private networks.', why: 'The advisory reports actors deploying Dropbear SSH on victim modems to gain remote access through port 22.' },
      { s: 'Allow only expected control-system devices to talk to each PLC (firewall rules or ACLs).', why: 'Blocks hosting-provider addresses and any computer that should not be programming the controller.' },
      { s: 'Put the physical mode switch in RUN, after validating the project file.', why: 'RUN refuses program downloads; validate first, because switching to RUN locks in whatever program is loaded.' },
    ];
    st({
      text: 'AA26-097A, written after Iranian-affiliated actors reprogrammed internet-facing PLCs, lists four immediate steps: take PLCs off the internet, control network access to them, put mode switches in RUN, and turn on software programming protection[^aa26]. The five lines below break out the first three; click one.',
      title: 'AA26-097A, "Immediate steps to prevent the attack" (paraphrased; click a line)',
      state: { r: 0 },
      cap: (s) => `${IMM[s.r].why}[^aa26]`,
      draw: (f, s) => Doc('AA26-097A · July 22, 2026', IMM.map((x, i) => ({ s: `${i + 1}. ${x.s}`, cls: i === s.r ? 'acc' : '', set: ['r', i] })), { width: 420, icon: 'doc', tag: 'TLP:CLEAR', tagCls: 'blu' }),
      art: { title: 'The advisory\'s own words (quoted)', lang: 'text', body: '"Disconnect the PLC from the public-facing internet [CPG 3.S]."\n"... so the OT system is never directly exposed to the internet or external networks, and to ensure all access is mediated, monitored, and controlled. Do this through a secure gateway (jump host) that brokers the connection."\n"For controllers with a physical mode switch, place the physical mode switch into run position to prevent remote modification."', hl: (s) => [[0], [1], [1], [1], [2]][s.r] },
    });

    const FWD = [
      { k: 'f1', port: '44818/tcp', to: '10.1.3.20', what: 'PLC, pump station 3', ind: true },
      { k: 'f2', port: '502/tcp', to: '10.1.5.11', what: 'RTU, pump station 5 (Modbus)', ind: true },
      { k: 'f3', port: '5900/tcp', to: '10.1.2.40', what: 'HMI screen sharing (VNC)', ind: true },
      { k: 'f4', port: '443/tcp', to: '10.1.1.5', what: 'remote-access gateway (MFA)', ind: false },
    ];
    st({
      text: 'Finding your own exposure comes first: list every port forward on the district\'s internet router and cellular modems, then check from outside. Switch off the forwards that expose plant devices and watch what the internet still sees. CISA offers free external scanning through its Cyber Hygiene service[^aa26].',
      title: 'Port forwards on Alder Valley Water District\'s internet router, 203.0.113.10 (example)',
      state: { f1: true, f2: true, f3: true, f4: true },
      controls: FWD.map((x) => ({ k: x.k, type: 'toggle', label: `Forward ${x.port} to ${x.what}` })),
      calc: (s) => { const on = FWD.filter((x) => s[x.k]); return { nind: on.filter((x) => x.ind).length, nall: on.length }; },
      cap: (s) => (s.nind ? '**{nind}** plant devices answer from the internet. Anyone who scans 203.0.113.10 can talk to them directly.' : 'No plant device answers from the internet. The only open port is the remote-access gateway, which asks for a password and a second factor.'),
      draw: (f, s) => Table([['Public port', 'Forwarded to', 'Device', 'Exposed?']].concat(FWD.map((x) => [{ s: x.port, mono: true, tog: x.k }, { s: x.to, mono: true, tog: x.k }, { s: x.what, tog: x.k }, { s: !s[x.k] ? 'removed' : x.ind ? 'plant device' : 'gateway', cls: !s[x.k] ? 'off' : x.ind ? 'acc' : 'blu', tog: x.k }])), { colW: [84, 84, 170, 92], size: 12 }),
      art: {
        title: 'What an outside scan of 203.0.113.10 reports (example)', lang: 'json',
        body: (s) => JSON.stringify({ ip: '203.0.113.10', open_ports: FWD.filter((x) => s[x.k]).map((x) => ({ port: +x.port.split('/')[0], service: { '44818/tcp': 'EtherNet/IP: Rockwell CompactLogix', '502/tcp': 'Modbus TCP', '5900/tcp': 'VNC, no authentication', '443/tcp': 'HTTPS: VPN portal' }[x.port] })) }, null, 2),
      },
    });

    const PWD = [
      ['Aliquippa water, 2023', 'Unitronics PLC on the internet; CISA warned against its default password "1111"', 'unitronics][^cbs_aliq'],
      ['Polish wind and solar, 2025', 'RTU web interface with an account named "Default"', 'certpl'],
      ['French supermarkets, 2026', 'Refrigeration controllers with weak passwords', 'senat'],
    ];
    st({
      text: 'Default accounts and weak passwords let anyone who reaches a device take control of it: in three recent incidents, investigators pointed to a vendor default account or password, or to a password anyone could guess.',
      title: 'The account or password weakness in each incident',
      frames: PWD.map((p) => ({ cap: `${p[0]}: ${p[1]}[^${p[2]}].` })),
      draw: (f) => Table([['Incident', 'Weakness investigators named']].concat(PWD.map((p) => [p[0], p[1]])), { colW: [170, 250], hi: { [f + 1]: 'acc' }, size: 12 }),
      art: {
        title: 'Find vendor default accounts in an asset inventory (Python; example records)', lang: 'py',
        body: 'vendor_defaults = {"admin", "Default", "guest", "user"}\ninventory = [\n    {"asset": "PS03-PLC", "accounts": ["opsadmin"]},\n    {"asset": "PS05-RTU", "accounts": ["Default", "ops"]},\n    {"asset": "WTP1-HMI2", "accounts": ["admin", "operator"]},\n]\nfor a in inventory:\n    hits = sorted(set(a["accounts"]) & vendor_defaults)\n    if hits:\n        print(a["asset"], "still has:", ", ".join(hits))\n# PS05-RTU still has: Default\n# WTP1-HMI2 still has: admin',
        hl: [8, 9, 10],
      },
      note: 'An inventory that records user accounts per device, one of CISA\'s 14 high-priority attributes, makes this check possible[^cisa_inv].',
    });
    q({
      q: 'In July 2026, wave 1 tried to lock water utility operators out of their PLCs. Which of the five controls kept water flowing at the utilities that were hit?',
      choices: ['MFA on remote access', 'Practiced manual operation', 'Separating office and plant networks'],
      a: 1,
      why: 'Utilities that lost system pressure switched to manual operation, and some issued boil-water advisories[^bc_turntag]. The other controls prevent an intrusion; manual operation keeps service going once one has happened.',
      hints: ['The attackers did not use remote access; they wrote to PLCs that answered from the internet.', '', 'The attackers never touched the office network.'],
    });

    // ------------------------------------------------------------------ chapter 2: zones and conduits
    ch('Zones and conduits');
    st({
      text: '[[iec62443]] organizes a plant into [[zone|zones]], groups of devices with the same security needs, joined by [[conduit|conduits]], the only connections allowed between zones[^isa_qs].',
      title: 'From a flat network to zones and conduits (made-up plant)',
      frames: [
        { cap: 'A flat network: every computer can reach every controller, so one phished office PC can reach a PLC.' },
        { cap: 'Group the devices into zones by function and criticality: office, control center, field[^cisa_inv].' },
        { cap: 'Keep only the connections the process needs. These are the conduits; everything else is denied.' },
        { cap: 'Each conduit gets a firewall whose rules allow exactly the flows the conduit carries.' },
      ],
      draw: (f) => {
        const z = f >= 1, cond = f >= 2;
        return Net({
          nodes: {
            pc: { at: [0, 0], icon: 'laptop', label: 'Office PC' },
            mail: { at: [0, 1], icon: 'email', label: 'Email server' },
            fw1: { at: [1, 0], icon: 'firewall', label: f >= 3 ? 'Firewall' : '', cls: f >= 3 ? 'blu' : 'ghost' },
            hmi: { at: [1, 1], icon: 'hmi', label: 'HMI' },
            fw2: { at: [2, 0], icon: 'firewall', label: f >= 3 ? 'Firewall' : '', cls: f >= 3 ? 'blu' : 'ghost' },
            plc: { at: [2, 1], icon: 'plc', label: 'PLC' },
          },
          links: cond
            ? [{ a: 'hmi', b: 'plc', cls: 'blu', label: 'polling' }, { a: 'pc', b: 'fw1', cls: f >= 3 ? 'blu' : 'off', dash: true, label: f >= 3 ? 'reports' : '' }, { a: 'fw1', b: 'hmi', cls: f >= 3 ? 'blu' : 'off', dash: true }]
            : [{ a: 'pc', b: 'hmi', cls: 'acc' }, { a: 'pc', b: 'plc', cls: 'acc', lpos: 0.3 }, { a: 'mail', b: 'hmi', cls: 'acc' }, { a: 'hmi', b: 'plc', cls: 'acc' }],
          zones: z ? [{ from: [0, 0], to: [0, 1], label: 'office' }, { from: [1, 1], to: [1, 1], label: 'control', cls: 'blu' }, { from: [2, 1], to: [2, 1], label: 'field', cls: 'blu' }] : [],
        }, { cw: 140, rh: 112 });
      },
      art: { title: 'ISA/IEC 62443 definitions (quoted from the ISA quick start guide)', lang: 'text', body: 'Zone: "a grouping of logical or physical assets based upon risk or other criteria such as criticality of assets, operational function, physical or logical location, required access or responsible organization"\n\nConduit: "a logical grouping of communication channels that share common security requirements connecting two or more zones"' },
    });

    const AVT = [
      ['apn', 'Pump-station modems moved to a private cellular network'],
      ['mfa', 'MFA on the remote-access gateway'],
      ['flat', 'Direct office-to-control-center link removed'],
      ['vvpn', 'Vendor\'s always-on VPN replaced by the jump host'],
    ];
    const AVL = [
      { a: 'atk', b: 'office', label: 'phishing', gate: null },
      { a: 'atk', b: 'dmz', label: 'stolen password', gate: 'mfa', why: 'MFA' },
      { a: 'ven', b: 'dmz', label: 'vendor login', gate: 'mfa', why: 'MFA' },
      { a: 'ven', b: 'scada', label: 'always-on VPN', gate: 'vvpn', why: 'removed' },
      { a: 'office', b: 'scada', label: 'flat link', gate: 'flat', why: 'removed', lpos: 0.2 },
      { a: 'dmz', b: 'scada', label: 'RDP', gate: null },
      { a: 'scan', b: 'pumps', label: 'port 44818', gate: 'apn', why: 'private network' },
      { a: 'scada', b: 'plant', label: '', gate: null },
      { a: 'scada', b: 'pumps', label: '', gate: null },
    ];
    const NM = { atk: 'attacker', ven: 'vendor account', scan: 'internet scan', office: 'office PC', dmz: 'jump host', scada: 'control center', pumps: 'pump-station PLCs' };
    const avRoutes = (s) => {
      const open = AVL.filter((l) => !(l.gate && s[l.gate]));
      const out = [];
      const walk = (n, path) => {
        if (n === 'scada' || n === 'pumps') { out.push(path); return; }
        for (const l of open) if (l.a === n && !path.includes(l.b)) walk(l.b, [...path, l.b]);
      };
      ['atk', 'ven', 'scan'].forEach((e) => walk(e, [e]));
      return out;
    };
    const RULES = (s) => [
      ['office', 'dmz', '443', 'allow', 'reads the copy', null],
      ['internet', 'dmz', '443', 'allow', s.mfa ? 'MFA gateway' : 'password only', s.mfa ? null : 'mfa'],
      ['dmz', 'control', '3389', 'allow', 'jump host, HMIs', null],
      ['office', 'control', 'any', s.flat ? 'deny' : 'allow', s.flat ? 'no direct path' : 'legacy flat link', s.flat ? null : 'flat'],
      ['vendor', 'control', 'any', s.vvpn ? 'deny' : 'allow', s.vvpn ? 'via jump host' : 'always-on VPN', s.vvpn ? null : 'vvpn'],
      ['control', 'field', '44818', 'allow', 'SCADA polling', null],
      ['internet', 'field', s.apn ? 'any' : '44818', s.apn ? 'deny' : 'allow', s.apn ? 'private cellular' : 'modem forward', s.apn ? null : 'apn'],
      ['any', 'any', 'any', 'deny', 'deny and log', null],
    ];
    st({
      text: 'At Alder Valley Water District, four conduits decide whether an attacker can reach the plant: cut them one at a time and watch the attack routes to the control center and pump stations disappear, along with the firewall rules that allowed them.',
      title: 'Alder Valley Water District: zones, conduits and attack routes (example)',
      state: { apn: false, mfa: false, flat: false, vvpn: false },
      controls: AVT.map(([k, label]) => ({ k, type: 'toggle', label })),
      controlsTop: true,
      calc: (s) => { const r = avRoutes(s); return { nr: r.length, routes: r.map((p) => p.map((n) => NM[n]).join(' → ')).join('; ') }; },
      cap: (s) => (s.nr ? '**{nr}** routes reach the plant: {routes}.' : 'No route from outside reaches the control center or a PLC. Remote work still flows through the jump host, with MFA.'),
      draw: (f, s) => {
        const routes = avRoutes(s), used = new Set();
        routes.forEach((p) => p.forEach((n, i) => i && used.add(p[i - 1] + '>' + n)));
        const hotScada = routes.some((p) => p[p.length - 1] === 'scada'), hotPumps = routes.some((p) => p[p.length - 1] === 'pumps');
        if (hotScada) { used.add('scada>plant'); used.add('scada>pumps'); }
        const hot = (n) => routes.some((p) => p.includes(n)) || (n === 'plant' && hotScada) || (n === 'pumps' && (hotScada || hotPumps));
        const links = AVL.map((l) => {
          if (l.gate && s[l.gate]) return { a: l.a, b: l.b, label: l.why, cls: 'blu', dash: true, plain: true, lpos: l.lpos };
          const u = used.has(l.a + '>' + l.b);
          return { a: l.a, b: l.b, label: l.label, cls: u ? 'acc' : '', lpos: l.lpos };
        });
        return Net({
          nodes: {
            atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', cls: 'acc' },
            ven: { at: [2, 0], icon: 'laptop', label: 'Vendor', sub: 'support account', cls: hot('ven') ? 'acc' : '' },
            office: { at: [0, 1], icon: 'building', label: 'Office zone', sub: 'email, billing', cls: hot('office') ? 'acc' : '' },
            dmz: { at: [1, 1], icon: 'server', label: 'DMZ', sub: 'jump host', cls: hot('dmz') ? 'acc' : '' },
            scada: { at: [1, 2], icon: 'hmi', label: 'Control center', sub: 'SCADA, HMIs', cls: hot('scada') ? 'acc' : 'blu' },
            scan: { at: [2, 2], icon: 'search', label: 'Internet scan', cls: hot('scan') ? 'acc' : 'off' },
            plant: { at: [0, 3], icon: 'factory', label: 'Treatment plants', sub: '2 plants', cls: hot('plant') ? 'acc' : 'blu' },
            pumps: { at: [2, 3], icon: 'pump', label: 'Pump stations', sub: '14 sites', cls: hot('pumps') ? 'acc' : 'blu' },
          },
          links,
        }, { cw: 150, rh: 124 });
      },
      art: {
        title: 'The conduit rules, generated from the switches (example firewall policy)', lang: 'text',
        body: (s) => '# from   to      port  action why\n' + RULES(s).map((r) => `${r[0].padEnd(9)}${r[1].padEnd(8)}${r[2].padEnd(6)}${r[3].padEnd(7)}${r[4]}`).join('\n'),
        hl: (s) => RULES(s).map((r, i) => (r[5] ? i + 1 : -1)).filter((i) => i >= 0),
      },
    });

    const CONN = {
      a: { name: 'Office PC → HMI, remote desktop', src: 'office', dst: 'control', port: 3389 },
      b: { name: 'Jump host → HMI, remote desktop', src: 'dmz', dst: 'control', port: 3389 },
      c: { name: 'SCADA server → pump PLC, EtherNet/IP', src: 'control', dst: 'field', port: 44818 },
      d: { name: 'Internet → pump PLC, EtherNet/IP', src: 'internet', dst: 'field', port: 44818 },
      e: { name: 'SCADA server → pump modem, SSH', src: 'control', dst: 'field', port: 22 },
    };
    const HARD = RULES({ apn: true, mfa: true, flat: true, vvpn: true });
    const decide = (c) => HARD.findIndex((r) => (r[0] === c.src || r[0] === 'any') && (r[1] === c.dst || r[1] === 'any') && (r[2] === String(c.port) || r[2] === 'any'));
    st({
      text: 'A firewall reads its rules from the top and applies the first one that matches, so the order matters and the last rule denies everything not listed. Pick a connection to see which rule decides it.',
      title: 'First-match evaluation of the hardened Alder Valley rules (example)',
      state: { c: 'a' },
      controls: [{ k: 'c', type: 'choice', label: 'Connection', options: Object.entries(CONN).map(([k, v]) => [k, v.name]) }],
      calc: (s) => { const i = decide(CONN[s.c]); return { rule: i + 1, act: HARD[i][3], why: HARD[i][4] }; },
      cap: 'Rule {rule} matches first: **{act}** ({why}).',
      draw: (f, s) => { const i = decide(CONN[s.c]); return Table([['#', 'From', 'To', 'Port', 'Action']].concat(HARD.map((r, j) => [String(j + 1), r[0], r[1], { s: r[2], mono: true }, { s: r[3], cls: j === i ? (r[3] === 'allow' ? 'blu' : 'acc') : '' }])), { colW: [30, 90, 90, 70, 80], hi: { [i + 1]: 'ink' }, size: 12 }); },
      art: {
        title: 'First-match rule evaluation (Python)', lang: 'py',
        body: (s) => { const c = CONN[s.c], i = decide(c); return `RULES = [\n${HARD.map((r) => `    ("${r[0]}", "${r[1]}", ${r[2] === 'any' ? '"any"' : r[2]}, "${r[3]}"),`).join('\n')}\n]\ndef decide(src, dst, port):\n    for n, (s, d, p, action) in enumerate(RULES, start=1):\n        if s in (src, "any") and d in (dst, "any") and p in (port, "any"):\n            return n, action\nprint(decide("${c.src}", "${c.dst}", ${c.port}))   # (${i + 1}, '${HARD[i][3]}')`; },
        hl: (s) => [decide(CONN[s.c]) + 1, HARD.length + 6],
      },
    });

    st({
      text: 'A [[dmz]] stops every connection at the boundary: the plant pushes data up to a copy in the DMZ, office staff read the copy, and no connection runs straight from the office into the plant. CISA calls for a DMZ "for passing control data to enterprise logistics"[^cisa_pm].',
      title: 'How data crosses the DMZ without a direct connection (example)',
      frames: [
        { cap: 'Every minute, the plant historian pushes new readings out to a copy in the DMZ. The connection starts inside the plant.' },
        { cap: 'A billing analyst in the office opens a report from the copy in the DMZ.' },
        { cap: 'The copy answers. The analyst never touched a plant computer.' },
        { cap: 'A connection from the office straight to the plant historian is denied by the conduit\'s last rule.' },
      ],
      draw: (f) => Seq([['Office PC', null, 'laptop'], ['DMZ copy', null, 'server'], ['Plant historian', null, 'db']], [
        { a: 2, b: 1, label: 'push readings' },
        { a: 0, b: 1, label: 'read report' },
        { a: 1, b: 0, label: 'report', ret: true },
        { a: 0, b: 2, label: 'direct: denied', cls: 'acc', ret: true },
      ].slice(0, f + 1), f, { gx: 150 }),
      art: { title: 'The two conduits that make the DMZ work (example rules)', lang: 'text', body: '# from   to      port  action why\ncontrol  dmz     443   allow  push to copy\noffice   dmz     443   allow  read reports\noffice   control any   deny   no direct path', hl: [] },
    });
    q({
      q: 'Alder Valley removes the flat office link and the vendor VPN, but leaves pump-station modems with public addresses. Which attacker is still able to reach a PLC?',
      choices: ['One who phishes an office worker', 'One who scans the internet for port 44818', 'One who steals a vendor\'s password, with MFA on the gateway'],
      a: 1,
      why: 'The pump-station modems still forward port 44818 from the internet, so an internet scan finds the PLCs directly. That is the route the July 2026 attacks used.',
      hints: ['With the flat link gone, a phished office PC reaches only the DMZ\'s report copy.', '', 'MFA on the gateway stops a stolen password on its own.'],
    });

    // ------------------------------------------------------------------ chapter 3: remote access
    ch('Controlled remote access');
    st({
      text: 'Secure remote access means one way in: the vendor passes a gateway with phishing-resistant [[mfa]], lands on a [[jumphost|jump host]] in the DMZ, reaches only the approved device during an approved window, and the account is disabled afterward[^cisa_pm][^aa26].',
      title: 'A vendor session through the jump host (example)',
      frames: [
        { cap: 'The vendor logs in to the remote-access gateway with a password and a security key. A stolen password alone fails here.', hl: [7] },
        { cap: 'The gateway checks the approved request and opens a session to the jump host only inside the approved window.', hl: [4, 8, 9] },
        { cap: 'From the jump host, the vendor opens remote desktop to one HMI. The session is recorded.', hl: [5, 10, 11] },
        { cap: 'When the window ends, the account is disabled. CISA asks operators to disable dormant accounts and to scope access to the specific asset and role[^cisa_pm].', hl: [12] },
      ],
      draw: (f) => Seq([['Vendor', null, 'laptop'], ['Gateway', null, 'vpn'], ['Jump host', null, 'server'], ['HMI', null, 'hmi']], [
        { a: 0, b: 1, label: 'password + key' },
        { a: 1, b: 2, label: 'session, 09–11' },
        { a: 2, b: 3, label: 'RDP, recorded' },
        { a: 1, b: 1, note: 'account off' },
      ].slice(0, f + 1), f, { gx: 104 }),
      art: { title: 'The remote-access request behind the session (example)', lang: 'yaml', body: '# remote access request (example)\nticket: RA-2026-0412\nrequester: tech@vendor.example.org\ncompany: Example Controls Inc.\npurpose: update pump 4 speed loop, plant 1\nassets: [WTP1-HMI2]\nvia: jump01.dmz.avwd.example.org\nmfa: phishing-resistant (security key)\nwindow: 2026-12-18 09:00-11:00 PST\napproved_by: plant 1 operations supervisor\nrecording: on\nprotocol: rdp\nafter_window: account disabled' },
    });

    st({
      text: 'An always-on vendor connection is open 8,760 hours a year; opening it only for approved work, {sess} sessions a month of {hrs} each, leaves it open {od} hours, and every opening is an approved, logged event.',
      title: 'Hours per year a vendor connection is open (example numbers)',
      state: { sess: 4, hrs: 2 },
      controls: [
        { k: 'sess', type: 'range', min: 1, max: 20, step: 1, label: 'Vendor sessions per month' },
        { k: 'hrs', type: 'range', min: 1, max: 8, step: 1, label: 'Hours per session', fmt: (v) => v + ' h' },
      ],
      calc: (s) => ({ od: s.sess * 12 * s.hrs, pct: ((s.sess * 12 * s.hrs) / 8760 * 100).toFixed(1) }),
      cap: 'On-demand access is open **{pct}%** of the hours an always-on connection is.',
      draw: (f, s) => Bars([{ label: 'Always on', v: 8760, text: '8,760 h', cls: 'acc' }, { label: 'On demand', v: s.od, text: s.od.toLocaleString('en-US') + ' h', cls: 'blu' }], { width: 240, max: 8760 }),
      art: { title: 'The arithmetic (Python)', lang: 'py', body: (s) => `always_on = 365 * 24   # 8760 hours\n# sessions a month x 12 months x hours\non_demand = ${s.sess} * 12 * ${s.hrs}\nshare = on_demand / always_on * 100\nprint(on_demand, round(share, 1))   # ${s.od} ${((v) => (Number.isInteger(v) ? v.toFixed(1) : String(v)))(+((s.od / 8760) * 100).toFixed(1))}`, hl: [2] },
      note: 'Hours open are only part of the risk: a stolen vendor password works whenever the connection is open, which is why MFA is required on both[^cisa_pm].',
    });

    const MODEM = [
      ['Private APN', 'The carrier gives the modems private addresses reachable only from the utility\'s own network.'],
      ['5G PNI-NPN', 'A non-public 5G network for the utility, built inside a carrier\'s public network.'],
      ['Cellular SD-WAN', 'Modems build encrypted tunnels to the utility\'s network, managed from one console.'],
      ['ZTNA', 'Zero trust network access: a broker authorizes each user and device per connection; nothing listens on the internet.'],
      ['Site-to-site VPN', 'An encrypted tunnel from each modem to the control center\'s firewall.'],
    ];
    st({
      text: 'Pump stations often reach the control center over cellular modems, and AA26-097A found actors installing Dropbear SSH on such modems; its July 2026 update lists five ways to keep modems off the public internet[^aa26]. Click one.',
      title: 'Isolated architectures for field modems named in AA26-097A (click a row)',
      state: { m: 0 },
      cap: (s) => `**${MODEM[s.m][0]}**: ${MODEM[s.m][1]} The advisory also asks for strong authentication, updates and reviewed logs on every modem[^aa26].`,
      draw: (f, s) => Table([['Option', 'What it does']].concat(MODEM.map((m, i) => [{ s: m[0], b: true, set: ['m', i] }, { s: m[1], set: ['m', i] }])), { colW: [120, 300], hi: { [s.m + 1]: 'blu' }, size: 12 }),
      art: { title: 'AA26-097A, July 22, 2026 update (quoted)', lang: 'text', body: '"To mitigate unauthorized access to OT via cellular modems, organizations should consider implementing isolated architectures, such as private Access Point Name (APN), 5G Public Network Integrated Non-Public Network (PNI-NPN), cellular Software-Defined Wide Area Network (SD-WAN), Zero Trust Network Access (ZTNA), or a site-to-site virtual private network (VPN)."' },
    });
    q({
      q: 'A vendor must update HMI software at treatment plant 1 next Tuesday. Which setup follows CISA\'s guidance?',
      choices: ['Leave the vendor\'s always-on VPN in place; it already has a strong password', 'Forward port 3389 to the HMI for the day, then remove it', 'Open a gateway session with phishing-resistant MFA to the jump host for the approved window, recorded, then disable the account'],
      a: 2,
      why: 'CISA asks for remote access through a VPN or gateway with phishing-resistant MFA, least privilege for the specific asset, and disabled dormant accounts[^cisa_pm].',
      hints: ['A strong password can still be stolen, and the connection stays open all year.', 'A port forward exposes the HMI to the whole internet for the day.', ''],
    });

    // ------------------------------------------------------------------ chapter 4: monitoring
    ch('Seeing the plant network');
    st({
      text: '[[insm|Passive monitoring]] puts a sensor on a [[mirror]] that copies plant traffic: the sensor decodes industrial protocols and never sends anything to the controllers, so it cannot disrupt them. Only 13% of SANS 2026 survey respondents claimed full IT/OT visibility[^sans26].',
      title: 'A monitoring sensor on the control-center switch (example)',
      frames: [
        { cap: 'The SCADA server polls a pump-station PLC through the control-center switch.' },
        { cap: 'The switch copies every packet to the mirror port. The sensor receives copies only.' },
        { cap: 'The sensor decodes each message: which computer read or wrote which tag, or downloaded a program.' },
        { cap: 'An unexpected writer triggers an alert to the analysts, who sit on a separate network.' },
      ],
      draw: (f) => Net({
        nodes: {
          scada: { at: [0, 0], icon: 'server', label: 'SCADA server', sub: '10.1.0.10' },
          sw: { at: [1, 0], icon: 'switch', label: 'Switch' },
          plc: { at: [2, 0], icon: 'plc', label: 'PLC', sub: '10.1.3.20' },
          sen: { at: [1, 1], icon: 'eye', label: 'Sensor', sub: 'receive only', cls: f >= 1 ? 'blu' : 'off' },
          soc: { at: [2, 1], icon: 'users', label: 'Analysts', cls: f >= 3 ? 'acc' : 'off' },
        },
        links: [
          { a: 'scada', b: 'sw', label: 'Read Tag', pkt: f === 0 ? 0.5 : null },
          { a: 'sw', b: 'plc', pkt: f === 0 ? 0.6 : null },
          { a: 'sw', b: 'sen', label: f >= 1 ? 'copy' : '', cls: f >= 1 ? 'blu' : 'off', dash: true, pkt: f === 1 ? 0.5 : null },
          { a: 'sen', b: 'soc', label: f >= 3 ? 'alert' : '', cls: f >= 3 ? 'acc' : 'off', pkt: f === 3 ? 0.5 : null },
        ],
      }, { cw: 140, rh: 112 }),
      art: { title: 'What the sensor records for messages to PLC 10.1.3.20 (example)', lang: 'log', body: '08:00:05 10.1.0.10 Read Tag  PS3_LEVEL\n08:00:05 10.1.0.10 Read Tag  PUMP2_RUN\n09:12:40 10.1.0.21 Write Tag PUMP2_START_LVL=45\n02:14:09 10.1.0.77 Write Tag HI_ALARM_SP=101', hl: (s) => [] },
      note: 'Dragos assessments found adequate network monitoring in only 46% of the environments it examined[^dragos_cip]. Decoding Modbus and DNP3 messages is covered in [[@ot-protocols]].',
    });

    const EVT = [
      ['08:00:05', '10.1.0.10', 'Read Tag', 'SCADA server polling'],
      ['09:12:40', '10.1.0.21', 'Write Tag', 'operator HMI changes a setpoint'],
      ['10:30:00', '10.1.0.31', 'Program Download', 'engineering workstation, approved change'],
      ['02:14:09', '10.1.0.77', 'Write Tag', 'unknown computer'],
      ['02:16:44', '10.1.0.77', 'Change Mode', 'unknown computer'],
    ];
    const alerts = (s) => EVT.filter(([, src, svc]) => (['Program Download', 'Change Mode'].includes(svc) ? s.strict || src !== '10.1.0.31' : svc === 'Write Tag' ? s.writes && src !== '10.1.0.21' : false));
    st({
      text: 'A useful first detection is an allowlist: only the [[ews]] may download programs or change modes, and only HMIs may write [[tag|tags]]. Switch off the tag-write rule and see that a [[@ot-attacks|TURNTAG-style]] attack, which only writes tags, goes unseen.',
      title: 'Messages to PLC 10.1.3.20 decoded by the sensor (example)',
      state: { writes: true, strict: false },
      controls: [
        { k: 'writes', type: 'toggle', label: 'Alert on tag writes from computers other than HMIs' },
        { k: 'strict', type: 'toggle', label: 'Alert on every program download, even from the EWS' },
      ],
      calc: (s) => ({ na: alerts(s).length }),
      cap: (s) => `**{na}** alerts. AA26-097A asks defenders to monitor for protocol functions "that change an asset's operating mode or modify programs"[^aa26].${s.writes ? '' : ' Without the write rule, the 02:14 change to the alarm setpoint passes silently.'}`,
      draw: (f, s) => { const al = alerts(s); return Table([['Time', 'Source', 'Function', 'Who it is']].concat(EVT.map((e) => [{ s: e[0], mono: true }, { s: e[1], mono: true }, e[2], e[3]])), { colW: [70, 84, 120, 156], hi: Object.fromEntries(EVT.map((e, i) => [i + 1, al.includes(e) ? 'acc' : ''])), size: 12 }); },
      art: {
        title: 'The detection (Python; runs on the decoded messages above)', lang: 'py',
        body: (s) => `events = [\n${EVT.map((e) => `    ("${e[0]}", "${e[1]}", "${e[2]}"),`).join('\n')}\n]\nHMIS = {"10.1.0.21"}\nENGINEERING = ${s.strict ? 'set()' : '{"10.1.0.31"}'}${s.strict ? '            # alert on every download' : ''}\nWATCH_WRITES = ${s.writes ? 'True' : 'False'}\nfor t, src, fn in events:\n    if fn in ("Program Download", "Change Mode") and src not in ENGINEERING:\n        print("ALERT", t, src, fn)\n    elif fn == "Write Tag" and WATCH_WRITES and src not in HMIS:\n        print("ALERT", t, src, fn)\n${alerts(s).map((e) => `# ALERT ${e[0]} ${e[1]} ${e[2]}`).join('\n')}`,
        hl: (s) => [8, 9],
      },
      note: 'Vendor engineering software proves nothing about who is using it: in AA26-097A, actors ran it from leased infrastructure, and an attacker on the EWS could do the same. Matching each download to an approved change ticket closes that gap.',
    });

    const INV = [
      ['Communication protocols', 'EtherNet/IP (CIP)', 'Tells the sensor which decoder to use and which ports the conduit rules must allow.'],
      ['Asset criticality', 'High: pressure for zone 3', 'Decides which devices get fixed, backed up and watched first.'],
      ['Asset number', 'AV-PS03-PLC-01', 'Ties the device to maintenance records and spare parts.'],
      ['Asset role/type', 'PLC, pump control', 'Separates controllers from HMIs and workstations when you write allowlists.'],
      ['Hostname', 'ps03-plc1', 'Lets analysts recognize the device in logs.'],
      ['IP address', '10.1.3.20', 'Lets you match firewall and sensor logs to the device.'],
      ['Logging', 'Controller log only', 'Shows where evidence will and will not exist during an incident.'],
      ['MAC address', '00:00:5E:00:53:2A', 'Identifies the device on the switch even if its IP address changes.'],
      ['Manufacturer', 'Rockwell Automation', 'Matches the device to advisories such as AA26-097A.'],
      ['Model', 'CompactLogix 5380', 'Matches the device to vulnerability notices and end-of-life dates.'],
      ['Operating system', 'Firmware 33.011', 'Tells you whether a patch applies.'],
      ['Physical location', 'Pump station 3', 'Tells a technician where to turn the key switch or run by hand.'],
      ['Ports/services', '44818/tcp, 2222/udp', 'Shows what an attacker could talk to and what the firewall must permit.'],
      ['User accounts', 'None; key switch in RUN', 'Shows which default accounts must be changed, or that the device has none.'],
    ];
    st({
      text: 'Every defense here depends on knowing what is in the plant: CISA\'s 2025 asset inventory guidance lists 14 high-priority attributes to record for each OT device. Click an attribute of this pump-station PLC to see what it lets a defender do[^cisa_inv].',
      title: 'One inventory record (example values; attribute names from CISA)',
      state: { a: 0 },
      cap: (s) => `**${INV[s.a][0]}**: ${INV[s.a][2]}`,
      draw: (f, s) => Table([['Attribute', 'Value']].concat(INV.map((r, i) => [{ s: r[0], set: ['a', i] }, { s: r[1], mono: true, set: ['a', i] }])), { colW: [180, 220], hi: { [s.a + 1]: 'blu' }, size: 12 }),
      art: { title: 'The record as JSON (example)', lang: 'json', body: JSON.stringify(Object.fromEntries(INV.map((r) => [r[0].toLowerCase().replace(/[^a-z]+/g, '_'), r[1]])), null, 2), hl: (s) => [s.a + 1] },
    });

    // ------------------------------------------------------------------ chapter 5: is the logic still yours?
    ch('Is the PLC still running your program?');
    const MODES = [
      ['Run the logic and drive outputs', 'yes', 'yes (Remote Run)', 'no'],
      ['Download a new program', 'no', 'yes, after a mode change', 'yes'],
      ['Edit the program online', 'no', 'yes', 'yes'],
      ['Change mode from software', 'no', 'yes', 'no'],
      ['Answer tag reads and writes', 'yes', 'yes', 'yes'],
    ];
    st({
      text: 'A Rockwell controller\'s [[keyswitch|key switch]] in RUN refuses program downloads, online edits and mode changes from software, which is why AA26-097A tells owners to keep it there; RUN still answers tag reads and writes, which HMIs depend on[^rockwell][^aa26].',
      title: 'What a Rockwell Logix controller allows in each key position (click a position)',
      state: { k: 1 },
      controls: [{ k: 'k', type: 'choice', label: 'Key switch', options: [[1, 'RUN'], [2, 'REM'], [3, 'PROG']] }],
      cap: (s) => [, 'In RUN, a stolen engineering laptop cannot load a new program. A script that only writes tags, like TURNTAG, is not stopped by the key.', 'In REM, software can switch the controller to Remote Program and download a program: the position AA26-097A\'s actors needed.', 'In PROG, the logic stops running and outputs go to their program-mode state. Rockwell warns that program mode is not an emergency stop[^rockwell].'][s.k],
      draw: (f, s) => Table([['Action', 'RUN', 'REM', 'PROG']].concat(MODES.map((r) => [r[0]].concat([1, 2, 3].map((j) => ({ s: r[j], cls: j !== s.k ? '' : (r[j] === 'no') === r[0].startsWith('Run') ? 'acc' : 'blu' }))))), { colW: [170, 60, 120, 60], size: 12 }),
      art: { title: 'AA26-097A, follow-up guidance (quoted)', lang: 'text', body: '"Devices should only be in the program or remote position when updating or downloading software online and immediately switched back to the run position when complete."\n"Prior to switching the device to run mode, review and validate project files, as changing modes will lock in the current project file downloaded to the device."' },
      note: 'In the selected position, vermilion marks what an attacker could use or what stops the plant; blue marks what is blocked or keeps the plant running.',
    });

    const PROG = ['PUMP2_START_LVL := 40.0;', 'PUMP2_STOP_LVL  := 80.0;', 'HI_ALARM_SP     := 85.0;', 'TRIP_SP         := 95.0;'];
    const progOf = (eng, atk) => PROG.map((l, i) => (i === 0 && eng ? 'PUMP2_START_LVL := 45.0;' : i === 2 && atk ? 'HI_ALARM_SP     := 101.0;' : l));
    st({
      text: 'Comparing the running program with an offline known-good copy shows any change, approved or not; AA26-097A asks owners to use vendor integrity tools and compare the running program to known good logic. Make changes and see what the comparison reports[^aa26].',
      title: 'Known-good copy versus running program (example structured text)',
      state: { eng: true, upd: false, atk: true },
      controls: [
        { k: 'eng', type: 'toggle', label: 'Engineer changed pump 2 start level from 40 to 45 (approved)' },
        { k: 'upd', type: 'toggle', label: 'Known-good copy updated after the approved change' },
        { k: 'atk', type: 'toggle', label: 'Attacker raised the alarm setpoint from 85 to 101' },
      ],
      calc: (s) => {
        const good = progOf(s.eng && s.upd, false), run = progOf(s.eng, s.atk), diff = good.map((g, i) => (g !== run[i] ? i : -1)).filter((i) => i >= 0);
        return { verdict: !diff.length ? 'match' : 'MISMATCH', nd: diff.length };
      },
      cap: (s) => (!s.nd ? 'The programs match: the controller runs the approved logic.' : s.atk ? 'Mismatch on the alarm setpoint with no approved change behind it: treat it as an incident.' : 'Mismatch from an approved change: update the known-good copy as part of change management, or every check raises a false alarm.'),
      draw: (f, s) => {
        const good = progOf(s.eng && s.upd, false), run = progOf(s.eng, s.atk);
        const rows = (p, other) => p.map((l, i) => ({ s: l, mono: true, cls: l !== other[i] ? 'acc' : '' }));
        return V([
          Doc('Known-good copy (offline)', rows(good, run), { width: 300, icon: 'lock' }),
          Doc('Running on PLC 10.1.3.20', rows(run, good), { width: 300, icon: 'plc' }),
          Stat(s.verdict, 'comparison result', { cls: s.nd ? 'acc' : 'blu' }),
        ], { gap: 10 });
      },
      art: {
        title: 'The comparison (Python)', lang: 'py',
        body: (s) => { const good = progOf(s.eng && s.upd, false), run = progOf(s.eng, s.atk); const d = good.map((g, i) => [g, run[i]]).filter(([g, r]) => g !== r); return `import hashlib\ngood = """${good.join('\n')}""".splitlines()\nrunning = """${run.join('\n')}""".splitlines()\nh = lambda lines: hashlib.sha256("\\n".join(lines).encode()).hexdigest()\nprint("match" if h(good) == h(running) else "MISMATCH")\nfor g, r in zip(good, running):\n    if g != r:\n        print("-", g)\n        print("+", r)\n# ${d.length ? 'MISMATCH' : 'match'}${d.map(([g, r]) => `\n# - ${g}\n# + ${r}`).join('')}`; },
        hl: (s) => [],
      },
    });

    const BK = [
      { t: 'Mar 1', s: 'Backup A', sub: 'before the April and July approved changes' },
      { t: 'Jun 1', s: 'Backup B', sub: 'after the April change, before the July change' },
      { t: 'Jul 26', s: 'Backup C', sub: 'after both approved changes, the night before the attack' },
      { t: 'Jul 28', s: 'Backup D', sub: 'taken after the attacker changed the logic' },
    ];
    const EVS = [
      { t: 'Mar 1', s: 'Backup A', b: 0 }, { t: 'Apr 14', s: 'Approved change: new pump curve', c: 1 }, { t: 'Jun 1', s: 'Backup B', b: 1 },
      { t: 'Jul 10', s: 'Approved change: chlorine dose logic', c: 2 }, { t: 'Jul 26', s: 'Backup C', b: 2 }, { t: 'Jul 27', s: 'Attacker changes alarm logic', x: true },
      { t: 'Jul 28', s: 'Backup D', b: 3 }, { t: 'Jul 30', s: 'Change detected', d: true },
    ];
    st({
      text: 'Restoring a PLC means choosing a backup: too old and it drops approved changes, too new and it brings back the attacker\'s logic. Drag the restore point to {b}; AA26-097A asks owners to keep backups offline and to verify a backup before restoring it[^aa26].',
      title: 'Backups of the treatment plant 1 PLC, 2026 (example dates)',
      state: { b: 2 },
      controls: [{ k: 'b', type: 'range', min: 0, max: 3, step: 1, label: 'Restore from', fmt: (v) => BK[v].s + ' (' + BK[v].t + ')' }],
      calc: (s) => ({ res: [BK[s.b].sub, s.b === 0 ? 'Loses both approved changes; engineers must redo them.' : s.b === 1 ? 'Loses the July chlorine dose change.' : s.b === 2 ? 'Clean and current: the right choice, once verified against the change records.' : 'Restores the attacker\'s alarm logic.'][1] }),
      cap: 'Restoring {b}: **{res}**',
      draw: (f, s) => Timeline(EVS.map((e) => ({ t: e.t, s: e.s, cls: e.b === s.b ? (s.b === 3 ? 'acc' : 'blu') : e.x ? 'acc' : e.c != null && e.c > s.b ? 'ink' : '' })), { on: EVS.findIndex((e) => e.b === s.b), width: 400 }),
      art: { title: 'AA26-097A (quoted)', lang: 'text', body: '"Create and test strong backups of the logic and configurations of PLCs. Store backup files offline and secure the physical removal media to enable fast recovery."\n"If restoring from backups, verify the backup does not contain malicious logic before deployment."' },
    });
    q({
      q: 'Alder Valley backs up its PLC programs every night to a shared folder on the engineering workstation. What is wrong with that plan?',
      a: 'An attacker who reaches the engineering workstation can change or delete the backups along with the PLCs, and a nightly copy taken after an attack preserves the attacker\'s logic. AA26-097A asks for tested backups stored offline on secured media, and for each backup to be checked for malicious logic before it is restored.',
    });

    // ------------------------------------------------------------------ chapter 6: incident response
    ch('When it happens: safety first');
    const IR = ['Make it safe', 'Run by hand', 'Isolate', 'Preserve evidence', 'Verify and restore'];
    st({
      text: 'An OT incident response puts physical safety first: confirm the process is safe from local gauges, run by hand where needed, isolate at planned points, keep evidence, and reconnect only after the logic is verified. Below is the order in Alder Valley\'s plan (example).',
      title: 'The first hours of Alder Valley\'s OT response plan (example)',
      frames: [
        { cap: 'Operators check tank levels and pressures on local gauges, because the HMI may be showing false values.', hl: [1] },
        { cap: 'Affected pump stations switch to manual or local control under the playbook.', hl: [2] },
        { cap: 'Planned isolation points are opened to cut the plant off from the office, vendors and the internet. Isolation triggers manual processes and stops system-to-system data flows[^cif_iso].', hl: [3] },
        { cap: 'Before anything is wiped, the team saves firewall and sensor logs and uploads the running programs for comparison.', hl: [4, 5] },
        { cap: 'Programs are compared with known-good copies, verified logic is restored, and connections return one conduit at a time. AA26-097A asks owners to reimage devices the actors may have reached[^aa26].', hl: [6, 7, 8] },
      ],
      draw: (f) => Stages(IR.map((s0, i) => ({ s: s0, cls: i === f ? 'acc' : i < f ? 'blu' : 'off' })), { bw: 120, perRow: 3 }),
      art: { title: 'Playbook excerpt: unexpected change on a pump-station PLC (example)', lang: 'text', body: 'OT-PB-03  Unexpected PLC change\n1 Supervisor: check levels on local gauges\n2 Operators: PS3 and PS5 pumps to HAND\n3 Open isolation points IP-1 and IP-2\n4 Save firewall and sensor logs; upload\n  running programs; overwrite nothing\n5 Compare with known-good copies, restore,\n  reconnect one conduit at a time; report\n  to CISA and the state' },
    });

    st({
      text: 'Whether to cut the plant off from other networks depends on two questions: can monitoring show whether the attacker reached the plant network, and can the plant run isolated? Flip them and see the decision, which is the one Colonial Pipeline faced in 2021[^blount].',
      title: 'Ransomware in Alder Valley\'s office: what happens to the plant (example)',
      state: { mon: false, seen: false, ready: false },
      controls: [
        { k: 'mon', type: 'toggle', label: 'Monitoring can show whether the attacker reached the plant network' },
        { k: 'seen', type: 'toggle', label: 'Monitoring shows attacker activity in the plant network' },
        { k: 'ready', type: 'toggle', label: 'Plant has practiced running isolated' },
      ],
      calc: (s) => { const unsure = !s.mon || s.seen; return { iso: unsure, dec: unsure ? (s.ready ? 'isolate the plant and keep delivering water while it runs isolated' : 'shut down safely: nobody can rule out spread, and the plant cannot run isolated') : 'keep the plant running, cut only the office conduits, and keep watching' }; },
      cap: 'Decision: **{dec}**.',
      draw: (f, s) => Net({
        nodes: {
          off: { at: [0, 0], icon: 'building', label: 'Office', sub: 'encrypted', cls: 'acc' },
          dmz: { at: [1, 0], icon: 'server', label: 'DMZ' },
          ven: { at: [2, 0], icon: 'laptop', label: 'Vendors' },
          ctl: { at: [1, 1], icon: 'hmi', label: 'Control center', sub: s.iso && !s.ready ? 'shut down' : 'running', cls: s.iso && !s.ready ? 'acc' : 'blu' },
          plant: { at: [0, 2], icon: 'factory', label: 'Plants', cls: s.iso && !s.ready ? 'off' : 'blu' },
          pumps: { at: [2, 2], icon: 'pump', label: 'Pump stations', cls: s.iso && !s.ready ? 'off' : 'blu' },
        },
        links: [
          { a: 'off', b: 'dmz', cls: 'blu', dash: true, plain: true, label: 'cut' },
          { a: 'dmz', b: 'ctl', cls: s.iso ? 'blu' : '', dash: s.iso, plain: s.iso, label: s.iso ? 'cut' : '' },
          { a: 'ven', b: 'dmz', cls: s.iso ? 'blu' : '', dash: s.iso, plain: s.iso, label: s.iso ? 'cut' : '' },
          { a: 'ctl', b: 'plant', cls: s.iso && !s.ready ? 'off' : 'blu' },
          { a: 'ctl', b: 'pumps', cls: s.iso && !s.ready ? 'off' : 'blu' },
        ],
      }, { cw: 140, rh: 104 }),
      note: 'CISA\'s CI Fortify page asks: "Can you determine whether unauthorized activity has altered your vital processes or systems?" and "Can you isolate OT from IT, carrier and other third party networks during a crisis?"[^cif_page]',
    });

    st({
      text: 'Running by hand needs enough operators to visit every station: if each of {st} pump stations needs a visit every {iv} and a visit with driving takes {vm}, Alder Valley needs {need} operators on every 12-hour shift, and {crews} crews of that size from its {ops} operators.',
      title: 'Manual operation at Alder Valley (made-up model)',
      state: { st: 14, iv: 4, vm: 60, ops: 24 },
      controls: [
        { k: 'st', type: 'range', min: 2, max: 14, step: 1, label: 'Pump stations run by hand' },
        { k: 'iv', type: 'range', min: 2, max: 12, step: 1, label: 'Hours between visits', fmt: (v) => v + ' h' },
        { k: 'vm', type: 'range', min: 30, max: 120, step: 10, label: 'Minutes per visit, with driving', fmt: (v) => v + ' min' },
        { k: 'ops', type: 'range', min: 6, max: 40, step: 1, label: 'Certified operators on staff' },
      ],
      calc: (s) => { const visits = s.st * 12 / s.iv, work = visits * s.vm / 60, need = Math.ceil(work / 12) + 2, crews = Math.floor(s.ops / need); return { need, crews, verdict: crews >= 4 ? 'enough for a 24/7 rotation of four crews, which can continue for weeks' : crews >= 2 ? 'enough to cover days and nights, but every crew works every day: a few days at most' : 'not enough to staff a single day and night' }; },
      cap: 'Verdict: **{verdict}**. The model adds one operator at each of the two treatment plants. In SANS\'s 2026 survey, only 15% of organizations said they could sustain critical operations manually for more than 48 hours, and 40% did not know[^sans26].',
      draw: (f, s) => H([Stat(String(s.need), 'operators per 12-hour shift'), Stat(String(s.crews), 'crews of that size', { cls: s.crews >= 4 ? 'blu' : 'acc' })], { gap: 40 }),
      art: {
        title: 'The model (Python; made-up rates)', lang: 'py',
        body: (s) => `import math\nstations, every_h = ${s.st}, ${s.iv}\nvisit_min, operators = ${s.vm}, ${s.ops}\n# visits per 12-hour shift, then hours of work\nvisits = stations * 12 / every_h\nwork = visits * visit_min / 60\nneed = math.ceil(work / 12) + 2   # + 2 plants\ncrews = operators // need\nprint(need, crews)   # ${s.need} ${s.crews}\n# 4 crews of 12-h shifts: 24/7 with days off`,
        hl: [1, 2],
      },
    });

    const DEP = [
      { k: 'lic', short: 'License server', name: 'SCADA license server in the vendor\'s cloud', days: 7, fix: 'offline license' },
      { k: 'ad', short: 'Office logins', name: 'Logins checked by the office directory', days: 1, fix: 'local plant accounts' },
      { k: 'time', short: 'Internet time', name: 'Time from internet servers', days: 30, fix: 'GPS clock in the plant' },
      { k: 'chem', short: 'Chlorine and fuel', name: 'Chlorine and fuel on site', days: 14, fix: 'larger stock, supplier agreement' },
      { k: 'vend', short: 'Vendor support', name: 'Vendor support for SCADA servers', days: 30, fix: 'spare server, trained staff' },
    ];
    const isoDays = (s) => Math.min(...DEP.map((d) => (s[d.k] ? 90 : d.days)));
    st({
      text: 'CISA and its partners ask operators to be able to isolate vital OT systems from all other networks for 3 months while still delivering critical services; the hidden dependencies decide how long isolation lasts. Add local fallbacks and watch the days grow[^cif_iso].',
      title: 'Days Alder Valley can run isolated, set by its weakest dependency (example values)',
      state: { lic: false, ad: false, time: false, chem: false, vend: false },
      controls: DEP.map((d) => ({ k: d.k, type: 'toggle', label: `${d.name}: ${d.fix}` })),
      calc: (s) => { const n = isoDays(s); return { n, nd: n + (n === 1 ? ' day' : ' days'), weak: DEP.filter((d) => !s[d.k] && d.days === n).map((d) => d.name.toLowerCase()).join(', ') || 'none' }; },
      cap: (s) => (s.n >= 90 ? 'Every dependency has a local fallback: the district reaches the 3-month target.' : 'The district can run isolated for **{nd}**; the limit is: {weak}.'),
      draw: (f, s) => Bars(DEP.map((d) => ({ label: d.short, v: s[d.k] ? 90 : d.days, text: s[d.k] ? '90+ days' : d.days + (d.days === 1 ? ' day' : ' days'), cls: s[d.k] ? 'blu' : d.days === isoDays(s) ? 'acc' : '' })), { width: 180, max: 90 }),
      art: { title: 'Dependencies CI Fortify asks operators to remove (from the July 2026 isolation advice)', lang: 'text', body: 'shared routing and switching with IT\ndocument stores for configurations, firmware and binaries\nshared virtualization and storage\nbackup and recovery services\nActive Directory, DNS and DHCP\npublic key infrastructure and certificates\ntime synchronization from corporate or internet sources' },
      note: 'CISA\'s CI Fortify page also asks which resources, "such as chemicals, fuel, or personnel", could prevent sustained service, and warns vendors that licensing tied to server connections can block isolation[^cif_page].',
    });
    q({
      q: 'Alder Valley\'s SCADA software checks a license server in the vendor\'s cloud. During CI Fortify planning, what do you ask the vendor, and why?',
      a: 'Ask how long the SCADA software keeps running without reaching the license server, what fails when it cannot, and whether an offline or local license is available. CI Fortify assumes vendors and internet service may be unavailable for an extended period, and CISA warns that licensing tied to server connections can stop operators from isolating.',
    });
    q({
      q: 'Ransomware encrypts Alder Valley\'s office network. Monitoring covers the plant network and does not show any attacker activity there. What should the district do with the plant?',
      choices: ['Shut the plant down, as Colonial did', 'Keep the plant running, cut the office conduits, and keep watching', 'Reconnect the vendor VPN so the vendor can help'],
      a: 1,
      why: 'Colonial shut down because it could not rule out spread to its control network[^blount]. Monitoring that does not show attacker activity in the plant lets the district keep delivering water while it isolates the infected office.',
      hints: ['Shutting down was Colonial\'s choice because it could not see its control network.', '', 'Opening a new connection during an incident adds a way in.'],
    });

    // ------------------------------------------------------------------ chapter 7 (detail): frameworks
    ch('Frameworks and rules you will meet', { detail: true });
    const CMP = [
      ['Architecture', 'Defensible architecture', 'Remove OT connections to the internet; segment IT and OT'],
      ['Remote access', 'Secure remote access', 'Secure remote access'],
      ['Passwords', '(part of remote access)', 'Change default passwords'],
      ['Monitoring', 'ICS network visibility and monitoring', '(not listed)'],
      ['Vulnerabilities', 'Risk-based vulnerability management', '(not listed)'],
      ['Response', 'ICS incident response plan', 'Practice manual operation'],
    ];
    st({
      text: 'Two five-item lists set OT defense priorities: the SANS five ICS critical controls (Lee and Conway) and CISA\'s five primary mitigations (2025). Both cover architecture and remote access; SANS adds incident response planning, monitoring and vulnerability management, CISA default passwords and manual operation[^sans5][^cisa_pm].',
      title: 'SANS five and CISA five side by side',
      state: { r: 3 },
      cap: (s) => ['Both lists start with the network: SANS asks for an architecture that supports visibility and enforcement; CISA names the two moves that matter most.', 'Both lists require remote access with MFA and tight control.', 'CISA lists default passwords separately because recent attacks used them.', 'SANS treats monitoring as its own control; CISA\'s list answers attacks on internet-connected OT that use "simple, repeatable, and scalable toolsets"[^cisa_pm].', 'SANS prioritizes fixes by risk to operations, since many OT systems cannot be patched quickly.', 'SANS asks for an ICS-specific response plan; CISA asks operators to practice running by hand.'][s.r],
      draw: (f, s) => Table([['Topic', 'SANS five', 'CISA five (2025)']].concat(CMP.map((r, i) => r.map((c) => ({ s: c, set: ['r', i], cls: c.startsWith('(') ? 'off' : '' })))), { colW: [92, 150, 170], hi: { [s.r + 1]: 'blu' }, size: 12 }),
    });

    const SLS = [
      ['SL 1', 'Casual or coincidental violation', 'a technician plugs in a laptop that carries malware'],
      ['SL 2', 'Intentional; simple means, low resources, generic skills, low motivation', 'the scripted July 2026 attacks on internet-facing PLCs'],
      ['SL 3', 'Intentional; sophisticated means, moderate resources, IACS-specific skills, moderate motivation', 'actors who reprogram PLCs with the vendors\' own engineering software'],
      ['SL 4', 'Intentional; sophisticated means, extended resources, IACS-specific skills, high motivation', 'a state group that studies a pipeline\'s alarm data before acting'],
    ];
    st({
      text: 'In [[iec62443]], each zone and conduit gets a target [[sl]] from 1 to 4, set by the kind of attacker it must resist; drag the level to {sl} to see the definition and an example attacker[^isa_qs].',
      title: 'ISA/IEC 62443 security levels (definitions condensed from the standard; examples are this course\'s)',
      state: { sl: 2 },
      controls: [{ k: 'sl', type: 'range', min: 1, max: 4, step: 1, label: 'Target security level', fmt: (v) => 'SL ' + v }],
      cap: (s) => `**SL ${s.sl}** example: ${SLS[s.sl - 1][2]}.`,
      draw: (f, s) => Table([['Level', 'Protects against']].concat(SLS.map((r) => [r[0], r[1]])), { colW: [60, 360], hi: { [s.sl]: 'blu' }, size: 12 }),
      art: { title: 'The seven foundational requirements (FR) behind each level', lang: 'text', body: 'FR 1  Identification and authentication control\nFR 2  Use control\nFR 3  System integrity\nFR 4  Data confidentiality\nFR 5  Restricted data flow\nFR 6  Timely response to events\nFR 7  Resource availability' },
      note: 'The standard distinguishes the target level (SL-T, from the risk assessment), the capability of a product (SL-C) and the level achieved in operation (SL-A)[^isa_qs].',
    });

    const GUIDE = [
      { t: 'May 6, 2025', s: 'Primary mitigations for OT', sub: 'CISA, FBI, EPA and DOE name five mitigations.', src: 'cisa_pm' },
      { t: 'Aug 13, 2025', s: 'Asset inventory guidance', sub: 'Five steps and 14 high-priority attributes.', src: 'cisa_inv' },
      { t: 'Jan 15, 2026', s: 'Secure connectivity principles', sub: 'Eight principles; the last is an isolation plan.', src: 'ncsc_conn' },
      { t: 'May 5, 2026', s: 'CI Fortify launched', sub: 'Plan to isolate and recover without telecom or vendors.', src: 'cif_news' },
      { t: 'Jul 22, 2026', s: 'AA26-097A updated', sub: 'Mode switch, modem isolation, integrity checks.', src: 'aa26' },
      { t: 'Jul 28, 2026', s: 'Advice for isolating vital systems', sub: 'Target: 3 months isolated while serving.', src: 'cif_iso' },
      { t: 'Aug 10, 2026', s: 'FERC approves NERC CIP-015-2', sub: 'Monitoring inside power-grid networks expands.', src: 'dragos_cip' },
      { t: 'Sep 21, 2026', s: 'NIST SP 800-82r4 draft', sub: 'Adds water, maritime and rail; built on CSF 2.0.', src: 'nist82' },
      { t: 'Nov 5, 2026', s: 'Refrigeration and cold chain advisory', sub: 'CISA, FBI, HHS, USDA and DOT, after the European supermarket attacks.', src: 'fridge_fs' },
    ];
    st({
      text: 'US and allied OT guidance from 2025 to 2026 moved from basic hygiene to planning for a crisis or conflict: inventory, connectivity, then isolation and recovery. Click an item to see what it added.',
      title: 'OT guidance, May 2025 to November 2026',
      state: { g: 5 },
      cap: (s) => `**${GUIDE[s.g].s}**: ${GUIDE[s.g].sub}[^${GUIDE[s.g].src}]`,
      draw: (f, s) => Timeline(GUIDE.map((g, i) => ({ t: g.t, s: g.s, sub: i === s.g ? g.sub : null, set: ['g', i] })), { on: s.g, width: 420 }),
      note: 'Sources: primary mitigations[^cisa_pm]; inventory[^cisa_inv]; connectivity[^ncsc_conn]; CI Fortify[^cif_news]; AA26-097A[^aa26]; isolation[^cif_iso]; CIP-015-2[^dragos_cip]; SP 800-82r4[^nist82]; refrigeration[^fridge_fs].',
    });

    const CIP = [
      { t: 'Oct 1, 2028', s: 'CIP-015-1 enforceable', sub: 'High and medium impact systems at control centers' },
      { t: 'Oct 1, 2029', s: 'CIP-015-2 phase 1', sub: 'Adds access-control, physical-security and supporting systems at control centers' },
      { t: 'Oct 1, 2030', s: 'CIP-015-2 phase 2a', sub: 'Remaining medium impact systems, plus protected cyber assets such as engineering workstations and supporting systems' },
      { t: 'Oct 1, 2031', s: 'CIP-015-2 fully enforceable', sub: 'Access-control and physical-security systems at all medium impact sites' },
    ];
    st({
      text: 'Grid operators will have to monitor inside their networks: [[nercip]] standard CIP-015 applies from October 1, 2028, expanding through 2031[^dragos_cip]. No such rule covers water; federal law only requires larger systems to assess risk and plan responses[^crs_water].',
      title: 'NERC CIP-015 internal network security monitoring: enforcement dates',
      frames: CIP.map((c) => ({ cap: `${c.t}: ${c.s}. ${c.sub}[^dragos_cip].` })),
      draw: (f) => Timeline(CIP.map((c, i) => ({ t: c.t, s: c.s, sub: i === f ? c.sub : null })), { on: f, upto: f, width: 420 }),
    });
    q({
      q: 'The July 2026 attacks used simple scripts and generic skills against internet-facing PLCs. What is the lowest ISA/IEC 62443 target security level a pump-station zone needs to resist them?',
      choices: ['SL 1', 'SL 2', 'SL 4'],
      a: 1,
      why: 'SL 2 protects against intentional violation "using simple means with low resources, generic skills, and low motivation"[^isa_qs]. SL 1 covers only casual or accidental violation.',
      hints: ['SL 1 covers only accidents and casual violation, not intentional attacks.', '', 'SL 4 is for well-resourced, highly motivated attackers; it is more than this threat requires.'],
    });
  },
});
