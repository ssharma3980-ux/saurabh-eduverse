/* Practice with instant answers + topic mastery, and the exam-style Test section. Added 2026-12-22, Saurabh Eduverse.
   Both use the same question bank as before (db.qs()). To remove: delete the <script src="assets/app/practice-plus.js"> line in index.html.
   Loaded only when needed: topic-notes.js (notes), practice-gen.js (number variations), topic-3d.js + three.js (3D models), topic-sim.js (live simulations with sliders),
   and the Physics World / Biology World notes and questions. */
(function(){
if(typeof V==='undefined'||typeof startQuiz==='undefined')return;
const DIR='assets/app/',VER='3';
const hi=()=>store.get('lang','en')==='hi';
const L=(e,h)=>hi()?h:e;
const AB='ABCD';
const plain=s=>String(s==null?'':s).replace(/<(svg|small|style)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const clsNo=c=>{const m=/^Class (\d+)$/.exec(c||'');return m?+m[1]:/NIOS/.test(c||'')?10:/Class 6/.test(c||'')?5:13};
const js={};
const need=(src)=>js[src]||(js[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete js[src];s.remove();no(new Error('load '+src))};document.head.appendChild(s)}));
const app$=()=>document.getElementById('app');

/* ============ 1. SUBJECT + TOPIC MAPS ============ */
const fam=q=>{const s=(q.subj||'')+' '+(/^Science|NEET|JEE/.test(q.subj||'')?(q.sec||'')+' '+(typeof SEC10!=='undefined'&&SEC10[q.chap]||''):'');
 return /phys/i.test(s)?'phy':/bio|botan|zoolog/i.test(s)?'bio':/chem/i.test(s)?'chem':/math|quant|numer/i.test(s)?'math':/science|evs/i.test(s)&&!/social|political|computer/i.test(s)?'sci':/social|polity|civics|history|geograph|political|general|gk|gs/i.test(s)?'sst':(q.subj||'').toLowerCase()};
/* chapter name -> Physics World / Biology World chapter ids */
const PH=[[/unit|measurement|dimension/i,'units'],[/straight line|kinematic|describing motion|motion and its/i,'motion1d'],[/kinematic|plane|vector|projectile/i,'plane'],[/laws of motion|newton|\bforces?\b/i,'laws'],[/friction|newton|laws of motion/i,'friction'],[/work|energy.*(power|machine)/i,'wep'],[/circular/i,'circular'],[/rotation|system of particles|centre of mass/i,'rotation'],[/gravitation/i,'gravitation'],[/of solids/i,'elastic'],[/fluid|pressure/i,'fluids'],[/thermal|heat|temperature/i,'heat'],[/thermodynam/i,'thermo'],[/kinetic theory/i,'ktg'],[/oscillat|shm/i,'shm'],[/electromagnetic wave/i,'emw'],[/wave optic|^optics$/i,'waveoptics'],[/^(?!.*(optic|electromag)).*(waves|sound)/i,'waves'],[/reflection|ray optic|^optics$|shadow/i,'reflection'],[/refraction|ray optic|^optics$|human eye|lens/i,'refraction'],[/electric charge|electrostatics?$/i,'charges'],[/potential|capacit|electrostatics$/i,'potential'],[/current electric|electricity/i,'current'],[/moving charge|magnet(?!ic waves)/i,'magnet'],[/induction/i,'emi'],[/alternating/i,'ac'],[/dual nature/i,'dual'],[/^atoms|atomic physics/i,'atoms'],[/nucle/i,'nuclei'],[/semiconductor/i,'semi'],[/universe|solar system|beyond earth/i,'universe']];
const BI=[[/life process/i,'b-photo b-resp b-breathing b-circulation b-excretion'],[/control and coord/i,'b-neural b-chemical'],[/organisms reproduce|reproduction: how/i,'b-sexrep b-humanrep b-rephealth'],[/heredity/i,'b-inherit b-evolution'],[/our environment/i,'b-ecosystem'],[/cell.*(building|unit|structure)/i,'b-cell'],[/tissue/i,'b-animaltissue b-anatomy'],[/patterns in life|diversity and class/i,'b-bioclass b-animalk b-plantk'],[/plant physiology/i,'b-photo b-resp b-growth'],[/human physiology/i,'b-circulation b-breathing b-excretion b-neural b-digestion'],[/genetics/i,'b-inherit b-molecular b-evolution'],[/cell cycle/i,'b-cellcycle'],[/principles of inheritance/i,'b-inherit'],[/excret/i,'b-excretion'],[/body fluids/i,'b-circulation'],[/human health/i,'b-health']];
const norm=s=>String(s||'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,' ').trim();
function worldIds(q){const n=clsNo(q.cls),f=fam(q),c=q.chap||'';if(n<6)return [];
 const out=[];
 if(f==='phy'||f==='sci')PH.forEach(([r,id])=>{if(r.test(c)&&!out.includes(id))out.push(id)});
 if((f==='bio'||f==='sci')&&n>=9){BI.forEach(([r,s])=>{if(r.test(c))s.split(' ').forEach(id=>{if(!out.includes(id))out.push(id)})});
  const M=window.PW_MAPS&&PW_MAPS.bio;if(M){const e=M.chapters.find(x=>norm(x.title)===norm(c));if(e&&!out.includes(e.id))out.unshift(e.id)}}
 return out.slice(0,6)}
const side=q=>{const f=fam(q);return f==='phy'?['phy']:f==='bio'?['bio']:f==='sci'?['phy','bio']:[]};
function loadMap(x){window.PW_MAPS=window.PW_MAPS||{};if(PW_MAPS[x])return Promise.resolve();return need(PW_SUBS[x].dir+'pw-map.js?v='+PW_VER)}
/* Physics World's drawing file replaces PW_ART, so keep what is already there */
function loadArt(x){window.PW_ARTL=window.PW_ARTL||{};if(PW_ARTL[x])return Promise.resolve();const old=window.PW_ART;return need(PW_SUBS[x].dir+PW_SUBS[x].art+'?v='+PW_VER).then(()=>{window.PW_ART=Object.assign({},old||{},window.PW_ART);PW_ARTL[x]=1})}

/* ============ 2. TEXT SIMILARITY (finds questions on the same sub-topic) ============ */
const STOP=new Set('the a an of is are was were be to in on at by for from with and or not no it its this that these those which what who whom when where why how does do did can will would has have had as if then than into during called following most main one two used using given find value correct answer question statement true false only both all none option mcq given below two labelled statement statements assertion reason choose appropriate matched student board pattern concept asked neet jee expert because so'.split(' '));
const stem=w=>w.length>5?w.replace(/(ations?|ing|ed|es|ic|al|ly|s)$/,''):w.length>3?w.replace(/s$/,''):w;
const toks=s=>[...new Set((plain(s).toLowerCase().match(/[\p{L}\p{M}]+|\d+/gu)||[]).filter(w=>!STOP.has(w)&&(w.length>1||/[^\x00-\x7f]/.test(w))).map(stem))];
const qt=q=>q._tk||(Object.defineProperty(q,'_tk',{value:{q:toks(q.q),a:toks((q.o||[])[q.a]+' '+(q.ex||''))},enumerable:false}),q._tk);
function sim(a,b,idf){const A=qt(a),B=qt(b),sb=new Set([...B.q,...B.a]),sa=[...new Set([...A.q,...A.a])];const w=t=>idf?(idf.get(t)||1):1;let hit=0,na=0,nb=0;sa.forEach(t=>{const x=/^\d+$/.test(t)?.15:w(t);na+=x*x;if(sb.has(t))hit+=x*x});sb.forEach(t=>{const x=/^\d+$/.test(t)?.15:w(t);nb+=x*x});return na&&nb?hit/Math.sqrt(na*nb):0}
function idfOf(list){const n=new Map();list.forEach(q=>{const k=qt(q);new Set([...k.q,...k.a]).forEach(t=>n.set(t,(n.get(t)||0)+1))});const m=new Map();n.forEach((v,k)=>m.set(k,Math.log(1+list.length/v)));return m}
const same=(a,b)=>norm(plain(a.q))===norm(plain(b.q))&&plain(a.o[a.a])===plain(b.o[b.a]);

/* ============ 3. TOPIC NOTES for an explanation ============ */
const noteCache={};
function pickNote(q,ids){const n=clsNo(q.cls),T=new Set([...qt(q).q,...qt(q).a]);let all=[];
 ids.forEach(id=>{const x=id.startsWith('b-')?'bio':'phy',c=window.PW_MAPS&&PW_MAPS[x]&&PW_MAPS[x].chapters.find(k=>k.id===id);if(!c)return;
  Object.entries(c.notes).forEach(([l,ns])=>{if(x==='phy'&&((n<9&&l>2)||(n<11&&l>3)))return;ns.forEach((k,i)=>/traps|overview/i.test(k[0])||all.push({c,x,l:+l,ref:l+':'+i,k,t:toks(k[0]),b:toks([k[1],(k[2]||[]).join(' '),k[4],k[5]].join(' '))}))})});
 if(!all.length)return null;
 const df=new Map();all.forEach(o=>new Set([...o.t,...o.b]).forEach(t=>df.set(t,(df.get(t)||0)+1)));
 all.forEach(o=>{let s=0;const B=new Set(o.b);T.forEach(t=>{if(/^\d+$/.test(t))return;const w=Math.log(1+all.length/(df.get(t)||all.length));if(o.t.includes(t))s+=2.5*w;else if(B.has(t))s+=w});
  s/=Math.sqrt(8+o.b.length);if(o.x==='phy'){const want=n<9?1:n<11?2:3;s-=.04*Math.abs(o.l-want)}o.s=s});
 all.sort((a,b)=>b.s-a.s);return all[0]}
const bestLines=(ls,q,n)=>{const T=new Set([...qt(q).q,...qt(q).a]);return ls.map((x,i)=>({x,i,s:toks(x).filter(t=>T.has(t)&&!/^\d+$/.test(t)).length})).sort((a,b)=>b.s-a.s||a.i-b.i).slice(0,n).sort((a,b)=>a.i-b.i)};
/* -> {title, points:[{t,hot}], formulas:[], tip, art, ref, src} or null */
function notesFor(q){if(noteCache[q.id])return noteCache[q.id];
 const p=(async()=>{
  const xs=clsNo(q.cls)>=6?side(q):[];
  if(xs.length){try{await Promise.all(xs.map(loadMap))}catch(e){}}
  const ids=worldIds(q);const best=ids.length?pickNote(q,ids):null;
  let own=null;try{await need(DIR+'topic-notes.js?v='+VER);const n=clsNo(q.cls);const f=(a)=>(a||[]).find(r=>r[0].test(q.subj)&&r[1].test(q.chap)&&(r[4]==null||(n>=(r[4])&&n<=r[5])));own=(n>=8&&f(window.TOPIC_NOTES))||f(window.TOPIC_NOTES2)||null}catch(e){}
  if(best&&(best.s>.12||!own)){const k=best.k,fs=k[2]||[],isF=x=>x.length<=48&&/[=∝→≥≤+]/.test(x)&&best.x==='phy';
   const pts=[k[1],k[4]].filter(Boolean).filter((x,i,a)=>a.indexOf(x)===i).flatMap(x=>x.split(/(?<=[a-z0-9)²³%°”"]\.)\s+(?=[A-Z“])/)).filter(x=>x.length>12);
   const lines=fs.filter(x=>!isF(x));
   const P=[...pts,...(lines.length>5?bestLines(lines,q,5).map(o=>o.x):lines)];
   if(P.length||fs.length){try{await loadArt(best.x)}catch(e){}
    return {title:k[0],chap:best.c.title,points:mark(P,q),formulas:fs.filter(isF),tip:k[5],art:window.PW_ART&&PW_ART[k[3]],ref:best.c.id+'|'+best.ref,src:best.x==='bio'?'Biology World':'Physics World'}}}
  if(own)return {title:own[2],chap:q.chap,points:mark(own[3],q),formulas:[]};
  return null})();
 p.catch(()=>{delete noteCache[q.id]});return noteCache[q.id]=p}
const mark=(ps,q)=>{const T=new Set([...qt(q).q,...qt(q).a]);let bi=-1,bs=1;ps.forEach((x,i)=>{const s=toks(x).filter(t=>T.has(t)&&!/^\d+$/.test(t)).length;if(s>bs){bs=s;bi=i}});return ps.map((t,i)=>({t,hot:i===bi}))};
/* facts taken from other questions of the same chapter */
function linkedFacts(q,n){const hide=new Set((quiz&&quiz.items||[]).map(x=>x.id));Object.values(quiz&&quiz.boost||{}).forEach(b=>b.list.forEach(x=>hide.add(x.id)));
 const c=db.qs().filter(x=>x.cls===q.cls&&x.subj===q.subj&&x.chap===q.chap&&x.id!==q.id&&!hide.has(x.id)&&!/<(svg|img|table)/.test(x.q)&&!/assertion|statement|which of the following|case|not\b|except|_{2,}/i.test(plain(x.q)+' '+(x.type||''))&&plain(x.q).length<150&&!/^(both|all|none|only|yes|no|true|false)\b/i.test(plain(x.o[x.a]))&&!(/\d/.test(plain(x.q))&&/^[−–\-₹$]?\s*\d/.test(plain(x.o[x.a]))));
 if(!c.length)return [];const idf=idfOf(c.length>400?shuffle(c).slice(0,400):c);
 return c.map(x=>({x,s:sim(q,x,idf)})).filter(o=>o.s>.08).sort((a,b)=>b.s-a.s).slice(0,n).map(o=>o.x)}

/* ============ 4. 3D MODELS: which topic gets which model ============ */
const M3={phy:[['prism',/prism|dispersion|rainbow|vibgyor/i],['pn',/\bdiode|p.n junction|depletion|forward bias|reverse bias|semiconductor|rectifier/i],['photo',/photoelectric|work function|photoelectron|stopping potential/i],['bohr',/bohr|energy level|hydrogen atom|excited state|spectral (line|series)|balmer|lyman/i],['nucleus',/fission|fusion|nucle(us|ar|on)|binding energy|radioactiv/i],['interfere',/interference|young.s|double.?slit|fringe|diffraction|coherent/i],['emwave',/electromagnetic wave|displacement current|microwave|infrared|x-?rays?\b/i],['emi',/induced|electromagnetic induction|lenz|faraday|flux|generator|transformer/i],['solenoid',/solenoid|magnetic field|bar magnet|toroid|electromagnet|field lines? .*magnet/i],['capacitor',/capacit|dielectric|equipotential/i],['efield',/electric field|dipole|point charge|coulomb|gauss|electrostatic/i],['circuit',/resist|ohm|ammeter|voltmeter|circuit|electric current|drift/i],['lens',/\blens|refract|focal length .*lens/i],['mirror',/mirror|reflect/i],['projectile',/projectile|thrown at an angle/i],['orbit',/satellite|planet|kepler|escape (speed|velocity)|gravitation|orbit/i],['pendulum',/pendulum|simple harmonic|\bshm\b|oscillat/i],['wave',/transverse|longitudinal|wavelength|sound|compression|rarefaction/i]],
bio:[['dna',/\bdna\b|\brna\b|nucleotide|double helix|replication|transcription|\bpcr\b|plasmid|restriction enzyme/i],['mitosis',/mitosis|meiosis|metaphase|anaphase|prophase|telophase|chromatid|cell division/i],['mendel',/mendel|dominant|recessive|phenotyp|genotyp|heterozyg|homozyg|monohybrid/i],['heart',/heart|ventricle|atrium|atria|aorta|blood|artery|arteries|veins?\b/i],['neuron',/neuron|nerve|axon|synap|reflex|impulse|dendrit/i],['lungs',/lung|alveol|breath|trachea|diaphragm|inspiration|expiration/i],['nephron',/kidney|nephron|urine|glomerul|henle|dialysis/i],['leaf',/photosynth|chlorophyll|chloroplast|stomata|calvin/i],['food',/food chain|food web|trophic|pyramid|10 ?%|ecosystem|decomposer/i],['cell',/mitochond|organelle|ribosom|golgi|lysosom|endoplasmic|plasma membrane|nucleus/i]],
sst:[['rights',/fundamental right|article (1[4-9]|2\d|3[0-2])\b|right to (equality|freedom|constitutional|education|life)|right against/i],['preamble',/preamble|fraternity|secular|sovereign|constituent assembly|ambedkar|drafting committee/i],['federal',/federal|union list|state list|concurrent|panchayat|municipal|decentrali|local government|gram sabha|\b7[34](rd|th) amendment/i],['vote',/\bvot(e|er|ing)|election|franchise|constituency|ballot|candidate/i],['pillars',/legislature|executive|judiciary|parliament|lok sabha|rajya sabha|supreme court|separation of powers|prime minister|cabinet|power.?sharing|organs of government/i]]};
const M3CH={phy:[['efield',/electric charge|electrostatics?$/i],['capacitor',/potential|capacit/i],['circuit',/electricity|current elec/i],['solenoid',/magnet/i],['emi',/induction|alternating/i],['emwave',/electromagnetic wave/i],['interfere',/wave optic/i],['lens',/refraction|ray optic/i],['photo',/dual nature/i],['bohr',/^atoms/i],['nucleus',/nuclei/i],['pn',/semicond/i],['orbit',/gravitation/i],['pendulum',/oscillat/i],['wave',/^waves|sound/i]],
bio:[['dna',/molecular basis|biotech/i],['mendel',/heredity|inheritance/i],['mitosis',/cell cycle/i],['cell',/cell: the/i],['heart',/body fluids/i],['neuron',/neural/i],['lungs',/breathing/i],['nephron',/excret/i],['leaf',/photosynth/i],['food',/ecosystem|our environment/i]],
sst:[['preamble',/constitution/i],['federal',/federalism|grassroots/i],['vote',/^elections|electoral/i],['pillars',/power.?sharing|parliament|union level/i],['rights',/fundamental rights|democratic rights/i]]};
function modelFor(q){if(clsNo(q.cls)<6)return null;let f=fam(q);if(/legal|polity/i.test(q.subj)||/constitution|polity/i.test(q.chap))f='sst';const t=plain(q.q)+' '+plain(q.o[q.a])+' '+plain(q.ex);
 const ks=f==='sci'?['phy','bio']:M3[f]?[f]:[];
 if(f==='sst'&&/history|geograph|economic/i.test(q.chap)&&!/constitution/i.test(q.chap))return null;
 for(const k of ks){const c=M3CH[k].find(([,r])=>r.test(q.chap||''));if(f==='sci'&&!c&&k==='bio'&&/electric|light|force|sound|motion/i.test(q.chap))continue;const m=M3[k].find(([,r])=>r.test(t));if(m)return m[0];if(c)return c[0]}return null}
const slow=()=>{const c=navigator.connection||{};return !!(c.saveData||/2g|3g/.test(c.effectiveType||'')||(navigator.deviceMemory&&navigator.deviceMemory<=2))};
const canGL=()=>{if(window._pxGL==null){try{const c=document.createElement('canvas');const g=c.getContext('webgl')||c.getContext('experimental-webgl');window._pxGL=!!g;const e=g&&g.getExtension('WEBGL_lose_context');if(e)e.loseContext()}catch(e){window._pxGL=false}}return window._pxGL};

/* ============ 5. FOLLOW-UP QUESTIONS (3 on the same topic and sub-topic) ============ */
const worldRows={};
function worldQs(id,cls){return (worldRows[id]||(worldRows[id]=pwQ0(id).catch(e=>{delete worldRows[id];throw e}))).then(raw=>{const n=clsNo(cls),bio=id.startsWith('b-');const ok=bio?(n<11?[1,2]:[1,2,3]):n<9?[1]:n<11?[1,2]:[2,3,4];const c=PW_MAPS[bio?'bio':'phy'].chapters.find(x=>x.id===id);
 return raw.map((x,i)=>({x,i})).filter(o=>ok.includes(o.x[0])&&o.x[2]&&o.x[2].length===4).map(({x,i})=>({id:'pw_'+id+'_'+i,cls,subj:bio?'Biology':'Physics',chap:c?c.title:'',diff:['','easy','std','adv','adv'][x[0]],lang:x[7]||'en',q:x[1],o:x[2],a:x[3],ex:x[4],ref:id+'|'+x[6],status:'Teacher reviewed',src:bio?'Biology World':'Physics World'}))})}
const chWords=c=>new Set(norm(c).split(' ').filter(w=>w.length>2&&!/^(the|and|its|their|topic|class|lesson|part|introduction|political|science|history|geography|economics|some|basic|with|our)$/.test(w)).map(stem));
function related(q){const f=fam(q),n=clsNo(q.cls),A=chWords(q.chap);if(!A.size)return [];const ok=new Map();
 return db.qs().filter(x=>{if(x.cls===q.cls&&x.subj===q.subj&&x.chap===q.chap)return false;if(x.lang!==q.lang)return false;if(x.subj!==q.subj&&fam(x)!==f)return false;const m=clsNo(x.cls);if(n<=10?Math.abs(m-n)>2:m<11)return false;
  let v=ok.get(x.chap);if(v===undefined&&/vector/i.test(x.chap)!==/vector/i.test(q.chap))ok.set(x.chap,v=false);if(v===undefined){const B=chWords(x.chap);let h=0;A.forEach(w=>{if(B.has(w))h++});v=B.size&&h/Math.min(A.size,B.size)>=.5&&h/Math.max(A.size,B.size)>=.34;ok.set(x.chap,v)}return v})}
function wording(q,k,wrong){const ok=q.o[q.a],w=q.o.filter((_,i)=>i!==q.a),box=`<div class="casebox">${q.q}</div>`;const mk=(t,o,a,ex)=>{const s=shuffle(o);return {id:'var_w'+k+'_'+q.id+'_'+Math.random().toString(36).slice(2,6),cls:q.cls,subj:q.subj,chap:q.chap,sec:q.sec,diff:q.diff,lang:q.lang,q:t,o:s,a:s.indexOf(a),ex:ex||q.ex,status:'Practice-only variation',src:'Practice-only variation',gen:1}};
 const ex=plain(q.ex).replace(/^Answer: [^.]*\.\s*/,'');
 if(k===0&&ex.length>24&&!norm(ex).includes(norm(plain(ok))))return mk(`${L('Read this reason','यह कारण पढ़ें')}: <b>“${esc(ex)}”</b><br>${L('Which answer does it support?','यह किस उत्तर को सही बताता है?')}${box}`,[ok,...w],ok);
 if(k<=1){const y=L('Yes, that is right','हाँ, यह सही है'),no=x=>L('No, it should be: ','नहीं, सही है: ')+x;return k===1?mk(`${box}${L('A student answers','एक छात्र का उत्तर है')} <b>“${ok}”</b>. ${L('Is the student right?','क्या यह सही है?')}`,[y,...w.map(no)],y):mk(`${box}${L('A student answers','एक छात्र का उत्तर है')} <b>“${wrong||w[0]}”</b>. ${L('Is the student right?','क्या यह सही है?')}`,[y,no(ok),...w.filter(x=>x!==(wrong||w[0])).slice(0,2).map(no)],no(ok))}
 return mk(q.q,[ok,...w],ok)}
/* pick n questions: close to the sub-topic, not copies of each other, easier ones first */
function choose(q,list,n,taken,ref){const uniq=[],seen=new Set();list.forEach(x=>{if(!seen.has(x.id)&&!taken.has(x.id)&&x.id!==q.id&&!same(q,x)){seen.add(x.id);uniq.push(x)}});if(!uniq.length)return [];
 const idf=idfOf(uniq.length>600?uniq.slice(0,600):uniq);
 const sc=uniq.map(x=>({x,s:Math.min(.75,sim(q,x,idf))+(ref&&x.ref===ref?.22:0)+(x.chap===q.chap?.13:0)+Math.random()*.05})).sort((a,b)=>b.s-a.s).slice(0,40);const out=[];
 while(out.length<n&&sc.length){let bi=0,bv=-9;sc.forEach((o,i)=>{const m=Math.max(0,...out.map(p=>sim(p,o.x,idf)));const v=o.s-.55*m-(out.some(p=>plain(p.q)===plain(o.x.q))?5:0)-(out.some(p=>p.diff===o.x.diff)?.03:0);if(v>bv){bv=v;bi=i}});if(bv<-3)break;out.push(sc.splice(bi,1)[0].x)}
 return out}
async function followUps(q,n,taken,wrong){
 await Promise.all([need(DIR+'practice-gen.js?v='+VER).catch(()=>{}),...side(q).map(x=>clsNo(q.cls)>=6?loadMap(x).catch(()=>{}):0)]);
 const all=db.qs();let c=all.filter(x=>x.cls===q.cls&&x.subj===q.subj&&x.chap===q.chap);
 let note=null;try{note=await notesFor(q)}catch(e){}
 const ids=worldIds(q);if(ids.length&&window.PW_MAPS){const first=note&&note.ref?note.ref.split('|')[0]:ids[0];const get=c.length<60||ids.length===1?[...new Set([first,...ids])].slice(0,c.length<12?2:1):[];
  for(const id of get)if(!/digestion/.test(id))try{c=c.concat(await worldQs(id,q.cls))}catch(e){}}
 const free=()=>c.filter(x=>x.id!==q.id&&!taken.has(x.id)).length;
 if(free()<n+3)c=c.concat(related(q));
 let out=[];const g=window.PracticeGen&&PracticeGen.make(q,taken);if(g&&n>1)out.push(g);
 out=out.concat(choose(q,c,n-out.length,taken,note&&note.ref));
 if(out.length<n){const rare=new Set([...qt(q).q,...qt(q).a].filter(w=>w.length>3)),n0=clsNo(q.cls);const near=all.filter(x=>{if(x.lang!==q.lang||x.chap===q.chap&&x.cls===q.cls)return false;const own=x.cls===q.cls&&x.subj===q.subj,m=clsNo(x.cls);if(!own&&(n0<=10?m>n0+1||m<n0-2:m<9))return false;const k=qt(x);return [...k.q,...k.a].filter(w=>rare.has(w)).length>=(own?1:2)&&sim(q,x)>(own?.16:.3)});out=out.concat(choose(q,near,n-out.length,new Set([...taken,...out.map(x=>x.id)])))}
 const ord={easy:0,std:1,adv:2};out.sort((a,b)=>(ord[a.diff]??1)-(ord[b.diff]??1));
 if(g&&n===1&&!out.length)out.push(g);
 const vs=out.concat([...taken].filter(i=>/^var_w\d/.test(i)).map(i=>({id:i}))),used=j=>vs.filter(x=>x.id.startsWith('var_w'+j)).length;for(let k=used(0)<=used(1)?0:used(1)<=used(2)?1:2;out.length<n;k=(k+1)%3)out.push(wording(q,k,wrong));
 return out.slice(0,n).map(x=>({...x,_from:x.gen?'gen':x.src}))}

/* ============ 6. MASTERY RECORD (kept on this device) ============ */
const mKey=q=>[q.cls,q.subj,q.chap].join('|');
const mAll=()=>store.get('mastery',{});
function mSet(q,f){const m=mAll(),k=mKey(q),o=m[k]||{ok:0,no:0,done:0,open:0};f(o);o.at=Date.now();m[k]=o;const ks=Object.keys(m);if(ks.length>400)ks.sort((a,b)=>m[a].at-m[b].at).slice(0,ks.length-400).forEach(x=>delete m[x]);store.set('mastery',m)}
window.pxTopic=k=>{const [cls,subj,chap]=k.split('|');const school=/^Class \d/.test(cls);pf={...pf,mode:school?'school':'exam',cls:school?cls:'',exam:school?'':cls,subj,chap,sec:'',diff:'',qt:''};startQuiz()};

/* ============ 7. PRACTICE: one question at a time with instant answers ============ */
const _start=startQuiz;startQuiz=function(list,label,opts){_start.apply(this,arguments);
 if(!quiz)return;const o=opts||{};
 const plainList=!list||(!o.test&&!o.keep&&!o.mins&&!quiz.items.some(q=>q.nvt||/^(ts_|pw_)/.test(String(q.id))));
 if(plainList&&!quiz.mk){quiz.pp=true;quiz.kid=false;quiz.boost={};quiz.first=quiz.items[0]&&quiz.items[0].id;need(DIR+'topic-notes.js?v='+VER).catch(()=>{});need(DIR+'practice-gen.js?v='+VER).catch(()=>{});render()}};
window.pxDebug={followUps,notesFor,modelFor,simFor};const curQ=()=>quiz.items[quiz.i];
const locked=()=>{const b=quiz.boost[curQ().id];return !!(b&&b.got<b.need)};
const _pick=pick;pick=function(k){if(!(quiz&&quiz.pp))return _pick(k);const q=curQ();if(q.id in quiz.ans)return;quiz.ans[q.id]=k;const ok=k===q.a;
 mSet(q,o=>{if(ok)o.ok++;else{o.no++;o.open=1}});
 if(!ok){const b=quiz.boost[q.id]={need:3,got:0,list:[],i:0,ans:{},on:false,busy:true,seen:new Set([q.id,...quiz.items.map(x=>x.id)])};const Q=quiz;
  followUps(q,3,b.seen,q.o[k]).catch(()=>[0,1,2].map(j=>wording(q,j,q.o[k]))).then(l=>{b.list=l;l.forEach(x=>b.seen.add(x.id));b.busy=false;if(quiz===Q&&view==='quiz'&&!quiz.done&&curQ()===q)render()})}
 render();show('.px-ex')};
const _mv=mv;mv=function(d){if(quiz&&quiz.pp){if(d>0&&locked())return;_mv(d);const b=quiz.boost[curQ().id];if(b)b.on=false;top$();return}_mv(d)};
window.pxGo=k=>{if(k>quiz.i&&locked())return;quiz.i=k;render();top$()};
window.pxBoost=()=>{const b=quiz.boost[curQ().id];if(!b||b.busy)return;b.on=true;render();top$()};
window.pxBack=()=>{quiz.boost[curQ().id].on=false;render();top$()};
window.pxPick=k=>{const q=curQ(),b=quiz.boost[q.id],x=b.list[b.i];if(x.id in b.ans)return;b.ans[x.id]=k;const Q=quiz;
 if(k===x.a){b.got++;if(b.got>=b.need){mSet(q,o=>{o.done++;o.open=0});if(typeof gToast==='function')gToast('🏅',L('Topic mastered: ','टॉपिक पक्का: ')+q.chap)}}
 else{b.busy=true;followUps(x.gen||/^var_/.test(x.id)?q:{...x,cls:q.cls,subj:q.subj,chap:q.chap,sec:q.sec},1,b.seen,x.o[k]).catch(()=>[wording(q,2)]).then(l=>{l.forEach(y=>b.seen.add(y.id));b.list.push(...l);b.busy=false;if(quiz===Q&&view==='quiz'&&!quiz.done)render()})}
 render();show('.px-ex')};
window.pxNextB=()=>{const b=quiz.boost[curQ().id];if(b.busy||b.i>=b.list.length-1)return;b.i++;render();top$()};
window.pxEnd=()=>{const it=quiz.items.filter(q=>q.id in quiz.ans);if(!it.length){go('practice');return}quiz.items=it;quiz.i=0;finish()};
const top$=()=>{const e=document.querySelector('.px')||app$();if(e){const y=e.getBoundingClientRect().top+scrollY-90;if(scrollY>y)scrollTo(0,Math.max(0,y))}};
const show=s=>{const e=document.querySelector(s);if(!e)return;const r=e.getBoundingClientRect();if(r.top>innerHeight-190)scrollBy({top:r.top-innerHeight*.45,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};

const tags=q=>`<div class="small">${q.sec?`<span class="pill">${esc(q.sec)}</span>`:''}<span class="pill">${esc(q.chap)}</span><span class="pill p">${t(q.diff)}</span>${q.type?`<span class="pill t">${esc(q.type)}</span>`:''}${q._from?`<span class="tag ${q.gen?'warn':'ok'}">${q.gen?L('Practice-only variation','केवल अभ्यास के लिए'):esc(/^(Physics|Biology) World$/.test(q._from)?q._from:L('From the question bank','प्रश्न बैंक से'))}</span>`:`<span class="tag ${String(q.status).startsWith('Draft')?'warn':'ok'}">${esc(q.status)}</span>`}</div>`;
const optsHTML=(q,sel,fn)=>q.o.map((o,k)=>sel===undefined?`<button class="opt" onclick="${fn}(${k})"><span class="L">${AB[k]}</span><span>${o}</span></button>`:`<div class="opt px-lock ${k===q.a?'right':k===sel?'wrong':''}"><span class="L">${AB[k]}</span><span>${o}${k===q.a?`<em class="px-tag ok">✓ ${L('Correct answer','सही उत्तर')}</em>`:k===sel?`<em class="px-tag no">✗ ${L('Your answer','आपका उत्तर')}</em>`:''}</span></div>`).join('');
const why=q=>String(q.ex||'').replace(/^\s*(<b>)?Answer: [^.<]*\.\s*(?=\S)/,'');
const QX={}; /* questions whose notes are filled in after drawing */
function explain(q,sel,small){QX[q.id]=q;const ok=sel===q.a;
 return `<section class="px-ex ${ok?'ok':'no'}" aria-live="polite"><div class="px-v"><span aria-hidden="true">${ok?'🌟':'💡'}</span><div><b>${ok?L(['Well done, that is right!','Correct! Great thinking.','Excellent, you got it!','Right answer, keep going!'][quiz.i%4],'बहुत अच्छे, सही उत्तर!'):L('Not quite. Let us learn this one.','यह सही नहीं है। चलिए इसे समझते हैं।')}</b><p>${L('Correct answer','सही उत्तर')}: <b>${AB[q.a]}. ${q.o[q.a]}</b></p></div></div>
 <h4>1. ${L('Why this is the answer','यही उत्तर क्यों')}</h4><p class="px-why">${why(q)||'—'}</p>
 ${small?`<details class="px-more" data-px="${esc(q.id)}"><summary>${L('Show the simulation and topic points','सिमुलेशन और टॉपिक के बिंदु देखें')}</summary><div></div></details>`:`<div data-pxnow="${esc(q.id)}"><p class="dim small">${L('Loading the topic notes…','टॉपिक नोट्स आ रहे हैं…')}</p></div>`}</section>`}
/* which live simulation fits this question: {id, how} or null */
function simFor(q){return need(DIR+'topic-sim.js?v='+VER).then(()=>{const id=TopicSim.find(fam(q),q.chap,plain(q.q)+' '+plain(q.o[q.a]),clsNo(q.cls));return id?{id,how:TopicSim.how()}:null}).catch(()=>null)}
async function notesHTML(q){let n=null,sm=null;try{[n,sm]=await Promise.all([notesFor(q).catch(()=>null),simFor(q)])}catch(e){}
 const b=quiz&&quiz.boost&&quiz.boost[q.id];for(let i=0;b&&b.busy&&i<40;i++)await new Promise(z=>setTimeout(z,100)); /* never show a follow-up question as a fact */
 const f=linkedFacts(q,n?2:4);if(b)f.forEach(x=>b.seen.add(x.id));const m=modelFor(q),art=n&&n.art?n.art:'';let k=2;
 const head=x=>`<h4>${k++}. ${x}</h4>`;
 const d3=m||art?`<div class="px-3d" data-m="${m||''}"${sm?' hidden':''}><div class="px-stage">${art}</div></div>`:'';
 const viz=sm?`${head(sm.how==='q'?L('Watch it happen','होते हुए देखें'):L('See this chapter in motion','इस अध्याय को चलते हुए देखें'))}<div class="px-viz">${d3?`<div class="px-tabs" role="group"><button class="on" data-t="s" aria-pressed="true">${L('Simulation','सिमुलेशन')}</button><button data-t="m" aria-pressed="false">${m?L('3D model','3D मॉडल'):L('Diagram','चित्र')}</button></div>`:''}<div class="px-sim" data-s="${sm.id}" data-q="${esc(q.id)}"><div class="px-wait"></div></div>${d3}</div>`:'';
 return viz+(n?`${head(L('The topic, point by point','टॉपिक, बिंदु दर बिंदु')+`: <span>${esc(n.title)}</span>`)}<ul class="px-pts">${n.points.map(p=>`<li class="${p.hot?'hot':''}">${p.t}</li>`).join('')}</ul>${n.formulas.length?`<div class="px-f">${n.formulas.map(x=>`<code>${x}</code>`).join('')}</div>`:''}${n.tip&&n.tip.length<220?`<p class="px-tip"><b>${L('Remember','याद रखें')}:</b> ${n.tip}</p>`:''}`:'')+
 (!sm&&d3?head(L('See it','देखकर समझें'))+d3:'')+
 (f.length?`${head(L('More facts from this chapter','इसी अध्याय के और तथ्य'))}<ul class="px-facts">${f.map(x=>`<li>${x.q} <b>→ ${x.o[x.a]}</b></li>`).join('')}</ul>`:'')+
 (!n&&!f.length&&!m&&!sm?`<p class="dim small" style="margin-top:8px">${esc(q.chap)}</p>`:'')}
/* only one picture moves at a time; the others go back to a start button */
const pbtn=(o,x,fn)=>{const b=document.createElement('button');b.className='px-play';b.innerHTML='<span aria-hidden="true">▶</span> '+x;b.onclick=fn;o.appendChild(b)};
function quiet(but){if(window.TopicSim)TopicSim.stop();document.querySelectorAll('.px-sim[data-on]').forEach(o=>{if(o===but)return;delete o.dataset.on;o.innerHTML='<div class="px-wait"></div>';pbtn(o.firstChild,L('Run the simulation','सिमुलेशन चलाएँ'),o._run)})}
function quiet3(but){document.querySelectorAll('.px-3d[data-on]').forEach(o=>{if(o!==but&&o._reset)o._reset()});if(!but&&window.Topic3D)Topic3D.stop()}
function wireSim(root){root.querySelectorAll('.px-sim:not([data-w])').forEach(o=>{o.dataset.w=1;const q=QX[o.dataset.q],V=o.closest('.px-viz'),d=V.querySelector('.px-3d');
 const run=o._run=()=>{if(o.dataset.on||!q)return;quiet(o);quiet3();o.dataset.on=1;TopicSim.hindi=hi();try{TopicSim.mount(o,o.dataset.s,q.q,plain(q.o[q.a]))}catch(e){V.remove()}};
 V.querySelectorAll('.px-tabs button').forEach(b=>b.onclick=()=>{const m=b.dataset.t==='m';V.querySelectorAll('.px-tabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});o.hidden=m;d.hidden=!m;if(m){quiet();if(d._run)d._run()}else{quiet3();run()}});
 if(!window.IntersectionObserver)return run();const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();if(o.isConnected&&!o.hidden)run()}},{threshold:.25});io.observe(o)})}
function wire3D(root){wireSim(root);root.querySelectorAll('.px-3d:not([data-w])').forEach(b=>{b.dataset.w=1;const id=b.dataset.m,st=b.querySelector('.px-stage');if(!id||!canGL()){if(!st.innerHTML.trim())b.remove();return}
 const cap=document.createElement('p');cap.className='px-cap';b.appendChild(cap);const art=st.innerHTML;
 const run=()=>{if(b.dataset.on||!id||!canGL())return;quiet();b.dataset.on=1;st.classList.add('load');need(DIR+'topic-3d.js?v='+VER).then(()=>{const i=Topic3D.info(id);cap.innerHTML=`<b>${esc(i.t)}.</b> ${esc(i.c)} <span>${L('Drag to turn it.','घुमाने के लिए खींचें।')}</span>`;document.querySelectorAll('.px-3d[data-on]').forEach(o=>{if(o!==b)reset(o)});st.innerHTML='';return Topic3D.mount(st,id)}).then(()=>st.classList.remove('load')).catch(()=>{st.classList.remove('load');delete b.dataset.on;st.innerHTML=art||`<p class="px-off">${L('The 3D model could not load. The points above cover the same idea.','3D मॉडल नहीं खुल सका। ऊपर के बिंदु यही बात समझाते हैं।')}</p>`;btn(L('Try again','फिर कोशिश करें'))})};
 const btn=x=>{const o=document.createElement('button');o.className='px-play';o.innerHTML='<span aria-hidden="true">▶</span> '+x;o.onclick=run;st.appendChild(o)};
 const reset=o=>{delete o.dataset.on;const s=o.querySelector('.px-stage');s.innerHTML=o._art||'';const x=document.createElement('button');x.className='px-play';x.innerHTML='<span aria-hidden="true">▶</span> '+L('Show in 3D','3D में देखें');x.onclick=o._run;s.appendChild(x)};
 b._art=art;b._run=run;b._reset=()=>reset(b);
 if(slow()||b.closest('.tx')||!window.IntersectionObserver)btn(L('Show in 3D','3D में देखें'));
 else{if(!art)st.classList.add('load');const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();if(b.isConnected)run()}},{threshold:.35});io.observe(st)}})}
function hydrate(){const a=app$();if(!a)return;
 a.querySelectorAll('[data-pxnow]').forEach(d=>{const q=QX[d.dataset.pxnow];d.removeAttribute('data-pxnow');if(q)notesHTML(q).then(h=>{if(d.isConnected){d.innerHTML=h;wire3D(d)}})});
 a.querySelectorAll('details[data-px]:not([data-w])').forEach(d=>{d.dataset.w=1;d.addEventListener('toggle',()=>{const q=QX[d.dataset.px];if(!d.open||d.dataset.done||!q)return;d.dataset.done=1;notesHTML(q).then(h=>{const x=d.querySelector('div');x.innerHTML=h||`<p class="dim small">${L('No extra notes for this topic yet.','इस टॉपिक के और नोट्स अभी नहीं हैं।')}</p>`;wire3D(x)})})})}

function dots(b){return `<span class="px-dots" role="img" aria-label="${b.got} / ${b.need}">${[0,1,2].map(i=>`<i class="${i<b.got?'on':''}"></i>`).join('')}</span>`}
function boostCard(q,b){if(b.got>=b.need)return `<div class="px-boost done"><div><b>🏅 ${L('Topic mastered!','टॉपिक पक्का हो गया!')}</b><p>${L('You got 3 related questions right. Move on when you are ready.','आपने इसी टॉपिक के 3 प्रश्न सही किए। अब आगे बढ़ें।')}</p></div>${dots(b)}</div>`;
 return `<div class="px-boost"><div><b>🎯 ${L('Make this topic strong','इस टॉपिक को मज़बूत करें')}</b><p>${L('Get 3 related questions right to unlock the next question.','अगला प्रश्न खोलने के लिए इसी टॉपिक के 3 प्रश्न सही करें।')}</p></div>${dots(b)}<button class="btn p" ${b.busy?'disabled':''} onclick="pxBoost()">${b.busy?L('Finding questions…','प्रश्न आ रहे हैं…'):b.got||Object.keys(b.ans).length?L('Continue','जारी रखें'):L('Start 3 questions','3 प्रश्न शुरू करें')} →</button></div>`}
function ppBoost(q,b){const x=b.list[b.i],sel=b.ans[x.id],done=x.id in b.ans,win=b.got>=b.need;
 return `<div class="px"><div class="qwrap"><div class="card px-bq"><div class="qtop"><div><p class="eye">🎯 ${L('Topic practice','टॉपिक अभ्यास')} · ${esc(q.chap)}</p><b style="font-family:var(--d)">${L('Related question','संबंधित प्रश्न')} ${b.i+1}</b></div>${dots(b)}</div>
 <div class="bar" style="margin:12px 0"><i style="width:${b.got/b.need*100}%"></i></div>${tags(x)}<div class="qq">${x.q}</div>${optsHTML(x,done?sel:undefined,'pxPick')}
 ${done?explain(x,sel,true):''}
 ${win?boostCard(q,b):''}
 <div class="px-nav"><button class="btn ghost" onclick="pxBack()">← ${L('Main question','मुख्य प्रश्न')}</button>
 ${win?nextBtn():done?`<button class="btn p" ${b.busy?'disabled':''} onclick="pxNextB()">${b.busy?L('Finding a new one…','नया प्रश्न आ रहा है…'):L('Next related question','अगला संबंधित प्रश्न')} →</button>`:''}</div></div>${sideCard()}</div></div>`}
const nextBtn=()=>quiz.i<quiz.items.length-1?`<button class="btn p" onclick="mv(1)">${t('next')} →</button>`:`<button class="btn" onclick="finish()">✅ ${L('See my result','मेरा परिणाम')}</button>`;
function sideCard(){const n=Object.keys(quiz.ans).length,ok=quiz.items.filter(q=>quiz.ans[q.id]===q.a).length,lk=locked();
 return `<div class="card px-side"><p class="eye">${L('Your progress','आपकी प्रगति')}</p><div class="px-sc"><div><b>${ok}</b><small>${L('right','सही')}</small></div><div><b>${n-ok}</b><small>${L('wrong','गलत')}</small></div><div><b>${Object.values(quiz.boost).filter(b=>b.got>=b.need).length}</b><small>${L('mastered','पक्के')}</small></div></div>
 <div class="pal">${quiz.items.map((x,k)=>{const d=x.id in quiz.ans,b=quiz.boost[x.id];return `<button class="${!d?'':quiz.ans[x.id]===x.a?'px-r':b&&b.got>=b.need?'px-m':'px-w'} ${k===quiz.i?'cur':''}" ${lk&&k>quiz.i?'disabled':''} onclick="pxGo(${k})" aria-label="${L('Question','प्रश्न')} ${k+1}">${k+1}</button>`}).join('')}</div>
 <div class="legend"><span style="--c:var(--ok)">${L('Right','सही')}</span><span style="--c:var(--bad)">${L('Wrong','गलत')}</span><span style="--c:var(--yel)">${L('Mastered after practice','अभ्यास से पक्का')}</span></div>
 <button class="btn ghost sm" style="width:100%;justify-content:center;margin-top:14px" onclick="pxEnd()">${L('End practice and see result','अभ्यास समाप्त करें')}</button></div>`}
function ppView(){const q=curQ(),b=quiz.boost[q.id];if(b&&b.on&&b.list.length)return ppBoost(q,b);
 const N=quiz.items.length,done=q.id in quiz.ans,sel=quiz.ans[q.id],bm=db.bm(),n=Object.keys(quiz.ans).length,lk=locked();
 return `<div class="px"><div class="qwrap"><div class="card"><div class="qtop"><div><p class="eye">${esc(quiz.label)}</p><b style="font-family:var(--d)">${L('Question','प्रश्न')} ${quiz.i+1} <span class="dim">/ ${N}</span></b></div>${quiz.end?'<span class="timer" id="timer">⏱</span>':`<button class="btn ghost sm" onclick="toggleBm('${esc(q.id)}')">${bm.includes(q.id)?'★':'☆'} ${t('bookmark')}</button>`}</div>
 <div class="bar" style="margin:12px 0"><i style="width:${n/N*100}%"></i></div>${tags(q)}<div class="qq">${q.q}</div>${optsHTML(q,done?sel:undefined,'pick')}
 ${done?explain(q,sel):''}${b?boostCard(q,b):''}
 <div class="px-nav"><button class="btn ghost" onclick="mv(-1)" ${quiz.i?'':'disabled'}>← ${t('prev')}</button>${done?(lk?`<button class="btn p" disabled title="${L('Finish topic practice first','पहले टॉपिक अभ्यास पूरा करें')}">🔒 ${t('next')}</button>`:nextBtn()):quiz.i<N-1?`<button class="btn ghost" onclick="mv(1)">${L('Skip','छोड़ें')} →</button>`:''}</div></div>${sideCard()}</div></div>`}
const _vq=V.quiz;V.quiz=function(){return quiz&&quiz.pp&&!quiz.done?ppView():_vq.apply(this,arguments)};
/* ============ 8. PRACTICE PAGE: link to Test + topics still to master ============ */
const _vp=V.practice;V.practice=function(){const h=_vp.apply(this,arguments);const m=mAll(),op=Object.entries(m).filter(([,o])=>o.open).sort((a,b)=>b[1].at-a[1].at).slice(0,6),dn=Object.values(m).filter(o=>o.done&&!o.open).length;
 return `${op.length||dn?`<div class="card px-open"><p class="eye">🎯 ${L('Your topics','आपके टॉपिक')}</p>${op.length?`<p class="small">${L('Still to master. Tap one to practise it:','अभी पक्के नहीं हुए। अभ्यास के लिए दबाएँ:')}</p><div>${op.map(([k])=>`<button class="px-tp" onclick="pxTopic('${esc(k).replace(/&#39;/g,"\\'")}')">${esc(k.split('|')[2])} <small>${esc(k.split('|')[0])}</small></button>`).join('')}</div>`:''}${dn?`<p class="small dim" style="margin-top:6px">🏅 ${dn} ${L(dn===1?'topic mastered so far':'topics mastered so far','टॉपिक पक्के हो चुके हैं')}</p>`:''}</div>`:''}`+h};

/* ============ 10. MENU + REDRAW HOOKS ============ */
UXN.test='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M8.5 10l1.2 1.2L12 9M8.5 16l1.2 1.2L12 15M14 10.5h2.5M14 16.5h2.5"/></svg>';
{const k=NAV.findIndex(n=>n[0]==='practice');if(!NAV.some(n=>n[0]==='test'))NAV.splice(k+1,0,['test',UXN.test])}
Object.assign(T.en,{test:'Test'});if(T.hi)T.hi.test='टेस्ट';if(T.gu)T.gu.test='ટેસ્ટ';
const _r=render;render=function(){const ae=document.activeElement,keep=view==='test'&&ae&&app$()&&app$().contains(ae)?ae.getAttribute('onclick'):null;if(window.Topic3D)Topic3D.stop();if(window.TopicSim)TopicSim.stop();const x=_r.apply(this,arguments);
 /* phone bar: 8 buttons are too tight, so Eduverse Test moves to More there */
 if(innerWidth<600){const bn=document.getElementById('bnav'),e=bn&&bn.querySelector(`button[onclick="go('eduverse')"]`);if(e){e.remove();bn.style.gridTemplateColumns=`repeat(${bn.children.length},1fr)`}}
 try{hydrate();if(keep){const e=[...app$().querySelectorAll('button[onclick]')].find(b=>b.getAttribute('onclick')===keep);if(e)e.focus({preventScroll:true})}}catch(e){}return x};

/* ============ 11. STYLES ============ */
const css=document.createElement('style');css.textContent=`
.px-sw{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px;margin-bottom:16px;border-radius:20px;background:var(--sf);border:1px solid var(--line);box-shadow:var(--sh)}
.px-sw button{border:0;border-radius:15px;padding:11px 12px;background:none;color:var(--ink);font:800 1.05rem var(--d);cursor:pointer}.px-sw small{display:block;font:600 .78rem/1.3 var(--b);opacity:.8;margin-top:2px}.px-sw .on{background:linear-gradient(135deg,#1D4ED8,#2F8FE8);color:#fff}.px-sw button:not(.on):hover{background:var(--t1)}
.px-open{margin-bottom:16px;padding:14px 18px}.px-tp{border:1.5px solid var(--pri);background:var(--t1);color:var(--ink);font:700 .88rem var(--b);border-radius:12px;padding:8px 12px;margin:6px 6px 0 0;cursor:pointer;text-align:left}.px-tp small{color:var(--dim)}
.px-lock{cursor:default}.px-lock:hover{border-color:var(--line)}.px-lock.right,.px-lock.right:hover{border-color:var(--ok)}.px-lock.wrong,.px-lock.wrong:hover{border-color:var(--bad)}
.px-tag{display:block;font:800 .78rem var(--b);margin-top:3px}.px-tag.ok{color:#15803D}.px-tag.no{color:var(--bad)}[data-theme=dark] .px-tag.ok{color:#4ADE80}[data-theme=dark] .px-tag.no{color:#FCA5A5}
.px-ex{margin-top:16px;border-radius:20px;border:1.5px solid var(--line);background:var(--sf2);padding:0 18px 18px;overflow:hidden}.px-ex.ok{border-color:#86EFAC}.px-ex.no{border-color:#FDBA74}
.px-v{display:flex;gap:12px;align-items:center;margin:0 -18px 4px;padding:14px 18px;font-size:1.02rem}.px-v>span{font-size:1.9rem}.px-v p{margin-top:2px}.px-ex.ok .px-v{background:var(--t3)}.px-ex.no .px-v{background:var(--t4)}
.px-ex h4,.tx-ex h4{font:700 1.02rem var(--d);margin:16px 0 6px;color:var(--ink)}.px-ex h4 span{color:var(--pri)}.px-why{line-height:1.6;font-size:1.02rem}
.px-pts,.px-facts{margin:0;padding:0;list-style:none;display:grid;gap:8px}.px-pts li,.px-facts li{position:relative;padding-left:24px;line-height:1.55}.px-pts li:before{content:"";position:absolute;left:4px;top:.55em;width:9px;height:9px;border-radius:50%;background:var(--pri)}.px-facts li:before{content:"";position:absolute;left:4px;top:.6em;width:8px;height:8px;border-radius:2px;background:var(--teal)}
.px-pts .hot{background:var(--t4);border-radius:10px;padding:8px 10px 8px 28px;font-weight:700}.px-pts .hot:before{background:var(--yel);left:10px;top:1em}
.px-f{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.px-f code{font:700 1rem var(--b);background:var(--t2);color:var(--ink);border-radius:10px;padding:7px 12px}
.px-tip{margin-top:12px;padding:10px 12px;border-radius:12px;background:var(--t3);line-height:1.5}
.px-stage{position:relative;height:270px;border-radius:16px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#1E2F5C,#0A1226);display:grid;place-items:center;color:#E6EEFF}.px-stage canvas{width:100%!important;height:100%!important;display:block;cursor:grab}.px-stage .pw-art{max-height:250px;width:auto;max-width:94%}.px-stage.load:after{content:"";position:absolute;width:34px;height:34px;border-radius:50%;border:3px solid rgba(255,255,255,.25);border-top-color:#fff;animation:pxs .8s linear infinite}@keyframes pxs{to{transform:rotate(360deg)}}
.px-viz{margin-top:4px}.px-viz [hidden]{display:none!important}.px-tabs{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:var(--t1);margin-bottom:10px}.px-tabs button{border:0;border-radius:999px;background:none;color:var(--ink);font:700 .9rem var(--b);padding:8px 16px;min-height:38px;cursor:pointer}.px-tabs .on{background:#1D4ED8;color:#fff}
.px-wait{position:relative;aspect-ratio:40/27;max-width:600px;margin:0 auto;border-radius:16px;background:radial-gradient(circle at 50% 35%,#1E2F5C,#0A1226)}
.ts{max-width:600px;margin:0 auto}.ts-cv{position:relative;border-radius:16px;overflow:hidden;background:#0A1226;box-shadow:0 6px 22px rgba(10,18,38,.18)}.ts-cv canvas{display:block;width:100%;aspect-ratio:40/27}.ts-bt{display:flex;gap:8px;margin-top:10px}.ts-bt button{border:1.5px solid var(--line);background:var(--sf);color:var(--ink);border-radius:999px;font:700 .88rem var(--b);padding:7px 15px;min-height:38px;cursor:pointer}
.ts-rd{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px;margin-top:10px}.ts-rd div{background:var(--sf);border:1px solid var(--line);border-radius:12px;padding:8px 11px;min-width:0}.ts-rd small{display:block;color:var(--dim);font-size:.78rem;line-height:1.3}.ts-rd b{font:700 1rem/1.35 var(--b);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.ts-ct{display:grid;gap:10px 18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));margin-top:12px}.ts-sl{display:grid;grid-template-columns:1fr auto;gap:0 10px;font-size:.92rem;font-weight:600}.ts-sl output{font-weight:800;color:var(--pri);font-variant-numeric:tabular-nums}.ts-sl input{grid-column:1/-1;-webkit-appearance:none;appearance:none;width:100%;height:32px;min-height:0;margin:0;padding:0;border:0;box-shadow:none;background:none;cursor:pointer;touch-action:pan-y}
.ts-sl input::-webkit-slider-runnable-track{height:8px;border-radius:8px;background:linear-gradient(90deg,var(--pri) var(--f,50%),var(--line) var(--f,50%))}.ts-sl input::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-9px;border-radius:50%;background:#fff;border:3px solid var(--pri);box-shadow:0 2px 6px rgba(0,0,0,.25)}.ts-sl input::-moz-range-track{height:8px;border-radius:8px;background:var(--line)}.ts-sl input::-moz-range-progress{height:8px;border-radius:8px;background:var(--pri)}.ts-sl input::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:3px solid var(--pri)}.ts-sl input:focus-visible{outline:2px solid var(--pri);outline-offset:2px;border-radius:8px}
.ts-op{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:.92rem;font-weight:600}.ts-op>span{margin-right:4px}.ts-op button{border:1.5px solid var(--line);background:var(--sf);color:var(--ink);border-radius:999px;font:700 .88rem var(--b);padding:7px 13px;min-height:38px;cursor:pointer}.ts-op .on{background:#1D4ED8;border-color:#1D4ED8;color:#fff}
.ts-u{margin-top:10px;font-size:.88rem;font-weight:700;color:var(--ok,#15803D)}.ts-n{margin-top:8px;line-height:1.55;font-size:.95rem}
.px-play{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);border:0;border-radius:999px;background:#fff;color:#0B1F4D;font:800 .95rem var(--b);padding:11px 18px;cursor:pointer;white-space:nowrap}.px-cap{margin-top:8px;line-height:1.5;font-size:.95rem}.px-cap:empty{display:none}.px-cap span{color:var(--dim)}.px-off{padding:16px;text-align:center}
.px-boost{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;margin-top:16px;padding:16px 18px;border-radius:20px;background:linear-gradient(135deg,var(--t2),var(--t1));border:1.5px solid var(--pur)}.px-boost>div{flex:1;min-width:210px}.px-boost b{font:700 1.08rem var(--d)}.px-boost p{margin-top:2px;font-size:.93rem}.px-boost.done{background:var(--t3);border-color:var(--ok)}
.px-dots{display:inline-flex;gap:7px;flex:0 0 auto}.px-dots i{width:18px;height:18px;border-radius:50%;border:2.5px solid var(--pur);background:var(--sf)}.px-dots i.on{background:var(--ok);border-color:var(--ok)}
.px-nav{display:flex;justify-content:space-between;gap:10px;margin-top:16px}.px-nav .btn{justify-content:center}.px .btn:disabled{opacity:.5;cursor:default;box-shadow:none}.px-bq{border-top:5px solid var(--pur)}
.px-more summary{cursor:pointer;font-weight:800;color:var(--pri);margin-top:12px;min-height:28px}.px-side .legend{margin-top:10px}.px-sc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0 14px;text-align:center}.px-sc div{background:var(--sf2);border:1px solid var(--line);border-radius:14px;padding:8px 2px}.px-sc b{display:block;font:700 1.4rem var(--d)}.px-sc small{color:var(--dim);font-weight:700}
.pal .px-r{background:var(--ok);border-color:var(--ok);color:#fff}.pal .px-w{background:var(--bad);border-color:var(--bad);color:#fff}.pal .px-m{background:var(--yel);border-color:var(--yel);color:#1B2A4E}.pal button:disabled{opacity:.45;cursor:default}.px-mres{margin-bottom:16px}.px-mres p+p{margin-top:8px}
@media(min-width:901px){.px-side{position:sticky;top:160px}.px .qwrap{align-items:start}}
@media(max-width:600px){.px .card{padding:16px}.px-ex{padding:0 14px 16px}.px-v{margin:0 -14px 4px;padding:12px 14px}.px-stage{height:230px}.px-boost .btn{width:100%;justify-content:center}.px-nav .btn{flex:1;padding:11px 10px}.px-side .pal{grid-template-columns:repeat(8,1fr);gap:6px}}
@media(prefers-reduced-motion:reduce){.tx-sw i,.px-stage.load:after{transition:none;animation:none}}
`;document.head.appendChild(css);
try{const g=new URLSearchParams(location.search).get('go');if(g==='test'||g==='practice')setTimeout(()=>go(g),0);else if(view==='practice'||view==='home')render()}catch(e){}
})();
