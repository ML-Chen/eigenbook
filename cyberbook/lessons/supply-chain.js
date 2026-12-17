// Vendors, shared providers and the supply chain: why one vendor reaches many victims, what customers control, how to check vendors, and the 2021-2026 cases.
LESSON({
  id: 'supply-chain',
  track: 'threats',
  title: 'Vendors, shared providers and the supply chain',
  minutes: 35,
  card: 'How one breached vendor reaches hundreds of customers, and the vendor controls you can demand and the customer controls you own.',
  summary: 'Why a vendor compromise spreads, the five main paths (updates, remote-management tools, app tokens, open-source packages, shared IT providers), what a customer controls, and how to check a vendor before and after signing.',
  keyPoints: [
    'A vendor\'s access to its customers is shared, so one break-in at the vendor can reach all of them: Kaseya\'s remote-management tool carried ransomware through fewer than 60 customers to fewer than 1,500 businesses downstream[^kaseya].',
    'The main paths are poisoned updates, remote-management tools, stolen app tokens, poisoned open-source packages and shared IT providers. Customers usually install updates unchecked, so the vendor\'s controls decide most of the spread, though pinning versions and blocking startup-folder scripts limit the damage[^deutz][^litellm].',
    'Customers control the vendor\'s way in: named vendor accounts with [[mfa]], access switched on only when needed, logged sessions[^cisamsp], and app permissions limited to what the vendor needs[^msstorm].',
    'Removing malware does not end a vendor compromise: stolen passwords, tokens and credentials the attacker added keep working until each is reset, revoked or removed[^deutz][^msstorm].',
    'Check vendors before buying with CISA\'s Secure by Demand questions, and write MFA, incident notice, six months of logs and a [[sbom|software bill of materials]] into the contract[^sbd][^cisamsp].',
  ],
  defs: {
    msp: ['managed service provider (MSP)', 'vendor type', 'A company paid to run another organization\'s IT, usually with administrator access to its servers and PCs through remote-management tools. Small cities, districts and special districts often share one.'],
    rmm: ['remote monitoring and management (RMM) tool', 'software', 'Software an IT provider uses to watch, update and run commands on many customers\' computers from one console, such as Kaseya VSA. Whoever controls the console controls every managed computer.'],
    saas: ['software as a service (SaaS)', 'delivery model', 'Software the vendor runs in its own cloud and customers use over the internet, such as a payroll or case-management service. The customer\'s data sits on the vendor\'s systems.'],
    oauth: ['OAuth token', 'credential', 'A key an app holds to act on a customer\'s data after the customer approves it once (for example, "this app may read all mailboxes"). It works without a password or MFA prompt until it expires or is revoked.'],
    sbom: ['software bill of materials (SBOM)', 'document', 'A machine-readable list of the components inside a piece of software, with names, versions, suppliers and hashes, so a customer can find out whether a newly bad component is in it.'],
    fourth: ['fourth party', 'risk term', 'A vendor\'s own vendor. Your data can be stolen from a fourth party you never chose and have no contract with.'],
    jit: ['just-in-time access', 'control', 'Access that is off by default and switched on for a set task and time, such as one ticket for four hours, then switched off again.'],
    multitenant: ['multi-tenant app', 'cloud term', 'One cloud application that many customer organizations (tenants) have approved. Its identity and secrets are shared across all of them, so stealing them reaches every tenant.'],
    pth: ['.pth file', 'Python feature', 'A small file in Python\'s site-packages folder that adds folders to the module search path. Any line in it that starts with import runs every time Python starts.'],
    pin: ['pinning', 'practice', 'Naming the exact version (litellm==1.106.2) or image digest of a dependency instead of a range or a tag, so a new release cannot slip in unnoticed.'],
    digest: ['image digest', 'identifier', 'A hash of a container image\'s contents (sha256:...). Unlike a tag such as latest, which the publisher can point anywhere, a digest always names the same image.'],
    sso: ['single sign-on (SSO)', 'identity', 'Signing in to many applications through one organizational account, so the organization controls MFA, can see sign-ins and can cut access in one place.'],
    pypi: ['PyPI', 'package registry', 'The Python Package Index, the public registry that pip downloads Python packages from. A release there is trusted because of who controls the project\'s publishing account or build pipeline.'],
    cicd: ['build pipeline', 'software delivery', 'The automated system that builds, tests and publishes software releases (often called CI/CD). Whoever controls it can publish a release under the project\'s name.'],
  },
  sources: {
    kaseya: { t: 'Incident Overview & Technical Details', by: 'Kaseya', d: '2021-07', u: 'https://helpdesk.kaseya.com/hc/en-gb/articles/4403584098961-Incident-Overview-Technical-Details' },
    record21: { t: 'Kaseya: More than 1,500 downstream businesses impacted by ransomware attack', by: 'The Record', d: '2021-07-06', u: 'https://therecord.media/kaseya-more-than-1500-downstream-businesses-impacted-by-ransomware-attack' },
    deutz: { t: 'Agentic offensive framework used in software supply chain attack affecting hundreds', by: 'Microsoft Threat Intelligence', d: '2026-12-14', u: 'https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/' },
    msstorm: { t: 'AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise', by: 'Microsoft Threat Intelligence', d: '2026-10-21', u: 'https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/' },
    litellm: { t: 'Contained: Oct 21, 2026 LiteLLM release v1.107.0 Compromised', by: 'LiteLLM', d: '2026-10-21', u: 'https://docs.litellm.ai/blog/security-incident-oct-21-2026' },
    litellmchain: { t: 'The attack chain behind the v1.107.0 LiteLLM release', by: 'LiteLLM', d: '2026-10-23', u: 'https://docs.litellm.ai/blog/security-incident-oct-21-2026-attack-chain' },
    pysite: { t: 'site: Site-specific configuration hook (Python 3.15 documentation)', by: 'Python Software Foundation', d: '2026-12', u: 'https://docs.python.org/3/library/site.html' },
    drift: { t: 'Widespread Data Theft Targets Salesforce Instances via Salesloft Drift', by: 'Google Threat Intelligence Group', d: '2025-08-26', u: 'https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift' },
    cyberscoop: { t: 'Hundreds of Salesforce customers impacted by attack spree linked to third-party AI agent', by: 'CyberScoop', d: '2025-08-26', u: 'https://cyberscoop.com/salesforce-salesloft-drift-attack-spree-google/' },
    cisamsp: { t: 'Protecting Against Cyber Threats to Managed Service Providers and their Customers (AA22-131A)', by: 'CISA, NSA, FBI and Five Eyes partners', d: '2022-05-11', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a' },
    sbd: { t: 'Secure by Demand Guide: How Software Customers Can Drive a Secure Technology Ecosystem', by: 'CISA and FBI', d: '2024-08-06', u: 'https://www.cisa.gov/resources-tools/resources/secure-demand-guide' },
    sbom: { t: '2026 Minimum Elements for a Software Bill of Materials', by: 'CISA and partners', d: '2026-07-29', u: 'https://www.cisa.gov/sites/default/files/2026-07/2026_cisa_sbom_minimum_elements_508c.pdf' },
    ventura: { t: 'Ventura Superior Court Provides Update on Temporary Unavailability of Certain Online Services', by: 'Superior Court of California, County of Ventura', d: '2026-11-23', u: 'https://ventura.courts.ca.gov/system/files/general/11-23-26_unavailablity-certain-online-services.pdf' },
    sacbee: { t: 'Cybersecurity threat shuts down online court case access across 20 California counties', by: 'Sacramento Bee', d: '2026-11-18', u: 'https://www.sacbee.com/latest-news/article318144469.html' },
    rccd: { t: 'MyPortal (Self-service) Outage and Colleague Service Interruption', by: 'Riverside Community College District', d: '2026-12-09', u: 'https://servicedesk.rccd.edu/TDClient/247/Portal/KB/Article/30626/' },
    reuters: { t: 'MOVEit hack claims Calpers and Genworth as millions more victims impacted', by: 'Reuters', d: '2023-06-23', u: 'https://www.reuters.com/technology/genworth-says-third-party-vendor-pbi-research-was-victim-moveit-hack-2023-06-22/' },
    ap: { t: '2.5M Genworth policyholders and 769K retired California workers and beneficiaries affected by hack', by: 'Associated Press', d: '2023-06-22', u: 'https://apnews.com/article/california-data-stolen-retired-workers-9de14c859c49c1aea0cd6a776572d5a4' },
    cisaclop: { t: '#StopRansomware: CL0P Ransomware Gang Exploits CVE-2023-34362 MOVEit Vulnerability (AA23-158A)', by: 'CISA and FBI', d: '2023-06-07', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a' },
    npm: { t: 'FBI investigating cyberattack on Omaha, Douglas County IT systems', by: 'Nebraska Public Media', d: '2026-12-15', u: 'https://nebraskapublicmedia.org/en/news/news-articles/fbi-investigating-cyberattack-on-omaha-douglas-county-it-systems/' },
  },
  build(ch, st, q) {
    const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

    // =====================================================================
    ch('Why one vendor reaches many victims');
    const PATH = {
      rmm: { sub: 'remote-management console', arrow: 'remote sessions', cap: 'Model: the attacker signs in to the vendor\'s remote-management console with a stolen password. MFA on the console stops it, separate access per customer limits it to one, and customers that allow vendor sessions only on request are not hit.' },
      update: { sub: 'update server', arrow: 'signed update', cap: 'Model: the attacker poisons the vendor\'s update server. Customers install the update because their vendor sent it, so in this model their own access controls do not stop it; a staged rollout (5% of customers first) limits the spread. Pinning versions and blocking startup-folder scripts, shown later, can still limit the damage.' },
      token: { sub: 'app with customer tokens', arrow: 'calls with app tokens', cap: 'Model: the attacker steals the tokens the vendor\'s app holds for its customers. Tokens skip the sign-in, so MFA does not help; keeping each customer\'s tokens separate limits the theft, and customers that gave the app narrow permissions keep their sensitive data out of reach.' },
    };
    const blast = (s) => {
      const reach = s.path === 'rmm' ? (s.vmfa ? 0 : s.vsplit ? 1 : s.n) : s.path === 'update' ? (s.vring ? Math.ceil(s.n * 0.05) : s.n) : (s.vsplit ? Math.ceil(s.n / 10) : s.n);
      const cells = [];
      let hit = 0, saved = 0;
      for (let i = 0; i < s.n; i++) {
        const guarded = (i * 37) % 100 < s.cpct;
        if (i >= reach) cells.push('');
        else if (s.path !== 'update' && guarded) { saved++; cells.push('blu'); } else { hit++; cells.push('acc'); }
      }
      return { reach, hit, saved, cells };
    };
    st({
      text: 'One break-in at a vendor can reach every customer that trusts it. In this example model, {hit} of {n} are hit; change the attack path and the controls to see which ones limit the spread.',
      title: 'Blast radius of one vendor compromise (example model)',
      state: { path: 'rmm', n: 60, vmfa: false, vsplit: false, vring: false, cpct: 0 },
      controls: [
        { k: 'path', type: 'choice', label: 'Attack path', options: [['rmm', 'Stolen remote-tool login'], ['update', 'Poisoned update'], ['token', 'Stolen app tokens']] },
        { k: 'n', type: 'range', min: 10, max: 100, step: 10, label: 'Vendor\'s customers', fmt: (v) => v + ' customers' },
        { k: 'vmfa', type: 'toggle', label: 'Vendor: phishing-resistant MFA' },
        { k: 'vsplit', type: 'toggle', label: 'Vendor: separate access per customer' },
        { k: 'vring', type: 'toggle', label: 'Vendor: staged rollout' },
        { k: 'cpct', type: 'range', min: 0, max: 100, step: 10, label: 'Customers that limit vendor access', fmt: (v) => v + '%' },
      ],
      calc: (s) => blast(s),
      cap: (s) => PATH[s.path].cap,
      draw: (f, s) => {
        const rows = [];
        for (let r = 0; r < s.n; r += 10) rows.push(s.cells.slice(r, r + 10));
        return V([
          Node('server', 'Vendor', { sub: PATH[s.path].sub, cls: s.reach ? 'acc' : 'blu', lw: 220 }),
          Arrow({ dir: 'down', label: PATH[s.path].arrow, cls: s.reach ? 'acc' : '' }),
          Grid(rows.map(() => ''), [], rows, { cs: 24 }),
          H([Pill(`${s.hit} hit`, { cls: 'acc' }), Pill(`${s.saved} stopped by own controls`, { cls: 'blu' }), Pill(`${s.n - s.reach} not reached`, { cls: 'off' })], { gap: 6 }),
        ], { gap: 6 });
      },
    });

    const PN = ['upd', 'rmm', 'tok', 'oss', 'msp'];
    const PATHS = (f) => ({
      nodes: {
        atk: { at: [2, 0], icon: 'attacker', label: 'Attacker', cls: 'acc' },
        upd: { at: [0, 1], icon: 'package', label: 'Update', cls: f === 0 ? 'acc' : '' },
        rmm: { at: [1, 1], icon: 'terminal', label: 'Remote tool', cls: f === 1 ? 'acc' : '' },
        tok: { at: [2, 1], icon: 'key', label: 'App token', cls: f === 2 ? 'acc' : '' },
        oss: { at: [3, 1], icon: 'code', label: 'Package', cls: f === 3 ? 'acc' : '' },
        msp: { at: [4, 1], icon: 'building', label: 'IT provider', cls: f === 4 ? 'acc' : '' },
        cus: { at: [2, 2], icon: 'users', label: 'Many customers', cls: 'blu' },
      },
      links: PN.flatMap((p, i) => [{ a: 'atk', b: p, cls: f === i ? 'acc' : '', pkt: f === i ? 0.6 : null }, { a: p, b: 'cus', cls: f === i ? 'acc' : '', pkt: f === i ? 0.5 : null }]),
    });
    st({
      text: 'Attackers reach a vendor\'s customers along five main paths: a software update, a remote-management tool, an app\'s tokens, an open-source package, or a shared IT provider.',
      title: 'Five paths from one vendor to many customers',
      frames: [
        { cap: 'An update: in December 2026 the updater for DEUTZ\'s engine-diagnostic software installed credential-stealing scripts on more than 1,000 devices at hundreds of organizations[^deutz].', hl: [0] },
        { cap: 'A remote-management tool ([[rmm]]): in July 2021 attackers used Kaseya VSA to push ransomware through fewer than 60 Kaseya customers to fewer than 1,500 businesses[^kaseya].', hl: [1] },
        { cap: 'An app\'s tokens ([[oauth]]): in August 2025 attackers used stolen tokens of the Salesloft Drift app to take data from Salesforce customers; Google counted more than 700 potentially affected organizations[^cyberscoop].', hl: [2] },
        { cap: 'An open-source package: on October 21, 2026, a poisoned release of the LiteLLM Python package was on [[pypi]] for less than two hours[^litellm].', hl: [3] },
        { cap: 'A shared IT provider: in December 2026 an attack on DOTComm, the IT provider for 70 Omaha and Douglas County agencies, took down phones across city and county offices[^npm].', hl: [4] },
      ],
      draw: (f) => Net(PATHS(f), { cw: 96, rh: 104 }),
      art: { title: 'What the attacker controls on each path', lang: 'text', body: 'Update: code that every customer installs and runs, sent by the vendor.\nRemote tool: a console that can run commands on every managed computer.\nApp token: an approved key to customer data, which skips the sign-in and MFA.\nPackage: code that runs inside customers\' own programs, often as soon as it is installed.\nIT provider: the admin accounts and network shared by every agency it serves.' },
    });

    const KAS = (f) => ({
      nodes: {
        atk: { at: [1, 0], icon: 'attacker', label: 'REvil affiliate', cls: 'acc' },
        m1: { at: [0, 1], icon: 'server', label: 'MSP', sub: 'own VSA server', cls: f >= 1 ? 'acc' : '' },
        m2: { at: [1, 1], icon: 'server', label: 'MSP', sub: 'own VSA server', cls: f >= 1 ? 'acc' : '' },
        m3: { at: [2, 1], icon: 'server', label: 'MSP', sub: 'own VSA server', cls: f >= 1 ? 'acc' : '' },
        b1: { at: [0, 2], icon: 'building', label: 'Supermarkets', sub: 'Sweden', cls: f >= 2 ? 'acc' : '' },
        b2: { at: [1, 2], icon: 'school', label: 'Kindergartens', sub: 'New Zealand', cls: f >= 2 ? 'acc' : '' },
        b3: { at: [2, 2], icon: 'gov', label: 'Public offices', sub: 'Romania', cls: f >= 2 ? 'acc' : '' },
      },
      links: [
        { a: 'atk', b: 'm1', cls: f >= 0 ? 'acc' : '', pkt: f === 0 ? 0.6 : null },
        { a: 'atk', b: 'm2', cls: 'acc', pkt: f === 0 ? 0.6 : null },
        { a: 'atk', b: 'm3', cls: 'acc', pkt: f === 0 ? 0.6 : null },
        { a: 'm1', b: 'b1', cls: f >= 2 ? 'acc' : '', pkt: f === 2 ? 0.6 : null },
        { a: 'm2', b: 'b2', label: 'VSA pushes ransomware', cls: f >= 2 ? 'acc' : '', pkt: f === 2 ? 0.6 : null },
        { a: 'm3', b: 'b3', cls: f >= 2 ? 'acc' : '', pkt: f === 2 ? 0.6 : null },
      ],
    });
    st({
      text: 'An attack on a tool sold to [[msp|managed service providers]] spreads in two steps: through the providers, then through their customers. In July 2021 one attack on Kaseya VSA servers reached fewer than 1,500 businesses through fewer than 60 Kaseya customers[^kaseya].',
      title: 'Kaseya VSA, July 2, 2021: one tool, three tiers',
      frames: [
        { cap: 'On Friday, July 2, 2021, an affiliate of the REvil ransomware group exploited [[zeroday|zero-day]] flaws in Kaseya VSA servers that customers ran themselves[^kaseya][^record21].', hl: [] },
        { cap: 'Fewer than 60 Kaseya customers were hit directly. Many were managed service providers that run IT for other businesses[^kaseya].', hl: [] },
        { cap: 'The attackers used VSA\'s standard features to deploy ransomware to the computers those providers managed, hitting supermarket chains in Sweden, kindergartens in New Zealand and public offices in Romania[^kaseya][^record21].', hl: [0] },
        { cap: 'REvil asked $70 million for one key to unlock every victim[^record21].', hl: [] },
      ],
      draw: (f) => Net(KAS(f), { cw: 150, rh: 120 }),
      art: { title: 'Kaseya, Incident Overview & Technical Details (2021)', lang: 'text', body: 'The attackers were able to exploit zero-day vulnerabilities in the VSA product to bypass authentication and run arbitrary command execution. This allowed the attackers to leverage the standard VSA product functionality to deploy ransomware to endpoints.' },
    });

    const OMA = (f) => ({
      nodes: {
        mayor: { at: [0, 0], icon: 'gov', label: 'Mayor\'s Office', cls: f >= 1 ? 'acc' : '' },
        board: { at: [1, 0], icon: 'users', label: 'Council and County Board', cls: f >= 2 ? 'acc' : '' },
        health: { at: [2, 0], icon: 'hospital', label: 'County Health Department', cls: f >= 2 ? 'acc' : '' },
        dot: { at: [1, 1], icon: 'server', label: 'DOTComm', sub: 'IT for 70 agencies', cls: 'acc' },
        police: { at: [0, 2], icon: 'badge', label: 'Omaha Police', cls: f >= 3 ? 'acc' : '' },
        e911: { at: [1, 2], icon: 'phone', label: '911', cls: f >= 3 ? 'blu' : '' },
        phones: { at: [2, 2], icon: 'phone', label: 'Office phones', cls: f >= 1 ? 'acc' : '' },
      },
      links: ['mayor', 'board', 'health', 'police', 'e911', 'phones'].map((k) => ({ a: 'dot', b: k, cls: k === 'e911' ? (f >= 3 ? 'blu' : '') : f >= 1 ? 'acc' : '', dash: k === 'e911', plain: true })),
    });
    st({
      text: 'An IT provider shared by many agencies is one point of failure for all of them: a December 2026 cyberattack on DOTComm, which runs IT for 70 Omaha and Douglas County agencies, disrupted offices across both governments[^npm].',
      title: 'Omaha and Douglas County, December 2026',
      frames: [
        { cap: 'Sunday morning, December 13: an attack on DOTComm, the IT provider for both the city and the county, is discovered[^npm].', hl: [] },
        { cap: 'Phones at city and county offices go down. Websites stay up but are not updated[^npm].', hl: [] },
        { cap: 'The county Health Department closes Monday and Tuesday. Council and board meetings go ahead without livestreams[^npm].', hl: [] },
        { cap: 'Police write reports by hand, while 911 stays "fully operational"[^npm].', hl: [] },
        { cap: 'Some agencies are hit harder than others because each runs different systems, so DOTComm plans to bring services back in stages. Its chief information officer warns it could take "days or even weeks"[^npm].', hl: [0] },
      ],
      draw: (f) => Net(OMA(f), { cw: 140, rh: 104 }),
      art: { title: 'Derek Kruse, DOTComm chief information officer, to Nebraska Public Media', lang: 'text', body: '"DOTComm serves 70 different agencies, and each one of them has a little bit different way of operating. They may have applications that are in the cloud. They may have applications that are in our data center. They may be using an application from the state or somewhere else."' },
    });

    const CA = [
      { t: '2023', s: 'CalPERS: data on about 769,000 members stolen from a vendor', cap: 'PBI Research Services, a vendor CalPERS used to check whether members had died, ran a MOVEit Transfer server; attackers took data on about 769,000 retirees and beneficiaries from it[^ap][^reuters].' },
      { t: 'Nov 13, 2026', s: 'Journal Technologies takes court portals offline; about 20 superior courts lose online case access', cap: 'Journal Technologies took public-facing services offline "as a precautionary measure in response to a heightened cybersecurity risk"; Ventura\'s court said its internal case management systems were not affected[^ventura]. The company said it had found no evidence to date that criminal justice information was exposed[^sacbee].' },
      { t: 'Dec 9, 2026', s: 'Riverside Community College District: attacker exploits a flaw in widely used student-portal software', cap: 'The district says the same vulnerability "has also affected numerous institutions across higher education and the CCC system"; it took systems offline, patched them and restored the portal the same day, and found no evidence that data was taken[^rccd].' },
    ];
    st({
      text: 'California agencies have lost data or services through vendors in three different ways: data stolen from a vendor\'s server, a vendor\'s precautionary shutdown, and a flaw in software many colleges share. Click each event.',
      title: 'California public agencies and their vendors',
      state: { ev: 1 },
      cap: (s) => CA[s.ev].cap,
      draw: (f, s) => Timeline(CA.map((e, i) => ({ t: e.t, s: e.s, set: ['ev', i] })), { on: s.ev, width: 460 }),
      note: 'Superior courts affected by the Journal Technologies shutdown included Alameda, Fresno, Placer, Riverside, Solano and Ventura[^sacbee]. Riverside Community College District\'s notice is dated December 9, 2026[^rccd].',
    });

    const LN4 = [['CalPERS', null, 'gov'], ['PBI (vendor)', null, 'building'], ['MOVEit server', null, 'server'], ['Clop', null, 'attacker']];
    const MS4 = [
      { a: 0, b: 1, label: 'member data' },
      { a: 1, b: 2, label: 'stores files' },
      { a: 3, b: 2, label: 'zero-day' },
      { a: 2, b: 3, label: 'stolen data', ret: true },
      { a: 1, b: 0, label: 'notice, June 6', ret: true },
    ];
    st({
      text: 'Data can be stolen from a [[fourth]] you never chose: CalPERS member data was taken from a file-transfer server run by one of its vendors, PBI Research Services[^reuters].',
      title: 'CalPERS, 2023: a vendor\'s vendor',
      frames: [
        { cap: 'CalPERS sends member data to PBI Research Services, which checks whether members have died[^ap].', hl: [] },
        { cap: 'PBI keeps files on MOVEit Transfer, a product of another company: a vendor of the vendor.', hl: [] },
        { cap: 'From May 27, 2023, the Clop ransomware group exploited an unknown flaw in MOVEit Transfer servers and stole data from their databases[^cisaclop].', hl: [0] },
        { cap: 'The data of about 769,000 CalPERS retirees and beneficiaries was taken[^ap].', hl: [0] },
        { cap: 'PBI told CalPERS on June 6[^reuters]. The flaw was in software that PBI ran, not CalPERS.', hl: [] },
      ],
      draw: (f) => Seq(LN4, MS4, f, { gx: 120 }),
      art: { title: 'CISA and FBI advisory AA23-158A (2023)', lang: 'text', body: 'According to open source information, beginning on May 27, 2023, CL0P Ransomware Gang, also known as TA505, began exploiting a previously unknown SQL injection vulnerability (CVE-2023-34362) in Progress Software\'s managed file transfer (MFT) solution known as MOVEit Transfer.' },
    });

    q({
      q: 'A county\'s payroll vendor stores files with a cloud file-transfer service, and that service is breached. Which statement is true?',
      choices: ['The county is unaffected, because it has no contract with the file-transfer service', 'County data can be stolen even though the county never chose that service', 'Only the payroll vendor\'s own data is at risk'],
      a: 1,
      why: 'Data goes wherever the vendor sends it. CalPERS data was stolen from a MOVEit server run by its vendor PBI[^reuters].',
      hints: ['CalPERS had no say in which file-transfer product PBI used.', '', 'The vendor stores the county\'s files, so the county\'s data is what gets taken.'],
    });

    // =====================================================================
    ch('What a customer controls');
    const ACCT = {
      always: ['Always-on admin account, shared by the vendor\'s staff', [['Yes, at any hour', 'acc'], ['Every server (domain admin)', 'acc'], ['Unknown: the account is shared', 'acc']]],
      named: ['Named accounts with MFA, always on', [['Only with that technician\'s MFA', 'blu'], ['Every server', 'acc'], ['A named technician', 'blu']]],
      jit: ['Named accounts with MFA, switched on per ticket, limited to the ticket\'s systems', [['No: no open ticket, so the account is off', 'blu'], ['Only systems in an open ticket', 'blu'], ['A named technician and a ticket', 'blu']]],
    };
    st({
      text: 'Vendor accounts should belong to named people, require [[mfa]], reach only the systems the vendor supports and be switched on only when needed ([[jit]]); [[cisa]] recommends each of these for managed service providers and their customers[^cisamsp].',
      title: 'What a stolen vendor password can do at 2 a.m.',
      state: { acct: 'always' },
      controls: [{ k: 'acct', type: 'choice', label: 'Vendor account design', options: [['always', 'Shared, always on'], ['named', 'Named, with MFA'], ['jit', 'Named, MFA, per ticket']] }],
      calc: (s) => ({ design: ACCT[s.acct][0] }),
      cap: 'Design: **{design}**.',
      draw: (f, s) => {
        const r = ACCT[s.acct][1], cell = ([t, c]) => ({ s: t, cls: c });
        return Table([['Question', 'Answer'], ['Can the attacker sign in?', cell(r[0])], ['What can it reach?', cell(r[1])], ['Who does the log say it was?', cell(r[2])]], { colW: [190, 270] });
      },
    });

    const ORGS = [['county', 'Alder County', 'gov'], ['water', 'Water district', 'drop'], ['school', 'School district', 'school']];
    st({
      text: 'A provider that uses the same admin password at every customer turns one leak into a breach at all of them; CISA tells providers not to reuse admin credentials across customers[^cisamsp].',
      title: 'One managed service provider, three Alder agencies (example)',
      state: { reuse: true, leak: 'county' },
      controls: [
        { k: 'reuse', type: 'toggle', label: 'Same admin password at every customer' },
        { k: 'leak', type: 'choice', label: 'The password leaks at', options: ORGS.map(([k, n]) => [k, n]) },
      ],
      calc: (s) => ({ opened: s.reuse ? 3 : 1 }),
      cap: '{opened} of 3 agencies are open to the attacker.',
      draw: (f, s) => {
        const open = (k) => s.reuse || k === s.leak;
        return Net({
          nodes: {
            msp: { at: [1, 0], icon: 'building', label: 'Shared MSP', sub: 'admin at all three', cls: 'acc' },
            ...Object.fromEntries(ORGS.map(([k, n, ic], i) => [k, { at: [i, 1], icon: ic, label: n, sub: s.reuse ? 'password P@ss-2019' : `password ${['K7#q', 'm2!X', 'Zr9$'][i]}...`, cls: open(k) ? 'acc' : 'blu' }])),
          },
          links: ORGS.map(([k]) => ({ a: 'msp', b: k, cls: open(k) ? 'acc' : '', pkt: open(k) ? 0.6 : null })),
        }, { cw: 150, rh: 116 });
      },
    });

    const RLOG = [
      ['12-08 09:14', 'r.ortiz', 'alder-county', 'FIN-APP02', 'INC-4471', 'remote-shell'],
      ['12-08 11:02', 'r.ortiz', 'alder-water', 'SCADA-HIST', 'CHG-1180', 'file-transfer'],
      ['12-09 15:40', 'k.nguyen', 'alder-usd', 'SIS-DB01', 'INC-4502', 'remote-desktop'],
      ['12-12 02:13', 'k.nguyen', 'alder-county', 'DC01', '-', 'remote-shell'],
      ['12-12 02:16', 'k.nguyen', 'alder-county', 'DC01', '-', 'file-transfer rclone.exe'],
      ['12-12 02:21', 'k.nguyen', 'alder-water', 'SCADA-HIST', '-', 'remote-shell'],
      ['12-12 02:24', 'k.nguyen', 'alder-usd', 'SIS-DB01', '-', 'remote-shell'],
    ];
    const rraw = (r) => `2026-${r[0]} tech=${r[1]} cust=${r[2]} host=${r[3]} ticket=${r[4]} action=${r[5]}`;
    const rmatch = (s) => RLOG.filter((r) => rraw(r).toLowerCase().includes((s.q || '').toLowerCase()));
    st({
      text: 'A log of every vendor session, with the ticket it belongs to, makes misuse stand out. Type ticket=- to find sessions with no ticket, or 02: for sessions in the middle of the night.',
      title: 'Remote-management session log from the county\'s provider (example)',
      state: { q: 'ticket=-' },
      controls: [{ k: 'q', type: 'text', label: 'Search the log', placeholder: 'ticket=-' }],
      calc: (s) => ({ hits: rmatch(s).length, total: RLOG.length }),
      cap: '{hits} of {total} sessions match. The 2 a.m. sessions touch three agencies in eleven minutes, and no ticket explains any of them.',
      draw: (f, s) => {
        const rows = rmatch(s);
        return rows.length ? Table([['Time', 'Tech', 'Customer', 'Host', 'Ticket', 'Action'], ...rows.map((r) => r.map((c, j) => ({ s: j === 2 ? { 'alder-county': 'county', 'alder-water': 'water', 'alder-usd': 'schools' }[c] : j === 4 && c === '-' ? 'none' : j === 5 ? c.replace('-', ' ').replace(' rclone', ': rclone') : c, mono: j !== 5, cls: r[4] === '-' && (j === 4 || /rclone/.test(c)) ? 'acc' : '' })))], { colW: [100, 71, 64, 85, 71, 88], size: 11.5 }) : Box('no match', { cls: 'off' });
      },
      art: { title: 'An alert rule for the same pattern (Sigma format, example log source)', lang: 'sigma', body: 'title: Vendor remote session without a ticket\nlogsource:\n  product: rmm\n  service: session\ndetection:\n  selection:\n    ticket: \'-\'\n  condition: selection\nlevel: high' },
      note: 'CISA asks managed service providers\' customers to make sure provider accounts are monitored and audited, and to keep the logs for at least six months[^cisamsp].',
    });

    const PERMS = [
      ['mail', 'Mail.Read', 'Read every mailbox'],
      ['files', 'Files.Read.All', 'Read every file in OneDrive and SharePoint'],
      ['sites', 'Sites.ReadWrite.All', 'Change or delete files on every SharePoint site'],
      ['users', 'User.Read.All', 'Read every user\'s profile'],
      ['apps', 'Application.ReadWrite.All', 'Add credentials to apps: a way back in after cleanup'],
    ];
    st({
      text: 'An app\'s [[oauth]] works without anyone signing in, so whoever steals it gets exactly the permissions the customer approved; Storm-0940 tried to sign in to customer tenants through apps "that had already been granted access"[^msstorm]. Turn permissions off to see what an attacker would lose.',
      title: 'A vendor app\'s permissions in Microsoft 365 (example)',
      state: { mail: true, files: true, sites: false, users: true, apps: true },
      controls: PERMS.map(([k, p]) => ({ k, type: 'toggle', label: p })),
      calc: (s) => ({ can: PERMS.filter(([k]) => s[k]).length }),
      cap: 'An attacker holding this app\'s token can do {can} of 5 things on the list. Microsoft advises keeping multi-tenant app permissions to the least the app needs[^msstorm].',
      draw: (f, s) => Table([['Permission', 'What a stolen token allows'], ...PERMS.map(([k, p, d]) => [{ s: p, mono: true, cls: s[k] ? 'acc' : 'off' }, { s: s[k] ? d : 'Not granted', cls: s[k] ? 'acc' : 'off' }])], { colW: [200, 230], size: 12 }),
      art: {
        title: 'The app\'s consent record, simplified (example)', lang: 'json',
        body: (s) => { const on = PERMS.filter(([k]) => s[k]); return `{\n  "app": "Example Backup Connector",\n  "publisher": "Example Vendor, Inc.",\n  "tenant": "alder-county.example",\n  "consentedOn": "2025-03-04T17:22:09Z",\n  "permissionType": "Application",\n  "permissions": [${on.length ? '\n' + on.map(([, p]) => `    "${p}"`).join(',\n') + '\n  ' : ''}]\n}`; },
        hl: (s) => { const n = PERMS.filter(([k]) => s[k]).length; return [5, ...Array.from({ length: n }, (_, i) => 7 + i)]; },
      },
      note: '"Application" permissions work with no user signed in. An app that only backs up mail needs Mail.Read, not the right to change other apps.',
    });

    const FOOT = [
      ['remove', 'Malware on the computers', 'Remove the malware'],
      ['reset', 'Stolen passwords', 'Reset the passwords'],
      ['revoke', 'Stolen session cookies and refresh tokens', 'Revoke sessions and tokens'],
      ['rotate', 'Credentials the attacker added to apps', 'Remove added app credentials and rotate secrets'],
    ];
    st({
      text: 'Removing the malware does not end a vendor compromise: stolen passwords, session tokens and credentials the attacker added to apps keep working until each is reset, revoked or removed[^deutz][^msstorm].',
      title: 'Ways back in after a vendor compromise',
      state: { remove: true, reset: false, revoke: false, rotate: false },
      controls: FOOT.map(([k, , a]) => ({ k, type: 'toggle', label: a })),
      calc: (s) => ({ left: FOOT.filter(([k]) => !s[k]).length }),
      cap: (s) => (s.left ? `**${s.left} of 4 ways back in remain open.**` : '**All four are closed.**') + ' Storm-0940\'s added app credentials can stay "active as a backdoor even after the original compromised application is" fixed[^msstorm].',
      draw: (f, s) => V(FOOT.map(([k, foot]) => H([Box(foot, { w: 260, wrap: 240, cls: s[k] ? 'blu' : 'acc' }), Pill(s[k] ? 'closed' : 'still open', { cls: s[k] ? 'blu' : 'acc' })], { gap: 10 })), { gap: 6, align: 'left' }),
      art: { title: 'Microsoft Threat Intelligence, on the DEUTZ updater attack (2026)', lang: 'text', body: 'Organizations should identify affected endpoints, contain malicious execution, and assess which credentials and sessions may have been exposed. Removing the payload alone does not invalidate stolen authentication material.' },
    });

    const RET = [['Jul 9', 159, 'First sign-in with the stolen vendor account'], ['Aug 20', 117, 'The vendor account creates a new admin account'], ['Oct 2', 74, 'Files copied out from the finance server'], ['Dec 12', 3, 'Ransomware']];
    st({
      text: 'Vendor compromises are often found months after they start, so 30 days of logs may not reach back to the break-in; CISA recommends at least six months[^cisamsp]. LiteLLM\'s leaked key still worked more than four months after it leaked[^litellmchain].',
      title: 'Investigating on Dec 15, 2026: what the logs still show (example)',
      state: { days: 30 },
      controls: [{ k: 'days', type: 'choice', label: 'Logs kept for', options: [[30, '30 days'], [90, '90 days'], [180, '180 days'], [365, '1 year']] }],
      calc: (s) => ({ seen: RET.filter(([, ago]) => ago <= s.days).length }),
      cap: '{seen} of 4 attacker events are still in the logs.',
      draw: (f, s) => Timeline(RET.map(([t, ago, e]) => ({ t, s: e, sub: ago <= s.days ? `${ago} days before the investigation` : 'already deleted from the logs', cls: ago <= s.days ? 'acc' : 'off' })), { width: 440 }),
    });

    const FIRST = ['List what the vendor can reach', 'Turn off vendor accounts and sessions', 'Revoke the vendor app\'s tokens', 'Export logs; do not delete apps yet', 'Hunt for added credentials and roles', 'Report to CISA and the FBI'];
    st({
      text: 'When a vendor reports a breach, cut its access first, keep the evidence, then hunt for what the attacker added, such as the app credentials and role changes Microsoft found after the ConnectWise app compromise[^msstorm].',
      title: 'The first hour after a vendor says it was breached',
      frames: [
        { cap: 'Know what the vendor\'s accounts, tools and apps can reach in your network; CISA asks customers to understand the access their provider has[^cisamsp]. An inventory made beforehand saves this hour.', hl: [] },
        { cap: 'Disable the vendor\'s accounts and remote sessions, or block its tool at the firewall, until it confirms what happened.', hl: [] },
        { cap: 'Revoke the tokens of the vendor\'s apps and rotate the secrets it held, such as stored passwords and VPN keys.', hl: [] },
        { cap: 'Preserve evidence: Microsoft advises reviewing service principal sign-ins and preserving evidence, so export the logs before removing anything[^msstorm].', hl: [] },
        { cap: 'Look for what the attacker added: app credentials, new accounts and privileged role changes[^msstorm].', hl: [0, 1, 2, 3, 4] },
        { cap: 'Report to [[cisa]] and the [[fbi]]; other customers of the same vendor may not know yet.', hl: [] },
      ],
      draw: (f) => Stages(FIRST, { on: f, done: true, bw: 120, perRow: 3, gap: 22 }),
      art: { title: 'Hunting query: changes to apps and roles in the last 90 days (Microsoft Sentinel, KQL)', lang: 'kql', body: 'AuditLogs\n| where TimeGenerated > ago(90d)\n| where OperationName in ("Add service principal credentials", "Consent to application", "Add app role assignment to service principal", "Add member to role")\n| project TimeGenerated, OperationName, InitiatedBy, TargetResources\n| sort by TimeGenerated asc' },
    });

    q({
      q: 'A vendor\'s app in your Microsoft 365 tenant was compromised. A colleague wants to delete the app right away. What is the risk?',
      choices: ['None: deleting the app ends all of the attacker\'s access', 'Losing evidence of what the app did, and missing credentials the attacker added elsewhere', 'Breaking the vendor\'s support contract'],
      a: 1,
      why: 'Microsoft advises preserving evidence and reviewing what the app did; Storm-0940\'s credential changes could stay active as a backdoor after the original app was fixed[^msstorm].',
      hints: ['Added credentials can belong to other apps and accounts.', '', 'The contract is not the security problem here.'],
    });

    // =====================================================================
    ch('How to check a vendor');
    const VEN = [
      ['IT provider (MSP)', [1, 1, 1, 0], 'admin rights on every server and PC, and the backups', 'Named accounts with MFA, access only per ticket, sessions logged and kept six months.'],
      ['Payroll service (SaaS)', [0, 1, 0, 0], 'names, Social Security numbers and bank details of 2,400 employees', 'Single sign-on and MFA at no extra cost, six months of logs, prompt breach notice.'],
      ['Court case system', [0, 1, 0, 0], 'case records, and a public portal shared with other courts', 'What happens to the portal in an incident, and how fast the vendor tells you.'],
      ['Backup service', [1, 1, 0, 0], 'every copy of county data, and the means to delete it', 'Immutable copies, a separate admin login and alerts on deletion.'],
      ['Email add-on app', [0, 1, 0, 1], 'every mailbox, through an app token that skips MFA', 'Which permissions the app needs and why; review them every year.'],
      ['Fleet diagnostic software', [0, 0, 1, 0], 'code on the fleet shop\'s PCs, through the vendor\'s updater', 'How updates are signed and rolled out, and which server they come from.'],
    ];
    st({
      text: 'Rank vendors, from IT providers to [[saas|software-as-a-service]] products, by what a break-in at each one would reach, and check the riskiest first. Click a vendor of this example county to see what to ask it.',
      title: 'Alder County\'s vendors and what each can reach (example)',
      state: { v: 0 },
      cap: (s) => `**${VEN[s.v][0]}.** A compromise reaches ${VEN[s.v][2]}. **What to ask about.** ${VEN[s.v][3]}`,
      draw: (f, s) => Table([
        ['Vendor', 'Admin rights', 'Personal data', 'Code on PCs', 'Mail or file token'],
        ...VEN.map(([n, a], i) => [{ s: n, b: true, set: ['v', i] }, ...a.map((x) => ({ s: x ? '\u25cf' : '', set: ['v', i] }))]),
      ], { colW: [150, 75, 75, 75, 80], hi: { [s.v + 1]: 'acc' } }),
    });

    st({
      text: 'CISA\'s Secure by Demand guide, the buyer\'s counterpart to its Secure by Design guidance for software makers, lists questions to ask before buying, such as whether [[mfa]], [[sso]] and six months of logs come at no extra cost, and whether a [[sbom]] is available[^sbd].',
      title: 'Questions to ask before buying, and weak answers to watch for',
      draw: () => Table([
        ['Ask the vendor', 'A weak answer'],
        ['Have you taken CISA\'s Secure by Design Pledge, and where are your progress reports?', 'No pledge, or no published progress'],
        ['Is single sign-on included at no extra cost?', 'SSO is in a premium tier'],
        ['Is phishing-resistant MFA on by default, at no extra cost?', 'MFA is optional, or a paid add-on'],
        ['Does the product ship without default passwords?', 'A default admin password, to change "at setup"'],
        ['Will you give us a machine-readable SBOM?', '"We do not share that"'],
        ['Are security logs kept six months or more, at no extra charge?', 'Thirty days unless you pay more'],
        ['Do you publish a vulnerability disclosure policy and CVE records with root causes?', 'No public way to report a flaw'],
      ], { colW: [250, 170], size: 13 }),
      note: 'The weak answers are examples of what to watch for; the questions follow CISA\'s guide.',
    });

    const CL = [
      ['Every vendor account that reaches our systems belongs to one named person and uses MFA.', 'CISA asks for MFA on provider accounts that reach customer systems, and named accounts make logs useful[^cisamsp].'],
      ['The vendor tells us of any suspected incident affecting our systems or data within 24 hours.', 'CISA advises contracts that require providers to report suspected security events; 24 hours is an example deadline[^cisamsp].'],
      ['The vendor keeps logs of its access to our systems for at least six months and gives them to us on request.', 'CISA recommends keeping logs at least six months, and Secure by Demand asks for logs at no extra charge[^cisamsp][^sbd].'],
      ['The vendor does not reuse administrator credentials across customers.', 'With reused credentials, a leak at one customer opens every customer; CISA tells providers not to reuse them[^cisamsp].'],
      ['The vendor provides an SBOM for software it delivers, updated with each release.', 'An SBOM lets you search for a newly poisoned or vulnerable component yourself[^sbom].'],
      ['The vendor tells us which subcontractors store or process our data.', 'CalPERS data was stolen from a server run by its vendor, through software from yet another company[^reuters].'],
    ];
    st({
      text: 'Contract clauses turn a vendor\'s promises into duties it can be held to. Click a clause (example wording) to see which risk it answers.',
      title: 'Security clauses for a vendor contract (example wording)',
      state: { c: 0 },
      cap: (s) => CL[s.c][1],
      draw: (f, s) => Doc('Exhibit C: Security requirements', CL.flatMap(([t], i) => [...(i ? [''] : []), { s: `${i + 1}. ${t}`, cls: i === s.c ? 'acc' : '', set: ['c', i] }]), { icon: 'doc', width: 420, size: 13 }),
    });

    const COMP = [
      ['litellm', '1.107.0', 'BerriAI', 'pkg:pypi/litellm@1.107.0', 'Poisoned release, October 21, 2026'],
      ['fastapi', '0.115.12', 'FastAPI', 'pkg:pypi/fastapi@0.115.12', ''],
      ['pydantic', '2.11.4', 'Pydantic', 'pkg:pypi/pydantic@2.11.4', ''],
      ['requests', '2.32.3', 'Python Software Foundation', 'pkg:pypi/requests@2.32.3', ''],
      ['openssl', '3.0.15', 'OpenSSL Software Foundation', 'pkg:generic/openssl@3.0.15', ''],
    ];
    const cmatch = (s) => COMP.filter((c) => c.join(' ').toLowerCase().includes((s.q || '').toLowerCase()));
    st({
      text: 'A [[sbom]] lists the components inside a product, so when a component turns out to be poisoned you can search every SBOM you hold instead of asking each vendor[^sbom]. Type a component name.',
      title: 'Searching a vendor\'s SBOM for the county permit portal (example)',
      state: { q: 'litellm' },
      controls: [{ k: 'q', type: 'text', label: 'Component', placeholder: 'litellm' }],
      calc: (s) => ({ hits: cmatch(s).length, bad: cmatch(s).filter((c) => c[4]).length }),
      cap: (s) => (s.bad ? '**Found.** This product contains litellm 1.107.0, the poisoned release: treat the servers that run it as compromised and rotate what they could reach[^litellm].' : `Matching components: ${s.hits}. None of them is the poisoned LiteLLM release.`),
      draw: (f, s) => {
        const rows = cmatch(s);
        return rows.length ? Table([['Component', 'Version', 'Status'], ...rows.map((c) => [{ s: c[0], mono: true, cls: c[4] ? 'acc' : '' }, { s: c[1], mono: true, cls: c[4] ? 'acc' : '' }, { s: c[4] || 'Not part of this incident', cls: c[4] ? 'acc' : '' }])], { colW: [110, 90, 240] }) : Box('no match', { cls: 'off' });
      },
      art: { title: 'One component in the SBOM (CycloneDX JSON, example)', lang: 'json', body: '{\n  "bomFormat": "CycloneDX",\n  "specVersion": "1.6",\n  "metadata": {\n    "timestamp": "2026-10-21T12:05:00Z",\n    "authors": [{ "name": "Example Vendor build system" }],\n    "tools": { "components": [{ "type": "application", "name": "example-sbom-tool", "version": "2.1" }] },\n    "component": { "bom-ref": "permit-portal", "type": "application", "name": "Alder County permit portal", "version": "4.2.0" }\n  },\n  "components": [{\n    "bom-ref": "litellm",\n    "type": "library",\n    "name": "litellm",\n    "version": "1.107.0",\n    "supplier": { "name": "BerriAI" },\n    "purl": "pkg:pypi/litellm@1.107.0",\n    "hashes": [{ "alg": "SHA-256", "content": "(hash of the installed file)" }],\n    "licenses": [{ "license": { "id": "MIT" } }]\n  }],\n  "dependencies": [{ "ref": "permit-portal", "dependsOn": ["litellm"] }]\n}', hl: [12, 13, 14, 15, 16] },
      note: 'CISA\'s 2026 minimum elements include each component\'s name, version, producer, identifiers, hash, license and dependencies, plus who made the SBOM, with what tool and when[^sbom].',
    });

    q({
      q: 'A widely used component is announced as poisoned at 9 a.m. What lets you list, by 10 a.m., every product you run that contains it?',
      choices: ['Each vendor\'s press releases', 'The SBOMs you collected from your vendors', 'Your firewall logs'],
      a: 1,
      why: 'An SBOM names each component and version inside a product, so a search answers the question without waiting on every vendor[^sbom].',
      hints: ['Vendors may take days to publish, and some never do.', '', 'Firewall logs show traffic, not what software is inside a product.'],
    });

    // =====================================================================
    ch('Poisoned updates and packages', { detail: true });
    const DZ = [
      { t: 'Dec 2, 19:00', s: 'The DEUTZ updater starts installing the first beacons', sub: 'The official updater; the server it pulls from had been breached.' },
      { t: 'Dec 3, 01:00', s: 'Widespread distribution begins', sub: 'Over 1,000 devices at hundreds of organizations.' },
      { t: '01:34', s: 'Collection script version 8 arrives' },
      { t: '01:47-02:26', s: 'Versions 9, 10 and 11' },
      { t: '03:00-03:17', s: 'Versions 12, 13 and 14, about 9 minutes apart' },
    ];
    st({
      text: 'A breached update server turns a vendor\'s own updater into a delivery system: in December 2026 the updater for DEUTZ\'s engine-diagnostic software delivered credential-stealing scripts to more than 1,000 devices at hundreds of organizations[^deutz].',
      title: 'The DEUTZ SerDia updater, December 2026 (times UTC)',
      frames: [
        { cap: 'The updater was genuine. The server it pulled updates from, deutz-diagnose[.]de, had been breached; Microsoft saw no sign that deutz.com itself was affected[^deutz].', hl: [0, 1, 2, 3] },
        { cap: 'The updater wrote scripts into the all-users Startup folder, so Windows ran them at the next sign-in[^deutz].', hl: [4, 5] },
        { cap: 'The collection script went after saved browser logins and cookies, VPN and remote-access settings, SSH keys and cloud credentials, staged them locally and uploaded them to the same breached server[^deutz].', hl: [6, 7, 8, 9] },
        { cap: 'Each revision went out through the same updater, so the operator could "change collection logic and re-run it at scale without any new intrusion step"[^deutz].', hl: [2, 3] },
        { cap: 'Seven versions in under two hours. Microsoft found that the attacker used an agentic offensive framework, possibly derived from ARTEX, to fully or partly automate the attack[^deutz].', hl: [] },
        { cap: 'Microsoft\'s advice: find the affected devices, stop the scripts, and work out which credentials and sessions they exposed[^deutz].', hl: [] },
      ],
      draw: (f) => Timeline(DZ, { width: 460, on: Math.min(f, 4) }),
      art: { title: 'Indicators from Microsoft\'s report (defanged)', lang: 'sh', wrap: true, body: '# the official updater\nC:\\Program Files (x86)\\Sontheim\\DeutzUpdateTool\\DeutzUpdateTool.exe\n# the breached update server it pulls from\nhxxps://deutz-diagnose[.]de/Update-Server/Deutz/scripts/GetContentListWildcard.php\n# persistence: the all-users Startup folder\nC:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\\\n# staging folder\nC:\\ProgramData\\zz9911probe\\\n# upload address, on the same breached server\nhxxps://deutz-diagnose[.]de/zz9911b/c.php' },
    });

    const SPEC = { bare: 'litellm', range: 'litellm>=1.100', pin: 'litellm==1.106.2' };
    const pipBad = (s) => s.spec !== 'pin' && s.t >= 700 && s.t <= 803;
    st({
      text: 'A fresh install from [[pypi]] that does not [[pin|pin]] a version takes whatever is newest at that moment: installing with {specS} at {when} UTC on October 21, 2026 got version {ver}[^litellm].',
      title: 'Installing LiteLLM from PyPI on October 21, 2026',
      state: { spec: 'range', t: 725 },
      controls: [
        { k: 'spec', type: 'choice', label: 'Requirement', options: [['bare', 'litellm'], ['range', 'litellm>=1.100'], ['pin', 'litellm==1.106.2']] },
        { k: 't', type: 'range', min: 660, max: 900, step: 5, label: 'Install time (UTC)', fmt: (v) => hm(v) },
      ],
      calc: (s) => ({ specS: SPEC[s.spec], when: hm(s.t), ver: pipBad(s) ? '1.107.0' : '1.106.2', bad: pipBad(s) }),
      cap: (s) => (s.bad ? '**Poisoned.** The stealer ran the next time Python started on that machine. LiteLLM says to assume the theft succeeded on any host with internet access that ever installed 1.107.0[^litellm].' : '**Clean.** ' + (s.spec === 'pin' ? 'A pinned version does not change when a new release appears.' : 'The poisoned release was not on PyPI at this time.')),
      draw: (f, s) => V([
        Scale({ min: 660, max: 900, width: 400, bands: [{ from: 700, to: 803, label: '1.107.0 on PyPI, 11:39 to 13:23', cls: 'acc' }], marks: [{ v: s.t, label: `install at ${hm(s.t)}`, cls: s.bad ? 'acc' : 'blu' }], ticks: [690, 750, 810, 870], fmt: (v) => hm(v) }),
        Box(`Installed: litellm ${s.ver}`, { w: 260, mono: true, cls: s.bad ? 'acc pop' : 'blu' }),
      ], { gap: 8 }),
      art: {
        title: 'requirements.txt, the install, and the lock file it produces (live)', lang: 'sh',
        body: (s) => `# requirements.txt\nfastapi>=0.110\n${SPEC[s.spec]}\n\n# pip install -r requirements.txt      (${hm(s.t)} UTC, Oct 21, 2026)\n# Successfully installed litellm-${s.ver}\n# pip freeze > requirements.lock\nlitellm==${s.ver}`,
        hl: (s) => (s.bad ? [2, 5, 7] : [2]),
      },
      note: 'A lock file written during the window pins the poisoned version. Builds that install from an internal mirror or cache can keep getting it after PyPI removed it, so search lock files and mirrors for litellm 1.107.0.',
    });

    const tagBad = (s) => s.ref === 'tag' && s.t >= 707 && s.t <= 830;
    st({
      text: 'A container tag such as main-stable is a pointer the publisher can move: on October 21, 2026 LiteLLM\'s tags pointed to a poisoned image from 11:46 UTC, while a pull by [[digest]] kept getting the image that had been tested[^litellm].',
      title: 'Pulling the LiteLLM container image on October 21, 2026',
      state: { ref: 'tag', t: 760 },
      controls: [
        { k: 'ref', type: 'choice', label: 'Image reference', options: [['tag', 'Tag main-stable'], ['digest', 'Pinned digest']] },
        { k: 't', type: 'range', min: 660, max: 900, step: 5, label: 'Pull time (UTC)', fmt: (v) => hm(v) },
      ],
      calc: (s) => ({ bad: tagBad(s) }),
      cap: (s) => (s.bad ? '**Poisoned.** The tag now points to the attacker\'s image index sha256:1bbcb1443bc9...[^litellm]' : '**Clean.** ' + (s.ref === 'digest' ? 'A digest names one image and cannot be moved.' : s.t < 707 ? 'At this time the tag still pointed to the earlier image.' : 'By 13:51 the poisoned tags on GitHub\'s container registry were no longer available[^litellm].')),
      draw: (f, s) => V([
        Box(s.ref === 'tag' ? 'ghcr.io/berriai/litellm:main-stable' : 'ghcr.io/berriai/litellm@sha256:(digest you tested)', { mono: true, size: 12 }),
        Arrow({ dir: 'down', label: 'points to' }),
        Box(s.bad ? 'image index sha256:1bbcb1443bc9... (poisoned)' : 'the image you tested', { mono: true, size: 12, cls: s.bad ? 'acc pop' : 'blu' }),
        Scale({ min: 660, max: 900, width: 400, bands: [{ from: 707, to: 831, label: 'GitHub registry tags poisoned, 11:46 to 13:51', cls: 'acc' }], marks: [{ v: s.t, label: `pull at ${hm(s.t)}`, cls: s.bad ? 'acc' : 'blu' }], ticks: [690, 750, 810, 870], fmt: (v) => hm(v) }),
      ], { gap: 4 }),
      art: { title: 'Two ways to pull the same image', lang: 'sh', body: 'docker pull ghcr.io/berriai/litellm:main-stable             # a tag: whatever it points to now\ndocker pull ghcr.io/berriai/litellm@sha256:<digest-you-tested> # a digest: always the same image\n# poisoned image index on GHCR and Docker Hub, from 11:46:56 UTC:\n# sha256:1bbcb1443bc962e45f5aad53fe3d2c30600e0379715fb6c664cdd3ac126c339e', hl: (s) => (s.ref === 'tag' ? [0, 3] : [1]) },
      note: 'The slider shows GitHub\'s container registry (ghcr.io), where the poisoned tags were unavailable by 13:51. On Docker Hub the same tags stayed poisoned until 14:20 UTC[^litellm].',
    });

    const PTH = ['pip installs litellm 1.107.0', 'cook.pth lands in site-packages', 'Any Python program starts', 'Python reads every .pth file', 'The import line runs the stealer'];
    const PTHPY = 'import os, site, tempfile\n\nfolder = tempfile.mkdtemp()                  # stands in for site-packages\nwith open(os.path.join(folder, "demo.pth"), "w") as f:\n    f.write("# a .pth file normally lists extra folders to search\\n")\n    f.write(\'import sys; print("this line ran when Python started")\\n\')\n\nsite.addsitedir(folder)   # Python does this to site-packages at every start\n# this line ran when Python started';
    st({
      text: 'A Python package can run code every time Python starts, not only when it is imported: any line starting with import in a [[pth]] runs at startup[^pysite]. The poisoned LiteLLM release used this, so even running pip re-ran its stealer[^litellm].',
      title: 'How a .pth file runs code at every Python start (harmless demo)',
      frames: [
        { cap: 'Installing the package copies its files into site-packages.', hl: [] },
        { cap: 'The poisoned release added cook.pth, cook.py and sitecustomize.py there[^litellm].', hl: [3, 4, 5] },
        { cap: 'Any Python program starts: a web server, a script, or pip itself.', hl: [] },
        { cap: 'Python\'s site module reads every .pth file in site-packages at startup[^pysite].', hl: [7] },
        { cap: 'A line that starts with import is executed: "always run at Python startup ... regardless of whether a particular module is actually going to be used"[^pysite].', hl: [5, 8] },
      ],
      draw: (f) => Stages(PTH, { on: f, done: true, bw: 120, perRow: 3, gap: 22 }),
      art: { title: 'demo_pth.py: writes a harmless .pth file and loads it (prints one line)', lang: 'py', body: PTHPY },
      note: 'Python 3.15 deprecated import lines in .pth files; they still run during the deprecation period, and Python plans to ignore them from 3.18[^pysite].',
    });

    const CHAIN = [
      { t: 'May 27', s: 'An admin key for an internal LiteLLM service is pushed to a public GitHub repository', sub: 'Deleted three hours later but left in the history. Nobody revoked the key.' },
      { t: 'Oct 10', s: 'The attacker uses the key; the service returns the GitHub token of one of the organization\'s two owners', sub: 'A GitHub CLI token, not limited to particular repositories.' },
      { t: 'Oct 10', s: 'Throwaway build jobs send stored secrets, including two maintainers\' tokens, to the attacker' },
      { t: 'Oct 21, 10:08', s: 'The owner\'s token overrides branch protection to change the release workflow' },
      { t: 'Oct 21, 11:11', s: 'A maintainer\'s stolen token approves the release', sub: 'Approval by a device-locked account had been relaxed that week.' },
      { t: 'Oct 21, 11:39', s: 'Version 1.107.0, built from a lookalike Berri-AI repository, is on PyPI' },
      { t: 'Oct 21, 13:23', s: 'The release is frozen on PyPI' },
    ];
    st({
      text: 'The poisoned LiteLLM release began with a key exposed in May and never revoked: it led to the GitHub token of one of the organization\'s two owners, then to more tokens, then to a release built from the attacker\'s lookalike repository[^litellmchain].',
      title: 'How LiteLLM\'s [[cicd]] was taken over, 2026 (times UTC)',
      frames: CHAIN.map((e, i) => ({ cap: ['The file was deleted about three hours later, but it stayed in the repository\'s history until October 22, and nobody revoked the key. Deleting a secret does not revoke it[^litellmchain].', 'The token had owner rights and was not scoped to repositories, so the service that held it could reach every repository[^litellmchain].', 'The attacker committed workflows to internal branches that sent out every token and secret the build system could use[^litellmchain].', 'The change let a release be built from another organization\'s code. Branch protection rejected it; the owner\'s token, which can override branch protection, pushed it anyway[^litellmchain].', 'A control relaxed "to accommodate the temporary push for more frequent releases" let two stolen tokens trigger and approve a release[^litellmchain].', 'The build pulled source from Berri-AI, a lookalike of the real BerriAI organization[^litellmchain].', 'A user had reported the compromise in a public GitHub issue at 12:06[^litellmchain].'][i], hl: [[0], [1], [2, 3], [1], [2], [1], []][i] })),
      draw: (f) => Timeline(CHAIN, { width: 460, on: f }),
      art: { title: 'The stolen credentials, from LiteLLM\'s root-cause report', lang: 'text', body: 'Admin key for the LiteLLM Agent Platform: committed to a public repository on May 27; used to read the platform\'s API.\nGitHub CLI token of an organization owner: returned by that API on October 10; used to change the release workflow and run the staging build.\nGitHub CLI token of a second maintainer (build secret GH_TOKEN): posted out by a throwaway workflow; used to approve the release.\nGitHub CLI token of a third maintainer (build secret RELEASE_PLEASE_TOKEN): posted out the same way; used to delete the run records.' },
    });

    q({
      q: 'During LiteLLM\'s poisoned window, which install was safe?',
      choices: ['`pip install litellm`', '`pip install "litellm>=1.100"`', '`pip install litellm==1.106.2`'],
      a: 2,
      why: 'Only the pinned version ignored the new release; the other two took the newest version, which was 1.107.0 from 11:39 to 13:23 UTC[^litellm].',
      hints: ['With no version given, pip takes the newest release.', 'A range that allows any later version includes 1.107.0.', ''],
    });

    // =====================================================================
    ch('Stolen app identities and tokens', { detail: true });
    const LN5 = [['Storm-0940', null, 'attacker'], ['Vendor app', null, 'cloud'], ['Customer', null, 'building'], ['Mail, files', null, 'db']];
    const MS5 = [
      { a: 0, b: 1, label: 'steal identity' },
      { a: 1, b: 2, label: 'sign in as app' },
      { a: 2, b: 3, label: 'Graph queries' },
      { a: 2, self: 'add credential' },
      { a: 2, self: 'change roles' },
      { a: 0, b: 2, label: 'back in later' },
    ];
    st({
      text: 'A [[multitenant]] holds approved access to every customer that installed it: after the ConnectWise compromise, Storm-0940 used the stolen identities of ConnectWise\'s cloud apps to try to sign in to more than 2,250 customer tenants, with no user sign-in needed[^msstorm].',
      title: 'Storm-0940 and ConnectWise\'s cloud apps, October 2026',
      frames: [
        { cap: 'Microsoft assesses that Storm-0940, a China-state aligned actor, was responsible for the ConnectWise supply chain compromise; ConnectWise published its first advisory on October 16, 2026[^msstorm].', hl: [] },
        { cap: 'With the app\'s stolen identity, the attacker tried to sign in to more than 2,250 tenants through apps "that had already been granted access"[^msstorm].', hl: [] },
        { cap: 'In some tenants it went on to reconnaissance through Microsoft Graph, using whatever the customer had approved for the app[^msstorm].', hl: [] },
        { cap: 'It modified application credentials to keep a way in[^msstorm].', hl: [2] },
        { cap: 'It made changes involving identities, groups and privileged roles[^msstorm].', hl: [2] },
        { cap: 'Those changes "can remain active as a backdoor" after the original app is fixed, so each customer has to check its own tenant[^msstorm].', hl: [0, 1, 2, 3, 4] },
      ],
      draw: (f) => Seq(LN5, MS5, f, { gx: 120 }),
      art: { title: 'Hunting query: app sign-ins followed by app and role changes (Microsoft Sentinel, KQL)', lang: 'kql', body: 'AuditLogs\n| where TimeGenerated > ago(30d)\n| where OperationName in ("Add service principal credentials", "Add member to role", "Add app role assignment to service principal")\n| where isnotempty(InitiatedBy.app)\n| project TimeGenerated, OperationName, InitiatedBy, TargetResources' },
    });

    const LN6 = [['UNC6395', null, 'attacker'], ['Drift app', null, 'chat'], ['Salesforce', null, 'cloud'], ['Other clouds', null, 'server']];
    const MS6 = [
      { a: 0, b: 1, label: 'steal tokens' },
      { a: 0, b: 2, label: 'query as Drift' },
      { a: 2, b: 0, label: 'exported records', ret: true },
      { a: 0, self: 'search for keys' },
      { a: 0, b: 3, label: 'try the keys' },
    ];
    st({
      text: 'Tokens stolen from one vendor gave access to hundreds of its customers: in August 2025 a group Google tracks as UNC6395 used tokens stolen from the Salesloft Drift app to export data from Salesforce customers, then searched it for keys to other systems[^drift].',
      title: 'Salesloft Drift tokens, August 2025',
      frames: [
        { cap: '"Using a single token stolen from Salesloft, the threat actor was able to access tokens for any Drift linked organization," a Google analyst told CyberScoop[^cyberscoop].', hl: [] },
        { cap: 'The tokens let the attacker query each customer\'s Salesforce as the Drift app\'s connection, so no user had to sign in[^drift].', hl: [] },
        { cap: 'From at least August 8 to August 18, 2025, the attacker used a Python tool to export data from each targeted organization; Google counted over 700 potentially affected[^cyberscoop][^drift].', hl: [] },
        { cap: 'The attackers searched the records for AWS access keys, VPN credentials and Snowflake credentials[^cyberscoop].', hl: [] },
        { cap: 'Keys found in the data open other systems, so each customer also had to rotate them. Google later advised treating "any and all authentication tokens stored in or connected to the Drift platform as potentially compromised"[^drift].', hl: [] },
      ],
      draw: (f) => Seq(LN6, MS6, f, { gx: 120 }),
    });

    st({
      text: 'Revoking a vendor app\'s tokens ends the access they give, whatever else is still unknown: Salesloft, working with Salesforce, revoked the Drift app\'s tokens on August 20, and Google said the attacks stopped[^cyberscoop][^drift].',
      title: 'The Drift campaign and its end, 2025',
      draw: () => Timeline([
        { t: 'Aug 8-18', s: 'UNC6395 exports data from Salesforce customers with stolen Drift tokens', sub: 'Google: from as early as August 8 through at least August 18.', cls: 'acc' },
        { t: 'Aug 20', s: 'Salesloft, working with Salesforce, revokes the Drift app\'s tokens; the attacks stop', cls: 'blu' },
        { t: 'Aug 26', s: 'Google\'s advisory; a Google analyst tells CyberScoop of over 700 potentially affected organizations' },
        { t: 'Aug 28', s: 'Google finds that tokens for the Drift Email integration were also compromised', sub: 'It advises treating every token stored in or connected to Drift as potentially compromised.' },
      ], { width: 460 }),
      cap: 'Revoking tokens stops further use but does not undo what was already copied, including any keys found in the stolen records[^drift].',
    });

    q({
      q: 'At 6 a.m. Alder County\'s managed service provider calls: its remote-management tool was breached overnight. What do you do in the first hour, and in what order?',
      a: 'First cut the provider\'s access: disable its accounts and remote sessions, or block its tool at the firewall, and list which systems the tool can reach. Then revoke and rotate what the provider held: stored passwords, app tokens, VPN keys. Before removing anything, export the tool\'s session logs and your own sign-in and audit logs. Then hunt for what an attacker could have added: new accounts, admin role changes, scheduled tasks, app credentials. Report to CISA and the FBI, and ask the provider which other customers are affected.',
      why: 'A good answer cuts access first, keeps the evidence, rotates credentials the provider held, and hunts for added footholds, because removing malware alone leaves stolen credentials working[^deutz][^msstorm].',
    });
  },
});
