// California's critical infrastructure: scale, dependencies, who is in charge, what happened in 2026, and the state's 2026 orders.
LESSON({
  id: 'ca-infrastructure',
  track: 'ot',
  title: 'California\'s critical infrastructure',
  minutes: 40,
  card: 'How California\'s power, water, ports, hospitals and phone networks depend on each other, who oversees each one, what hit them in 2026, and what the state ordered.',
  summary: 'California\'s lifelines run on electricity, phone networks and fuel deliveries, and their required backups last hours to days. A few large operators serve most people. This lesson maps the sectors, their dependencies, their regulators, the 2026 incidents and the state\'s 2026 orders.',
  keyPoints: [
    'Electricity and phone networks feed every other lifeline, and required backups are short: 72 hours for phone and cell sites in high fire-threat districts, and at least 24 hours of generator fuel at acute care hospitals (72 in [[npc5|NPC-5]] buildings)[^cpuc_res][^hcai_fuel].',
    'Service is concentrated: CAISO runs the grid for about 80% of California\'s demand, 228 water systems serve 79% of residents, and Los Angeles and Long Beach carry about 31% of US containerized international trade[^caiso][^sdwp][^pola].',
    'Cyber rules differ by sector: the bulk power grid must follow audited [[nercip]] standards and port facilities a 2025 Coast Guard rule, while federal law asks larger water systems only for risk assessments and emergency plans[^wecc][^uscg][^crs_water].',
    'California\'s confirmed 2026 incidents damaged customer portals, office computers, vendor platforms and phone lines; cut cables took Oakland\'s 911 lines down for 36 hours[^abc7_metro][^swcalwater][^nbc_oak].',
    'In 2026 the Governor directed agencies to set up an AI Cyber Defense Program and ordered an updated critical infrastructure risk assessment and faster encryption upgrades (EO N-16-26), while federal support shrank[^gov_ai][^eo].',
  ],
  defs: {
    caiso: ['CAISO', 'grid operator', 'California Independent System Operator: runs the high-voltage grid and wholesale electricity market for about 80% of California\'s demand, under a FERC-approved tariff and NERC and WECC reliability standards. Utilities such as PG&E own most of the lines it operates.'],
    ba: ['balancing authority', 'grid', 'The operator that keeps electricity supply and demand matched inside one area of the grid. CAISO is the largest in California; LADWP, the Imperial Irrigation District and the Balancing Authority of Northern California run others.'],
    cpuc: ['CPUC', 'regulator', 'California Public Utilities Commission: regulates privately owned electric, gas, telecommunications, water, rail transit and passenger transportation companies. Example: it requires 72 hours of backup power at phone and cell sites in high fire-threat districts.'],
    cec: ['CEC', 'agency', 'California Energy Commission: the state\'s primary energy policy and planning agency. It plans the response to energy emergencies and, if the Governor authorizes it, directs fuel suppliers to hold and redirect fuel.'],
    ddw: ['Division of Drinking Water', 'regulator', 'The State Water Resources Control Board division that enforces the federal and state Safe Drinking Water Acts and oversees more than 7,000 public water systems (7,241 on June 30, 2026). In counties that hold a delegation agreement, the county health department regulates public water systems with fewer than 200 service connections.'],
    pws: ['public water system', 'water', 'In California law, a system that supplies drinking water through pipes to at least 15 service connections, or to at least 25 people for 60 days a year. A community water system serves the same residents year-round.'],
    nerc: ['NERC', 'regulator', 'North American Electric Reliability Corporation: certified by FERC to write and enforce reliability standards for the bulk power system, including the CIP cybersecurity standards. It also runs the E-ISAC.'],
    nercip: ['NERC CIP', 'regulation', 'Critical Infrastructure Protection standards: mandatory cybersecurity rules for the bulk power system, written by NERC, approved by FERC and enforced with audits and penalties. In California, WECC enforces them.'],
    wecc: ['WECC', 'regulator', 'Western Electricity Coordinating Council: the Regional Entity, approved by FERC, that monitors and enforces NERC reliability standards across the Western Interconnection, from Canada to northern Baja California.'],
    eisac: ['E-ISAC', 'information sharing', 'Electricity Information Sharing and Analysis Center: run by NERC but kept separate from its enforcement work. It shares threat information with electricity companies; membership is free for asset owners and operators.'],
    waterisac: ['WaterISAC', 'information sharing', 'The information sharing and analysis center for US water and wastewater utilities, founded in 2002 by water associations in coordination with EPA. Utilities pay yearly dues by population served.'],
    cuea: ['CUEA', 'organization', 'California Utilities Emergency Association: a nonprofit of utilities, founded in 1952, that runs the Utilities Operations Center for Cal OES during emergencies, supporting electric, gas, water, wastewater, telecommunications and pipeline utilities.'],
    hftd: ['high fire-threat district', 'map', 'Tier 2 (elevated) and Tier 3 (extreme) areas on the CPUC\'s fire-threat map. Phone and cell sites there must carry 72 hours of backup power, unless the provider tells the CPUC a site qualifies for an exception.'],
    npc5: ['NPC-5', 'hospital rating', 'The top nonstructural rating HCAI gives a hospital building: on-site water, sewage holding tanks and generator fuel for 72 hours of emergency operation. Every general acute care building must meet it by January 1, 2030, unless HCAI grants a delay (to 2033, or 2035 in hardship cases), which only small, rural, health care district, critical access and Distressed Hospital Loan Program hospitals could request, by January 1, 2026.'],
    teu: ['TEU', 'unit', 'Twenty-foot equivalent unit: the standard count of shipping containers. A 40-foot container counts as two TEUs.'],
    soc: ['State Operations Center', 'emergency', 'Cal OES\'s statewide emergency operations center, activated during disasters under California\'s Standardized Emergency Management System (SEMS).'],
  },
  sources: {
    caiso: { t: 'Key Statistics, October 2026', by: 'California ISO', d: '2026-11-06', u: 'https://www.caiso.com/documents/key-statistics-oct-2026.pdf' },
    cec_tx: { t: 'Who is Responsible for Transmission?', by: 'California Energy Commission', d: '2026', u: 'https://www.energy.ca.gov/programs-and-topics/topics/california-transmission-system/who-responsible-transmission' },
    cec_about: { t: 'About the California Energy Commission', by: 'California Energy Commission', d: '2026', u: 'https://www.energy.ca.gov/about/core-responsibility-fact-sheets/about-california-energy-commission' },
    cec_lse: { t: 'Electric Load-Serving Entities (LSEs) in California', by: 'California Energy Commission', d: '2026', u: 'https://www.energy.ca.gov/data-reports/energy-almanac/california-electricity-data/electric-load-serving-entities-lses' },
    cpuc_about: { t: 'About the California Public Utilities Commission', by: 'CPUC', d: '2026', u: 'https://www.cpuc.ca.gov/about-cpuc/cpuc-overview/about-us' },
    dof_lpa: { t: 'Budget Change Proposal: Contra Costa and Kings Counties Local Primacy Agency Delegation Agreement Termination (FY 2026-27)', by: 'State Water Resources Control Board, via Department of Finance', d: '2026-05', u: 'https://bcp.dof.ca.gov/2627/FY2627_ORG3940_BCP9069.pdf' },
    sdwp: { t: '2025 Safe Drinking Water Plan', by: 'State Water Resources Control Board', d: '2025-12-02', u: 'https://www.waterboards.ca.gov/drinking_water/safedrinkingwaterplan/docs/final-2025-sdwp.pdf' },
    fep: { t: 'FY 2026-27 Fund Expenditure Plan, Safe and Affordable Drinking Water Fund', by: 'State Water Resources Control Board', d: '2026-11', u: 'https://waterboards.ca.gov/water_issues/programs/grants_loans/sustainable_water_solutions/docs/2026/final_fy2026-27_fep.pdf' },
    opcert: { t: 'Drinking Water Operator Certification Annual Report, SFY 2025-2026', by: 'State Water Resources Control Board', d: '2026-08-07', u: 'https://www.waterboards.ca.gov/drinking_water/certlic/occupations/documents/usepa-ar-attachment.pdf' },
    ddw: { t: 'Drinking Water Program', by: 'State Water Resources Control Board', d: '2026', u: 'https://www.waterboards.ca.gov/drinking_water/programs/index.html' },
    swb_sdwa: { t: 'As the federal Safe Drinking Water Act turns 50, California is poised to address new challenges', by: 'State Water Resources Control Board', d: '2024-12-17', u: 'https://www.waterboards.ca.gov/press_room/press_releases/2024/pr20241217-safe-drinking-water.html' },
    crs_water: { t: 'July 2026 Water System Cyber Incidents: Considerations for Congress (IF13298)', by: 'Congressional Research Service', d: '2026-08-27', u: 'https://www.everycrsreport.com/reports/IF13298.html' },
    pola: { t: 'Facts and Figures', by: 'Port of Los Angeles', d: '2026', u: 'https://portoflosangeles.org/business/statistics/facts-and-figures' },
    pmsa: { t: 'Record Volumes, Efficiency Gains, and Environmental Apex Amidst the Chaos: Los Angeles and Long Beach Seaports Close Out 2025', by: 'Pacific Merchant Shipping Association', d: '2026-01-29', u: 'https://www.pmsaship.com/maritime-insights-blog/record-volumes-efficiency-gains-and-environmental-apex-amidst-the-chaos-los-angeles-and-long-beach-seaports-close-out-2025-with-historic-achievement' },
    sos: { t: 'Election Security', by: 'California Secretary of State', d: '2026', u: 'https://www.sos.ca.gov/elections/election-cybersecurity' },
    cpuc_res: { t: 'Resiliency and Service Quality Obligations of Communications Providers', by: 'CPUC', d: '2024-12', u: 'https://www.cpuc.ca.gov/-/media/cpuc-website/industries-and-topics/documents/internet-and-phone/communications-resiliency-updates_final-12132024.pdf' },
    d2007011: { t: 'Decision 20-07-011: Decision Adopting Wireless Provider Resiliency Strategies', by: 'CPUC', d: '2020-07-16', u: 'https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/communications-division/documents/network-resiliency/d2007011-july-16-2020.pdf' },
    hcai_fuel: { t: '2025 Aboveground #2 Fuel Oil Storage EPSS Reminder List', by: 'Department of Health Care Access and Information (HCAI)', d: '2026-07', u: 'https://hcai.ca.gov/wp-content/uploads/2026/07/2025-Above-Ground-Fuel-Storage-A.pdf' },
    hcai_npc: { t: 'Structural and Non-Structural Performance Categories', by: 'Department of Health Care Access and Information (HCAI)', d: '2026', u: 'https://hcai.ca.gov/facilities/building-safety/seismic-compliance-and-safety/seismic-performance-ratings/' },
    hcai_a5: { t: 'NPC-5 Water Rationing Plan for General Acute Care Hospital Facilities (Advisory Guide A5)', by: 'HCAI', d: '2024-05', u: 'https://hcai.ca.gov/wp-content/uploads/2025/04/A5_NPC-5_Water_Rationing_Plan_for_Hospital_Facilities-V1.2_05-28-2024-A.pdf' },
    pin80: { t: 'Policy Intent Notice 80: Seismic Compliance Plan, and AB 869 Delays Beyond 2030 Deadline', by: 'HCAI', d: '2025-03-04', u: 'https://hcai.ca.gov/document/policy-intent-notice-80' },
    cdc_water: { t: 'Emergency Water Supply Planning Guide for Hospitals and Healthcare Facilities', by: 'CDC, EPA and American Water Works Association', d: '2019', u: 'https://www.cdc.gov/water-emergency/hcp/toolkit/' },
    wc10609: { t: 'California Water Code section 10609.62 (SB 552, 2021)', by: 'California Legislative Information', d: '2022-01-01', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=WAT&sectionNum=10609.62.' },
    wc7080: { t: 'California Water Code section 7080 (amended by AB 1873, 2026)', by: 'California Legislative Information', d: '2026', u: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=WAT&sectionNum=7080.' },
    oak_rpt: { t: 'Informational Report on the 9-1-1 System Outage in October 2026', by: 'City of Oakland Information Technology Department', d: '2026-11-17', u: 'https://oaklanddata.org/doc/69261' },
    nbc_oak: { t: '"Vulnerable" copper wires contributed to Oakland\'s 36-hour 911 outage', by: 'NBC Bay Area', d: '2026-12-09', u: 'https://www.nbcbayarea.com/investigations/vulnerable-copper-wires-oaklands-911-outage/4188104/' },
    wecc: { t: 'About WECC', by: 'Western Electricity Coordinating Council', d: '2026', u: 'https://www.wecc.org/about/about-wecc' },
    eisac: { t: 'Electricity Information Sharing and Analysis Center', by: 'NERC', d: '2026', u: 'https://www.nerc.com/programs/e-isac' },
    nerc_pkg: { t: 'ERO Enterprise Informational Package: New Registered Entities 101', by: 'NERC', d: '2024-01-26', u: 'https://www.nerc.com/globalassets/programs/registration/registration-documentation/ero-enterprise-101-informational-package.pdf' },
    waterisac: { t: 'About Us', by: 'WaterISAC', d: '2026', u: 'https://www.waterisac.org/about-us' },
    waterisac_m: { t: 'Become a WaterISAC Member', by: 'WaterISAC', d: '2026', u: 'https://www.waterisac.org/membership' },
    cuea: { t: 'About Us', by: 'California Utilities Emergency Association', d: '2026', u: 'https://cuea.net/about-us/' },
    sep: { t: '2024 California State Emergency Plan', by: 'Cal OES', d: '2025-10-09', u: 'https://www.caloes.ca.gov/wp-content/uploads/Preparedness/Documents/Cal-OES-California-State-Emergency-Plan-2024-1.pdf' },
    buoc: { t: 'Business and Utility Operations Center', by: 'Cal OES', d: '2026', u: 'https://www.caloes.ca.gov/office-of-the-director/policy-administration/private-ngo-coordination/business-utility-operations-center/' },
    cfr101: { t: '33 CFR Part 101, Subpart F: Cybersecurity', by: 'Electronic Code of Federal Regulations', d: '2026', u: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-H/part-101/subpart-F' },
    uscg: { t: 'Final Rule: Cybersecurity in the Marine Transportation System, Implementation Timeline', by: 'US Coast Guard', d: '2025-07-16', u: 'https://www.news.uscg.mil/maritime-commons/Article/4247529/final-rule-cybersecurity-in-the-marine-transportation-system-implementation-tim/' },
    ab2281: { t: 'AB 2281: Office of Elections Cybersecurity (chaptered)', by: 'CalMatters Digital Democracy', d: '2026-09-19', u: 'https://calmatters.digitaldemocracy.org/bills/ca_202520260ab2281' },
    gov_ai: { t: 'Governor Newsom announces new AI cyber defense program to protect California\'s critical infrastructure', by: 'Office of Governor Gavin Newsom', d: '2026-08-10', u: 'https://www.gov.ca.gov/2026/08/10/governor-newsom-announces-new-ai-cyber-defense-program/' },
    eo: { t: 'Executive Order N-16-26 (signed)', by: 'Office of Governor Gavin Newsom', d: '2026-12-11', u: 'https://www.gov.ca.gov/wp-content/uploads/2026/12/N-16-26-AI-Implementation.FINAL-SIGNED.pdf' },
    abc7_metro: { t: 'LA Metro limits access to computer systems after detecting "unauthorized activity"', by: 'ABC7 Los Angeles', d: '2026-03-20', u: 'https://abc7.com/post/la-metro-limits-system-access-detecting-unauthorized-activity/18739413/' },
    reuters_metro: { t: 'Iranian hackers responsible for Los Angeles transit system breach, Israeli researchers say', by: 'Reuters, via NBC News', d: '2026-05-26', u: 'https://www.nbcnews.com/tech/security/iranian-hackers-responsible-los-angeles-transit-system-breach-israeli-rcna346881' },
    canvas: { t: 'Canvas data breach hits UC, CSU, USC, Stanford, community colleges', by: 'Los Angeles Times', d: '2026-05-07', u: 'https://www.latimes.com/california/story/2026-05-07/canvas-data-breach-california-colleges-uc-ucla-berkeley-csu-laccd' },
    swcalwater: { t: 'Cal Water Says No OT Systems Breached in Iranian Handala Cyberattack', by: 'SecurityWeek', d: '2026-06-25', u: 'https://www.securityweek.com/cal-water-finds-no-evidence-of-ot-activity-after-hackers-claimed-they-could-disrupt-water-supply/' },
    hill_ports: { t: 'US ports face onslaught of cyber attacks', by: 'The Hill', d: '2026-11-22', u: 'https://thehill.com/policy/technology/6235972-us-ports-ai-cyberattacks/' },
    rrh: { t: 'RRH issues statement amid phone and computer outage', by: 'Ridgecrest Daily Independent', d: '2026-11-09', u: 'https://www.ridgecrestca.com/townnews/software/rrh-issues-statement-amid-phone-and-computer-outage/article_f4f899f4-e94c-4b34-828d-8d00e1df1886.html' },
    rrh2: { t: 'Phones back up at RRH; clinics open for appointments', by: 'Ridgecrest Daily Independent', d: '2026-11-10', u: 'https://www.ridgecrestca.com/news/phones-back-up-at-rrh-clinics-open-for-appointments/article_9e6efc61-a196-4517-bffb-13aa32b14530.html' },
    ladwp: { t: 'LADWP shuts down billing website after attempted cyberattack', by: 'Los Angeles Times', d: '2026-12-11', u: 'https://www.latimes.com/california/story/2026-12-11/ladwp-shuts-down-billing-website-after-attempted-cyberattack' },
    oxnard: { t: 'Cyber Incident Update', by: 'Oxnard Union High School District', d: '2026-12-14', u: 'https://www.oxnardunion.org/about-us/cyber-incident-2026/cyber-incident-update' },
    aa26: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A, updated July 22, 2026)', by: 'FBI, CISA, NSA, EPA, DOE, CNMF, Treasury', d: '2026-07-22', u: 'https://www.ic3.gov/CSA/2026/260722.pdf' },
    aa24: { t: 'PRC State-Sponsored Actors Compromise and Maintain Persistent Access to U.S. Critical Infrastructure (AA24-038A)', by: 'CISA, NSA, FBI and partners', d: '2024-02-07', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a' },
    silent: { t: 'Researchers uncover Volt Typhoon\'s covert, ephemeral network', by: 'CyberScoop', d: '2026-10-28', u: 'https://cyberscoop.com/volt-typhoon-silent-train-covert-ephemeral-network-black-lotus-labs/' },
    cbs_ships: { t: 'Coast Guard and FBI boarded 2 energy tankers due to cyberattacks. How big is the risk?', by: 'CBS News', d: '2026-09-16', u: 'https://www.cbsnews.com/news/coast-guard-fbi-boarded-energy-tankers-cyberattacks-amy-grable-iran/' },
  },
  build(ch, st, q) {
    const fmt = (n) => Math.round(n).toLocaleString('en-US');
    const pyf = (v) => (Number.isInteger(v) ? v.toFixed(1) : String(v));

    // ------------------------------------------------------------------ 1
    ch('What California runs on');

    const SECT = [
      { name: 'Electricity', fact: 'CAISO: ~80% of demand, 32 million consumers', who: 'CAISO; CPUC; CEC; NERC and WECC', cap: 'One grid operator, [[caiso]], serves about 80% of California\'s demand and 32 million consumers; LADWP and six other grid operators balance the rest[^caiso][^cec_tx].', src: 'CAISO Key Statistics, Oct 2026' },
      { name: 'Drinking water', fact: '7,241 public water systems (June 2026)', who: 'State Water Board; counties; CPUC', cap: 'The State Water Board counted 7,241 [[pws|public water systems]] on June 30, 2026, 2,807 of them community systems[^fep].', src: 'Water Board FY 2026-27 Fund Expenditure Plan' },
      { name: 'Ports', fact: 'LA + Long Beach: ~31% of US international container trade', who: 'Port authorities; US Coast Guard', cap: 'The ports of Los Angeles and Long Beach handled about 31% of US containerized international waterborne trade in 2025[^pola].', src: 'Port of Los Angeles Facts and Figures' },
      { name: 'Phones and data', fact: '72 h backup power in fire-threat districts', who: 'Carriers; CPUC; FCC', cap: 'Since 2020 and 2021 decisions, the [[cpuc]] requires 72 hours of backup power at cell and phone sites in [[hftd|high fire-threat districts]][^cpuc_res].', src: 'CPUC resiliency obligations, Dec 2024' },
      { name: 'Hospitals', fact: '24 h of fuel on site, minimum; 72 h in NPC-5 buildings', who: 'Hospitals; HCAI building rules', cap: 'California\'s electrical code requires acute care hospitals to keep at least 24 hours of generator fuel for full-demand operation, and 72 hours in buildings that meet [[npc5|NPC-5]], due for every general acute care building by January 1, 2030, or later (no later than 2035) for some small, rural, district and financially distressed hospitals granted a delay[^hcai_fuel][^hcai_npc][^pin80].', src: 'HCAI fuel storage list; HCAI NPC-5 rating' },
      { name: 'Transit', fact: 'LA Metro limited its systems, March 2026', who: 'Transit agencies; CPUC (rail safety)', cap: 'In March 2026 LA Metro restricted its administrative computers after finding "unauthorized activity"; Metro said buses and trains were not affected[^abc7_metro].', src: 'ABC7, Mar 20, 2026' },
      { name: 'Elections', fact: 'Paper record of every vote; 1% hand audit', who: 'Secretary of State; counties', cap: 'Every California ballot is paper or has a voter-verifiable paper trail, and officials manually audit a random 1% to check the counting machines[^sos].', src: 'Secretary of State, Election Security' },
      { name: 'Schools, colleges', fact: 'Canvas outage hit UC, CSU, colleges, May 2026', who: 'Districts; college systems', cap: 'In May 2026 a breach at Instructure took Canvas offline during finals preparations at UC, Cal State, USC, Stanford and the community colleges[^canvas].', src: 'Los Angeles Times, May 7, 2026' },
    ];
    st({
      text: 'California\'s critical infrastructure is eight systems people notice only when they stop: power, water, ports, phone networks, hospitals, transit, elections and schools. Click a row for the fact behind it.',
      title: 'Eight sectors, one fact each (click a row)',
      state: { r: 0 },
      draw: (f, s) => Table([['Sector', 'Key fact', 'Who oversees it']].concat(SECT.map((x, i) => [{ s: x.name, b: true, set: ['r', i] }, { s: x.fact, set: ['r', i] }, { s: x.who, set: ['r', i] }])), { colW: [96, 196, 152], hi: { [s.r + 1]: 'blu' }, size: 12 }),
      cap: (s) => SECT[s.r].cap,
      art: {
        title: 'The selected row as a record', lang: 'text',
        body: (s) => `sector:    ${SECT[s.r].name}\nfact:      ${SECT[s.r].fact}\noversight: ${SECT[s.r].who}\nsource:    ${SECT[s.r].src}`,
        hl: [1],
      },
    });

    st({
      text: 'One operator runs most of the grid: by [[caiso]]\'s rule of thumb, 1 MW serves 750 to 1,000 homes, so losing {mw} of load leaves about {lo} to {hi} homes dark[^caiso].',
      title: 'Who runs California\'s grid, and what a lost megawatt means',
      state: { mw: 500 },
      controls: [{ k: 'mw', type: 'range', min: 50, max: 5000, step: 50, label: 'Load lost', fmt: (v) => fmt(v) + ' MW' }],
      calc: (s) => ({ lo: fmt(s.mw * 750), hi: fmt(s.mw * 1000), pk: +((s.mw / 52061) * 100).toFixed(1) }),
      draw: (f, s) => V([
        T('Share of California\'s electricity demand, by grid operator', { size: 12, cls: 'dim' }),
        Split([{ label: 'CAISO', v: 80, cls: 'blu' }, { label: 'LADWP, BANC, IID and others', v: 20, cls: 'off' }], { width: 440 }),
        H([Stat(s.lo + '–' + s.hi, 'homes without power', { cls: 'acc', size: 26, lw: 200 }), Stat(s.pk + '%', 'of the record peak, 52,061 MW', { size: 26, lw: 170 })], { gap: 30 }),
      ], { gap: 12, align: 'left' }),
      cap: 'CAISO\'s record demand is 52,061 MW, set on September 6, 2022. Seven other [[ba|balancing authorities]] balance the other 20%, including LADWP, the Imperial Irrigation District and the Balancing Authority of Northern California[^caiso][^cec_tx].',
      art: {
        title: 'The arithmetic (Python; CAISO\'s figures)', lang: 'py',
        body: (s) => `mw = ${s.mw}   # load lost\n# CAISO: 1 MW serves about 750-1,000 homes\nlow, high = mw * 750, mw * 1000\nprint(low, high)   # ${s.mw * 750} ${s.mw * 1000}\npeak = 52061   # MW, September 6, 2022\nprint(round(mw / peak * 100, 1))   # ${pyf(s.pk)}`,
        hl: [0],
      },
    });

    const WS = [[10000, 228, 32553461], [3300, 183, 4092788], [1000, 261, 1772048], [500, 140, 334064], [100, 596, 534059], [25, 924, 198095], [0, 505, 208656]];
    st({
      text: 'A few large water systems serve most Californians, and thousands of small ones serve the rest: drag the size line to see that systems with {thr} or more connections are {cp}% of community water systems but serve {pp}% of their residents[^sdwp].',
      title: 'California\'s 2,837 community water systems by size (November 2024)',
      state: { t: 0 },
      controls: [{ k: 't', type: 'range', min: 0, max: 5, step: 1, label: 'Size line', fmt: (v) => fmt(WS[v][0]) + '+ connections' }],
      calc: (s) => { const big = WS.slice(0, s.t + 1), n = big.reduce((a, x) => a + x[1], 0), p = big.reduce((a, x) => a + x[2], 0); return { thr: fmt(WS[s.t][0]), n, cp: Math.round((100 * n) / 2837), pp: Math.round((100 * p) / 39693171), np: fmt(p) }; },
      draw: (f, s) => V([
        T('Systems (2,837)', { size: 12, cls: 'dim' }),
        Split([{ label: s.thr + '+', v: s.n, cls: 'blu' }, { label: 'smaller', v: 2837 - s.n, cls: 'off' }], { width: 440, stagger: true }),
        T('Residents served (39.7 million)', { size: 12, cls: 'dim' }),
        Split([{ label: s.thr + '+', v: s.pp, cls: 'blu' }, { label: 'smaller', v: 100 - s.pp, cls: 'off' }], { width: 440 }),
      ], { gap: 8, align: 'left' }),
      cap: 'The plan\'s own summary, measured against the state\'s population: 228 systems with 10,000 or more connections serve 79% of all Californians, while 2,355 systems with 3,000 or fewer connections serve 6%. Federal law asks only community systems serving more than 3,300 people for risk and resilience assessments[^sdwp][^crs_water].',
      art: {
        title: 'The same split (Python; 2025 plan, Table 4-1)', lang: 'py',
        body: (s) => `# (minimum connections, systems, residents)\nsizes = [\n${WS.map((x) => `    (${x[0]}, ${x[1]}, ${x[2]}),`).join('\n')}\n]\nbig = [x for x in sizes if x[0] >= ${WS[s.t][0]}]\nn = sum(x[1] for x in big)\np = sum(x[2] for x in big)\nprint(n, round(100 * n / 2837))   # ${s.n} ${s.cp}\nprint(round(100 * p / 39693171))   # ${s.pp}`,
        hl: [10],
      },
    });

    st({
      text: 'The ports of Los Angeles and Long Beach moved 20.1 million [[teu|TEUs]] in 2025, about 31% of US containerized international trade; a shutdown of {d} would leave about {lost} TEUs unmoved at the average daily rate[^pola][^pmsa].',
      title: 'Share of US containerized international trade, 2025',
      state: { d: 3 },
      controls: [{ k: 'd', type: 'range', min: 1, max: 14, step: 1, label: 'Days both ports are closed', fmt: (v) => v + (v === 1 ? ' day' : ' days') }],
      calc: (s) => ({ lostN: Math.round((20120913 / 365) * s.d), lost: fmt((20120913 / 365) * s.d) }),
      draw: (f, s) => V([
        Split([{ label: 'Los Angeles', v: 17, cls: 'acc' }, { label: 'Long Beach', v: 14, cls: 'blu' }, { label: 'All other US ports', v: 69, cls: 'off' }], { width: 440 }),
        H([Stat(s.lost, 'TEUs not moved', { cls: 'acc', size: 28, lw: 170 }), Stat(String(s.d), s.d === 1 ? 'day closed' : 'days closed', { size: 28 })], { gap: 40 }),
      ], { gap: 14, align: 'left' }),
      cap: 'The Port of Los Angeles reports a 17% share and 31% for the two ports together; Long Beach\'s 14% is the difference. Los Angeles handled 10,239,318 TEUs and Long Beach 9,881,595[^pola][^pmsa].',
      art: {
        title: 'The arithmetic (Python; 2025 totals)', lang: 'py',
        body: (s) => `teu_2025 = 10239318 + 9881595   # LA + Long Beach\nper_day = teu_2025 / 365\ndays = ${s.d}\nprint(round(per_day * days))   # ${s.lostN}`,
        hl: [2],
      },
      note: 'A simple average: real backlogs depend on ship schedules, terminal capacity and how fast gates and cranes come back.',
    });

    st({
      text: 'Elections are designed to survive a hacked counting machine: every ballot is paper or has a paper trail, and a random 1% is counted by hand. If an attacker altered {k} of 1,000 ballot batches (example), a 10-batch hand count would catch it {pd}% of the time[^sos].',
      title: 'Chance a random 1% hand count includes an altered batch (example county)',
      state: { k: 20 },
      controls: [{ k: 'k', type: 'range', min: 1, max: 200, step: 1, label: 'Batches altered (of 1,000)' }],
      calc: (s) => { let miss = 1; for (let i = 0; i < 10; i++) miss *= (1000 - s.k - i) / (1000 - i); return { pd: Math.round(100 * (1 - miss)) }; },
      draw: (f, s) => {
        const W = 440, cs = 11, cols = 40;
        const alt = new Set(); let seed = 11; while (alt.size < s.k) { seed = (seed * 16807) % 2147483647; alt.add(seed % 1000); }
        const samp = [17, 123, 251, 388, 402, 517, 640, 777, 865, 958];
        return V([
          Raw(W, 25 * cs, (x, y) => {
            let o = '';
            for (let i = 0; i < 1000; i++) {
              const cx = x + (i % cols) * cs, cy = y + Math.floor(i / cols) * cs, a = alt.has(i), sm = samp.includes(i);
              o += `<rect x="${cx}" y="${cy}" width="${cs - 2}" height="${cs - 2}" rx="1.5" class="bar ${a ? 'acc' : sm ? 'blu' : 'off'}"/>`;
              if (sm) o += `<rect x="${cx - 1}" y="${cy - 1}" width="${cs}" height="${cs}" rx="2" class="ln blu" fill="none" style="stroke-width:2"/>`;
            }
            return o;
          }),
          H([Stat(s.pd + '%', 'chance the hand count finds one', { cls: s.pd >= 50 ? 'blu' : 'acc', size: 28, lw: 200 }), Lines('Vermilion: altered. Blue outline: one random 10-batch sample.', { size: 12, maxW: 200, cls: 'dim' })], { gap: 24 }),
        ], { gap: 10, align: 'left' });
      },
      cap: 'The picture shows one random sample; the percentage averages over all possible samples. A small, targeted change can slip past a 1% count, and the paper ballots stay available for a full recount.',
      art: {
        title: 'The probability (Python; example county)', lang: 'py',
        body: (s) => `from math import comb\nbatches, sample, altered = 1000, 10, ${s.k}\n# chance the sample contains no altered batch\nclean = comb(batches - altered, sample)\nmiss = clean / comb(batches, sample)\nprint(round(100 * (1 - miss)))   # ${s.pd}`,
        hl: [1],
      },
      note: 'A simplified model with made-up numbers: real audits select precincts or batches under state rules and can expand when results differ.',
    });

    q({
      q: 'In the audit model, the attacker alters 5 batches of 1,000 instead of 50. What happens to the chance that a 10-batch hand count catches the change?',
      choices: ['It falls to about 5%', 'It stays about the same, because the sample size is unchanged', 'It rises, because small changes are easier to spot by hand'],
      a: 0,
      why: 'With 5 altered batches, each random draw has a 0.5% chance of hitting one, so 10 draws catch it about 5% of the time; with 50 altered batches the chance is about 40%. Small, targeted changes are the hardest for a fixed 1% sample to find.',
      hints: ['', 'The sample size is fixed, but the number of altered batches it can hit is not.', 'A hand count only checks the batches it draws.'],
    });

    // ------------------------------------------------------------------ 2
    ch('Everything runs on electricity and phones');

    const DCOL = ['Electricity', 'Phones, data', 'Water', 'Fuel trucks'];
    const DROW = [
      ['Water system', ['pumps, treatment', 'generators'], ['pump-station links', 'run pumps by hand'], null, ['generator fuel', 'generators stop']],
      ['Hospital', ['everything', '24 h fuel minimum'], ['records, phones', 'paper forms'], ['care, cooling', 'degraded in 2 h'], ['generator fuel', 'generators stop']],
      ['911 center', ['consoles, radios', 'generator'], ['calls arrive', 'reroute calls'], null, ['generator fuel', 'generator stops']],
      ['Cell sites', ['radios', 'batteries, generators'], ['fiber backhaul', 'site goes dark'], null, ['generator fuel', 'generators stop']],
      ['Port terminal', ['cranes', 'none'], ['gates, terminal system', 'manual gates'], null, null],
    ];
    st({
      text: 'Every lifeline in this table needs electricity and phone or data links, hospitals need water, and every backup generator needs fuel deliveries. Watch each input fail in turn and see what keeps each service going.',
      title: 'What each Alder County service needs, and its backup (example)',
      frames: [
        { cap: 'Normal day: each cell names what the service uses that input for.', hl: [] },
        { cap: 'Electricity fails: every service switches to batteries or generators, except the port\'s cranes. Required backups: 72 hours at cell sites in fire-threat districts; at acute care hospitals, at least 24 hours of fuel (72 in [[npc5|NPC-5]] buildings)[^cpuc_res][^hcai_fuel].', hl: [3] },
        { cap: 'Phone and data links fail: 911 calls must be rerouted to another center, and pump stations lose their link to the control center, so operators drive out and run pumps by hand.', hl: [5] },
        { cap: 'Water fails: this hospital is an older building with no stored water, and CDC warns a hospital without water can lose almost all its capability within two hours[^cdc_water]. Buildings that meet [[npc5|NPC-5]] store 72 hours of water[^hcai_npc].', hl: [4] },
        { cap: 'Fuel trucks stop: every generator runs only as long as its tank, so in a long outage, fuel deliveries decide how long services keep running.', hl: [6] },
      ],
      draw: (f) => Table([['Service'].concat(DCOL)].concat(DROW.map((r) => [{ s: r[0], b: true }].concat([1, 2, 3, 4].map((j) => {
        const c = r[j];
        if (!c) return { s: '–', cls: 'off' };
        if (f === j) return { s: c[1], cls: c[1] === 'none' || c[1].includes('stop') || c[1].includes('dark') || c[1].includes('degraded') ? 'acc' : 'blu' };
        return { s: c[0] };
      })))), { colW: [96, 96, 100, 82, 72], size: 12 }),
      art: {
        title: 'A dependency record for one service (example)', lang: 'yaml',
        body: '# business impact analysis (example)\nservice: Alder County Medical Center, ER\ndepends_on:\n  electricity: {backup: generators, fuel_h: 24}\n  water: {stored_h: 0, backup: tanker trucks}\n  phones_data: {backup: paper downtime forms}\n  fuel_trucks: {contracts: 2 suppliers}\nmax_tolerable_outage: none',
      },
      note: 'Alder County Medical Center is made up, like the rest of Alder County: an older building with the 24-hour fuel minimum and no stored water. The 72-hour, 24-hour and two-hour figures are real rules and findings; the rest of the table is an example.',
    });

    const CAS = [['cranes', 'cranes', 'Container cranes'], ['cellx', 'cells', 'Cell sites elsewhere'], ['water', 'water', 'Water to taps'], ['hosp', 'hospital', 'Older hospital'], ['cellf', 'fire cells', 'Fire-district cell sites'], ['n911', '911', '911 calls']];
    const NEVER = 1e6;
    const casFail = (s) => {
      const gen = s.power && !s.fuel;
      let w = gen ? 60 : NEVER;
      if (s.water) w = Math.min(w, 12);
      return { cranes: s.power ? 0 : NEVER, cellx: s.power ? 8 : NEVER, water: w, hosp: Math.min(gen ? 24 : NEVER, w + 2), cellf: gen ? 72 : NEVER, n911: gen ? 72 : NEVER };
    };
    const casAt = (s, k, h) => {
      const F = casFail(s);
      if (k === 'n911' && s.phones && h < 1) return 'down';
      if (h >= F[k]) return 'down';
      const bk = { cranes: s.power, cellx: s.power, water: s.power || s.water, hosp: s.power || h >= F.water, cellf: s.power, n911: s.power || s.phones }[k];
      return bk ? 'bk' : 'ok';
    };
    const casDown = (s) => { const F = casFail(s), d = CAS.filter(([k]) => s.t >= F[k]).map((c) => c[1]); if (s.phones && s.t < 1) d.push('911'); return d; };
    st({
      text: 'A regional outage spreads on a schedule set by backups: switch on an outage, then drag the clock to see which Alder County services run normally, run on backup, or have stopped by {t}.',
      title: 'Alder County during an outage (made-up region; three durations are real rules or findings)',
      state: { power: true, water: false, phones: false, fuel: false, t: 30 },
      controls: [
        { k: 'power', type: 'toggle', label: 'Regional power outage' },
        { k: 'water', type: 'toggle', label: 'Water treatment stopped (for example, by an attack)' },
        { k: 'phones', type: 'toggle', label: 'Cable carrying the 911 lines cut' },
        { k: 'fuel', type: 'toggle', label: 'Fuel trucks keep arriving' },
        { k: 't', type: 'range', min: 0, max: 96, step: 1, label: 'Hours since the outage began', fmt: (v) => 'hour ' + v },
      ],
      controlsTop: true,
      calc: (s) => {
        const d = casDown(s), bk = CAS.filter(([k]) => casAt(s, k, s.t) === 'bk').map((c) => c[2].toLowerCase());
        return { down: d, nd: d.length, downTxt: d.length ? CAS.filter((c) => d.includes(c[1])).map((c) => c[2].toLowerCase()).join(', ') : 'nothing', bkTxt: bk.length ? bk.join(', ') : 'nothing' };
      },
      cap: 'At {t}, **down: {downTxt}**; on backup: {bkTxt}. Real anchors: 72 hours of backup at cell sites in fire-threat districts, the 24-hour hospital fuel minimum, and two hours for a hospital without water[^cpuc_res][^hcai_fuel][^cdc_water].',
      draw: (f, s) => {
        const W = 444, lab = 140, x0 = lab + 6, cw0 = W - x0 - 8, rh = 28, top = 26, X = (h) => x0 + (h / 96) * cw0;
        return Raw(W, top + CAS.length * rh + 22, (x, y) => {
          let o = '';
          [['off', 'normal'], ['blu', 'on backup'], ['acc', 'down']].forEach(([c, l], i) => { o += `<rect x="${x + x0 + i * 92}" y="${y + 4}" width="12" height="12" rx="2" class="bar ${c}"/><text x="${x + x0 + i * 92 + 17}" y="${y + 14}" font-size="11.5" class="dim">${l}</text>`; });
          CAS.forEach(([k, , name], i) => {
            const ry = y + top + i * rh;
            o += `<text x="${x + lab}" y="${ry + 17}" text-anchor="end" font-size="12">${name}</text>`;
            let h0 = 0, cur = casAt(s, k, 0);
            for (let h = 1; h <= 96; h++) {
              const st2 = h < 96 ? casAt(s, k, h) : null;
              if (st2 !== cur) { o += `<rect x="${x + X(h0)}" y="${ry + 5}" width="${Math.max(1, X(h) - X(h0) - 1)}" height="${rh - 10}" rx="2" class="bar ${cur === 'ok' ? 'off' : cur === 'bk' ? 'blu' : 'acc'}"/>`; h0 = h; cur = st2; }
            }
          });
          const by = y + top + CAS.length * rh;
          [0, 24, 48, 72, 96].forEach((h) => { o += `<text x="${x + X(h)}" y="${by + 15}" text-anchor="middle" font-size="11" class="mono dim">${h}h</text>`; });
          o += `<path d="M${x + X(s.t)} ${y + top - 2} V${by + 2}" class="ln ink" style="stroke-width:2"/>`;
          return o;
        });
      },
      art: {
        title: 'The same model (Python; example durations)', lang: 'py',
        body: (s) => `power, water = ${s.power ? 'True' : 'False'}, ${s.water ? 'True' : 'False'}\nphones, fuel = ${s.phones ? 'True' : 'False'}, ${s.fuel ? 'True' : 'False'}\nhour = ${s.t}\nNEVER = 10**6\ngen = power and not fuel   # generators run dry\nw = 60 if gen else NEVER  # 48 h fuel, 12 h tanks\nif water:\n    w = min(w, 12)  # tanks only\nfails = {\n    "cranes": 0 if power else NEVER,\n    "cells": 8 if power else NEVER,\n    "water": w,\n    # older hospital: 24 h fuel, no stored water\n    "hospital": min(24 if gen else NEVER, w + 2),\n    "fire cells": 72 if gen else NEVER,\n    "911": 72 if gen else NEVER,\n}\ndown = [k for k, t in fails.items() if hour >= t]\nif phones and hour < 1:\n    down.append("911")\nprint(down)\n# prints [${s.down.map((d) => `'${d}'`).join(', ')}]`,
        hl: [0, 1, 2],
      },
      note: 'Example durations: cranes do not have a backup, cell sites outside fire districts run 8 hours on batteries, pump-station generators hold 48 hours of fuel and tanks 12 hours of water, the older hospital has the 24-hour fuel minimum and no stored water, and the 911 center\'s generator lasts 72 hours. The one-hour 911 gap comes from Oakland\'s October 2026 outage, next.',
    });

    const OAK = [
      { t: '0 h', s: 'Copper and fiber cables cut behind a fence', sub: '911 and the non-emergency line go down' },
      { t: '1 h 9 min', s: 'Calls forwarded to the Alameda County Sheriff', sub: 'about 60 calls likely got busy signals first' },
      { t: '11 h', s: 'City confirms an AT&T repair crew is dispatched', sub: 'officers answer only life-threatening calls' },
      { t: '~24 h', s: 'Dispatch gets its internet, network and CAD back', sub: 'CAD: the computer-aided dispatch system' },
      { t: '36 h', s: '911 and non-emergency lines restored', sub: 'after at least 23 more hours of repairs' },
    ];
    st({
      text: 'On October 21, 2026, someone cut copper and fiber cables in Oakland that ran close together; one cut took down 911, the non-emergency line and dispatch computers. 911 calls went unanswered for 69 minutes until they were rerouted to the county sheriff; Oakland\'s own 911 lines stayed down for 36 hours[^nbc_oak][^oak_rpt].',
      title: 'Oakland\'s 911 outage, October 21 to 23, 2026',
      frames: OAK.map((e, i) => ({ cap: [
        'The lines that carried 911 and non-emergency calls sat close together, so a single area of damage took out several systems[^nbc_oak].',
        'For 69 minutes no 911 call got through; the city believes about 60 calls likely got busy signals, and dispatchers did not have the data to call them back[^nbc_oak].',
        'Officers could respond only to Priority 1 incidents, where someone\'s life or safety was immediately threatened[^nbc_oak].',
        'The police dispatch center lost its internet, network and computer-aided dispatch for about 24 hours[^nbc_oak].',
        'Oakland is hardening exposed 911 equipment and looking at more diverse routes and a move from copper to fiber. Cal OES oversees 911 statewide[^nbc_oak].',
      ][i], hl: [i + 1] })),
      draw: (f) => Timeline(OAK, { on: f, upto: f, width: 440 }),
      art: { title: 'The outage as an incident log (times from the city\'s report)', lang: 'log', body: '# Oakland 911 outage, Oct 21-23, 2026\nT+00:00  cables cut; 911 + non-emergency down\nT+01:09  calls forwarded to county sheriff\nT+11:00  AT&T repair crew dispatch confirmed\nT+24:00  dispatch internet, network, CAD back\nT+36:00  911 and non-emergency restored' },
      note: 'The cause was physical damage, not a cyberattack. The planning lesson is the same either way: a public safety service that relies on one set of lines fails when those lines fail.',
    });

    const RULE = [
      { who: 'Cell and phone sites, fire-threat districts', req: '72 hours of backup power', src: 'd2007011', quote: 'CPUC Decision 20-07-011 (July 16, 2020): "We direct the wireless providers to have emergency backup power for a minimum of 72-hours in Tier 2 and Tier 3 High Fire Threat Districts ... immediately following a commercial grid outage to support all essential communications equipment and minimum service levels for the public." Decision 21-02-029 (2021) set the same rule for wireline providers.' },
      { who: 'Acute care hospitals, fuel', req: '24 hours of generator fuel at full demand; 72 in NPC-5 buildings', src: 'hcai_fuel][^hcai_npc][^pin80', quote: 'HCAI reminder list, 2025 California Electrical Code, section 517.31(H): "Minimum fuel supply of 24 hrs. full-demand operation for acute care hospital. (Min 72 hrs. for NPC-5)" HCAI\'s NPC-5 rating requires "an onsite fuel supply for 72 hours of acute care operation," due January 1, 2030 for every general acute care building, or later for a hospital HCAI grants an AB 869 delay: up to January 1, 2033, and in hardship cases up to January 1, 2035.' },
      { who: 'Acute care hospitals, water', req: '72 hours of on-site water: new buildings now; others by January 1, 2030, or later with an approved delay', src: 'hcai_a5][^pin80][^cdc_water', quote: 'California Plumbing Code 615.4.1, quoted by HCAI: "For new acute care hospital buildings submitted after the effective date of this code, the hospital shall have an on-site water supply sufficient to operate essential hospital utilities and equipment in the acute care hospital building, to support 72 hours of continuing operation in the event of an emergency. Any general acute care hospital in operation after January 1, 2030 shall have an on-site water supply sufficient to operate essential hospital utilities and equipment ... to support 72 hours of continuing operation in the event of an emergency." With approval, a hospital may instead store 24 hours of water and add hookups for trucked water. Under AB 869, HCAI may delay the 2030 deadline, for both structural and nonstructural (NPC) requirements, by up to three years (to January 1, 2033) for small, rural, health care district and critical access hospitals and Distressed Hospital Loan Program recipients that applied by January 1, 2026; hardship can add up to two more years, to January 1, 2035 at the latest. Why it matters, from the CDC, EPA and AWWA guide: "During water system interruptions, the operation of healthcare facilities is severely interrupted and capability can be almost completely degraded within two hours."' },
      { who: 'Small water systems and school water systems', req: '"Adequate backup electrical supply", no hours set', src: 'wc10609', quote: 'Water Code 10609.62: "Small water suppliers and nontransient noncommunity water systems that are schools shall implement, subject to funding availability, all of the following drought resiliency measures: ... (c) No later than January 1, 2024, to ensure continuous operations during power failures, provide adequate backup electrical supply."' },
      { who: 'Ventura County water suppliers, high fire-hazard zones', req: '24 hours of backup for fire-fighting water by July 1, 2030', src: 'wc7080', quote: 'Water Code 7080(a)(1), as amended in 2026 by AB 1873: "Beginning July 1, 2030, a water supplier shall have access to sufficient backup energy sources to operate critical fire suppression infrastructure needed to supply water for at least 24 hours for the purpose of fire suppression in high or very high fire hazard severity zones in the County of Ventura ..."' },
    ];
    st({
      text: 'California law sets backup durations for a few services and leaves the rest to each operator: click a row to read the rule, and notice that the backups with a set duration last one to three days.',
      title: 'Backup requirements in California (click a row)',
      state: { r: 0 },
      draw: (f, s) => Table([['Who', 'What is required']].concat(RULE.map((r, i) => [{ s: r.who, b: true, set: ['r', i] }, { s: r.req, set: ['r', i] }])), { colW: [200, 240], hi: { [s.r + 1]: 'blu' }, size: 12 }),
      cap: (s) => `${RULE[s.r].who}: ${RULE[s.r].req}[^${RULE[s.r].src}]. The rule\'s own words are below.`,
      art: { title: 'The rule\'s own words (quoted)', lang: 'text', body: (s) => RULE[s.r].quote },
    });

    st({
      text: 'A water outage starts a clock: with {mg} in Alder Valley\'s tanks and customers using {use} a day, cut by {cons} under a conservation order, the taps stay pressurized for about {h} hours (example numbers).',
      title: 'Hours of water left in storage at Alder Valley Water District (example)',
      state: { mg: 6, use: 12, cons: 0 },
      controls: [
        { k: 'mg', type: 'range', min: 2, max: 20, step: 1, label: 'Water in tanks', fmt: (v) => v + ' million gal' },
        { k: 'use', type: 'range', min: 4, max: 14, step: 1, label: 'Normal daily use', fmt: (v) => v + ' million gal' },
        { k: 'cons', type: 'range', min: 0, max: 40, step: 5, label: 'Cut from a conservation order', fmt: (v) => v + '%' },
      ],
      calc: (s) => ({ h: Math.floor((s.mg * 2400) / (s.use * (100 - s.cons))) }),
      draw: (f, s) => Bars([{ label: 'Storage lasts', v: s.h, text: s.h + ' h', cls: s.h < 12 ? 'acc' : 'blu' }, { label: 'Hospital, after taps fail', v: 2, text: '+2 h', cls: 'acc' }], { width: 200, max: 72, rh: 30 }),
      cap: 'Each hour of stored water gives the district another hour to restore treatment or truck water to Alder County\'s older hospital, which stores none: CDC says a hospital without water can lose almost all its capability within two hours[^cdc_water]. [[npc5|NPC-5]] buildings store their own 72 hours[^hcai_npc].',
      art: {
        title: 'The arithmetic (Python; made-up district numbers)', lang: 'py',
        body: (s) => `storage = ${s.mg}     # million gallons in tanks\ndaily_use = ${s.use}   # million gallons a day\ncut = ${s.cons}         # percent, conservation order\nhours = storage * 24 * 100\nhours //= daily_use * (100 - cut)\nprint(hours)   # ${s.h}`,
        hl: [2],
      },
      note: 'Real systems keep part of their storage for firefighting and lose pressure zone by zone, so the usable hours are fewer than this simple ratio.',
    });

    st({
      text: 'A long power outage turns into a fuel-delivery problem: {n} generators burning {gph} each use {day} gallons a day, about {loads} tanker loads every day the grid stays down (made-up Alder County numbers).',
      title: 'Generator fuel for Alder County\'s critical sites (example)',
      state: { n: 20, gph: 30 },
      controls: [
        { k: 'n', type: 'range', min: 5, max: 60, step: 5, label: 'Generators running' },
        { k: 'gph', type: 'range', min: 10, max: 100, step: 10, label: 'Fuel per generator', fmt: (v) => v + ' gal/hour' },
      ],
      calc: (s) => { const d = s.n * s.gph * 24; return { dayN: d, day: fmt(d), loads: Math.ceil(d / 8000) }; },
      draw: (f, s) => Bars([1, 2, 3, 4].map((d) => ({ label: 'By day ' + d, v: s.dayN * d, text: fmt(s.dayN * d) + ' gal', cls: d === 1 ? 'off' : 'acc' })), { width: 220, max: 60 * 100 * 24 * 4, rh: 28 }),
      cap: 'Acute care hospitals must keep at least 24 hours of generator fuel on site (72 in [[npc5|NPC-5]] buildings), so a hospital at the minimum depends on deliveries from day two[^hcai_fuel][^hcai_npc]. If the Governor authorizes it, the [[cec]] instructs fuel suppliers to hold and redirect fuel for disaster response and recovery[^cec_about].',
      art: {
        title: 'The arithmetic (Python; made-up numbers)', lang: 'py',
        body: (s) => `generators, gal_per_hour = ${s.n}, ${s.gph}\nper_day = generators * gal_per_hour * 24\n# 8,000-gallon tanker loads (example), rounded up\nloads = -(-per_day // 8000)\nprint(per_day, loads)   # ${s.dayN} ${s.loads}`,
        hl: [0],
      },
      note: 'Tanker size and burn rates are examples: a generator\'s fuel use depends on its size and load.',
    });

    q({
      q: 'In the Alder County model, an attack stops water treatment while the grid stays up. Which service fails soonest after the taps run dry?',
      choices: ['Container cranes', 'The hospital', 'Cell sites in the fire-threat district'],
      a: 1,
      why: 'The taps fail at hour 12 when the tanks run out, and the hospital, an older building with no stored water, follows about two hours later: CDC warns a hospital without water can lose almost all its capability within two hours[^cdc_water]. Cranes and cell sites need electricity, which still works.',
      hints: ['Cranes need electricity, and the grid is still up.', '', 'Cell sites need electricity and backhaul, not water.'],
    });

    // ------------------------------------------------------------------ 3
    ch('Who is in charge of what');

    const ROLE = {
      power: { name: 'Electricity', rows: [['Sets the rules', 'CPUC for private utilities; CEC for planning and energy emergencies; NERC CIP, enforced by WECC, for the bulk grid'], ['Runs the system', 'CAISO for about 80% of demand; LADWP, the Imperial Irrigation District and five other balancing authorities for the rest'], ['Shares threat information', 'E-ISAC'], ['Coordinates in an emergency', 'CUEA\'s Utilities Operations Center with Cal OES; CEC for fuel']], src: '[^cpuc_about][^cec_about][^wecc][^caiso][^eisac][^sep]', short: [['CPUC', 'CEC', 'NERC via WECC'], ['CAISO', 'LADWP', 'IID', 'others'], ['E-ISAC'], ['CUEA UOC', 'Cal OES', 'CEC']] },
      water: { name: 'Drinking water', rows: [['Sets the rules', 'State Water Board Division of Drinking Water; county health departments in 23 counties with a delegation agreement, for systems with fewer than 200 connections; CPUC for investor-owned utilities such as Cal Water'], ['Runs the system', '7,241 public water systems: cities, districts and companies'], ['Shares threat information', 'WaterISAC'], ['Coordinates in an emergency', 'CUEA; mutual aid through CalWARN']], src: '[^ddw][^sdwp][^dof_lpa][^cpuc_about][^fep][^waterisac][^sep][^wc10609]', short: [['Water Board', 'counties', 'CPUC'], ['7,241 water systems'], ['WaterISAC'], ['CUEA', 'CalWARN']] },
      ports: { name: 'Ports', rows: [['Sets the rules', 'US Coast Guard: cybersecurity rule for port facilities and US-flagged vessels'], ['Runs the system', 'Port authorities and terminal operators'], ['Shares threat information', 'Coast Guard (incident reports go to the National Response Center)'], ['Coordinates in an emergency', 'Coast Guard Captain of the Port']], src: '[^uscg]', short: [['US Coast Guard'], ['port authorities', 'terminals'], ['National Response Center'], ['Captain of the Port']] },
      comms: { name: 'Phones and data', rows: [['Sets the rules', 'CPUC (backup power, resiliency plans); FCC'], ['Runs the system', 'Carriers such as AT&T'], ['Shares threat information', 'Carriers and federal agencies'], ['Coordinates in an emergency', 'CUEA (telecom members); Cal OES oversees 911']], src: '[^cpuc_res][^sep][^nbc_oak]', short: [['CPUC', 'FCC'], ['carriers'], ['carriers', 'federal agencies'], ['CUEA', 'Cal OES (911)']] },
    };
    st({
      text: 'Each sector splits four jobs among different bodies: who sets the rules, who runs the system, who shares threat information and who coordinates in an emergency. Pick a sector.',
      title: 'Four jobs, by sector',
      state: { sec: 'power' },
      controls: [{ k: 'sec', type: 'choice', label: 'Sector', options: Object.entries(ROLE).map(([k, v]) => [k, v.name]) }],
      draw: (f, s) => Table([['Job', 'Who does it in California']].concat(ROLE[s.sec].rows.map((r) => [{ s: r[0], b: true }, r[1]])), { colW: [130, 310], size: 12 }),
      cap: (s) => `Sources for ${ROLE[s.sec].name.toLowerCase()}${ROLE[s.sec].src}.`,
      art: { title: 'Who to call, in short', lang: 'yaml', body: (s) => `sector: ${ROLE[s.sec].name}\n` + ['rules', 'runs', 'threat_info', 'emergency'].map((k, i) => `${k}: [${ROLE[s.sec].short[i].join(', ')}]`).join('\n') },
      note: 'Bodies named here: [[cpuc]], [[cec]], [[nerc]], [[wecc]], [[eisac]], [[ddw]], [[waterisac]] and [[cuea]].',
    });

    const OWN = [
      { name: 'PG&E', kind: 'investor-owned electric', reg: 'CPUC sets rates and rules', src: 'cec_lse' },
      { name: 'Southern California Edison', kind: 'investor-owned electric', reg: 'CPUC sets rates and rules', src: 'cec_lse' },
      { name: 'LADWP', kind: 'city-owned electric and water', reg: 'City of Los Angeles; runs its own balancing authority', src: 'cec_tx' },
      { name: 'SMUD', kind: 'publicly owned electric', reg: 'its own board', src: 'cec_lse' },
      { name: 'Cal Water', kind: 'investor-owned water', reg: 'CPUC for rates; State Water Board for drinking water quality', src: 'swcalwater' },
      { name: 'Alder Valley Water District', kind: 'public water district (made up)', reg: 'its own board; State Water Board for drinking water quality', src: null },
    ];
    st({
      text: 'Who owns a utility decides who can tell it what to do: the [[cpuc]] regulates investor-owned utilities such as PG&E and Cal Water, while public utilities such as LADWP and SMUD answer to their city or their own board[^cpuc_about][^cec_lse].',
      title: 'Owner and overseer for six utilities (click one)',
      state: { u: 2 },
      draw: (f, s) => Table([['Utility', 'Owner', 'Who oversees it']].concat(OWN.map((o, i) => [{ s: o.name, b: true, set: ['u', i] }, { s: o.kind, set: ['u', i] }, { s: o.reg, set: ['u', i] }])), { colW: [110, 130, 200], hi: { [s.u + 1]: 'blu' }, size: 12 }),
      cap: (s) => (OWN[s.u].src ? `${OWN[s.u].name}: ${OWN[s.u].kind}[^${OWN[s.u].src}]. ` : `${OWN[s.u].name} is this course's made-up district. `) + 'For any utility, the State Water Board oversees drinking water quality and NERC CIP applies to bulk-grid assets, whoever owns them[^ddw][^wecc].',
      art: { title: 'A quick lookup (Python)', lang: 'py', body: (s) => `owner = "${OWN[s.u].kind}"\nif "investor-owned" in owner:\n    print("CPUC regulates rates and service")\nelse:\n    print("its own board or city council")\n# prints ${OWN[s.u].kind.includes('investor-owned') ? 'CPUC regulates rates and service' : 'its own board or city council'}` },
    });

    const MAND = [
      { sec: 'Bulk power grid', rule: 'Yes: NERC CIP, audited and enforced by WECC', cls: 'blu', src: 'wecc', quote: 'WECC: "WECC has been approved by the Federal Energy Regulatory Commission (FERC) as the Regional Entity for the Western Interconnection. The North American Electric Reliability Corporation (NERC) delegated some of its authority to create, monitor, and enforce reliability standards to WECC through a Delegation Agreement."' },
      { sec: 'Port facilities, US ships', rule: 'Yes: Coast Guard rule; plans due July 16, 2027', cls: 'blu', src: 'uscg', quote: 'US Coast Guard: "Immediately upon the effective date of July 16, 2025, all reportable cyber incidents must be reported to the National Response Center. By January 12, 2026, and annually thereafter, all personnel must complete the training ... By July 16, 2027, owners and operators must designate the Cybersecurity Officer, conduct the Cybersecurity Assessment, and submit the Cybersecurity Plan for approval."' },
      { sec: 'Drinking water', rule: 'No: assessments and emergency plans for larger systems', cls: 'acc', src: 'crs_water', quote: 'Congressional Research Service (August 2026): community water systems serving more than 3,300 people must "conduct risk-and-resilience assessments and ... prepare emergency response plans," covering "electronic, computer, or other automated systems (including the security of such systems)." A March 2023 EPA memo would have had states check OT cybersecurity during sanitary surveys; after a legal challenge, "In October 2023, EPA rescinded the interpretive memorandum and its requirements."' },
      { sec: 'Phone and cell sites', rule: 'Resilience only: 72 h backup in fire districts', cls: 'acc', src: 'cpuc_res', quote: 'CPUC: "The two decisions require facilities-based wireline and wireless service providers to comply with the mandated resiliency requirements including backup power duration of 72 hours for their facilities in California\'s Tier 2 and 3 High fire threat districts. They are also required to annually report on their compliance."' },
      { sec: 'Elections', rule: 'Yes for voting systems: certification and red-team tests', cls: 'blu', src: 'sos', quote: 'Secretary of State: "Any new voting systems in California must receive certification and undergo months of testing, including functional testing, source code review, red team security testing ... California requires that every ballot must either be paper or have a voter-verifiable paper audit trail."' },
    ];
    st({
      text: 'Binding cybersecurity rules cover some sectors and not others: the bulk grid, port facilities and voting systems must meet them, while drinking water systems and phone networks face planning and resilience rules instead. Click a row.',
      title: 'Is there a binding cybersecurity rule? (click a row)',
      state: { m: 2 },
      draw: (f, s) => Table([['Sector', 'Binding cyber controls?']].concat(MAND.map((r, i) => [{ s: (i === s.m ? '\u25B8 ' : '') + r.sec, b: true, set: ['m', i] }, { s: r.rule, cls: r.cls, set: ['m', i] }])), { colW: [150, 290], size: 12 }),
      cap: (s) => `${MAND[s.m].sec}: ${MAND[s.m].rule}[^${MAND[s.m].src}]. Rules for hospitals and transit agencies are outside this table.`,
      art: { title: 'The source\'s words', lang: 'text', body: (s) => MAND[s.m].quote },
    });

    st({
      text: 'In a disaster, utilities do not each call the state: [[cuea]] runs the Utilities Operations Center, which can serve as the utilities branch of Cal OES\'s [[soc|State Operations Center]] and tracks resources and restoration for electric, gas, pipeline, telecommunications, water and wastewater utilities[^sep][^buoc].',
      title: 'How utilities reach the state in an emergency',
      frames: [
        { cap: 'A wildfire or long outage hits several utilities at once; each reports its damage and needs to CUEA.' },
        { cap: 'CUEA\'s Utilities Operations Center can serve as the Utilities Branch of the State Operations Center\'s operations section[^buoc].' },
        { cap: 'The state coordinates with the CEC, the CPUC and CAISO on energy shortages and utility issues[^sep].' },
        { cap: 'Utilities also help each other directly through mutual assistance; CUEA calls itself a forum where that coordination takes shape[^cuea].' },
      ],
      draw: (f) => Seq([['Utilities', 'u', 'bolt'], ['CUEA UOC', 'c', 'users'], ['Cal OES SOC', 's', 'gov'], ['State agencies', 'a', 'building']], [
        { a: 0, b: 1, label: 'damage, needs' },
        { a: 1, b: 2, label: 'joins SOC' },
        { a: 2, b: 3, label: 'energy issues' },
        { a: 1, b: 0, label: 'mutual aid', ret: true, keep: 'blu' },
      ], f, { gx: 118, lw: 112 }),
      art: { title: '2024 State Emergency Plan (quoted)', lang: 'text', body: '"The Utilities Operations Center (UOC) is managed by the California Utilities Emergency Association (CUEA). The CUEA is the largest utility emergency association in the state and provides emergency response support for electric, petroleum pipeline, telecommunications, gas, water, and wastewater utilities. The UOC is activated during emergencies with utility providers, the Cal OES, and other state agencies, to coordinate operational response activities, tracking of mobilized resources, and restoration of power and utility services."', hl: [] },
    });

    const DUES = [[3300, 130, 130], [20000, 335, 670], [49999, 670, 1340]];
    st({
      text: 'Information sharing costs utilities little: the [[eisac]] is free for electricity owners and operators, and a water utility serving {pop} people pays {fee} a year for [[waterisac]][^nerc_pkg][^waterisac_m].',
      title: 'Yearly WaterISAC dues by population served (2026)',
      state: { pop: 12000, both: false },
      controls: [
        { k: 'pop', type: 'range', min: 500, max: 49500, step: 500, label: 'People served', fmt: (v) => fmt(v) },
        { k: 'both', type: 'toggle', label: 'Water and wastewater' },
      ],
      calc: (s) => { const r = DUES.find((d) => s.pop <= d[0]); const v = s.both ? r[2] : r[1]; return { feeN: v, fee: '$' + fmt(v) }; },
      draw: (f, s) => Bars(DUES.map((d, i) => ({ label: ['up to 3,300', '3,301–20,000', '20,001–49,999'][i], v: s.both ? d[2] : d[1], text: '$' + fmt(s.both ? d[2] : d[1]), cls: DUES.find((x) => s.pop <= x[0]) === d ? 'blu' : 'off' })), { width: 220, max: 1400 }),
      cap: 'WaterISAC will raise dues 3% on January 1, 2027, and offers a limited-time free year to National Rural Water Association members serving fewer than 10,000 people[^waterisac_m]. The E-ISAC served more than 1,900 member and partner organizations in 2025[^eisac].',
      art: {
        title: 'The dues lookup (Python; WaterISAC table)', lang: 'py',
        body: (s) => `# (max people, water only, water + wastewater)\ndues = [(3300, 130, 130), (20000, 335, 670),\n        (49999, 670, 1340)]\npop, both = ${s.pop}, ${s.both ? 'True' : 'False'}\nrow = next(d for d in dues if pop <= d[0])\nprint(row[2] if both else row[1])   # ${s.feeN}`,
        hl: [3],
      },
    });

    q({
      q: 'Which California operator must meet mandatory, audited cybersecurity standards today?',
      choices: ['A county water district serving 40,000 people', 'A transmission operator in the CAISO area', 'A phone company\'s cell sites in a high fire-threat district'],
      a: 1,
      why: 'Bulk power system owners and operators must follow NERC CIP standards, which WECC audits and enforces in the West[^wecc]. Water systems face risk assessments and emergency plans[^crs_water]; the CPUC\'s cell-site rule is about backup power, not cybersecurity controls[^cpuc_res].',
      hints: ['Federal law asks it for a risk and resilience assessment and an emergency plan, not specific cyber controls.', '', 'The CPUC rule requires 72 hours of backup power, a resilience measure.'],
    });

    // ------------------------------------------------------------------ 4
    ch('What hit California in 2026');

    const EV = [
      { t: 'Mar 19', s: 'LA Metro restricts its administrative computers', sub: 'transit', d: 'Metro found "unauthorized activity" and limited access to administrative computers; station monitors lost arrival times and some TAP reloads did not go through, but Metro said bus and rail lines were not affected. An Israeli firm later linked the breach to Iranian state-backed hackers[^abc7_metro][^reuters_metro].', rec: { victim: 'LA Metro', confirmed: 'administrative computers restricted; arrival screens out; some TAP reloads did not go through', operations: 'buses and trains ran' } },
      { t: 'May 7', s: 'Canvas offline during finals preparations', sub: 'colleges', d: 'A breach at Instructure took Canvas offline at UC, Cal State, USC, Stanford and the community colleges; students lost access to coursework, and some campuses kept it blocked after it returned[^canvas].', rec: { victim: 'Instructure (Canvas), used by UC, CSU, community colleges', confirmed: 'platform offline during finals preparations', operations: 'coursework unavailable' } },
      { t: 'Jun 25', s: 'Cal Water: claim versus findings', sub: 'water', d: 'Handala claimed it could have disrupted Cal Water\'s supply; Mandiant found access to a few accounts on two third-party platforms and one customer account, and found no evidence of activity in Cal Water\'s IT or OT. See [[@nation-states]] for how to read such claims[^swcalwater].', rec: { victim: 'California Water Service', claimed: 'could have disrupted the water supply', confirmed: 'accounts on two third-party platforms; one customer account', operations: 'no evidence of activity in IT or OT' } },
      { t: 'Aug', s: 'Port of LA: 120 million attempts in a month', sub: 'ports', d: 'The Port of Los Angeles said it stopped 120 million attempted attacks on its networks in August, through network exploitation, credential harvesting and malware, according to Bloomberg as reported by The Hill[^hill_ports].', rec: { victim: 'Port of Los Angeles', confirmed: '120 million attempts stopped in August (port statement)', operations: 'no disruption reported' } },
      { t: 'Oct 21', s: 'Oakland\'s 911 cables cut', sub: 'communications', d: 'Cut copper and fiber cables took Oakland\'s 911 and non-emergency lines down for 36 hours and dispatch computers for about 24; physical damage, not a cyberattack[^nbc_oak].', rec: { victim: 'City of Oakland 911', confirmed: 'cables cut; 911 lines out 36 h', operations: 'calls forwarded to the county sheriff after 69 min' } },
      { t: 'Nov 9', s: 'Ridgecrest Regional Hospital takes systems offline', sub: 'hospitals', d: 'The hospital confirmed a "cyber incident," took systems offline to investigate and called it "a manageable event"; the next day phones were back up and clinics were open for appointments[^rrh][^rrh2].', rec: { victim: 'Ridgecrest Regional Hospital', confirmed: 'cyber incident; systems taken offline; phones down', operations: 'clinics open for appointments the next day' } },
      { t: 'Dec 6', s: 'LADWP pulls its billing portal', sub: 'power and water', d: 'LADWP saw "attempted malicious activity" on its customer self-service portal and removed the affected servers; the My Account portal stayed offline, and LADWP said it found no evidence of access to customer information[^ladwp].', rec: { victim: 'Los Angeles Department of Water and Power', confirmed: 'customer portal servers removed from service', operations: 'power and water service not reported affected' } },
      { t: 'Dec', s: 'Oxnard Union High School District shuts parts of its network', sub: 'schools', d: 'The district said the unauthorized activity appears to be connected to its student information system. It shut down portions of its network, restored functionality and offered credit monitoring while it investigates[^oxnard].', rec: { victim: 'Oxnard Union High School District', confirmed: 'activity appears connected to the student information system', operations: 'functionality restored' } },
    ];
    st({
      text: 'California\'s 2026 incidents touched nearly every sector in this lesson: transit, colleges, water, ports, 911, hospitals, a city utility and schools. Click an event for what the victim confirmed.',
      title: 'California infrastructure incidents, 2026 (click one)',
      state: { e: 0 },
      draw: (f, s) => Timeline(EV.map((e, i) => ({ t: e.t, s: e.s, sub: i === s.e ? e.sub : undefined, set: ['e', i] })), { on: s.e, width: 440 }),
      cap: (s) => EV[s.e].d,
      art: { title: 'The selected event as an incident record', lang: 'text', body: (s) => Object.entries({ date: EV[s.e].t + ', 2026', sector: EV[s.e].sub, ...EV[s.e].rec }).map(([k, v]) => (k + ':').padEnd(12) + v).join('\n') },
    });

    const LAY = ['Customer-facing', 'Office IT', 'Vendor platform', 'Lines, phones', 'Control systems'];
    const HIT = [
      ['LA Metro', [1, 1, 0, 0, 0]],
      ['Canvas', [0, 0, 1, 0, 0]],
      ['Cal Water', [1, 0, 1, 0, 0]],
      ['Oakland 911', [0, 0, 0, 1, 0]],
      ['Ridgecrest', [0, 1, 0, 1, 0]],
      ['LADWP', [1, 0, 0, 0, 0]],
      ['Oxnard Union', [0, 1, 0, 0, 0]],
    ];
    st({
      text: 'In the 2026 California incidents that victims described publicly, the confirmed damage stayed in customer portals, office computers, vendor platforms and phone lines; none reported tampering with a control system.',
      title: 'Where the confirmed damage was (from victims\' statements)',
      draw: () => Grid(HIT.map((h) => h[0]), ['Customer', 'Office IT', 'Vendor', 'Lines', 'Control'], HIT.map((h) => h[1].map((v, j) => (v ? { cls: j === 4 ? 'acc' : 'blu', s: '●' } : { cls: '', s: '' }))), { cs: 30, cwd: 64 }),
      cap: 'Control-system attacks did happen in 2026: Iranian-affiliated actors disrupted internet-exposed controllers at US organizations in several sectors, with water, energy and local government devices among the targets[^aa26]; [[@ot-attacks]] shows how. In these California cases, people lost business services such as screens, portals, phones and coursework, often because the victim shut systems down as a precaution[^abc7_metro][^rrh][^ladwp].',
      art: {
        title: 'The same table, counted (Python)', lang: 'py',
        body: `layers = ["customer", "office", "vendor",\n          "lines", "control"]\nhits = {\n${HIT.map((h) => `    "${h[0]}": [${h[1].join(', ')}],`).join('\n')}\n}\ntotals = [sum(v[i] for v in hits.values())\n          for i in range(5)]\nprint(totals)   # [3, 3, 2, 2, 0]`,
      },
      note: 'Sources: Metro[^abc7_metro], Canvas[^canvas], Cal Water[^swcalwater], Oakland[^nbc_oak], Ridgecrest[^rrh], LADWP[^ladwp], Oxnard[^oxnard]. Absence of a report is not proof that nothing happened.',
    });

    const THR = [
      { sec: 'Water', thr: 'Iran-linked actors reprogram internet-exposed PLCs', src: 'aa26', qt: 'AA26-097A (July 2026)', quote: '"As a result of this activity, organizations from multiple U.S. critical infrastructure sectors experienced disruptions through malicious interactions with PLC project files and the manipulation of data displayed on human machine interface (HMI) and supervisory control and data acquisition (SCADA) displays."', more: 'The FBI, CISA, NSA, EPA, DOE and others warned that Iranian-affiliated actors exploited PLCs exposed to the internet across US critical infrastructure; see [[@ot-attacks]][^aa26].' },
      { sec: 'Power, phones, transport', thr: 'Volt Typhoon hides in IT networks for a crisis', src: 'aa24', qt: 'AA24-038A summary', quote: '"The Cybersecurity and Infrastructure Security Agency (CISA), National Security Agency (NSA), and Federal Bureau of Investigation (FBI) assess that People\'s Republic of China (PRC) state-sponsored cyber actors are seeking to pre-position themselves on IT networks for disruptive or destructive cyberattacks against U.S. critical infrastructure in the event of a major crisis or conflict with the United States."', more: 'US agencies assess with high confidence that Volt Typhoon is pre-positioning on IT networks to move to OT and disrupt functions; the victims they confirmed were mainly communications, energy, transportation and water organizations[^aa24].' },
      { sec: 'Ships and ports', thr: 'Coast Guard and FBI board two tankers after attacks', src: 'cbs_ships', qt: 'Rear Adm. Amy Grable, to CBS News', quote: '"When these vessels are highly connected, they\'re susceptible to cyber threats."', more: 'In August 2026 Coast Guard personnel and FBI agents boarded two Texas-bound energy tankers after cyberattacks and found "malicious cyber activity"; the commander of Coast Guard Cyber Command warned an attack could lead to "a vessel blocking a waterway"[^cbs_ships].' },
      { sec: 'Elections', thr: 'Federal election security support shrinks', src: 'ab2281', qt: 'AB 2281 (2026)', quote: 'The Office of Elections Cybersecurity must "Assess whether additional state resources are needed to replace election cybersecurity resources previously provided by the federal government."', more: 'AB 2281 (September 2026) requires the Secretary of State\'s Office of Elections Cybersecurity to assess whether additional state resources are needed to replace election cybersecurity resources the federal government used to provide[^ab2281].' },
    ];
    st({
      text: 'Nationally, the 2026 warnings to lifeline operators centered on two state-backed threats: Iran-linked attacks on exposed controllers and China\'s Volt Typhoon inside utility and telecom networks. Click a sector.',
      title: 'A 2026 threat for each sector (click a row)',
      state: { r: 1 },
      draw: (f, s) => Table([['Sector', '2026 threat']].concat(THR.map((r, i) => [{ s: r.sec, b: true, set: ['r', i] }, { s: r.thr, set: ['r', i] }])), { colW: [150, 290], hi: { [s.r + 1]: 'blu' }, size: 12 }),
      cap: (s) => THR[s.r].more,
      art: { title: 'The source\'s words (quoted)', lang: 'text', body: (s) => THR[s.r].qt + ': ' + THR[s.r].quote },
    });

    st({
      text: 'Volt Typhoon reaches its targets through chains of hijacked routers, internet-of-things devices and enterprise equipment that it can rebuild in under two minutes, so there is no fixed network to block; researchers notified hundreds of victims, including water, energy and emergency services organizations[^silent].',
      title: 'How a "Silent Train" chain reaches a utility (simplified)',
      frames: [
        { cap: 'Each chain starts at the operator and is assembled and taken apart every day[^silent].' },
        { cap: 'Traffic hops through compromised small office and home routers and internet-of-things devices[^silent].' },
        { cap: 'An exploited edge device at the victim, such as a firewall or VPN, lets the traffic in[^silent].' },
        { cap: 'Inside, Volt Typhoon uses valid accounts and the systems\' own tools (living off the land) to stay hidden; US agencies saw footholds kept for at least five years[^aa24].' },
      ],
      draw: (f) => Stages(['Operator', 'Hijacked routers, IoT devices', 'Victim\'s edge device', 'Utility IT network'], { on: f, done: f, bw: 96, perRow: 4 }),
      art: { title: 'Black Lotus Labs, quoted by CyberScoop', lang: 'text', body: '"Volt Typhoon demonstrated a repeatable capability to rebuild a new chain with different infrastructure in less than two minutes, making the number of nodes at any one moment effectively close to zero."\n\n"We observed infrastructure assembled in under two minutes, sessions averaging roughly four hours, extensive cleanup, compartmentalization and continued development of new access vectors."', hl: [] },
      note: 'Blocking addresses cannot keep up with a chain that changes every day; patching edge devices, phishing-resistant MFA and central logs are AA24-038A\'s first actions[^aa24].',
    });

    q({
      q: 'A group posts that it can shut off the water supply of a California city and shares screenshots of a billing system. Based on 2026 cases, what should an analyst write first?',
      choices: ['That the city\'s water supply is at risk of shutdown', 'What the group claims, what is confirmed so far, and that the claim is unverified', 'Nothing until the utility finishes its investigation'],
      a: 1,
      why: 'In June 2026 Handala made the same kind of claim about Cal Water; Mandiant found access to accounts on two third-party platforms and nothing in Cal Water\'s IT or OT[^swcalwater]. Report the claim as a claim, separate it from confirmed facts, and update as the victim reports.',
      hints: ['Billing screenshots show access to a business system, not to pumps or valves.', '', 'Silence leaves decision-makers with only the attacker\'s version.'],
    });

    // ------------------------------------------------------------------ 5
    ch('What California ordered in 2026');

    const ACT = [
      { t: 'Aug 10', s: 'AI Cyber Defense Program', sub: 'Governor\'s directive', d: 'The Governor directed agencies to set up an AI Cyber Defense Program for vulnerability detection, network hardening and incident response, expand AI-enabled defenses for local governments and critical infrastructure, and name an AI Cybersecurity Officer in every state agency[^gov_ai].', quote: '"Cyberattacks can disrupt the essential services Californians rely on every day, including water, power, transportation, and emergency communications" (Cal OES Director Caroline Thomas Jacobs, in the release)' },
      { t: 'Sep 19', s: 'AB 2281 chaptered', sub: 'elections', d: 'The Office of Elections Cybersecurity must assess whether additional state resources are needed to replace election cybersecurity resources the federal government used to provide[^ab2281].', quote: 'The Office of Elections Cybersecurity must "Assess whether additional state resources are needed to replace election cybersecurity resources previously provided by the federal government."' },
      { t: 'Dec 11', s: 'Executive Order N-16-26', sub: 'encryption and AI', d: 'Section 3a orders Cal OES to update its assessment of risks to critical infrastructure and to coordinate with operators on adopting updated cryptographic standards quickly; section 3b gave CDT 72 hours to direct state entities to retire weak encryption[^eo].', quote: '"The state shall strengthen its security and emergency response capabilities to address emerging AI-driven threats to encrypted systems." (section 3)' },
    ];
    st({
      text: 'Three 2026 state actions on infrastructure security came from the Governor and the Legislature: an AI defense program in August, an election security law in September and an executive order on encryption in December. Click one.',
      title: 'State actions on infrastructure security, 2026 (click one)',
      state: { a: 2 },
      draw: (f, s) => Timeline(ACT.map((e, i) => ({ t: e.t, s: e.s, sub: e.sub, set: ['a', i] })), { on: s.a, width: 440 }),
      cap: (s) => ACT[s.a].d,
      art: { title: 'The source\'s words (quoted)', lang: 'text', body: (s) => ACT[s.a].quote },
    });

    const EO3 = [
      { s: '3. Strengthen security and emergency response against AI-driven threats to encrypted systems', b: true, what: 'Section 3 gives AI-driven threats to encryption to the state\'s security and emergency response agencies[^eo].' },
      { s: '3a. Cal OES updates its assessment of risks to critical infrastructure', what: 'Cal OES must update its infrastructure risk assessment for new vulnerabilities[^eo]. This course\'s reading: operators can expect questions about where they rely on encryption, such as remote access, SCADA links and vendor connections.' },
      { s: '3a. ... and coordinates with operators to adopt updated cryptographic standards on an expedited basis', what: 'Cal OES coordinates with operators; the order does not itself bind them[^eo]. For control systems, upgrading starts with an inventory of devices and links that use old encryption; see [[@pqc-migration]].' },
      { s: '3b. Within 72 hours, CDT directs state entities to retire weak encryption', what: 'Binding on state entities only, through CDT; local governments and private operators are not covered by 3b[^eo].' },
    ];
    st({
      text: 'Executive Order N-16-26 (December 11, 2026) reaches critical infrastructure through section 3a: an updated risk assessment and expedited, coordinated upgrades to encryption standards. Click a clause for what it means for an operator.',
      title: 'EO N-16-26, section 3, condensed (click a line)',
      state: { c: 1 },
      draw: (f, s) => Doc('Executive Order N-16-26, section 3', EO3.map((r, i) => ({ s: r.s, b: !!r.b, cls: i === s.c ? 'acc' : '', set: ['c', i] })), { width: 440, icon: 'doc', tag: 'Dec 11, 2026' }),
      cap: (s) => EO3[s.c].what,
      art: { title: 'Section 3a (quoted)', lang: 'text', body: '"a. Cal OES, working with its California Cybersecurity Integration Center, shall update its assessment of risks to critical infrastructure to address new vulnerabilities and shall coordinate with critical infrastructure operators to adopt updated cryptographic standards for their systems on an expedited basis."' },
    });

    const DIR = [
      { s: 'Establish an AI Cyber Defense Program for vulnerability detection, network hardening and incident response', who: ['state'] },
      { s: 'Expand access to advanced cybersecurity capabilities, including AI-enabled defenses, for local governments and critical infrastructure partners', who: ['local', 'ci'] },
      { s: 'Designate an AI Cybersecurity Officer in every state agency', who: ['state'] },
    ];
    st({
      text: 'The August 10 AI Cyber Defense Program has three parts, and only one names local governments and infrastructure operators: wider access to advanced, AI-enabled defenses. Pick who you work for.',
      title: 'Which directives reach you (August 10, 2026)',
      state: { w: 'local' },
      controls: [{ k: 'w', type: 'choice', label: 'I work for', options: [['state', 'A state agency'], ['local', 'A city or county'], ['ci', 'A utility or port']] }],
      draw: (f, s) => Doc('Governor\'s directives, August 10, 2026', DIR.map((d) => ({ s: (d.who.includes(s.w) ? '● ' : '○ ') + d.s, cls: d.who.includes(s.w) ? 'blu' : 'off' })), { width: 440, icon: 'gov' }),
      cap: 'The same release lists the federal pullback behind it: a proposed cut of about $707 million (about 30%) to CISA for fiscal year 2027, the end of federal MS-ISAC funding in late 2025, and the State and Local Cybersecurity Grant Program nearing the end of its funding[^gov_ai].',
      art: { title: 'Governor\'s release (quoted)', lang: 'text', body: '"Establish an AI Cyber Defense Program within the California Cybersecurity Integration Center to leverage AI for vulnerability detection, network hardening, and incident response to strengthen the state\'s cybersecurity posture and protect critical infrastructure."\n"Expand access to advanced cybersecurity capabilities for local governments and critical infrastructure partners, including AI-enabled defenses."\n"Designate an AI Cybersecurity Officer in every state agency."' },
    });

    q({
      q: 'A city-owned water utility asks what EO N-16-26 requires of it. What is the accurate answer?',
      choices: ['Retire weak encryption within 72 hours, like state entities', 'Nothing directly; Cal OES will assess infrastructure risk and coordinate with operators to adopt updated cryptographic standards quickly', 'Report AI incidents to Cal OES within 15 days'],
      a: 1,
      why: 'Section 3a asks Cal OES to update its risk assessment and coordinate expedited upgrades with critical infrastructure operators; the 72-hour order in 3b applies to state entities through CDT[^eo].',
      hints: ['Section 3b runs through CDT to state entities only.', '', 'Section 3 does not set an incident-reporting deadline.'],
    });

    // ------------------------------------------------------------------ 6
    ch('Checking the numbers', { detail: true });

    const CNT = [
      { t: '7,265', v: 7265, d: 'Nov 2024', by: '2025 Safe Drinking Water Plan', src: 'sdwp' },
      { t: '7,400', v: 7400, d: 'Dec 17, 2024', by: 'Water Board press release', src: 'swb_sdwa' },
      { t: '7,248', v: 7248, d: 'Jun 10, 2026', by: 'Operator certification report', src: 'opcert' },
      { t: '7,241', v: 7241, d: 'Jun 30, 2026', by: 'FY 2026-27 expenditure plan', src: 'fep' },
      { t: 'about 7,500', v: 7500, d: 'web page, 2026', by: 'Drinking Water Program page', src: 'ddw' },
    ];
    st({
      text: 'Five State Water Board documents give five counts of California\'s public water systems, from 7,241 to about 7,500, some rounded and each from a different date; quote a dated count and say when it was taken. Click a source.',
      title: 'One question, five answers: how many public water systems? (click a bar)',
      state: { i: 3 },
      draw: (f, s) => Bars(CNT.map((c, i) => ({ label: c.d, v: c.v - 7000, text: c.t, cls: i === s.i ? 'blu' : 'off', set: ['i', i] })), { width: 200, max: 520 }),
      cap: (s) => `${CNT[s.i].by} (${CNT[s.i].d}): ${CNT[s.i].t}[^${CNT[s.i].src}]. Bars start at 7,000 to show the differences.`,
      art: { title: 'How to cite it', lang: 'text', body: 'Weak: "California has 7,500 water systems."\n\nStrong: "The State Water Board counted 7,241 public water systems on June 30, 2026, 2,807 of them community systems (FY 2026-27 Fund Expenditure Plan)."' },
    });

    st({
      text: 'Port facilities have a fixed cyber timetable under the Coast Guard rule: report cyber incidents since July 16, 2025, train staff by January 12, 2026, and submit a cybersecurity plan for approval by July 16, 2027[^uscg].',
      title: 'Coast Guard cybersecurity rule for port facilities and US-flagged vessels',
      frames: [
        { cap: 'July 16, 2025: the rule takes effect and reportable cyber incidents go to the National Response Center immediately[^uscg].' },
        { cap: 'January 12, 2026: all personnel complete the required cybersecurity training, then yearly[^uscg].' },
        { cap: 'July 16, 2027: name a Cybersecurity Officer, finish the Cybersecurity Assessment and submit the Cybersecurity Plan for approval[^uscg].' },
      ],
      draw: (f) => Timeline([{ t: 'Jul 16, 2025', s: 'Report cyber incidents to the National Response Center' }, { t: 'Jan 12, 2026', s: 'All personnel trained, then yearly' }, { t: 'Jul 16, 2027', s: 'Cybersecurity Officer, assessment and plan due' }], { on: f, upto: f, width: 440 }),
      art: { title: 'US Coast Guard, July 16, 2025 (quoted)', lang: 'text', body: '"This final rule is effective on July 16, 2025 for all U.S.-flagged vessels, Outer Continental Shelf (OCS) facilities, and facilities subject to Maritime Transportation Security Act of 2002 (MTSA)."\n\n"Requirements in the final rule include developing and maintaining a Cybersecurity Plan, designating a Cybersecurity Officer (CySO), and taking various measures to maintain cybersecurity within the MTS."' },
      note: 'For foreign-flagged ships, which the rule does not cover, the Coast Guard says it will intensify port state control checks for signs of poor cybersecurity[^cfr101][^uscg].',
    });

    q({
      q: 'Your county board asks for a one-paragraph briefing: "What happens to our hospital if the regional grid goes down for four days?" What would you say?',
      a: 'The hospital runs on generators with at least 24 hours of fuel on site, the California Electrical Code minimum for acute care hospitals (72 hours in NPC-5 buildings), so a hospital at that minimum depends on fuel deliveries from day two. It also depends on the water system, whose pumps need power: buildings that meet NPC-5 store 72 hours of water, required of every general acute care building by January 1, 2030 (later, but no later than 2035, for some small, rural, district and financially distressed hospitals granted a delay), but CDC warns a hospital without water can lose almost all its capability within two hours. Cell sites in fire-threat districts must hold 72 hours of backup power; elsewhere no duration is required. So the questions for the board are: who delivers fuel to the hospital and the water district on day two, how long the district\'s tanks last, and how 911 calls get rerouted if lines fail.',
      why: 'Sources: hospital fuel[^hcai_fuel], NPC-5 water and fuel[^hcai_npc][^hcai_a5][^pin80], hospital without water[^cdc_water], cell sites[^cpuc_res].',
    });
  },
});
