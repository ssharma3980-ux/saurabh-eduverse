/* Saurabh Eduverse: what the site offers, on the home page.
   Eduverse MyPath first, then school students, competitive exams and teachers. A visitor sees the part for their own group; a guest sees all of them.
   Exam names and question banks come from XCAT; an exam without its own questions says so. Loads after who.js. */
(function(){
if(!window.HOME||!HOME.kit||!HOME.who)return;
const {L}=HOME.kit,ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={test:ic('<path d="M6 3h9l4 4v14H6zM9 12h6M9 16h6M9 8h3"/>'),quiz:ic('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M10 8l4 2.500-4 2.500zM12 16v4M8 20h8"/>'),sheet:ic('<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>'),cls:ic('<circle cx="8.500" cy="8" r="3"/><circle cx="16.500" cy="9" r="2.300"/><path d="M3 20c0-4 2.500-6 5.500-6s5.500 2 5.500 6M15 14.500c3 0 5 1.800 5 5"/>')};
/* ---------- competitive exams for students ---------- */
const MAIN=[['Engineering','JEE Main','JEE','JEE',()=>L('Main and Advanced','मेन और एडवांस्ड')],['Medical','NEET UG','NEET','NEET',()=>L('Physics, Chemistry, Biology','भौतिकी, रसायन, जीव विज्ञान')],['Science & Research','CUET UG','CUET','CUET',()=>L('University entrance','विश्वविद्यालय प्रवेश')],['Commerce & Professional','CA Foundation','CA Foundation','सीए फ़ाउंडेशन',()=>L('All four papers','चारों पेपर')]];
const MORE=[['UPSC','UPSC','यूपीएससी'],['SSC','SSC','एसएससी'],['Banking & Insurance','Banking','बैंकिंग'],['RRB (Railways)','Railways','रेलवे'],['Defence','Defence','रक्षा सेवा'],['State PSC','State PSC','राज्य लोक सेवा'],['Management (MBA)','MBA entrance','एमबीए प्रवेश'],['Law','Law','क़ानून'],['School-level & Olympiads','Sainik, Navodaya, NMMS','सैनिक, नवोदय, NMMS']];
window.scExam=el=>{pf={...pf,mode:'exam',cat:el.dataset.c,state:'',exam:el.dataset.e||'',subj:'',chap:''};go('practice');scrollTo(0,0)};
/* ---------- exams for teachers ---------- */
const TX={
 ctet:{n:['CTET','CTET'],d:['Central Teacher Eligibility Test','केंद्रीय शिक्षक पात्रता परीक्षा'],u:'https://ctet.nic.in',own:1},
 kvs:{n:['KVS','KVS'],d:['PRT, TGT and PGT','PRT, TGT और PGT'],u:'https://kvsangathan.nic.in'},
 nvs:{n:['NVS','NVS'],d:['TGT and PGT','TGT और PGT'],u:'https://navodaya.gov.in'},
 emrs:{n:['EMRS','EMRS'],d:['Eklavya Model Residential Schools','एकलव्य मॉडल आवासीय विद्यालय'],u:'https://nests.tribal.gov.in'},
 dsssb:{n:['DSSSB','DSSSB'],d:['Teaching posts in Delhi','दिल्ली में शिक्षक पद'],u:'https://dsssb.delhi.gov.in'},
 tet:{n:['State TET','राज्य TET'],d:['Gujarat, UP, Rajasthan, Bihar and more','गुजरात, यूपी, राजस्थान, बिहार और अन्य']}};
const SUBJ=[[10,'Mathematics','Mathematics','गणित'],[10,'Science','Science','विज्ञान'],[10,'Social Science','Social Science','सामाजिक विज्ञान'],[10,'English','English','अंग्रेज़ी'],[10,'Hindi','Hindi','हिंदी'],[12,'Physics','Physics','भौतिकी'],[12,'Chemistry','Chemistry','रसायन'],[12,'Biology','Biology','जीव विज्ञान']];
const subj=()=>`<div class="ds-chips">${SUBJ.map(s=>`<button type="button" onclick="openClass(${s[0]},'${s[1]}')">${L(s[2],s[3])}</button>`).join('')}</div>`;
const ctet=()=>`<div class="ds-acts"><button class="ds-btn" type="button" data-e="CTET Paper 1 (Class 1–5)" onclick="whoExam(this,1)">${L('Mock: Classes 1 to 5','मॉक: कक्षा 1 से 5')}</button><button class="ds-btn alt" type="button" data-e="CTET Paper 2 (Class 6–8)" onclick="whoExam(this,1)">${L('Mock: Classes 6 to 8','मॉक: कक्षा 6 से 8')}</button></div>`;
let tx='ctet';window.openTx=k=>{if(!Object.hasOwn(TX,k))return;tx=k;go('texam');scrollTo(0,0)};
HOME.title.texam=()=>L(...TX[tx].n);
V.texam=()=>{const x=TX[tx];return `<div class="ds"><section class="ds-top"><div class="ds-crumb"><button class="ds-link" type="button" onclick="go('home')">${L('Home','होम')}</button></div><div><h1>${L(...x.n)}</h1><p class="lead">${L(...x.d)}</p></div>
 ${x.own?ctet():`<p>${L(`Questions written only for ${x.n[0]} are being prepared. Start with the parts it shares with CTET: teaching methods, child development and language.`,`केवल ${x.n[1]} के प्रश्न तैयार हो रहे हैं। CTET के साथ मिलते भागों से शुरू करें: शिक्षण विधि, बाल विकास और भाषा।`)}</p>${ctet()}`}</section>
 <section><h2>${L('Strengthen your subject','अपना विषय मज़बूत करें')}</h2>${subj()}</section>
 <section><p>${x.u?`<a class="ds-link" href="${x.u}" target="_blank" rel="noopener">${L('Dates and syllabus on the official website','तारीख और पाठ्यक्रम आधिकारिक वेबसाइट पर')}</a>`:L('Each state holds its own TET. See your state education department’s website for dates and syllabus.','हर राज्य अपना TET कराता है। तारीख और पाठ्यक्रम अपने राज्य के शिक्षा विभाग की वेबसाइट पर देखें।')}</p></section></div>`};
/* ---------- the home page sections ---------- */
const S={
 mypath:()=>`<section class="sc-mp"><div><h2>Eduverse MyPath</h2><p>${L('Choose your class, subject and chapter. MyPath gives you the next step that suits you.','कक्षा, विषय और अध्याय चुनो। MyPath तुम्हें अगला सही कदम देता है।')}</p><a class="ds-btn" href="mypath/">${L('Open MyPath','MyPath खोलें')}</a></div></section>`,
 school:()=>`<section class="sc"><h2>${L('For school students','स्कूल के विद्यार्थियों के लिए')}</h2><p class="lead">${L('Every subject, Classes 1 to 12.','हर विषय, कक्षा 1 से 12।')}</p><div class="sc-cls">${Array.from({length:12},(_,i)=>`<button type="button" onclick="openClass(${i+1})" aria-label="${L('Class','कक्षा')} ${i+1}">${i+1}</button>`).join('')}</div></section>`,
 exam:()=>`<section class="sc"><h2>${L('For competitive exams','प्रतियोगी परीक्षाओं के लिए')}</h2><div class="sc-g">${MAIN.map(m=>`<button class="sc-c" type="button" data-c="${esc(m[0])}" data-e="${esc(m[1])}" onclick="scExam(this)"><b>${L(m[2],m[3])}</b><span>${m[4]()}</span></button>`).join('')}</div><div class="ds-chips">${MORE.filter(m=>XCAT[m[0]]).map(m=>`<button type="button" data-c="${esc(m[0])}" onclick="scExam(this)">${L(m[1],m[2])}</button>`).join('')}</div></section>`,
 teacher:()=>`<section class="sc"><h2>${L('For teachers','शिक्षकों के लिए')}</h2>
 ${HOME.who()==='teacher'?'':`<h3>${L('Make your own','अपना बनाएँ')}</h3><div class="sc-g">${[["go('test')",I.test,L('Test','टेस्ट'),L('Choose chapters and time','अध्याय और समय चुनें')],["go('live')",I.quiz,L('Live quiz','लाइव क्विज़'),L('For the smart board','स्मार्ट बोर्ड के लिए')],['href:worksheets/',I.sheet,L('Worksheets','वर्कशीट'),L('Print and give out','प्रिंट करके दें')],['href:eclass/',I.cls,L('E-Class','ई-क्लास'),L('Your own online class','आपकी अपनी ऑनलाइन कक्षा')]].map(([a,i,n,d])=>/^href:/.test(a)?`<a class="sc-c" href="${a.slice(5)}">${i}<b>${n}</b><span>${d}</span></a>`:`<button class="sc-c" type="button" onclick="${a}">${i}<b>${n}</b><span>${d}</span></button>`).join('')}</div>`}
 <h3>${L('Teaching exams','शिक्षक परीक्षाएँ')}</h3><div class="sc-l">${Object.keys(TX).map(k=>`<button type="button" onclick="openTx('${k}')"><b>${L(...TX[k].n)}</b><span>${L(...TX[k].d)}</span></button>`).join('')}</div>
 <h3>${L('Strengthen your subject','अपना विषय मज़बूत करें')}</h3>${subj()}</section>`};
const SHOW={guest:['mypath','school','exam','teacher'],school:['mypath'],parent:['mypath'],exam:['exam'],teacher:['teacher']};
/* an exam student who has named the exam has no use for the other exams */
const list=()=>(HOME.who()==='exam'&&HOME.goal()?[]:SHOW[HOME.who()]||[]).map(k=>S[k]()).join('');
const _h=V.home;V.home=function(){const h=_h.apply(this,arguments);if(h.includes('wh-start'))return h;const i=h.indexOf('<section class="wh-all">'),j=i<0?h.lastIndexOf('</div>'):i;return h.slice(0,j)+list()+h.slice(j)};
document.head.insertAdjacentHTML('beforeend',`<style>
.sc-mp{display:grid;align-items:center;min-height:clamp(300px,34vw,440px);border-radius:var(--r3);color:#fff;background:linear-gradient(90deg,#020409 18%,#02040999 52%,#02040900 78%),#020409 url(mypath/cine/earth.webp) 100% 50%/auto 118% no-repeat;padding:clamp(24px,4vw,64px)}
.ds .sc-mp h2{font:700 clamp(2.3rem,4.600vw,3.900rem)/1.05 var(--head);color:#fff;margin:0}.ds .sc-mp p{max-width:32em;font-size:1.12rem;line-height:1.55;color:#e6e8ee;margin:14px 0 24px}.sc-mp .ds-btn{width:auto;flex:none;background:#fff;color:#0a0f1f;padding-inline:30px}.sc-mp .ds-btn:hover{background:#ffd79a}
.sc h2{margin:0}.sc h3{font:800 1.1rem var(--b);color:var(--ink);margin:28px 0 12px}
.sc-cls{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:10px;margin-top:18px}.sc-cls button{min-height:72px;border:1px solid var(--line);border-radius:var(--r2);background:var(--sf);color:var(--ink);font:700 1.6rem var(--head);cursor:pointer}
.sc-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:18px}.sc h3+.sc-g{margin-top:0}.sc-g+.ds-chips{margin-top:14px}
.sc-c{display:flex;flex-direction:column;gap:6px;justify-content:flex-end;min-height:132px;padding:20px;border:1px solid var(--line);border-radius:var(--r2);background:var(--sf);color:var(--ink);font:inherit;text-align:left;text-decoration:none;cursor:pointer}.sc-c b{font:700 1.5rem/1.15 var(--head)}.sc-c span,.sc-l span{opacity:.78}.sc-c svg{width:28px;height:28px;margin-bottom:auto}
.sc-l{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 28px}.sc-l button{display:flex;flex-direction:column;gap:2px;padding:14px 2px;min-height:64px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}.sc-l b{font:800 1.15rem var(--b)}
.sc-cls button:hover,.sc-c:hover{border-color:var(--act)}.sc-l button:hover b{color:var(--act)}
@media(max-width:899px){.sc-cls{grid-template-columns:repeat(6,minmax(0,1fr))}.sc-g{grid-template-columns:repeat(2,minmax(0,1fr))}.sc-l{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.sc-cls{grid-template-columns:repeat(4,minmax(0,1fr))}.sc-c{min-height:112px;padding:14px}.sc-c b{font-size:1.25rem}.sc-l{grid-template-columns:minmax(0,1fr)}.sc-mp{min-height:430px;align-items:start;background:linear-gradient(#020409 34%,#02040900 80%),#020409 url(mypath/cine/earth.webp) 74% 100%/auto 66% no-repeat}.sc-mp .ds-btn{width:100%}}
</style>`);
if(view==='home')render();
})();
