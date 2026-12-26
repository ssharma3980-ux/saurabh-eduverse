// Takes the still pictures of the 3D school that stand in /school: the first view (wide and tall) and one room for each kind of visitor.
// Run it after changing assets/app/school-3d.js, then turn the PNG files into WebP (quality 80) with any image tool.
// Usage: BASE=http://127.0.0.1:8099 CHROME=/path/to/chrome OUT=/tmp/stills node qa/browser/school-stills.mjs
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://127.0.0.1:8099', OUT = process.env.OUT || '/tmp/stills';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ROOMS = { school: ['Welcome', [1.5, 2.6, -17.2], [-.9, 2, -30]], teacher: ['Welcome', [-3.6, 2.5, -18.6], [1.1, 2.2, -30]], parent: ['Welcome', [1.6, 2.4, -18.4], [-1.7, 1.9, -30]], guest: ['Welcome', [.4, 2.3, -16.9], [-.2, 2.8, -30]] };
async function page(w, h) { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.route('**/still', r => r.fulfill({ contentType: 'text/html', body: '<link rel="stylesheet" href="/assets/design.css"><body style="margin:0"><canvas id="c" style="width:100vw;height:100vh;display:block"></canvas>' })); await p.goto(BASE + '/still'); await p.evaluate(async () => { const m = await import('/assets/app/school-3d.js'); await document.fonts.load('700 40px "Playfair Display"'); window.S = m.make(document.getElementById('c'), { force: 1 }); }); return p; }
for (const [n, w, h] of [['start', 1600, 900], ['start-m', 780, 1560]]) { const p = await page(w, h); await p.evaluate(() => S.still(0)); await p.screenshot({ path: `${OUT}/${n}.png`, timeout: 90000 }); await p.close(); }
const p = await page(960, 600); for (const [r, [t, e, l]] of Object.entries(ROOMS)) { await p.evaluate(a => S.view(...a), [r, t, e, l]); await p.screenshot({ path: `${OUT}/${r}.png`, timeout: 90000 }); }
await b.close(); console.log('Stills are in ' + OUT);
