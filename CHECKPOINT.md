# Continuation checkpoint

Branch `update/opus-advanced-redesign`. Read PROJECT_STATUS.md first, then this.

**Rules that hold:** no direct commits to `main`; no merge or release without the owner's yes; a push to `hostinger` may go live by itself, so treat it as a release; fetch before pushing, because other sessions work here too; keep addresses and existing content; nothing the site offers may be hidden from any visitor, only the order changes with the choice; no secrets or student data in Git; never change questions silently.

**After a change**
1. Changed a script or style: `node tools/stamp.mjs`
2. Changed a question bank: `node qa/browser/class-index.mjs`
3. Changed the menu or the top of the home page: `node qa/browser/early-home.mjs`
4. Run the checks in TESTING_REPORT.md

**Known small fault:** 20 Chemistry questions for Class 11 carry the class as a number and do not show under Class 11.

**Next, in order**
0. The owner reads enquiries in the admin page, so the admin PIN is needed for that too. Other social addresses than YouTube are not known; add them to `index.html` and `assets/brand.js` when the owner gives them.
1. The new admin PIN is still the owner's to set.
2. Test on a real phone, a smart board, Safari and Firefox.
3. Bring the server-only games and folders into Git where size allows.
4. Teacher review of the questions marked as drafts; correct or drop the Class 6 Maths draft bank.
5. More questions for Classes 1 to 5.
6. Approval for teacher accounts in E-Class, if the owner wants it.
7. Small clean-ups: unused `.gan` styles in core.js, `pwTrText_old` and `pwDots` in home-worlds.js, Hindi for the Live Quiz set-up page, outside pictures in a few old pages.
