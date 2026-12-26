// Accessibility rules (WCAG 2.2 A and AA) on the main views and pages, light and dark, at phone size.
// Usage: AXE=/path/to/axe.min.js BASE=http://127.0.0.1:8099 CHROME=/path/to/chrome node qa/browser/axe.mjs
import { chromium } from 'playwright'; import { readFileSync } from 'node:fs';
const src = readFileSync(process.env.AXE, 'utf8'), BASE = process.env.BASE || 'http://127.0.0.1:8099';
const views = ['start', 'home', 'practice', 'exams', 'progress', 'library', 'games', 'more', 'login', 'tseries', 'news', 'physics', 'biology', 'nios', 'langhub', 'compete', 'test', 'live', 'english', 'achieve', 'words', 'faith', 'kaushal', 'tutor'].map(v => ['/', `go('${v}')`]).concat([['/', 'openClass(8)'], ['/', "go('all')"], ['/?who=school', ''], ['/?who=school&c=8', ''], ['/?who=school&c=8', "go('more')"], ['/?who=school&c=8', "go('practice')"], ['/?who=exam', ''], ['/?who=exam&g=ssc', "go('practice')"], ['/?who=exam', "chooseGoal('ssc')"], ['/?who=teacher', ''], ['/?who=parent&c=4', ''], ['/?who=guest', ''], ['/?who=guest', 'sideMenu()'], ['/?who=guest', "enquire('school')"], ['/', "openClass(10,'Science')"]]);
const pages = ['space-mission', 'ai-learning-lab', 'eclass', 'upsc', 'board-decoder/science', 'worksheets', 'chatbot', 'practice/basic-maths', 'practice/basic-science', 'practice/3d-shapes', 'personality', 'preboard', 'articles', 'exam-library', 'privacy', 'terms', 'lab', 'tests', 'mypath', 'mypath/class-7-circuits', 'enquire'].map(p => [`/${p}/`]);
const jobs = ['light', 'dark'].flatMap(t => [...views, ...pages].map(x => [t, ...x])); let bad = 0;
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
await Promise.all([1, 2, 3, 4, 5].map(async () => {
  for (let j; (j = jobs.shift());) {
    const [theme, url, act] = j, c = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', bypassCSP: true }), g = await c.newPage(); await g.addInitScript(t => localStorage.setItem('se_theme', JSON.stringify(t)), theme);
    try {
      await g.goto(BASE + url, { timeout: 25000 }); if (/^\/(\?|$)/.test(url)) await g.waitForFunction(() => !window.__seHold && window.HOME); if (act) await g.evaluate(a => (0, eval)(a), act); await g.evaluate(() => document.querySelectorAll('#app .ds-menus details').forEach(d => { d.removeAttribute('name'); d.open = true; })); await g.waitForTimeout(900); await g.evaluate(src);
      // Labels of switched-off 3D models are faded on purpose
      const r = await g.evaluate(() => axe.run({ include: [['html']], exclude: [['.vbox.off']] }, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }));
      for (const v of r.violations) { bad += v.nodes.length; console.log(theme, url, act || '', v.id, v.nodes.length, v.nodes[0].target.join(' ').slice(0, 100)); }
    } catch (e) { bad++; console.log(theme, url, act || '', String(e.message).slice(0, 120)); }
    await c.close();
  }
}));
await b.close(); console.log(bad ? `accessibility: ${bad} problems` : 'accessibility: no problems found'); process.exit(bad ? 1 : 0);
