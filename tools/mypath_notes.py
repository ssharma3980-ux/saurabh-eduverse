"""Collects, for every MyPath chapter, the site's own notes, formulas, live simulation and 3D model.
It runs the site's own matching code (practice-plus.js) in a browser, so MyPath shows the same material as Practice.
Usage: python3 tools/mypath_notes.py out.json   (needs playwright)"""
import subprocess,time,json,sys,os
from playwright.sync_api import sync_playwright as P
R=os.getcwd();I=json.load(open('mypath/learn/data/index.json'))
D={c:[json.load(open(f'mypath/learn/data/c{c}-{i}.json')) for i in range(len(I[c]))] for c in I}
src=open('assets/app/practice-plus.js',encoding='utf8').read();k=src.rstrip().rindex('})();');src=src[:k]+'window.__PP={notesFor,simFor,modelFor};'+src[k:]
sv=subprocess.Popen(['python3','-m','http.server','8144','-d',R],stderr=-3,stdout=-3);time.sleep(1)
try:
  with P() as p:
    b=p.chromium.launch();g=b.new_context(service_workers='block').new_page()
    g.route('**/*',lambda r:r.fulfill(body=src,content_type='application/javascript') if 'practice-plus.js' in r.request.url else r.continue_() if 'localhost' in r.request.url else r.abort())
    g.goto('http://localhost:8144/');g.wait_for_function('window.__PP',timeout=60000);out={}
    for c in I:
      for i,s in enumerate(I[c]):
        full={'EVS':'EVS (The World Around Us)','Kaushal Bodh':'Kaushal Bodh (Skill Education)','Kaushal Vikas':'Kaushal Vikas (Skill Education)'}.get(s['s'],s['s'])
        out[f'{c}-{i}']=g.evaluate("""async([c,S,ch,Q])=>{const res=[];for(let j=0;j<ch.length;j++){const qs=Q[j].slice(0,24).map(q=>({id:'mp'+c+S+j+q[0],cls:'Class '+c,subj:S,chap:ch[j][0],q:q[2],o:q[3],a:q[4],ex:q[5]}));qs.push({id:'mp'+c+S+j+'x',cls:'Class '+c,subj:S,chap:ch[j][0],q:ch[j][0],o:[''],a:0,ex:''});
 const N=new Map(),sm={},md={};for(const q of qs){let n=null;try{n=await __PP.notesFor(q)}catch(e){}if(n){const e=N.get(n.title)||{t:n.title,p:n.points.map(x=>x.t||x),f:n.formulas||[],tip:n.tip||'',src:n.src||'',k:0};e.k++;N.set(n.title,e)}
  try{const s=await __PP.simFor(q);if(s)sm[s.id]=(sm[s.id]||0)+(s.how==='c'?3:1)}catch(e){}try{const m=__PP.modelFor(q);if(m)md[m]=(md[m]||0)+1}catch(e){}}
 const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0]||null;res.push({n:[...N.values()].sort((a,b)=>b.k-a.k).slice(0,4),s:top(sm),m:top(md),q:qs.length})}return res}""",[c,full,s['c'],D[c][i]])
finally:sv.kill()
json.dump(out,open(sys.argv[1],'w'),ensure_ascii=False)
