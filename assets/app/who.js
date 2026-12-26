/* Saurabh Eduverse: the first choice, and a site that fits it.
   Every visit to the front page starts with the welcome question: school student, competitive exam student, teacher, parent or guest. The last answer is
   filled in for a returning visitor. The answer opens the site that fits: opening.js plays the opening film into it. A visit lasts as long as the tab, or an hour away.
   The home page, the menu and the More page then show only what fits. A guest sees everything, and anyone can switch to Guest.
   Classes 11 and 12 also ask for the stream: Science, then PCM or PCB, Commerce, or History (Arts). What each choice keeps on the pages is in fits.js.
   Saved on the device: se_who (school, exam, teacher, parent, guest), se_goal (exam goal), se_cls (class), se_st (stream), se_sg (exam a school student prepares for). In the tab: se_in (the visit has started).
   Links: ?go=start shows the choice; ?who=teacher, ?who=school&c=8, ?who=school&c=11&st=pcm or ?who=exam&g=ssc makes it.
   This tidies what is shown. It is not a login and protects nothing. Specification: docs/VISITOR_CHOICE.md. */
(function(){
if(!window.HOME||!HOME.kit)return;
const {L,IC,mine,all}=HOME.kit;
const G=(en,hi,gu)=>({hi,gu})[store.get('lang','en')]||en;
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={school:svg('<path d="M6 21V10a6 6 0 0 1 12 0v11zM9 4.800V4a3 3 0 0 1 6 0v.800M9.500 10h5M9 21v-5h6v5M9 18h6"/>'),exam:svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/>'),teacher:svg('<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M7 8.500h6M7 12h9M12 16v4M8.500 20h7"/>'),parent:svg('<circle cx="8.500" cy="7" r="3"/><circle cx="17" cy="11" r="2.200"/><path d="M3 20c0-4 2.500-6.500 5.500-6.500S14 16 14 20M13.800 16.800c.800-1.200 1.900-1.900 3.200-1.900 2.300 0 4 2 4 5.100"/>'),guest:svg('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>')};
const ROLES={school:()=>G('School student','स्कूल के विद्यार्थी','શાળાના વિદ્યાર્થી'),exam:()=>G('Competitive exam student','प्रतियोगी परीक्षा के विद्यार्थी','સ્પર્ધાત્મક પરીક્ષાના વિદ્યાર્થી'),teacher:()=>G('Teacher','शिक्षक','શિક્ષક'),parent:()=>G('Parent','अभिभावक','વાલી'),guest:()=>G('Guest','अतिथि','મહેમાન')};
const who=()=>{const w=store.get('who','');return Object.hasOwn(ROLES,w)?w:''};

/* ---------- exam goals ---------- exams: names as in XCAT, all with questions in the bank ---------- */
const GOALS={
 jee:{n:['JEE','JEE'],cat:'Engineering',ex:['JEE Main','JEE Advanced'],subj:['Physics','Chemistry','Mathematics'],more:['ts','jee']},
 neet:{n:['NEET','NEET'],cat:'Medical',ex:['NEET UG'],subj:['Physics','Chemistry','Biology'],more:['ts','neet']},
 cuet:{n:['CUET','CUET'],cat:'Science & Research',ex:['CUET UG'],more:['ts','cuet','english','test']},
 upsc:{n:['UPSC','यूपीएससी'],cat:'UPSC',ex:['UPSC Civil Services (IAS/IPS/IFS)','UPSC NDA & NA','UPSC CDS','UPSC CAPF (AC)'],more:['upsc','upscp','news','test']},
 ssc:{n:['SSC','एसएससी'],cat:'SSC',ex:['SSC CGL','SSC CHSL','SSC MTS & Havaldar','SSC GD Constable','Delhi Police Constable'],more:['news','english','test','progress']},
 bank:{n:['Banking','बैंकिंग'],cat:'Banking & Insurance',ex:['IBPS PO','IBPS Clerk','SBI PO','SBI Clerk','LIC AAO'],more:['news','english','test','progress']},
 rail:{n:['Railways','रेलवे'],cat:'RRB (Railways)',ex:['RRB NTPC (Graduate)','RRB Group D (Level 1)','RRB ALP','RPF Constable','RPF SI'],more:['news','test','physics','progress']},
 def:{n:['Defence','रक्षा सेवा'],cat:'Defence',ex:['UPSC NDA & NA','UPSC CDS','AFCAT','Agniveer (Army)','Agniveer Vayu'],more:['news','english','test','progress']},
 teach:{n:['Teaching','शिक्षक भर्ती'],cat:'Teaching',ex:['CTET Paper 1 (Class 1–5)','CTET Paper 2 (Class 6–8)'],more:['news','english','test','progress']},
 psc:{n:['State PSC','राज्य लोक सेवा'],cat:'State PSC',ex:[],more:['upsc','news','test','progress']},
 ca:{n:['CA Foundation','सीए फ़ाउंडेशन'],cat:'Commerce & Professional',ex:['CA Foundation'],subj:['Paper 1: Accounting','Paper 2: Business Laws','Paper 3: Quantitative Aptitude','Paper 4: Business Economics'],more:['ts']},
 mba:{n:['MBA entrance','एमबीए प्रवेश'],cat:'Management (MBA)',ex:['CAT','CMAT'],more:['english','news','test','progress']},
 law:{n:['Law','क़ानून'],cat:'Law',ex:['CLAT UG'],more:['english','news','test','progress']},
 schol:{n:['Sainik, Navodaya, NMMS','सैनिक, नवोदय, NMMS'],cat:'School-level & Olympiads',ex:['JNVST (Navodaya Class 6)','AISSEE (Sainik School)','NMMS Scholarship'],more:['maths','tests','test','progress']}};
/* a school student can prepare for these too: they stand after Class 12 in the class menu (saved as se_sg) */
const BOTH=['jee','neet','ca'];
const also=()=>{const g=store.get('sg','');return who()==='school'&&BOTH.includes(g)?g:''};
/* the exam counts only while the visitor is an exam student, or a school student who picked JEE, NEET or CA; an exam chosen on an earlier visit must not follow a Class 10 student */
const saved=()=>{const g=store.get('goal','');return Object.hasOwn(GOALS,g)?g:''};
const goal=()=>also()||(who()==='exam'?saved():'');
const gName=g=>GOALS[g].n[uxHi()?1:0];
/* Classes 11 and 12 are about a stream too */
const stream=()=>HOME.stream(),senior=()=>mine()>10&&!also();
const lacks=r=>r==='exam'?!Object.hasOwn(GOALS,store.get('goal','')):asksClass(r)&&!(r==='school'&&BOTH.includes(store.get('sg','')))&&(!mine()||mine()>10&&!stream());
const sName=s=>G(...HOME.streams[s].n);
const cName=()=>L('Class','कक्षा')+' '+mine()+(mine()>10&&stream()?', '+sName(stream()):'');

/* ---------- choosing ---------- */
const fit=()=>{const w=who();if(w==='exam'||also()){const g=GOALS[goal()];if(g)pf={...pf,mode:'exam',cat:g.cat,state:'',exam:g.ex[0]||'',subj:'',chap:''}}
 else if(w)pf={...pf,mode:'school',exam:'',cat:'',subj:'',chap:'',cls:mine()?'Class '+mine():pf.cls}};
/* a visit: the front page asks until the visitor is in. A direct link, or a page opened from the menu, counts as in */
const VISIT=36e5;let inside=false;
const stay=()=>{if(inside)try{sessionStorage.setItem('se_in',Date.now())}catch(e){}};
const enter=()=>{inside=true;stay()};
try{inside=Date.now()-(+sessionStorage.getItem('se_in')||0)<VISIT}catch(e){}
addEventListener('pagehide',stay);
window.chooseWho=r=>{store.set('who',r);draft='';enter();fit();go('home');scrollTo(0,0);return false};
/* another visitor from the menu on the home page: the film opens that visitor's site; a missing class or exam is asked first */
window.switchWho=r=>{const sg=BOTH.includes(store.get('sg',''));if(r==='exam'&&!Object.hasOwn(GOALS,store.get('goal',''))&&sg)store.set('goal',store.get('sg',''));
 if(lacks(r)){draft=r;go('start');scrollTo(0,0);return}
 const open=()=>chooseWho(r);HOME.film?HOME.film(r,open):open()};
window.chooseGoal=g=>{if(!Object.hasOwn(GOALS,g))return go('exams');store.set('goal',g);fit();go('home');scrollTo(0,0)};
window.pickClass=c=>{store.set('cls',+c);store.set('sg','');pf={...pf,mode:'school',cls:+c?'Class '+c:'',subj:'',chap:''};if(who()&&lacks(who())){draft=who();go('start')}else render();scrollTo(0,0)};
window.pickStream=s=>{if(!Object.hasOwn(HOME.streams,s))return;store.set('st',s);fit();render();scrollTo(0,0)};
window.pickSchool=v=>{if(!BOTH.includes(v))return pickClass(v);store.set('sg',v);fit();render();scrollTo(0,0)};
/* the choice screen: the second menu follows the first. By touch or mouse the last answer opens the site at once; with the keyboard,
   where the arrow keys move through the answers, the button does */
let draft='',tap=false;
addEventListener('pointerdown',()=>{tap=true},true);addEventListener('keydown',()=>{tap=false},true);
window.lastPick=f=>{if(tap&&f)f.requestSubmit()};
window.whoPick=v=>{draft=Object.hasOwn(ROLES,v)?v:'';const f=document.querySelector('.wh-form');if(f){f.elements.who.value=draft;f.querySelector('.wh-2').innerHTML=second(draft);f.querySelector('.wh-3').innerHTML=needs3(draft)?third(stream()):'';if(draft&&!second(draft))lastPick(f)}};
/* the third and fourth menus: a stream for Classes 11 and 12, then PCM or PCB for Science */
window.classPick=e=>{const x=e.form.querySelector('.wh-3');if(+e.value>10)x.innerHTML=third('');else{x.innerHTML='';lastPick(e.form)}};
window.streamPick=e=>{const x=e.form.querySelector('.wh-4');if(e.value==='sci')x.innerHTML=fourth('');else{x.innerHTML='';lastPick(e.form)}};
window.startWith=f=>{const d=new FormData(f),w=d.get('who'),b=BOTH.includes(d.get('c'))?d.get('c'):'',c=+d.get('c')||0,g=d.get('g');if(!Object.hasOwn(ROLES,w||''))return false;
 const t=d.get('t'),st=t==='sci'?d.get('st'):t;if((asksClass(w)&&!b&&(!c||c>10&&!st))||(w==='exam'&&!g)){if(!f.querySelector('.wh-2 select'))whoPick(w);const n=[...document.querySelectorAll('.wh-form select')].find(s=>!s.value);if(n)n.focus();return false}
 draft='';if(c)store.set('cls',c);if(c>10&&Object.hasOwn(HOME.streams,st||''))store.set('st',st);if(w==='school')store.set('sg',b);if(g&&Object.hasOwn(GOALS,g))store.set('goal',g);const open=()=>{chooseWho(w);if(g==='other')go('exams')};if(HOME.film)HOME.film(w,open);else open();return false};
window.pickExam=e=>{store.set('ex',e);pf={...pf,exam:e,subj:'',chap:''};render()};
window.openSub=el=>openClass(el.dataset.c,el.dataset.s);
window.whoExam=async(el,mock)=>{el.setAttribute('aria-busy','true');try{await loadBanks();mock?exMock(el):exGo(el)}finally{el.removeAttribute('aria-busy')}};

/* ---------- pieces ---------- */
const crest=i=>`<span class="wh-ic" aria-hidden="true">${i}</span>`;
const link=(act,cls,inner)=>/^href:/.test(act)?`<a class="${cls}" href="${act.slice(5)}">${inner}</a>`:`<button class="${cls}" type="button" onclick="${act}">${inner}</button>`;
const door=(act,i,n,d)=>link(act,'wh-door',`${crest(i)}<span><b>${n}</b><small>${d}</small></span>`);
const room=()=>`school/${who()||'guest'}.webp`;
const main=(act,i,n,d)=>link(act,'wh-door wh-main',`<img src="${room()}" alt="" width="1280" height="720" fetchpriority="high" onerror="this.onerror=null;this.src='home/hero-lab-m.webp'">${crest(i)}<span><b>${n}</b><small>${d}</small></span>`);
/* drop-down menus */
const asksClass=w=>w==='school'||w==='parent';
const opt=(v,n,on)=>`<option value="${v}"${on?' selected':''}>${n}</option>`;
const menu=(label,attrs,opts,show)=>show?`<label class="wh-sel wide"><span>${label}</span><select ${attrs}>${opts}</select></label>`:`<span class="wh-sel"><select aria-label="${label}" ${attrs}>${opts}</select></span>`;
const SHORT={school:()=>L('School student','स्कूल विद्यार्थी'),exam:()=>L('Competitive exam','प्रतियोगी परीक्षा')};
const kinds=(w,o={})=>Object.keys(ROLES).map(k=>opt(k,(o[k]||ROLES[k])(),k===w)).join('');
const klass=()=>G('Class','कक्षा','ધોરણ');
const classes=c=>Array.from({length:12},(_,i)=>opt(i+1,klass()+' '+(i+1),c===i+1)).join('');
const both=g=>BOTH.map(k=>opt(k,gName(k),k===g)).join('');
const goals=g=>Object.keys(GOALS).map(k=>opt(k,gName(k),k===g)).join('')+opt('other',G('Another exam','दूसरी परीक्षा','બીજી પરીક્ષા'));
const blank=on=>`<option value=""${on?' selected':''} disabled>${G('Choose','चुनें','પસંદ કરો')}</option>`;
const second=w=>asksClass(w)?w==='school'?menu(G('Class or exam','कक्षा या परीक्षा','ધોરણ અથવા પરીક્ષા'),'name="c" required onchange="classPick(this)"',blank(!mine()&&!also())+classes(also()?0:mine())+both(also()),1):menu(G('My child is in','मेरा बच्चा है','મારું બાળક છે'),'name="c" required onchange="classPick(this)"',blank(!mine())+classes(mine()),1):w==='exam'?menu(G('Exam','परीक्षा','પરીક્ષા'),'name="g" required onchange="lastPick(this.form)"',blank(!saved())+goals(saved()),1):'';
const needs3=w=>asksClass(w)&&mine()>10&&!(w==='school'&&also());
const third=s=>{const t=/^pc/.test(s)?'sci':s;return menu(G('Stream','संकाय','પ્રવાહ'),'name="t" required onchange="streamPick(this)"',blank(!t)+opt('sci',G('Science','विज्ञान','વિજ્ઞાન'),t==='sci')+['com','arts'].map(k=>opt(k,sName(k),t===k)).join(''),1)+`<div class="wh-4">${t==='sci'?fourth(s):''}</div>`};
const fourth=s=>menu(G('Science group','विज्ञान समूह','વિજ્ઞાન જૂથ'),'name="st" required onchange="lastPick(this.form)"',blank(!s)+opt('pcm',G('PCM with Maths (JEE)','PCM, गणित के साथ (JEE)','PCM, ગણિત સાથે (JEE)'),s==='pcm')+opt('pcb',G('PCB with Biology (NEET)','PCB, जीव विज्ञान के साथ (NEET)','PCB, બાયોલોજી સાથે (NEET)'),s==='pcb'),1);
const streams=()=>asksClass(who())&&senior()?menu(L('Stream','संकाय'),'onchange="pickStream(this.value)"',(stream()?'':blank(1))+Object.keys(HOME.streams).map(k=>opt(k,sName(k),k===stream())).join('')):'';
const bar=()=>{const w=who(),c=mine();return `<div class="wh-bar">${crest(I[w])}${menu(L('I am a','मैं हूँ'),'onchange="switchWho(this.value)"',kinds(w,SHORT))}${w==='school'&&(c||also())?menu(L('Class or exam','कक्षा या परीक्षा'),'onchange="pickSchool(this.value)"',(c?'':blank(0))+classes(also()?0:c)+both(also())):asksClass(w)&&c?menu(klass(),'onchange="pickClass(this.value)"',classes(c)):w==='exam'&&goal()?menu(L('Exam','परीक्षा'),'onchange="chooseGoal(this.value)"',goals(goal())):w==='teacher'?menu(L('Open a class','कक्षा खोलें'),'onchange="openClass(this.value)"',`<option value="" selected disabled>${klass()}</option>`+classes(0)):''}${streams()}</div>`};
const today=()=>window.LEARN?LEARN.today():'';
/* what each visitor sees: names from the list in home.js. A guest has no list and sees everything */
const c0=()=>mine()||0,on=(a,b,k)=>c0()>=a&&c0()<=b?k:'';
const SEE={
 school:()=>also()?SEE.exam()+' games mypath':senior()&&stream()?SEE[stream()]():['mypath aura',on(6,9,'ncert'),'english',on(6,12,'physics library'),on(9,12,'biology'),on(1,8,'bmaths bsci'),'practice test progress achieve','exams',on(11,12,'tseries examlib'),on(10,10,'decoder preboard maths10'),on(8,8,'shapes'),'tests live daily eduverse games lab space',on(9,12,'aptitude')].join(' '),
 pcm:()=>'mypath aura english physics practice test exams tseries examlib worksheets tests progress achieve live daily games lab space aptitude',
 pcb:()=>'mypath aura english physics biology practice test exams tseries examlib worksheets tests progress achieve live daily games lab space aptitude',
 com:()=>'mypath aura english news practice test exams tseries examlib tests progress achieve live daily eduverse games aptitude',
 arts:()=>'mypath aura english news practice test exams tseries examlib upscp tests progress achieve live daily eduverse games aptitude',
 exam:()=>{const g=goal();return ({jee:'aura physics practice test exams tseries examlib worksheets progress daily live',neet:'aura physics biology practice test exams tseries examlib worksheets progress daily live',
  cuet:'aura english news practice test exams tseries examlib progress daily live',ca:'aura english practice test exams tseries progress daily live'})[g]||['exams practice test',g==='def'?'physics':'',/^(upsc|psc)$/.test(g)?'upsc upscp':'','news english aura progress daily live eduverse'].join(' ')},
 teacher:()=>'test live eclass worksheets preboard tests ncert library english physics biology lab world games aura news articles',
 parent:()=>['mypath practice tests progress english aura',on(6,9,'ncert'),on(1,8,'bmaths bsci'),on(10,10,'decoder preboard'),on(11,12,'tseries examlib '+(/^pc/.test(stream())?'physics':'')+(stream()==='pcb'?' biology':'')),'games lab articles'].join(' ')};
const GR=()=>[[L('Learn','सीखें'),'mypath ncert aura library english physics biology bmaths bsci news articles'],[L('Practise and test','अभ्यास और टेस्ट'),'practice test exams tseries decoder preboard examlib upsc upscp shapes maths10 tests progress achieve'],[L('Quizzes and games','क्विज़ और गेम'),'live daily eduverse games lab space world aptitude'],[L('For your classroom','आपकी कक्षा के लिए'),'eclass worksheets']];
const own=()=>{const s=new Set(SEE[who()]().split(' ').filter(Boolean)),c=HOME.kit.cat();return GR().map(([n,i])=>[n,i.split(' ').filter(k=>s.has(k)&&c[k])]).filter(g=>g[1].length)};HOME.menu=own; /* the side menu (side.js) lists the same */
const only=()=>{const c=HOME.kit.cat();return HOME.folds(own().map(([n,k])=>[n,k.map(x=>c[x]).join('')]))};
const full=()=>!SEE[who()];
const asGuest=()=>`<p class="ds-note">${L('This page shows what suits you.','यह पेज वही दिखाता है जो आपके लिए है।')} <button class="ds-link" type="button" onclick="chooseWho('guest')">${L('See the whole site as a guest','अतिथि बनकर पूरी साइट देखें')}</button></p>`;
const page=(top,rest='')=>`<div class="ds wh">${top}${rest}<section class="wh-all"><h2>${full()?L('Everything on Saurabh Eduverse','सौरभ एडुवर्स पर सब कुछ'):L('More for you','आपके लिए और')}</h2>${full()?HOME.every()+homeFounder():only()+asGuest()+'</section>'}${pwaCard()}</div>`;
const doors=a=>`<div class="wh-doors">${a.join('')}</div>`;
/* one door that suits the class: solutions, papers or fundamentals */
const D={
 test:()=>door("go('test')",IC.paper,L('Take a test','टेस्ट दें'),L('Choose chapters','अध्याय चुनें')),
 live:()=>door("go('live')",UXN.live,L('Live quiz','लाइव क्विज़'),L('With your class','अपनी कक्षा के साथ')),
 exams:()=>door("go('exams')",IC.book,L('Exams','परीक्षाएँ'),HOME.fits()?L('Mocks and official sites','मॉक और आधिकारिक साइट'):L('Boards and entrance','बोर्ड और प्रवेश')),
 eduverse:()=>door("go('eduverse')",IC.chart,L('Eduverse Test','एडुवर्स टेस्ट'),L('Mental ability','मानसिक क्षमता')),
 games:()=>door("go('games')",IC.play,L('Play games','गेम खेलें'),L('Learn by playing','खेल-खेल में सीखें')),
 aura:()=>link("go('aura')",'wh-door wh-aura',`${crest(IC.people)}<span><b>AURA</b><small>${L('Your AI teacher. Ask any doubt.','आपकी एआई शिक्षक। कोई भी सवाल पूछें।')}</small></span><i aria-hidden="true">${L('Ask now','अभी पूछें')}</i>`),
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
 practise:()=>door("go('practice')",IC.book,L('Practise a chapter','अध्याय का अभ्यास करें'),HOME.kit.sub('Economics')),
 ts:()=>door("go('tseries')",IC.chart,L('Full-length tests','पूरे टेस्ट'),L('Real pattern, timed','असली पैटर्न, समय सहित')),
 upsc:()=>door('href:upsc/',IC.paper,L('UPSC model papers','यूपीएससी मॉडल पेपर'),L('Prelims and Mains','प्रीलिम्स और मेन्स')),
 upscp:()=>door('href:upsc/practice.html',IC.search,L('UPSC practice','यूपीएससी अभ्यास'),L('By subject','विषय के अनुसार'))};
/* one subject of an exam: twenty questions from it */
const sdoor=(e,s)=>{const [p,n]=s.includes(': ')?s.split(': '):['',s];return `<button class="wh-door" type="button" data-e="${esc(e)}" data-s="${esc(s)}" onclick="whoExam(this,0)">${crest(HOME.kit.icon(n))}<span><b>${esc(HOME.kit.sub(n))}</b><small>${p?esc(p):L('Practise now','अभी अभ्यास करें')}</small></span></button>`};
['jee','neet','cuet'].forEach(k=>D[k]=()=>door('href:exam-library/#'+k,IC.book,L('Papers and syllabus','पेपर और सिलेबस'),L('Unit by unit','हर इकाई')));
/* Classes 11 and 12: what stands under the main door */
const SENIOR={pcm:['ts','jee','exams','physics','test','live','games'],pcb:['ts','neet','exams','biology','physics','test','live'],com:['ts','cuet','exams','test','live','news','english'],arts:['practise','cuet','exams','upscp','news','test','live']};
const byClass=c=>c<=5?D.maths():c<=9?D.ncert():c===10?D.decoder():D.physics();

/* ---------- the choice ---------- */
const pick=()=>{const w=draft||who();return `<section class="wh-start" aria-labelledby="whoT"><picture><source media="(max-aspect-ratio:1/1)" srcset="school/start-m.webp"><img src="school/start.webp" alt="" width="1600" height="900" fetchpriority="high"></picture><div class="wh-ask">
 <h1 id="whoT">${G('Welcome to Saurabh Eduverse','सौरभ एडुवर्स में आपका स्वागत है','સૌરભ એડુવર્સમાં આપનું સ્વાગત છે')}</h1>
 <form class="wh-form" action="./" method="get" aria-labelledby="whoT" onsubmit="return startWith(this)">${menu(G('Who are you?','आप कौन हैं?','તમે કોણ છો?'),'name="who" required onchange="whoPick(this.value)"',blank(!w)+kinds(w),1)}<div class="wh-2">${second(w)}</div><div class="wh-3">${needs3(w)?third(stream()):''}</div><button class="ds-btn gold" type="submit">${G('Enter the school','स्कूल में प्रवेश करें','શાળામાં પ્રવેશ કરો')}</button></form>
 <p class="ds-by"><span>${G('Free for Classes 1 to 12 and exams. <b>By Saurabh Sir</b>, PGT Physics.','कक्षा 1 से 12 और परीक्षाओं के लिए मुफ़्त। <b>सौरभ सर</b>, पीजीटी फ़िज़िक्स।','ધોરણ 1 થી 12 અને પરીક્ષાઓ માટે મફત. <b>સૌરભ સર</b>, PGT ફિઝિક્સ.')}</span></p>
 <button class="ds-link" type="button" onclick="chooseWho('guest')">${G('Just looking? Enter as a guest','बस देखना है? अतिथि बनकर आएँ','ફક્ત જોવું છે? મહેમાન તરીકે આવો')}</button></div></section>`};

/* ---------- one home page for each choice: a heading, one main door and four more ---------- */
const HOMES={
 school(){if(also())return HOMES.exam();const c=mine(),st=stream();if(lacks('school'))return V.start();
  if(c>10)return page(bar(),`<section class="ds-top"><h1>${cName()}</h1>${today()}
  ${doors([st==='arts'?main("go('tseries')",IC.chart,L('Take a full-length test','पूरा टेस्ट दें'),L('History, Geography, Political Science and more','इतिहास, भूगोल, राजनीति विज्ञान और अन्य')):main("go('practice')",IC.book,L('Practise a chapter','अध्याय का अभ्यास करें'),HOME.streams[st].s.slice(0,3).map(HOME.kit.sub).join(', ')),D.aura(),...SENIOR[st].map(k=>D[k]())])}</section>`);
  return page(bar(),`<section class="ds-top"><h1>${L('Class','कक्षा')} ${c}</h1>${today()}
  ${doors([main("go('practice')",IC.book,L('Practise a chapter','अध्याय का अभ्यास करें'),L('Every answer explained','हर उत्तर की व्याख्या')),D.aura(),D.test(),D.live(),D.games(),byClass(c),...(c>=9?[D.exams()]:[]),D.eduverse(),D.english()])}</section>`)},
 exam(){const g=goal();if(!g)return V.start();
  const x=GOALS[g],e=x.ex.includes(store.get('ex',''))?store.get('ex',''):x.ex[0],btn=(m,cls,t)=>`<button class="ds-btn${cls}" type="button" data-e="${esc(e)}" onclick="whoExam(this,${m})">${t}</button>`;
  return page(bar(),`<section class="ds-top"><h1>${gName(g)}</h1>${today()}
  ${x.ex.length?`<div class="wh-ex"><img src="${room()}" alt="" width="1280" height="720">${x.ex.length>1?menu(L('Choose an exam','परीक्षा चुनें'),'onchange="pickExam(this.value)"',x.ex.map(k=>opt(esc(k),esc(k),k===e)).join(''),1):''}<div class="ds-acts">${EXPAT[e]?btn(1,'',L('Mock test','मॉक टेस्ट')):''}${btn(0,EXPAT[e]?' alt':'',L('Practise','अभ्यास'))}</div></div>`:`<p class="lead">${L('Choose your state.','अपना राज्य चुनें।')}</p><div class="ds-acts" style="margin:0"><button class="ds-btn" type="button" onclick="go('practice')">${L('Choose a state','राज्य चुनें')}</button></div>`}
  ${doors([D.aura(),...(x.subj||[]).map(s=>sdoor(e,s)),...x.more.map(k=>D[k]()),...(also()?['test','live',g==='ca'?'progress':'games'].map(k=>D[k]()):[])])}</section>`)},
 teacher(){return page(bar(),`<section class="ds-top"><h1>${L('For your classroom','आपकी कक्षा के लिए')}</h1>
  ${doors([main("go('live')",I.teacher,L('Start a live quiz','लाइव क्विज़ शुरू करें'),L('For the smart board','स्मार्ट बोर्ड के लिए')),D.aura(),door("go('test')",IC.paper,L('Make a test','टेस्ट बनाएँ'),L('Choose chapters','अध्याय चुनें')),D.worksheets(),D.preboard(),D.eclass()])}</section>`)},
 parent(){const c=mine(),st=stream();if(lacks('parent'))return V.start();
  return page(bar(),`<section class="ds-top"><h1>${cName()}</h1>${today()}
  ${doors([main("go('practice')",I.parent,L('Practise with your child','बच्चे के साथ अभ्यास करें'),L('Every answer explained','हर उत्तर की व्याख्या')),D.aura(),D.progress(),...(c>10?[D.ts(),D[HOME.streams[st].key](),D.exams()]:[byClass(c),D.english(),D.games()])])}
  <p class="ds-note">${L('Open this site on your child’s phone to see their progress.','प्रगति देखने के लिए यह साइट बच्चे के फ़ोन पर खोलें।')}</p></section>`)},
 guest(){return page(bar(),`<section class="ds-top"><h1>${L('Have a look around','एक नज़र डालें')}</h1>
  ${doors([main('href:world/',IC.cube,L('Walk through a 3D science museum','3D विज्ञान संग्रहालय में घूमें'),L('Models and experiments','मॉडल और प्रयोग')),D.aura(),D.sample(),D.games(),D.lab()])}</section>`)}};

/* ---------- menu: what fits the visitor; the full menu for a guest ---------- */
const TOP=['home','practice','test','exams','live','games','ncert','aura','english','eduverse','more'],LOW=['home','practice','live','games','more'];
const hasN=()=>c0()>=6&&c0()<=9;
/* English and general knowledge are not part of JEE, NEET or Science */
const sci=()=>who()==='exam'||also()?/^(jee|neet)$/.test(goal()):senior()&&/^pc/.test(stream());
const TOPS={school:()=>also()?['home','exams','practice','test','live','games','aura','more']:['home','practice','test',...(c0()>=9?['exams']:[]),'live','games',...(hasN()?['ncert']:[]),'aura',...(sci()?[]:['english']),'more'],exam:()=>['home','exams','practice','test','live','aura',...(sci()?[]:['english']),'more'],teacher:()=>['home','test','live','practice','ncert','games','aura','more'],parent:()=>['home','practice','progress','games',...(hasN()?['ncert']:[]),'english','aura','more']};
const LOWS={school:()=>also()?['home','exams','live','games','more']:LOW,exam:()=>['home','exams','test','live','more'],teacher:()=>['home','test','live','practice','more'],parent:()=>['home','practice','progress','games','more']};
const icoN=i=>i.replace('<svg ','<svg width="24" height="24" ');
UXN.games=UXN.games||icoN(IC.play);UXN.progress=UXN.progress||icoN(IC.chart);UXN.exams=UXN.exams||icoN(IC.paper);UXN.test=UXN.test||icoN(IC.paper);
Object.assign(T.en,{games:'Games',ncert:'NCERT'});Object.assign(T.hi,{games:'गेम',ncert:'NCERT'});if(T.gu)Object.assign(T.gu,{games:'ગેમ',ncert:'NCERT'});
function dress(){NAV.splice(0,NAV.length,...(TOPS[who()]||(()=>TOP))().map(k=>[k,UXN[k]||'']));HOME.bar.splice(0,HOME.bar.length,...(LOWS[who()]||(()=>LOW))());document.body.dataset.who=who()}
const _r=render;render=function(){if(who()&&!/^(home|start|login)$/.test(view))enter();stay();dress();return _r.apply(this,arguments)};

/* ---------- More: every section for a guest, what fits for the others ---------- */
V.all=()=>full()?all():V.more();HOME.title.all=()=>L('Every section','सभी भाग');HOME.title.start=()=>L('Choose how you use the site','साइट का उपयोग चुनें');
V.more=()=>`<div class="ds">${who()?bar():''}<section><h1>${t('more')}</h1>${full()?HOME.every():only()+asGuest()+'</section>'}
 <section class="wh-end">${who()?'':`<button class="ds-link" type="button" onclick="go('start')">${L('Choose how you use the site','साइट का उपयोग चुनें')}</button>`}<a class="ds-link" href="about.html">${L('About Saurabh Sir','सौरभ सर के बारे में')}</a><a class="ds-link" href="contact.html">${L('Contact','संपर्क')}</a></section></div>`;
V.start=()=>`<div class="ds">${pick()}</div>`;
HOME.hero=pick;V.home=()=>inside&&HOMES[who()]?HOMES[who()]():V.start();
HOME.who=who;HOME.goal=goal;HOME.goals=GOALS;HOME.asGuest=asGuest;HOME.label=()=>goal()&&(who()==='exam'||also())?gName(goal()):cName();
/* what waits inside: the last picture of the opening film names it (opening.js) */
HOME.ahead=w=>{const g=w==='school'?also():w==='exam'?saved():'',P=()=>[IC.book,L('Practice','अभ्यास')],M=()=>[IC.paper,L('Mock tests','मॉक टेस्ट')],A=()=>[IC.people,L('AI teacher','एआई शिक्षक')],Q=()=>[UXN.live,L('Live quiz','लाइव क्विज़')],Y=()=>[IC.play,L('Games','गेम')],s=a=>a.map(n=>[HOME.kit.icon(n),HOME.kit.sub(n)]);
 if(w==='exam'||g){const x=GOALS[g]||{};return x.subj?[...s(x.subj.map(n=>n.replace(/^.*: /,'')).slice(0,g==='ca'?4:3)),...(g==='ca'?[]:[M()])]:[P(),M(),[IC.globe,L('Current affairs','करंट अफ़ेयर्स')],A()]}
 if(w==='school'&&mine()>10&&stream())return [...s(HOME.streams[stream()].s.slice(0,3)),M()];
 return ({school:[P(),Q(),Y(),A()],parent:[P(),[IC.chart,L('Progress','प्रगति')],Y(),A()],teacher:[Q(),[IC.paper,L('Make a test','टेस्ट बनाएँ')],[IC.paper,L('Worksheets','वर्कशीट')],[IC.people,L('E-Class','ई-क्लास')]]})[w]||[P(),Y(),[IC.cube,L('3D museum','3D संग्रहालय')],[IC.book,L('Exams','परीक्षाएँ')]]};
HOME.asks=()=>!inside||!who();

/* ---------- links: ?who=parent, ?who=school&c=8 ---------- */
try{const p=new URLSearchParams(location.search),w=p.get('who');if(p.has('go')||location.hash)enter();if(Object.hasOwn(ROLES,w||'')){store.set('who',w);enter();const c=+p.get('c');if(c>=1&&c<=12)store.set('cls',c);const st=p.get('st');if(Object.hasOwn(HOME.streams,st||''))store.set('st',st);const g=p.get('g');if(w==='school')store.set('sg',BOTH.includes(g)?g:'');else if(Object.hasOwn(GOALS,g||''))store.set('goal',g);history.replaceState({v:'home'},'',location.pathname)}}catch(e){}
fit();HOME.boot();
})();
