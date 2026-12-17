// Tabletop: an intrusion at the made-up Alder Valley Water District, played as six injects over 72 simulated hours,
// then a facilitator's chapter on running the same exercise with a real team.
// Every person, place, time, address and number in the scenario is made up. The expert calls follow the cited guidance.

// ---- the five meters: a made-up 0-100 scale; every meter starts at 50
const MET = ['Water safety', 'Service', 'Evidence kept', 'Partners told', 'Public trust'];
const MSHORT = ['safety', 'service', 'evidence', 'partners', 'trust'];  // short names for logs and code
const ABCD = 'ABCD';

// ---- the six injects. Each option: [short name for the log, the action, meter changes, what happens next]
const INJ = [
  {
    h: 0, when: 'Tue 06:10', name: 'The setpoint at the skid', best: 1,
    sit: `**North Plant, chlorine room.** On the 06:00 round, an operator reads the small touch panel at the chlorine skid, which is wired to the plant's [[plc|PLC]]. The dose [[setpoint]] for sodium hypochlorite is 0.3 mg/L; the plant's normal dose is 1.8 mg/L. The panel's event list shows the change at 03:12.`,
    o: [
      ['Reset it from the HMI', `Type 1.8 back into the control-room [[hmi|HMI]] and keep watching the screen.`, [5, 0, -5, 0, 0],
        `The HMI accepts 1.8 and looks normal. Nobody measures the water or writes down what the skid panel showed, and the cause is still unknown: if the intruder still has a way in, the setpoint can change again.`],
      ['Manual dosing, samples, notes, response plan', `Switch the hypochlorite pump to local manual at the skid and set the dose by hand; take [[grab|grab samples]] at the [[clearwell]] and in town; photograph the panel and write down the times; call the on-call supervisor to open the [[erp|emergency response plan]].`, [25, 5, 15, 5, 5],
        `Chlorine dosing no longer depends on the PLC program, the HMI or the network. The first samples will show how much under-chlorinated water left the plant, and the photos and times start the incident record.`],
      ['Shut North Plant down', `Shut North Plant down and serve the north zone from storage and South Plant.`, [10, -20, 0, 0, -5],
        `No more under-chlorinated water leaves North Plant, but the north zone's storage tanks drain through the day (about 14 hours of demand in this scenario), and pressure in the hills falls by evening.`],
      ['Integrator logs in remotely', `Ask the [[scada|SCADA]] integrator to log in remotely and check the PLC program.`, [0, 0, -10, 0, 0],
        `The integrator connects over the plant's usual remote-access path. If that path is how the intruder got in, the integrator's actions now mix with the intruder's in the logs, and nobody has measured the water yet.`],
    ],
    why: `Manual control at the skid restores safe dosing without trusting the HMI or the network. EPA's incident checklist for water utilities says to execute the emergency response plan, including a switch "to manual operation if necessary", and to document the steps taken "including dates and times"[^epaiac]. EPA asks utilities to write "procedures to operate the WWS in manual mode" into their incident response plans before an incident[^epa2s], and federal agencies call the ability to revert to manual controls "vital in the immediate aftermath of a cyber incident"[^aa25343].`,
    art: { title: 'Skid panel event list, doses in mg/L (made up)', lang: 'log', body: 'Tue 03:12:41  CL2_DOSE_SP   1.80 -> 0.30\n              source: HMI-N1, 10.20.1.15\nTue 03:12:41  CL2_PUMP_SPD  62% -> 11%\nTue 05:58:10  PANEL_LOGIN   operator (local)\nTue 06:10:00  CL2_DOSE_SP   0.30 (now)', hl: [0, 1] },
  },
  {
    h: 1, when: 'Tue 07:15', name: 'The screen says normal', best: 1,
    sit: `**Control room.** The [[hmi|HMI]] shows the dose setpoint at 1.8 mg/L, chlorine leaving the plant at 1.2 mg/L and no alarms. The operator's handheld meter reads 0.20 mg/L in a [[grab|grab sample]] from the [[clearwell]]; a second meter reads 0.25. The plant's low-chlorine alarm is set at 0.5 mg/L.`,
    o: [
      ['Trust the HMI', `Trust the HMI: both handheld meters are probably out of calibration.`, [-25, 0, 0, 0, -10],
        `North Plant keeps sending water with almost no chlorine into the north zone while the screen shows 1.2 mg/L. Customers there drink it all morning.`],
      ['Distrust the screen, compare the logic, call the regulator', `Treat every HMI value as unconfirmed: keep dosing by hand and sample every 30 minutes with two meters; copy the [[plc|PLC]] program and compare it with the offline known-good copy; call the [[ddw|State Water Board]] district office and county health.`, [20, 0, 10, 15, 5],
        `By 08:00 the clearwell is back at 1.1 mg/L. The program comparison finds two changes: the low-chlorine alarm is switched off, and the HMI's chlorine and setpoint values come from fixed numbers instead of the analyzer. The State Water Board asks for north-zone samples and an update by noon.`],
      ['Load the last backup now', `Load the last PLC backup onto the controller now to restore the alarms.`, [5, -5, -20, 0, 0],
        `The alarms come back, but the intruder's changes are overwritten before anyone copied them, and nobody checked whether the backup was clean. It also lacks two legitimate changes made since it was saved (in this scenario), so the afternoon goes to fixing it.`],
      ['Wait to tell the regulator', `Wait to call the State Water Board until you understand the incident; it will ask questions you cannot answer yet.`, [-5, 0, 0, -15, -5],
        `The regulator hears of the treatment failure hours later. The 24-hour deadline for consulting it (chapter 4) is already running.`],
    ],
    why: `In 2026, federal agencies found that intruders had modified PLC program logic, manipulated data on HMI and SCADA displays and disabled shutdown and alarm logic, "allowing systems to enter unsafe conditions without notifying operators of the anomalies"[^aa26097]. A handheld meter does not go through the PLC, so it is the independent check. The same advisory says to compare the running program with known-good logic and to verify that a backup "does not contain malicious logic" before loading it[^aa26097]. The federal water incident guide notes that a state may require utilities to report incidents that affect or may affect safe drinking water to its drinking water regulator[^wwsirg]; in California the State Water Board's Division of Drinking Water regulates public water systems[^ddw].`,
    art: { title: 'HMI history and grab samples, mg/L (made up)', lang: 'log', body: '07:00  HMI      clearwell CL2  1.21  no alarm\n07:05  HMI      clearwell CL2  1.19  no alarm\n07:10  HMI      clearwell CL2  1.22  no alarm\n07:12  meter A  clearwell      0.20\n07:14  meter B  clearwell      0.25', hl: [3, 4] },
  },
  {
    h: 6, when: 'Tue 12:10', name: 'The hacktivist post', best: 1,
    sit: `**Social media, 12:04.** A [[hacktivist]] persona calling itself "GreyHeron Front" (made up) posts three screenshots of the North Plant [[hmi|HMI]] with the text "Alder Valley water is ours. We poisoned 38,000 homes." The screenshots show the HMI clock at 03:10, 03:12 and 03:14. Local accounts are reposting them.`,
    o: [
      ['Deny it at once', `Post a denial now: "There has been no cyberattack, and the water was always safe."`, [0, 0, 0, -5, -20],
        `By evening the district has to tell north-zone customers about low chlorine, which contradicts the denial. Reporters now doubt every later statement.`],
      ['Save, compare, report, hold', `Save the posts (links, images, times), match the screenshots against the plant's own records, send them to the FBI and the regional [[fusion|fusion center]], and have the county [[pio|public information officer]] issue a short holding statement.`, [0, 0, 15, 10, 10],
        `The screenshot clocks match the 03:12 setpoint change and the 03:13 alarm change, so the access is real. The samples show too little chlorine, not poison, so the "poisoned" claim is false. The holding statement says what is known and when the next update comes.`],
      ['Get the posts taken down', `Ask the platforms to take the posts down, and say nothing.`, [0, 0, -10, 0, -10],
        `Two posts disappear before anyone saved them, along with the clearest record of what the intruder saw. Copies keep circulating, and the district's silence reads as confirmation.`],
      ['Message the persona', `Reply to the persona to find out what else it did.`, [0, 0, -5, -5, -5],
        `The persona posts your reply with new taunts and gains followers. Nothing it says can be checked, and the exchange becomes one more thing investigators must review.`],
    ],
    why: `Federal agencies warn that hacktivist groups who reach HMIs post images and screen recordings, "boasting the compromises and exaggerating impacts to garner attention from their peers and the media"[^aa25343]. Their screenshots are still evidence: the screens and clocks show what the intruder saw and when. In June 2026 Handala, a group widely believed to front for Iran's government, said it could have disrupted California Water Service's supply; Mandiant found the activity "limited to unauthorized access to a small number of specific user accounts within two third-party service provider platforms"[^calwater].`,
    art: { title: 'The post (made up)', lang: 'text', body: 'GreyHeron Front · Tue 12:04\nAlder Valley water is ours. We poisoned\n38,000 homes. #AlderValley\n[image 1] HMI overview, clock 03:10\n[image 2] chlorine setpoint page, clock 03:12\n[image 3] alarm settings page, clock 03:14\nReposts in the first hour: 900', hl: [4, 5] },
  },
  {
    h: 10, when: 'Tue 16:10', name: 'The open remote-access port', best: 1,
    sit: `**County IT, 16:10.** County IT, which runs the district's network under a shared-services agreement (made up), checks North Plant's cellular router. A [[portfwd|port forward]] sends port 5900 from the internet to the [[hmi|HMI]] workstation, which runs [[vnc|VNC]] with the integrator's default password. The router log shows VNC sessions from 203.0.113.45 between 03:09 and 03:16.`,
    o: [
      ['Power off the HMI', `Power off the HMI workstation now.`, [-5, -5, -20, 0, 0],
        `The outside session is cut, but the workstation's memory, with the VNC session details and anything the intruder ran, is gone. Operators also lose the screen they use to watch the pump stations.`],
      ['Close the port, preserve, report', `Remove the port forward; keep the workstation running but cut off from outside; save the router and VNC logs, the memory and a [[forimg|forensic image]]; change every remote-access password; report the address and the method to [[cisa]] and the [[fbi]]; ask vendors what other remote paths exist.`, [10, 0, 20, 10, 0],
        `The outside path closes within minutes and the evidence is intact. The integrator mentions a second cellular modem, at a pump station, with the same setup (in this scenario); county IT closes it that evening.`],
      ['Watch the intruder', `Leave the port open for a day to watch what the intruder does next.`, [-20, 0, 5, -5, -5],
        `At 23:50 the intruder connects again and switches the alarm off once more. On a network that doses chemicals into drinking water, every hour of watching is an hour in which the intruder can change the dose.`],
      ['Reinstall the HMI tonight', `Wipe and reinstall the HMI workstation tonight, so operators have clean screens in the morning.`, [0, 10, -25, 0, 0],
        `Operators have a clean HMI by 06:00, but the disk that showed how the intruder got in and what else it touched is gone. The port forward is still open, because reinstalling the workstation does not change the router.`],
    ],
    why: `A December 2025 federal advisory describes the same path: scan the internet for VNC on port 5900, log in with default, weak or no passwords, then use the HMI's own screens to change settings and disable alarms[^aa25343]. EPA's checklist says to disconnect compromised computers from the network if possible but not to "turn off or reboot systems", because that preserves evidence; to take a forensic image if possible; and to notify vendors that may have remote connections[^epaiac]. California state agencies must get approval from [[calcsic]], or the California Highway Patrol's Computer Crimes Investigation Unit if it asks, before reimaging a system[^simm]; a water district is not bound by that rule, but the evidence it protects matters to the FBI just as much.`,
    art: { title: 'North Plant cellular router log (made up)', lang: 'log', body: 'Mon 22:41  198.51.100.23 -> 10.20.1.15:5900\n           open; closed 22:43; 0.4 MB\nTue 03:09  203.0.113.45 -> 10.20.1.15:5900\n           open; closed 03:16; 8.1 MB\nrule "integrator-vnc" (since 2023):\n           wan:5900 -> 10.20.1.15:5900', hl: [2, 3, 4, 5] },
  },
  {
    h: 14, when: 'Tue 20:10', name: 'Reporters call', best: 1,
    sit: `**District office, 20:10.** Two TV stations and the local paper want an interview before the 23:00 news, and the call center has logged 140 calls since noon. Evening samples show 0.1 to 0.3 mg/L of chlorine at 4 of 10 north-zone taps. The [[ddw|State Water Board]] asks whether a public notice has gone out.`,
    o: [
      ['"No comment"', `Say "no comment" until the investigation is finished.`, [-5, 0, 0, 0, -20],
        `The 23:00 news runs the hacktivist screenshots with "the district declined to comment". North-zone customers learn nothing about what to do.`],
      ['Required notice plus one joint statement', `With the State Water Board and county health, issue the public notice they require and one joint statement: what happened, which neighborhoods, what customers should do and when the next update comes. Brief the county supervisor first, and leave intruder details to law enforcement.`, [10, 0, 0, 10, 20],
        `The notice goes out at 21:30 by text alert, door hangers and the website, inside the 24-hour deadline. Reporters get the same facts as customers, and the supervisor is not surprised.`],
      ['"Never at risk"', `Tell reporters the district stopped the attack and the water was never at risk.`, [-5, 0, 0, -5, -20],
        `The public notice the district still has to issue tells north-zone customers about low chlorine, which contradicts the district's own statement.`],
      ['Blame Iran', `Tell reporters the attack came from Iran, since Iranian groups attacked US water systems this year.`, [0, 0, 0, -10, -10],
        `The story leads with a foreign attack that nobody has established. Investigators now field questions about an attribution they never made.`],
    ],
    why: `Federal rules require a [[tier1|Tier 1 public notice]] for a waterborne emergency, which includes "a failure or significant interruption in key water treatment processes"; the system must give it "as soon as practical but no later than 24 hours" after it learns of the situation, and must start consulting the state regulator within the same 24 hours[^tier1]. EPA's checklist puts public notification, "if required", inside the emergency response plan[^epaiac]. Attribution belongs to investigators: the federal water guide notes that threat information a utility reports "may help FBI attribute malicious cyber activity"[^wwsirg].`,
    art: { title: 'Front desk call log, Tuesday (made up)', lang: 'log', body: '12:30-20:00  customer calls: 140\n16:45  Channel 8 newsroom\n       "Is the water safe to drink?"\n18:10  Alder Daily Press\n       "Did hackers poison the water?"\n19:20  Channel 3 newsroom\n       "Can we interview the general manager?"\n19:55  County supervisor\n       "Brief me before 22:00."\n20:05  State Water Board\n       "Has a public notice gone out?"', hl: [9, 10] },
  },
  {
    h: 50, when: 'Thu 08:10', name: 'A second district', best: 1,
    sit: `**Thursday, 08:10.** The general manager of Pine Hollow Community Services District (made up), 60 km away, calls. Their operator found [[vnc|VNC]] sessions from 203.0.113.45 overnight and a chlorine [[setpoint]] lowered the same way. They ask what you know and whom you have told.`,
    o: [
      ['Help privately, tell nobody else', `Help Pine Hollow privately, but tell nobody else, to protect both districts' reputations.`, [-5, 0, 0, -15, -5],
        `Two districts know; nobody else does. A third utility with the same open port stays exposed, and federal agencies cannot see that the two intrusions are one campaign.`],
      ['Share indicators widely, ask for help', `Send your [[ioc|indicators]] to [[cisa]], the [[fbi]], the [[fusion|fusion center]] and WaterISAC with the right [[tlp|TLP]] label; tell Pine Hollow what to check first; ask CISA for technical help; ask your state's [[warn|WARN]] network for relief operators.`, [5, 5, 0, 20, 5],
        `Within a day an alert tells water utilities to look for VNC open to the internet and for sessions from the two addresses (in this scenario). Two more districts find and close open ports.`],
      ['Name Pine Hollow to reporters', `Tell reporters that Pine Hollow was hit too, to show the district was not careless.`, [0, 0, 0, -15, -10],
        `Pine Hollow learns from the news that it has been named, and its board stops sharing details with you.`],
      ['Wait for a federal call', `Wait for CISA or the FBI to call you; they will see the pattern on their own.`, [-5, 0, 0, -10, 0],
        `Nobody calls. The two districts hold the only evidence, and without their reports federal agencies may not see the pattern until more utilities are hit.`],
    ],
    why: `The federal water incident guide says reporting to state and federal agencies matters most when an incident is not isolated: if an adversary targets several utilities, governments "may not realize the full scope of an incident until it has progressed to the point of disrupting services"[^wwsirg]. CISA can then work with the vendor of an exploited device to warn its other customers, and a WARN lets utilities lend each other staff and equipment[^wwsirg]. In July 2026 one campaign against internet-exposed controllers affected more than 100 US water utilities in six days, according to Dragos[^turntag].`,
    art: { title: 'Pine Hollow logs, Wednesday night (made up)', lang: 'log', body: 'Wed 23:52  203.0.113.45 -> 10.40.0.20:5900\n           open; closed 23:58; 6.7 MB\nThu 00:01  PLC CL2_SP 2.00 -> 0.20 mg/L\n           source: HMI, 10.40.0.20', hl: [0, 2] },
  },
];
const PICK = INJ.map(() => -1);   // the reader's calls, shared by the six inject steps and the decision log
const EXPERT = INJ.map((I) => I.best);
const clamp = (v) => Math.max(0, Math.min(100, v));
// meters after the calls for injects 0..k (k = -1 gives the starting values)
const runOf = (picks, k) => {
  const m = [50, 50, 50, 50, 50];
  for (let i = 0; i <= k; i++) if (picks[i] >= 0) INJ[i].o[picks[i]][2].forEach((d, n) => { m[n] = clamp(m[n] + d); });
  return m;
};
const signed = (d) => (d > 0 ? '+' + d : d < 0 ? '−' + Math.abs(d) : '0');

// HTML meters: label, bar, value and change
const meterRows = (now, before) => MET.map((n, i) => {
  const v = now[i], d = before ? v - before[i] : 0, col = v >= 50 ? 'var(--blu)' : 'var(--acc)';
  return `<div style="display:flex;align-items:center;gap:8px;margin:3px 0;font-size:13.5px"><span style="width:100px;flex:none">${n}</span><span style="flex:1;min-width:50px;height:10px;background:var(--line);border-radius:5px;overflow:hidden"><span style="display:block;height:100%;width:${v}%;background:${col}"></span></span><span class="mono" style="width:64px;flex:none;text-align:right;font-size:13px">${v}${d ? ` <span style="color:${d > 0 ? 'var(--blu)' : 'var(--acc)'}">${signed(d)}</span>` : ''}</span></div>`;
}).join('');

const injView = (k, s) => {
  const I = INJ[k], p = s.p, B = I.best;
  const opts = I.o.map((o, j) => {
    const on = p === j, mark = p >= 0 && j === B;
    const bc = on ? (j === B ? 'var(--blu)' : 'var(--acc)') : mark ? 'var(--blu)' : 'var(--line2)';
    return `<button type="button" data-set="p" data-v="${j}" style="display:block;width:100%;text-align:left;margin:0 0 6px;padding:8px 10px;border:${on ? 2 : 1}px solid ${bc};border-radius:8px;background:var(--card);color:var(--ink);font:inherit;font-size:14px;line-height:1.4;cursor:pointer"><b>${ABCD[j]}.</b> ${o[1]}${mark ? ' <b style="color:var(--blu)">Expert\'s call.</b>' : ''}</button>`;
  }).join('');
  const h = `<div class="mono" style="font-size:12.5px;color:var(--ink3)">INJECT ${k + 1} OF 6 · H+${I.h} · ${I.when}</div><div style="font-size:15px;line-height:1.45;margin:4px 0 10px">${I.sit}</div>${opts}`;
  if (p < 0) return h;
  return h + `<div style="margin:8px 0 10px;padding:8px 10px;background:var(--card2);border-radius:8px;font-size:14.5px;line-height:1.45"><b>What happens.</b> ${I.o[p][3]}</div><div style="font-size:13px;color:var(--ink3);margin:0 0 2px">Running state after inject ${k + 1} (0 to 100, made-up scale; all start at 50)</div>${meterRows(runOf(PICK, k), runOf(PICK, k - 1))}`;
};

// ---- the plant diagram (chapter 1)
const PLANT = [
  ['net', 'Internet', 'internet', 'anyone'],
  ['rtr', 'Cellular router', '10.20.1.1', 'internet'],
  ['hmi', 'HMI workstation', '10.20.1.15', 'router, plant LAN'],
  ['pan', 'Skid panel', '10.20.1.31', 'PLC only'],
  ['plc', 'PLC', '10.20.1.30', 'HMI, skid panel'],
  ['pmp', 'Dosing pump', '(wired)', 'PLC; local manual'],
  ['cw', 'Clearwell', '(no network)', '-'],
  ['mtr', 'Handheld meter', '(no network)', '-'],
  ['cus', 'Customers', '(no network)', '-'],
];
const PLANTCAP = {
  net: `**Internet.** Anyone can scan for VNC on port 5900; a 2025 federal advisory describes hacktivists doing exactly that[^aa25343]. 203.0.113.45 is a documentation address standing in for the intruder.`,
  rtr: `**Cellular router.** A [[portfwd|port forward]] sends internet traffic on port 5900 to the HMI workstation. An integrator set it up for remote support in 2023 (made up), and nobody removed it.`,
  hmi: `**HMI workstation.** Operators watch and change the process here. It runs [[vnc|VNC]], so whoever has the VNC password sees and clicks the same screens as the operator, and it also holds the software that edits the PLC program (made up).`,
  pan: `**Skid panel.** A small touch screen wired to the PLC at the chlorine skid. It reads the PLC directly, not through the HMI workstation, which is why it shows the real setpoint in inject 1.`,
  plc: `**PLC.** Holds the dose [[setpoint]] and the alarm logic. An intruder who changes its program can also change what the HMI displays[^aa26097]. [[@ics-basics]] explains how PLCs and HMIs work together.`,
  pmp: `**Dosing pump.** Adds sodium hypochlorite in proportion to the water flow. In local manual mode an operator sets its speed by hand, without the PLC.`,
  cw: `**Clearwell.** The tank where treated water waits before it leaves the plant; operators sample it to check the chlorine [[residual]].`,
  mtr: `**Handheld meter.** A colorimeter that measures chlorine in a [[grab|grab sample]]. It is the one instrument in the picture that no network can reach.`,
  cus: `**Customers.** The north zone gets North Plant's water. The district serves 38,000 customers in all (made up).`,
};

// ---- the meters (chapter 1)
const METROWS = [
  ['Water safety', 'customers get properly treated water', 'under-treated water reaches taps', `EPA's checklist puts restoring mission-critical processes, including manual operation if necessary, inside the first response steps[^epaiac].`],
  ['Service', 'water keeps flowing at normal pressure', 'plants shut down or tanks drain', `EPA asks utilities to plan "alternate procedures to maintain water service if an attack compromises the OT system"[^epa2s].`],
  ['Evidence kept', 'logs, images and program copies are saved', 'systems are wiped, rebooted or overwritten', `EPA's checklist says not to turn off or reboot systems, because doing so destroys evidence, and to take a forensic image if possible[^epaiac].`],
  ['Partners told', 'regulators, police and other utilities hear in time', 'they hear late or from the news', `EPA's checklist says to report the incident "as required to regulatory agencies and law enforcement"[^epaiac].`],
  ['Public trust', 'statements are prompt and true', 'statements are late, vague or later contradicted', `Some failures require a public notice within 24 hours[^tier1]; a statement that the notice later contradicts costs more trust than silence.`],
];

// ---- the HMI that lies (chapter 2)
const LIE = { real: ['1.2', '1.2', '0.8', '0.2'] };

// ---- log retention (chapter 3): days before the attack on which 198.51.100.23 connected, plus the attack itself (made up)
const SESS = [29, 27, 24, 21, 18, 15, 12, 9, 6, 3, 1, 0];

// ---- clock arithmetic for the Tier 1 deadline: hours after Tue 07:15
const clockAt = (h) => { const t = 7 * 60 + 15 + h * 60, d = Math.floor(t / 1440), m = t % 1440; return `${['Tue', 'Wed', 'Thu'][d]} ${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

// ---- holding statement (chapter 4)
const STMT = [
  [null, 'Alder Valley Water District statement, Tue 21:30 (made up)'],
  [null, 'Early Tuesday, someone without authorization reached a computer that controls chlorine treatment at North Plant and lowered the chlorine dose.'],
  [null, 'Operators found the change at 06:10, switched to manual control and brought chlorine leaving the plant back to normal by 08:00.'],
  ['never', 'At no time was anyone\'s water unsafe.'],
  [null, 'Customers in the north zone should follow the instructions in tonight\'s public notice.'],
  ['guess', 'Investigators believe a foreign government is behind the attack.'],
  ['tech', 'The intruder came in through remote-access software on port 5900, which is still open at other utilities.'],
  [null, 'The district is working with the State Water Board, county health, the FBI and CISA.'],
  [null, 'Next update: Wednesday 10:00, on the district website and at 555-0100.'],
];
const STMTWHY = {
  never: 'The north-zone samples showed low chlorine, and the public notice says so; "at no time unsafe" will be contradicted by the district\'s own notice.',
  guess: `Nobody has attributed the attack, and attribution is the investigators' job; the federal water guide notes that what utilities report may help the FBI attribute activity[^wwsirg].`,
  tech: 'Naming the open path in public tells other intruders where to look before other utilities have closed it; partners get it under a TLP label instead.',
};

// ---- partners (chapter 4)
const PARTNERS = [
  ['ddw', 'State Water Board (DDW)', `**State Water Board, Division of Drinking Water.** Regulates public water systems in California[^ddw]. Under the federal Tier 1 rule, the water system starts consulting its regulator within 24 hours of learning of a Tier 1 situation[^tier1].`],
  ['health', 'County health', `**County health department.** EPA's checklist lists the local health department among the contacts a utility should have ready[^epaiac]. It helps decide what customers are told.`],
  ['oes', 'Emergency services', `**County emergency services.** EPA's checklist lists the local emergency management agency among a utility's contacts[^epaiac]; the federal water guide says state emergency management has a role "especially if there are potential physical consequences"[^wwsirg].`],
  ['fusion', 'Fusion center', `**Fusion center.** The federal water guide points out that "all states have Fusion Centers that track cyber incidents" and lists them among the state and local places to report[^wwsirg].`],
  ['cisa', 'CISA', `**CISA.** Takes reports at report@cisa.gov or (888) 282-0870, offers host, network and cyber-physical forensics, and can work with an exploited device's vendor so the vendor warns its other customers[^wwsirg].`],
  ['fbi', 'FBI', `**FBI.** Takes reports through a field office or ic3.gov[^wwsirg]. Evidence a utility keeps matters for "potential future prosecution or investigation, which is especially significant for the FBI"[^wwsirg].`],
  ['epa', 'EPA water cyber team', `**EPA.** Its Water Infrastructure and Cyber Resilience Division takes voluntary situational-awareness reports at watercyberta@epa.gov and publishes water-specific alerts[^wwsirg].`],
  ['isac', 'WaterISAC', `**WaterISAC.** The [[isac|ISAC]] for the water sector; the federal water guide tells utilities to join it[^wwsirg]. It passes indicators and warnings to member utilities.`],
  ['warn', 'WARN mutual aid', `**WARN.** A network of utilities that lend each other "personnel, equipment, materials, and other associated services" in emergencies[^wwsirg]. Useful when operators have been on manual control for two days.`],
  ['vendor', 'Integrator and vendors', `**Integrator and vendors.** EPA's checklist says to notify external entities "that may have remote connections to the affected network(s)"[^epaiac]; the federal guide adds reporting to the vendor itself[^wwsirg].`],
  ['ins', 'Cyber insurer', `**Cyber insurer.** The federal water guide counts the insurance company among organization-level reports, because reporting can unlock its support[^wwsirg].`],
];

// ---- real sources behind the scenario (chapter 5)
const REAL = [
  ['VNC open to the internet; settings changed through the HMI\'s own screens', 'Hacktivist advisory, Dec 2025',
    `A December 2025 advisory from CISA, the FBI, EPA and partners describes pro-Russia hacktivists who scan for VNC, log into HMIs with weak passwords, change settings, disable alarms and post screenshots[^aa25343].`,
    'Scan for vulnerable devices on the internet [T0883] with open VNC ports [T1595.002].\nGain access to HMI devices [T0883], typically with default [T0812], weak, or no passwords [T0859].\nModify parameters [T0836];\nDisable alarms [T0878];'],
  ['PLC logic changed; the HMI shows false values; alarms switched off', 'PLC advisory, Apr and Jul 2026',
    `Advisory AA26-097A (April 2026, updated July 2026) describes Iranian-affiliated actors who changed PLC project logic, manipulated HMI and SCADA displays and disabled shutdown and alarm logic[^aa26097].`,
    'After the actors extracted device project files, the FBI and CISA identified the modification and deletion of project file logic, to include Add-On Instructions (AOIs) and data manipulation on HMI and SCADA displays [T1565]. Additionally, the changes disabled critical shutdown and alarm logic, allowing systems to enter unsafe conditions without notifying operators of the anomalies.'],
  ['A persona claims more harm than happened', 'Cal Water investigation, Jun 2026',
    `In June 2026 Handala claimed it could have disrupted California Water Service's supply; the company said Mandiant found no evidence of intruder activity in its internal IT or OT networks[^calwater].`,
    '"Based on its investigation, Mandiant has confirmed that the threat actor activity was limited to unauthorized access to a small number of specific user accounts within two third-party service provider platforms."\n"Mandiant did not identify evidence of threat actor activity in Cal Water\'s internal information technology or operational technology environments."'],
  ['More utilities hit the same way within days', 'TURNTAG campaign, Jul 2026',
    `Dragos reports that a July 26-31, 2026 campaign against internet-exposed Rockwell controllers affected more than 100 US water utilities; some lost pressure and issued boil-water advisories[^turntag].`,
    'Dragos says that the campaign impacted more than 100 water utilities in the U.S., describing it as the first large-scale, simultaneous attack of this kind against the country\'s water sector.\nOne impacted water utility went offline, others lost system pressure and switched to manual operations, and some issued advisories instructing the public to boil the water for safety.'],
  ['Manual operation; a 24-hour notice clock', 'EPA guidance; 40 CFR 141.202',
    `EPA asks water systems to plan manual operation[^epa2s], and the federal Tier 1 rule sets the 24-hour clock for public notice and for consulting the regulator[^tier1].`,
    'Procedures to operate the WWS in manual mode, or alternate procedures to maintain water service if an attack compromises the OT system.\n(b)(1) Provide a public notice as soon as practical but no later than 24 hours after the system learns of the violation or situation requiring Tier 1 public notice;'],
];

// ---- exercise roles (chapter 6): [key, position, HSEEP description, this exercise (example)]
const ROLES = [
  ['dir', 'Exercise Director', 'An individual that provides the strategic oversight and direction on the HSEEP Cycle for an individual exercise.', 'The district\'s assistant general manager (example). Opens the exercise and owns the improvement plan afterward.'],
  ['lfac', 'Lead Facilitator', 'An individual that oversees all facets of the facilitation process or the presentation(s), to include recruiting and assigning additional facilitators or presenters.', 'An operations manager from a neighboring utility (example), who knows water treatment but not this district\'s answers.'],
  ['fac', 'Facilitator', 'An individual responsible for keeping a discussion focused on exercise objectives and exploring all issues within the time allotted during discussion-based exercises.', 'Only needed for breakout tables; in a plenary tabletop the lead facilitator reads the injects and asks the questions.'],
  ['leval', 'Lead Evaluator', 'An individual that oversees all facets of the evaluation process, to include recruiting, assigning, and training evaluators.', 'The county emergency services planner (example), who later drafts the after-action report.'],
  ['eval', 'Evaluator', 'An individual chosen, based on their expertise in the functional areas, to observe and collect exercise data and analyze results.', 'One evaluator for plant operations and one for communications (example); each notes what players decide and whether the plan covers it.'],
  ['note', 'Note Taker', 'An individual that records what is said during breakout groups, interviews, or hotwash discussions ...', 'Keeps the decision log with times, so the report can quote the players.'],
  ['safe', 'Safety Controller', 'An individual responsible to ensure that the exercise is conducted in a safe environment.', 'In a tabletop, mostly the room; here also the rule that nobody touches real plant controls during the exercise (example).'],
  ['res', 'Resource Lead', 'An individual responsible for obtaining proper venues, equipment, and supplies for exercise conduct, as well as providing support for media and VIP observers.', 'The district\'s office manager (example): room, screen, printed Situation Manuals, observers.'],
  ['play', 'Players', '', 'Plant operations, engineering, the general manager, county IT, the county public information officer and county emergency services (example).'],
];

// ---- agenda (chapter 6): CISA's recommended four-hour agenda, scaled
const agenda = (T) => {
  const play = T * 60 - 70, m1 = Math.round((play * 60) / 170 / 5) * 5, m2 = m1, m3 = play - m1 - m2;
  return [['Registration', 30], ['Welcome and player briefing', 20], ['Module 1: injects 1 and 2', m1], ['Break', 10], ['Module 2: injects 3 and 4', m2], ['Break', 10], ['Module 3: injects 5 and 6', m3], ['Hotwash', 20], ['Closing comments', 10], ['Facilitator and evaluator debrief', 30]];
};
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

// ---- state-agency variant (chapter 6)
const RULES = {
  district: [['Report to', 'The State Water Board, county health, the FBI, CISA and the fusion center, as the response plan says'], ['How fast', 'Tier 1 notice and regulator consultation within 24 hours, if the situation qualifies'], ['Updates', 'As agreed with the regulator and partners'], ['Before reimaging', 'No state approval rule; preserve evidence anyway']],
  state: [['Report to', 'Cal-CSIRS, which notifies CDT\'s Office of Information Security, Cal-CSIC and the CHP\'s Computer Crimes Investigation Unit'], ['How fast', 'Immediately upon discovery'], ['Updates', 'Every 48 hours unless the Office of Information Security directs otherwise'], ['Before reimaging', 'Approval from Cal-CSIC or, if requested, the CHP\'s Computer Crimes Investigation Unit'], ['Outages', 'Outages of mission-critical systems or public-facing web applications lasting more than two hours are reportable, as is any incident that triggers the entity\'s emergency response or technology recovery']],
};

LESSON({
  id: 'tabletop',
  track: 'practice',
  title: 'Tabletop: an attack on a county water district',
  minutes: 40,
  card: 'Play six injects of an intrusion at a made-up water district, compare your calls with an experienced responder\'s, and learn how to run the same exercise with your own team.',
  summary: 'Six injects over 72 simulated hours at the made-up Alder Valley Water District. Each call moves five meters, and an experienced responder\'s reasoning, drawn from EPA, CISA, FBI and California guidance, follows every inject.',
  keyPoints: [
    'When a control screen and a hand measurement disagree, act on the measurement: in 2026 intruders changed PLC programs, manipulated the data on HMI screens and disabled alarm logic[^aa26097], so the first moves are manual control and sampling[^epaiac].',
    'Contain without destroying evidence: close the outside path first, then save logs, memory, disk images and the PLC program before anything is rebooted, reimaged or restored[^epaiac][^aa26097].',
    'Check a [[hacktivist]] claim against your own records before you confirm or deny it: screenshots can prove access while samples disprove the harm claimed[^aa25343][^calwater].',
    'Deadlines start when the utility learns of a problem: a [[tier1|Tier 1 public notice]] and consultation with the regulator are due within 24 hours[^tier1], so the regulator should hear in the first hour.',
    'Report early and share [[ioc|indicators]]: a second victim points to a campaign, and without reports, governments may not see its full scope until services are disrupted[^wwsirg][^turntag].',
    'To run the exercise with a real team, CISA\'s free tabletop packages supply the scenario, slides and report template; plan about four hours with a facilitator, evaluators and a hotwash[^ctep][^ctepph].',
  ],
  defs: {
    ttx: ['tabletop exercise', 'exercise type', 'A discussion-based exercise in which players talk through what they would do in a scripted scenario, under their real plans, without moving equipment. Example: a water district\'s managers spend four hours on a scenario in which an intruder changes chlorine dosing.'],
    inject: ['inject', 'exercise term', 'A new piece of scenario information the facilitator gives players at a set point in the scenario, such as "06:10: the operator sees the chlorine setpoint at 0.3 mg/L". Each inject asks the players to decide something.'],
    hseep: ['HSEEP', 'federal doctrine', 'The Homeland Security Exercise and Evaluation Program: FEMA\'s doctrine (2020 revision) for designing, running and evaluating exercises, from tabletops to full-scale drills. It defines the exercise roles and the after-action report format.'],
    fema: ['FEMA', 'US federal agency', 'The Federal Emergency Management Agency, part of the US Department of Homeland Security. It coordinates disaster response and publishes the HSEEP exercise doctrine and the Incident Command System courses.'],
    ctep: ['CTEP', 'exercise package', 'CISA Tabletop Exercise Package: a free, ready-made tabletop exercise kit from CISA with a scenario, discussion questions, slides and an after-action report template. Example: a cyber scenario for a water utility.'],
    sitman: ['Situation Manual', 'exercise document', 'The core document of a discussion-based exercise: the scenario, background and discussion questions that players read. Also called the SitMan.'],
    hotwash: ['hotwash', 'exercise term', 'A short facilitated discussion right after an exercise in which players say what went well and what should improve, while it is fresh. Example: 20 minutes at the end of a four-hour tabletop.'],
    aarip: ['AAR/IP', 'exercise document', 'After-action report and improvement plan: the report that records what an exercise showed, sorted into strengths and areas for improvement, plus a list of corrective actions with owners and deadlines.'],
    erp: ['emergency response plan', 'plan', 'A water utility\'s written plan for emergencies, including cyberattacks. Under the Safe Drinking Water Act, community water systems above a size threshold must keep one that covers cyber threats. Example: steps to run a plant in manual mode.'],
    residual: ['chlorine residual', 'measurement', 'The chlorine still in drinking water after treatment, in milligrams per liter (mg/L). It keeps killing germs in the pipes; if it falls too low, germs can survive. Example: 1.2 mg/L leaving the plant.'],
    grab: ['grab sample', 'measurement', 'A water sample taken by hand at one place and time and tested on the spot or in a lab, independently of the control system. Example: an operator fills a vial at the clearwell and reads its chlorine on a handheld meter.'],
    clearwell: ['clearwell', 'equipment', 'The tank at the end of a water treatment plant where treated water waits before it enters the pipes, giving chlorine time to work.'],
    vnc: ['VNC', 'remote-access software', 'Virtual Network Computing: software that shows a computer\'s screen to a remote user and passes their mouse and keyboard back. Left open to the internet on port 5900 with a weak password, it lets anyone operate an HMI.'],
    portfwd: ['port forward', 'router setting', 'A router rule that sends traffic arriving on one internet-facing port to a computer inside the network. Example: port 5900 on a plant\'s cellular router goes to the HMI workstation.'],
    ddw: ['Division of Drinking Water', 'California state agency', 'The State Water Resources Control Board\'s division that regulates public drinking water systems in California, through district offices. Water systems consult it about public notices.'],
    tier1: ['Tier 1 public notice', 'regulation', 'The most urgent kind of public notice under the federal drinking water rules (40 CFR 141.202), for situations with significant potential for serious short-term health effects. It is due within 24 hours.'],
    pio: ['public information officer', 'role', 'The person who speaks for an agency to the media and the public in an emergency and coordinates messages with partner agencies.'],
    forimg: ['forensic image', 'evidence', 'An exact, verified copy of a disk or of memory, made so investigators can examine it later without changing the original. Example: a disk image of the HMI workstation taken before anyone reinstalls it.'],
    simm: ['SIMM 5340-A', 'California policy', 'The California Department of Technology\'s incident response and reporting procedure for state entities (February 2026 version). It sets how and when state agencies report incidents through Cal-CSIRS.'],
    calcsirs: ['Cal-CSIRS', 'reporting system', 'The California Compliance and Security Incident Reporting System, where state entities report security incidents. It notifies CDT\'s Office of Information Security, Cal-CSIC and the CHP\'s Computer Crimes Investigation Unit.'],
    warn: ['WARN', 'mutual-aid network', 'A Water/Wastewater Agency Response Network: utilities in a state that agree to lend each other staff, equipment and supplies in emergencies.'],
    epa: ['EPA', 'US federal agency', 'The US Environmental Protection Agency. It regulates drinking water under the Safe Drinking Water Act and publishes cybersecurity guidance for water utilities, such as its incident action checklist.'],
  },
  sources: {
    epaiac: { t: 'Incident Action Checklist – Cybersecurity (EPA 810-B-17-004)', by: 'US EPA', d: '2024-09', u: 'https://www.epa.gov/system/files/documents/2024-09/240909_cybersecurityiac_fillable_508c.pdf' },
    epa2s: { t: 'Protect: Incident Response (IR) Plans, fact sheet 2.S', by: 'US EPA', d: '2024-07', u: 'https://www.epa.gov/system/files/documents/2024-07/have-a-written.pdf' },
    wwsirg: { t: 'Water and Wastewater Sector Incident Response Guide', by: 'CISA, FBI and EPA', d: '2024-01', u: 'https://www.epa.gov/system/files/documents/2024-01/wws-sector_incident-response-guide.pdf' },
    aa26097: { t: 'Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure (AA26-097A)', by: 'FBI, CISA, NSA, EPA, DOE, USCYBERCOM CNMF and Treasury', d: '2026-07-22', u: 'https://www.ic3.gov/CSA/2026/260722.pdf', note: 'First published April 7, 2026; updated July 22, 2026.' },
    aa25343: { t: 'Pro-Russia Hacktivists Conduct Opportunistic Attacks Against US and Global Critical Infrastructure (AA25-343A)', by: 'CISA, FBI, NSA, DOE, EPA, DC3 and international partners', d: '2025-12-09', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-343a' },
    tier1: { t: '40 CFR 141.202: Tier 1 Public Notice—Form, manner, and frequency of notice', by: 'eCFR (US EPA regulation)', d: '2026-12-17', u: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-D/part-141/subpart-Q/section-141.202', note: 'Current text, read on the date shown.' },
    ddw: { t: 'Drinking Water Program', by: 'State Water Resources Control Board', d: '2025-07-16', u: 'https://www.waterboards.ca.gov/drinking_water/programs/' },
    calwater: { t: 'Cal Water Says No OT Systems Breached in Iranian Handala Cyberattack', by: 'SecurityWeek (Eduard Kovacs)', d: '2026-06-25', u: 'https://www.securityweek.com/cal-water-finds-no-evidence-of-ot-activity-after-hackers-claimed-they-could-disrupt-water-supply/' },
    turntag: { t: 'New TurnTag ICS malware changed settings in attacks on water utilities', by: 'BleepingComputer (Bill Toulas)', d: '2026-12-10', u: 'https://www.bleepingcomputer.com/news/security/new-turntag-ics-malware-changed-settings-in-attacks-on-water-utilities/', note: 'Reports Dragos research on the STRUVITE group.' },
    simm: { t: 'Information Security Incident Response and Reporting (SIMM 5340-A)', by: 'California Department of Technology', d: '2026-02', u: 'https://www.cdt.ca.gov/wp-content/uploads/policy/simm/SIMM-5340-A-Information-Security-Incident-Response-and-Reporting.pdf' },
    hseep: { t: 'Homeland Security Exercise and Evaluation Program (HSEEP) Doctrine, 2020 revision', by: 'FEMA', d: '2020-01', u: 'https://www.fema.gov/sites/default/files/2020-04/Homeland-Security-Exercise-and-Evaluation-Program-Doctrine-2020-Revision-2-2-25.pdf' },
    hseepinfo: { t: 'Homeland Security Exercise and Evaluation Program (HSEEP) 2020 Revision Information Sheet', by: 'FEMA', d: '2020-02-03', u: 'https://www.fema.gov/sites/default/files/2020-04/HSEEP-Information-Sheet-20200203.pdf' },
    ctep: { t: 'CISA Tabletop Exercise Packages', by: 'CISA', d: '2026-12-17', u: 'https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages', note: 'Web page, read on the date shown.' },
    ctepph: { t: 'CISA Tabletop Exercise Package: Exercise Planner Handbook', by: 'CISA', d: '2020', u: 'https://www.cisa.gov/sites/default/files/publications/2%20-%20CTEP%20Exercise%20Planner%20Handbook%20%282020%29%20FINAL%5F508.pdf' },
    awwa: { t: 'AWWA Cybersecurity Assessment Tool & Guidance', by: 'American Water Works Association', d: '2024-07-23', u: 'https://www.awwa.org/resource/cybersecurity-guidance/' },
  },
  build(ch, st, q) {
    const injStep = (k, text) => st({
      text,
      title: 'Made-up scenario: pick one action',
      view: (f, s) => injView(k, s),
      state: { p: -1 },
      controls: [{ k: 'p', type: 'choice', label: 'Your call', options: [[-1, 'None'], [0, 'A'], [1, 'B'], [2, 'C'], [3, 'D']] }],
      calc: (s) => { PICK[k] = s.p; return {}; },
      cap: (s) => (s.p < 0 ? 'Pick A, B, C or D, in the picture or with the buttons below. The consequence, the running state and an experienced responder\'s reasoning then appear.' : (s.p === INJ[k].best ? `**You made the expert's call (${ABCD[INJ[k].best]}).** ` : `**The expert's call is ${ABCD[INJ[k].best]}.** `) + INJ[k].why),
      art: INJ[k].art,
    });

    // ================================================================
    ch('The exercise and how to play');
    st({
      text: 'A [[ttx|tabletop exercise]] is a facilitated discussion of a scripted scenario: players say what they would do under their current plans, and no equipment moves[^ctepph].',
      title: 'The first page of this exercise\'s Situation Manual (made up)',
      draw: () => Doc('Alder Valley Water District cyber tabletop', [
        { s: 'Scenario: an intruder changes chlorine dosing at North Plant; six injects over 72 simulated hours.', b: true },
        'Players: plant operations, engineering, the general manager, county IT, the county public information officer, county emergency services.',
        'Objective 1: keep drinking water safe when control screens cannot be trusted.',
        'Objective 2: contain the intrusion without destroying evidence.',
        'Objective 3: notify regulators, partners and the public on time.',
        'Objective 4: share what you learn so other utilities can check themselves.',
        { s: 'Ground rule: no-fault discussion; decide under the plans you have today.', dim: true },
      ], { width: 440, icon: 'doc' }),
      cap: 'The [[sitman|Situation Manual]] is the core document of a discussion-based exercise[^hseep], and [[hseep|HSEEP]], [[fema|FEMA]]\'s exercise doctrine, says participants should be reminded that they are making decisions "in a no-fault environment"[^hseep]. Alder Valley, its staff and every number in this lesson are made up.',
      art: { title: 'How to play this lesson', lang: 'text', body: '1. Read each inject, then pick A, B, C or D.\n2. "What happens" shows the consequence in this scenario.\n3. Five meters move: water safety, service, evidence kept, partners told and public trust. Each starts at 50 on a made-up scale from 0 to 100.\n4. The caption gives an experienced responder\'s call and the guidance behind it.\n5. Chapter 5 shows your decision log next to the expert\'s.' },
    });
    st({
      text: 'In this exercise the intruder\'s path runs from the internet through a cellular router to the operator\'s [[hmi|HMI]] workstation and on to the [[plc|PLC]] that sets the chlorine dose; click a part to see its role.',
      title: 'North Plant\'s chlorine control path (made up)',
      state: { n: 'hmi' },
      draw: (f, s) => {
        const node = (id, at, icon, label, sub) => ({ at, icon, label, sub, set: ['n', id], cls: s.n === id ? 'blu' : id === 'net' ? 'acc' : '' });
        return Net({
          nodes: {
            net: node('net', [0, 0], 'globe', 'Internet', '203.0.113.45'),
            rtr: node('rtr', [1, 0], 'router', 'Cellular router', 'port 5900 open'),
            hmi: node('hmi', [2, 0], 'hmi', 'HMI workstation', 'VNC server'),
            pan: node('pan', [3, 1], 'desktop', 'Skid panel', 'reads the PLC'),
            mtr: node('mtr', [1, 1], 'search', 'Handheld meter', 'grab samples'),
            plc: node('plc', [2, 1], 'plc', 'PLC', 'dose setpoint'),
            cus: node('cus', [0, 2], 'users', 'Customers', 'north zone'),
            cw: node('cw', [1, 2], 'tank', 'Clearwell', 'treated water'),
            pmp: node('pmp', [2, 2], 'pump', 'Dosing pump', 'hypochlorite'),
          },
          links: [
            { a: 'net', b: 'rtr', cls: 'acc', label: 'VNC' }, { a: 'rtr', b: 'hmi', cls: 'acc' }, { a: 'hmi', b: 'plc' }, { a: 'pan', b: 'plc', both: true },
            { a: 'plc', b: 'pmp' }, { a: 'pmp', b: 'cw' }, { a: 'cw', b: 'cus' }, { a: 'mtr', b: 'cw', dash: true },
          ],
        }, { cw: 112, rh: 120 });
      },
      cap: (s) => PLANTCAP[s.n],
      art: { title: 'Asset list (made up)', lang: 'log', body: 'asset            address       reachable from\n' + PLANT.map((p) => `${p[1].padEnd(16)} ${p[2].padEnd(13)} ${p[3]}`).join('\n'), hl: (s) => [PLANT.findIndex((p) => p[0] === s.n) + 1] },
    });
    const TL = [
      ['H+0  Tue 06:10', 'The skid panel shows the chlorine setpoint at 0.3 mg/L, not 1.8'],
      ['H+1  Tue 07:15', 'The HMI shows normal values; a handheld meter reads 0.2 mg/L'],
      ['H+6  Tue 12:10', 'A hacktivist persona posts HMI screenshots'],
      ['H+10 Tue 16:10', 'County IT finds VNC open to the internet'],
      ['H+14 Tue 20:10', 'Reporters call; the regulator asks about a public notice'],
      ['H+50 Thu 08:10', 'A second district reports the same intrusion'],
      ['H+72 Fri 06:10', 'The exercise ends; review the decision log'],
    ];
    st({
      text: 'The scenario runs for 72 simulated hours, counted from the moment the operator notices the change (H+0), and delivers six [[inject|injects]] that move from the plant floor to the public and then to other utilities.',
      title: 'The inject schedule (made up)',
      draw: (f) => Timeline(TL.map(([t, s]) => ({ t, s })), { upto: f, on: f, width: 460 }),
      frames: [
        { cap: 'H+0: an operator on the morning round sees the chlorine dose setpoint lowered at the skid. The decision is how to make the water safe.', hl: [0] },
        { cap: 'H+1: the control-room screen says everything is normal, and two handheld meters say it is not.', hl: [1] },
        { cap: 'H+6: a persona claims the attack in public with screenshots that only someone inside the HMI could have taken.', hl: [2] },
        { cap: 'H+10: county IT finds how the intruder got in: remote-access software reachable from the internet.', hl: [3] },
        { cap: 'H+14: the media and the regulator want answers on the same evening.', hl: [4] },
        { cap: 'H+50: a neighboring district finds the same intrusion, which makes the intrusion a campaign rather than one district\'s incident.', hl: [5] },
        { cap: 'H+72: the facilitator closes the exercise, and chapter 5 compares your decision log with the expert\'s.', hl: [6], ms: 3500 },
      ],
      art: { title: 'Facilitator\'s inject list (made up)', lang: 'log', body: TL.map(([t, s], i) => `${t}  ${i < 6 ? 'INJECT ' + (i + 1) : 'ENDEX   '}  ${s}`).join('\n') },
    });
    st({
      text: 'The exercise scores each call on five meters, all starting at 50 on a made-up scale, because a good response protects the water, keeps service running, keeps evidence, tells partners and keeps the public\'s trust at the same time; click a meter to see what moves it.',
      title: 'The five meters',
      state: { m: 0 },
      draw: (f, s) => Table([['Meter', 'Goes up when', 'Goes down when'], ...METROWS.map((r, i) => [{ s: r[0], b: true, set: ['m', i] }, { s: r[1], set: ['m', i] }, { s: r[2], set: ['m', i] }])], { colW: [110, 175, 175], hi: { [s.m + 1]: 'blu' } }),
      cap: (s) => `**${METROWS[s.m][0]}.** ${METROWS[s.m][3]}`,
      art: { title: 'How one call moves the meters (inject 1, call B)', lang: 'py', body: (() => { const d = INJ[0].o[1][2], k = MSHORT, m = d.map((x) => clamp(50 + x)); return `names = [${k.map((n) => `"${n}"`).join(', ')}]\nmeters = dict.fromkeys(names, 50)  # every meter starts at 50\ncall = [${d.join(', ')}]  # inject 1, call B\nfor name, change in zip(names, call):\n    meters[name] = max(0, min(100, meters[name] + change))\nprint(list(meters.values()))\n# prints [${m.join(', ')}]`; })() },
    });

    // ================================================================
    ch('Hours 0 and 1: the setpoint and the screen');
    injStep(0, 'Inject 1, H+0: the chlorine skid\'s panel shows a dose [[setpoint]] of 0.3 mg/L instead of 1.8, so the first decision is how to make the water safe without relying on the systems that changed.');
    injStep(1, 'Inject 2, H+1: the control-room [[hmi|HMI]] shows normal chlorine and no alarm while two handheld meters read 0.20 and 0.25 mg/L, so the team must decide which instrument to believe.');
    st({
      text: 'An intruder who can change the [[plc|PLC]] program can also change what the [[hmi|HMI]] displays, so in this scenario the screen shows normal numbers from 03:13 on while the water goes under-chlorinated.',
      title: 'How the screen came to show normal values (made-up timeline)',
      draw: (f) => {
        const real = LIE.real[f], fake = f >= 2, sp = f >= 1 ? '0.3' : '1.8';
        const L = 124, A = 40, R = 196;
        const row = (a, b, c) => H([Fixed(a || gap(L), L), Fixed(b || gap(A), A), Fixed(c || gap(R), R)], { gap: 8 });
        const atk = Box(['Intruder over VNC', '203.0.113.45'], { w: L, cls: f === 1 || f === 2 ? 'acc' : 'ghost' });
        const hmi = Box(['HMI screen', `chlorine ${fake ? '1.2' : real} mg/L`, `setpoint ${fake ? '1.8' : sp} mg/L`, 'alarms: none'], { w: R, cls: fake ? 'acc' : '' });
        const plc = Box(['PLC program', `dose setpoint ${sp} mg/L`, `low-chlorine alarm: ${f >= 2 ? 'off' : 'on'}`, `HMI gets: ${fake ? 'fixed numbers' : 'live values'}`], { w: R, cls: f >= 1 ? 'acc' : '' });
        const ana = Box(['Chlorine analyzer', `clearwell ${real} mg/L`], { w: R, cls: f === 3 ? 'acc' : '' });
        const mtr = Box(['Handheld meter', f === 3 ? '0.2 mg/L' : 'not used yet'], { w: L, cls: f === 3 ? 'blu' : '' });
        return V([
          row(f === 1 || f === 2 ? atk : Fade(atk), f === 1 || f === 2 ? Arrow({ label: 'VNC', cls: 'acc' }) : Fade(Arrow({ label: 'VNC' })), hmi),
          row(null, null, Arrow({ dir: 'up', len: 26 })),
          row(null, null, plc),
          row(null, null, Arrow({ dir: 'up', len: 26 })),
          row(f === 3 ? mtr : Fade(mtr), Arrow({ dir: 'left', dash: true, label: 'sample' }), ana),
        ], { gap: 4 });
      },
      frames: [
        { cap: 'Normal operation: the analyzer reads 1.2 mg/L, and the PLC passes that live value to the HMI and raises an alarm below 0.5 mg/L.', hl: [] },
        { cap: '03:12: the intruder uses the HMI\'s own setpoint page to write 0.3 mg/L to the PLC, and the dosing pump slows down. For a minute the HMI shows the new setpoint.', hl: [1] },
        { cap: '03:13: the intruder edits the PLC program with the programming software on the HMI workstation, switching the alarm off and feeding the HMI fixed numbers. Advisory AA26-097A describes intruders making the same two kinds of change[^aa26097].', hl: [2, 3, 4] },
        { cap: '06:10: the clearwell is down to 0.2 mg/L. The HMI still shows 1.2 and no alarm; only the handheld meter, which does not depend on the PLC, shows the real value.', hl: [5], ms: 3500 },
      ],
      art: { title: 'PLC tags before and after 03:13 (made up)', lang: 'log', body: 'tag                 before        after\nCL2_DOSE_SP         1.80          0.30\nCL2_LO_RES_AL_EN    1             0\nHMI_CL2_RES         = AI_CL2      = 1.20 (fixed)\nHMI_CL2_SP          = CL2_DOSE_SP = 1.80 (fixed)\nAI_CL2 (analyzer)   1.21          0.20 by 06:10' },
    });
    st({
      text: 'The HMI can warn only about what the PLC tells it: set the clearwell chlorine to {real}, then switch the alarm logic and the fixed display value to see which instrument still shows the real value.',
      title: 'The HMI screen and the grab sample sheet (made-up values)',
      state: { real: 0.2, alarm: false, fixed: true },
      controls: [
        { k: 'real', type: 'range', min: 0, max: 2, step: 0.1, label: 'Chlorine in the clearwell', fmt: (v) => v.toFixed(1) + ' mg/L' },
        { k: 'alarm', type: 'toggle', label: 'Low-chlorine alarm logic on' },
        { k: 'fixed', type: 'toggle', label: 'HMI shows a fixed 1.2 mg/L' },
      ],
      calc: (s) => { const r = s.real.toFixed(1), shown = s.fixed ? '1.2' : r, fires = s.alarm && s.real < 0.5; return { shown, fires, r }; },
      draw: (f, s) => V([
        Doc('HMI screen', [`Clearwell chlorine: ${s.shown} mg/L`, s.fires ? { s: 'LOW CHLORINE ALARM', cls: 'acc', b: true } : 'Alarms: none', { s: `Alarm logic: ${s.alarm ? 'on' : 'off'}`, dim: true }], { width: 320, icon: 'hmi' }),
        Doc('Grab sample sheet', [`Clearwell, meter A: ${s.r} mg/L`, s.real < 0.5 ? { s: 'Below the 0.5 mg/L alarm limit', cls: 'acc' } : 'Above the 0.5 mg/L alarm limit', { s: 'Measured by hand', dim: true }], { width: 320, icon: 'search' }),
      ], { gap: 12, align: 'left' }),
      cap: (s) => {
        const tail = ' Federal agencies advise reviewing setpoint ranges and tag values and alerting when they leave safe ranges[^aa25343].';
        if (s.fires) return `**The alarm fires** because the PLC compares the real reading with 0.5 mg/L, whatever the screen shows.` + tail;
        if (s.real < 0.5 && s.fixed) return `**The screen is wrong and silent:** it shows 1.2 mg/L while the water has ${s.r} mg/L. Only the grab sample catches the problem.` + tail;
        if (s.real < 0.5) return `The screen shows the real ${s.r} mg/L, so an operator looking at it can see the problem, but no alarm makes anyone look.` + tail;
        if (s.fixed && s.r !== '1.2') return `The screen shows 1.2 mg/L while the water has ${s.r} mg/L. Nothing is unsafe yet, but the screen would not show the chlorine falling.` + tail;
        return `Screen and meter agree at ${s.r} mg/L.` + tail;
      },
      art: { title: 'The same logic in code', lang: 'py', body: (s) => `actual = ${s.r}  # mg/L, what a handheld meter reads\nalarm_on = ${s.alarm ? 'True' : 'False'}  # PLC low-chlorine alarm logic\nfixed = ${s.fixed ? 'True' : 'False'}  # PLC sends the HMI a fixed 1.2\nLIMIT = 0.5\n\nshown = 1.2 if fixed else actual\n# the PLC checks the real reading\nalarm = alarm_on and actual < LIMIT\nprint("HMI shows", shown, "mg/L")\nprint("alarm:", alarm)\nprint("meter:", actual, "mg/L")\n# prints HMI shows ${s.shown} mg/L\n# prints alarm: ${s.fires ? 'True' : 'False'}\n# prints meter: ${s.r} mg/L`, hl: [7] },
    });
    q({
      q: 'At 07:15 the HMI shows 1.2 mg/L with no alarm, and two handheld meters read 0.20 and 0.25 mg/L. Which reading should the operators act on?',
      choices: ['The HMI, because it reads a calibrated analyzer through the PLC', 'The handheld meters, because they do not depend on the PLC or the network, and they agree with each other', 'Neither, until a lab confirms the result tomorrow'],
      a: 1,
      why: 'The HMI shows whatever the PLC program sends it, and the program is what an intruder can change[^aa26097]. Two independent meters that agree are the best evidence available at 07:15; act on them and keep sampling.',
      hints: ['The analyzer may be fine, but the HMI shows what the PLC program passes on, and the program is what the intruder changed.', '', 'Waiting a day leaves under-chlorinated water flowing all day; act on the field readings now and confirm with a lab later.'],
    });

    // ================================================================
    ch('Hours 6 and 10: the claim and the open door');
    injStep(2, 'Inject 3, H+6: a [[hacktivist]] persona posts real HMI screenshots with a false claim of poisoning, so the team must confirm what is true without amplifying what is not.');
    st({
      text: 'Check a [[hacktivist]] claim one sentence at a time against your own records: the screenshots can prove the intruder was inside while the plant\'s records disprove the poisoning.',
      title: 'The persona\'s claims against your evidence (made up)',
      state: { shots: true, router: false, chem: true },
      controls: [
        { k: 'shots', type: 'toggle', label: 'Screenshot clocks match PLC events' },
        { k: 'router', type: 'toggle', label: 'Router log shows VNC at 03:09-03:16' },
        { k: 'chem', type: 'toggle', label: 'No other chemical feed changed' },
      ],
      calc: (s) => ({ v1: s.shots || s.router ? 'confirmed' : 'unverified', v2: s.shots ? 'confirmed' : 'unverified', v3: s.chem ? 'false as stated' : 'unverified' }),
      draw: (f, s) => {
        const vc = (v) => ({ s: v, b: true, cls: v === 'confirmed' ? 'acc' : v === 'unverified' ? '' : 'blu' });
        const ev1 = [s.shots && 'screenshots match', s.router && 'router log'].filter(Boolean).join('; ') || 'none yet';
        return Table([
          ['Claim', 'Your evidence', 'Verdict'],
          ['"We got into the HMI"', ev1, vc(s.v1)],
          ['"We changed the water treatment"', s.shots ? 'setpoint page at 03:12 matches the event list' : 'none yet', vc(s.v2)],
          ['"We poisoned 38,000 homes"', s.chem ? 'only the chlorine dose changed, and samples show low chlorine' : 'samples show low chlorine; other chemicals not checked', vc(s.v3)],
        ], { colW: [130, 180, 90] });
      },
      cap: (s) => `Access is ${s.v1}, the treatment change is ${s.v2}, and the poisoning claim is ${s.v3}. Report a "confirmed" verdict to the FBI and the fusion center even though it is bad news. Federal agencies note that these groups often exaggerate impacts to get attention from peers and the media[^aa25343].`,
      art: { title: 'The same check in code', lang: 'py', body: (s) => `shots = ${s.shots ? 'True' : 'False'}  # screenshot clocks match\nrouter = ${s.router ? 'True' : 'False'}  # router log shows VNC\nchem = ${s.chem ? 'True' : 'False'}  # no other chemical changed\nok, unk = "confirmed", "unverified"\nv1 = ok if shots or router else unk\nv2 = ok if shots else unk\nv3 = "false as stated" if chem else unk\nprint("got into the HMI:", v1)\nprint("changed the treatment:", v2)\nprint("poisoned 38,000 homes:", v3)\n# prints got into the HMI: ${s.v1}\n# prints changed the treatment: ${s.v2}\n# prints poisoned 38,000 homes: ${s.v3}` },
    });
    injStep(3, 'Inject 4, H+10: county IT finds [[vnc|VNC]] on the HMI workstation reachable from the internet through a [[portfwd|port forward]], so the team must close the door without destroying the evidence behind it.');
    st({
      text: 'How far back you can trace the intruder depends on how long the router keeps its log: keeping {keep} shows {vis} of the 12 VNC sessions, and the first one happened 29 days before the attack (made-up log).',
      title: 'VNC sessions to the HMI in the 30 days before the attack (made up)',
      state: { keep: 7 },
      controls: [{ k: 'keep', type: 'range', min: 1, max: 40, step: 1, label: 'Days of router log kept', fmt: (v) => v + (v === 1 ? ' day' : ' days') }],
      calc: (s) => { const seen = SESS.filter((d) => d < s.keep); return { vis: seen.length, first: Math.max(...seen) }; },
      draw: (f, s) => {
        const W = 460, x0 = 24, x1 = 436, X = (d) => x1 - (d / 30) * (x1 - x0), k = Math.min(s.keep, 30.5);
        return Raw(W, 100, (x, y) => {
          let o = `<rect x="${x + X(k - 0.5)}" y="${y + 18}" width="${x1 + 8 - X(k - 0.5)}" height="40" rx="6" class="band"/>`;
          o += `<text x="${x + x1 + 6}" y="${y + 12}" text-anchor="end" font-size="11.5" class="bold">log kept: ${s.keep} ${s.keep === 1 ? 'day' : 'days'}</text>`;
          o += `<path d="M${x + x0} ${y + 66} H${x + x1}" class="ln"/>`;
          [28, 21, 14, 7, 0].forEach((d) => { o += `<path d="M${x + X(d)} ${y + 62} V${y + 70}" class="ln"/><text x="${x + X(d)}" y="${y + 86}" text-anchor="middle" font-size="11.5" class="dim">${d === 0 ? 'attack' : d + ' days before'}</text>`; });
          SESS.forEach((d) => { const on = d < s.keep; o += `<circle cx="${x + X(d)}" cy="${y + 38}" r="${d === 0 ? 7 : 5}" class="dot ${on ? 'acc' : 'off'}"/>`; });
          return o;
        });
      },
      cap: (s) => `Advisory AA26-097A tells owners to enable logs on connected modems and review them regularly to detect intrusions[^aa26097]. ${s.vis === 12 ? 'With every session kept, the investigation can start from the first visit by 198.51.100.23, 29 days before the attack.' : `With ${s.keep} ${s.keep === 1 ? 'day' : 'days'} kept, the earliest session still visible is ${s.first === 0 ? 'the attack itself' : s.first + (s.first === 1 ? ' day' : ' days') + ' before the attack'}, and ${12 - s.vis} earlier ${12 - s.vis === 1 ? 'visit is' : 'visits are'} gone.`}`,
      art: { title: 'Count what the log still holds', lang: 'py', body: (s) => `# days before the attack with a VNC session\nsessions = [29, 27, 24, 21, 18, 15,\n            12, 9, 6, 3, 1, 0]\nkeep = ${s.keep}  # days of router log kept\nvisible = [d for d in sessions if d < keep]\nprint(len(visible), "of", len(sessions))\nprint("earliest:", max(visible), "days before")\n# prints ${s.vis} of 12\n# prints earliest: ${s.first} days before`, hl: [3] },
    });
    st({
      text: 'Contain in a fixed order: close the outside path, preserve the evidence, verify the logic, and only then restore and harden, because each step protects what the next one needs.',
      title: 'Containment in order',
      draw: (f) => Stages([
        { s: 'Close the outside path', sub: 'remove the port forward' },
        { s: 'Preserve', sub: 'logs, memory, disk image, PLC program' },
        { s: 'Verify', sub: 'compare with known-good logic' },
        { s: 'Restore', sub: 'load checked logic; key to RUN' },
        { s: 'Harden', sub: 'new passwords; MFA via a gateway' },
      ], { on: f, done: true, bw: 170, perRow: 2 }),
      frames: [
        { cap: 'Close the path first: EPA\'s checklist says to disconnect compromised computers from the network if possible[^epaiac], and federal agencies say to remove the internet exposure of [[ot|OT]] devices[^aa26097].', hl: [0] },
        { cap: 'Preserve before you change anything: do not turn off or reboot systems, and take a [[forimg|forensic image]] if possible[^epaiac].', hl: [1, 2, 3] },
        { cap: 'Compare the running program with known-good logic using the vendor\'s integrity tools, and check that a backup is clean before you load it[^aa26097].', hl: [4] },
        { cap: 'Load the checked logic, then put controllers with a physical key switch in RUN so nobody can reprogram them remotely; switching to RUN locks in whatever program is loaded, so validate it first[^aa26097].', hl: [5] },
        { cap: 'Change default and shared passwords, and put [[mfa|MFA]] on remote access through a gateway, which works even when the PLC itself cannot do MFA[^aa26097]. [[@ot-defense]] covers these controls in depth.', hl: [6], ms: 3500 },
      ],
      art: { title: 'North Plant containment log (made up)', lang: 'log', body: '16:22  county IT  port forward removed; 5900 closed\n16:31  county IT  router log exported; SHA-256 noted\n16:48  district   HMI-N1 memory capture started\n18:05  district   HMI-N1 disk image complete\n18:40  engineer   PLC program copied: 2 changes\n21:10  engineer   known-good loaded; key to RUN\n21:30  district   VNC and vendor passwords changed' },
    });
    q({
      q: 'County IT asks which of these steps to do first. Which one destroys evidence you will need?',
      choices: ['Removing the port forward at the router', 'Rebooting the HMI workstation to end any remote session', 'Exporting the router log to the evidence share'],
      a: 1,
      why: 'A reboot clears memory: the VNC session, its connections and anything the intruder started. EPA\'s checklist says not to turn off or reboot systems, to preserve evidence[^epaiac]. Removing the port forward ends the outside session without touching the workstation.',
      hints: ['Removing the port forward changes the router, not the workstation, and the router log keeps its record.', '', 'Exporting the log copies evidence; it destroys nothing.'],
    });

    // ================================================================
    ch('Hours 14 to 50: the public, the partners and a second victim');
    injStep(4, 'Inject 5, H+14: reporters want comment before the late news and the regulator asks about a public notice, so the team must say what is true, on time, with one voice.');
    st({
      text: 'A failure or significant interruption in key water treatment processes is a waterborne emergency that needs a [[tier1|Tier 1]] notice; the water system has 24 hours from when it learned of it to issue the notice and to start consulting the regulator[^tier1]: {h} after the 07:15 grab sample, {left} remain.',
      title: 'The 24-hour clock in this scenario',
      state: { h: 13 },
      controls: [{ k: 'h', type: 'range', min: 0, max: 30, step: 1, label: 'Hours since the district learned', fmt: (v) => v + (v === 1 ? ' hour' : ' hours') }],
      calc: (s) => ({ left: s.h < 24 ? `${24 - s.h} ${24 - s.h === 1 ? 'hour' : 'hours'}` : s.h === 24 ? 'no hours' : 'no hours; the deadline has passed', now: clockAt(s.h) }),
      draw: (f, s) => Scale({ min: 0, max: 30, width: 460, bands: [{ from: 0, to: 24, label: 'notice and consultation due', cls: 'blu' }, { from: 24, to: 30, label: 'late', cls: 'acc' }], marks: [{ v: s.h, label: 'now: ' + s.now, cls: s.h > 24 ? 'acc' : 'ink' }], ticks: [6, 12, 18, 24], fmt: (v) => clockAt(v) }),
      cap: (s) => `The notice is due "as soon as practical but no later than 24 hours" after the system learns of the situation[^tier1]. Here the clock is counted from the 07:15 grab samples that confirmed under-chlorinated water, so it runs out at Wed 07:15; a cautious district counts from 06:10, when operators found the lowered dose. It is now ${s.now}.`,
      art: { title: 'The deadline, computed', lang: 'py', body: (s) => `from datetime import datetime, timedelta\n# Tue 07:15, the grab sample (made-up date)\nlearned = datetime(2027, 3, 9, 7, 15)\ndue = learned + timedelta(hours=24)\nnow = learned + timedelta(hours=${s.h})\nleft = (due - now).total_seconds() / 3600\nprint("due:", due.strftime("%a %H:%M"))\nprint("now:", now.strftime("%a %H:%M"))\nprint("hours left:", left)\n# prints due: Wed 07:15\n# prints now: ${s.now}\n# prints hours left: ${(24 - s.h).toFixed(1)}`, hl: [4] },
    });
    st({
      text: 'A holding statement says what is confirmed, what customers should do and when the next update comes; switch on the tempting extra sentences to see why each one hurts.',
      title: 'The district\'s first statement (made up)',
      state: { never: false, guess: false, tech: false },
      controls: [
        { k: 'never', type: 'toggle', label: 'Add "never unsafe"' },
        { k: 'guess', type: 'toggle', label: 'Add a guess about who did it' },
        { k: 'tech', type: 'toggle', label: 'Add how the intruder got in' },
      ],
      calc: (s) => ({ bad: ['never', 'guess', 'tech'].filter((k) => s[k]).length }),
      draw: (f, s) => Doc('Statement', STMT.filter(([k]) => !k || s[k]).map(([k, t], i) => (k ? { s: t, cls: 'acc' } : i === 0 ? { s: t, b: true } : t)), { width: 420, icon: 'doc', tag: s.bad ? s.bad + (s.bad === 1 ? ' problem' : ' problems') : 'ready', tagCls: s.bad ? 'acc' : 'blu' }),
      cap: (s) => (s.bad ? ['never', 'guess', 'tech'].filter((k) => s[k]).map((k) => STMTWHY[k]).join(' ') : 'Every sentence is confirmed or is an instruction. The statement names the agencies involved, so reporters know whom else to ask, and gives the time of the next update, so people stop calling in between.') + ' Under the federal water guide, CISA and its partners may coordinate external messaging when several organizations are involved[^wwsirg].',
      art: { title: 'Holding statement checklist', lang: 'text', body: (s) => ['[x] Says what is confirmed, with times', '[x] Tells customers what to do', '[x] Names the agencies working on it', '[x] Gives the time of the next update', `[${s.never ? ' ' : 'x'}] Makes no claim the notice will contradict`, `[${s.guess ? ' ' : 'x'}] Makes no guess about who did it`, `[${s.tech ? ' ' : 'x'}] Gives no detail that helps other intruders`].join('\n'), hl: (s) => ['never', 'guess', 'tech'].map((k, i) => (s[k] ? i + 4 : -1)).filter((i) => i >= 0) },
    });
    injStep(5, 'Inject 6, H+50: a neighboring district reports the same intrusion from the same address, so the team must decide who else needs the [[ioc|indicators]], and how fast.');
    st({
      text: 'After a second victim each partner does a different job: the regulator protects the water, the FBI and CISA investigate and help, CISA and WaterISAC warn other utilities, and the fusion center tracks incidents across the state; click a partner to see what it does.',
      title: 'Who to tell, and why (click a box)',
      state: { pp: 'ddw' },
      draw: (f, s) => {
        const bx = (p) => Box(p[1], { w: 124, h: 46, wrap: 110, size: 12.5, set: ['pp', p[0]], cls: s.pp === p[0] ? 'blu' : '' });
        const rows = [];
        for (let i = 0; i < PARTNERS.length; i += 3) rows.push(H(PARTNERS.slice(i, i + 3).map(bx), { gap: 10 }));
        return V(rows, { gap: 10, align: 'left' });
      },
      cap: (s) => PARTNERS.find((p) => p[0] === s.pp)[2],
      art: { title: 'The indicator email (made up)', lang: 'email', body: 'From: it-security@alder-county.example\nTo: report@cisa.gov; FBI field office;\n    fusion center; WaterISAC\nSubject: TLP:GREEN VNC access to water HMIs;\n    chlorine setpoints lowered\n\nTLP:GREEN: share within your community,\nnot in public channels.\n\nWhat happened: an outside party reached a\nwater plant HMI over VNC (port 5900) through\na cellular router port forward, lowered the\nchlorine dose, switched off the low-chlorine\nalarm and made the HMI show fixed values.\nA second water system reports the same\npattern (name withheld).\n\nIndicators:\n  203.0.113.45   VNC Tue 03:09-03:16\n                 and Wed 23:52-23:58\n  198.51.100.23  VNC on 11 days last month\n\nCheck: inbound port forwards to OT; VNC\nwith default passwords; PLC programs\nagainst known-good copies.', hl: [3, 4, 18, 19, 20] },
      note: 'The email uses [[tlp|TLP:GREEN]] so WaterISAC can pass it to member utilities, and it leaves out Pine Hollow\'s name. [[@sharing]] explains the TLP labels.',
    });
    q({
      q: 'Pine Hollow found the same address in its router log. Who can warn every utility that uses the same kind of exposed device?',
      choices: ['The State Water Board, which regulates drinking water', 'CISA, working with the device vendor, and WaterISAC, which reaches member utilities', 'The district\'s public information officer, through a press release'],
      a: 1,
      why: 'The federal water guide says CISA can work with the vendor of an exploited device so the vendor can notify its other customers, and WaterISAC shares threat information across the water sector[^wwsirg].',
      hints: ['The State Water Board must hear about the water, but warning other utilities about a remote-access weakness is work for CISA, the vendor and WaterISAC.', '', 'A press release tells attackers which utilities to scan and does not reach the engineers who must act.'],
    });

    // ================================================================
    ch('Your decision log');
    st({
      text: 'Your decision log lists every call next to the expert\'s, with its time and how it moved the meters, so you can review it the way an exercise team reviews its notes; press a button above it after you play the six injects.',
      title: 'Decision log',
      state: { show: 'all' },
      controls: [{ k: 'show', type: 'choice', label: 'Show', options: [['all', 'All six calls'], ['diff', 'Where you differed'], ['sum', 'Final meters']] }],
      controlsTop: true,
      view: (f, s) => {
        const n = PICK.filter((p) => p >= 0).length;
        if (!n) return '<p style="font-size:15px;margin:4px 0">No calls recorded yet. Play injects 1 to 6 above, then press a button above this box to load your log.</p>';
        if (s.show === 'sum') {
          const mine = runOf(PICK, 5), exp = runOf(EXPERT, 5);
          return `<div style="font-size:13.5px;color:var(--ink3);margin:0 0 4px">Your final meters</div>${meterRows(mine)}<div style="font-size:13.5px;color:var(--ink3);margin:10px 0 4px">The expert's final meters</div>${meterRows(exp)}`;
        }
        const rows = INJ.map((I, k) => ({ I, k, p: PICK[k] })).filter((r) => s.show !== 'diff' || r.p !== r.I.best);
        if (!rows.length) return '<p style="font-size:15px;margin:4px 0">You made the expert\'s call at every inject.</p>';
        return rows.map(({ I, k, p }) => {
          const ok = p === I.best, d = p >= 0 ? I.o[p][2] : null;
          return `<div style="border-top:1px solid var(--line);padding:8px 0"><div class="mono" style="font-size:12.5px;color:var(--ink3)">${k + 1} · H+${I.h} · ${I.when} · ${esc(I.name)}</div>` +
            `<div style="font-size:14.5px;margin-top:3px"><b style="color:${ok ? 'var(--blu)' : 'var(--acc)'}">You: ${p < 0 ? 'no call' : ABCD[p] + '. ' + esc(I.o[p][0])}</b></div>` +
            (ok ? '' : `<div style="font-size:14.5px;margin-top:2px">Expert: ${ABCD[I.best]}. ${esc(I.o[I.best][0])}</div>`) +
            (d ? `<div class="mono" style="font-size:12.5px;color:var(--ink3);margin-top:2px">${MSHORT.map((m, i) => m + ' ' + signed(d[i])).join(' · ')}</div>` : '') + '</div>';
        }).join('');
      },
      cap: (s) => { const n = PICK.filter((p) => p >= 0).length, m = PICK.filter((p, k) => p === INJ[k].best).length; return n ? `You made ${n} of 6 calls and matched the expert on ${m}. In a real exercise, a note taker keeps a log like this one so the after-action report can quote what players decided and when.` : 'In a real exercise, a note taker keeps a log like this one so the after-action report can quote what players decided and when.'; },
      art: { title: 'Decision log export (JSON, for an after-action report)', lang: 'json', body: () => `{"exercise": "Alder Valley (made up)",\n "calls": [\n${INJ.map((I, k) => `  {"inject": ${k + 1}, "you": ${PICK[k] < 0 ? 'null' : '"' + ABCD[PICK[k]] + '"'}, "expert": "${ABCD[I.best]}"}`).join(',\n')}\n ],\n "final_meters": [${runOf(PICK, 5).join(', ')}]}` },
    });
    const EXP = runOf(EXPERT, 5);
    const EXPTL = [
      ['H+0', 'Manual dosing at the skid; samples; notes; response plan opened'],
      ['H+1', 'Screen treated as unconfirmed; logic compared; regulator called'],
      ['H+6', 'Posts saved and matched; FBI and fusion center told; holding statement'],
      ['H+10', 'Port forward removed; memory and disk imaged; CISA and FBI told'],
      ['H+14', 'Public notice and joint statement with the regulator and county health'],
      ['H+50', 'Indicators shared with CISA, the FBI, the fusion center and WaterISAC'],
    ];
    st({
      text: `Played the expert's way, the exercise ends with ${(() => { const top = MET.filter((n, i) => EXP[i] === 100).map((n) => n.toLowerCase()); return top.length > 1 ? top.slice(0, -1).join(', ') + ' and ' + top[top.length - 1] + ' all' : top[0]; })()} at 100 and public trust at ${EXP[4]}, while service ends at ${EXP[1]}: no expert call shut a plant down or cut anyone's water off.`,
      title: 'The expert\'s 72 hours and the meters after each call',
      draw: (f) => {
        const m = runOf(EXPERT, f);
        return V([
          Bars(MET.map((n, i) => ({ label: n, v: m[i], text: String(m[i]), cls: m[i] >= 50 ? 'blu' : 'acc' })), { max: 100, width: 230 }),
          Timeline(EXPTL.map(([t, s]) => ({ t, s })), { upto: f, on: f, width: 460 }),
        ], { gap: 14, align: 'left' });
      },
      frames: EXPTL.map(([t], i) => ({ cap: [
        'H+0: manual dosing makes the water safe without trusting the network, and the notes start the evidence record.',
        'H+1: distrusting the screen and calling the regulator early raise water safety and partners together.',
        'H+6: matching the screenshots against plant records turns a public claim into evidence for the FBI.',
        'H+10: closing the port before touching the workstation keeps every piece of evidence.',
        'H+14: a required notice, issued jointly and on time, is the biggest single gain in public trust.',
        'H+50: sharing indicators widely lets other utilities check themselves before they are hit.',
      ][i], hl: [i + 3] })),
      art: { title: 'The expert\'s path, computed', lang: 'py', body: `# changes to safety, service, evidence,\n# partners and trust, one row per inject\ncalls = [\n${INJ.map((I) => `    (${I.o[I.best][2].join(', ')}),`).join('\n')}\n]\nmeters = [50] * 5\nfor call in calls:\n    meters = [max(0, min(100, m + d))\n              for m, d in zip(meters, call)]\nprint(meters)\n# prints [${EXP.join(', ')}]` },
    });
    st({
      text: 'Every inject borrows from a real advisory or incident from 2025 or 2026, so the exercise rehearses responses to things that have already happened to water utilities; click a row to read the source.',
      title: 'Where the scenario comes from (click a row)',
      state: { r: 0 },
      draw: (f, s) => Table([['In the scenario', 'Real source'], ...REAL.map((r, i) => [{ s: r[0], set: ['r', i] }, { s: r[1], set: ['r', i] }])], { colW: [270, 190], hi: { [s.r + 1]: 'blu' } }),
      cap: (s) => REAL[s.r][2],
      art: { title: 'From the source', lang: 'text', body: (s) => REAL[s.r][3] },
    });
    q({
      q: 'At H+2 the county emergency manager asks for an update. Write the first two sentences.',
      a: 'A model answer: "At 03:12 today someone without authorization lowered the chlorine dose at North Plant, and water with too little chlorine went to the north zone until about 08:00; operators have dosed by hand since 06:20 and chlorine leaving the plant is back to normal. We have told the State Water Board and county health, we are sampling north-zone taps, and we will update you at 10:00."',
      why: 'It starts with what happened and the time window, says what has been done, names who has been told and gives the time of the next update. It leaves out guesses about who did it.',
    });

    // ================================================================
    ch('Running the exercise with a real team', { detail: true });
    st({
      text: 'A discussion-based exercise needs a small control team, and [[hseep|HSEEP]] names each position: a facilitator keeps the discussion on the objectives and on time, and evaluators and note takers record what players decide[^hseep]; click a role.',
      title: 'Exercise roles (HSEEP Table 4.1) and who might fill them',
      state: { r: 'lfac' },
      draw: (f, s) => {
        const bx = (r) => Box(r[1], { w: 124, h: 40, wrap: 110, size: 12.5, set: ['r', r[0]], cls: s.r === r[0] ? 'blu' : r[0] === 'play' ? 'ghost' : '' });
        const rows = [];
        for (let i = 0; i < ROLES.length; i += 3) rows.push(H(ROLES.slice(i, i + 3).map(bx), { gap: 10 }));
        return V(rows, { gap: 10, align: 'left' });
      },
      cap: (s) => { const r = ROLES.find((x) => x[0] === s.r); return r[0] === 'play' ? `**Players** are "personnel who discuss their regular roles and responsibilities during the exercise", chosen to represent their organization and with authority to speak for it[^ctepph]. For this exercise: ${r[3]}` : `**${r[1]}.** HSEEP: "${r[2]}"[^hseep] For this exercise: ${r[3]}`; },
      art: { title: 'Staffing plan for the Alder Valley exercise (made up)', lang: 'text', body: ROLES.map((r) => `${r[1]}: ${r[3]}`).join('\n'), hl: (s) => [ROLES.findIndex((r) => r[0] === s.r)] },
    });
    st({
      text: 'CISA\'s tabletop packages plan about four hours of play in three modules, with breaks, a 20-minute hotwash and a 30-minute facilitator and evaluator debrief afterward[^ctepph]; drag {T} to fit the same agenda to the time your team has.',
      title: 'Agenda, scaled from CISA\'s recommended four-hour agenda',
      state: { T: 4 },
      controls: [{ k: 'T', type: 'range', min: 2.5, max: 5, step: 0.5, label: 'Hours from welcome to closing', fmt: (v) => v + ' hours' }],
      draw: (f, s) => {
        let t = 8 * 60;
        const rows = agenda(s.T).map(([n, m]) => { const r = [{ s: hhmm(t), mono: true }, n.startsWith('Module') ? { s: n, b: true } : n, { s: m + ' min', mono: true }]; t += m; return r; });
        return Table([['Start', 'Block', 'Length'], ...rows], { colW: [70, 290, 80] });
      },
      cap: (s) => { const a = agenda(s.T); return `With ${s.T} hours, each module gets ${a[2][1]}, ${a[4][1]} and ${a[6][1]} minutes. CISA's handbook adds that facilitators and evaluators should meet an hour before the start, and that a module does not have to finish every question for the exercise to succeed[^ctepph].`; },
      art: { title: 'The scaling, computed', lang: 'py', body: (s) => { const a = agenda(s.T); return `T = ${s.T}  # hours, welcome to closing\n# welcome, two breaks, hotwash, closing\nfixed = 20 + 10 + 10 + 20 + 10\nplay = T * 60 - fixed\n# CISA's split is 60:60:50 minutes\nm1 = round(play * 60 / 170 / 5) * 5\nm2 = m1\nm3 = play - m1 - m2\nprint(m1, m2, int(m3))\n# prints ${a[2][1]} ${a[4][1]} ${a[6][1]}`; }, hl: [0] },
    });
    const PLAN = [
      ['3 months before', 'Concept and objectives meeting: scope, objectives, planning team'],
      ['2.5 months', 'Initial planning meeting: scenario, format, logistics'],
      ['6-8 weeks', 'Midterm planning meeting: staffing, Situation Manual, questions'],
      ['5-7 weeks', 'Management sends the invitations'],
      ['2 weeks', 'Final planning meeting; no major changes after it'],
      ['1 week', 'Print a Situation Manual for each participant, plus about 20%'],
      ['Exercise day', 'Exercise, player hotwash, facilitator and evaluator debrief'],
      ['3-4 weeks after', 'Draft after-action report and improvement plan'],
      ['5-6 weeks after', 'After-action meeting: corrective actions, owners, deadlines'],
      ['2 weeks later', 'Final AAR/IP goes to participants'],
    ];
    st({
      text: 'CISA\'s planner handbook starts planning at least three months before a tabletop and finishes the after-action report about two months after it[^ctepph].',
      title: 'Planning timeline from CISA\'s Exercise Planner Handbook',
      draw: (f) => { const up = [1, 3, 5, 6, 9][f]; return Timeline(PLAN.map(([t, s]) => ({ t, s })), { upto: up, on: up, width: 460 }); },
      frames: [
        { cap: 'Planning starts with a concept and objectives meeting at least three months out; the handbook allows combining it with the initial planning meeting to save effort[^ctepph].' },
        { cap: 'Six to eight weeks out, the midterm meeting settles staffing and the Situation Manual, and management sends invitations five to seven weeks out[^ctepph].' },
        { cap: 'Two weeks out, the final planning meeting freezes the design; one week out, print a Situation Manual for every participant plus about 20 percent[^ctepph].' },
        { cap: 'On the day: the exercise, then the player hotwash, then the facilitator and evaluator debrief[^ctepph].' },
        { cap: 'Afterward: a draft AAR/IP within three to four weeks, an after-action meeting at five to six weeks, and the final version within two weeks of that meeting[^ctepph].', ms: 3500 },
      ],
      art: { title: 'Plans the Alder Valley exercise will test (made up)', lang: 'text', body: 'Emergency response plan, cyber annex (last updated 2025)\nManual operation procedures for North and South Plants\nCounty IT incident response plan\nContact list: State Water Board district office, county health, county emergency services, FBI field office, CISA region, fusion center, WaterISAC, WARN\nPublic notice templates (Tier 1)' },
      note: 'A district without a written cyber incident response plan can start from the Cybersecurity Incident Response Plan Template that AWWA publishes with its cybersecurity guidance[^awwa]. EPA suggests a simple, realistic scenario for a utility\'s first exercise[^epa2s].',
    });
    st({
      text: 'The exercise produces an [[aarip|after-action report and improvement plan]]: observations become strengths and areas for improvement, and each improvement becomes a corrective action with a named owner and a deadline[^hseep].',
      title: 'An excerpt from the AAR/IP (made up)',
      state: { smart: false },
      controls: [{ k: 'smart', type: 'toggle', label: 'Rewrite the corrective action as SMART' }],
      draw: (f, s) => Doc('After-action report and improvement plan', [
        { s: 'Objective 2: contain the intrusion without destroying evidence', b: true },
        { s: 'Strength: players closed the outside path before touching the HMI and asked county IT for a forensic image.', cls: 'blu' },
        { s: 'Area for improvement: nobody knew the port forward existed; the integrator set it up in 2023 and the asset list does not show it.', cls: 'acc' },
        'Analysis: remote access for vendors does not have an owner at the district or at the county.',
        s.smart ? { s: 'Corrective action: by June 30, county IT removes every inbound port forward to plant networks and moves vendor access to a gateway with MFA.', cls: 'blu' } : { s: 'Corrective action: improve remote access security.', cls: 'acc' },
        s.smart ? 'Owner: county IT security lead. Due: June 30. Done when: an outside scan finds no open plant ports.' : 'Owner: IT. Due: ongoing.',
      ], { width: 460, icon: 'doc' }),
      cap: (s) => (s.smart ? 'SMART means specific, measurable, achievable, relevant and time-bound, the test HSEEP applies to corrective actions[^hseepinfo]. The rewritten action names what changes, who does it, by when, and how anyone can check that it was done.' : 'A corrective action with no owner, date or test of completion cannot be tracked; switch on the rewrite to see a SMART version[^hseepinfo]. The improvement plan is "a consolidated list of corrective actions, responsible parties, and a timeline for completion"[^hseep].'),
      art: { title: 'Hotwash questions (example)', lang: 'text', body: 'Hotwash, 20 minutes, led by the facilitator\n1. Which call would you make differently, and why?\n2. What did our plans not cover?\n3. Whom did we need and not have in the room?\n4. What one thing should change before the next exercise?\nCollect the participant feedback forms before people leave.' },
    });
    st({
      text: 'To run this exercise for a California state agency, change the reporting injects to [[simm|SIMM 5340-A]]: report immediately through [[calcsirs|Cal-CSIRS]], update every 48 hours and get approval before reimaging[^simm].',
      title: 'Reporting rules to write into the injects',
      state: { who: 'state' },
      controls: [{ k: 'who', type: 'choice', label: 'Organization', options: [['district', 'County water district'], ['state', 'State agency']] }],
      draw: (f, s) => Table([['Rule', s.who === 'state' ? 'State entity (SIMM 5340-A)' : 'Water district (this scenario)'], ...RULES[s.who].map(([a, b]) => [{ s: a, b: true }, b])], { colW: [130, 330] }),
      cap: (s) => (s.who === 'state' ? 'SIMM 5340-A applies to state entities; a report sent to the CHP, other law enforcement or OIS outside Cal-CSIRS "is not an acceptable substitute"[^simm]. [[@who-does-what]] maps who does what across agencies.' : 'A county water district is local government, so SIMM 5340-A does not bind it; its duties come from drinking water rules such as the Tier 1 notice[^tier1] and from its own response plan[^simm].'),
      art: { title: 'From SIMM 5340-A (February 2026)', lang: 'text', body: 'Upon discovery of an Incident, the State Entity must immediately report it through Cal-CSIRS.\nUpdates, including any requested clarifications, must be provided every 48 hours unless otherwise directed by OIS.\n... gain approval from the California Cybersecurity Integration Center (Cal-CSIC) or (if requested) the California Highway Patrol (CHP) Computer Crimes Investigation Unit (CCIU) before system reimaging.\nOutages and Disruptions - Any outage or disruption to a State Entity\'s mission-critical systems or public-facing web applications lasting more than two hours ...' },
    });
    q({
      q: 'Which person should not be a player in your exercise?',
      choices: ['The plant superintendent who helped write the injects', 'The county public information officer', 'The district\'s on-call operator'],
      a: 0,
      why: 'CISA\'s planner handbook says members of the exercise planning team "should not be players in the exercise", because they helped build the scenario and know what comes next[^ctepph].',
      hints: ['', 'The public information officer should play: inject 5 is about the media.', 'The on-call operator makes the first call in inject 1 and should play.'],
    });
    q({
      q: 'The exercise ran long, and your general manager wants to skip the hotwash. What do you say?',
      a: 'Keep at least a short hotwash. It is the moment to capture strengths and areas for improvement while players remember them, and it lets evaluators clarify points and collect the feedback forms before people leave[^ctepph][^hseep]. If time is short, cut it to ten minutes and ask one question: what should change before the next exercise or a real incident?',
    });
  },
});
