/* Saurabh Eduverse: the opening film. A robot guide waves in front of a school of the future while the first question is asked. The answer
   starts the walk (and so does another choice in the menu on the home page): past the robot, through the ring gate and a corridor of light, into the classroom, where the board welcomes the visitor and becomes their home page.
   The home page is ready underneath the whole time. The picture in /school shows at once and is the film's first frame. The film loads after it, and not
   with reduced motion, data saving or a very slow network: there the page simply opens. Skip, Escape and Back end it. Loads after who.js.
   The film is ours, made in Blender by tools/film/. */
(function(){
if(!window.HOME||!HOME.kit)return;
const HOLD=1.5,TITLE=1.6,READ=2300,WAIT=2500,SRC='school/film';
const G=(en,hi,gu)=>({hi,gu})[store.get('lang','en')]||en;
let stage=null,vid=null,film=null,off=false,waved=false;
const asks=()=>!!document.querySelector('#app .wh-start');
const can=()=>{const c=navigator.connection||{};return !off&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!c.saveData&&!/2g/.test(c.effectiveType||'')};
const drop=()=>{if(vid){vid.pause();vid.removeAttribute('src');vid.replaceChildren();vid.load()}if(stage)stage.remove();stage=vid=null};
/* watched frame by frame: the wave stops at HOLD and waits for the answer; the welcome comes on the board near the end and stays for READ ms */
function watch(){const v=vid;if(!v)return;if(!film){if(v.currentTime>=HOLD)v.pause()}else if(v.duration-v.currentTime<TITLE&&film.title)film.title.classList.add('in');if(!v.paused&&!v.ended)requestAnimationFrame(watch)}
const play=()=>{const v=vid;return v?v.play().then(()=>{if(stage)stage.classList.add('on');watch()}):Promise.reject()};
function ready(){if(stage||!can())return;const m=matchMedia('(max-aspect-ratio:1/1)').matches?'-m':'';
 stage=document.createElement('div');stage.id='s3d';stage.innerHTML='<video muted playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>';vid=stage.firstChild;vid.muted=true;
 vid.innerHTML=`<source src="${SRC}${m}.webm" type="video/webm"><source src="${SRC}${m}.mp4" type="video/mp4">`;
 vid.lastChild.onerror=()=>{off=true;if(!film)drop()};
 vid.addEventListener('canplay',()=>{if(film)film.go();else if(!waved&&asks()){waved=true;play().catch(()=>{})}},{once:true});
 vid.addEventListener('ended',()=>{if(film){clearTimeout(film.t);film.t=setTimeout(end,READ)}});
 document.body.prepend(stage)}
function end(){const f=film;if(!f)return;film=null;clearTimeout(f.t);removeEventListener('keydown',f.key);removeEventListener('popstate',end);f.rest.forEach(e=>e.inert=false);document.documentElement.classList.remove('s3d-film');
 const app=document.getElementById('app');app.tabIndex=-1;app.focus({preventScroll:true});if(stage)stage.classList.add('out');setTimeout(()=>{if(!film){drop();if(asks())soon()}},750)}
/* the last picture: the logo, the welcome, the visitor's choice and what waits for them */
function welcome(who){const n={teacher:G('Teacher','शिक्षक','શિક્ષક'),guest:G('Explore everything','सब कुछ देखें','બધું જુઓ')}[who]||HOME.label();
 return `<div class="s3w" aria-hidden="true"><i class="s3l"><img src="app/icons/logo-icon.jpg" alt="" width="180" height="180"></i><p>${G('Welcome to','स्वागत है','સ્વાગત છે')}<b>Saurabh Eduverse</b></p>${n?`<strong>${esc(n)}</strong>`:''}<ul>${HOME.ahead(who).map(([i,t],k)=>`<li style="--k:${k}">${i}<span>${esc(t)}</span></li>`).join('')}</ul></div>`}
HOME.film=(who,open)=>{if(film)return;if(!can())return open();if(stage&&stage.classList.contains('out'))drop();
 if(!stage){ready();vid.playbackRate=vid.defaultPlaybackRate=1.6} /* from the menu on the home page: the wave is quicker */
 film={rest:[...document.querySelectorAll('body>header,body>.wrap,body>footer,body>.bnav')],key:e=>{if(e.key==='Escape')end()},t:0,on:false};const f=film;
 stage.classList.add('film');stage.insertAdjacentHTML('beforeend',`${welcome(who)}<button type="button">${G('Skip','छोड़ें','છોડો')}</button>`);const b=stage.lastChild;b.onclick=end;
 open();document.documentElement.classList.add('s3d-film');f.rest.forEach(e=>e.inert=true);b.focus({preventScroll:true});addEventListener('keydown',f.key);addEventListener('popstate',end);
 f.title=stage.querySelector('.s3w');
 f.go=()=>{if(f.on||film!==f)return;f.on=true;clearTimeout(f.t);f.t=setTimeout(end,((vid.duration||7)-vid.currentTime)*1000+READ+2500);play().catch(end)};
 if(vid.readyState>2)f.go();else f.t=setTimeout(end,WAIT)};
const soon=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(()=>{if(asks())ready()},{timeout:1500});
const _r=render;render=function(){const x=_r.apply(this,arguments);if(asks())soon();else if(!film&&stage&&!stage.classList.contains('out'))drop();return x};
if(document.readyState==='complete')soon();else addEventListener('load',soon)
})();
