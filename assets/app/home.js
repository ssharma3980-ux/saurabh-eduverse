/* Saurabh Eduverse: menu, home page and class pages.
   The home page is built here, in one place, from named parts (see HOME near the end). Other files no longer patch it.
   Class pages:  ?go=cls&c=10            all subjects, games and resources of a class
                 ?go=cls&c=10&s=Science  its chapters, each with its own practice
   Chapter names and question counts come from data/class-index.js, so these pages open before the question banks load.
   Styles: assets/design.css. */
(function(){
if(typeof V==='undefined'||window.HOME)return;
const L=(en,hi)=>uxHi()?hi:en, num=n=>Number(n||0).toLocaleString('en-IN'), IDX=window.CLASS_INDEX||{total:0,classes:{}};
const S={c:0,s:''}; /* open class page: class number and subject */
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={flask:svg('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9"/>'),globe:svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),leaf:svg('<path d="M5 19C4 10 10 4 20 4c0 10-6 16-14 14M5 19c2-5 5-8 9-10"/>'),atom:svg('<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'),tool:svg('<path d="M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9M14 6l3-3"/>'),chart:svg('<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>'),bag:svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>'),book:svg('<path d="M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14"/>'),paper:svg('<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>'),play:svg('<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.500 12.500h3M16 12h.01M18.500 14h.01"/>'),cube:svg('<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM12 12l8-4.500M12 12v9M12 12L4 7.500"/>'),people:svg('<circle cx="9" cy="8" r="3.200"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .800 3 3 3 6"/>'),search:svg('<path d="M9 4H6v17h12V4h-3M9 2.500h6v4H9zM9 13l2 2 4-4"/>')};
const GLYPH=[[/^math/i,'π'],[/^english/i,'Aa'],[/^hindi/i,'अ'],[/^sanskrit/i,'सं'],[/^accountancy/i,'₹'],[/^information|computer/i,'&lt;/&gt;'],[/^evs/i,IC.leaf],[/^biology/i,IC.leaf],[/^physics/i,IC.atom],[/science$/i,IC.flask],[/^chem/i,IC.flask],[/^social|geog|hist|polit/i,IC.globe],[/^kaushal/i,IC.tool],[/^econ/i,IC.chart],[/^business/i,IC.bag]];
const icon=s=>/^social/i.test(s)?IC.globe:(GLYPH.find(g=>g[0].test(s))||[0,IC.book])[1];
const HSUB={Mathematics:'गणित',Science:'विज्ञान','Social Science':'सामाजिक विज्ञान',English:'अंग्रेज़ी',Hindi:'हिंदी',Sanskrit:'संस्कृत',Physics:'भौतिकी',Chemistry:'रसायन',Biology:'जीव विज्ञान',Accountancy:'लेखाशास्त्र','Business Studies':'व्यवसाय अध्ययन',Economics:'अर्थशास्त्र','Information Technology':'सूचना प्रौद्योगिकी','EVS (The World Around Us)':'पर्यावरण अध्ययन','Kaushal Bodh (Skill Education)':'कौशल बोध','Kaushal Vikas (Skill Education)':'कौशल विकास'};
const sub=s=>uxHi()&&HSUB[s]||s;
const tile=(act,ic,name,note)=>{const inner=`${/^</.test(ic)||ic.length<12&&!/\.webp$/.test(ic)?`<span class="ds-ic" aria-hidden="true">${ic}</span>`:`<img src="${ic}" alt="" width="60" height="60" loading="lazy" onerror="this.style.visibility='hidden'">`}<span><b>${name}</b><small>${note}</small></span>`;
 return /^href:/.test(act)?`<a class="ds-t" href="${act.slice(5)}">${inner}</a>`:`<button class="ds-t" type="button" onclick="${act}">${inner}</button>`};

/* ---------- the class index, with doubles joined ----------
   The banks hold a few chapters under two spellings ("Nationalism in India" and "History: Nationalism in India").
   They are shown once here and practised together; the questions themselves are not changed. */
const PRE=/^(History|Geography|Political Science|Economics): /;
const key=c=>c.replace(PRE,'').replace(/ \(topic\)$/,'').toLowerCase().replace(/civilisation/g,'civilization').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
function chapters(c,s){const raw=(IDX.classes[c]||{})[s]||{},by=new Map();
 for(const [name,n] of Object.entries(raw)){const k=key(name),e=by.get(k)||{names:[],n:0,top:0,name:'',grp:'',topic:true};
  e.names.push(name);e.n+=n;const p=PRE.exec(name);if(p)e.grp=p[1];if(!/ \(topic\)$/.test(name))e.topic=false;
  if(n>e.top){e.top=n;e.name=name.replace(PRE,'').replace(/ \(topic\)$/,'')}by.set(k,e)}
 const all=[...by.values()];
 if(c==10&&s==='Science'){const bio=/^(Life Pro|Control|Heredity|Our Env|How do Org)/,chem=/^(Chemical|Acids|Metals|Carbon)/;all.forEach(e=>e.grp=bio.test(e.name)?'Biology':chem.test(e.name)?'Chemistry':'Physics')}
 return all}
/* right answers per chapter on this device: chapter -> [correct, answered] */
function marks(){const m={};db.attempts().forEach(a=>(a.r||[]).forEach(r=>{if(r.skip)return;const e=m[r.subj+'|'+r.chap]=m[r.subj+'|'+r.chap]||[0,0];e[1]++;if(r.ok)e[0]++}));return m}
const got=(m,s,e)=>e.names.reduce((a,n)=>{const x=m[s+'|'+n];return x?[a[0]+x[0],a[1]+x[1]]:a},[0,0]);
const subjects=c=>Object.keys(IDX.classes[c]||{});
const mine=()=>{const n=+store.get('cls',0);return n>=1&&n<=12?n:0};
window.openClass=(c,s)=>{S.c=+c;S.s=s||'';store.set('cls',S.c);go('cls')};
window.openSubject=el=>openClass(S.c,el.dataset.s);
window.practiseChapter=async el=>{const {s,k}=el.dataset,list=chapters(S.c,s).filter(e=>!k||key(e.name)===k),names=new Set(list.flatMap(e=>e.names));
 el.setAttribute('aria-busy','true');const was=el.textContent;el.textContent=L('Loading','खुल रहा है');
 try{await loadBanks();const cls='Class '+S.c,qs=db.qs().filter(q=>q.cls===cls&&q.subj===s&&names.has(q.chap));
  pf={...pf,mode:'school',cls,subj:s,chap:k?list[0].names[0]:'',sec:'',diff:''};
  startQuiz(shuffle(qs).slice(0,k?10:20),[cls,s,k?list[0].name:''].filter(Boolean).join(' · '))}
 finally{if(el.isConnected){el.removeAttribute('aria-busy');el.textContent=was}}};
window.startMockSafe=async(el,id)=>{el.setAttribute('aria-busy','true');try{await loadBanks();startMock(id)}finally{el.removeAttribute('aria-busy')}};

/* ---------- class pages ---------- */
const picker=(cls,cur)=>Array.from({length:12},(_,i)=>`<button type="button" onclick="openClass(${i+1})" aria-label="${L('Class','कक्षा')} ${i+1}"${cur===i+1?' aria-current="true"':''}>${i+1}</button>`).join('');
function resources(c){const r=[],a=(act,ic,n,d)=>r.push(tile(act,ic,n,d));
 if(c<=8){a('href:practice/basic-maths/','π',L('Basic Mathematics','बेसिक गणित'),L('1,500 questions with figures','चित्रों के साथ 1,500 प्रश्न'));a('href:practice/basic-science/',IC.flask,L('Basic Science','बेसिक विज्ञान'),L('1,500 questions on fundamentals','मूल विज्ञान के 1,500 प्रश्न'))}
 if(c>=6&&c<=9)a('href:ncert/#c'+c,IC.book,L('NCERT solutions','एनसीईआरटी समाधान'),L('Answers to the questions in your books','आपकी किताबों के प्रश्नों के उत्तर'));
 if(c>=6&&c<=9)a("go('kaushal')",IC.tool,c===9?L('Kaushal Vikas','कौशल विकास'):L('Kaushal Bodh','कौशल बोध'),L('Skill projects and practice','कौशल प्रोजेक्ट और अभ्यास'));
 if(c===8)a('href:practice/3d-shapes/',IC.cube,L('Visualising 3D shapes','3D आकृतियाँ देखना'),L('A 3D lesson with every question solved','हर प्रश्न हल के साथ 3D पाठ'));
 if(c===10){a('href:board-decoder/',IC.search,L('Board Decoder','बोर्ड डिकोडर'),L('Ten years of board papers, sorted by marks','दस साल के बोर्ड पेपर, अंकों के अनुसार'));a('href:preboard/',IC.paper,L('Pre-board papers','प्री-बोर्ड पेपर'),L('Science, Maths and Social Science','विज्ञान, गणित और सामाजिक विज्ञान'));a('href:worksheets/',IC.paper,L('Worksheets','वर्कशीट'),L('Chapter papers to print or solve','हर अध्याय के पेपर'));a('href:practice/class10-maths-book/','π',L('Maths practice book','गणित अभ्यास पुस्तक'),L('275 questions, chapter by chapter','अध्याय के अनुसार 275 प्रश्न'))}
 if(c>=11){a('href:exam-library/',IC.paper,L('JEE, NEET and CUET papers','JEE, NEET और CUET पेपर'),L('Full tests and past questions','पूरे टेस्ट और पिछले प्रश्न'));a("go('physics')",IC.atom,L('Physics World','फ़िज़िक्स वर्ल्ड'),L('Notes, practice and tests by chapter','अध्याय के नोट्स, अभ्यास और टेस्ट'));a("go('biology')",IC.leaf,L('Biology World','बायोलॉजी वर्ल्ड'),L('Notes, practice and tests by chapter','अध्याय के नोट्स, अभ्यास और टेस्ट'))}
 if(c>=6){a('href:world/',IC.cube,L('Eduverse World 3D','एडुवर्स वर्ल्ड 3D'),L('Simulations and practicals','सिमुलेशन और प्रैक्टिकल'));a('href:lab/',IC.flask,L('Science laboratory','विज्ञान प्रयोगशाला'),L('Do the experiment on screen','स्क्रीन पर प्रयोग करें'))}
 a("go('english')",'Aa',L('English Academy','इंग्लिश अकादमी'),L('Grammar, words and speaking','व्याकरण, शब्द और बोलना'));
 a("go('test')",IC.paper,L('Make a test','टेस्ट बनाएँ'),L('Choose the chapter, time and length','अध्याय, समय और प्रश्न चुनें'));
 return r.join('')}
function classPage(){const c=S.c,m=marks(),subs=subjects(c),tot=subs.reduce((n,s)=>n+Object.values(IDX.classes[c][s]).reduce((a,b)=>a+b,0),0);
 const games=(window.GZ_GAMES_ALL?GZ_GAMES_ALL():[]).map((g,i)=>[g,i]).filter(([g])=>g.cls===c),mocks=MOCKS.filter(x=>x.cls==='Class '+c);
 return `<div class="ds"><section class="ds-top"><nav class="ds-cls" aria-label="${L('Change class','कक्षा बदलें')}">${picker('',c)}</nav>
 <div><h1>${L('Class','कक्षा')} ${c}</h1><p class="lead">${L(`${num(tot)} questions in ${subs.length} subjects. Choose a subject to see its chapters.`,`${subs.length} विषयों में ${num(tot)} प्रश्न। अध्याय देखने के लिए विषय चुनें।`)}</p></div>
 <div class="ds-grid ds-subj">${subs.map(s=>{const ch=chapters(c,s).filter(e=>!e.topic),done=ch.filter(e=>got(m,s,e)[1]).length,n=Object.values(IDX.classes[c][s]).reduce((a,b)=>a+b,0);
  return `<button class="ds-t" type="button" data-s="${esc(s)}" onclick="openSubject(this)"><span class="ds-ic" aria-hidden="true">${icon(s)}</span><span><b>${esc(sub(s))}</b><small>${L(`${ch.length} chapters, ${num(n)} questions`,`${ch.length} अध्याय, ${num(n)} प्रश्न`)}</small>${done?`<span class="ds-bar"><i style="width:${Math.round(100*done/ch.length)}%"></i></span><small>${L(`${done} of ${ch.length} chapters started`,`${ch.length} में से ${done} अध्याय शुरू`)}</small>`:''}</span></button>`}).join('')}</div></section>
 ${mocks.length?`<section><div class="ds-head"><h2>${L('Board mock tests','बोर्ड मॉक टेस्ट')}</h2></div><div class="ds-grid">${mocks.map(x=>tile(`startMockSafe(this,'${x.id}')`,icon(x.subj),esc(sub(x.subj)),L(`${Object.values(x.plan).reduce((a,b)=>a+b,0)} questions, ${x.mins} minutes`,`${Object.values(x.plan).reduce((a,b)=>a+b,0)} प्रश्न, ${x.mins} मिनट`))).join('')}</div></section>`:''}
 <section><div class="ds-head"><h2>${L(`More for Class ${c}`,`कक्षा ${c} के लिए और`)}</h2></div><div class="ds-grid">${resources(c)}</div></section>
 ${games.length?`<section><div class="ds-head"><h2>${L(`Games for Class ${c}`,`कक्षा ${c} के गेम`)}</h2><button class="ds-link" type="button" onclick="go('games')">${L('All games','सभी गेम')}</button></div><div class="ds-games">${games.map(([g,i])=>`<button class="ds-g" type="button" onclick="gzPlay(${i})"><span aria-hidden="true">${g.emoji||''}<img src="games/${esc(g.path)}/thumbnail.webp" alt="" loading="lazy" onerror="this.remove()"></span><b>${esc(g.title)}</b><small>${g.ch?L('Chapter','अध्याय')+' '+g.ch+': ':''}${esc(gzTopic(g))}</small></button>`).join('')}</div></section>`:''}</div>`}
function subjectPage(){const c=S.c,s=S.s,m=marks(),all=chapters(c,s),main=all.filter(e=>!e.topic),old=all.filter(e=>e.topic),grps=[...new Set(main.map(e=>e.grp))].sort((a,b)=>!a-!b);
 const row=e=>{const [ok,n]=got(m,s,e);return `<div><span><b>${esc(e.name)}</b><small>${L(e.n===1?'1 question':num(e.n)+' questions',num(e.n)+' प्रश्न')}</small></span><em>${n?L(`${ok} of ${n} right`,`${n} में से ${ok} सही`):''}</em><button class="ds-btn sm alt" type="button" data-s="${esc(s)}" data-k="${esc(key(e.name))}" onclick="practiseChapter(this)" aria-label="${L('Practise','अभ्यास')}: ${esc(e.name)}">${L('Practise','अभ्यास')}</button></div>`};
 const box=l=>`<div class="ds-chs">${l.map(row).join('')}</div>`;
 return `<div class="ds"><section class="ds-top"><div class="ds-crumb"><button class="ds-link" type="button" onclick="openClass(${c})">${L('Class','कक्षा')} ${c}</button></div>
 <div class="ds-head" style="margin:0"><div><h1>${esc(sub(s))}</h1><p class="lead">${L(`${main.length} chapters. Each practice has 10 questions with the answer explained after every one.`,`${main.length} अध्याय। हर अभ्यास में 10 प्रश्न, और हर उत्तर के बाद व्याख्या।`)}</p></div>
 <div class="ds-acts" style="margin:0"><button class="ds-btn" type="button" data-s="${esc(s)}" data-k="" onclick="practiseChapter(this)">${L('Mix all chapters','सभी अध्याय मिलाकर')}</button><button class="ds-btn alt" type="button" onclick="testSubject()">${L('Make a test','टेस्ट बनाएँ')}</button></div></div></section>
 <section class="ds-two">${grps.map(g=>`<div class="ds-sec">${g?`<h2>${esc(uxHi()&&{History:'इतिहास',Geography:'भूगोल','Political Science':'राजनीति विज्ञान',Economics:'अर्थशास्त्र'}[g]||sub(g))}</h2>`:grps.length>1?`<h2>${L('Other chapters','अन्य अध्याय')}</h2>`:''}${box(main.filter(e=>e.grp===g))}</div>`).join('')}
 ${old.length?`<div class="ds-sec"><h2>${L('Topics from the earlier book','पुरानी किताब के विषय')}</h2>${box(old)}</div>`:''}</section></div>`}
window.testSubject=()=>{const s=S.s,c=S.c;go('test');if(window.tbSet){tbSet('tab','school');tbSet('cls','Class '+c);tbSet('subj',s)}};
window.GZ_GAMES_ALL=()=>typeof GZ_GAMES!=='undefined'?GZ_GAMES:[];
V.cls=()=>{if(!S.c)S.c=mine()||10;if(S.s&&!(IDX.classes[S.c]||{})[S.s])S.s='';return S.s?subjectPage():classPage()};

/* ---------- home page parts ---------- */
const HOME=window.HOME={
 hero(){const c=mine();return `<section class="ds-hero" aria-labelledby="heroT"><div>
  <h1 id="heroT">${L('<span>Practice smarter.</span><span>Learn better.</span><span>Achieve more.</span>','<span>समझदारी से अभ्यास।</span><span>बेहतर सीखना।</span><span>बड़ी सफलता।</span>')}</h1>
  <p class="lead">${L('Free CBSE and NCERT practice, tests, games and 3D science for Classes 1 to 12.','कक्षा 1 से 12 के लिए मुफ़्त सीबीएसई और एनसीईआरटी अभ्यास, टेस्ट, गेम और 3D विज्ञान।')}</p>
  <div class="ds-pick"><p id="pickT">${L('Which class are you in?','आप किस कक्षा में हैं?')}</p><div class="ds-nums" role="group" aria-labelledby="pickT">${picker('',c)}</div></div>
  <div class="ds-acts"><button class="ds-btn" type="button" onclick="${c?`openClass(${c})`:"go('practice')"}">${c?L('Open Class '+c,'कक्षा '+c+' खोलें'):L('Start practice','अभ्यास शुरू करें')}</button><button class="ds-btn alt" type="button" onclick="go('exams')">${L('Take a mock test','मॉक टेस्ट दें')}</button></div>
  <p class="ds-by"><img src="${typeof LOGO_ICON!=='undefined'?LOGO_ICON:'app/icons/logo-icon.jpg'}" alt="" width="40" height="40"><span>${L(`<b>Made by Saurabh Sir</b>, PGT Physics and CBSE teacher. <span id="hCount">${num(IDX.total)}</span> questions so far.`,`<b>सौरभ सर द्वारा</b>, पीजीटी फ़िज़िक्स, सीबीएसई शिक्षक। अब तक <span id="hCount">${num(IDX.total)}</span> प्रश्न।`)}</span></p></div>
  <picture><source media="(max-width:899px)" srcset="home/hero-lab-m.webp"><img src="home/hero-lab.webp" alt="${L('A globe, an open book, a microscope and a flask on a study desk','पढ़ाई की मेज़ पर ग्लोब, खुली किताब, माइक्रोस्कोप और फ़्लास्क')}" width="918" height="534" fetchpriority="high"></picture></section>`},
 today(){return window.LEARN?LEARN.today():''},
 day(){try{return db.attempts().length||gS().tot.q?gDayPanel().replace(' 🔥</h2>','</h2>').replace(/🏆 (Badges [^<]*?) →/,'$1'):''}catch(e){return ''}},
 places(){const p=[['aura',L('AI teacher that talks with you','आपसे बात करने वाला एआई शिक्षक')],['practice',L('Any chapter, answers explained','कोई भी अध्याय, उत्तर की व्याख्या')],['ncert',L('Classes 6 to 9, every question','कक्षा 6 से 9, हर प्रश्न')],['exams',L('Boards, JEE, NEET, SSC and more','बोर्ड, JEE, NEET, SSC और भी')],['live',L('Play a quiz with your class','पूरी कक्षा के साथ क्विज़')],['games',L(GZ_GAMES_ALL().length+' learning games',GZ_GAMES_ALL().length+' लर्निंग गेम')],['english',L('Grammar, words and speaking','व्याकरण, शब्द और बोलना')],['langhub',L('Learn a new language in yours','अपनी भाषा में नई भाषा')],['news',L('What happened, in simple words','देश-दुनिया, आसान शब्दों में')],['kaushal',L('Skill education, Classes 6 to 9','कौशल शिक्षा, कक्षा 6 से 9')],['faith',L('Texts and stories of every faith','हर धर्म के ग्रंथ और कथाएँ')],['progress',L('See what to revise next','आगे क्या दोहराना है')]];
  return `<section aria-labelledby="plT"><div class="ds-head"><h2 id="plT">${L('What would you like to do?','आप क्या करना चाहेंगे?')}</h2><button class="ds-link" type="button" onclick="go('more')">${L('See everything','सब कुछ देखें')}</button></div><div class="ds-grid ds-tiles">${p.map(([id,note])=>{const u=UXT.find(x=>x[0]===id);return u?tile(`go('${id}')`,'home/'+u[3]+'.webp',uxHi()?u[2]:u[1],note):''}).join('')}</div></section>`},
 band(){const up=L('5 model papers, CSAT, Mains and 1,000 practice questions.','5 मॉडल पेपर, CSAT, मेन्स और 1,000 अभ्यास प्रश्न।');return `<section class="ds-band">
  <a class="ds-world" href="world/"><picture><source media="(max-width:720px)" srcset="world/card-m.webp"><img src="world/card.webp" alt="" width="1100" height="526" loading="lazy" decoding="async" onerror="this.remove()"></picture><span><h2>Saurabh Eduverse World</h2><p>${L('Walk through a science museum in 3D: 75 simulations and 156 practicals with your own notebook. For Classes 6 to 12.','3D विज्ञान संग्रहालय में घूमें: 75 सिमुलेशन, 156 प्रैक्टिकल और आपकी अपनी नोटबुक। कक्षा 6 से 12 के लिए।')}</p><span class="ds-btn gold">${L('Step inside','अंदर चलें')}</span></span></a>
  <div class="ds-side"><div class="ds-card ds-bd"><h2>${L('Board Decoder, Class 10','बोर्ड डिकोडर, कक्षा 10')}</h2><p>${L('Ten years of CBSE papers sorted by marks, with 5 model papers. A guide for your preparation, not a prediction.','सीबीएसई के दस साल के पेपर अंकों के अनुसार, 5 मॉडल पेपर के साथ। यह तैयारी का संकेत है, भविष्यवाणी नहीं।')}</p><div class="ds-chips">${[['science','Science'],['maths','Mathematics'],['social-science','Social Science'],['english','English'],['hindi','Hindi']].map(([u,s])=>`<a href="board-decoder/${u}/">${sub(s)}</a>`).join('')}</div></div>
  <div class="ds-card"><h2>${L('UPSC Exam Arena','यूपीएससी एग्ज़ाम एरिना')}</h2><p>${up}</p><div class="ds-acts"><a class="ds-btn sm" href="upsc/">${L('Model papers','मॉडल पेपर')}</a><a class="ds-btn sm alt" href="upsc/practice.html">${L('Practise','अभ्यास')}</a></div></div>
  <div class="ds-card"><h2>${L('E-Class for your school','आपके स्कूल के लिए ई-क्लास')}</h2><p>${L('Join with a 4-digit class key, take the teacher’s quizzes and track progress.','4 अंकों की कुंजी से जुड़ें, शिक्षक की क्विज़ दें और प्रगति देखें।')}</p><div class="ds-acts"><a class="ds-btn sm" href="eclass/">${L('Open E-Class','ई-क्लास खोलें')}</a></div></div></div></section>`},
 exams(){return `<section aria-labelledby="exT"><div class="ds-head"><div><h2 id="exT">${L('Preparing for an exam?','परीक्षा की तैयारी कर रहे हैं?')}</h2><p class="lead">${L('School boards, entrance tests and government jobs, with syllabus and practice.','स्कूल बोर्ड, प्रवेश परीक्षा और सरकारी नौकरी, सिलेबस और अभ्यास के साथ।')}</p></div><button class="ds-link" type="button" onclick="go('exams')">${L('All exams','सभी परीक्षाएँ')}</button></div>
  <div class="ds-chips">${Object.entries(XCAT).map(([k])=>`<button type="button" data-k="${esc(k)}" onclick="openExamCat(this)">${esc(k)}</button>`).join('')}</div></section>`},
 papers(){return `<section aria-labelledby="ppT"><h2 id="ppT">${L('Official CBSE papers','सीबीएसई के आधिकारिक पेपर')}</h2><p class="lead">${L('Sample papers, marking schemes and past papers on CBSE’s own websites.','सीबीएसई की अपनी वेबसाइट पर सैंपल पेपर, अंक योजना और पिछले पेपर।')}</p><div class="ds-chips" style="margin-top:18px">${OFFICIAL_PAPERS.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n.replace(' · ',', '))}</a>`).join('')}</div></section>`},
 founder(){return homeFounder()}
};
window.openExamCat=el=>{pf={...pf,mode:'exam',cat:el.dataset.k,state:'',exam:'',subj:'',chap:''};go('practice')};
const ORDER=['hero','today','day','places','band','exams','papers','founder'];
V.home=()=>{return `<div class="ds">${pwaCard()}${ORDER.map(k=>{try{return HOME[k]()}catch(e){console.error('home part',k,e);return ''}}).join('')}</div>`};
{const o=homeRefresh;homeRefresh=function(){o.apply(this,arguments);const n=document.getElementById('hCount');if(n)n.textContent=num(db.qs().length)}}

/* ---------- practice page: choose a class, or build a set ---------- */
const books=()=>[['practice/basic-maths/','π',L('Basic Mathematics','बेसिक गणित'),L('Classes 1 to 8, with figures','कक्षा 1 से 8, चित्रों के साथ')],['practice/basic-science/',IC.flask,L('Basic Science','बेसिक विज्ञान'),L('Classes 1 to 8, fundamentals','कक्षा 1 से 8, मूल बातें')],['practice/3d-shapes/',IC.cube,L('Visualising 3D shapes','3D आकृतियाँ देखना'),L('Class 8 Maths, every question solved','कक्षा 8 गणित, हर प्रश्न हल')],['practice/class10-maths-book/','π',L('Maths practice book','गणित अभ्यास पुस्तक'),L('Class 10, 275 questions with working','कक्षा 10, हल सहित 275 प्रश्न')]];
const PRHI={'Board':'बोर्ड','Class':'कक्षा','Class / Exam':'कक्षा / परीक्षा','Subject':'विषय','Chapter':'अध्याय','Question type':'प्रश्न का प्रकार','All types':'सभी प्रकार','Board / exam pattern':'बोर्ड / परीक्षा पैटर्न','Assertion–Reason':'अभिकथन और कारण','Case / source-based':'केस / स्रोत आधारित','Select class (1–12)':'कक्षा चुनें (1 से 12)','Select a class first':'पहले कक्षा चुनें','All subjects':'सभी विषय','All chapters':'सभी अध्याय','Exam category':'परीक्षा का वर्ग','Exam':'परीक्षा','State':'राज्य'};
const prHi=h=>uxHi()?h.replace(/>([A-Z][^<>]{2,24})</g,(m,x)=>PRHI[x.trim()]?`>${PRHI[x.trim()]}<`:m):h;
const _prac=V.practice;V.practice=function(){const h=prHi(_prac.apply(this,arguments)).replace(/<section class="pv-hero">[\s\S]*?<\/section>/,'').replace(/>\p{Extended_Pictographic}\uFE0F?\s+/gu,'>').replace(/ ·<\/b>/g,'</b>'),ex=pf.mode==='exam';
 return `<div class="ds ds-prac"><section><h1>${t('practice')}</h1><p class="lead">${L('Answer one question at a time and read the explanation straight after.','एक-एक प्रश्न हल करें और तुरंत व्याख्या पढ़ें।')}</p>${ex||!window.LEARN?'':LEARN.today()}${ex?'':`<div class="ds-pick"><p id="pickP">${L('Go to your class to practise by chapter','अध्याय के अनुसार अभ्यास के लिए अपनी कक्षा चुनें')}</p><div class="ds-cls" role="group" aria-labelledby="pickP">${picker('',mine())}</div></div>`}</section>
 <section><h2>${L('Make your own set','अपना सेट बनाएँ')}</h2><div class="ds-old">${h}</div></section>
 ${ex?'':`<section><h2>${L('Practice books','अभ्यास पुस्तकें')}</h2><div class="ds-grid" style="margin-top:18px">${books().map(b=>tile('href:'+b[0],b[1],b[2],b[3])).join('')}</div></section>`}</div>`};

/* ---------- More: every section of the site, in groups ---------- */
const MORE=()=>{const u=(id,d)=>{const x=UXT.find(y=>y[0]===id);return x?tile(`go('${id}')`,'home/'+x[3]+'.webp',uxHi()?x[2]:x[1],d):''},a=(h,ic,en,hi,d)=>tile(/^go\(/.test(h)?h:'href:'+h,ic,L(en,hi),d);
 return [[L('Learn','सीखें'),u('aura',L('AI teacher that talks with you','आपसे बात करने वाला एआई शिक्षक'))+u('ncert',L('Classes 6 to 9, every question','कक्षा 6 से 9, हर प्रश्न'))+a("go('library')",IC.book,'Library','पुस्तकालय',L('Books and notes to read','पढ़ने के लिए किताबें और नोट्स'))+u('english',L('Grammar, words and speaking','व्याकरण, शब्द और बोलना'))+u('langhub',L('Learn a new language in yours','अपनी भाषा में नई भाषा'))+a("go('physics')",IC.atom,'Physics World','फ़िज़िक्स वर्ल्ड',L('From Class 6 to JEE and NEET','कक्षा 6 से JEE और NEET तक'))+a("go('biology')",IC.leaf,'Biology World','बायोलॉजी वर्ल्ड',L('Every NEET chapter','हर NEET अध्याय'))+u('kaushal',L('Skill education, Classes 6 to 9','कौशल शिक्षा, कक्षा 6 से 9'))+u('nios',L('Open school subjects','मुक्त विद्यालय के विषय'))+u('faith',L('Texts and stories of every faith','हर धर्म के ग्रंथ और कथाएँ'))+a('articles/',IC.paper,'Articles','लेख',L('Study advice and explainers','पढ़ाई की सलाह और लेख'))+u('news',L('What happened, in simple words','देश-दुनिया, आसान शब्दों में'))],
 [L('Practise and test','अभ्यास और टेस्ट'),u('practice',L('Any chapter, answers explained','कोई भी अध्याय, उत्तर की व्याख्या'))+a("go('test')",IC.paper,'Make a test','टेस्ट बनाएँ',L('Choose chapter, time and length','अध्याय, समय और प्रश्न चुनें'))+u('exams',L('Boards, JEE, NEET, SSC and more','बोर्ड, JEE, NEET, SSC और भी'))+a('exam-library/',IC.book,'Exam Library','परीक्षा पुस्तकालय',L('JEE, NEET and CUET papers','JEE, NEET और CUET पेपर'))+a('board-decoder/',IC.search,'Board Decoder','बोर्ड डिकोडर',L('Class 10 papers, sorted by marks','कक्षा 10 के पेपर, अंकों के अनुसार'))+a('upsc/',IC.paper,'UPSC Exam Arena','यूपीएससी एग्ज़ाम एरिना',L('Model papers, CSAT and Mains','मॉडल पेपर, CSAT और मेन्स'))+a('tests/',IC.paper,'Free school tests','निःशुल्क स्कूल टेस्ट',L('Ready tests to take now','तुरंत देने के लिए तैयार टेस्ट'))+u('progress',L('See what to revise next','आगे क्या दोहराना है'))],
 [L('Quizzes and self-discovery','क्विज़ और आत्म-परिचय'),u('live',L('Play a quiz with your class','पूरी कक्षा के साथ क्विज़'))+u('compete',L('Join a live competition','लाइव प्रतियोगिता में भाग लें'))+a('sports-quiz/',IC.play,'Sports Quiz 500','स्पोर्ट्स क्विज़ 500',L('500 questions on sport','खेल के 500 प्रश्न'))+a("go('eduverse')",IC.chart,'Eduverse Test','एडुवर्स टेस्ट',L('Mental ability, any age','मानसिक क्षमता, हर उम्र'))+a('personality/aptitude/',IC.chart,'Aptitude test','एप्टीट्यूड टेस्ट',L('Find what you are good at','जानें आप किसमें अच्छे हैं'))+a('personality/',IC.people,'Personality test','पर्सनैलिटी टेस्ट',L('Learn about yourself','अपने बारे में जानें'))],
 [L('Explore and play','खोजें और खेलें'),a('world/',IC.cube,'Eduverse World 3D','एडुवर्स वर्ल्ड 3D',L('A science museum you walk through','घूमने वाला विज्ञान संग्रहालय'))+u('games',L(GZ_GAMES_ALL().length+' learning games',GZ_GAMES_ALL().length+' लर्निंग गेम'))+a('lab/',IC.flask,'Science laboratory','विज्ञान प्रयोगशाला',L('Do the experiment on screen','स्क्रीन पर प्रयोग करें'))+a('space-mission/',IC.globe,'Space Mission','अंतरिक्ष मिशन',L('Travel through the solar system','सौर मंडल की यात्रा'))+a('aerotech/',IC.tool,'AeroTech World','एयरोटेक वर्ल्ड',L('How aircraft are built and fly','विमान कैसे बनते और उड़ते हैं'))+a('apps/xray-mirror/',IC.people,'X-Ray Mirror','एक्स-रे मिरर',L('See the skeleton move with you','अपने साथ चलता कंकाल देखें'))+a('ai-learning-lab/',IC.atom,'AI Learning Lab','एआई लर्निंग लैब',L('Learn how AI works by trying it','करके सीखें कि एआई कैसे काम करता है'))],
 [L('For teachers and schools','शिक्षकों और स्कूलों के लिए'),a('eclass/',IC.people,'E-Class','ई-क्लास',L('Your class, quizzes and progress','आपकी कक्षा, क्विज़ और प्रगति'))+a('worksheets/',IC.paper,'Worksheets','वर्कशीट',L('Class 10, JEE and NEET','कक्षा 10, JEE और NEET'))+a('preboard/',IC.paper,'Pre-board papers','प्री-बोर्ड पेपर',L('Class 10, three subjects','कक्षा 10, तीन विषय'))]]};
V.more=()=>`<div class="ds"><section><h1>${L('Everything on Saurabh Eduverse','सौरभ एडुवर्स पर सब कुछ')}</h1></section>${MORE().map(([n,h])=>`<section><h2>${n}</h2><div class="ds-grid ds-tiles" style="margin-top:18px">${h}</div></section>`).join('')}</div>`;

/* ---------- menu: the same few places on every screen, everything else under More ---------- */
const BAR=['home','practice','test','live','more'];
Object.assign(T.en,{live:'Live quiz'});if(T.hi)T.hi.live='लाइव क्विज़';
UXN.aura=UXN.aura||'';
NAV.splice(0,NAV.length,...['home','practice','test','exams','live','games','aura','english','more'].map(k=>[k,UXN[k]||'']));
function menu(){document.body.dataset.view=view;const u=db.user();let cur={cls:'home',quiz:'practice',result:'practice'}[view]||view;if(view==='quiz'&&quiz&&!quiz.pp&&/^(Test|टेस्ट) ·/.test(quiz.label))cur='test';
 bnav.innerHTML=BAR.map(k=>`<button type="button" class="${cur===k?'on':''}"${cur===k?' aria-current="page"':''} onclick="go('${k}')"><span>${UXN[k]}</span>${k==='live'?L('Quiz','क्विज़'):t(k)}</button>`).join('');
 bnav.style.gridTemplateColumns='repeat('+BAR.length+',minmax(0,1fr))';
 nav.querySelectorAll('button').forEach(b=>{const on=b.getAttribute('onclick')===`go('${cur}')`;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');if(/'admin'/.test(b.getAttribute('onclick')))b.remove()});
 if(u)userBtn.innerHTML=`<details class="ds-acc"><summary class="iconbtn">${esc(u.name.split(' ')[0])}</summary><div><button type="button" onclick="go('progress')">${t('progress')}</button>${u.admin?`<button type="button" onclick="go('admin')">${t('admin')}</button>`:''}<button type="button" onclick="logout()">${t('logout')}</button></div></details>`;
 themeBtn.setAttribute('aria-pressed',document.documentElement.dataset.theme==='dark')}
const TITLE={home:'',quiz:()=>quiz?(quiz.done?L('Result: ','परिणाम: '):'')+quiz.label:t('practice'),cls:()=>L('Class ','कक्षा ')+S.c+(S.s?' '+sub(S.s):'')};
const _r=render;render=function(){const x=_r.apply(this,arguments);menu();
 const n=view==='home'?'':TITLE[view]?TITLE[view]():T.en[view]?t(view):'';document.title=(n?n+' | ':'')+db.brand().name;
 const f=document.querySelector('.ds .fbody');if(f&&!f.nextElementSibling?.matches('.ds-link'))f.insertAdjacentHTML('afterend',`<button class="ds-link" type="button" aria-expanded="false" onclick="const o=this.previousElementSibling.classList.toggle('open');this.setAttribute('aria-expanded',o);this.textContent=o?'${L('Show less','कम दिखाएँ')}':'${L('Read the full message','पूरा संदेश पढ़ें')}'">${L('Read the full message','पूरा संदेश पढ़ें')}</button>`);
 return x};

/* ---------- the Back button moves between pages of the app instead of leaving it ---------- */
const LINK=v=>v==='home'?location.pathname:location.pathname+'?go='+v+(v==='cls'?'&c='+S.c+(S.s?'&s='+encodeURIComponent(S.s):''):'');
const NOLINK=new Set(['quiz','result','exmock','pwq','pwres','physicsCh','admin']);
let back=false;const state=()=>view==='cls'?{v:view,c:S.c,s:S.s}:{v:view},same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);let last=state();
const _go=go;go=function(v){if(v==='cls'&&!S.c)S.c=mine()||10;_go.apply(this,arguments);
 const now=state(),was=last;last=now;if(back||view!==v||/^(world|aura|ncert)$/.test(v))return;
 try{const u=NOLINK.has(v)?location.href:LINK(v);same(now,was)?history.replaceState(now,'',u):history.pushState(now,'',u)}catch(e){}};
addEventListener('popstate',e=>{if(document.getElementById('gzplay'))return;const s=e.state;if(s&&s.gz)return;
 back=true;try{const v=s&&s.v&&V[s.v]?s.v:'home';if(s){S.c=s.c||0;S.s=s.s||''}go(/^(quiz|result)$/.test(v)&&!quiz?'practice':v)}finally{back=false}});
/* links such as ?go=more or ?go=cls&c=10: open the page once everything is loaded */
try{const p=new URLSearchParams(location.search),v=p.get('go');
 if(v==='cls'){const c=+p.get('c');S.c=c>=1&&c<=12?c:mine()||10;S.s=p.get('s')||''}
 history.replaceState(v&&V[v]&&!NOLINK.has(v)?(v==='cls'?{v,c:S.c,s:S.s}:{v}):state(),'');
 if(v&&V[v]&&view!==v){last=history.state;setTimeout(()=>{back=true;try{go(v)}finally{back=false}},0)}}catch(e){}
})();
