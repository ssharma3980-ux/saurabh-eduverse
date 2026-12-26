# Data and storage

No migration is needed for this release. Existing files and tables are read as they are.

## E-Class (SQLite, `../eduverse-eclass/eclass.sqlite`)

| Table | Columns | Use |
|---|---|---|
| users | id, email (unique), pw (hash), role, name, created_at | teacher, student or parent |
| sessions | tok (hash), user_id, created_at | valid for 30 days |
| fails | k, at | counts for visitor limits, kept for a day |
| rows | tbl, id, class_id, member_id, student_id, teacher_id, quiz_id, parent_id, data (JSON) | all class records |
| board | seq, class_id, k, data (JSON) | drawing strokes of the live board |

`rows` has an index for each id column. `tbl` is one of: classes, members, quizzes, quiz_keys, attempts, practice, activity, notices, parent_links, pdfs, room.
`eclass/schema.sql` describes the same records for Supabase, which is not in use.

## Private files (`../eduverse-data/`)

| File | Content |
|---|---|
| admin.pin | hash of the admin PIN |
| admin-setup.txt | one-time code to set the PIN, removed after use |
| quiz-results.jsonl, quiz-results-cleared-*.jsonl | competition results, one per line, and archives |
| test-results.jsonl, norms.json, item-review.json | personality test results and the norms made from them |
| school-enquiries.jsonl | messages from the school form and the enquiry form: number, name, city, subject, role, institute, message, time |
| io-bank.json, io-tests.json, io-attempts/ | IndianOil quiz questions, tests and open attempts |
| rate-*.json, mail-count.json | limits |

These hold personal details. Never copy them into the repository.

## Browser (localStorage, prefix `se_`)

`lang`, `theme`, `cls` (chosen class), `attempts` (each with its answers), `bm` (bookmarks), `user`, and small marks for one-time updates. Clearing the browser clears progress.

## Questions (`data/*.js`)

`id, cls, subj, chap, diff, lang, q, o[4], a (0 to 3), ex, status, src`
