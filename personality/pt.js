/* Saurabh Eduverse · Personality Test suite · shared helpers: certificate, WhatsApp report to parents, confetti */
(function(){
'use strict';
var PT=window.PT={};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
PT.esc=esc;
PT.toast=function(m){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)};
PT.date=function(){return new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})};

/* WhatsApp: opens WhatsApp with a ready report; the student chooses the parent's chat */
PT.wa=function(text){window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener')};
PT.share=function(text,url){if(navigator.share){navigator.share({title:'Saurabh Eduverse',text:text,url:url}).catch(function(){})}else{PT.wa(text+' '+url)}};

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
 x.fillStyle='#FDE68A';x.font='800 30px Outfit, Nunito, sans-serif';x.fillText('SAURABH EDUVERSE',W/2,310);
 x.fillStyle='rgba(255,255,255,.75)';x.font='700 22px Nunito, sans-serif';x.fillText('Practice Smarter · Learn Better · Achieve More',W/2,348);
 x.fillStyle='#fff';x.font='800 64px Outfit, Nunito, sans-serif';x.fillText(o.title||'Certificate of Achievement',W/2,450);
 x.fillStyle='rgba(255,255,255,.8)';x.font='600 28px Nunito, sans-serif';x.fillText('This certificate is proudly presented to',W/2,515);
 var ng=x.createLinearGradient(200,0,880,0);ng.addColorStop(0,'#FDE68A');ng.addColorStop(.5,'#ffffff');ng.addColorStop(1,'#FDE68A');x.fillStyle=ng;
 var nm=o.name||'Student';var fs=nm.length>18?64:84;x.font='800 '+fs+'px Outfit, Nunito, sans-serif';x.fillText(nm,W/2,620);
 x.strokeStyle=gold;x.lineWidth=2;x.beginPath();x.moveTo(250,650);x.lineTo(830,650);x.stroke();
 x.fillStyle='rgba(255,255,255,.85)';x.font='600 30px Nunito, sans-serif';wrap(x,'for completing the '+(o.test||'test')+(o.age?' (age '+o.age+')':''),W/2,710,860,42);
 var bx=170,by=790,bw=W-340,bh=210;var bg=x.createLinearGradient(bx,by,bx+bw,by+bh);bg.addColorStop(0,a1+'cc');bg.addColorStop(1,a2+'cc');x.fillStyle=bg;
 x.beginPath();if(x.roundRect)x.roundRect(bx,by,bw,bh,36);else x.rect(bx,by,bw,bh);x.fill();
 x.fillStyle='#fff';x.font='800 34px Outfit, Nunito, sans-serif';x.fillText(o.icon?o.icon+'  '+(o.label||'Result'):(o.label||'Result'),W/2,by+62);
 x.font='800 '+((o.result||'').length>16?52:72)+'px Outfit, Nunito, sans-serif';x.fillText(o.result||'',W/2,by+138);
 x.font='700 26px Nunito, sans-serif';x.fillStyle='rgba(255,255,255,.92)';x.fillText(o.sub||'',W/2,by+184);
 x.fillStyle='rgba(255,255,255,.8)';x.font='600 26px Nunito, sans-serif';x.fillText(o.date||PT.date(),270,1130);x.fillText('Saurabh Sharma',W-270,1130);
 x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1.5;x.beginPath();x.moveTo(140,1090);x.lineTo(400,1090);x.moveTo(W-400,1090);x.lineTo(W-140,1090);x.stroke();
 x.font='italic 600 40px Georgia, serif';x.fillStyle='#FDE68A';x.fillText('Saurabh',W-270,1078);
 x.font='700 20px Nunito, sans-serif';x.fillStyle='rgba(255,255,255,.6)';x.fillText('Date',270,1162);x.fillText('Founder, Saurabh Eduverse · PGT Physics',W-270,1162);
 x.fillStyle='rgba(255,255,255,.7)';x.font='700 24px Nunito, sans-serif';x.fillText('saurbheduverse.in/personality',W/2,1240);
 x.fillStyle='rgba(255,255,255,.45)';x.font='600 17px Nunito, sans-serif';x.fillText('Practice estimate for self-discovery; not a certified psychological assessment.',W/2,1280);
 return c}
PT.cert=function(o){var go=function(logo){var c=draw(o,logo);var url=c.toDataURL('image/png');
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
 '<button class="btn" id="ptCert">🏅 Get certificate</button><button class="btn s" id="ptWa" style="background:#128C7E;border-color:#128C7E">💬 Send to parents</button><button class="btn s" id="ptPr">🖨️ Print / PDF</button><button class="btn s" id="ptSh">📤 Share</button><button class="btn s" id="ptRe">↻ Retake</button></div>'+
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
PT.startCard=function(o){return '<div class="card"><h2 style="font-size:1.2rem">'+(o.title||'Let\'s begin')+'</h2><label class="l" for="ptNm">Your name</label><input class="in" id="ptNm" maxlength="40" placeholder="Type your name" value="'+esc(PT.get('se_pt_name',''))+'"><label class="l" for="ptAg">Age</label><select class="in" id="ptAg"><option value="">Select age ('+o.lo+'–'+o.hi+')</option>'+PT.ages(o.lo,o.hi,PT.get('se_pt_age',''))+'</select><p class="dim small" id="ptInfo" style="margin:10px 0 0"></p><div class="row"><button class="btn" id="ptGo" disabled>'+(o.btn||'Start')+'</button></div></div>'};
PT.bindStart=function(info,go){var ag=document.getElementById('ptAg'),b=document.getElementById('ptGo'),inf=document.getElementById('ptInfo');function u(){var a=+ag.value;b.disabled=!a;inf.innerHTML=a?info(a):'Choose your age to begin.'}ag.onchange=u;u();
 b.onclick=function(){var a=+ag.value;if(!a)return;var n=document.getElementById('ptNm').value.trim();PT.set('se_pt_name',n);PT.set('se_pt_age',a);go(n,a)}};
})();
