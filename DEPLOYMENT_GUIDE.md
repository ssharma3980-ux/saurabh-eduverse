# Deployment guide

**Do not run this without the owner's yes.** A push to `hostinger` may go live by itself (seen once on 25 December 2026), but the release that day needed Deploy pressed in Hostinger, so always check.

## Before

1. Fetch all branches. If `hostinger` has moved since this branch was made, merge it in and test again.
2. Run every check in TESTING_REPORT.md.
3. Change the version name `V` in `sw.js`.
4. In Hostinger, confirm there is a file backup from today, and download `eduverse-data` and `eduverse-eclass`.
5. Compare tracked files on the server with `hostinger`. The Git deploy overwrites edits made on the server. This happened on 25 December 2026: a push for new games put an older home page back, and the AURA, NCERT, UPSC, World and Articles links and 17 games left the live menus. Their files are still on the server, and this branch brings the links back.

6. If the release adds a file that the server already has and `hostinger` does not, Git refuses the whole pull and the old site stays. First push a commit to `hostinger` that lists those files in `.gitignore`, check that it arrived, then release.

## Release

1. Merge the pull request into `hostinger`.
2. If it does not go live by itself, press Deploy in Hostinger, Advanced, Git. Files that Git does not know (docs/SERVER_ONLY_FILES.md) stay in place.

## Set the admin PIN

Admin pages are closed until this is done. Nobody but the owner should see or type the PIN.

1. In Hostinger's File Manager, open `eduverse-data` (beside `public_html`, not inside it).
2. Create `admin-setup.txt` with a random code of at least 12 characters.
3. On the site open Log in, then Admin, enter the code and choose a new PIN. The code file is removed by itself.

## After

- Open home, a class, one practice set, one test, E-Class, one game and Space Mission on a phone and on the smart board.
- Switch to Hindi and to dark.
- Open `/docs/SERVER_ONLY_FILES.md` and `/README.md`: both must be refused.
- Check that results open with the new PIN and not without it.

A staging copy is safer: a subdomain with its own web folder and its own `EDUVERSE_DATA_DIR` and `ECLASS_DATA_DIR`. It needs the owner's approval to create.
