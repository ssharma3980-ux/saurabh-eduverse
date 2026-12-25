/* Saurabh Eduverse shared brand layer. Add to a content page with:
   <link rel="stylesheet" href="ROOT/assets/brand.css?v=1"><script src="ROOT/assets/brand.js?v=1" defer></script> */
(function(){
  var me=document.currentScript||document.querySelector('script[src*="assets/brand.js"]');
  var root=me?me.src.replace(/assets\/brand\.js.*$/,''):'/';
  if(document.querySelector('.se-foot'))return;
  var G=[['Learn',[['Practice','?go=practice'],['Library','?go=library'],['English Academy','?go=english'],['Physics World','?go=physics'],['Biology World','?go=biology'],['Basic Maths','practice/basic-maths/'],['Basic Science','practice/basic-science/']]],
   ['Exams & tests',[['Exams & mocks','?go=exams'],['Exam Library','exam-library/'],['Board Decoder','board-decoder/'],['Worksheets','worksheets/'],['Pre-Board Papers','preboard/'],['Personality Tests','personality/'],['Free School Tests','tests/'],['Mega Quiz','competition/mega-quiz.html']]],
   ['Play & explore',[['Game Zone','games/'],['3D Science Labs','lab/'],['Current Affairs','?go=news']]],
   ['For classrooms',[['E-Class','eclass/'],['Live Quiz','?go=live'],['AI Tutor','chatbot/']]]];
  var here=location.pathname,hi=false;try{hi=JSON.parse(localStorage.getItem('se_lang')||'""')==='hi'}catch(e){}
  function a(t,u){var href=root+u;return '<a href="'+href+'"'+(here!=='/'&&here.length>1&&href.indexOf(here)>-1&&u.indexOf('?')<0?' aria-current="page"':'')+'>'+t.replace(/&/g,'&amp;')+'</a>'}
  var mail='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  var yt='<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF0000" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/><path fill="#fff" d="M9.6 15.6 15.8 12 9.6 8.4z"/></svg>';
  var f=document.createElement('footer');f.className='se-foot';f.setAttribute('aria-label','Saurabh Eduverse site links');
  f.innerHTML='<div class="se-in"><div class="se-top"><a class="se-brand" href="'+root+'"><img src="'+root+'app/icons/logo-icon.jpg" alt="" width="44" height="44" loading="lazy"><span><b>Saurabh Eduverse</b><small>Practice smarter · Learn better</small></span></a><a class="se-home" href="'+root+'">Back to home →</a></div>'+
   '<nav class="se-cols" aria-label="All sections">'+G.map(function(g){return '<div><h4>'+g[0].replace(/&/g,'&amp;')+'</h4>'+g[1].map(function(l){return a(l[0],l[1])}).join('')+'</div>'}).join('')+'</nav>'+
   '<div class="se-bot"><span>© '+new Date().getFullYear()+' Saurabh Eduverse · Made by Saurabh Sharma, PGT Physics · '+a(hi?'हमारे बारे में':'About','about.html')+' · '+a(hi?'संपर्क':'Contact','contact.html')+' · '+a(hi?'प्राइवेसी नीति':'Privacy Policy','privacy/')+' · '+a(hi?'उपयोग की शर्तें':'Terms of Use','terms/')+'</span><span><a href="mailto:ssharma3980@gmail.com">'+mail+'ssharma3980@gmail.com</a> &nbsp; <a href="https://www.youtube.com/@saurabhsEduverse" target="_blank" rel="noopener">'+yt+'YouTube</a></span></div></div>';
  function fit(){f.style.marginLeft='0';f.style.width='';var r=f.getBoundingClientRect(),W=document.documentElement.clientWidth;if(Math.abs(r.left)>1||Math.abs(r.width-W)>1){f.style.marginLeft=(-r.left)+'px';f.style.width=W+'px'}}
  function put(){document.body.appendChild(f);fit();addEventListener('resize',fit)}
  if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
})();
