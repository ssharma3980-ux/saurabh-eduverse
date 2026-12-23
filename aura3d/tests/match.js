// Reads questions as JSON on stdin, prints what web/brain.js makes of them. test_brain.py compares this with brain.py.
const fs = require('fs'), path = require('path'), vm = require('vm'), web = path.join(__dirname, '..', 'web');
const window = {}; global.window = window; global.document = { currentScript: null };
window.AuraBrain = { inline: JSON.parse(fs.readFileSync(path.join(web, 'brain.json'), 'utf8')) };
vm.runInThisContext(fs.readFileSync(path.join(web, 'brain.js'), 'utf8'));
window.AuraBrain.load().then(() => { const A = window.AuraBrain; console.log(JSON.stringify(JSON.parse(fs.readFileSync(0, 'utf8')).map(q => ({ ...A.match(q), lang: A.language(q), facts: A.match(q).topic ? A.facts(A.match(q)) : null })))); });
