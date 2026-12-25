"""Builds mypath/learn/data/ from the site's own question bank and games list (no separate question database).
Input: a JSON dump {q, ch, g} of db.qs(), chapFor() and EDU_GAMES for Classes 1-12. Usage: python3 tools/mypath_build.py bank.json"""
import json,re,sys,os,glob,collections,difflib
D=json.load(open(sys.argv[1],encoding='utf8'));O='mypath/learn/data/'
for f in glob.glob(O+'*.json'):os.remove(f)
n=lambda s:re.sub(r'[^a-z0-9\u0900-\u097f]+',' ',re.sub(r'\(.*?\)','',s.lower().replace('&','and'))).strip()
N=json.load(open('tools/mypath_ncert.json',encoding='utf8')) # chapter list and links of the site's NCERT section, Classes 6-9
LV={'easy':0,'std':1,'adv':2};idx={};skip=0
MATH={'times-mela','riyas-money-market','utsav-pattern-mela-3d','birbal-crow-count','golus-give-take-bazaar'}
for c,subs in D['ch'].items():
    k=int(c.split()[1]);idx[k]=[]
    for s,chs in subs.items():
        by=collections.OrderedDict((x,[]) for x in chs);seen=set()
        for q in D['q']:
            if q['cls']!=c or q['subj']!=s:continue
            key=(n(q['q']) or q['q'],tuple(map(str,q['o'])))
            if key in seen or not(isinstance(q['a'],int) and 0<=q['a']<len(q['o'])) or len(set(map(str,q['o'])))<len(q['o']) or not q['ex'] or not re.search('reviewed|Approved',q['status']):skip+=1;continue
            seen.add(key);by.setdefault(q['chap'],[]).append([q['id'],LV.get(q['diff'],1),q['q'],q['o'],q['a'],q['ex']])
        m=collections.OrderedDict() # join the same chapter written two ways; drop empty broad topics
        for x,v in by.items():
            e=m.setdefault(n(x),[x,[]]);e[1]+=v
            if '(topic)' in e[0] and '(topic)' not in x:e[0]=x
        by=collections.OrderedDict((x,v) for x,v in m.values() if v or '(topic)' not in x)
        chs=[x for x in chs if '(topic)' not in x]
        spine=N.get(str(k),{}).get(s.split(' (')[0]);url={}
        if spine: # textbook chapters first, in book order; everything else becomes extra practice
            w=collections.OrderedDict((t,[]) for t,_ in spine);url=dict(spine);rest=collections.OrderedDict();dg=lambda x:re.findall(r'\d+',x)
            for x,v in by.items():
                y=re.sub(r'^(Unit|Project) \d+: ','',x);b=max(w,key=lambda t:difflib.SequenceMatcher(None,n(t),n(y)).ratio());ok=difflib.SequenceMatcher(None,n(b),n(y)).ratio()>=.8 and dg(b)==dg(y)
                if ok:w[b]+=v
                elif v:rest[x]=v
                if n(b)!=n(y) and ok:print('  joined',k,s,'|',x,'->',b)
            by=w;by.update(rest);chs=[t for t,_ in spine]
        total=sum(map(len,by.values()))
        if not total:continue
        i=len(idx[k]);games={}
        for g in D['g']:
            if g['cls']!=k:continue
            slug=g['path'].split('/')[-1];t=n(g.get('topicText') or '')
            subj='Science' if k>=6 else 'Mathematics' if (k==2 and slug!='animal-kingdom-safari-3d') or slug in MATH else 'EVS'
            if 'quest' in slug and not g.get('ch') and 'quiz' in t or slug=='kaushal-bodh-world':subj='*'
            if k<9 and subj!='*' and not s.startswith(subj):continue
            L=list(by);hit=next((j for j,x in enumerate(L) if len(n(x))>5 and (n(x) in t or t and t in n(x))),None)
            if hit is None and k>8:continue
            if hit is None and g.get('ch') and (6<=k<9 or k==3 and subj=='EVS') and g['ch']<=len(chs):hit=g['ch']-1
            games.setdefault(-1 if hit is None else hit,[]).append([g['title'],g['path']])
        idx[k].append({'s':s.split(' (')[0],'c':[[x.replace(' (topic)',''),len(v),games.get(j,[]),url.get(x,''),0 if url and x not in url else 1] for j,(x,v) in enumerate(by.items())],'g':games.get(-1,[])})
        json.dump(list(by.values()),open(f'{O}c{k}-{i}.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
json.dump(idx,open(O+'index.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
tot=sum(x[1] for c in idx.values() for s in c for x in s['c']);C=[x for c in idx.values() for s in c for x in s['c']]
print('questions',tot,'left out',skip,'chapters',len(C),'ready(5+)',sum(x[1]>=5 for x in C),'some',sum(0<x[1]<5 for x in C),'none',sum(x[1]==0 for x in C),'with game',sum(bool(x[2]) for x in C))
