# The first choice: a site that fits the visitor

**Why.** The owner found the site confusing: too much on every page, and question counts everywhere. A visitor says once who they are and the home page opens with what fits. On 26 December 2026 he decided: ask first, then show each visitor only what suits them, and show the whole site only to a guest.

## Who

| Choice | Home page | Main step | Menu on the phone |
|---|---|---|---|
| School student | The class (or JEE, NEET, CA Foundation), Eduverse MyPath, tools for that class | Practise a chapter | Home, Practice, Quiz, Games, More |
| Competitive exam student | The exam, its papers and other exams | Mock test | Home, Exams, Test, Quiz, More |
| Teacher | Classroom tools, teaching exams, subject strengthening | Start a live quiz | Home, Test, Quiz, Practice, More |
| Parent | The child's class, progress, Eduverse MyPath | Practise with your child | Home, Practice, Progress, Games, More |
| Guest | Everything | 3D science museum | Home, Practice, Quiz, Games, More |

## Rules

1. A first visit to the home page shows one drop-down menu with the five choices, a second one for the class or exam when it is needed, and a Start button. All of it fits on one phone screen.
2. The choice is remembered on the device and can be changed from the drop-down menus at the top of the home and More pages, the footer and the account menu.
3. A home page opens with one main step and a few more, then "More for you": the tiles listed for that visitor in `SEE` in `who.js`. Some appear only for certain classes. A guest gets the full list of sections, classes, mocks, exams and official papers.
4. The menu, the phone bar, More and the footer follow the same choice. Each filtered page has one link to see the whole site as a guest.
5. A direct link still opens for someone who has not chosen, with the full menu. Search engines read the same pages as before.
6. No page, menu or picker says how many questions the site holds. Numbers stay only where they help the visitor: the length of their own quiz, the pattern of an official paper, their own score, progress and badges.
7. The choice only tidies what is shown; a shared link to any page still opens. It is **not** a login and protects nothing; teacher and admin rules are unchanged.
8. The choice screen is in English, Hindi and Gujarati. The home pages are in English and Hindi, like the rest of the app.

## Links

`?go=start` shows the choice. `?who=school&c=8`, `?who=school&g=jee`, `?who=exam&g=ssc`, `?who=teacher`, `?who=parent&c=4` and `?who=guest` make it, for example from a school notice.

## Where

`assets/app/who.js` (choice, homes, menus, More), the last part of `assets/design.css`, and the early copy in `index.html`. Saved as `se_who`, `se_goal`, `se_cls` and `se_sg` (the exam a school student chose). Checked by `qa/browser/who.mjs`.
