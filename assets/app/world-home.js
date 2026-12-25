/* Saurabh Eduverse World: opens world/ for go('world') and fetches it early when its card is touched. The card itself is in home.js. Pages live in world/. Remove the script tag in index.html to undo. */
(function(){
if(typeof V==='undefined'||window.__worldHome)return;window.__worldHome=1;
/* start fetching the World only when a visitor touches or points at the banner */
function warm(e){if(!e.target.closest||!e.target.closest('.ds-world,a[href="world/"]'))return;removeEventListener('pointerover',warm);removeEventListener('touchstart',warm);var l=document.createElement('link');l.rel='prefetch';l.href='world/';document.head.appendChild(l)}
addEventListener('pointerover',warm,{passive:true});addEventListener('touchstart',warm,{passive:true});
if(typeof UXT!=='undefined'&&!UXT.some(function(t){return t[0]==='world'})){UXT.unshift(['world','Eduverse World 3D','एडुवर्स वर्ल्ड 3D','../world/card-m']);var g=go;go=function(v){if(v==='world'){location.href='world/';return}return g.apply(this,arguments)}}
try{if(view==='home')render()}catch(e){}
})();
