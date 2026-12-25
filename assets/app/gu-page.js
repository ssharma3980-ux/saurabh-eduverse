/* Gujarati for whole pages (2026-12-24). Loaded only when the site language is Gujarati.
   Every piece of text on the page is looked up in data/gu/<page file>.json, which the server's nightly job fills.
   Text without a translation stays in English. The queue builder uses guSegments() from this same file, so both sides
   cut the page into the same pieces. */
(function(W){
const INLINE=/^(B|I|EM|STRONG|SUB|SUP|SPAN|A|BR|SMALL|CODE|U|MARK|ABBR)$/,SKIP=/^(SCRIPT|STYLE|SVG|NOSCRIPT|TEXTAREA|INPUT|SELECT|CODE|PRE|MATH|CANVAS)$/i;
const words=s=>s!=='Saurabh Eduverse'&&/[A-Za-z]{3}/.test(s.replace(/<[^>]*>/g,' ').replace(/&[a-z]+;/g,' '));
const norm=s=>s.replace(/\s+/g,' ').trim();
const allInline=e=>[...e.children].every(c=>INLINE.test(c.tagName)&&!SKIP.test(c.tagName)&&allInline(c));
const fp=s=>{let a=0x811c9dc5,b=0x1234567;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,16777619)^(b>>>13)}return 'p'+(a>>>0).toString(36)+(b>>>0).toString(36)};
/* pieces: {el, s} for a whole element with text in it, {node, s} for loose text beside block elements */
function segments(root){const out=[];(function walk(e){if(SKIP.test(e.tagName)||e.getAttribute('translate')==='no'||(e.closest&&/^(hi|gu|sa)$/.test(e.getAttribute('lang')||'')&&e!==root))return;
 const loose=[...e.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim());
 if(loose.length&&allInline(e)){const s=norm(e.innerHTML);if(words(s))out.push({el:e,s});return}
 loose.forEach(n=>{const s=norm(n.nodeValue);if(words(s))out.push({node:n,s})});[...e.children].forEach(walk)})(root);return out}
W.guSegments=segments;W.guKey=fp;
if(W.GU_BUILD)return;
const read=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}};
const key=()=>location.pathname.replace(/index\.html$/,'');
if(read('se_lang','en')!=='gu')return;
const back=[];let D=null;
const apply=()=>{if(!D)return;segments(document.body).forEach(p=>{const t=D[fp(p.s)];if(!t)return;
 if(p.el){back.push([p.el,p.el.innerHTML,1]);p.el.innerHTML=t[0]}else{back.push([p.node,p.node.nodeValue,0]);p.node.nodeValue=' '+t[0].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>')+' '}})};
const undo=()=>{while(back.length){const [n,s,h]=back.pop();if(h)n.innerHTML=s;else n.nodeValue=s}};
function bar(done,all){const st=document.createElement('style');st.textContent='.gu-pg{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:center;padding:8px 14px;font-size:.9rem}.gu-pg span{display:inline-flex;border:1px solid currentColor;border-radius:999px;overflow:hidden}.gu-pg button{min-height:40px;padding:4px 16px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer}.gu-pg button.on{background:#0B1F5C;color:#fff;font-weight:700}.gu-pg button:focus-visible{outline:3px solid #2F8FE8;outline-offset:-3px}';document.head.appendChild(st);
 const b=document.createElement('div');b.className='gu-pg';b.setAttribute('translate','no');b.innerHTML='<span role="group" aria-label="પાનાની ભાષા"><button type="button">ગુજરાતી</button><button type="button">English</button></span><small></small>';
 const [g,e]=b.querySelectorAll('button'),m=b.querySelector('small');
 const set=en=>{undo();if(!en)apply();document.documentElement.lang=en?'en':'gu';g.className=en?'':'on';e.className=en?'on':'';g.setAttribute('aria-pressed',!en);e.setAttribute('aria-pressed',en);
  m.textContent=!done?'આ પાનાનો ગુજરાતી અનુવાદ હજી આવવાનો છે.':en?'':done<all?'અનુવાદ ચાલુ છે: '+Math.floor(done/all*100)+'% તૈયાર.':'કમ્પ્યુટરથી કરેલો અનુવાદ. શંકા હોય તો English જુઓ.'};
 g.onclick=()=>{localStorage.setItem('se_guEn','false');set(false)};e.onclick=()=>{localStorage.setItem('se_guEn','true');set(true)};
 const h=document.querySelector('header');if(h)h.after(b);else document.body.prepend(b);set(read('se_guEn',false)===true)}
fetch('/data/gu/index.json?d='+new Date().toISOString().slice(0,10)).then(r=>r.json()).then(ix=>{const g=ix.g[key()];if(!g)return bar(0,1);
 return fetch('/data/gu/'+g[0]+'.json?v='+g[1]).then(r=>r.json()).then(j=>{D=j;bar(g[2],g[3])})}).catch(()=>{});
})(window);
