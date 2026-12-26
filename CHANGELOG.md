# Changelog

## 26 December 2026: grouped side menu, enquiry form and page, new page ending

The owner asked for the pattern of a large education site (grouped menu, enquiry form, grouped page ending) in the Saurabh Eduverse theme. Only the pattern was followed; words, pictures, colours and code are our own.

- A menu button in the header opens a side menu with groups for schools, teachers, students and parents. A student, teacher or parent who has chosen sees only their own groups.
- "Enquire now" opens a form as a pop-up; `/enquire/` is the same form as its own page, in English and Hindi. It asks for number, name, city, subject, role, institute, and agreement to the terms. Enquiries are kept on the server and shown to the admin behind the PIN.
- The end of every page has grouped links, how to install the app, phone, email, YouTube, an enquiry button and a round button back to the top.
- The home page for guests has a slider for schools, teachers, students and parents.
- The privacy page says what the enquiry form keeps and why.
- On screens under 351 pixels wide the header no longer runs past the edge. The one-line header now starts at 1600 pixels.

## 26 December 2026: school classes no longer show UPSC, NDA and other job exams

The owner picked Class 10 and the Exams page listed UPSC and NDA.

- Cause: an exam chosen on an earlier visit stayed on the device and was still used after the visitor changed to a school class.
- The saved exam now counts only for an exam student, or a school student who picked JEE, NEET or CA Foundation. Exams, Practice, Test, Live quiz and full-length tests all follow this.
- Class 11 and 12 without a stream now see the entrance exams for those classes, not every exam.
- New browser test: Classes 1 to 12, student and parent, with an old exam still saved.

## 26 December 2026: pages that match the class, stream or exam

The owner chose JEE and still saw other exams, Class 10 tools and biology.

- Class 11 and 12 ask for the stream: Science, Commerce or History (Arts). Science then asks for PCM (JEE) or PCB (NEET).
- Home, Exams, Practice, Test, Live quiz, Library, full-length tests, More and the footers show only what fits that class, stream or exam. A JEE student sees Physics, Chemistry, Mathematics and JEE papers; a NEET student sees Biology in place of Mathematics.
- The Game Zone, worksheets, exam library and the two senior quiz games follow the same choice, with a link to show everything.
- A guest still sees every section. A shared link to any page still opens.
- The opening film ends on the board with the logo in a glowing ring, "Welcome to Saurabh Eduverse", the visitor's choice and what waits inside.
- Fixed on the way: CA Foundation, NSO and Navodaya practice listed another exam's syllabus; NEET Botany and Zoology practice reached only a few of the biology questions; 20 Class 11 Chemistry questions had a broken class label (`data/bank15.js`, label only).
- Known gap: the site has no chapter questions yet for Class 11 and 12 History, Geography and Political Science, and only a few for Class 12 Commerce. Those pages lead to full-length CUET tests.

## 26 December 2026: light is the default theme

- The site opens in the light look for every visitor. The button in the header changes to dark, and that choice is kept.
- Worksheets, pre-board papers, the exam library and Board Decoder followed the phone's own dark mode. They now follow the site's button. English Academy is always light, because its dark colours covered only small parts of the page.
- The start picture and film, the Game Zone, single games, MyPath and AURA keep their own dark scenes.
- AURA, the AI teacher, has a wide card near the top of every home page.
- In the dark look, buttons and small labels on those four sections are easier to read.

## 26 December 2026: the starting page opens the site by choice, on every visit

The owner's phone had remembered an old choice, so the site skipped the question and opened the parents' page.

- Every visit to the front page starts with the welcome question. The last answer is already filled in, so a returning visitor presses one button.
- On a phone or with a mouse, the last answer opens the matching site at once, with the opening film.
- Another choice in the menu on the home page opens that visitor's site with the film. A missing class or exam is asked first.
- Moving between pages, Back, a reload and direct links do not ask again. After an hour away the question comes back.

## 26 December 2026: the robotic school and the next generation look

The owner asked for a welcome question first and a 3D film opening, then for a realistic, robotic, more advanced theme for a school of the AI era.

- The first screen says "Welcome to Saurabh Eduverse" and asks who the visitor is, while a robot guide waves in a library of the future.
- The answer starts a film: past the robot, through a gate of light into the classroom, where the board becomes the visitor's home page. It can be skipped.
- A glowing atom core floats in the school gate, and the whole dark look takes its electric blue. The core is an original design: a nucleus with three electron orbits.
- Each home page has its own room as its main picture: classroom, exam room, teacher's room, parents' corner and library.
- New look on every page of the main app: deep navy panels with cut corners, lines of light, a new heading type. Dark is now the first look; the light look stays one tap away and is remembered.
- Visitors who asked for less motion or data saving get a picture and the page at once.
- On phones the language box no longer covers the name.

## 26 December 2026: everything back in view

The owner asked that everything that was there before stays, with only the theme changed.

- Every home page keeps its first choice and five main steps, then lists the whole site: all sections, Classes 1 to 12, board mocks, exams, official papers and the founder's message.
- The choice now reads School student and Competitive exam. JEE, NEET and CA Foundation stand under both.
- One full menu for every visitor: Home, Practice, Test, Exams, Live quiz, Games, NCERT, AURA, English, Eduverse Test, More. On a phone it stands under the header and slides sideways. A school student also gets every item of the earlier menu as a large button.
- More is the same full list for everybody, with every group open.
- Added to the list: Basic Maths, Basic Science, 3D shapes, the Class 10 maths book, UPSC practice, Daily quiz, Mega Quiz and the YouTube channel.
- The footer links are back for every visitor, and the first screen has a link to everything.

## Released 26 December 2026 (India time): advanced redesign, commit 2fb4f5e

**New**
- A first choice: school student, competitive exam student, teacher, parent or guest. The home page, menu, Practice and More then show only what fits (docs/VISITOR_CHOICE.md). The visitor, class and exam are picked from drop-down menus.
- Descriptions are two to four words, and More opens in sections.
- Class pages: choose a class, then a subject, then a chapter with its own practice.
- "What to revise next", from the student's own answers; retry wrong answers; results by chapter.
- Space Mission in 3D: orbits, true sizes, weight and drop tests, a time machine and a short quiz, in English and Hindi.
- The home page shows at once on slow phones.

**Changed**
- Question counts are gone from menus, lists, class pages and pickers.
- The home page has one main step and four more. Everything else is under More, then "See every section".
- One design for the header, phone bar, home, Practice, tests, exams, results, progress, library, news, Physics and Biology World, NIOS and competitions.
- The 3D library comes from this site, so 3D pages work where outside hosts are blocked.
- Clearer messages when E-Class or the AI cannot answer.

**Fixed**
- Brings back the AURA, NCERT, UPSC, World and Articles links and 17 games that left the live menus on 25 December 2026.
- Security: see SECURITY_AUDIT.md.
- Text contrast, form labels and keyboard focus.
- Sideways scrolling on Mega Quiz.

**Held back**
- The Class 6 Maths draft bank, because most of its marked answers were wrong.
