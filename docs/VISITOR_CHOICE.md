# The first choice: a site that fits the visitor

**Why.** The owner found the site confusing: too much on every page, and question counts everywhere. A visitor says once who they are and the home page opens with what fits. After seeing the first version, he asked that everything that was there before stays in view and only the theme changes. So the choice decides what comes **first**; it hides nothing.

## Who

| Choice | Home page | Main step | Menu on the phone |
|---|---|---|---|
| School student | The class, or JEE, NEET or CA Foundation (they stand under both kinds of student) | Practise a chapter | Home, Practice, Quiz, Games, More |
| Competitive exam student | The exam, with a menu of its papers | Mock test | Home, Exams, Quiz, Games, More |
| Teacher | Classroom tools; a menu opens any class | Start a live quiz | Home, Practice, Quiz, Games, More |
| Parent | The child's class | Practise with your child | Home, Practice, Quiz, Games, More |
| Guest | A few things to try, and who made the site | 3D science museum | Home, Practice, Quiz, Games, More |

## Rules

1. A first visit to the home page shows one drop-down menu with the five choices, a second one for the class or exam when it is needed, and a Start button. All of it fits on one phone screen.
2. The choice is remembered on the device and can be changed from the drop-down menus at the top of the home and More pages, the footer and the account menu.
3. A home page opens with one main step and four more; a school student gets eight more, so that every item of the earlier menu is there. Below them stands everything on the site: all sections, Classes 1 to 12, board mocks, exams, official papers and the founder's message. Descriptions are two to four words.
4. The menu on a computer is the same for everybody and has eleven entries. On a phone it stands under the header and slides sideways. More holds the same full list. Sections stand open; a visitor may close one. The first screen has a link to everything (`?go=all`) for someone who does not want to choose.
5. A direct link still opens for someone who has not chosen, with the full menu. Search engines read the same pages as before.
6. No page, menu or picker says how many questions the site holds. Numbers stay only where they help the visitor: the length of their own quiz, the pattern of an official paper, their own score, progress and badges.
7. The choice only orders what is shown. It is **not** a login and protects nothing; teacher and admin rules are unchanged.
8. The choice screen is in English, Hindi and Gujarati. The home pages are in English and Hindi, like the rest of the app.

## Links

`?go=start` shows the choice. `?who=school&c=8`, `?who=school&g=jee`, `?who=exam&g=ssc`, `?who=teacher`, `?who=parent&c=4` and `?who=guest` make it, for example from a school notice.

## Where

`assets/app/who.js` (choice, homes, menus, More), the last part of `assets/design.css`, and the early copy in `index.html`. Saved as `se_who`, `se_goal`, `se_cls` and `se_sg` (the exam a school student chose). Checked by `qa/browser/who.mjs`.
