/* Saurabh Eduverse: what happens around a quiz or a test.
   1. A quiz that was left half way can be continued, also after closing the page.
   2. Submitting with unanswered questions asks first. Keys work: 1 to 4 or A to D, arrows, M.
   3. Questions answered wrongly come back for revision after 1, 3, 7 and 21 days.
   4. The results page and the progress page.
   5. Progress can be saved to a file and brought back on another device.
   Everything stays on this device (see `store` in core.js). Styles: assets/design.css. Tests: qa/browser/learn.mjs. */
(function(){
if(typeof V==='undefined'||window.LEARN)return;
const L=(en,hi)=>uxHi()?hi:en, AB='ABCDEF', num=n=>Number(n||0).toLocaleString('en-IN'), DAY=864e5, still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const pc=(a,b)=>b?Math.round(100*a/b):0, plural=(n,w)=>`${num(n)} ${w}${n===1?'':'s'}`;
const clock=s=>s<60?L(`${s} seconds`,`${s} सेकंड`):s<3600?L(`${Math.floor(s/60)} min ${s%60} s`,`${Math.floor(s/60)} मिनट ${s%60} सेकंड`):L(`${Math.floor(s/3600)} h ${Math.floor(s%3600/60)} min`,`${Math.floor(s/3600)} घंटे ${Math.floor(s%3600/60)} मिनट`);
const day0=x=>{const d=new Date(x);d.setHours(0,0,0,0);return d.getTime()};
const when=x=>{const n=Math.round((day0(Date.now())-day0(x))/DAY);return n<=0?L('Today','आज'):n===1?L('Yesterday','कल'):new Date(x).toLocaleDateString(uxHi()?'hi-IN':'en-IN',{day:'numeric',month:'short',year:n>300?'numeric':undefined})};

/* ---------- 1. unfinished quizzes: the newest three are kept ---------- */
const runs=()=>{const r=store.get('runs',[]);return Array.isArray(r)?r.filter(x=>x&&Array.isArray(x.items)&&x.items.length&&x.start):[]};
const KEYS=['items','ans','marked','i','end','start','label','note','mk','kid','pp','test','daily','first','nv','vis','tq'];
function keep(){clearTimeout(keep.t);keep.t=0;const z=quiz;if(!z||z.done||!z.items)return;
 const o={};KEYS.forEach(k=>{if(z[k]!==undefined)o[k]=z[k]});
 if(z.boost){o.boost={};for(const id in z.boost){const b=z.boost[id];o.boost[id]={...b,seen:[...(b.seen||[])],busy:false}}}
 const all=[o,...runs().filter(r=>r.start!==z.start)].slice(0,3);
 while(all.length&&JSON.stringify(all).length>15e5)all.pop(); /* phones allow about 5 MB for the whole site */
 store.set('runs',all)}
const drop=start=>{clearTimeout(keep.t);keep.t=0;const r=runs(),n=r.filter(x=>x.start!==start);if(n.length!==r.length)store.set('runs',n)};
const started=r=>Object.keys(r.ans||{}).length>0||Object.keys(r.marked||{}).length>0;
window.runOpen=start=>{const r=runs().find(x=>x.start===start);if(!r)return render();
 if(!(quiz&&quiz.start===start&&!quiz.done)){quiz={...r,done:false};if(r.boost){quiz.boost={};for(const id in r.boost){const b=r.boost[id];
  quiz.boost[id]={...b,seen:new Set(b.seen)};if(!(b.list||[]).length&&b.got<b.need)delete quiz.boost[id]}}}
 go('quiz');runTimer()};
window.runDrop=start=>{drop(start);if(quiz&&quiz.start===start)quiz=null;render()};
addEventListener('pagehide',()=>{if(view==='quiz')keep()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&view==='quiz')keep()});

/* ---------- 2. submit check ---------- */
let sure=false;
const _finish=finish;finish=function(){if(!quiz||quiz.done)return;
 const over=quiz.end&&Date.now()>=quiz.end, left=quiz.items.filter(q=>!(q.id in quiz.ans));
 if(!sure&&!over&&!quiz.pp&&left.length)return ask(left);
 const away=view!=='quiz',start=quiz.start;sure=false;_finish.apply(this,arguments);drop(start);revise(quiz);
 if(away)go('quiz');else render();
 if(over&&typeof gToast==='function')gToast('⏱',L('Time is over. Your answers were submitted.','समय समाप्त। आपके उत्तर जमा हो गए।'))};
function ask(left){const m=quiz.items.filter(q=>quiz.marked[q.id]).length,first=quiz.items.indexOf(left[0])+1,
 line=L(`${plural(left.length,'question')} not answered${m?`, ${m} marked for review`:''}.`,`${left.length} प्रश्नों के उत्तर बाकी हैं${m?`, ${m} बाद में देखने के लिए चिह्नित`:''}।`);
 const d=document.createElement('dialog');if(!d.showModal){if(confirm(L('Submit now? ','अभी जमा करें? ')+line)){sure=true;finish()}return}
 d.className='ds-ask';d.setAttribute('aria-labelledby','askT');
 d.innerHTML=`<h2 id="askT">${L('Submit now?','अभी जमा करें?')}</h2><p>${line}</p><div class="ds-acts"><button class="ds-btn" type="button" data-a="go">${L(`Go to question ${first}`,`प्रश्न ${first} पर जाएँ`)}</button><button class="ds-btn alt" type="button" data-a="yes">${L('Submit anyway','फिर भी जमा करें')}</button></div>`;
 d.addEventListener('click',e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a&&e.target!==d)return;d.close();if(a==='yes'){sure=true;finish()}else if(a==='go'){quiz.i=first-1;render()}});
 d.addEventListener('close',()=>d.remove());document.body.appendChild(d);d.showModal()}

/* ---------- keys, spoken labels, and the page heading while a quiz runs ---------- */
document.addEventListener('keydown',e=>{if(view!=='quiz'||!quiz||quiz.done||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable)return;
 const k=e.key.toLowerCase(),n='abcd'.includes(k)?'abcd'.indexOf(k):'1234'.includes(k)?+k-1:-1;
 if(n>=0&&k.length===1){const b=document.querySelectorAll('#app button.opt')[n];if(b){e.preventDefault();b.click()}}
 else if(k==='arrowright'||k==='arrowleft'){e.preventDefault();mv(k==='arrowright'?1:-1)}
 else if(k==='m'&&!quiz.pp&&!quiz.kid)toggleMark()});
const _render=render;render=function(){const a=document.activeElement,on=a&&a.closest&&a.closest('#app')&&a.getAttribute('onclick');const x=_render.apply(this,arguments);
 if(on&&(!document.activeElement||document.activeElement===document.body)){const b=[...document.querySelectorAll('#app [onclick]')].find(o=>o.getAttribute('onclick')===on);if(b)b.focus({preventScroll:true})}
 if(view==='quiz'&&quiz&&!quiz.done){
  document.querySelectorAll('#app button.opt').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('sel')));
  document.querySelectorAll('#app .qwrap .pal button').forEach((b,i)=>{if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',L('Question ','प्रश्न ')+(i+1)+(b.classList.contains('m')?L(', marked for review',', बाद में देखें'):b.classList.contains('a')?L(', answered',', उत्तर दिया'):''));if(i===quiz.i)b.setAttribute('aria-current','true')});
  if(!keep.t)keep.t=setTimeout(keep,400)}
 return x};

/* ---------- 3. revision: a wrong answer comes back after 1, 3, 7 and 21 days ----------
   rev = {question id: [step, day it is due]}. Four right answers in a row take it off the list. */
const GAP=[1,3,7,21],MAXREV=400;
const revAll=()=>store.get('rev',{});
function note(rev,id,ok,at){const e=rev[id];if(!ok)rev[id]=[0,day0(at)+DAY*GAP[0]];else if(e){const s=e[0]+1;if(s>=GAP.length)delete rev[id];else rev[id]=[s,day0(at)+DAY*GAP[s]]}}
function revise(z){const rev={...revAll()},have=new Set(db.qs().map(q=>q.id));let n=0;
 z.items.forEach(q=>{if(!(q.id in z.ans)||!have.has(q.id))return;const ok=z.ans[q.id]===q.a;if(!ok)n++;note(rev,q.id,ok,Date.now())});
 const ks=Object.keys(rev);if(ks.length>MAXREV)ks.sort((a,b)=>rev[a][1]-rev[b][1]).slice(0,ks.length-MAXREV).forEach(k=>delete rev[k]);
 z.toRev=n;store.set('rev',rev)}
/* the first time, build the list from the attempts already on this device */
if(!store.get('rev',null)){const rev={};db.attempts().slice().reverse().forEach(a=>(a.r||[]).forEach(r=>{if(!r.skip&&r.id&&!/^(ts_|pw_|var_)/.test(r.id))note(rev,r.id,r.ok,a.at)}));store.set('rev',rev)}
/* only what suits the visitor's class or exam now; the rest waits (fits.js) */
const suits=q=>!HOME.suits||HOME.suits(q);
const due=()=>{const now=Date.now(),of={};if(HOME.suits)db.attempts().forEach(a=>(a.r||[]).forEach(r=>{if(r.id)of[r.id]=r}));return Object.entries(revAll()).filter(([id,e])=>e[1]<=now&&suits(of[id])).sort((a,b)=>a[1][1]-b[1][1]).map(x=>x[0])};
const busy=async(el,fn)=>{if(el)el.setAttribute('aria-busy','true');try{await loadBanks();return fn()}finally{if(el&&el.isConnected)el.removeAttribute('aria-busy')}};
window.revStart=el=>busy(el,()=>{const by=new Map(db.qs().map(q=>[q.id,q])),ids=due(),rev={...revAll()},gone=ids.filter(i=>!by.has(i));
 if(gone.length){gone.forEach(i=>delete rev[i]);store.set('rev',rev)}
 const items=ids.filter(i=>by.has(i)).slice(0,15).map(i=>by.get(i));if(!items.length){render();return}
 startQuiz(items,L('Revision','दोहराई'))});

/* ---------- cards for the home, practice and progress pages ---------- */
function runCards(){return runs().filter(r=>started(r)&&suits(r.items[0]&&(r.items[0].q&&r.items[0].q.cls?r.items[0].q:r.items[0]))).map(r=>{const n=Object.keys(r.ans).length,late=r.end&&Date.now()>=r.end,min=r.end?Math.ceil((r.end-Date.now())/6e4):0;
 return `<div class="ds-row"><div><b>${esc(r.label)}</b><small>${late?L('Time is over. Open it to see your result.','समय समाप्त। परिणाम देखने के लिए खोलें।'):L(`${n} of ${r.items.length} answered`,`${r.items.length} में से ${n} के उत्तर दिए`)+(r.end?L(`, ${min} min left`,`, ${min} मिनट बाकी`):'')}</small></div><div class="ds-acts"><button class="ds-btn sm" type="button" onclick="runOpen(${+r.start})">${late?L('See result','परिणाम देखें'):L('Continue','जारी रखें')}</button><button class="ds-link" type="button" onclick="runDrop(${+r.start})" aria-label="${L('Remove','हटाएँ')}: ${esc(r.label)}">${L('Remove','हटाएँ')}</button></div></div>`}).join('')}
function revCard(){const n=due().length;return n?`<div class="ds-row"><div><b>${L(`${plural(n,'question')} to revise today`,`आज दोहराने के लिए ${n} प्रश्न`)}</b><small>${L('You got these wrong before. A second look now helps you remember them.','ये पहले गलत हुए थे। अभी दोबारा देखने से याद रहेंगे।')}</small></div><div class="ds-acts"><button class="ds-btn sm" type="button" onclick="revStart(this)">${L('Revise now','अभी दोहराएँ')}</button></div></div>`:''}
const today=()=>{const h=runCards()+revCard();return h?`<section class="ds-today" aria-label="${L('Pick up where you left off','जहाँ छोड़ा था वहीं से')}"><div class="ds-list">${h}</div></section>`:''};

/* ---------- 4a. results ---------- */
let show='';
window.resShow=k=>{show=k;const y=scrollY;render();scrollTo(0,y)};
window.resAgain=()=>{const z=quiz,o={keep:!!(z.mk||z.daily),mins:z.end?Math.max(1,Math.round((z.end-z.start)/6e4)):0,note:z.note,test:!z.pp};startQuiz(z.items.slice(),z.label,o);if(!quiz)return;if(z.mk){quiz.mk=z.mk;quiz.nv={}}if(!z.kid)quiz.kid=false;render()};
window.resWrong=()=>{const z=quiz,l=z.items.filter(q=>z.ans[q.id]!==q.a&&!q.nvt);if(l.length)startQuiz(l,L('Mistakes from ','गलतियाँ: ')+z.label)};
window.topicStart=el=>{const {c,s,k}=el.dataset;return busy(el,()=>{const l=db.qs().filter(q=>q.subj===s&&q.chap===k&&(!c||q.cls===c));if(l.length)startQuiz(shuffle(l).slice(0,10),[c,s,k].filter(Boolean).join(' · '))})};
const topicBtn=(c,s,k)=>`<button class="ds-btn sm alt" type="button" data-c="${esc(c||'')}" data-s="${esc(s||'')}" data-k="${esc(k)}" onclick="topicStart(this)" aria-label="${L('Practise','अभ्यास')} ${esc(k)}">${L('Practise','अभ्यास')}</button>`;
function marks(z){if(!z.mk)return null;const by={};let sc=0,mx=0;z.items.forEach(q=>{const [p,n,s]=z.mk[q.id]||[1,0,''],b=by[s]=by[s]||{sc:0,mx:0,ok:0,no:0,sk:0};mx+=p;b.mx+=p;
  if(!(q.id in z.ans))b.sk++;else if(z.ans[q.id]===q.a){sc+=p;b.sc+=p;b.ok++}else{sc-=n;b.sc-=n;b.no++}});return {by,sc,mx}}
V.result=()=>{const z=quiz;if(!z)return V.practice();const it=z.items,N=it.length,st=q=>!(q.id in z.ans)?'sk':z.ans[q.id]===q.a?'ok':'no',cnt={ok:0,no:0,sk:0};it.forEach(q=>cnt[st(q)]++);
 const p=pc(cnt.ok,N),tried=cnt.ok+cnt.no,secs=z.secs||0,m=marks(z),f=x=>String(Math.round(x*100)/100).replace('-','−'),prev=z.prev||[],best=Math.max(0,...prev);
 const say=p>=90?L('Outstanding work.','बहुत शानदार।'):p>=75?L('Good work. A little more practice and this is yours.','अच्छा काम। थोड़ा और अभ्यास और यह पक्का।'):p>=50?L('A fair start. Go through the mistakes below.','ठीक शुरुआत। नीचे गलतियाँ देखें।'):L('This topic needs time. Read the explanations, then try again.','इस टॉपिक को समय दें। व्याख्या पढ़ें, फिर प्रयास करें।');
 const ch={};it.forEach(q=>{const k=[q.cls,q.subj,q.chap].join('|'),e=ch[k]=ch[k]||{c:q.cls,s:q.subj,k:q.chap||q.subj||'',n:0,ok:0,up:0};e.n++;if(st(q)==='ok')e.ok++;const b=z.boost&&z.boost[q.id];if(b&&b.got>=b.need)e.up++});
 const bank=new Set(db.qs().map(q=>q.subj+'|'+q.chap)),rows=Object.values(ch).sort((a,b)=>a.ok/a.n-b.ok/b.n||b.n-a.n);
 const row=e=>`<div><span><b>${esc(e.k)}</b><span class="ds-bar"><i style="width:${pc(e.ok,e.n)}%"></i></span>${e.up?`<small>${L('Mastered after practice','अभ्यास के बाद पक्का')}</small>`:''}</span><em>${L(`${e.ok} of ${e.n} right`,`${e.n} में से ${e.ok} सही`)}</em>${bank.has(e.s+'|'+e.k)?topicBtn(e.c,e.s,e.k):''}</div>`;
 const slow=z.tq?it.map((q,i)=>[i+1,Math.round((z.tq[q.id]||0)/1000)]).sort((a,b)=>b[1]-a[1])[0]:null, gx=z.gx;
 const facts=[[L('Time taken','लगा समय'),clock(secs)],[L('Right among those you tried','जिनके उत्तर दिए उनमें सही'),pc(cnt.ok,tried)+'%'],[L('Not answered','उत्तर नहीं दिए'),cnt.sk],...(slow&&slow[1]>9&&N>4?[[L('Longest','सबसे लंबा'),L(`Question ${slow[0]}, ${clock(slow[1])}`,`प्रश्न ${slow[0]}, ${clock(slow[1])}`)]]:[])];
 const hist=prev.length?p>best?L(`Your best so far. Before this it was ${best}%.`,`अब तक का सबसे अच्छा। पहले ${best}% था।`):L(`Last time ${prev[0]}%, your best is ${best}%.`,`पिछली बार ${prev[0]}%, सबसे अच्छा ${best}%।`):'';
 const got=gx?[L(`+${gx.xp} XP`,`+${gx.xp} XP`),gx.streak>1?L(`${gx.streak} days in a row`,`लगातार ${gx.streak} दिन`):'',...(gx.badges||[]).map(b=>L('New badge: ','नया बैज: ')+esc(b[2])),...(gx.quests||[]).map(q=>L('Goal done: ','लक्ष्य पूरा: ')+esc(q.t))].filter(Boolean):[];
 const flt=[['all',L('All','सभी'),N],['no',L('Wrong','गलत'),cnt.no],['ok',L('Right','सही'),cnt.ok],['sk',L('Not answered','बाकी'),cnt.sk]].filter(x=>x[2]);if(z.start!==V.result.of){V.result.of=z.start;show=cnt.no?'no':'all'}
 const ans=q=>q.nvt?`<p>${L('Your answer','आपका उत्तर')}: <b>${z.nv&&q.id in z.nv?esc(z.nv[q.id]):L('none','कोई नहीं')}</b></p><p>${L('Correct answer','सही उत्तर')}: <b>${esc(q.nans)}</b></p>`:q.o.map((o,k)=>`<div class="opt ${k===q.a?'right':z.ans[q.id]===k?'wrong':''}"><span class="L">${AB[k]}</span><span>${o}${k===q.a?`<em class="px-tag ok">${L('Correct answer','सही उत्तर')}</em>`:z.ans[q.id]===k?`<em class="px-tag no">${L('Your answer','आपका उत्तर')}</em>`:''}</span></div>`).join('');
 return `<div class="ds ds-res"><section class="ds-score"><div class="ds-pct" style="--v:${p}" role="img" aria-label="${p}%"><b>${p}<small>%</small></b></div><div><p class="lead">${esc(z.label)}</p><h1>${m?L(`${f(m.sc)} of ${f(m.mx)} marks`,`${f(m.mx)} में से ${f(m.sc)} अंक`):L(`${cnt.ok} of ${N} right`,`${N} में से ${cnt.ok} सही`)}</h1><p class="lead">${say} ${hist}</p>
 ${got.length?`<ul class="ds-got">${got.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
 <div class="ds-acts">${cnt.no?`<button class="ds-btn" type="button" onclick="resWrong()">${L('Practise my mistakes','मेरी गलतियों का अभ्यास')}</button>`:''}<button class="ds-btn ${cnt.no?'alt':''}" type="button" onclick="resAgain()">${L('Try again','फिर से करें')}</button><button class="ds-btn alt" type="button" onclick="go('practice')">${L('Something new','कुछ नया')}</button></div></div></section>
 <section><dl class="ds-facts">${facts.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${z.toRev?`<p class="lead">${L(`${plural(z.toRev,'question')} will come back for revision tomorrow.`,`${z.toRev} प्रश्न कल दोहराने के लिए वापस आएँगे।`)}</p>`:''}</section>
 ${m?`<section><h2>${L('Marks by section','भाग के अनुसार अंक')}</h2><div class="tbl"><table class="xpt"><thead><tr><th>${L('Section','भाग')}</th><th>${L('Right','सही')}</th><th>${L('Wrong','गलत')}</th><th>${L('Not answered','बाकी')}</th><th>${L('Marks','अंक')}</th></tr></thead><tbody>${Object.entries(m.by).map(([s,v])=>`<tr><td>${esc(s)}</td><td>${v.ok}</td><td>${v.no}</td><td>${v.sk}</td><td><b>${f(v.sc)}</b> / ${f(v.mx)}</td></tr>`).join('')}</tbody></table></div></section>`:''}
 <section><h2>${L('Chapters, weakest first','अध्याय, सबसे कमज़ोर पहले')}</h2><div class="ds-chs">${rows.slice(0,8).map(row).join('')}</div>${rows.length>8?`<details class="ds-more"><summary>${L(`Show ${rows.length-8} more`,`${rows.length-8} और दिखाएँ`)}</summary><div class="ds-chs">${rows.slice(8).map(row).join('')}</div></details>`:''}</section>
 <section id="resRev"><div class="ds-head"><h2>${L('Every answer, explained','हर उत्तर की व्याख्या')}</h2></div><div class="ds-chips" role="group" aria-label="${L('Show','दिखाएँ')}">${flt.map(([k,n,c])=>`<button type="button" aria-pressed="${show===k}" onclick="resShow('${k}')">${n} ${c}</button>`).join('')}</div>
 ${it.map((q,i)=>[q,i]).filter(([q])=>show==='all'||st(q)===show).map(([q,i])=>`<article class="ds-q"><p class="small dim">${L('Question','प्रश्न')} ${i+1}, ${esc(q.chap||q.subj||'')}</p><div class="qq">${q.q}</div>${ans(q)}${q.ex?`<div class="ds-ex"><b>${L('Why','क्यों')}</b><p>${q.ex}</p></div>`:''}</article>`).join('')}</section></div>`};

/* ---------- 4b. progress ---------- */
function totals(){const cls=window.banksReady?new Map(db.qs().map(q=>[q.id,q.cls])):new Map(),sub={},chap={};let q=0,ok=0;
 db.attempts().forEach(a=>(a.r||[]).forEach(r=>{if(r.skip)return;q++;if(r.ok)ok++;const s=sub[r.subj||'']=sub[r.subj||'']||[0,0];s[1]++;if(r.ok)s[0]++;
  const c=r.cls||cls.get(r.id)||'',k=c+'|'+r.subj+'|'+r.chap,e=chap[k]=chap[k]||{c,s:r.subj,k:r.chap||'',ok:0,n:0};e.n++;if(r.ok)e.ok++}));return {q,ok,sub,chap:Object.values(chap)}}
V.progress=()=>{const a=db.attempts(),keepBox=`<section class="ds-keep"><h2>${L('Keep a copy of your progress','अपनी प्रगति की कॉपी रखें')}</h2><p class="lead">${L('Your progress is saved only on this device. Save it to a file to move it to another phone or computer.','आपकी प्रगति केवल इसी डिवाइस पर है। दूसरे फ़ोन या कंप्यूटर पर ले जाने के लिए फ़ाइल में सहेजें।')}</p><div class="ds-acts"><button class="ds-btn sm alt" type="button" onclick="progSave()">${L('Save to a file','फ़ाइल में सहेजें')}</button><label class="ds-btn sm alt">${L('Bring back a saved file','सहेजी फ़ाइल वापस लाएँ')}<input type="file" accept=".json,application/json" onchange="progLoad(this)"></label></div><p id="progMsg" role="status"></p></section>`;
 if(!a.length)return `<div class="ds"><section class="ds-top"><h1>${L('Your progress','आपकी प्रगति')}</h1><p class="lead">${L('Finish one practice or test and your scores, weak chapters and revision list appear here.','एक अभ्यास या टेस्ट पूरा करें, फिर आपके अंक, कमज़ोर अध्याय और दोहराई की सूची यहाँ दिखेंगे।')}</p><div class="ds-acts"><button class="ds-btn" type="button" onclick="go('practice')">${L('Start practice','अभ्यास शुरू करें')}</button></div></section>${today()}${keepBox}</div>`;
 const T0=totals(),bm=db.bm().length,weak=T0.chap.filter(e=>e.n>=3&&e.ok/e.n<.6).sort((x,y)=>x.ok/x.n-y.ok/y.n||y.n-x.n).slice(0,8),strong=T0.chap.filter(e=>e.n>=5&&e.ok/e.n>=.8).sort((x,y)=>y.n-x.n).slice(0,8);
 const row=(n,ok,all,b)=>`<div><span><b>${esc(n)}</b><span class="ds-bar"><i style="width:${pc(ok,all)}%"></i></span></span><em>${L(`${num(ok)} of ${num(all)} right`,`${num(all)} में से ${num(ok)} सही`)}</em>${b||''}</div>`;
 const waiting=Object.keys(revAll()).length;
 return `<div class="ds"><section class="ds-top"><h1>${L('Your progress','आपकी प्रगति')}</h1><p class="lead">${L(`You have finished ${a.length===1?'1 quiz':num(a.length)+' quizzes'} and answered ${plural(T0.q,'question')}. ${pc(T0.ok,T0.q)}% were right.`,`आपने ${a.length} क्विज़ पूरी कीं और ${num(T0.q)} प्रश्नों के उत्तर दिए। ${pc(T0.ok,T0.q)}% सही थे।`)}${waiting?' '+L(`${plural(waiting,'question')} on your revision list.`,`दोहराई सूची में ${waiting} प्रश्न हैं।`):''}</p>${bm?`<div class="ds-acts"><button class="ds-btn sm alt" type="button" onclick="markedStart(this)">${L(`Practise ${plural(bm,'bookmark')}`,`${bm} बुकमार्क का अभ्यास`)}</button></div>`:''}</section>${today()}
 ${weak.length?`<section><h2>${L('Work on these chapters','इन अध्यायों पर काम करें')}</h2><div class="ds-chs">${weak.map(e=>row(e.k,e.ok,e.n,topicBtn(e.c,e.s,e.k))).join('')}</div></section>`:''}
 <section class="ds-pair"><div><h2>${L('Subjects','विषय')}</h2><div class="ds-chs">${Object.entries(T0.sub).sort((x,y)=>y[1][1]-x[1][1]).map(([s,[o,n]])=>row(s||L('Other','अन्य'),o,n)).join('')}</div></div>
 ${strong.length?`<div><h2>${L('Strong chapters','मज़बूत अध्याय')}</h2><div class="ds-chs">${strong.map(e=>row(e.k,e.ok,e.n)).join('')}</div></div>`:''}</section>
 <section><h2>${L('Recent quizzes and tests','हाल की क्विज़ और टेस्ट')}</h2><div class="ds-chs">${a.slice(0,20).map(x=>{const r=x.r||[],o=r.filter(y=>y.ok).length;return `<div><span><b>${esc(x.label)}</b><small>${when(x.at)}, ${clock(+x.secs||0)}</small></span><em>${L(`${o} of ${r.length} right`,`${r.length} में से ${o} सही`)}</em></div>`}).join('')}</div></section>${keepBox}</div>`};
window.markedStart=el=>busy(el,()=>{const b=new Set(db.bm()),l=db.qs().filter(q=>b.has(q.id));if(l.length)startQuiz(l,L('Bookmarked questions','बुकमार्क किए प्रश्न'))});

/* ---------- 5. save progress to a file, and bring it back ---------- */
const gKey=()=>'g_'+gUid();
window.progSave=()=>{const d={app:'saurabh-eduverse-progress',v:1,at:Date.now(),attempts:db.attempts(),mastery:store.get('mastery',{}),rev:revAll(),bm:db.bm(),game:store.get(gKey(),null)};
 const u=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download='eduverse-progress-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);say(L('Saved. Look in your downloads.','सहेज दिया। डाउनलोड में देखें।'))};
const say=x=>{const e=document.getElementById('progMsg');if(e)e.textContent=x};
const str=(x,n=200)=>String(x??'').replace(/[<>"`]/g,'').slice(0,n), int=(x,hi=1e15)=>{x=Math.floor(+x);return x>=0&&x<=hi?x:0}, obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
/* a file can hold anything, so only the known fields are read, each as the kind of value it should be */
function clean(d){if(!d||d.app!=='saurabh-eduverse-progress'||!Array.isArray(d.attempts))return null;
 const attempts=d.attempts.slice(0,200).map(a=>({at:int(a&&a.at),label:str(a&&a.label),secs:int(a&&a.secs,1e6),r:(Array.isArray(a&&a.r)?a.r:[]).slice(0,400).map(r=>({id:str(r&&r.id),cls:str(r&&r.cls),chap:str(r&&r.chap),subj:str(r&&r.subj),ok:!!(r&&r.ok),skip:!!(r&&r.skip)}))})).filter(a=>a.at&&a.r.length);
 const map=(o,f,n)=>{const m={};Object.entries(obj(o)).slice(0,n).forEach(([k,v])=>{const x=f(v);if(x!==false&&x!=null&&!/^__|constructor|prototype/.test(k))m[str(k,300)]=x});return m};
 const nums=v=>typeof v==='number'?(isFinite(v)?v:0):typeof v==='string'?str(v,60):typeof v==='boolean'||v===null?v:Array.isArray(v)?v.slice(0,200).map(nums):typeof v==='object'?map(v,x=>nums(x)??0,400):0;
 return {attempts,mastery:map(d.mastery,v=>v&&({ok:int(obj(v).ok),no:int(obj(v).no),done:int(obj(v).done),open:int(obj(v).open),at:int(obj(v).at)}),400),rev:map(d.rev,v=>Array.isArray(v)&&[Math.min(3,int(v[0])),int(v[1])],MAXREV),bm:(Array.isArray(d.bm)?d.bm:[]).slice(0,2000).map(x=>str(x)),game:d.game?nums(d.game):null}}
window.progLoad=async el=>{const f=el.files&&el.files[0];if(!f)return;const bad=()=>say(L('This file is not a saved copy of Eduverse progress. Nothing was changed.','यह एडुवर्स प्रगति की फ़ाइल नहीं है। कुछ नहीं बदला।'));
 let d=null;try{if(f.size<8e6)d=clean(JSON.parse(await f.text()))}catch(e){}el.value='';if(!d)return bad();
 /* join with what is already here, so nothing on this device is lost */
 const seen=new Set(),all=[...db.attempts(),...d.attempts].filter(a=>!seen.has(a.at)&&seen.add(a.at)).sort((a,b)=>b.at-a.at).slice(0,200),n=d.attempts.length;
 store.set('attempts',all);const my=store.get('mastery',{});store.set('mastery',{...d.mastery,...Object.fromEntries(Object.entries(my).filter(([k,v])=>!(d.mastery[k]&&d.mastery[k].at>v.at)))});
 store.set('rev',{...d.rev,...revAll()});store.set('bm',uniq([...db.bm(),...d.bm]));
 const g=gS();if(d.game&&+d.game.xp>g.xp&&d.game.days&&d.game.tot&&d.game.st&&d.game.badges)store.set(gKey(),d.game);
 render();say(L(`Done. ${plural(n,'quiz result')} brought back.`,`हो गया। ${n} परिणाम वापस आए।`))};
window.LEARN={today,due,keep,clean,note,runs};
})();
