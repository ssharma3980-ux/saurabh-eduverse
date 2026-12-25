/* AURA on the home page and in the main menu: one tile, one menu item. Remove the script tag in index.html to undo. */
(function(){
 if(typeof NAV==='undefined'||typeof UXT==='undefined'||NAV.some(function(n){return n[0]==='aura'}))return;
 var I='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="4" width="15" height="13" rx="6"/><path d="M2.5 9v3.5M21.5 9v3.5M9.2 9.6v1.2M14.8 9.6v1.2M9.7 13.4c1.4 1 3.2 1 4.6 0M8 20.5c2.5-1 5.5-1 8 0"/></svg>';
 NAV.splice(1,0,['aura',I]);
 T.en.aura='AURA';if(T.hi)T.hi.aura='AURA';if(T.gu)T.gu.aura='AURA';
 UXT.unshift(['aura','AURA AI Teacher','AURA एआई शिक्षक','aura']);
 var g=go;go=function(v){if(v==='aura'){location.href='aura/';return}return g.apply(this,arguments)};
 /* the older "AI Tutor" tile under More opened the same page; Eduverse Test takes its place */
 var m=V.more;V.more=function(){return m.apply(this,arguments).replace(/<a class="ux-tile w" href="chatbot\/"[\s\S]*?<\/a>/,'<a class="ux-tile w" href="personality/aptitude/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">🎯</span><b>'+(T[typeof lang==='string'&&T[lang]?lang:'en'].eduverse||'Eduverse Test')+'</b></a>')};
 /* phones: the bottom bar holds eight buttons, so Eduverse Test stays under More there */
 var s=document.createElement('style');s.textContent='#bnav button[onclick="go(\'eduverse\')"]{display:none}';document.head.appendChild(s);
 function fit(){var b=document.getElementById('bnav');if(b)b.style.gridTemplateColumns='repeat('+[].filter.call(b.children,function(x){return !/eduverse/.test(x.getAttribute('onclick')||'')}).length+',minmax(0,1fr))'}
 var r=render;render=function(){var x=r.apply(this,arguments);fit();return x};
 if(document.querySelector('#nav button'))render();
})();
