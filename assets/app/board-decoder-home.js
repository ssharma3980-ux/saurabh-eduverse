/* Board Decoder (Class 10 CBSE): home page section right under the hero, and a link on the Exams page. Pages live in board-decoder/. */
(function(){
var BDS=[['science','🔬','Science','विज्ञान'],['maths','📐','Maths','गणित'],['social-science','🌏','Social Science','सामाजिक विज्ञान'],['english','📖','English','अंग्रेज़ी'],['hindi','✍️','Hindi','हिंदी']];
function bdHi(){try{return store.get('lang','en')==='hi'}catch(e){return false}}
function bdHome(){var h=bdHi();
 return '<section class="bdh reveal" aria-labelledby="bdhT"><div class="bdh-in"><div class="bdh-txt"><p class="bdh-eye">'+(h?'कक्षा 10 · सीबीएसई बोर्ड 2027':'Class 10 · CBSE Board 2027')+'</p>'+
 '<h2 id="bdhT">'+(h?'बोर्ड डिकोडर':'Board Decoder')+'</h2>'+
 '<p>'+(h?'पिछले 10 साल के बोर्ड पेपर और 2026-27 का सैंपल पेपर, अंकों के हिसाब से डिकोड: 1, 2, 3, 4 और 5 अंक के सवाल और 5 मॉडल पेपर।':'Ten years of board papers and the 2026-27 sample paper, decoded by marks: 1, 2, 3, 4 and 5-mark questions and 5 model papers.')+'</p>'+
 '<p class="bdh-note">'+(h?'तैयारी के लिए प्राथमिकता का संकेत, पक्की भविष्यवाणी नहीं।':'A priority signal for your preparation, not a guaranteed prediction.')+'</p></div>'+
 '<div class="bdh-sub">'+BDS.map(function(s){return '<a href="board-decoder/'+s[0]+'/"><span aria-hidden="true">'+s[1]+'</span>'+(h?s[3]:s[2])+'</a>'}).join('')+'</div>'+
 '<a class="bdh-btn" href="board-decoder/">'+(h?'बोर्ड डिकोडर खोलें →':'Open Board Decoder →')+'</a></div></section>';
}
document.head.insertAdjacentHTML('beforeend','<style>.bdh{max-width:1100px;margin:18px auto;padding:0 14px}.bdh-in{border-radius:22px;padding:22px;color:#fff;background:radial-gradient(120% 90% at 0% 0%,#1e3a8a,#0b1f4d 60%,#060f2b);border-bottom:3px solid #d4af37;display:grid;gap:14px}.bdh-eye{margin:0;color:#f4d58d;font-size:.8rem;font-weight:700;letter-spacing:1.2px;text-transform:uppercase}.bdh h2{margin:.1em 0;color:#fff;font:700 clamp(1.8rem,4vw,2.5rem) Georgia,serif}.bdh-txt p{margin:0;opacity:.92;max-width:720px}.bdh .bdh-note{margin-top:6px;font-size:.85rem;color:#f4d58d;opacity:1}.bdh-sub{display:flex;flex-wrap:wrap;gap:8px}.bdh-sub a{display:inline-flex;gap:6px;align-items:center;min-height:44px;padding:8px 14px;border-radius:999px;background:#ffffff14;border:1px solid #ffffff40;color:#fff;text-decoration:none;font-weight:700}.bdh-sub a:hover{background:#ffffff26}.bdh-btn{justify-self:start;display:inline-flex;align-items:center;min-height:44px;padding:10px 18px;border-radius:12px;background:#d4af37;color:#0b1a3a;font-weight:800;text-decoration:none}</style>');
var _h=V.home;V.home=function(){var o=_h.apply(this,arguments),i=o.indexOf('</section>');return i<0?bdHome()+o:o.slice(0,i+10)+bdHome()+o.slice(i+10)};
var _x=V.exams;V.exams=function(){var o=_x.apply(this,arguments),k='<div class="xdisc">',i=o.indexOf(k);if(i<0)return o;var j=o.indexOf('</div>',i);var h=bdHi();
 return o.slice(0,j)+'<p><a href="board-decoder/" style="font-weight:700">🧭 '+(h?'बोर्ड डिकोडर: कक्षा 10 सीबीएसई, 10 साल के बोर्ड पेपर अंकों के हिसाब से डिकोड →':'Board Decoder: CBSE Class 10, ten years of board papers decoded by marks →')+'</a></p>'+o.slice(j)};
try{if(view==='home'||view==='exams')render()}catch(e){}
})();
