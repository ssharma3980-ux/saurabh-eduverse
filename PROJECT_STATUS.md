# Project status

The redesign went live on 26 December 2026, India time (commit `2fb4f5e` on `hostinger`), after the owner said yes. The second release (`3d9ff5d`, same night, also on the owner's yes) puts every earlier section back in view for every visitor: the owner wants the theme to change, never the content. Work continues on `update/opus-advanced-redesign`.
The live site runs from the `hostinger` branch. Start with [CHECKPOINT.md](CHECKPOINT.md) to continue the work.

## Areas

| Area | State | What changed on this branch | What is left |
|---|---|---|---|
| Security | Confirmed faults fixed and tested | Admin PIN, result endpoints, E-Class rules, AI helpers, a script-loading hole in the X-ray mirror | The owner still has to set a new admin PIN (DEPLOYMENT_GUIDE) |
| Live and GitHub in step | Done | Pages and edits that existed only on the server are recorded | Large server-only folders are listed in docs/SERVER_ONLY_FILES.md |
| Design | Done for the main app | One design layer, new header, home, menu, class pages, Practice, tests, results, library, news and subject worlds | Older separate pages keep their own style |
| Simpler site | Done | A first choice of five visitor types decides the home page, menu, Practice and More; drop-down menus, short words, no question counts | Feedback from real students, parents and teachers |
| Robotic school theme and opening film | Published on 26 December with the owner's yes | Welcome question with a robot guide, a skippable film through an atom core, electric blue dark look, a room picture on each home page, new look in dark and light | Try it on a real phone and smart board |
| Light look by default, AURA on every home page | Tested, waits for the owner's yes | Every page opens light; dark stays on the header button. AURA, the AI teacher, has a wide card near the top of all five home pages |
| Pages that match the class, stream or exam; new film ending | Tested, waits for the owner's yes | Stream choice for Class 11 and 12, every list filtered by the choice, logo and welcome at the end of the film | Chapter questions for Class 11 and 12 History, Geography and Political Science; more for Commerce |
| Classes 1 to 12 | Working | Class page, subject page and chapter page with practice and progress | More questions for Classes 1 to 5 |
| Practice and tests | Working | "What to revise next", retry wrong answers, chapter results, saved test progress | Teacher review of draft questions |
| STEM | Working | Space Mission rebuilt in 3D; 3D library served from this site | Other labs unchanged |
| AI | Working, needs the server key | Clear messages, foreign websites refused, shared limits | No new AI features were added |
| E-Class | Working | Safer parent links, one attempt per quiz, plain error text | Approval of teacher accounts (owner decision) |
| Accessibility | No open problems in the automatic check of 58 views and pages | Contrast, labels, focus | A check with a real screen reader |
| Speed | First view about 1.6 s on simulated slow 4G (was 3.7 s) | Ready copy of the home page top | Measure again on the live server |

## Routes

`?go=` views in the main app. "Working" means the page opened without script errors or sideways scrolling in the browser checks.

| Class | Routes |
|---|---|
| Working | start, home, all, cls, practice, quiz, result, test, run, exams, exmock, tseries, progress, achieve, library, lesson, live, games, english, words, langhub, news, nios, physics, physicsCh, biology, compete, kaushal, faith, tutor, more, login |
| Needs the owner | admin (closed until a PIN is set) |
| Working, separate pages | practice/basic-maths, practice/basic-science, practice/3d-shapes, practice/class10-maths-book, worksheets, preboard, exam-library, board-decoder (5 subjects), tests, personality, upsc, lab, space-mission, ai-learning-lab, chatbot, eclass, competition, articles, privacy, terms, 110 games |
| Partial in this copy | aura, ncert, world, aerotech, sports-quiz and 32 games: their files are only on the server |
| Needs a server key | ai-learning-lab, chatbot, aura, the E-Class tutor |
| Obsolete | tools/focus_modes_snippet.html, tools/test_series_snippet.html (code samples, not pages) |
| Broken or insecure | None known on this branch |

## Question bank

- 34,697 questions are served.
- `data/ncert-class6-maths.js` (200 draft questions) is **held back**: a check found most marked answers wrong. It was never live.
- No served question has a missing explanation, fewer than four options or an answer that points nowhere (`qa/tests/banks.test.mjs`).
- Many questions still say "Draft – needs teacher review". That label is true and stays until a teacher reviews them.
- 30 groups share the same wording with different numbers. They are different questions.
