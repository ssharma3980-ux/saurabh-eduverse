# The first choice: a site that fits the visitor

**Why.** The owner found the site confusing: too much on every page, and question counts everywhere. A visitor says once who they are and the home page opens with what fits. On 26 December 2026 he decided: ask first, then show each visitor only what suits them, and show the whole site only to a guest.

## Who

| Choice | Home page | Main step | Menu on the phone |
|---|---|---|---|
| School student | The class (Class 11 and 12 with the stream; or JEE, NEET, CA Foundation), Eduverse MyPath, tools for that class | Practise a chapter | Home, Practice, Quiz, Games, More |
| Competitive exam student | The exam, its papers and other exams | Mock test | Home, Exams, Test, Quiz, More |
| Teacher | Classroom tools, teaching exams, subject strengthening | Start a live quiz | Home, Test, Quiz, Practice, More |
| Parent | The child's class, progress, Eduverse MyPath | Practise with your child | Home, Practice, Progress, Games, More |
| Guest | Everything | 3D science museum | Home, Practice, Quiz, Games, More |

## Rules

1. Every visit to the front page starts with "Welcome to Saurabh Eduverse" and the question "Who are you?", in front of the robot guide and the school, and nothing else. It shows one drop-down menu with the five choices, a second one for the class or exam when it is needed, for Class 11 and 12 a third for the stream (Science, Commerce, History) and for Science a fourth (PCM or PCB), and the button "Enter the school". All of it fits on one phone screen.
2. The answer opens the site that fits. By touch or mouse the last answer opens it at once; with the keyboard, where the arrow keys move through the answers, the button does. A returning visitor finds the last answer filled in and only presses the button.
   - A visit lasts as long as the tab, or until an hour away. Moving between pages, Back and a reload do not ask again. A direct link (`?go=`, `?who=`) counts as in.
   - The drop-down menus at the top of the home and More pages open another visitor's site at once, with the film. If the class or exam is not known yet, the question asks for it first and the earlier choice stays until it is answered. The footer and the account menu also lead to the question.
3. A home page opens with one main step, a wide card for AURA, the AI teacher, and a few more doors, then "More for you": the tiles listed for that visitor in `SEE` in `who.js`. Some appear only for certain classes. A guest gets the full list of sections, classes, mocks, exams and official papers.
4. The menu, the phone bar, More and the footer follow the same choice. So do the lists inside Exams, Practice, Test, Live quiz, Library and full-length tests (`HOME.fits()` in `fits.js`), and the Game Zone, worksheets, exam library and the footer of the separate pages (`assets/fit.js`, `assets/brand.js`; `?all=1` shows everything there). PCM works like JEE and PCB like NEET, plus the school class. Each filtered page has one link to see the whole site as a guest.
5. A direct link still opens for someone who has not chosen, with the full menu. Search engines read the same pages as before.
6. No page, menu or picker says how many questions the site holds. Numbers stay only where they help the visitor: the length of their own quiz, the pattern of an official paper, their own score, progress and badges.
7. The choice only tidies what is shown; a shared link to any page still opens. It is **not** a login and protects nothing; teacher and admin rules are unchanged.
8. The choice screen is in English, Hindi and Gujarati. The home pages are in English and Hindi, like the rest of the app.

## The opening film

- A robot guide waves in a library of the future while the question is asked. The answer starts a walk of about five seconds: past the robot, through the glowing atom core that floats in the gate, along a corridor of light, into the classroom, where the board fills the screen. On it the logo appears in a glowing ring with "Welcome to Saurabh Eduverse", the visitor's choice and up to four things that wait inside (`HOME.ahead()`). It stays for about two seconds. The home page is ready underneath from the start.
- Skip, Escape and Back end it. It plays when the question is answered and when another visitor is chosen in the menu on the home page, there with a quicker wave.
- The picture that shows first is the film's first frame. The film loads after the page, in a wide and a tall version, and not with reduced motion, data saving or a 2G network. There the page simply opens. If the film is late, the visitor waits at most 2.5 seconds.
- The robot, the school and the rooms are our own 3D scene: `tools/film/school.py` (Blender) draws the frames and `tools/film/make.sh` turns them into the files in `school/`. No outside models, pictures or AI video.

## The look

Panels cut at two corners like the robot's shell, thin lines of light, and Rajdhani for headings in English and Hindi. Light is the first look for a new visitor; the button in the header changes to dark and the choice is kept. In the dark look the accent is the electric blue of the atom core, on deep navy, with small copper lights; the light look keeps gold. Colours are the variables in `index.html` and `assets/design.css`. Browsers without `corner-shape` show round corners.

## Side menu, page ending and enquiries

- The button at the left of the header opens the side menu. Its groups come from the same lists as the More page, so it never shows a student what does not fit; a guest sees the groups Schools, Teachers, Students and Parents. The page ending uses the same groups.
- The enquiry form opens from the menu, the page ending, the guest slider and the Contact page, and stands alone at `/enquire/`. It sends to `api/school-enquiry.php`; the admin page lists the enquiries behind the PIN.
- An exam saved on the device counts only for an exam student, or for a school student who picked JEE, NEET or CA Foundation.

## Links

`?go=start` shows the choice. `?who=school&c=8`, `?who=school&g=jee`, `?who=exam&g=ssc`, `?who=teacher`, `?who=parent&c=4` and `?who=guest` make it, for example from a school notice.

## Where

`assets/app/who.js` (choice, homes, menus, More), `assets/app/fits.js` (what fits the choice), `assets/fit.js` (the same for the separate pages), `assets/app/opening.js` (the opening film), `assets/app/side.js` (side menu, slider, page ending), `assets/enquiry.js` (enquiry form), the last part of `assets/design.css`, and the early copy in `index.html`. Saved on the device as `se_who`, `se_goal`, `se_cls`, `se_st` (stream: pcm, pcb, com, arts) and `se_sg` (the exam a school student chose), and in the tab as `se_in` (when the visit was last active). Checked by `qa/browser/who.mjs` and `qa/browser/opening.mjs`.
