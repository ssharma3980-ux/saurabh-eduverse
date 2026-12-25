/* Class 10 Maths Practice Book (275 MCQs): Practice tile + Live Quiz question source.
   Data: practice/class10-maths-book/mb10-data.js (window.MB10), loaded only when needed.
   Added 2026-12-19. To remove: delete the <script src="assets/app/mb10-hook.js"> line in index.html. */
(function(){
if(typeof V==='undefined'||typeof LQ==='undefined')return;
var DATA='practice/class10-maths-book/mb10-data.js?v=1',PAGE='practice/class10-maths-book/',TT='Class 10 Maths';
var hi=function(){try{return store.get('lang','en')==='hi'}catch(e){return false}};
var _ld=null;
function mbLoad(){if(window.MB10)return Promise.resolve();if(_ld)return _ld;
 _ld=new Promise(function(res,rej){var s=document.createElement('script');s.src=DATA;s.onload=res;s.onerror=function(){_ld=null;rej()};document.head.appendChild(s)}).then(function(){if(view==='live')render()},function(){LQ.mbErr=1;if(view==='live')render()});return _ld}

/* ---------- Practice: tile ---------- */
var _pv=V.practice;V.practice=function(){var h=_pv.apply(this,arguments);if(typeof pf!=='undefined'&&pf.mode==='exam')return h;var H=hi();
 var tile='<a class="card tile" style="--c:#C9962B;text-decoration:none;color:inherit" href="'+PAGE+'"><div class="ico">📐</div><div><p class="eye" style="color:#C9962B">'+(H?'कक्षा 10 · गणित':'Class 10 · Maths')+'</p><h3>'+(H?'गणित अभ्यास पुस्तिका':'Maths Practice Book')+'</h3></div><p class="dim small">'+(H?'275 MCQ · 13 अध्याय · हल सहित':'275 MCQs · 13 chapters · worked answers')+'</p></a>';
 var g='<div class="grid" style="margin-bottom:16px">';
 return h.indexOf(g)>=0?h.replace(g,g+tile):'<div class="grid" style="margin-bottom:16px">'+tile+'</div>'+h};

/* ---------- Live Quiz: source ---------- */
function chosen(){var c=LQ.set.mbCh;return c&&c.length?c:null}
function pool(){if(!window.MB10)return[];var D=MB10,c=chosen();
 return D.q.filter(function(q){return !c||c.indexOf(D.topics[q.t-1].ch)>=0}).map(function(q){var t=D.topics[q.t-1];
  return {q:String(q.lt||q.q).replace(/\n/g,'<br>'),o:q.o.slice(),a:q.a,ex:q.x+' 📘 Ch '+t.ch+' · '+t.t,cls:'Class 10',subj:'Maths'}})}
var _src=lqSrc;lqSrc=function(){if(LQ.set.src==='mb10'){mbLoad();return {cls:[],sub:[],pool:pool()}}return _src()};
var _set=lqSet;lqSet=function(k,v){if(k==='src'&&v!=='mb10'&&LQ.set.cls===TT)LQ.set.cls='';return _set.apply(this,arguments)};
var _host=lqHost;lqHost=function(){var s=LQ.set;if(s.src!=='mb10')return _host.apply(this,arguments);
 s.cls=TT;var full={};pool().forEach(function(q){full[lqClean(q.q).slice(0,600)+'|'+q.o.join('|')]=lqClean(q.ex)});
 var keep=window.shuffle,pr;if(!s.mbMix)window.shuffle=function(a){return a.slice()};
 try{pr=_host.apply(this,arguments)}finally{window.shuffle=keep}
 /* Live Quiz trims explanations to 300 characters; put the full worked answer back */
 (LQ.qs||[]).forEach(function(q){var f=full[q.q+'|'+q.o.join('|')];if(f)q.ex=f});
 return pr};
window.mbCh=function(c){var a=LQ.set.mbCh=LQ.set.mbCh||[];if(c===0)LQ.set.mbCh=[];else{var i=a.indexOf(c);i<0?a.push(c):a.splice(i,1)}render()};
function extra(){var s=LQ.set,c=chosen();
 if(!window.MB10)return '<div class="lq2msg">'+(LQ.mbErr?'⚠️ Could not load the Maths Practice Book. Check the internet connection and pick it again.':'⏳ Loading the Class 10 Maths Practice Book…')+'</div>';
 var D=MB10;var chip=function(on,cl,txt,n){return '<button class="lq2chip'+(on?' on':'')+'" onclick="'+cl+'">'+txt+(n!=null?' <small>'+n+'</small>':'')+'</button>'};
 return '<h4 class="lq2h">Chapters</h4><div class="lq2chips">'+chip(!c,'mbCh(0)','All 13 chapters',D.q.length)+D.ch.map(function(nm,i){var n=D.q.filter(function(q){return D.topics[q.t-1].ch===i+1}).length;return chip(c&&c.indexOf(i+1)>=0,'mbCh('+(i+1)+')',(i+1)+'. '+nm,n)}).join('')+'</div>'+
  '<label class="chk" style="display:flex;gap:8px;align-items:center;margin-top:12px"><input type="checkbox" '+(s.mbMix?'checked':'')+' onchange="LQ.set.mbMix=this.checked;render()"> Shuffle the questions (otherwise they come in book order, chapter by chapter)</label>'+
  '<p class="dim small" style="margin-top:6px">All questions are 4-option MCQs with the answer and a worked explanation shown after each question. For the 5 graph questions (Topic 07) the graph is described in words, because Live Quiz screens show text only.</p>'}
var _lv=V.live;V.live=function(){var h=_lv.apply(this,arguments);if(LQ.v!=='setup')return h;var s=LQ.set,on=s.src==='mb10';
 var card='<button class="lq2src'+(on?' on':'')+'" onclick="lqSet(\'src\',\'mb10\')"><span class="lq2ic">📐</span><div><b>Class 10 Maths Book</b><small>275 MCQs · 13 chapters</small></div><i class="lq2chk"></i></button>';
 h=h.replace(/(<div class="lq2srcs">[\s\S]*?<\/button>)(<\/div>)/,function(m,a,b){return a+card+b});
 if(!on)return h;
 h=h.replace('<button class="lq2src on" onclick="lqSet(\'src\',\'school\')"','<button class="lq2src" onclick="lqSet(\'src\',\'school\')"');
 h=h.replace(/<div class="lq2grid">[\s\S]*?<\/select><\/label><\/div>/,extra());
 h=h.replace(/<h4 class="lq2h">Question level<\/h4>[\s\S]*?(?=<h4 class="lq2h">Game mode<\/h4>)/,'');
 h=h.replace(/(<option[^>]*>100<\/option>)/,function(m){return m+[150,200,275].map(function(n){return '<option'+(s.n===n?' selected':'')+'>'+n+'</option>'}).join('')});
 return h};
/* deep link from the practice page: ?go=live&lq=mb10[&ch=N] */
try{var p=new URLSearchParams(location.search);if(p.get('lq')==='mb10'){LQ.v='setup';LQ.set.src='mb10';var c=+p.get('ch');LQ.set.mbCh=c>=1&&c<=13?[c]:[];if(!p.get('go'))setTimeout(function(){go('live')},0);mbLoad()}}catch(e){}
if(typeof view!=='undefined'&&(view==='live'||view==='practice'))render();
})();
