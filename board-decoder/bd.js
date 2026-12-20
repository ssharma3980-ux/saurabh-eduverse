/* Board Decoder (Class 10 CBSE). One script for the hub page and the five subject pages.
   Content goes in board-decoder/data/<subject>.js (format in board-decoder/README.md). English by default, Hindi when se_lang = "hi". */
(function(){
var SUBJ=[
 {id:'science',ic:'🔬',c:'#2563eb',en:'Science',hi:'विज्ञान'},
 {id:'maths',ic:'📐',c:'#7c3aed',en:'Maths',hi:'गणित'},
 {id:'social-science',ic:'🌏',c:'#0f766e',en:'Social Science',hi:'सामाजिक विज्ञान'},
 {id:'english',ic:'📖',c:'#c2410c',en:'English',hi:'अंग्रेज़ी'},
 {id:'hindi',ic:'✍️',c:'#be123c',en:'Hindi',hi:'हिंदी'}];
var WORLDS=[
 {id:'m1',mk:'1',c:'#2563eb',en:['1-Mark World','MCQ and Assertion-Reason'],hi:['1 अंक की दुनिया','बहुविकल्पीय और अभिकथन-कारण']},
 {id:'m2',mk:'2',c:'#0891b2',en:['2-Mark World','Very short answer'],hi:['2 अंक की दुनिया','अति लघु उत्तरीय']},
 {id:'m3',mk:'3',c:'#16a34a',en:['3-Mark World','Short answer'],hi:['3 अंक की दुनिया','लघु उत्तरीय']},
 {id:'m5',mk:'5',c:'#c2410c',en:['5-Mark World','Long answer'],hi:['5 अंक की दुनिया','दीर्घ उत्तरीय']},
 {id:'case4',mk:'4',c:'#7c3aed',en:['4-Mark Case-Based World','Case study and source-based'],hi:['4 अंक केस आधारित दुनिया','केस अध्ययन और स्रोत आधारित']},
 {id:'papers',mk:'80',c:'#b45309',en:['5 Model Papers','80 marks each, full board pattern'],hi:['5 मॉडल पेपर','प्रत्येक 80 अंक, पूरा बोर्ड पैटर्न']}];
var T={
 en:{lang:'हिन्दी',home:'Home',hub:'Board Decoder',eye:'Class 10 · CBSE Board Exam 2027',
  hubP:'Ten years of CBSE Class 10 board papers and the 2026-27 sample paper, decoded subject by subject and mark by mark.',
  sigT:'A priority signal, not a prediction',sigP:'Board Decoder shows which questions and topics deserve your time first. It is a priority signal for preparation, never a guaranteed prediction of the board paper. Study the full NCERT syllabus.',
  pick:'Choose your subject',worldsN:'6 worlds',open:'Open',howT:'How Board Decoder works',
  s1:['Read','CBSE board papers from the last 10 years, every subject.'],s2:['Match','Each question checked against the 2026-27 sample paper pattern.'],s3:['Decode','Questions grouped by marks, with answers, reasons and similar practice.'],
  subP:'Pick a world by marks. Each world fills up as the analysis of past board papers is finished.',
  soonT:'Content coming soon',soonP:'This world is being built from the paper analysis. Questions will appear here step by step.',
  skT:'How each question will look',q:'Question',o:'4 options',a:'Answer',w:'Why it is correct',cn:'Concept',sup:'5 supplementary questions',sim:'5 similar guess-style questions',
  showA:'Show answer',ans:'Answer',why:'Why it is correct',con:'Concept',supT:'Supplementary questions',simT:'Similar guess-style questions',
  paper:'Model Paper',pSoon:'Coming soon',pOpen:'Open paper',marks:'80 marks',wm:'Every paper will carry the Saurabh Eduverse watermark.',
  others:'Other subjects',qs:'questions',ch:'Chapter',sigH:'High priority',sigM:'Medium priority',pickCh:'Choose a chapter',loading:'Loading questions…',failed:'Could not load these questions. Check your connection and tap the chapter again.',more:'More chapters coming soon',mainQ:'main questions',inAll:'in all with practice'},
 hi:{lang:'English',home:'होम',hub:'बोर्ड डिकोडर',eye:'कक्षा 10 · सीबीएसई बोर्ड परीक्षा 2027',
  hubP:'सीबीएसई कक्षा 10 के पिछले दस साल के बोर्ड पेपर और 2026-27 का सैंपल पेपर, हर विषय और हर अंक के हिसाब से डिकोड।',
  sigT:'तैयारी का संकेत, भविष्यवाणी नहीं',sigP:'बोर्ड डिकोडर बताता है कि किन सवालों और टॉपिक पर पहले समय देना चाहिए। यह तैयारी के लिए प्राथमिकता का संकेत है, बोर्ड पेपर की पक्की भविष्यवाणी नहीं। पूरा NCERT सिलेबस ज़रूर पढ़ें।',
  pick:'अपना विषय चुनें',worldsN:'6 दुनिया',open:'खोलें',howT:'बोर्ड डिकोडर कैसे काम करता है',
  s1:['पढ़ना','हर विषय के पिछले 10 साल के सीबीएसई बोर्ड पेपर।'],s2:['मिलान','हर सवाल को 2026-27 के सैंपल पेपर के पैटर्न से जाँचा गया।'],s3:['डिकोड','अंकों के हिसाब से सवाल, उत्तर, कारण और मिलते-जुलते अभ्यास के साथ।'],
  subP:'अंकों के हिसाब से एक दुनिया चुनें। पुराने बोर्ड पेपरों का विश्लेषण पूरा होते ही हर दुनिया भरती जाएगी।',
  soonT:'सामग्री जल्द आ रही है',soonP:'यह दुनिया पेपर विश्लेषण से बन रही है। सवाल यहाँ धीरे-धीरे जुड़ेंगे।',
  skT:'हर सवाल ऐसा दिखेगा',q:'प्रश्न',o:'4 विकल्प',a:'उत्तर',w:'यह सही क्यों है',cn:'अवधारणा',sup:'5 पूरक प्रश्न',sim:'5 मिलते-जुलते संभावित प्रश्न',
  showA:'उत्तर देखें',ans:'उत्तर',why:'यह सही क्यों है',con:'अवधारणा',supT:'पूरक प्रश्न',simT:'मिलते-जुलते संभावित प्रश्न',
  paper:'मॉडल पेपर',pSoon:'जल्द आ रहा है',pOpen:'पेपर खोलें',marks:'80 अंक',wm:'हर पेपर पर Saurabh Eduverse का वॉटरमार्क होगा।',
  others:'दूसरे विषय',qs:'प्रश्न',ch:'अध्याय',sigH:'उच्च प्राथमिकता',sigM:'मध्यम प्राथमिकता',pickCh:'अध्याय चुनें',loading:'सवाल लोड हो रहे हैं…',failed:'सवाल लोड नहीं हुए। इंटरनेट देखें और अध्याय पर फिर टैप करें।',more:'और अध्याय जल्द आ रहे हैं',mainQ:'मुख्य प्रश्न',inAll:'अभ्यास सहित कुल'}};
var hi=false;try{hi=JSON.parse(localStorage.getItem('se_lang')||'""')==='hi'}catch(e){}
var L=function(){return hi?'hi':'en'},t=function(k){return T[L()][k]};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var B=document.body,page=B.getAttribute('data-page'),sid=B.getAttribute('data-subj'),root=page==='hub'?'../':'../../',bd=page==='hub'?'':'../';
var S=SUBJ.filter(function(s){return s.id===sid})[0];
var data=null,hp=(location.hash||'').slice(1).split('/'),cur=hp[0]||'',curCh=hp[1]||'',CH=window.BD_CH=window.BD_CH||{},chErr={};
function head(){
 var title=page==='hub'?t('hub'):(S[L()]+' · '+t('hub'));
 document.title=(page==='hub'?'Board Decoder · Class 10 CBSE':S.en+' · Board Decoder · Class 10 CBSE')+' · Saurabh Eduverse';
 document.documentElement.lang=L();
 return '<header class="bd-hd"><div class="hw"><div class="bd-top"><a class="brand" href="'+root+'"><img src="'+root+'app/icons/logo-icon.jpg" alt="Saurabh Eduverse logo" width="40" height="40">Saurabh Eduverse</a><button class="bd-lang" type="button" id="bdLang">'+t('lang')+'</button></div>'+
  '<p class="crumb"><a href="'+root+'">'+t('home')+'</a> › '+(page==='hub'?esc(t('hub')):'<a href="'+bd+'">'+esc(t('hub'))+'</a> › '+esc(S[L()]))+'</p>'+
  '<p class="eye">'+esc(t('eye'))+'</p><h1>'+esc(title)+'</h1><p>'+esc(page==='hub'?t('hubP'):t('subP'))+'</p></div></header>';
}
function sig(){return '<div class="sig"><span aria-hidden="true">🎯</span><div><b>'+esc(t('sigT'))+'</b>'+esc(t('sigP'))+'</div></div>'}
function hub(){
 return head()+'<main>'+sig()+'<h2 style="margin:6px 0 10px">'+esc(t('pick'))+'</h2><div class="grid">'+
  SUBJ.map(function(s){return '<a class="tile" style="--c:'+s.c+'" href="'+s.id+'/"><span class="ic" aria-hidden="true">'+s.ic+'</span><h2>'+esc(s[L()])+'</h2><p>'+esc(hi?'1, 2, 3, 4 और 5 अंक + 5 मॉडल पेपर':'1, 2, 3, 4 and 5-mark worlds + 5 model papers')+'</p><span class="pill">'+esc(t('worldsN'))+'</span><span class="go">'+esc(t('open'))+' →</span></a>'}).join('')+
  '</div><div class="card"><h2>'+esc(t('howT'))+'</h2><div class="steps">'+['s1','s2','s3'].map(function(k,i){var v=t(k);return '<div><b>'+(i+1)+'. '+esc(v[0])+'</b>'+esc(v[1])+'</div>'}).join('')+'</div></div></main>';
}
function skel(){
 var r=function(l,ph){return '<div class="srow"><span>'+esc(l)+'</span>'+(ph||'<i></i>')+'</div>'};
 return '<div class="skel" aria-label="'+esc(t('skT'))+'"><h3>'+esc(t('skT'))+'</h3>'+r(t('q'))+r(t('o'),'<div class="opts4"><i></i><i></i><i></i><i></i></div>')+r(t('a'))+r(t('w'))+r(t('cn'))+r(t('sup'))+r(t('sim'))+'</div>';
}
function soon(){return '<div class="soon"><span class="ic" aria-hidden="true">⏳</span><div><b>'+esc(t('soonT'))+'</b><br><span style="color:var(--dim)">'+esc(t('soonP'))+'</span></div></div>'}
function list(a){return a&&a.length?'<ol>'+a.map(function(x){return '<li><div class="qt" style="font-size:15px;margin:2px 0 4px">'+esc(x.q||x)+'</div>'+(x.options&&x.options.length?'<ol type="a">'+x.options.map(function(o){return '<li>'+esc(o)+'</li>'}).join('')+'</ol>':'')+(x.answer?'<details class="sub"><summary>'+esc(t('showA'))+'</summary><div class="ans"><p><span class="lab">'+esc(t('ans'))+':</span> '+esc(x.answer)+'</p>'+(x.why?'<p>'+esc(x.why)+'</p>':'')+'</div></details>':'')+'</li>'}).join('')+'</ol>':''}
function item(x,i){
 var lv=x.signal==='high'?t('sigH'):x.signal==='medium'?t('sigM'):'';
 return '<article class="qi"><div class="qh"><span>Q'+(i+1)+(x.chapter&&!(data&&data.lazy)?' · '+esc(t('ch'))+': '+esc(x.chapter):'')+(x.credit?' · '+esc(x.credit):'')+'</span><span>'+esc(lv)+'</span></div><div class="qt">'+esc(x.q)+'</div>'+
  (x.options&&x.options.length?'<ol type="a">'+x.options.map(function(o){return '<li>'+esc(o)+'</li>'}).join('')+'</ol>':'')+
  '<details><summary>'+esc(t('showA'))+'</summary><div class="ans">'+(x.answer?'<p><span class="lab">'+esc(t('ans'))+':</span> '+esc(x.answer)+'</p>':'')+(x.why?'<p><span class="lab">'+esc(t('why'))+':</span> '+esc(x.why)+'</p>':'')+(x.concept?'<p><span class="lab">'+esc(t('con'))+':</span> '+esc(x.concept)+'</p>':'')+(x.tip?'<p><span class="lab">'+esc(hi?'परीक्षक की सलाह':'Examiner tip')+':</span> '+esc(x.tip)+'</p>':'')+'</div></details>'+
  (x.supplementary&&x.supplementary.length?'<details><summary>'+esc(t('supT'))+' ('+x.supplementary.length+')</summary>'+list(x.supplementary)+'</details>':'')+
  (x.similar&&x.similar.length?'<details><summary>'+esc(t('simT'))+' ('+x.similar.length+')</summary>'+list(x.similar)+'</details>':'')+'</article>';
}
function panel(w){
 var n=w[L()],h='<section class="panel" id="panel" style="--c:'+w.c+'" tabindex="-1"><h2>'+esc(n[0])+'</h2><p style="margin:0;color:var(--dim)">'+esc(n[1])+'</p>';
 if(w.id==='papers'){var P=(data&&data.papers)||[];h+='<div class="papers">';for(var i=0;i<5;i++){var p=P[i];h+='<div class="paper'+(p&&p.url?' ready':'')+'"><b>'+esc(t('paper'))+' '+(i+1)+'</b>'+esc(t('marks'))+'<br>'+(p&&p.url?'<a class="btn" style="margin-top:8px" href="'+esc(p.url)+'">'+esc(t('pOpen'))+'</a>':esc(t('pSoon')))+'</div>'}h+='</div><p class="wmn">'+esc(t('wm'))+'</p>';if(!P.length)h+=soon();return h+'</section>'}
 if(data&&data.lazy)return h+lazyPanel(w)+'</section>';
 var Q=(data&&data.worlds&&data.worlds[w.id])||[];
 if(!Q.length)return h+soon()+skel()+'</section>';
 return h+'<p style="margin:8px 0 0;font-weight:700">'+Q.length+' '+esc(t('qs'))+'</p>'+Q.map(item).join('')+'</section>';
}
function wCount(id){var W=data&&data.worlds&&data.worlds[id];if(!W)return 0;if(!data.lazy)return W.length;return W.reduce(function(a,c){return a+c.n},0)}
function wAll(id){var W=data&&data.worlds&&data.worlds[id];return W&&data.lazy?W.reduce(function(a,c){return a+(c.all||c.n)},0):0}
function lazyPanel(w){
 var C=data.worlds[w.id]||[];if(!C.length)return soon()+skel();
 var c=C.filter(function(x){return x.id===curCh})[0]||C[0];curCh=c.id;
 var h='<p style="margin:8px 0 0;font-weight:700">'+wCount(w.id)+' '+esc(t('mainQ'))+' · '+wAll(w.id)+' '+esc(t('inAll'))+'</p><p style="margin:10px 0 6px;font-weight:700">'+esc(t('pickCh'))+'</p><div class="chips" role="group">'+
  C.map(function(x){return '<button type="button" class="chip" data-ch="'+x.id+'" aria-pressed="'+(x===c)+'">'+esc(x.name)+' <small>('+x.n+')</small></button>'}).join('')+'</div>'+(C.length<13?'<p style="margin:6px 0 0;color:var(--dim)">'+esc(t('more'))+'</p>':'');
 var key=sid+'/'+w.id+'/'+c.id,Q=CH[key];
 if(Q)return h+'<h3 style="margin:14px 0 0">'+esc(c.name)+'</h3>'+Q.map(item).join('');
 if(chErr[key])return h+'<p class="soon">'+esc(t('failed'))+'</p>';
 loadCh(w.id,c.id);return h+'<p style="margin:14px 0;color:var(--dim)">'+esc(t('loading'))+'</p>';
}
function loadCh(wid,cid){var key=sid+'/'+wid+'/'+cid;if(loadCh[key])return;loadCh[key]=1;
 var e=document.createElement('script');e.src='../data/'+sid+'/'+wid+'-'+cid+'.js?v='+(data.updated||'1');
 e.onload=function(){if(cur===wid&&curCh===cid)draw()};e.onerror=function(){chErr[key]=1;loadCh[key]=0;if(cur===wid&&curCh===cid)draw()};document.head.appendChild(e)}
function setHash(){history.replaceState(null,'',cur?'#'+cur+(curCh&&data&&data.lazy?'/'+curCh:''):location.pathname)}
function subj(){
 var W=WORLDS.filter(function(w){return w.id===cur})[0];
 return head()+'<main>'+sig()+'<div class="worlds" role="group">'+WORLDS.map(function(w){var n=w[L()],q=w.id==='papers'?((data&&data.papers)||[]).length:wCount(w.id);
  return '<button class="world" type="button" style="--c:'+w.c+'" data-w="'+w.id+'" aria-pressed="'+(w===W)+'"><span class="mk">'+w.mk+'</span><b>'+esc(n[0])+'</b><small>'+esc(n[1])+'</small><small>'+(q?q+' '+esc(w.id==='papers'?t('paper'):t('qs')):esc(t('soonT')))+'</small></button>'}).join('')+'</div>'+
  (W?panel(W):'')+'<div class="card"><h2 style="font-size:18px">'+esc(t('others'))+'</h2><div style="display:flex;flex-wrap:wrap;gap:8px">'+SUBJ.filter(function(s){return s!==S}).map(function(s){return '<a class="pill" style="--c:'+s.c+';padding:8px 14px;font-size:14px;text-decoration:none" href="../'+s.id+'/">'+s.ic+' '+esc(s[L()])+'</a>'}).join('')+'</div></div></main>';
}
function draw(focus){
 var app=document.getElementById('app');app.innerHTML=page==='hub'?hub():subj();
 document.getElementById('bdLang').onclick=function(){hi=!hi;try{localStorage.setItem('se_lang',JSON.stringify(hi?'hi':'en'))}catch(e){}draw()};
 if(page!=='hub'){[].forEach.call(app.querySelectorAll('.world'),function(b){b.onclick=function(){var id=b.getAttribute('data-w');cur=cur===id?'':id;curCh='';setHash();draw(true)}});
  [].forEach.call(app.querySelectorAll('.chip'),function(b){b.onclick=function(){curCh=b.getAttribute('data-ch');chErr[sid+'/'+cur+'/'+curCh]=0;setHash();draw(true)}});
  if(focus){var p=document.getElementById('panel');if(p&&p.scrollIntoView){p.focus({preventScroll:true});p.scrollIntoView({block:"start"})}}}
}
if(page==='hub'||!S){draw();return}
var s=document.createElement('script');s.src='../data/'+sid+'.js?v=2';
s.onload=function(){data=(window.BD_DATA||{})[sid]||null;draw(!!cur)};s.onerror=function(){draw()};
draw();document.head.appendChild(s);
})();
