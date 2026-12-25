/* Keeps every visitor on the newest home page. Phones and the installed app often bring back an old open page without loading it again.
   When a page is opened or brought back, this asks the server when index.html last changed. If it is newer: the home screen reloads by itself;
   anywhere else (a test, a lesson) a small button is shown, so nobody loses their work. */
(function(){
if(!window.fetch||!/^https?:$/.test(location.protocol))return;
var mine=Date.parse(document.lastModified)||Date.now(),last=0,K='seFresh';
function seen(v){try{if(v===undefined)return sessionStorage.getItem(K);sessionStorage.setItem(K,v)}catch(e){return v===undefined?null:0}}
function home(){try{return view==='home'}catch(e){return false}}
function busy(){var a=document.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||document.querySelector('dialog[open]')}
function bar(){if(document.getElementById('seNew'))return;var h=false;try{h=store.get('lang','en')==='hi'}catch(e){}
 var b=document.createElement('button');b.id='seNew';b.type='button';b.textContent=h?'नया अपडेट आया है · यहाँ दबाएँ':'New update ready · Tap to refresh';
 b.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:99999;min-height:48px;padding:12px 22px;border:0;border-radius:999px;background:#231708;color:#f4d58d;font-family:inherit;font-weight:700;font-size:16px;box-shadow:0 10px 30px rgba(0,0,0,.35)';
 b.onclick=function(){location.reload()};document.body.appendChild(b)}
function check(){if(document.hidden||Date.now()-last<20000)return;last=Date.now();
 fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(function(r){var m=r.ok&&r.headers.get('last-modified'),t=m&&Date.parse(m);if(!t||t<=mine+1500)return;
  if(home()&&!busy()&&seen()!==m){seen(m);location.reload()}else bar()}).catch(function(){})}
document.addEventListener('visibilitychange',check);window.addEventListener('pageshow',function(e){if(e.persisted){last=0;check()}});window.addEventListener('focus',check);
setInterval(check,600000);setTimeout(check,4000);
})();
