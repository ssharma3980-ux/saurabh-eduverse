/* Saurabh Eduverse · Quest engine
   One quiz-adventure engine shared by the Quest games. Each game page sets
   window.QUEST = { id, cls, title, accent, tagline, theme, hero, goal, sources:[...] }
   and loads this file. Questions come from the site's own question banks in /data,
   so a fix to a question on the site also fixes it in the game. */
(function(){
'use strict';
const C=window.QUEST;
const $=s=>document.querySelector(s);
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* allow only simple formatting tags that the banks use */
const fmt=s=>esc(s).replace(/&lt;(\/?)(sup|sub|b|i|u|br)\s*\/?&gt;/gi,'<$1$2>').replace(/\n/g,'<br>');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const loaded={};
const loadScript=src=>loaded[src]||(loaded[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete loaded[src];no(new Error('load '+src))};document.head.appendChild(s)}));
const getGlobal=name=>{try{return new Function('return typeof '+name+'!=="undefined"?'+name+':null')()}catch(e){return null}};

/* ---------- theme ---------- */
const root=document.documentElement.style;
root.setProperty('--acc',C.accent);root.setProperty('--acc2',C.accent2||C.accent);
root.setProperty('--ink',C.ink||'#1b1030');root.setProperty('--bg1',C.bg[0]);
document.title=C.title+' · Saurabh Eduverse';

/* ---------- subjects / chapters ---------- */
/* SUBJ: [{name, chapters:[{key,title,count,load()}]}] */
const SUBJ=[];
const seedCache={};
function seedRows(src){
  if(seedCache[src.src])return Promise.resolve(seedCache[src.src]);
  return loadScript(src.src).then(()=>{
    const all=getGlobal(src.name)||[];
    const rows=all.filter(q=>q.cls===src.cls&&(!src.reviewed||q.status==='Teacher reviewed')&&Array.isArray(q.o)&&q.o.length>=2&&q.a!=null)
      .map(q=>({q:q.q,o:q.o,a:+q.a,ex:q.ex||'',subj:q.subj,chap:q.chap||'',diff:q.diff||''}));
    return seedCache[src.src]=rows;
  });
}
function pwRows(src,id){
  return loadScript(src.base+'q-'+id+'.js').then(()=>{
    const all=(window.PWQ&&window.PWQ[id])||[];
    const ch=src.chapters.find(c=>c[0]===id);
    return all.filter(r=>src.levels.includes(r[0])&&Array.isArray(r[2])&&r[2].length>=2)
      .map(r=>({q:r[1],o:r[2],a:+r[3],ex:r[4]||'',subj:src.subj,chap:ch?ch[1]:id,diff:'Level '+r[0]}));
  });
}
for(const src of C.sources){
  if(src.type==='seed'){
    for(const sb of src.subjects){
      SUBJ.push({name:sb.label||sb.name,icon:sb.icon||'📘',count:sb.count,chapters:sb.chapters.map(ch=>({key:ch[0],title:ch[0],count:ch[1],
        load:()=>seedRows(src).then(r=>r.filter(q=>q.subj===sb.name&&q.chap===ch[0]))})),
        loadAll:()=>seedRows(src).then(r=>r.filter(q=>q.subj===sb.name))});
    }
  }else if(src.type==='pw'){
    SUBJ.push({name:src.subj,icon:src.icon||'🔬',count:src.chapters.reduce((a,c)=>a+c[2],0),
      chapters:src.chapters.map(ch=>({key:ch[0],title:ch[1],count:ch[2],load:()=>pwRows(src,ch[0])})),
      loadAll(){const pick=shuffle(src.chapters).slice(0,4);return Promise.all(pick.map(c=>pwRows(src,c[0]))).then(a=>a.flat())}});
  }
}

/* ---------- state ---------- */
const ROUND=10;
let subj=store.get('q_'+C.id+'_subj',0);if(!SUBJ[subj])subj=0;
let chap='all',mode=store.get('q_'+C.id+'_mode','quest');
let Q=[],qi=0,lives=3,score=0,streak=0,bestStreak=0,right=0,answered=false,missed=[],tmr=null,tLeft=0,tMax=C.time||30;
let muted=store.get('q_mute',false);

/* ---------- sound (tiny synth, no files) ---------- */
let AC=null;
function beep(type){
  if(muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  const seq={ok:[[660,.08],[880,.12]],bad:[[220,.18],[160,.22]],win:[[523,.1],[659,.1],[784,.1],[1046,.25]],tick:[[900,.03]]}[type]||[];
  let t=AC.currentTime;for(const [f,d] of seq){const o=AC.createOscillator(),g=AC.createGain();o.type=type==='bad'?'sawtooth':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.9}}catch(e){}
}

/* ---------- background sky (canvas) ---------- */
const sky=$('#sky'),sx=sky.getContext('2d');let W=0,H=0,parts=[];
function size(){W=sky.width=innerWidth*devicePixelRatio;H=sky.height=innerHeight*devicePixelRatio;
  const n=Math.round(Math.min(90,innerWidth/12));parts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*2.2+.6)*devicePixelRatio*(C.particles==='bubbles'?3:C.particles==='leaves'?3.5:1),v:Math.random()*.4+.15,p:Math.random()*6.28}))}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function drawSky(t){
  const g=sx.createLinearGradient(0,0,0,H);C.bg.forEach((c,i)=>g.addColorStop(i/(C.bg.length-1),c));sx.fillStyle=g;sx.fillRect(0,0,W,H);
  for(const p of parts){
    if(!reduce){if(C.particles==='bubbles'){p.y-=p.v*devicePixelRatio;if(p.y<-20)p.y=H+20}else if(C.particles==='leaves'||C.particles==='kites'){p.y+=p.v*devicePixelRatio;p.x+=Math.sin(t/900+p.p)*.6;if(p.y>H+20)p.y=-20}}
    const tw=.5+.5*Math.sin(t/700+p.p);
    if(C.particles==='stars'){sx.fillStyle=`rgba(255,255,255,${.35+.6*tw})`;sx.beginPath();sx.arc(p.x,p.y,p.r,0,7);sx.fill()}
    else if(C.particles==='bubbles'){sx.strokeStyle=`rgba(255,255,255,${.25+.3*tw})`;sx.lineWidth=devicePixelRatio;sx.beginPath();sx.arc(p.x,p.y,p.r,0,7);sx.stroke()}
    else if(C.particles==='leaves'){sx.fillStyle=`rgba(${C.leaf||'170,255,140'},${.35+.35*tw})`;sx.beginPath();sx.ellipse(p.x,p.y,p.r,p.r*.5,Math.sin(t/800+p.p),0,7);sx.fill()}
    else{sx.fillStyle=`rgba(255,255,255,${.12+.2*tw})`;sx.beginPath();sx.ellipse(p.x,p.y,p.r*6,p.r*2.2,0,0,7);sx.fill()}
  }
}

/* ---------- quest track (canvas in the game screen) ---------- */
let tc,tx,heroPos=0,heroTarget=0,burst=[];
function drawTrack(t){
  if(!tc||!tc.offsetWidth)return;const w=tc.width=tc.offsetWidth*devicePixelRatio,h=tc.height=tc.offsetHeight*devicePixelRatio,d=devicePixelRatio;
  tx.clearRect(0,0,w,h);
  const N=Q.length||ROUND,pad=34*d,y=k=>h*.62+Math.sin(k*1.3+.4)*h*.17,xs=k=>pad+(w-2*pad)*k/N;
  tx.lineWidth=7*d;tx.lineCap='round';tx.strokeStyle='rgba(255,255,255,.25)';tx.setLineDash([2*d,14*d]);tx.beginPath();
  for(let k=0;k<=N;k+=.1){const X=xs(k),Y=y(k);k?tx.lineTo(X,Y):tx.moveTo(X,Y)}tx.stroke();tx.setLineDash([]);
  tx.strokeStyle=C.accent;tx.beginPath();for(let k=0;k<=heroPos;k+=.05){const X=xs(k),Y=y(k);k?tx.lineTo(X,Y):tx.moveTo(X,Y)}tx.stroke();
  tx.textAlign='center';tx.textBaseline='middle';
  for(let k=1;k<=N;k++){const done=k<=Math.floor(heroPos+.01);tx.font=(k===N?26:18)*d+'px "Noto Color Emoji",sans-serif';
    tx.globalAlpha=done?1:.55;tx.fillText(k===N?C.goal:(done?'⭐':'•'),xs(k),y(k)-(k===N?14*d:0))}
  tx.globalAlpha=1;
  if(!reduce)heroPos+=(heroTarget-heroPos)*.08;else heroPos=heroTarget;
  const bob=reduce?0:Math.sin(t/250)*4*d;tx.font=34*d+'px "Noto Color Emoji",sans-serif';tx.fillText(C.hero,xs(heroPos),y(heroPos)-16*d+bob);
  burst=burst.filter(b=>(b.life-=1)>0);for(const b of burst){b.x+=b.vx;b.y+=b.vy;b.vy+=.15*d;tx.globalAlpha=b.life/40;tx.fillStyle=b.c;tx.fillRect(b.x,b.y,5*d,5*d)}tx.globalAlpha=1;
}
function boom(){if(!tc)return;const d=devicePixelRatio,w=tc.offsetWidth*d,h=tc.offsetHeight*d;const X=34*d+(w-68*d)*heroTarget/(Q.length||ROUND),Y=h*.5;
  for(let i=0;i<26;i++)burst.push({x:X,y:Y,vx:(Math.random()-.5)*7*d,vy:-Math.random()*6*d,life:40,c:['#ffd166','#7dffd4','#ff7eb6',C.accent][i%4]})}
function loop(t){drawSky(t);drawTrack(t);requestAnimationFrame(loop)}

/* ---------- screens ---------- */
const app=$('#app');
function header(){return `<div class="top"><img src="../../../app/icons/logo-icon.jpg" alt="Saurabh Eduverse logo"><div class="brand">Saurabh Eduverse<small>Game Zone · Class ${C.cls}</small></div><span class="sp"></span>
  <button class="ibtn" id="mute" aria-pressed="${muted}" aria-label="Sound">${muted?'🔇':'🔊'}</button><a class="ibtn" href="../../index.html">← Games</a></div>`}
function bindTop(){$('#mute').onclick=()=>{muted=!muted;store.set('q_mute',muted);$('#mute').textContent=muted?'🔇':'🔊';$('#mute').setAttribute('aria-pressed',muted)}}

function start(){
  clearInterval(tmr);tc=null;
  const S=SUBJ[subj];const best=store.get('q_'+C.id+'_best',0);
  app.innerHTML=header()+`<main class="panel">
   <h1 class="title">${esc(C.title).replace(/(\S+)$/,'<span>$1</span>')}</h1>
   <p class="tag">${esc(C.tagline)}</p>
   <div class="lbl" id="lsub">Choose a subject</div>
   <div class="chips" role="group" aria-labelledby="lsub">${SUBJ.map((s,i)=>`<button class="chip" data-s="${i}" aria-pressed="${i===subj}">${s.icon} ${esc(s.name)}<small>${s.count}</small></button>`).join('')}</div>
   <label class="lbl" for="chap" style="display:block">Chapter</label>
   <select class="sel" id="chap"><option value="all">🎲 All chapters, mixed</option>${S.chapters.map(c=>`<option value="${esc(c.key)}" ${chap===c.key?'selected':''}>${esc(c.title)} (${c.count} ${c.count===1?'question':'questions'})</option>`).join('')}</select>
   <div class="lbl" id="lmode">Mode</div>
   <div class="modes" role="group" aria-labelledby="lmode">
     <button class="mode" data-m="quest" aria-pressed="${mode==='quest'}"><b>⚡ Quest</b><span>Up to ${ROUND} questions, 3 lives, ${tMax} seconds each</span></button>
     <button class="mode" data-m="calm" aria-pressed="${mode==='calm'}"><b>🌿 Calm practice</b><span>Up to ${ROUND} questions, no timer, no lives</span></button>
   </div>
   <button class="play" id="go">▶ Start the quest</button>
   <div class="best">${best?`🏆 Your best score: <b>${best}</b>`:'Answer fast and keep a streak going for bonus points.'}</div>
   <p class="note">Keys: 1 to 4 to answer · Enter for next. Questions come from the Saurabh Eduverse question bank.</p>
  </main>`;
  bindTop();
  app.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{subj=+b.dataset.s;chap='all';store.set('q_'+C.id+'_subj',subj);start()});
  app.querySelectorAll('.mode').forEach(b=>b.onclick=()=>{mode=b.dataset.m;store.set('q_'+C.id+'_mode',mode);app.querySelectorAll('.mode').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('#chap').onchange=e=>chap=e.target.value;
  $('#go').onclick=begin;
}

function begin(){
  const b=$('#go');b.disabled=true;b.textContent='Loading questions…';
  const S=SUBJ[subj];const c=S.chapters.find(x=>x.key===chap);
  (c?c.load():S.loadAll()).then(rows=>{
    if(!rows.length)throw new Error('empty');
    Q=shuffle(rows).slice(0,ROUND).map(q=>{const idx=shuffle(q.o.map((_,i)=>i));return {...q,o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a)}});
    qi=0;lives=mode==='quest'?3:0;score=0;streak=0;bestStreak=0;right=0;missed=[];heroPos=heroTarget=0;
    ask();
  }).catch(()=>{b.disabled=false;b.textContent='▶ Try again';
    const n=document.querySelector('.best');if(n)n.textContent='Could not load the questions. Check the connection and try again.'});
}

function ask(){
  answered=false;clearInterval(tmr);const q=Q[qi];
  app.innerHTML=header()+`<div class="hud" aria-live="polite">
     ${mode==='quest'?`<span class="hearts" aria-label="${lives} lives">${'❤️'.repeat(lives)}${'🖤'.repeat(3-lives)}</span>`:'<span class="pill">🌿 Calm</span>'}
     <span class="pill">⭐ ${score}</span><span class="pill">🔥 ${streak}</span><span class="sp"></span><span class="pill">${qi+1} / ${Q.length}</span></div>
   <div class="track"><canvas id="trk" aria-hidden="true"></canvas></div>
   ${mode==='quest'?'<div class="timer" id="tmr"><i></i></div>':''}
   <section class="qcard" id="card">
     <div class="qmeta">${esc(q.subj)}${q.chap?' · '+esc(q.chap):''}</div>
     <h2 class="qtext" id="qt">${fmt(q.q)}</h2>
     <div class="opts" role="group" aria-labelledby="qt">${q.o.map((o,i)=>`<button class="opt" data-i="${i}"><span class="k">${i+1}</span><span>${fmt(o)}</span></button>`).join('')}</div>
     <div id="after"></div>
   </section>`;
  bindTop();tc=$('#trk');tx=tc.getContext('2d');
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
  if(mode==='quest'){tLeft=tMax;const bar=$('#tmr');
    tmr=setInterval(()=>{tLeft-=.1;const f=Math.max(0,tLeft/tMax);bar.firstChild.style.transform=`scaleX(${f})`;bar.classList.toggle('low',f<.3);
      if(tLeft<=0){clearInterval(tmr);pick(-1)}},100)}
  const first=app.querySelector('.opt');if(first)first.focus({preventScroll:true});
}

function popText(t,c){const p=document.createElement('div');p.className='pop';p.style.color=c;p.textContent=t;document.body.appendChild(p);setTimeout(()=>p.remove(),950)}

function pick(i){
  if(answered)return;answered=true;clearInterval(tmr);const q=Q[qi];const ok=i===q.a;
  app.querySelectorAll('.opt').forEach(b=>{const k=+b.dataset.i;b.disabled=true;if(k===q.a)b.classList.add('right');else if(k===i)b.classList.add('wrong')});
  if(ok){right++;streak++;bestStreak=Math.max(bestStreak,streak);
    const bonus=mode==='quest'?Math.round(Math.max(0,tLeft)/tMax*50):0;const mult=streak>=5?3:streak>=3?2:1;const pts=(100+bonus)*mult;score+=pts;
    heroTarget=qi+1;boom();beep('ok');popText(mult>1?`+${pts} · ${mult}× streak!`:`+${pts}`,'#7dffd4')}
  else{streak=0;missed.push({q,i});if(mode==='quest')lives--;beep('bad');const card=$('#card');card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake');
    popText(i<0?'Time up!':'Not quite','#ffb3b3');heroTarget=qi+1}
  const last=qi+1>=Q.length||(mode==='quest'&&lives<=0);
  $('#after').innerHTML=`<div class="explain ${ok?'':'bad'}" role="status"><b class="h">${ok?'✅ Correct!':'❌ The answer is '+fmt(q.o[q.a])}</b>${q.ex?fmt(q.ex):''}</div>
    <button class="next" id="nx">${last?'See my result →':'Next question →'}</button>`;
  const hud=app.querySelector('.hud');if(hud)hud.innerHTML=`${mode==='quest'?`<span class="hearts" aria-label="${lives} lives">${'❤️'.repeat(Math.max(0,lives))}${'🖤'.repeat(3-Math.max(0,lives))}</span>`:'<span class="pill">🌿 Calm</span>'}<span class="pill">⭐ ${score}</span><span class="pill">🔥 ${streak}</span><span class="sp"></span><span class="pill">${qi+1} / ${Q.length}</span>`;
  const nx=$('#nx');nx.onclick=()=>{last?end():(qi++,ask())};nx.focus({preventScroll:true});
  nx.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});
}

function end(){
  clearInterval(tmr);tc=null;const n=Q.length,acc=Math.round(right/Math.max(1,qi+1)*100);
  const stars=right>=9?3:right>=7?2:right>=5?1:0;const best=store.get('q_'+C.id+'_best',0);const nb=score>best;if(nb)store.set('q_'+C.id+'_best',score);
  try{const p=JSON.parse(localStorage.getItem('eduPlays')||'{}');p[C.path]=(p[C.path]||0)+1;localStorage.setItem('eduPlays',JSON.stringify(p))}catch(e){}
  if(stars>=2)beep('win');
  const out=mode==='quest'&&lives<=0&&qi+1<n;
  app.innerHTML=header()+`<main class="panel end">
   <h2>${out?'Out of lives!':stars===3?'Champion! 🏆':stars===2?'Great run! 🎉':stars===1?'Good effort! 👍':'Keep practising! 💪'}</h2>
   <div class="stars" aria-label="${stars} of 3 stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
   <div class="stats"><div class="stat"><b>${score}</b><span>Score${nb?' · new best':''}</span></div><div class="stat"><b>${right}/${qi+1}</b><span>Correct · ${acc}%</span></div><div class="stat"><b>${bestStreak}</b><span>Best streak</span></div></div>
   ${missed.length?`<div class="lbl">Learn from the ones you missed</div><div class="review">${missed.map(m=>`<details><summary>${fmt(m.q.q)}</summary><p><b>Answer:</b> ${fmt(m.q.o[m.q.a])}${m.i>=0?` · <b>You chose:</b> ${fmt(m.q.o[m.i])}`:' · <b>Time ran out</b>'}</p>${m.q.ex?`<p>${fmt(m.q.ex)}</p>`:''}</details>`).join('')}</div>`:'<p style="text-align:center">You got every question right. Try another chapter!</p>'}
   <div class="row"><button class="play" id="again" style="margin:0">↻ Play again</button><button class="ibtn" id="menu">Change chapter</button><a class="ibtn" href="../../index.html">More games</a></div>
  </main>`;
  bindTop();$('#again').onclick=()=>{start();begin()};$('#menu').onclick=start;$('#again').focus({preventScroll:true});scrollTo(0,0);
}

addEventListener('keydown',e=>{
  if(e.target&&/SELECT|INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(!answered&&/^[1-4]$/.test(e.key)&&app.querySelector('.opt')){const b=app.querySelector(`.opt[data-i="${+e.key-1}"]`);if(b){e.preventDefault();pick(+e.key-1)}}
});
addEventListener('resize',size);size();requestAnimationFrame(loop);start();
})();
