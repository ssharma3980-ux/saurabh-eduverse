# Technical decisions

1. **Keep static pages and PHP; no framework.** The host is shared hosting without Node, and about 200 pages and games already work this way. A rewrite would risk addresses, offline use and content for no gain a student would notice.
2. **Start from the live branch, not `main`.** The live site was ahead of GitHub. Building on `main` would have removed the premium design layer, Privacy and Terms, and the speed work.
3. **One design layer.** The new pages share `assets/design.css` instead of adding another set of styles. Old home code was removed once nothing used it.
4. **A class index instead of all banks.** Class pages need names and counts, not 12 MB of questions.
5. **A ready copy of the first view.** The app draws the page itself, which kept slow phones on a splash screen for about 3.7 seconds. The copy brings that to about 1.6 without changing the app.
6. **Admin fails closed.** With no private PIN, admin pages stay shut. A PIN that was once public can never work again.
7. **SQLite and JSON files stay.** They suit one school's traffic and need no database password. Move E-Class to MySQL if many schools use it at the same time.
8. **3D library on this site.** Schools often block outside script hosts, and a self-hosted copy cannot be changed by others.
9. **Questions are never edited silently.** The faulty draft bank is held back, not corrected. Review labels stay.
10. **No payments, no new accounts with outside services, no new AI features without a real service behind them.**
11. **A first choice instead of one page for everyone.** It is stored on the device and only changes what is shown, so addresses, search and logins work as before. Someone who follows a direct link is not stopped by it.
12. **The opening is a film, and an extra, never a gate.** The first version drew the school live in the browser and did not look real enough. The film is rendered once in Blender, so it looks the same on a phone and a smart board and needs no 3D there. The home page is rendered under it, the film loads after the page, and any fault, slow file or reduced motion leads straight to the page.
13. **Light is the first look.** The owner asked for it on 26 December 2026. It is also clearer in a sunlit classroom. The dark look stays one tap away and is remembered. A page's look comes from the saved choice (`se_theme`), never from the phone's own dark mode.
14. **An atom core of our own.** The owner asked for the feel of a film hero's reactor. That design belongs to its studio, so the site uses its own symbol, a nucleus with three orbits, which also suits a science school. No film name, badge or suit appears.
