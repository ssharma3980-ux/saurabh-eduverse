# Rebuild from the original distributed bundle and atlas, retaining the original for rollback.
# Run with Python 3 from any directory. Requires a Git checkout.
import os
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1])
import json,base64,gzip,hashlib,subprocess
from pathlib import Path
root=Path('lab/bio/models/male')
def verified(f):
 data=(root/f).read_bytes()
 assert subprocess.check_output(['git','rev-parse','HEAD:lab/bio/models/male/'+f]).decode().strip()==hashlib.sha1(b'blob '+str(len(data)).encode()+b'\x00'+data).hexdigest(),f
 return data
a=json.loads(verified('atlas.js')[15:])
packs=[];raw=bytearray();meta={}
def flush():
 p='assets/bones'+str(len(packs))+'.js'
 Path('lab/bio/'+p).write_bytes(b'export default"'+base64.b64encode(gzip.compress(raw,compresslevel=3,mtime=0))+b'";')
 packs.append(dict(url=p,bytes=len(raw)))
 raw.clear()
for i,c in enumerate(a['chunks']):
 data=gzip.decompress(base64.b64decode(verified('c%d.js'%i).split(b'"')[1]))
 assert len(data)==c['bytes']
 for j,p in enumerate(a['parts']):
  if p['chunk']!=i or p['system'] not in ['skeletal','connective']:continue
  start=p['positions'];end=p['indices']+p['indexCount']*4
  if len(raw)+end-start>2200000:flush()
  meta[j]=[len(packs),len(raw)-start]
  raw.extend(data[start:end]);assert len(raw)%4==0
if raw:flush()
boneData=json.dumps([packs,meta],separators=(',',':'))
from pathlib import Path
s=Path('lab/bio/assets/index-CnBxz7Im.js').read_text()
def rep(a,b,count=1):
 global s
 assert s.count(a)==count,(a,s.count(a))
 s=s.replace(a,b)
def sub(a,b,c):
 global s
 i=s.index(a);j=s.index(b,i);s=s[:i]+c+s[j:]
sub('const Nx=new Map,kx=new Map;', 'const SH=',r"""const Nx=new Map(), kx=new Map();
const bioMobile = matchMedia('(pointer: coarse)').matches || innerWidth<=820 || navigator.deviceMemory<=4;
const bioQuality=()=>bioMobile?'low':'medium';
const bioYield=()=>new Promise(done=>setTimeout(done,0));
async function sI(url,signal){
  const embedded=document.getElementById('m:'+url);
  if(embedded) return embedded.textContent;
  const ac=new AbortController();
  const cancel=()=>ac.abort();
  if(signal?.aborted) cancel();
  signal?.addEventListener('abort',cancel);
  const timer=setTimeout(cancel,45000);
  try {
    const res=await fetch(url,{signal:ac.signal});
    if(!res.ok) throw Error('Model unavailable ('+res.status+')');
    return await res.text();
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort',cancel);
  }
}
function oI(sex){
  if(!Nx.has(sex)) Nx.set(sex,sI('models/'+sex+'/atlas.js').then(str=>JSON.parse(str.slice(str.indexOf('{')))).catch(err=>{Nx.delete(sex);throw err}));
  return Nx.get(sex);
}
async function bioRead(url,bytes,signal){
  if(kx.has(url)) return kx.get(url);
  const text=await sI(url,signal);
  if(signal?.aborted) throw Error('Cancelled');
  let data;
  if(window.Worker && window.DecompressionStream){
    let worker;
    try {
      worker=new Worker(new URL('./decode.js',import.meta.url));
      data=await new Promise(resolve=>{
        const stop=()=>resolve(null);
        const timer=setTimeout(stop,12000);
        function finish(value){clearTimeout(timer);signal?.removeEventListener('abort',stop);resolve(value)}
        worker.onmessage=ev=>finish(ev.data);
        worker.onerror=()=>finish(null);
        signal?.addEventListener('abort',stop,{once:true});
        worker.postMessage({text,bytes});
      });
    } catch {} finally {worker?.terminate()}
  }
  if(signal?.aborted) throw Error('Cancelled');
  if(!data){
    await bioYield();
    const out=gH(xH(text.slice(text.indexOf('"')+1,text.lastIndexOf('"'))));
    if(out.byteLength!==bytes) throw Error('Incomplete model');
    data=out.buffer.slice(out.byteOffset,out.byteOffset+out.byteLength);
  }
  kx.set(url,data);
  while(kx.size>(bioMobile?2:4)) kx.delete(kx.keys().next().value);
  return data;
}
async function aI(atlas,parts,notify,signal,consume){
  const ids=[...new Set(parts.map(p=>p.chunk))], chunks=new Map();
  const total=ids.length; let done=0,failed=false;
  notify?.(0);
  async function next(){
    while(ids.length && !failed && !signal?.aborted){
      const id=ids.shift(), chunk=atlas.chunks[id];
      try {
        const data=await bioRead(chunk.url,chunk.bytes,signal);
        if(failed||signal?.aborted) return;
        if(consume) await consume(id,data);
        else chunks.set(id,data);
        if(!failed&&!signal?.aborted) notify?.(++done/total);
      } catch(err){failed=true;throw err}
    }
  }
  await Promise.all([next(),next()]);
  return chunks;
}
"""+s[s.index('function xH('):s.index('function wH(')])
sub('H.useEffect(()=>{let o=!1;const a=[];return(async()=>{try{n.onProgress','H.useEffect(()=>{if(e){for(const o of e.meshes)',r"""const bodyRef=H.useRef(null);
H.useEffect(()=>()=>{
  const body=bodyRef.current;
  if(body){
    body.meshes.forEach(bioDispose);
    body.state.tex.dispose();
    bodyRef.current=null;
  }
  n.onReady(null);
},[n.sex,n.offsetX]);
function bioDispose(mesh){
  mesh.removeFromParent();
  mesh.geometry.disposeBoundsTree();
  mesh.geometry.dispose();
  mesh.material.dispose();
}
H.useEffect(()=>{
  const ctl=new AbortController(), signal=ctl.signal;
  const pending=[];
  async function build(){
    n.onProgress(n.sex,0,'Opening anatomy…');
    const atlas=await oI(n.sex);
    if(signal.aborted)return;
    const body=bodyRef.current??={sex:n.sex,atlas,state:new _H(atlas.parts.length),meshes:[],offset:new k(n.offsetX??0,0,0),opacity:{}};
    const wanted=sys=>n.show[sys]>.01;
    body.meshes=body.meshes.filter(mesh=>{
      if(wanted(mesh.userData.system))return true;
      bioDispose(mesh);return false;
    });
    const ready=new Set(body.meshes.map(mesh=>mesh.userData.system));
    const byChunk=new Map(),parts=[];
    atlas.parts.forEach((part,id)=>{
      if(!wanted(part.system)||ready.has(part.system))return;
      parts.push(part);
      if(!byChunk.has(part.chunk)) byChunk.set(part.chunk,new Map());
      const systems=byChunk.get(part.chunk);
      if(!systems.has(part.system)) systems.set(part.system,[]);
      systems.get(part.system).push(id);
    });
    await aI(atlas,parts,frac=>n.onProgress(n.sex,frac*.97,'Loading visible layers…'),signal,async (chunk,data)=>{
      const buffers=new Map([[chunk,data]]);
      for(const [sys,indices] of byChunk.get(chunk)){
        let from=0;
        while(from<indices.length){
          await bioYield();
          if(signal.aborted)return;
          let end=from,size=0;
          do {size+=atlas.parts[indices[end++]].indexCount} while(end<indices.length && size<120000);
          const mesh=new Nt(EH(atlas,indices.slice(from,end),buffers,body.offset),TH(sys,body.state));
          mesh.userData.system=sys;
          mesh.renderOrder=sys==='integumentary'?5:0;
          mesh.visible=false;
          pending.push(mesh);
          from=end;
        }
      }
    });
    if(signal.aborted)return;
    for(const mesh of pending){i.current.add(mesh);body.meshes.push(mesh)}
    pending.length=0;
    t({...body});n.onReady(body);n.onProgress(n.sex,1);r();
  }
  build().catch(()=>{
    if(!signal.aborted){
      ctl.abort();pending.splice(0).forEach(bioDispose);
      n.onProgress(n.sex,-1,'Model interrupted. Check your connection and retry.');
    }
  });
  return ()=>{ctl.abort();pending.splice(0).forEach(bioDispose)};
},[n.sex,n.offsetX,n.show]),
""")
rep('v.computeBoundsTree()','v.computeBoundsTree({maxLeafTris:48})')
rep('e&&n.selected!=null&&(e.meshes','!bioMobile&&e&&n.selected!=null&&(e.meshes')
rep('()=>innerWidth<800?"medium":"high"','bioQuality',3)
rep('Graphics: Low','Smooth')
rep('antialias:f==="low"','antialias:false')
rep('antialias:ie==="low"','antialias:false')
for q,part in [('U','y.jsx(kj,{})'),('ie','y.jsx(Xj,{i:e==="heart"?.6:.5})'),('f','y.jsx(tV,{})'),('f','y.jsx(JR,{count:f==="low"?30:80')]:
 rep(part,q+'!=="low"&&'+part)
rep('e!=="heart"||i||(async()=>','const ac=new AbortController;e!=="heart"||i||(async()=>')
rep('De=await aI(re,Be,l);r(re),o(De)}catch(re){h','De=await aI(re,Be,l,ac.signal);if(ac.signal.aborted)return;r(re),o(De)}catch(re){if(ac.signal.aborted)return;h')
rep('heart model.")}})()},[e,i]','heart model.")}})();return()=>ac.abort()},[e,i]')
rep('oe.id===e)?e:"transparent"','oe.id===e)?e:bioMobile&&!t?"skeleton":"transparent"')
rep('location.hash=`#/anatomy/${i}${a!=="transparent"?"?mode="+a:""}`','history.replaceState(null,"","#/anatomy/"+i+"?mode="+a)')
rep('y.jsxs("small",{children:["First load downloads about ",i==="male"&&!s?"33":s?"58":"25"," MB of anatomical meshes."]})','y.jsx("a",{href:"#/",children:"Back to all labs"})')
rep('children:y.jsx("b",{children:Ee.msg})','children:[y.jsx("b",{children:Ee.msg}),y.jsx("button",{className:"btn",onClick:()=>location.reload(),children:"Try again"}),y.jsx("a",{href:"#/",children:"Back to all labs"})]')
rep('function jN(){',r"""const bioLessons=[
  ['cell/animal','Animal cell','Find the nucleus','Which structure contains most of the DNA in an animal cell?',['Nucleus','Ribosome','Cell membrane'],0,'The nucleus holds most of the cell’s DNA. Mitochondria also have some DNA.'],
  ['cell/plant','Plant cell','Spot a chloroplast','Which structure captures light for photosynthesis?',['Cell wall','Vacuole','Chloroplast'],2,'Chloroplasts contain chlorophyll, a pigment that absorbs light.'],
  ['physiology/neuron','Neuron','Trace a nerve impulse','Which part carries impulses away from the cell body?',['Dendrite','Axon','Nucleus'],1,'The axon carries signals towards the nerve terminals.']
];
const bioEl=H.createElement;
function bioDone(id){try{return localStorage.getItem('bio-lesson-v1:'+id)==='yes'}catch{return false}}
function BioSteps(){
  return bioEl('section',{className:'missions'},
    bioEl('h2',null,'Start with a 3D challenge'),
    bioEl('div',null,bioLessons.map(([id,title,task],j)=>bioEl('a',{key:id,href:'#/lab/'+id},
       bioEl('small',null,bioDone(id)?'✓ COMPLETED':'0'+(j+1)+'   /   EXPLORE'),
       bioEl('strong',null,title),bioEl('span',null,task+' →')))),
    bioEl('h2',null,'All departments'));
}
function BioGuide({path}){
  const lesson=bioLessons.find(a=>a[0]===path);
  const dialog=H.useRef(null);
  const [answer,choose]=H.useState(-1);
  const el=bioEl;
  return el(H.Fragment,null,el('button',{className:'guideBtn',onClick:()=>dialog.current.showModal()},lesson?'Quick quiz':'How to use'),
    el('dialog',{className:'bioGuide',ref:dialog,'aria-label':'Student guide'},
    el('button',{className:'closeGuide',onClick:()=>dialog.current.close()},'Close ×'),
    el('small',null,'3D BIOLOGY LAB'),
    el('h2',null,lesson?.[2]||'Explore the model'),
    el('p',null,'Drag to turn the model. Pinch or scroll to zoom. Tap a part to learn about it.'),
    el('p',null,'Swipe the toolbar for more controls. Choose Smooth graphics if your phone slows down.'),
    lesson && el('section',null,el('h3',null,lesson[3]),
      lesson[4].map((a,j)=>el('button',{key:a,'aria-pressed':answer===j,onClick:()=>{
        choose(j);if(j===lesson[5])try{localStorage.setItem('bio-lesson-v1:'+path,'yes')}catch{}
      }},a)),
      el('p',{'aria-live':'polite'},answer<0?'':answer===lesson[5]?'Correct! '+lesson[6]:'Try again. Look at the labels and tap a part for a clue.'),
      answer===lesson[5] && el('a',{href:'#/',onClick:()=>dialog.current.close()},'Choose another challenge →'))));
}
"""+'\nfunction jN(){')
rep('Biology Discovery Laboratory','3D Biology Lab')
rep('From the human body to the microscopic world — explore every detail.','Drag to rotate • Pinch to zoom • Tap a part to discover what it does.')
rep('y.jsx("section",{className:"depts"','y.jsx(BioSteps,{}),y.jsx("section",{className:"depts"')
rep('children:["SAURABH EDUVERSE ",y.jsx("b",{children:"BIOLOGY LAB"})]','children:[y.jsx("b",{children:"All labs"})]')
rep('y.jsx("a",{href:"#/anatomy/male","aria-current":t==="anatomy"','t&&y.jsx(BioGuide,{path:n.parts.slice(1).join("/")},n.parts.join("/")),y.jsx("a",{href:"#/anatomy/male","aria-current":t==="anatomy"')
rep('children:"‹ Eduverse Lab"','children:"‹ Eduverse"')
rep('className:"tools",children:[(t.controls','className:"tools",children:[y.jsx("button",{"aria-pressed":s,onClick:()=>o(C=>!C),children:"Labels"}),(t.controls')
rep('y.jsx("button",{"aria-pressed":s,onClick:()=>o(C=>!C),children:"Labels"}),y.jsx("select",{value:f','y.jsx("select",{value:f')
rep('const atlas=await oI(n.sex);','''let atlas=await oI(n.sex);
    if(n.sex==='male' && n.show.skeletal && Object.keys(n.show).every(key=>key==='skeletal'||key==='connective')){
      const [chunks,offsets]='''+boneData+''';
      atlas={...atlas,chunks,parts:atlas.parts.map((p,id)=>{
        if(!offsets[id])return p;
        const [chunk,delta]=offsets[id];
        return {...p,chunk,positions:p.positions+delta,normals:p.normals+delta,indices:p.indices+delta};
      })};
    }''')
rep('innerWidth<820?1.35:1','innerWidth<820?1.76:1',2)
rep('innerWidth<820?.72:.9,0),(s?3.6:3)','innerWidth<820?.72:.9,0),(s?3.6:3)')
rep('innerWidth<820?.72:.95','innerWidth<820?.72:.95',2)
rep('l("transparent"),(oe=ne.current)','l(bioMobile?"skeleton":"transparent"),(oe=ne.current)')
rep('s?3.6:3,new k(.25,.12,1)','(s?3.6:3)*(innerWidth<820?1.76:1),new k(.25,.12,1)')
rep('[R,C]=H.useState(.35),[L,U]=H.useState(!0),[D,P]=H.useState(!0)','[R,C]=H.useState(.35),[L,U]=H.useState(!bioMobile),[D,P]=H.useState(!0)')
rep('heart:[.07,.03,.3]','heart:bioMobile?[.09,.04,.39]:[.07,.03,.3]')
rep('className:"loader err",children:y.jsx("b",{children:c})','className:"loader err",children:[y.jsx("b",{children:c}),y.jsx("button",{className:"btn",onClick:()=>location.reload(),children:"Retry"})]')
rep('children:W==="atrial"?"Atrial systole":W==="ventricular"?"Ventricular systole":"Diastole"})," ",de','children:W==="atrial"?"Atrial systole":W==="ventricular"?"Ventricular systole":"Diastole"})," ",de.split(" — ")[1]')
rep('const stop=()=>resolve(null);','const stop=()=>finish(null);')
rep('function t6(n){let e=!1,t=!1,i,r,s;function o(c){r=requestAnimationFrame(o),e=!0,i=0,Bh("before",c),t=!0;', '''function t6(n){let e=!1,t=!1,i,r,s,lastPaint=0;function o(c){
  r=requestAnimationFrame(o);e=true;
  if(bioMobile && c-lastPaint<31)return;
  lastPaint=c;
  i=0;Bh("before",c);t=true;''')
rep('children:"Heart zoom"})]}),r]','children:"Heart zoom"})]}),y.jsx(BioBoundary,{children:r},t||"home")]')
rep('US(document.getElementById("root"))','''class BioBoundary extends H.Component {
  state={broken:false};
  static getDerivedStateFromError(){return {broken:true}}
  render(){return this.state.broken?bioEl('section',{className:'hero'},
    bioEl('h2',null,'3D view unavailable'),
    bioEl('p',null,'Try closing other tabs or use a browser with WebGL enabled.'),
    bioEl('button',{className:'guideBtn',onClick:()=>location.reload()},'Retry'), '   ',
    bioEl('a',{href:'#/'},'All labs')):this.props.children}
}
US(document.getElementById("root"))''')
rep('emissiveIntensity:0,...e})}function tn','emissiveIntensity:0,...e,...(bioMobile?{clearcoat:0,sheen:0}:{})})}function tn')
rep('path:n.parts.slice(1).join("/")','path:t==="lab"&&i==="cell"&&!n.parts[2]?"cell/animal":n.parts.slice(1).join("/")')

Path('lab/bio/assets/bio-student.js').write_text(s)
