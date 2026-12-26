/* Saurabh Eduverse: menu, home page and class pages.
   The home page itself, and what each kind of visitor sees, is in assets/app/who.js.
   Class pages:  ?go=cls&c=10            all subjects, games and resources of a class
                 ?go=cls&c=10&s=Science  its chapters, each with its own practice
   Chapter names come from data/class-index.js, so these pages open before the question banks load.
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
/* what fits the visitor (fits.js); null shows everything */
const fits=()=>HOME.fits?HOME.fits():null,own4=c=>{const F=fits();return F&&F.c===c?F:null};
const subjects=c=>{const F=own4(c);return Object.keys(IDX.classes[c]||{}).filter(s=>!F||F.sub(s))};
const mine=()=>{const n=+store.get('cls',0);return n>=1&&n<=12?n:0};
window.openClass=(c,s)=>{S.c=+c;S.s=s||'';store.set('cls',S.c);go('cls')};
window.openSubject=el=>openClass(el.dataset.c||S.c,el.dataset.s);
window.practiseChapter=async el=>{const {s,k}=el.dataset,list=chapters(S.c,s).filter(e=>!k||key(e.name)===k),names=new Set(list.flatMap(e=>e.names));
 el.setAttribute('aria-busy','true');const was=el.textContent;el.textContent=L('Loading','खुल रहा है');
 try{await loadBanks();const cls='Class '+S.c,qs=db.qs().filter(q=>q.cls===cls&&q.subj===s&&names.has(q.chap));
  pf={...pf,mode:'school',cls,subj:s,chap:k?list[0].names[0]:'',sec:'',diff:''};
  startQuiz(shuffle(qs).slice(0,k?10:20),[cls,s,k?list[0].name:''].filter(Boolean).join(' · '))}
 finally{if(el.isConnected){el.removeAttribute('aria-busy');el.textContent=was}}};
window.startMockSafe=async(el,id)=>{el.setAttribute('aria-busy','true');try{await loadBanks();startMock(id)}finally{el.removeAttribute('aria-busy')}};

/* ---------- class pages ---------- */
function resources(c){const r=[],a=(act,ic,n,d)=>r.push(tile(act,ic,n,d));
 if(c<=8){a('href:practice/basic-maths/','π',L('Basic Mathematics','बेसिक गणित'),L('Learn with pictures','चित्रों से सीखें'));a('href:practice/basic-science/',IC.flask,L('Basic Science','बेसिक विज्ञान'),L('Step by step','एक-एक करके'))}
 if(c>=6&&c<=9)a('href:ncert/#c'+c,IC.book,L('NCERT solutions','एनसीईआरटी समाधान'),L('Answers from your books','किताबों के उत्तर'));
 if(c>=6&&c<=9)a("go('kaushal')",IC.tool,c===9?L('Kaushal Vikas','कौशल विकास'):L('Kaushal Bodh','कौशल बोध'),L('Skill projects','कौशल प्रोजेक्ट'));
 if(c===8)a('href:practice/3d-shapes/',IC.cube,L('Visualising 3D shapes','3D आकृतियाँ देखना'),L('3D lesson','3D पाठ'));
 if(c===10){a('href:board-decoder/',IC.search,L('Board Decoder','बोर्ड डिकोडर'),L('Past papers, by marks','पिछले पेपर, अंकों से'));a('href:preboard/',IC.paper,L('Pre-board papers','प्री-बोर्ड पेपर'),L('Three subjects','तीन विषय'));a('href:worksheets/',IC.paper,L('Worksheets','वर्कशीट'),L('Print or solve','प्रिंट या हल करें'));a('href:practice/class10-maths-book/','π',L('Maths practice book','गणित अभ्यास पुस्तक'),L('Every step shown','हल सहित'))}
 const F=own4(c),has=s=>!F||F.sub(s);
 if(c>=11){const K=F&&F.key?F.key.toUpperCase():'';a('href:exam-library/'+(K?'#'+F.key:''),IC.paper,K?L(K+' papers',K+' पेपर'):L('JEE, NEET and CUET papers','JEE, NEET और CUET पेपर'),L('Tests and past papers','टेस्ट और पिछले पेपर'));if(has('Physics'))a("go('physics')",IC.atom,L('Physics World','फ़िज़िक्स वर्ल्ड'),L('Notes and tests','नोट्स और टेस्ट'));if(has('Biology'))a("go('biology')",IC.leaf,L('Biology World','बायोलॉजी वर्ल्ड'),L('Notes and tests','नोट्स और टेस्ट'))}
 if(c>=6&&has('Physics')){a('href:world/',IC.cube,L('Eduverse World 3D','एडुवर्स वर्ल्ड 3D'),L('Models and experiments','मॉडल और प्रयोग'));a('href:lab/',IC.flask,L('Science laboratory','विज्ञान प्रयोगशाला'),L('Try an experiment','प्रयोग करके देखें'))}
 a("go('english')",'Aa',L('English Academy','इंग्लिश अकादमी'),L('Grammar and speaking','व्याकरण और बोलना'));
 a("go('test')",IC.paper,L('Make a test','टेस्ट बनाएँ'),L('Your chapters, your time','अपने अध्याय और समय'));
 return r.join('')}
/* the subjects of a class; a bar shows the visitor's own progress once a chapter is started */
const subjectTiles=c=>{const m=marks();return `<div class="ds-grid ds-subj">${subjects(c).map(s=>{const ch=chapters(c,s).filter(e=>!e.topic),done=ch.filter(e=>got(m,s,e)[1]).length;
 return `<button class="ds-t" type="button" data-c="${c}" data-s="${esc(s)}" onclick="openSubject(this)"><span class="ds-ic" aria-hidden="true">${icon(s)}</span><span><b>${esc(sub(s))}</b>${done?`<span class="ds-bar"><i style="width:${Math.round(100*done/ch.length)}%"></i></span><small>${L(`${done} of ${ch.length} chapters started`,`${ch.length} में से ${done} अध्याय शुरू`)}</small>`:''}</span></button>`}).join('')}</div>`};
function classPage(){const c=S.c;
 const games=(window.GZ_GAMES_ALL?GZ_GAMES_ALL():[]).map((g,i)=>[g,i]).filter(([g])=>g.cls===c),F=own4(c),mocks=MOCKS.filter(x=>x.cls==='Class '+c&&(!F||F.mock(x)));
 return `<div class="ds"><section class="ds-top">${HOME.classMenu(c,'openClass(this.value)')}
 <div><h1>${L('Class','कक्षा')} ${c}</h1><p class="lead">${L('Choose a subject.','विषय चुनें।')}</p></div>
 ${subjectTiles(c)}</section>
 ${mocks.length?`<section><div class="ds-head"><h2>${L('Board mock tests','बोर्ड मॉक टेस्ट')}</h2></div><div class="ds-grid">${mocks.map(x=>tile(`startMockSafe(this,'${x.id}')`,icon(x.subj),esc(sub(x.subj)),L(`${x.mins} minutes`,`${x.mins} मिनट`))).join('')}</div></section>`:''}
 <section><div class="ds-head"><h2>${L(`More for Class ${c}`,`कक्षा ${c} के लिए और`)}</h2></div><div class="ds-grid">${resources(c)}</div></section>
 ${games.length?`<section><div class="ds-head"><h2>${L(`Games for Class ${c}`,`कक्षा ${c} के गेम`)}</h2><button class="ds-link" type="button" onclick="go('games')">${L('All games','सभी गेम')}</button></div><div class="ds-games">${games.map(([g,i])=>`<button class="ds-g" type="button" onclick="gzPlay(${i})"><span aria-hidden="true">${g.emoji||''}<img src="games/${esc(g.path)}/thumbnail.webp" alt="" loading="lazy" onerror="this.remove()"></span><b>${esc(g.title)}</b><small>${g.ch?L('Chapter','अध्याय')+' '+g.ch+': ':''}${esc(gzTopic(g))}</small></button>`).join('')}</div></section>`:''}</div>`}
function subjectPage(){const c=S.c,s=S.s,m=marks(),all=chapters(c,s),main=all.filter(e=>!e.topic),old=all.filter(e=>e.topic),grps=[...new Set(main.map(e=>e.grp))].sort((a,b)=>!a-!b);
 const row=e=>{const [ok,n]=got(m,s,e);return `<div><span><b>${esc(e.name)}</b></span><em>${n?L(`${ok} of ${n} right`,`${n} में से ${ok} सही`):''}</em><button class="ds-btn sm alt" type="button" data-s="${esc(s)}" data-k="${esc(key(e.name))}" onclick="practiseChapter(this)" aria-label="${L('Practise','अभ्यास')}: ${esc(e.name)}">${L('Practise','अभ्यास')}</button></div>`};
 const box=l=>`<div class="ds-chs">${l.map(row).join('')}</div>`;
 return `<div class="ds"><section class="ds-top"><div class="ds-crumb"><button class="ds-link" type="button" onclick="openClass(${c})">${L('Class','कक्षा')} ${c}</button></div>
 <div class="ds-head" style="margin:0"><div><h1>${esc(sub(s))}</h1><p class="lead">${L('Choose a chapter.','अध्याय चुनें।')}</p></div>
 <div class="ds-acts" style="margin:0"><button class="ds-btn" type="button" data-s="${esc(s)}" data-k="" onclick="practiseChapter(this)">${L('Mix all chapters','सभी अध्याय मिलाकर')}</button><button class="ds-btn alt" type="button" onclick="testSubject()">${L('Make a test','टेस्ट बनाएँ')}</button></div></div></section>
 <section class="ds-two">${grps.map(g=>`<div class="ds-sec">${g?`<h2>${esc(uxHi()&&{History:'इतिहास',Geography:'भूगोल','Political Science':'राजनीति विज्ञान',Economics:'अर्थशास्त्र'}[g]||sub(g))}</h2>`:grps.length>1?`<h2>${L('Other chapters','अन्य अध्याय')}</h2>`:''}${box(main.filter(e=>e.grp===g))}</div>`).join('')}
 ${old.length?`<div class="ds-sec"><h2>${L('Topics from the earlier book','पुरानी किताब के विषय')}</h2>${box(old)}</div>`:''}</section></div>`}
window.testSubject=()=>{const s=S.s,c=S.c;go('test');if(window.tbSet){tbSet('tab','school');tbSet('cls','Class '+c);tbSet('subj',s)}};
window.GZ_GAMES_ALL=()=>typeof GZ_GAMES!=='undefined'?GZ_GAMES:[];
V.cls=()=>{if(!S.c)S.c=mine()||10;if(S.s&&!(IDX.classes[S.c]||{})[S.s])S.s='';return S.s?subjectPage():classPage()};

/* ---------- parts of the page that lists everything ---------- */
const HOME=window.HOME={
 exams(){return `<section aria-labelledby="exT"><div class="ds-head"><div><h2 id="exT">${L('Preparing for an exam?','परीक्षा की तैयारी कर रहे हैं?')}</h2><p class="lead">${L('Choose a type.','प्रकार चुनें।')}</p></div><button class="ds-link" type="button" onclick="go('exams')">${L('All exams','सभी परीक्षाएँ')}</button></div>
  <div class="ds-chips">${Object.entries(XCAT).map(([k])=>`<button type="button" data-k="${esc(k)}" onclick="openExamCat(this)">${esc(k)}</button>`).join('')}</div></section>`},
 papers(){return `<section aria-labelledby="ppT"><h2 id="ppT">${L('Official CBSE papers','सीबीएसई के आधिकारिक पेपर')}</h2><p class="lead">${L('On CBSE’s own websites.','सीबीएसई की अपनी वेबसाइट पर।')}</p><div class="ds-chips" style="margin-top:18px">${OFFICIAL_PAPERS.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n.replace(' · ',', '))}</a>`).join('')}</div></section>`}
};
HOME.classMenu=(c,act)=>`<label class="wh-sel wide"><span>${L('Class','कक्षा')}</span><select onchange="${act}">${c?'':`<option value="" selected disabled>${L('Choose','चुनें')}</option>`}${Array.from({length:12},(_,i)=>`<option value="${i+1}"${c===i+1?' selected':''}>${L('Class','कक्षा')} ${i+1}</option>`).join('')}</select></label>`;
/* groups of tiles. All stand open, so nothing on the site is out of sight; a visitor can still close one */
HOME.folds=g=>`<div class="ds-folds ds-menus">${g.map(([n,h])=>`<details class="ds-fold" open><summary><span><b>${n}</b></span><em></em></summary><div class="ds-grid ds-tiles">${h}</div></details>`).join('')}</div>`;
window.openExamCat=el=>{pf={...pf,mode:'exam',cat:el.dataset.k,state:'',exam:'',subj:'',chap:''};go('practice')};

/* ---------- practice page: choose a class, or build a set ---------- */
const books=c=>[[1,8,'practice/basic-maths/','π',L('Basic Mathematics','बेसिक गणित'),L('Classes 1 to 8','कक्षा 1 से 8')],[1,8,'practice/basic-science/',IC.flask,L('Basic Science','बेसिक विज्ञान'),L('Classes 1 to 8','कक्षा 1 से 8')],[8,8,'practice/3d-shapes/',IC.cube,L('Visualising 3D shapes','3D आकृतियाँ देखना'),L('Class 8 Maths','कक्षा 8 गणित')],[10,10,'practice/class10-maths-book/','π',L('Maths practice book','गणित अभ्यास पुस्तक'),L('Class 10','कक्षा 10')]].filter(b=>!c||c>=b[0]&&c<=b[1]).map(b=>b.slice(2));
const PRHI={'Board':'बोर्ड','Class':'कक्षा','Class / Exam':'कक्षा / परीक्षा','Subject':'विषय','Chapter':'अध्याय','Question type':'प्रश्न का प्रकार','All types':'सभी प्रकार','Board / exam pattern':'बोर्ड / परीक्षा पैटर्न','Assertion–Reason':'अभिकथन और कारण','Case / source-based':'केस / स्रोत आधारित','Select class (1–12)':'कक्षा चुनें (1 से 12)','Select a class first':'पहले कक्षा चुनें','All subjects':'सभी विषय','All chapters':'सभी अध्याय','Exam category':'परीक्षा का वर्ग','Exam':'परीक्षा','State':'राज्य'};
const prHi=h=>uxHi()?h.replace(/>([A-Z][^<>]{2,24})</g,(m,x)=>PRHI[x.trim()]?`>${PRHI[x.trim()]}<`:m):h;
const _prac=V.practice;V.practice=function(){const h=prHi(_prac.apply(this,arguments)).replace(/<section class="pv-hero">[\s\S]*?<\/section>/,'').replace(/>\p{Extended_Pictographic}\uFE0F?\s+/gu,'>').replace(/ ·<\/b>/g,'</b>'),ex=pf.mode==='exam';
 const c=mine(),F=fits(),bk=books(F?F.c:0),form=`<div class="ds-old">${h}</div>`;
 if(ex)return `<div class="ds ds-prac"><section><h1>${t('practice')}</h1><p class="lead">${F?L('Choose a subject, then start.','विषय चुनें, फिर शुरू करें।'):L('Choose your exam.','अपनी परीक्षा चुनें।')}</p>${form}</section></div>`;
 return `<div class="ds ds-prac"><section class="ds-top"><div><h1>${t('practice')}</h1><p class="lead">${F?esc(HOME.label())+(uxHi()?'। ':'. '):''}${c?L('Choose a subject.','विषय चुनें।'):L('Choose your class.','अपनी कक्षा चुनें।')}</p></div>
 ${F?'':HOME.classMenu(c,'pickClass(this.value)')}${c?subjectTiles(c):''}</section>
 <section class="ds-folds"><details class="ds-fold ds-own"${own||pf.subj||pf.chap?' open':''} ontoggle="ownSet(this.open)"><summary><span><b>${L('Make your own set','अपना सेट बनाएँ')}</b><small>${L('Level, length and time','स्तर, प्रश्न और समय')}</small></span><em></em></summary>${form}</details></section>
 ${bk.length?`<section><h2>${L('Practice books','अभ्यास पुस्तकें')}</h2><div class="ds-grid" style="margin-top:18px">${bk.map(b=>tile('href:'+b[0],b[1],b[2],b[3])).join('')}</div></section>`:''}</div>`};
let own=false;window.ownSet=o=>{own=o};

/* ---------- More: every section of the site, in groups ---------- */
const CAT=()=>{const F=fits(),K=F&&F.key?F.key.toUpperCase():'',NT=()=>L('Notes and tests','नोट्स और टेस्ट');const u=(id,d)=>{const x=UXT.find(y=>y[0]===id);return x?tile(`go('${id}')`,{aura:IC.people,ncert:IC.book}[id]||'home/'+x[3]+'.webp',uxHi()?x[2]:x[1],d):''},a=(h,ic,en,hi,d)=>tile(/^go\(/.test(h)?h:'href:'+h,ic,L(en,hi),d);
 return {aura:u('aura',L('AI teacher','एआई शिक्षक')),ncert:u('ncert',L('Classes 6 to 9','कक्षा 6 से 9')),library:a("go('library')",IC.book,'Library','पुस्तकालय',L('Books and notes','किताबें और नोट्स')),english:u('english',L('Grammar and speaking','व्याकरण और बोलना')),langhub:u('langhub',L('Learn a language','नई भाषा सीखें')),mypath:a('mypath/',IC.search,'Eduverse MyPath','एडुवर्स MyPath',L('Choose your path','अपना रास्ता चुनें')),
 physics:a("go('physics')",IC.atom,'Physics World','फ़िज़िक्स वर्ल्ड',F?NT():L('Class 6 to NEET','कक्षा 6 से NEET')),biology:a("go('biology')",IC.leaf,'Biology World','बायोलॉजी वर्ल्ड',F&&!F.exam('NEET UG')?NT():L('Every NEET chapter','हर NEET अध्याय')),kaushal:u('kaushal',L('Skill education','कौशल शिक्षा')),nios:u('nios',L('Open school subjects','मुक्त विद्यालय के विषय')),faith:u('faith',L('Texts and stories','ग्रंथ और कथाएँ')),articles:a('articles/',IC.paper,'Articles','लेख',L('Study advice','पढ़ाई की सलाह')),news:u('news',L('In simple words','आसान शब्दों में')),
 practice:u('practice',L('Any chapter','कोई भी अध्याय')),test:a("go('test')",IC.paper,'Make a test','टेस्ट बनाएँ',L('Your chapters, your time','अपने अध्याय और समय')),exams:u('exams',F?L('Mocks and official sites','मॉक और आधिकारिक साइट'):L('Boards and entrance','बोर्ड और प्रवेश')),tseries:a("go('tseries')",IC.chart,'Full-length tests','पूरे टेस्ट',L('Real pattern, timed','असली पैटर्न, समय सहित')),examlib:a('exam-library/'+(K?'#'+F.key:''),IC.book,'Exam Library','परीक्षा पुस्तकालय',K?L(K+' papers and syllabus',K+' पेपर और सिलेबस'):L('JEE, NEET and CUET papers','JEE, NEET और CUET पेपर')),decoder:a('board-decoder/',IC.search,'Board Decoder','बोर्ड डिकोडर',L('Class 10, by marks','कक्षा 10, अंकों से')),upsc:a('upsc/',IC.paper,'UPSC Exam Arena','यूपीएससी एग्ज़ाम एरिना',L('Model papers','मॉडल पेपर')),tests:a('tests/',IC.paper,'Free school tests','निःशुल्क स्कूल टेस्ट',L('Ready tests to take now','तुरंत देने के लिए तैयार टेस्ट')),progress:u('progress',L('See what to revise next','आगे क्या दोहराना है')),achieve:a("go('achieve')",IC.chart,'Badges','बैज',L('Goals you have reached','आपके पूरे किए लक्ष्य')),
 live:u('live',L('With your class','अपनी कक्षा के साथ')),compete:u('compete',L('Live competition','लाइव प्रतियोगिता')),sports:a('sports-quiz/',IC.play,'Sports Quiz','स्पोर्ट्स क्विज़',L('Test your knowledge','ज्ञान परखें')),eduverse:a("go('eduverse')",IC.chart,'Eduverse Test','एडुवर्स टेस्ट',L('Mental ability','मानसिक क्षमता')),aptitude:a('personality/aptitude/',IC.chart,'Aptitude test','एप्टीट्यूड टेस्ट',L('Find your strengths','अपनी ताकत जानें')),personality:a('personality/',IC.people,'Personality test','पर्सनैलिटी टेस्ट',L('Know yourself','खुद को जानें')),
 world:a('world/',IC.cube,'Eduverse World 3D','एडुवर्स वर्ल्ड 3D',L('3D science museum','3D विज्ञान संग्रहालय')),games:u('games',L('Learn by playing','खेल-खेल में सीखें')),lab:a('lab/',IC.flask,'Science laboratory','विज्ञान प्रयोगशाला',L('Try an experiment','प्रयोग करके देखें')),space:a('space-mission/',IC.globe,'Space Mission','अंतरिक्ष मिशन',L('Solar system in 3D','3D सौर मंडल')),aerotech:a('aerotech/',IC.tool,'AeroTech World','एयरोटेक वर्ल्ड',L('How aircraft fly','विमान कैसे उड़ते हैं')),xray:a('apps/xray-mirror/',IC.people,'X-Ray Mirror','एक्स-रे मिरर',L('See your skeleton','अपना कंकाल देखें')),ailab:a('ai-learning-lab/',IC.atom,'AI Learning Lab','एआई लर्निंग लैब',L('How AI works','एआई कैसे काम करता है')),
 bmaths:a('practice/basic-maths/','π','Basic Maths','बेसिक गणित',L('Classes 1 to 8','कक्षा 1 से 8')),bsci:a('practice/basic-science/',IC.flask,'Basic Science','बेसिक विज्ञान',L('Classes 1 to 8','कक्षा 1 से 8')),shapes:a('practice/3d-shapes/',IC.cube,'Visualising 3D shapes','3D आकृतियाँ देखना',L('Class 8 Maths','कक्षा 8 गणित')),maths10:a('practice/class10-maths-book/','π','Maths practice book','गणित अभ्यास पुस्तक',L('Class 10','कक्षा 10')),upscp:a('upsc/practice.html',IC.search,'UPSC practice','यूपीएससी अभ्यास',L('By subject','विषय के अनुसार')),
 daily:tile('openDaily(this)',IC.paper,L('Daily quiz','दैनिक क्विज़'),L('New every day','हर दिन नई')),mega:a('competition/mega-quiz.html',IC.chart,'Mega Quiz','मेगा क्विज़',L('Compete with others','दूसरों से मुकाबला')),youtube:a('https://www.youtube.com/@saurabhsEduverse',IC.play,'YouTube channel','यूट्यूब चैनल',L('Watch the lessons','पाठ देखें')),
 eclass:a('eclass/',IC.people,'E-Class','ई-क्लास',L('Quizzes and progress','क्विज़ और प्रगति')),worksheets:a('worksheets/',IC.paper,'Worksheets','वर्कशीट',F?L('Print or solve','प्रिंट या हल करें'):L('Class 10, JEE and NEET','कक्षा 10, JEE और NEET')),preboard:a('preboard/',IC.paper,'Pre-board papers','प्री-बोर्ड पेपर',L('Class 10, three subjects','कक्षा 10, तीन विषय'))}};
const GROUPS=()=>[[L('Learn','सीखें'),'ncert aura library english physics biology bmaths bsci langhub kaushal nios faith mypath news articles youtube'],[L('Practise and test','अभ्यास और टेस्ट'),'practice test exams tseries decoder examlib upsc upscp shapes maths10 tests progress achieve'],[L('Quizzes','क्विज़'),'live daily compete mega sports eduverse personality'],[L('Explore and play','खोजें और खेलें'),'games world lab space aerotech xray ailab'],[L('For teachers and schools','शिक्षकों और स्कूलों के लिए'),'eclass worksheets preboard']];
window.openDaily=async el=>{el.setAttribute('aria-busy','true');try{await loadBanks();startDaily()}finally{el.removeAttribute('aria-busy')}};
/* everything the site holds, in the order of the earlier home page: sections, classes, board mocks, exams, papers */
HOME.every=()=>{const c=CAT();return `${HOME.folds(GROUPS().map(([n,ids])=>[n,ids.split(' ').map(k=>c[k]).join('')]))}</section>
 <section aria-labelledby="clT"><h2 id="clT">${L('Classes 1 to 12','कक्षा 1 से 12')}</h2><div class="ds-chips ds-cls">${Array.from({length:12},(_,i)=>`<button type="button" onclick="openClass(${i+1})">${L('Class','कक्षा')} ${i+1}</button>`).join('')}</div></section>
 <section aria-labelledby="mkT"><h2 id="mkT">${L('Board mock tests','बोर्ड मॉक टेस्ट')}</h2><div class="ds-chips">${MOCKS.map(m=>`<button type="button" onclick="startMockSafe(this,'${m.id}')">${L(m.cls,m.cls.replace('Class','कक्षा'))}, ${esc(sub(m.subj))}</button>`).join('')}</div></section>${HOME.exams()}${HOME.papers()}`};
const all=()=>`<div class="ds"><section><h1>${L('Every section','सभी भाग')}</h1>${HOME.every()}${homeFounder()}</div>`;
V.more=all;

/* ---------- menu: the same few places on every screen, everything else under More ---------- */
const BAR=['home','practice','test','live','more'];
Object.assign(T.en,{live:'Live quiz'});if(T.hi)T.hi.live='लाइव क्विज़';
UXN.aura=UXN.aura||'';
NAV.splice(0,NAV.length,...['home','practice','test','exams','live','games','ncert','aura','english','more'].map(k=>[k,UXN[k]||'']));
HOME.bar=BAR;
function menu(){document.body.dataset.view=view==='home'&&HOME.asks&&HOME.asks()?'start':view;const u=db.user();let cur={cls:'practice',quiz:'practice',result:'practice',exmock:'exams',tseries:'exams',all:'more',start:''}[view]??view;if(view==='quiz'&&quiz&&!quiz.pp&&/^(Test|टेस्ट) ·/.test(quiz.label))cur='test';
 bnav.innerHTML=BAR.map(k=>`<button type="button" class="${cur===k?'on':''}"${cur===k?' aria-current="page"':''} onclick="go('${k}')"><span>${UXN[k]}</span>${k==='live'?L('Quiz','क्विज़'):t(k)}</button>`).join('');
 bnav.style.gridTemplateColumns='repeat('+BAR.length+',minmax(0,1fr))';
 nav.querySelectorAll('button').forEach(b=>{const on=b.getAttribute('onclick')===`go('${cur}')`;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');if(/'admin'/.test(b.getAttribute('onclick')))b.remove()});
 {const m=document.querySelector('nav.main'),o=m&&m.querySelector('button.on');if(o)m.scrollLeft=o.offsetLeft-70}
 if(u)userBtn.innerHTML=`<details class="ds-acc"><summary class="iconbtn">${esc(u.name.split(' ')[0])}</summary><div><button type="button" onclick="go('progress')">${t('progress')}</button><button type="button" onclick="go('start')">${L('Change my home page','मेरा होम पेज बदलें')}</button>${u.admin?`<button type="button" onclick="go('admin')">${t('admin')}</button>`:''}<button type="button" onclick="logout()">${t('logout')}</button></div></details>`;
 themeBtn.setAttribute('aria-pressed',document.documentElement.dataset.theme==='dark')}
const TITLE={home:'',quiz:()=>quiz?(quiz.done?L('Result: ','परिणाम: '):'')+quiz.label:t('practice'),cls:()=>L('Class ','कक्षा ')+S.c+(S.s?' '+sub(S.s):'')};
HOME.title=TITLE;HOME.kit={L,tile,IC,icon,sub,subjects,mine,cat:CAT,all};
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
/* links such as ?go=more or ?go=cls&c=10: open the page once everything is loaded. Called at the end of who.js */
HOME.boot=()=>{try{const p=new URLSearchParams(location.search),v=p.get('go');
 if(v==='cls'){const c=+p.get('c');S.c=c>=1&&c<=12?c:mine()||10;S.s=p.get('s')||''}
 history.replaceState(v&&V[v]&&!NOLINK.has(v)?(v==='cls'?{v,c:S.c,s:S.s}:{v}):state(),'');
 if(v&&V[v]&&view!==v){last=history.state;setTimeout(()=>{back=true;try{go(v)}finally{back=false}},0)}}catch(e){}};
})();
