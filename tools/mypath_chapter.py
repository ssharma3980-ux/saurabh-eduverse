# Full chapters in parts (run by mypath_pack.py, or alone; safe to run again). Reads tools/chapters/<class>-<subject>-<chapter>.txt
# @part Title | labs   mission: …   # topic   L:/H:/T:/A:/M:/R:/F: lines   ?level question|right|wrong|wrong|wrong|why
import json,glob,os,random
O='mypath/learn/data/';I=json.load(open(O+'index.json',encoding='utf8'))
P={'L: ':'Like this: ','H: ':'Example: ','T: ':'Think: ','A: ':'Answer: ','M: ':'Go further: '}
for f in sorted(glob.glob('tools/chapters/*.txt')):
    k=os.path.basename(f)[:-4];c,i,j=k.split('-');T=[];PT=[];Q=[]
    for l in open(f,encoding='utf8'):
        l=l.strip()
        if not l or l[0]==';':continue
        if l.startswith('@part '):a,_,b=l[6:].partition('|');PT.append([a.strip(),len(T),0,b.split(),''])
        elif l.startswith('mission: '):PT[-1][4]=l[9:]
        elif l.startswith('# '):T.append([l[2:],[],[],'','']);PT[-1][2]=len(T)
        elif l.startswith('R: '):T[-1][3]=l[3:]
        elif l.startswith('F: '):T[-1][2].append(l[3:])
        elif l[0]=='?':
            p=l[3:].split('|');assert len(p)==6 and len(set(p[1:5]))==4,l
            q=f'ch{k}p{len(PT)-1}q{len(Q)}';o=p[1:5];random.Random(q).shuffle(o);Q.append([q,int(l[1]),p[0],o,o.index(p[1]),p[5]])
            if not T[-1][4]:T[-1][4]=q
        else:T[-1][1].append(P[l[:3]]+l[3:] if l[:3] in P else l)
    assert all(x[1] and x[3] and x[4] for x in T),k
    g=f'{O}c{c}-{i}.n.json';N=json.load(open(g,encoding='utf8'));n=N[int(j)]+['']*6;n=n[:4];n[0]=T;n[1]=n[2]='';N[int(j)]=n+[0,PT]
    json.dump(N,open(g,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
    g=f'{O}c{c}-{i}.json';B=json.load(open(g,encoding='utf8'));old=[q for q in B[int(j)] if not q[0].startswith('ch'+k)];B[int(j)]=old+Q
    json.dump(B,open(g,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
    x=I[c][int(i)]['c'][int(j)];x[1]=len(B[int(j)]);x[5]=len(T);x[7:]=[[p[0] for p in PT]]
    print('chapter',k,len(PT),'parts',len(T),'topics',len(Q),'new questions',x[1],'in all')
json.dump(I,open(O+'index.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
