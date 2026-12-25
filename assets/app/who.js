/* Saurabh Eduverse: the first choice, and a site that fits it.
   A new visitor says who they are once: school student, competitive exam student, teacher, parent or guest.
   The menu, home page, Practice page and More page then show only what fits. The full list stays at ?go=all.
   Saved on the device: se_who (school, exam, teacher, parent, guest), se_goal (exam goal), se_cls (class).
   Links: ?go=start shows the choice, ?who=teacher or ?who=school&c=8 makes it.
   This tidies what is shown. It is not a login and protects nothing. Specification: docs/VISITOR_CHOICE.md. */
(function(){
if(!window.HOME||!HOME.kit)return;
const {L,tile,IC,sub,icon,picker,subjects,mine,cat,all}=HOME.kit;
const G=(en,hi,gu)=>({hi,gu})[store.get('lang','en')]||en;
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={school:svg('<path d="M6 21V10a6 6 0 0 1 12 0v11zM9 4.800V4a3 3 0 0 1 6 0v.800M9.500 10h5M9 21v-5h6v5M9 18h6"/>'),exam:svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/>'),teacher:svg('<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M7 8.500h6M7 12h9M12 16v4M8.500 20h7"/>'),parent:svg('<circle cx="8.500" cy="7" r="3"/><circle cx="17" cy="11" r="2.200"/><path d="M3 20c0-4 2.500-6.500 5.500-6.500S14 16 14 20M13.800 16.800c.800-1.200 1.900-1.900 3.200-1.900 2.300 0 4 2 4 5.100"/>'),guest:svg('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>')};
const ROLES={
 school:()=>[G('School student','स्कूल के विद्यार्थी','શાળાના વિદ્યાર્થી'),G('Practice, tests and games for your class, 1 to 12','आपकी कक्षा 1 से 12 के लिए अभ्यास, टेस्ट और गेम','તમારા ધોરણ 1 થી 12 માટે અભ્યાસ, ટેસ્ટ અને ગેમ')],
 exam:()=>[G('Competitive exam student','प्रतियोगी परीक्षा के विद्यार्थी','સ્પર્ધાત્મક પરીક્ષાના વિદ્યાર્થી'),G('JEE, NEET, CUET, UPSC, SSC, banking and more','JEE, NEET, CUET, UPSC, SSC, बैंकिंग और भी','JEE, NEET, CUET, UPSC, SSC, બેન્કિંગ અને બીજી')],
 teacher:()=>[G('Teacher','शिक्षक','શિક્ષક'),G('Live quizzes, tests and worksheets for your class','आपकी कक्षा के लिए लाइव क्विज़, टेस्ट और वर्कशीट','તમારા વર્ગ માટે લાઇવ ક્વિઝ, ટેસ્ટ અને વર્કશીટ')],
 parent:()=>[G('Parent','अभिभावक','વાલી'),G('Help your child practise and follow their progress','बच्चे को अभ्यास कराएँ और उसकी प्रगति देखें','બાળકને અભ્યાસ કરાવો અને તેની પ્રગતિ જુઓ')],
 guest:()=>[G('Guest','अतिथि','મહેમાન'),G('Just looking around','बस साइट देखने के लिए','ફક્ત સાઇટ જોવા માટે')]};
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
window.chooseGoal=g=>{store.set('goalAsk',0);store.set('goal',g);fit();go('home');scrollTo(0,0)};
window.pickClass=c=>{store.set('cls',+c);pf={...pf,cls:+c?'Class '+c:'',subj:'',chap:''};render();scrollTo(0,0)};
window.openSub=el=>openClass(el.dataset.c,el.dataset.s);
window.whoExam=async(el,mock)=>{el.setAttribute('aria-busy','true');try{await loadBanks();mock?exMock(el):exGo(el)}finally{el.removeAttribute('aria-busy')}};

/* ---------- pieces ---------- */
const crest=i=>`<span class="wh-ic" aria-hidden="true">${i}</span>`;
const link=(act,cls,inner)=>/^href:/.test(act)?`<a class="${cls}" href="${act.slice(5)}">${inner}</a>`:`<button class="${cls}" type="button" onclick="${act}">${inner}</button>`;
const door=(act,i,n,d)=>link(act,'wh-door',`${crest(i)}<span><b>${n}</b><small>${d}</small></span>`);
const main=(act,i,n,d,pic='home/hero-lab-m.webp')=>link(act,'wh-door wh-main',`<img src="${pic}" alt="" width="640" height="372" onerror="this.onerror=null;this.src='home/hero-lab-m.webp'">${crest(i)}<span><b>${n}</b><small>${d}</small></span>`);
const bar=extra=>`<div class="wh-bar"><span>${crest(I[who()])}<b>${ROLES[who()]()[0]}</b></span>${extra||''}<button class="ds-link" type="button" onclick="go('start')">${L('Change','बदलें')}</button></div>`;
const nums=c=>Array.from({length:12},(_,i)=>`<button type="button" onclick="pickClass(${i+1})" aria-label="${L('Class','कक्षा')} ${i+1}"${c===i+1?' aria-current="true"':''}>${i+1}</button>`).join('');
const ask=(h,p)=>`<div class="ds">${bar()}<section class="ds-top"><div><h1 id="pickT">${h}</h1><p class="lead">${p}</p></div><div class="ds-nums wh-nums" role="group" aria-labelledby="pickT">${nums(0)}</div></section></div>`;
const today=()=>window.LEARN?LEARN.today():'';
const page=(top,rest='')=>`<div class="ds wh">${top}${rest}${pwaCard()}</div>`;
const doors=a=>`<div class="wh-doors">${a.join('')}</div>`;
/* one door that suits the class: solutions, papers or fundamentals */
const D={
 test:()=>door("go('test')",IC.paper,L('Take a test','टेस्ट दें'),L('Choose the chapters and the time','अध्याय और समय चुनें')),
 games:()=>door("go('games')",IC.play,L('Play games','गेम खेलें'),L('Learn a chapter by playing','खेल-खेल में अध्याय सीखें')),
 aura:()=>door("go('aura')",IC.people,L('Ask the AI teacher','एआई शिक्षक से पूछें'),L('AURA explains and talks with you','AURA समझाता और बात करता है')),
 progress:()=>door("go('progress')",IC.chart,L('See progress','प्रगति देखें'),L('Scores and what to revise next','अंक और आगे की दोहराई')),
 english:()=>door("go('english')",IC.book,L('English Academy','इंग्लिश अकादमी'),L('Grammar, words and speaking','व्याकरण, शब्द और बोलना')),
 news:()=>door("go('news')",IC.globe,L('Current affairs','करंट अफ़ेयर्स'),L('The news in simple words','देश-दुनिया, आसान शब्दों में')),
 physics:()=>door("go('physics')",IC.atom,L('Physics World','फ़िज़िक्स वर्ल्ड'),L('Notes, practice and tests by chapter','अध्याय के नोट्स, अभ्यास और टेस्ट')),
 biology:()=>door("go('biology')",IC.leaf,L('Biology World','बायोलॉजी वर्ल्ड'),L('Notes, practice and tests by chapter','अध्याय के नोट्स, अभ्यास और टेस्ट')),
 ncert:()=>door('href:ncert/#c'+mine(),IC.book,L('NCERT solutions','एनसीईआरटी समाधान'),L('Answers from your own books','आपकी किताबों के उत्तर')),
 maths:()=>door('href:practice/basic-maths/',IC.tool,L('Basic Maths','बेसिक गणित'),L('Number skills with pictures','चित्रों के साथ संख्या कौशल')),
 decoder:()=>door('href:board-decoder/',IC.search,L('Board Decoder','बोर्ड डिकोडर'),L('Ten years of papers, sorted by marks','दस साल के पेपर, अंकों के अनुसार')),
 worksheets:()=>door('href:worksheets/',IC.paper,L('Worksheets','वर्कशीट'),L('Print or solve, Class 10, JEE and NEET','प्रिंट करें या हल करें, कक्षा 10, JEE और NEET')),
 preboard:()=>door('href:preboard/',IC.book,L('Pre-board papers','प्री-बोर्ड पेपर'),L('Class 10, with marking schemes','कक्षा 10, अंक योजना के साथ')),
 eclass:()=>door('href:eclass/',IC.people,L('E-Class','ई-क्लास'),L('Your class, its quizzes and progress','आपकी कक्षा, क्विज़ और प्रगति')),
 lab:()=>door('href:lab/',IC.flask,L('Science laboratory','विज्ञान प्रयोगशाला'),L('Do an experiment on screen','स्क्रीन पर प्रयोग करें')),
 sample:()=>door("go('practice')",IC.paper,L('Try a practice','अभ्यास आज़माएँ'),L('Pick any class and subject','कोई भी कक्षा और विषय चुनें')),
 tests:()=>door('href:tests/',IC.paper,L('Free school tests','निःशुल्क स्कूल टेस्ट'),L('Ready tests to take now','तुरंत देने के लिए तैयार टेस्ट')),
 ts:()=>door("go('tseries')",IC.chart,L('Full-length tests','पूरे टेस्ट'),L('The real pattern, with a clock','असली पैटर्न, समय के साथ')),
 upsc:()=>door('href:upsc/',IC.paper,L('UPSC model papers','यूपीएससी मॉडल पेपर'),L('Prelims, CSAT and Mains','प्रीलिम्स, CSAT और मेन्स')),
 upscp:()=>door('href:upsc/practice.html',IC.search,L('UPSC practice','यूपीएससी अभ्यास'),L('By subject, with answers','विषय के अनुसार, उत्तर सहित'))};
['jee','neet','cuet'].forEach(k=>D[k]=()=>door('href:exam-library/#'+k,IC.book,L('Papers and syllabus','पेपर और सिलेबस'),L('Unit by unit, with past questions','हर इकाई, पिछले प्रश्नों के साथ')));
const byClass=c=>c<=5?D.maths():c<=9?D.ncert():c===10?D.decoder():D.physics();

/* ---------- the choice ---------- */
const pick=()=>{const w=who();return `<section class="wh-start" aria-labelledby="whoT"><picture><source media="(max-width:899px)" srcset="home/hero-lab-m.webp"><img src="home/hero-lab.webp" alt="${L('A globe, an open book, a microscope and a flask on a study desk','पढ़ाई की मेज़ पर ग्लोब, खुली किताब, माइक्रोस्कोप और फ़्लास्क')}" width="918" height="534" fetchpriority="high"></picture><div>
 <h1 id="whoT">${G('How will you use Saurabh Eduverse?','आप सौरभ एडुवर्स का उपयोग कैसे करेंगे?','તમે સૌરભ એડુવર્સનો ઉપયોગ કેવી રીતે કરશો?')}</h1>
 <p class="lead">${G('Choose one and see only what you need. You can change it at any time.','एक चुनें और केवल अपने काम की चीज़ें देखें। इसे कभी भी बदल सकते हैं।','એક પસંદ કરો અને ફક્ત તમારા કામની વસ્તુઓ જુઓ. તમે ગમે ત્યારે બદલી શકો છો.')}</p>
 <nav class="wh-list" aria-labelledby="whoT">${Object.keys(ROLES).map(r=>{const [n,d]=ROLES[r]();return `<a href="?who=${r}" onclick="return chooseWho('${r}')"${w===r?' aria-current="true"':''}>${crest(I[r])}<span><b>${n}</b><small>${d}</small></span></a>`}).join('')}</nav>
 <p class="ds-by"><span>${G('Free CBSE and NCERT practice, tests, games and 3D science for Classes 1 to 12. <b>Made by Saurabh Sir</b>, PGT Physics and CBSE teacher.','कक्षा 1 से 12 के लिए मुफ़्त सीबीएसई और एनसीईआरटी अभ्यास, टेस्ट, गेम और 3D विज्ञान। <b>सौरभ सर द्वारा</b>, पीजीटी फ़िज़िक्स, सीबीएसई शिक्षक।','ધોરણ 1 થી 12 માટે મફત CBSE અને NCERT અભ્યાસ, ટેસ્ટ, ગેમ અને 3D વિજ્ઞાન. <b>સૌરભ સર દ્વારા</b>, PGT ફિઝિક્સ, CBSE શિક્ષક.')}</span></p></div></section>`};

/* ---------- one home page for each choice: a heading, one main door and four more ---------- */
const HOMES={
 school(){const c=mine();if(!c)return ask(L('Which class are you in?','आप किस कक्षा में हैं?'),L('Your subjects, tests and games will be ready.','आपके विषय, टेस्ट और गेम तैयार मिलेंगे।'));
  return page(bar(),`<section class="ds-top"><div class="ds-head"><h1>${L('Class','कक्षा')} ${c}</h1><button class="ds-link" type="button" onclick="pickClass(0)">${L('Not your class?','यह आपकी कक्षा नहीं?')}</button></div>${today()}
  ${doors([main("go('practice')",IC.book,L('Practise a chapter','अध्याय का अभ्यास करें'),L('Pick a subject. Every answer is explained.','विषय चुनें। हर उत्तर समझाया गया है।')),D.test(),byClass(c),D.games(),D.aura()])}</section>`)},
 exam(){const g=goal();if(!g||store.get('goalAsk',0))return `<div class="ds">${bar()}<section class="ds-top"><div><h1>${L('Which exam are you preparing for?','आप किस परीक्षा की तैयारी कर रहे हैं?')}</h1><p class="lead">${L('We will show its tests, practice and papers.','हम उसी के टेस्ट, अभ्यास और पेपर दिखाएँगे।')}</p></div><div class="wh-goals">${Object.keys(GOALS).map(k=>`<button type="button" onclick="chooseGoal('${k}')"${k===g?' aria-current="true"':''}>${gName(k)}</button>`).join('')}</div><button class="ds-link" type="button" onclick="go('exams')">${L('Search every exam','हर परीक्षा खोजें')}</button></section></div>`;
  const x=GOALS[g],btn=(e,m,cls,t)=>`<button class="ds-btn sm${cls}" type="button" data-e="${esc(e)}" onclick="whoExam(this,${m})" aria-label="${t}: ${esc(e)}">${t}</button>`;
  return page(bar(),`<section class="ds-top"><div class="ds-head"><h1>${gName(g)}</h1><button class="ds-link" type="button" onclick="store.set('goalAsk',1);render()">${L('Change exam','परीक्षा बदलें')}</button></div>${today()}
  ${x.ex.length?`<div class="ds-list wh-ex">${x.ex.map(e=>`<div class="ds-row"><div><b>${esc(e)}</b></div><div class="ds-acts">${EXPAT[e]?btn(e,1,'',L('Mock test','मॉक टेस्ट')):''}${btn(e,0,EXPAT[e]?' alt':'',L('Practise','अभ्यास'))}</div></div>`).join('')}</div>`:`<p class="lead">${L('Choose your state to see its exams.','अपना राज्य चुनकर उसकी परीक्षाएँ देखें।')}</p><div class="ds-acts" style="margin:0"><button class="ds-btn" type="button" onclick="go('practice')">${L('Choose a state','राज्य चुनें')}</button></div>`}
  ${doors(x.more.map(k=>D[k]()))}</section>`)},
 teacher(){return page(bar(),`<section class="ds-top"><h1>${L('For your classroom','आपकी कक्षा के लिए')}</h1>
  ${doors([main("go('live')",I.teacher,L('Start a live quiz','लाइव क्विज़ शुरू करें'),L('Put it on the smart board and play in teams.','स्मार्ट बोर्ड पर लगाएँ और टीमों में खेलें।')),door("go('test')",IC.paper,L('Make a test','टेस्ट बनाएँ'),L('Choose chapters, time and length','अध्याय, समय और प्रश्न चुनें')),D.worksheets(),D.preboard(),D.eclass()])}</section>
  <section><h2 id="tcT">${L('Teach a class','कक्षा पढ़ाएँ')}</h2><p class="lead">${L('Open a class to see its chapters, games and 3D lessons.','कक्षा खोलकर उसके अध्याय, गेम और 3D पाठ देखें।')}</p><div class="ds-nums wh-nums" style="margin-top:16px" role="group" aria-labelledby="tcT">${picker('',mine())}</div></section>`)},
 parent(){const c=mine();if(!c)return ask(L('Which class is your child in?','आपका बच्चा किस कक्षा में है?'),L('You will see practice and help for that class.','आपको उसी कक्षा का अभ्यास और मदद दिखेगी।'));
  return page(bar(),`<section class="ds-top"><div class="ds-head"><h1>${L(`Class ${c}`,`कक्षा ${c}`)}</h1><button class="ds-link" type="button" onclick="pickClass(0)">${L('Change class','कक्षा बदलें')}</button></div>${today()}
  ${doors([main("go('practice')",I.parent,L('Practise with your child','बच्चे के साथ अभ्यास करें'),L('Ten questions at a time. Every answer is explained.','एक बार में दस प्रश्न। हर उत्तर समझाया गया है।')),D.progress(),byClass(c),D.english(),D.games()])}
  <p class="ds-note">${L('Progress is saved on the phone or computer your child uses. Open this site there to see it.','प्रगति उसी फ़ोन या कंप्यूटर पर सेव होती है जिस पर बच्चा पढ़ता है। देखने के लिए वहीं यह साइट खोलें।')}</p></section>`)},
 guest(){return page(bar(),`<section class="ds-top"><h1>${L('Have a look around','एक नज़र डालें')}</h1>
  ${doors([main('href:world/',IC.cube,L('Walk through a 3D science museum','3D विज्ञान संग्रहालय में घूमें'),L('Touch the models and run the experiments.','मॉडल छुएँ और प्रयोग चलाएँ।'),'world/card-m.webp'),D.sample(),D.games(),D.lab(),D.aura()])}</section>${homeFounder()}`)}};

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
V.more=()=>{const w=who();if(!w)return all();const c=cat();return `<div class="ds">${bar()}${FITS[w]().map(([n,ids],i)=>`<section>${i?`<h2>${n}</h2>`:`<h1>${n}</h1>`}<div class="ds-grid ds-tiles" style="margin-top:18px">${ids.filter(Boolean).map(k=>c[k]||'').join('')}</div></section>`).join('')}
 <section class="wh-end"><button class="ds-link" type="button" onclick="go('all')">${L('See every section of the site','साइट के सभी भाग देखें')}</button><a class="ds-link" href="about.html">${L('About Saurabh Sir','सौरभ सर के बारे में')}</a><a class="ds-link" href="contact.html">${L('Contact','संपर्क')}</a></section></div>`};
V.start=()=>`<div class="ds">${pick()}</div>`;
HOME.hero=pick;V.home=()=>HOMES[who()]?HOMES[who()]():V.start();
HOME.who=who;

/* ---------- links: ?who=parent, ?who=school&c=8 ---------- */
try{const p=new URLSearchParams(location.search),w=p.get('who');if(Object.hasOwn(ROLES,w||'')){store.set('who',w);const c=+p.get('c');if(c>=1&&c<=12)store.set('cls',c);history.replaceState({v:'home'},'',location.pathname)}}catch(e){}
fit();HOME.boot();
})();
