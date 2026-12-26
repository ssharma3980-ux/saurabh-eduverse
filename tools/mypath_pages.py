"""Turns the site's own NCERT answer pages (Classes 6 to 9) into MyPath material: words, understanding points and multiple-choice questions.
usage: mypath_pages.py <folder for downloaded pages>; writes tools/mypath_pages.json, read by mypath_pack.py"""
import re,html,json,os,sys,random,subprocess
from concurrent.futures import ThreadPoolExecutor as TP
c=lambda s:re.sub(r'\s+([,.;:!?।)])',r'\1',re.sub(r'\s+',' ',html.unescape(re.sub(r'<(?!/?su[bp]>)[^>]+>',' ',s)))).strip()
D=sys.argv[1];os.makedirs(D,exist_ok=True);I=json.load(open('mypath/learn/data/index.json',encoding='utf8'));L=[(k,s['s'],x[0],x[3]) for k in('6','7','8','9') for s in I[k] for x in s['c'] if x[3]]
def get(a):
    f=D+'/'+a[3].strip('/').replace('/','_')+'.html'
    if not os.path.exists(f) or os.path.getsize(f)<9000:subprocess.run(['curl','-sf','-m','60','-o',f,'https://saurbheduverse.in/ncert/'+a[3]])
    return f
with TP(6) as e:F=list(e.map(get,L))
GR=r"लिखिए|लिखो|बनाइए|बदलिए|चुनिए|भरिए|लगाइए|शब्द|उपसर्ग|प्रत्यय|समास|संधि|विलोम|पर्याय|मुहावर|वाक्य|अलंकार|छाँटिए|मिलाइए|^(Fill|Change|Write|Preposition|Simile|Make|Give|Join|Rewrite|Use|Correct|Choose|Name the figure|Add|Punctuate|Which of these|Form|Combine|Turn|Underline|Spell|Match|True|Complete|Put|Say)|Fill in|adverb|prefix|suffix|synonym|antonym|noun|verb|tense|figure of speech"
OPT=re.compile(r'\(([a-dA-D]|क|ख|ग|घ)\)\s*');out={};nq=nv=0
for (k,s,ch,u),f in zip(L,F):
    if not os.path.exists(f):print('missing',u);continue
    t=open(f,encoding='utf8').read();S=lambda i:(re.search(r'<section id="%s".*?</section>'%i,t,re.S) or [''])[0];rnd=random.Random(u);Q=[];U=[]
    rows=[[c(x) for x in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>',r,re.S)] for r in re.findall(r'<tr.*?</tr>',S('K'),re.S)][1:];K=[r[1:4] for r in rows if len(r)>=4 and r[1] and r[2]];hi=s=='Hindi'
    for a in re.findall(r'<article.*?</article>',S('P'),re.S):
        m=re.search(r'<div class="q">.*?<div>(.*?)</div></div>\s*<details>.*?<div class="a">(.*?)</div></details>',a,re.S)
        if not m or re.search('<(img|svg|table|math)',a):continue
        q,an=c(m[1]),c(m[2]);p=OPT.split(q)
        if len(p)==9:
            st=re.sub(r'^(सही उत्तर चुनिए|Choose the (correct|right) (answer|option|one))\s*[:.।]?\s*','',p[0]).strip();o=[x.strip(' ;,') for x in p[2::2]];g=OPT.match(an)
            if g and st and len(set(o))==4:
                i=p[1::2].index(g[1]) if g[1] in p[1::2] else -1;rest=an[g.end():].strip()
                if i>=0 and rest.lower().startswith(o[i].lower()[:12]):
                    why=rest[len(o[i]):].strip(' .,;:।-–—');why=(why[0].upper()+why[1:]+('' if why[-1] in '.।!?)' else '।' if hi else '.')) if len(why)>8 else (f'सही उत्तर: {o[i]}।' if hi else f'The answer is {o[i]}.')
                    Q.append([st,o,i,why]);continue
        elif not OPT.search(q) and s in('English','Hindi') and '?' in q and not re.search(GR,q) and 6<len(an)<190 and len(q)<130:U.append(q+' '+an+('' if an[-1] in '.।!?' else '।' if hi else '.'))
    V=[]
    if s in('English','Hindi'):
        w=lambda x:set(re.findall(r'[\w\u0900-\u097f]{3,}',x.lower()))
        for r in K:
            d=[y[1] for y in K if y[0]!=r[0] and y[1]!=r[1] and not w(y[1])&w(r[1]) and not w(y[1])&w(r[0]) and not w(y[0])&w(r[1])];rnd.shuffle(d);d=list(dict.fromkeys(d))[:3]
            if len(d)<3 or len(r[1])>70:continue
            o=d+[r[1]];rnd.shuffle(o);V.append([f'"{r[0]}" का अर्थ क्या है?' if hi else f'In this lesson, what does "{r[0]}" mean?',o,o.index(r[1]),(f'उदाहरण: ' if hi else 'Example: ')+r[2]])
        nv+=len(V)
    nq+=len(Q);out[f'{k}|{s}|{ch}']={'q':Q,'v':V,'u':U[:18],'k':[[r[0],r[1]] for r in K]}
json.dump(out,open('tools/mypath_pages.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
print('chapters',len(out),'choice questions',nq,'word questions',nv)
import collections;z={}
for a,b in out.items():z.setdefault(a.rsplit('|',1)[0],[]).append((len(b['q']),len(b['v']),len(b['u'])))
for a,b in z.items():print(a,b)
