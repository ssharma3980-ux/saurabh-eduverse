/* Saurabh Eduverse: the side menu, the slides for each kind of visitor on the guest home page, the round button back to the top, and the links at the end of the page.
   A guest, or a visitor who has not chosen yet, finds the site grouped by visitor: Students, Teachers, Parents, Schools, Resources.
   Everyone else finds only their own part, from the same list as their home page (HOME.menu in who.js). The menu always ends with the enquiry form (assets/enquiry.js).
   A row marked with an arrow opens a second page of the menu, with a button back. Styles: the end of assets/design.css. */
(function(){
if(!window.HOME||!HOME.menu)return;
const {L,cat}=HOME.kit,open=()=>HOME.asks()||HOME.who()==='guest';
const ar=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,NEXT=ar('M9 5l7 7-7 7'),BACK=ar('M15 5l-7 7 7 7'),UP=ar('M12 19V5M5 12l7-7 7 7');
/* a row: [name, where]: "go(...)" style code, a page address, or ">page" for the second page */
const row=([n,to])=>to[0]==='>'?`<button type="button" class="sd-r" data-to="${to.slice(1)}">${n}${NEXT}</button>`:/^(go|sideCls|sideWho|sideExam|chooseWho|openTx|pwaInstall|logout)\(/.test(to)?`<button type="button" class="sd-r" onclick="sideShut();${to}">${n}</button>`:`<a class="sd-r" href="${to}"${/^https/.test(to)?' target="_blank" rel="noopener"':''}>${n}</a>`;
const tree=(n,rows)=>rows.length?`<section class="sd-g"><h3>${n}</h3><ul>${rows.map(r=>`<li>${row(r)}</li>`).join('')}</ul></section>`:'';
/* rows by name from the site's own list, so names and addresses are kept in one place (home.js) */
const names=()=>{const c=cat(),o={};for(const k in c){const m=/onclick="([^"]+)"|href="([^"]+)"/.exec(c[k]),b=/<b>([\s\S]*?)<\/b>/.exec(c[k]);if(m&&b&&k!=='daily')o[k]=[b[1],m[1]||m[2]]}return o};
const pickR=ids=>{const o=names();return ids.split(' ').map(k=>o[k]).filter(Boolean)};
const cls=n=>L('Class','कक्षा')+' '+n;
/* a guest looks inside and stays a guest; before the first choice, the answer is the choice */
window.sideCls=n=>{if(HOME.asks())location.href='?who=school&c='+n;else openClass(n)};
window.sideWho=r=>{location.href='?who='+r};
window.sideExam=(c,e,g)=>{if(HOME.asks())location.href='?who=exam&g='+g;else scExam({dataset:{c,e}})};
const EX=[['JEE','Engineering','JEE Main','jee'],['NEET','Medical','NEET UG','neet'],['CUET','Science & Research','CUET UG','cuet'],['CA Foundation','Commerce & Professional','CA Foundation','ca']];
const PAGES={
 cls:()=>[L('Classes 1 to 12','कक्षा 1 से 12'),`<div class="sd-n">${Array.from({length:12},(_,i)=>`<button type="button" onclick="sideShut();sideCls(${i+1})" aria-label="${cls(i+1)}">${i+1}</button>`).join('')}</div>`],
 res:()=>[L('Resources','संसाधन'),tree(L('Read and learn','पढ़ें और सीखें'),pickR('library ncert english physics biology langhub nios kaushal faith articles news youtube'))+tree(L('Papers and books','पेपर और किताबें'),pickR('examlib decoder preboard worksheets maths10 bmaths bsci shapes'))+tree(L('Explore','खोजें'),pickR('world lab space aerotech xray ailab games'))],
 quiz:()=>[L('Quizzes and tests','क्विज़ और टेस्ट'),tree(L('Tests','टेस्ट'),pickR('test tseries tests eduverse aptitude personality'))+tree(L('Quizzes','क्विज़'),pickR('live compete mega sports'))]};
const main=()=>{
 if(!open())return HOME.menu().map(([n,ids])=>tree(n,pickR(ids.join(' ')))).join('');
 const ex=EX.map(e=>[e[0]==='CA Foundation'?L(e[0],'सीए फ़ाउंडेशन'):e[0],`sideExam('${e[1]}','${e[2]}','${e[3]}')`]);
 return tree(L('Students','विद्यार्थी'),[[L('Classes 1 to 12','कक्षा 1 से 12'),'>cls'],...ex,[L('All competitive exams','सभी प्रतियोगी परीक्षाएँ'),"go('exams')"],...pickR('mypath aura')])
 +tree(L('Teachers','शिक्षक'),[...pickR('live test worksheets eclass'),[L('CTET and teaching exams','CTET और शिक्षक परीक्षाएँ'),"openTx('ctet')"]])
 +tree(L('Parents','अभिभावक'),[[L('Open the parents’ page','अभिभावक पेज खोलें'),"sideWho('parent')"],...pickR('progress practice')])
 +tree(L('Schools','स्कूल'),[[L('Tests for your school','आपके स्कूल के लिए टेस्ट'),'personality/schools/'],...pickR('aptitude personality')])
 +tree(L('Explore','खोजें'),[[L('Quizzes and tests','क्विज़ और टेस्ट'),'>quiz'],...pickR('games lab'),[L('Resources','संसाधन'),'>res']])};
const top=()=>{const u=db.user();return u?`<p class="sd-u"><b>${esc(u.name)}</b><button type="button" class="ds-link" onclick="sideShut();logout()">${t('logout')}</button></p>`:`<button type="button" class="ds-btn sd-in" onclick="sideShut();go('login')">${L('Log in or sign up','लॉग इन या साइन अप')}</button>`};
const dark=()=>document.documentElement.dataset.theme==='dark';
const foot=()=>`<div class="sd-f"><button type="button" class="ds-btn gold" onclick="sideShut();enquire(${({teacher:"'eclass'",exam:"'exam'",school:"'study'",parent:"'study'"})[HOME.asks()?'':HOME.who()]||''})">${L('Enquire now','पूछताछ करें')}</button>
 <div class="sd-s">${open()&&HOME.asks()?'':`<button type="button" class="sd-r" onclick="sideShut();go('start')">${L('Change who is visiting','कौन आया है, बदलें')}</button>`}<button type="button" class="sd-r" role="switch" aria-checked="${dark()}" onclick="toggleTheme();this.setAttribute('aria-checked',document.documentElement.dataset.theme==='dark')">${L('Dark look','गहरा रूप')}<i aria-hidden="true"></i></button><a class="sd-r" href="about.html">${L('About Saurabh Sir','सौरभ सर के बारे में')}</a><a class="sd-r" href="contact.html">${L('Contact','संपर्क')}</a></div></div>`;
let d=null;const btn=()=>document.getElementById('menuBtn');
const paint=(p,from)=>{const b=d.querySelector('.sd-b');if(p){const [n,h]=PAGES[p]();b.innerHTML=`<button type="button" class="sd-k" autofocus>${BACK}${n}</button>${h}`;b.querySelector('.sd-k').onclick=()=>paint('',p)}else{const w=open()?'':`<p class="sd-w">${esc(HOME.label()||'')}</p>`;b.innerHTML=top()+w+main()+foot()}
 b.classList.toggle('two',!!p);b.scrollTop=0;b.querySelectorAll('[data-to]').forEach(x=>x.onclick=()=>paint(x.dataset.to));const f=p?b.querySelector('.sd-k'):from&&b.querySelector(`[data-to=${from}]`);if(f)f.focus()};
window.sideShut=()=>{if(d&&d.open)d.close()};
window.sideMenu=()=>{if(!d){d=document.createElement('dialog');d.className='sd';d.id='side';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{document.documentElement.style.overflow='';const b=btn();if(b){b.setAttribute('aria-expanded','false');if(document.activeElement===document.body||!document.activeElement)b.focus()}})}
 d.setAttribute('aria-label',L('Menu','मेनू'));d.innerHTML=`<div class="sd-h"><img src="app/icons/logo-icon.jpg" alt="" width="38" height="38"><b>Saurabh Eduverse</b><button type="button" class="sd-x" aria-label="${L('Close menu','मेनू बंद करें')}" onclick="sideShut()">${ar('M5 5l14 14M19 5L5 19')}</button></div><div class="sd-b"></div>`;paint('');document.documentElement.style.overflow='hidden';d.showModal();const b=btn();if(b)b.setAttribute('aria-expanded','true');return false};

/* ---------- slides on the guest home page: one for each kind of visitor ---------- */
const SL=()=>[
 ['school',L('Schools','स्कूल'),L('One place for your whole school','आपके पूरे स्कूल के लिए एक जगह'),L('Live quizzes on the smart board, an E-Class for every section, and personality and aptitude tests.','स्मार्ट बोर्ड पर लाइव क्विज़, हर सेक्शन के लिए ई-क्लास, और पर्सनैलिटी व एप्टीट्यूड टेस्ट।'),'personality/schools/','school','start'],
 ['teacher',L('Teachers','शिक्षक'),L('Your next class, ready to teach','आपकी अगली कक्षा, पढ़ाने के लिए तैयार'),L('Make a test from your own chapters, run a live quiz and print worksheets.','अपने अध्यायों से टेस्ट बनाएँ, लाइव क्विज़ चलाएँ और वर्कशीट प्रिंट करें।'),'?who=teacher','eclass','teacher'],
 ['student',L('Students','विद्यार्थी'),L('Learn it, try it, master it','सीखो, आज़माओ, माहिर बनो'),L('Practice with explained answers, 3D labs, games and AURA, your AI teacher.','व्याख्या वाले उत्तर, 3D लैब, गेम और AURA, आपकी एआई शिक्षक।'),'?who=school','study','school'],
 ['parent',L('Parents','अभिभावक'),L('See how your child is learning','देखें आपका बच्चा कैसे सीख रहा है'),L('Practise together at home and follow scores chapter by chapter.','घर पर साथ अभ्यास करें और हर अध्याय के अंक देखें।'),'?who=parent','study','parent']];
let at=0;window.slideTo=(i,f)=>{const n=SL().length;at=(i+n)%n;const o=document.querySelector('.au');if(!o)return;o.outerHTML=slides();const b=document.querySelector(f==='tab'?'.au [aria-selected=true]':f==='prev'?'.au-p':'.au-n');if(b)b.focus({preventScroll:true})};
window.slideKey=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();slideTo(at+k,'tab')}};
const slides=()=>{const a=SL(),s=a[at];return `<section class="au" aria-label="${L('Who it is for','किसके लिए है')}"><div class="au-t" role="tablist" aria-label="${L('Who it is for','किसके लिए है')}" onkeydown="slideKey(event)">${a.map((x,i)=>`<button type="button" role="tab" id="au-${x[0]}" aria-controls="auP" aria-selected="${i===at}" tabindex="${i===at?0:-1}" onclick="slideTo(${i},'tab')">${x[1]}</button>`).join('')}</div>
 <div class="au-s" role="tabpanel" id="auP" aria-labelledby="au-${s[0]}"><img src="school/${s[6]}.webp" alt="" width="1600" height="900"><div><h2>${s[2]}</h2><p>${s[3]}</p><div class="au-b"><a class="ds-btn gold" href="${s[4]}">${L('Know more','और जानें')}</a><button type="button" class="ds-btn au-e" onclick="enquire('${s[5]}')">${L('Enquire now','पूछताछ करें')}</button></div></div>
 <button type="button" class="au-a au-p" aria-label="${L('Previous','पिछला')}" onclick="slideTo(${at-1},'prev')">${BACK}</button><button type="button" class="au-a au-n" aria-label="${L('Next','अगला')}" onclick="slideTo(${at+1},'next')">${NEXT}</button></div></section>`};
const _h=V.home;V.home=function(){const h=_h.apply(this,arguments);if(h.includes('wh-start')||HOME.who()!=='guest')return h;const i=h.indexOf('<section class="ds-top">');return i<0?h:h.slice(0,i)+slides()+h.slice(i)};

/* ---------- the enquiry form's place on the other home pages and under More ---------- */
const ask=()=>{const w=HOME.who(),k=w==='teacher'?'eclass':'school';return `<section class="eq-band"><div><h2>${w==='teacher'?L('Want this for your whole school?','पूरे स्कूल के लिए चाहिए?'):L('Bring Saurabh Eduverse to your school','सौरभ एडुवर्स को अपने स्कूल लाएँ')}</h2><p>${L('Tell Saurabh Sir what you need.','सौरभ सर को अपनी ज़रूरत बताएँ।')}</p></div><button type="button" class="ds-btn gold" onclick="enquire('${k}')">${L('Enquire now','पूछताछ करें')}</button></section>`};
const _h2=V.home;V.home=function(){const h=_h2.apply(this,arguments);if(h.includes('wh-start')||!/^(guest|teacher|parent)$/.test(HOME.who()))return h;const i=h.lastIndexOf('</div>');return h.slice(0,i)+ask()+h.slice(i)};
const _m=V.more;V.more=function(){return _m.apply(this,arguments).replace('<section class="wh-end">',`<section class="wh-end"><button class="ds-link" type="button" onclick="enquire()">${L('Enquire now','पूछताछ करें')}</button>`)};

/* ---------- header button text, back to the top ---------- */
const up=document.createElement('button');up.type='button';up.className='sd-up';up.innerHTML=UP;up.onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});const b=btn();if(b)b.focus({preventScroll:true})};document.body.appendChild(up);
let tick=0;addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;up.classList.toggle('on',scrollY>innerHeight*1.2)})},{passive:true});
const word=()=>{const b=btn();if(b)b.setAttribute('aria-label',L('Open the menu','मेनू खोलें'));up.setAttribute('aria-label',L('Back to the top','ऊपर जाएँ'))};
/* ---------- the end of the page: a guest finds the links in index.html, grouped by visitor; everyone else only their own ---------- */
const ft=document.querySelector('.se-foot'),all=ft.querySelector('.ftgrid').innerHTML;let last;
const ends=()=>{const mine=!open(),k=L('en','hi')+(mine?HOME.menu().join('|'):'');if(k===last)return;last=k;
 const g=ft.querySelector('.ftgrid');g.innerHTML=mine?HOME.menu().map(([n,ids])=>`<div><h4>${n}</h4>${pickR(ids.join(' ')).map(([n,to])=>{const v=/^go\('(\w+)'\)/.exec(to);return v||!/\(/.test(to)?`<a href="${v?'?go='+v[1]:to}"${v?` onclick="${to};scrollTo(0,0);return false"`:/^https/.test(to)?' target="_blank" rel="noopener"':''}>${n}</a>`:`<a href="?go=more" onclick="${to};return false">${n}</a>`}).join('')}</div>`).join(''):all;
 ft.querySelectorAll('[data-hi]').forEach(e=>{if(!e.dataset.en)e.dataset.en=e.textContent;e.textContent=L(e.dataset.en,e.dataset.hi)});ft.querySelector('.se-app').hidden=PWA.standalone;ft.querySelector('.se-how').textContent=''};
/* the app is this site on the home screen: Android asks at once where the browser allows it, otherwise the steps are shown */
window.getApp=k=>{if(k==='android'&&PWA.ev)return pwaInstall();ft.querySelector('.se-how').textContent=k==='ios'?L('On iPhone or iPad, open saurbheduverse.in in Safari, tap Share, then “Add to Home Screen”.','iPhone या iPad पर saurbheduverse.in को Safari में खोलें, शेयर बटन दबाएँ, फिर “Add to Home Screen” चुनें।'):L('On an Android phone, open saurbheduverse.in in Chrome, open the menu ⋮ and choose “Install app” or “Add to Home screen”.','Android फ़ोन पर saurbheduverse.in को Chrome में खोलें, मेनू ⋮ खोलें और “Install app” या “Add to Home screen” चुनें।')};
const _r=render;render=function(){sideShut();const x=_r.apply(this,arguments);word();ends();return x};word();ends();
try{if(new URLSearchParams(location.search).has('enquire'))addEventListener('load',()=>enquire())}catch(e){}
if(view==='home')render();
})();
