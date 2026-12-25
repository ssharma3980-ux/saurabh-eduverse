# Rollback guide

The release changes files only. No table is changed, so going back does not touch student data.

1. **Note the commit** that is live before the release. Before the release of 26 December 2026 it was `ac9bf73` on `hostinger`.
2. **Go back:** make a new commit on `hostinger` that undoes the merge (`git revert -m 1 <merge>`), push, and deploy. Do not rewrite the branch's history. The release took over 68 pages that only the server had (AURA, NCERT, UPSC, Articles and others), and undoing it would delete them. So before you commit the revert, run `git checkout 662c846 -- <those paths>`; the paths are the ones the commit "List server-only pages…" added to `.gitignore`.
3. **Change `V` in `sw.js` again**, or phones keep showing the withdrawn version.
4. **If Git cannot help:** Hostinger, Files, Backups, restore `public_html` only. Do not restore `eduverse-data` or `eduverse-eclass`, or newer results are lost.
5. Check home, one practice set, E-Class login and one game.

Going back also brings back the old admin PIN check. If the release is withdrawn for long, bring the security commits back on their own first: "Close admin access until a private PIN is set…" and "Refuse other websites on the chatbot API…".
