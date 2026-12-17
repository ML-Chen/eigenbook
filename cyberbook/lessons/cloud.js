// Cloud and SaaS security: shared responsibility, identity as the perimeter in Microsoft 365, the 2026 passkey-lure campaign,
// AWS IAM policies, public storage, cloud audit logs, the 2024 Snowflake thefts and instance credentials (Capital One).
LESSON({
  id: 'cloud',
  track: 'found',
  title: 'Cloud and SaaS security',
  minutes: 40,
  card: 'What the cloud provider secures and what stays yours, how attackers turn one Microsoft 365 or AWS identity into a data theft, and the policies and logs that stop or show it.',
  summary: 'The shared responsibility model, identity as the perimeter in Microsoft 365, the 2026 passkey-lure campaign through Microsoft Graph, AWS IAM policies, public storage, cloud audit logs, and the 2024 Snowflake thefts.',
  keyPoints: [
    'In every cloud model the customer still owns its data, its settings and its user accounts, so a password without MFA or a storage bucket left public is the customer\'s failure, not the provider\'s[^msshared].',
    'In Microsoft 365 the sign-in is the perimeter: an attacker who gets a user\'s token or adds an MFA method reads mail and files through [[graphapi]] from anywhere, as attackers did in a passkey-themed campaign that Microsoft described in September 2026[^ms0909].',
    'AWS denies every request unless a policy allows it, and one matching Deny beats every Allow; to read a policy, find the statements that match the action, the resource and the conditions[^iameval].',
    'Cloud logs expire on fixed schedules and some are off by default: Entra sign-ins last 30 days with P1, CloudTrail Event history 90 days, and S3 file reads are logged only if data events are on[^entraret][^cthistory][^ctfaq].',
    'In 2024, attackers signed in to Snowflake customer accounts with passwords stolen by [[infostealer]] malware as early as 2020; the accounts did not have MFA or a network allow list, and Mandiant found no breach of Snowflake itself[^unc5537].',
  ],
  defs: {
    iaas: ['IaaS', 'cloud service model', 'Infrastructure as a service: the provider runs the buildings, hardware and virtualization; the customer runs the operating system, the software and the data on rented virtual machines. Example: Azure Virtual Machines or Amazon EC2.'],
    paas: ['PaaS', 'cloud service model', 'Platform as a service: the provider also runs the operating system and runtime, and the customer deploys only its application and data. Example: Azure App Service or Azure SQL Database.'],
    saas: ['SaaS', 'cloud service model', 'Software as a service: a finished application that the customer configures and uses but does not run. Example: Microsoft 365, Salesforce or Snowflake.'],
    tenant: ['tenant', 'cloud concept', 'One organization\'s own instance of a cloud service, with its own users, data and settings, kept apart from other customers on shared infrastructure. Example: Alder County\'s Microsoft 365 tenant.'],
    entra: ['Microsoft Entra ID', 'identity provider', 'Microsoft\'s cloud identity service, formerly Azure Active Directory. It signs users in to Microsoft 365, enforces MFA and Conditional Access, and issues the tokens that apps present to Microsoft Graph.'],
    graphapi: ['Microsoft Graph', 'API', 'The web API for Microsoft 365 data at graph.microsoft.com: mail, files, users, groups and settings. A request such as GET /v1.0/me/messages returns the signed-in user\'s mail to whoever presents a valid token.'],
    accesstoken: ['access token', 'credential', 'A short-lived signed token (a JWT) that an app sends with each API request to prove what it may do. Microsoft\'s usually last 60 to 90 minutes, and up to 28 hours for apps that support Continuous Access Evaluation; anyone holding a copy can use it until it expires or is revoked.'],
    cae: ['Continuous Access Evaluation', 'identity feature', 'A Microsoft Entra feature that lets services such as Exchange Online, SharePoint Online and Teams reject a token before it expires when a critical event happens, such as the account being disabled or its password reset; tokens in these sessions last up to 28 hours. Example: Outlook loses access to the mailbox within minutes of the account being disabled. Abbreviated CAE.'],
    delegated: ['delegated permission', 'cloud permission', 'A permission that an app uses on behalf of a signed-in user, also called a scope; the app can reach only what that user can. Example: Mail.Read lets an app read the signed-in user\'s mail.'],
    appperm: ['application permission', 'cloud permission', 'A permission that an app uses on its own, with no user signed in, also called an app role. It covers the whole tenant and only an administrator can grant it. Example: Files.Read.All as an application permission reads every file.'],
    aitm: ['adversary in the middle', 'attack technique', 'A phishing site that relays the real sign-in page, so the victim completes real MFA while the attacker keeps the session that the real site returns. Abbreviated AiTM.'],
    ual: ['Unified Audit Log', 'log', 'Microsoft 365\'s combined audit log of user and admin actions in Exchange, SharePoint, OneDrive, Teams and Entra ID, searched in Microsoft Purview. Every record has fields such as CreationTime, UserId, ClientIP and Operation.'],
    iam: ['AWS IAM', 'cloud service', 'AWS Identity and Access Management: the users, roles and JSON policies that decide which AWS API calls are allowed. Example: a role for a records clerk that may read one S3 bucket.'],
    arn: ['ARN', 'identifier', 'Amazon Resource Name, the unique name of an AWS resource, used in policies and logs. Example: arn:aws:s3:::alder-county-records/scans/* means every object under scans/ in that bucket.'],
    s3: ['Amazon S3', 'cloud storage', 'Amazon Simple Storage Service: files ("objects") kept in named buckets and fetched over HTTPS. A bucket readable by anyone serves its files to any browser that knows the address.'],
    bpa: ['S3 Block Public Access', 'cloud setting', 'Four AWS settings, at the organization, account or bucket level, that reject or ignore any ACL or bucket policy that would make S3 data public. On by default for new buckets since April 2023.'],
    s3acl: ['ACL', 'cloud setting', 'Access control list: the older S3 way to grant access to a bucket or object by listing grantees and permissions. A grant to the AllUsers group makes the item public. New buckets have had ACLs disabled since April 2023, so policies alone decide access.'],
    cloudtrail: ['AWS CloudTrail', 'log', 'The AWS service that records API calls in an account: who called what, when, from which IP address and with what result. The last 90 days of management events can be viewed free; keeping more needs a trail.'],
    dataevents: ['data events', 'log setting', 'CloudTrail records of operations on the data inside a resource, such as S3 GetObject and PutObject. They are high-volume, cost extra and are recorded only when turned on for a trail.'],
    infostealer: ['infostealer', 'malware', 'Malware that copies saved passwords, browser cookies and other credentials from an infected computer and sends them to its operator, who sells the "logs". Examples named by Mandiant: Vidar, RedLine, Lumma.'],
    imds: ['instance metadata service', 'cloud service', 'A web endpoint at 169.254.169.254 inside every EC2 virtual machine that tells programs on the machine about it, including the temporary keys of the machine\'s role. IMDSv2 requires a session token first.'],
  },
  sources: {
    msshared: { t: 'Shared responsibility in the cloud', by: 'Microsoft Learn', d: '2026-08-24', u: 'https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility' },
    ms0909: { t: 'Passkey-themed social engineering leads to identity and cloud compromise', by: 'Microsoft Security Research', d: '2026-09-09', u: 'https://www.microsoft.com/en-us/security/blog/2026/09/09/passkey-themed-social-engineering-leads-identity-cloud-compromise/' },
    atlife: { t: 'Access tokens in the Microsoft identity platform', by: 'Microsoft Learn', d: '2026-12-05', u: 'https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens' },
    cae: { t: 'Continuous access evaluation in Microsoft Entra', by: 'Microsoft Learn', d: '2026-09-22', u: 'https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation' },
    perms: { t: 'Overview of permissions and consent in the Microsoft identity platform', by: 'Microsoft Learn', d: '2025-03-18', u: 'https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview' },
    consentpol: { t: 'Manage app consent policies (Microsoft recommended current settings)', by: 'Microsoft Learn', d: '2026-06-17', u: 'https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-app-consent-policies' },
    consent: { t: 'Configure how users consent to applications', by: 'Microsoft Learn', d: '2025-06-24', u: 'https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent' },
    iameval: { t: 'How AWS enforcement code logic evaluates requests to allow or deny access', by: 'AWS IAM User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html' },
    iamaction: { t: 'IAM JSON policy elements: Action', by: 'AWS IAM User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_action.html' },
    iamversion: { t: 'IAM JSON policy elements: Version', by: 'AWS IAM User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_version.html' },
    denyip: { t: 'AWS: Denies access to AWS based on the source IP', by: 'AWS IAM User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_aws_deny-ip.html' },
    s3bpa: { t: 'Blocking public access to your Amazon S3 storage', by: 'Amazon S3 User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html' },
    s3403: { t: 'Troubleshoot access denied (403 Forbidden) errors in Amazon S3', by: 'Amazon S3 User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html' },
    s3default: { t: 'Amazon S3 now applies two security best practices to all new buckets by default', by: 'AWS What\'s New', d: '2023-04-28', u: 'https://aws.amazon.com/about-aws/whats-new/2023/04/amazon-s3-security-best-practices-buckets-default/' },
    s3notice: { t: 'Heads-Up: Amazon S3 Security Changes Are Coming in April of 2023', by: 'AWS News Blog', d: '2022-12-13', u: 'https://aws.amazon.com/blogs/aws/heads-up-amazon-s3-security-changes-are-coming-in-april-of-2023/' },
    azanon: { t: 'Configure anonymous read access for containers and blobs', by: 'Microsoft Learn', d: '2026-08-20', u: 'https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-configure' },
    azdefault: { t: 'Azure Storage updating some default security settings on new accounts: rollout complete', by: 'Azure Storage blog, Microsoft Tech Community', d: '2023-05-17', u: 'https://techcommunity.microsoft.com/blog/azurestorageblog/azure-storage-updating-some-default-security-settings-on-new-accounts---rollout-/3819554' },
    ctrecord: { t: 'CloudTrail record contents for management, data, and network activity events', by: 'AWS CloudTrail User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html' },
    ctsignin: { t: 'AWS Management Console sign-in events', by: 'AWS CloudTrail User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-aws-console-sign-in-events.html' },
    cthistory: { t: 'Working with CloudTrail event history', by: 'AWS CloudTrail User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html' },
    ctfaq: { t: 'AWS CloudTrail FAQs (data events)', by: 'AWS', d: 'accessed 2026-12-17', u: 'https://aws.amazon.com/cloudtrail/faqs/' },
    ualschema: { t: 'Office 365 Management Activity API schema', by: 'Microsoft Learn', d: 'accessed 2026-12-17', u: 'https://learn.microsoft.com/en-us/office/office-365-management-api/office-365-management-activity-api-schema' },
    auditret: { t: 'Manage audit log retention policies', by: 'Microsoft Learn', d: '2026-06-19', u: 'https://learn.microsoft.com/en-us/purview/audit-log-retention-policies' },
    entraret: { t: 'Microsoft Entra data retention', by: 'Microsoft Learn', d: '2026-03-25', u: 'https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention' },
    mia: { t: 'Use MailItemsAccessed to investigate compromised accounts', by: 'Microsoft Learn', d: '2026-06-24', u: 'https://learn.microsoft.com/en-us/purview/audit-log-investigate-accounts' },
    aa23193a: { t: 'Enhanced Monitoring to Detect APT Activity Targeting Outlook Online (AA23-193A)', by: 'CISA and FBI', d: '2023-07-12', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-193a' },
    msrc0558: { t: 'Microsoft mitigates China-based threat actor Storm-0558 targeting of customer email', by: 'Microsoft Security Response Center', d: '2023-07-11', u: 'https://www.microsoft.com/en-us/msrc/blog/2023/07/microsoft-mitigates-china-based-threat-actor-storm-0558-targeting-of-customer-email' },
    mslog23: { t: 'Expanding cloud logging to give customers deeper security visibility', by: 'Microsoft Security blog', d: '2023-07-19', u: 'https://www.microsoft.com/en-us/security/blog/2023/07/19/expanding-cloud-logging-to-give-customers-deeper-security-visibility/' },
    unc5537: { t: 'UNC5537 Targets Snowflake Customer Instances for Data Theft and Extortion', by: 'Mandiant, Google Cloud', d: '2024-06-10', u: 'https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion' },
    sfmfa24: { t: 'Snowflake Strengthens Security with Default Multi-Factor Authentication and Stronger Password Policies', by: 'Snowflake', d: '2024-09-13', u: 'https://www.snowflake.com/en/blog/multi-factor-identification-default/' },
    sfrollout: { t: 'Planning for the deprecation of single-factor password sign-ins', by: 'Snowflake Documentation', d: 'accessed 2026-12-17', u: 'https://docs.snowflake.com/en/user-guide/security-mfa-rollout' },
    sflogin: { t: 'LOGIN_HISTORY view', by: 'Snowflake Documentation', d: 'accessed 2026-12-17', u: 'https://docs.snowflake.com/en/sql-reference/account-usage/login_history' },
    sfnet: { t: 'CREATE NETWORK POLICY', by: 'Snowflake Documentation', d: 'accessed 2026-12-17', u: 'https://docs.snowflake.com/en/sql-reference/sql/create-network-policy' },
    sfnetpol: { t: 'Controlling network traffic with network policies', by: 'Snowflake Documentation', d: 'accessed 2026-12-17', u: 'https://docs.snowflake.com/en/user-guide/network-policies' },
    sfauth: { t: 'Authentication policies', by: 'Snowflake Documentation', d: 'accessed 2026-12-17', u: 'https://docs.snowflake.com/en/user-guide/authentication-policies' },
    capcomplaint: { t: 'United States v. Paige A. Thompson, criminal complaint, No. MJ19-344', by: 'U.S. District Court, Western District of Washington (FBI affidavit)', d: '2019-07-29', u: 'https://www.justice.gov/usao-wdwa/press-release/file/1188626/dl' },
    capcase: { t: 'United States v. Paige Thompson: case summary', by: 'U.S. Attorney\'s Office, Western District of Washington', d: '2022-01-13', u: 'https://www.justice.gov/usao-wdwa/united-states-v-paige-thompson' },
    imdsv2: { t: 'Use the Instance Metadata Service to access instance metadata', by: 'Amazon EC2 User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-v2-how-it-works.html' },
    imdscreds: { t: 'Retrieve security credentials from instance metadata', by: 'Amazon EC2 User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-security-credentials.html' },
    t1552005: { t: 'Unsecured Credentials: Cloud Instance Metadata API (T1552.005)', by: 'MITRE ATT&CK', d: '2026-05-12', u: 'https://attack.mitre.org/techniques/T1552/005/' },
    gdexfil: { t: 'GuardDuty IAM finding types', by: 'Amazon GuardDuty User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-iam.html' },
    revokerole: { t: 'Revoke IAM role temporary security credentials', by: 'AWS IAM User Guide', d: 'accessed 2026-12-17', u: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html' },
  },
  build(ch, st, q) {
    // ================================================================ 1
    ch('Who secures what');
    const MODELS = [
      { name: 'On-premises', ex: 'The county owns the whole stack, down to the building.' },
      { name: '[[iaas|IaaS]]', ex: 'Example: Azure Virtual Machines; the county still patches the operating system.' },
      { name: '[[paas|PaaS]]', ex: 'Example: Azure App Service or Azure SQL Database; Microsoft patches the operating system.' },
      { name: '[[saas|SaaS]]', ex: 'Example: Microsoft 365; Microsoft runs the application, the county configures it and manages who signs in.' },
    ];
    const RESP = [
      ['Customer data', 'CCCC'], ['Configurations and settings', 'CCCC'], ['Identities and users', 'CCCC'], ['Client devices', 'CCCS'],
      ['Applications', 'CCSS'], ['Network controls', 'CCSM'], ['Operating system', 'CCMM'], ['Physical hosts', 'CMMM'],
      ['Physical network', 'CMMM'], ['Physical datacenter', 'CMMM'],
    ];
    const WHO = { C: ['Customer', 'acc'], S: ['Shared', ''], M: ['Microsoft', 'blu'] };
    st({
      text: 'In every cloud model the customer keeps its data, its configuration and its user accounts; [[iaas|IaaS]] hands the provider the physical datacenter, hosts and network, [[paas|PaaS]] adds the operating system and a share of the application, and [[saas|SaaS]] adds the network controls[^msshared]; pick a model.',
      title: 'Who is responsible for each layer (Microsoft\'s matrix)',
      state: { m: 3 },
      controls: [{ k: 'm', type: 'choice', label: 'Service model', options: MODELS.map((x, i) => [i, x.name.replace(/\[\[\w+\|(\w+)\]\]/, '$1')]) }],
      calc: (s) => {
        const col = RESP.map((r) => r[1][s.m]);
        return { you: col.filter((c) => c === 'C').length, sh: col.filter((c) => c === 'S').length, pv: col.filter((c) => c === 'M').length };
      },
      cap: (s) => `${MODELS[s.m].name}: the customer alone handles ${s.you} of the 10 layers, shares ${s.sh} and leaves ${s.pv} to Microsoft. ${MODELS[s.m].ex}`,
      draw: (f, s) => Table([['Layer', 'Responsible'], ...RESP.map(([layer, w]) => [layer, { s: WHO[w[s.m]][0], cls: WHO[w[s.m]][1] }])], { colW: [196, 120] }),
      art: {
        title: 'Microsoft Learn, "Shared responsibility in the cloud" (2026)',
        lang: 'text',
        body: 'Regardless of the type of deployment, you always retain the following responsibilities:\n- Data - You\'re responsible for your data, including data classification, data protection, encryption decisions, and compliance with data governance requirements.\n- Endpoints - You\'re responsible for protecting client devices and endpoints that access your cloud services, including mobile devices, laptops, and desktops.\n- Accounts - You\'re responsible for managing user accounts, including creating, managing, and removing user access.\n- Access management - You\'re responsible for implementing and managing access controls, including role-based access control (RBAC), multifactor authentication, and conditional access policies.',
      },
      note: 'AWS and Google Cloud publish the same idea as a "shared responsibility model"; the rows are drawn slightly differently, but data, settings and accounts are always the customer\'s.',
    });

    const INC = [
      { name: 'Snowflake customers, 2024', layer: 'Identities and users', who: 'Customer', cls: 'acc',
        what: 'Stolen passwords worked because the accounts did not have MFA or a network allow list[^unc5537].',
        quote: 'Mandiant (2024): "The impacted accounts were not configured with multi-factor authentication enabled, meaning successful authentication only required a valid username and password."' },
      { name: 'Capital One, 2019', layer: 'Configurations and settings', who: 'Customer', cls: 'acc',
        what: 'A firewall misconfiguration let commands reach a server, which gave the intruder a role\'s credentials, a list of more than 700 folders or buckets, and data from those the role could read[^capcomplaint].',
        quote: 'FBI complaint (2019): "A firewall misconfiguration permitted commands to reach and be executed by that server, which enabled access to folders or buckets of data in Capital One\'s storage space at the Cloud Computing Company."' },
      { name: 'Passkey lures, 2026', layer: 'Identities and users', who: 'Customer', cls: 'acc',
        what: 'Callers posing as the help desk walked employees through a fake sign-in page, then added their own MFA methods to the accounts[^ms0909].',
        quote: 'Microsoft (2026): "the actor enrolled an MFA method under their control, typically by registering a new phone number, authenticator application, or software-based one-time password (OTP) token."' },
      { name: 'Storm-0558, 2023', layer: 'Microsoft\'s token signing', who: 'Microsoft', cls: 'blu',
        what: 'A stolen Microsoft consumer signing key let the attackers forge tokens for Exchange Online mailboxes; only Microsoft could close that hole. The customer\'s part was detection, from its own logs[^aa23193a].',
        quote: 'CISA and FBI (2023): "The APT actors used a Microsoft account (MSA) consumer key to forge tokens to impersonate consumer and enterprise users."' },
    ];
    st({
      text: 'Of the four cloud breaches in this lesson, three began in a layer the customer owned (accounts without MFA[^unc5537], a firewall setting[^capcomplaint], a help desk call[^ms0909]) and one in Microsoft\'s own systems[^aa23193a]; click an incident.',
      title: 'Which layer failed, and whose it was',
      state: { i: 0 },
      cap: (s) => INC[s.i].what,
      draw: (f, s) => Table([['Incident', 'Layer that failed', 'Owner'], ...INC.map((x, i) => [
        { s: x.name, set: ['i', i], cls: i === s.i ? 'acc' : '' }, { s: x.layer, set: ['i', i] }, { s: x.who, set: ['i', i], cls: x.cls },
      ])], { colW: [150, 170, 90] }),
      art: { title: 'What the primary source says', lang: 'text', body: (s) => INC[s.i].quote },
    });
    q({
      q: 'Alder County moves its permit database from a county server to Azure SQL Database, a PaaS service. Which job leaves the county\'s IT staff?',
      choices: ['Deciding who may sign in to the database', 'Patching the database server\'s operating system', 'Deciding which tables hold personal data'],
      a: 1,
      why: 'In PaaS, Microsoft runs the operating system; identities, settings and data stay with the customer in every model[^msshared].',
      hints: ['Identities and users stay with the customer in every model.', '', 'Data classification stays with the customer in every model.'],
    });

    // ================================================================ 2
    ch('Identity is the perimeter');
    const LANES = [['jlee', null, 'user'], ['Entra ID', null, 'cloud'], ['Graph', null, 'server'], ['Attacker', null, 'attacker']];
    const SIGN = [
      { a: 0, b: 1, label: 'password + MFA' },
      { a: 1, b: 0, label: 'access token', ret: true },
      { a: 0, b: 2, label: 'GET /me/messages' },
      { a: 2, b: 0, label: '200: her mail', ret: true },
      { a: 0, b: 3, label: 'token copied' },
      { a: 3, b: 2, label: 'GET /me/messages' },
      { a: 2, b: 3, label: '200: her mail', ret: true },
    ];
    st({
      text: 'Microsoft 365 is reached over the internet, so the checks happen when [[entra]] signs the user in; after that, [[graphapi]] serves whoever presents the [[accesstoken|access token]] until it expires, usually after 60 to 90 minutes, or up to 28 hours under [[cae|Continuous Access Evaluation]], which can revoke it[^atlife][^cae].',
      title: 'A Graph request with jlee\'s token, then with a stolen copy',
      frames: [
        { cap: 'jlee signs in with her password and MFA. Conditional Access policies are checked here, at sign-in.', hl: [] },
        { cap: 'Entra ID returns a signed access token that names her, the API (graph.microsoft.com) and the permissions granted (`scp`).', hl: [3] },
        { cap: 'Her mail app calls Graph with the token in the `Authorization` header.', hl: [0, 1] },
        { cap: 'Graph checks the token\'s signature, audience and expiry, and returns her mail.', hl: [] },
        { cap: 'An attacker copies the token, for example through an [[aitm|AiTM]] phishing page or an infected browser.', hl: [1] },
        { cap: 'The attacker sends the same request from a different network.', hl: [0, 1] },
        { cap: 'Graph returns the same mail: the token decides, not the network, unless an IP location policy is enforced through Continuous Access Evaluation[^cae].', hl: [] },
      ],
      draw: (f) => Seq(LANES, SIGN.slice(0, f + 1), f, { gx: 118, lw: 84 }),
      art: {
        title: 'The HTTP request (token shortened; its middle part decodes to the claims below)',
        lang: 'text',
        body: 'GET https://graph.microsoft.com/v1.0/me/messages?$select=subject,from HTTP/1.1\nAuthorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL2dyYXBoLm1pY3Jvc29mdC5jb20iLCJzY3AiOiJN...\n\n{"aud": "https://graph.microsoft.com", "scp": "Mail.Read User.Read", "upn": "jlee@alder-county.example"}',
      },
      note: 'How attackers get tokens and MFA approvals in the first place (AiTM pages, device codes, consent phishing, push spam) is covered in [[@identity]].',
    });

    const DATA = [
      ['jlee\'s OneDrive', true, true],
      ['mruiz\'s OneDrive', false, true],
      ['Finance site (jlee is a member)', true, true],
      ['Sheriff\'s site', false, true],
    ];
    const HOLDERS = [
      { name: 'jlee in a file app (delegated)', app: false, cap: 'A [[delegated|delegated]] `Files.Read.All` token reads only what jlee herself can open: her OneDrive and the sites she belongs to[^perms].' },
      { name: 'An attacker with jlee\'s token', app: false, cap: 'A stolen delegated token gives the attacker exactly jlee\'s reach, no more and no less: compromising one ordinary user exposes everything that user can open.' },
      { name: 'A backup app (application)', app: true, cap: 'An [[appperm|application permission]] `Files.Read.All` reads every file in the [[tenant]], with no user signed in; only an administrator can grant it[^perms].' },
    ];
    st({
      text: 'A [[delegated|delegated permission]] lets an app act as the signed-in user and reach only what that user can, while an [[appperm|application permission]] with the same name covers the whole [[tenant]] and needs an administrator to grant it[^perms]; pick who holds the token.',
      title: 'What Files.Read.All can read, by who holds it (example tenant)',
      state: { h: 0 },
      controls: [{ k: 'h', type: 'choice', label: 'Token held by', options: HOLDERS.map((x, i) => [i, x.name]) }],
      cap: (s) => HOLDERS[s.h].cap,
      draw: (f, s) => Table([['Data', 'Readable?'], ...DATA.map(([name, del, app]) => {
        const ok = HOLDERS[s.h].app ? app : del;
        return [name, { s: ok ? 'yes' : 'no', cls: ok ? 'acc' : '' }];
      })], { colW: [230, 110] }),
      art: {
        title: 'How Microsoft Graph records each kind of grant (example IDs)',
        lang: 'json',
        body: (s) => (HOLDERS[s.h].app
          ? '// appRoleAssignment: an application permission\n{\n  "principalId": "<service principal ID of the backup app>",\n  "principalType": "ServicePrincipal",\n  "resourceDisplayName": "Microsoft Graph",\n  "appRoleId": "<ID of the Files.Read.All app role>"\n}'
          : '// oAuth2PermissionGrant: a delegated permission\n{\n  "clientId": "<service principal ID of the file app>",\n  "consentType": "Principal",\n  "principalId": "<object ID of jlee>",\n  "resourceId": "<service principal ID of Microsoft Graph>",\n  "scope": "Files.Read.All offline_access"\n}'),
        hl: (s) => (HOLDERS[s.h].app ? [5] : [6]),
      },
      note: 'Consent to delegated permissions is stored as an oAuth2PermissionGrant; consent to application permissions as an appRoleAssignment[^perms]. Reviewing both lists shows which apps can read what.',
    });

    const PERMS = [
      { k: 'ur', name: 'User.Read', blocked: false },
      { k: 'oa', name: 'offline_access', blocked: false },
      { k: 'ms', name: 'Mail.Send', blocked: false },
      { k: 'mr', name: 'Mail.Read', blocked: true },
      { k: 'fr', name: 'Files.Read.All', blocked: true },
    ];
    st({
      text: 'New Microsoft tenants use a Microsoft-managed consent policy: users may approve apps for most [[delegated|delegated permissions]], but not for reading their mail or all their files, and [[appperm|application permissions]] always need an administrator[^consentpol][^perms]; choose what an app asks for.',
      title: 'Can jlee approve this app herself? (Microsoft-managed default policy)',
      state: { ur: true, oa: true, ms: false, mr: true, fr: false, ap: false },
      controls: [
        ...PERMS.map((p) => ({ k: p.k, type: 'toggle', label: `Delegated ${p.name}` })),
        { k: 'ap', type: 'toggle', label: 'Application Mail.Read' },
      ],
      calc: (s) => {
        const asked = PERMS.filter((p) => s[p.k]), blocked = asked.filter((p) => p.blocked).map((p) => p.name).sort();
        const ok = !blocked.length && !s.ap;
        return { asked: asked.map((p) => p.name), blocked, ok, verdict: ok ? 'jlee can consent' : 'an administrator must consent' };
      },
      cap: (s) => (s.ok
        ? (s.asked.length ? 'jlee can approve this app herself. `Mail.Send` and `offline_access` are not on any exception list, so a malicious app could still send mail as her and keep getting new tokens without her if she clicks Accept.' : 'The app asks for nothing yet; switch on a permission.')
        : `The request goes to an administrator because ${[...s.blocked, ...(s.ap ? ['an application permission'] : [])].join(', ')} ${s.blocked.length + (s.ap ? 1 : 0) > 1 ? 'are' : 'is'} outside what users may grant[^consentpol].`),
      draw: (f, s) => Doc('Permissions requested', [
        ...PERMS.filter((p) => s[p.k]).map((p) => ({ s: `${p.name} (delegated)${p.blocked ? ': needs admin' : ''}`, mono: true, cls: p.blocked ? 'blu' : '' })),
        ...(s.ap ? [{ s: 'Mail.Read (application): needs admin', mono: true, cls: 'blu' }] : []),
        '',
        { s: s.ok ? '[ Cancel ]   [ Accept ]' : 'Need admin approval', b: true, cls: s.ok ? 'acc' : 'blu' },
      ], { width: 380, icon: 'lock', tag: s.ok ? 'user can consent' : 'admin only', tagCls: s.ok ? 'acc' : 'blu' }),
      art: {
        title: 'The same rule in Python (exception list shortened)',
        lang: 'py',
        body: (s) => `# users may consent to delegated permissions except these (part of Microsoft's list)
EXCEPT = {"Files.Read.All", "Files.ReadWrite.All", "Sites.Read.All", "Sites.ReadWrite.All",
          "Mail.Read", "Mail.ReadWrite", "Mail.ReadBasic", "Calendars.Read", "Chat.Read"}
delegated = ${JSON.stringify(s.asked).replace(/","/g, '", "')}
application = ${s.ap ? '["Mail.Read"]' : '[]'}      # application permissions always need an administrator

blocked = sorted(EXCEPT & set(delegated))
print(blocked)   # ${JSON.stringify(s.blocked).replace(/","/g, '", "').replace(/"/g, "'")}
print("jlee can consent" if not blocked and not application else "an administrator must consent")   # ${s.verdict}`,
        hl: [7, 8],
      },
      note: 'The setting is in the Entra admin center under Enterprise apps, Consent and permissions, User consent settings; an organization can choose a stricter option there, and existing grants stay until they are revoked[^consent].',
    });
    q({
      q: 'An attacker copies jlee\'s Microsoft Graph access token from her browser and uses it from another country. What can the attacker read?',
      choices: ['Every mailbox in the county', 'Whatever jlee can read, within the token\'s permissions, until the token expires', 'Nothing, because the request comes from a different network'],
      a: 1,
      why: 'A delegated token acts as jlee: it reaches only what she can reach, within its scopes[^perms]. Sign-in checks already happened when it was issued, so a copy works from another network until it expires: 60 to 90 minutes by default, up to 28 hours for apps that use Continuous Access Evaluation, unless an IP location policy enforced through that feature blocks it[^atlife][^cae].',
      hints: ['Only an application permission reaches every mailbox.', '', 'Graph checks the token, not the network the request comes from, unless the county enforces an IP location policy through Continuous Access Evaluation.'],
    });

    // ================================================================ 3
    ch('Passkey lures: from a phone call to Microsoft Graph');
    const PW = [
      { t: 'Before', s: 'A caller posing as IT texts a link to a passkey or SSO setup page', sub: 'Domains such as company-name.secure-passkey[.]com, registered hours before use' },
      { t: 'T+0 min', s: 'Sign-in to OfficeHome from an unmanaged device', sub: 'Error 50074: MFA required' },
      { t: 'T+1 min', s: 'MFA completed through the attacker\'s relay', sub: 'The attacker now holds a session' },
      { t: 'T+2-4', s: 'My Apps, My Profile, My Sign-Ins', sub: 'The session lists the user\'s apps and security info' },
      { t: 'T+11-50', s: 'SharePoint Online and Outlook Web', sub: 'Requests for sites, documents and mailbox services' },
      { t: 'Later', s: 'Own MFA method, Graph reconnaissance, slow collection', sub: 'Fewer than 1,000 items an hour, for hours to days' },
    ];
    st({
      text: 'In 2026 a campaign that Microsoft first saw in May and described in September went from a fake help-desk call to slow, steady copying of SharePoint, OneDrive and mail through [[graphapi]][^ms0909].',
      title: 'One investigated intrusion (times from Microsoft\'s report)',
      frames: [
        { cap: 'The call often reaches an employee\'s personal phone, with the link sent by SMS, so the organization\'s endpoint tools may never see the first contact[^ms0909].', hl: [0, 1] },
        { cap: 'The first sign-in comes from a device the county does not manage. Error 50074 means Entra ID asked for MFA.', hl: [] },
        { cap: 'The employee approves MFA on the attacker\'s relay page, an [[aitm|AiTM]] attack, so the attacker\'s session is fully signed in[^ms0909].', hl: [] },
        { cap: 'Within minutes the session looks at the user\'s apps and security settings, which tells the attacker what else the account can reach.', hl: [] },
        { cap: 'It then opens SharePoint and Outlook on the web. Sign-in records show access to these services, not which documents were opened.', hl: [] },
        { cap: 'Early on the actors add their own MFA method, then map the tenant through Graph and copy data over hours to days, at fewer than 1,000 files or emails an hour[^ms0909].', hl: [3, 4, 5, 6, 7] },
      ],
      draw: (f) => Timeline(PW, { upto: f, on: f, width: 420 }),
      art: {
        title: 'ATT&CK techniques Microsoft lists for the campaign (8 of its 12)',
        lang: 'text',
        body: 'T1583.001  Acquire Infrastructure: Domains\nT1598.003  Phishing for Information: Spearphishing Link\nT1078.004  Valid Accounts: Cloud Accounts\nT1556.006  Modify Authentication Process: Multi-Factor Authentication\nT1087.004  Account Discovery: Cloud Account\nT1530      Data from Cloud Storage\nT1114      Email Collection\nT1567      Exfiltration Over Web Service',
      },
      note: 'Microsoft attributes the initial access to several actors, including Storm-3121 (ShinyHunters and Falcon extortion) and Storm-3032 (the Helix extortion banner)[^ms0909]. Microsoft maps the campaign to 12 ATT&CK techniques in 7 tactics; the panel shows 8 of them.',
    });

    const MFAREC = [
      { name: 'Attacker adds a software token', old: [['a1', 'iOS']], neu: [['a1', 'iOS'], ['c3', 'SoftwareTokenActivated']], bad: true,
        cap: 'Microsoft\'s rule fires because the device list grew from 1 to 2, and here it is right: the new entry is a software token (`SoftwareTokenActivated`), added minutes after a sign-in from an unmanaged device[^ms0909].' },
      { name: 'jlee adds a second phone at the help desk', old: [['a1', 'iOS']], neu: [['a1', 'iOS'], ['b2', 'iOS']], bad: false,
        cap: 'The rule fires again, but this change is legitimate: jlee asked for it and the help desk verified her. A growing device list is a lead, to be checked against the sign-ins before it.' },
      { name: 'Attacker replaces jlee\'s app with a token', old: [['a1', 'iOS']], neu: [['c3', 'SoftwareTokenActivated']], bad: true,
        cap: 'The rule stays silent because the count did not change, yet the attacker now holds jlee\'s only second factor. Comparing device IDs, not counts, catches this swap.' },
    ];
    const devBox = (d, cls) => Box(d[1], { w: 176, sub: `Id ${d[0]}`, cls, size: 12 });
    st({
      text: 'An attacker\'s own MFA method answers every future MFA prompt; in the [[ual]] the change is an `Update user.` record whose `StrongAuthenticationPhoneAppDetail` list gains a device[^ms0909]; pick a change.',
      title: 'Three changes to jlee\'s MFA devices (example values, field names from Microsoft\'s record)',
      state: { r: 0 },
      controls: [{ k: 'r', type: 'choice', label: 'Change', options: MFAREC.map((x, i) => [i, x.name]) }],
      calc: (s) => {
        const R = MFAREC[s.r], oldIds = R.old.map((d) => d[0]);
        const added = R.neu.filter((d) => !oldIds.includes(d[0])).map((d) => d[1]);
        return { nOld: R.old.length, nNew: R.neu.length, alert: R.neu.length > R.old.length ? 'ALERT' : 'no alert', added };
      },
      cap: (s) => MFAREC[s.r].cap,
      draw: (f, s) => {
        const R = MFAREC[s.r], oldIds = R.old.map((d) => d[0]);
        return H([
          V([T('OldValue', { size: 12, cls: 'dim' }), ...R.old.map((d) => devBox(d, R.neu.some((n) => n[0] === d[0]) ? '' : 'off'))], { gap: 6 }),
          Arrow({ len: 40 }),
          V([T('NewValue', { size: 12, cls: 'dim' }), ...R.neu.map((d) => devBox(d, oldIds.includes(d[0]) ? '' : (R.bad ? 'acc' : 'blu')))], { gap: 6 }),
        ], { gap: 10, align: 'top' });
      },
      art: {
        title: 'The check in Python: Microsoft\'s count rule, then a stricter ID comparison',
        lang: 'py',
        body: (s) => {
          const js = (L) => JSON.stringify(L.map(([id, tag]) => ({ Id: id, DeviceTag: tag }))).replace(/,"/g, ', "').replace(/":/g, '": ').replace(/\},\{/g, '}, {');
          const R = MFAREC[s.r];
          return `import json
old = json.loads('${js(R.old)}')
new = json.loads('${js(R.neu)}')

print(len(old), len(new))   # ${s.nOld} ${s.nNew}
print("ALERT" if len(new) > len(old) else "no alert")   # ${s.alert}
print([d["DeviceTag"] for d in new if d["Id"] not in [o["Id"] for o in old]])   # ${JSON.stringify(s.added).replace(/"/g, "'")}`;
        },
        hl: (s) => (MFAREC[s.r].bad && s.alert === 'no alert' ? [6] : [5]),
      },
      note: 'In Microsoft\'s real record the new entry has `DeviceName` NO_DEVICE, `DeviceToken` NO_DEVICE_TOKEN and `HashFunction` hmacsha1, and the record\'s `UserId` is a service principal (ServicePrincipal_ plus an ID) while the user\'s address is in `ObjectId`, so search `ObjectId`, not `UserId`, for the user[^ms0909].',
    });

    const SESS = [
      { name: 'Outlook on a phone', who: 'jlee', calls: [['/me/messages?$top=50', 22], ['/me/mailFolders/inbox/messages/delta', 8]] },
      { name: 'HR app syncing staff', who: 'hr-sync app', calls: [['/users?$select=displayName,department', 40], ['/groups/5b2c/members', 12]] },
      { name: 'Help desk checking jlee', who: 'mruiz (admin)', calls: [['/users/jlee@alder-county.example', 4], ['/directoryRoles', 2], ['/users/jlee@alder-county.example/authentication/methods', 2]] },
      { name: 'The attacker\'s script', who: 'jlee, 198.51.100.23', calls: [['/organization', 1], ['/subscribedSkus', 1], ['/users?$top=999', 6], ['/groups?$top=999', 3], ['/directoryRoles', 2], ['/roleManagement/directory/roleAssignments', 2], ['/servicePrincipals', 2], ['/oauth2PermissionGrants', 1], ['/sites?search=*', 4], ['/me/drive/root/children', 5], ['/me/messages?$top=100', 6]] },
    ];
    const kind = (uri) => {
      const u = uri.toLowerCase(), has = (...xs) => xs.some((x) => u.includes(x));
      if (has('/organization', '/subscribedskus')) return 'Tenant';
      if (has('/users', '/groups')) return 'Directory';
      if (has('/directoryroles', '/rolemanagement')) return 'Privilege';
      if (has('/applications', '/serviceprincipals', '/oauth2permissiongrants')) return 'Application';
      if (has('/sites', '/drive')) return 'Repository';
      if (has('/messages', '/mailfolders')) return 'Mailbox';
      return 'Other';
    };
    const KCLS = { Tenant: 'ink', Directory: '', Privilege: 'acc', Application: 'acc', Repository: 'blu', Mailbox: 'blu' };
    st({
      text: 'Each Graph request in the campaign looked ordinary; what stood out was one session touching tenant, directory, role, app, file and mailbox endpoints within half an hour, which is what Microsoft\'s hunting query counts[^ms0909]; pick a session.',
      title: 'Graph requests in one 30-minute window (example sessions)',
      state: { g: 3 },
      controls: [{ k: 'g', type: 'choice', label: 'Session', options: SESS.map((x, i) => [i, x.name]) }],
      calc: (s) => {
        const hits = SESS[s.g].calls.filter(([u]) => kind(u) !== 'Other');
        const req = hits.reduce((a, [, n]) => a + n, 0), cats = new Set(hits.map(([u]) => kind(u))).size, paths = new Set(hits.map(([u]) => u.toLowerCase().split('?')[0])).size;
        return { req, cats, paths, alert: req >= 10 && cats >= 3 && paths >= 6 ? 'ALERT' : 'no alert' };
      },
      cap: (s) => `${SESS[s.g].who}: ${s.req} requests in ${s.cats} ${s.cats === 1 ? 'category' : 'categories'} over ${s.paths} distinct paths, so the query says **${s.alert}**. ` + (s.alert === 'ALERT' ? 'Microsoft\'s thresholds are at least 10 requests, 3 categories and 6 paths from one identity and IP address in 30 minutes.' : 'Ordinary clients stay inside one or two categories.'),
      draw: (f, s) => Table([['Path under /v1.0', 'Calls', 'Category'], ...SESS[s.g].calls.map(([u, n]) => [{ s: u.replace('jlee@alder-county.example', 'jlee@…').replace('/directory/', '/…/').replace('displayName,department', '…'), mono: true }, String(n), { s: kind(u), cls: KCLS[kind(u)] }])], { colW: [270, 50, 100], size: 12 }),
      art: {
        title: 'Microsoft\'s hunting thresholds, in Python (live)',
        lang: 'py',
        body: (s) => `session = [
${SESS[s.g].calls.map(([u, n]) => `    ("${u}", ${n}),`).join('\n')}
]

def kind(uri):
    u = uri.lower()
    if "/organization" in u or "/subscribedskus" in u: return "Tenant"
    if "/users" in u or "/groups" in u: return "Directory"
    if "/directoryroles" in u or "/rolemanagement" in u: return "Privilege"
    if "/applications" in u or "/serviceprincipals" in u or "/oauth2permissiongrants" in u: return "Application"
    if "/sites" in u or "/drive" in u: return "Repository"
    if "/messages" in u or "/mailfolders" in u: return "Mailbox"
    return "Other"

hits = [(u, n) for u, n in session if kind(u) != "Other"]
requests = sum(n for u, n in hits)
categories = {kind(u) for u, n in hits}
paths = {u.lower().split("?")[0] for u, n in hits}
print(requests, len(categories), len(paths))   # ${s.req} ${s.cats} ${s.paths}
print("ALERT" if requests >= 10 and len(categories) >= 3 and len(paths) >= 6 else "no alert")   # ${s.alert}`,
        hl: (s) => { const n = SESS[s.g].calls.length; return [n + 17, n + 18]; },
      },
      note: 'Microsoft\'s KQL runs on the `GraphAPIAuditEvents` table and checks categories in the order shown, so a path under /users that reads mail counts as Directory. Graph activity logs exist only if they were turned on beforehand (see the audit chapter). The slow copying that followed, and why a per-hour volume alert misses it, is shown in [[@identity]].',
    });
    q({
      q: 'Alder County\'s analyst sees an `Update user.` record that adds a software token to jlee\'s account, 20 minutes after a sign-in from an unmanaged device at a hosting provider. jlee says she added nothing. What comes first?',
      choices: ['Watch her mailbox for a volume alert before acting', 'Revoke her sessions, remove the unknown method, reset her password and re-register her methods after verifying her identity', 'Reset her password; the token goes away with it'],
      a: 1,
      why: 'Microsoft\'s guidance for confirmed compromises is to revoke sessions and refresh tokens, reset credentials, remove attacker-registered methods and require secure re-registration[^ms0909].',
      hints: ['The campaign deliberately stays under volume alerts.', '', 'A password reset does not remove registered MFA methods.'],
    });

    // ================================================================ 4
    ch('AWS IAM: who may do what');
    const BUCKET = 'arn:aws:s3:::alder-county-records';
    const POLICY = `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadRecords",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": ["${BUCKET}",
                   "${BUCKET}/*"]
    },
    {
      "Sid": "UploadScans",
      "Effect": "Allow",
      "Action": "s3:PutObject",
      "Resource": "${BUCKET}/scans/*"
    },
    {
      "Sid": "CountyNetworkOnly",
      "Effect": "Deny",
      "Action": "*",
      "Resource": "*",
      "Condition": {
        "NotIpAddress": {"aws:SourceIp": "203.0.113.0/24"}
      }
    }
  ]
}`;
    const EL = [
      { k: 'Version', lines: [1], s: '"2012-10-17" is the current version of the policy language, a fixed string rather than a date to update[^iamversion].' },
      { k: 'Sid', lines: [4, 11, 17], s: 'An optional name for each statement, so people and tools can refer to it.' },
      { k: 'Effect', lines: [5, 12, 18], s: 'Allow or Deny. A matching Deny always wins[^iameval].' },
      { k: 'Action', lines: [6, 13, 19], s: 'API operations written as service:Name. `*` and `?` are wildcards, and case does not matter: `s3:getobject` is the same as `s3:GetObject`[^iamaction].' },
      { k: 'Resource', lines: [7, 8, 14, 20], s: 'The [[arn|ARNs]] the statement covers: the bucket itself for listing, and `bucket/*` for the objects in it.' },
      { k: 'Condition', lines: [21, 22], s: 'Extra tests on the request. Here: deny everything unless the request comes from the county\'s address range, the pattern AWS publishes as an example[^denyip].' },
    ];
    st({
      text: 'An [[iam]] policy is a JSON document of statements; each statement allows or denies a list of actions on a list of resources, optionally only under conditions[^iamaction][^iameval]; pick an element.',
      title: 'The records-clerk role\'s policy (example)',
      state: { e: 3 },
      controls: [{ k: 'e', type: 'choice', label: 'Element', options: EL.map((x, i) => [i, x.k]) }],
      cap: (s) => EL[s.e].s,
      draw: (f, s) => Table([['Element', 'In this policy'], ...EL.map((x, i) => [{ s: x.k, mono: true, set: ['e', i], cls: i === s.e ? 'acc' : '' }, { s: ['2012-10-17', 'ReadRecords, UploadScans, CountyNetworkOnly', 'Allow, Allow, Deny', 's3:GetObject, s3:ListBucket, s3:PutObject, *', 'the bucket, its objects, scans/*, *', 'NotIpAddress aws:SourceIp'][i], set: ['e', i] }])], { colW: [100, 300] }),
      art: { title: 'records-clerk-policy.json (example)', lang: 'json', body: POLICY, hl: (s) => EL[s.e].lines },
    });

    const STMTS = [
      { sid: 'ReadRecords', eff: 'Allow', act: ['s3:GetObject', 's3:ListBucket'], res: [BUCKET, BUCKET + '/*'], lines: [4, 5, 6, 7, 8] },
      { sid: 'UploadScans', eff: 'Allow', act: ['s3:PutObject'], res: [BUCKET + '/scans/*'], lines: [11, 12, 13, 14] },
      { sid: 'CountyNetworkOnly', eff: 'Deny', act: ['*'], res: ['*'], notIp: '203.0.113.', lines: [17, 18, 19, 20, 21, 22] },
    ];
    const glob = (p, v, ci) => new RegExp('^' + p.replace(/[.+^$()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', ci ? 'i' : '').test(v);
    const evalReq = (act, res, ip) => {
      const hits = STMTS.filter((x) => x.act.some((p) => glob(p, act, true)) && x.res.some((p) => glob(p, res, false)) && !(x.notIp && ip.startsWith(x.notIp)));
      const deny = hits.find((x) => x.eff === 'Deny'), allow = hits.find((x) => x.eff === 'Allow');
      return deny ? { d: 'Denied', how: 'explicit Deny', by: deny } : allow ? { d: 'Allowed', how: 'Allow', by: allow } : { d: 'Denied', how: 'implicit deny', by: null };
    };
    const ACTS = ['s3:GetObject', 's3:PutObject', 's3:DeleteObject', 's3:ListBucket'];
    const KEYS = ['scans/permit-0412.pdf', 'payroll/2026-11.csv'];
    const IPS = [['203.0.113.40', '203.0.113.40 (county office)'], ['198.51.100.23', '198.51.100.23 (elsewhere)']];
    st({
      text: 'AWS denies every request unless a statement allows it, and a matching Deny beats any Allow; set a request and see which statement decides[^iameval].',
      title: 'Is this request allowed? (example policy above)',
      state: { act: 's3:GetObject', key: 'payroll/2026-11.csv', ip: '203.0.113.40' },
      controls: [
        { k: 'act', type: 'choice', label: 'Action', options: ACTS.map((a) => [a, a]) },
        { k: 'key', type: 'choice', label: 'Object', options: KEYS.map((k) => [k, k]) },
        { k: 'ip', type: 'choice', label: 'From', options: IPS },
      ],
      calc: (s) => {
        const res = s.act === 's3:ListBucket' ? BUCKET : `${BUCKET}/${s.key}`;
        const r = evalReq(s.act, res, s.ip);
        return { res, dec: r.d, how: r.how, sid: r.by ? r.by.sid : 'none' };
      },
      cap: (s) => (s.how === 'explicit Deny'
        ? `Statement CountyNetworkOnly matches because ${s.ip} is outside 203.0.113.0/24, so \`${s.act}\` is **denied**, whatever the Allow statements say.`
        : s.how === 'Allow'
          ? `Statement ${s.sid} allows \`${s.act}\` on \`${s.res}\`, and no Deny matches: **allowed**.`
          : `No statement allows \`${s.act}\` on \`${s.res}\`, so the request is **denied** by default (an implicit deny).`),
      draw: (f, s) => Stages([
        { s: 'Any Deny matches?', sub: s.how === 'explicit Deny' ? 'yes: CountyNetworkOnly' : 'no', cls: s.how === 'explicit Deny' ? 'acc' : '' },
        { s: 'Any Allow matches?', sub: s.how === 'explicit Deny' ? 'not checked' : s.how === 'Allow' ? `yes: ${s.sid}` : 'no', cls: s.how === 'explicit Deny' ? 'off' : s.how === 'Allow' ? 'blu' : 'acc' },
        { s: s.dec, sub: s.how, cls: s.dec === 'Allowed' ? 'blu' : 'acc' },
      ], { bw: 128 }),
      art: { title: 'records-clerk-policy.json (the deciding statement is highlighted)', lang: 'json', body: POLICY, hl: (s) => { const x = STMTS.find((y) => y.sid === s.sid); return x ? x.lines : []; } },
      note: 'Listing a bucket (`s3:ListBucket`) is checked against the bucket\'s ARN; reading or writing a file is checked against the object\'s ARN, `bucket/key`. Inside one account, an Allow in the bucket\'s own policy can also grant access[^iameval].',
    });

    const CHAIN = [
      ['Explicit Deny anywhere?', 'Any matching Deny in any policy type ends the evaluation with Deny.'],
      ['Resource control policies', 'Organization-wide limits on what may be done to the account\'s resources; without an Allow here, the answer is Deny.'],
      ['Service control policies', 'Organization-wide limits on what the account\'s users and roles may do.'],
      ['Resource-based policy', 'A bucket or key policy. In the same account, an Allow here that names the caller can be enough.'],
      ['Identity-based policies', 'The policies attached to the user or role, like the one above. No Allow means an implicit deny.'],
      ['Permissions boundary', 'An optional ceiling on what the role\'s own policies can grant.'],
      ['Session policy', 'An optional further limit passed when the role session was created.'],
      ['Allow', 'Every layer allowed the request and nothing denied it.'],
    ];
    st({
      text: 'In a full AWS account the same logic runs across several policy types: organization policies, permissions boundaries and session policies can only narrow what identity and resource policies grant, and a Deny in any of them ends the evaluation[^iameval].',
      title: 'The order AWS checks for a request within one account',
      frames: CHAIN.map(([nm, d], i) => ({ cap: `${nm}: ${d}${i === 0 || i === 7 ? '[^iameval]' : ''}`, hl: i === 0 ? [2] : i === 7 ? [0, 1] : [] })),
      draw: (f) => Stages(CHAIN.map(([nm]) => nm), { on: f, done: true, bw: 96, perRow: 4, gap: 18 }),
      art: {
        title: 'AWS IAM User Guide, the summary of the evaluation logic',
        lang: 'text',
        body: 'By default, all requests are implicitly denied with the exception of the AWS account root user, which has full access.\nRequests must be explicitly allowed by a policy or set of policies following the evaluation logic below to be allowed.\nAn explicit deny overrides an explicit allow.',
      },
    });
    q({
      q: 'A developer attaches a second policy to the records-clerk role: Allow `s3:*` on every resource. A clerk working from home at 198.51.100.23 tries to download payroll/2026-11.csv. What happens?',
      choices: ['Allowed, because the new policy allows everything', 'Denied, because CountyNetworkOnly still matches and a Deny overrides any Allow', 'Allowed only for files under scans/'],
      a: 1,
      why: 'An explicit Deny in any applicable policy overrides every Allow[^iameval]; the broad Allow only matters for requests from 203.0.113.0/24.',
      hints: ['Adding an Allow cannot cancel a Deny.', '', 'The scans/ limit applies to uploads, and the Deny matches first anyway.'],
    });

    // ================================================================ 5
    ch('Public storage');
    st({
      text: 'An [[s3]] bucket\'s files become readable by anyone when a bucket policy grants `"Principal": "*"` (or, where [[s3acl|ACLs]] are still on, an ACL grants AllUsers) and no [[bpa]] setting at the organization, account or bucket level blocks it[^s3bpa]; switch the settings.',
      title: 'Can an anonymous visitor download alder-county-records/payroll/2026-11.csv? (example)',
      state: { acct: false, bkt: false, pol: true },
      controls: [
        { k: 'pol', type: 'toggle', label: 'An admin attaches a public-read bucket policy' },
        { k: 'acct', type: 'toggle', label: 'Block Public Access on for the account' },
        { k: 'bkt', type: 'toggle', label: 'Block Public Access on for the bucket' },
      ],
      calc: (s) => {
        const blocked = s.pol && (s.acct || s.bkt);
        return { blocked, pub: s.pol && !blocked, code: s.pol && !blocked ? '200' : '403' };
      },
      cap: (s) => (!s.pol
        ? 'Without a policy that names `"*"` or a public ACL, an anonymous request is denied (403). Buckets have always been private by default[^s3notice].'
        : s.blocked
          ? `The \`PutBucketPolicy\` call is rejected with AccessDenied (HTTP 403)[^s3403], because the BlockPublicPolicy setting on the ${s.acct && s.bkt ? 'account and the bucket' : s.acct ? 'account' : 'bucket'} refuses public policies[^s3bpa]. The file stays private.`
          : 'The policy is saved and anyone on the internet can download the file (200), without signing in. AWS applies the most restrictive of the organization, account and bucket settings; here no organization policy applies and both others are off[^s3bpa].'),
      draw: (f, s) => Stages([
        { s: 'PutBucketPolicy', sub: s.pol ? 'Principal "*"' : 'not attempted', cls: s.pol ? '' : 'off' },
        { s: 'Block Public Access', sub: s.acct || s.bkt ? 'rejects it' : 'off', cls: !s.pol ? 'off' : s.blocked ? 'blu' : 'acc' },
        { s: `Anonymous GET: ${s.code}`, sub: s.pub ? 'file served' : 'denied', cls: s.pub ? 'acc' : 'blu' },
      ], { bw: 128 }),
      art: {
        title: 'The public policy and the anonymous request',
        lang: 'sh',
        body: (s) => `# public-read.json: anyone ("*") may read every object
# {"Version": "2012-10-17", "Statement": [{"Effect": "Allow", "Principal": "*",
#   "Action": "s3:GetObject", "Resource": "arn:aws:s3:::alder-county-records/*"}]}
aws s3api put-bucket-policy --bucket alder-county-records --policy file://public-read.json
#   -> ${!s.pol ? '(not run)' : s.blocked ? 'An error occurred (AccessDenied) ... because public policies are prevented by the BlockPublicPolicy setting in S3 Block Public Access.' : 'accepted'}

# anyone, no credentials:
curl -s -o /dev/null -w "%{http_code}\\n" https://alder-county-records.s3.amazonaws.com/payroll/2026-11.csv
#   -> ${s.code}`,
        hl: (s) => (s.pub ? [7, 8] : s.blocked ? [3, 4] : [7, 8]),
      },
      note: 'Turning Block Public Access on later does not delete a public policy: RestrictPublicBuckets then stops anonymous access, and turning the setting off again makes the bucket public again[^s3bpa].',
    });

    st({
      text: 'In Azure Blob Storage, anonymous reads need two switches: the storage account must allow anonymous access, and the container\'s access level must be Blob or Container; Container also lets anyone list every file[^azanon]; set both.',
      title: 'What an anonymous visitor can do in the scans container (example)',
      state: { acct: true, lvl: 'blob' },
      controls: [
        { k: 'acct', type: 'toggle', label: 'Storage account allows anonymous access (AllowBlobPublicAccess)' },
        { k: 'lvl', type: 'choice', label: 'Container access level', options: [['private', 'Private'], ['blob', 'Blob'], ['container', 'Container']] },
      ],
      calc: (s) => ({ read: s.acct && s.lvl !== 'private', list: s.acct && s.lvl === 'container' }),
      cap: (s) => (!s.acct
        ? 'The account setting overrides every container: with anonymous access disallowed, no container can be read without credentials[^azanon].'
        : s.lvl === 'private'
          ? 'The account allows it, but the container is Private (the default for new containers), so every request still needs authorization[^azanon].'
          : s.lvl === 'blob'
            ? 'Anyone who knows or guesses a file\'s URL can read it, but cannot list the container to find the others[^azanon].'
            : 'Anyone can list every file in the container and read each one: a scraper needs only the account and container names[^azanon].'),
      draw: (f, s) => Table([['Without signing in', 'Possible?'],
        ['Read a file by its URL', { s: s.read ? 'yes' : 'no', cls: s.read ? 'acc' : 'blu' }],
        ['List every file in the container', { s: s.list ? 'yes' : 'no', cls: s.list ? 'acc' : 'blu' }]], { colW: [240, 100] }),
      art: {
        title: 'Two anonymous requests (no Authorization header)',
        lang: 'sh',
        body: (s) => `# read one file
curl "https://aldercountyrecords.blob.core.windows.net/scans/permit-0412.pdf"
#   -> ${s.read ? 'the file' : 'refused'}

# list the container (List Blobs)
curl "https://aldercountyrecords.blob.core.windows.net/scans?restype=container&comp=list"
#   -> ${s.list ? 'an XML list of every file' : 'refused'}`,
        hl: (s) => [...(s.read ? [1, 2] : []), ...(s.list ? [5, 6] : [])],
      },
    });

    const DEF = [
      { t: '2018', s: 'AWS adds S3 Block Public Access', sub: 'Buckets were already private by default' },
      { t: '2021', s: 'AWS adds the option to disable S3 ACLs', sub: 'Access then comes from policies only' },
      { t: 'Apr 2023', s: 'New S3 buckets: Block Public Access on, ACLs off', sub: 'From April 5, in all Regions by April 28; existing buckets unchanged' },
      { t: 'Nov 2023', s: 'New Azure storage accounts disallow anonymous access', sub: 'Portal from September; APIs, CLI and templates from November; existing accounts unchanged' },
      { t: 'Today', s: 'Older buckets and accounts keep their old settings', sub: 'They need an audit' },
    ];
    st({
      text: 'Both providers now create storage closed to anonymous access, but the 2023 changes applied only to new buckets and storage accounts, so older ones still need checking[^s3default][^azdefault].',
      title: 'Secure defaults for cloud storage',
      frames: DEF.map((e, i) => ({ cap: [
        'AWS added Block Public Access in 2018; S3 buckets and objects had always been private by default[^s3notice].',
        'In 2021 AWS let bucket owners turn ACLs off and rely on IAM policies instead[^s3notice].',
        'The two settings became the default for every new bucket, however it is created; the rollout began April 5, 2023 and covered all Regions by April 28[^s3default].',
        'Azure made the same change for new storage accounts: from September 2023 in the portal and from November 2023 for APIs, CLI and templates[^azdefault].',
        'Neither change touched existing buckets or accounts, so a bucket made in 2019 keeps whatever it had[^s3default][^azdefault].',
      ][i], hl: i === 4 ? [0, 1, 2, 3, 4, 5] : [] })),
      draw: (f) => Timeline(DEF, { upto: f, on: f, width: 420 }),
      art: {
        title: 'Checking existing storage (example names)',
        lang: 'sh',
        body: '# AWS: account-wide, then per bucket; all four settings should be true\naws s3control get-public-access-block --account-id 111122223333\naws s3api get-public-access-block --bucket alder-county-records\n\n# Azure: is anonymous access allowed on the storage account?\naz storage account show --name aldercountyrecords --query allowBlobPublicAccess',
      },
      note: 'AWS Security Hub control S3.8 checks that all four Block Public Access settings are on for each bucket[^s3bpa].',
    });
    q({
      q: 'A bucket from 2019 has a public bucket policy. An admin turns on all four Block Public Access settings for the account. A month later a contractor turns them off to fix an unrelated upload error. What happens to the files?',
      choices: ['They stay private: the public policy was deleted when the block went on', 'They become public again, because the block never removed the policy', 'They stay private, because buckets are private by default since 2023'],
      a: 1,
      why: 'Block Public Access does not alter existing policies or ACLs, so removing it makes a bucket with a public policy public again[^s3bpa].',
      hints: ['Block Public Access never edits or deletes policies.', '', 'The 2023 default applies to new buckets and does not override an explicit public policy.'],
    });

    // ================================================================ 6
    ch('Audit logs: what was recorded, and for how long');
    const RET = [
      ['Graph activity logs (not exported)', 0, 'entraret'],
      ['Entra sign-ins (Free)', 7, 'entraret'],
      ['Entra sign-ins (P1 or P2)', 30, 'entraret'],
      ['CloudTrail Event history', 90, 'cthistory'],
      ['UAL (Audit Standard)', 180, 'auditret'],
      ['UAL (Audit Premium, E5)', 365, 'auditret'],
      ['Snowflake LOGIN_HISTORY', 365, 'sflogin'],
    ];
    st({
      text: 'Each cloud log keeps records for a fixed time unless you export it, so an intrusion found weeks later can no longer be traced in the shorter logs[^entraret][^auditret][^cthistory]; drag the age of the first attacker sign-in.',
      title: 'Default retention in days, against the age of the evidence',
      state: { d: 45 },
      controls: [{ k: 'd', type: 'range', min: 1, max: 400, step: 1, label: 'First attacker sign-in', fmt: (v) => v + ' days ago' }],
      calc: (s) => ({ kept: RET.filter((r) => r[1] >= s.d).length }),
      cap: (s) => {
        const gone = RET.filter((r) => r[1] < s.d).map((r) => r[0]);
        const list = gone.length > 1 ? gone.slice(0, -1).join(', ') + ' and ' + gone[gone.length - 1] : gone[0];
        return (s.kept === 0 ? `A sign-in ${s.d} days ago is gone from all ${RET.length} logs.` : `A sign-in ${s.d} days ago is still in ${s.kept} of these ${RET.length} logs` + (gone.length ? `; it is gone from ${list}.` : '.')) + ' A CloudTrail trail or an export to your own storage keeps records for as long as you pay to store them[^ctfaq].';
      },
      draw: (f, s) => Bars(RET.map(([label, v]) => ({ label, v: Math.max(v, 1), text: v === 0 ? '0' : String(v), cls: v >= s.d ? 'blu' : 'off' })), { max: 400, width: 160 }),
      art: {
        title: 'The same check in Python (live)',
        lang: 'py',
        body: (s) => `age = ${s.d}       # days since the attacker's first sign-in
KEEP = {${RET.map(([l, v]) => `"${l}": ${v}`).join(',\n        ')}}
print(sum(days >= age for days in KEEP.values()), "of", len(KEEP))   # ${s.kept} of ${RET.length}`,
        hl: [0],
      },
      note: 'Graph activity logs are collected only after an administrator turns them on in diagnostic settings and sends them to storage or an analytics tool[^entraret]. Audit Premium keeps Entra, Exchange, SharePoint and OneDrive records for one year for users with E5-level licenses; other users get 180 days[^auditret].',
    });

    const S0558 = [
      { t: 'Jun 2023', s: 'A federal agency sees MailItemsAccessed events from an unexpected app', sub: 'The AppId did not normally read mail there' },
      { t: 'Jun 2023', s: 'It reports to Microsoft and CISA', sub: 'Microsoft finds forged tokens' },
      { t: 'Jul 12', s: 'CISA and FBI advisory AA23-193A', sub: 'No other log they knew of would have shown it' },
      { t: 'Jul 19', s: 'Microsoft widens logging for standard licenses', sub: 'From September 2023; retention from 90 to 180 days' },
      { t: 'Today', s: 'MailItemsAccessed is on by default for E3 and E5 users', sub: 'Single-message reads are grouped per 2 minutes, with message IDs' },
    ];
    st({
      text: 'In June 2023 a federal agency caught a China-based group, which Microsoft calls Storm-0558[^msrc0558], reading its Exchange Online mail because it logged `MailItemsAccessed`, then a premium-license event; Microsoft made it standard soon after[^aa23193a][^mslog23].',
      title: 'Storm-0558 and the log that caught it',
      frames: [
        { cap: 'The agency saw `MailItemsAccessed` events whose `AppId` did not normally access mailbox items in its environment[^aa23193a].', hl: [1] },
        { cap: 'Microsoft found that the actors had forged tokens with an acquired Microsoft account (MSA) consumer key; only Microsoft could fix that[^aa23193a].', hl: [] },
        { cap: 'CISA and the FBI wrote that they were "not aware of other audit logs or events that would have detected this activity"[^aa23193a].', hl: [] },
        { cap: 'Microsoft moved email-access logs and more than 30 other event types from Audit Premium to Audit Standard, and raised standard retention to 180 days[^mslog23].', hl: [] },
        { cap: 'Today `MailItemsAccessed` is part of Audit Standard and on by default for E3 and E5 users; reads of single messages are grouped into one record per 2 minutes, each with its `InternetMessageId`[^mia].', hl: [2] },
      ],
      draw: (f) => Timeline(S0558, { upto: f, on: f, width: 420 }),
      art: {
        title: 'Exchange Online PowerShell: single-message reads by one user (from Microsoft\'s guide)',
        lang: 'sh',
        body: 'Search-UnifiedAuditLog -StartDate 06/01/2023 -EndDate 06/30/2023 -UserIds jlee@alder-county.example `\n  -Operations MailItemsAccessed -ResultSize 1000 |\n  Where {$_.AuditData -like \'*"MailAccessType","Value":"Bind"*\'}',
      },
    });

    const UAL = [
      ['CreationTime', '"2026-09-05T03:14:22"', 'When the record was generated, in UTC (the field has no Z, but it is UTC)[^ualschema].'],
      ['Operation', '"FileDownloaded"', 'What happened. FileDownloaded: a user downloaded a document from SharePoint or OneDrive[^ualschema].'],
      ['RecordType', '6', 'The record\'s family: 6 is SharePointFileOperation, which adds the file fields below[^ualschema].'],
      ['UserId', '"jlee@alder-county.example"', 'The UPN of the account that acted. With a stolen session this is the victim, not the attacker[^ualschema].'],
      ['ClientIP', '"198.51.100.23"', 'The address of the device that acted. For some services it is the address of a Microsoft app acting for the user, so compare it with sign-ins[^ualschema].'],
      ['Workload', '"SharePoint"', 'The Microsoft 365 service where the activity happened[^ualschema].'],
      ['UserAgent', '"python-httpx/0.28.1"', 'Whatever the client says it is. Microsoft saw python-httpx in this campaign, but warns that the user agent alone is not proof[^ms0909].'],
      ['ObjectId', '"https://aldercounty.sharepoint.com/sites/Finance/Shared Documents/2027 draft budget.xlsx"', 'The full path of the file: SiteUrl, SourceRelativeUrl and SourceFileName joined[^ualschema].'],
    ];
    st({
      text: 'Every [[ual|Unified Audit Log]] record shares common fields (when, who, from which address, which service, what happened) and adds fields for its service; for a SharePoint download the file path and the user agent tell most of the story[^ualschema]; pick a field.',
      title: 'One UAL record from a paced collection (example values, real field names)',
      state: { u: 6 },
      controls: [{ k: 'u', type: 'choice', label: 'Field', options: UAL.map((x, i) => [i, x[0]]) }],
      cap: (s) => UAL[s.u][2],
      draw: (f, s) => Table([['Field', 'Value'], ...UAL.map(([k, v], i) => [{ s: k, mono: true, set: ['u', i], cls: i === s.u ? 'acc' : '' }, { s: v.length > 44 ? '…' + v.slice(v.indexOf('/Shared'), -1) : v.replace(/"/g, ''), mono: true, set: ['u', i] }])], { colW: [120, 300], size: 11.5 }),
      art: {
        title: 'The record as the Management Activity API returns it (trimmed)',
        lang: 'json',
        body: '{\n  "CreationTime": "2026-09-05T03:14:22",\n  "Operation": "FileDownloaded",\n  "RecordType": 6,\n  "UserType": 0,\n  "Workload": "SharePoint",\n  "UserId": "jlee@alder-county.example",\n  "ClientIP": "198.51.100.23",\n  "ObjectId": "https://aldercounty.sharepoint.com/sites/Finance/Shared Documents/2027 draft budget.xlsx",\n  "EventSource": "SharePoint",\n  "ItemType": "File",\n  "UserAgent": "python-httpx/0.28.1",\n  "SiteUrl": "https://aldercounty.sharepoint.com/sites/Finance/",\n  "SourceRelativeUrl": "Shared Documents",\n  "SourceFileName": "2027 draft budget.xlsx",\n  "SourceFileExtension": "xlsx"\n}',
        hl: (s) => [[1], [2], [3], [6], [7], [5], [11], [8, 12, 13, 14]][s.u],
      },
      note: 'UserType 0 means a regular user without admin rights[^ualschema].',
    });

    const CT = [
      ['userIdentity', 'Who: the IAM user (here jlee), with the account ID and ARN[^ctrecord].', [2, 3, 4, 5, 6, 7, 8]],
      ['eventTime', 'When, in UTC[^ctrecord].', [9]],
      ['eventSource, eventName', 'Which service and which call: signin.amazonaws.com, ConsoleLogin[^ctrecord].', [10, 11]],
      ['sourceIPAddress', 'Where the request came from[^ctrecord].', [13]],
      ['responseElements', 'How it ended: Success or Failure[^ctsignin].', [16, 17, 18]],
      ['MFAUsed', 'Whether MFA was used for this console sign-in: "No" here[^ctsignin].', [21]],
      ['eventType', 'AwsConsoleSignIn for console sign-ins; AwsApiCall for API calls[^ctrecord].', [25]],
    ];
    st({
      text: 'An [[cloudtrail]] record answers who (`userIdentity`), what (`eventSource`, `eventName`), when (`eventTime`), from where (`sourceIPAddress`) and how it ended (`responseElements` or `errorCode`); a console sign-in also says whether MFA was used[^ctrecord][^ctsignin]; pick a field.',
      title: 'A console sign-in without MFA (AWS\'s example record, Alder names)',
      state: { c: 5 },
      controls: [{ k: 'c', type: 'choice', label: 'Field', options: CT.map((x, i) => [i, x[0]]) }],
      cap: (s) => CT[s.c][1],
      draw: (f, s) => Stages(CT.map((x, i) => ({ s: x[0], cls: i === s.c ? 'acc' : '', set: ['c', i] })), { bw: 124, perRow: 3, gap: 14 }),
      art: {
        title: 'CloudTrail record, eventVersion 1.08 (example values)',
        lang: 'json',
        body: '{\n  "eventVersion": "1.08",\n  "userIdentity": {\n    "type": "IAMUser",\n    "principalId": "EXAMPLE6E4XEGITWATV6R",\n    "arn": "arn:aws:iam::111122223333:user/jlee",\n    "accountId": "111122223333",\n    "userName": "jlee"\n  },\n  "eventTime": "2026-12-12T03:12:40Z",\n  "eventSource": "signin.amazonaws.com",\n  "eventName": "ConsoleLogin",\n  "awsRegion": "us-east-1",\n  "sourceIPAddress": "198.51.100.23",\n  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0",\n  "requestParameters": null,\n  "responseElements": {\n    "ConsoleLogin": "Success"\n  },\n  "additionalEventData": {\n    "MobileVersion": "No",\n    "MFAUsed": "No"\n  },\n  "eventID": "e1bf1000-86a4-4a78-81d7-EXAMPLE83102",\n  "readOnly": false,\n  "eventType": "AwsConsoleSignIn",\n  "managementEvent": true,\n  "recipientAccountId": "111122223333"\n}',
        hl: (s) => CT[s.c][2],
      },
      note: 'Hunting rule of thumb: successful `ConsoleLogin` events with `"MFAUsed": "No"` show IAM users who can sign in with a password alone, the Snowflake mistake in AWS form.',
    });

    const OBJ = ['payroll/2026-11.csv', 'payroll/2026-10.csv', 'hr/background-checks.xlsx'];
    st({
      text: 'CloudTrail records management events such as `ListBuckets` by default, but reads and writes of files, such as `GetObject`, are [[dataevents|data events]] that a trail records only if you turn them on[^ctfaq][^cthistory]; switch S3 data events on.',
      title: 'What the trail shows when stolen role keys list buckets and copy files (example)',
      state: { de: false },
      controls: [{ k: 'de', type: 'toggle', label: 'S3 data events on for this trail' }],
      cap: (s) => (s.de
        ? 'With data events on, every `GetObject` appears with the bucket and object key, so the county can list exactly which files left. Data events cost extra and are off by default[^ctfaq].'
        : 'With only management events, the trail shows that the role listed every bucket, and nothing about the files it then copied.'),
      draw: (f, s) => Table([['Time (UTC)', 'eventName', 'Recorded?'],
        ['03:12:40', 'ListBuckets', { s: 'yes (management)', cls: 'blu' }],
        ...OBJ.map((o, i) => [`03:12:${52 + i}`, { s: `GetObject ${o}`, mono: true }, { s: s.de ? 'yes (data)' : 'no', cls: s.de ? 'blu' : 'acc' }]),
        ['03:13 to 04:40', 'GetObject x 1,412 more', { s: s.de ? 'yes (data)' : 'no', cls: s.de ? 'blu' : 'acc' }],
      ], { colW: [100, 230, 110], size: 12 }),
      art: {
        title: 'Trail records, one line each (fields from the CloudTrail record; example values)',
        lang: 'log',
        body: (s) => ['2026-12-12T03:12:40Z eventSource=s3.amazonaws.com eventName=ListBuckets userIdentity.arn=arn:aws:sts::111122223333:assumed-role/web-proxy-role/i-0a1b2c3d4e5f60789 sourceIPAddress=198.51.100.23']
          .concat(s.de ? OBJ.map((o, i) => `2026-12-12T03:12:${52 + i}Z eventSource=s3.amazonaws.com eventName=GetObject requestParameters.key=${o} sourceIPAddress=198.51.100.23`) : ['(no GetObject records: S3 data events are off)']).join('\n'),
        hl: (s) => (s.de ? [1, 2, 3] : [1]),
      },
      note: 'The free Event history shows only management events from the last 90 days; data events appear only in a trail or event data store that you configure[^cthistory].',
    });
    q({
      q: 'On day 60, Alder County learns that an attacker signed in to a staff account on day 0 and downloaded SharePoint files on day 2. The county has Entra ID P1 and Audit Standard and never exported its logs. Which records can still show the downloads?',
      choices: ['Entra ID sign-in logs', 'Unified Audit Log FileDownloaded records', 'Graph activity logs'],
      a: 1,
      why: 'Audit Standard keeps UAL records for 180 days[^auditret]. Entra sign-ins with P1 last 30 days, and Graph activity logs are not kept unless they were exported[^entraret].',
      hints: ['P1 keeps sign-ins for 30 days.', '', 'Graph activity logs are kept only if routed to storage beforehand.'],
    });

    // ================================================================ 7
    ch('Snowflake 2024: stolen passwords, no MFA');
    const SF = [
      { t: 'Nov 2020', s: 'Earliest infostealer infection behind a stolen credential' },
      { t: 'Apr 2024', s: 'Mandiant investigates the first victim', sub: 'Credentials from infostealer malware; no MFA on the account' },
      { t: 'May 22', s: 'A broader campaign; Mandiant contacts Snowflake' },
      { t: 'May 30', s: 'Snowflake publishes detection and hardening guidance' },
      { t: 'Jun 10', s: 'Mandiant report: about 165 organizations notified', sub: 'All of them potentially exposed' },
      { t: 'Oct 2024', s: 'MFA enforced by default in new Snowflake accounts', sub: 'For human users' },
      { t: '2025-2026', s: 'Phase-out of password-only sign-ins', sub: 'Most accounts; final phase estimated for August to October 2026' },
    ];
    st({
      text: 'In 2024 a financially motivated group, UNC5537, signed in to Snowflake customers\' accounts with passwords stolen by [[infostealer]] malware, copied their data and tried to extort them; Mandiant found no breach of Snowflake\'s own systems[^unc5537].',
      title: 'The Snowflake customer thefts',
      frames: [
        { cap: 'Most of the credentials came from old infostealer infections; the earliest Mandiant found dated from November 2020[^unc5537].', hl: [1] },
        { cap: 'In April 2024 Mandiant traced a victim\'s stolen database records to its Snowflake account, accessed with an infostealer credential and no MFA[^unc5537].', hl: [0] },
        { cap: 'On May 22, 2024 Mandiant found a broader campaign and contacted Snowflake[^unc5537].', hl: [] },
        { cap: 'Snowflake published detection and hardening guidance on May 30[^unc5537].', hl: [] },
        { cap: 'By June 10, Mandiant and Snowflake had notified about 165 potentially exposed organizations; at least 79.7% of the accounts used had earlier credential exposure[^unc5537].', hl: [] },
        { cap: 'Snowflake made MFA mandatory by default for human users in accounts created from October 2024[^sfmfa24].', hl: [0] },
        { cap: 'Snowflake then began phasing out password-only sign-ins in most accounts (not reader or trial accounts), with a final phase estimated for August to October 2026 that can be extended for some accounts[^sfrollout].', hl: [0, 1, 2] },
      ],
      draw: (f) => Timeline(SF, { upto: f, on: f, width: 420 }),
      art: {
        title: 'Mandiant (2024): the three reasons the campaign succeeded',
        lang: 'text',
        body: '1. The impacted accounts were not configured with multi-factor authentication enabled, meaning successful authentication only required a valid username and password.\n2. Credentials identified in infostealer malware output were still valid, in some cases years after they were stolen, and had not been rotated or updated.\n3. The impacted Snowflake customer instances did not have network allow lists in place to only allow access from trusted locations.',
      },
      note: 'Mandiant saw infections on contractors\' laptops that were also used for gaming and pirated software; one such laptop can expose many clients\' accounts[^unc5537].',
    });

    st({
      text: 'Each of three settings blocks a sign-in that uses only a stolen password from a VPN address: a network policy that admits only the organization\'s addresses, a password changed since the theft, or MFA[^unc5537][^sfauth][^sfnet]; switch them on.',
      title: 'UNC5537 tries an infostealer password from a VPN address (example account)',
      state: { rot: false, net: false, mfa: false },
      controls: [
        { k: 'net', type: 'toggle', label: 'Network policy: county addresses only' },
        { k: 'rot', type: 'toggle', label: 'Password changed since 2020' },
        { k: 'mfa', type: 'toggle', label: 'MFA required' },
      ],
      calc: (s) => ({ stop: s.net ? 0 : s.rot ? 1 : s.mfa ? 2 : -1 }),
      cap: (s) => [
        'Blocked at the first check: Snowflake checks the network policy before the password, so the VPN address is refused. UNC5537 mostly used Mullvad and Private Internet Access VPN addresses[^unc5537][^sfauth].',
        'Blocked: the address is allowed, but the stolen password no longer works.',
        'Blocked: the attacker has the password but not the second factor.',
      ][s.stop] || 'Signed in. With none of the three, a password from a years-old infostealer log is all it takes, as in the 2024 victims[^unc5537].',
      draw: (f, s) => Stages([
        { s: 'Stolen password', sub: 'infostealer log' },
        { s: 'Address allowed?', sub: s.net ? 'no' : 'yes', cls: s.stop === 0 ? 'blu' : '' },
        { s: 'Password still valid?', sub: s.stop === 0 ? 'not reached' : s.rot ? 'no' : 'yes', cls: s.stop === 1 ? 'blu' : s.stop === 0 ? 'off' : '' },
        { s: 'Second factor?', sub: s.stop >= 0 && s.stop < 2 ? 'not reached' : s.mfa ? 'missing' : 'not asked', cls: s.stop === 2 ? 'blu' : s.stop >= 0 && s.stop < 2 ? 'off' : '' },
        { s: s.stop >= 0 ? 'Blocked' : 'Signed in', sub: s.stop >= 0 ? 'data safe' : 'data copied', cls: s.stop >= 0 ? 'blu' : 'acc' },
      ], { bw: 116, perRow: 3, gap: 16 }),
      art: {
        title: 'The three settings in Snowflake SQL (example names and addresses)',
        lang: 'sql',
        body: `-- require MFA for every password sign-in in the account
CREATE AUTHENTICATION POLICY require_mfa MFA_ENROLLMENT = 'REQUIRED';
ALTER ACCOUNT SET AUTHENTICATION POLICY require_mfa;

-- force a new password for an account found in an infostealer log
ALTER USER etl_analyst SET PASSWORD = '********' MUST_CHANGE_PASSWORD = TRUE;

-- admit only the county's addresses
CREATE NETWORK POLICY county_only ALLOWED_IP_LIST = ('203.0.113.0/24');
ALTER ACCOUNT SET NETWORK_POLICY = county_only;`,
        hl: (s) => [...(s.mfa ? [1, 2] : []), ...(s.rot ? [5] : []), ...(s.net ? [8, 9] : [])],
      },
      note: 'Snowflake now recommends network rules (`ALLOWED_NETWORK_RULE_LIST`) for new network policies; policies using `ALLOWED_IP_LIST` still work[^sfnetpol][^sfnet].',
    });

    const SFCMD = [
      ['SHOW TABLES', 'lists every table the account can see', [1]],
      ['SELECT *', 'reads a table of interest', [2]],
      ['CREATE TEMPORARY STAGE', 'a staging area that disappears when the session ends', [3]],
      ['COPY INTO', 'writes the table into the stage as compressed CSV', [4, 5]],
      ['GET', 'downloads the files to the attacker\'s machine', [6]],
      ['Defender query', 'password-only sign-ins in LOGIN_HISTORY', [8, 9, 10, 11, 12, 13, 14]],
    ];
    st({
      text: 'Inside each account UNC5537 ran the same few commands: list the tables, copy whole tables into a temporary stage as compressed CSV, and download the files; Snowflake\'s `LOGIN_HISTORY` view shows the password-only sign-ins that let it in[^unc5537][^sflogin].',
      title: 'From sign-in to stolen tables, then the defender\'s query',
      frames: SFCMD.map(([nm, d, hl], i) => ({ cap: `${nm}: ${d}.` + (i === 3 ? ' Mandiant saw the attackers compress the output with GZIP to shrink it before exfiltration[^unc5537].' : i === 5 ? ' The view keeps a year of sign-ins and shows the first and second authentication factor of each[^sflogin].' : ''), hl })),
      draw: (f) => Stages(SFCMD.map(([nm]) => nm), { on: f, done: true, bw: 120, perRow: 3, gap: 16 }),
      art: {
        title: 'Commands from Mandiant\'s report (names redacted there too), then a hunting query',
        lang: 'sql',
        body: `-- what UNC5537 ran
SHOW TABLES;
SELECT * FROM <database>.<schema>.<table>;
CREATE TEMPORARY STAGE <database>.<schema>.<stage>;
COPY INTO @<stage>/<path> FROM (SELECT * FROM <database>.<schema>.<table>)
  FILE_FORMAT = (TYPE = 'CSV' COMPRESSION = GZIP);
GET @<stage>/<path> file:///<local path>;

-- defender: successful password-only sign-ins in the last 30 days
SELECT event_timestamp, user_name, client_ip, reported_client_type
FROM snowflake.account_usage.login_history
WHERE is_success = 'YES'
  AND first_authentication_factor = 'PASSWORD'
  AND second_authentication_factor IS NULL
  AND event_timestamp > DATEADD(day, -30, CURRENT_TIMESTAMP());`,
      },
      note: 'Mandiant also saw a custom reconnaissance tool it calls FROSTBITE and the database tool DBeaver Ultimate; the client name a program reports is not authenticated, so treat `reported_client_type` as a clue, not proof[^unc5537][^sflogin].',
    });
    q({
      q: 'Alder County\'s Snowflake account requires MFA for people, but a nightly reporting job still signs in as a legacy service user with a password, from any address. What closes that gap best?',
      choices: ['Add the job\'s user to the MFA policy', 'Convert the job to a service user that authenticates with a key pair, and restrict it with a network policy to the job server\'s address', 'Rotate the job\'s password once a year'],
      a: 1,
      why: 'Snowflake is moving service users off passwords entirely: users of type SERVICE cannot use one[^sfrollout]. A network policy then stops a stolen credential from working anywhere else[^sfnet].',
      hints: ['A nightly job cannot answer an MFA prompt.', '', 'A yearly rotation leaves a stolen password valid for months.'],
    });

    // ================================================================ 8
    ch('Server credentials and the Capital One case', { detail: true });
    const CAP_L = [['Intruder', null, 'attacker'], ['Server', null, 'server'], ['S3', null, 'db']];
    const CAP_M = [
      { a: 0, b: 1, label: 'command 1' },
      { a: 1, b: 0, label: 'role credentials', ret: true },
      { a: 0, b: 2, label: 'List Buckets' },
      { a: 2, b: 0, label: '700+ names', ret: true },
      { a: 0, b: 2, label: 'Sync' },
      { a: 2, b: 0, label: 'card applications', ret: true },
    ];
    st({
      text: 'According to the FBI complaint, the Capital One intruder sent commands through a misconfigured firewall to a server, got security credentials for a role whose name ended in -WAF-Role, listed more than 700 folders or buckets, and copied data from those the role could read[^capcomplaint][^capcase].',
      title: 'The three commands in the 2019 complaint',
      frames: [
        { cap: 'A firewall misconfiguration let commands from outside reach a Capital One server and run there[^capcomplaint].', hl: [] },
        { cap: 'The first command returned security credentials for a role whose name ends in WAF-Role; the complaint hides the rest of the name[^capcomplaint].', hl: [0] },
        { cap: 'The second, the "List Buckets Command", used those credentials to list the names of folders or buckets[^capcomplaint].', hl: [2] },
        { cap: 'The list held more than 700 names, which Capital One confirmed matched its real ones[^capcomplaint].', hl: [] },
        { cap: 'The third, the "Sync Command", copied data from the buckets the role could read. The requests came through Tor exit nodes and a VPN service[^capcomplaint].', hl: [4] },
        { cap: 'The data included about 120,000 Social Security numbers and about 77,000 bank account numbers, according to Capital One[^capcomplaint].', hl: [] },
      ],
      draw: (f) => Seq(CAP_L, CAP_M.slice(0, f + 1), f, { gx: 150 }),
      art: {
        title: 'The complaint, paragraph 11 (2019)',
        lang: 'text',
        body: 'Capital One determined that the first command, when executed, obtained security credentials for an account known as *****-WAF-Role that, in turn, enabled access to certain of Capital One\'s folders at the Cloud Computing Company.\n\nCapital One determined that the second command (the "List Buckets Command"), when executed, used the *****-WAF-Role account to list the names of folders or buckets of data in Capital One\'s storage space at the Cloud Computing Company.\n\nCapital One determined that the third command (the "Sync Command"), when executed, used the *****-WAF-Role to extract or copy data from those folders or buckets in Capital One\'s storage space for which the *****-WAF-Role account had the requisite permissions.',
      },
      note: 'The complaint does not say how the first command obtained the credentials. The next step shows the usual source of a server\'s role credentials on AWS, which ATT&CK lists as technique T1552.005[^t1552005].',
    });

    st({
      text: 'On an EC2 server, any program that can make web requests from the machine can ask the [[imds|instance metadata service]] at 169.254.169.254 for the role\'s temporary keys; with IMDSv2 required, a request without a session token, obtained first by a PUT, gets 401 Unauthorized[^imdscreds][^imdsv2]; switch IMDSv2 on.',
      title: 'A web server that fetches any URL it is given (example)',
      state: { v2: false },
      controls: [{ k: 'v2', type: 'toggle', label: 'Require IMDSv2 (HttpTokens = required)' }],
      cap: (s) => (s.v2
        ? 'The relayed plain GET does not carry a token, so the metadata service answers 401. IMDS also rejects a token PUT that carries an X-Forwarded-For header, which a forwarding proxy may add[^imdsv2].'
        : 'IMDSv1 answers one plain GET with the role\'s access key, secret key and session token. By default an instance accepts both versions[^imdsv2][^imdscreds].'),
      draw: (f, s) => Stages([
        { s: 'Attacker', sub: 'sends a URL' },
        { s: 'Web server', sub: 'fetches it' },
        { s: '169.254.169.254', sub: s.v2 ? 'IMDSv2 only' : 'IMDSv1 allowed' },
        { s: s.v2 ? '401' : 'Role keys', sub: s.v2 ? 'nothing leaks' : 'sent back to the attacker', cls: s.v2 ? 'blu' : 'acc' },
      ], { bw: 100, gap: 16 }),
      art: {
        title: 'The requests (example role and instance names)',
        lang: 'sh',
        body: (s) => `# what the server is tricked into fetching: one plain GET
curl http://169.254.169.254/latest/meta-data/iam/security-credentials/web-proxy-role
#   -> ${s.v2 ? '401 Unauthorized' : '{"Code": "Success", "Type": "AWS-HMAC", "AccessKeyId": "ASIA...EXAMPLE", "SecretAccessKey": "...", "Token": "...", "Expiration": "..."}'}

# how a legitimate IMDSv2 client asks: a PUT for a token, then the GET with it
TOKEN=$(curl -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 21600")
curl -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/iam/security-credentials/web-proxy-role

# require IMDSv2 on an instance
aws ec2 modify-instance-metadata-options --instance-id i-0a1b2c3d4e5f60789 --http-tokens required --http-endpoint enabled`,
        hl: (s) => (s.v2 ? [2, 9] : [1, 2]),
      },
      note: 'The keys rotate automatically, and new ones are available at least five minutes before the old ones expire[^imdscreds]; a stolen copy stays usable until its own expiry.',
    });

    const ROLE_USUAL = ['s3.amazonaws.com GetObject', 's3.amazonaws.com PutObject', 'logs.amazonaws.com PutLogEvents'];
    const SERVER_IP = '192.0.2.10';
    const REV = [
      { name: 'GetObject from the server', ev: ['s3.amazonaws.com', 'GetObject', SERVER_IP] },
      { name: 'ListBuckets from 198.51.100.23', ev: ['s3.amazonaws.com', 'ListBuckets', '198.51.100.23'] },
      { name: 'GetObject from 198.51.100.23', ev: ['s3.amazonaws.com', 'GetObject', '198.51.100.23'] },
    ];
    st({
      text: 'Stolen role keys work from anywhere until they expire, so two signals matter: a server role\'s keys used outside AWS, which GuardDuty reports as `InstanceCredentialExfiltration.OutsideAWS`, and a role making calls it never makes, as the WAF role did with List Buckets[^gdexfil][^capcomplaint]; pick an event.',
      title: 'web-proxy-role: its last 30 days against a new event (example)',
      state: { e: 1 },
      controls: [{ k: 'e', type: 'choice', label: 'New CloudTrail event', options: REV.map((x, i) => [i, x.name]) }],
      calc: (s) => {
        const [src, name, ip] = REV[s.e].ev, call = `${src} ${name}`;
        return { call, nov: ROLE_USUAL.includes(call) ? 'is usual' : 'is new for this role', where: ip === SERVER_IP ? 'used from the server' : 'used away from the server' };
      },
      cap: (s) => ({
        0: 'Nothing unusual: the role reads files from its own server every day.',
        1: 'Both signals: a call this role has never made, from an address that is not its server. The complaint notes that the WAF role did not invoke List Buckets "in the ordinary course of business"[^capcomplaint].',
        2: 'A routine call from the wrong place: GuardDuty raises a high-severity finding when a server role\'s keys are used from a host outside AWS[^gdexfil].',
      })[s.e],
      draw: (f, s) => Table([['Seen in the last 30 days', 'Calls'], ...ROLE_USUAL.map((c) => [{ s: c, mono: true }, ['18,204', '311', '42,770'][ROLE_USUAL.indexOf(c)]]),
        [{ s: `New: ${s.call}`, mono: true, cls: s.nov === 'is usual' ? '' : 'acc' }, { s: REV[s.e].ev[2], mono: true, cls: s.where === 'used from the server' ? '' : 'acc' }]], { colW: [290, 110], size: 12 }),
      art: {
        title: 'Both checks in Python (live)',
        lang: 'py',
        body: (s) => `usual = {"s3.amazonaws.com GetObject", "s3.amazonaws.com PutObject", "logs.amazonaws.com PutLogEvents"}
server_ip = "${SERVER_IP}"     # the server's own public address (example)
event = {"eventSource": "${REV[s.e].ev[0]}", "eventName": "${REV[s.e].ev[1]}", "sourceIPAddress": "${REV[s.e].ev[2]}"}

call = event["eventSource"] + " " + event["eventName"]
print(call, "is usual" if call in usual else "is new for this role")   # ${s.call} ${s.nov}
print("used from the server" if event["sourceIPAddress"] == server_ip else "used away from the server")   # ${s.where}`,
        hl: [5, 6],
      },
      note: 'To cut off keys already stolen, IAM\'s "Revoke active sessions" attaches a policy named AWSRevokeOlderSessions that denies everything to sessions issued before that moment[^revokerole].',
    });
    q({
      q: 'Alder County\'s permit portal runs on EC2 with a role that can read the permits bucket. GuardDuty reports InstanceCredentialExfiltration.OutsideAWS for that role. What do you do in the first hour, and why does rebooting the server not end the attacker\'s access?',
      a: 'Revoke the role\'s active sessions (IAM attaches AWSRevokeOlderSessions, which denies every session issued before now), then find how the keys left the server: a URL-fetching flaw, IMDSv1 still allowed, or a compromised host. Require IMDSv2, fix the flaw, and use CloudTrail (with data events, if they were on) to list what the outside address did with the keys. A reboot does not help because the keys are already on the attacker\'s machine and stay valid until they expire.',
      why: 'Sources: AWS on revoking role sessions[^revokerole], GuardDuty finding types[^gdexfil] and instance credentials[^imdscreds].',
    });
  },
});
