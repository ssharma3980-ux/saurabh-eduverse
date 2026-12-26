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
# ---- questions for empty and thin chapters. Run mypath_build.py first: this step changes the chapter list
import random,difflib,html
def read(f):
    R={};k=None
    for l in open(f,encoding='utf8'):
        l=l.strip()
        if not l or l[0]=='#':continue
        if l[0]=='@':k=l[1:];assert k not in R,k;R[k]=[];continue
        p=[x.replace('¦','|') for x in l.replace('f(x) = |x|','f(x) = ¦x¦').split('|')];assert len(p)==6 and len(set(p[1:5]))==4,l
        R[k].append(p)
    return R
B={f'{c}-{i}':json.load(open(f'{O}c{c}-{i}.json',encoding='utf8')) for c in I for i in range(len(I[c]))}
def tidy(s): # the site's boxes become plain text here
    if not isinstance(s,str) or 'class="vq"' in s:return s
    s=re.sub(r'<div class="casebox">([\s\S]*?)</div>',r'\1<br><br>',s);s=re.sub(r'<span class="math">([\s\S]*?)</span>',r'\1',s)
    return re.sub(r'(<br>){3,}','<br><br>',s)
LOST={'s25_10_eng92','neetexp_0005','neetexp_1721'} # they speak of an earlier question
B={k:[[q for q in ch if q[0] not in LOST] for ch in v] for k,v in B.items()}
for v in B.values():
    for ch in v:
        for q in ch:q[2]=tidy(q[2]);q[3]=[tidy(o) for o in q[3]];q[5]=tidy(q[5])
nm=lambda s:re.sub(r'\W+',' ',re.sub('<[^>]*>','',s).lower()).strip()
add={'own':0,'exam':0};short=[]
for f,tag in(('tools/mypath_questions_own.txt','own'),('tools/mypath_questions_more.txt','more'),('tools/mypath_questions_lessons.txt','les')):
    for k,L in read(f).items():
        c,i,j=k.split('-');Q=B[f'{c}-{i}'][int(j)];have={nm(q[2]) for q in Q}
        if tag=='own':assert not Q,k
        for m,p in enumerate(L):
            if nm(p[0]) in have and c not in '3':print('  repeated',k,p[0][:60]);continue
            o=p[1:5];random.Random(k+str(m)).shuffle(o);Q.append([f'{tag}-{k}-{m}',0 if m<len(L)*.4 else 2 if m==4 else 1,p[0],o,o.index(p[1]),p[5]]);add['own']+=1
# Classes 6 to 9: material from the site's own NCERT answer pages (tools/mypath_pages.py)
G=json.load(open('tools/mypath_pages.json',encoding='utf8'));add['pages']=0
for c in('6','7','8','9'):
    for i,s in enumerate(I[c]):
        f=f'{O}c{c}-{i}.n.json';N1=json.load(open(f,encoding='utf8'));hi=s['s']=='Hindi'
        for j,x in enumerate(s['c']):
            g=G.get(f"{c}|{s['s']}|{x[0]}")
            if not g:continue
            Q=B[f'{c}-{i}'][j];have={nm(q[2]) for q in Q}
            for n,q in enumerate(g['v'][:10]+g['q']):
                v=n<len(g['v'][:10])
                if nm(q[0]) in have:continue
                Q.append([f'pg-{c}-{i}-{j}-{n}',0 if v and n<5 else 1,q[0],q[1],q[2],q[3]]);add['pages']+=1
            if g['k'] and s['s'] in('English','Hindi'):
                K=[f'{a}: {b}' for a,b in g['k']];U=g['u'];T=[[('शब्द जानो' if hi else 'Words to know'),K[:5],[],'']]
                for n,h in enumerate((('पाठ को समझो','और गहराई से') if hi else ('Understand the lesson','Look a little deeper'))):
                    if len(U[n*5:n*5+5])>1:T.append([h,U[n*5:n*5+5],[],''])
                N1[j][0]=T
            elif len(g['k'])>3 and len(N1[j][0])<5:N1[j][0].insert(0,['Words to know',[f'{a}: {b}' for a,b in g['k'][:6]],[],''])
        json.dump(N1,open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
# Class 11 and 12 Science and Maths: the site's own original JEE Main and NEET questions (already in Practice), shortest and most direct first
EX={'11|Physics|Units':'Measurement, Units & Errors','11|Physics|Motion in a Straight':'Motion in a Straight Line','11|Physics|Motion in a Plane':'Vectors & Motion in a Plane','11|Physics|Laws of Motion':'Force & Laws of Motion','11|Physics|Work':'Work, Energy & Power','11|Physics|System':'Centre of Mass & Rotation','11|Physics|Gravitation':'Gravitation','11|Physics|Mechanical Properties of S':'Mechanical Properties of Solids','11|Physics|Mechanical Properties of F':'Pressure, Fluids & Buoyancy','11|Physics|Thermal':'Heat, Temperature & Heat Transfer','11|Physics|Thermodynamics':'Thermodynamics','11|Physics|Kinetic':'Kinetic Theory of Gases','11|Physics|Oscillations':'Oscillations (SHM)','11|Physics|Waves':'Sound & Waves',
'12|Physics|Electric Charges':'Electric Charges & Fields','12|Physics|Electrostatic':'Electric Potential & Capacitance','12|Physics|Current':'Electricity & Current','12|Physics|Moving':'Magnetism & Magnetic Effects of Current','12|Physics|Magnetism and':'Magnetism & Magnetic Effects of Current','12|Physics|Electromagnetic I':'Electromagnetic Induction','12|Physics|Alternating':'Alternating Current','12|Physics|Electromagnetic W':'Electromagnetic Waves','12|Physics|Ray':'Refraction, Lenses & Optical Instruments','12|Physics|Wave':'Wave Optics','12|Physics|Dual':'Dual Nature of Radiation & Matter','12|Physics|Atoms':'Atoms','12|Physics|Nuclei':'Nuclei & Radioactivity','12|Physics|Semi':'Semiconductor Electronics',
'12|Chemistry|Haloalkanes':'Haloalkanes, Haloarenes, Alcohols, Phenols and Ethers','12|Chemistry|Alcohols':'Haloalkanes, Haloarenes, Alcohols, Phenols and Ethers',
'11|Mathematics|Complex':'Complex Numbers and Quadratic Equations','11|Mathematics|Permutations':'Permutations and Combinations','11|Mathematics|Binomial':'Binomial Theorem and its Simple Applications','11|Mathematics|Sequences':'Sequence and Series','11|Mathematics|Trigonometric':'Trigonometry','12|Mathematics|Differential':'Differential Equations','12|Mathematics|Vector':'Vector Algebra','12|Mathematics|Three':'Three Dimensional Geometry','12|Mathematics|Integrals':'Integral Calculus'}
KEY={'12|Physics|Moving':(None,r'magnetis(ed|ation)|suscept|paramag|diamag|ferromag|dip|compass|earth'),'12|Physics|Magnetism and':(r'magnetis(ed|ation)|suscept|paramag|diamag|ferromag|dipole|\bdip\b|bar magnet|earth|Curie|permeab',None),
'12|Chemistry|Haloalkanes':(r'halo|chloro|bromo|iodo|S_?N|Wurtz|Lucas|alkyl hal|CHCl|DDT|Grignard',r'ether|phenol'),'12|Chemistry|Alcohols':(r'alcohol|phenol|ether|ethanol|methanol|Lucas|Williamson|Reimer|picric|glycerol',None)}
E=json.load(open(sys.argv[2],encoding='utf8'))
for c in('11','12'):
    for i,s in enumerate(I[c]):
        if s['s'] not in('Physics','Chemistry','Biology','Mathematics'):continue
        for j,x in enumerate(s['c']):
            key=next((k for k in EX if f"{c}|{s['s']}|{x[0]}".startswith(k)),'');ch=EX.get(key,x[0]);inc,exc=KEY.get(key,(None,None));Q=B[f'{c}-{i}'][j];have=[nm(q[2]) for q in Q];P=[]
            for q in E:
                if q['id'] in LOST or q['cls'] not in(('JEE Main',) if s['s']=='Mathematics' else ('NEET UG',)) or q['subj']!=s['s'] or q['chap']!=ch:continue
                T=re.sub(r'(<br>)?<small>.*?</small>','',q['q']).strip();al=T+' '.join(map(str,q['o']))
                if len(T)>190 or '<' in re.sub(r'</?(sub|sup|i|b)>','',T) or re.search(r'Statement|Assertion|Match|figure|graph shown|diagram|List',T) or not q['ex'] or len(set(map(str,q['o'])))<4 or not(isinstance(q['a'],int) and 0<=q['a']<4):continue
                if inc and not re.search(inc,al,re.I) or exc and re.search(exc,al,re.I):continue
                if any(difflib.SequenceMatcher(None,nm(T),h).ratio()>.86 for h in have):continue
                have.append(nm(T));P.append([q['id'],1,T,[str(o) for o in q['o']],q['a'],re.sub(r'^Answer: ?','',q['ex'])])
            P.sort(key=lambda q:len(q[2])+len(' '.join(q[3])));P=P[:15]
            for n,q in enumerate(P):q[1]=1 if n<9 else 2
            Q+=P;add['exam']+=len(P)
# the same chapter kept under two names becomes one: {class-subject:{from:to}}; TITLE renames a joined one
JOIN={'1-0':{8:0,9:11,10:1,12:6},'1-1':{9:5},'1-2':{10:0,12:8,13:8},'2-0':{9:16},'2-1':{9:4},'2-2':{11:14},'3-2':{12:1,15:11},'3-3':{20:8,22:7},'4-0':{14:2},'4-1':{10:2,11:7,12:7,14:6},'4-2':{18:11,12:10,13:9,16:2,17:2},'4-3':{7:1,8:0,9:6,10:2,11:3,15:4},
'5-0':{12:5,13:5},'5-1':{9:7,10:19,11:0,14:7,15:5,16:8},'5-2':{25:10,27:19,29:22,23:1,26:1,28:12,30:14},'5-3':{8:1,9:0,11:2,12:3,13:4,17:4,15:6,18:7},'6-0':{7:5,8:5},'6-1':{14:17,18:17,19:17,20:17,36:17,22:21,23:21,35:21,15:13,16:13,24:13,25:13,26:13,37:13,28:27,30:29,31:29,33:32,34:32},
'7-0':{5:10,8:10,9:10},'7-1':{12:10,13:11,14:10},'7-4':{21:9},'8-0':{8:5,9:5},'8-1':{12:10,13:10,14:10},'9-2':{16:0,17:12,20:4,21:5,22:13,23:9,14:2,15:1},'9-4':{5:15,29:4,21:2,22:10,24:6},'9-5':{1:0,2:0},'10-5':{22:0,23:1,24:2,25:4,26:5,27:8,28:7,29:9,30:11,31:12,32:13,33:17,34:18,35:19,36:20},'12-6':{11:1,12:6}}
TITLE={'6-1':{17:'व्याकरण: शब्द-भेद',21:'व्याकरण: काल, लिंग, वचन और कारक',27:'मुहावरे और लोकोक्तियाँ',29:'संधि, उपसर्ग और प्रत्यय',32:'वर्तनी, विराम चिह्न और वाक्य'}}
for c in I:
    for i,s in enumerate(I[c]):
        k=f'{c}-{i}';C=s['c'];Q=B[k];N1=json.load(open(f'{O}c{k}.n.json',encoding='utf8'));J=JOIN.get(k,{})
        for a,b in J.items():
            assert b not in J,(k,a,b)
            h={nm(q[2]) for q in Q[b]};Q[b]+=[q for q in Q[a] if nm(q[2]) not in h];C[b][2]+=[g for g in C[a][2] if g not in C[b][2]]
            C[b][3]=C[b][3] or C[a][3];t1={x[0] for x in N1[b][0]}
            if len(N1[b][0])<4 and k in TITLE:N1[b][0]+=[x for x in N1[a][0] if x[0] not in t1]
            for z in(1,2):N1[b][z]=N1[b][z] or N1[a][z]
        for a,n in TITLE.get(k,{}).items():C[a][0]=n
        for j,x in enumerate(C):x[1]=len(Q[j]);x[5]=len(N1[j][0]);x[6]=1 if N1[j][1] or N1[j][2] else 0
        keep=[j for j in range(len(C)) if j not in J];s['c']=[C[j] for j in keep]
        for D,f in((Q,f'{O}c{k}.json'),(N1,f'{O}c{k}.n.json')):json.dump([D[j] for j in keep],open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
        short+=[(k,x[0],x[1]) for x in s['c'] if x[1]<5]
json.dump(I,open(O+'index.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('added',add,'| chapters',sum(len(s['c']) for c in I for s in I[c]),'questions',sum(x[1] for c in I for s in I[c] for x in s['c']),'| under 5:',len(short));print(short)
# ---- last step, on the finished chapter list: real-life openings and Hindi lessons
def blocks(f):
    R={};k=None
    for l in open(f,encoding='utf8'):
        l=l.strip()
        if l and l[0]=='@':k=l[1:];R[k]=[]
        elif l and l[0]!='#':R[k].append(l)
    return R
op=blocks('tools/mypath_openers.txt');hi=blocks('tools/mypath_hindi_science.txt')
for c in I:
    for i,s in enumerate(I[c]):
        k=f'{c}-{i}';o=op.get(k);f=f'{O}c{k}.n.json';N1=json.load(open(f,encoding='utf8'))
        if o:assert len(o)==len(N1),k
        for j,n in enumerate(N1):
            h=[[a.strip(),b.strip().split('|'),[],''] for a,b in(l.split(':',1) for l in hi.get(f'{k}-{j}',[]))]
            n[3:]=[(o[j].split('|') if o else '')]+([h] if h else [])
        json.dump(N1,open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('openings',sum(map(len,op.values())),'Hindi lessons',len(hi))
exec(open('tools/mypath_simple.py',encoding='utf8').read())
exec(open('tools/mypath_chapter.py',encoding='utf8').read())
