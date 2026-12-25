# Security audit

Reviewed on 25 December 2026: source code, tests on a local copy, and read-only checks of the hosting settings. No attack was run against the live site and no student data was opened. This file replaces the findings in AUDIT_REPORT.md.

## Fixed on this branch

This repository is public and the live site gets these fixes only at release, so this list names the areas and not the way each fault worked. Each fix has a test unless noted.

| Severity | Area | Now | Test |
|---|---|---|---|
| Critical | Admin PIN | Checked on the server only and stored as a strong hash in the private folder. The old value is refused for ever | results-api |
| High | Result pages | Closed until a private PIN is set | results-api |
| High | X-ray mirror app | Loads scripts from this site only | browser |
| Medium | E-Class parent, quiz and points rules | Checked fully on the server | eclass-api |
| Medium | Visitor limits | Cannot be reset by a visitor | results-api |
| Medium | AI chatbot | Answers this site only, with a daily picture limit | chatbot-api |
| Medium | Clearing results | Keeps an archive | results-api |
| Low | Developer files and old backups | Blocked in `.htaccess` | not automatic |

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
