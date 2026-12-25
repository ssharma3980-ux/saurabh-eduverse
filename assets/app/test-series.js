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
  startQuiz(items,t.name,{mins:g.mins,keep:true,note:esc(obj.structure||'')+'<br>'+esc(obj.note||'')});quiz.mk=mk;quiz.nv={};render()})
 .catch(()=>alert('Could not load this test. Please check your internet connection and try again.'))}
V.tseries=()=>`<button class="btn ghost sm" style="flex:0;margin-bottom:12px" onclick="go('exams')">← All exams</button>
 <div class="sechead"><div><p class="eye">Test series</p><h2>NEET, JEE & CA Foundation full-length tests</h2><p>Timed, with exam-style marking and a section-wise score at the end. Original papers in the latest exam pattern by Saurabh Eduverse – not official NTA or ICAI papers.</p></div></div><br>
 ${TS.map(g=>`<div class="card" id="ts-${g.key}" style="margin-bottom:14px;scroll-margin-top:80px"><div class="row between" style="align-items:center"><div><p class="eye">${g.icon} ${esc(g.sub)} · ${g.mins} min · ${g.mk?'+'+g.mk[0]+' / −'+g.mk[1]:'+4 / −1'}</p><h3 style="font-size:1.2rem">${esc(g.title)}</h3></div><span class="pill t" style="flex:0 0 auto">${g.tests.length} tests</span></div>${g.key==='ca-p3'?`<p class="small dim" style="margin-top:8px">Original model papers in the ICAI new-scheme pattern (100 marks, 2 hours, ¼ mark negative). Marked “Draft – needs teacher review”. For ICAI's own past papers, MTPs and RTPs, visit the <a href="https://boslive.icai.org/" target="_blank" rel="noopener">ICAI BoS Knowledge Portal</a>.</p>`:''}
  <div class="mockrow" style="margin-top:10px">${g.tests.map(t=>`<button class="btn ghost sm" onclick="startTS('${g.key}',${t.n})"><b>Test ${t.n}</b><small>Start ▶</small></button>`).join('')}</div></div>`).join('')}`;
/* Numerical-answer input for JEE Section B */
{const _q=V.quiz;V.quiz=function(){let h=_q.apply(this,arguments);if(!quiz||quiz.done)return h;const q=quiz.items[quiz.i];if(!q||!q.nvt)return h;
 const v=quiz.nv&&q.id in quiz.nv?quiz.nv[q.id]:'';
 const box=`<div class="card" style="margin:10px 0;background:var(--t1,#eef6ff)"><p class="eye">Numerical answer</p><div class="row" style="gap:8px;flex-wrap:wrap"><input id="nvIn" type="number" step="any" inputmode="decimal" value="${v}" placeholder="Type your answer" style="flex:1;min-width:160px;padding:10px;border-radius:10px;border:1px solid var(--line)"><button class="btn p sm" style="flex:0" onclick="nvSave()">Save answer</button>${v!==''?`<button class="btn ghost sm" style="flex:0" onclick="nvClear()">Clear</button>`:''}</div>${v!==''?`<p class="small dim" style="margin-top:6px">Saved: <b>${esc(v)}</b></p>`:''}</div>`;
 return h.replace('<div class="row" style="margin-top:14px">',box+'<div class="row" style="margin-top:14px">')}}
function nvSave(){const q=quiz.items[quiz.i],el=document.getElementById('nvIn');const x=parseFloat(el&&el.value);quiz.nv=quiz.nv||{};
 if(isNaN(x)){nvClear();return}quiz.nv[q.id]=x;const ok=[q.nans,...(q.alts||[])].some(v=>Math.abs(x-v)<=Math.max(0.01,Math.abs(v)*0.01));quiz.ans[q.id]=ok?q.a:-1;render()}
function nvClear(){const q=quiz.items[quiz.i];if(quiz.nv)delete quiz.nv[q.id];delete quiz.ans[q.id];render()}
/* EXAM MODE: NEET Expert full mocks use an exam-style layout (question palette with status, sections, timer, Save & Next, Mark for Review, summary on submit). Original design; not a copy of any official interface. */
{const st=document.createElement('style');
 st.textContent='.exm{display:grid;grid-template-columns:1fr 300px;gap:14px;max-width:1200px;margin:0 auto}@media(max-width:860px){.exm{grid-template-columns:1fr}}.exm .xt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:linear-gradient(90deg,#1d2f55,#2b4c86);color:#fff;padding:10px 14px;border-radius:14px;margin-bottom:10px}.exm .xtab{border:1px solid var(--line);background:#fff;color:#1d2f55;padding:6px 12px;border-radius:10px;cursor:pointer;font:600 13px system-ui;white-space:nowrap}.exm .xtab.on{background:#2f8fe0;color:#fff;border-color:#2f8fe0}.exm .xpal{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}.exm .xp{height:40px;border-radius:10px;border:1px solid var(--line);background:#f3f7fc;font:700 13px system-ui;cursor:pointer;color:#1d2f55}.exm .xp.na{background:#ef5b4c;color:#fff;border-color:#ef5b4c}.exm .xp.ans{background:#22a06b;color:#fff;border-color:#22a06b}.exm .xp.rev{background:#7c5cff;color:#fff;border-color:#7c5cff;border-radius:50%}.exm .xp.arv{background:#7c5cff;color:#fff;border-color:#14b8a6;box-shadow:inset 0 0 0 3px #22a06b;border-radius:50%}.exm .xp.cur{outline:3px solid #2f8fe0;outline-offset:2px}.exm .xb{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.exm .xb button{border:0;padding:10px 14px;border-radius:10px;font:600 14px system-ui;cursor:pointer;color:#fff}.exm .xb button:disabled{opacity:.4;cursor:not-allowed}@media (prefers-reduced-motion:reduce){.exm *{transition:none!important}}';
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
    <div class="xt"><div><div class="small" style="color:#cfe6ff">${esc(quiz.label)}</div><b>Question ${i+1} / ${N}</b></div>${quiz.end?'<span class="timer" id="timer">⏱</span>':''}</div>
    <div class="row" style="gap:6px;overflow-x:auto;margin-bottom:10px">${secs.map(s=>`<button class="xtab ${key(q)===s?'on':''}" onclick="examGo(${quiz.items.findIndex(x=>key(x)===s)})">${esc(s)}</button>`).join('')}</div>
    <div class="small"><span class="pill">${esc(key(q))}</span>${q.topic?` <span class="pill">${esc(q.topic)}</span>`:''}</div>
    <div class="qq" style="margin-top:10px">${String(q.q).replace(/&lt;br\s*\/?&gt;/gi,'<br>')}</div>
    ${q.nvt?`<div class="card" style="margin:10px 0;background:var(--t1,#eef6ff)"><p class="eye">Numerical answer</p><input id="nvIn" type="number" step="any" inputmode="decimal" value="${quiz.nv&&q.id in quiz.nv?quiz.nv[q.id]:''}" placeholder="Type your answer" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--line)"></div>`:q.o.map((o,k)=>`<button class="opt ${quiz.ans[q.id]===k?'sel':''}" onclick="pick(${k})"><span class="L">${'ABCD'[k]}</span><span>${o}</span></button>`).join('')}
    <div class="xb">
      <button style="background:#22a06b" onclick="examSaveNext()">Save &amp; Next</button>
      <button style="background:#fff;color:#1d2f55;border:1px solid var(--line)" onclick="examClear()">Clear Response</button>
      <button style="background:#7c5cff" onclick="examMarkNext()">Mark for Review &amp; Next</button>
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
/* Mistake practice for test-series questions */
{const _r=V.result;V.result=function(){let h=_r.apply(this,arguments);if(quiz&&quiz.items[0]&&String(quiz.items[0].id).startsWith('ts_'))h=h.split('db.qs().filter(').join('tsAll().filter(');return h}}
/* Exams page — glass theme: banner, search + category, group tabs, exam cards */
{const _hE=V.home;V.home=function(){const h=_hE.apply(this,arguments);
 const card=`<section class="reveal" style="max-width:1100px;margin:18px auto;padding:0 14px"><div style="background:linear-gradient(135deg,#e0f2fe,#ede9fe);border:1px solid #cfe0f7;border-radius:20px;padding:20px;display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="font-size:44px">🎓</div><div style="flex:1 1 240px"><p class="eye" style="margin:0">For teachers, students &amp; parents</p><h2 style="margin:.1em 0">Saurabh Eduverse E-Class</h2><p style="margin:0;color:#4b5d78">A virtual classroom: join with a 4-digit class key, take teacher quizzes, practise and track progress.</p></div><a class="btn" href="eclass/" style="text-decoration:none">Open E-Class →</a></div></section>`;
 const i=h.indexOf('</section>');return i<0?h+card:h.slice(0,i+10)+card+h.slice(i+10)};try{if(view==='home')render()}catch(e){}}
{const GRP={Board:{ico:'📚',cats:['School-level & Olympiads'],board:1},Entrance:{ico:'🎓',cats:['Engineering','Medical','Science & Research','Management (MBA)','Law','Commerce & Professional','Design & Architecture']},Government:{ico:'🏛️',cats:['SSC','RRB (Railways)','UPSC','State PSC','Defence','Banking & Insurance','Teaching']},International:{ico:'🌐',cats:['International']}};
const grpOf=c=>Object.keys(GRP).find(g=>GRP[g].cats.includes(c))||'';
const EXI={'SSC CGL':'📋','SSC CHSL':'🪪','SSC MTS & Havaldar':'🧢','SSC GD Constable':'🛡️'};
xf.grp=xf.grp||'';
window.xSetGrp=g=>{xf={cat:'',state:'',q:xf.q||'',grp:xf.grp===g?'':g};render()};
window.xSetCat=c=>{xf={cat:c,state:'',q:xf.q||'',grp:c?grpOf(c):''};render()};
V.exams=function(){
 const qq=(xf.q||'').toLowerCase(),hit=e=>!qq||e.toLowerCase().includes(qq);
 const cats=xf.cat?[xf.cat]:xf.grp?GRP[xf.grp].cats:Object.keys(XCAT);
 const showBoard=!xf.cat&&(!xf.grp||GRP[xf.grp].board)&&hit('CBSE Class 10 Science');
 const card=(e,c,url)=>{const _x=typeof EXAMS!=='undefined'&&EXAMS.find(x=>x.name===e);if(_x&&_x.url)url=_x.url;const n=qCount(q=>q.cls===e);const syl=sylFor(e);const mock=typeof EXPAT!=='undefined'&&EXPAT[e];
  return `<article class="xcard" style="--c:${c.col}"><div class="xc-top"><div><h3>${esc(e)}</h3><p>${esc(c.body)}</p></div><span class="xc-ico">${EXI[e]||c.ico}</span></div>
  <div class="xc-chips">${syl?`<button class="xchip" onclick="showSyl(this.dataset.e);scrollTo(0,0)" data-e="${esc(e)}">📋 Syllabus</button>`:''}<span class="xchip ${n?'ok':''}">${n?'🗂️ '+n+' questions':(url?'🔗 Official notices & pattern':'📘 Exam overview')}</span></div>
  ${mock?`<button class="xbtn pri" onclick="openExMock('${esc(e)}')">▶ Mock test <i>→</i></button>`:''}
  ${n?`<button class="xbtn sec" onclick="pf={...pf,mode:'exam',exam:'${esc(e)}'};startQuiz()">◎ Practice <i>→</i></button>`:(mock?'':`<button class="xbtn sec" onclick="go('practice')">◎ Practise basics <i>→</i></button>`)}
  ${url?`<a class="xbtn ghost" href="${url}" target="_blank" rel="noopener">Official site <i>↗</i></a>`:''}</article>`};
 const head=(c,k)=>`<div class="xsec-h"><span class="xs-ico">${c.ico}</span><div><h3>${esc(k)}${c.body&&c.body!==k?' • '+esc(c.body):''}</h3>${c.note?`<p>${esc(c.note)}</p>`:''}</div></div>`;
 let sylPanel='';
 if(typeof sylOpen!=='undefined'&&sylOpen){const s=sylFor(sylOpen);sylPanel=`<div class="xcard" style="--c:var(--pri);margin-bottom:18px"><div class="row between"><div style="flex:1"><p class="eye">Syllabus outline</p><h2 style="font-size:1.4rem">${esc(sylOpen)}</h2></div><button class="btn ghost sm" style="flex:0" onclick="showSyl('')">✕ Close</button></div>
 <div class="notice small" style="margin:10px 0">These are section and topic names only, to organise practice. Check the latest official notification for the exact syllabus, marks and pattern.</div>
 ${s?`<div class="grid">${Object.entries(s).map(([sec,tops])=>{const n=qCount(q=>q.cls===sylOpen&&q.subj===sec);return `<div class="card" style="box-shadow:none"><div class="row between"><h3 style="flex:1">${esc(sec)}</h3><span class="tag ${n?'ok':''}" style="flex:0 0 auto">${n} Q</span></div><div class="chips" style="margin-top:8px">${tops.map(t=>`<span class="pill">${esc(t)}</span>`).join('')}</div></div>`}).join('')}</div>`:'<p class="dim">No outline added yet.</p>'}
 <br><button class="btn p sm" onclick="pf={...pf,mode:'exam',exam:'${esc(sylOpen)}',subj:'',chap:''};go('practice')">Practise this exam →</button></div>`}
 const secs=cats.map(k=>{const c=XCAT[k];if(!c)return '';
  if(k==='State PSC'){const ss=(xf.state?[stateOf(xf.state)]:STATES).filter(s=>s&&(s.exams.some(hit)||(qq&&s.state.toLowerCase().includes(qq))));if(!ss.length)return '';
   return `<section class="xsec">${head(c,k)}<p class="xnote">${xf.state?'':'Choose your state to see only its exams. '}Commission names are from the official list. Website links are not yet verified.</p>${xf.cat==='State PSC'?`<div class="xstate"><select onchange="xf.state=this.value;render()"><option value="">All states</option>${STATES.map(s=>`<option ${xf.state===s.state?'selected':''}>${esc(s.state)}</option>`).join('')}</select></div>`:''}${ss.map(s=>`<p class="xstate-h">${esc(s.state)} · ${esc(s.name)}</p><div class="xgrid">${s.exams.filter(hit).map(e=>card(e,c,s.url)).join('')}</div>`).join('')}</section>`}
  const ex=c.exams.filter(hit);if(!ex.length)return '';return `<section class="xsec">${head(c,k)}<div class="xgrid">${ex.map(e=>card(e,c,c.url)).join('')}</div></section>`}).join('');
 const board=showBoard?`<section class="xsec"><div class="xsec-h"><span class="xs-ico">🏫</span><div><h3>Board exam</h3></div></div><div class="xgrid"><article class="xcard" style="--c:var(--ok)"><div class="xc-top"><div><h3>CBSE Class 10 Science</h3><p>CBSE</p></div><span class="xc-ico">🔬</span></div><div class="xc-chips"><span class="xchip ok">✓ Pattern verified (SQP 2025-26)</span></div><button class="xbtn pri" onclick="startMock('cbse10sci')">▶ Start mock <i>→</i></button><a class="xbtn ghost" href="https://cbseacademic.nic.in" target="_blank" rel="noopener">Official site <i>↗</i></a></article></div></section>`:'';
 const nTS=typeof TS!=='undefined'?TS.reduce((a,g)=>a+g.tests.length,0):0;
 return `<div class="xv">
 <section class="xhero"><div class="xh-txt"><span class="xh-tag">🏁 FULL-LENGTH TEST SERIES</span><h1>NEET, JEE &amp; CA Foundation</h1><p>Full-length tests for exam-style preparation with negative marking and section-wise analysis.${nTS?' '+nTS+' timed tests.':''}</p><button class="xh-btn" onclick="go('tseries')">Explore test series <i>→</i></button></div><img class="xh-art" src="media/exams/banner-art.png" alt="" loading="lazy"></section>
 <div class="xdisc"><h2>Discover your exam</h2><p>Your next achievement starts here.</p><p><a href="exam-library/" style="font-weight:700">🎯 Exam Library: official syllabus units, past papers and our coverage for JEE Main, JEE Advanced, NEET UG and CUET UG →</a></p></div>
 <div class="xbar"><label class="xsearch"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="xsearch" aria-label="Search exams" placeholder="Search exams (e.g. NDA, CAT, CLAT, CTET)" value="${esc(xf.q||'')}" oninput="xf.q=this.value;clearTimeout(window._xs);window._xs=setTimeout(()=>{render();const s=document.getElementById('xsearch');s.focus();s.setSelectionRange(s.value.length,s.value.length)},250)"></label>
  <label class="xcat"><span>Category</span><select aria-label="Category" onchange="xSetCat(this.value)"><option value="">All categories</option>${Object.keys(GRP).map(g=>`<optgroup label="${g}">${GRP[g].cats.map(k=>`<option value="${esc(k)}" ${xf.cat===k?'selected':''}>${XCAT[k].ico} ${esc(k)}</option>`).join('')}</optgroup>`).join('')}</select></label></div>
 <div class="xtabs" role="tablist">${Object.entries(GRP).map(([g,v])=>`<button role="tab" aria-selected="${xf.grp===g}" class="xtab ${xf.grp===g?'on':''}" onclick="xSetGrp('${g}')"><span>${v.ico}</span>${g}</button>`).join('')}</div>
 ${sylPanel}<div class="xnotice">An exam opens for mock tests only after its pattern is checked against the official notice. Always confirm dates and syllabus on the official website.</div>
 ${board}${secs}${!board&&!secs?'<p class="dim" style="padding:24px;text-align:center">No exams match your search.</p>':''}</div>`}}

