// How control systems get attacked: the two routes in, the 2026 campaigns, landmark incidents, why IT ransomware stops OT.
LESSON({
  id: 'ot-attacks',
  track: 'ot',
  title: 'How control systems get attacked',
  minutes: 35,
  card: 'Two routes into a control system, the 2026 campaigns step by step, and what each landmark incident teaches.',
  summary: 'The largest 2026 attacks on control systems did not need a break-in: the controllers were on the internet. The long way in, through office networks and remote access, is how patient state attackers work. Both routes end with changed values in a [[plc]].',
  keyPoints: [
    'The largest attacks on control systems in 2026 did not need a password or an exploit: in July, scripted commands reached more than 2,000 Rockwell [[plc|PLCs]] that answered from the internet, at more than 100 US water utilities among others[^bc_turntag].',
    'The long way in, through an office network or remote access, takes more skill: the 2015 Ukrainian blackout, the 2025 Polish wind and solar attack and VOLTZITE\'s intrusion into US pipelines (Dragos says it overlaps [[volttyphoon]]) came that way[^ua15][^certpl][^dragos_yir].',
    'Disabling safety and alarm logic is what makes an attack dangerous: in 2026 an attacker loaded a program that disabled shutdown and alarm logic, "allowing systems to enter unsafe conditions without notifying operators"[^aa26].',
    '[[ransomware|Ransomware]] that encrypts only office systems can still stop physical operations: Colonial Pipeline shut down all 5,500 miles of pipeline in 2021 because it could not yet tell whether the attack had reached its control network[^blount].',
    'Treat claims and early attributions as claims: the 2021 Oldsmar "poisoning" was probably not a hack, and the US government has not publicly named who attacked US water utilities in July 2026, while France has named the unit behind its October refrigeration sabotage[^oldsmar][^npr_water][^record_fr][^consilium].',
  ],
  defs: {
    ews: ['engineering workstation', 'computer', 'The computer that engineers use to write, download and change the programs in PLCs, using the vendor\'s software (Rockwell Studio 5000, Siemens TIA Portal). Whoever controls it can reprogram every controller it reaches.'],
    tag: ['tag', 'PLC data', 'A named variable in a controller\'s memory, such as `PUMP2_RUN` or `HI_LEVEL_ALARM`. Writing a tag changes what the controller does, without changing its program.'],
    projfile: ['project file', 'PLC data', 'The file that holds a PLC\'s whole program and settings. Engineering software uploads it from a controller, edits it, and downloads it back.'],
    enip: ['EtherNet/IP', 'protocol', 'The industrial protocol used by Rockwell (Allen-Bradley) controllers, carrying the Common Industrial Protocol (CIP) over TCP and UDP port 44818 (and UDP 2222 for I/O). Many older controllers accept reads and writes of tags with no login.'],
    sis: ['safety instrumented system', 'device', 'A separate controller whose only job is to shut a process down safely when it goes outside safe limits, for example closing a valve when pressure gets too high. Abbreviated SIS. TRITON (2017) targeted one.'],
    rtu: ['RTU', 'device', 'Remote terminal unit: a controller at a remote site (a substation, a pump station, a wind farm) that reports measurements to a control center and carries out its commands.'],
    edge: ['edge device', 'device', 'A device at the boundary of a network that faces the internet: a VPN gateway, firewall or cellular router. Attackers target them because one compromised edge device opens the network behind it.'],
    turntag: ['TURNTAG', 'malware', 'Malware named by Dragos in December 2026: a Python script that writes tag values to Rockwell controllers over EtherNet/IP. Used in July 2026 against controllers that answered from the internet. Dragos calls it the 10th known malware built for industrial control systems.'],
    shahidkaveh: ['Shahid Kaveh', 'threat actor', 'An offensive cyber unit of the Electronic and Cyber Centre of Iran\'s Islamic Revolutionary Guard Corps. It operates behind personas including "CyberAv3ngers". France blamed it for the October 2026 refrigeration sabotage, and the EU sanctioned it on December 14, 2026.'],
    volttyphoon: ['Volt Typhoon', 'threat actor', 'A Chinese state-sponsored group that US agencies say is pre-positioning inside US infrastructure networks to disrupt them in a crisis. Dragos tracks the overlapping group as VOLTZITE.'],
    sandworm: ['Sandworm', 'threat actor', 'A Russian military intelligence (GRU unit 74455) group behind the 2015 and 2016 Ukrainian blackouts. Dragos tracks the overlapping group as ELECTRUM.'],
    icskc: ['ICS Cyber Kill Chain', 'framework', 'A 2015 SANS model (Assante and Lee) that splits an attack on a control system into Stage 1, the intrusion into the networks, and Stage 2, developing and executing the attack on the physical process.'],
    attackics: ['ATT&CK for ICS', 'framework', 'MITRE\'s catalog of attacker behavior against industrial control systems: 12 tactics, including two with no equivalent in IT, Inhibit Response Function and Impair Process Control. Technique IDs look like T0883 (Internet Accessible Device).'],
    defrost: ['defrost cycle', 'process', 'A period when a refrigerated case heats its cooling coil to melt ice, usually less than an hour, with temperature alarms paused. In October 2026, attackers lengthened defrost cycles at about 700 French supermarkets.'],
  },
  sources: {
    aa26: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A, updated July 22, 2026)', by: 'FBI, CISA, NSA, EPA, DOE, CNMF, Treasury', d: '2026-07-22', u: 'https://www.ic3.gov/CSA/2026/260722.pdf' },
    bc_turntag: { t: 'New TurnTag ICS malware changed settings in attacks on water utilities', by: 'BleepingComputer', d: '2026-12-10', u: 'https://www.bleepingcomputer.com/news/security/new-turntag-ics-malware-changed-settings-in-attacks-on-water-utilities/' },
    npr_water: { t: 'Hacks on water facilities more widespread than previously thought, new research finds', by: 'NPR', d: '2026-12-09', u: 'https://www.npr.org/2026/12/09/nx-s1-6069939/cyberattack-water-facilities-research' },
    consilium: { t: 'Cyber-attacks: Council lists three Iranian individuals and one entity over recent hacks against France and the EU', by: 'Council of the European Union', d: '2026-12-14', u: 'https://www.consilium.europa.eu/en/press/press-releases/2026/12/14/cyber-attacks-council-lists-four-iranian-individuals-and-entity-over-recent-hacks-against-france-and-the-eu/' },
    cbs_aliq: { t: 'Pennsylvania lawmakers call for action after cyberattack on Aliquippa water system', by: 'CBS Pittsburgh (KDKA)', d: '2023-11-29', u: 'https://www.cbsnews.com/pittsburgh/news/pennsylvania-lawmakers-action-cyberattack-aliquippa-water-system/' },
    f24: { t: '"Unprecedented" cyberattack targets refrigeration units at hundreds of French supermarkets', by: 'France 24 with AFP', d: '2026-10-12', u: 'https://www.france24.com/en/france/20261012-french-supermarket-chains-say-cyberattack-shut-down-refrigerators' },
    unitronics: { t: 'Exploitation of Unitronics PLCs used in Water and Wastewater Systems', by: 'CISA', d: '2023-11-28', u: 'https://www.cisa.gov/news-events/alerts/2023/11/28/exploitation-unitronics-plcs-used-water-and-wastewater-systems' },
    record_fr: { t: 'France blames Iran for fridge cyberattacks, says some caused fires', by: 'The Record', d: '2026-11-09', u: 'https://therecord.media/france-blames-iran-for-fridge-cyberattacks' },
    sw_fridge: { t: 'Supermarket Refrigeration Attack Widens to Copeland, Dixell Controllers', by: 'SecurityWeek', d: '2026-10-15', u: 'https://www.securityweek.com/supermarket-refrigeration-attack-widens-to-copeland-dixell-controllers/' },
    senat: { t: '« Des défauts de sécurisation élémentaire et des mots de passe faibles » ont permis la cyberattaque contre les frigos de supermarchés (ANSSI director\'s Senate testimony)', by: 'Public Sénat', d: '2026-10-21', u: 'https://www.publicsenat.fr/actualites/politique/des-defauts-de-securisation-elementaire-et-des-mots-de-passe-faibles-ont-permis-la-cyberattaque-contre-les-frigos-de-supermarches' },
    metro: { t: 'Iranian hackers responsible for Los Angeles transit system breach, Israeli researchers say', by: 'Reuters via NBC News', d: '2026-05-26', u: 'https://www.nbcnews.com/tech/security/iranian-hackers-responsible-los-angeles-transit-system-breach-israeli-rcna346881' },
    npr_ships: { t: 'The U.S. government is investigating Iranian ties to as many as 50 hacked commercial vessels', by: 'NPR', d: '2026-11-24', u: 'https://www.npr.org/2026/11/24/nx-s1-6052994/hack-commercial-vessels-iran' },
    dragos_yir: { t: 'Dragos 2026 OT/ICS Cybersecurity Report: A Year in Review (press release)', by: 'Dragos', d: '2026-02-17', u: 'https://www.dragos.com/resources/press-release/dragos-2026-year-in-review-new-ot-threats-ransomware' },
    certpl: { t: 'Energy Sector Incident Report – 29 December 2025', by: 'CERT Polska', d: '2026-01-30', u: 'https://cert.pl/en/posts/2026/01/incident-report-energy-sector-2025/' },
    symantec: { t: 'W32.Stuxnet Dossier, version 1.4', by: 'Symantec', d: '2011-02', u: 'https://www.broadcom.com/doc/security-response-w32-stuxnet-dossier-11-en' },
    ua15: { t: 'Cyber-Attack Against Ukrainian Critical Infrastructure (IR-ALERT-H-16-056-01)', by: 'CISA (ICS-CERT)', d: '2016-02-25', u: 'https://www.cisa.gov/news-events/ics-alerts/ir-alert-h-16-056-01' },
    eset_ind: { t: 'Industroyer: Biggest threat to industrial control systems since Stuxnet', by: 'ESET', d: '2017-06-12', u: 'https://www.eset.com/blog/en/research/industroyer-biggest-threat-industrial-control-systems-since-stuxnet/' },
    triton: { t: 'Attackers Deploy New ICS Attack Framework "TRITON" and Cause Operational Disruption to Critical Infrastructure', by: 'Mandiant', d: '2017-12-14', u: 'https://cloud.google.com/blog/topics/threat-intelligence/attackers-deploy-new-ics-attack-framework-triton' },
    treasury: { t: 'Treasury Sanctions Russian Government Research Institution Connected to the Triton Malware', by: 'US Department of the Treasury', d: '2020-10-23', u: 'https://home.treasury.gov/news/press-releases/sm1162' },
    oldsmar: { t: 'Official: Hack of Oldsmar city water treatment plant in 2021 may not have happened', by: 'WUSF', d: '2023-04-13', u: 'https://www.wusf.org/local-state/2023-04-13/official-hack-oldsmar-city-water-treatment-plant-2021' },
    blount: { t: 'Testimony of Joseph Blount, CEO, Colonial Pipeline Company, Senate Homeland Security and Governmental Affairs Committee', by: 'US Senate', d: '2021-06-08', u: 'https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf' },
    carmakal: { t: 'Testimony of Charles Carmakal, Mandiant, House Homeland Security Committee', by: 'US House of Representatives', d: '2021-06-09', u: 'https://docs.house.gov/meetings/HM/HM00/20210609/112689/HHRG-117-HM00-Wstate-CarmakalC-20210609.pdf' },
    doj_colonial: { t: 'Department of Justice Seizes $2.3 Million in Cryptocurrency Paid to the Ransomware Extortionists Darkside', by: 'US Department of Justice', d: '2021-06-07', u: 'https://www.justice.gov/archives/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside' },
    aa22: { t: 'APT Cyber Tools Targeting ICS/SCADA Devices (AA22-103A)', by: 'DOE, CISA, NSA, FBI', d: '2022-04-13', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-103a' },
    aa23: { t: 'IRGC-Affiliated Cyber Actors Exploit PLCs in Multiple Sectors, Including US Water and Wastewater Systems Facilities (AA23-335A)', by: 'FBI, CISA, NSA, EPA, INCD', d: '2023-12-01', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-335a' },
    frosty: { t: 'FrostyGoop ICS Malware Intel Brief', by: 'Dragos', d: '2024-07', u: 'https://hub.dragos.com/hubfs/Reports/Dragos-FrostyGoop-ICS-Malware-Intel-Brief-0724_r2.pdf' },
    sans_kc: { t: 'The Industrial Control System Cyber Kill Chain', by: 'SANS Institute (Michael J. Assante, Robert M. Lee)', d: '2015-10', u: 'https://www.giac.org/research-papers/36297' },
    mitre_ics: { t: 'ICS Matrix (tactics and techniques)', by: 'MITRE ATT&CK', d: '2026', u: 'https://attack.mitre.org/matrices/ics/' },
  },
  build(ch, st, q) {
    // ------------------------------------------------------------------ chapter 1: two routes in
    ch('Two routes in');
    const ROUTES = [
      { k: 'exposed', name: 'straight to the controller', hops: ['atk', 'plc'], gate: ['atk', 'plc'], why: 'not on the internet' },
      { k: 'mfa', name: 'through remote access', hops: ['atk', 'vpn', 'ews', 'plc'], gate: ['atk', 'vpn'], why: 'MFA required' },
      { k: 'seg', name: 'through the office network', hops: ['atk', 'mail', 'pc', 'ews', 'plc'], gate: ['pc', 'ews'], why: 'firewall' },
    ];
    const routeOpen = (s) => ROUTES.map((r) => (r.k === 'exposed' ? s.exposed : !s[r.k]));
    const PY_LINKS = [
      ['("internet", "plc"),', 'controller answers on port 44818', (s) => s.exposed, 'removed: controller taken off the internet'],
      ['("internet", "vpn"),', 'a stolen password is enough', (s) => !s.mfa, 'removed: VPN now requires MFA'],
      ['("vpn", "ews"),', '', () => true, ''],
      ['("internet", "email"), ("email", "office_pc"),', '', () => true, ''],
      ['("office_pc", "ews"),', 'office and plant networks joined', (s) => !s.seg, 'removed: firewall between office and plant'],
      ['("ews", "plc"),', 'engineering workstation programs the PLC', () => true, ''],
    ];
    st({
      text: 'An attacker reaches a [[plc]] by one of three routes: straight to a controller that answers from the internet, through a remote-access gateway with a stolen password, or the long way through the office network to the [[ews]]. Flip the switches to close routes.',
      title: 'Routes from the internet to a controller (example network)',
      state: { exposed: true, mfa: false, seg: false },
      controls: [
        { k: 'exposed', type: 'toggle', label: 'Controller reachable from the internet' },
        { k: 'mfa', type: 'toggle', label: 'Remote access requires [[mfa]]' },
        { k: 'seg', type: 'toggle', label: 'Firewall between office and plant networks' },
      ],
      calc: (s) => {
        const o = routeOpen(s), n = o.filter(Boolean).length;
        return { n, open: n ? ROUTES.filter((r, i) => o[i]).map((r) => r.name).join('; ') : 'none' };
      },
      cap: (s) => (s.n ? '**{n} of 3** routes reach the PLC: {open}.' : 'No route reaches the PLC: each of the three is closed by a different control.'),
      draw: (f, s) => {
        const o = routeOpen(s);
        const on = (a, b) => ROUTES.some((r, i) => o[i] && r.hops.some((h, j) => h === a && r.hops[j + 1] === b));
        const gateOf = (a, b) => ROUTES.findIndex((r, i) => !o[i] && r.gate[0] === a && r.gate[1] === b);
        const L = (a, b, label, extra = {}) => {
          const g = gateOf(a, b);
          if (g >= 0) return { a, b, label: ROUTES[g].why, cls: 'blu', dash: true, plain: true, ...extra };
          return { a, b, label: on(a, b) ? label : '', cls: on(a, b) ? 'acc' : 'off', ...extra };
        };
        const hot = (id) => ROUTES.some((r, i) => o[i] && r.hops.includes(id));
        return Net({
          nodes: {
            atk: { at: [1, 0], icon: 'attacker', label: 'Attacker', sub: '203.0.113.50', cls: 'acc' },
            mail: { at: [0, 1], icon: 'email', label: 'Phishing email', cls: hot('mail') ? 'acc' : '' },
            vpn: { at: [1, 1], icon: 'vpn', label: 'Remote access', sub: 'VPN gateway', cls: hot('vpn') ? 'acc' : '' },
            pc: { at: [0, 2], icon: 'laptop', label: 'Office PC', cls: hot('pc') ? 'acc' : '' },
            ews: { at: [1, 2], icon: 'desktop', label: 'Engineering workstation', cls: hot('ews') ? 'acc' : '' },
            plc: { at: [2, 2], icon: 'plc', label: 'PLC', sub: 'pump station', cls: s.n ? 'acc' : 'blu' },
          },
          links: [
            L('atk', 'plc', 'port 44818'),
            L('atk', 'vpn', 'password'),
            L('vpn', 'ews', ''),
            L('atk', 'mail', ''),
            L('mail', 'pc', 'opened'),
            L('pc', 'ews', 'flat network'),
            L('ews', 'plc', 'program'),
          ],
          zones: [{ from: [0, 1], to: [0, 2], label: 'office' }, { from: [1, 2], to: [2, 2], label: 'plant' }],
        }, { cw: 140, rh: 118 });
      },
      art: {
        title: 'Every route from the internet to the PLC (Python; follows the switches)', lang: 'py',
        body: (s) => {
          const keep = PY_LINKS.map(([code, note, ok, gone]) => (ok(s) ? `    ${code}${note ? ' '.repeat(Math.max(1, 34 - code.length)) + '# ' + note : ''}` : `    # ${code.replace(/,$/, '')}  ${gone}`));
          const routes = ROUTES.filter((r, i) => routeOpen(s)[i]).map((r) => '# ' + r.hops.map((h) => ({ atk: 'internet', mail: 'email', pc: 'office_pc' }[h] || h)).join(' -> '));
          return ['links = ['].concat(keep, [']', 'def routes(node, goal, path=()):', '    path += (node,)', '    if node == goal:', '        yield path', '        return', '    for a, b in links:', '        if a == node and b not in path:', '            yield from routes(b, goal, path)', 'found = [" -> ".join(r) for r in routes("internet", "plc")]', 'print("routes found:", len(found))', 'for r in found:', '    print(r)', `# routes found: ${routes.length}`], routes).join('\n');
        },
        hl: (s) => [1, 2, 5].filter((i, j) => (j === 0 ? !s.exposed : j === 1 ? s.mfa : s.seg)),
      },
    });

    st({
      text: 'The number of exposed controllers sets the number of victims: if {exposed} controllers answer from the internet, {removed} of them are taken off it, and {accept} of the rest accept commands without a password, one script can change {victims} controllers.',
      title: 'Each square is 1% of the exposed controllers',
      state: { exposed: 2000, removed: 0, accept: 97 },
      controls: [
        { k: 'exposed', type: 'range', min: 100, max: 5000, step: 100, label: 'Controllers that answer from the internet' },
        { k: 'removed', type: 'range', min: 0, max: 100, step: 5, label: 'Share taken off the internet', fmt: (v) => v + '%' },
        { k: 'accept', type: 'range', min: 0, max: 100, step: 1, label: 'Share of the rest that accept commands without a password', fmt: (v) => v + '%' },
      ],
      calc: (s) => ({ victims: Math.floor((s.exposed * (100 - s.removed) * s.accept) / 10000) }),
      cap: 'Vermilion: changed by the script. Blue: taken off the internet. Grey: still exposed but refused the commands. Dragos counted more than 2,000 exposed Rockwell controllers in the July 2026 campaign, and the first wave changed values in 97% of the controllers it targeted[^bc_turntag].',
      draw: (f, s) => {
        const nRem = Math.round(s.removed), nHit = Math.round((100 - nRem) * s.accept / 100);
        const cells = [...Array(10)].map((_, r) => [...Array(10)].map((__, c) => { const i = r * 10 + c; return i < nRem ? 'blu' : i < nRem + nHit ? 'acc' : ''; }));
        return H([Grid(Array(10).fill(''), [], cells, { cs: 24 }), V([Stat(s.victims.toLocaleString('en-US'), 'controllers changed', { cls: 'acc' }), Stat(Math.round(s.exposed * s.removed / 100).toLocaleString('en-US'), 'taken off the internet', { cls: 'blu' })], { gap: 18 })], { gap: 28 });
      },
      art: {
        title: 'Victims of one scripted night (Python)', lang: 'py',
        body: (s) => `exposed = ${s.exposed}   # answer from the internet\nremoved = ${s.removed}   # percent taken off it\naccept = ${s.accept}   # percent of the rest with no password\nvictims = exposed * (100 - removed) * accept // 10000\nprint(victims)   # ${s.victims}`,
        hl: [4],
      },
      note: 'The model ignores time: a script that spends five seconds on each controller covers 2,000 of them in under three hours.',
    });

    st({
      text: 'Finding the controllers does not take much skill: internet-wide scanners record every address that answers on [[enip]] port 44818, together with the vendor and model the controller reports about itself.',
      title: 'What a scanner records for one controller (example)',
      draw: () => Doc('Search results: port 44818 (example)', [
        { s: '1,912 results', b: true },
        { s: '198.51.100.23   MicroLogix 1400', mono: true, cls: 'acc' },
        { s: '198.51.100.87   CompactLogix', mono: true },
        { s: '203.0.113.14    MicroLogix 1100', mono: true },
        { s: '203.0.113.201   Micro850', mono: true },
        { s: '…', dim: true },
      ], { width: 380, icon: 'search' }),
      cap: 'Each line is a controller that answered a request anyone can send. AA26-097A lists the ports the 2026 attackers used: 44818 and 2222 (Rockwell), 102 (Siemens), 502 (Modbus) and 22 on cellular modems[^aa26].',
      art: {
        title: 'One scanner record (example values; the fields are the ones EtherNet/IP\'s List Identity reply carries)', lang: 'json',
        body: '{\n  "ip": "198.51.100.23",\n  "port": 44818,\n  "protocol": "EtherNet/IP",\n  "list_identity": {\n    "vendor_id": 1,\n    "vendor": "Rockwell Automation/Allen-Bradley",\n    "device_type": 14,\n    "device_type_name": "Programmable Logic Controller",\n    "product_name": "MicroLogix 1400",\n    "ip_reported_by_device": "192.168.1.10"\n  },\n  "asn": "AS64500 Example Rural ISP"\n}',
        hl: [8, 9],
      },
      note: 'The device also reports its internal address (192.168.1.10): the controller sits on a private network that a modem or router forwards to the internet.',
    });

    const UA = (f) => ({
      nodes: {
        atk: { at: [0, 0], icon: 'attacker', label: 'Attackers', cls: 'acc' },
        it: { at: [1, 0], icon: 'laptop', label: 'Office network', cls: f >= 0 ? 'acc' : '' },
        vpn: { at: [2, 0], icon: 'vpn', label: 'VPN', cls: f >= 2 ? 'acc' : '' },
        scada: { at: [2, 1], icon: 'hmi', label: 'Control center', sub: 'SCADA', cls: f >= 2 ? 'acc' : '' },
        sub: { at: [1, 1], icon: 'bolt', label: 'Substations', sub: 'breakers', cls: f >= 3 ? 'acc' : '' },
        cust: { at: [0, 1], icon: 'users', label: 'Customers', sub: '~225,000', cls: f >= 3 ? 'acc' : '' },
      },
      links: [
        { a: 'atk', b: 'it', label: 'email', cls: 'acc', pkt: f === 0 ? 0.55 : null },
        { a: 'it', b: 'vpn', label: f >= 1 ? 'passwords' : '', cls: f >= 1 ? 'acc' : 'off', pkt: f === 1 ? 0.5 : null },
        { a: 'vpn', b: 'scada', cls: f >= 2 ? 'acc' : 'off', pkt: f === 2 ? 0.5 : null },
        { a: 'scada', b: 'sub', label: f >= 3 ? 'open' : '', cls: f >= 3 ? 'acc' : 'off', pkt: f === 3 ? 0.5 : null },
        { a: 'sub', b: 'cust', label: f >= 3 ? 'power off' : '', cls: f >= 3 ? 'acc' : 'off' },
      ],
    });
    st({
      text: 'The long way takes months and skill: on December 23, 2015, attackers who had collected legitimate passwords logged in through VPNs to three Ukrainian power distributors and used the operators\' own control software to open breakers, cutting power to about 225,000 customers[^ua15].',
      title: 'Ukraine, December 23, 2015',
      frames: [
        { cap: 'Malware arrived in the utilities\' office networks through email attachments; ICS-CERT notes that its exact role is unconfirmed[^ua15].', hl: [0] },
        { cap: 'The attackers collected legitimate usernames and passwords, including for remote access.', hl: [1] },
        { cap: 'They logged in through the VPN to the control environment, as an employee would.', hl: [2] },
        { cap: 'Using the operators\' own software, they opened breakers at substations of three companies within 30 minutes of each other.', hl: [3] },
        { cap: 'Then they slowed recovery: wiped computers with KillDisk, corrupted firmware on serial-to-Ethernet converters at substations and scheduled outages of backup power supplies, which ICS-CERT calls an attempt to interfere with restoration.', hl: [4] },
      ],
      draw: (f) => Net(UA(f), { cw: 150, rh: 112 }),
      art: { title: 'The sequence, as ICS-CERT described it', lang: 'text', body: '1  office networks infected (malicious email attachments)\n2  legitimate credentials collected, including VPN accounts\n3  remote login to the control environment through the VPN\n4  breakers opened with existing control software, three companies\n5  KillDisk wipe, converter firmware corrupted, UPS outages scheduled' },
    });

    const TWO = [
      ['Attack', 'First device the attacker reached', 'Route'],
      ['July 2026 water waves', 'Rockwell PLCs on the internet', { s: 'direct', cls: 'acc' }],
      ['AA26-097A campaign', 'PLCs and cellular modems on the internet', { s: 'direct', cls: 'acc' }],
      ['French fridges, Oct 2026', 'Refrigeration controllers on the internet', { s: 'direct', cls: 'acc' }],
      ['Polish wind and solar, Dec 2025', 'FortiGate VPN without MFA', { s: 'remote access', cls: 'blu' }],
      ['Up to 50 ships, 2026', 'FortiGate firewalls', { s: 'remote access', cls: 'blu' }],
      ['VOLTZITE pipelines, 2025', 'Cellular gateways', { s: 'remote access', cls: 'blu' }],
      ['LA Metro, March 2026', 'Metro\'s computer network (entry point not public)', { s: 'IT network' }],
    ];
    st({
      text: 'The 2026 attacks with the most victims took the direct route; attackers who came through remote-access devices or office networks moved more slowly and went deeper, pulling configurations or moving from ship IT toward ship controls. Click a row.',
      title: 'Which route recent attacks took',
      state: { r: 0 },
      cap: (s) => ['Dragos: two waves of scripted commands against more than 2,000 exposed controllers[^bc_turntag].', 'Seven US agencies: actors connected to exposed PLCs from leased hosting with the vendors\' own software[^aa26].', 'ANSSI\'s director: equipment directly on the internet, protected by weak passwords[^senat].', 'CERT Polska: VPN accounts defined in the firewall\'s configuration, with no second factor[^certpl].', 'A US official: known FortiGate vulnerabilities, then a pivot from ship IT toward controls[^npr_ships].', 'Dragos: compromised Sierra Wireless AirLink gateways, then engineering workstations[^dragos_yir].', 'Reuters: an intrusion that forced Metro to shut down parts of its network[^metro].'][s.r],
      draw: (f, s) => Table(TWO.map((row, i) => (i === 0 ? row : row.map((c, j) => (typeof c === 'string' ? { s: c, set: ['r', i - 1] } : { ...c, set: ['r', i - 1] }))) ), { colW: [140, 170, 100], hi: { [s.r + 1]: 'ink' }, size: 12 }),
    });
    q({
      q: 'A small water district\'s pump-station PLC answers on port 44818 from the internet. Which single change closes the route the largest 2026 attacks used?',
      choices: ['Require MFA on the district\'s VPN', 'Put the PLC behind a firewall so it no longer answers from the internet', 'Install antivirus on the engineering workstation'],
      a: 1,
      why: 'The July 2026 attackers did not log in anywhere: they sent commands straight to controllers that answered from the internet. Removing the exposure removes the route.',
      hints: ['MFA protects the remote-access route, which these attackers did not use.', '', 'The attackers never touched the workstation; they wrote to the PLC directly.'],
    });

    // ------------------------------------------------------------------ chapter 2: 2026, step by step
    ch('The 2026 campaigns, step by step');
    const EV = [
      { t: 'Mar 16', s: 'LA Metro detects an intrusion', sub: 'Arrival screens and fare-card reloads disrupted; trains and buses kept running.', src: 'metro' },
      { t: 'Apr 7', s: 'AA26-097A: Iranian-affiliated actors disrupting PLCs', sub: 'Activity since at least March 2026 against internet-exposed controllers.', src: 'aa26' },
      { t: 'Jul 22', s: 'AA26-097A updated', sub: 'Siemens and Schneider added; at one victim, shutdown and alarm logic disabled.', src: 'aa26' },
      { t: 'Jul 26–27', s: 'Wave 1: about 1,800 MicroLogix controllers', sub: 'Attempts to lock operators out; one utility offline; boil-water advisories.', src: 'bc_turntag', cls: 'acc' },
      { t: 'Jul 28–31', s: 'Wave 2: TURNTAG on about 300 CompactLogix', sub: 'Values quietly changed in water, oil and gas and manufacturing.', src: 'bc_turntag', cls: 'acc' },
      { t: 'Aug', s: 'FBI and Coast Guard board two foreign commercial ships', sub: 'Ships bound for US ports; no disruption reported.', src: 'npr_ships' },
      { t: 'Oct 11–12', s: 'About 700 French supermarkets: fridges forced into defrost', sub: 'Food losses and at least 15 fires.', src: 'f24][^consilium', cls: 'acc' },
      { t: 'Nov 9', s: 'France blames IRGC unit Shahid Kaveh', sub: 'Paris prosecutor seeks arrest warrants for its leaders.', src: 'record_fr' },
      { t: 'Nov 24', s: 'Up to 50 ships under investigation', sub: 'Entry through known FortiGate flaws.', src: 'npr_ships' },
      { t: 'Dec 9–10', s: 'Dragos discloses TURNTAG', sub: 'The 10th known malware built for industrial control systems.', src: 'npr_water' },
      { t: 'Dec 14', s: 'EU sanctions Shahid Kaveh, the IRGC cyber center\'s head and two unit officers', sub: 'Asset freezes and travel bans.', src: 'consilium' },
    ];
    st({
      text: 'Through 2026 the attacks on control systems escalated from screen tampering to changing values at scale: click an event to see what happened and who reported it.',
      title: '2026 attacks on control systems',
      note: 'France\'s attribution of November 9 came in a report by its Cyber Crisis Coordination Centre, which brings together ANSSI, military cyber command and the two intelligence services[^record_fr].',
      state: { e: 3 },
      calc: (s) => ({ ev: EV[s.e].s + ' (' + EV[s.e].t + ').' }),
      cap: (s) => `Selected: **{ev}** Source[^${EV[s.e].src}].`,
      draw: (f, s) => Timeline(EV.map((e, i) => ({ t: e.t, s: e.s, sub: i === s.e ? e.sub : null, cls: e.cls, set: ['e', i] })), { on: s.e, width: 420 }),
    });

    st({
      text: 'The July water attacks came in two waves: the first tried to stop about 1,800 MicroLogix controllers and lock operators out, with effects operators could see; the second quietly changed values in about 300 CompactLogix controllers, which an operator would see only by comparing against the old settings[^bc_turntag][^npr_water].',
      title: 'What an operator saw (example screens)',
      frames: [
        { cap: 'Wave 1, July 26–27: the attackers tried to stop controllers, erase memory, change passwords and change IP addresses. One utility went offline; others lost pressure, ran by hand and issued boil-water advisories[^bc_turntag].', hl: [0, 1] },
        { cap: 'Wave 2, July 28–31: [[turntag]] wrote new values to [[tag|tags]]: pumps started, alarms disabled or extended, operating limits moved outside safe ranges. The screen still looks normal[^bc_turntag].', hl: [2, 3] },
      ],
      draw: (f) => V([
        Bars([{ label: 'Wave 1', v: 1800, text: '~1,800', cls: f === 0 ? 'acc' : 'off' }, { label: 'Wave 2', v: 300, text: '~300', cls: f === 1 ? 'acc' : 'off' }], { width: 200, title: 'Controllers targeted' }),
        f === 0
          ? Doc('Pump station 3: HMI', [{ s: 'COMMUNICATION LOST: PLC 10.1.3.20', b: true, cls: 'acc' }, 'Login to controller: password rejected', 'Last value: tank 62%', { s: 'Operator action: drive to the site', dim: true }], { width: 300, icon: 'hmi' })
          : Doc('Pump station 3: HMI', ['Tank level  62%    Pump 2  RUN', 'Pressure    58 psi', { s: 'High-level alarm  98% (was 85%)', cls: 'acc' }, { s: 'No alarms active', dim: true }], { width: 300, icon: 'hmi' }),
      ], { gap: 16 }),
      art: { title: 'The two waves (Dragos, via BleepingComputer and NPR)', lang: 'text', body: 'wave 1  Jul 26-27  ~1,800 MicroLogix 1100/1400\n        stop controllers, erase memory, change passwords and IPs\nwave 2  Jul 28-31  ~300 CompactLogix, TURNTAG malware\n        read tags, overwrite them, reconnect and verify' },
    });

    st({
      text: '[[turntag]] does not need an exploit or a password: it reads a controller\'s current [[tag]] values, overwrites them from a hard-coded list, then reconnects to check that the new values stuck[^bc_turntag].',
      title: 'TURNTAG\'s three moves against one controller',
      frames: [
        { cap: 'It connects on port 44818 and reads the current values of the tags on its list, keeping a record.', hl: [3] },
        { cap: 'It writes the values from its hard-coded list: start a pump, raise an alarm limit, switch alarms off.', hl: [4, 5] },
        { cap: 'It reconnects and reads the tags again to confirm the writes worked. Dragos believes most changes were experiments based on guesses, not on an understanding of the process[^bc_turntag].', hl: [6, 7, 8] },
      ],
      draw: (f) => Seq([['TURNTAG', null, 'code'], ['PLC tags', null, 'plc']], [
        { a: 0, b: 1, label: 'read 4 tags' },
        { a: 1, b: 0, label: 'PUMP2_RUN=0 … HI_LEVEL_ALARM=85', ret: true },
        { a: 0, b: 1, label: 'write PUMP2_RUN=1, ALARM_ENABLE=0 …' },
        { a: 1, b: 0, label: 'OK', ret: true },
        { a: 0, b: 1, label: 'reconnect, read again' },
        { a: 1, b: 0, label: '4 of 4 changed', ret: true },
      ].slice(0, (f + 1) * 2), f * 2 + 1, { gx: 290 }),
      art: {
        title: 'The same three moves against a simulated controller (Python; made-up tags)', lang: 'py',
        body: `plc = {"PUMP2_RUN": 0, "HI_LEVEL_ALARM": 85.0, "ALARM_ENABLE": 1, "MAX_PRESSURE": 120.0}\nNEW = {"PUMP2_RUN": 1, "HI_LEVEL_ALARM": 101.0, "ALARM_ENABLE": 0, "MAX_PRESSURE": 200.0}\n\nsaved = {tag: plc[tag] for tag in NEW}           # 1. record current values\nfor tag, value in NEW.items():                   # 2. overwrite from a hard-coded list\n    plc[tag] = value\nchanged = [t for t in NEW if plc[t] == NEW[t]]   # 3. reconnect and verify\nprint(len(changed), "of", len(NEW), "tags changed")      # 4 of 4 tags changed\nprint(saved["HI_LEVEL_ALARM"], "->", plc["HI_LEVEL_ALARM"])   # 85.0 -> 101.0`,
      },
      note: 'Controllers of this kind accept tag reads and writes from any address that can reach port 44818. [[@ot-protocols]] shows why industrial protocols do not carry a login.',
    });

    st({
      text: 'The campaign in advisory AA26-097A used the vendors\' own engineering software from rented servers: it uploaded each controller\'s [[projfile|project file]], changed the logic and downloaded it back, and at one victim the new program kept normal operation but disabled shutdown and alarm logic[^aa26].',
      title: 'Program change through engineering software',
      frames: [
        { cap: 'From leased hosting, the actors connected to internet-facing PLCs with Studio 5000 Logix Designer, EcoStruxure Control Expert or TIA Portal[^aa26].', hl: [0] },
        { cap: 'They copied the project files out of the controllers.', hl: [0] },
        { cap: 'They modified or deleted logic, including Add-On Instructions, and downloaded the changed program to the controller.', hl: [1] },
        { cap: 'The new program ran the process as before but no longer shut it down or raised alarms when it left safe limits. HMI and SCADA displays were manipulated too.', hl: [1, 2] },
      ],
      draw: (f) => Seq([['Leased server', null, 'cloud'], ['PLC', null, 'plc'], ['Operator HMI', null, 'hmi']], [
        { a: 0, b: 1, label: 'connect, port 44818' },
        { a: 1, b: 0, label: 'upload project file', ret: true },
        { a: 0, b: 1, label: 'download new logic' },
        { a: 1, b: 2, label: 'display looks normal' },
      ].slice(0, f + 1), f, { gx: 160 }),
      art: { title: 'AA26-097A, Technical Details (quoted, July 22, 2026 version)', lang: 'text', body: '"The actors used leased, third-party hosted infrastructure and manufacturers\' PLC programming software to connect to misconfigured victim PLCs." ... "exfiltrate device project files"\n"modification and deletion of project file logic, to include Add-On Instructions (AOIs) and data manipulation on HMI and SCADA displays"\n"the changes disabled critical shutdown and alarm logic, allowing systems to enter unsafe conditions without notifying operators"' },
    });

    st({
      text: 'Alarm and shutdown logic catch a fault before it causes damage; drag the clock to {t} and switch the logic off to see why removing them, an [[attackics]] tactic called Inhibit Response Function, is the step that makes an attack dangerous.',
      title: 'A tank filling with a pump stuck on (made-up example)',
      state: { t: 40, alarm: true, trip: true },
      controls: [
        { k: 't', type: 'range', min: 0, max: 60, step: 1, label: 'Minutes since the pump stuck on', fmt: (v) => v + ' min' },
        { k: 'alarm', type: 'toggle', label: 'High-level alarm logic' },
        { k: 'trip', type: 'toggle', label: 'Shutdown logic' },
      ],
      calc: (s) => {
        const raw = 50 + s.t, level = s.trip && raw >= 95 ? 95 : Math.min(100, raw);
        const told = s.alarm && raw >= 85, spill = level >= 100;
        return { level, outcome: spill ? (told ? 'tank overflows; the operator was warned at 85% but had to act by hand' : 'tank overflows and nobody was told') : s.trip && raw >= 95 ? 'pump stopped at 95%; no harm' : told ? 'operator warned at 85%' : 'level rising; nothing has fired yet' };
      },
      cap: 'Level **{level}%**: {outcome}.',
      draw: (f, s) => Raw(380, 230, (x, y) => {
        const tx = x + 66, ty = y + 14, tw = 140, th = 190, lv = (p) => ty + th - (p / 100) * th;
        let o = `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="8" class="bx"/>`;
        o += `<rect x="${tx + 2}" y="${lv(s.level)}" width="${tw - 4}" height="${ty + th - 2 - lv(s.level)}" rx="5" class="bar ${s.level >= 100 ? 'acc' : 'blu'}" style="opacity:.55"/>`;
        if (s.level >= 100) o += `<path d="M${tx + tw} ${ty + 4} q 20 10 26 60" class="ln acc"/><text x="${tx + tw + 30}" y="${ty + 80}" font-size="12" class="bold accT">overflow</text>`;
        const mark = (p, label, on) => `<path d="M${tx - 8} ${lv(p)} H${tx + tw + 8}" class="ln ${on ? '' : 'off'}" stroke-dasharray="4 3"/><text x="${tx + tw + 14}" y="${lv(p) + 4}" font-size="12" class="${on ? 'bold' : 'dim'}">${label}${on ? '' : ' (removed)'}</text>`;
        o += mark(85, '85% alarm', s.alarm) + mark(95, '95% stop pump', s.trip);
        o += `<text x="${tx + tw / 2}" y="${lv(s.level) + 22}" text-anchor="middle" font-size="14" class="bold halo">${s.level}%</text>`;
        const stopped = s.trip && 50 + s.t >= 95;
        o += `<path d="M${x + 40} ${ty + th - 14} H${tx}" class="ln ${stopped ? 'blu' : 'acc'}"/>` + Icon('pump', { size: 26, cls: stopped ? 'blu' : 'acc' }).d(x + 12, ty + th - 27);
        o += `<text x="${x + 4}" y="${ty + th + 14}" text-anchor="start" font-size="11.5" class="${stopped ? 'bluT' : 'accT'} bold">pump ${stopped ? 'off' : 'on'}</text>`;
        return o;
      }),
      art: {
        title: 'Protection logic in the PLC (structured text, example)', lang: 'text',
        body: (s) => `(* Tank T-1 protection (example) *)\n${s.alarm ? 'IF LT101 >= 85.0 THEN HI_ALARM := TRUE; END_IF;   (* warn the operator *)' : '(* alarm rung removed *)'}\n${s.trip ? 'IF LT101 >= 95.0 THEN P2_RUN := FALSE; END_IF;     (* stop the pump *)' : '(* shutdown rung removed *)'}`,
        hl: (s) => [1, 2].filter((i) => (i === 1 ? !s.alarm : !s.trip)),
      },
    });

    const fridge = (D, Ts) => {
      let temp = 3, hot = 0, peak = 3, at7 = 3;
      const pts = [];
      for (let step = 0; step < 120; step++) {
        const t = step / 10;
        if (t >= 1 && t < 1 + D) temp += (Ts - temp) * 0.05; else temp += (3 - temp) * 0.12;
        peak = Math.max(peak, temp); if (temp > 5) hot++;
        if (step === 89) at7 = temp;
        pts.push(temp);
      }
      return { pts, hot: hot / 10, peak: Math.round(peak), at7: Math.round(at7) };
    };
    st({
      text: 'The French refrigeration attack changed settings, not code: in this made-up model, defrost runs for {dh} instead of about an hour and heats toward {ts}, so cases peak at {peak} °C and spend {hot} hours above 5 °C while alarms wait for defrost to end.',
      title: 'One refrigerated case overnight (made-up model)',
      state: { dh: 8, ts: 50 },
      controls: [
        { k: 'dh', type: 'range', min: 1, max: 8, step: 1, label: '[[defrost]] length', fmt: (v) => v + ' h' },
        { k: 'ts', type: 'range', min: 10, max: 50, step: 5, label: 'Defrost stop temperature', fmt: (v) => v + ' °C' },
      ],
      calc: (s) => { const r = fridge(s.dh, s.ts); return { peak: r.peak, hot: r.hot.toFixed(1), at7: r.at7 }; },
      cap: 'At 07:00, when staff arrive, the case is at **{at7} °C**. Reported values: up to 50 °C for six hours at Intermarché stores, and defrost lengthened from one hour to as many as eight, which delayed alarms[^sw_fridge].',
      draw: (f, s) => {
        const r = fridge(s.dh, s.ts), W = 440, Hh = 200, X = (i) => 40 + (i / 120) * (W - 60), Y = (v) => 170 - (v / 55) * 150;
        return Raw(W, Hh, (x, y) => {
          let o = `<rect x="${x + X(10)}" y="${y + 18}" width="${X(10 + s.dh * 10) - X(10)}" height="152" class="cl acc" style="opacity:.35"/>`;
          o += `<text x="${x + X(10) + 4}" y="${y + 14}" font-size="11.5" class="accT bold">defrost: alarms paused</text>`;
          for (const v of [0, 5, 25, 50]) o += `<path d="M${x + 40} ${y + Y(v)} H${x + W - 20}" class="rule"/><text x="${x + 34}" y="${y + Y(v) + 4}" text-anchor="end" font-size="11" class="mono dim">${v}°</text>`;
          o += `<path d="M${r.pts.map((v, i) => `${x + X(i)} ${y + Y(v)}`).join(' L')}" class="ln acc"/>`;
          ['22:00', '01:00', '04:00', '07:00', '10:00'].forEach((t, i) => { o += `<text x="${x + X(i * 30)}" y="${y + 190}" text-anchor="middle" font-size="11" class="mono dim">${t}</text>`; });
          o += `<path d="M${x + X(90)} ${y + 22} V${y + 170}" class="ln blu" stroke-dasharray="4 3"/><text x="${x + X(90) + 4}" y="${y + 30}" font-size="11.5" class="bluT bold">staff arrive</text>`;
          return o;
        });
      },
      art: {
        title: 'The same model (Python; made-up rates)', lang: 'py',
        body: (s) => `DEFROST_HOURS = ${s.dh}      # normal: about 1\nSTOP_TEMP_C = ${s.ts}       # reported: cases reached 50 °C\ntemp, hot_steps, peak = 3.0, 0, 3.0\nfor step in range(120):                  # 0.1 h steps, 22:00 to 10:00\n    t = step / 10\n    if 1 <= t < 1 + DEFROST_HOURS:        # heater on from 23:00\n        temp += (STOP_TEMP_C - temp) * 0.05\n    else:                                 # compressor pulls back to 3 °C\n        temp += (3.0 - temp) * 0.12\n    peak = max(peak, temp)\n    hot_steps += temp > 5\nprint(round(peak), "°C peak,", hot_steps / 10, "h above 5 °C")   # ${fridge(s.dh, s.ts).peak} °C peak, ${fridge(s.dh, s.ts).hot.toFixed(1)} h above 5 °C`,
        hl: [0, 1],
      },
      note: 'ANSSI\'s director told the French Senate that the attackers exploited "elementary" weaknesses: refrigeration equipment directly on the internet and weak passwords[^senat]. Danfoss said most affected units were end-of-life AK-SM 800 and AK-SC 355 controllers that no longer receive patches[^sw_fridge].',
    });

    const LONG = {
      ships: { name: 'Ships, 2026', a: ['firewall', 'FortiGate firewall', 'known vulnerabilities'], b: ['server', 'Ship IT', 'email, accounts'], c: ['ship', 'Propulsion, steering, cargo', 'could have been affected'], src: 'npr_ships', note: 'A US official said attackers entered through known FortiGate flaws and pivoted from ship IT toward the systems that control propulsion, steering, navigation and cargo; the FBI and Coast Guard reported no operational disruption.' },
      poland: { name: 'Poland, Dec 2025', a: ['vpn', 'FortiGate VPN', 'no MFA'], b: ['switch', 'Substation network', 'admin on the firewall'], c: ['plc', 'Hitachi RTU560', '"Default" account'], src: 'certpl', note: 'At more than 30 wind and solar sites, the attackers took over FortiGate devices whose VPNs accepted logins without a second factor (the logs could not show exactly how they got in), then loaded corrupted firmware onto RTUs through an account named "Default". Communication with the grid operator was lost; power production continued.' },
      volt: { name: 'VOLTZITE (overlaps Volt Typhoon), 2025', a: ['wifi', 'Cellular gateway', 'Sierra Wireless AirLink'], b: ['desktop', 'Engineering workstation', 'software manipulated'], c: ['factory', 'Pipeline operations', 'configs and alarm data taken'], src: 'dragos_yir', note: 'Dragos reports that VOLTZITE pulled configuration files and alarm data to learn which conditions would make pipeline processes stop. Dragos reports no shutdown.' },
      metro: { name: 'LA Metro, Mar 2026', a: ['laptop', 'Metro network', 'entry not public'], b: ['server', 'Email, backups, files', '700 GB stolen'], c: ['train', 'Trains and buses', 'kept running'], src: 'metro', note: 'Metro detected the intrusion around March 16 and shut down parts of its network; local media reported arrival screens and fare-card reloads disrupted. Gambit Security, an Israeli firm, says at least 700 GB of emails, backups and files were stolen. Trains and buses kept running.' },
    };
    st({
      text: 'The patient attackers of 2025 and 2026 came through an [[edge]] or an office network and stopped one step from the physical process: they collected configurations, reached controllers, or were caught before they could act.',
      title: 'Three steps from the internet to the process',
      state: { k: 'poland' },
      controls: [{ k: 'k', type: 'choice', label: 'Case', options: Object.entries(LONG).map(([k, v]) => [k, v.name]) }],
      cap: (s) => `${LONG[s.k].note}[^${LONG[s.k].src}]`,
      draw: (f, s) => {
        const c = LONG[s.k];
        return Net({
          nodes: {
            atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', cls: 'acc' },
            a: { at: [1, 0], icon: c.a[0], label: c.a[1], sub: c.a[2], cls: 'acc' },
            b: { at: [2, 0], icon: c.b[0], label: c.b[1], sub: c.b[2], cls: 'acc' },
            c: { at: [2, 1], icon: c.c[0], label: c.c[1], sub: c.c[2], cls: s.k === 'poland' ? 'acc' : 'ghost' },
          },
          links: [{ a: 'atk', b: 'a', cls: 'acc' }, { a: 'a', b: 'b', cls: 'acc' }, { a: 'b', b: 'c', cls: s.k === 'poland' ? 'acc' : '', dash: s.k !== 'poland' }],
        }, { cw: 150, rh: 118 });
      },
    });

    const FW = ['02:14:09 141.11.164.153 > 10.1.3.20:44818', '02:14:11 141.11.164.153 > 10.1.3.20:44818', '03:02:47 198.51.100.9 > 10.1.5.11:502', '08:15:02 10.20.4.31 > 10.1.3.20:44818', '09:40:18 203.0.113.77 > 10.1.1.5:443'];
    st({
      text: 'A defender can find the 2026 pattern in a firewall log: connections from public addresses to industrial ports (44818, 2222, 102, 502) mean a controller answers from the internet, and the advisory\'s listed addresses show who used it[^aa26].',
      title: 'Allowed connections at a water district\'s firewall, July 27, 2026 (example; one address is from AA26-097A\'s list)',
      state: { q: '44818' },
      controls: [{ k: 'q', type: 'text', label: 'Filter the log', placeholder: '44818' }],
      calc: (s) => ({ hits: FW.filter((l) => l.includes(s.q)).length }),
      cap: '{hits} matching lines. The first two lines come from 141.11.164.153, an address AA26-097A associates with the actors from January to July 2026; the fourth is the district\'s own engineering workstation.',
      view: (f, s) => `<pre class="mono" style="margin:0;font-size:12px;white-space:pre-wrap">time     source > destination:port\n${FW.filter((l) => l.includes(s.q)).map(esc).join('\n') || 'no match'}</pre>`,
      art: { title: 'The same hunt in KQL (Microsoft Sentinel firewall table)', lang: 'kql', body: 'CommonSecurityLog\n| where TimeGenerated > ago(90d)\n| where DestinationPort in (44818, 2222, 102, 502)\n| where not(ipv4_is_private(SourceIP))\n| summarize hits = count(), first = min(TimeGenerated) by SourceIP, DestinationIP, DestinationPort\n| order by hits desc', hl: [2, 3] },
    });
    q({
      q: 'During wave 2, the attackers did not try to lock operators out, and their screens looked normal. Why does that make wave 2 more dangerous than wave 1?',
      a: 'In wave 1 the effects were visible: one utility went offline, and others lost pressure and switched to manual operation. In wave 2 the controllers kept running with changed limits and disabled alarms; nobody would notice until a value was compared with its old setting or the process hit an unsafe state with no alarm.',
    });
    q({
      q: 'An attacker raises a tank\'s high-level alarm limit from 85% to 101%. Which ATT&CK for ICS tactic is that?',
      choices: ['Initial Access', 'Inhibit Response Function', 'Collection'],
      a: 1,
      why: 'Changing alarm settings stops the alarm from responding to an unsafe state. MITRE lists Modify Alarm Settings (T0838) and Alarm Suppression (T0878) under Inhibit Response Function[^mitre_ics].',
      hints: ['Initial Access is how the attacker got in, not what the change does.', '', 'Collection gathers information; raising an alarm limit changes how the process is protected.'],
    });

    // ------------------------------------------------------------------ chapter 3: landmark incidents
    ch('Landmark incidents and what each teaches');
    const CASES = [
      { t: '2010', s: 'Stuxnet', path: 'USB drives and four Windows zero-days, then Siemens Step 7 engineering software', target: 'Siemens S7-315 PLCs driving centrifuge frequency converters', impact: 'Drive speeds pushed to 1,410 Hz, then 2 Hz, then 1,064 Hz; centrifuge damage widely reported', lesson: 'Air gaps get crossed by USB drives and contractors; malware can hide its changes from the engineers.', src: 'symantec', route: 'office' },
      { t: '2015', s: 'Ukraine blackout', path: 'Stolen passwords, VPN, the operators\' own control software', target: 'Breakers at three distribution companies', impact: 'About 225,000 customers without power', lesson: 'Attackers can do damage with the operators\' own tools, and they may also attack the recovery.', src: 'ua15', route: 'remote' },
      { t: '2016', s: 'Industroyer, Kyiv', path: 'Inside the utility\'s network; malware that speaks grid protocols', target: 'A transmission substation', impact: 'Part of Kyiv without power for about an hour', lesson: 'The attack used normal protocol commands, so defenders must watch the protocol traffic itself.', src: 'eset_ind', route: 'office' },
      { t: '2017', s: 'TRITON', path: 'Corporate network to the safety system\'s engineering workstation', target: 'Triconex safety controllers at a petrochemical plant in the Middle East', impact: 'Controllers tripped safe; the plant shut down', lesson: 'Safety systems are targets; keep them on their own network with the key switch in RUN.', src: 'triton', route: 'office' },
      { t: '2021', s: 'Oldsmar (claim)', path: 'Claimed: TeamViewer on a plant computer', target: 'Claimed: sodium hydroxide dose', impact: 'No harm; in 2023 the FBI said it could not confirm an intrusion', lesson: 'Early public claims can be wrong; the weak remote access was real either way.', src: 'oldsmar', route: 'remote' },
      { t: '2021', s: 'Colonial Pipeline', path: 'Legacy VPN profile with a password and no one-time code', target: 'Office (IT) systems only', impact: '5,500 miles of pipeline stopped for five days', lesson: 'IT ransomware stops OT when the operator cannot rule out spread.', src: 'blount', route: 'remote' },
      { t: '2022', s: 'PIPEDREAM', path: 'Toolkit for use once inside an OT network', target: 'Schneider and OMRON PLCs, OPC UA servers', impact: 'None: found before use', lesson: 'State attackers build reusable capability before they need it.', src: 'aa22', route: 'office' },
      { t: '2023', s: 'Aliquippa, PA', path: 'Unitronics PLC on the internet, port 20256, default password 1111', target: 'A water booster station', impact: 'Screen defaced; station run by hand', lesson: 'Anyone who finds an internet-facing device that still has its default password can log in.', src: 'cbs_aliq][^unitronics][^aa23', route: 'direct' },
      { t: '2024', s: 'FrostyGoop, Lviv', path: 'Internet-exposed router, then a flat network to the controllers', target: 'ENCO heating controllers over Modbus TCP', impact: 'Heating lost to over 600 apartment buildings for almost two days in sub-zero weather', lesson: 'On a flat network, ordinary protocol commands can reach the controllers without any special exploit.', src: 'frosty', route: 'direct' },
      { t: '2025', s: 'Poland, renewables', path: 'FortiGate VPNs without MFA; RTU accounts named "Default"', target: 'Over 30 wind and solar sites and a heat-and-power plant', impact: 'Grid communication lost at the farms; a wiper at the plant was blocked by EDR', lesson: 'Reusing the same accounts and passwords across many small sites, which CERT Polska calls common in the industry, means one stolen login could unlock them all.', src: 'certpl', route: 'remote' },
      { t: '2026', s: 'July water waves', path: 'Controllers that answered from the internet', target: 'Over 2,000 Rockwell PLCs; over 100 US water utilities', impact: 'Lockouts, pressure loss, manual operation, boil-water advisories', lesson: 'How many controllers answer from the internet decides how many victims one simple script can reach.', src: 'bc_turntag', route: 'direct' },
      { t: '2026', s: 'French supermarkets', path: 'Refrigeration controllers on the internet with weak passwords', target: 'Danfoss, Copeland and Dixell controllers at about 700 stores', impact: 'Spoiled stock and at least 15 fires', lesson: 'Refrigeration controllers in shops are OT too.', src: 'consilium', route: 'direct' },
    ];
    st({
      text: 'Each landmark incident teaches one lesson that still applies; click an incident to see how the attackers got in, what they hit, what happened and what to take from it.',
      title: 'Twelve incidents',
      note: 'Sources: Stuxnet[^symantec]; Ukraine[^ua15]; Industroyer[^eset_ind]; TRITON[^triton]; Oldsmar[^oldsmar]; Colonial[^blount]; PIPEDREAM[^aa22]; Aliquippa[^cbs_aliq][^unitronics][^aa23]; FrostyGoop[^frosty]; Poland[^certpl]; July 2026[^bc_turntag]; France[^consilium].',
      state: { c: 3 },
      calc: (s) => ({ name: CASES[s.c].s }),
      cap: (s) => `**{name}**: ${CASES[s.c].lesson} Source[^${CASES[s.c].src}].`,
      draw: (f, s) => {
        const c = CASES[s.c], rc = { direct: 'acc', remote: 'blu', office: 'ink' }[c.route];
        return V([
          Timeline(CASES.map((e, i) => ({ t: e.t, s: e.s, set: ['c', i] })), { on: s.c, width: 420 }),
          Doc(c.t + ': ' + c.s, [{ s: 'Way in: ' + c.path }, { s: 'Target: ' + c.target }, { s: 'Impact: ' + c.impact, cls: 'acc' }, { s: 'Lesson: ' + c.lesson, b: true }], { width: 420, tag: { direct: 'direct', remote: 'remote access', office: 'office network' }[c.route], tagCls: rc }),
        ], { gap: 14 });
      },
    });

    const STUX = [
      { hz: 1064, show: 1064, cap: 'Normal operation: the converters run the centrifuges between 807 and 1,210 Hz; Stuxnet watches for about 13 days first[^symantec].' },
      { hz: 1410, show: 1064, cap: 'Stuxnet raises the maximum frequency to 1,410 Hz for a period, above the normal range of 807 to 1,210 Hz.' },
      { hz: 1064, show: 1064, cap: 'Normal operation resumes, and Stuxnet waits about 27 days before the next cycle.' },
      { hz: 2, show: 1064, cap: 'Then it drops the frequency to 2 Hz, nearly stopping the rotors, then sets 1,064 Hz.' },
      { hz: 1064, show: 1064, cap: 'Throughout, engineers who inspected the PLC through Step 7 saw the original code: Stuxnet hid its own blocks, the first known PLC rootkit.' },
    ];
    st({
      text: 'Stuxnet changed one number, the speed limit of frequency converters, in a cycle that damaged equipment slowly while the code that engineers could inspect looked unchanged[^symantec].',
      title: 'Converter frequency: what the drive did and what engineers saw',
      frames: STUX.map((x, i) => ({ cap: x.cap, hl: [[0], [1], [3], [2], [4]][i] })),
      draw: (f) => {
        const x0 = STUX[f];
        return V([
          Bars([{ label: 'Actual drive frequency', v: x0.hz, text: x0.hz + ' Hz', cls: x0.hz === 1064 ? '' : 'acc' }, { label: 'Code seen in Step 7', v: x0.show, text: 'unchanged', cls: 'blu' }], { max: 1500, width: 240 }),
          Scale({ min: 0, max: 1500, width: 440, bands: [{ from: 807, to: 1210, label: 'normal range', cls: 'blu' }], marks: [{ v: x0.hz, label: x0.hz + ' Hz', cls: x0.hz === 1064 ? 'ink' : 'acc' }], ticks: [0, 500, 1000, 1500] }),
        ], { gap: 12 });
      },
      art: { title: 'The sabotage sequence (Symantec dossier)', lang: 'text', body: 'normal range       807 - 1210 Hz\nstep 1  set max    1410 Hz\nstep 2  set        2 Hz\nstep 3  return     1064 Hz\nhide    PLC rootkit masks the modified code blocks in Step 7' },
    });

    const LAYERS = [
      { label: 'Control system', sub: 'PLC keeps the process in range', items: [['plc', 'PLC'], ['hmi', 'HMI']] },
      { label: 'Alarms and operators', sub: 'warn a person who acts', items: [['bell', 'alarm'], ['user', 'operator']] },
      { label: 'Safety instrumented system', sub: 'separate controller trips the plant', items: [['shield', 'SIS']] },
      { label: 'Mechanical protection', sub: 'relief valves, rupture discs', items: [['valve', 'relief valve']] },
    ];
    st({
      text: 'TRITON went after the last automated layer of protection, the [[sis]] that shuts a plant down before it explodes; the intrusion was discovered only because a mistake made the controllers trip the plant safely[^triton].',
      title: 'Layers of protection at a process plant (click a layer)',
      note: 'In 2020 the US Treasury sanctioned the Russian government research institute TsNIIKhM for its role in TRITON[^treasury].',
      state: { l: 2 },
      cap: (s) => ['The control system was not the target; attackers who can change it can create the unsafe state.', 'AA26-097A shows attackers removing this layer in 2026 by disabling alarm logic.', 'TRITON reprogrammed Triconex safety controllers in 2017.', 'Mechanical protection cannot be hacked, which is why plants keep it even with a safety system.'][s.l],
      draw: (f, s) => Layers(LAYERS.map((l, i) => ({ ...l, set: ['l', i], cls: i === s.l ? 'acc' : '' })), { width: 420, lw: 180, bh: 58 }),
      art: { title: 'What happened (Mandiant, December 2017)', lang: 'text', body: 'access      corporate network -> safety system engineering workstation\nmethod      reprogrammed Triconex controllers over the TriStation protocol\ndiscovered  controllers failed safe: redundant processors disagreed\neffect      plant shut down while the attackers developed their capability\nlesson      separate SIS network; key switch in RUN; alert on program changes' },
    });

    st({
      text: 'The 2021 Oldsmar water "poisoning" shows why analysts write "claimed" until evidence arrives: the sheriff\'s account of a remote intruder raising the lye dose went around the world, and two years later the FBI said it could not confirm an intrusion[^oldsmar].',
      title: 'Oldsmar, Florida: a claim and its correction',
      frames: [
        { cap: 'February 2021: the county sheriff says an intruder used TeamViewer to raise sodium hydroxide from about 100 to 11,100 parts per million; an operator reversed it.', hl: [0] },
        { cap: 'Investigators find real weaknesses: a shared TeamViewer password and unsupported Windows 7 computers.', hl: [1] },
        { cap: 'March–April 2023: the former city manager calls it a "nonevent" that may have been an employee\'s mistake; the FBI says it could not confirm a targeted cyber intrusion[^oldsmar].', hl: [2, 3] },
      ],
      draw: (f) => Timeline([
        { t: 'Feb 2021', s: 'Claim: remote intruder raises lye 111-fold', cls: f === 0 ? 'acc' : '' },
        { t: 'Feb 2021', s: 'Finding: shared remote-access password, Windows 7', cls: f === 1 ? 'ink' : '' },
        { t: 'Apr 2023', s: 'FBI cannot confirm a cyber intrusion', cls: f === 2 ? 'blu' : '' },
      ], { on: f, upto: f, width: 440 }),
      art: { title: 'Statements (paraphrased except where quoted)', lang: 'text', body: 'Feb 2021  sheriff: intruder raised NaOH ~100 -> 11,100 ppm\nFeb 2021  advisories: shared TeamViewer password, Windows 7\nApr 2023  FBI: "not able to confirm that this incident was\n          initiated by a targeted cyber intrusion of Oldsmar"' },
    });
    q({
      q: 'Which landmark incident best teaches that attackers also go after the recovery, not only the process?',
      choices: ['Aliquippa, 2023', 'Ukraine, 2015', 'PIPEDREAM, 2022'],
      a: 1,
      why: 'In Ukraine the attackers wiped computers, corrupted converter firmware and scheduled backup-power outages after opening the breakers, to interfere with restoration[^ua15].',
      hints: ['At Aliquippa the attackers defaced a screen; recovery was not targeted.', '', 'PIPEDREAM was found before it was used.'],
    });

    // ------------------------------------------------------------------ chapter 4: IT ransomware stops OT
    ch('Why ransomware in the office stops a pipeline');
    const COL = [
      { t: 'Apr 29', s: 'Login to a legacy VPN profile with a password and without a one-time code', src: 'carmakal' },
      { t: 'May 7, ~05:00', s: 'Ransom note found on an IT system', src: 'blount' },
      { t: 'May 7, 06:10', s: 'All 5,500 miles of pipeline shut down, in about 15 minutes', src: 'blount' },
      { t: 'May 7–12', s: 'Staff move fuel by hand where possible and drive the line', src: 'blount' },
      { t: 'May 12', s: 'Restart begins in the evening', src: 'blount' },
      { t: 'Jun 7', s: 'DOJ seizes 63.7 bitcoin of the ransom', src: 'doj_colonial' },
    ];
    st({
      text: 'Colonial Pipeline\'s ransomware was found in its office (IT) network, yet the pipeline stopped for five days: the operator shut it down to make sure the malware had not spread to the control network "if it had not already"[^blount].',
      title: 'Colonial Pipeline, 2021',
      frames: COL.map((e, i) => ({ cap: `${e.t}: ${e.s}[^${e.src}].`, hl: [i] })),
      draw: (f) => Timeline(COL.map((e) => ({ t: e.t, s: e.s })), { on: f, upto: f, width: 460 }),
      art: { title: 'CEO Joseph Blount, Senate testimony, June 8, 2021 (quoted)', lang: 'text', body: '"This decision was driven by the imperative to isolate and contain\n the attack to help ensure the malware did not spread to the\n Operational Technology (OT) network, which controls our pipeline\n operations, if it had not already."\n"Overall, it took us approximately fifteen minutes to close down the\n conduit, which has about 260 delivery points across 13 states and\n Washington, D.C."' },
    });

    st({
      text: 'Whether ransomware in the office stops the plant depends on two things the operator must know within minutes: is the plant network provably separate, and can the plant run without office systems? Flip them.',
      title: 'The operator\'s decision when IT is encrypted (example)',
      state: { sep: false, alone: false },
      controls: [
        { k: 'sep', type: 'toggle', label: 'Plant network separate, and monitored so spread can be ruled out' },
        { k: 'alone', type: 'toggle', label: 'Plant can run without office systems (scheduling, billing, email)' },
      ],
      calc: (s) => ({ dec: !s.sep ? 'shut down: nobody can rule out spread to the controls' : !s.alone ? 'shut down or slow down: the plant depends on encrypted office systems' : 'keep running on the plant network while IT recovers' }),
      cap: 'Decision: **{dec}**.',
      draw: (f, s) => Net({
        nodes: {
          r: { at: [0, 0], icon: 'bug', label: 'Ransomware', cls: 'acc' },
          bill: { at: [1, 0], icon: 'server', label: 'Office systems', sub: 'encrypted', cls: 'acc' },
          fw: { at: [1, 1], icon: 'firewall', label: 'IT–OT boundary', sub: s.sep ? 'separate, watched' : 'unknown', cls: s.sep ? 'blu' : 'acc' },
          ctl: { at: [2, 1], icon: 'hmi', label: 'Pipeline control', sub: s.sep && s.alone ? 'running' : 'stopped', cls: s.sep && s.alone ? 'blu' : 'acc' },
          ops: { at: [2, 0], icon: 'doc', label: 'Scheduling', sub: s.alone ? 'manual fallback' : 'needed', cls: s.alone ? 'blu' : 'acc' },
        },
        links: [
          { a: 'r', b: 'bill', cls: 'acc' },
          { a: 'bill', b: 'fw', cls: s.sep ? 'off' : 'acc', dash: !s.sep, label: s.sep ? '' : 'spread?' },
          { a: 'fw', b: 'ctl', cls: s.sep ? 'blu' : 'acc', dash: !s.sep },
          { a: 'bill', b: 'ops', cls: s.alone ? 'off' : 'acc', label: s.alone ? '' : 'depends' },
          { a: 'ops', b: 'ctl', cls: s.alone ? 'blu' : 'acc' },
        ],
      }, { cw: 150, rh: 112 }),
      note: 'The two switches are the subject of [[@ot-defense]]: segmentation with monitoring, and the ability to run without IT.',
    });

    const PURDUE = [
      { label: 'Level 4: business', sub: 'email, billing, scheduling', items: [['laptop', 'email'], ['server', 'billing']], hit: 'Billing, scheduling and email down' },
      { label: 'Level 3: operations', sub: 'historian, reporting', items: [['db', 'historian']], hit: 'No trends or compliance reports' },
      { label: 'Level 2: supervisory', sub: 'HMIs, SCADA servers', items: [['hmi', 'HMI'], ['desktop', 'EWS']], hit: 'Loss of view: operators cannot see or command the process from the control room' },
      { label: 'Level 1: control', sub: 'PLCs, RTUs', items: [['plc', 'PLC']], hit: 'PLCs keep running their last program; ransomware for Windows does not run on them' },
    ];
    st({
      text: 'Ransomware encrypts Windows computers, and in a plant the [[hmi|HMIs]] and engineering workstations run Windows: drag the depth to {d} to see that the PLCs keep running while the plant loses its screens.',
      title: 'How far ransomware spreads, by [[purdue]] level (example)',
      state: { d: 2 },
      controls: [{ k: 'd', type: 'range', min: 0, max: 3, step: 1, label: 'Deepest level reached', fmt: (v) => ['Level 4', 'Level 3', 'Level 2', 'Level 1'][v] }],
      calc: (s) => ({ hit: PURDUE[s.d].hit }),
      cap: 'Deepest effect: **{hit}**. Dragos found ransomware incidents being labeled "IT only" because responders saw Windows and missed that it ran SCADA software or an engineering workstation[^dragos_yir].',
      draw: (f, s) => Layers(PURDUE.map((l, i) => ({ ...l, cls: i <= Math.min(s.d, 2) ? 'acc' : i === 3 ? 'blu' : '' })), { width: 420, lw: 170, bh: 56, cuts: [{ at: 1, label: 'IT–OT boundary', cls: 'blu' }] }),
    });

    st({
      text: 'Ransomware against industrial organizations keeps growing: Dragos tracked 119 ransomware groups hitting about 3,300 industrial organizations in 2025, up from 80 groups in 2024, with manufacturing more than two-thirds of victims and an average of 42 days inside OT networks before discovery[^dragos_yir].',
      title: 'Ransomware against industrial organizations (Dragos)',
      frames: [{ cap: 'Ransomware groups attacking industrial organizations, 2024 and 2025.' }, { cap: 'Average time ransomware sat in OT environments before discovery, 2025: 42 days.' }],
      draw: (f) => f === 0
        ? Bars([{ label: '2024', v: 80, text: '80 groups' }, { label: '2025', v: 119, text: '119 groups', cls: 'acc' }], { width: 260 })
        : Bars([{ label: 'Dwell in OT, 2025', v: 42, text: '42 days', cls: 'acc' }], { width: 260, max: 60 }),
      art: { title: 'Dragos 2026 Year in Review (covers 2025)', lang: 'text', body: 'ransomware groups vs industrial orgs   80 (2024) -> 119 (2025)\nindustrial organizations hit           ~3,300\nshare in manufacturing                 > 2/3\naverage OT dwell time                  42 days' },
    });
    q({
      q: 'A county water district\'s billing servers are encrypted. The SCADA network shares the same Windows domain. What should the plant manager assume, and why?',
      a: 'Assume the attacker may already be on the SCADA side: a shared domain means the same stolen admin accounts work on HMIs and engineering workstations. Prepare to run the plant by hand and isolate the plant network until it is checked, as Colonial did.',
    });

    // ------------------------------------------------------------------ chapter 5 (detail): ICS kill chain and ATT&CK for ICS
    ch('The ICS kill chain and ATT&CK for ICS', { detail: true });
    const KC = ['Recon', 'Weaponize', 'Deliver', 'Exploit', 'Install', 'C2', 'Act', 'Develop', 'Test', 'Deliver', 'Install or modify', 'Execute ICS attack'];
    const KCI = {
      ukraine: { name: 'Ukraine 2015', reach: [...Array(12).keys()], note: 'went through both stages and executed the attack' },
      triton: { name: 'TRITON 2017', reach: [...Array(11).keys()], note: 'reached Stage 2 install; the controllers tripped before the attack was executed' },
      volt: { name: 'VOLTZITE 2025', reach: [...Array(8).keys()], note: 'finished Stage 1 and started Stage 2 by collecting configurations and alarm data; Dragos rated it a Stage 2 group' },
      turntag: { name: 'TURNTAG 2026', reach: [0, 7, 9, 11], note: 'skipped the intrusion: an internet-wide scan replaced Stage 1, then a script delivered and executed the attack' },
      colonial: { name: 'Colonial 2021', reach: [...Array(7).keys()], note: 'stayed in Stage 1: the attackers acted on IT systems only' },
    };
    st({
      text: 'The [[icskc]] splits an attack into Stage 1, getting into the networks, and Stage 2, building and running an attack on the process; an internet-facing controller lets an attacker skip almost all of Stage 1[^sans_kc].',
      title: 'SANS ICS Cyber Kill Chain (vermilion: steps the chosen attack went through)',
      state: { i: 'turntag' },
      controls: [{ k: 'i', type: 'choice', label: 'Attack', options: Object.entries(KCI).map(([k, v]) => [k, v.name]) }],
      calc: (s) => ({ note: KCI[s.i].note }),
      cap: '{note}.',
      draw: (f, s) => {
        const box = (x, i) => ({ s: x, cls: KCI[s.i].reach.includes(i) ? 'acc' : 'off' });
        return V([
          T('Stage 1: intrusion into the networks', { cls: 'bold', size: 12.5 }),
          Stages(KC.slice(0, 7).map(box), { bw: 86, perRow: 4 }),
          T('Stage 2: attack on the process', { cls: 'bold', size: 12.5 }),
          Stages(KC.slice(7).map((x, i) => box(x, i + 7)), { bw: 86, perRow: 4 }),
        ], { gap: 8, align: 'left' });
      },
      art: { title: 'The stages as Dragos uses them', lang: 'text', body: 'Stage 1  Intrusion:  Reconnaissance, Weaponization/Targeting, Delivery,\n                     Exploit, Install/Modify, C2, Act\nStage 2  ICS attack: Develop, Test, Deliver, Install/Modify,\n                     Execute ICS Attack' },
      note: 'Dragos moved VOLTZITE to Stage 2 after seeing it use engineering workstation software to extract configuration files and alarm data, investigating what would trigger process shutdowns[^dragos_yir].',
    });

    const TAC = [['TA0108', 'Initial Access'], ['TA0104', 'Execution'], ['TA0110', 'Persistence'], ['TA0111', 'Privilege Escalation'], ['TA0103', 'Evasion'], ['TA0102', 'Discovery'], ['TA0109', 'Lateral Movement'], ['TA0100', 'Collection'], ['TA0101', 'Command and Control'], ['TA0107', 'Inhibit Response Function'], ['TA0106', 'Impair Process Control'], ['TA0105', 'Impact']];
    const MAP = {
      wave2: { name: 'TURNTAG', m: { TA0108: 'T0883 Internet Accessible Device', TA0101: 'T0885 Commonly Used Port (44818)', TA0107: 'T0838 Modify Alarm Settings', TA0106: 'T0836 Modify Parameter', TA0105: 'T0831 Manipulation of Control' } },
      wave1: { name: 'Wave 1', m: { TA0108: 'T0883 Internet Accessible Device', TA0107: 'T0892 Change Credential; T0881 Service Stop', TA0105: 'T0813 Denial of Control' } },
      triton: { name: 'TRITON', m: { TA0109: 'T0843 Program Download', TA0107: 'T1693 Modify Firmware', TA0105: 'T0826 Loss of Availability' } },
      ind: { name: 'Industroyer', m: { TA0107: 'T0814 Denial of Service (protection relays)', TA0106: 'T1692 Unauthorized Message', TA0105: 'T0826 Loss of Availability' } },
      stux: { name: 'Stuxnet', m: { TA0108: 'T0847 Replication Through Removable Media', TA0103: 'T0851 Rootkit', TA0106: 'T0836 Modify Parameter', TA0105: 'T0879 Damage to Property' } },
    };
    st({
      text: 'In [[attackics]], two of the 12 tactics do not have an equivalent in IT: Inhibit Response Function (stop alarms and safety systems from reacting) and Impair Process Control (change what the process does); pick an attack to see where it falls[^mitre_ics].',
      title: 'ATT&CK for ICS tactics, with one technique per tactic used',
      state: { a: 'wave2' },
      controls: [{ k: 'a', type: 'choice', label: 'Attack', options: Object.entries(MAP).map(([k, v]) => [k, v.name]) }],
      calc: (s) => ({ n: Object.keys(MAP[s.a].m).length }),
      cap: '{n} tactics marked. Technique IDs are from the current ICS matrix; check the matrix when you map, because MITRE renumbers some techniques.',
      draw: (f, s) => Table([['ID', 'Tactic', 'Technique used']].concat(TAC.map(([id, n]) => [{ s: id, mono: true }, { s: n, b: id === 'TA0107' || id === 'TA0106' }, MAP[s.a].m[id] || '—'])), { colW: [62, 150, 208], hi: Object.fromEntries(TAC.map(([id], i) => [i + 1, MAP[s.a].m[id] ? 'acc' : ''])), size: 12 }),
    });

    st({
      text: 'At the Polish wind farms, the attackers logged in to Hitachi [[rtu|RTUs]] through an account named "Default" and uploaded firmware with 240 bytes of 0xFF at the program\'s entry point, so each RTU hit an invalid instruction and rebooted in a loop[^certpl].',
      title: 'The corrupted firmware, at the entry point (layout from CERT Polska)',
      frames: [
        { cap: 'Valid firmware: execution starts at the entry point with real instructions.' },
        { cap: 'The attackers\' copy: 240 bytes of 0xFF inserted at the entry point. The processor faults on the first one and reboots; the RTU never reaches its program.' },
      ],
      draw: (f) => Bytes([
        { b: '7F 45 4C 46', label: 'ELF header', sub: '"\\x7fELF"' },
        { b: '…', label: 'headers' },
        f === 0 ? { b: 'xx xx xx xx xx xx', label: 'entry point: real code', cls: 'blu' } : { b: 'FF FF FF FF FF FF', label: 'entry point: 0xFF × 240', sub: 'invalid instruction', cls: 'acc' },
        { b: '…', label: 'rest' },
      ], { perRow: 12, bw: 31 }),
      art: { title: 'CERT Polska, January 2026 (summary)', lang: 'text', body: 'device    Hitachi RTU560 at grid connection points\naccess    web interface, account named "Default"\naction    upload firmware: ELF with 240 bytes of 0xFF at the entry point\neffect    invalid instruction -> fault -> reboot loop\nresult    sites lost communication with the grid operator;\n          electricity production continued' },
    });
    q({
      q: 'Why does an internet-facing controller change how a defender should use the ICS Cyber Kill Chain?',
      a: 'The kill chain assumes the defender gets several chances in Stage 1 (phishing, exploitation, command and control) to catch the intrusion. With a controller on the internet the attacker skips that stage, so the first detectable event is the attack on the process itself. Removing the exposure restores Stage 1.',
    });

    // ------------------------------------------------------------------ chapter 6 (detail): attribution
    ch('Who did it, and who says so');
    const ATT = [
      ['Event', 'Who says what', 'Status'],
      ['AA26-097A PLC campaign', 'Seven US agencies: an Iranian-affiliated APT group; similar to CyberAv3ngers', { s: 'government assessment', cls: 'blu' }],
      ['July 2026 water waves', 'US government: no public attribution; Dragos: group STRUVITE, no state named', { s: 'open', cls: 'acc' }],
      ['French fridges, Oct 2026', 'France and the EU: IRGC unit Shahid Kaveh', { s: 'formal attribution, sanctions', cls: 'blu' }],
      ['LA Metro, Mar 2026', 'Gambit Security (private firm): Iranian state; FBI declined comment', { s: 'vendor assessment', cls: '' }],
      ['Ships, 2026', 'US officials, anonymously: investigating possible Iranian link', { s: 'under investigation', cls: 'acc' }],
    ];
    const ATTW = ['The advisory says the authoring agencies "assess" the group is Iranian-affiliated and notes prior reporting on CyberAv3ngers, also known as Shahid Kaveh[^aa26].', 'NPR: "The federal government has not accused any specific group or nation"; Dragos sees technical overlap with CyberAv3ngers but does not see a clear link[^npr_water].', 'The EU Council listed Shahid Kaveh, Hamid Reza Lashgarian, head of the IRGC\'s Electronic and Cyber Centre, and two of Shahid Kaveh\'s leading officers on December 14, 2026[^consilium].', 'Reuters: Gambit tied a server holding Metro\'s stolen data to a known Iranian operation; Metro said it "will not speculate"[^metro].', 'NPR cites a US official, a former military cyber operator and an industry executive[^npr_ships].'];
    st({
      text: 'An analyst writes attribution as "who says so, with what evidence": in 2026 France and the EU formally named an Iranian unit for the French fridge attacks, while the larger US water attacks remained officially unattributed.',
      title: 'Attribution status, December 2026',
      state: { r: 1 },
      cap: (s) => 'Click a row. ' + ATTW[s.r],
      draw: (f, s) => Table(ATT.map((row, i) => (i === 0 ? row : row.map((c) => (typeof c === 'string' ? { s: c, set: ['r', i - 1] } : { ...c, set: ['r', i - 1] })))), { colW: [110, 200, 110], hi: { [s.r + 1]: 'ink' }, size: 12 }),
      art: { title: 'How to write each in a product', lang: 'text', body: 'confirmed by government   "France attributes the attack to ..."\nvendor assessment         "Gambit Security, an Israeli firm, assesses ..."\nunattributed              "No government has publicly attributed ..."\nactor claim               "A persona calling itself ... claims ..."' },
    });
    q({
      q: 'A Telegram channel posts a screenshot of a pump-station HMI and claims it has "taken over" Alder Valley Water District. What is the first thing to establish before reporting it?',
      choices: ['Which country the channel is linked to', 'Whether the screenshot shows the district\'s real system and whether anything was changed', 'How many followers the channel has'],
      a: 1,
      why: 'Personas exaggerate: in 2026 the persona Ababil of Minab claimed to have wiped an enormous amount of LA Metro\'s data, while Metro said trains and buses kept running[^metro]. Confirm with the district whether the screen is theirs and whether any value changed before you write anything but "claims".',
      hints: ['Attribution comes later, after the facts of the event.', '', 'Audience size says nothing about whether the claim is true.'],
    });
  },
});
