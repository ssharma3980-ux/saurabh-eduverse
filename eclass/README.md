# Saurabh Eduverse E-Class

A virtual classroom (Teacher / Student / Parent zones) on top of the Saurabh Eduverse question bank, games and labs.
Open it at `/eclass/` on the site.

## Status — what works today, what needs setup

| Part | Status |
|---|---|
| Teacher: create class + unique 4-digit key (copy, WhatsApp, regenerate, remove student) | Works (tested in demo mode) |
| Teacher: quizzes (marks, timer, deadline, show-score toggle), no hints/AI for students | Works (tested in demo mode) |
| Teacher: live activity, per-question breakdown, mastery, weak topics, charts, leaderboard toggle, notices/homework | Works (tested in demo mode) |
| Reports: Excel | Works. PDF needs internet (jsPDF from a CDN); otherwise a print view opens |
| Student: join by key, quizzes, notices, study, progress, badges, practice with hints | Works (tested in demo mode) |
| Parent: link by child name + key, or parent code; read-only report | Works (tested in demo mode) |
| **Live database + login + sync across devices** | **Not configured** – needs Supabase (steps below). The Supabase code and `schema.sql` are written but have **not been run against a real project yet** |
| **AI Tutor (Gemini)** | Existing E-Class tutor endpoint; requires server-side `GEMINI_API_KEY` and an active student class membership |
| **Five public AI learning agents** | Added at `/ai-learning-lab/`; requires server-side `GEMINI_API_KEY`; public endpoint is rate-limited |

**Demo mode** (when `config.js` is empty): everything is stored only in the browser, so teacher and student must use the same browser (separate tabs work and sync live). Demo logins are not secure.

## Shared database on your Hostinger site (no extra account)
`api/eclass.php` stores accounts, classes, quizzes and results in a SQLite file next to the site (outside the public folder when the server allows it). E-Class uses it automatically when `config.js` has no Supabase values and `/api/eclass.php?op=ping` answers. Passwords are hashed, quiz answers never reach students, and every request is checked on the server. Live updates refresh every 6 seconds.
Students can also **join without an account** (name + class key); their progress stays on that device.
Optional AI Tutor on this server: put the Gemini key in a file `gemini.key` inside the server data folder (or the `GEMINI_API_KEY` environment variable). Not tested against Gemini yet.

## Question coverage
Quizzes and practice use the question files in `data/`. At the moment that is about 6,000 questions for **Classes 6–10** (Science, Maths, Social Science, English, Hindi). Class 11–12 questions that live inside `index.html` are **not** loaded here yet. Chapters with no matching questions show "0 questions" in the Create form.

## Go live with Supabase (one time, free tier)
1. Create a project at supabase.com.
2. SQL Editor → paste all of `eclass/schema.sql` → Run.
3. Authentication → Providers → Email: on. (For quick tests you may turn "Confirm email" off.)
4. Project Settings → API: copy **Project URL** and the **anon public key** into `eclass/config.js`.
5. Push the site. The anon key is meant to be public; the row-level security rules in `schema.sql` protect the data. **Never** put the `service_role` key in the site.
6. Test with a teacher, a student and a parent account before real students use it. In particular check: a student cannot see another student's data, and a teacher sees only their own classes.

## Turn on the AI Tutor (Gemini)
1. Get a free API key from Google AI Studio.
2. Install the Supabase CLI and log in, then from this folder:
   - `supabase secrets set GEMINI_API_KEY=YOUR_KEY`
   - optional: `supabase secrets set GEMINI_MODEL=gemini-2.0-flash` (change it if Google retires that model)
   - `supabase functions deploy ai-tutor`
3. The key stays on the server. The browser only calls the `ai-tutor` function.
4. The tutor is shown only in Self-Practice. It is not part of the quiz screens, and quiz answers are checked on the server.

## Things to know
- Quiz answers are kept in a separate table that only the teacher can read, and grading is done by the `submit_quiz` database function, so students cannot read the answers from the browser.
- Students never see other students' names or scores in quizzes. The leaderboard (names and points) is off until the teacher switches it on.
- Parent code: each student has one, shown in Student → My progress and in the teacher's student list.
- After editing `config.js`, it is always fetched fresh (see `sw.js`).

## Virtual Class (draft, not published)

`eclass/room.html?c=<class id>` — one room per E-Class, opened from the class page (needs the shared PHP server; teacher and students log in with their E-Class email).

- **Smartboard**: our own canvas whiteboard, synced through `api/eclass.php` by polling every 1.5 s. Teacher always draws; students draw only when the teacher turns on "Students can draw". Undo, eraser, colours, teacher-only Clear.
- **PDF**: teacher uploads (max 12 MB, 30 per class); everyone sees the same page, and page changes follow the teacher (PDF.js is vendored in `vendor/pdfjs`).
- **Video, screen share, chat, raise hand**: embedded Jitsi Meet (open source). Default domain `meet.jit.si` is a public test server and Jitsi says it is not meant for production embedding (25 monthly users limit). For real classes set `JITSI_DOMAIN` in `eclass/config.js` to a JaaS (`8x8.vc`, needs account and JWT — **Not configured**) or self-hosted Jitsi domain.
- **Zoom / Google Meet**: teacher can paste a meeting link which shows as an "Open link" button for students. The Zoom Meeting SDK and Google Meet API need paid/Workspace accounts and keys — **Not configured**.
- Not included: annotation on top of PDF pages, recording, breakout rooms.


## Five AI learning agents
The public AI Learning Lab at `/ai-learning-lab/` offers a Personal Tutor, Science & STEM Mentor, Quiz Master, Exam Mentor and Creative Project Mentor. It supports English, Hindi and Hinglish and is linked from the main site and E-Class navigation. The browser calls `api/eclass.php?op=public_ai`; the Gemini key remains on the server in `GEMINI_API_KEY` or the protected `gemini.key` file. Public requests are limited to 25 per IP per hour. Configure the key on the Hostinger server before expecting AI replies. The endpoint reuses the existing Gemini model setting (`GEMINI_MODEL`, default `gemini-2.0-flash`).
