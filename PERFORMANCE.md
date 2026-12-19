# Speed budget for saurbheduverse.in

The rule from Saurabh Sir: every page opens and every tap answers in under one second,
on an ordinary Android phone and on a classroom smart board, without losing the premium look.
Check every change against the numbers below before it goes live.

## Targets (Google PageSpeed Insights, mobile, https://pagespeed.web.dev)

| Measure | Budget | Home page, 18 Dec 2026 (before → after) |
| --- | --- | --- |
| Performance score | 85 or more | 61 → 85 |
| Layout shift (CLS) | under 0.05 | 1.005 → 0 |
| Total blocking time | under 200 ms | 70 → 50 ms |
| Largest paint (LCP) | under 2.5 s (goal) | 3.8 → 4.0 s on slow 4G (limited by the 300 KB home page download) |
| Desktop score | 90 or more | 96 (LCP 0.8 s, CLS 0) |
| Bytes on first visit | under 1.6 MB | 2.93 MB → no longer flagged (hidden 2–3 MB video removed) |

## Per-page limits

- `index.html`: keep it under 200 KB raw (it is 140 KB). It is downloaded on every visit (`no-cache`), so new code goes in a file,
  not inline. The app code is in `assets/app/*.js`, loaded by plain `<script src>` tags in the same order as before.
  Files in `assets/app/` are `no-cache` and network-first in the service worker, so edits show at once (no `?v=` bump needed);
  unchanged files cost only a tiny 304 check, and Chrome reuses its compiled copy.
- New big features belong in their own file under `assets/` or `data/`, loaded when that section opens.
- Any one script that runs on page load: under 150 KB. Question banks stay in `data/` and load lazily (`loadBanks`).
- Pictures: WebP, no wider than twice the size they are shown at; anything below the first screen gets `loading="lazy"`.
- Videos: never start downloading a video that is not on screen (`setupHero` checks `v.isConnected`).
- Fonts: served from `assets/fonts/` (copies of the Google files). Do not add new Google Fonts `<link>`s to the home page;
  load extra fonts only when the section that needs them opens (as Religion does).
- Other pages: since Dec 19, 56 pages load their Google fonts from `assets/fonts/g/<hash>.css` (latin, latin-ext,
  devanagari, gujarati files only; kept a year). A new page should link one of those CSS files, not fonts.googleapis.com.
- Pages that fill their content with a script (Game Zone, tests hub, worksheets, exam library, pre-board, basic maths
  and science) carry the `se-noshift` gate so nothing jumps while they load. 3D Labs code lives in `lab/app.js?v=<hash>`
  (change the hash when the file changes, because the lab's own offline worker keeps old copies).

## Animations (phones and smart boards)

- Animate only `transform` and `opacity`. Moving `background-position`, `box-shadow`, `top/bottom`, `width/height`
  or `filter` repaints the area every frame, which is what makes 4K smart boards stutter.
  The hero shine (`.hs-sweep`, `.hs-logo:after`) and sparkles (`.hs-sp i`) show how to get the same look on the GPU.
- Keep `@media (prefers-reduced-motion:reduce)` switches for every looping animation.

## No jumping while loading

- The page stays hidden under the splash until the first full draw (`html.se-ready`, added on DOMContentLoaded,
  with a 4-second fail-safe). Anything that changes size after that must reserve its space first
  (fixed `width`/`height` or `aspect-ratio` on images and cards).

## Smart boards

- Test at 1920×1080 and 3840×2160 with touch, and on an older Chrome (80–90): give a fallback for newer CSS
  (the hero sparkles use `@supports (container-type:inline-size)` and fall back to the old animation).
- Keep tap targets at least 44 px.

## How to check a page yourself

Open any page with `?perf=1` at the end of the address (for example `https://saurbheduverse.in/?perf=1`).
A small panel shows first paint, largest paint, layout shifts with the element that moved, long tasks,
and how many milliseconds each tap took. Nothing is sent anywhere; without `?perf=1` the panel never loads.

## Deploying

Hostinger's Git deploy resets tracked files, so never edit tracked files on the server: commit to the
`hostinger` branch, bump `?v=` on changed scripts (the service worker caches them), then deploy.
