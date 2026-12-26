# Architecture

A static site with a small PHP API, on Hostinger shared hosting (LiteSpeed, PHP 8.3). There is no build step.

```
Browser ── index.html + assets/app/*.js      the main app (one page, ?go=<view>)
        ── practice/, games/, lab/, upsc/ …  separate pages, each complete in its folder
        ── sw.js                             offline copy
        └─ /api/*.php ── ../eduverse-data/     private JSON files
                      ── ../eduverse-eclass/   E-Class SQLite database
                      ── ../private/           AI keys
                      └─ AI providers
```

Private folders are beside the public web folder, never inside it.

## Main app

- Files load in the order given in `index.html`. They share plain global functions:
  `V.<view>()` returns the HTML of a view, `go(view)` opens it, `render()` draws, `store` is localStorage (`se_` prefix), `db` reads questions and attempts, `esc()` must wrap any text from people or files.
- `core.js` holds the engine. `home.js` holds the menu, class and Practice pages. `who.js` holds the first choice, the five home pages, their menus and More; it loads after `home.js` and uses its `HOME.kit`. `opening.js` plays the 3D school after the first choice and loads `school-3d.js` (three.js) only when needed. `learn.js` holds revision, progress, results and tests. `pages.js` holds news, library, exams, competitions and NIOS. `home-worlds.js` holds Physics and Biology World, Kaushal and Religion.
- `assets/design.css` is the design layer (`.ds-…`). Colours are variables in `index.html` and `design.css`, with a dark set under `[data-theme=dark]`.
- Languages: English is the default; `uxHi()` is true for Hindi. Every new text needs both.

## Questions

Banks in `data/` add arrays to the page. `loadBanks()` fetches them when first needed (about 12 MB), so the home and class pages use `data/class-index.js`, a small list of chapters and counts. Rebuild it after changing a bank.

## First view

`index.html` holds a ready copy of the header and the top of the home page. New English visitors see it before the scripts arrive, and a tap made early is carried out later. `qa/browser/early-home.mjs` refreshes the copy.

## Freshness

Scripts and styles carry `?v=<hash>`, refreshed by `tools/stamp.mjs`. `sw.js` has a version name that must change with each release.

## Server

- `api/se-lib.php`: private folder, allowed sites, visitor limits, admin PIN.
- `api/eclass.php`: E-Class accounts, classes, quizzes, board and tutor.
- Everything else is one file per job (API_DOCUMENTATION.md).

## Branches

`main` is the GitHub Pages copy. `hostinger` is the live site. Work happens on `update/opus-advanced-redesign`.
