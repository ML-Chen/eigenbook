// Windows domains and Active Directory attacks: Kerberos, NTLM, credential theft, Kerberoasting, AS-REP roasting, certificate templates (ESC1), DCSync, golden tickets, Group Policy ransomware, attack paths, and defenses.
LESSON({
  id: 'active-directory',
  track: 'found',
  title: 'Windows domains and Active Directory attacks',
  minutes: 50,
  card: 'How one directory runs every Windows login, how ransomware crews take it over step by step, and the settings and event IDs that stop or show each step.',
  summary: 'How Active Directory and Kerberos work, how attackers go from one PC to the whole domain (LSASS dumps, pass-the-hash, Kerberoasting, AS-REP roasting, certificate templates, DCSync, golden tickets, Group Policy), how attack-path graphs show the shortcuts, and the defenses and logs that stop or reveal each step.',
  keyPoints: [
    'Whoever controls [[ad]] controls every account and computer in the domain, so [[ransomware]] groups such as LockBit and Qilin take it over first and then push the encryptor to every machine through Group Policy[^t1484001].',
    'Windows keeps reusable credentials in [[lsass]] memory after interactive and Remote Desktop logons; an attacker with admin rights on that machine copies them and logs in elsewhere with the hash alone, without the password[^logontypes][^t1550002].',
    'Any domain user can request a service ticket encrypted with a service account\'s password and guess it offline ([[kerberoasting]]); a 240-byte random [[gmsa]] password makes that hopeless[^t1558003][^gmsa].',
    'Two misconfigurations let any user escalate: an account that skips Kerberos pre-authentication can have its password guessed offline, and a certificate template that any user may enroll in, that allows logon and that lets the requester name the subject yields a domain admin\'s certificate ([[esc1]])[^t1558004][^cpo].',
    'With domain admin rights an attacker copies every password hash ([[dcsync]]) and can forge tickets with the [[krbtgt]] key; only resetting krbtgt twice, at least 10 hours apart, ends those forgeries[^t1003006][^krbtgt].',
    'Keep admin logons off ordinary PCs, give every PC its own admin password ([[laps]]), and collect events 4768, 4769, 4776 and 4662 from [[dc|domain controllers]] and 4624 and 4688 from servers and PCs: most attacks in this lesson leave a trace in one of them[^eam][^laps][^ev4769][^ev4662].',
  ],
  defs: {
    ad: ['Active Directory', 'directory service', 'Microsoft\'s directory for Windows networks: one database of users, groups, computers and policies, stored on domain controllers, that decides who can log in where. Example: a county\'s domain ad.alder-county.example holds every employee account.'],
    dc: ['domain controller', 'server', 'A Windows server that holds a full copy of Active Directory, including every account\'s password hashes, and checks every login in the domain. Example: DC01 and DC02 in a county network.'],
    kerberos: ['Kerberos', 'protocol', 'The login protocol Windows domains use by default (RFC 4120): a domain controller issues encrypted tickets, so passwords never cross the network. Example: opening a file share uses a Kerberos service ticket for cifs/fs01.'],
    tgt: ['ticket-granting ticket', 'Kerberos ticket', 'TGT: the ticket a user gets at login, encrypted with the krbtgt account\'s key. The user shows it to a domain controller to get service tickets. It lasts 10 hours by default.'],
    spn: ['service principal name', 'Kerberos name', 'SPN: the name of a service in Kerberos, such as MSSQLSvc/sql01.ad.alder-county.example:1433, registered on the account that runs the service. The domain controller encrypts tickets for that service with that account\'s key.'],
    ntlm: ['NTLM', 'protocol', 'The older Windows login protocol, a challenge and response computed from the password\'s NT hash. Microsoft deprecated it in 2024 and plans to turn network NTLM off by default in the next major Windows Server release.'],
    nthash: ['NT hash', 'credential', 'The MD4 hash of a Windows password. NTLM derives its response key from it and RC4 Kerberos uses it directly as the key, so anyone holding the hash can log in as the user without knowing the password.'],
    lsass: ['LSASS', 'Windows process', 'The Local Security Authority Subsystem Service (lsass.exe): the Windows process that checks logins and keeps the logged-on users\' credentials (NT hashes, Kerberos tickets) in memory so they can reach network resources without retyping passwords.'],
    gpo: ['Group Policy Object', 'Windows feature', 'GPO: a bundle of settings, scripts and scheduled tasks stored on the domain controllers and applied by every computer in the part of the directory it is linked to. Example: a "Workstation baseline" GPO that sets screen locks on all county PCs.'],
    krbtgt: ['krbtgt', 'account', 'The built-in account whose key encrypts and signs every ticket-granting ticket in the domain. Whoever has its key can forge a ticket for any user (a golden ticket).'],
    laps: ['LAPS', 'Windows feature', 'Windows Local Administrator Password Solution: gives every computer\'s local administrator account its own random password, rotates it, and stores it in Active Directory or Entra ID. One stolen local admin hash then opens one machine, not all of them.'],
    gmsa: ['group managed service account', 'account type', 'gMSA: a service account whose password Windows generates (240 random bytes) and changes every 30 days, so no person knows it and it cannot be guessed. Example: the account that runs a SQL Server service.'],
    kerberoasting: ['Kerberoasting', 'attack', 'Requesting Kerberos service tickets for accounts that have an SPN, then guessing the account\'s password offline by trying to decrypt the ticket (ATT&CK T1558.003). Any domain user can do it.'],
    dcsync: ['DCSync', 'attack', 'Pretending to be a domain controller and asking a real one to replicate password data, which returns the hashes of any account, including krbtgt (ATT&CK T1003.006). Needs the Replicating Directory Changes and Replicating Directory Changes All rights.'],
    goldenticket: ['golden ticket', 'attack', 'A ticket-granting ticket forged with the stolen krbtgt key, for any user and any groups (ATT&CK T1558.001). Domain controllers accept it because they can decrypt it.'],
    pth: ['pass-the-hash', 'attack', 'Logging in to another machine with a stolen NT hash instead of the password, which works because NTLM computes its response from the hash (ATT&CK T1550.002).'],
    tier0: ['Tier 0', 'administrative zone', 'The systems and accounts that control identity: domain controllers, Active Directory, Entra Connect, and their admins. Microsoft now calls it the control plane. Anything that can change Tier 0 is Tier 0.'],
    paw: ['privileged access workstation', 'device', 'PAW: a locked-down computer used only for administration, never for email or web browsing, so admin credentials are never typed on a machine exposed to phishing.'],
    credguard: ['Credential Guard', 'Windows feature', 'A Windows feature that moves NT hashes and Kerberos tickets out of LSASS into a separate process isolated by virtualization-based security, so malware with admin rights cannot read them. On by default on eligible Windows 11 22H2+ and Server 2025 domain members.'],
    preauth: ['Kerberos pre-authentication', 'protocol step', 'The first step of a Kerberos login: the client sends the current time encrypted with a key made from the password, so the domain controller answers only someone who knows it. Required by default for every account.'],
    asrep: ['AS-REP roasting', 'attack', 'Asking a domain controller for the login reply (AS-REP) of an account that does not require Kerberos pre-authentication, then guessing the password offline from the part of the reply encrypted with the account\'s key (ATT&CK T1558.004). Example: an old scanner account with pre-authentication turned off.'],
    adcs: ['AD CS', 'Windows service', 'Active Directory Certificate Services: Microsoft\'s certificate authority (CA) for a Windows domain. It issues certificates from templates to users and computers, and domain controllers accept those certificates for login. Example: CA01 issuing smart-card and web-server certificates.'],
    certtemplate: ['certificate template', 'AD CS object', 'A directory object that sets what certificates an AD CS certificate authority issues: who may request one, what it may be used for (its EKUs) and where the subject name comes from. Example: the built-in WebServer template for HTTPS certificates.'],
    san: ['subject alternative name', 'certificate field', 'SAN: a certificate field that lists other names for the certificate\'s owner, such as DNS names or a user principal name. When a certificate is used to log on, Active Directory uses the identity in the SAN if one is present. On current Windows updates a name alone is not enough: the certificate must also carry the account\'s SID or another strong mapping.'],
    sid: ['SID', 'identifier', 'Security identifier: the unique number Windows gives every account and group, such as S-1-5-21-...-1104 for a user. Permissions refer to the SID, not the name, and since 2025 a certificate used to log on must carry the account\'s SID or another strong mapping.'],
    eku: ['extended key usage', 'certificate field', 'EKU: a certificate field that lists what the certificate may be used for, as object identifiers. Example: Server Authentication (1.3.6.1.5.5.7.3.1) for a web server, Client Authentication (1.3.6.1.5.5.7.3.2) for logging on.'],
    pkinit: ['PKINIT', 'protocol', 'Public key cryptography for initial authentication in Kerberos (RFC 4556): the client proves its identity with a certificate and its private key instead of a password, as a smart card does, and receives a TGT.'],
    esc1: ['ESC1', 'misconfiguration', 'The first certificate-template misconfiguration in SpecterOps\' 2021 paper "Certified Pre-Owned": ordinary users may enroll, the template allows authentication, the requester supplies the subject name, and the template does not require manager approval or an authorized signature. Any user can then get a certificate as a domain admin; since Microsoft\'s 2025 certificate-mapping enforcement, the request must also carry the admin\'s SID, which the requester can supply.'],
    attackpath: ['attack path', 'concept', 'A chain of relationships in a directory (group memberships, admin rights, signed-in sessions, permissions) that lets an attacker who controls one account reach a more powerful one step by step. Example: a phished user is local admin on a laptop, a help-desk admin is signed in there, the help desk is admin on a server, and a Domain Admin is signed in on that server.'],
    bloodhound: ['BloodHound', 'tool', 'An open-source tool from SpecterOps that collects Active Directory relationships and draws them as a graph, so attackers and defenders can find paths from any account to Domain Admins (ATT&CK S0521).'],
    protusers: ['Protected Users', 'security group', 'A built-in Active Directory group whose members get fixed protections: devices stop caching their reusable credentials, and domain controllers refuse NTLM, DES, RC4 and delegation for them and limit their TGTs to 4 hours. Meant for admin accounts, never for service or computer accounts.'],
    sysvol: ['SYSVOL', 'shared folder', 'The shared folder on every domain controller that holds Group Policy files and logon scripts. Every domain computer reads it, so a file planted there reaches every machine.'],
  },
  sources: {
    secgroups: { t: 'Active Directory security groups', by: 'Microsoft', d: '2025-09-22', u: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups' },
    rfc4120: { t: 'The Kerberos Network Authentication Service (V5) (RFC 4120)', by: 'IETF', d: '2005-07', u: 'https://www.rfc-editor.org/rfc/rfc4120' },
    rfc4757: { t: 'The RC4-HMAC Kerberos Encryption Types Used by Microsoft Windows (RFC 4757)', by: 'IETF', d: '2006-12', u: 'https://www.rfc-editor.org/rfc/rfc4757' },
    rfc3962: { t: 'Advanced Encryption Standard (AES) Encryption for Kerberos 5 (RFC 3962)', by: 'IETF', d: '2005-02', u: 'https://www.rfc-editor.org/rfc/rfc3962' },
    msnlmp: { t: '[MS-NLMP]: NT LAN Manager (NTLM) Authentication Protocol', by: 'Microsoft', d: '2026-11-10', u: 'https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-nlmp/b38c36ed-2804-4868-a9ff-8dd3182128e4' },
    ev4768: { t: '4768(S, F): A Kerberos authentication ticket (TGT) was requested', by: 'Microsoft', d: '2025', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4768' },
    ev4769: { t: '4769(S, F): A Kerberos service ticket was requested', by: 'Microsoft', d: '2025', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4769' },
    ev4776: { t: '4776(S, F): The computer attempted to validate the credentials for an account', by: 'Microsoft', d: '2021', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4776' },
    ev4662: { t: '4662(S, F): An operation was performed on an object', by: 'Microsoft', d: '2021-09-07', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4662' },
    ev5136: { t: '5136(S): A directory service object was modified', by: 'Microsoft', d: '2021-09-08', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-5136' },
    logontypes: { t: 'Administrative tools and logon types', by: 'Microsoft', d: '2024-05-30', u: 'https://learn.microsoft.com/en-us/windows-server/identity/securing-privileged-access/reference-tools-logon-types' },
    renew: { t: 'Maximum lifetime for user ticket renewal', by: 'Microsoft', d: '2021', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/maximum-lifetime-for-user-ticket-renewal' },
    krbtgt: { t: 'Active Directory Forest Recovery: Reset the krbtgt password', by: 'Microsoft', d: '2025-05-22', u: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-reset-the-krbtgt-password' },
    cm0050: { t: 'Reset Kerberos Ticket Granting Ticket (KRBTGT) Password Twice (CM0050)', by: 'CISA Eviction Strategies Tool', d: '2025-03-14', u: 'https://www.cisa.gov/eviction-strategies-tool/info-countermeasures/CM0050' },
    protected: { t: 'Protected Users security group', by: 'Microsoft', d: '2025-06-27', u: 'https://learn.microsoft.com/en-us/windows-server/security/credentials-protection-and-management/protected-users-security-group' },
    laps: { t: 'What is Windows LAPS?', by: 'Microsoft', d: '2026-09-16', u: 'https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview' },
    credguard: { t: 'Credential Guard', by: 'Microsoft', d: '2026-11-17', u: 'https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/' },
    lsaprot: { t: 'Configure added LSA protection', by: 'Microsoft', d: '2025-03-26', u: 'https://learn.microsoft.com/en-us/windows-server/security/credentials-protection-and-management/configuring-additional-lsa-protection' },
    gmsa: { t: 'Secure group managed service accounts', by: 'Microsoft', d: '2023-10-23', u: 'https://learn.microsoft.com/en-us/entra/architecture/service-accounts-group-managed' },
    rc4kb: { t: 'How to manage Kerberos KDC usage of RC4 for service account ticket issuance changes related to CVE-2026-20833 (KB5073381)', by: 'Microsoft', d: '2026-01-13', u: 'https://support.microsoft.com/en-us/servicing/os/windows/2025/11/how-to-manage-kerberos-kdc-usage-of-rc4-for-service-account-ticket-issuance-changes-related-to-cve-2' },
    ntlmoff: { t: 'Advancing Windows security: Disabling NTLM by default', by: 'Microsoft', d: '2026-01-29', u: 'https://techcommunity.microsoft.com/blog/windows-itpro-blog/advancing-windows-security-disabling-ntlm-by-default/4489526' },
    gp: { t: 'Group Policy processing for Windows', by: 'Microsoft', d: '2025-06-16', u: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing' },
    eam: { t: 'Enterprise access model', by: 'Microsoft', d: '2026-11-15', u: 'https://learn.microsoft.com/en-us/security/privileged-access-workstations/privileged-access-access-model' },
    cdtguide: { t: 'Defending at the Speed of AI: An Operational Implementation Guide for Public Sector CIOs, v1.0', by: 'California Department of Technology, Office of Information Security, and the California Cybersecurity Integration Center', d: '2026-06', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/06/CA_Defending_at_Speed_of_AI_Implementation_Guide.pdf' },
    t1003001: { t: 'OS Credential Dumping: LSASS Memory (T1003.001)', by: 'MITRE ATT&CK', d: '2026-05-12', u: 'https://attack.mitre.org/techniques/T1003/001/' },
    t1003003: { t: 'OS Credential Dumping: NTDS (T1003.003)', by: 'MITRE ATT&CK', d: '2026', u: 'https://attack.mitre.org/techniques/T1003/003/' },
    t1003006: { t: 'OS Credential Dumping: DCSync (T1003.006)', by: 'MITRE ATT&CK', d: '2026-11-04', u: 'https://attack.mitre.org/techniques/T1003/006/' },
    t1550002: { t: 'Use Alternate Authentication Material: Pass the Hash (T1550.002)', by: 'MITRE ATT&CK', d: '2026', u: 'https://attack.mitre.org/techniques/T1550/002/' },
    t1558001: { t: 'Steal or Forge Kerberos Tickets: Golden Ticket (T1558.001)', by: 'MITRE ATT&CK', d: '2026', u: 'https://attack.mitre.org/techniques/T1558/001/' },
    t1558002: { t: 'Steal or Forge Kerberos Tickets: Silver Ticket (T1558.002)', by: 'MITRE ATT&CK', d: '2026', u: 'https://attack.mitre.org/techniques/T1558/002/' },
    t1558003: { t: 'Steal or Forge Kerberos Tickets: Kerberoasting (T1558.003)', by: 'MITRE ATT&CK', d: '2026-11-04', u: 'https://attack.mitre.org/techniques/T1558/003/' },
    t1484001: { t: 'Domain or Tenant Policy Modification: Group Policy Modification (T1484.001)', by: 'MITRE ATT&CK', d: '2026-05-12', u: 'https://attack.mitre.org/techniques/T1484/001/' },
    hashcat: { t: 'Hashcat v6.2.6 benchmark on the Nvidia RTX 4090', by: 'Chick3nman (hashcat developer)', d: '2022-10-14', u: 'https://gist.github.com/Chick3nman/32e662a5bb63bc4f51b847bb422222fd' },
    dsrights: { t: 'DS-Replication-Get-Changes-All extended right', by: 'Microsoft', d: '2020-12-14', u: 'https://learn.microsoft.com/en-us/windows/win32/adschema/r-ds-replication-get-changes-all' },
    sigma: { t: 'Active Directory Replication from Non Machine Account (Sigma rule 17d619c1)', by: 'SigmaHQ', d: '2026-07-30', u: 'https://github.com/SigmaHQ/sigma/blob/master/rules/windows/builtin/security/win_security_ad_replication_non_machine_account.yml' },
    asdad: { t: 'Detecting and mitigating Active Directory compromises', by: 'Australian Signals Directorate, CISA, NSA, Canadian Centre for Cyber Security, NCSC-NZ and NCSC-UK', d: '2026-09-15', u: 'https://www.cyber.gov.au/publication/detecting-and-mitigating-active-directory-compromises' },
    t1558004: { t: 'Steal or Forge Kerberos Tickets: AS-REP Roasting (T1558.004)', by: 'MITRE ATT&CK', d: '2026-11-04', u: 'https://attack.mitre.org/techniques/T1558/004/' },
    t1649: { t: 'Steal or Forge Authentication Certificates (T1649)', by: 'MITRE ATT&CK', d: '2026-08-04', u: 'https://attack.mitre.org/techniques/T1649/' },
    s0521: { t: 'BloodHound (S0521)', by: 'MITRE ATT&CK', d: '2025-03-12', u: 'https://attack.mitre.org/software/S0521/' },
    cpo: { t: 'Certified Pre-Owned: Abusing Active Directory Certificate Services, v1.0.1', by: 'Will Schroeder and Lee Christensen, SpecterOps', d: '2021-06-22', u: 'https://specterops.io/wp-content/uploads/sites/3/2022/06/Certified_Pre-Owned.pdf' },
    uac: { t: 'UserAccountControl property flags', by: 'Microsoft', d: '2026-02-12', u: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/useraccountcontrol-manipulate-account-properties' },
    acsaudit: { t: 'Audit Certification Services', by: 'Microsoft', d: '2021-09-06', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-certification-services' },
    kb5014754: { t: 'KB5014754: Certificate-based authentication changes on Windows domain controllers', by: 'Microsoft', d: '2025-09-10', u: 'https://support.microsoft.com/en-us/topic/kb5014754-certificate-based-authentication-changes-on-windows-domain-controllers-ad2c23b0-15d8-4340-a468-4d4f3b188f16' },
    mswcce: { t: '[MS-WCCE]: msPKI-Certificate-Name-Flag (section 3.2.2.6.2.1.4.5.9)', by: 'Microsoft', d: '2022-09-30', u: 'https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-wcce/a1f27ffb-7f74-4fa1-8841-7cde4ba0bcfe' },
    sopatch: { t: 'Certificates and Pwnage and Patches, Oh My!', by: 'Will Schroeder, SpecterOps', d: '2022-11-09', u: 'https://specterops.io/blog/2022/11/09/certificates-and-pwnage-and-patches-oh-my/' },
    pkievents: { t: 'Securing PKI: Appendix A: Events to Monitor', by: 'Microsoft', d: '2016-08-31', u: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/dn786423(v=ws.11)' },
    adcsaudit: { t: 'Secure, delegate, and audit certification authority administration', by: 'Microsoft', d: '2026-10-02', u: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority' },
    bhadmin: { t: 'AdminTo (BloodHound edge)', by: 'SpecterOps', d: '2026', u: 'https://bloodhound.specterops.io/resources/edges/admin-to' },
    bhsession: { t: 'HasSession (BloodHound edge)', by: 'SpecterOps', d: '2026', u: 'https://bloodhound.specterops.io/resources/edges/has-session' },
    bhmember: { t: 'MemberOf (BloodHound edge)', by: 'SpecterOps', d: '2026', u: 'https://bloodhound.specterops.io/resources/edges/member-of' },
    grit: { t: 'GRIT Q3 2026 Ransomware & Cyber Threat Insights Report', by: 'GuidePoint Security', d: '2026-10', u: 'https://www.guidepointsecurity.com/wp-content/uploads/2026/10/GRIT-Q3-2026-Ransomware-Cyber-Threat-Insights-Report.pdf' },
  },
  build(ch, st, q) {
    const REALM = 'AD.ALDER-COUNTY.EXAMPLE';

    // ---------------------------------------------------------------- chapter 1
    ch('One directory runs every login');
    const OBJ = [
      { k: 'dc', name: 'DC01, DC02', kind: 'domain controllers', cap: 'Each [[dc]] holds the whole directory, including every account\'s password hashes in its database file ntds.dit, and checks every login[^t1003003]. Whoever controls one controls the domain.',
        body: 'PS> Get-ADDomainController -Filter * | Select-Object Name, IPv4Address, IsGlobalCatalog\n\nName IPv4Address IsGlobalCatalog\n---- ----------- ---------------\nDC01 10.20.2.10            True\nDC02 10.20.2.11            True' },
      { k: 'user', name: 'jlee', kind: 'user account', cap: 'An ordinary employee account. Its password is the only thing between an attacker and everything jlee can open.',
        body: 'PS> Get-ADUser jlee -Properties MemberOf\n\nDistinguishedName : CN=Jamie Lee,OU=Clerk,OU=Staff,DC=ad,DC=alder-county,DC=example\nEnabled           : True\nMemberOf          : {CN=Clerk Staff,OU=Groups,DC=ad,DC=alder-county,DC=example}\nSamAccountName    : jlee\nUserPrincipalName : jlee@alder-county.example' },
      { k: 'da', name: 'Domain Admins', kind: 'group', cap: 'Members administer the domain, and by default the group is in the local Administrators group of **every computer that joins the domain**, so one member\'s password opens every machine[^secgroups].',
        body: 'PS> Get-ADGroupMember "Domain Admins" | Select-Object SamAccountName\n\nSamAccountName\n--------------\nAdministrator\nadm-rortiz\nadm-tnguyen' },
      { k: 'pc', name: 'LAPTOP-118', kind: 'computer account', cap: 'Every joined computer has its own account and password in the directory, and trusts the domain controllers to tell it who may log in.',
        body: 'PS> Get-ADComputer LAPTOP-118\n\nDistinguishedName : CN=LAPTOP-118,OU=Clerk,OU=Computers,DC=ad,DC=alder-county,DC=example\nDNSHostName       : LAPTOP-118.ad.alder-county.example\nEnabled           : True\nSamAccountName    : LAPTOP-118$' },
      { k: 'svc', name: 'svc-sql', kind: 'service account', cap: 'An account that runs a program, here SQL Server. It has a [[spn]], so any user can request a ticket encrypted with its password (chapter 4).',
        body: 'PS> Get-ADUser svc-sql -Properties ServicePrincipalName, PasswordLastSet\n\nDistinguishedName    : CN=svc-sql,OU=Service Accounts,DC=ad,DC=alder-county,DC=example\nPasswordLastSet      : 3/14/2016 9:12:44 AM\nSamAccountName       : svc-sql\nServicePrincipalName : {MSSQLSvc/sql01.ad.alder-county.example:1433}' },
      { k: 'gpo', name: 'Workstation baseline', kind: 'Group Policy Object', cap: 'A [[gpo]] is settings, scripts and scheduled tasks that every computer under it applies by itself every 90 to 120 minutes[^gp]. It is the domain\'s software-delivery system, for defenders and attackers alike.',
        body: 'PS> Get-GPO -Name "Workstation baseline"\n\nDisplayName      : Workstation baseline\nDomainName       : ad.alder-county.example\nGpoStatus        : AllSettingsEnabled\nModificationTime : 11/2/2026 4:41:09 PM' },
      { k: 'krbtgt', name: 'krbtgt', kind: 'built-in account', cap: 'Nobody logs in as [[krbtgt]]; its key encrypts and signs every login ticket in the domain. Its theft is the worst case (chapter 5).',
        body: 'PS> Get-ADUser krbtgt -Properties PasswordLastSet\n\nDistinguishedName : CN=krbtgt,CN=Users,DC=ad,DC=alder-county,DC=example\nEnabled           : False\nPasswordLastSet   : 6/2/2014 10:20:31 AM\nSamAccountName    : krbtgt' },
    ];
    st({
      text: 'A Windows domain keeps every user, group, computer and policy in [[ad]], stored on [[dc|domain controllers]] that check every login; click an object to see what it controls.',
      title: 'Objects in Alder County\'s domain, ad.alder-county.example (example)',
      state: { o: 0 },
      cap: (s) => `**${OBJ[s.o].name}** (${OBJ[s.o].kind}): ${OBJ[s.o].cap}`,
      draw: (f, s) => {
        const bx = (i, w) => Box([{ s: OBJ[i].name, cls: 'bold' }], { sub: OBJ[i].kind, w, wrap: w - 16, h: i ? 76 : 52, cls: i === s.o ? 'acc' : '', set: ['o', i] });
        return V([bx(0, 360), H([bx(1, 114), bx(2, 114), bx(3, 114)], { gap: 9 }), H([bx(4, 114), bx(5, 114), bx(6, 114)], { gap: 9 })], { gap: 9 });
      },
      art: { title: 'What a PowerShell query shows (example)', lang: 'log', body: (s) => OBJ[s.o].body },
      note: 'Domain Admins is by default a member of the local Administrators group on every computer that joins the domain, domain controllers included[^secgroups]. In this example the krbtgt password was last set in 2014, so it has not been changed in more than 12 years.',
    });

    const PATH = [
      { t: 'Day 1', s: 'Signs in to the VPN with a stolen password', sub: 'An ordinary user account is enough to start.' },
      { t: 'Day 1', s: 'Gets admin on one PC and copies credentials out of LSASS', sub: 'Finds a help-desk admin\'s hash (T1003.001, chapter 3).' },
      { t: 'Day 2', s: 'Reuses the hash on servers and Kerberoasts svc-sql', sub: 'T1550.002 and T1558.003 (chapters 3 and 4).' },
      { t: 'Day 3', s: 'Logs in as a Domain Admin and runs DCSync', sub: 'Every password hash, including krbtgt (T1003.006, chapter 5).', cls: 'acc' },
      { t: 'Day 5', s: 'Pushes the ransomware to every computer through Group Policy', sub: 'T1484.001, chapter 5.', cls: 'acc' },
    ];
    st({
      text: 'Ransomware groups such as LockBit and Qilin take over the domain before they encrypt, because a domain administrator can push the encryptor to every computer at once through Group Policy[^t1484001].',
      title: 'A common path from one password to the whole domain (example timeline)',
      frames: [
        { cap: 'The attacker logs in as an ordinary employee. Nothing about it looks unusual to the domain.' },
        { cap: 'Admin rights on one PC let them read [[lsass]] memory, which holds the credentials of everyone who logged on there, including an IT admin who fixed it last week.' },
        { cap: 'The admin\'s hash opens servers without the password, and a cracked service-account password adds more.' },
        { cap: 'With a Domain Admin account they copy every password hash in the domain, including the krbtgt key that lets them come back at will.' },
        { cap: 'One Group Policy change runs the encryptor on every machine within about two hours, after the backups have been deleted.' },
      ],
      draw: (f) => Timeline(PATH, { upto: f, on: f, width: 380, tw: 52 }),
      note: 'The days are illustrative. The rest of this lesson takes each step in turn, with the setting that stops it and the event that shows it.',
    });
    q({
      q: 'By default, which computers does a member of Domain Admins have administrator rights on?',
      choices: ['Only the domain controllers', 'Every computer joined to the domain', 'Only computers in the Administrators organizational unit'],
      a: 1,
      why: 'Domain Admins is nested in the local Administrators group of every computer when it joins the domain, so a Domain Admin\'s credentials, typed on any PC, are a key to all of them.',
      hints: ['Joining a domain changes the local Administrators group.', '', 'Organizational units hold objects; they do not grant rights by themselves.'],
    });

    // ---------------------------------------------------------------- chapter 2
    ch('Kerberos: tickets instead of passwords');
    const KL = [['Laptop', null, 'laptop'], ['DC (KDC)', null, 'server'], ['File server', null, 'server']];
    const KM = [
      { a: 0, b: 1, label: 'AS-REQ: jlee, time' },
      { a: 1, b: 0, label: 'AS-REP: TGT + key', ret: true },
      { a: 0, b: 1, label: 'TGS-REQ: TGT, cifs/fs01' },
      { a: 1, b: 0, label: 'TGS-REP: ticket + key', ret: true },
      { a: 0, b: 2, label: 'AP-REQ: ticket + authenticator' },
      { a: 2, b: 0, label: 'AP-REP (optional)', ret: true },
    ];
    st({
      text: 'In [[kerberos]], a login gets a [[tgt|ticket-granting ticket]] from the domain controller, and the ticket buys a service ticket for each server; every part is encrypted with a key only its reader has[^rfc4120].',
      title: 'jlee opens a file share (example)',
      frames: [
        { cap: 'The laptop asks the DC\'s Key Distribution Center (KDC) for a TGT and proves it knows jlee\'s password by sending the current time encrypted with a key derived from it (pre-authentication).', hl: [] },
        { cap: 'The DC returns the TGT, encrypted with the **krbtgt key** so only DCs can read it, and a session key encrypted with **jlee\'s key**. It logs event 4768[^ev4768].', hl: [3, 4] },
        { cap: 'To open the file server, the laptop sends the TGT back with an authenticator (the time, encrypted with the session key) and the service name cifs/fs01.', hl: [3] },
        { cap: 'The DC returns a service ticket encrypted with **the file server\'s own key**, and a new session key. It logs event 4769[^ev4769]. It does not check whether jlee may use the share.', hl: [14] },
        { cap: 'The file server decrypts the ticket with its own key, reads jlee\'s groups from it and decides access itself. It logs event 4624 with logon type 3.', hl: [14] },
        { cap: 'Optionally the server proves its identity back (mutual authentication). The password never crossed the network.', hl: [] },
      ],
      draw: (f) => Seq(KL, KM, f, { gx: 150, rh: 34 }),
      art: {
        title: 'The laptop\'s ticket cache: klist output (example)', lang: 'log',
        body: `C:\\> klist\n\nCached Tickets: (2)\n\n#0>     Client: jlee @ ${REALM}\n        Server: krbtgt/${REALM} @ ${REALM}\n        KerbTicket Encryption Type: AES-256-CTS-HMAC-SHA1-96\n        Ticket Flags 0x40e10000 -> forwardable renewable initial pre_authent name_canonicalize\n        Start Time: 12/11/2026 8:02:11 (local)\n        End Time:   12/11/2026 18:02:11 (local)\n        Renew Time: 12/18/2026 8:02:11 (local)\n        Session Key Type: AES-256-CTS-HMAC-SHA1-96\n        Kdc Called: DC01.ad.alder-county.example\n\n#1>     Client: jlee @ ${REALM}\n        Server: cifs/fs01.ad.alder-county.example @ ${REALM}\n        KerbTicket Encryption Type: AES-256-CTS-HMAC-SHA1-96\n        Ticket Flags 0x40a10000 -> forwardable renewable pre_authent name_canonicalize\n        Start Time: 12/11/2026 8:03:40 (local)\n        End Time:   12/11/2026 18:02:11 (local)\n        Renew Time: 12/18/2026 8:02:11 (local)\n        Session Key Type: AES-256-CTS-HMAC-SHA1-96\n        Kdc Called: DC01.ad.alder-county.example`,
        hl: [5],
      },
      note: 'By default a TGT lasts 10 hours[^krbtgt] and can be renewed for up to 7 days[^renew]. Within that time a stolen TGT works without the password.',
    });

    const KEYS = [
      { k: 'user', name: 'jlee\'s key (or NT hash)', rows: [1, 2], out: 'request TGTs as jlee and act as her until her password changes. Where RC4 is allowed, her NT hash is her Kerberos key, so a hash from LSASS is enough ("overpass-the-hash")[^rfc4757].' },
      { k: 'tgt', name: 'a TGT from memory', rows: [], out: 'replay it from another machine (pass-the-ticket) until it expires: 10 hours, renewable for 7 days by default[^krbtgt][^renew].' },
      { k: 'svc', name: 'svc-sql\'s password', rows: [3], out: 'log in as svc-sql, and forge service tickets to SQL01 for any user (a "silver ticket"). The DC never sees forged service tickets, so it does not log a 4769 for them[^t1558002].' },
      { k: 'krbtgt', name: 'the krbtgt key', rows: [0], out: 'forge a TGT for any user, with any groups and any lifetime (a [[goldenticket|golden ticket]]). Every DC accepts it, because it decrypts correctly[^t1558001].' },
    ];
    st({
      text: 'Each piece of a Kerberos exchange is locked with a different key, so what an attacker can forge depends on which key they stole; pick a stolen secret.',
      title: 'Which key locks which box',
      state: { key: 3 },
      controls: [{ k: 'key', type: 'choice', label: 'The attacker has', options: KEYS.map((x, i) => [i, x.name]) }],
      cap: (s) => `With ${KEYS[s.key].name}, the attacker can ${KEYS[s.key].out}`,
      draw: (f, s) => {
        const on = KEYS[s.key].rows;
        const rows = [['Box', 'Locked with the key of'], ['TGT', 'krbtgt'], ['Pre-authentication time', 'jlee'], ['Session key in the AS-REP', 'jlee'], ['Service ticket for SQL01', 'svc-sql (the account with the SPN)']];
        const hi = {}; on.forEach((r) => { hi[r + 1] = 'acc'; });
        return Table(rows, { colW: [176, 196], hi });
      },
      note: 'Service tickets for computers (such as cifs/fs01) are locked with the computer account\'s key, a random password Windows changes itself; tickets for user accounts with an SPN are locked with a password a person chose.',
    });

    const EVS = [
      { name: '4768: TGT issued', ev: 4768, body: `<EventID>4768</EventID>  A Kerberos authentication ticket (TGT) was requested.\n<Data Name="TargetUserName">jlee</Data>\n<Data Name="ServiceName">krbtgt</Data>\n<Data Name="TicketEncryptionType">0x12</Data>\n<Data Name="PreAuthType">2</Data>\n<Data Name="IpAddress">::ffff:10.20.4.118</Data>\n<Data Name="Status">0x0</Data>`, hl: [1, 4],
        cap: 'A normal login. Encryption type 0x12 is AES-256; pre-authentication type 2 means the client proved the password with an encrypted timestamp.' },
      { name: '4771: wrong password', ev: 4771, body: `<EventID>4771</EventID>  Kerberos pre-authentication failed.\n<Data Name="TargetUserName">jlee</Data>\n<Data Name="ServiceName">krbtgt/${REALM}</Data>\n<Data Name="Status">0x18</Data>\n<Data Name="PreAuthType">2</Data>\n<Data Name="IpAddress">::ffff:10.20.250.14</Data>`, hl: [3, 5],
        cap: 'Failure code 0x18 is a wrong password; it is logged as 4771, not 4768[^ev4768]. Many 4771s across many accounts from one address suggest password spraying; 10.20.250.14 is a VPN client address.' },
      { name: '4769: service ticket', ev: 4769, body: `<EventID>4769</EventID>  A Kerberos service ticket was requested.\n<Data Name="TargetUserName">jlee@${REALM}</Data>\n<Data Name="ServiceName">FS01$</Data>\n<Data Name="TicketEncryptionType">0x12</Data>\n<Data Name="IpAddress">::ffff:10.20.4.118</Data>\n<Data Name="Status">0x0</Data>`, hl: [2],
        cap: 'Normal: a ticket for a computer account (the name ends in $), encrypted with AES-256.' },
      { name: '4769: RC4, user account', ev: 4769, body: `<EventID>4769</EventID>  A Kerberos service ticket was requested.\n<Data Name="TargetUserName">kmorales@${REALM}</Data>\n<Data Name="ServiceName">svc-sql</Data>\n<Data Name="TicketEncryptionType">0x17</Data>\n<Data Name="IpAddress">::ffff:10.20.4.51</Data>\n<Data Name="Status">0x0</Data>`, hl: [2, 3],
        cap: 'Worth a look: type 0x17 is RC4, the fastest to crack, for a service run by a user account. This is what [[kerberoasting]] looks like from the DC[^t1558003].' },
    ];
    st({
      text: 'Domain controllers log every TGT as event 4768 and every service ticket as 4769, with the account, the client address and the encryption type, which makes their logs the record of who asked for what[^ev4768][^ev4769]; pick an event.',
      title: 'Kerberos events on DC01 (example values, real field names)',
      state: { e: 0 },
      controls: [{ k: 'e', type: 'choice', label: 'Event', options: EVS.map((x, i) => [i, x.name]) }],
      cap: (s) => EVS[s.e].cap,
      draw: (f, s) => Stages(EVS.map((x, i) => ({ s: String(x.ev), sub: x.name.split(': ')[1], cls: i === s.e ? 'acc' : '', set: ['e', i] })), { bw: 84, gap: 10 }),
      art: { title: 'Security log, DC01, event XML trimmed (example)', lang: 'log', body: (s) => EVS[s.e].body, hl: (s) => EVS[s.e].hl },
      note: 'Encryption type codes: 0x11 is AES-128, 0x12 AES-256, 0x17 RC4-HMAC[^ev4769]. Since the January 2025 update, 4768 and 4769 also list each account\'s available keys.',
    });
    q({
      q: 'An attacker has stolen the krbtgt key. Which statement is true?',
      choices: ['They can forge a TGT for any user, and every DC will accept it', 'They can read every user\'s password in plain text', 'They need each user\'s password before they can use a forged ticket'],
      a: 0,
      why: 'DCs trust any TGT they can decrypt with the krbtgt key. The forger chooses the user, the groups and the lifetime: a golden ticket.',
      hints: ['', 'Kerberos keys are derived from passwords; the krbtgt key does not reveal other users\' passwords.', 'The ticket itself is the proof of identity.'],
    });

    // ---------------------------------------------------------------- chapter 3
    ch('Stealing credentials and reusing them');
    const LOGONS = [
      ['Sign in at the console', 'Interactive', '2', true],
      ['Remote Desktop', 'RemoteInteractive', '10', true],
      ['Open a file share (net use)', 'Network', '3', false],
      ['PowerShell remoting', 'Network', '3', false],
      ['PsExec with -u and -p', 'Network + Interactive', '3 and 2', true],
      ['Scheduled task with a saved password', 'Batch', '4', true],
    ];
    st({
      text: 'Whether an admin leaves reusable credentials behind depends on how they log on: interactive and Remote Desktop logons leave the [[nthash|NT hash]] and Kerberos tickets in [[lsass]] memory, network logons do not[^logontypes]; pick how the admin connects.',
      title: 'A help-desk admin connects to a server (example)',
      state: { m: 1 },
      controls: [{ k: 'm', type: 'choice', label: 'The admin uses', options: LOGONS.map((x, i) => [i, x[0]]) }],
      calc: (s) => ({ type: LOGONS[s.m][1], n: LOGONS[s.m][2], left: LOGONS[s.m][3] ? 'leaves' : 'does not leave' }),
      cap: 'A **{type}** logon (type {n}) **{left}** reusable credentials in LSASS on the server.',
      draw: (f, s) => {
        const left = LOGONS[s.m][3];
        return H([
          Node('user', 'adm-tnguyen', { sub: 'help-desk admin', cls: 'blu' }),
          Arrow({ len: 60, label: `type ${LOGONS[s.m][2]}` }),
          V([Node('server', 'FS01', { sub: 'file server' }), Box(left ? ['NT hash', 'Kerberos TGT'] : ['nothing reusable'], { cls: left ? 'acc' : 'blu', size: 12, w: 150, sub: 'in lsass.exe' })], { gap: 8 }),
        ], { gap: 10 });
      },
      art: { title: 'Event 4624 on FS01, trimmed (example)', lang: 'log', body: (s) => `An account was successfully logged on.\nLogon Information:\n\tLogon Type:\t\t${LOGONS[s.m][2].split(' ')[0]}\nNew Logon:\n\tAccount Name:\t\tadm-tnguyen\n\tAccount Domain:\t\tALDER\nNetwork Information:\n\tWorkstation Name:\tHELPDESK-07\n\tSource Network Address:\t10.20.4.77`, hl: [2] },
      note: 'Microsoft\'s list covers more tools; the rule of thumb is that anything that types the password on the server (console, RDP, RUNAS, saved passwords) leaves it there for the next person with admin rights.',
    });

    st({
      text: 'An attacker with admin rights copies [[lsass]] memory and reads the credentials out of it; LSA protection stops ordinary processes from reading that memory, and [[credguard]] moves the secrets out of it[^t1003001][^lsaprot]; switch each on.',
      title: 'Dumping LSASS on a compromised PC (example)',
      state: { ppl: false, cg: false },
      controls: [{ k: 'ppl', type: 'toggle', label: 'LSA protection (RunAsPPL)' }, { k: 'cg', type: 'toggle', label: 'Credential Guard' }],
      calc: (s) => ({ res: s.ppl ? 'the dump is refused: the attacker\'s process is not protected' : s.cg ? 'the dump works but does not hold usable hashes or TGTs' : 'the dump holds every logged-on user\'s NT hash and Kerberos tickets' }),
      cap: 'Result: **{res}**.',
      draw: (f, s) => {
        const blocked = s.ppl, empty = s.cg && !s.ppl;
        const lsass = Box(s.cg ? ['lsass.exe', '(no secrets)'] : ['lsass.exe', 'NT hashes, TGTs'], { w: 140, cls: s.ppl ? 'blu' : s.cg ? '' : 'acc', size: 12.5 });
        const iso = s.cg ? Box(['LSAIso', 'NT hashes, TGTs'], { w: 140, cls: 'blu', size: 12.5, sub: 'isolated by VBS' }) : null;
        return H([
          V([Node('attacker', 'rundll32.exe', { sub: 'running as admin', cls: 'acc' })]),
          Arrow({ len: 70, label: blocked ? 'denied' : 'MiniDump', cls: blocked ? 'blu' : 'acc', dash: blocked }),
          V([lsass, iso], { gap: 10 }),
        ], { gap: 8 });
      },
      art: {
        title: 'Event 4688 (process creation), trimmed (example)', lang: 'log',
        body: 'A new process has been created.\nCreator Subject:\n\tAccount Name:\t\tAdministrator\n\tAccount Domain:\t\tLAPTOP-118\nProcess Information:\n\tNew Process Name:\tC:\\Windows\\System32\\rundll32.exe\n\tCreator Process Name:\tC:\\Windows\\System32\\cmd.exe\n\tProcess Command Line:\trundll32.exe C:\\Windows\\System32\\comsvcs.dll, MiniDump 712 C:\\Windows\\Temp\\d.bin full',
        hl: [7],
      },
      note: 'Credential Guard is on by default on Windows 11 22H2 and later and on Windows Server 2025 for domain-joined machines that meet its hardware and licence requirements, except domain controllers[^credguard]. The comsvcs.dll MiniDump command line is a well-known way to dump LSASS with a built-in Windows file[^t1003001].',
    });

    const NL = [['Attacker PC', null, 'attacker'], ['FS01', null, 'server'], ['DC01', null, 'server']];
    const NM = [
      { a: 0, b: 1, label: 'NEGOTIATE' },
      { a: 1, b: 0, label: 'CHALLENGE: 8 bytes', ret: true },
      { a: 0, b: 1, label: 'AUTHENTICATE' },
      { a: 1, b: 2, label: 'check (Netlogon)' },
      { a: 2, b: 1, label: 'valid', ret: true },
    ];
    st({
      text: 'In [[ntlm]] the client proves its identity with a response computed from the server\'s random challenge and the account\'s [[nthash|NT hash]], so the hash alone is enough to log in: [[pth|pass-the-hash]][^msnlmp][^t1550002].',
      title: 'Pass-the-hash to a file server (example)',
      frames: [
        { cap: 'The attacker has adm-tnguyen\'s NT hash, copied from LSASS on a PC, but not the password. Their machine starts NTLM with FS01.' },
        { cap: 'FS01 replies with an 8-byte random challenge.' },
        { cap: 'The client computes the response from the challenge with HMAC-MD5, using a key derived from the NT hash, user name and domain (NTLMv2). The password itself is never used, so the hash works just as well.' },
        { cap: 'FS01 cannot check the response itself; it passes it to a domain controller over Netlogon. The DC logs event 4776[^ev4776].' },
        { cap: 'The DC recomputes the response from the hash it stores and confirms it. FS01 logs event 4624: logon type 3, authentication package NTLM.' },
      ],
      draw: (f) => Seq(NL, NM, f, { gx: 150, rh: 34 }),
      art: {
        title: 'Event 4624 on FS01, trimmed (example)', lang: 'log',
        body: 'An account was successfully logged on.\nLogon Information:\n\tLogon Type:\t\t3\nNew Logon:\n\tAccount Name:\t\tadm-tnguyen\n\tAccount Domain:\t\tALDER\nNetwork Information:\n\tWorkstation Name:\tLAPTOP-118\n\tSource Network Address:\t10.20.4.118\nDetailed Authentication Information:\n\tLogon Process:\t\tNtLmSsp\n\tAuthentication Package:\tNTLM\n\tPackage Name (NTLM only):\tNTLM V2',
        hl: [2, 8, 11],
      },
      note: 'A help-desk admin account logging on with NTLM from a clerk\'s laptop is the anomaly. Microsoft has deprecated NTLM and plans to disable network NTLM by default in the next major Windows Server release[^ntlmoff]; members of the Protected Users group already cannot use it[^protected].',
    });

    const PCS = 40;
    st({
      text: 'Local administrator accounts often share one password across many PCs, so one stolen local admin hash opens all of them; [[laps]] gives each computer its own random password and rotates it[^laps]; switch it on.',
      title: 'One stolen local Administrator hash (example, 40 PCs)',
      state: { laps: false },
      controls: [{ k: 'laps', type: 'toggle', label: 'Windows LAPS on every PC' }],
      calc: (s) => ({ n: s.laps ? 1 : PCS }),
      cap: 'The hash from LAPTOP-118 opens **{n} of 40** PCs.',
      draw: (f, s) => {
        const cells = [...Array(5)].map((_, r) => [...Array(8)].map((_, c) => ((r === 0 && c === 0) || !s.laps ? 'acc' : 'blu')));
        return Grid(['row 1', 'row 2', 'row 3', 'row 4', 'row 5'], ['1', '2', '3', '4', '5', '6', '7', '8'], cells, { cs: 30, cwd: 38 });
      },
      art: {
        title: 'Reading one PC\'s LAPS password: Get-LapsADPassword (example)', lang: 'log',
        body: 'PS> Get-LapsADPassword -Identity LAPTOP-118 -AsPlainText\n\nComputerName        : LAPTOP-118\nAccount             : Administrator\nPassword            : (random, rotated)\nPasswordUpdateTime  : 12/1/2026 3:14:07 AM\nExpirationTimestamp : 12/31/2026 3:14:07 AM\nSource              : EncryptedPassword\nDecryptionStatus    : Success\nAuthorizedDecryptor : ALDER\\LAPS Readers',
      },
      note: 'Windows LAPS has been built into Windows since the April 11, 2023 update, and stores passwords in Active Directory or Microsoft Entra ID[^laps]. Limit who may read them: a LAPS reader can open every PC in its scope.',
    });
    q({
      q: 'A help-desk admin fixes a clerk\'s PC over Remote Desktop. A week later malware gets admin rights on that PC. What can it take?',
      choices: ['Nothing: the admin has logged off', 'Possibly the admin\'s NT hash or Kerberos tickets, if they are still in LSASS memory', 'Only the clerk\'s files'],
      a: 1,
      why: 'Remote Desktop is a RemoteInteractive (type 10) logon, which puts reusable credentials in LSASS. Credentials can outlive the session; that is why admins of high-value systems must not log on interactively to ordinary PCs.',
      hints: ['Logging off does not guarantee every credential is gone from memory.', '', 'Admin rights on the PC give access to more than files.'],
    });

    // ---------------------------------------------------------------- chapter 4
    ch('Kerberoasting, AS-REP roasting and certificate templates');
    const ROAST = [
      { s: 'List accounts with an SPN', sub: 'an LDAP query any user may run' },
      { s: 'Request a service ticket for each', sub: 'normal Kerberos, event 4769' },
      { s: 'Guess passwords offline', sub: 'no failed logins, no lockouts' },
      { s: 'Log in as the service account', sub: 'with all of its rights' },
    ];
    st({
      text: 'Any domain user can ask for a service ticket for any [[spn]], and the ticket is encrypted with a key made from the service account\'s password, so the attacker can take it away and guess the password at full speed: [[kerberoasting]][^t1558003].',
      title: 'Kerberoasting in four steps',
      frames: [
        { cap: 'The attacker, logged in as any employee, asks the directory which user accounts have an SPN. Service accounts with old, human-chosen passwords stand out.' },
        { cap: 'For each one they request a service ticket. The DC issues it like any other and logs an ordinary 4769[^ev4769].' },
        { cap: 'On their own computer they try passwords until one decrypts the ticket. The domain does not see these guesses.' },
        { cap: 'The correct guess is the account\'s password. Service accounts often have more rights than they need, sometimes Domain Admin[^t1558003].' },
      ],
      draw: (f) => Stages(ROAST, { on: f, done: true, bw: 170, perRow: 2 }),
      art: {
        title: 'What the attacker sees first: user accounts with an SPN (example)', lang: 'log',
        body: 'PS> Get-ADUser -Filter "ServicePrincipalName -like \'*\'" -Properties ServicePrincipalName, PasswordLastSet |\n      Select-Object Name, PasswordLastSet, ServicePrincipalName\n\nName        PasswordLastSet        ServicePrincipalName\n----        ---------------        --------------------\nsvc-sql     3/14/2016 9:12:44 AM   {MSSQLSvc/sql01.ad.alder-county.example:1433}\nsvc-web     8/2/2019 2:30:10 PM    {HTTP/intranet.ad.alder-county.example}\nsvc-backup  1/9/2024 11:05:51 AM   {backupsvc/bk01.ad.alder-county.example}',
        hl: [5],
      },
    });

    const RATE = { rc4: 3478000000, aes: 2562900 };
    const CHARSETS = [[26, 'lowercase letters (26)'], [62, 'letters and digits (62)'], [95, 'every keyboard character (95)']];
    const human = (sec) => {
      for (const [unit, size] of [['years', 31557600], ['days', 86400], ['hours', 3600], ['minutes', 60]]) {
        if (sec >= size) {
          const v = sec / size;
          if (unit === 'years' && v >= 1e6) return 'over a million years';
          return v >= 10 ? `${Math.round(v).toLocaleString('en-US')} ${unit}` : `${v.toFixed(1)} ${unit}`;
        }
      }
      return `${sec.toFixed(1)} seconds`;
    };
    const lg = (sec) => Math.max(0, Math.min(14, Math.log10(Math.max(1, sec))));
    st({
      text: 'How long a guess takes depends on the password\'s length and alphabet and on the ticket\'s encryption: one gaming GPU tries 3.5 billion RC4 guesses a second but only 2.6 million AES-256 guesses[^hashcat]; change the password.',
      title: 'Worst-case time to try every password (one RTX 4090; more GPUs divide it)',
      state: { len: 10, cs: 62, gpus: 1 },
      controls: [
        { k: 'len', type: 'range', min: 6, max: 24, step: 1, label: 'Password length', fmt: (v) => v + ' characters' },
        { k: 'cs', type: 'choice', label: 'Alphabet', options: CHARSETS, fmt: (v) => String(v) },
        { k: 'gpus', type: 'choice', label: 'Attacker\'s GPUs', options: [[1, '1'], [8, '8'], [100, '100']], fmt: (v) => String(v) },
      ],
      calc: (s) => {
        const space = s.cs ** s.len, rc4 = space / (RATE.rc4 * s.gpus), aes = space / (RATE.aes * s.gpus);
        return { rc4: human(rc4), aes: human(aes), rc4s: rc4, aess: aes };
      },
      cap: 'RC4 ticket: **{rc4}**. AES-256 ticket: **{aes}**. These are upper limits for random passwords; a human-chosen password falls to a wordlist far sooner.',
      draw: (f, s) => {
        const space = s.cs ** s.len, rc4 = space / (RATE.rc4 * s.gpus), aes = space / (RATE.aes * s.gpus);
        const bands = [{ from: 0, to: 3.56, label: 'within an hour', cls: 'acc' }, { from: 3.56, to: 7.5, label: 'within a year', cls: 'acc' }, { from: 7.5, to: 14, label: 'longer', cls: 'blu' }];
        const sc = (v) => Scale({ min: 0, max: 14, width: 380, bands, marks: [{ v: lg(v), label: human(v) }], ticks: [0, 1.78, 4.94, 7.5, 10.5], fmt: (t) => ({ 0: '1 s', 1.78: '1 min', 4.94: '1 day', 7.5: '1 yr', 10.5: '1,000 yr' })[t] });
        const lab = (t) => T(t, { size: 12.5, cls: 'bold', anchor: 'start' });
        return V([lab('RC4 service ticket (0x17)'), sc(rc4), lab('AES-256 service ticket (0x12)'), sc(aes)], { gap: 4, align: 'left' });
      },
      art: {
        title: 'Python: the same arithmetic (prints what the comments say)', lang: 'py',
        body: (s) => {
          const space = s.cs ** s.len;
          return `RATE = {"rc4": 3_478_000_000, "aes256": 2_562_900}  # guesses per second, one RTX 4090 (hashcat benchmark)
LENGTH, ALPHABET, GPUS = ${s.len}, ${s.cs}, ${s.gpus}

def human(seconds):
    for unit, size in (("years", 31_557_600), ("days", 86_400), ("hours", 3_600), ("minutes", 60)):
        if seconds >= size:
            v = seconds / size
            if unit == "years" and v >= 1e6:
                return "over a million years"
            return f"{v:,.0f} {unit}" if v >= 10 else f"{v:.1f} {unit}"
    return f"{seconds:.1f} seconds"

space = ALPHABET ** LENGTH  # every possible password of this length
print("RC4:", human(space / (RATE["rc4"] * GPUS)))  # RC4: ${human(space / (RATE.rc4 * s.gpus))}
print("AES-256:", human(space / (RATE["aes256"] * GPUS)))  # AES-256: ${human(space / (RATE.aes * s.gpus))}`;
        },
        hl: [1],
      },
      note: 'Benchmark: hashcat modes 13100 (RC4 service ticket, 3,478 million guesses per second) and 19700 (AES-256, 2.56 million) on one RTX 4090[^hashcat]. MITRE recommends service-account passwords of 25 or more characters, AES instead of RC4, and managed service accounts[^t1558003]; a [[gmsa]] password is 240 random bytes, changed every 30 days[^gmsa].',
    });

    const EV69 = [
      ['jlee', 'cifs/fs01', '0x12'], ['jlee', 'HTTP/intranet', '0x12'], ['svc-backup', 'cifs/fs01', '0x17'], ['svc-backup', 'cifs/fs02', '0x17'],
      ['kmorales', 'MSSQLSvc/sql01', '0x17'], ['kmorales', 'HTTP/intranet', '0x17'], ['kmorales', 'backupsvc/bk01', '0x17'],
      ['kmorales', 'MSSQLSvc/sql02', '0x17'], ['kmorales', 'HTTP/gis', '0x17'], ['kmorales', 'FIMService/idm01', '0x17'], ['tnguyen', 'cifs/fs01', '0x12'],
    ];
    const roasters = (th) => {
      const m = {};
      for (const [u, spn, e] of EV69) if (e === '0x17') (m[u] = m[u] || new Set()).add(spn);
      return Object.keys(m).filter((u) => m[u].size >= th).sort();
    };
    const pyList = (a) => '[' + a.map((x) => `'${x}'`).join(', ') + ']';
    st({
      text: 'Kerberoasting shows up on the DC as one account asking for RC4 tickets to many different services in a few minutes; since Microsoft\'s 2026 updates, DCs by default issue RC4 service tickets only for service accounts explicitly set to allow RC4, so such requests stand out more[^t1558003][^rc4kb]; move the threshold.',
      title: 'Finding Kerberoasting in ten minutes of 4769 events (example)',
      state: { th: 4 },
      controls: [{ k: 'th', type: 'range', min: 1, max: 7, step: 1, label: 'Alert when one account requests RC4 tickets for at least', fmt: (v) => `${v} services` }],
      calc: (s) => { const r = roasters(s.th); return { who: r.length ? r.join(' and ') : 'nobody', n: r.length }; },
      cap: 'Flagged: **{who}**. kmorales asked for 6 RC4 tickets; svc-backup\'s 2 RC4 requests are a legacy backup job that still needs fixing.',
      draw: (f, s) => {
        const flagged = new Set(roasters(s.th));
        const rows = [['Account', 'Service', 'Type']].concat(EV69.map(([u, spn, e]) => [{ s: u, mono: true, cls: flagged.has(u) && e === '0x17' ? 'acc' : '' }, { s: spn, mono: true }, { s: e, mono: true }]));
        return Table(rows, { colW: [104, 160, 56], size: 12 });
      },
      art: {
        title: 'Python: the detection rule (prints what the comment says)', lang: 'py',
        body: (s) => `from collections import defaultdict

EVENTS = [  # (account, service, ticket encryption type) from 4769 events, 22:10-22:20
${EV69.map(([u, spn, e]) => `    ("${u}", "${spn}", "${e}"),`).join('\n')}
]
THRESHOLD = ${s.th}

services = defaultdict(set)
for account, service, etype in EVENTS:
    if etype == "0x17":  # RC4: the type worth cracking
        services[account].add(service)

print(sorted(a for a, svcs in services.items() if len(svcs) >= THRESHOLD))  # ${pyList(roasters(s.th))}`,
        hl: [EV69.length + 4],
      },
      note: 'From April 2026, Windows updates make DCs assume AES only for accounts without an explicit encryption setting, and since July 2026 that can no longer be rolled back[^rc4kb]. Services whose accounts an administrator explicitly set to allow RC4, and DCs whose default encryption setting was set by hand to include RC4, still produce RC4 tickets, so audit those settings.',
    });
    q({
      q: 'Which change makes Kerberoasting a service account useless?',
      choices: ['Requiring MFA for every user', 'Running the service under a group managed service account', 'Changing the service account\'s password to a 10-character one with symbols'],
      a: 1,
      why: 'A gMSA password is 240 random bytes that Windows changes every 30 days, so offline guessing cannot find it. MFA does not apply to service tickets, and a password a person chose can be guessed offline without a limit on attempts.',
      hints: ['Service tickets are issued to any logged-in user without a second factor.', '', 'People pick passwords that are in wordlists, and offline guessing never locks the account.'],
    });

    const ASR = {
      on: [
        { a: 0, b: 1, label: 'login request (AS-REQ), without proof' },
        { a: 1, b: 0, label: 'login reply (AS-REP), locked with its key', ret: true, keep: 'acc' },
        { a: 0, b: 0, self: 'guess the password offline', cls: 'acc' },
      ],
      off: [
        { a: 0, b: 1, label: 'login request (AS-REQ), without proof' },
        { a: 1, b: 0, label: 'error 0x19: pre-authentication required', ret: true, cls: 'blu' },
      ],
    };
    st({
      text: 'For an account set to "Do not require Kerberos preauthentication", the DC sends the login reply to anyone who asks, and part of that reply is encrypted with a key made from the account\'s password, so an attacker can take it away and guess offline: [[asrep|AS-REP roasting]][^t1558004][^asdad]; flip the setting.',
      title: 'An attacker asks DC01 for copier-scan\'s login reply (example account)',
      state: { np: true },
      controls: [{ k: 'np', type: 'toggle', label: 'Do not require Kerberos preauthentication' }],
      cap: (s) => (s.np
        ? 'The DC sends the AS-REP to anyone who asks. Where a DC still issues an RC4 version of this reply, one RTX 4090 tries 3.6 billion guesses a second against it, about as fast as against a Kerberoasted RC4 ticket[^hashcat][^rc4kb].'
        : 'The DC refuses with KDC_ERR_PREAUTH_REQUIRED (0x19) until the client proves the password with [[preauth|pre-authentication]], so the attacker does not get anything to crack[^ev4768][^rfc4120].'),
      draw: (f, s) => { const m = s.np ? ASR.on : ASR.off; return Seq([['Attacker', null, 'attacker'], ['DC01', null, 'server']], m, m.length - 1, { gx: 290, rh: 40 }); },
      art: {
        title: 'What DC01 returns and logs (example)',
        lang: 'log',
        wrap: true,
        body: (s) => (s.np
          ? '<EventID>4768</EventID>  A Kerberos authentication ticket (TGT) was requested.\n<Data Name="TargetUserName">copier-scan</Data>\n<Data Name="ServiceName">krbtgt</Data>\n<Data Name="TicketEncryptionType">0x17</Data>\n<Data Name="PreAuthType">0</Data>\n<Data Name="IpAddress">::ffff:10.20.4.51</Data>\n<Data Name="Status">0x0</Data>'
          : 'Kerberos error reply (KRB-ERROR) to 10.20.4.51:\nKDC_ERR_PREAUTH_REQUIRED (0x19)\n"Additional pre-authentication required"'),
        hl: (s) => (s.np ? [3, 4] : [1]),
      },
      note: 'Accounts require pre-authentication by default; the setting exists for old systems that cannot do it. The joint guide from ASD, CISA, NSA and partners says to require it on every account, and where an account must skip it, to keep it out of privileged groups and give it a unique password of at least 15 characters (30 for a service account)[^asdad]. The setting is the DONT_REQ_PREAUTH flag, 0x400000, in userAccountControl[^uac]. The attack shows as 4768 with pre-authentication type 0[^ev4768][^t1558004].',
    });

    const TPL = [
      { k: 'en', label: 'Security: Domain Users may enroll', need: true, why: 'only accounts with enrollment rights can request a certificate from it' },
      { k: 'eku', label: 'Extensions: Client Authentication', need: true, why: 'a certificate limited to Server Authentication cannot be used to log on' },
      { k: 'sup', label: 'Subject name: Supply in the request', need: true, why: 'the requester cannot write another user\'s name into the certificate' },
      { k: 'mgr', label: 'Issuance: CA manager approval', need: false, why: 'every request waits until a certificate manager approves or denies it' },
      { k: 'sig', label: 'Issuance: Authorized signature required', need: false, why: 'every request must be signed by an existing authorized certificate' },
    ];
    const tplLines = (s) => {
      const L = [
        ['# ESC1 test from "Certified Pre-Owned" (2021)'],
        ['AUTH_EKUS = {'],
        ['    "1.3.6.1.5.5.7.3.2",       # Client Auth'],
        ['    "1.3.6.1.5.2.3.4",         # PKINIT'],
        ['    "1.3.6.1.4.1.311.20.2.2",  # Smart Card Logon'],
        ['    "2.5.29.37.0",             # Any Purpose'],
        ['}'],
        ['tpl = {  # the Alder-WebServer template (example)'],
        [`    "enroll": [${s.en ? '"Domain Admins", "Domain Users"' : '"Domain Admins"'}],`, 'en'],
        ['    "pKIExtendedKeyUsage": [', 'eku'],
        ['        "1.3.6.1.5.5.7.3.1",  # Server Auth', 'eku'],
        ...(s.eku ? [['        "1.3.6.1.5.5.7.3.2",  # Client Auth', 'eku']] : []),
        ['    ],', 'eku'],
        ['    # 0x1: CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT'],
        [`    "msPKI-Certificate-Name-Flag": ${s.sup ? '0x1' : '0x0'},`, 'sup'],
        ['    # 0x2: CT_FLAG_PEND_ALL_REQUESTS (approval)'],
        [`    "msPKI-Enrollment-Flag": ${s.mgr ? '0x2' : '0x0'},`, 'mgr'],
        [`    "msPKI-RA-Signature": ${s.sig ? 1 : 0},`, 'sig'],
        ['}'],
        ['ekus = set(tpl["pKIExtendedKeyUsage"])'],
        ['name_flag = tpl["msPKI-Certificate-Name-Flag"]'],
        ['enroll_flag = tpl["msPKI-Enrollment-Flag"]'],
        ['esc1 = all(['],
        ['    "Domain Users" in tpl["enroll"],'],
        ['    not ekus or bool(ekus & AUTH_EKUS),'],
        ['    (name_flag & 0x1) != 0,'],
        ['    (enroll_flag & 0x2) == 0,'],
        ['    tpl["msPKI-RA-Signature"] == 0,'],
        ['])'],
        [`print(esc1)  # ${s.esc1 ? 'True' : 'False'}`],
      ];
      return L;
    };
    st({
      text: 'When a [[certtemplate|certificate template]] in [[adcs|AD CS]] lets ordinary users enroll, allows client authentication and lets the requester write the [[san|subject alternative name]], any user can get a certificate as a domain admin: the case SpecterOps named [[esc1|ESC1]][^cpo][^asdad]; click a setting.',
      title: 'The Alder-WebServer certificate template, copied from WebServer (example)',
      state: { en: true, eku: true, sup: true, mgr: false, sig: false },
      controls: TPL.map((r) => ({ k: r.k, type: 'toggle', label: r.label.split(': ')[1] })),
      calc: (s) => { const blk = TPL.filter((r) => s[r.k] !== r.need); return { blk, esc1: blk.length === 0 }; },
      cap: (s) => (s.esc1
        ? 'All five settings match ESC1: jlee, or any other domain user, can get a certificate that names adm-rortiz, with adm-rortiz\'s [[sid|SID]], and log on with it as a Domain Admin[^cpo][^asdad][^sopatch].'
        : `The template no longer matches ESC1: ${s.blk.map((r) => r.why).join('; ')}[^cpo].`),
      draw: (f, s) => V([
        Table([['Template setting', 'Set?', 'ESC1 needs'], ...TPL.map((r) => [r.label, { s: s[r.k] ? 'yes' : 'no', set: [r.k, !s[r.k]], cls: s[r.k] === r.need ? 'acc' : 'blu', b: true }, r.need ? 'yes' : 'no'])], { colW: [232, 56, 84], size: 12 }),
        H([Node('user', 'jlee', { sub: 'Domain Users', lw: 92 }), Arrow({ len: 110, label: 'asks as adm-rortiz' }), Node('server', 'CA01', { sub: s.esc1 ? 'issues it' : 'does not issue it', cls: s.esc1 ? 'acc' : 'blu', lw: 110 })], { gap: 6 }),
      ], { gap: 14 }),
      art: {
        title: 'Python: the ESC1 test on the template (example)',
        lang: 'py',
        body: (s) => tplLines(s).map((l) => l[0]).join('\n'),
        hl: (s) => { const keys = s.esc1 ? TPL.map((r) => r.k) : s.blk.map((r) => r.k); return tplLines(s).map((l, i) => (l[1] && keys.includes(l[1]) ? i : -1)).filter((i) => i >= 0); },
      },
      note: 'The paper\'s authors suspect that admins copy the built-in WebServer template, which already lets the requester supply the subject, and add Client Authentication for an application where clients also prove who they are with a certificate (mutual TLS); the console then does not show a warning[^cpo]. The fixes from the joint guide: turn off "Supply in the request" on templates that allow client authentication, or require CA manager approval for them, remove authentication [[eku|EKUs]] that are not needed, and do not let ordinary users write to templates[^asdad].',
    });

    const PK = [
      { a: 0, b: 1, label: 'SAN+SID: adm-rortiz' },
      { a: 1, b: 0, label: 'certificate', ret: true },
      { a: 0, b: 2, label: 'PKINIT AS-REQ + certificate' },
      { a: 2, b: 0, label: 'TGT for adm-rortiz', ret: true },
    ];
    st({
      text: 'With an ESC1 template, the attacker gets a certificate that carries a Domain Admin\'s name and [[sid|SID]] and trades it at the DC for that admin\'s TGT through [[pkinit|PKINIT]], and the certificate keeps working after the admin\'s password changes, until it expires or is revoked[^cpo][^sopatch][^asdad].',
      title: 'From a certificate request to a Domain Admin TGT (example)',
      frames: [
        { cap: 'jlee\'s laptop sends a certificate request for the Alder-WebServer template with adm-rortiz\'s name in the subject alternative name and adm-rortiz\'s security identifier (SID) in the request. With CA auditing on, CA01 logs event 4886[^acsaudit][^cpo][^sopatch].', hl: [0, 1] },
        { cap: 'CA01 checks that jlee may enroll and issues the certificate, event 4887. Both events name jlee as the requester; the 2021 paper found that they do not show a name placed in the request\'s SAN extension or the template name, so the request can look routine[^cpo][^pkievents].', hl: [2, 3] },
        { cap: 'The laptop asks DC01 for a TGT and proves its identity with the certificate\'s private key instead of a password: PKINIT, the smart-card login[^cpo].', hl: [] },
        { cap: 'DC01 issues a TGT for adm-rortiz and logs 4768 with pre-authentication type 16, meaning a certificate was used, plus the certificate\'s issuer, serial number and thumbprint[^asdad][^ev4768]. An admin who never uses a smart card should not produce one.', hl: [4, 5, 6, 7] },
      ],
      draw: (f) => Seq([['LAPTOP-118', null, 'laptop'], ['CA01', null, 'server'], ['DC01', null, 'server']], PK, f, { gx: 156, rh: 38 }),
      art: {
        title: 'Events on CA01 and DC01, trimmed (example)',
        lang: 'log',
        wrap: true,
        body: 'CA01 4886  Certificate Services received a certificate request.\n  Request ID: 1187  Requester: ALDER\\jlee\nCA01 4887  Certificate Services approved a certificate request and issued a certificate.\n  Request ID: 1187  Requester: ALDER\\jlee\nDC01 4768  A Kerberos authentication ticket (TGT) was requested.\n<Data Name="TargetUserName">adm-rortiz</Data>\n<Data Name="PreAuthType">16</Data>\n<Data Name="CertIssuerName">Alder-CA01</Data>',
      },
      note: 'Since February 2025, domain controllers on current updates refuse a certificate that names a user but does not carry that user\'s SID or another strong mapping, and the September 2025 update removed the setting that turned this off[^kb5014754]. On an ESC1 template the CA copies a SID that the requester supplies, so the attacker adds adm-rortiz\'s SID to the request; SpecterOps added an option for this to its Certify tool in 2022[^mswcce][^sopatch]. AD CS does not audit by default: turn on auditing in the CA\'s properties and the Certification Services audit subcategory[^cpo][^asdad][^acsaudit]. MITRE reports APT29 abusing misconfigured AD CS templates to impersonate admin users, and advises treating CA servers as [[tier0|Tier 0]][^t1649].',
    });
    q({
      q: 'Web servers request their HTTPS certificates from the Alder-WebServer template (the example above). They need only ordinary server certificates, and "Supply in the request" must stay on. Which change stops ESC1 and keeps the web servers working?',
      choices: ['Reset adm-rortiz\'s password every week', 'Remove the Client Authentication EKU, so certificates from the template cannot be used to log on', 'Require MFA for every member of Domain Users'],
      a: 1,
      why: 'Web servers need Server Authentication, not Client Authentication. Without an authentication EKU, a certificate naming adm-rortiz is useless for logging on[^cpo][^asdad].',
      hints: ['A certificate issued for adm-rortiz stays valid when the password changes; only expiry or revocation ends it.', '', 'Kerberos accepts the certificate itself as proof of identity.'],
    });

    // ---------------------------------------------------------------- chapter 5
    ch('Owning the domain: DCSync, golden tickets and Group Policy');
    const DL = [['LAPTOP-118', null, 'attacker'], ['DC01', null, 'server']];
    const DM = [
      { a: 0, b: 1, label: 'DRSBind (as adm-rortiz)' },
      { a: 0, b: 1, label: 'DRSGetNCChanges: krbtgt' },
      { a: 1, b: 0, label: 'NT hash + Kerberos keys', ret: true },
    ];
    st({
      text: 'Domain controllers copy changes to each other with a replication protocol, and an account holding the "Replicating Directory Changes" and "Replicating Directory Changes All" rights can ask any DC for any account\'s password hashes the same way: [[dcsync]][^t1003006][^dsrights].',
      title: 'DCSync from a laptop (example)',
      frames: [
        { cap: 'Logged in with a stolen Domain Admin account, the attacker\'s laptop opens the DC\'s directory replication interface (MS-DRSR), as another domain controller would.' },
        { cap: 'It asks for the latest changes to one object: the krbtgt account. Administrators, Domain Admins, Enterprise Admins and the DCs\' own accounts hold the needed rights by default[^t1003006].' },
        { cap: 'The DC sends the account\'s NT hash and Kerberos keys. No program ran on the DC; it logs only an ordinary network logon and service ticket (4624, 4769) and, if auditing is set up, event 4662, the one event that names the replication right.' },
      ],
      draw: (f) => Seq(DL, DM, f, { gx: 230, rh: 36 }),
      art: {
        title: 'Event 4662 on DC01, trimmed (example)', lang: 'log',
        body: 'An operation was performed on an object.\nSubject:\n\tAccount Name:\t\tadm-rortiz\n\tAccount Domain:\t\tALDER\nObject:\n\tObject Server:\t\tDS\n\tObject Type:\t\t%{19195a5b-6da0-11d0-afd3-00c04fd930c9}\nOperation:\n\tAccesses:\t\tControl Access\n\tAccess Mask:\t\t0x100\n\tProperties:\t\tControl Access\n\t\t{1131f6ad-9c07-11d1-f79f-00c04fc2dcd2}\n\t\t{19195a5b-6da0-11d0-afd3-00c04fd930c9}',
        hl: [2, 11],
      },
      note: 'The first GUID is the Replicating Directory Changes All right[^dsrights]; the second is the domain object\'s class (domainDNS). MITRE lists DCSync in intrusions by Scattered Spider, LAPSUS$ and Storm-0501, and by APT29 in the SolarWinds compromise[^t1003006].',
    });

    const REQ = [
      { name: 'DC02$', who: 'the other domain controller', alert: false, why: 'domain controllers replicate all day; machine accounts end in $' },
      { name: 'MSOL_7c2e41a9d3b0', who: 'the Entra Connect sync account', alert: false, why: 'password hash sync needs replication rights; protect this account as Tier 0' },
      { name: 'adm-rortiz', who: 'an admin, from LAPTOP-118', alert: true, why: 'a person\'s account replicating secrets is DCSync until proven otherwise' },
    ];
    st({
      text: 'Event 4662 with access mask 0x100 and a replication-right GUID shows a replication request, and only DCs and a few sync accounts should ever make one, so the rule is to alert on everyone else[^ev4662][^sigma]; pick who asked.',
      title: 'A DCSync detection rule (example)',
      state: { r: 2 },
      controls: [{ k: 'r', type: 'choice', label: 'Replication requested by', options: REQ.map((x, i) => [i, x.name]) }],
      cap: (s) => `**${REQ[s.r].name}** (${REQ[s.r].who}): ${REQ[s.r].alert ? '**alert**' : 'no alert'}, because ${REQ[s.r].why}.`,
      draw: (f, s) => H([
        Node(REQ[s.r].alert ? 'attacker' : 'server', REQ[s.r].name, { sub: REQ[s.r].who, cls: REQ[s.r].alert ? 'acc' : 'blu', lw: 140 }),
        Arrow({ len: 50, label: 'replicate' }),
        Node('server', 'DC01', { sub: '4662 logged' }),
        Pill(REQ[s.r].alert ? 'ALERT' : 'expected', { cls: REQ[s.r].alert ? 'acc' : 'blu' }),
      ], { gap: 10 }),
      art: {
        title: 'Python: the rule (prints what the comment says)', lang: 'py',
        body: (s) => `RIGHTS = (
    "1131f6aa-9c07-11d1-f79f-00c04fc2dcd2",  # Replicating Directory Changes
    "1131f6ad-9c07-11d1-f79f-00c04fc2dcd2",  # Replicating Directory Changes All
    "89e95b76-444d-4c62-991a-0facbeda640c",  # Replicating Directory Changes In Filtered Set
)
event = {"EventID": 4662, "SubjectUserName": "${REQ[s.r].name}", "AccessMask": "0x100",
         "Properties": "%%7688 {1131f6ad-9c07-11d1-f79f-00c04fc2dcd2} {19195a5b-6da0-11d0-afd3-00c04fd930c9}"}

def is_dcsync(e):
    if e["EventID"] != 4662 or e["AccessMask"] != "0x100":
        return False
    if not any(g in e["Properties"] for g in RIGHTS):
        return False
    user = e["SubjectUserName"]
    return not (user.endswith("$") or user.startswith("MSOL_"))  # DCs and Entra Connect

print(is_dcsync(event))  # ${REQ[s.r].alert ? 'True' : 'False'}`,
        hl: [5],
      },
      note: '4662 appears only if "Directory Service Access" auditing is on and the domain object has an audit entry for the replication rights[^ev4662][^sigma].',
    });

    const RESETS = [
      { cur: 'key 7 (stolen)', prev: 'key 6', ok: true },
      { cur: 'key 8', prev: 'key 7 (stolen)', ok: true },
      { cur: 'key 9', prev: 'key 8', ok: false },
    ];
    st({
      text: 'A [[goldenticket|golden ticket]] stays valid until the [[krbtgt]] key changes, and DCs also accept tickets made with the previous key, so the password must be reset twice, at least 10 hours apart, to cut the forger off[^krbtgt][^cm0050]; reset it.',
      title: 'krbtgt keys the domain controllers accept',
      state: { n: 0 },
      controls: [{ k: 'n', type: 'choice', label: 'krbtgt password resets since the theft', options: [[0, 'none'], [1, 'one'], [2, 'two, at least 10 hours apart']] }],
      calc: (s) => ({ res: RESETS[s.n].ok ? 'accepted' : 'rejected' }),
      cap: 'The attacker\'s forged ticket, made with key 7, is **{res}**.',
      draw: (f, s) => {
        const r = RESETS[s.n], cls = (t) => (/stolen/.test(t) ? 'acc' : 'blu');
        return V([
          H([Box([r.cur], { sub: 'current', w: 150, cls: cls(r.cur) }), Box([r.prev], { sub: 'previous', w: 150, cls: cls(r.prev) })], { gap: 14 }),
          H([Node('attacker', 'Forged TGT', { sub: 'made with key 7', cls: 'acc' }), Pill(r.ok ? 'accepted' : 'rejected', { cls: r.ok ? 'acc' : 'blu' })], { gap: 14 }),
        ], { gap: 14 });
      },
      art: { title: 'Microsoft\'s forest recovery guide (quote)', lang: 'text', body: '"You should perform this operation twice. You must wait 10 hours between password resets. 10 hours are the default Maximum lifetime for user ticket and Maximum lifetime for service ticket policy settings ... The password history value for the krbtgt account is 2, meaning it includes the two most recent passwords."' },
      note: 'The second reset invalidates every TGT issued before the first, so users and services must get new tickets; CISA advises checking that replication is healthy first[^cm0050]. Two resets do not remove other footholds: the attacker still holds every other hash from the DCSync.',
    });

    const MACH = [...Array(40).keys()].map((i) => (i < 2 ? 3 + i * 2 : 4 + ((i * 53) % 37) * 3.1));
    st({
      text: 'Every computer applies its Group Policy again every 90 to 120 minutes and domain controllers every 5 minutes, so one changed [[gpo]] reaches the whole domain within about two hours, which is why ransomware groups deploy through it[^gp][^t1484001]; drag the time.',
      title: 'A scheduled task added to the Default Domain Policy (example timing, 40 computers)',
      state: { t: 45 },
      controls: [{ k: 't', type: 'range', min: 0, max: 120, step: 5, label: 'Minutes since the change', fmt: (v) => v + ' min' }],
      calc: (s) => ({ n: MACH.filter((m) => m <= s.t).length }),
      cap: 'After **{t}**, **{n} of 40** computers have run the task. The two DCs (top left) apply it first.',
      draw: (f, s) => {
        const cells = [...Array(5)].map((_, r) => [...Array(8)].map((_, c) => (MACH[r * 8 + c] <= s.t ? 'acc' : '')));
        return Grid(['row 1', 'row 2', 'row 3', 'row 4', 'row 5'], ['1', '2', '3', '4', '5', '6', '7', '8'], cells, { cs: 30, cwd: 38 });
      },
      art: {
        title: 'Event 5136 on DC01: the policy changed, trimmed (example)', lang: 'log',
        body: 'A directory service object was modified.\nSubject:\n\tAccount Name:\t\tadm-rortiz\n\tAccount Domain:\t\tALDER\nObject:\n\tDN:\tCN={31B2F340-016D-11D2-945F-00C04FB984F9},CN=Policies,CN=System,DC=ad,DC=alder-county,DC=example\n\tClass:\tgroupPolicyContainer\nAttribute:\n\tLDAP Display Name:\tversionNumber\n\tValue:\t\t65539\nOperation:\n\tType:\t\tValue Added',
        hl: [5, 9],
      },
      note: 'The GUID 31B2F340-016D-11D2-945F-00C04FB984F9 is the Default Domain Policy, which applies to every computer. The task itself is a file written to [[sysvol]]. MITRE lists Qilin and The Gentlemen among the groups that deploy through Group Policy[^t1484001]; by GuidePoint\'s count they were the two most active ransomware groups of the third quarter of 2026[^grit].',
    });
    q({
      q: 'You find a forged-ticket tool and a DCSync event from an admin\'s laptop. You reset the krbtgt password once. Is the domain safe from golden tickets now?',
      choices: ['Yes: the old key no longer works', 'No: DCs still accept tickets made with the previous key, so reset it a second time after at least 10 hours', 'No: krbtgt resets never help'],
      a: 1,
      why: 'The krbtgt account keeps its two most recent keys. After one reset the stolen key is the "previous" key and still accepted; the second reset removes it.',
      hints: ['How many keys does the DC keep?', '', 'Microsoft and CISA both prescribe the reset.'],
    });

    // ---------------------------------------------------------------- chapter 6
    ch('Defenses that hold');
    const TIER = [
      { name: 'Only on DCs and admin workstations', t2: false, t1: false, res: 'A compromised PC or server does not hold Domain Admin credentials. The attacker must find another way into [[tier0|Tier 0]].' },
      { name: 'Also on servers, by Remote Desktop', t2: false, t1: true, res: 'Any attacker with admin rights on one of those servers can lift Domain Admin credentials from LSASS.' },
      { name: 'Also on staff PCs, for help desk', t2: true, t1: true, res: 'Every phished PC an admin ever touched may hold Domain Admin credentials: the shortest path in the timeline at the top.' },
    ];
    st({
      text: 'Tiered administration keeps the accounts that control identity ([[tier0|Tier 0]]) from ever logging on to servers or PCs, so a compromised PC does not hold anything that controls the domain; Microsoft\'s enterprise access model calls Tier 0 the control plane[^eam][^logontypes]; pick where Domain Admins sign in.',
      title: 'Where Domain Admin credentials can be stolen (example)',
      state: { p: 2 },
      controls: [{ k: 'p', type: 'choice', label: 'Domain Admins sign in', options: TIER.map((x, i) => [i, x.name]) }],
      cap: (s) => TIER[s.p].res,
      draw: (f, s) => {
        const p = TIER[s.p], key = (on) => (on ? [['key', 'admin creds']] : []);
        return Layers([
          { label: 'Tier 0', sub: 'control plane', items: [['server', 'DCs'], ['shield', 'Entra Connect'], ...key(true)], cls: 'blu' },
          { label: 'Tier 1', sub: 'servers', items: [['server', 'file'], ['db', 'SQL'], ...key(p.t1)], cls: p.t1 ? 'acc' : '' },
          { label: 'Tier 2', sub: 'staff PCs', items: [['laptop', 'clerk PC'], ['attacker', 'phished'], ...key(p.t2)], cls: p.t2 ? 'acc' : '' },
        ], { width: 380, lw: 100, cuts: [{ at: 0, label: 'no Tier 0 logons below this line', cls: p.t1 || p.t2 ? 'acc' : 'blu' }] });
      },
      note: 'In practice: separate admin accounts for each tier, [[paw|privileged access workstations]] for Tier 0, and Group Policy that denies Tier 0 accounts logon to servers and PCs. California\'s implementation guide for public-sector CIOs puts isolating identity systems among its first segmentation steps[^cdtguide].',
    });

    const AP = [
      ['jlee', 'MemberOf', 'Clerk Staff', null],
      ['Clerk Staff', 'AdminTo', 'LAPTOP-118', 'la'],
      ['LAPTOP-118', 'HasSession', 'hd-mchan', 'hs'],
      ['hd-mchan', 'MemberOf', 'Helpdesk', null],
      ['Helpdesk', 'AdminTo', 'FS01', 'fs'],
      ['Helpdesk', 'AdminTo', 'SQL01', 'sq'],
      ['FS01', 'HasSession', 'adm-rortiz', 'da'],
      ['SQL01', 'HasSession', 'adm-tnguyen', 'da'],
      ['adm-rortiz', 'MemberOf', 'Domain Admins', null],
      ['adm-tnguyen', 'MemberOf', 'Domain Admins', null],
    ];
    const APN = {
      jlee: { at: [0, 0], icon: 'attacker', sub: 'phished' },
      'Clerk Staff': { at: [1, 0], icon: 'users' },
      'LAPTOP-118': { at: [2, 0], icon: 'laptop' },
      'hd-mchan': { at: [2, 1], icon: 'user' },
      Helpdesk: { at: [1, 1], icon: 'users' },
      FS01: { at: [1, 2], icon: 'server' },
      SQL01: { at: [2, 2], icon: 'db' },
      'adm-rortiz': { at: [1, 3], icon: 'user' },
      'adm-tnguyen': { at: [2, 3], icon: 'user' },
      'Domain Admins': { at: [1.5, 4], icon: 'users' },
    };
    const APK = [
      ['la', 'Clerks are admins on their laptops'],
      ['hs', 'hd-mchan signed in on LAPTOP-118'],
      ['fs', 'Helpdesk is admin on FS01'],
      ['sq', 'Helpdesk is admin on SQL01'],
      ['da', 'Domain Admins sign in on servers'],
    ];
    const apPath = (s) => {
      const live = AP.filter((e) => !e[3] || s[e[3]]), prev = { jlee: null }, todo = ['jlee'];
      while (todo.length) {
        const n = todo.shift();
        if (n === 'Domain Admins') { const out = []; for (let c = n; c; c = prev[c]) out.unshift(c); return out; }
        for (const [a, , b] of live) if (a === n && !(b in prev)) { prev[b] = n; todo.push(b); }
      }
      return null;
    };
    const apLines = (s, p) => [
      'from collections import deque',
      '',
      'EDGES = [  # (from, edge, to), BloodHound\'s names',
      ...AP.map(([a, e, b, k]) => `${!k || s[k] ? '    ' : '    # removed: '}("${a}", "${e}", "${b}"),`),
      ']',
      '',
      'def path(start, goal):  # breadth-first search',
      '    prev, todo = {start: None}, deque([start])',
      '    while todo:',
      '        n = todo.popleft()',
      '        if n == goal:',
      '            out = []',
      '            while n:',
      '                out.append(n)',
      '                n = prev[n]',
      '            return out[::-1]',
      '        for a, _, b in EDGES:',
      '            if a == n and b not in prev:',
      '                prev[b] = n',
      '                todo.append(b)',
      '    return None',
      '',
      'p = path("jlee", "Domain Admins")',
      `print(len(p) - 1 if p else "no path")  # ${p ? p.length - 1 : 'no path'}`,
      'print(" > ".join(p or ["no path"]))',
      `# ${p ? p.join(' > ') : 'no path'}`,
    ];
    st({
      text: 'Attackers chain group memberships, local admin rights and signed-in sessions into a path from one phished user to Domain Admins, and [[bloodhound|BloodHound]] draws these [[attackpath|attack paths]] as a graph, so defenders can find and remove the edges every path needs[^s0521][^bhsession][^asdad]; switch edges off.',
      title: 'Attack paths from jlee to Domain Admins (example); click a link or a switch',
      state: { la: true, hs: true, fs: true, sq: true, da: true },
      controls: APK.map(([k, label]) => ({ k, type: 'toggle', label })),
      calc: (s) => ({ p: apPath(s) }),
      cap: (s) => {
        if (s.p) return `**${s.p.length - 1} steps**: ${s.p.join(' → ')}. ` + (s.fs && s.sq ? 'Two routes run through the help desk; look for an edge both of them need.' : 'One route is gone, but the other still reaches Domain Admins.');
        return '**No path**: with these edges, jlee cannot reach Domain Admins. ' + (!s.hs ? 'The help-desk session on LAPTOP-118 was an edge every route needed.' : !s.da ? 'Keeping Domain Admins off servers (tiering) cut both routes at once.' : !s.la ? 'Without local admin rights, jlee cannot read LAPTOP-118\'s memory.' : 'Both admin rights of the help desk are gone.');
      },
      draw: (f, s) => {
        const on = new Set(s.p || []), onEdge = (a, b) => s.p && s.p.some((x, i) => x === a && s.p[i + 1] === b);
        const nodes = Object.fromEntries(Object.entries(APN).map(([id, n]) => [id, { at: n.at, icon: n.icon, label: id, sub: n.sub, cls: id === 'Domain Admins' ? (s.p ? 'acc' : 'blu') : on.has(id) ? 'acc' : '' }]));
        const links = AP.map(([a, e, b, k]) => { const live = !k || s[k]; return { a, b, label: e, cls: !live ? 'off' : onEdge(a, b) ? 'acc' : '', dash: !live, tog: k || undefined, lpos: { 'Helpdesk>SQL01': 0.72, 'adm-rortiz>Domain Admins': 0.3, 'adm-tnguyen>Domain Admins': 0.3 }[a + '>' + b] }; });
        return Net({ nodes, links }, { cw: 140, rh: 112 });
      },
      art: {
        title: 'Python: a shortest-path search like BloodHound\'s pathfinding (example)',
        lang: 'py',
        wrap: true,
        body: (s) => apLines(s, s.p).join('\n'),
        hl: (s) => { const L = apLines(s, s.p), r = L.map((l, i) => (/# removed/.test(l) ? i : -1)).filter((i) => i >= 0); return r.length ? r : [L.length - 3]; },
      },
      note: 'BloodHound\'s edge names: MemberOf, because "Groups in active directory grant their members any privileges the group itself has"; AdminTo, a local administrator on the computer; and HasSession, a signed-in user whose credentials may be in memory, though "A session does not guarantee credential material is present, only possible"[^bhmember][^bhadmin][^bhsession]. MITRE lists Wizard Spider, APT29 and the Play ransomware group among BloodHound\'s users[^s0521], and the joint guide lists it among tools defenders can use to understand their own directory[^asdad].',
    });

    const PU = [
      ['NTLM logon with a stolen hash', 'works', 'refused by the DC'],
      ['Reusable NT hash left in LSASS', 'cached', 'not cached'],
      ['Kerberos with an RC4 key (the NT hash)', 'allowed', 'refused: AES only'],
      ['A stolen TGT', 'renewable for 7 days', 'ends after 4 hours'],
      ['Delegation of the account', 'allowed', 'refused'],
      ['Cached logon verifier on the PC', 'created', 'not created'],
    ];
    st({
      text: 'Putting admin accounts in the [[protusers|Protected Users]] group turns on fixed protections: their devices stop caching reusable credentials, and domain controllers refuse NTLM, RC4 and delegation for them and limit their TGTs to 4 hours[^protected][^asdad]; flip the membership.',
      title: 'What an attacker can do with adm-rortiz\'s credentials',
      state: { pu: false },
      controls: [{ k: 'pu', type: 'toggle', label: 'adm-rortiz is in Protected Users' }],
      cap: (s) => (s.pu
        ? 'In the group, adm-rortiz\'s devices do not cache the NT hash, the DC refuses NTLM and RC4 for the account, and a stolen TGT stops working after 4 hours[^protected].'
        : 'Outside the group, a sign-in by adm-rortiz can leave a reusable NT hash in [[lsass]], and a stolen TGT can be renewed for 7 days[^logontypes][^renew].'),
      draw: (f, s) => Table([['What an attacker could use', 'adm-rortiz'], ...PU.map((r) => [r[0], { s: s.pu ? r[2] : r[1], cls: s.pu ? 'blu' : 'acc', b: true }])], { colW: [230, 150], size: 12 }),
      art: {
        title: 'Adding an admin, and Microsoft\'s list of DC protections',
        lang: 'text',
        body: 'PS> Add-ADGroupMember -Identity "Protected Users" -Members adm-rortiz\n\n"Protected User accounts that authenticate to a domain running Windows Server are unable to do the following:\nAuthenticate with NTLM authentication.\nUse DES or RC4 encryption types in Kerberos preauthentication.\nDelegate with unconstrained or constrained delegation.\nRenew Kerberos TGTs beyond their initial four-hour lifetime."',
        hl: (s) => (s.pu ? [0] : []),
      },
      note: 'Test before adding Domain Admins: members can authenticate only with Kerberos AES, an account without AES keys is locked out, and Microsoft warns that adding every member of the admin groups at once can lock them out[^protected]. Never add service or computer accounts: the group does not protect them, because their password is always on the host[^protected], so it does not stop Kerberoasting.',
    });

    const ATTACKS = [
      { name: 'LSASS dump', stop: 'Credential Guard; LSA protection; tiering, so no admin credentials are on PCs', see: '4688 or EDR: a process opening or dumping lsass.exe', ref: 'T1003.001' },
      { name: 'Pass-the-hash', stop: 'LAPS (unique local admin passwords); Protected Users (no NTLM); tiering', see: '4624 logon type 3 with NTLM from an unusual workstation; 4776 on DCs', ref: 'T1550.002' },
      { name: 'Kerberoasting', stop: 'gMSAs or passwords of 25+ characters; AES only; least privilege for service accounts', see: '4769 with encryption type 0x17, many services from one account', ref: 'T1558.003' },
      { name: 'AS-REP roasting', stop: 'Require Kerberos pre-authentication on every account; long, unique passwords where it cannot be required', see: '4768 with pre-authentication type 0; 4738 or 5136 when the setting changes', ref: 'T1558.004' },
      { name: 'ESC1 certificate', stop: 'Turn off "Supply in the request" or remove Client Authentication on templates; CA manager approval; CA servers in Tier 0', see: '4886 and 4887 on the CA once CA auditing is on; 4768 for an admin with the certificate fields filled in (pre-authentication type 16, sometimes 15)', ref: 'T1649' },
      { name: 'DCSync', stop: 'Few holders of replication rights; tiering for those who have them', see: '4662, access mask 0x100, replication GUID, not a DC', ref: 'T1003.006' },
      { name: 'Golden ticket', stop: 'Keep the krbtgt key in Tier 0; after a compromise reset krbtgt twice, at least 10 hours apart', see: 'Hard to see: a forged TGT never passes through the DC\'s login exchange, so the DC does not log a 4768 for it; watch for the key theft (4662) instead', ref: 'T1558.001' },
      { name: 'Group Policy ransomware', stop: 'Few people with GPO edit rights; tiering; offline backups', see: '5136 on a groupPolicyContainer; new scheduled tasks in SYSVOL', ref: 'T1484.001' },
    ];
    st({
      text: 'Each attack in this lesson has a setting that stops it and an event that shows it, and most defenses blunt several attacks at once; pick an attack.',
      title: 'Attack, defense and evidence',
      state: { a: 0 },
      controls: [{ k: 'a', type: 'choice', label: 'Attack', options: ATTACKS.map((x, i) => [i, x.name]) }],
      cap: (s) => `**${ATTACKS[s.a].name}** (ATT&CK ${ATTACKS[s.a].ref}).`,
      draw: (f, s) => Table([['', ATTACKS[s.a].name], [{ s: 'Stops or slows it', b: true }, ATTACKS[s.a].stop], [{ s: 'Shows it', b: true }, ATTACKS[s.a].see]], { colW: [120, 260], hi: { 1: 'blu', 2: 'acc' } }),
      note: 'Sources for each row are in its chapter. Most rows share two defenses: keeping Tier 0 credentials off ordinary machines, and logs that leave the DCs before an attacker can clear them.',
    });

    const AUDIT = [
      ['Kerberos Authentication Service', '4768, 4771', 'DCs'],
      ['Kerberos Service Ticket Operations', '4769', 'DCs'],
      ['Credential Validation', '4776', 'DCs'],
      ['Logon', '4624, 4625', 'all'],
      ['Directory Service Access', '4662', 'DCs + audit entry'],
      ['Directory Service Changes', '5136', 'DCs + audit entry'],
      ['Process Creation', '4688', 'all'],
      ['Certification Services', '4886, 4887', 'CAs + CA auditing'],
    ];
    st({
      text: 'None of these events help unless auditing is turned on and the logs leave the server before an attacker clears them, so check the audit policy on every domain controller and certificate authority and forward the logs to a [[siem]][^ev4662][^ev5136][^adcsaudit]; click a row.',
      title: 'Audit settings behind each event',
      state: { r: 4 },
      calc: (s) => ({ sub: AUDIT[s.r][0], ev: AUDIT[s.r][1] }),
      cap: '"{sub}" produces event {ev}.',
      draw: (f, s) => Table([['Audit subcategory', 'Events', 'Where']].concat(AUDIT.map((r, i) => r.map((c, j) => ({ s: c, mono: j === 1, set: ['r', i] })))), { colW: [196, 80, 104], size: 12, hi: { [s.r + 1]: 'acc' } }),
      art: {
        title: 'Turning them on: auditpol on each DC; the last four lines on each CA', lang: 'sh',
        body: AUDIT.map(([sub]) => `auditpol /set /subcategory:"${sub}" /success:enable /failure:enable`).join('\n') + '\n# on each CA, also the CA\'s own audit filter:\ncertutil -setreg CA\\AuditFilter 127\nRestart-Service -Name certsvc',
        hl: (s) => (s.r === AUDIT.length - 1 ? [s.r, s.r + 2, s.r + 3] : [s.r]),
        wrap: true,
      },
      note: '4662 and 5136 also need an audit entry (SACL) on the objects watched: the domain object for DCSync, the Policies container for Group Policy changes[^ev4662][^ev5136]. Process Creation logs the command line only when "Include command line in process creation events" is enabled. On a CA, 4886 and 4887 also need the CA\'s own audit filter, `certutil -setreg CA\\AuditFilter 127`, then a restart of Certificate Services; Group Policy is the durable way to set the audit policy[^adcsaudit].',
    });
    q({
      q: 'Which single change most reduces the chance that phishing one employee leads to domain admin?',
      choices: ['Longer password expiry for admins', 'Never letting Domain Admin accounts log on to staff PCs or ordinary servers', 'Renaming the Administrator account'],
      a: 1,
      why: 'Phishing lands on a PC. If no Tier 0 credential ever touches a PC, dumping its memory does not yield anything that controls the domain, and the attacker must find a much harder path.',
      hints: ['Where does phishing land?', '', 'Attackers find renamed accounts by their well-known identifiers.'],
    });

    // ---------------------------------------------------------------- chapter 7
    ch('Inside Kerberos tickets and keys', { detail: true });
    const FLAGS = ['reserved', 'forwardable', 'forwarded', 'proxiable', 'proxy', 'allow-postdate', 'postdated', 'invalid', 'renewable', 'initial', 'pre-authent', 'opt-hardware-auth', 'transited-policy-checked', 'ok-as-delegate', 'request-anonymous', 'name-canonicalize'];
    const flagName = (i) => FLAGS[i] || (i === 26 ? 'disable-transited-check' : i === 27 ? 'renewable-ok' : i === 28 ? 'enc-tkt-in-skey' : i === 30 ? 'renew' : i === 31 ? 'validate' : 'unused');
    const parseHex = (h) => { const m = /^\s*(0x)?([0-9a-fA-F]{1,8})\s*$/.exec(h || ''); return m ? parseInt(m[2], 16) >>> 0 : null; };
    const bitsSet = (v) => [...Array(32).keys()].filter((i) => (v >>> (31 - i)) & 1);
    st({
      text: 'The Ticket Options field in events 4768 and 4769 is 32 flags numbered from the left, bit 0 first, as the Kerberos RFC numbers them; type a value from a log to decode it[^ev4769][^rfc4120].',
      title: 'Decoding Ticket Options',
      state: { hex: '0x40810010' },
      controls: [{ k: 'hex', type: 'text', label: 'Ticket Options' }],
      calc: (s) => { const v = parseHex(s.hex); return { list: v == null ? 'not a hex number' : bitsSet(v).map(flagName).join(', ') || 'no flags' }; },
      cap: 'Flags: **{list}**.',
      draw: (f, s) => {
        const v = parseHex(s.hex), on = v == null ? [] : bitsSet(v);
        const cells = [0, 1].map((r) => [...Array(16).keys()].map((c) => { const i = r * 16 + c; return { cls: on.includes(i) ? 'acc' : '', s: on.includes(i) ? '1' : '0' }; }));
        return Grid(['bits 0-15', 'bits 16-31'], [...Array(16).keys()].map((c) => (c % 4 === 0 ? String(c) : '')), cells, { cs: 24, cwd: 18 });
      },
      art: {
        title: 'Python: the same decoding (prints what the comment says)', lang: 'py',
        body: (s) => {
          const v = parseHex(s.hex), out = v == null ? 'not a hex number' : pyList(bitsSet(v).map(flagName));
          return `import re

FLAGS = {0: "reserved", 1: "forwardable", 2: "forwarded", 3: "proxiable", 4: "proxy",
         5: "allow-postdate", 6: "postdated", 7: "invalid", 8: "renewable", 9: "initial",
         10: "pre-authent", 11: "opt-hardware-auth", 12: "transited-policy-checked",
         13: "ok-as-delegate", 14: "request-anonymous", 15: "name-canonicalize",
         26: "disable-transited-check", 27: "renewable-ok", 28: "enc-tkt-in-skey",
         30: "renew", 31: "validate"}

m = re.fullmatch(r"\\s*(0x)?([0-9a-fA-F]{1,8})\\s*", ${JSON.stringify(s.hex || '')})
bits = [i for i in range(32) if m and int(m[2], 16) >> (31 - i) & 1]  # bit 0 is the leftmost
print([FLAGS.get(i, "unused") for i in bits] if m else "not a hex number")  # ${out}`;
        },
        hl: [9, 10],
      },
      note: 'Common values: 0x40810010 (forwardable, renewable, name-canonicalize, renewable-ok) and 0x40810000. The TGT in the klist output earlier has 0x40e10000, which adds initial and pre-authent[^ev4769].',
    });

    const ETYPES = [
      { name: 'RC4-HMAC (0x17)', key: 'the NT hash: MD4 of the password, no salt[^rfc4757]', rate: '3,478 million', note: 'The same key as NTLM, so a hash stolen from LSASS is also a Kerberos key.' },
      { name: 'AES-128 (0x11)', key: 'PBKDF2-HMAC-SHA1 over the password, salted with the realm and account name, 4,096 iterations by default[^rfc3962]', rate: '5.1 million', note: 'The salt means two accounts with the same password have different keys.' },
      { name: 'AES-256 (0x12)', key: 'the same derivation with a 256-bit output[^rfc3962]', rate: '2.6 million', note: 'Supported since Windows Server 2008 and Vista; since the 2026 updates DCs assume only the two AES types for accounts without an explicit setting[^rc4kb].' },
    ];
    st({
      text: 'The encryption type decides how a password becomes a key: RC4 uses the unsalted [[nthash|NT hash]], while AES runs the password through 4,096 rounds of PBKDF2 with a salt, which is why one GPU guesses about 1,400 times slower against AES[^rfc4757][^rfc3962][^hashcat]; pick a type.',
      title: 'From password to Kerberos key',
      state: { e: 0 },
      controls: [{ k: 'e', type: 'choice', label: 'Encryption type', options: ETYPES.map((x, i) => [i, x.name]) }],
      cap: (s) => `**${ETYPES[s.e].name}**: the key is ${ETYPES[s.e].key}. One RTX 4090 tries ${ETYPES[s.e].rate} guesses a second against a service ticket of this type. ${ETYPES[s.e].note}`,
      draw: (f, s) => Stages([{ s: 'password', sub: 'chosen by a person' }, { s: s.e === 0 ? 'MD4' : 'PBKDF2 x 4,096', sub: s.e === 0 ? 'no salt' : 'salt: realm + name', cls: s.e === 0 ? 'acc' : 'blu' }, { s: s.e === 1 ? '128-bit key' : s.e === 2 ? '256-bit key' : '128-bit key', sub: s.e === 0 ? '= NT hash' : 'after one more step' }], { bw: 112, gap: 20 }),
      art: {
        title: 'Python: the PBKDF2 step, RFC 3962 test vector (prints what the comment says)', lang: 'py',
        body: 'import hashlib\n\n# RFC 3962 appendix B: one iteration, so the output can be checked against the RFC\nout = hashlib.pbkdf2_hmac("sha1", b"password", b"ATHENA.MIT.EDUraeburn", 1, 32)\nprint(out.hex())  # cdedb5281bb2f801565a1122b25635150ad1f7a04bb9f3a333ecc0e2e1f70837',
      },
      note: 'Kerberos then turns the PBKDF2 output into the final key with a short derivation step that uses AES itself (RFC 3962, section 4)[^rfc3962]. The attacker\'s cost comes from the 4,096 iterations: every guess pays for all of them.',
    });
    q({
      q: 'Your SIEM shows event 4662 with Replicating Directory Changes All from a help-desk account at 02:14, from a clerk\'s laptop. What do you do in the first hours, and why?',
      a: 'Treat it as a domain compromise. Isolate the laptop, disable the help-desk account, and find how it got the replication right. Assume every hash in the domain is stolen: reset krbtgt twice, at least 10 hours apart, then reset privileged and service account passwords, and hunt for persistence (new accounts, GPO changes in 5136, scheduled tasks in SYSVOL). Bring in incident response help; check that backups are offline and intact before anything else changes.',
      why: 'DCSync gives the attacker every credential at once, including krbtgt, so cleaning one machine or one account does not end the intrusion.',
    });
  },
});
