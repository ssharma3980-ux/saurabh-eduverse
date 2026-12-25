/* Gujarati questions (2026-12-24). Works only when the site language is Gujarati; English and Hindi pages do not change.
   - Translations of the question bank: data/gu/index.json + data/gu/<class and subject>.json, made each night on the
     server (private/gu-translate.php). Key = fingerprint of the English question and options, so an edited English
     question falls back to English until it is translated again.
   - New questions written in Gujarati: data/gu-new.js.
   The page is drawn in English first and the text is then replaced, so marking, similar questions and simulations
   keep working from the original question. Undo: remove this file's script line from index.html. */
(function(){
if(typeof V==='undefined'||typeof db==='undefined'||typeof startQuiz==='undefined')return;
const gu=()=>store.get('lang','en')==='gu',on=()=>gu()&&!store.get('guEn',false);
const M=new Map(),files={},GRP=q=>(q.cls||'')+'|'+(q.subj||'');
let index=null,indexing=null;
const key=q=>{const s=q.q+'\u0001'+(q.o||[]).join('\u0001');let a=0x811c9dc5,b=0x1234567;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,16777619)^(b>>>13)}return (a>>>0).toString(36)+(b>>>0).toString(36)};
const memo=new WeakMap(),keyOf=q=>{let k=memo.get(q);if(!k)memo.set(q,k=key(q));return k};
const tr=q=>q&&q.q&&q.o?M.get(keyOf(q)):null;
const isNew=q=>/^gu1_/.test(q&&q.id||'');
const getIndex=()=>index?Promise.resolve(index):indexing||(indexing=fetch('data/gu/index.json?d='+new Date().toISOString().slice(0,10)).then(r=>r.ok?r.json():Promise.reject()).then(j=>index=j).catch(()=>{indexing=null;return {g:{}}}));
/* load the translation files that these questions need; true when something new arrived */
function need(list,max){return getIndex().then(ix=>{const g=[...new Set((list||[]).filter(Boolean).map(GRP))].filter(k=>ix.g[k]&&files[k]!==1).slice(0,max||12);
 return Promise.all(g.map(k=>files[k]||(files[k]=fetch('data/gu/'+ix.g[k][0]+'.json?v='+ix.g[k][1]).then(r=>r.ok?r.json():Promise.reject()).then(j=>{for(const x in j)M.set(x,j[x]);files[k]=1;return true}).catch(()=>{delete files[k];return false})))).then(r=>r.some(Boolean))})}

/* ---------- new Gujarati questions join the bank ---------- */
let newQ=null,base=null,joined=null;
const loadNew=()=>newQ?Promise.resolve():new Promise(ok=>{const s=document.createElement('script');s.src='data/gu-new.js?v=1';s.onload=()=>{newQ=window.SEED_GU||[];base=null;ok()};s.onerror=()=>ok();document.head.appendChild(s)});
const _qs=db.qs;db.qs=function(){const b=_qs.apply(this,arguments);if(!newQ||!newQ.length||!gu())return b;if(b!==base){base=b;joined=newQ.concat(b)}return joined};
if(db.saveQs){const _sv=db.saveQs;db.saveQs=function(v){return _sv.call(this,(v||[]).filter(q=>!isNew(q)))}}

/* ---------- put the Gujarati text into the drawn page ---------- */
const LAB={'Well done, that is right!':'શાબાશ, સાચો જવાબ!','Correct! Great thinking.':'સાચું! સરસ વિચાર્યું.','Excellent, you got it!':'ઉત્તમ, તમે સાચા છો!','Right answer, keep going!':'સાચો જવાબ, આગળ વધો!','Not quite. Let us learn this one.':'આ સાચું નથી. ચાલો સમજીએ.','✓ Correct answer':'✓ સાચો જવાબ','✗ Your answer':'✗ તમારો જવાબ','1. Why this is the answer':'1. આ જ જવાબ કેમ','Your progress':'તમારી પ્રગતિ','right':'સાચા','wrong':'ખોટા','mastered':'પાકા','Right':'સાચું','Wrong':'ખોટું','Mastered after practice':'અભ્યાસથી પાકું','End practice and see result':'અભ્યાસ પૂરો કરી પરિણામ જુઓ','✅ See my result':'✅ મારું પરિણામ','Skip →':'છોડો →','Explanation:':'સમજૂતી:','Answered':'જવાબ આપ્યો','Not answered':'જવાબ બાકી','Marked':'ચિહ્નિત','Question palette':'પ્રશ્નોની યાદી'};
const rep=(h,a,b)=>a&&b&&a!==b?h.split(a).join(b):h;
const why=(s,w)=>String(s||'').replace(w,'');
const W1=/^\s*(<b>)?Answer: [^.<]*\.\s*(?=\S)/,W2=/^\s*(<b>)?(સાચો )?જવાબ\s*[::]\s*[^.<]*\.\s*(?=\S)/;
function put(h,q){const t=tr(q);if(!t)return h;const [a,o,x]=t;
 const e=typeof esc==='function'?esc:s=>s;
 h=rep(h,'>'+q.q+'<','>'+a+'<');if(e(q.q)!==q.q)h=rep(h,'>'+e(q.q)+'<','>'+a+'<');
 q.o.forEach((s,i)=>{if(s===o[i])return;h=rep(h,'<span>'+s+'<','<span>'+o[i]+'<');h=rep(h,'. '+s+'</b>','. '+o[i]+'</b>');h=rep(h,'>'+s+'</span>','>'+o[i]+'</span>')});
 if(q.ex&&x){h=rep(h,'>'+why(q.ex,W1)+'<','>'+why(x,W2)+'<');h=rep(h,'>'+q.ex+'<','>'+x+'<');h=rep(h,'</b> '+q.ex+'<','</b> '+x+'<')}
 return h}
const bar=(q,big)=>{const has=tr(q)||isNew(q),btn=(v,l,c)=>`<button type="button" aria-pressed="${c}" class="${c?'on':''}" onclick="guShow(${v})">${l}</button>`;
 return `<div class="gu-bar">${isNew(q)?'':`<span role="group" aria-label="પ્રશ્નની ભાષા">${btn(0,'ગુજરાતી',on())}${btn(1,'English',!on())}</span>`}<small>${isNew(q)?'નવો ગુજરાતી પ્રશ્ન':!on()?'':has?'કમ્પ્યુટરથી કરેલો અનુવાદ. શંકા હોય તો English જુઓ.':'આ પ્રશ્નનો ગુજરાતી અનુવાદ હજી આવવાનો છે.'}</small></div>`};
function draw(h,list,cur){if(!gu()||typeof h!=='string')return h;
 if(cur)h=h.replace(/<div class="qq"[^>]*>/,m=>bar(cur)+m);
 if(!on())return h;list.forEach(q=>{h=put(h,q)});
 for(const k in LAB)h=rep(h,'>'+k+'<','>'+LAB[k]+'<');return rep(h,'<p>Correct answer: <b>','<p>સાચો જવાબ: <b>')}
window.guShow=en=>{store.set('guEn',!!en);render()};
const st=document.createElement('style');st.textContent='.gu-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 2px}.gu-bar span{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden}.gu-bar button{min-height:36px;padding:4px 14px;border:0;background:transparent;color:inherit;font:inherit;font-size:.86rem;cursor:pointer}.gu-bar button.on{background:#0B1F5C;color:#fff;font-weight:700}.gu-bar button:focus-visible{outline:3px solid #2F8FE8;outline-offset:-3px}.gu-bar small{opacity:.8}';document.head.appendChild(st);

/* every question on the page now: the quiz or test, and its related questions */
const boosts=()=>quiz&&quiz.boost?Object.values(quiz.boost).flatMap(b=>b.list||[]):[];
const quizList=()=>quiz?[...quiz.items,...boosts()]:[];
const shown=()=>{const q=quiz&&quiz.items[quiz.i],b=quiz&&quiz.boost&&q&&quiz.boost[q.id];return b&&b.on&&b.list.length?b.list[b.i]:q};
const asked=new WeakSet();
function fetchFor(list){if(!gu())return;const l=list.filter(q=>q&&!asked.has(q));if(!l.length)return;l.forEach(q=>asked.add(q));
 need(l).then(n=>{if(n&&view==='quiz')render()})}
const _q=V.quiz;V.quiz=function(){const h=_q.apply(this,arguments);if(!gu()||!quiz)return h;const l=quizList();fetchFor(l);
 return quiz.done?draw(h,l,null):draw(h,[shown()].filter(Boolean),shown())};
const _r=V.result;V.result=function(){const h=_r.apply(this,arguments);if(!gu()||!quiz)return h;const l=quizList();fetchFor(l);return draw(h,l,null)};

/* ---------- Live Quiz: the host's questions go out in Gujarati ---------- */
if(typeof lqHost==='function'&&typeof lqSrc==='function'){let host=false;const _s=lqSrc,_h=lqHost;
 lqSrc=function(){const r=_s.apply(this,arguments);if(!host||!r||!Array.isArray(r.pool))return r;
  return {...r,pool:r.pool.map(q=>{const t=tr(q);return t?{...q,q:t[0],o:t[1],ex:t[2]}:q})}};
 lqHost=async function(){if(!on()||(LQ.set&&LQ.set.src==='gk'))return _h.apply(this,arguments);
  try{await need(_s().pool||[],LQ.set.cls?20:6)}catch(e){}host=true;let p;try{p=_h.apply(this,arguments)}finally{host=false}return p}}

function start(){if(!gu())return;getIndex();if(!newQ)loadNew().then(()=>{if(gu()&&newQ&&/^(practice|test|quiz)$/.test(view)&&!(view==='quiz'&&quiz&&!quiz.done))render()})}
const _l=setLang;setLang=function(){const r=_l.apply(this,arguments);start();return r};
start();
window.guDebug={M,key,need,tr,index:()=>index};
})();
