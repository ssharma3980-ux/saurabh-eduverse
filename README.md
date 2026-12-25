# Saurabh Eduverse
*Practice Smarter. Learn Better. Achieve More.*

Practice platform for Class 1–12 and competitive exams, with a Language Learning Hub, Live Quiz, daily goals and badges.

Built by Saurabh Sharma, PGT Physics.

Live site: https://saurbheduverse.in/ (also mirrored at https://ssharma3980-ux.github.io/saurabh-eduverse/)

This is a static site (`index.html` + `media/`). Progress is saved in each visitor's browser. AI lessons, phone OTP and live phone join need extra server setup and show as "Not configured" here.

## Adding a new game
1. Put the game in `games/class-<N>/<game-name>/index.html` with an 800×500 `thumbnail.webp` next to it.
2. Add one line for it in `games/catalog.js`.

The Game Zone reads `games/catalog.js` directly, so the game shows up on the site as soon as this is pushed.

## Eduverse MyPath
`mypath/` is the MyPath home page. Each lesson has its own folder, such as `mypath/class-7-circuits/`. Lesson text, hints and answers are in the data lists at the top of its script. It is linked from More (`CAT` in `assets/app/home.js`).

## Search and sharing
`sitemap.xml` lists the home page and every game. To get the site on Google, add it in Google Search Console and submit `sitemap.xml`. Links shared on WhatsApp and other apps show `media/share.jpg`.

## For developers
Start with [PROJECT_STATUS.md](PROJECT_STATUS.md) and [CHECKPOINT.md](CHECKPOINT.md). Design and structure: [ARCHITECTURE.md](ARCHITECTURE.md). Checks: [TESTING_REPORT.md](TESTING_REPORT.md). Release and undo: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md), [ROLLBACK_GUIDE.md](ROLLBACK_GUIDE.md).
