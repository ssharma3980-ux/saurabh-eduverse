# API

JSON in and out. Calls from other websites are refused, apart from the GitHub Pages copy where noted. Limits are per visitor address.

| Address | Method | Use | Access |
|---|---|---|---|
| `/api/admin-check.php` | POST `{action:"check"}` | Is the PIN right? | header `X-Admin-PIN`; 8 wrong tries lock for 15 minutes |
| same | POST `{action:"set", pin, code?}` | Set a new PIN (8 to 72 characters) | current PIN, or the one-time code |
| `/api/quiz-results.php` | POST result | Save a competition result | public, limited |
| same | GET | Read results | PIN |
| same | GET `?action=clear` with `X-Confirm: yes` | Archive and clear | PIN |
| `/api/test-results.php` | POST | Save a personality test result | public, limited |
| `/api/norms.php` | GET | Norms for those tests | public |
| `/api/recalibrate.php` | server task | Rebuild the norms | server only |
| `/api/io-quiz.php` | POST `{action}` | Start, answer and submit the IndianOil quiz; marked on the server | public, limited |
| `/api/school-enquiry.php` | POST | School package form; with `from: "site"` the enquiry form of the whole site | public, 5 an hour |
| `/api/quiz-results.php?list=enquiries` | GET | Read the enquiries | PIN |
| `/api/chatbot.php?op=` | GET `health`; POST `chat`, `compare`, `image` | AI chatbot | this site; 20, 10 and 5 a minute, 60 pictures a day |
| `/api/aura.php`, `/api/aura-voice.php` | POST | AURA teacher, text and voice | this site, limited |
| `/counter.php` | GET, POST | Approximate visitor count | public |

## E-Class: `POST /api/eclass.php?op=<op>`

The session token goes in the body as `tok`. `eclass-cors.php` is the same service for the GitHub Pages copy.

| op | Use | Who |
|---|---|---|
| ping, session | Service check, current user | anyone |
| signup, login, logout | Accounts; 10 wrong logins lock for 15 minutes | anyone |
| public_ai | AI Learning Lab, 25 an hour | this site |
| list, insert, update, remove | Class records, checked by role and class | signed in |
| rpc `create_class`, `regen_class_key`, `create_quiz` | Manage a class | its teacher |
| rpc `join_class`, `submit_quiz`, `my_attempts` | Take part | student |
| rpc `link_child`, `parent_report` | Follow a child, with the child's code | parent |
| rpc `class_leaderboard` | Points | the class |
| room_get, room_set, board_push | Live room and board | the class |
| pdf_upload, pdf_get, pdf_delete | Lesson PDFs | teacher adds, class reads |
| tutor | AI tutor | signed in, limited |

Errors: `{error: "…"}` with 400, 401, 403, 404, 405, 429 or 503.
