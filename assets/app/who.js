/* Saurabh Eduverse: the first choice, and a site that fits it.
   A new visitor says who they are once: school student, competitive exam student, teacher, parent or guest.
   The menu, home page, Practice page and More page then show only what fits. The full list stays at ?go=all.
   Saved on the device: se_who (school, exam, teacher, parent, guest), se_goal (exam goal), se_cls (class).
   Links: ?go=start shows the choice; ?who=teacher, ?who=school&c=8 or ?who=exam&g=ssc makes it.
   This tidies what is shown. It is not a login and protects nothing. Specification: docs/VISITOR_CHOICE.md. */
(function(){
if(!window.HOME||!HOME.kit)return;
const {L,IC,mine,cat,all}=HOME.kit;
const G=(en,hi,gu)=>({hi,gu})[store.get('lang','en')]||en;
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={school:svg('<path d="M6 21V10a6 6 0 0 1 12 0v11zM9 4.800V4a3 3 0 0 1 6 0v.800M9.500 10h5M9 21v-5h6v5M9 18h6"/>'),exam:svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/>'),teacher:svg('<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M7 8.500h6M7 12h9M12 16v4M8.500 20h7"/>'),parent:svg('<circle cx="8.500" cy="7" r="3"/><circle cx="17" cy="11" r="2.200"/><path d="M3 20c0-4 2.500-6.500 5.500-6.500S14 16 14 20M13.800 16.800c.800-1.200 1.900-1.900 3.200-1.900 2.300 0 4 2 4 5.100"/>'),guest:svg('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>')};
const ROLES={school:()=>G('School student','स्कूल के विद्यार्थी','શાળાના વિદ્યાર્થી'),exam:()=>G('Competitive exam student','प्रतियोगी परीक्षा के विद्यार्थी','સ્પર્ધાત્મક પરીક્ષાના વિદ્યાર્થી'),teacher:()=>G('Teacher','शिक्षक','શિક્ષક'),parent:()=>G('Parent','अभिभावक','વાલી'),guest:()=>G('Guest','अतिथि','મહેમાન')};
const who=()=>{const w=store.get('who','');return Object.hasOwn(ROLES,w)?w:''};

/* ---------- exam goals ---------- exams: names as in XCAT, all with questions in the bank ---------- */
const GOALS={
 jee:{n:['JEE','JEE'],cat:'Engineering',ex:['JEE Main','JEE Advanced'],more:['ts','jee','physics','test']},
 neet:{n:['NEET','NEET'],cat:'Medical',ex:['NEET UG'],more:['ts','neet','biology','physics']},
 cuet:{n:['CUET','CUET'],cat:'Science & Research',ex:['CUET UG'],more:['ts','cuet','english','test']},
 upsc:{n:['UPSC','यूपीएससी'],cat:'UPSC',ex:['UPSC Civil Services (IAS/IPS/IFS)','UPSC NDA & NA','UPSC CDS','UPSC CAPF (AC)'],more:['upsc','upscp','news','test']},
 ssc:{n:['SSC','एसएससी'],cat:'SSC',ex:['SSC CGL','SSC CHSL','SSC MTS & Havaldar','SSC GD Constable','Delhi Police Constable'],more:['news','english','test','progress']},
 bank:{n:['Banking','बैंकिंग'],cat:'Banking & Insurance',ex:['IBPS PO','IBPS Clerk','SBI PO','SBI Clerk','LIC AAO'],more:['news','english','test','progress']},
 rail:{n:['Railways','रेलवे'],cat:'RRB (Railways)',ex:['RRB NTPC (Graduate)','RRB Group D (Level 1)','RRB ALP','RPF Constable','RPF SI'],more:['news','test','physics','progress']},
 def:{n:['Defence','रक्षा सेवा'],cat:'Defence',ex:['UPSC NDA & NA','UPSC CDS','AFCAT','Agniveer (Army)','Agniveer Vayu'],more:['news','english','test','progress']},
 teach:{n:['Teaching','शिक्षक भर्ती'],cat:'Teaching',ex:['CTET Paper 1 (Class 1–5)','CTET Paper 2 (Class 6–8)'],more:['news','english','test','progress']},
 psc:{n:['State PSC','राज्य लोक सेवा'],cat:'State PSC',ex:[],more:['upsc','news','test','progress']},
 ca:{n:['CA Foundation','सीए फ़ाउंडेशन'],cat:'Commerce & Professional',ex:['CA Foundation'],more:['ts','english','test','progress']},
 mba:{n:['MBA entrance','एमबीए प्रवेश'],cat:'Management (MBA)',ex:['CAT','CMAT'],more:['english','news','test','progress']},
 law:{n:['Law','क़ानून'],cat:'Law',ex:['CLAT UG'],more:['english','news','test','progress']},
 schol:{n:['Sainik, Navodaya, NMMS','सैनिक, नवोदय, NMMS'],cat:'School-level & Olympiads',ex:['JNVST (Navodaya Class 6)','AISSEE (Sainik School)','NMMS Scholarship'],more:['maths','tests','test','progress']}};
const goal=()=>{const g=store.get('goal','');return Object.hasOwn(GOALS,g)?g:''};
const gName=g=>GOALS[g].n[uxHi()?1:0];

/* ---------- choosing ---------- */
const fit=()=>{const w=who();if(w==='exam'){const g=GOALS[goal()];if(g)pf={...pf,mode:'exam',cat:g.cat,state:'',exam:g.ex[0]||'',subj:'',chap:''}}
 else if(w)pf={...pf,mode:'school',exam:'',cat:'',subj:'',chap:'',cls:mine()?'Class '+mine():pf.cls}};
window.chooseWho=r=>{store.set('who',r);fit();go('home');scrollTo(0,0);return false};
window.chooseGoal=g=>{if(!Object.hasOwn(GOALS,g))return go('exams');store.set('goal',g);fit();go('home');scrollTo(0,0)};
window.pickClass=c=>{store.set('cls',+c);pf={...pf,cls:+c?'Class '+c:'',subj:'',chap:''};render();scrollTo(0,0)};
/* the choice screen: the second menu follows the first */
let draft='';
window.whoPick=v=>{draft=Object.hasOwn(ROLES,v)?v:'';const f=document.querySelector('.wh-form');if(f){f.elements.who.value=draft;f.querySelector('.wh-2').innerHTML=second(draft)}};
window.startWith=f=>{const d=new FormData(f),w=d.get('who'),c=+d.get('c'),g=d.get('g');if(!Object.hasOwn(ROLES,w||''))return false;
 if((asksClass(w)&&!c)||(w==='exam'&&!g)){whoPick(w);const n=document.querySelector('.wh-2 select');if(n)n.focus();return false}
 draft='';if(c)store.set('cls',c);if(g&&Object.hasOwn(GOALS,g))store.set('goal',g);chooseWho(w);if(g==='other')go('exams');return false};
window.pickExam=e=>{store.set('ex',e);pf={...pf,exam:e,subj:'',chap:''};render()};
window.openSub=el=>openClass(el.dataset.c,el.dataset.s);
window.whoExam=async(el,mock)=>{el.setAttribute('aria-busy','true');try{await loadBanks();mock?exMock(el):exGo(el)}finally{el.removeAttribute('aria-busy')}};

/* ---------- pieces ---------- */
const crest=i=>`<span class="wh-ic" aria-hidden="true">${i}</span>`;
const link=(act,cls,inner)=>/^href:/.test(act)?`<a class="${cls}" href="${act.slice(5)}">${inner}</a>`:`<button class="${cls}" type="button" onclick="${act}">${inner}</button>`;
const door=(act,i,n,d)=>link(act,'wh-door',`${crest(i)}<span><b>${n}</b><small>${d}</small></span>`);
const main=(act,i,n,d,pic='home/hero-lab-m.webp')=>link(act,'wh-door wh-main',`<img src="${pic}" alt="" width="640" height="372" onerror="this.onerror=null;this.src='home/hero-lab-m.webp'">${crest(i)}<span><b>${n}</b><small>${d}</small></span>`);
/* drop-down menus */
const asksClass=w=>w==='school'||w==='parent';
const opt=(v,n,on)=>`<option value="${v}"${on?' selected':''}>${n}</option>`;
const menu=(label,attrs,opts,show)=>show?`<label class="wh-sel wide"><span>${label}</span><select ${attrs}>${opts}</select></label>`:`<span class="wh-sel"><select aria-label="${label}" ${attrs}>${opts}</select></span>`;
const SHORT={school:()=>L('School','स्कूल'),exam:()=>L('Exam','परीक्षा')};
const kinds=(w,o={})=>Object.keys(ROLES).map(k=>opt(k,(o[k]||ROLES[k])(),k===w)).join('');
const klass=()=>G('Class','कक्षा','ધોરણ');
const classes=c=>Array.from({length:12},(_,i)=>opt(i+1,klass()+' '+(i+1),c===i+1)).join('');
const goals=g=>Object.keys(GOALS).map(k=>opt(k,gName(k),k===g)).join('')+opt('other',G('Another exam','दूसरी परीक्षा','બીજી પરીક્ષા'));
const blank=on=>`<option value=""${on?' selected':''} disabled>${G('Choose','चुनें','પસંદ કરો')}</option>`;
const second=w=>asksClass(w)?menu(w==='parent'?G('My child is in','मेरा बच्चा है','મારું બાળક છે'):klass(),'name="c" required',blank(!mine())+classes(mine()),1):w==='exam'?menu(G('Exam','परीक्षा','પરીક્ષા'),'name="g" required',blank(!goal())+goals(goal()),1):'';
const bar=()=>{const w=who(),c=mine();return `<div class="wh-bar">${crest(I[w])}${menu(L('I am a','मैं हूँ'),'onchange="chooseWho(this.value)"',kinds(w,SHORT))}${asksClass(w)&&c?menu(klass(),'onchange="pickClass(this.value)"',classes(c)):w==='exam'&&goal()?menu(L('Exam','परीक्षा'),'onchange="chooseGoal(this.value)"',goals(goal())):w==='teacher'?menu(L('Open a class','कक्षा खोलें'),'onchange="openClass(this.value)"',`<option value="" selected disabled>${klass()}</option>`+classes(0)):''}</div>`};
const today=()=>window.LEARN?LEARN.today():'';
const page=(top,rest='')=>`<div class="ds wh">${top}${rest}${pwaCard()}</div>`;
const doors=a=>`<div class="wh-doors">${a.join('')}</div>`;
/* one door that suits the class: solutions, papers or fundamentals */
const D={
 test:()=>door("go('test')",IC.paper,L('Take a test','टेस्ट दें'),L('Choose chapters','अध्याय चुनें')),
 games:()=>door("go('games')",IC.play,L('Play games','गेम खेलें'),L('Learn by playing','खेल-खेल में सीखें')),
 aura:()=>door("go('aura')",IC.people,L('Ask the AI teacher','एआई शिक्षक से पूछें'),L('Ask any doubt','कोई भी सवाल पूछें')),
 progress:()=>door("go('progress')",IC.chart,L('See progress','प्रगति देखें'),L('Scores and revision','अंक और दोहराई')),
 english:()=>door("go('english')",IC.book,L('English Academy','इंग्लिश अकादमी'),L('Speak and write','बोलें और लिखें')),
 news:()=>door("go('news')",IC.globe,L('Current affairs','करंट अफ़ेयर्स'),L('In simple words','आसान शब्दों में')),
 physics:()=>door("go('physics')",IC.atom,L('Physics World','फ़िज़िक्स वर्ल्ड'),L('Notes and tests','नोट्स और टेस्ट')),
 biology:()=>door("go('biology')",IC.leaf,L('Biology World','बायोलॉजी वर्ल्ड'),L('Notes and tests','नोट्स और टेस्ट')),
 ncert:()=>door('href:ncert/#c'+mine(),IC.book,L('NCERT solutions','एनसीईआरटी समाधान'),L('All answers','सभी उत्तर')),
 maths:()=>door('href:practice/basic-maths/',IC.tool,L('Basic Maths','बेसिक गणित'),L('Learn with pictures','चित्रों से सीखें')),
 decoder:()=>door('href:board-decoder/',IC.search,L('Board Decoder','बोर्ड डिकोडर'),L('Past papers, by marks','पिछले पेपर, अंकों से')),
 worksheets:()=>door('href:worksheets/',IC.paper,L('Worksheets','वर्कशीट'),L('Print or solve','प्रिंट या हल करें')),
 preboard:()=>door('href:preboard/',IC.book,L('Pre-board papers','प्री-बोर्ड पेपर'),L('Class 10','कक्षा 10')),
 eclass:()=>door('href:eclass/',IC.people,L('E-Class','ई-क्लास'),L('Online class','ऑनलाइन कक्षा')),
 lab:()=>door('href:lab/',IC.flask,L('Science laboratory','विज्ञान प्रयोगशाला'),L('Try an experiment','प्रयोग करके देखें')),
 sample:()=>door("go('practice')",IC.paper,L('Try a practice','अभ्यास आज़माएँ'),L('Any subject','कोई भी विषय')),
 tests:()=>door('href:tests/',IC.paper,L('Free school tests','निःशुल्क स्कूल टेस्ट'),L('Ready to take','अभी दें')),
 ts:()=>door("go('tseries')",IC.chart,L('Full-length tests','पूरे टेस्ट'),L('Real pattern, timed','असली पैटर्न, समय सहित')),
 upsc:()=>door('href:upsc/',IC.paper,L('UPSC model papers','यूपीएससी मॉडल पेपर'),L('Prelims and Mains','प्रीलिम्स और मेन्स')),
 upscp:()=>door('href:upsc/practice.html',IC.search,L('UPSC practice','यूपीएससी अभ्यास'),L('By subject','विषय के अनुसार'))};
['jee','neet','cuet'].forEach(k=>D[k]=()=>door('href:exam-library/#'+k,IC.book,L('Papers and syllabus','पेपर और सिलेबस'),L('Unit by unit','हर इकाई')));
const byClass=c=>c<=5?D.maths():c<=9?D.ncert():c===10?D.decoder():D.physics();

/* ---------- the choice ---------- */
const pick=()=>{const w=draft||who();return `<section class="wh-start" aria-labelledby="whoT"><picture><source media="(max-width:899px)" srcset="home/hero-lab-m.webp"><img src="home/hero-lab.webp" alt="${L('A globe, an open book, a microscope and a flask on a study desk','पढ़ाई की मेज़ पर ग्लोब, खुली किताब, माइक्रोस्कोप और फ़्लास्क')}" width="918" height="534" fetchpriority="high"></picture><div>
 <h1 id="whoT">${G('How will you use Saurabh Eduverse?','आप सौरभ एडुवर्स का उपयोग कैसे करेंगे?','તમે સૌરભ એડુવર્સનો ઉપયોગ કેવી રીતે કરશો?')}</h1>
 <p class="lead">${G('See only what you need.','केवल अपने काम की चीज़ें देखें।','ફક્ત તમારા કામની વસ્તુઓ જુઓ.')}</p>
 <form class="wh-form" action="./" method="get" aria-labelledby="whoT" onsubmit="return startWith(this)">${menu(G('I am a','मैं हूँ','હું છું'),'name="who" required onchange="whoPick(this.value)"',blank(!w)+kinds(w),1)}<div class="wh-2">${second(w)}</div><button class="ds-btn" type="submit">${G('Start','शुरू करें','શરૂ કરો')}</button></form>
 <p class="ds-by"><span>${G('Free for Classes 1 to 12 and exams. <b>By Saurabh Sir</b>, PGT Physics.','कक्षा 1 से 12 और परीक्षाओं के लिए मुफ़्त। <b>सौरभ सर</b>, पीजीटी फ़िज़िक्स।','ધોરણ 1 થી 12 અને પરીક્ષાઓ માટે મફત. <b>સૌરભ સર</b>, PGT ફિઝિક્સ.')}</span></p></div></section>`};

/* ---------- one home page for each choice: a heading, one main door and four more ---------- */
const HOMES={
 school(){const c=mine();if(!c)return V.start();
  return page(bar(),`<section class="ds-top"><h1>${L('Class','कक्षा')} ${c}</h1>${today()}
  ${doors([main("go('practice')",IC.book,L('Practise a chapter','अध्याय का अभ्यास करें'),L('Every answer explained','हर उत्तर की व्याख्या')),D.test(),byClass(c),D.games(),D.aura()])}</section>`)},
 exam(){const g=goal();if(!g)return V.start();
  const x=GOALS[g],e=x.ex.includes(store.get('ex',''))?store.get('ex',''):x.ex[0],btn=(m,cls,t)=>`<button class="ds-btn${cls}" type="button" data-e="${esc(e)}" onclick="whoExam(this,${m})">${t}</button>`;
  return page(bar(),`<section class="ds-top"><h1>${gName(g)}</h1>${today()}
  ${x.ex.length?`<div class="wh-ex">${x.ex.length>1?menu(L('Choose an exam','परीक्षा चुनें'),'onchange="pickExam(this.value)"',x.ex.map(k=>opt(esc(k),esc(k),k===e)).join(''),1):''}<div class="ds-acts">${EXPAT[e]?btn(1,'',L('Mock test','मॉक टेस्ट')):''}${btn(0,EXPAT[e]?' alt':'',L('Practise','अभ्यास'))}</div></div>`:`<p class="lead">${L('Choose your state.','अपना राज्य चुनें।')}</p><div class="ds-acts" style="margin:0"><button class="ds-btn" type="button" onclick="go('practice')">${L('Choose a state','राज्य चुनें')}</button></div>`}
  ${doors(x.more.map(k=>D[k]()))}</section>`)},
 teacher(){return page(bar(),`<section class="ds-top"><h1>${L('For your classroom','आपकी कक्षा के लिए')}</h1>
  ${doors([main("go('live')",I.teacher,L('Start a live quiz','लाइव क्विज़ शुरू करें'),L('For the smart board','स्मार्ट बोर्ड के लिए')),door("go('test')",IC.paper,L('Make a test','टेस्ट बनाएँ'),L('Choose chapters','अध्याय चुनें')),D.worksheets(),D.preboard(),D.eclass()])}</section>`)},
 parent(){const c=mine();if(!c)return V.start();
  return page(bar(),`<section class="ds-top"><h1>${L(`Class ${c}`,`कक्षा ${c}`)}</h1>${today()}
  ${doors([main("go('practice')",I.parent,L('Practise with your child','बच्चे के साथ अभ्यास करें'),L('Every answer explained','हर उत्तर की व्याख्या')),D.progress(),byClass(c),D.english(),D.games()])}
  <p class="ds-note">${L('Open this site on your child’s phone to see their progress.','प्रगति देखने के लिए यह साइट बच्चे के फ़ोन पर खोलें।')}</p></section>`)},
 guest(){return page(bar(),`<section class="ds-top"><h1>${L('Have a look around','एक नज़र डालें')}</h1>
  ${doors([main('href:world/',IC.cube,L('Walk through a 3D science museum','3D विज्ञान संग्रहालय में घूमें'),L('Models and experiments','मॉडल और प्रयोग'),'world/card-m.webp'),D.sample(),D.games(),D.lab(),D.aura()])}</section>${homeFounder()}`)}};

/* ---------- menu ---------- */
const MENU={school:[['home','practice','test','games','aura','more'],['home','practice','test','games','more']],exam:[['home','exams','practice','test','progress','more'],['home','exams','practice','progress','more']],teacher:[['home','live','test','practice','games','more'],['home','live','test','practice','more']],parent:[['home','practice','progress','games','more'],['home','practice','progress','games','more']],guest:[['home','practice','games','world','more'],['home','practice','games','world','more']]};
const icoN=i=>i.replace('<svg ','<svg width="24" height="24" ');
UXN.games=UXN.games||icoN(IC.play);UXN.progress=UXN.progress||icoN(IC.chart);UXN.world=UXN.world||icoN(IC.cube);UXN.exams=UXN.exams||icoN(IC.paper);
Object.assign(T.en,{world:'3D World',games:'Games'});Object.assign(T.hi,{world:'3D वर्ल्ड',games:'गेम'});if(T.gu)Object.assign(T.gu,{world:'3D વર્લ્ડ',games:'ગેમ'});
const FULL=[NAV.map(n=>n[0]),[...HOME.bar]];
function dress(){const [top,low]=MENU[who()]||FULL;NAV.splice(0,NAV.length,...top.map(k=>[k,UXN[k]||'']));HOME.bar.splice(0,HOME.bar.length,...low);document.body.dataset.who=who()}
const _r=render;render=function(){dress();return _r.apply(this,arguments)};

/* ---------- More: what fits the choice, and a link to everything ---------- */
const FITS={
 school(){const c=mine()||8;return [[L('Learn','सीखें'),[c>5&&c<10&&'ncert',c===7&&'mypath','aura','english','library','langhub',c>5&&c<10&&'kaushal',c>8&&'physics',c>10&&'biology']],[L('Check yourself','खुद को परखें'),['progress','achieve',c===10&&'decoder',c===10&&'preboard',c>9&&'worksheets',c>9&&'exams','tests','live','compete']],[L('Explore','खोजें'),['world','lab','space','ailab','xray','sports']]]},
 exam(){const g=goal(),sci=/jee|neet|cuet/.test(g);return [[L('Prepare','तैयारी'),['tseries','examlib','exams','test',g==='upsc'&&'upsc',sci&&'physics',sci&&'biology','progress']],[L('Also useful','यह भी काम आएगा'),['news','english','aura','library','eduverse','aptitude','articles']]]},
 teacher(){return [[L('For your class','आपकी कक्षा के लिए'),['eclass','live','test','worksheets','preboard','decoder','exams','compete']],[L('On the smart board','स्मार्ट बोर्ड पर'),['world','games','lab','space','xray','ailab']],[L('Prepare a lesson','पाठ की तैयारी'),['ncert','mypath','library','kaushal','physics','biology','news']]]},
 parent(){const c=mine()||5;return [[L('For your child','आपके बच्चे के लिए'),['progress',c>5&&c<10&&'ncert',c===7&&'mypath','english','tests',c===10&&'preboard',c>9&&'worksheets','library']],[L('Know your child better','बच्चे को बेहतर जानें'),['aptitude','personality','articles']],[L('Play and explore','खेलें और खोजें'),['games','world','lab','space']]]},
 guest(){return [[L('Look around','देखें'),['world','games','lab','space','aerotech']],[L('Try','आज़माएँ'),['practice','sports','eduverse','personality']],[L('Read','पढ़ें'),['library','articles','news','faith']]]}};
V.all=all;HOME.title.all=()=>L('Every section','सभी भाग');HOME.title.start=()=>L('Choose how you use the site','साइट का उपयोग चुनें');
V.more=()=>{const w=who();if(!w)return all();const c=cat();return `<div class="ds">${bar()}<section><h1>${t('more')}</h1>${HOME.folds(FITS[w]().map(([n,ids])=>[n,ids.filter(Boolean).map(k=>c[k]||'').join('')]))}</section>
 <section class="wh-end"><button class="ds-link" type="button" onclick="go('all')">${L('See every section of the site','साइट के सभी भाग देखें')}</button><a class="ds-link" href="about.html">${L('About Saurabh Sir','सौरभ सर के बारे में')}</a><a class="ds-link" href="contact.html">${L('Contact','संपर्क')}</a></section></div>`};
V.start=()=>`<div class="ds">${pick()}</div>`;
HOME.hero=pick;V.home=()=>HOMES[who()]?HOMES[who()]():V.start();
HOME.who=who;

/* ---------- links: ?who=parent, ?who=school&c=8 ---------- */
try{const p=new URLSearchParams(location.search),w=p.get('who');if(Object.hasOwn(ROLES,w||'')){store.set('who',w);const c=+p.get('c');if(c>=1&&c<=12)store.set('cls',c);const g=p.get('g');if(Object.hasOwn(GOALS,g||''))store.set('goal',g);history.replaceState({v:'home'},'',location.pathname)}}catch(e){}
fit();HOME.boot();
})();
