/* ===== Test builder page ===== */
(function(){
  if(!NAV.some(x=>x[0]==='test'))NAV.splice(NAV.findIndex(x=>x[0]==='practice')+1,0,['test','<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H6v17h12V4h-3M9 2h6v4H9zM9 13l2 2 4-4"/></svg>']);
  Object.assign(T.en,{test:'Test'});if(T.hi)T.hi.test='टेस्ट';if(T.gu)T.gu.test='ટેસ્ટ';
  const TABS=[['school','School (1–12)'],['NEET UG','NEET UG'],['JEE Main','JEE Main'],['CA Foundation','CA Foundation'],['CUET UG','CUET UG'],['other','Other exams']];
  const S={tab:'school',board:'CBSE',cls:'Class 10',subj:'Science',chap:'Electricity',exam:'',num:10,time:15};
  const has=v=>v!==''&&v!=null;
  const list=()=>{const cls=S.tab==='school'?S.cls:S.tab==='other'?S.exam:S.tab;
    return cls?db.qs().filter(q=>q.cls===cls&&(!has(S.subj)||q.subj===S.subj||bioSubj(q.subj)===S.subj)&&(!has(S.chap)||q.chap===S.chap)):[]};
  window.tbSet=function(k,v){S[k]=v;
    if(k==='tab'){S.exam='';S.subj=v==='school'?'Science':'';S.chap=v==='school'&&S.cls==='Class 10'?'Electricity':''}
    if(k==='cls'||k==='exam'){S.subj='';S.chap=''}
    if(k==='subj')S.chap='';
    render()};
  window.tbStart=function(){const p=list();if(!p.length){alert(t('noQ'));return}
    const label=[S.tab==='school'?S.cls:S.tab==='other'?S.exam:S.tab,S.subj,S.chap].filter(Boolean).join(' · ');
    startQuiz(shuffle(p).slice(0,S.num),'Test · '+label,{mins:S.time,test:true});if(quiz){quiz.kid=false;render()}};
  const L=(en,hi)=>uxHi()?hi:en;
  const sel=(k,label,opts,all)=>`<div class="ds-fld"><label for="tb_${k}">${label}</label><select id="tb_${k}" onchange="tbSet('${k}',this.value)">${all?`<option value="">${all}</option>`:''}${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${S[k]===v?'selected':''}>${esc(l)}</option>`}).join('')}</select></div>`;
  const btns=(k,label,vals,lab)=>`<div class="ds-fld"><b id="tb_${k}">${label}</b><div class="ds-chips" role="group" aria-labelledby="tb_${k}">${vals.map(v=>`<button type="button" aria-pressed="${S[k]===v}" onclick="tbSet('${k}',${v})">${lab(v)}</button>`).join('')}</div></div>`;
  /* a visitor with a class or an exam gets only those tabs; many exams share the last tab (fits.js) */
  const tabs=F=>{if(!F)return TABS;const few=F.g?F.ex.length<6:F.c>10;return [...(F.c?[TABS[0]]:[]),...(few?F.ex.map(e=>[e,e]):F.g?[TABS[5]]:[])]};
  V.test=function(){
    const F=HOME.fits?HOME.fits():null,TB=tabs(F);
    if(F){if(!TB.some(x=>x[0]===S.tab)){S.tab=TB[0][0];S.exam=S.subj=S.chap=''}
      if(S.tab==='school'&&(S.cls!=='Class '+F.c||S.subj&&!F.sub(S.subj))){S.cls='Class '+F.c;S.subj=S.chap=''}
      if(S.tab==='other'&&S.exam&&!F.exam(S.exam))S.exam=S.subj=S.chap=''}
    const all=db.qs(),school=S.tab==='school';
    const cls=school?S.cls:S.tab==='other'?S.exam:S.tab;
    const rows=all.filter(q=>q.cls===cls);
    let subs=uniq([...(school?subjectsFor(cls):[]),...rows.map(q=>bioSubj(q.subj))]).filter(s=>s&&(!F||!school||F.sub(s)&&(F.c<11||rows.some(q=>q.subj===s))));
    if(has(S.subj)&&!subs.includes(S.subj))subs=[S.subj,...subs];
    let chaps=uniq(rows.filter(q=>!S.subj||q.subj===S.subj||bioSubj(q.subj)===S.subj).map(q=>q.chap)).filter(Boolean);
    if(has(S.chap)&&!chaps.includes(S.chap))chaps=[S.chap,...chaps];
    let first='';
    if(school) first=sel('board',L('Board','बोर्ड'),BOARDS)+(F?'':sel('cls',L('Class','कक्षा'),Array.from({length:12},(_,i)=>['Class '+(i+1),L('Class ','कक्षा ')+(i+1)])));
    else if(S.tab==='other'){const taken=TABS.map(x=>x[0]);
      first=sel('exam',L('Exam','परीक्षा'),uniq(all.map(q=>q.cls)).filter(c=>c&&!/^(Class )?\d/.test(c)&&!taken.includes(c)&&(!F||F.exam(c))).sort(),L('Choose an exam','परीक्षा चुनें'))}
    const n=list().length,count=Math.min(S.num,n),wait=!window.banksReady;
    const title=S.chap||S.subj||(school?S.cls:cls||L('Choose an exam','परीक्षा चुनें'));
    const under=[cls,S.chap?S.subj:''].filter(x=>x&&x!==title).join(', ');
    const board=school&&S.board!=='CBSE'?`<p class="ds-note">${L('Questions follow NCERT and CBSE chapters. Chapters for your board are not added yet.','प्रश्न NCERT और CBSE अध्यायों पर हैं। आपके बोर्ड के अध्याय अभी नहीं जोड़े गए हैं।')}</p>`:'';
    const warn=wait?`<p role="status">${L('Loading the questions…','प्रश्न लोड हो रहे हैं…')}</p>`:!n?`<p role="status">${L('There are no questions for this choice yet. Pick another chapter or subject.','इस चुनाव के लिए अभी प्रश्न नहीं हैं। दूसरा अध्याय या विषय चुनें।')}</p>`:n<S.num?`<p role="status">${L(`This choice has ${n} questions, so the test will have ${n}.`,`इस चुनाव में ${n} प्रश्न हैं, इसलिए टेस्ट में ${n} होंगे।`)}</p>`:'';
    const fact=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`;
    return `<div class="ds ds-test"><section class="ds-top"><h1>${L('Make your own test','अपना टेस्ट बनाएँ')}</h1><p class="lead">${L('Answers and explanations are shown at the end, as in an exam.','उत्तर और व्याख्या अंत में दिखेंगे, जैसे परीक्षा में।')}</p>
      <div class="ds-chips" role="group" aria-label="${L('Kind of test','टेस्ट का प्रकार')}">${(TB.length>1?TB:[]).map(([k,l])=>`<button type="button" aria-pressed="${S.tab===k}" onclick="tbSet('tab','${k}')">${k==='school'?F?L('Class ','कक्षा ')+F.c:L('Classes 1 to 12','कक्षा 1 से 12'):k==='other'?L('Other exams','अन्य परीक्षाएँ'):l}</button>`).join('')}</div></section>
    <section class="ds-form"><div><div class="ds-flds">${first}${sel('subj',L('Subject','विषय'),subs,L('All subjects','सभी विषय'))}${sel('chap',L('Chapter','अध्याय'),chaps,L('All chapters','सभी अध्याय'))}</div>${board}
      ${btns('num',L('Number of questions','प्रश्नों की संख्या'),[5,10,20,40,50,100],v=>v)}
      ${btns('time',L('Time limit','समय सीमा'),[0,15,30,60,180],v=>v?v<60?L(v+' min',v+' मिनट'):L(v/60+(v>60?' hours':' hour'),v/60+' घंटे'):L('No limit','कोई सीमा नहीं'))}</div>
    <aside class="ds-sum" aria-live="polite"><h2>${esc(title)}</h2><p>${esc(under)}</p>
      <dl>${fact(L('Questions','प्रश्न'),count)}${fact(L('Time','समय'),S.time?L(S.time+' minutes',S.time+' मिनट'):L('No limit','कोई सीमा नहीं'))}${fact(L('Each right answer','हर सही उत्तर'),L('1 mark','1 अंक'))}${fact(L('Each wrong answer','हर गलत उत्तर'),L('No marks lost','अंक नहीं कटेंगे'))}</dl>
      ${warn}<button class="ds-btn gold tb-go" type="button" onclick="tbStart()" ${n?'':'disabled'}>${L('Start test','टेस्ट शुरू करें')}</button>
      <button class="ds-link" type="button" onclick="go('exams')">${L('Full-length mock tests','पूरे मॉक टेस्ट')}</button></aside></section></div>`;
  };
  if(view==='test')render();
})();
