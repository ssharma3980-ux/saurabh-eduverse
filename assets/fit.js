/* Saurabh Eduverse: the visitor's choice on the pages outside the app (games, exam library, worksheets). It reads the class, stream or exam
   chosen on the start page and leaves only what fits it; the rules are those of HOME.fits() in assets/app/fits.js.
   SE_FIT is null for a guest, a teacher or no choice, and with ?all=1: then everything shows. Loads before the page's own script. */
(function(){
var get=function(k){try{return JSON.parse(localStorage.getItem('se_'+k))||''}catch(e){return ''}},F=null;
var SUB={pcm:['Physics','Chemistry','Mathematics'],pcb:['Physics','Chemistry','Biology']},LIB={pcm:['jee','adv'],pcb:['neet'],com:['cuet'],arts:['cuet'],cuet:['cuet']},WS={pcm:['jee'],pcb:['neet']};
var who=get('who'),g=who==='exam'?get('goal'):who==='school'?get('sg'):'',c=+get('cls')||0,k='';
if(!/[?&]all=1/.test(location.search)&&/^(school|exam|parent)$/.test(who)){
 if(g){k={jee:'pcm',neet:'pcb',cuet:'cuet'}[g]||'';if(k)F={c:0}}
 else if(c&&who!=='exam'){k=c>10?get('st'):'';if(c<11||LIB[k])F={c:c}}
}
if(F){F.sub=SUB[k]||null;F.lib=LIB[k]||null;F.ws=WS[k]||(c===10&&F.c?['cbse10']:null);
 var senior=!F.c||F.c>10,sci=!senior||!!F.sub,bio=!senior||k==='pcb';
 F.game=function(x){return x.fun?true:x.app?/career/.test(x.path)&&(senior||F.c>8):sci&&(F.c?x.cls===F.c:x.cls>10)};
 F.lab=function(x){return sci&&(senior||F.c>5)&&(/\/bio\//.test(x.url)?bio:/chemlab|ptable/.test(x.url)?senior||F.c>8:true)};
 var one=function(t){if(!senior)return t;t=String(t||'').replace(/JEE (&|and) NEET/g,bio?'NEET':'JEE');return bio?t:t.replace(/ (&|and) Biology/g,'')};
 if(window.EDU_GAMES)window.EDU_GAMES=EDU_GAMES.filter(F.game).map(function(x){return x.topicText?Object.assign({},x,{topicText:one(x.topicText)}):x});
 if(window.EDU_LABS){window.EDU_LABS=EDU_LABS.filter(F.lab);var h=document.getElementById('labTitle');if(h)h.hidden=!EDU_LABS.length}
 /* the Class 11 and 12 quiz games: a JEE or PCM student gets the Physics half */
 if(window.QUEST&&senior&&F.sub){var s=QUEST.sources.filter(function(x){return F.sub.indexOf(x.subj)>=0});if(s.length)QUEST.sources=s;QUEST.tagline=one(QUEST.tagline)}
 /* Class 10 cards at the top of the exam library */
 var lf=document.getElementById('libFor');if(F.lib&&lf)lf.textContent=({pcm:'JEE Main and JEE Advanced',pcb:'NEET UG'})[k]||'CUET UG';
 if(F.lib)document.querySelectorAll('[data-only="10"]').forEach(function(e){e.style.display='none'});
 var m=document.querySelector('main');if(m&&(window.EDU_GAMES||F.lib||F.ws)){var p=document.createElement('p');p.className='se-all';p.style.cssText='text-align:center;margin:28px 0 8px';p.innerHTML='<a href="?all=1" style="display:inline-block;padding:12px 16px">Show everything on this page</a>';m.appendChild(p)}
}
window.SE_FIT=F;
})();
