# Cyberbook

Cyberbook is an interactive course on cybersecurity for people who work in or with California state and local government. It has 32 lessons in 8 tracks, from who to call in the first hour of an incident to how post-quantum cryptography works. The whole course is one HTML file that works offline.

Each lesson starts with its key points, so a reader who stops after them still has the lesson's main conclusions. The steps that follow make one claim each and show it with a diagram, an animation, real log lines or packet bytes, or a few lines of Python. Many steps have a slider, a switch or a clickable part of the picture, and changing it redraws the picture, the numbers in the sentence and the code output together.

## Read it

Build the file, then open it in a browser:

```
cd cyberbook
node build.mjs
```

This writes `dist/cyberbook.html`. The build needs Node.js and no other packages.

The page makes no network requests. A source opens on the web only when you click its link. Your browser's local storage keeps which steps you have seen, the steps you mark and the notes you write, so they stay on your computer.

## How a lesson is laid out

- **Key points**: 3 to 6 sentences with the lesson's main conclusions, most important first.
- **Chapters**: ordered from most to least important. A line marks where the detail starts, so you can stop there.
- **Terms**: hover over or tap an underlined term to see its definition. The Glossary page lists and searches every term.
- **Sources**: hover over or tap a small number after a sentence to see the source's title, author, date and link.
- **Questions**: each lesson ends with questions. A multiple-choice question explains the right answer once you pick it, and a written question shows a model answer when you ask for it.

The home page opens with the most important facts in the course, each linked to the lesson that explains it.

## Tracks

| Track | Lessons |
|---|---|
| Start here | Who does what in a California cyber incident; the threat picture in December 2026; how an intrusion unfolds, hour by hour |
| Core threats | Ransomware; exploited vulnerabilities and patch triage; identity attacks; phishing, business email compromise and benefits fraud; China, Russia, Iran and North Korea; vendors and the supply chain |
| Respond and coordinate | Incident response in the first 72 hours; intelligence tradecraft; sharing information (TLP, STIX and the law); logs and detection |
| Industrial control systems | How control systems work; how they get attacked; Modbus and DNP3 byte by byte; defending them; California's critical infrastructure |
| AI and cyber | How attackers use AI; prompt injection and attacks on AI agents; AI for defenders and California's AI rules |
| Post-quantum cryptography | Keys, signatures and TLS; why quantum computers break public-key cryptography; the post-quantum standards; migrating |
| Foundations | Networks; Windows domains and Active Directory; cloud and SaaS; NIST CSF, ATT&CK and Cal-Secure |
| Practice | A tabletop exercise on an attack on a county water district; what certifications cover; interview practice |

## Accuracy

Every fact that a reader could doubt cites a public source, and news runs to mid-December 2026. Before a lesson went in, a reviewer who did not write it checked each claim against the cited source and ran each code sample, and the author fixed what the reviewer found. Made-up examples, such as Alder County and its water district, are labeled as made up.

The course cites only material released to the public. It never cites a document marked TLP:GREEN, TLP:AMBER, TLP:RED or For Official Use Only, and `tools/check.mjs` rejects a source whose title carries one of those markings.

## Write or change a lesson

[AUTHORING.md](AUTHORING.md) explains the lesson format, the drawing kit and the accuracy rules. Lessons live in `lessons/`, one file each, and `src/curriculum.js` sets their order. Three tools check them:

| Command | What it does |
|---|---|
| `node tools/check.mjs [lesson ...]` | Without a browser, draws every step for every animation frame, for the lowest and highest value of every control and after clicks on the picture's clickable parts, and checks terms, citations, live values, lesson links and code highlights. |
| `node tools/shots.mjs [lesson ...]` | Opens lessons in Chromium at phone and desktop widths, reports script errors and text that spills out of a picture, and saves screenshots to `dist/shots/`. It needs Playwright. |
| `node tools/dump.mjs lesson [...]` | Prints a lesson as plain text, with each citation followed by its URL, for review and fact-checking. |

With no lesson names, `check.mjs` checks every lesson.
