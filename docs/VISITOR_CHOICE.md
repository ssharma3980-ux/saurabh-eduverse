# The first choice: a site that fits the visitor

**Why.** The owner found the site confusing: too much on every page, and question counts everywhere. A visitor should say once who they are and then see only what fits. The look stays classic and premium.

## Who

| Choice | Home page | Main step | Menu on the phone |
|---|---|---|---|
| School student | Asks the class once, then the class | Practise a chapter | Home, Practice, Test, Games, More |
| Competitive exam student | Asks the exam once, then its mock tests and practice | Mock test | Home, Exams, Practice, Progress, More |
| Teacher | Classroom tools and a class to teach | Start a live quiz | Home, Quiz, Test, Practice, More |
| Parent | Asks the child's class once | Practise with your child | Home, Practice, Progress, Games, More |
| Guest | A few things to try, and who made the site | 3D science museum | Home, Practice, Games, 3D World, More |

## Rules

1. A first visit to the home page shows the five choices and nothing else to pick from. All five fit on one phone screen.
2. The choice is remembered on the device and can be changed from the top of the home and More pages, the footer and the account menu.
3. A home page has one main step and four more. A guest does not get everything either.
4. More shows what fits the choice. One link there opens every section (`?go=all`), so nothing is lost.
5. A direct link still opens for someone who has not chosen, with the full menu. Search engines read the same pages as before.
6. No page, menu or picker says how many questions the site holds. Numbers stay only where they help the visitor: the length of their own quiz, the pattern of an official paper, their own score, progress and badges.
7. The choice tidies what is shown. It is **not** a login and protects nothing; teacher and admin rules are unchanged.
8. The choice screen is in English, Hindi and Gujarati. The home pages are in English and Hindi, like the rest of the app.

## Links

`?go=start` shows the choice. `?who=school&c=8`, `?who=exam`, `?who=teacher`, `?who=parent&c=4` and `?who=guest` make it, for example from a school notice.

## Where

`assets/app/who.js` (choice, homes, menus, More), the last part of `assets/design.css`, and the early copy in `index.html`. Saved as `se_who`, `se_goal` and `se_cls`. Checked by `qa/browser/who.mjs`.
