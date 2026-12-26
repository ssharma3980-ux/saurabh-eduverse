/* Saurabh Eduverse app code, moved out of index.html for speed (cached, parsed off the main thread). Edit here; index.html loads it at the same place. */

/* ============ TEST SERIES (NEET / JEE full mocks, loaded on demand) ============ */
const TS_VER='cuet10';
const TS=[
 {key:'neet-model',icon:'🩺',title:'NEET UG Model Papers',sub:'Full paper · Physics, Chemistry, Botany, Zoology',mins:200,
  tests:[1,2,3].map(n=>({n,file:'neet-model-paper'+n+'.js',v:'NEET_MODEL_PAPER_'+n,name:'NEET Model Paper '+n}))},
 {key:'neet-exp',icon:'🎯',title:'NEET · Expert Live Tests',sub:'Original expert-level questions in current NEET formats · Biology, Chemistry, Physics · +4/−1',mins:180,
  tests:[{n:1,file:'neet-expert-test1.js',v:'NEET_EXP_TEST_1',name:'NEET Expert full mock 1 · 180 Q'},{n:2,file:'neet-expert-test2.js',v:'NEET_EXP_TEST_2',name:'NEET Expert full mock 2 · 180 Q'},{n:3,file:'neet-expert-test3.js',v:'NEET_EXP_TEST_3',name:'NEET Expert full mock 3 · 180 Q'},{n:4,file:'neet-expert-test4.js',v:'NEET_EXP_TEST_4',name:'NEET Expert full mock 4 · 180 Q'},{n:5,file:'neet-expert-test5.js',v:'NEET_EXP_TEST_5',name:'NEET Expert full mock 5 · 180 Q'},{n:6,file:'neet-expert-test6.js',v:'NEET_EXP_TEST_6',name:'NEET Expert full mock 6 · 180 Q'},{n:7,file:'neet-expert-test7.js',v:'NEET_EXP_TEST_7',name:'NEET Expert full mock 7 · 180 Q'},{n:8,file:'neet-expert-test8.js',v:'NEET_EXP_TEST_8',name:'NEET Expert full mock 8 · 180 Q'},{n:9,file:'neet-expert-test9.js',v:'NEET_EXP_TEST_9',name:'NEET Expert full mock 9 · 180 Q'},{n:10,file:'neet-expert-test10.js',v:'NEET_EXP_TEST_10',name:'NEET Expert full mock 10 · 180 Q'},{n:11,file:'neet-expert-test11.js',v:'NEET_EXP_TEST_11',name:'NEET Expert full mock 11 · 180 Q'}]},
 {key:'neet-pyq',icon:'📜',title:'NEET · PYQ-style Live Tests',sub:'Original questions on concepts asked in NEET 2015–2026 · Biology, Chemistry, Physics · +4/−1',mins:200,
  tests:[{n:1,file:'neet-own-test1.js',v:'NEET_OWN_TEST_1',name:'NEET full mock test 1 · 180 Q'},{n:2,file:'neet-own-test2.js',v:'NEET_OWN_TEST_2',name:'NEET full mock test 2 · 180 Q'},{n:3,file:'neet-own-test3.js',v:'NEET_OWN_TEST_3',name:'NEET full mock test 3 · 180 Q'},{n:4,file:'neet-own-test4.js',v:'NEET_OWN_TEST_4',name:'NEET full mock test 4 · 180 Q'},{n:5,file:'neet-own-test5.js',v:'NEET_OWN_TEST_5',name:'NEET Biology test 1 · 90 Q'},{n:6,file:'neet-own-test6.js',v:'NEET_OWN_TEST_6',name:'NEET Biology test 2 · 90 Q'},{n:7,file:'neet-own-test7.js',v:'NEET_OWN_TEST_7',name:'NEET Biology test 3 · 90 Q'},{n:8,file:'neet-own-test8.js',v:'NEET_OWN_TEST_8',name:'NEET Biology test 4 · 90 Q'},{n:9,file:'neet-own-test9.js',v:'NEET_OWN_TEST_9',name:'NEET Biology test 5 · 85 Q'},{n:10,file:'neet-own-test10.js',v:'NEET_OWN_TEST_10',name:'NEET Physics test 1 · 45 Q'},{n:11,file:'neet-own-test11.js',v:'NEET_OWN_TEST_11',name:'NEET Physics test 2 · 45 Q'}]},
 {key:'neet-top',icon:'🔥',title:'NEET Physics · Top Series',sub:'45 Q · above-average difficulty',mins:50,
  tests:[1,2,3].map(n=>({n,file:'neet-adv-physics-mock'+n+'.js',v:'NEET_ADV_PHY_MOCK_'+n,name:'NEET Physics Top Series '+n}))},
 {key:'neet-phy',icon:'⚛️',title:'NEET Physics · Full Tests',sub:'45 Q · NEET pattern',mins:50,
  tests:Array.from({length:13},(_,i)=>i+1).map(n=>({n,file:'neet-physics-mock'+n+'.js',v:'NEET_PHY_MOCK_'+n,name:'NEET Physics Full Test '+n}))},
 {key:'jee-full',icon:'🏁',title:'JEE Main · Full Tests (2026 pattern)',sub:'75 Q · Physics, Chemistry, Maths · 20 MCQ + 5 numerical each · both original papers on the 2026 pattern',mins:180,
  tests:[{n:1,file:'jee-full-test1.js',v:'JEE_FULL_TEST_1',name:'JEE Main Full Test 1 · Original'},{n:2,file:'jee-full-test2.js',v:'JEE_FULL_TEST_2',name:'JEE Main Full Test 2 · Original'}]},
 {key:'jee-phy',icon:'🎯',title:'JEE Main Physics · Mocks',sub:'25 Q · 20 MCQ + 5 numerical',mins:60,
  tests:Array.from({length:10},(_,i)=>i+1).map(n=>({n,file:'jee-physics-mock'+n+'.js',v:'JEE_PHY_MOCK_'+n,name:'JEE Main Physics Mock '+n}))}, {key:'jee-pyq',icon:'📜',title:'JEE Main Physics · Chapter Tests (original)',sub:'One chapter per test · 56 to 94 Q · original questions with worked answers · official past papers are linked in the Exam Library',mins:180,
  tests:Array.from({length:10},(_,i)=>i+1).map(n=>({n,file:'jee-pyq-test'+n+'.js',v:'JEE_PYQ_TEST_'+n,name:'JEE Main Physics Chapter Test '+n}))},
 {key:'cuet-dom',icon:'🎓',title:'CUET UG · Tests (science, commerce, humanities, English, General Test)',sub:'50 Q · all compulsory · CUET 2026 pattern · original questions',mins:60,mk:[5,1],
  tests:[{n:1,file:'cuet-phy-test1.js',v:'CUET_PHY_TEST_1',name:'CUET Physics Test 1'},{n:2,file:'cuet-phy-test2.js',v:'CUET_PHY_TEST_2',name:'CUET Physics Test 2'},{n:3,file:'cuet-chem-test1.js',v:'CUET_CHEM_TEST_1',name:'CUET Chemistry Test 1'},{n:4,file:'cuet-chem-test2.js',v:'CUET_CHEM_TEST_2',name:'CUET Chemistry Test 2'},{n:5,file:'cuet-math-test1.js',v:'CUET_MATH_TEST_1',name:'CUET Mathematics Test 1'},{n:6,file:'cuet-bio-test1.js',v:'CUET_BIO_TEST_1',name:'CUET Biology Test 1'},{n:7,file:'cuet-bio-test2.js',v:'CUET_BIO_TEST_2',name:'CUET Biology Test 2'},{n:8,file:'cuet-eng-test1.js',v:'CUET_ENG_TEST_1',name:'CUET English Test 1'},{n:9,file:'cuet-gat-test1.js',v:'CUET_GAT_TEST_1',name:'CUET General Test 1'},{n:10,file:'cuet-acc-test1.js',v:'CUET_ACC_TEST_1',name:'CUET Accountancy Test 1'},{n:11,file:'cuet-eco-test1.js',v:'CUET_ECO_TEST_1',name:'CUET Economics Test 1'},{n:12,file:'cuet-bst-test1.js',v:'CUET_BST_TEST_1',name:'CUET Business Studies Test 1'},{n:13,file:'cuet-his-test1.js',v:'CUET_HIS_TEST_1',name:'CUET History Test 1'},{n:14,file:'cuet-pol-test1.js',v:'CUET_POL_TEST_1',name:'CUET Political Science Test 1'},{n:15,file:'cuet-geo-test1.js',v:'CUET_GEO_TEST_1',name:'CUET Geography Test 1'},{n:16,file:'cuet-psy-test1.js',v:'CUET_PSY_TEST_1',name:'CUET Psychology Test 1'},{n:17,file:'cuet-soc-test1.js',v:'CUET_SOC_TEST_1',name:'CUET Sociology Test 1'},{n:18,file:'cuet-cs-test1.js',v:'CUET_CS_TEST_1',name:'CUET Computer Science Test 1'},{n:19,file:'cuet-evs-test1.js',v:'CUET_EVS_TEST_1',name:'CUET Environmental Science Test 1'},{n:20,file:'cuet-ped-test1.js',v:'CUET_PED_TEST_1',name:'CUET Physical Education Test 1'},{n:21,file:'cuet-hsc-test1.js',v:'CUET_HSC_TEST_1',name:'CUET Home Science Test 1'},{n:22,file:'cuet-agr-test1.js',v:'CUET_AGR_TEST_1',name:'CUET Agriculture Test 1'},{n:23,file:'cuet-med-test1.js',v:'CUET_MED_TEST_1',name:'CUET Mass Media Test 1'},{n:24,file:'cuet-ant-test1.js',v:'CUET_ANT_TEST_1',name:'CUET Anthropology Test 1'},{n:25,file:'cuet-fa-test1.js',v:'CUET_FA_TEST_1',name:'CUET Fine Arts Test 1'},{n:26,file:'cuet-pa-test1.js',v:'CUET_PA_TEST_1',name:'CUET Performing Arts Test 1'},{n:27,file:'cuet-kt-test1.js',v:'CUET_KT_TEST_1',name:'CUET Knowledge Tradition Test 1'},{n:28,file:'cuet-hin-test1.js',v:'CUET_HIN_TEST_1',name:'CUET Hindi Test 1'},{n:29,file:'cuet-guj-test1.js',v:'CUET_GUJ_TEST_1',name:'CUET Gujarati Test 1'}]},
 {key:'ca-p3',icon:'📐',title:'CA Foundation Paper 3 · Quantitative Aptitude',sub:'100 MCQ · Maths 40 + Reasoning 20 + Statistics 40',mins:120,mk:[1,0.25],
  tests:Array.from({length:10},(_,i)=>i+1).map(n=>({n,file:'ca-foundation-p3-model'+n+'.js',v:'CAF_P3_MODEL_'+n,name:'CA Foundation Paper 3 · Model Paper '+n}))},
 {key:'ca-p4',icon:'📈',title:'CA Foundation Paper 4 · Business Economics',sub:'100 MCQ · all 10 chapters',mins:120,mk:[1,0.25],
  tests:Array.from({length:10},(_,i)=>i+1).map(n=>({n,file:'ca-foundation-p4-model'+n+'.js',v:'CAF_P4_MODEL_'+n,name:'CA Foundation Paper 4 · Model Paper '+n}))},
];
TS.forEach(g=>g.tests.forEach(t=>t.name=t.name.replace(/ · \d+ Q$/,'')));
const TS_LOADED={},TSQ={};const tsAll=()=>Object.values(TSQ);
function tsLoad(t){if(TS_LOADED[t.v])return Promise.resolve(TS_LOADED[t.v]);
 return new Promise((ok,bad)=>{const s=document.createElement('script');s.src='data/'+t.file+'?v='+TS_VER;
  s.onload=()=>{try{TS_LOADED[t.v]=(0,eval)(t.v);ok(TS_LOADED[t.v])}catch(e){bad(e)}};s.onerror=()=>bad(new Error('load'));document.head.appendChild(s)})}
const tsTxt=s=>esc(s).replace(/\n( *)/g,(m,sp)=>'<br>'+'&nbsp;'.repeat(sp.length));
function tsItems(t,obj){const r=obj.questions.map((q,k)=>{const sec=q.section&&q.section.length>1?q.section:(q.type==='NVT'?'Numerical':'Physics');
 const nv=q.type==='NVT';const base={id:'ts_'+t.v+'_'+(q.id||k),q:(q.img?`<img src="${esc(q.img)}" alt="" loading="lazy" style="max-width:100%;border-radius:10px">`:'')+tsTxt(q.q||'')+((q.year||q.freq)?`<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${q.year?`<span class="pill">📅 Year ${q.year}</span>`:''}${q.freq?`<span class="pill t">★ Frequently asked · similar question in ${q.freq} shifts</span>`:''}</div>`:''),chap:q.chapter||q.topic||sec,subj:sec,sec:sec,diff:'std',
  type:nv?'Numerical':(q.format&&q.format!=='MCQ'?q.format:''),status:obj.status||'Approved – checked by Saurabh Sir',src:obj.title};
 if(nv)return {...base,o:[],a:0,nvt:true,nans:Number(q.ans),alts:(q.alt||[]).map(Number),ex:'<b>Answer: '+esc(q.ans)+(q.alt?' (or '+esc(q.alt.join(' or '))+')':'')+(q.unit?' '+esc(q.unit):'')+'</b><br>'+tsTxt(q.ex||'')};
 return {...base,o:q.o.map(tsTxt),a:q.a,ex:tsTxt(q.ex||'')}});r.forEach(q=>TSQ[q.id]=q);return r}
let TS_OPEN='';
function startTS(key,n){const g=TS.find(x=>x.key===key),t=g.tests.find(x=>x.n===n);
 tsLoad(t).then(obj=>{const items=tsItems(t,obj);const mk={};const w=g.mk||[4,1];items.forEach(q=>mk[q.id]=[w[0],w[1],q.sec]);
  startQuiz(items,t.name,{mins:g.mins,keep:true,note:esc(obj.structure||'')+'<br>'+esc(obj.note||'')});quiz.mk=mk;quiz.nv={};quiz.test=true;render()})
 .catch(()=>alert('Could not load this test. Please check your internet connection and try again.'))}
V.tseries=()=>{const hi=uxHi(),L=(e,h)=>hi?h:e,F0=window.HOME&&HOME.fits?HOME.fits():null,F=F0&&TS.some(F0.ts)?F0:null,
  short=t=>t.name.replace(/^CUET /,'').replace(/ Test (\d+)$/,(m,n)=>+n>1?' '+n:'');
 return `<div class="ds"><section><button class="ds-link" onclick="go('exams')">${L('Back to exams','परीक्षाओं पर वापस')}</button>
 <h1 style="font-size:clamp(1.9rem,3.4vw,2.9rem)">${L('Full-length tests','पूरे टेस्ट')}</h1>
 <p class="lead">${F?L('Timed papers with exam marking and a score for each section. These are original papers by Saurabh Eduverse, not official papers.','समयबद्ध पेपर, परीक्षा जैसी मार्किंग और हर भाग के अंक के साथ। ये Saurabh Eduverse के अपने पेपर हैं, आधिकारिक पेपर नहीं।'):L('Timed NEET, JEE and CA Foundation papers with exam marking and a score for each section. These are original papers by Saurabh Eduverse, not official NTA or ICAI papers.','NEET, JEE और CA Foundation के समयबद्ध पेपर, परीक्षा जैसी मार्किंग और हर भाग के अंक के साथ। ये Saurabh Eduverse के अपने पेपर हैं, NTA या ICAI के आधिकारिक पेपर नहीं।')}</p></section>
 ${TS.filter(g=>!F||F.ts(g)).map(g=>`<section id="ts-${g.key}" style="scroll-margin-top:90px"><div class="ds-head"><div><h2>${esc((F&&g.key==='cuet-dom'?'CUET UG · '+L('Tests for your subjects','आपके विषयों के टेस्ट'):g.title).replace(' · ',': '))}</h2><p class="lead">${esc(g.sub.replace(/ · \+4\/−1/,'').replace(/(^| · )[\d to]+ (Q|MCQ)(?= · |$)/g,'').replace(/^ · /,'').replace(/\s·\s/g,', '))}</p></div><p class="ds-tsm"><b>${g.mins}</b> ${L('minutes','मिनट')}<br><b>+${g.mk?g.mk[0]:4}</b> ${L('right','सही')}, <b>−${g.mk?g.mk[1]:1}</b> ${L('wrong','गलत')}</p></div>
  <div class="ds-tsg">${g.tests.filter(t=>!F||F.paper(g,t)).map(t=>`<button class="ds-btn alt" onclick="startTS('${g.key}',${t.n})" aria-label="${L('Start','शुरू करें')} ${esc(t.name||g.title+' '+t.n)}">${F&&g.key==='cuet-dom'?esc(short(t)):L('Test','टेस्ट')+' '+t.n}</button>`).join('')}</div></section>`).join('')}</div>`};
/* Numerical-answer input for JEE Section B */
{const _q=V.quiz;V.quiz=function(){let h=_q.apply(this,arguments);if(!quiz||quiz.done)return h;const q=quiz.items[quiz.i];if(!q||!q.nvt)return h;
 const v=quiz.nv&&q.id in quiz.nv?quiz.nv[q.id]:'';
 const box=`<div class="card" style="margin:10px 0;background:var(--t1,#eef6ff)"><p><b>Numerical answer</b></p><div class="row" style="gap:8px;flex-wrap:wrap"><input id="nvIn" type="number" step="any" inputmode="decimal" value="${v}" placeholder="Type your answer" style="flex:1;min-width:160px;padding:10px;border-radius:10px;border:1px solid var(--line)"><button class="btn p sm" style="flex:0" onclick="nvSave()">Save answer</button>${v!==''?`<button class="btn ghost sm" style="flex:0" onclick="nvClear()">Clear</button>`:''}</div>${v!==''?`<p class="small dim" style="margin-top:6px">Saved: <b>${esc(v)}</b></p>`:''}</div>`;
 return h.replace('<div class="qnav">',box+'<div class="qnav">')}}
function nvSave(){const q=quiz.items[quiz.i],el=document.getElementById('nvIn');const x=parseFloat(el&&el.value);quiz.nv=quiz.nv||{};
 if(isNaN(x)){nvClear();return}quiz.nv[q.id]=x;const ok=[q.nans,...(q.alts||[])].some(v=>Math.abs(x-v)<=Math.max(0.01,Math.abs(v)*0.01));quiz.ans[q.id]=ok?q.a:-1;render()}
function nvClear(){const q=quiz.items[quiz.i];if(quiz.nv)delete quiz.nv[q.id];delete quiz.ans[q.id];render()}
/* EXAM MODE: NEET Expert full mocks use an exam-style layout (question palette with status, sections, timer, Save & Next, Mark for Review, summary on submit). Original design; not a copy of any official interface. */
{const st=document.createElement('style');
 st.textContent='.exm{display:grid;grid-template-columns:1fr 300px;gap:14px;max-width:1200px;margin:0 auto}@media(max-width:860px){.exm{grid-template-columns:1fr}}.exm .xt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:#13245A;color:#fff;padding:10px 14px;border-radius:14px;margin-bottom:10px}.exm .xtab{border:1px solid var(--line);background:#fff;color:#1d2f55;padding:6px 12px;border-radius:10px;cursor:pointer;font:600 13px system-ui;white-space:nowrap}.exm .xtab.on{background:#2f8fe0;color:#fff;border-color:#2f8fe0}.exm .xpal{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}.exm .xp{height:40px;border-radius:10px;border:1px solid var(--line);background:#f3f7fc;font:700 13px system-ui;cursor:pointer;color:#1d2f55}.exm .xp.na{background:#ef5b4c;color:#fff;border-color:#ef5b4c}.exm .xp.ans{background:#22a06b;color:#fff;border-color:#22a06b}.exm .xp.rev{background:#8A5A00;color:#fff;border-color:#8A5A00;border-radius:50%}.exm .xp.arv{background:#8A5A00;color:#fff;border-color:#14b8a6;box-shadow:inset 0 0 0 3px #22a06b;border-radius:50%}.exm .xp.cur{outline:3px solid #2f8fe0;outline-offset:2px}.exm .xb{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.exm .xb button{border:0;padding:10px 14px;border-radius:10px;font:600 14px system-ui;cursor:pointer;color:#fff}.exm .xb button:disabled{opacity:.4;cursor:not-allowed}@media (prefers-reduced-motion:reduce){.exm *{transition:none!important}}';
 document.head.appendChild(st);}
{const SW={new:'Not visited',na:'Not answered',ans:'Answered',rev:'Marked for review',arv:'Answered & marked'};
 const isExam=()=>quiz&&!quiz.done&&quiz.items&&quiz.items[0]&&/^ts_(NEET_EXP_TEST|JEE_PHY_MOCK|JEE_PYQ_TEST|JEE_FULL_TEST)_/.test(String(quiz.items[0].id));
 const xstat=i=>{const q=quiz.items[i];if(!(quiz.vis&&quiz.vis[q.id]))return 'new';const a=q.id in quiz.ans,m=!!quiz.marked[q.id];return a&&m?'arv':m?'rev':a?'ans':'na'};
 window.examGo=k=>{quiz.i=Math.max(0,Math.min(quiz.items.length-1,k));render()};
 const nvKeep=()=>{const q=quiz.items[quiz.i],el=document.getElementById('nvIn');if(!q.nvt||!el)return;if(el.value.trim()==='')nvClear();else nvSave()};
 window.examSaveNext=()=>{nvKeep();if(quiz.i<quiz.items.length-1)mv(1);else render()};
 window.examClear=()=>{const q=quiz.items[quiz.i];if(quiz.nv)delete quiz.nv[q.id];delete quiz.ans[q.id];render()};
 window.examMarkNext=()=>{nvKeep();quiz.marked[quiz.items[quiz.i].id]=true;if(quiz.i<quiz.items.length-1)mv(1);else render()};
 function examView(){
   const N=quiz.items.length,i=quiz.i,q=quiz.items[i];
   quiz.vis=quiz.vis||{};quiz.vis[q.id]=true;
   const key=x=>x.sec||x.subj||'';
   const secs=[...new Set(quiz.items.map(key))];
   const cnt={new:0,na:0,ans:0,rev:0,arv:0};quiz.items.forEach((_,k)=>cnt[xstat(k)]++);
   return `<div class="exm"><div class="card">
    <div class="xt"><div><div class="small" style="color:#cfe6ff">${esc(quiz.label)}</div><b>Question ${i+1} / ${N}</b></div>${quiz.end?'<span class="timer" id="timer">${leftText()}</span>':''}</div>
    <div class="row" style="gap:6px;overflow-x:auto;margin-bottom:10px">${secs.map(s=>`<button class="xtab ${key(q)===s?'on':''}" onclick="examGo(${quiz.items.findIndex(x=>key(x)===s)})">${esc(s)}</button>`).join('')}</div>
    <div class="small"><span class="pill">${esc(key(q))}</span>${q.topic?` <span class="pill">${esc(q.topic)}</span>`:''}</div>
    <div class="qq" style="margin-top:10px">${String(q.q).replace(/&lt;br\s*\/?&gt;/gi,'<br>')}</div>
    ${q.nvt?`<div class="card" style="margin:10px 0;background:var(--t1,#eef6ff)"><p><b>Numerical answer</b></p><input id="nvIn" type="number" step="any" inputmode="decimal" value="${quiz.nv&&q.id in quiz.nv?quiz.nv[q.id]:''}" placeholder="Type your answer" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--line)"></div>`:q.o.map((o,k)=>`<button class="opt ${quiz.ans[q.id]===k?'sel':''}" onclick="pick(${k})"><span class="L">${'ABCD'[k]}</span><span>${o}</span></button>`).join('')}
    <div class="xb">
      <button style="background:#22a06b" onclick="examSaveNext()">Save &amp; Next</button>
      <button style="background:#fff;color:#1d2f55;border:1px solid var(--line)" onclick="examClear()">Clear Response</button>
      <button style="background:#8A5A00" onclick="examMarkNext()">Mark for Review &amp; Next</button>
    </div>
    <div class="xb" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:12px">
      <div class="row" style="gap:8px"><button style="background:#fff;color:#1d2f55;border:1px solid var(--line)" onclick="mv(-1)" ${i?'':'disabled'}>&lt;&lt; Back</button><button style="background:#2f8fe0" onclick="mv(1)" ${i<N-1?'':'disabled'}>Next &gt;&gt;</button></div>
      <button style="background:#1d2f55" onclick="finish()">Submit</button>
    </div>
   </div>
   <div class="card"><div class="xpal">${quiz.items.map((x,k)=>`<button class="xp ${xstat(k)} ${k===i?'cur':''}" onclick="examGo(${k})" title="${SW[xstat(k)]}">${k+1}</button>`).join('')}</div>
    <div class="small" style="margin-top:12px;line-height:1.9">${['new','na','ans','rev','arv'].map(k=>`<div>${SW[k]}: <b>${cnt[k]}</b></div>`).join('')}</div>
    <button style="width:100%;margin-top:12px;background:#1d2f55;color:#fff;border:0;padding:10px;border-radius:10px;font:600 14px system-ui;cursor:pointer" onclick="finish()">Submit test</button>
   </div></div>`;}
 const _xq=V.quiz;V.quiz=function(){if(isExam())return examView();return _xq.apply(this,arguments)};
}

