/* Saurabh Eduverse: what fits the visitor's choice. Exams, Practice, Test, Live quiz, full-length tests, the Library and the class pages all ask HOME.fits().
   null means show everything: a guest, a teacher, another exam, or no choice yet. Otherwise a JEE student gets JEE only, a Class 10 student Class 10 only,
   and Classes 11 and 12 get their stream: Science with PCM (JEE), Science with PCB (NEET), Commerce, or History (Arts).
   This tidies what is shown; every page is still there for a guest. The games, the exam library and the worksheets read the same choice in assets/fit.js.
   Loads after home.js and before who.js. Specification: docs/VISITOR_CHOICE.md. */
(function(){
if(!window.HOME||!HOME.kit)return;
const {L,mine}=HOME.kit;
/* s: class subjects, ex: exams, ts: groups of full-length tests, cuet: which CUET tests, key: exam library tab */
const ST=HOME.streams={
 pcm:{n:['Science (PCM)','विज्ञान (PCM)','વિજ્ઞાન (PCM)'],s:['Physics','Chemistry','Mathematics'],ex:['JEE Main','JEE Advanced'],ts:/^jee/,key:'jee'},
 pcb:{n:['Science (PCB)','विज्ञान (PCB)','વિજ્ઞાન (PCB)'],s:['Physics','Chemistry','Biology'],ex:['NEET UG'],ts:/^neet/,key:'neet'},
 com:{n:['Commerce','कॉमर्स','કોમર્સ'],s:['Accountancy','Business Studies','Economics','Mathematics'],ex:['CA Foundation','CUET UG'],ts:/^(ca|cuet)/,cuet:/English|General|Accountancy|Economics|Business|Mathematics/,key:'cuet'},
 arts:{n:['History (Arts)','इतिहास (आर्ट्स)','ઇતિહાસ (આર્ટ્સ)'],s:['History','Geography','Political Science','Economics','Psychology','Sociology'],ex:['CUET UG','CLAT UG'],ts:/^cuet/,cuet:/English|General|History|Political|Geography|Psychology|Sociology|Economics|Hindi|Gujarati|Arts|Media|Home Science|Physical Education|Knowledge|Anthropology/,key:'cuet'}};
HOME.stream=()=>{const s=store.get('st','');return Object.hasOwn(ST,s)?s:''};
const OWN={jee:{ts:/^jee/,key:'jee'},neet:{ts:/^neet/,key:'neet'},cuet:{ts:/^cuet/,key:'cuet'},ca:{ts:/^ca/}};
/* scholarship tests and olympiads, with the classes that sit them */
const YOUNG=[['JNVST (Navodaya Class 6)',5,5],['AISSEE (Sainik School)',5,5],['AISSEE (Sainik School)',8,8],['NMMS Scholarship',8,8],['IOQM (Maths Olympiad)',8,10],['NSO',1,10],['IMO',1,10]];
const make=(c,o)=>{const ex=new Set(o.ex),sub=s=>!o.s||o.s.includes(s);
 return {c,g:o.g||'',st:o.st||'',ex:o.ex,cat:o.cat||'',key:o.key||'',sub,exam:e=>ex.has(e),
  mock:m=>!!c&&m.cls==='Class '+c&&sub(m.subj),
  ts:g=>!!o.ts&&o.ts.test(g.key),paper:(g,t)=>g.key!=='cuet-dom'||!o.cuet||o.cuet.test(t.name),
  q:q=>{const k=/^\d+$/.test(q.cls)?'Class '+q.cls:q.cls;return ex.has(k)||(!!c&&k==='Class '+c&&sub(q.subj))}}};
HOME.fits=()=>{const w=HOME.who?HOME.who():'';if(!/^(school|exam|parent)$/.test(w))return null;
 const g=w==='parent'?'':HOME.goal();if(g){const x=HOME.goals[g];return make(0,{g,cat:x.cat,ex:OWN[g]?x.ex:x.cat==='State PSC'?STATES.flatMap(s=>s.exams):XCAT[x.cat].exams,...OWN[g]})}
 const c=mine();if(!c||w==='exam')return null;
 if(c<11)return make(c,{ex:YOUNG.filter(y=>c>=y[1]&&c<=y[2]).map(y=>y[0])});
 const st=HOME.stream();return make(c,st?{...ST[st],st}:{ex:['JEE Main','JEE Advanced','NEET UG','CUET UG','CA Foundation','CLAT UG'],ts:/^(jee|neet|ca|cuet)/})};
/* JEE, NEET, CA and science students: no general knowledge or English cards in the live quiz */
HOME.plain=()=>{const F=HOME.fits();return !!F&&(/^(jee|neet|ca)$/.test(F.g)||/^pc/.test(F.st))};
/* a saved question or quiz of another class or exam waits until that choice comes back */
HOME.suits=q=>{const F=HOME.fits();return !F||!q||!q.cls||F.q(q)};
HOME.catOf=e=>Object.keys(XCAT).find(k=>XCAT[k].exams.includes(e))||'State PSC';

/* ---------- the practice page: only the visitor's class and exams ---------- */
window.fitExam=e=>{pf={...pf,mode:'exam',cat:HOME.catOf(e),state:'',exam:e,subj:'',sec:'',chap:''};render()};
const SAY={'JEE Main':['JEE','Main'],'JEE Advanced':['JEE','Advanced'],'NEET UG':['NEET','UG'],'CUET UG':['CUET','UG'],'CA Foundation':['CA','Foundation'],'CLAT UG':['CLAT','Law']};
const _p=V.practice;V.practice=function(){const F=HOME.fits();if(!F)return _p.apply(this,arguments);
 const few=(F.g?F.ex.length<6:F.c>10)?F.ex:[],school=F.c?'Class '+F.c:'';
 if(pf.mode==='exam'&&F.c&&F.c<11||pf.mode!=='exam'&&F.c&&pf.cls!==school)pf={...pf,mode:'school',cls:school,stream:'',exam:'',cat:'',subj:'',sec:'',chap:''};
 else if(!F.c&&pf.mode!=='exam'||pf.mode==='exam'&&(pf.exam?!F.exam(pf.exam):few.length))pf={...pf,mode:'exam',cat:F.cat||HOME.catOf(F.ex[0]),state:'',exam:F.g==='psc'?'':F.ex[0],subj:'',sec:'',chap:''};
 if(pf.subj&&pf.mode!=='exam'&&!F.sub(pf.subj))pf={...pf,subj:'',sec:'',chap:''};
 const d=document.createElement('template');d.innerHTML=_p.apply(this,arguments);const $=s=>d.content.querySelector(s),cut=id=>{const e=$('#'+id);if(e)e.closest('div').remove()};
 const m=$('.pv-modes');if(m){const card=(on,act,a,b)=>`<button type="button" class="pv-mode${on?' on':''}" onclick="${esc(act)}" aria-pressed="${on}"><span><b>${a}</b> <span class="s">${b}</span></span></button>`;
  if((F.c?1:0)+few.length>1)m.innerHTML=(F.c?card(pf.mode!=='exam',"setPf('mode','school')",L('Class','कक्षा')+' '+F.c,L(...(ST[F.st]||{n:['All streams','सभी स्ट्रीम']}).n)):'')+few.map(e=>card(pf.mode==='exam'&&pf.exam===e,`fitExam('${e}')`,...(SAY[e]||[e,'']))).join('');else m.remove()}
 if(pf.mode==='exam'){if(F.g!=='psc')cut('dd_cat');if(few.length)cut('dd_exam');const x=$('#dd_exam');if(x)[...x.options].forEach(o=>{if(o.value&&!F.exam(o.value))o.remove()});if(F.g==='psc'){const k=$('#dd_cat');if(k)[...k.options].forEach(o=>{if(o.value!=='State PSC')o.remove()})}}
 else{cut('dd_cls');cut('dd_stream');const s=$('#dd_subj');if(s)[...s.options].forEach(o=>{if(o.value&&!F.sub(o.value)||F.c>10&&/coming soon/.test(o.text))o.remove()});
  if(F.st==='arts'){const t=$('.ds-top');if(t)t.insertAdjacentHTML('beforeend',`<p class="ds-note">${L('Chapter practice is ready for Economics. For History, Political Science, Geography and more, take a full-length test.','अध्याय का अभ्यास अभी अर्थशास्त्र के लिए तैयार है। इतिहास, राजनीति विज्ञान, भूगोल और अन्य विषयों के लिए पूरा टेस्ट दें।')} <button class="ds-link" type="button" onclick="go('tseries')">${L('Open full-length tests','पूरे टेस्ट खोलें')}</button></p>`)}}
 return d.innerHTML};
})();
