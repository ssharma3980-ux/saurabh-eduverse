"""Builds CA Foundation data: 1,000-question practice bank and 10 model papers each for Paper 3 and Paper 4."""
import json, re, random, collections, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import ca_qa_gen as qa, ca_eco_gen as eco, ca_acc_gen as acc, ca_law_gen as law

OUT = os.path.join(os.path.dirname(__file__), "..", "data")
STATUS = "Draft – needs teacher review"
SRC = "Saurabh Eduverse original CA Foundation questions (ICAI new-scheme syllabus and pattern). Not ICAI papers."

def indian(numstr):
    neg = numstr.startswith("-"); s = numstr.lstrip("-").replace(",", "")
    ip, _, dp = s.partition(".")
    if len(ip) > 3:
        head, tail = ip[:-3], ip[-3:]
        parts = []
        while len(head) > 2: parts.insert(0, head[-2:]); head = head[:-2]
        if head: parts.insert(0, head)
        ip = ",".join(parts + [tail])
    return ("-" if neg else "") + ip + ("." + dp if dp else "")

NUM = re.compile(r"(₹\s?-?\d+(?:,\d+)*(?:\.\d+)?|(?<![\d.])\d{1,3}(?:,\d{3})+(?:\.\d+)?)")
def norm(t):
    def f(m):
        x = m.group(0)
        if x.startswith("₹"): return "₹" + indian(x[1:].strip())
        return indian(x)
    return NUM.sub(f, t)

def clean(q):
    q = dict(q); q["q"] = norm(q["q"]); q["o"] = [norm(o) for o in q["o"]]; q["ex"] = norm(q["ex"])
    assert len(set(q["o"])) == 4, q
    return q

def balance(items, seed):
    """Re-shuffle options so correct answers spread evenly over A–D (multi-statement items keep their option order)."""
    r = random.Random(seed); want = [i % 4 for i in range(len(items))]; r.shuffle(want)
    for q, pos in zip(items, want):
        c = q["o"][q["a"]]; o = [x for x in q["o"] if x != c]; r.shuffle(o); o.insert(pos, c); q["o"] = o; q["a"] = pos
    return items

def main():
    seen = set()
    # ---- Paper 3: practice 250 (A 100, B 50, C 100) + 10 papers (A40/B20/C40)
    qa_prac = qa.generate(qa.PA, 100, 101, seen) + qa.generate(qa.PB, 50, 102, seen) + qa.generate(qa.PC, 100, 103, seen)
    p3 = []
    for n in range(1, 11):
        p3.append(qa.generate(qa.PA, 40, 200 + n, seen) + qa.generate(qa.PB, 20, 300 + n, seen) + qa.generate(qa.PC, 40, 400 + n, seen))
    # ---- Paper 4
    eco_prac, p4 = eco.build_all(250, 10, seed=40)
    # ---- Papers 1 and 2
    acc_prac = acc.build(250); law_prac = law.build(250)

    bank = []
    for tag, subj, lst in [("p1", "Paper 1: Accounting", acc_prac), ("p2", "Paper 2: Business Laws", law_prac), ("p3", "Paper 3: Quantitative Aptitude", qa_prac), ("p4", "Paper 4: Business Economics", eco_prac)]:
        lst = balance([clean(q) for q in lst], int(tag[1]))
        for i, q in enumerate(lst, 1):
            chap = q["chap"] if tag != "p3" else q["chap"]
            bank.append({"id": f"caf_{tag}_{i:03d}", "cls": "CA Foundation", "subj": subj, "chap": chap, "diff": q["diff"], "type": "Exam-pattern", "lang": "en",
                         "q": q["q"], "o": q["o"], "a": q["a"], "ex": q["ex"], "status": STATUS, "src": SRC, **({"sec": q["part"]} if tag == "p3" else {})})
    assert len(bank) == 1000
    # global duplicate check on question+options
    keys = collections.Counter(b["q"] + "|" + b["o"][b["a"]] for b in bank)
    assert max(keys.values()) == 1
    with open(os.path.join(OUT, "ca-foundation-bank.js"), "w", encoding="utf-8") as f:
        f.write("/* CA Foundation practice bank: 1,000 original MCQs (250 per paper). Saurabh Eduverse. */\nconst SEED_CAF=" + json.dumps(bank, ensure_ascii=False) + ";\n")

    def write_paper(kind, n, items):
        items = balance([clean(q) for q in items], 1000 * (kind == "P4") + n)
        if kind == "P3":
            title = f"CA Foundation Paper 3 – Quantitative Aptitude · Model Paper {n}"
            structure = "100 MCQs · 100 marks · 2 hours. Part A Business Mathematics (Q1–40, 40 marks), Part B Logical Reasoning (Q41–60, 20 marks), Part C Statistics (Q61–100, 40 marks). +1 for a correct answer, −0.25 for a wrong answer."
            secf = lambda q: q["part"]
        else:
            title = f"CA Foundation Paper 4 – Business Economics · Model Paper {n}"
            structure = "100 MCQs · 100 marks · 2 hours. +1 for a correct answer, −0.25 for a wrong answer."
            secf = lambda q: "Business Economics"
        obj = {"title": title, "structure": structure, "durationMin": 120, "status": STATUS,
               "note": "Original model paper in the ICAI new-scheme pattern by Saurabh Eduverse – not an ICAI question paper. Official past papers: ICAI BoS Knowledge Portal (boslive.icai.org).",
               "questions": [{"id": f"q{i:03d}", "section": secf(q), "chapter": q["chap"], "q": q["q"], "o": q["o"], "a": q["a"], "ex": q["ex"]} for i, q in enumerate(items, 1)]}
        assert len(obj["questions"]) == 100
        v = f"CAF_{kind}_MODEL_{n}"
        with open(os.path.join(OUT, f"ca-foundation-{kind.lower()}-model{n}.js"), "w", encoding="utf-8") as f:
            f.write(f"/* {title} – Saurabh Eduverse original */\nconst {v}=" + json.dumps(obj, ensure_ascii=False) + ";\n")
        return obj
    allp = []
    for n in range(1, 11):
        allp.append(write_paper("P3", n, p3[n - 1])); allp.append(write_paper("P4", n, p4[n - 1]))
    # no paper question repeats the practice bank or another paper
    pk = collections.Counter(q["q"] + "|" + q["o"][q["a"]] for p in allp for q in p["questions"])
    pk.update(keys)
    dup = [k for k, v in pk.items() if v > 1]
    print("bank", len(bank), "papers", len(allp), "dups across all", len(dup))
    print(collections.Counter(b["a"] for b in bank), collections.Counter(q["a"] for p in allp for q in p["questions"]))

if __name__ == "__main__":
    main()
