// Prints which labels every step of every scene shows, as JSON. Used to make and to check topics/parts.json:
//   node tests/parts.js > topics/parts.json
// It runs the real scenes in a browser page, so it needs Playwright.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..');
(async () => {
  const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { s.setHeader('content-type', 'text/html'); return s.end('<!doctype html><body>'); } fs.readFile(path.join(root, u), (e, b) => { s.writeHead(e ? 404 : 200); s.end(b); }); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const run = async n => {                                // three pages share the work
    const p = await b.newPage();
    await p.goto(`http://localhost:${srv.address().port}/`);
    for (const f of ['engine', 'scenes-body', 'scenes-life', 'scenes-force', 'scenes-light', 'scenes-chem']) await p.addScriptTag({ url: `/aura3d/web/${f}.js` });
    return p.evaluate(async part => {
      const r = {};
      for (const id of Object.keys(AuraBrain.scenes).filter((_, i) => i % 3 === part)) {
        const d = document.createElement('div'); d.style.cssText = 'width:80px;height:80px'; document.body.append(d);
        const c = await AuraBrain.mount(d, id, { still: true });
        r[id] = c.s.steps.map(s => { for (const k of ['labels', 'focus', 'only', 'hide', 'ghost']) for (const n of s[k] || []) if (!c.parts[n]) throw new Error(`${id}: ${k} names ${n}, which the scene does not have`); return s.labels || []; });
        AuraBrain.stop(); d.remove();
      }
      return [Object.keys(AuraBrain.scenes), r];
    }, n);
  };
  const got = await Promise.all([0, 1, 2].map(run)), all = Object.assign({}, ...got.map(x => x[1])), out = Object.fromEntries(got[0][0].map(id => [id, all[id]]));
  console.log('{\n' + Object.entries(out).map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}');
  await b.close(); srv.close();
})().catch(e => { console.error(e.message); process.exit(1); });
