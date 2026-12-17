// Networks for defenders: addresses, ports, exposure, firewalls, VPNs, segmentation, DNS, TCP, TLS and NAT.
LESSON({
  id: 'networks',
  track: 'found',
  title: 'Networks for defenders',
  minutes: 35,
  card: 'Addresses, ports, firewalls, VPNs, DNS, TCP, TLS and NAT: the mechanics under every intrusion, and the logs each one leaves.',
  summary: 'What is exposed to the internet, how a firewall decides, why VPNs are the front door, how far segmentation lets an attacker go, and what DNS, TCP, TLS and NAT show a defender.',
  keyPoints: [
    'A service is exposed when a [[firewall]] lets an internet address reach its [[port]]; Censys continually and rapidly scans the whole IPv4 internet on over 100 common ports, so assume attackers find an exposed RDP, SMB, VPN or [[modbus]] port soon after it opens[^censys].',
    'VPNs and other [[edge|edge devices]] are a common way in: they were 22% of exploited targets in Verizon\'s 2025 breach report, up from 3%, and the Akira [[ransomware]] group got in through VPNs that lacked [[mfa]][^dbir][^akira].',
    'A firewall applies the first rule that matches, so one broad rule near the top, such as "allow any to any on port 3389 for a vendor", overrides every careful rule below it.',
    '[[segmentation|Segmentation]] decides how far an attacker gets from the first machine; California\'s implementation guide says to isolate the systems attackers most want (identity, backup, virtualization management and secrets platforms), starting with identity, backup and virtualization[^cdtguide].',
    'Every name lookup passes through the internal [[resolver]], so its log shows where each machine tried to go, including [[c2]] traffic and stolen data hidden inside DNS names[^t1071004].',
    '[[tls]] hides the URL and content of HTTPS but not the addresses, ports, server name and timing; behind [[nat]], only the firewall\'s translation log, matched on source port and exact time, ties a public address to one machine.',
  ],
  defs: {
    ipaddr: ['IP address', 'network address', 'The number that identifies a machine on a network. IPv4 addresses are 32 bits, written as four numbers from 0 to 255 (10.20.4.118); IPv6 addresses are 128 bits. Private ranges such as 10.0.0.0/8 are used only inside networks.'],
    port: ['port', 'network concept', 'A number from 0 to 65535 that tells a machine which program should receive a connection: 443 for HTTPS, 3389 for Remote Desktop. A server "listens" on the ports of the services it offers.'],
    tcp: ['TCP', 'protocol', 'Transmission Control Protocol: the protocol that carries most internet services (web, email, remote desktop). It opens a connection with a three-packet handshake and numbers every byte so lost data is resent.'],
    udp: ['UDP', 'protocol', 'User Datagram Protocol: sends single packets without a connection or delivery guarantee. Used where speed matters more than reliability, such as DNS queries and many VPN tunnels.'],
    dns: ['DNS', 'protocol', 'Domain Name System: the internet\'s directory, which turns a name such as www.example.org into an IP address. Queries normally use UDP port 53.'],
    resolver: ['DNS resolver', 'server', 'The server that looks up names on behalf of the machines in a network (a recursive resolver). It asks the root, top-level-domain and authoritative servers in turn and caches the answers. Its query log records every lookup.'],
    nat: ['NAT', 'network function', 'Network address translation: a firewall or router rewrites the private source address (and port) of outgoing packets to its own public address, so many machines share one public address. It keeps a table to send replies back.'],
    firewall: ['firewall', 'device', 'A device or program that allows or blocks network connections according to an ordered list of rules (source, destination, port, action). Most also log each decision.'],
    vpn: ['VPN', 'remote access', 'A virtual private network gateway: the internet-facing device that lets staff connect to the internal network from anywhere. Anyone with a password, or an exploit for the gateway, can connect too.'],
    edge: ['edge device', 'kind of device', 'A device at the boundary between a network and the internet, such as a VPN gateway, firewall or load balancer. It must accept connections from anyone, usually runs a closed operating system where EDR cannot be installed, and holds passwords and keys.'],
    rdp: ['RDP', 'protocol', 'Remote Desktop Protocol, TCP port 3389: Microsoft\'s protocol for using a Windows machine\'s screen and keyboard over the network. Exposed to the internet, it invites password guessing.'],
    smb: ['SMB', 'protocol', 'Server Message Block, TCP port 445: Windows file and printer sharing, also used by domain controllers to hand out Group Policy. Its old version 1 was the path WannaCry spread through in 2017.'],
    ssh: ['SSH', 'protocol', 'Secure Shell, TCP port 22: an encrypted remote command line, standard on Linux servers, routers and firewalls.'],
    sni: ['SNI', 'TLS field', 'Server Name Indication: the name of the website a client wants, sent unencrypted in the first TLS message so the server can pick the right certificate. Network sensors log it; Encrypted Client Hello (RFC 9849) hides it.'],
    doh: ['DNS over HTTPS', 'protocol', 'DoH (RFC 8484): DNS lookups sent inside ordinary HTTPS on port 443, usually to a public resolver. The lookups do not reach the internal resolver, so they are missing from its log.'],
    entropy: ['entropy', 'measure', 'Shannon entropy: the average number of bits needed per character of a string. "www" scores 0; random hexadecimal scores close to 4. Detection rules use it to spot names that look random.'],
    scanner: ['internet scanner', 'service', 'A service such as Censys or Shodan that probes every public IPv4 address on many ports and publishes what answers: the software, its version, certificates and banners. Defenders and attackers both search it.'],
    cidr: ['CIDR prefix', 'notation', 'A way to write a block of addresses as a starting address and the number of fixed leading bits: 10.20.4.0/24 is every address whose first 24 bits match, 10.20.4.0 to 10.20.4.255.'],
    jumphost: ['jump host', 'server', 'A hardened server that administrators must log in to first, and from which alone administrative connections (such as RDP to servers) are allowed. It concentrates admin access where it can be watched.'],
    ech: ['Encrypted Client Hello', 'TLS extension', 'ECH (RFC 9849, March 2026): encrypts the first TLS message, including the server name, under a key the server publishes in DNS. Network sensors then see only a generic outer name.'],
  },
  sources: {
    rfc1918: { t: 'Address Allocation for Private Internets (RFC 1918)', by: 'IETF', d: '1996-02', u: 'https://www.rfc-editor.org/rfc/rfc1918' },
    rfc5737: { t: 'IPv4 Address Blocks Reserved for Documentation (RFC 5737)', by: 'IETF', d: '2010-01', u: 'https://www.rfc-editor.org/rfc/rfc5737' },
    winports: { t: 'The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008', by: 'Microsoft', d: '2026-02-12', u: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/default-dynamic-port-range-tcpip-chang' },
    rfc6335: { t: 'Internet Assigned Numbers Authority (IANA) Procedures for the Management of the Service Name and Transport Protocol Port Number Registry (RFC 6335)', by: 'IETF', d: '2011-08', u: 'https://www.rfc-editor.org/rfc/rfc6335' },
    ianaports: { t: 'Service Name and Transport Protocol Port Number Registry', by: 'IANA', d: '2026', u: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml' },
    rfc8200: { t: 'Internet Protocol, Version 6 (IPv6) Specification (RFC 8200)', by: 'IETF', d: '2017-07', u: 'https://www.rfc-editor.org/rfc/rfc8200' },
    rfc9293: { t: 'Transmission Control Protocol (TCP) (RFC 9293)', by: 'IETF', d: '2022-08', u: 'https://www.rfc-editor.org/rfc/rfc9293' },
    rfc1034: { t: 'Domain Names: Concepts and Facilities (RFC 1034)', by: 'IETF', d: '1987-11', u: 'https://www.rfc-editor.org/rfc/rfc1034' },
    rfc1035: { t: 'Domain Names: Implementation and Specification (RFC 1035)', by: 'IETF', d: '1987-11', u: 'https://www.rfc-editor.org/rfc/rfc1035' },
    rootservers: { t: 'Root Servers', by: 'Root Server Operators', d: '2026', u: 'https://root-servers.org/' },
    rfc8484: { t: 'DNS Queries over HTTPS (DoH) (RFC 8484)', by: 'IETF', d: '2018-10', u: 'https://www.rfc-editor.org/rfc/rfc8484' },
    rfc8446: { t: 'The Transport Layer Security (TLS) Protocol Version 1.3 (RFC 8446)', by: 'IETF', d: '2018-08', u: 'https://www.rfc-editor.org/rfc/rfc8446' },
    rfc9849: { t: 'TLS Encrypted Client Hello (RFC 9849)', by: 'IETF', d: '2026-03', u: 'https://www.rfc-editor.org/info/rfc9849/' },
    rfc3022: { t: 'Traditional IP Network Address Translator (Traditional NAT) (RFC 3022)', by: 'IETF', d: '2001-01', u: 'https://www.rfc-editor.org/rfc/rfc3022' },
    dbir: { t: '2025 Data Breach Investigations Report', by: 'Verizon', d: '2025-04-23', u: 'https://www.verizon.com/business/resources/reports/2025-dbir-data-breach-investigations-report.pdf' },
    akira: { t: '#StopRansomware: Akira Ransomware (AA24-109A, updated November 13, 2025)', by: 'CISA, FBI and partners', d: '2025-11-13', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a' },
    plc26: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A, updated July 22, 2026)', by: 'FBI, CISA, NSA, EPA, DOE, CNMF and Treasury', d: '2026-07-22', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-097a' },
    censys: { t: 'Internet Scanning', by: 'Censys', d: '2026', u: 'https://docs.censys.com/docs/internet-scanning' },
    shodan: { t: 'Crawler Algorithm (The Shodan Book)', by: 'Shodan', d: '2024', u: 'https://book.shodan.io/behind-the-scenes/crawler-algorithm/' },
    cdtguide: { t: 'Defending at the Speed of AI: An Operational Implementation Guide for Public Sector CIOs, v1.0', by: 'California Department of Technology, Office of Information Security, and the California Cybersecurity Integration Center', d: '2026-06', u: 'https://www.cdt.ca.gov/wp-content/uploads/2026/06/CA_Defending_at_Speed_of_AI_Implementation_Guide.pdf' },
    t1071004: { t: 'Application Layer Protocol: DNS (T1071.004)', by: 'MITRE ATT&CK', d: '2026-09-03', u: 'https://attack.mitre.org/techniques/T1071/004/' },
    wannacry: { t: 'Indicators Associated With WannaCry Ransomware (TA17-132A)', by: 'US-CERT (now CISA)', d: '2017-05-12', u: 'https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware' },
    mirai: { t: 'Heightened DDoS Threat Posed by Mirai and Other Botnets (TA16-288A)', by: 'US-CERT (now CISA)', d: '2016-10-14', u: 'https://www.cisa.gov/news-events/alerts/2016/10/14/heightened-ddos-threat-posed-mirai-and-other-botnets' },
    nmap: { t: 'Port Scanning Basics (Nmap Network Scanning)', by: 'Nmap Project', d: '2026', u: 'https://nmap.org/book/man-port-scanning-basics.html' },
    nmaptech: { t: 'Port Scanning Techniques (Nmap Network Scanning)', by: 'Nmap Project', d: '2026', u: 'https://nmap.org/book/man-port-scanning-techniques.html' },
  },
  build(ch, st, q) {
    // ---------------------------------------------------------------- helpers
    const ip2n = (a) => a.split('.').reduce((x, o) => x * 256 + +o, 0);
    const inNet = (ip, net) => {
      if (net === 'any') return true;
      const [base, len] = net.split('/'), k = 2 ** (32 - +(len || 32));
      return Math.floor(ip2n(ip) / k) === Math.floor(ip2n(base) / k);
    };
    const validIp = (a) => /^(0|[1-9]\d{0,2})(\.(0|[1-9]\d{0,2})){3}$/.test(a) && a.split('.').every((o) => +o <= 255);
    const pyStr = (v) => (typeof v === 'number' ? String(v) : `"${v}"`);

    // ---------------------------------------------------------------- chapter 1
    ch('Addresses, ports and what the internet can reach');
    const TUPLE = [
      ['10.20.4.118', 'source address', 'The machine that started the connection: a county laptop. Behind NAT the internet sees the firewall\'s public address instead (chapter 8).'],
      ['51544', 'source port', 'A temporary port the client picks; Windows uses the range 49152 to 65535 that IANA sets aside for this[^winports][^rfc6335]. It tells apart two connections from the same machine.'],
      ['198.51.100.10', 'destination address', 'The machine being reached. Blocklists and threat reports are mostly lists of these.'],
      ['443', 'destination port', 'The service: 443 is HTTPS[^ianaports]. The destination port says what the connection is for.'],
      ['TCP', 'protocol', 'TCP (protocol number 6) for most services; UDP (17) for DNS queries and many VPN tunnels.'],
    ];
    st({
      text: 'Every connection is identified by five values: source [[ipaddr]], source [[port]], destination address, destination port and protocol; click a value to see what it tells a defender.',
      title: 'One connection from a county laptop to a web server (example)',
      state: { f: 3 },
      calc: (s) => ({ name: TUPLE[s.f][1] }),
      cap: (s) => `**${TUPLE[s.f][1]}**: ${TUPLE[s.f][2]}`,
      draw: (f, s) => { const bx = TUPLE.map(([v, lab], i) => Box([{ s: v, mono: true, size: 12.5 }], { sub: lab, w: 108, wrap: 96, cls: i === s.f ? 'acc' : '', set: ['f', i] })); return V([H(bx.slice(0, 3), { gap: 8 }), H(bx.slice(3), { gap: 8 })], { gap: 8 }); },
      art: { title: 'Packet capture summary line, tcpdump format (example)', lang: 'log', body: '22:04:51.103412 IP 10.20.4.118.51544 > 198.51.100.10.443: Flags [S], seq 2814097361, win 64240, options [mss 1460,nop,wscale 8,nop,nop,sackOK], length 0' },
      note: 'tcpdump writes each address with its port after a fifth dot: 10.20.4.118.51544 is address 10.20.4.118, port 51544. Windows picks source ports from 49152 to 65535[^winports][^rfc6335].',
    });

    const KINDS = [
      ['private (RFC 1918)', ['10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16']],
      ['shared carrier NAT (RFC 6598)', ['100.64.0.0/10']],
      ['documentation (RFC 5737)', ['192.0.2.0/24', '198.51.100.0/24', '203.0.113.0/24']],
      ['loopback', ['127.0.0.0/8']],
      ['link-local (RFC 3927)', ['169.254.0.0/16']],
      ['multicast', ['224.0.0.0/4']],
      ['reserved', ['0.0.0.0/8', '240.0.0.0/4']],
    ];
    const ipKind = (a) => {
      for (const [name, nets] of KINDS) for (const n of nets) if (inNet(a, n)) return { name, net: n, plen: +n.split('/')[1] };
      return { name: 'public: reachable from the internet', net: '', plen: 0 };
    };
    const bitsOf = (a) => a.split('.').map((o) => (+o).toString(2).padStart(8, '0'));
    st({
      text: 'An IPv4 address is 32 bits written as four numbers from 0 to 255; type an address to see its bits and whether it is private, used only inside networks, or public, reachable from the internet[^rfc1918].',
      state: { ip: '10.20.4.118' },
      controls: [{ k: 'ip', type: 'text', label: 'IPv4 address', placeholder: '10.20.4.118' }],
      calc: (s) => {
        const a = String(s.ip || '').trim();
        if (!validIp(a)) return { ok: false, kind: 'not a valid IPv4 address', plen: 0, net: '', bits: '' };
        const k = ipKind(a);
        return { ok: true, kind: k.name, plen: k.plen, net: k.net, bits: bitsOf(a).join('.') };
      },
      cap: (s) => (!s.ok ? 'Type four numbers from 0 to 255 separated by dots.' : s.plen ? `**${s.kind}**: the first ${s.plen} bits (highlighted) match the block ${s.net}, written as a [[cidr]].` : `**${s.kind}**. Not in any of the private or reserved blocks listed here.`),
      draw: (f, s) => {
        const a = String(s.ip || '').trim(), ok = validIp(a), oct = ok ? a.split('.') : ['?', '?', '?', '?'], bits = ok ? bitsOf(a) : ['????????', '????????', '????????', '????????'];
        const cwid = 17, og = 18, W = 16 * cwid + og, rowH = 52;
        return Raw(W, 2 * rowH + 14, (x, y) => {
          let out = '';
          for (let o = 0; o < 4; o++) {
            const ox = x + (o % 2) * (8 * cwid + og), oy = y + Math.floor(o / 2) * rowH;
            out += `<text x="${ox + 4 * cwid}" y="${oy + 13}" text-anchor="middle" font-size="14" class="mono bold">${esc(oct[o])}</text>`;
            for (let b = 0; b < 8; b++) {
              const i = o * 8 + b, on = ok && i < s.plen;
              out += `<rect x="${ox + b * cwid}" y="${oy + 20}" width="${cwid - 2}" height="22" rx="2" class="cl ${on ? 'acc' : ''}"/><text x="${ox + b * cwid + (cwid - 2) / 2}" y="${oy + 35.5}" text-anchor="middle" font-size="12" class="mono ${on ? 'accT' : ''}">${esc(bits[o][b])}</text>`;
            }
          }
          out += `<text x="${x}" y="${y + 2 * rowH + 10}" font-size="11.5" class="dim">bits 1 to 16 on the first row, 17 to 32 on the second</text>`;
          return out;
        });
      },
      art: {
        title: 'Python: classify an address (prints what the comments say)', lang: 'py',
        body: (s) => {
          const a = String(s.ip || '').trim();
          return `import ipaddress

RANGES = {
    "private (RFC 1918)": ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"],
    "shared carrier NAT (RFC 6598)": ["100.64.0.0/10"],
    "documentation (RFC 5737)": ["192.0.2.0/24", "198.51.100.0/24", "203.0.113.0/24"],
    "loopback": ["127.0.0.0/8"],
    "link-local (RFC 3927)": ["169.254.0.0/16"],
    "multicast": ["224.0.0.0/4"],
    "reserved": ["0.0.0.0/8", "240.0.0.0/4"],
}

def kind(addr):
    ip = ipaddress.ip_address(addr)
    for name, nets in RANGES.items():
        if any(ip in ipaddress.ip_network(n) for n in nets):
            return name
    return "public: reachable from the internet"

addr = "${validIp(a) ? a : '10.20.4.118'}"
print(kind(addr))      # ${validIp(a) ? s.kind : ipKind('10.20.4.118').name}
print(".".join(format(b, "08b") for b in ipaddress.ip_address(addr).packed))
# ${validIp(a) ? s.bits : bitsOf('10.20.4.118').join('.')}`;
        },
        hl: [19, 20],
      },
      note: 'Addresses in 192.0.2.0/24, 198.51.100.0/24 and 203.0.113.0/24 are reserved for documentation[^rfc5737]; this course uses them for made-up internet hosts. IPv6 addresses are 128 bits[^rfc8200], written in hexadecimal such as 2001:db8::1, with the same idea of a fixed prefix.',
    });

    const LISTEN = [[135, 'RPC', 'Windows remote procedure calls'], [445, 'SMB', 'file sharing, Group Policy'], [3389, 'RDP', 'remote desktop'], [5985, 'WinRM', 'remote PowerShell']];
    st({
      text: 'A server listens on one [[port]] per service it offers, and the operating system hands each arriving connection to the program listening on its destination port; click a port.',
      title: 'Ports a Windows file server listens on (example)',
      state: { p: 1 },
      cap: (s) => `Port **${LISTEN[s.p][0]}** (${LISTEN[s.p][1]}): ${LISTEN[s.p][2]}. Anyone who can reach this port can talk to this program.`,
      draw: (f, s) => H([Node('server', 'File server', { sub: '10.20.40.11' }), V(LISTEN.map(([p, n, d], i) => Box([{ s: `${p}  ${n}`, mono: true }], { w: 150, cls: i === s.p ? 'acc' : '', set: ['p', i] })), { gap: 6 })], { gap: 24 }),
      art: {
        title: 'Windows: netstat -ano (example)', lang: 'text',
        body: 'C:\\> netstat -ano | findstr LISTENING\n  TCP    0.0.0.0:135     0.0.0.0:0    LISTENING    1012\n  TCP    0.0.0.0:445     0.0.0.0:0    LISTENING    4\n  TCP    0.0.0.0:3389    0.0.0.0:0    LISTENING    1288\n  TCP    0.0.0.0:5985    0.0.0.0:0    LISTENING    4',
        hl: (s) => [s.p + 1],
      },
      note: 'The last column is the process ID. Process 4 is the Windows kernel ("System"), which serves SMB and WinRM itself. 0.0.0.0 means the port accepts connections on every network interface.',
    });

    const EXPOSED = [
      { p: 3389, n: 'RDP', why: 'Remote desktop: password guessing and stolen logins', cap: '[[rdp]] gives a full Windows desktop to anyone with a password. The Akira ransomware group used exposed RDP among other ways in[^akira]. The certificate it presents names the machine and its domain.',
        rec: { protocol: 'RDP', cert: { subject_cn: 'FIN-APP02.ad.alder-county.example' } } },
      { p: 445, n: 'SMB', why: 'Windows file sharing; WannaCry spread over it', cap: 'WannaCry spread in May 2017 by connecting to port 445 and exploiting SMB version 1 (MS17-010); where the patch could not be applied, US-CERT advised blocking port 445 at every network boundary[^wannacry].',
        rec: { protocol: 'SMB', smb: { smbv1_support: true, os: 'Windows Server 2012 R2 Standard 9600' } } },
      { p: 22, n: 'SSH', why: 'Remote command line on routers and servers', cap: '[[ssh]] on routers, firewalls and Linux servers draws constant password guessing; CISA reports Akira also entered through a router over SSH[^akira]. The banner gives the software version.',
        rec: { protocol: 'SSH', banner: 'SSH-2.0-OpenSSH_7.4' } },
      { p: 23, n: 'Telnet', why: 'Unencrypted logins; default passwords', cap: 'Telnet sends the password in clear text. The Mirai botnet tried a list of 62 default usernames and passwords on Telnet to take over hundreds of thousands of devices[^mirai].',
        rec: { protocol: 'TELNET', banner: 'User Access Verification\r\nUsername: ' } },
      { p: 443, n: 'VPN portal', why: 'Must be open; its flaws are exploited fast', cap: 'A [[vpn]] portal has to be reachable, so the defense is MFA and patching within hours, not closing the port (chapter 3).',
        rec: { protocol: 'HTTP', http: { title: 'Remote Access Login' }, cert: { subject_cn: 'vpn.alder-county.example' } } },
      { p: 502, n: 'Modbus', why: 'No authentication: anyone can change values', cap: '[[modbus]] does not ask for a login: a connection to port 502 can read and write a controller\'s values. Iranian-affiliated actors targeted PLCs on 502, 102, 44818 and 2222 in 2026[^plc26].',
        rec: { protocol: 'MODBUS', modbus: { unit_id: 1, vendor: 'Schneider Electric', product_code: 'BMX P34 2020' } } },
      { p: 44818, n: 'EtherNet/IP', why: 'Rockwell controllers; targeted in 2026', cap: 'EtherNet/IP on 44818 answers with the controller\'s model and firmware. The 2026 FBI and CISA advisory names Rockwell CompactLogix and Micro850 PLCs reached this way[^plc26].',
        rec: { protocol: 'ETHERNET_IP', ethernet_ip: { vendor: 'Rockwell Automation/Allen-Bradley', product_name: '1769-L33ER/A LOGIX5333ER' } } },
      { p: 102, n: 'S7 (ISO-TSAP)', why: 'Siemens controllers; targeted in 2026', cap: 'Port 102 carries Siemens S7 traffic. The same advisory lists Siemens S7-1200 controllers among the targets[^plc26].',
        rec: { protocol: 'S7', s7: { module: '6ES7 214-1AG40-0XB0', system_name: 'S7-1200 station_1' } } },
    ];
    st({
      text: 'A handful of ports cause most of the damage when the internet can reach them; click a row to see what an [[scanner]] records about that service and why attackers look for it.',
      title: 'Ports that matter when exposed to the internet',
      state: { e: 0 },
      cap: (s) => EXPOSED[s.e].cap,
      draw: (f, s) => Table([['Port', 'Service', 'Why attackers look for it'], ...EXPOSED.map((x, i) => [{ s: String(x.p), mono: true, set: ['e', i] }, { s: x.n, set: ['e', i] }, { s: x.why, set: ['e', i] }])], { colW: [56, 104, 250], hi: { [s.e + 1]: 'acc' } }),
      art: {
        title: 'Scanner record, modeled on a Censys host record (made-up host)', lang: 'json', wrap: true,
        body: (s) => JSON.stringify({ ip: '198.51.100.23', services: [{ port: EXPOSED[s.e].p, ...EXPOSED[s.e].rec, scan_time: '2026-12-10T14:02:11Z' }] }, null, 2),
      },
      note: 'Each of these ports has a history: WannaCry spread over SMB on 445[^wannacry], the Mirai botnet logged in over Telnet with default passwords[^mirai], and Akira ransomware actors used RDP and SSH[^akira].',
    });

    const SCAN = [
      { t: 'Tue 09:00', s: 'A technician opens port 3389 on a county server so a vendor can connect', sub: 'Firewall rule "allow any to any on 3389", added in a hurry.' },
      { t: 'Tue night', s: 'Internet scanners record the open port and the server\'s name', sub: 'Censys scans over 100 common ports across all of IPv4 continually and rechecks known services daily.' },
      { t: 'Wed 02:10', s: 'Password guessing starts from addresses all over the world', cls: 'acc', sub: 'Thousands of attempts on the Administrator account.' },
      { t: 'Thu 22:47', s: 'One guess works; the attacker is on the server', cls: 'acc' },
    ];
    st({
      text: '[[scanner|Internet scanners]] such as Censys and Shodan probe every public IPv4 address on common ports continually and publish what answers, so a port opened by mistake soon becomes public knowledge[^censys][^shodan].',
      title: 'An RDP port opened for a vendor (example timeline)',
      frames: [
        { cap: 'Tuesday 09:00: the port is opened. Nothing has happened yet.', hl: [] },
        { cap: 'Scanners list the server. Censys scans the most common ports across all of IPv4 continually and rechecks known services daily; Shodan\'s crawl is designed to cover the internet once a week.', hl: [] },
        { cap: 'Automated password guessing begins. The firewall logs every attempt it lets through.', hl: [0, 1, 2] },
        { cap: 'A guess succeeds. Nobody was watching the log, and RDP did not ask for a second factor.', hl: [3] },
      ],
      draw: (f) => Timeline(SCAN, { upto: f, on: f, width: 380 }),
      art: {
        title: 'Firewall log, FortiGate style, trimmed (example)', lang: 'log',
        body: 'date=2026-12-09 time=02:10:44 srcip=203.0.113.77 dstip=10.20.2.30 dstport=3389 action="accept" policyid=1\ndate=2026-12-09 time=02:10:46 srcip=198.51.100.66 dstip=10.20.2.30 dstport=3389 action="accept" policyid=1\ndate=2026-12-09 time=02:10:51 srcip=192.0.2.140 dstip=10.20.2.30 dstport=3389 action="accept" policyid=1\ndate=2026-12-10 time=22:47:03 srcip=203.0.113.9 dstip=10.20.2.30 dstport=3389 action="accept" policyid=1',
      },
    });
    q({
      q: 'A scanner shows a county server answering on TCP 3389 from the internet. What is the best first action?',
      choices: ['Wait for the next quarterly vulnerability scan', 'Close the port at the firewall, then check the server\'s logins since the port opened', 'Change the server to answer on port 33389 instead'],
      a: 1,
      why: 'Scanners find exposed RDP quickly, so assume guessing has started: remove the exposure, then look for successful logins (Windows event 4624 with logon type 10) since the rule was added.',
      hints: ['Scanners and attackers will not wait a quarter.', '', 'Moving the port hides it only from lazy scans; Censys and Shodan identify services on non-standard ports too.'],
    });

    // ---------------------------------------------------------------- chapter 2
    ch('Firewalls: the first matching rule wins');
    const SRCS = [['203.0.113.77', 'Internet host'], ['10.20.4.118', 'Clerk laptop'], ['10.20.9.5', 'Admin jump host']];
    const DSTS = [['10.20.1.10', 'Website'], ['10.20.1.20', 'VPN portal'], ['10.20.2.10', 'Domain controller'], ['10.20.2.20', 'Backup server']];
    const PORTS = [443, 3389, 445, 22];
    const BASE = [
      { a: 'allow', s: 'any', d: '10.20.1.10/32', p: 443, n: 'public website' },
      { a: 'allow', s: 'any', d: '10.20.1.20/32', p: 443, n: 'VPN portal' },
      { a: 'allow', s: '10.20.9.5/32', d: '10.20.0.0/16', p: 3389, n: 'RDP from jump host only' },
      { a: 'allow', s: '10.20.4.0/24', d: '10.20.2.10/32', p: 445, n: 'staff PCs to DC' },
      { a: 'deny', s: 'any', d: 'any', p: 'any', n: 'everything else' },
    ];
    const VENDOR = { a: 'allow', s: 'any', d: 'any', p: 3389, n: 'vendor support', v: true };
    const rulesOf = (vendor) => (vendor ? [VENDOR, ...BASE] : BASE);
    const decide = (rules, src, dst, port) => {
      for (let i = 0; i < rules.length; i++) { const r = rules[i]; if (inNet(src, r.s) && inNet(dst, r.d) && (r.p === 'any' || r.p === port)) return { n: i + 1, a: r.a }; }
      return { n: 0, a: 'deny' };
    };
    const fwCode = (s) => {
      const rules = rulesOf(s.vendor), d = decide(rules, s.src, s.dst, s.port);
      const head = ['from ipaddress import ip_address, ip_network', '', 'RULES = [  # (action, source, destination, port), checked top to bottom'];
      const rl = rules.map((r) => `    ("${r.a}",${' '.repeat(7 - r.a.length)}${(pyStr(r.s) + ',').padEnd(16)}${(pyStr(r.d) + ',').padEnd(17)}${(pyStr(r.p) + '),').padEnd(8)}# ${r.n}`);
      const tail = [']', '', 'def match(net, addr):', '    return net == "any" or ip_address(addr) in ip_network(net)', '', 'def decide(src, dst, port):', '    for n, (action, s, d, p) in enumerate(RULES, start=1):', '        if match(s, src) and match(d, dst) and p in ("any", port):', '            return n, action          # the first match wins', '', `print(decide("${s.src}", "${s.dst}", ${s.port}))  # (${d.n}, '${d.a}')`];
      const lines = [...head, ...rl, ...tail];
      return { body: lines.join('\n'), hl: [head.length + d.n - 1, lines.length - 1] };
    };
    st({
      text: 'A [[firewall]] compares each new connection with its rules from the top down and applies the first rule that matches; change the packet and watch which rule decides.',
      title: 'Alder County\'s firewall rules (example)',
      state: { src: '203.0.113.77', dst: '10.20.2.10', port: 3389, vendor: false },
      controls: [
        { k: 'src', type: 'choice', label: 'From', options: SRCS.map(([ip, n]) => [ip, n]) },
        { k: 'dst', type: 'choice', label: 'To', options: DSTS.map(([ip, n]) => [ip, n]) },
        { k: 'port', type: 'choice', label: 'Port', options: PORTS.map((p) => [p, String(p)]), fmt: (v) => String(v) },
        { k: 'vendor', type: 'toggle', label: 'Add a vendor\'s rule at the top: allow any to any on 3389' },
      ],
      calc: (s) => { const rules = rulesOf(s.vendor), d = decide(rules, s.src, s.dst, s.port); return { rule: d.n, purpose: rules[d.n - 1].n, verdict: d.a === 'allow' ? 'allowed' : 'denied' }; },
      cap: (s) => `Rule {rule} ("{purpose}") is the first match, so the connection is **{verdict}**.${s.vendor && s.rule === 1 && s.src === '203.0.113.77' ? ' The vendor rule lets the whole internet reach RDP on every server.' : ''}`,
      draw: (f, s) => {
        const rules = rulesOf(s.vendor), d = decide(rules, s.src, s.dst, s.port), hi = {};
        rules.forEach((r, i) => { if (i + 1 === d.n) hi[i + 1] = d.a === 'allow' ? 'acc' : 'blu'; else if (i + 1 > d.n) hi[i + 1] = 'off'; });
        const pkt = V([Box([{ s: `${s.src} → ${s.dst}  port ${s.port}`, mono: true }], { cls: 'ink' }), Pill(`${d.a === 'allow' ? 'ALLOW' : 'DENY'} · rule ${d.n}`, { cls: d.a === 'allow' ? 'acc' : 'blu' })], { gap: 8 });
        const tbl = Table([['#', 'Action', 'Source', 'Destination', 'Port'], ...rules.map((r, i) => [String(i + 1), r.a, { s: r.s, mono: true }, { s: r.d, mono: true }, { s: String(r.p), mono: true }])], { colW: [26, 54, 108, 116, 46], hi, size: 12 });
        return V([pkt, tbl], { gap: 14 });
      },
      art: { title: 'Python: first-match evaluation, with your packet (prints what the comment says)', lang: 'py', body: (s) => fwCode(s).body, hl: (s) => fwCode(s).hl },
      note: 'Rows after the matching rule are faded: the firewall never reads them for this packet. Real firewalls also match the protocol and the network interface; the idea is the same.',
    });

    st({
      text: 'The same rules drawn as a grid of who can reach what on one port show the damage of one broad rule: with the vendor rule on top, every source reaches RDP on every server.',
      title: 'Reachability from the rule table (example)',
      state: { port: 3389, vendor: true },
      controls: [
        { k: 'port', type: 'choice', label: 'Port', options: PORTS.map((p) => [p, String(p)]), fmt: (v) => String(v) },
        { k: 'vendor', type: 'toggle', label: 'Vendor rule at the top' },
      ],
      calc: (s) => { let n = 0; for (const [a] of SRCS) for (const [b] of DSTS) if (decide(rulesOf(s.vendor), a, b, s.port).a === 'allow') n++; return { open: n }; },
      cap: 'Allowed paths on port {port}: **{open} of 12**. Orange cells are allowed.',
      draw: (f, s) => Grid(SRCS.map(([, n]) => n), DSTS.map(([, n]) => n.replace('Domain controller', 'DC').replace('Backup server', 'Backups')), SRCS.map(([a]) => DSTS.map(([b]) => { const d = decide(rulesOf(s.vendor), a, b, s.port); return { cls: d.a === 'allow' ? 'acc' : '', s: d.a === 'allow' ? 'yes' : '·' }; })), { cs: 34, cwd: 72 }),
      art: {
        title: 'The vendor rule as a FortiGate policy (example)', lang: 'text',
        body: 'config firewall policy\n    edit 1\n        set name "vendor-support"\n        set srcintf "any"\n        set dstintf "any"\n        set srcaddr "all"\n        set dstaddr "all"\n        set action accept\n        set service "RDP"\n        set schedule "always"\n    next\nend',
        hl: (s) => (s.vendor ? [5, 6, 9] : []),
      },
      note: 'The vendor needed one server, from one address, for one afternoon. A narrow rule says exactly that: the vendor\'s source address, one destination, and a schedule that expires.',
    });

    const FWLOG = [
      'date=2026-12-08 time=08:41:09 srcip=203.0.113.77 srcport=40112 dstip=10.20.2.10 dstport=3389 action="deny" policyid=5',
      'date=2026-12-08 time=09:14:02 srcip=10.20.4.118 srcport=51544 dstip=10.20.2.10 dstport=445 action="accept" policyid=4',
      'date=2026-12-08 time=09:20:37 srcip=10.20.4.118 srcport=51602 dstip=10.20.2.20 dstport=445 action="deny" policyid=5',
      'date=2026-12-08 time=11:02:15 srcip=10.20.9.5 srcport=50211 dstip=10.20.2.10 dstport=3389 action="accept" policyid=3',
      'date=2026-12-09 time=02:10:44 srcip=203.0.113.77 srcport=40119 dstip=10.20.2.30 dstport=3389 action="accept" policyid=1',
      'date=2026-12-09 time=02:10:46 srcip=198.51.100.66 srcport=61022 dstip=10.20.2.30 dstport=3389 action="accept" policyid=1',
      'date=2026-12-09 time=04:55:13 srcip=203.0.113.77 srcport=40377 dstip=10.20.2.10 dstport=445 action="deny" policyid=5',
      'date=2026-12-10 time=22:47:03 srcip=203.0.113.9 srcport=52200 dstip=10.20.2.30 dstport=3389 action="accept" policyid=1',
    ];
    st({
      text: 'A firewall log records every decision with the rule that made it, which answers the first question in most investigations: did this address reach that server, and when; type to filter.',
      title: 'Firewall log, FortiGate style, trimmed (example)',
      state: { q: 'policyid=1' },
      controls: [{ k: 'q', type: 'text', label: 'Filter', placeholder: 'srcip=203.0.113.77' }],
      calc: (s) => ({ hits: FWLOG.filter((l) => l.includes(s.q || '')).length }),
      cap: '{hits} of 8 lines match. Try `srcip=203.0.113.77`, `deny` or `dstport=445`.',
      view: (f, s) => `<pre class="mono" style="margin:0;font-size:12.5px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere">${FWLOG.filter((l) => l.includes(s.q || '')).map(esc).join('\n') || 'no match'}</pre>`,
      note: 'policyid=1 is the vendor rule; 5 is the final deny. The same address, 203.0.113.77, was denied at 08:41 on December 8, before the vendor rule was added at 09:00, and allowed at 02:10 the next night.',
    });
    st({
      text: 'A stateful [[firewall]] records each connection it allows and lets the replies back in, so malware that connects out from inside to its [[c2]] server does not need an inbound rule; only outbound (egress) rules can stop it.',
      title: 'Malware calling out (example)',
      state: { egress: false },
      controls: [{ k: 'egress', type: 'toggle', label: 'Egress rule: only the web proxy may connect out' }],
      cap: (s) => (s.egress ? 'The laptop\'s direct connection hits the final deny on its way out, so it never opens. Web browsing still works through the proxy, which logs every site and can block known C2 domains.' : 'The connection starts inside, so the firewall allows it and records it; the C2 server\'s replies match that record and come straight back in.'),
      draw: (f, s) => Net({
        nodes: {
          lap: { at: [0, 0], icon: 'laptop', label: 'Infected laptop', sub: '10.20.4.118', cls: 'acc' },
          fw: { at: [1, 0], icon: 'firewall', label: 'Firewall', cls: s.egress ? 'blu' : 'acc' },
          c2: { at: [2, 0], icon: 'attacker', label: 'C2 server', sub: '203.0.113.80', cls: s.egress ? 'off' : 'acc' },
          px: { at: [1, 1], icon: 'server', label: 'Web proxy', sub: 'logs every site', cls: s.egress ? 'blu' : 'off' },
        },
        links: [
          { a: 'lap', b: 'fw', label: '443 out', cls: s.egress ? 'blu' : 'acc' },
          { a: 'fw', b: 'c2', label: s.egress ? 'denied' : 'allowed', cls: s.egress ? 'blu' : 'acc', dash: s.egress, both: !s.egress },
          { a: 'lap', b: 'px', label: 'browsing', cls: s.egress ? 'blu' : 'off', dash: !s.egress },
        ],
      }, { cw: 124, rh: 108 }),
      art: {
        title: 'Firewall session table and log (example)', lang: 'log',
        body: (s) => (s.egress
          ? 'date=2026-12-11 time=22:20:17 srcip=10.20.4.118 srcport=51702 dstip=203.0.113.80 dstport=443 action="deny" policyid=5'
          : 'session proto=6 10.20.4.118:51702 -> 203.0.113.80:443 state=ESTABLISHED replies=allowed\ndate=2026-12-11 time=22:20:17 srcip=10.20.4.118 srcport=51702 dstip=203.0.113.80 dstport=443 action="accept" policyid=9'),
      },
      note: 'Many networks allow any inside machine to connect out to any address on 443. An egress rule that forces web traffic through a proxy turns every direct call-out into a logged deny.',
    });
    q({
      q: 'With the rules above (no vendor rule), the clerk laptop 10.20.4.118 tries to reach the backup server 10.20.2.20 on port 445. Which rule decides?',
      choices: ['Rule 4, because the laptop is in 10.20.4.0/24', 'Rule 5, the final deny', 'No rule: the firewall allows traffic that does not match a rule'],
      a: 1,
      why: 'Rule 4 matches the source and port but its destination is only the DC (10.20.2.10/32), so the first full match is the final deny.',
      hints: ['Every field must match: rule 4\'s destination is the DC only.', '', 'The last rule denies everything else; a firewall without it would be dangerous.'],
    });

    // ---------------------------------------------------------------- chapter 3
    ch('VPNs and edge devices: the front door');
    st({
      text: 'In Verizon\'s 2025 report, exploiting a [[vuln]] was the way in for 20% of breaches, and VPNs and other [[edge|edge devices]] were 22% of the exploited targets, up from 3% the year before[^dbir].',
      title: 'Verizon 2025 Data Breach Investigations Report',
      draw: () => V([
        Bars([{ label: 'Credential abuse', v: 22, text: '22%' }, { label: 'Exploited vulnerability', v: 20, text: '20%', cls: 'acc' }, { label: 'Phishing', v: 16, text: '16%' }], { title: 'How breaches started (known initial access vector)', width: 180, max: 25 }),
        Bars([{ label: '2024 report', v: 3, text: '3%' }, { label: '2025 report', v: 22, text: '22%', cls: 'acc' }], { title: 'Share of exploited targets that were VPNs and edge devices', width: 180, max: 25 }),
      ], { gap: 18, align: 'left' }),
      art: { title: 'Verizon 2025 DBIR (quote)', lang: 'text', body: '"The percentage of edge devices and VPNs as a target on our\nexploitation of vulnerabilities action was 22%, and it grew\nalmost eight-fold from the 3% found in last year\'s report."' },
      note: 'The same report found only about 54% of those edge-device vulnerabilities fully fixed during the year, after a median of 32 days[^dbir].',
    });

    st({
      text: 'An attacker gets through a [[vpn]] either with a stolen password, which [[mfa]] stops, or with an [[exploit]] for a flaw in the VPN appliance itself, which only a patch stops; switch on each defense.',
      title: 'Two ways through the VPN (example)',
      state: { mfa: false, patched: false },
      controls: [{ k: 'mfa', type: 'toggle', label: 'MFA required on the VPN' }, { k: 'patched', type: 'toggle', label: 'VPN appliance patched' }],
      calc: (s) => ({ outcome: !s.mfa && !s.patched ? 'both attackers get in' : !s.mfa ? 'the attacker with the password gets in' : !s.patched ? 'the attacker with the exploit gets in' : 'neither gets in' }),
      cap: 'Result: **{outcome}**. MFA does not help against a flaw that is exploited before the login page asks for anything.',
      draw: (f, s) => Net({
        nodes: {
          a1: { at: [0, 0], icon: 'attacker', label: 'Attacker A', sub: 'stolen password', cls: s.mfa ? 'off' : 'acc' },
          a2: { at: [2, 0], icon: 'attacker', label: 'Attacker B', sub: 'VPN exploit', cls: s.patched ? 'off' : 'acc' },
          vpn: { at: [1, 1.5], icon: 'vpn', label: 'VPN gateway', cls: !s.mfa || !s.patched ? 'acc' : 'blu' },
          lan: { at: [1, 2.55], icon: 'building', label: 'County network', cls: !s.mfa || !s.patched ? 'acc' : '' },
        },
        links: [
          { a: 'a1', b: 'vpn', label: s.mfa ? 'MFA blocks' : 'password', cls: s.mfa ? 'blu' : 'acc', dash: s.mfa },
          { a: 'a2', b: 'vpn', label: s.patched ? 'patch blocks' : 'exploit', cls: s.patched ? 'blu' : 'acc', dash: s.patched },
          { a: 'vpn', b: 'lan', cls: !s.mfa || !s.patched ? 'acc' : '', dash: s.mfa && s.patched },
        ],
      }, { cw: 124, rh: 100 }),
      art: {
        title: 'VPN gateway log (example)', lang: 'log',
        body: (s) => [
          `2026-12-12T02:04:51Z asa01 auth user=jlee src=203.0.113.77 result=${s.mfa ? 'denied reason=mfa_not_approved' : 'success mfa=none'}`,
          `2026-12-12T03:40:02Z asa01 httpd src=198.51.100.66 request="POST /portal/login" bytes=8192 status=${s.patched ? '400' : '200'}`,
          s.patched ? '2026-12-12T03:40:02Z asa01 httpd src=198.51.100.66 note="malformed request rejected"' : '2026-12-12T03:40:05Z asa01 process name=sh parent=httpd user=root',
        ].join('\n'),
        hl: (s) => [...(s.mfa ? [] : [0]), ...(s.patched ? [] : [2])],
      },
      note: 'CISA and the FBI report that Akira ransomware actors got in through VPNs that lacked MFA, mostly by exploiting known Cisco VPN flaws, and later through SonicWall flaws and stolen or brute-forced VPN passwords[^akira].',
    });

    const vpnNet = (f) => Net({
      nodes: {
        atk: { at: [0, 0], icon: 'attacker', label: 'Attacker', sub: '203.0.113.77', cls: 'acc' },
        vpn: { at: [1, 0], icon: 'vpn', label: 'VPN gateway', sub: 'gives 10.20.250.14', cls: f >= 1 ? 'acc' : '' },
        fs: { at: [1, 1], icon: 'server', label: 'File server', sub: '10.20.40.11', cls: f >= 2 ? 'acc' : '' },
        dc: { at: [0, 1], icon: 'server', label: 'Domain controller', sub: '10.20.2.10', cls: f >= 3 ? 'acc' : '' },
      },
      links: [
        { a: 'atk', b: 'vpn', label: 'login', cls: 'acc', pkt: f === 0 ? 0.6 : null },
        { a: 'vpn', b: 'fs', label: 'SMB 445', cls: f >= 2 ? 'acc' : '', pkt: f === 2 ? 0.5 : null },
        { a: 'fs', b: 'dc', label: 'LDAP 389', cls: f >= 3 ? 'acc' : '', pkt: f === 3 ? 0.5 : null },
      ],
      zones: [{ from: [0, 1], to: [1, 1], label: 'inside: the source is 10.20.250.14' }],
    }, { cw: 170, rh: 116 });
    st({
      text: 'Once logged in, the VPN gives the attacker an internal address, and from then on every server sees an ordinary county user connecting from inside.',
      title: 'After the VPN login (example)',
      frames: [
        { cap: 'The attacker logs in to the VPN from 203.0.113.77 with a stolen password.', hl: [0] },
        { cap: 'The VPN assigns an address from its pool, 10.20.250.14. The internet address disappears from every later log.', hl: [1] },
        { cap: 'The file server logs a normal network logon (Windows event 4624, type 3) from 10.20.250.14.', hl: [2] },
        { cap: 'The attacker queries the domain controller for every user and computer. To tie 10.20.250.14 back to 203.0.113.77 you need the VPN\'s own log.', hl: [3] },
      ],
      draw: (f) => vpnNet(f),
      art: {
        title: 'Logs from three systems (example)', lang: 'log',
        body: '2026-12-12T02:04:51Z asa01 auth user=jlee src=203.0.113.77 result=success mfa=none\n2026-12-12T02:04:52Z asa01 session user=jlee assigned=10.20.250.14\n2026-12-12T02:31:02Z fs01 EventID=4624 LogonType=3 TargetUserName=jlee IpAddress=10.20.250.14\n2026-12-12T02:33:40Z dc01 ldap search base="DC=ad,DC=alder-county,DC=example" filter="(objectClass=user)" client=10.20.250.14',
      },
    });
    q({
      q: 'The vendor of your VPN appliance publishes a fix for a flaw that lets anyone run commands without logging in. MFA is enforced on every VPN account. What do you do?',
      choices: ['Nothing urgent: MFA protects the VPN', 'Patch within hours, then look for signs that the flaw was used before the patch', 'Schedule the patch for the next maintenance window'],
      a: 1,
      why: 'A flaw exploited before login bypasses MFA entirely. Patch at once, and because edge-device flaws are often exploited before the fix, check the appliance and its logs for compromise.',
      hints: ['MFA only protects the login; this flaw is used before the login.', '', 'Edge-device flaws are exploited within hours or days of disclosure.'],
    });

    // ---------------------------------------------------------------- chapter 4
    ch('Segmentation: how far an attacker gets');
    const SEG = { dc: 'Domain controller', bk: 'Backup server', vc: 'vCenter (VM management)' };
    st({
      text: 'On a flat network, the first laptop an attacker controls can reach every server; [[segmentation]] puts the systems attackers want most behind their own default-deny rules[^cdtguide]; isolate each one.',
      title: 'What a compromised laptop can reach (example)',
      state: { dc: false, bk: false, vc: false },
      controls: [{ k: 'dc', type: 'toggle', label: 'Isolate domain controllers' }, { k: 'bk', type: 'toggle', label: 'Isolate backups' }, { k: 'vc', type: 'toggle', label: 'Isolate virtualization management' }],
      calc: (s) => {
        const reach = ['File server', 'Other PCs', ...Object.keys(SEG).filter((k) => !s[k]).map((k) => SEG[k])];
        const risks = [!s.dc && 'take over every account', !s.bk && 'delete the backups', !s.vc && 'encrypt every virtual machine at once'].filter(Boolean);
        return { n: reach.length, risk: risks.length ? risks.join(', ') : 'only reach ordinary file shares and PCs' };
      },
      cap: 'The laptop reaches **{n} of 5** systems. From there the attacker can **{risk}**.',
      draw: (f, s) => Net({
        nodes: {
          lap: { at: [0, 1], icon: 'laptop', label: 'Laptop', cls: 'acc' },
          pcs: { at: [0, 2], icon: 'desktop', label: 'Other PCs', cls: 'acc' },
          fs: { at: [0, 0], icon: 'server', label: 'File server', cls: 'acc' },
          dc: { at: [1, 1], icon: 'server', label: 'Domain controller', cls: s.dc ? 'blu' : 'acc', tog: 'dc' },
          bk: { at: [1, 0], icon: 'db', label: 'Backup server', cls: s.bk ? 'blu' : 'acc', tog: 'bk' },
          vc: { at: [1, 2], icon: 'server', label: 'vCenter', cls: s.vc ? 'blu' : 'acc', tog: 'vc' },
        },
        links: [
          { a: 'lap', b: 'pcs', cls: 'acc' }, { a: 'lap', b: 'fs', cls: 'acc' },
          { a: 'lap', b: 'dc', cls: s.dc ? 'blu' : 'acc', dash: s.dc, label: s.dc ? 'denied' : '' },
          { a: 'lap', b: 'bk', cls: s.bk ? 'blu' : 'acc', dash: s.bk, label: s.bk ? 'denied' : '' },
          { a: 'lap', b: 'vc', cls: s.vc ? 'blu' : 'acc', dash: s.vc, label: s.vc ? 'denied' : '' },
        ],
        zones: [s.dc && { from: [1, 1], to: [1, 1], cls: 'blu' }, s.bk && { from: [1, 0], to: [1, 0], cls: 'blu' }, s.vc && { from: [1, 2], to: [1, 2], cls: 'blu' }].filter(Boolean),
      }, { cw: 176, rh: 104 }),
      art: {
        title: 'Python: what the laptop can reach (prints what the comment says)', lang: 'py',
        body: (s) => {
          const names = { dc: 'dc', bk: 'backups', vc: 'vcenter' }, iso = ['dc', 'bk', 'vc'].filter((k) => s[k]).map((k) => names[k]);
          const reach = ['files', 'pcs', 'dc', 'backups', 'vcenter'].filter((x) => !iso.includes(x));
          return `isolated = ${iso.length ? '{' + iso.map((x) => `"${x}"`).join(', ') + '}' : 'set()  # nothing isolated: a flat network'}
systems = ["files", "pcs", "dc", "backups", "vcenter"]

# default-deny between zones: the laptop reaches only what is not isolated
reach = [x for x in systems if x not in isolated]
print(reach)  # [${reach.map((x) => `'${x}'`).join(', ')}]`;
        },
        hl: [0],
      },
    });
    st({
      text: 'Segmentation matters most for control systems, because a [[modbus]] controller obeys any device that can reach its port 502, and federal agencies\' first instruction for exposed controllers is to put them behind a gateway and firewall[^plc26].',
      title: 'A water district\'s network in layers (example)',
      draw: () => Layers([
        { label: 'Internet', items: [['globe', 'scanners'], ['attacker', 'attackers']] },
        { label: 'Business network', items: [['laptop', 'email'], ['server', 'billing']] },
        { label: 'Plant DMZ', items: [['server', 'historian copy'], ['server', 'jump host']] },
        { label: 'Control network', items: [['hmi', 'HMI'], ['plc', 'PLC :502']], cls: 'acc' },
      ], { cuts: [{ at: 0, label: 'firewall: nothing inbound to OT' }, { at: 2, label: 'firewall: only the jump host' }], width: 360, lw: 128 }),
      art: { title: 'AA26-097A, key actions (quote)', lang: 'text', body: '"Remove PLCs from direct internet exposure via secure gateway\nand firewall ... check available logs for suspicious traffic on\nthe ports associated with OT devices, including 44818, 2222,\n102, and 502, especially traffic originating from foreign\nhosting providers."' },
      note: 'The control-system lessons cover this in depth: [[@ot-protocols]] and [[@ot-defense]].',
    });
    q({
      q: 'Ransomware operators usually try to reach backups before they encrypt. Which segmentation rule helps most?',
      choices: ['Let only the backup system\'s own servers and a dedicated admin path reach the backup server', 'Block port 443 from staff PCs to the internet', 'Put all servers in one zone, separate from PCs'],
      a: 0,
      why: 'Backups are a target in their own right; giving them their own zone with a dedicated admin path means a stolen domain admin password from a PC is not enough to delete them.',
      hints: ['', 'That limits web browsing, not the path to the backups.', 'One server zone still lets any compromised server reach the backups.'],
    });

    // ---------------------------------------------------------------- chapter 5
    ch('DNS: names, and a channel for attackers');
    const DNSL = [['Laptop', null, 'laptop'], ['Resolver', null, 'server'], ['Root', null, 'globe'], ['.org', null, 'server'], ['Domain', null, 'server']];
    const DNSM = [
      { a: 0, b: 1, label: 'A? www.example.org' },
      { a: 1, b: 2, label: 'A? www.example.org' },
      { a: 2, b: 1, label: 'ask .org: v0n0.pir-ns.org', ret: true },
      { a: 1, b: 3, label: 'A? www.example.org' },
      { a: 3, b: 1, label: 'ask katelyn.ns.cloudflare.com', ret: true },
      { a: 1, b: 4, label: 'A? www.example.org' },
      { a: 4, b: 1, label: 'A 104.20.26.136 (authoritative)', ret: true },
      { a: 1, b: 0, label: 'A 104.20.26.136', ret: true },
    ];
    st({
      text: 'To turn a name into an address, the laptop asks the internal [[resolver]], which asks a root server, then the top-level-domain servers, then the domain\'s own servers, each pointing to the next[^rfc1034].',
      title: 'Resolving www.example.org (real servers, looked up December 17, 2026)',
      frames: [
        { cap: 'The laptop\'s operating system (the stub resolver) asks the county resolver for the A (IPv4 address) record, over UDP port 53.', hl: [0] },
        { cap: 'The resolver has nothing cached, so it asks a root server. There are 13 root server names, a to m, run by 12 organizations[^rootservers].', hl: [1] },
        { cap: 'The root does not know the answer; it refers the resolver to the servers for .org.', hl: [1] },
        { cap: 'The resolver asks a .org server.', hl: [2] },
        { cap: 'The .org server refers it to the servers that hold example.org\'s records.', hl: [2] },
        { cap: 'The resolver asks example.org\'s own name server (the Domain lane).', hl: [3] },
        { cap: 'That server is authoritative: it answers with the address and sets the AA (authoritative answer) flag.', hl: [3] },
        { cap: 'The resolver returns the address to the laptop and caches it for the record\'s time-to-live.', hl: [4] },
      ],
      draw: (f) => Seq(DNSL, DNSM, f, { gx: 84, lw: 72, rh: 32 }),
      art: { title: 'Who answered what', lang: 'text', body: 'laptop     -> resolver 10.20.0.53 (county, example address)\nresolver   -> a.root-servers.net 198.41.0.4: referral, org. NS v0n0.pir-ns.org\nresolver   -> v0n0.pir-ns.org 199.19.56.1: referral, example.org. NS katelyn.ns.cloudflare.com\nresolver   -> katelyn.ns.cloudflare.com: www.example.org. A 104.20.26.136\nresolver   -> laptop: www.example.org. A 104.20.26.136' },
    });

    st({
      text: 'The resolver keeps each answer for its time-to-live (TTL), so root and top-level servers see few queries, but the internal resolver sees every lookup by every machine, which makes its log the one to keep; drag the time since the first lookup ({sec}).',
      state: { sec: 120 },
      controls: [{ k: 'sec', type: 'range', min: 0, max: 600, step: 30, label: 'Seconds since the first lookup', fmt: (v) => v + ' s' }],
      calc: (s) => ({ hit: s.sec < 300, res: s.sec < 300 ? 'answered from the cache' : 'cache expired: full resolution again' }),
      cap: 'TTL 300 s (example). Second lookup: **{res}**.',
      draw: (f, s) => Net({
        nodes: {
          lap: { at: [0, 1], icon: 'laptop', label: 'Laptop', cls: 'acc' },
          res: { at: [1, 1], icon: 'server', label: 'County resolver', sub: s.hit ? 'cache hit' : 'cache miss', cls: 'acc' },
          root: { at: [2, 0], icon: 'globe', label: 'Root', cls: s.hit ? 'off' : 'acc' },
          tld: { at: [2, 1], icon: 'server', label: '.org', cls: s.hit ? 'off' : 'acc' },
          auth: { at: [2, 2], icon: 'server', label: 'example.org', cls: s.hit ? 'off' : 'acc' },
        },
        links: [{ a: 'lap', b: 'res', cls: 'acc', both: true }, { a: 'res', b: 'root', cls: s.hit ? 'off' : 'acc', dash: s.hit }, { a: 'res', b: 'tld', cls: s.hit ? 'off' : 'acc', dash: s.hit }, { a: 'res', b: 'auth', cls: s.hit ? 'off' : 'acc', dash: s.hit }],
      }, { cw: 124, rh: 96 }),
      art: {
        title: 'County resolver query log (example)', lang: 'log',
        body: (s) => `2026-12-11T22:04:50Z client=10.20.4.118 query=www.example.org type=A answer=104.20.26.136 ttl=300 cache=miss\n2026-12-11T${['22:04:50', '22:05:20', '22:05:50', '22:06:20', '22:06:50', '22:07:20', '22:07:50', '22:08:20', '22:08:50', '22:09:20', '22:09:50', '22:10:20', '22:10:50', '22:11:20', '22:11:50', '22:12:20', '22:12:50', '22:13:20', '22:13:50', '22:14:20', '22:14:50'][s.sec / 30]}Z client=10.20.4.118 query=www.example.org type=A answer=104.20.26.136 ttl=${s.sec < 300 ? 300 - s.sec : 300} cache=${s.sec < 300 ? 'hit' : 'miss'}`,
        hl: [1],
      },
    });

    const TUN = [
      '22:14:03Z client=10.20.4.118 query=484f53543d434c45524b2d50433037.0.t1.sync-cdn.example type=TXT',
      '22:14:03Z client=10.20.4.118 query=555345523d6a6c6565.1.t1.sync-cdn.example type=TXT',
      '22:14:04Z forward query=...t1.sync-cdn.example server=ns1.sync-cdn.example (203.0.113.53)',
      '22:14:04Z answer type=TXT data="cmd=sleep 600"',
    ];
    st({
      text: 'Malware can carry data out inside DNS questions: it encodes the data as the first label of a name under a domain the attacker controls, and the county\'s own resolver delivers the question to the attacker\'s name server[^t1071004].',
      title: 'Data out, commands in, through DNS (example)',
      frames: [
        { cap: 'The malware hex-encodes "HOST=CLERK-PC07" as 484f53543d434c45524b2d50433037 and asks for a TXT record of that label under t1.sync-cdn.example.', hl: [0, 1] },
        { cap: 'The laptop may not reach the internet directly, but it may always ask the internal resolver.', hl: [0, 1] },
        { cap: 'The resolver does its job: the domain\'s name server is the attacker\'s, so the question, and the data in it, arrives there.', hl: [2] },
        { cap: 'The answer, a TXT record, carries the next command back. ATT&CK files this as Application Layer Protocol: DNS (T1071.004).', hl: [3] },
      ],
      draw: (f) => Net({
        nodes: {
          lap: { at: [0, 0], icon: 'laptop', label: 'Infected laptop', sub: '10.20.4.118', cls: 'acc' },
          res: { at: [1, 0], icon: 'server', label: 'County resolver', cls: f >= 1 ? 'acc' : '' },
          ns: { at: [2, 0], icon: 'attacker', label: 'Attacker\'s name server', sub: 'ns1.sync-cdn.example', cls: f >= 2 ? 'acc' : '' },
        },
        links: [
          { a: 'lap', b: 'res', label: 'query', cls: f >= 1 ? 'acc' : '', pkt: f === 1 ? 0.55 : null, both: f >= 3 },
          { a: 'res', b: 'ns', label: f >= 3 ? 'TXT reply' : 'query', cls: f >= 2 ? 'acc' : '', pkt: f === 2 ? 0.55 : f === 3 ? 0.35 : null, both: f >= 3 },
        ],
      }, { cw: 124, rh: 110 }),
      art: { title: 'County resolver query log (example)', lang: 'log', body: TUN.join('\n') },
    });

    const entropy = (str) => { const n = str.length, c = {}; for (const ch of str) c[ch] = (c[ch] || 0) + 1; return n ? Object.values(c).reduce((a, k) => a + (k / n) * Math.log2(n / k), 0) : 0; };
    st({
      text: 'Names that carry data look different from ordinary ones: the first label is long and random-looking; type a name to compute the label\'s length and [[entropy]] the way a simple detection rule does.',
      state: { name: '484f53543d434c45524b2d50433037.0.t1.sync-cdn.example' },
      controls: [{ k: 'name', type: 'text', label: 'DNS name', placeholder: 'www.example.org' }],
      calc: (s) => {
        const label = String(s.name || '').trim().split('.')[0] || '';
        const e = Math.round(entropy(label) * 100) / 100, len = label.length, flag = len >= 20 && e >= 3;
        return { label, len, bits: e, verdict: flag ? 'flag for review: long and random-looking' : 'looks ordinary' };
      },
      cap: 'First label: {len} characters, {bits} bits per character. **{verdict}**. Content-delivery and cloud names can also have long random-looking first labels, so a rule like this needs an allow list.',
      draw: (f, s) => V([
        Scale({ min: 0, max: 5, width: 360, bands: [{ from: 0, to: 3, label: 'ordinary' }, { from: 3, to: 5, label: 'random (≥ 3 bits)', cls: 'acc' }], marks: [{ v: Math.min(5, s.bits), label: `entropy ${s.bits}` }], ticks: [0, 1, 2, 3, 4, 5] }),
        Scale({ min: 0, max: 63, width: 360, bands: [{ from: 0, to: 20, label: 'short' }, { from: 20, to: 63, label: 'long (≥ 20 characters)', cls: 'acc' }], marks: [{ v: Math.min(63, s.len), label: `length ${s.len}` }], ticks: [0, 20, 40, 63] }),
      ], { gap: 12 }),
      art: {
        title: 'Python: the same rule (prints what the comment says)', lang: 'py',
        body: (s) => `import math
from collections import Counter

MIN_LEN, MIN_BITS = 20, 3.0   # example thresholds

def entropy(s):
    n = len(s)
    return sum(c / n * math.log2(n / c) for c in Counter(s).values())

name = ${JSON.stringify(String(s.name || '').trim())}
label = name.split(".")[0]
bits = round(entropy(label), 2)
print(len(label), bits, len(label) >= MIN_LEN and bits >= MIN_BITS)
# ${s.len} ${s.len === 0 ? '0' : s.bits === Math.round(s.bits) ? s.bits.toFixed(1) : s.bits} ${s.len >= 20 && s.bits >= 3 ? 'True' : 'False'}`,
        hl: [12, 13],
      },
      note: 'A DNS label can hold at most 63 characters and a whole name at most 255 bytes[^rfc1035], so tunneling sends data in many small queries; a burst of unique names under one domain is another signal.',
    });

    st({
      text: 'Malware that uses [[doh]] sends its lookups inside ordinary HTTPS to a public resolver, so they never reach the county resolver or its log[^rfc8484][^t1071004]; switch it on.',
      state: { doh: false },
      controls: [{ k: 'doh', type: 'toggle', label: 'Malware uses DNS over HTTPS' }],
      cap: (s) => (s.doh ? 'The lookup leaves as HTTPS on port 443 to a public resolver. The county resolver\'s log stays empty; only the firewall or proxy log shows a connection to that resolver\'s address.' : 'The lookup goes through the county resolver and is logged.'),
      draw: (f, s) => Net({
        nodes: {
          lap: { at: [0, 0.5], icon: 'laptop', label: 'Infected laptop', cls: 'acc' },
          res: { at: [1, 0], icon: 'server', label: 'County resolver', sub: 'UDP 53; logs every query', cls: s.doh ? 'off' : 'acc' },
          pub: { at: [1, 1], icon: 'cloud', label: 'Public DoH resolver', sub: 'HTTPS on TCP 443', cls: s.doh ? 'acc' : 'off' },
          ns: { at: [2, 0.5], icon: 'attacker', label: 'Attacker\'s name server', cls: 'acc' },
        },
        links: [
          { a: 'lap', b: 'res', cls: s.doh ? 'off' : 'acc', dash: s.doh },
          { a: 'lap', b: 'pub', cls: s.doh ? 'acc' : 'off', dash: !s.doh },
          { a: 'res', b: 'ns', cls: s.doh ? 'off' : 'acc', dash: s.doh },
          { a: 'pub', b: 'ns', cls: s.doh ? 'acc' : 'off', dash: !s.doh },
        ],
      }, { cw: 128, rh: 116 }),
      art: {
        title: 'What the logs show (example)', lang: 'log',
        body: (s) => (s.doh
          ? '# county resolver log: nothing from 10.20.4.118\n2026-12-11T22:14:03Z fw01 srcip=10.20.4.118 dstip=192.0.2.53 dstport=443 action="accept" policyid=7'
          : '2026-12-11T22:14:03Z resolver client=10.20.4.118 query=484f53543d434c45524b2d50433037.0.t1.sync-cdn.example type=TXT'),
      },
      note: 'Defenders respond by allowing outbound DNS and DoH only to the organization\'s own resolvers and blocking known public DoH endpoints.',
    });
    q({
      q: 'An advisory lists the malware domain sync-cdn.example. Where do you look first to find infected county machines?',
      choices: ['The web server\'s access log', 'The internal DNS resolver\'s query log, for any client that looked up a name under sync-cdn.example', 'The root server operators\' logs'],
      a: 1,
      why: 'Every machine that tried to reach the domain had to look it up, normally through the internal resolver, which records the client address.',
      hints: ['The web server sees visitors, not the county\'s outbound lookups.', '', 'Root servers see only occasional referrals, and their logs are not yours.'],
    });

    // ---------------------------------------------------------------- chapter 6 (detail)
    ch('TCP: the handshake in the logs', { detail: true });
    const TCPL = [['Laptop 10.20.4.118', null, 'laptop'], ['Server 198.51.100.10', null, 'server']];
    const TCPM = [
      { a: 0, b: 1, label: 'SYN seq=2814097361' },
      { a: 1, b: 0, label: 'SYN-ACK seq=1932004417 ack=2814097362', ret: true },
      { a: 0, b: 1, label: 'ACK ack=1932004418' },
      { a: 0, b: 1, label: 'PSH-ACK 517 bytes (TLS ClientHello)' },
    ];
    st({
      text: 'Before any data moves, [[tcp]] opens a connection with three packets, SYN, SYN-ACK and ACK, in which each side picks a random starting sequence number and the other side acknowledges it plus one[^rfc9293].',
      title: 'A TCP handshake to port 443 (example values)',
      frames: [
        { cap: 'SYN: the laptop picks sequence number 2814097361 and asks to connect to port 443.', hl: [0] },
        { cap: 'SYN-ACK: the server picks its own number, 1932004417, and acknowledges the laptop\'s plus one: 2814097362.', hl: [1] },
        { cap: 'ACK: the laptop acknowledges the server\'s number plus one. The connection is open; a SYN alone never is.', hl: [2] },
        { cap: 'Data flows. The first 517 bytes are the TLS ClientHello, numbered from 2814097362.', hl: [3] },
      ],
      draw: (f) => Seq(TCPL, TCPM, f, { gx: 210, rh: 36 }),
      art: {
        title: 'tcpdump -S (absolute sequence numbers), example', lang: 'log',
        body: '22:04:51.103412 IP 10.20.4.118.51544 > 198.51.100.10.443: Flags [S], seq 2814097361, win 64240, options [mss 1460,nop,wscale 8,nop,nop,sackOK], length 0\n22:04:51.121987 IP 198.51.100.10.443 > 10.20.4.118.51544: Flags [S.], seq 1932004417, ack 2814097362, win 65535, options [mss 1460,nop,nop,sackOK,nop,wscale 7], length 0\n22:04:51.122101 IP 10.20.4.118.51544 > 198.51.100.10.443: Flags [.], ack 1932004418, win 1026, length 0\n22:04:51.122480 IP 10.20.4.118.51544 > 198.51.100.10.443: Flags [P.], seq 2814097362:2814097879, ack 1932004418, win 1026, length 517',
      },
      note: 'In tcpdump, S is SYN, a dot is ACK, P is PSH (deliver now), R is RST and F is FIN. The -S flag prints absolute sequence numbers; without it, tcpdump counts from the first one.',
    });

    const HDR = [
      { b: 'c9 58', label: 'source port', sub: '51544', why: 'The client\'s temporary port.' },
      { b: '01 bb', label: 'dest. port', sub: '443', why: 'HTTPS.' },
      { b: 'a7 bb b7 d1', label: 'sequence number', sub: '2814097361', why: 'The random starting number chosen by the client.' },
      { b: '00 00 00 00', label: 'acknowledgment', sub: '0', why: 'Unused in a SYN: there is nothing to acknowledge yet.' },
      { b: '80', label: 'offset', sub: '8 × 4 = 32 B', why: 'Header length in 4-byte words: 8 words, so 12 bytes of options follow these 20.' },
      { b: '02', label: 'flags', sub: 'SYN', why: 'One bit per flag: CWR ECE URG ACK PSH RST SYN FIN. 00000010 is SYN alone; a SYN-ACK is 00010010 (0x12).' },
      { b: 'fa f0', label: 'window', sub: '64240', why: 'How many bytes the sender can receive before the other side must wait.' },
      { b: '3c 1e', label: 'checksum', sub: 'example', why: 'Detects corruption; computed over the header, data and addresses.' },
      { b: '00 00', label: 'urgent', sub: '0', why: 'Almost never used.' },
    ];
    st({
      text: 'The SYN in the capture is 20 bytes of TCP header plus options; click a field to see what it holds, and note that the flags are one byte in which each bit is one flag[^rfc9293].',
      title: 'The SYN\'s TCP header, byte by byte (checksum is an example)',
      state: { fld: 5 },
      cap: (s) => `**${HDR[s.fld].label}** = ${HDR[s.fld].sub}. ${HDR[s.fld].why}`,
      draw: (f, s) => Bytes(HDR.map((h, i) => ({ ...h, set: ['fld', i] })), { on: s.fld, perRow: 8, bw: 44 }),
      art: {
        title: 'Python: parse the 20 bytes (prints what the comment says)', lang: 'py',
        body: 'import struct\n\nsyn = bytes.fromhex("c95801bba7bbb7d10000000080 02faf03c1e0000".replace(" ", ""))\nsrc, dst, seq, ack, off, flags, win, csum, urg = struct.unpack("!HHIIBBHHH", syn)\nprint(src, dst, seq, ack, off >> 4, f"{flags:08b}", win)\n# 51544 443 2814097361 0 8 00000010 64240',
        hl: [4, 5],
      },
    });

    const PSTATE = {
      open: { m: [{ a: 0, b: 1, label: 'SYN' }, { a: 1, b: 0, label: 'SYN-ACK', ret: true }, { a: 0, b: 1, label: 'RST (scanner hangs up)' }], out: '443/tcp   open      https', cap: 'A program is listening: the target answers SYN-ACK. The scanner sends RST instead of completing the handshake.' },
      closed: { m: [{ a: 0, b: 1, label: 'SYN' }, { a: 1, b: 0, label: 'RST-ACK', ret: true }], out: '3389/tcp  closed    ms-wbt-server', cap: 'The machine is reachable but nothing listens on the port, so its operating system answers RST.' },
      filtered: { m: [{ a: 0, b: 1, label: 'SYN' }, { a: 0, b: 1, label: 'SYN (retry)' }, { a: 0, b: 0, self: 'no answer: timeout' }], out: '22/tcp    filtered  ssh', cap: 'A firewall dropped the probe. Silence tells the scanner little and forces it to retry, which slows the scan dramatically[^nmap].' },
    };
    st({
      text: 'A port scanner sends a SYN to each port and reads the reply: SYN-ACK means open, RST means closed, and silence means a firewall dropped the probe[^nmaptech]; pick a port.',
      title: 'What nmap concludes from each reply',
      state: { ps: 'open' },
      controls: [{ k: 'ps', type: 'choice', label: 'Target port', options: [['open', '443 (web server)'], ['closed', '3389 (nothing listening)'], ['filtered', '22 (firewall drops)']] }],
      cap: (s) => PSTATE[s.ps].cap,
      draw: (f, s) => Seq([['Scanner', null, 'attacker'], ['Target', null, 'server']], PSTATE[s.ps].m, 0, { all: true, gx: 260, rh: 34 }),
      art: {
        title: 'nmap -sS output (example)', lang: 'text',
        body: 'PORT      STATE     SERVICE\n443/tcp   open      https\n3389/tcp  closed    ms-wbt-server\n22/tcp    filtered  ssh',
        hl: (s) => [{ open: 1, closed: 2, filtered: 3 }[s.ps]],
      },
    });
    q({
      q: 'A firewall log shows thousands of SYNs from one address to one county server, each to a different port, and no completed connections. What is happening?',
      choices: ['A port scan', 'A successful login', 'Normal web browsing'],
      a: 0,
      why: 'Many ports, one source, SYNs without completed handshakes: the pattern of a SYN scan mapping which ports answer.',
      hints: ['', 'A login needs a completed connection and data.', 'Browsing uses a few ports (443, 80), not thousands.'],
    });

    // ---------------------------------------------------------------- chapter 7 (detail)
    ch('HTTPS: what encryption hides, and what it shows', { detail: true });
    const TLSM = [
      { a: 0, b: 0, self: 'TCP handshake (3 packets)' },
      { a: 0, b: 1, label: 'ClientHello: SNI, key share' },
      { a: 1, b: 0, label: 'ServerHello: key share', ret: true },
      { a: 1, b: 0, label: '[encrypted] certificate, signature, Finished', ret: true },
      { a: 0, b: 1, label: '[encrypted] Finished' },
      { a: 0, b: 1, label: '[encrypted] GET /login HTTP/1.1' },
    ];
    st({
      text: 'HTTPS is HTTP inside a [[tls]] connection; in TLS 1.3 everything after the first two messages is encrypted, including the server\'s certificate and the whole HTTP request[^rfc8446].',
      title: 'TLS 1.3 to portal.alder-county.example (example)',
      frames: [
        { cap: 'The TCP handshake opens the connection to port 443.' },
        { cap: 'ClientHello, unencrypted: supported versions and ciphers, a key share, and the server name ([[sni]]) portal.alder-county.example.' },
        { cap: 'ServerHello, unencrypted: the server\'s key share. Both sides can now compute the same keys.' },
        { cap: 'Encrypted from here: the certificate, the signature proving the server holds its key, and Finished.' },
        { cap: 'The client\'s Finished confirms that both sides saw the same handshake.' },
        { cap: 'The request, the URL path, cookies and the password typed on the page all travel encrypted.' },
      ],
      draw: (f) => Seq([['Laptop', null, 'laptop'], ['Web server', null, 'server']], TLSM, f, { gx: 280, rh: 34 }),
      art: {
        title: 'What a network sensor writes: Zeek ssl.log, JSON (example)', lang: 'json',
        body: '{"ts":"2026-12-11T22:04:51.122Z","id.orig_h":"10.20.4.118","id.orig_p":51544,\n "id.resp_h":"198.51.100.10","id.resp_p":443,"version":"TLSv13",\n "cipher":"TLS_AES_128_GCM_SHA256","server_name":"portal.alder-county.example",\n "established":true}',
      },
    });

    const SEE = ['Client and server addresses, ports', 'Server name (SNI)', 'Certificate', 'URL path and query', 'Cookies and headers', 'Page and form contents', 'Bytes and timing'];
    const SEEBY = {
      sensor: [1, 1, 0, 0, 0, 0, 1],
      proxy: [1, 1, 1, 1, 1, 1, 1],
      server: [1, 1, 1, 1, 1, 1, 1],
    };
    st({
      text: 'What a defender sees of HTTPS depends on where they look: a network sensor sees addresses, the server name and timing, while only a proxy that decrypts or the server itself sees the URL and content; pick a vantage point.',
      state: { who: 'sensor', ech: false },
      controls: [
        { k: 'who', type: 'choice', label: 'Looking from', options: [['sensor', 'Network sensor'], ['proxy', 'Decrypting proxy'], ['server', 'The web server']] },
        { k: 'ech', type: 'toggle', label: 'Client uses Encrypted Client Hello' },
      ],
      calc: (s) => { const v = SEEBY[s.who].slice(); if (s.ech && s.who === 'sensor') v[1] = 0; return { n: v.reduce((a, b) => a + b, 0), vis: v }; },
      cap: (s) => `Visible: **{n} of 7**.${s.who === 'sensor' ? ' A sensor on the wire cannot read TLS 1.3 certificates or anything inside the request.' : s.who === 'proxy' ? ' The proxy decrypts because staff devices trust its own certificate authority.' : ' The server sees the request but, behind NAT or a proxy, not the client\'s real address.'}${s.ech ? ' With [[ech]], the sensor sees only a generic outer server name[^rfc9849].' : ''}`,
      draw: (f, s) => Table([['What', 'Visible?'], ...SEE.map((w, i) => [w, { s: s.vis[i] ? 'yes' : 'no', cls: s.vis[i] ? 'blu' : 'acc', b: true }])], { colW: [260, 90] }),
      art: {
        title: 'The request, as this vantage point sees it (example)', lang: 'text',
        body: (s) => (s.who === 'sensor' ? 'TLS application data, 412 bytes, encrypted' : 'GET /login?next=%2Fcases HTTP/1.1\nHost: portal.alder-county.example\nUser-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)\nCookie: session=8f2c51e0a97b44d1'),
      },
      note: 'A web server behind NAT or a proxy logs the address of the device in front of it, not the client\'s. Many proxies pass the original address in an X-Forwarded-For header.',
    });
    q({
      q: 'An alert from a network sensor shows a county laptop connecting over TLS 1.3 to a suspicious server. Which of these can the sensor\'s log tell you?',
      choices: ['The URL path and the file downloaded', 'The server name the laptop asked for, the addresses and how many bytes moved', 'The username typed on the page'],
      a: 1,
      why: 'In TLS 1.3 only the ClientHello and ServerHello travel in clear; the sensor sees the SNI (unless ECH is used), addresses, ports, sizes and timing.',
      hints: ['The URL travels inside the encrypted request.', '', 'Anything typed on the page is inside the encryption.'],
    });

    // ---------------------------------------------------------------- chapter 8 (detail)
    ch('NAT: finding the real machine', { detail: true });
    st({
      text: '[[nat]] lets many machines with private addresses share one public address: the firewall rewrites each outgoing packet\'s source address and port and keeps a table to send the replies back[^rfc3022].',
      title: 'One connection through NAT (example)',
      frames: [
        { cap: 'The laptop sends from 10.20.4.118 port 51560. The private address cannot travel on the internet.', hl: [] },
        { cap: 'The firewall rewrites the source to its public address 198.51.100.20, port 40001, and records the pair in its table.', hl: [1] },
        { cap: 'The server sees and logs only 198.51.100.20 port 40001. So does any victim or partner who reports the traffic.', hl: [1] },
        { cap: 'The reply comes back to 198.51.100.20:40001; the table sends it to 10.20.4.118:51560.', hl: [1] },
      ],
      draw: (f) => Net({
        nodes: {
          lap: { at: [0, 0], icon: 'laptop', label: 'Laptop', sub: '10.20.4.118', cls: f === 0 || f === 3 ? 'acc' : '' },
          fw: { at: [0, 1], icon: 'firewall', label: 'Firewall (NAT)', sub: 'public 198.51.100.20', cls: f === 1 || f === 3 ? 'acc' : '' },
          srv: { at: [0, 2], icon: 'server', label: 'Server', sub: '203.0.113.50:443', cls: f === 2 ? 'acc' : '' },
        },
        links: [
          { a: 'lap', b: 'fw', label: f === 3 ? 'to 10.20.4.118:51560' : 'from 10.20.4.118:51560', cls: f === 0 || f === 3 ? 'acc' : '', pkt: f === 0 ? 0.6 : f === 3 ? 0.3 : null, both: f === 3 },
          { a: 'fw', b: 'srv', label: f === 3 ? 'to 198.51.100.20:40001' : 'from 198.51.100.20:40001', cls: f >= 1 ? 'acc' : '', pkt: f === 1 ? 0.3 : f === 2 ? 0.8 : f === 3 ? 0.2 : null, both: f === 3 },
        ],
      }, { cw: 330, rh: 124 }),
      art: { title: 'NAT table on the firewall (example)', lang: 'text', body: 'inside                 outside                remote\n10.20.4.118:51560  <-> 198.51.100.20:40001 <-> 203.0.113.50:443\n10.20.4.51:62011   <-> 198.51.100.20:40002 <-> 192.0.2.80:443\n10.20.6.12:50440   <-> 198.51.100.20:40003 <-> 203.0.113.50:443' },
    });

    const NATLOG = [
      ['22:04:51', '10.20.4.118', '51560', '40001', '203.0.113.50'],
      ['22:04:53', '10.20.4.51', '62011', '40002', '192.0.2.80'],
      ['22:04:58', '10.20.6.12', '50440', '40003', '203.0.113.50'],
      ['22:05:30', '10.20.7.9', '49822', '40007', '203.0.113.50'],
    ];
    const REPORTS = {
      full: { txt: '198.51.100.20 port 40001 at 22:04:51 UTC', m: (r) => r[3] === '40001' && r[0] === '22:04:51' },
      port: { txt: '198.51.100.20 port 40007 at 22:05:30 UTC', m: (r) => r[3] === '40007' && r[0] === '22:05:30' },
      vague: { txt: '198.51.100.20 contacted 203.0.113.50 "around 22:05"', m: (r) => r[4] === '203.0.113.50' },
    };
    st({
      text: 'When a partner reports traffic from the county\'s public address, only the firewall\'s NAT log, matched on source port and exact time, shows which machine sent it; pick a report.',
      title: 'Matching a report to the NAT log (example)',
      state: { rep: 'full' },
      controls: [{ k: 'rep', type: 'choice', label: 'The report says', options: [['full', 'Port 40001, 22:04:51'], ['port', 'Port 40007, 22:05:30'], ['vague', 'No port, "around 22:05"']] }],
      calc: (s) => { const hits = NATLOG.filter(REPORTS[s.rep].m); return { hits: hits.length, who: hits.length === 1 ? hits[0][1] : hits.length + ' candidates' }; },
      cap: (s) => `Report: ${REPORTS[s.rep].txt}. Match: **{who}**.${s.hits > 1 ? ' Ask the reporter for the source port and the exact time with its time zone.' : ''}`,
      draw: (f, s) => { const hi = {}; NATLOG.forEach((r, i) => { if (REPORTS[s.rep].m(r)) hi[i + 1] = 'acc'; }); return Table([['Time (UTC)', 'Inside address', 'Port', 'Outside port', 'Remote'], ...NATLOG.map((r) => r.map((c) => ({ s: c, mono: true })))], { hi, colW: [74, 100, 52, 66, 108], size: 12 }); },
      art: {
        title: 'Firewall traffic log with NAT fields, FortiGate style, trimmed (example)', lang: 'log',
        body: NATLOG.map((r) => `date=2026-12-11 time=${r[0]} srcip=${r[1]} srcport=${r[2]} dstip=${r[4]} dstport=443 trandisp="snat" transip=198.51.100.20 transport=${r[3]} action="accept"`).join('\n'),
        hl: (s) => NATLOG.map((r, i) => (REPORTS[s.rep].m(r) ? i : -1)).filter((i) => i >= 0),
      },
      note: 'Clocks matter: a report in Pacific time and a log in UTC are eight hours apart in December. Record time zones in every request for information.',
    });
    q({
      q: 'A partner says only: "198.51.100.20 attacked us on December 11." How do you answer them, and why?',
      a: 'Thank them and ask for the destination address and port, the source port and the exact time with its time zone. 198.51.100.20 is the county\'s shared NAT address, used by thousands of machines that day; only the source port and time pick out one translation in the firewall\'s NAT log.',
      why: 'Also confirm the firewall keeps NAT logs long enough: without them the public address cannot be traced inside.',
    });
  },
});
