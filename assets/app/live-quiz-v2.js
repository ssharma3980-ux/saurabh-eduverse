/* Saurabh Eduverse app code, moved out of index.html for speed (cached, parsed off the main thread). Edit here; index.html loads it at the same place. */
/* ===== Live Quiz v2: new design + English Academy source + "Upload any file" source ===== */
(function(){
const I='home/lq/',LH=(e,h)=>uxHi()?h:e;
LQ.set=LQ.set||{};
/* ---------- English Academy ---------- */
let EA_LOAD=null;
function eaLoad(){if(window.EA_G&&window.EA_TEST&&window.EA_VOCAB)return Promise.resolve();if(EA_LOAD)return EA_LOAD;
 const files=['grammar1','grammar2','grammar3','grammar4','content','kids','teens','more','more2','vocab2'];
 EA_LOAD=files.reduce((p,f)=>p.then(()=>new Promise((res,rej)=>{const s=document.createElement('script');s.src='english/'+f+'.js';s.onload=res;s.onerror=()=>rej(f);document.head.appendChild(s)})),Promise.resolve()).then(()=>{if(view==='live')render()}).catch(()=>{EA_LOAD=null});
 return EA_LOAD}
const LVMAP={easy:['A1','A2'],std:['B1','B2'],adv:['C1','C2']};
function engTopics(){if(!window.EA_G)return[];const t=[{id:'_test',n:'Level test (A1–C2)',ic:'🎯'},{id:'_vocab',n:'Vocabulary meanings',ic:'📚'}];
 EA_G.filter(g=>g.q&&g.q.length).forEach(g=>t.push({id:g.id,n:g.t,ic:'✏️',lv:g.lv}));return t}
function mk(q,o,a,ex){return {q:String(q),o:o.map(String),a,ex:String(ex||'')}}
function engPool(){if(!window.EA_G)return[];const s=LQ.set,sel=s.eng&&s.eng.length?s.eng:null,lv=s.lv?LVMAP[s.lv]:null;const out=[];
 EA_G.forEach(g=>{if(sel&&!sel.includes(g.id))return;if(lv&&!lv.includes(g.lv))return;(g.q||[]).forEach(r=>{if(r[1]&&r[1].length===4)out.push(mk(r[0],r[1],r[2],r[3]+' 📘 '+g.t))})});
 if(!sel||sel.includes('_test'))EA_TEST.forEach(r=>{if(lv&&!lv.includes(r[0]))return;if(r[2].length===4)out.push(mk(r[1],r[2],r[3],'Level '+r[0]+' · English level test'))});
 if(!sel||sel.includes('_vocab')){const shuf=shuffle;const vocabQs=function(ws,all){const out=[];const pick=(arr,k,x)=>shuf(arr.filter(y=>y!==x)).slice(0,k);ws.forEach(w=>{const ot=pick(all,3,w);if(ot.length<3)return;let o;
o=shuf([w[1],...ot.map(x=>x[1])]);out.push({q:`What does “${w[0]}” mean?`,o,a:o.indexOf(w[1]),ex:`${w[0]} = ${w[1]} (${w[2]}). ${w[3]}`});
o=shuf([w[0],...ot.map(x=>x[0])]);out.push({q:`Which word means “${w[1]}”?`,o,a:o.indexOf(w[0]),ex:`${w[0]} = ${w[1]}. ${w[3]}`});
o=shuf([w[0],...ot.map(x=>x[0])]);out.push({q:`Which English word means “${w[2]}”?`,o,a:o.indexOf(w[0]),ex:`${w[2]} = ${w[0]}`});
const re=new RegExp('\\b'+w[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');if(re.test(w[3])){o=shuf([w[0],...ot.map(x=>x[0])]);out.push({q:'Fill in the blank: '+w[3].replace(re,'______'),o,a:o.indexOf(w[0]),ex:`${w[3]} — ${w[0]} = ${w[1]}`})}});return out};const sets=EA_VOCAB.filter(v=>!lv||lv.includes(v.lv));const all=[].concat(...EA_VOCAB.map(v=>v.w));sets.forEach(v=>vocabQs(v.w,v.w).forEach(q=>out.push(mk(q.q,q.o,q.a,q.ex+' · '+v.t))))}
 return out}
/* ---------- File reading ---------- */
const LIBS={pdf:'vendor/pdf.min.js',mammoth:'vendor/mammoth.browser.min.js',tess:'vendor/tess/tesseract.min.js',zip:'vendor/jszip.min.js',xlsx:'vendor/xlsx.full.min.js'};
async function ocr(img,cb){await lib('tess');const w=await Tesseract.createWorker('eng',1,{workerPath:'vendor/tess/worker.min.js',corePath:'vendor/tess/',langPath:'vendor/tess',gzip:false,logger:m=>{if(cb&&m.status==='recognizing text')cb(m.progress)}});try{const r=await w.recognize(img);return r.data.text}finally{await w.terminate()}}
const _ld={};function lib(k){return _ld[k]||(_ld[k]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=LIBS[k];s.onload=res;s.onerror=()=>{delete _ld[k];rej(new Error('Could not load the file reader. Check your internet connection.'))};document.head.appendChild(s)}))}
function fst(m,busy){LQ.fileMsg=m;LQ.fileBusy=!!busy;const el=document.getElementById('lqFileMsg');if(el)el.innerHTML=m;else if(view==='live')render()}
async function readText(f){const n=f.name.toLowerCase(),ext=n.split('.').pop(),type=f.type||'';
 if(/^(txt|csv|tsv|md|json|html?|rtf)$/.test(ext)||type.startsWith('text/')){let t=await f.text();if(ext==='json'){try{return jsonQs(JSON.parse(t))||t}catch(e){}}if(/html?/.test(ext)){const d=new DOMParser().parseFromString(t,'text/html');t=d.body.innerText}if(ext==='rtf')t=t.replace(/\\par[d]?/g,'\n').replace(/\{\*?\\[^{}]+}|[{}]|\\[a-z]+\d* ?/gi,'');return t}
 if(ext==='pdf'||type==='application/pdf'){fst('📄 Reading PDF…',1);await lib('pdf');pdfjsLib.GlobalWorkerOptions.workerSrc='vendor/pdf.worker.min.js';const doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;let out='';
  for(let p=1;p<=Math.min(doc.numPages,60);p++){const pg=await doc.getPage(p);const tc=await pg.getTextContent();let last=null,line='';tc.items.forEach(it=>{const y=Math.round(it.transform[5]);if(last!==null&&Math.abs(y-last)>3){out+=line+'\n';line=''}line+=it.str;last=y});out+=line+'\n';fst(`📄 Reading PDF… page ${p} of ${doc.numPages}`,1)}
  if(out.replace(/\s/g,'').length<40){fst('🔎 This PDF looks scanned — reading the text from the page images (OCR)…',1);out='';for(let p=1;p<=Math.min(doc.numPages,8);p++){const pg=await doc.getPage(p);const vp=pg.getViewport({scale:2});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;out+=await ocr(c,pr=>fst(`🔎 OCR page ${p}… ${Math.round(pr*100)}%`,1))+'\n'}}
  return out}
 if(ext==='docx'){fst('📝 Reading Word file…',1);await lib('mammoth');const r=await mammoth.extractRawText({arrayBuffer:await f.arrayBuffer()});return r.value}
 if(ext==='doc')throw new Error('Old .doc files cannot be read in the browser. Please save it as .docx or PDF and upload again.');
 if(ext==='pptx'){fst('📊 Reading PowerPoint…',1);await lib('zip');const z=await JSZip.loadAsync(await f.arrayBuffer());const sl=Object.keys(z.files).filter(k=>/^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((a,b)=>parseInt(a.match(/\d+/)[0])-parseInt(b.match(/\d+/)[0]));let out='';
  for(const k of sl){const x=await z.file(k).async('string');out+=x.split(/<\/a:p>/).map(p=>(p.match(/<a:t>([^<]*)<\/a:t>/g)||[]).map(t=>t.replace(/<\/?a:t>/g,'')).join('')).filter(Boolean).join('\n')+'\n'}return out.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'")}
 if(/^(xlsx|xls|ods)$/.test(ext)){fst('📗 Reading spreadsheet…',1);await lib('xlsx');const wb=XLSX.read(await f.arrayBuffer());const rows=[].concat(...wb.SheetNames.map(s=>XLSX.utils.sheet_to_json(wb.Sheets[s],{header:1,defval:''})));const q=rowQs(rows);if(q)return q;return rows.map(r=>r.join(' ')).join('\n')}
 if(type.startsWith('image/')||/^(jpe?g|png|webp|bmp|gif|heic)$/.test(ext)){if(ext==='heic')throw new Error('HEIC photos cannot be read in the browser. Please share the photo as JPG/PNG.');fst('🔎 Reading text from the image (OCR) — this can take 20–40 seconds…',1);return await ocr(f,pr=>fst(`🔎 Reading image… ${Math.round(pr*100)}%`,1))}
 if(type.startsWith('audio/')||type.startsWith('video/'))throw new Error('Audio and video files cannot be turned into questions here. Please upload a transcript, notes, PDF, Word file or a photo of the questions.');
 throw new Error('This file type is not supported. Use PDF, Word (.docx), PowerPoint (.pptx), Excel, text, or a photo (JPG/PNG).')}
/* rows from a spreadsheet: Question | A | B | C | D | Answer | Explanation */
function rowQs(rows){const out=[];rows.forEach(r=>{if(r.length<6)return;const [q,a,b,c,d,ans,ex]=r.map(x=>String(x).trim());if(!q||!a||!b||!c||!d)return;const k=ansIdx(ans,[a,b,c,d]);if(k<0)return;out.push(mk(q,[a,b,c,d],k,ex||''))});return out.length?out:null}
function jsonQs(j){const arr=Array.isArray(j)?j:(j.questions||j.qs||[]);const out=[];arr.forEach(x=>{const q=x.q||x.question,o=x.o||x.options;if(q&&o&&o.length>=2){const opts=o.slice(0,4);const k=typeof x.a==='number'?x.a:ansIdx(x.answer||x.a||'',opts);if(k>=0&&opts.length===4)out.push(mk(q,opts,k,x.ex||x.explanation||''))}});return out.length?out:null}
function ansIdx(s,opts){s=String(s||'').trim();const m=s.match(/^\(?([a-dA-D1-4])\)?[\.\)]?$/);if(m){const c=m[1].toLowerCase();return 'abcd'.indexOf(c)>=0?'abcd'.indexOf(c):+c-1}
 const low=s.toLowerCase().replace(/^\(?[a-d]\)\s*/,'');return opts.findIndex(o=>o.toLowerCase().trim()===low)}
/* ---------- Question extraction ---------- */
const QRE=/^\s*(?:Q(?:ue(?:stion)?|\.|s)?\s*\.?\s*)?(\d{1,3})\s*[\.\)\:\-–]\s*(.+)$/i,QRE2=/^\s*(?:Q|Question|प्रश्न)\s*[\.\:\-–]\s*(.+)$/i;
const ORE=/^\s*[\(\[]?([a-dA-D])\s*[\)\]\.\:]\s+(.*)$/,ORE2=/^\s*[\(\[]([a-dA-D])[\)\]]\s*(.*)$/;
const ARE=/^\s*(?:ans(?:wer)?s?|correct\s*(?:answer|option)?|key|उत्तर|सही उत्तर)\s*[\.\:\-–=]*\s*(.+)$/i;
function markers(t){const re=/(^|\s)[\(\[]?([a-dA-D])[\)\]\.]\s+/g;const ms=[];let m;while((m=re.exec(t))){ms.push({c:m[2].toLowerCase(),i:m.index+m[1].length,e:re.lastIndex})}let want=0;const seq=[];for(const x of ms){if('abcd'.indexOf(x.c)===want){seq.push(x);want++}}return seq}
function splitInline(t){const seq=markers(t);if(seq.length<4)return null;const o=seq.map((x,j)=>t.slice(x.e,j<3?seq[j+1].i:undefined).trim());return {q:t.slice(0,seq[0].i).trim(),o}}
function optLine(t,start){const seq=markers(t);if(seq.length<2||seq[0].i!==0||'abcd'.indexOf(seq[0].c)!==start)return null;return seq.map((x,j)=>t.slice(x.e,j<seq.length-1?seq[j+1].i:undefined).trim())}
function parseMCQ(text){const L=text.replace(/\r/g,'').split('\n').map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean);const out=[];let cur=null;const keyMap={};
 const push=()=>{if(cur&&cur.q&&cur.o.length>=4){cur.o=cur.o.slice(0,4);out.push(cur)}cur=null};
 for(let i=0;i<L.length;i++){let l=L[i],m;
  if(cur&&(m=l.match(ARE))){const k=ansIdx(m[1].replace(/[\s\.]+$/,''),cur.o);if(k>=0)cur.a=k;else{const mm=m[1].match(/^\(?([a-dA-D])\b/);if(mm)cur.a='abcd'.indexOf(mm[1].toLowerCase())}continue}
  if(cur&&cur.o.length<4){const ol=optLine(l,cur.o.length);if(ol){ol.forEach(t=>{if(/[✓✔]|\*\s*$|\(correct\)/i.test(t)){cur.a=cur.o.length;t=t.replace(/[✓✔]|\*\s*$|\(correct\)/ig,'').trim()}if(cur.o.length<4)cur.o.push(t)});continue}}
  if(cur&&cur.o.length<4&&((m=l.match(ORE2))||(cur.o.length>0||cur.q)&&(m=l.match(ORE)))&&'abcd'.indexOf(m[1].toLowerCase())===cur.o.length){let t=m[2];if(/[✓✔]|\*\s*$|\(correct\)/i.test(t)){cur.a=cur.o.length;t=t.replace(/[✓✔]|\*\s*$|\(correct\)/ig,'').trim()}cur.o.push(t);continue}
  m=l.match(QRE)||l.match(QRE2);
  if(m){const num=m.length>2?m[1]:null,qt=(m.length>2?m[2]:m[1]).trim();
   if(num&&/^\(?[a-dA-D]\)?\.?$/.test(qt)&&out.some(x=>x.n===num)){keyMap[num]='abcd'.indexOf(qt.replace(/[^a-dA-D]/g,'').toLowerCase());continue}
   push();cur={n:num,q:qt,o:[],a:-1};const inl=splitInline(qt);if(inl){cur.q=inl.q;cur.o=inl.o}continue}
  if(cur&&cur.o.length===0)cur.q+=' '+l; else if(cur&&cur.o.length&&cur.o.length<4&&!ORE.test(l))cur.o[cur.o.length-1]+=' '+l}
 push();out.forEach(x=>{if(x.a<0&&x.n&&keyMap[x.n]>=0)x.a=keyMap[x.n]});
 const good=out.filter(x=>x.a>=0&&x.a<4).map(x=>mk(x.q.replace(/^[\.\:\-\s]+/,''),x.o,x.a,'From your uploaded file'));return {good,noAns:out.filter(x=>!(x.a>=0&&x.a<4)).length}}
function parseQA(text){const L=text.replace(/\r/g,'').split('\n').map(l=>l.trim()).filter(Boolean);const pairs=[];
 for(let i=0;i<L.length-1;i++){const q=L[i].match(/^(?:Q(?:uestion)?\s*\d*\s*[\.\:\-–)]|\d{1,3}\s*[\.\)])\s*(.+\?)\s*$/i)||(/\?\s*$/.test(L[i])&&L[i].length>12?[0,L[i]]:null);if(!q)continue;const a=L[i+1].replace(/^(?:ans(?:wer)?|a)\s*[\.\:\-–)]\s*/i,'').trim();if(a.length<1||a.length>90||/\?\s*$/.test(a))continue;pairs.push([q[1],a]);i++}
 if(pairs.length<4)return[];return pairs.map(([q,a])=>{const others=shuffle(pairs.filter(p=>p[1]!==a)).slice(0,3).map(p=>p[1]);const o=shuffle([a].concat(others));return mk(q,o,o.indexOf(a),'Answer: '+a)})}
const STOP=new Set('about above after again against all also although always among another any are because been before being below between both but can cannot could did does doing down during each either else even ever every few from further had has have having here hers herself himself his how however into its itself just like made make many more most much must near never next not now often once only other ought ours over own same she should since some such than that their theirs them then there these they this those through thus too under until upon very was were what when where which while who whom whose why will with within without would your yours yourself also called known used using shown given following example therefore'.split(' '));
function parseCloze(text){const sents=text.replace(/\r/g,' ').replace(/\n+/g,' ').replace(/\s+/g,' ').split(/(?<=[\.\!\?।])\s+/).map(s=>s.trim()).filter(s=>{const w=s.split(' ').length;return w>=6&&w<=40&&/[a-zA-Z]{3}/.test(s)});
 const cand=s=>s.replace(/[^\w\s\-’']/g,' ').split(/\s+/).map((w,i)=>({w,i})).filter(x=>x.w.length>=4&&!STOP.has(x.w.toLowerCase())&&!/^\d{1,2}$/.test(x.w));
 const pool=[];sents.forEach(s=>cand(s).forEach(x=>pool.push(x.w)));const uniqPool=[...new Set(pool)];if(uniqPool.length<6)return[];const out=[];const used=new Set();
 sents.forEach(s=>{const cs=cand(s);if(!cs.length)return;cs.forEach(x=>x.sc=x.w.length+(/^[A-Z]/.test(x.w)&&x.i>0?4:0)+(/\d/.test(x.w)?4:0)+(pool.filter(p=>p===x.w).length>1?2:0));cs.sort((a,b)=>b.sc-a.sc);const k=cs[0].w;if(used.has(k.toLowerCase()))return;
  const isNum=/\d/.test(k),isCap=/^[A-Z]/.test(k);const ds=shuffle(uniqPool.filter(w=>w.toLowerCase()!==k.toLowerCase()&&!s.includes(w)&&/\d/.test(w)===isNum&&/^[A-Z]/.test(w)===isCap));let d=ds.slice(0,3);if(d.length<3)d=d.concat(shuffle(uniqPool.filter(w=>w.toLowerCase()!==k.toLowerCase()&&!s.includes(w)&&!d.includes(w))).slice(0,3-d.length));if(d.length<3)return;
  used.add(k.toLowerCase());const o=shuffle([k].concat(d));out.push(mk('Fill in the blank: '+s.replace(new RegExp('\\b'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b'),'_______'),o,o.indexOf(k),'Full sentence: '+s))});return out.slice(0,100)}
window.lqFile=async function(inp){const f=inp.files&&inp.files[0];if(!f)return;if(f.size>25*1024*1024){fst('⚠️ File is larger than 25 MB. Please upload a smaller file.');return}
 LQ.set.fileName=f.name;LQ.set.fileQs=[];LQ.set.fileKind='';fst('⏳ Opening '+esc(f.name)+'…',1);
 try{let t=await readText(f);let qs=[],kind='';
  if(Array.isArray(t)){qs=t;kind='Ready-made questions found in the file'}
  else{const m=parseMCQ(t);if(m.good.length){qs=m.good;kind=`Multiple-choice questions found in your file${m.noAns?` (${m.noAns} skipped — no answer given)`:''}`}
   else{qs=parseQA(t);if(qs.length)kind='Question–answer pairs turned into multiple-choice questions';else{qs=parseCloze(t);if(qs.length)kind='No questions were written in the file, so fill-in-the-blank questions were made from its sentences'}}}
  LQ.set.fileQs=qs;LQ.set.fileKind=kind;LQ.fileBusy=false;
  fst(qs.length?`✅ <b>${qs.length} questions</b> ready from <b>${esc(f.name)}</b>. ${kind}.`:`⚠️ Could not find or make questions from <b>${esc(f.name)}</b>. Tip: write questions like <code>1. Question… (a) … (b) … (c) … (d) … Answer: b</code>.`);render()}
 catch(e){LQ.fileBusy=false;fst('⚠️ '+esc(e.message||String(e)))}}
window.lqFileDel=function(i){LQ.set.fileQs.splice(i,1);render()};
/* ---------- sources ---------- */
const _src=lqSrc;lqSrc=function(){const s=LQ.set;if(s.src==='eng')return {cls:[],sub:[],pool:engPool()};if(s.src==='file')return {cls:[],sub:[],pool:(s.fileQs||[]).slice()};return _src()};
const _host=lqHost;lqHost=async function(){const s=LQ.set;if(s.src==='file'&&s.fileOrder){const keep=window.shuffle;window.shuffle=a=>a.slice();try{return await _host()}finally{window.shuffle=keep}}return _host()};
/* ---------- views ---------- */
function head(t){const mute=store.get('lqMute',false);return `<div class="lq2top"><button class="lq2back" onclick="${LQ.v==='home'?"go('home')":"LQ.v='home';render()"}">←</button><div class="row" style="flex:0 0 auto;gap:8px"><button class="iconbtn" onclick="store.set('lqMute',${!mute});render()" title="Sound">${mute?'🔇':'🔊'}</button></div></div>`}
function home(){return `<div class="lq2">
 <div class="lq2hero"><img src="${I}hero.webp" alt="Live Quiz — Turn any chapter into an exciting class game. Learn together. Play smarter."></div>
 <div class="lq2cards">
  <div class="lq2card"><img src="${I}easel.webp" alt=""><div><h3>${LH('Host a game','गेम चलाएँ')}</h3><p>${LH('Create a quiz for your class','अपनी कक्षा के लिए क्विज़ बनाएँ')}</p><button class="lq2btn" onclick="LQ.v='setup';render()">${LH('Host now','शुरू करें')} <span>›</span></button></div></div>
  <div class="lq2card"><img src="${I}phone.webp" alt=""><div><h3>${LH('Join a game','गेम में जुड़ें')}</h3><p>${LH('Enter your game PIN','गेम का PIN डालें')}</p><button class="lq2btn" onclick="LQ.v='join';render()">${LH('Join now','जुड़ें')} <span>›</span></button></div></div>
  ${HOME.plain&&HOME.plain()?'':`<div class="lq2card gold"><img src="${I}globe.webp" alt=""><div><h3>${LH('GK Challenge','GK चुनौती')}</h3><p>${LH('Test your general knowledge','अपना सामान्य ज्ञान परखें')}</p><button class="lq2btn" onclick="LQ.v='gk';render()">${LH('Start challenge','चुनौती शुरू करें')} <span>›</span></button></div></div>`}
 </div>
 <div class="lq2how"><b class="lq2howt"><span>⚙️</span>${LH('How it works','कैसे खेलें')}</b><div class="lq2steps"><span><i>1</i>🖥️ ${LH('Create a game','गेम बनाएँ')}</span><em>›</em><span><i>2</i>🔗 ${LH('Share the PIN','PIN बताएँ')}</span><em>›</em><span><i>3</i>🎮 ${LH('Play and learn','खेलें और सीखें')}</span></div></div>
 <p class="dim small" style="text-align:center;margin-top:10px">${!LQ.ready?'⏳ '+LH('Checking the live connection','लाइव कनेक्शन जाँच रहे हैं'):LQR?'🟢 '+LH('Phone mode (join with PIN) is available.','फ़ोन मोड (PIN से जुड़ना) चालू है।'):'🟡 '+LH('Joining by phone is not available now. Team mode on one screen works.','अभी फ़ोन से जुड़ना उपलब्ध नहीं है। एक स्क्रीन पर टीम मोड चलता है।')} ${LH('Fast correct answers earn up to 1,000 points, with streak bonuses.','जल्दी और सही उत्तर पर 1,000 तक अंक, लगातार सही पर बोनस।')}</p></div>`}
const SRC=[['school','books.webp','School & exam syllabus','Pick class, subject'],['gk','globe2.webp','General Knowledge','Pick topics: easy – hard'],['eng','🇬🇧','English Academy','Grammar, vocabulary & level test'],['file','📤','Upload a file','PDF, Word, PPT, Excel, photo, text']];
const LVI={'':'target.webp',easy:'sprout.webp',std:'bars.webp',adv:'crown.webp'};
function setup(){const s=LQ.set;if(!s.src)s.src='school';if(s.src==='eng')eaLoad();const {cls,sub,pool}=lqSrc();const gsel=s.gk||[];const esel=s.eng||[];
 const plain=HOME.plain&&HOME.plain();if(plain&&['gk','eng'].includes(s.src))s.src='school';
 const srcCards=SRC.filter(x=>!plain||!['gk','eng'].includes(x[0])).map(([k,ic,t,d])=>`<button class="lq2src${s.src===k||(k==='school'&&!['gk','eng','file'].includes(s.src))?' on':''}" onclick="lqSet('src','${k}')">${ic.endsWith('.webp')?`<img src="${I}${ic}" alt="">`:`<span class="lq2ic">${ic}</span>`}<div><b>${t}</b><small>${d}</small></div><i class="lq2chk"></i></button>`).join('');
 let extra='';
 if(s.src==='gk')extra=`<div class="gktopics">${GK.map(t=>`<button class="gktopic${gsel.includes(t.id)?' on':''}" style="--g1:${t.c[0]};--g2:${t.c[1]}" onclick="LQ.set.gk=LQ.set.gk||[];const i=LQ.set.gk.indexOf('${t.id}');i<0?LQ.set.gk.push('${t.id}'):LQ.set.gk.splice(i,1);render()"><span>${t.ic}</span><b>${t.n}</b>${gsel.includes(t.id)?'<i>✓</i>':''}</button>`).join('')}</div><p class="dim small">${gsel.length?'':'No topic picked — all topics will be mixed.'}</p>`;
 else if(s.src==='eng'){const tp=engTopics();extra=tp.length?`<h4 class="lq2h">English topic</h4><details class="lq2dd" id="lqEngDD"><summary><span>${esel.length?esel.length+' topic'+(esel.length>1?'s':'')+' selected: '+esc(tp.filter(t=>esel.includes(t.id)).map(t=>t.n).slice(0,2).join(', '))+(esel.length>2?'…':''):'All topics (mixed)'}</span><i>▾</i></summary><div class="lq2ddl"><label class="lq2ddo"><input type="checkbox" ${esel.length?'':'checked'} onchange="LQ.set.eng=[];LQ.ddOpen=1;render()"> <b>All topics (mixed)</b></label>${[['Special',tp.filter(t=>!t.lv)],...['A1','A2','B1','B2','C1','C2'].map(l=>['Level '+l,tp.filter(t=>t.lv===l)])].filter(g=>g[1].length).map(([g,ts])=>`<div class="lq2ddg">${g}</div>`+ts.map(t=>`<label class="lq2ddo"><input type="checkbox" ${esel.includes(t.id)?'checked':''} onchange="LQ.set.eng=LQ.set.eng||[];const i=LQ.set.eng.indexOf('${t.id}');i<0?LQ.set.eng.push('${t.id}'):LQ.set.eng.splice(i,1);LQ.ddOpen=1;render()"> ${t.ic} ${esc(t.n)}</label>`).join('')).join('')}</div></details>`:'<p class="dim">⏳ Loading English Academy questions…</p>'}
 else if(s.src==='file'){const fq=s.fileQs||[];extra=`<label class="lq2drop"><input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.ods,.csv,.txt,.md,.json,.html,.rtf,image/*,audio/*,video/*" onchange="lqFile(this)"><span class="lq2dropic">📤</span><b>${s.fileName?'Upload another file':'Tap to upload a file'}</b><small>PDF · Word (.docx) · PowerPoint (.pptx) · Excel/CSV · Text · Photo of questions (JPG/PNG)</small></label>
  <div id="lqFileMsg" class="lq2msg">${LQ.fileMsg||'Upload a question paper, worksheet, notes or a photo. Written MCQs (with “Answer: b”) are used as they are; plain notes are turned into fill-in-the-blank questions.'}</div>
  ${fq.length?`<details class="lq2prev" open><summary>👀 Preview questions (${fq.length}) — remove any you don't want</summary><ol>${fq.slice(0,100).map((q,i)=>`<li><div><b>${esc(q.q)}</b><small>${q.o.map((o,k)=>`<span class="${k===q.a?'ok':''}">${'ABCD'[k]}. ${esc(o)}</span>`).join('')}</small></div><button onclick="lqFileDel(${i})" title="Remove">✕</button></li>`).join('')}</ol></details>
  <label class="chk"><input type="checkbox" ${s.fileOrder?'checked':''} onchange="LQ.set.fileOrder=this.checked"> Keep the same order as the file</label>`:''}`}
 const showLv=s.src!=='file';
 return `<div class="lq2">
 <div class="lq2ban"><img src="${I}setban.webp" alt="Set up your game — Create an exciting quiz for your class."></div>
 <div class="lq2panel">
  <div class="lq2srcs">${srcCards}</div>
  ${extra}
  ${['gk','eng','file'].includes(s.src)?'':`<div class="lq2grid"><label><b>Class / exam</b><select class="lq2sel" onchange="lqSet('cls',this.value)"><option value="">All (mixed)</option>${cls.map(c=>`<option ${c===s.cls?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
  <label><b>Subject</b><select class="lq2sel" onchange="lqSet('subj',this.value)"><option value="">All subjects</option>${sub.map(c=>`<option ${c===s.subj?'selected':''}>${esc(c)}</option>`).join('')}</select></label></div>`}
  ${showLv?`<h4 class="lq2h">Question level</h4><div class="lq2lvs">${LQLV.map(([k,ic,n,d])=>`<button class="lq2lv${(s.lv||'')===k?' on':''}" onclick="lqSet('lv','${k}')"><img src="${I}${LVI[k]}" alt=""><div><b>${n}</b><small>${k===''?'Easy – hard':d}</small></div><i class="lq2chk"></i></button>`).join('')}</div>`:''}
  <h4 class="lq2h">Game mode</h4><div class="lq2modes"><button class="lq2mode${s.mode==='room'&&LQR?' on':''}" onclick="lqSet('mode','room')" ${LQR?'':'disabled'}>📱 <b>Phones join with PIN</b><small>${LQR?'Each student answers on their phone':'Not available here'}</small></button><button class="lq2mode${s.mode!=='room'||!LQR?' on':''}" onclick="lqSet('mode','team')">👥 <b>Team mode · one screen</b><small>No phones needed</small></button></div>
  <div class="lq2bottom"><label><b>Questions</b><select class="lq2sel" onchange="lqSet('n',this.value)">${[5,10,15,20,25,30,40,50,75,100].map(n=>`<option ${n===s.n?'selected':''}>${n}</option>`).join('')}</select></label><span class="lq2div"></span>
  <label><b>Time per question</b><select class="lq2sel" onchange="lqSet('T',this.value)">${[10,20,30,60].map(n=>`<option value="${n}" ${n===s.T?'selected':''}>${n} seconds</option>`).join('')}</select></label>
  <button class="lq2go" onclick="${!LQR&&s.mode==='room'?"LQ.set.mode='team';":''}lqHost()" ${pool.length&&!LQ.fileBusy?'':'disabled'}>Continue <span>→</span></button></div>
  <p class="dim small" style="margin-top:8px">${pool.length?(pool.length<s.n?`This choice has ${pool.length} questions, so the game will use all of them.`:'Questions are ready.'):'No questions for this choice yet. Try another one.'}</p>
 </div></div>`}
const _lv=V.live;setTimeout(function f(){},0);V.live=function(){if(LQ.ddOpen){LQ.ddOpen=0;setTimeout(()=>{const d=document.getElementById('lqEngDD');if(d){d.open=true}},0)}lqRoom();if(!LQ.v||LQ.v==='home')return home();if(LQ.v==='setup')return head()+setup();return _lv.apply(this,arguments)};
})();
