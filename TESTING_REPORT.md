# Testing report

Last run on 26 December 2026 (India time) on this branch, on a local copy (PHP built-in server, Chromium). The live site was not tested by these tools.

| Check | Command | Result |
|---|---|---|
| Server rules | `node --test qa/tests/*.test.mjs` | 32 passed, 0 failed |
| Main journeys: home, class, chapter practice, results, language, theme | `node qa/browser/flow.mjs` | passed |
| The question on every visit with the last answer filled in, opening at once by touch, the menu on the home page, five homes, AURA near the top of each, the stream for Class 11 and 12, only matching subjects and exams for eight kinds of student on nine pages, games, worksheets and exam library that follow the choice, the full menu, every earlier section in view, JEE/NEET/CA under both kinds of student, direct links, no question counts, English, Hindi and Gujarati | `node qa/browser/who.mjs` | passed |
| The welcome question and the opening film: wave and wait, the logo and welcome on the board clear of Skip, Skip, Escape, slow or missing film, reduced motion, room pictures, a returning visitor, another choice in the menu, light first, on a phone in dark mode too, and dark kept, phone header at 320 to 412 wide in three languages | `node qa/browser/opening.mjs` | 11 passed, 0 failed |
| The side menu, the slider, the enquiry pop-up and page, every link in the menu and at the end of the page for each visitor, app steps, the button to the top, phones from 320 wide | `node qa/browser/side.mjs` | 7 passed, 0 failed |
| Revision, tests, results and library | `node qa/browser/learn.mjs` | passed |
| Pages open cleanly, 390 and 1366 wide | `node qa/browser/smoke.mjs` | passed |
| Every page and game (135 routes), 390 wide | same, with paths | passed, apart from the notes below |
| Space Mission facts, languages and questions | `node qa/browser/space.mjs` | passed |
| First view and early taps | `node qa/browser/early-home.mjs --check` | passed |
| Accessibility rules, 60 views and pages, light and dark | `node qa/browser/axe.mjs` | no problems after the last fixes |
| Class index and file stamps | `node qa/browser/class-index.mjs --check`, `node tools/stamp.mjs --check` | current |

Browser checks need `BASE`, `CHROME` and Playwright; start the local server with
`php -S 127.0.0.1:8099 qa/router.php` (set `EDUVERSE_DATA_DIR` and `ECLASS_DATA_DIR` to empty folders first).

**Speed** (4 times slower processor, 1.6 Mbit/s, first visit, Brotli): home largest paint 1.6 s, was 3.7 s; layout shift 0.004; blocking time 100 ms. Space Mission 2.3 s, layout shift 0.

**Notes**
- `/aura/` shows missing files because its 3D engine is only on the server.
- Two files in `tools/` are code samples and do not run alone.
- Half of the games were also opened at 1366 wide; the rest only at 390.
- Looked at by eye: home and class pages at 3840×2160, Practice at 1920×1080.

**Not tested:** real phones and smart boards, Safari and Firefox, a screen reader, live AI answers, email delivery, video rooms, many users at once.

## Live check after the release (26 December 2026, India time)
Opened in a cloud browser at desktop and narrow width: first choice, Class 9 home and Practice, SSC home and one practice question with its explanation, Games, AURA, MyPath, NCERT Solutions, E-Class and Space Mission. All loaded. That browser has no 3D support, so Space Mission showed its text version; the 3D view was tested only before release. The internal docs address returns "not found". The server error log had no new entries.
Not tried live: logins, AI answers, email, real phones, smart boards, Safari and Firefox.
