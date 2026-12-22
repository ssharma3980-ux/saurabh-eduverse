/* ===== Test builder page ===== */
(function(){
  const st=document.createElement('style');st.textContent=".tb{--tbb:#0B4FD0;width:100%;min-width:0;contain:inline-size;max-width:1180px;margin:0 auto}\n.tb-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.45fr);gap:24px;align-items:center}\n.tb-eye{color:var(--tbb);font-weight:800;letter-spacing:.02em;margin:0}\n.tb h1{font-size:clamp(2rem,4.6vw,3.6rem);line-height:1.08;margin:12px 0 8px}\n.tb-sub{opacity:.72;font-size:1.1rem;margin:0}\n.tb-head img{width:100%;height:240px;object-fit:cover;display:block}\n.tb-tabs{display:flex;overflow-x:auto;border-bottom:2px solid var(--line);margin:8px 0 20px}\n.tb-tabs button{flex:1 0 auto;background:none;border:0;border-bottom:4px solid transparent;margin-bottom:-2px;padding:16px 20px;font:inherit;font-size:1.05rem;color:var(--ink);cursor:pointer}\n.tb-tabs button.on{color:var(--tbb);font-weight:800;border-bottom-color:var(--tbb)}\n.tb-main{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:28px;align-items:stretch}\n.tb-box{border:1px solid var(--line);border-radius:12px;background:var(--sf);padding:24px 28px;min-width:0}\n.tb h2{margin:0 0 16px;font-size:1.8rem}\n.tb-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px 40px}\n.tb label{display:block;font-weight:600;margin-bottom:6px}\n.tb select{width:100%;min-height:46px}\n.tb hr{border:0;border-top:1px solid var(--line);margin:24px 0}\n.tb-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px}\n.tb-row>b{width:200px}\n.tb-opt{min-width:62px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:8px;background:var(--sf);color:var(--ink);font:inherit;cursor:pointer}\n.tb-opt.on{background:var(--tbb);border-color:var(--tbb);color:#fff;font-weight:700}\n.tb-sum{border-radius:12px;background:rgba(11,79,208,.09);padding:24px 28px;min-width:0}\n.tb-sh{display:flex;gap:18px;align-items:center;margin-bottom:16px}\n.tb-sh svg{flex:0 0 60px;height:68px}\n.tb-sum h3{margin:2px 0;font-size:1.75rem;line-height:1.15}\n.tb-sum dl{margin:0;border-top:1px solid var(--line)}\n.tb-sum dl div{display:flex;justify-content:space-between;gap:12px;padding:10px 12px;border-bottom:1px solid var(--line)}\n.tb-sum dd{margin:0;text-align:right}\n.tb-go{width:100%;margin-top:28px;min-height:62px;border:0;border-radius:10px;background:var(--tbb);color:#fff;font:inherit;font-size:1.35rem;font-weight:800;cursor:pointer}\n.tb-go:disabled{opacity:.45;cursor:not-allowed}\n.tb-link{display:block;margin:14px auto 0;background:none;border:0;color:var(--tbb);text-decoration:underline;font:inherit;font-size:1.1rem;cursor:pointer}\n@media(max-width:860px){.tb-head,.tb-main{grid-template-columns:minmax(0,1fr)}.tb-head img{height:150px}.tb-box,.tb-sum{padding:18px 16px}.tb-grid{grid-template-columns:minmax(0,1fr)}.tb-row>b{width:100%}.tb-opt{flex:1;min-width:64px}.tb-tabs button{padding:12px 14px;font-size:.98rem}}\n";document.head.appendChild(st);
  if(!NAV.some(x=>x[0]==='test'))NAV.splice(NAV.findIndex(x=>x[0]==='practice')+1,0,['test','<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H6v17h12V4h-3M9 2h6v4H9zM9 13l2 2 4-4"/></svg>']);
  Object.assign(T.en,{test:'Test'});if(T.hi)T.hi.test='टेस्ट';if(T.gu)T.gu.test='ટેસ્ટ';
  const TABS=[['school','School (1–12)'],['NEET UG','NEET UG'],['JEE Main','JEE Main'],['CA Foundation','CA Foundation'],['CUET UG','CUET UG'],['other','Other exams']];
  const S={tab:'school',board:'CBSE',cls:'Class 10',subj:'Science',chap:'Electricity',exam:'',num:10,time:15};
  const has=v=>v!==''&&v!=null;
  const list=()=>{const cls=S.tab==='school'?S.cls:S.tab==='other'?S.exam:S.tab;
    return cls?db.qs().filter(q=>q.cls===cls&&(!has(S.subj)||q.subj===S.subj)&&(!has(S.chap)||q.chap===S.chap)):[]};
  window.tbSet=function(k,v){S[k]=v;
    if(k==='tab'){S.exam='';S.subj=v==='school'?'Science':'';S.chap=v==='school'&&S.cls==='Class 10'?'Electricity':''}
    if(k==='cls'||k==='exam'){S.subj='';S.chap=''}
    if(k==='subj')S.chap='';
    render()};
  window.tbStart=function(){const p=list();if(!p.length){alert(t('noQ'));return}
    const label=[S.tab==='school'?S.cls:S.tab==='other'?S.exam:S.tab,S.subj,S.chap].filter(Boolean).join(' · ');
    startQuiz(shuffle(p).slice(0,S.num),'Test · '+label,{mins:S.time});if(quiz){quiz.kid=false;render()}};
  const sel=(k,label,opts,all)=>`<div><label for="tb_${k}">${label}</label><select id="tb_${k}" onchange="tbSet('${k}',this.value)">${all?`<option value="">${all}</option>`:''}${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${S[k]===v?'selected':''}>${esc(l)}</option>`}).join('')}</select></div>`;
  const btns=(k,vals,lab)=>vals.map(v=>`<button class="tb-opt ${S[k]===v?'on':''}" aria-pressed="${S[k]===v}" onclick="tbSet('${k}',${v})">${lab(v)}</button>`).join('');
  V.test=function(){
    const all=db.qs(),school=S.tab==='school';
    const cls=school?S.cls:S.tab==='other'?S.exam:S.tab;
    const rows=all.filter(q=>q.cls===cls);
    let subs=uniq([...(school?subjectsFor(cls):[]),...rows.map(q=>q.subj)]).filter(Boolean);
    if(has(S.subj)&&!subs.includes(S.subj))subs=[S.subj,...subs];
    let chaps=uniq(rows.filter(q=>!S.subj||q.subj===S.subj).map(q=>q.chap)).filter(Boolean);
    if(has(S.chap)&&!chaps.includes(S.chap))chaps=[S.chap,...chaps];
    let first;
    if(school) first=sel('board','Board',BOARDS)+sel('cls','Class',Array.from({length:12},(_,i)=>'Class '+(i+1)));
    else if(S.tab==='other'){const taken=TABS.map(x=>x[0]);
      first=sel('exam','Exam',uniq(all.map(q=>q.cls)).filter(c=>c&&!/^Class \d/.test(c)&&!taken.includes(c)).sort(),'Select an exam')}
    else first='';
    const n=list().length,count=Math.min(S.num,n);
    const title=S.chap||S.subj||(school?S.cls:cls||'Choose an exam');
    const under=[cls,S.chap?S.subj:''].filter(x=>x&&x!==title).join(' · ');
    const note=school&&S.board!=='CBSE'?'<p class="small dim">Questions follow NCERT/CBSE chapters. Board-specific chapters are not added yet.</p>':'';
    const warn=!n?'<p class="small" role="status">No questions are available for this selection yet.</p>':n<S.num?`<p class="small" role="status">Only ${n} questions are available for this selection.</p>`:'';
    return `<div class="tb">
    <div class="tb-head"><div><p class="tb-eye">TEST BUILDER</p><h1>Create your test</h1><p class="tb-sub">Choose a topic and practise at your own pace.</p></div>
      <img src="home/test-builder.webp" alt="Two students studying together in a library" width="869" height="238"></div>
    <div class="tb-tabs" role="group" aria-label="Test type">${TABS.map(([k,l])=>`<button class="${S.tab===k?'on':''}" aria-pressed="${S.tab===k}" onclick="tbSet('tab','${k}')">${l}</button>`).join('')}</div>
    <div class="tb-main"><div class="tb-box"><h2>Test settings</h2>
      <div class="tb-grid">${first}${sel('subj','Subject',subs,'All subjects')}${sel('chap','Chapter',chaps,'All chapters')}</div>${note}
      <hr><div class="tb-row"><b>Number of questions</b>${btns('num',[5,10,20,40,50,100],v=>v)}</div>
      <div class="tb-row"><b>Time limit</b>${btns('time',[0,15,30,60],v=>v?v+' min':'No limit')}</div></div>
    <aside class="tb-sum"><div class="tb-sh"><svg viewBox="0 0 48 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="40" height="44" rx="4"/><path d="M16 8V4h16v8H16zM12 24l3 3 5-6M25 25h11M12 38l3 3 5-6M25 39h11"/></svg>
        <div><b>Test summary</b><h3>${esc(title)}</h3><span>${esc(under)}</span></div></div>
      <dl><div><dt>Questions</dt><dd>${count}</dd></div><div><dt>Duration</dt><dd>${S.time?S.time+' minutes':'No limit'}</dd></div><div><dt>Correct answer</dt><dd>+1 mark</dd></div><div><dt>Wrong answer</dt><dd>0 marks</dd></div></dl>
      ${warn}<button class="tb-go" onclick="tbStart()" ${n?'':'disabled'}>Start test →</button>
      ${school?'':`<button class="tb-link" onclick="go('exams')">Full-length mock tests</button>`}
      <button class="tb-link" onclick="go('practice')">Go to practice</button></aside></div></div>`;
  };
  render();
})();
