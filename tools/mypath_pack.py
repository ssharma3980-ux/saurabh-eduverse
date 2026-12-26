"""Writes mypath/learn/data/c<class>-<subject>.n.json from the collected notes and the notes written for the gaps."""
import json,re,sys;sys.path.insert(0,'tools')
from mypath_notes_own import own
I=json.load(open('mypath/learn/data/index.json'));N=json.load(open(sys.argv[1]));O='mypath/learn/data/'
# checked by reading the whole list: pictures that did not suit the chapter. '' removes, a name replaces; first the simulation, then the 3D model
FIX={'5|Angles and Shapes':('angles',''),'4|Air, Water and P':('watercycle',''),'6|Diversity in the L':('',''),'6|Mindful Eating':('',''),'6|Exploring Magnets':('',''),'6|Measurement of L':('',''),'6|Methods of Sep':('',''),'6|Living Creatures':('',''),
'7|The World of Metals':('reactivity',''),'7|Heat Transfer':('states',''),'7|Life Processes in Animals':('breathing','lungs'),'7|Changes Around Us: P':('',''),'8|Particulate':('states',''),'8|The Invisible':('epidemic',''),'8|Proportional Reasoning':('',''),
'9|Reproduction':('',''),'9|Work, Energy':('hill',''),'9|Tissues':('',''),'9|Exploring Mix':('solution',''),'9|Cell':('','cell'),'10|Geography: Resources':('',''),'10|How do Org':('',''),'11|Limits':('derivative',''),'11|Structural':('','')}
DROP=('Scientific notation',) # too early for Classes 1 to 8
OWNFIRST=('8|How Nature Works',)
cl=lambda s:re.sub(r'\s+',' ',re.sub(r'<(?!/?(sub|sup)>)[^>]*>','',str(s))).strip();none=[];cnt=0;tp=0
for c in I:
    for i,s in enumerate(I[c]):
        out=[]
        for x,r in zip(s['c'],N[f'{c}-{i}']):
            n=r['n'];top=n[0]['k'] if n else 0;T=[];seen=set()
            for z in n:
                if z['k']<max(2,top*.16) and z is not n[0]:continue
                P=[]
                for q in map(cl,z['p']):
                    w=set(re.findall(r'\w{4,}',q.lower()))
                    if len(q)<8 or any(len(w&v)>=.6*min(len(w),len(v)) for v in seen_sets if w and v) if (seen_sets:=[set(re.findall(r'\w{4,}',p.lower())) for p in P]) else len(q)<8:continue
                    P.append(q)
                P=[re.sub(r'[^.;!?]*:$','',q).strip() or q.rstrip(':') for q in P]
                if P and not(int(c)<9 and z['t'] in DROP):T.append([cl(z['t']),P[:6],[cl(f) for f in z['f']][:4],cl(z['tip'])[:220]])
            o=own(c,s['s'],x[0])
            if not T or f"{c}|{x[0]}".startswith(OWNFIRST):T=o or T
            if not T:none.append((c,s['s'],x[0]))
            v=lambda y:y[0] if y and y[1]>=2 else ''
            m=v(r['m']);sm=v(r['s']);f=next((y for k,y in FIX.items() if f'{c}|{x[0]}'.startswith(k)),None);sm,m=f or (sm,m);out.append([T,sm,m]);x[5:]=[len(T),1 if sm or m else 0];cnt+=1;tp+=len(T)
        json.dump(out,open(f'{O}c{c}-{i}.n.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
json.dump(I,open(O+'index.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('chapters',cnt,'topics',tp,'still empty',len(none),none[:12])
# questions written for chapters the bank had none for (tools/mypath_questions_own.txt), added once; the right answer comes first in that file
import random
own_q={};k=None
for l in open('tools/mypath_questions_own.txt',encoding='utf8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    if l[0]=='@':k=l[1:];own_q[k]=[];continue
    p=l.split('|');assert len(p)==6 and len(set(p[1:5]))==4,l
    own_q[k].append(p)
add=0
for k,L in own_q.items():
    c,i,j=k.split('-');i=int(i);j=int(j);x=I[c][i]['c'][j];f=f'{O}c{c}-{i}.json';B=json.load(open(f,encoding='utf8'))
    if B[j]:assert str(B[j][0][0]).startswith('own-'),(k,x[0])
    Q=[]
    for m,p in enumerate(L):
        o=p[1:5];random.Random(k+str(m)).shuffle(o);Q.append([f'own-{k}-{m}',[0,0,1,1,2][m],p[0],o,o.index(p[1]),p[5]])
    B[j]=Q;x[1]=len(Q);add+=len(Q);json.dump(B,open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
json.dump(I,open(O+'index.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('own questions',add,'in',len(own_q),'chapters; none left:',sum(not x[1] for c in I for s in I[c] for x in s['c']))
