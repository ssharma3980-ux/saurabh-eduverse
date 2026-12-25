/* Speed check overlay. Loads only with ?perf=1 in the address. Shows paint times, layout shifts (with the element that moved)
   and how long each tap took to show a response. Nothing is sent anywhere. */
(function(){
var out={fcp:0,lcp:0,lcpEl:'',cls:0,shifts:[],taps:[],long:0,longN:0,lt:[],rn:[]};
function sel(n){try{if(!n||!n.tagName)return String(n&&n.nodeName||'?');var s=n.tagName.toLowerCase();if(n.id)s+='#'+n.id;if(n.className&&typeof n.className==='string')s+='.'+n.className.trim().split(/\s+/).slice(0,2).join('.');var p=n.parentElement;if(p&&p.tagName)s=(p.id?p.tagName.toLowerCase()+'#'+p.id:p.tagName.toLowerCase())+'>'+s;return s}catch(e){return '?'}}
function ob(type,fn,o){try{new PerformanceObserver(function(l){l.getEntries().forEach(fn)}).observe(Object.assign({type:type,buffered:true},o||{}))}catch(e){}}
ob('paint',function(e){if(e.name==='first-contentful-paint')out.fcp=e.startTime});
ob('largest-contentful-paint',function(e){if(e.element&&e.element.id==='perfdbg')return;out.lcp=e.startTime;out.lcpEl=sel(e.element)+(e.url?' '+e.url.split('/').pop():'')});
ob('layout-shift',function(e){if(e.hadRecentInput)return;if((e.sources||[]).some(function(x){return x.node&&x.node.id==='perfdbg'}))return;out.cls+=e.value;out.shifts.push({t:Math.round(e.startTime),v:e.value.toFixed(3),src:(e.sources||[]).map(function(s){return sel(s.node)+' y'+Math.round(s.previousRect.y)+'→'+Math.round(s.currentRect.y)+' h'+Math.round(s.previousRect.height)+'→'+Math.round(s.currentRect.height)}).join(' | ')})});
ob('longtask',function(e){out.long+=e.duration;out.longN++;out.lt.push(Math.round(e.startTime)+'+'+Math.round(e.duration))});
document.addEventListener('DOMContentLoaded',function(){['render','go','homeRefresh','loadBanks'].forEach(function(n){var f=window[n];if(typeof f!=='function')return;try{window[n]=function(){var t=performance.now();var r=f.apply(this,arguments);out.rn.push(n+(n==='go'?'('+arguments[0]+')':'')+' '+Math.round(performance.now()-t)+'ms @'+Math.round(t));return r}}catch(e){}})});
ob('event',function(e){if(/click|pointerup|keydown/.test(e.name))out.taps.push(e.name+' '+Math.round(e.duration)+'ms on '+sel(e.target))},{durationThreshold:16});
function show(){var d=document.getElementById('perfdbg');if(!d){d=document.createElement('pre');d.id='perfdbg';d.style.cssText='position:fixed;left:4px;right:4px;bottom:80px;max-height:55vh;overflow:auto;z-index:2147483647;background:rgba(0,0,0,.85);color:#7CFC9A;font:11px/1.35 monospace;padding:8px;border-radius:8px;white-space:pre-wrap;pointer-events:auto';document.documentElement.appendChild(d)}
var nav=performance.getEntriesByType('navigation')[0]||{};
d.textContent='FCP '+Math.round(out.fcp)+'ms  LCP '+Math.round(out.lcp)+'ms ('+out.lcpEl+')\nDCL '+Math.round(nav.domContentLoadedEventEnd||0)+'ms  load '+Math.round(nav.loadEventEnd||0)+'ms  html '+Math.round((nav.transferSize||0)/1024)+'KB\nCLS '+out.cls.toFixed(3)+'  long tasks '+out.longN+' ('+Math.round(out.long)+'ms)\nLONG: '+out.lt.join(' ')+'\nCALLS: '+out.rn.slice(-10).join(', ')+'\nSHIFTS:\n'+out.shifts.slice(0,12).map(function(s){return s.t+'ms '+s.v+' '+s.src}).join('\n')+'\nTAPS:\n'+out.taps.slice(-8).join('\n')}
setInterval(show,1000);
})();
