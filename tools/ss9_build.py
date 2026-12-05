# -*- coding: utf-8 -*-
import sys, os, re, json, random, importlib
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'ss9'))
CAP = 1000
def n(s): return re.sub(r'[\W_]+', '', re.sub(r'<[^>]+>', '', str(s)).lower())
existing = set(json.load(open('/tmp/c9_existing.json')))
chs = []
for i in range(1, 16):
    m = importlib.import_module('ch%02d' % i)
    chs.append((i, m.CH, m.P, m.D))
seen = set(); built = {}; dropped = []
for i, CH, P, D in chs:
    rng = random.Random(9000 + i)
    pos = []
    while len(pos) < len(D):
        p = [0, 1, 2, 3]; rng.shuffle(p); pos += p
    out = []
    for k, (q, c, w, ex, d) in enumerate(D):
        opts = [c] + list(w)
        if len(w) != 3 or len({n(o) for o in opts}) != 4:
            dropped.append((i, q, 'options')); continue
        key = n(q) + '|' + n(c)
        if key in existing or key in seen:
            dropped.append((i, q, 'dup')); continue
        seen.add(key)
        rng.shuffle(w); w = list(w); a = pos[k]
        arr = w[:a] + [c] + w[a:]
        out.append({"cls": "Class 9", "subj": "Social Science", "chap": CH, "diff": d, "lang": "en", "q": q, "o": arr, "a": a, "ex": ex})
    built[i] = (CH, P, out)
tot = sum(len(v[2]) for v in built.values())
print('valid', tot, 'dropped', len(dropped))
for x in dropped: print(' drop', x)
final = []; reserve = []
for i, (CH, P, out) in built.items():
    quota = len(out) if tot <= CAP else round(len(out) * CAP / tot)
    if quota >= len(out): keep = out
    else:
        idx = {round(j * (len(out) - 1) / (quota - 1)) for j in range(quota)} if quota > 1 else {0}
        while len(idx) < quota:
            for j in range(len(out)):
                if j not in idx: idx.add(j); break
        keep = [o for j, o in enumerate(out) if j in idx]; reserve += [dict(o, _ch=i) for j, o in enumerate(out) if j not in idx]
    for j, o in enumerate(keep, 1):
        o = dict(o); book = 'Part %d' % P
        o = {"id": 'ss9_c%02d_%03d' % (i, j), **o, "status": "Draft – needs teacher review",
             "src": "Original practice question (Saurabh Eduverse), based on NCERT Understanding Society: India and Beyond, Grade 9 (%s)" % book}
        final.append(o)
print('final', len(final), 'reserve', len(reserve))
from collections import Counter
print('pos', Counter(o['a'] for o in final)); print('diff', Counter(o['diff'] for o in final))
for i, (CH, P, out) in built.items(): print(i, CH, sum(1 for o in final if o['id'].startswith('ss9_c%02d_' % i)))
js = '/* Class 9 Social Science — NCERT Understanding Society: India and Beyond, Parts 1 & 2. %d original MCQs. DRAFT – needs teacher review by Saurabh Sir. */\nconst SEED_SS9=%s;\n' % (len(final), json.dumps(final, ensure_ascii=False, separators=(',', ':')))
open('data/class9-social-science.js', 'w', encoding='utf-8').write(js)
json.dump(reserve, open('tools/ss9/reserve.json', 'w'), ensure_ascii=False)
