/* Saurabh Eduverse · Free school tests (Olympiad practice, Skills diagnostic, Reading level, Study skills)
   Shared engine: language (English / Hindi, follows the site's language switch), paper runner with timer,
   answer review with misconception notes, Likert runner, report actions. Uses ../personality/pt.js for the
   certificate, confetti, WhatsApp and share helpers. */
(function(){
'use strict';
var TT=window.TT={};

/* ---------- language: ?lang=hi|en, else the site's own setting (localStorage se_lang, JSON) ---------- */
function readLang(){
 var m=/[?&]lang=(hi|en)\b/.exec(location.search||'');
 if(m){try{localStorage.setItem('se_lang',JSON.stringify(m[1]))}catch(e){}return m[1]}
 try{return JSON.parse(localStorage.getItem('se_lang'))==='hi'?'hi':'en'}catch(e){return 'en'}}
TT.lang=readLang();TT.hi=TT.lang==='hi';
TT.t=function(en,hi){return TT.hi&&hi!=null?hi:en};
try{document.documentElement.lang=TT.hi?'hi':'en'}catch(e){}
TT.setLang=function(l){try{localStorage.setItem('se_lang',JSON.stringify(l))}catch(e){}
 var u=location.pathname+(location.search||'').replace(/([?&])lang=(hi|en)&?/,'$1').replace(/[?&]$/,'')+(location.hash||'');location.href=u};
TT.langBtn=function(){return '<button id="ttLang" type="button" title="'+TT.t('Switch to Hindi','Switch to English')+'">'+(TT.hi?'English':'हिन्दी')+'</button>'};
TT.bindLang=function(){var b=document.getElementById('ttLang');if(b)b.onclick=function(){TT.setLang(TT.hi?'en':'hi')}};

/* ---------- helpers ---------- */
TT.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var esc=TT.esc;
TT.shuf=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a};
TT.load=function(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=function(){res()};s.onerror=function(){rej(new Error('load '+src))};document.head.appendChild(s)})};
TT.get=function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
TT.set=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
TT.date=function(){return new Date().toLocaleDateString(TT.hi?'hi-IN':'en-IN',{day:'numeric',month:'long',year:'numeric'})};
TT.hist=function(key,rec){var h=TT.get(key,[]);rec.d=new Date().toLocaleDateString('en-IN');rec.lang=TT.lang;h.push(rec);TT.set(key,h.slice(-20));return h};
TT.fmt=function(s){var m=Math.floor(s/60),x=s%60;return m+':'+(x<10?'0':'')+x};
TT.pct=function(c,n){return n?Math.round(c/n*100):0};
TT.err=function(app){app.innerHTML='<div class="card"><h3>'+TT.t('Could not load the questions','प्रश्न लोड नहीं हो सके')+'</h3><p class="dim">'+TT.t('Please check your internet connection and try again.','कृपया अपना इंटरनेट कनेक्शन जाँचें और फिर से कोशिश करें।')+'</p><div class="row"><button class="btn" onclick="location.reload()">'+TT.t('Try again','फिर से कोशिश करें')+'</button></div></div>'};

/* ---------- name field (kept on this device only) ---------- */
TT.nameField=function(){return '<label class="l" for="ttNm">'+TT.t('Your name','आपका नाम')+'</label><input class="in" id="ttNm" maxlength="40" placeholder="'+TT.t('Type your name','अपना नाम लिखें')+'" value="'+esc(TT.get('se_pt_name',''))+'">'};
TT.nameVal=function(){var e=document.getElementById('ttNm');var n=e?e.value.trim():'';TT.set('se_pt_name',n);return n};
TT.privacy=function(){return '<p class="dim small" style="margin:12px 0 0">🔒 '+TT.t('Your name stays on this device and is never sent. To make these tests better for Indian students, your answers are saved anonymously (class and answers only).','आपका नाम इसी डिवाइस पर रहता है और कभी भेजा नहीं जाता। भारतीय विद्यार्थियों के लिए इन टेस्टों को बेहतर बनाने हेतु आपके उत्तर बिना नाम के सेव किए जाते हैं (केवल कक्षा और उत्तर)।')+'</p>'};
/* ---------- anonymous result saving (same server store as the personality tests; never the name) ---------- */
TT.saveMC=function(test,res,o){try{if(!window.PT||!PT.save||!PT.hid)return;var its=res.items||[],ans=res.ans||[],ok=0,an=0;
 var items=its.map(function(x,i){var a=ans[i],r={id:PT.hid((x.q||'')+'|'+(x.o||[]).slice().sort().join('|')),s:String(o.s||x.sec||'').slice(0,12),ok:a===x.a?1:0,q:String(x.q||'').slice(0,160),ac:String((x.o||[])[x.a]||'').slice(0,40)};
  if(a!=null){an++;r.c=String(x.o[a]).slice(0,40)}if(a===x.a)ok++;return r});
 var V=PT.validity?PT.validity({n:its.length,answered:an,correct:ok,k:4,secs:res.secs}):{ok:true,why:[]};
 PT.save({test:test,v:1,age:0,cls:o.cls==null?'':String(o.cls),form:String(o.form||'').slice(0,12),lang:TT.lang,secs:res.secs,valid:V.ok,flags:V.why||[],scores:o.scores||{},metrics:o.metrics||[],items:items})}catch(e){}};
TT.saveLik=function(test,items,ans,o){try{if(!window.PT||!PT.save||!PT.hid)return;var top=(o.top==null?4:o.top);
 var V=PT.style?PT.style(ans,null,top):{ok:true,why:[]};
 PT.save({test:test,v:1,age:0,cls:o.cls==null?'':String(o.cls),form:String(o.form||'').slice(0,12),lang:TT.lang,secs:o.secs,valid:V.ok,flags:V.why||[],scores:o.scores||{},metrics:o.metrics||[],
  items:items.map(function(it,i){var v=ans[i];return{id:PT.hid(it.q||''),s:String(it.k||'').slice(0,12),v:it.r?top-v:v,rev:it.r?1:0,q:String(it.q||'').slice(0,160)}})})}catch(e){}};

/* ---------- multiple-choice paper runner ----------
   o = {app, items:[{q,o,a,ex,t,m?,sec,mk?,passage?}], secs:{key:{n,ico}}, order:[sec keys], minutes, onDone(res)}
   Options are shuffled per item; answers are stored as the ORIGINAL option index. */
TT.paper=function(o){
 var items=o.items.map(function(it){var x={};for(var k in it)x[k]=it[k];x.ord=TT.shuf([0,1,2,3]);return x});
 var N=items.length,i=0,ans=new Array(N),t0=Date.now(),left=o.minutes?o.minutes*60:0,tick=null,done=false;
 function finish(timeUp){if(done)return;done=true;clearInterval(tick);o.onDone({items:items,ans:ans,secs:Math.round((Date.now()-t0)/1000),timeUp:!!timeUp})}
 if(left){tick=setInterval(function(){left--;var e=document.getElementById('ttTm');if(e){e.textContent='⏱ '+TT.fmt(Math.max(0,left));if(left<=60)e.classList.add('low')}if(left<=0){TT.toast(TT.t('Time is up. Your paper has been submitted.','समय समाप्त। आपका पेपर जमा कर दिया गया है।'));finish(true)}},1000)}
 function show(){var it=items[i],sec=o.secs&&o.secs[it.sec],answered=ans.filter(function(v){return v!=null}).length;
  var secIdx=o.order?o.order.indexOf(it.sec):-1;
  var h='<div class="card qanim"><div class="tt-bar"><span class="tt-sec">'+(sec?sec.ico+' '+esc(sec.n):'')+(it.mk?' · <b>'+it.mk+' '+TT.t(it.mk>1?'marks':'mark',it.mk>1?'अंक':'अंक')+'</b>':'')+'</span>'+(o.minutes?'<span class="tt-tm" id="ttTm">⏱ '+TT.fmt(left)+'</span>':'')+'</div>'+
   '<div class="bar"><i style="width:'+Math.round(answered/N*100)+'%"></i></div>'+
   '<div class="qhead" style="margin-top:10px"><span>'+TT.t('Question','प्रश्न')+' '+(i+1)+' / '+N+'</span><span class="dim small">'+answered+' '+TT.t('answered','उत्तर दिए')+'</span></div>'+
   (it.passage?'<details class="tt-pass" open><summary>📖 '+esc(it.passage.title)+'</summary><div class="tt-ptext">'+esc(it.passage.text)+'</div></details>':'')+
   '<div class="qtext tt-q">'+esc(it.q)+'</div><div class="opts">'+it.ord.map(function(oi,k){return '<button class="opt'+(ans[i]===oi?' sel':'')+'" data-o="'+oi+'"><span class="L">'+'ABCD'[k]+'</span><span>'+esc(it.o[oi])+'</span></button>'}).join('')+'</div>'+
   '<div class="row"><button class="btn s" id="ttPrev" '+(i?'':'disabled')+'>← '+TT.t('Back','पीछे')+'</button>'+(i<N-1?'<button class="btn s" id="ttNext">'+TT.t('Next','आगे')+' →</button>':'')+'<button class="btn" id="ttSub">'+TT.t('Submit paper','पेपर जमा करें')+'</button></div>'+
   '<div class="tt-pal">'+items.map(function(x,k){return '<button data-j="'+k+'" class="'+(k===i?'cur ':'')+(ans[k]!=null?'ok':'')+'">'+(k+1)+'</button>'}).join('')+'</div></div>';
  o.app.innerHTML=h;
  [].forEach.call(o.app.querySelectorAll('.opt'),function(b){b.onclick=function(){ans[i]=+b.dataset.o;if(i<N-1){i++;setTimeout(show,160)}else show()}});
  [].forEach.call(o.app.querySelectorAll('.tt-pal button'),function(b){b.onclick=function(){i=+b.dataset.j;show()}});
  document.getElementById('ttPrev').onclick=function(){if(i){i--;show()}};
  var nx=document.getElementById('ttNext');if(nx)nx.onclick=function(){i++;show()};
  document.getElementById('ttSub').onclick=function(){var un=N-ans.filter(function(v){return v!=null}).length;
   if(un&&!confirm(TT.t(un+' question(s) are not answered. Submit anyway?',un+' प्रश्नों के उत्तर नहीं दिए गए हैं। फिर भी जमा करें?')))return;finish(false)};
  window.scrollTo(0,0)}
 show();return{stop:function(){done=true;clearInterval(tick)}}};

/* ---------- answer review ---------- */
TT.review=function(items,ans,o){o=o||{};var wrongOnly=!!o.wrongOnly;
 var rows=items.map(function(it,i){var a=ans[i],ok=a===it.a;if(wrongOnly&&ok)return '';
  var your=a==null?TT.t('Not answered','उत्तर नहीं दिया'):it.o[a];
  return '<div class="rev"><div class="qq">'+(i+1)+'. '+(ok?'✅':'❌')+' '+esc(it.q)+'</div>'+
   '<div class="aa">'+TT.t('Your answer','आपका उत्तर')+': <b>'+esc(your)+'</b>'+(ok?'':' · '+TT.t('Correct answer','सही उत्तर')+': <b style="color:var(--ok)">'+esc(it.o[it.a])+'</b>')+'</div>'+
   (!ok&&a!=null&&it.m&&it.m[a]?'<div class="aa tt-mis">💡 '+esc(it.m[a])+'</div>':'')+
   '<div class="aa dim">'+esc(it.ex)+'</div></div>'}).join('');
 return rows||'<p class="dim">'+TT.t('No wrong answers. Excellent!','कोई गलत उत्तर नहीं। बहुत बढ़िया!')+'</p>'};

/* ---------- Likert runner (one statement per screen) ---------- */
TT.likert=function(o){var i=0,ans=[],N=o.items.length;
 function show(){var it=o.items[i],c=o.color?o.color(it):'var(--a2)';
  o.app.innerHTML='<div class="card qanim"><div class="qhead"><span class="eye" style="color:'+c+'">'+esc(o.groupName?o.groupName(it):'')+'</span><span class="dim small">'+(i+1)+' / '+N+'</span></div><div class="bar"><i style="width:'+Math.round(i/N*100)+'%"></i></div>'+
   '<div class="tt-lq">'+esc(it.q)+'</div><div class="tt-lk" style="grid-template-columns:repeat('+o.scale.length+',1fr)">'+o.scale.map(function(s,k){return '<button class="lkb'+(ans[i]===k?' on':'')+'" data-k="'+k+'" style="--c:'+c+'"><span>'+s[0]+'</span>'+esc(s[1])+'</button>'}).join('')+'</div>'+
   '<div class="row"><button class="btn s" id="ttLb" '+(i?'':'disabled')+'>← '+TT.t('Back','पीछे')+'</button>'+(i===N-1&&ans[i]!=null?'<button class="btn" id="ttLf">'+TT.t('See my report','मेरी रिपोर्ट देखें')+' →</button>':'')+'</div></div>';
  [].forEach.call(o.app.querySelectorAll('.lkb'),function(b){b.onclick=function(){ans[i]=+b.dataset.k;if(i<N-1){i++;setTimeout(show,170)}else show()}});
  document.getElementById('ttLb').onclick=function(){if(i){i--;show()}};var f=document.getElementById('ttLf');if(f)f.onclick=function(){o.onDone(ans)};window.scrollTo(0,0)}
 show()};

/* ---------- report actions: certificate, WhatsApp to parents, print, share, retake ---------- */
TT.actions=function(){return '<div class="card noprint" style="margin-top:14px;text-align:center"><p class="eye">'+TT.t('Save and share','सहेजें और साझा करें')+'</p><h3 style="margin:6px 0 12px">'+TT.t('Keep this report','यह रिपोर्ट रखें')+'</h3><div class="row" style="margin-top:0">'+
 '<button class="btn" id="ttCert">🏅 '+TT.t('Get certificate','प्रमाणपत्र लें')+'</button><button class="btn s" id="ttWa" style="background:#128C7E;border-color:#128C7E">💬 '+TT.t('Send to parents','माता-पिता को भेजें')+'</button><button class="btn s" id="ttPr">🖨️ '+TT.t('Print / PDF','प्रिंट / PDF')+'</button><button class="btn s" id="ttSh">📤 '+TT.t('Share','साझा करें')+'</button><button class="btn s" id="ttRe">↻ '+TT.t('Try again','फिर से दें')+'</button></div>'+
 '<p class="dim small" style="margin:10px 0 0">'+TT.t('"Send to parents" opens WhatsApp with a short report; choose the chat and press send.','"माता-पिता को भेजें" दबाने पर WhatsApp में छोटी रिपोर्ट खुलेगी; चैट चुनकर भेजें।')+'</p></div>'};
TT.bindActions=function(o){var $=function(i){return document.getElementById(i)},P=window.PT||{};
 if($('ttCert'))$('ttCert').onclick=function(){if(P.cert)P.cert(o.cert);else TT.toast('…')};
 if($('ttWa'))$('ttWa').onclick=function(){window.open('https://wa.me/?text='+encodeURIComponent(o.wa),'_blank','noopener')};
 if($('ttPr'))$('ttPr').onclick=function(){window.print()};
 if($('ttSh'))$('ttSh').onclick=function(){if(navigator.share)navigator.share({title:'Saurabh Eduverse',text:o.share,url:o.url}).catch(function(){});else window.open('https://wa.me/?text='+encodeURIComponent(o.share+' '+o.url),'_blank','noopener')};
 if($('ttRe'))$('ttRe').onclick=o.retake};
TT.toast=function(m){if(window.PT&&PT.toast)return PT.toast(m);alert(m)};
TT.confetti=function(c){if(window.PT&&PT.confetti)PT.confetti(c)};

/* ---------- level helpers ---------- */
TT.ring=function(p,label){return '<div class="ring" style="--p:'+p+'"><div><div><div class="big grad">'+p+'%</div><div class="dim small">'+esc(label||'')+'</div></div></div></div>'};
TT.bars=function(rows){return rows.map(function(r){return '<div class="tt-row"><span>'+esc(r.n)+'</span><div class="bar"><i style="width:'+r.p+'%;background:'+(r.c||'')+'"></i></div><b>'+esc(r.v)+'</b></div>'}).join('')};
})();
