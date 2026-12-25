// Walks the main learning path in a real browser and fails on the first thing that is wrong.
// Run: CHROME=/path/to/chromium BASE=http://127.0.0.1:8099 node qa/browser/flow.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:8099';
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});
const errors=[];
async function open(path,w=390,h=844){const c=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block'});const g=await c.newPage();g.on('pageerror',e=>errors.push(path+': '+e.message));
 await g.goto(BASE+path,{waitUntil:'load'});await g.waitForFunction(()=>window.HOME&&document.querySelector('#app .ds,#app h1,#app h2'));return g}
const at=g=>g.evaluate(()=>({view,url:location.search,title:document.title}));
const tests={
 async 'home to class to subject to practice, then Back all the way'(){const g=await open('/');
  await g.click('.ds-nums button:nth-child(10)');assert.deepEqual(await at(g),{view:'cls',url:'?go=cls&c=10',title:'Class 10 | Saurabh Eduverse'});
  await g.click('.ds-subj .ds-t[data-s="Science"]');assert.equal((await at(g)).url,'?go=cls&c=10&s=Science');
  assert.equal(await g.locator('.ds-chs>div').count(),13);
  await g.click('.ds-chs .ds-btn');await g.waitForFunction(()=>view==='quiz');
  const q=await g.evaluate(()=>({n:quiz.items.length,ch:[...new Set(quiz.items.map(x=>x.chap||x.q&&x.q.chap))]}));assert.equal(q.n,10);assert.equal(q.ch.length,1);
  await g.goBack();await g.waitForFunction(()=>view==='cls');assert.equal((await at(g)).url,'?go=cls&c=10&s=Science');
  await g.goBack();await g.waitForFunction(()=>location.search==='?go=cls&c=10');
  await g.goBack();await g.waitForFunction(()=>view==='home');
  assert.equal(await g.locator('.ds-nums [aria-current]').innerText(),'10','the class is remembered')},
 async 'Back closes a game and stays on the class'(){const g=await open('/?go=cls&c=10');await g.click('.ds-g');await g.waitForSelector('#gzplay');await g.goBack();await g.waitForSelector('#gzplay',{state:'detached'});assert.equal((await at(g)).view,'cls')},
 async 'every class and subject page opens with chapters that exist in the banks'(){const g=await open('/');const bad=await g.evaluate(async()=>{await loadBanks();const out=[],have=new Set(db.qs().map(q=>q.cls+'|'+q.subj+'|'+q.chap));
   for(let c=1;c<=12;c++)for(const s of Object.keys(CLASS_INDEX.classes[c])){openClass(c,s);if(!document.querySelector('.ds-chs>div'))out.push(c+s);for(const ch of Object.keys(CLASS_INDEX.classes[c][s]))if(!have.has('Class '+c+'|'+s+'|'+ch))out.push(c+s+ch)}return out});assert.deepEqual(bad,[])},
 async 'links to a page open it'(){for(const v of ['practice','more','exams','test','library','progress']){const g=await open('/?go='+v);await g.waitForFunction(x=>view===x,v);await g.context().close()}},
 async 'an unknown link falls back safely'(){const g=await open('/?go=cls&c=99&s=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E');await g.waitForFunction(()=>view==='cls');assert.equal(await g.locator('#app img[src="x"]').count(),0)},
 async 'no sideways scrolling'(){for(const [w,h] of [[320,640],[390,844],[768,1024],[1100,800],[1366,768],[1920,1080]]){const g=await open('/',w,h);for(const js of ["go('home')","openClass(10)","openClass(10,'Social Science')","go('practice')","go('more')"]){await g.evaluate(js);const o=await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert.ok(o<=0,`${js} at ${w}: ${o}px too wide`)}await g.context().close()}},
 async 'buttons are large enough to touch'(){const g=await open('/');for(const js of ["go('home')","openClass(10)","openClass(10,'Science')"]){await g.evaluate(js);const s=await g.evaluate(()=>[...document.querySelectorAll('header button,header select,#bnav button,.ds>section button,.ds>section a.ds-btn')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<44&&!e.closest('.gday,.founder,.fbcard')).map(e=>e.outerHTML.slice(0,90)));assert.deepEqual(s,[],js)}},
 async 'Hindi and dark theme draw every page'(){const g=await open('/');await g.evaluate(()=>{store.set('lang','hi');document.documentElement.dataset.theme='dark'});await g.reload({waitUntil:'load'});await g.waitForFunction(()=>window.HOME);const h=await g.evaluate(()=>{go('home');const a=document.querySelector('h1').innerText;openClass(10);return [a,document.querySelector('h1').innerText]});assert.match(h[0],/अभ्यास/);assert.equal(h[1],'कक्षा 10')}};
let bad=0;await Promise.all(Object.entries(tests).map(async([n,f])=>{try{await f();console.log('ok  ',n)}catch(e){bad++;console.log('FAIL',n,'\n    ',String(e.message).split('\n').slice(0,12).join('\n     '))}}));
await b.close();if(errors.length){bad++;console.log('FAIL script errors\n',[...new Set(errors)].join('\n '))}
console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
