// Writes data/class-index.js: every class, subject and chapter with its number of questions.
// The class pages read this small file, so they open at once, before the 12 MB of question banks arrive.
// Run it after changing a question bank. With --check it only reports whether the file is up to date.
//   CHROME=/path/to/chrome BASE=http://127.0.0.1:8099 node qa/browser/class-index.mjs [--check]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
const file = path.resolve(import.meta.dirname, '../../data/class-index.js');
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
const page = await browser.newPage({ serviceWorkers: 'block' });
await page.goto(process.env.BASE || 'http://127.0.0.1:8099/');
await page.waitForFunction(() => window.loadBanks);
const out = await page.evaluate(async () => {
  await loadBanks();
  const classes = {}, qs = db.qs();
  for (const q of qs) {
    const m = /^Class (\d+)$/.exec(q.cls); if (!m) continue;
    const chapters = ((classes[m[1]] ||= {})[q.subj] ||= {});
    chapters[q.chap] = (chapters[q.chap] || 0) + 1;
  }
  return { total: qs.length, classes };
});
await browser.close();
const text = '/* Made by qa/browser/class-index.mjs from the question banks. Do not edit by hand. */\nwindow.CLASS_INDEX=' + JSON.stringify(out) + ';\n';
if (process.argv.includes('--check')) {
  const same = fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text;
  console.log(same ? 'class index is up to date' : 'class index is OUT OF DATE: run node qa/browser/class-index.mjs');
  process.exit(same ? 0 : 1);
}
fs.writeFileSync(file, text); console.log('wrote', file, text.length, 'bytes,', out.total, 'questions');
