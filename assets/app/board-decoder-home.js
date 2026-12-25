/* Board Decoder (Class 10 CBSE): a link on the Exams page. Pages live in board-decoder/. */
(function(){
function bdHi(){try{return store.get('lang','en')==='hi'}catch(e){return false}}
var _x=V.exams;V.exams=function(){var o=_x.apply(this,arguments),k='<div class="xdisc">',i=o.indexOf(k);if(i<0)return o;var j=o.indexOf('</div>',i);var h=bdHi();
 return o.slice(0,j)+'<p><a href="board-decoder/" style="font-weight:700">🧭 '+(h?'बोर्ड डिकोडर: कक्षा 10 सीबीएसई, 10 साल के बोर्ड पेपर अंकों के हिसाब से डिकोड →':'Board Decoder: CBSE Class 10, ten years of board papers decoded by marks →')+'</a></p>'+o.slice(j)};
try{if(view==='exams')render()}catch(e){}
})();
