// Checks the quiz, results, revision and progress in a real browser.
// Run: CHROME=/path/to/chromium BASE=http://127.0.0.1:8099 node qa/browser/learn.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.1:8099';
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});
const errors=[];
async function open(path='/',c){c=c||await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',acceptDownloads:true});await c.addInitScript(()=>{sessionStorage.se_in=Date.now();localStorage.se_who='"school"';localStorage.se_cls=localStorage.se_cls||'10'});const g=await c.newPage();g.on('pageerror',e=>errors.push(e.message));
 await g.goto(BASE+path,{waitUntil:'load'});await g.waitForFunction(()=>window.HOME&&window.LEARN&&document.querySelector('#app>*'));return g}
const test=(g,n=5,mins=10,cls='Class 10')=>g.evaluate(async([n,mins,cls])=>{await loadBanks();startQuiz(db.qs().filter(q=>q.cls===cls&&q.subj==='Science').slice(0,n),'Test · Check',{mins,test:true})},[n,mins,cls]);
const answer=(g,right)=>g.evaluate(r=>pick(r?quiz.items[quiz.i].a:(quiz.items[quiz.i].a+1)%4),right);
const tests={
 async 'a test without a time limit does not show answers early'(){const g=await open('/?go=test');await g.evaluate(()=>loadBanks());await g.waitForFunction(()=>document.querySelector('.tb-go:not([disabled])'));
  await g.evaluate(()=>{tbSet('time',0);tbStart()});assert.equal(await g.evaluate(()=>!!quiz.pp),false);await answer(g,false);assert.equal(await g.locator('.px-ex').count(),0)},
 async 'a test is still there after the page is closed'(){const g=await open();await test(g);await answer(g,true);await g.evaluate(()=>mv(1));await answer(g,false);const was=await g.evaluate(()=>({a:quiz.ans,end:quiz.end}));await g.waitForTimeout(500);
  const h=await open('/',g.context());assert.match(await h.locator('.ds-today').innerText(),/Test · Check\s+2 of 5 answered, 10 min left/);await h.click('.ds-today .ds-btn');
  assert.deepEqual(await h.evaluate(()=>({a:quiz.ans,end:quiz.end})),was);assert.equal(await h.evaluate(()=>quiz.i),1);assert.match(await h.locator('#timer').innerText(),/9:\d\d|10:00/)},
 async 'practice with its follow-up questions is still there after the page is closed'(){const g=await open();await g.evaluate(async()=>{await loadBanks();startQuiz(db.qs().filter(q=>q.cls==='Class 10'&&q.subj==='Science').slice(0,5),'Practice check')});
  await answer(g,false);await g.waitForFunction(()=>{const x=Object.values(quiz.boost)[0];return x&&!x.busy&&x.list.length===3});await g.evaluate(()=>render());await g.waitForTimeout(500);
  const h=await open('/',g.context());await h.click('.ds-today .ds-btn');await h.waitForSelector('.px-boost .btn:not([disabled])');await h.click('.px-boost .btn');assert.equal(await h.locator('.px-bq .opt').count(),4);assert.equal(await h.evaluate(()=>Object.values(quiz.boost)[0].seen instanceof Set),true)},
 async 'a test whose time ran out is handed in when it is opened'(){const g=await open();await test(g);await answer(g,true);await g.evaluate(()=>{quiz.end=Date.now()+200;LEARN.keep()});await g.waitForTimeout(100);
  const c=g.context();await g.close();await new Promise(r=>setTimeout(r,300));const h=await open('/',c);await h.click('.ds-today .ds-btn');await h.waitForSelector('.ds-score');assert.equal(await h.evaluate(()=>LEARN.runs().length),0)},
 async 'submitting with unanswered questions asks first'(){const g=await open();await test(g);await answer(g,true);await g.click('.qside>.btn');assert.match(await g.locator('.ds-ask').innerText(),/4 questions not answered/);
  await g.click('.ds-ask [data-a=go]');assert.deepEqual(await g.evaluate(()=>[quiz.i,quiz.done]),[1,false]);await g.click('.qside>.btn');await g.keyboard.press('Escape');assert.equal(await g.evaluate(()=>quiz.done),false);
  await g.click('.qside>.btn');await g.click('.ds-ask [data-a=yes]');await g.waitForSelector('.ds-score');assert.match(await g.locator('.ds-score h1').innerText(),/1 of 5 right/);assert.equal(await g.evaluate(()=>db.attempts().length),1)},
 async 'keys answer, move and mark'(){const g=await open();await test(g);await g.keyboard.press('2');await g.keyboard.press('ArrowRight');await g.keyboard.press('c');await g.keyboard.press('m');
  assert.deepEqual(await g.evaluate(()=>[Object.values(quiz.ans),quiz.i,Object.values(quiz.marked)]),[[1,2],1,[true]]);assert.equal(await g.locator('.opt[aria-pressed=true]').count(),1);
  await g.focus('.qnav .btn.p');await g.keyboard.press('Enter');assert.equal(await g.evaluate(()=>document.activeElement.getAttribute('onclick')),'mv(1)','focus stays on Next')},
 async 'wrong answers come back for revision and leave after four right answers'(){const g=await open();await test(g,3);for(const r of [false,true,false]){await answer(g,r);await g.evaluate(()=>mv(1))}await g.evaluate(()=>finish());
  assert.deepEqual(await g.evaluate(()=>[Object.keys(store.get('rev')).length,LEARN.due().length]),[2,0]);assert.match(await g.locator('.ds-res').innerText(),/2 questions will come back/);
  await g.evaluate(()=>{const r=store.get('rev');Object.values(r).forEach(e=>e[1]=Date.now()-1000);store.set('rev',r);go('home')});assert.match(await g.locator('.ds-today').innerText(),/2 questions to revise today/);
  await g.click('.ds-today .ds-btn');await g.waitForFunction(()=>view==='quiz');assert.equal(await g.evaluate(()=>quiz.items.length),2);
  const steps=await g.evaluate(()=>{const r={x:[0,0]},o=[],d0=new Date(2026,0,1).getTime();for(let i=0;i<4;i++){LEARN.note(r,'x',true,d0);o.push(r.x?(r.x[1]-d0)/864e5:'done')}return o});assert.deepEqual(steps,[3,7,21,'done'])},
 async 'marks with negative marking are added up'(){const g=await open();await test(g,3);await g.evaluate(()=>{quiz.mk=Object.fromEntries(quiz.items.map(q=>[q.id,[4,1,'Part A']]));quiz.items.forEach((q,i)=>{if(i<2)quiz.ans[q.id]=i?(q.a+1)%4:q.a});quiz.end=1;finish()});assert.match(await g.locator('.ds-score h1').innerText(),/3 of 12 marks/)},
 async 'the review shows each question with the right answer'(){const g=await open();await test(g,4);for(const r of [true,false,false,true]){await answer(g,r);await g.evaluate(()=>mv(1))}await g.evaluate(()=>finish());assert.equal(await g.locator('.ds-q').count(),2);
  await g.click('#resRev .ds-chips button:nth-child(1)');assert.equal(await g.locator('.ds-q').count(),4);assert.equal(await g.locator('.ds-q .opt.right').count(),4);assert.equal(await g.locator('.ds-q .opt.wrong').count(),2)},
 async 'progress moves to another device in a file, and a bad file changes nothing'(){const g=await open();await test(g,4);await answer(g,false);await g.evaluate(()=>{quiz.end=1;finish();go('progress')});
  const [d]=await Promise.all([g.waitForEvent('download'),g.click('.ds-keep .ds-btn')]),p=await d.path(),j=JSON.parse(fs.readFileSync(p,'utf8'));assert.equal(j.attempts.length,1);
  const h=await open('/?go=progress');await h.waitForSelector('.ds-keep');const send=x=>h.setInputFiles('.ds-keep input',{name:'p.json',mimeType:'application/json',buffer:Buffer.from(x)});
  await send('{"app":"other"}');await h.waitForFunction(()=>/not a saved copy/.test(document.getElementById('progMsg').textContent));assert.equal(await h.evaluate(()=>db.attempts().length),0);
  j.attempts[0].label='<img src=x onerror=alert(1)>';j.attempts.push({at:'x',r:'y'},null);await send(JSON.stringify(j));await h.waitForFunction(()=>db.attempts().length===1);assert.equal(await h.locator('#app img[src="x"]').count(),0);
  assert.deepEqual(await h.evaluate(()=>[Object.keys(store.get('rev')).length,gS().tot.q]),[1,1])},
 async 'the class 1 to 5 quiz still answers at once'(){const g=await open();await g.evaluate(async()=>{await loadBanks();startQuiz(db.qs().filter(q=>q.cls==='Class 3').slice(0,3),'Kids',{keep:true})});await answer(g,true);assert.equal(await g.locator('.kidfb').count(),1)},
};
let bad=0;await Promise.all(Object.entries(tests).map(async([n,f])=>{try{await f();console.log('ok  ',n)}catch(e){bad++;console.log('FAIL',n,'\n    ',String(e.message).split('\n').slice(0,10).join('\n     '))}}));
await b.close();if(errors.length){bad++;console.log('FAIL script errors\n',[...new Set(errors)].join('\n '))}
console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
