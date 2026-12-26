/* Saurabh Eduverse: the opening. The first question stands in front of a 3D school; the answer walks the visitor in, like the start of a film,
   to a room that suits them, and their home page opens from its board. The home page is ready underneath the whole time.
   The picture in /school shows at once. The 3D school (school-3d.js) comes after it, and only where it can run well: not with reduced motion,
   data saving, a very slow network or a small device. There the page simply opens. Skip, Escape and Back end the film. Loads after who.js. */
(function(){
if(!window.HOME||!HOME.kit)return;
const MS=6800,WAIT=2500,src=document.getElementById('s3dSrc'),force=window.S3D_FORCE;
const G=(en,hi,gu)=>({hi,gu})[store.get('lang','en')]||en;
let api=null,off=false,busy=false,stage=null,film=null;
const asks=()=>!!document.querySelector('#app .wh-start');
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const can=()=>{if(off||calm()||!src)return false;if(force)return true;const n=navigator,c=n.connection||{};return !!window.WebGL2RenderingContext&&!c.saveData&&!/2g/.test(c.effectiveType||'')&&!(n.deviceMemory<2)&&!(n.hardwareConcurrency<4)};
const drop=()=>{const a=api,s=stage;api=stage=null;if(a)a.stop();if(s)s.remove()};
const weak=()=>{off=true;if(!film)drop()};
function ready(){if(api||busy||!can())return;busy=true;
 if(!stage){stage=document.createElement('div');stage.id='s3d';stage.innerHTML='<canvas aria-hidden="true"></canvas>';document.body.prepend(stage)}
 import(src.href).then(m=>{busy=false;if(!stage||(!film&&!asks()))return drop();api=m.make(stage.firstChild,{force,weak});api.start();stage.classList.add('on');if(film)film.go()}).catch(()=>{busy=false;weak()})}
function end(){const f=film;if(!f)return;film=null;clearTimeout(f.t);removeEventListener('keydown',f.key);removeEventListener('popstate',end);f.rest.forEach(e=>e.inert=false);document.documentElement.classList.remove('s3d-film');
 const app=document.getElementById('app');app.tabIndex=-1;app.focus({preventScroll:true});if(stage)stage.classList.add('out');setTimeout(()=>{if(!film)drop()},750)}
HOME.film=(who,open)=>{if(film)return;if(!can()||!stage)return open();
 film={rest:[...document.querySelectorAll('body>header,body>.wrap,body>footer,body>.bnav')],key:e=>{if(e.key==='Escape')end()},t:0};const f=film;
 stage.classList.add('film');stage.insertAdjacentHTML('beforeend',`<button type="button">${G('Skip','छोड़ें','છોડો')}</button>`);const b=stage.lastChild;b.onclick=end;
 open();document.documentElement.classList.add('s3d-film');f.rest.forEach(e=>e.inert=true);b.focus({preventScroll:true});addEventListener('keydown',f.key);addEventListener('popstate',end);
 const h=document.querySelector('#app h1'),big={teacher:G('Teacher','शिक्षक','શિક્ષક'),guest:G('Welcome','स्वागत है','સ્વાગત છે')}[who]||(h?h.textContent:'');
 f.go=()=>{clearTimeout(f.t);f.t=setTimeout(end,MS+2500);try{api.play(who,big,MS,end)}catch(e){off=true;end()}};
 if(api)f.go();else f.t=setTimeout(end,WAIT)};
const soon=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(()=>{if(asks())ready()},{timeout:1500});
const _r=render;render=function(){const x=_r.apply(this,arguments);if(asks())soon();else if(!film&&stage&&!stage.classList.contains('out'))drop();return x};
if(document.readyState==='complete')soon();else addEventListener('load',soon)
})();
