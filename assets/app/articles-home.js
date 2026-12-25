/* Articles tile in the More section. Page lives in articles/. Remove the script tag in index.html to undo. */
(function(){
if(typeof V==='undefined'||!V.more||window.__articlesHome)return;window.__articlesHome=1;
var o=V.more;V.more=function(){var s=o.apply(this,arguments),h=false;try{h=uxHi()}catch(e){}
var t='<a class="ux-tile w" href="articles/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">📰</span><b>'+(h?'विज्ञान लेख':'Articles')+'</b></a>',i=s.lastIndexOf('</div></div>');
return i<0?s+t:s.slice(0,i)+t+s.slice(i)};
try{if(view==='more')render()}catch(e){}
})();
