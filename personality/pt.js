/* Saurabh Eduverse · Personality Test suite · shared helpers: certificate, WhatsApp report to parents, confetti */
(function(){
'use strict';
var PT=window.PT={};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
PT.esc=esc;
PT.toast=function(m){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)};
PT.date=function(){return new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})};

/* WhatsApp: opens WhatsApp with a ready report; the student chooses the parent's chat */
PT.wa=function(text){text=PT.txLines(text);window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener')};
PT.share=function(text,url){text=PT.tx(text);if(navigator.share){navigator.share({title:'Saurabh Eduverse',text:text,url:url}).catch(function(){})}else{PT.wa(text+' '+url)}};

/* confetti burst */
PT.confetti=function(colors){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var c=document.createElement('canvas');c.className='confetti';document.body.appendChild(c);var x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,P=[],cols=colors||['#F59E0B','#F43F5E','#22D3EE','#A855F7','#34D399','#FDE68A'];
 for(var i=0;i<160;i++)P.push({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,s:Math.random()*7+4,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});
 var t0=performance.now();(function f(t){x.clearRect(0,0,W,H);P.forEach(function(p){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(t-t0<3200)requestAnimationFrame(f);else c.remove()})(t0)};

/* animated count-up for a number element */
PT.count=function(el,to,ms){if(!el)return;var t0=performance.now();ms=ms||1200;(function f(t){var k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)})(t0)};

/* ---------- certificate (1080 x 1350, Instagram portrait) ---------- */
function wrap(x,text,cx,y,maxW,lh){var w=String(text).split(' '),line='',lines=[];w.forEach(function(word){var t=line?line+' '+word:word;if(x.measureText(t).width>maxW&&line){lines.push(line);line=word}else line=t});if(line)lines.push(line);lines.forEach(function(l,i){x.fillText(l,cx,y+i*lh)});return lines.length}
function draw(o,logo){var W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');var a1=o.a1||'#7C5CFF',a2=o.a2||'#22D3EE';
 var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0A0F2C');g.addColorStop(.55,'#141B46');g.addColorStop(1,'#060918');x.fillStyle=g;x.fillRect(0,0,W,H);
 [[150,180,420,a1],[930,1150,460,a2],[900,250,260,'#F59E0B']].forEach(function(b){var r=x.createRadialGradient(b[0],b[1],0,b[0],b[1],b[2]);r.addColorStop(0,b[3]+'88');r.addColorStop(1,b[3]+'00');x.fillStyle=r;x.fillRect(0,0,W,H)});
 x.fillStyle='rgba(255,255,255,.55)';for(var i=0;i<70;i++){x.beginPath();x.arc((i*397)%W,(i*613)%H,(i%3)*.7+.6,0,7);x.fill()}
 var gold=x.createLinearGradient(0,0,W,0);gold.addColorStop(0,'#B8860B');gold.addColorStop(.5,'#FDE68A');gold.addColorStop(1,'#B8860B');
 x.strokeStyle=gold;x.lineWidth=6;x.strokeRect(36,36,W-72,H-72);x.lineWidth=1.5;x.strokeRect(54,54,W-108,H-108);
 [[54,54],[W-54,54],[54,H-54],[W-54,H-54]].forEach(function(p){x.fillStyle=gold;x.beginPath();x.arc(p[0],p[1],10,0,7);x.fill()});
 x.textAlign='center';
 if(logo){x.save();x.beginPath();x.arc(W/2,190,74,0,7);x.closePath();x.clip();x.drawImage(logo,W/2-74,116,148,148);x.restore();x.strokeStyle=gold;x.lineWidth=4;x.beginPath();x.arc(W/2,190,76,0,7);x.stroke()}
 x.fillStyle='#FDE68A';x.font='800 30px Outfit, Nunito, "Noto Sans Devanagari", sans-serif';x.fillText('SAURABH EDUVERSE',W/2,310);
 x.fillStyle='rgba(255,255,255,.75)';x.font='700 22px Nunito, "Noto Sans Devanagari", sans-serif';x.fillText(PT.tx('Practice Smarter · Learn Better · Achieve More'),W/2,348,960);
 x.fillStyle='#fff';x.font='800 64px Outfit, Nunito, "Noto Sans Devanagari", sans-serif';x.fillText(o.title||'Certificate of Achievement',W/2,450);
 x.fillStyle='rgba(255,255,255,.8)';x.font='600 28px Nunito, "Noto Sans Devanagari", sans-serif';x.fillText(PT.tx('This certificate is proudly presented to'),W/2,515,960);
 var ng=x.createLinearGradient(200,0,880,0);ng.addColorStop(0,'#FDE68A');ng.addColorStop(.5,'#ffffff');ng.addColorStop(1,'#FDE68A');x.fillStyle=ng;
 var nm=o.name||'Student';var fs=84;x.font='800 '+fs+'px Outfit, Nunito, "Noto Sans Devanagari", sans-serif';while(fs>34&&x.measureText(nm).width>880){fs-=4;x.font='800 '+fs+'px Outfit, Nunito, "Noto Sans Devanagari", sans-serif'}x.fillText(nm,W/2,620);
 x.strokeStyle=gold;x.lineWidth=2;x.beginPath();x.moveTo(250,650);x.lineTo(830,650);x.stroke();
 x.fillStyle='rgba(255,255,255,.85)';x.font='600 30px Nunito, "Noto Sans Devanagari", sans-serif';wrap(x,PT.tx('for completing the '+(o.test||'test')+(o.age?' (age '+o.age+')':'')),W/2,710,860,42);
 var bx=170,by=790,bw=W-340,bh=210;var bg=x.createLinearGradient(bx,by,bx+bw,by+bh);bg.addColorStop(0,a1+'cc');bg.addColorStop(1,a2+'cc');x.fillStyle=bg;
 x.beginPath();if(x.roundRect)x.roundRect(bx,by,bw,bh,36);else x.rect(bx,by,bw,bh);x.fill();
 x.fillStyle='#fff';x.font='800 34px Outfit, Nunito, "Noto Sans Devanagari", sans-serif';x.fillText(o.icon?o.icon+'  '+(o.label||'Result'):(o.label||'Result'),W/2,by+62,960);
 x.font='800 '+((o.result||'').length>16?52:72)+'px Outfit, Nunito, "Noto Sans Devanagari", sans-serif';x.fillText(o.result||'',W/2,by+138,960);
 x.font='700 26px Nunito, "Noto Sans Devanagari", sans-serif';x.fillStyle='rgba(255,255,255,.92)';x.fillText(o.sub||'',W/2,by+184,960);
 x.fillStyle='rgba(255,255,255,.8)';x.font='600 26px Nunito, "Noto Sans Devanagari", sans-serif';x.fillText(o.date||PT.date(),270,1130);x.fillText('Saurabh Sharma',W-270,1130);
 x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1.5;x.beginPath();x.moveTo(140,1090);x.lineTo(400,1090);x.moveTo(W-400,1090);x.lineTo(W-140,1090);x.stroke();
 x.font='italic 600 40px Georgia, serif';x.fillStyle='#FDE68A';x.fillText('Saurabh',W-270,1078);
 x.font='700 20px Nunito, "Noto Sans Devanagari", sans-serif';x.fillStyle='rgba(255,255,255,.6)';x.fillText(PT.tx('Date'),270,1162);x.fillText(PT.tx('Founder, Saurabh Eduverse · PGT Physics'),W-270,1162);
 x.fillStyle='rgba(255,255,255,.7)';x.font='700 24px Nunito, "Noto Sans Devanagari", sans-serif';x.fillText('saurbheduverse.in/personality',W/2,1240);
 x.fillStyle='rgba(255,255,255,.45)';x.font='600 17px Nunito, "Noto Sans Devanagari", sans-serif';x.fillText(PT.tx('Practice estimate for self-discovery; not a certified psychological assessment.'),W/2,1280,1000);
 return c}
PT.cert=function(o){if(PT.HI){var c0={};for(var kk in o)c0[kk]=typeof o[kk]==='string'&&kk!=='name'&&kk!=='a1'&&kk!=='a2'?PT.tx(o[kk]):o[kk];o=c0}var go=function(logo){var c=draw(o,logo);var url=c.toDataURL('image/png');
  var m=document.createElement('div');m.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(3,5,15,.86);backdrop-filter:blur(8px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px';
  m.innerHTML='<img src="'+url+'" alt="Certificate" style="max-height:72vh;max-width:92vw;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.6);animation:rise .4s both"><div class="row" style="margin:0;max-width:560px;width:100%"><button class="btn" data-a="dl">⬇️ Download</button><button class="btn s" data-a="sh">📤 Share</button><button class="btn s" data-a="x">Close</button></div><p class="dim small" style="margin:0;text-align:center">Post it on Instagram or WhatsApp status and tag @saurabhsEduverse ✨</p>';
  document.body.appendChild(m);
  m.onclick=function(e){var a=e.target.dataset&&e.target.dataset.a;if(e.target===m||a==='x')m.remove();
   if(a==='dl'){var l=document.createElement('a');l.href=url;l.download='Saurabh-Eduverse-'+(o.test||'test').replace(/\W+/g,'-')+'-certificate.png';document.body.appendChild(l);l.click();l.remove()}
   if(a==='sh'){c.toBlob(function(b){var f=new File([b],'certificate.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'My Saurabh Eduverse certificate',text:'I completed the '+o.test+' on Saurabh Eduverse! saurbheduverse.in/personality'}).catch(function(){});else PT.toast('Download the image, then share it from your gallery.')})}}};
 var ready=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
 ready.then(function(){var img=new Image();img.onload=function(){go(img)};img.onerror=function(){go(null)};img.src=(o.logo||'../../app/icons/icon-512.png')})};

/* standard action bar for a report: print, certificate, WhatsApp to parents, share, retake */
PT.actions=function(o){return '<div class="card noprint" style="margin-top:14px;text-align:center"><p class="eye">Save and share</p><h3 style="margin:6px 0 12px">Keep this report</h3><div class="row" style="margin-top:0">'+
 (o&&o.noCert?'':'<button class="btn" id="ptCert">🏅 Get certificate</button>')+'<button class="btn s" id="ptWa" style="background:#128C7E;border-color:#128C7E">💬 Send to parents</button><button class="btn s" id="ptPr">🖨️ Print / PDF</button><button class="btn s" id="ptSh">📤 Share</button><button class="btn s" id="ptRe">↻ Retake</button></div>'+
 '<p class="dim small" style="margin:10px 0 0">"Send to parents" opens WhatsApp with a short report; choose your parent\'s chat and press send.</p></div>'};
PT.bind=function(o){var $=function(i){return document.getElementById(i)};
 if($('ptCert'))$('ptCert').onclick=function(){PT.cert(o.cert)};if($('ptWa'))$('ptWa').onclick=function(){PT.wa(o.wa)};
 if($('ptPr'))$('ptPr').onclick=function(){window.print()};if($('ptSh'))$('ptSh').onclick=function(){PT.share(o.share,o.url)};if($('ptRe'))$('ptRe').onclick=o.retake};

/* ---------- questionnaire runner (one statement per screen, tap to answer, auto-advance) ----------
   o = {app, items:[{q, grp}], scale:[[emoji,label],...], color(grp)->css colour, groupName(grp)->text, onDone(answers)} */
PT.run=function(o){var i=0,ans=[],N=o.items.length;
 function show(){var it=o.items[i],c=o.color?o.color(it.grp):'var(--a2)';
  var h='<div class="card qanim" style="--c:'+c+'"><div class="qhead"><span class="eye" style="color:'+c+'">'+(o.groupName?esc(o.groupName(it.grp)):'')+'</span><span class="dim small">'+(i+1)+' / '+N+'</span></div><div class="bar"><i style="width:'+Math.round(i/N*100)+'%"></i></div>'+
   '<div style="font:700 clamp(1.2rem,4.6vw,1.55rem)/1.4 var(--d);text-align:center;margin:26px 6px 24px;min-height:3em;display:flex;align-items:center;justify-content:center">'+(o.prefix?'<span class="dim" style="font-size:.8em;margin-right:6px">'+esc(o.prefix)+'</span>':'')+esc(it.q)+'</div>'+
   '<div style="display:grid;grid-template-columns:repeat('+o.scale.length+',1fr);gap:8px">'+o.scale.map(function(s,k){var on=ans[i]===k;return '<button class="lkb" data-k="'+k+'" style="border:1.5px solid '+(on?c:'var(--line)')+';background:'+(on?'color-mix(in srgb,'+c+' 30%,transparent)':'var(--sf)')+';color:var(--ink);border-radius:18px;padding:12px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;font:800 .74rem var(--b);transition:transform .15s"><span style="font-size:1.9rem;line-height:1">'+s[0]+'</span>'+s[1]+'</button>'}).join('')+'</div>'+
   '<div class="row"><button class="btn s" id="pb" '+(i?'':'disabled')+'>← Back</button>'+(i===N-1&&ans[i]!=null?'<button class="btn" id="pf">'+(o.finish||'See my report')+' →</button>':'')+'</div></div>';
  o.app.innerHTML=h;
  [].forEach.call(o.app.querySelectorAll('.lkb'),function(b){b.onmouseenter=function(){b.style.transform='translateY(-3px)'};b.onmouseleave=function(){b.style.transform=''};b.onclick=function(){ans[i]=+b.dataset.k;if(i<N-1){i++;setTimeout(show,180)}else show()}});
  document.getElementById('pb').onclick=function(){if(i){i--;show()}};var f=document.getElementById('pf');if(f)f.onclick=function(){o.onDone(ans)}}
 show()};
PT.ord=function(n){n=+n;var t=n%100;return n+((t>10&&t<14)?'th':['th','st','nd','rd'][n%10]||'th')};
PT.ncdf=function(z){var t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
PT.ages=function(lo,hi,sel){var h='';for(var a=lo;a<=hi;a++)h+='<option value="'+a+'"'+(sel==a?' selected':'')+'>'+a+' years</option>';return h};
PT.get=function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};PT.set=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
PT.shuf=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a};
/* standard start card: name + age dropdown */
PT.startCard=function(o){return '<div class="card"><h2 style="font-size:1.2rem">'+(o.title||'Let\'s begin')+'</h2><label class="l" for="ptNm">Your name</label><input class="in" id="ptNm" maxlength="40" placeholder="Type your name" value="'+esc(PT.get('se_pt_name',''))+'"><label class="l" for="ptAg">Age</label><select class="in" id="ptAg"><option value="">Select age ('+o.lo+'–'+o.hi+')</option>'+PT.ages(o.lo,o.hi,PT.get('se_pt_age',''))+'</select>'+PT.clsField()+'<p class="dim small" id="ptInfo" style="margin:10px 0 0"></p><div class="row"><button class="btn" id="ptGo" disabled>'+(o.btn||'Start')+'</button></div>'+PT.privacy()+'</div>'};
/* optional class / grade field, shared by every test */
PT.CLS=['1','2','3','4','5','6','7','8','9','10','11','12','College','Working','Other'];
PT.clsField=function(id){id=id||'ptCl';var v=PT.get('se_pt_cls','');return '<label class="l" for="'+id+'">Class <span class="dim" style="font-weight:600">(optional)</span></label><select class="in" id="'+id+'"><option value="">Prefer not to say</option>'+PT.CLS.map(function(c){var t=/^\d+$/.test(c)?'Class '+c:c;return '<option value="'+c+'"'+(v===c?' selected':'')+'>'+t+'</option>'}).join('')+'</select>'};
PT.clsVal=function(id){var e=document.getElementById(id||'ptCl');var v=e&&e.value?String(e.value):'';PT.set('se_pt_cls',v);return v};
PT.privacy=function(){return '<p class="dim small" style="margin:12px 0 0;line-height:1.5">🔒 To make these tests better for Indian students, your answers are saved <b>anonymously</b> (age, class and answers only). Your name stays on this device and is never sent.</p>'+PT.legal()};
PT.legal=function(){var r=((document.querySelector('script[src*="pt.js"]')||{}).src||'').replace(/personality\/pt\.js.*$/,'')||'../../',h=PT.lang==='hi';return '<p class="dim small" style="margin:6px 0 0"><a href="'+r+'privacy/" style="color:inherit">'+(h?'प्राइवेसी नीति':'Privacy Policy')+'</a> · <a href="'+r+'terms/" style="color:inherit">'+(h?'उपयोग की शर्तें':'Terms of Use')+'</a></p>'};
PT.bindStart=function(info,go){var ag=document.getElementById('ptAg'),b=document.getElementById('ptGo'),inf=document.getElementById('ptInfo');function u(){var a=+ag.value;b.disabled=!a;inf.innerHTML=a?info(a):'Choose your age to begin.'}ag.onchange=u;u();
 b.onclick=function(){var a=+ag.value;if(!a)return;var n=document.getElementById('ptNm').value.trim();PT.set('se_pt_name',n);PT.set('se_pt_age',a);PT.curName=n;PT.clsVal();PT.t0=Date.now();go(n,a)}};
/* ---------- Hindi: the site's own language switch (localStorage se_lang) shows every test in Hindi ---------- */
PT.lang=(function(){try{var v=JSON.parse(localStorage.getItem('se_lang')||'"en"');return v==='hi'?'hi':'en'}catch(e){return 'en'}})();
PT.curName='';
PT.norm=function(t){var v=[];var k=String(t);
 if(PT.curName&&PT.curName.length>1)k=k.split(PT.curName).join('\u0001');
 k=k.replace(/\b(\d+)(st|nd|rd|th)\b|(₹\s?\d[\d,]*(?:\.\d+)?|\d+(?:[.,]\d+)*%?|\b[A-Z]{2,}\b)|(^|[\s,(])([A-Z])(?=,|\s…|\s→|\)|$)/g,function(m,od,os,a,pre,l){if(od){v.push(od);return '{'+(v.length-1)+'}ord'}if(a){v.push(a);return '{'+(v.length-1)+'}'}v.push(l);return pre+'{'+(v.length-1)+'}'});
 k=k.replace(/\u0001/g,'{name}');return{k:k,v:v}};
PT.tx1=function(t){if(PT.HI[t]!=null)return PT.HI[t];var n=PT.norm(t),h=PT.HI[n.k];if(h==null)return null;
 return h.replace(/\{(\d+)\}/g,function(_,i){return n.v[+i]!=null?n.v[+i]:''}).replace(/\{name\}/g,PT.curName||'')};
/* break a text into smaller pieces when the whole has no translation: numbering/emoji around it, " · " lists, sentences, "Label: value" */
PT.split=function(t){var m=t.match(/^((?:\d+[.)]\s+)?(?:[^\w\s₹'"({]\s*)*)([\s\S]*?)((?:\s*[^\w\s.?!)'"%₹}])*)$/);
 if(m&&(m[1]||m[3])&&/[A-Za-z]/.test(m[2]))return{parts:[m[2]],seps:[m[1],m[3]]};
 var a=t.split(' · ');if(a.length>1)return{parts:a,j:' · '};
 a=t.replace(/([.?!])\s+(?=[A-Z"'(₹\d])/g,'$1\u0002').split('\u0002');if(a.length>1)return{parts:a,j:' '};
 var i=t.indexOf(': ');if(i>1&&i<=45&&/[A-Za-z]/.test(t.slice(0,i))&&t.slice(i+2).trim())return{parts:[t.slice(0,i+1),t.slice(i+2)],j:' ',tailOk:1};
 m=t.match(/^([^()]*[A-Za-z][^()]*?)\s*\(([^()]*)\)([.:,;]?)$/);if(m)return{parts:[m[1],m[2]],seps:[' (',')'+m[3]],paren:1};
 return null};
PT.trT=function(t,d){var r=PT.tx1(t);if(r!=null)return r;if(d>6)return null;var sp=PT.split(t);
 if(!sp){var c=t.replace(/[.;]$/,'').split(/,\s+/);if(c.length>1){var cc=c.map(function(p){return /[A-Za-z]{2}/.test(p)?PT.tx1(p):p});if(cc.indexOf(null)<0)return cc.join(', ')+(/[.;]$/.test(t)?t.slice(-1):'')}return null}var any=0;
 var out=sp.parts.map(function(p){if(!/[A-Za-z]{2}/.test(p))return p;var x=PT.trT(p,d+1);if(x!=null){any=1;return x}return p});
 if(!any)return null;return sp.paren?out[0]+sp.seps[0]+out[1]+sp.seps[1]:sp.seps?sp.seps[0]+out[0]+sp.seps[1]:out.join(sp.j)};
PT.tx=function(s){if(!PT.HI||s==null)return s;s=String(s);var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),t=m[2].replace(/\s+/g,' ');if(!t||t.length<2||!/[A-Za-z]/.test(t))return s;
 var r=PT.trT(t,0);return r==null?s:m[1]+r+m[3]};
PT.txLines=function(s){return String(s).split('\n').map(PT.tx).join('\n')};
PT.trNode=function(root){if(!PT.HI||!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];while(n=w.nextNode())list.push(n);
 list.forEach(function(n){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName)||p.closest&&p.closest('[data-notr]'))return;var v=n.nodeValue,t=PT.tx(v);if(t!==v)n.nodeValue=t});
 if(root.querySelectorAll)[].forEach.call(root.querySelectorAll('[placeholder],[title],[aria-label]'),function(e){['placeholder','title','aria-label'].forEach(function(a){var v=e.getAttribute(a);if(v){var t=PT.tx(v);if(t!==v)e.setAttribute(a,t)}})})};
PT.setLang=function(l){try{localStorage.setItem('se_lang',JSON.stringify(l))}catch(e){}location.reload()};
(function(){if(typeof document==='undefined'||!document.write||!window.location)return;
 var src=((document.querySelector('script[src*="pt.js"]')||{}).src||'').replace(/pt\.js.*$/,'');
 var onPT=/\/personality\//.test(location.pathname||'');if(PT.lang==='hi'&&src&&onPT){document.write('<script src="'+src+'i18n/hi.js?v=4"><\/script>');document.write('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700;800&display=swap">');
  document.documentElement.setAttribute('lang','hi');document.write('<style>body,button,input,select,textarea{font-family:"Nunito","Noto Sans Devanagari",sans-serif}h1,h2,h3,h4,.big{font-family:"Outfit","Noto Sans Devanagari",sans-serif}</style>')}
 function boot(){if(!onPT)return;if(PT.lang==='hi'&&PT.HI){PT.trNode(document.body);document.title=PT.tx(document.title);
   new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData'){var t=PT.tx(m.target.nodeValue);if(t!==m.target.nodeValue)m.target.nodeValue=t}else m.addedNodes.forEach(function(x){if(x.nodeType===3){var t=PT.tx(x.nodeValue);if(t!==x.nodeValue)x.nodeValue=t}else if(x.nodeType===1)PT.trNode(x)})})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
  var top=document.querySelector('.top');if(top&&!document.getElementById('ptLang')){var b=document.createElement('button');b.id='ptLang';b.setAttribute('data-notr','1');b.textContent=PT.lang==='hi'?'English':'हिन्दी';
   b.style.cssText='margin-left:auto;margin-right:8px;padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.08);color:var(--ink);font:800 .82rem var(--b);cursor:pointer';
   b.onclick=function(){PT.setLang(PT.lang==='hi'?'en':'hi')};var last=top.lastElementChild;if(last&&last.tagName==='A'&&top.children.length>2)top.insertBefore(b,last);else top.appendChild(b)}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else setTimeout(boot,0)})();

/* ---------- plain bands (used until real norms exist) ---------- */
PT.BANDS=[['D','Developing','#FBBF24'],['M','Average','#A5B4FC'],['A','Above average','#22D3EE'],['S','Strong','#34D399']];
PT.band=function(z){var i=z>=1.25?3:z>=0.5?2:z>=-0.5?1:0,b=PT.BANDS[i];return{i:i,k:b[0],n:b[1],c:b[2]}};
PT.bandBar=function(b){return '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:14px 0 6px">'+PT.BANDS.map(function(x,i){var on=i===b.i;return '<div style="padding:8px 4px;border-radius:12px;font:800 .74rem var(--b);text-align:center;border:1.5px solid '+(on?x[2]:'var(--line)')+';background:'+(on?'color-mix(in srgb,'+x[2]+' 30%,transparent)':'rgba(255,255,255,.04)')+';color:'+(on?'#fff':'var(--dim)')+'">'+x[1]+'</div>'}).join('')+'</div>'};
/* a peer comparison is shown only once at least 200 students of that group have taken the same paper here */
PT.peerLine=function(nm,z,group){if(!nm||!nm.n||nm.n<200)return '<p class="dim small">Bands compare the score with the expected score for '+group+'. Percentiles will appear once at least 200 students of '+group+' have taken this test here.</p>';
 var pc=Math.max(1,Math.min(99,Math.round(PT.ncdf(z)*100)));return '<p class="small">Compared with '+nm.n+' students of '+group+' who took this test here, this is higher than about <b>'+pc+'%</b> of them.</p>'};
/* fixed papers: the same questions, in the same order, for everyone in one age group */
PT.rng=function(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
PT.seeded=function(seed,fn){var o=Math.random;Math.random=PT.rng(seed);try{return fn()}finally{Math.random=o}};

/* ---------- quality checks shared by all tests ---------- */
/* ability tests: o={n:items,answered,correct,k:options per item,secs:time used} -> {ok,why:[...]} */
PT.validity=function(o){var why=[],chance=1/(o.k||4);
 if(o.answered<o.n*0.5)why.push('Only '+o.answered+' of '+o.n+' questions were answered, so there is not enough to score reliably.');
 else{var p=o.correct/Math.max(1,o.answered),sd=Math.sqrt(chance*(1-chance)/o.answered);if(p<=chance+0.9*sd)why.push('The score is close to what random guessing gives ('+Math.round(chance*100)+'% correct), so the questions may have been rushed, guessed or too hard today.')}
 if(o.secs&&o.answered>=5&&o.secs/o.answered<2.5)why.push('The questions were answered very fast (about '+(Math.round(o.secs/o.answered*10)/10)+' seconds each), faster than careful reading allows.');
 return{ok:!why.length,why:why}};
PT.validNote=function(v,retake){return v.ok?'':'<div class="note" style="border-color:#F59E0B;background:rgba(245,158,11,.14)"><b>⚠️ This result may not be reliable.</b><ul class="tips small" style="margin:6px 0">'+v.why.map(function(w){return '<li>'+esc(w)+'</li>'}).join('')+'</ul>'+esc(retake||'Please retake the test calmly when fresh, reading every question. The numbers below are shown only for reference.')+'</div>'};
/* questionnaires: answers as 0..top, items with r (reverse) flags -> style check */
PT.style=function(ans,items,top){var n=ans.length,cnt={},mx=0,why=[];ans.forEach(function(a){cnt[a]=(cnt[a]||0)+1;if(cnt[a]>mx)mx=cnt[a]});
 if(n>=8&&mx/n>=0.85)why.push(items?'Almost every statement got the same answer, even statements that say opposite things.':'Almost every activity got the same answer, so the profile cannot show what you prefer.');
 else if(items){var hiF=0,hiR=0,nf=0,nr=0;items.forEach(function(it,i){if(ans[i]==null)return;var hi=ans[i]>=top*0.75;if(it.r){nr++;if(hi)hiR++}else{nf++;if(hi)hiF++}});
  if(nr>=3&&nf>=3&&hiF/nf>=0.8&&hiR/nr>=0.8)why.push('You agreed with most statements and also with most of their opposites, which makes the profile hard to read.');
  if(nr>=3&&nf>=3&&hiF/nf<=0.2&&hiR/nr<=0.2&&ans.filter(function(a){return a<=top*0.25}).length/n>=0.8)why.push('You disagreed with most statements and also with most of their opposites, which makes the profile hard to read.')}
 return{ok:!why.length,why:why}};
PT.styleNote=function(v){return v.ok?'':'<div class="note" style="border-color:#F59E0B;background:rgba(245,158,11,.14)"><b>⚠️ Read this profile with care.</b> '+esc(v.why.join(' '))+' Take the test again when you have time, and answer each statement as you really are.</div>'};
/* ---------- anonymous results, saved to help recalibrate the tests (no name ever sent) ---------- */
PT.hid=function(t,gen){t=String(t||'').replace(/<svg[\s\S]*?<\/svg>/g,'[fig]').replace(/<[^>]+>/g,'').replace(gen?/\d+(\.\d+)?/g:/$^/,'#').replace(gen?/\b[A-Z]{2,}\b/g:/$^/,'W').toLowerCase().replace(/\s+/g,' ').trim();var h=5381;for(var i=0;i<t.length;i++)h=((h*33)^t.charCodeAt(i))>>>0;return h.toString(36)};
PT.save=function(rec){try{rec.lang=rec.lang||PT.lang;rec.cls=rec.cls!=null?rec.cls:PT.get('se_pt_cls','');rec.tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||'').slice(0,40);
 var url=(document.querySelector('script[src*="pt.js"]')||{}).src||'';url=url?url.replace(/personality\/pt\.js.*$/,'api/test-results.php'):'../../api/test-results.php';
 var body=JSON.stringify(rec);if(body.length>60000)return;
 var self=/[?&]selftest=1/.test(window.location&&window.location.search||'');if(self){rec.bot=1;rec.echo=1;body=JSON.stringify(rec)}
 if(window.fetch)fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:body,keepalive:body.length<60000}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok)PT.lastSave=j;if(self)PT.selfBox(j,url)}).catch(function(e){if(self)PT.selfBox({ok:false,error:String(e)},url)})}catch(e){}};
/* self-test mode (?selftest=1): the record is marked as a test, never used for norms, and can be deleted at once */
PT.selfBox=function(j,url){var d=document.createElement('div');d.id='ptSelf';d.style.cssText='position:fixed;left:10px;right:10px;bottom:10px;z-index:99;background:#111827;color:#fff;border:2px solid #F59E0B;border-radius:14px;padding:12px;font:600 13px/1.4 Nunito,sans-serif';
 var st=j&&j.stored?j.stored:null;d.innerHTML=j&&j.ok?'Self-test record saved: id <b id="ptSid">'+esc(j.id)+'</b> · test '+esc(st&&st.test)+' · age '+esc(st&&st.age)+' · class '+esc(st&&st.cls||'none')+' · '+(st&&st.items?st.items.length:0)+' items · name stored: <b>'+(st&&JSON.stringify(st).indexOf('"name"')>=0?'YES':'no')+'</b> <button id="ptDel" style="margin-left:8px;padding:6px 10px;border-radius:8px;border:0;background:#F59E0B;font-weight:800">Delete this test record</button> <span id="ptDelR"></span>':'Self-test save failed: '+esc(j&&j.error||'unknown');
 document.body.appendChild(d);var b=document.getElementById('ptDel');if(b)b.onclick=function(){b.disabled=true;fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'delete',id:j.id,del:j.del})}).then(function(r){return r.json()}).then(function(k){document.getElementById('ptDelR').textContent=k&&k.ok?'Deleted ('+k.deleted+' record).':'Delete failed.'})}};
/* server-learned norms (blended with built-in ones on the server); tests call PT.norms(cb) and fall back to built-ins */
PT.norms=function(cb){if(PT._nm!==undefined){cb(PT._nm);return}var url=((document.querySelector('script[src*="pt.js"]')||{}).src||'').replace(/personality\/pt\.js.*$/,'api/norms.php')||'../../api/norms.php';
 var done=false,fin=function(v){if(done)return;done=true;PT._nm=v;cb(v)};setTimeout(function(){fin(null)},2500);
 if(!window.fetch)return fin(null);fetch(url).then(function(r){return r.json()}).then(function(j){fin(j&&j.tests?j:null)}).catch(function(){fin(null)})};
if(window.fetch&&window.location&&/\/personality\//.test(window.location.pathname||'')&&!/schools/.test(window.location.pathname||''))setTimeout(function(){PT.norms(function(){})},300);
})();
