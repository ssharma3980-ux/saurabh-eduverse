# Security audit

Reviewed on 25 December 2026: source code, tests on a local copy, and read-only checks of the hosting settings. No attack was run against the live site and no student data was opened. This file replaces the findings in AUDIT_REPORT.md.

## Fixed on this branch

| Severity | Finding | Fix | Test |
|---|---|---|---|
| Critical | A PIN check value was kept in the public code | Removed and refused for ever. The PIN is checked on the server only, stored as a strong hash in the private folder | results-api |
| High | Result pages opened when no private PIN was set | They stay closed until one is set | results-api |
| High | A link could make the X-ray mirror app load a script from any website | Outside script addresses are ignored | browser |
| Medium | A parent could link to a child without the child's code | The code is required | eclass-api |
| Medium | Two quick submissions counted as two quiz attempts | One attempt, enforced in the database | eclass-api |
| Medium | Practice points could be raised without limit | At most 10 points a day | eclass-api |
| Medium | Visitor limits could be reset by sending many requests | The limit file is locked and active limits are kept | results-api |
| Medium | Other websites could use the AI chatbot through their visitors | Refused; pictures also have a daily limit | chatbot-api |
| Medium | Clearing results deleted them | An archive copy is kept | results-api |
| Low | Developer files and old backups could be opened by address | Blocked in `.htaccess` | |

## Already sound

Passwords use PHP's `password_hash`; all database calls are prepared; session tokens are random and stored hashed; quiz keys are kept apart from the quizzes students can read; uploads are limited to PDF; pages send `nosniff`, frame, referrer and HTTPS headers.

## Open, for the owner to decide

1. **Teacher accounts.** Anyone can open a teacher account in E-Class. A teacher sees only their own classes, so no other class is exposed, but accounts are not verified. Option: owner approval.
2. **Scores from the browser.** Mega Quiz and the free practice pages mark in the browser, so a determined student can send a false score. Do not use them for prizes. IndianOil Quiz and E-Class quizzes are marked on the server.
3. **Mega Quiz host PIN.** It is in the page and only hides the host buttons.
4. **Visitor counter.** It counts what browsers report. Treat it as approximate.
5. **Old folders inside the web folder** (`ai-stage`, `repo-stage`, old home page backups). They are blocked from visitors; delete them when no longer needed.
6. **Email accounts in the main app** are saved on one device only. They keep progress and give no access to anything on the server.

## Changing the admin PIN

Do this with the release. See "Set the admin PIN" in DEPLOYMENT_GUIDE.md. The PIN is typed only by the owner, on the site's own page.
