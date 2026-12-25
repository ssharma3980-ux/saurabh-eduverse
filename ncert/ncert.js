// NCERT section: theme, shelf, search, finished chapters, section tabs. Pages work without it too.
(function(){var D=document,R=D.documentElement,K='se-ncert-done',done={};
R.classList.add('js');
try{done=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
var $=function(q,r){return [].slice.call((r||D).querySelectorAll(q))},$1=function(q,r){return (r||D).querySelector(q)};
var th=$1('.th'),lab=function(){th.setAttribute('aria-label',R.dataset.theme==='dark'?'Light theme':'Dark theme')};
if(th){th.hidden=false;lab();th.onclick=function(){var t=R.dataset.theme==='dark'?'light':'dark';R.dataset.theme=t;lab();try{localStorage.setItem('se_theme',JSON.stringify(t))}catch(e){}}}
addEventListener('storage',function(e){if(e.key==='se_theme'){try{var t=JSON.parse(e.newValue);if(t==='dark'||t==='light'){R.dataset.theme=t;lab()}}catch(x){}}});
var mb=$1('.mb'),nv=$1('.nv');if(mb){mb.hidden=false;var men=function(o){nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
 mb.onclick=function(){men(!nv.classList.contains('open'))};D.addEventListener('click',function(e){if(!e.target.closest('.hd'))men(false)});D.addEventListener('keydown',function(e){if(e.key==='Escape')men(false)})}
var ix=$1('.ix');
if(ix){
 $('.bk a[data-id]').forEach(function(a){if(done[a.dataset.id])a.className='ok'});
 $('.nn').forEach(function(p){var n=+p.dataset.n,k=$('a.ok',p.closest('.bk')).length;if(k)p.textContent=k+' of '+n+' chapters finished'});
 $('.bk').forEach(function(b){var n=$('li',b).length;if(n<5)return;b.classList.add('few');var x=D.createElement('button');x.type='button';x.className='va';x.innerHTML='<span>View all '+n+' chapters ↓</span>';x.onclick=function(){b.classList.remove('few');var l=$('li a',b)[4];x.remove();l&&l.focus({preventScroll:true})};b.appendChild(x)});
 var sr=D.createElement('div'),res=D.createElement('div'),q;sr.className='sr';sr.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="14" cy="14" r="8.5"/><path d="M20.5 20.5L28 28"/></svg><input type="search" placeholder="Search chapters" aria-label="Search chapters" autocomplete="off">';res.className='bk res on';res.setAttribute('aria-live','polite');q=$1('input',sr);
 var bar=function(sec){var b=$1('.bks',sec);b.appendChild(sr);b.appendChild(res)};
 var find=function(){var v=q.value.trim().toLowerCase(),b=sr.parentNode;sr.classList.toggle('has',!!v);b.classList.toggle('fq',!!v);res.innerHTML='';if(!v)return;
  var L=$('.bk:not(.res) a[data-id]').filter(function(a){return $1('span',a).textContent.toLowerCase().indexOf(v)>=0}),cur=$1('.ct a.on').dataset.c;
  L.sort(function(a,b){return (b.dataset.id[6]===cur)-(a.dataset.id[6]===cur)});
  var h=D.createElement('p');h.className='rc';h.textContent=L.length?L.length+(L.length===1?' chapter found':' chapters found'):'No chapter has this word in its name. Try another word.';res.appendChild(h);
  var o=D.createElement('ol');L.slice(0,30).forEach(function(a){var li=D.createElement('li'),c=a.cloneNode(true),s=$1('span',c),t=D.createElement('small'),bk=a.closest('.bk');li.className=bk.className.replace(/bk|on|few/g,'').trim();t.textContent='Class '+a.dataset.id[6]+' '+$1('h3',bk).textContent+(/part-2/.test(a.dataset.id)?', Part 2':'');s.appendChild(t);$1('i',c).textContent=+a.dataset.id.slice(-2);li.appendChild(c);o.appendChild(li)});res.appendChild(o)};
 q.addEventListener('input',find);
 var show=function(h,jump){var m=/^#c([6789])(?:-(.+))?$/.exec(h||'')||[0,'6'];var c=m[1],sec=D.getElementById('c'+c),b=m[2]&&D.getElementById('c'+c+'-'+m[2]);
  if(!b)b=$1('.bk:not(.res)',sec);
  if(q.value){q.value='';find()}
  bar(sec);sr.hidden=!b;
  $('.cl').forEach(function(s){s.classList.toggle('on',s===sec)});
  $('.ct a').forEach(function(a){a.classList.toggle('on',a.dataset.c===c);a.setAttribute('aria-current',a.dataset.c===c)});
  $('.bk:not(.res)').forEach(function(x){x.classList.toggle('on',x===b)});
  $('.sp',sec).forEach(function(a){a.classList.toggle('on',!!b&&a.getAttribute('href')==='#'+b.id)});
  if(jump&&b&&b.getBoundingClientRect().top>innerHeight*.8)b.scrollIntoView({block:'center'})};
 ix.addEventListener('click',function(e){var a=e.target.closest('.ct a,.sp');if(!a)return;e.preventDefault();if(a.classList.contains('off'))return;var h=a.getAttribute('href');history.replaceState(null,'',h);show(h,a.classList.contains('sp'))});
 addEventListener('hashchange',function(){show(location.hash)});
 var last='';try{last=localStorage.getItem('se-ncert-last')||''}catch(e){}
 show(location.hash||last);return}
var ch=$1('.ch');if(!ch)return;
var id=ch.dataset.id,p=id.split('/');try{localStorage.setItem('se-ncert-last','#c'+p[0].slice(6)+'-'+p[1])}catch(e){}
var b=D.querySelector('.done');if(b){b.hidden=false;var hi=p[1]==='hindi',t0=b.textContent,set=function(){var d=!!done[id];b.classList.toggle('on',d);b.setAttribute('aria-pressed',d);b.textContent=d?(hi?'पाठ पूरा, बहुत अच्छे!':'Finished, well done!'):t0};set();
 b.onclick=function(){if(done[id])delete done[id];else done[id]=1;try{localStorage.setItem(K,JSON.stringify(done))}catch(e){}set()}}
var tabs=$('.sn a');if('IntersectionObserver' in window&&tabs.length){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;tabs.forEach(function(a){var o=a.getAttribute('href')==='#'+e.target.id;if(o&&!a.classList.contains('on')){var w=a.parentNode;w.scrollTo({left:a.offsetLeft-w.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}a.classList.toggle('on',o)})})},{rootMargin:'-25% 0px -70% 0px'});$('.pg>section').forEach(function(s){io.observe(s)})}
})();
/* Gujarati pages: loaded only when the site language is Gujarati */
try{if(localStorage.getItem('se_lang')==='"gu"'){var gs=document.createElement('script');gs.src='/assets/app/gu-page.js?v=1';document.head.appendChild(gs)}}catch(e){}
