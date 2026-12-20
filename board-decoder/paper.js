/* Board Decoder model paper page: paper.html?n=1..5 loads data/<subject>/paper-N.js. Watermarked, printable,
   tap an MCQ option to check it, Show answers reveals the marking points. */
(function(){
var B=document.body,sid=B.getAttribute('data-subj'),n=+(new URLSearchParams(location.search).get('n')||1);if(!(n>=1&&n<=5))n=1;
var hi=false;try{hi=JSON.parse(localStorage.getItem('se_lang')||'""')==='hi'}catch(e){}
var T=hi?{back:'← बोर्ड डिकोडर',show:'उत्तर दिखाएँ',hide:'उत्तर छिपाएँ',print:'प्रिंट / PDF',ans:'उत्तर',time:'समय: 3 घंटे',max:'पूर्णांक: 80',load:'पेपर लोड हो रहा है…',fail:'पेपर लोड नहीं हुआ। इंटरनेट देखें और फिर खोलें।',sec:'खंड',m:'अंक'}
 :{back:'← Board Decoder',show:'Show answers',hide:'Hide answers',print:'Print / Save PDF',ans:'Answer',time:'Time: 3 hours',max:'Maximum marks: 80',load:'Loading the paper…',fail:'Could not load the paper. Check your connection and open it again.',sec:'Section',m:'marks'};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var app=document.getElementById('app');
function bar(){return '<div class="bar"><a href="./#papers">'+esc(T.back)+'</a><div class="b"><button class="btn s" id="tg" type="button">'+esc(T.show)+'</button><button class="btn" id="pr" type="button">'+esc(T.print)+'</button></div></div>'}
function q(x){var idx=-1,m=/^\(?([a-d])\)/i.exec(String(x.a).trim());if(m)idx='abcd'.indexOf(m[1].toLowerCase());
 return '<div class="q" data-k="'+idx+'"><div class="n">'+x.no+'.</div><div><div class="t">'+esc(x.q)+'</div>'+
  (x.o?'<ol>'+x.o.map(function(o,i){return '<li data-i="'+i+'"><b>('+'abcd'[i]+')</b>'+esc(o)+'</li>'}).join('')+'</ol>':'')+
  '<div class="ch">'+esc(x.ch)+'</div><div class="ans"><b>'+esc(T.ans)+':</b> '+esc(x.a)+(x.w?'\n'+esc(x.w):'')+'</div></div><div class="m">'+x.m+'</div></div>'}
function draw(P){
 document.title=P.title+' · Class 10 CBSE · Saurabh Eduverse';
 app.innerHTML='<div class="pw">'+bar()+'<div class="sheet"><div class="ph"><img src="../../app/icons/logo-icon.jpg" alt="Saurabh Eduverse logo" width="54" height="54"><div><h1>'+esc(P.title)+'</h1><p>Saurabh Eduverse · Board Decoder · Class 10 · Science (086) · CBSE 2026-27 pattern</p></div></div>'+
  '<div class="meta"><span>'+esc(T.time)+'</span><span>'+esc(T.max)+'</span></div>'+
  '<div class="ins"><b>General instructions</b><ol><li>This paper has 39 questions in three sections: Section A Biology (30 marks), Section B Chemistry (25 marks), Section C Physics (25 marks). All questions are compulsory.</li><li>Questions 1 to 7, 17 to 23, 30 and 31 are multiple-choice; 8, 9, 24 and 32 are assertion-reason (1 mark each).</li><li>Short answers carry 2 or 3 marks, case-based questions 4 marks (1 + 1 + 2) and long answers 5 marks. Internal choice is given in some questions.</li><li>This is a practice paper for preparation, a priority signal and not a prediction of the board paper.</li></ol></div>'+
  P.sections.map(function(s){return '<div class="sec"><span>'+esc(T.sec)+' '+s.id+': '+esc(s.name)+'</span><span>'+s.marks+' '+esc(T.m)+'</span></div>'+s.qs.map(q).join('')}).join('')+
  '<p class="ft">© Saurabh Eduverse · saurbheduverse.in</p></div></div><div class="pfoot">Saurabh Eduverse · saurbheduverse.in · '+esc(P.title)+'</div>';
 var sheet=app.querySelector('.sheet'),tg=document.getElementById('tg');
 tg.onclick=function(){var on=sheet.classList.toggle('show');tg.textContent=on?T.hide:T.show};
 document.getElementById('pr').onclick=function(){window.print()};
 sheet.onclick=function(e){var li=e.target.closest&&e.target.closest('li[data-i]');if(!li)return;var qd=li.closest('.q');if(qd.classList.contains('open'))return;
  var k=+qd.getAttribute('data-k'),i=+li.getAttribute('data-i');qd.classList.add('open');li.classList.add(i===k?'ok':'no');if(i!==k&&k>=0)qd.querySelectorAll('li')[k].classList.add('ok')};
}
app.innerHTML='<div class="pw">'+bar()+'<p>'+esc(T.load)+'</p></div>';
var s=document.createElement('script');s.src='../data/'+sid+'/paper-'+n+'.js?v=2';
s.onload=function(){var P=(window.BD_PAPER||{})[n];if(P)draw(P);else app.innerHTML='<div class="pw">'+bar()+'<p>'+esc(T.fail)+'</p></div>'};
s.onerror=function(){app.innerHTML='<div class="pw">'+bar()+'<p>'+esc(T.fail)+'</p></div>'};document.head.appendChild(s);
})();
