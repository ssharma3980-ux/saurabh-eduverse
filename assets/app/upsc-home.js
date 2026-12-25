/* UPSC cinematic banner on the home page, right under the hero */
(function(){
var sp='';for(var i=0;i<24;i++)sp+='<line x1="50" y1="50" x2="50" y2="7" transform="rotate('+i*15+' 50 50)"/>';
var stars='';for(var j=0;j<28;j++)stars+='<i style="left:'+(j*37%100)+'%;top:'+(j*53%100)+'%;animation-delay:'+(j%7*.4)+'s"></i>';
var css='.up-row{max-width:1100px;margin:18px auto;padding:0 14px;display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))}.up-row>section{margin:0!important;padding:0!important;max-width:none!important}.up-row>section>div{height:100%;box-sizing:border-box}'+
'.upc{max-width:1100px;margin:18px auto;padding:0 14px}.upc-in{position:relative;overflow:hidden;border-radius:26px;padding:34px 18px;text-align:center;color:#fff;background:radial-gradient(circle at 12% 0,#ff7a00cc,transparent 46%),radial-gradient(circle at 88% 100%,#0fae4bcc,transparent 46%),radial-gradient(circle at 90% 5%,#d6249fb0,transparent 40%),radial-gradient(circle at 5% 100%,#0bb8e8b0,transparent 40%),#0b0a2e;box-shadow:0 18px 45px #0b0a2e66}'+
'.upc svg{position:absolute;left:50%;top:50%;width:360px;height:360px;margin:-180px;opacity:.16;stroke:#fff;fill:none;animation:upspin 60s linear infinite}.upc i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;animation:uptw 2.8s ease-in-out infinite}'+
'.upc-t{position:relative}.upc small{letter-spacing:4px;color:#ffd166;font-weight:800}.upc h2{margin:8px 0;font:900 clamp(2rem,8vw,3.6rem)/1.1 Georgia,serif;background:linear-gradient(90deg,#ff9933,#fff,#3ee07a,#ffd166,#ff9933);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:upsh 6s linear infinite}.upc p{color:#e8ecff;margin:0 0 14px}'+
'.upc a{display:inline-block;margin:6px;padding:14px 24px;border-radius:999px;font-weight:800;text-decoration:none;color:#fff;background:linear-gradient(90deg,#ff6a00,#d6249f);box-shadow:0 0 22px #ff6a0099}.upc a+a{background:linear-gradient(90deg,#0a9f4a,#0787c9);box-shadow:0 0 22px #0bb8e899}'+
'@keyframes upspin{to{transform:rotate(360deg)}}@keyframes upsh{to{background-position:-200% center}}@keyframes uptw{50%{opacity:.15}}@media(prefers-reduced-motion:reduce){.upc *{animation:none!important}}';
var box='<section class="upc" aria-labelledby="upscT"><div class="upc-in">'+stars+'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" stroke-width="3"/>'+sp+'</svg><div class="upc-t"><img src="app/icons/logo-icon.jpg" alt="Saurabh Eduverse logo" style="width:76px;height:76px;border-radius:50%;border:3px solid #ffd166;display:block;margin:0 auto 8px"><small>SAURABH EDUVERSE</small><h2 id="upscT">UPSC Exam Arena</h2><p>5 model papers · CSAT · Mains · 1000 practice questions</p><a href="upsc/">▶ Model Papers</a><a href="upsc/practice.html">⚡ Practice 1000</a></div></div></section>';
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
var h=V.home;V.home=function(){var o=h.apply(this,arguments),a=o.indexOf('<section class="bdh ');
if(a<0){var i=o.indexOf('</section>');return i<0?box+o:o.slice(0,i+10)+box+o.slice(i+10)}
var b=o.indexOf('</section>',a)+10;return o.slice(0,a)+'<div class="up-row">'+o.slice(a,b)+box+'</div>'+o.slice(b)};
try{if(view==='home')render()}catch(e){}
})();
