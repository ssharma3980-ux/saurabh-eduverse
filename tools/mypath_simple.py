# Fuller, easy lessons written for MyPath (run by mypath_pack.py, or alone): replaces the short note points of the chapters listed.
import json,glob
O='mypath/learn/data/';I=json.load(open(O+'index.json',encoding='utf8'));R={};k=None;t=None
for f in sorted(glob.glob('tools/mypath_simple_*.txt')):
    for l in open(f,encoding='utf8'):
        l=l.strip()
        if not l: continue
        if l[0]=='@': k=l[1:];R[k]=[]
        elif l.startswith('# '): t=[l[2:],[],[],''];R[k].append(t)
        elif l.startswith('R: '): t[3]=l[3:]
        else:
            p={'L: ':'Like this: ','H: ':'Example: ','T: ':'Think: ','A: ':'Answer: '}.get(l[:3])
            t[1].append(p+l[3:] if p else l)
for k,T in R.items():
    c,i,j=k.split('-');f=f'{O}c{c}-{i}.n.json';N=json.load(open(f,encoding='utf8'))
    assert all(x[1] and x[3] for x in T),k
    N[int(j)][0]=T;json.dump(N,open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
    ch=I[c][int(i)]['c'][int(j)]
    if len(ch)>5 and isinstance(ch[5],list): ch[5]=[x[0] for x in T]
json.dump(I,open(O+'index.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('simple lessons',len(R),'topics',sum(map(len,R.values())))
