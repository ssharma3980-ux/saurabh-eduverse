"""Build ~100 MCQs per chapter for Class 9 Ganita Manjari (14 chapters)."""
import json, random, collections, os, sys, re
sys.path.insert(0, os.path.dirname(__file__))
from ca_qa_gen import pick
from gm9_a import CHAPTERS_A, Q
from gm9_b import CHAPTERS_B
from gm9_c import CHAPTERS_C

TARGET = 100
STATUS = "Draft – needs teacher review"
SRC = "Saurabh Eduverse original MCQ based on NCERT Ganita Manjari (Grade 9) exercises and concepts"
norm = lambda t: re.sub(r"[\W_]+", "", re.sub(r"<[^>]+>", "", str(t)).lower())

def build():
    out = []; seen = set(json.load(open("/tmp/c9_existing.json")))
    for ci, (ch, D, G) in enumerate(CHAPTERS_A + CHAPTERS_B + CHAPTERS_C, 1):
        r = random.Random(900 + ci); items = []
        for q, a, w, ex, diff in D:
            k = norm(q) + "|" + norm(a)
            if k in seen: continue
            seen.add(k); items.append(Q(ch, q, a, w, ex, diff))
        tries = 0; gi = 0
        while len(items) < TARGET:
            tries += 1
            if tries > 30000: raise RuntimeError(f"{ch}: only {len(items)}")
            g = G[gi % len(G)] if r.random() < 0.7 else r.choice(G); gi += 1
            it = g(r)
            k = norm(it["q"]) + "|" + norm(it["a_text"])
            if k in seen: continue
            seen.add(k); items.append(it)
        # options + balance
        want = [i % 4 for i in range(len(items))]; r.shuffle(want)
        for n, (it, pos) in enumerate(zip(items, want), 1):
            o = pick(r, it["a_text"], it["wrong"])  # [correct, w1, w2, w3]
            corr = o[0]; rest = o[1:]; r.shuffle(rest); rest.insert(pos, corr)
            assert len(set(rest)) == 4, (ch, it["q"], rest)
            out.append({"id": f"gm9_c{ci:02d}_{n:03d}", "cls": "Class 9", "subj": "Mathematics", "chap": ch, "diff": it["diff"], "lang": "en",
                        "q": it["q"], "o": rest, "a": pos, "ex": it["ex"], "status": STATUS, "src": SRC})
    return out

if __name__ == "__main__":
    bank = build()
    c = collections.Counter(q["chap"] for q in bank)
    for k, v in c.items(): print(v, k)
    print("total", len(bank), collections.Counter(q["a"] for q in bank), collections.Counter(q["diff"] for q in bank))
    bad = [q for q in bank if any(x in " ".join(q["o"]) for x in ["None of these", "Cannot be determined"]) or any(o.endswith(" only") and not q["o"][q["a"]].endswith(" only") for o in q["o"])]
    print("fallback-distractor items", len(bad))
    for q in bad[:15]: print("  ", q["id"], q["q"][:80], q["o"])
    json.dump(bank, open("/tmp/gm9.json", "w"), ensure_ascii=False)
