"""Helpers to build NEET model full papers in the current NTA pattern.
Formats: direct MCQ, Assertion-Reason, Statement I/II, Match the List, choose-correct-statements."""
import json, random, itertools

AR_OPTS = [
    "Both A and R are true and R is the correct explanation of A",
    "Both A and R are true but R is NOT the correct explanation of A",
    "A is true but R is false",
    "A is false but R is true",
]
ST_OPTS = [
    "Both Statement I and Statement II are true",
    "Both Statement I and Statement II are false",
    "Statement I is true but Statement II is false",
    "Statement I is false but Statement II is true",
]
ROMAN = ["I", "II", "III", "IV"]


def mcq(ch, q, o, a, ex):
    assert len(o) == 4 and len(set(o)) == 4 and 0 <= a < 4, q
    return {"chapter": ch, "format": "MCQ", "q": q, "o": list(o), "a": a, "ex": ex}


def ar(ch, A, R, a, ex):
    q = f"Given below are two statements: one is labelled Assertion (A) and the other Reason (R).\nAssertion (A): {A}\nReason (R): {R}\nChoose the correct answer."
    d = mcq(ch, q, AR_OPTS, a, ex); d["format"] = "Assertion-Reason"; return d


def st(ch, s1, s2, t1, t2, ex):
    a = {(True, True): 0, (False, False): 1, (True, False): 2, (False, True): 3}[(t1, t2)]
    q = f"Given below are two statements.\nStatement I: {s1}\nStatement II: {s2}\nChoose the most appropriate answer."
    d = mcq(ch, q, ST_OPTS, a, ex); d["format"] = "Statement I/II"; return d


def match(ch, stem, pairs, ex, seed):
    """pairs: list of 4 (left, right) correct pairs. List-II is shuffled."""
    r = random.Random(seed)
    rights = [p[1] for p in pairs]
    order = rights[:]; r.shuffle(order)
    while order == rights:
        r.shuffle(order)
    correct = tuple(order.index(p[1]) for p in pairs)
    perms = [p for p in itertools.permutations(range(4)) if p != correct]
    r.shuffle(perms)
    opts = [correct] + perms[:3]
    fmt = lambda p: ", ".join(f"{L}-{ROMAN[i]}" for L, i in zip("ABCD", p))
    l1 = "\n".join(f"{L}. {p[0]}" for L, p in zip("ABCD", pairs))
    l2 = "\n".join(f"{ROMAN[i]}. {v}" for i, v in enumerate(order))
    q = f"{stem}\nList-I:\n{l1}\nList-II:\n{l2}\nChoose the correct answer from the options given below."
    d = mcq(ch, q, [fmt(p) for p in opts], 0, ex); d["format"] = "Match the List"; return d


def multi(ch, stem, statements, correct, distractors, ex):
    """statements: list of 4-5 statement strings labelled A, B, C...; correct: e.g. 'A, C and D only'."""
    labels = "ABCDE"
    body = "\n".join(f"{labels[i]}. {s}" for i, s in enumerate(statements))
    q = f"{stem}\n{body}\nChoose the correct answer from the options given below."
    d = mcq(ch, q, [correct] + distractors, 0, ex); d["format"] = "Multiple Statements"; return d


def build(n, sections, seed):
    r = random.Random(seed)
    qs = []
    counter = 0
    for sec, items in sections:
        assert len(items) == 45, (sec, len(items))
        mc = [x for x in items]
        # balance answer positions within the section
        targets = [i % 4 for i in range(len(mc))]; r.shuffle(targets)
        for it, t in zip(mc, targets):
            counter += 1
            correct = it["o"][it["a"]]
            others = [o for k, o in enumerate(it["o"]) if k != it["a"]]
            # keep the fixed A-R / Statement option order as NTA prints it
            if it["format"] in ("Assertion-Reason", "Statement I/II"):
                pass
            else:
                r.shuffle(others)
                others.insert(t, correct)
                it["o"] = others; it["a"] = t
            assert it["o"][it["a"]] == correct
            it.update({"id": f"nmp{n}_{counter:03d}", "section": sec, "type": "MCQ", "marks": "+4/-1"})
            qs.append(it)
    assert len(qs) == 180
    obj = {
        "id": f"neet-model-paper-{n}",
        "title": f"NEET UG Model Paper {n} (Full Test)",
        "exam": "NEET UG",
        "structure": "180 MCQs: Physics 45, Chemistry 45, Botany 45, Zoology 45. +4 / -1. 720 marks. 3 h 20 min.",
        "note": "Original model paper in the current NEET pattern, written by Saurabh Eduverse. Not an official NTA paper or real PYQ.",
        "durationMin": 200,
        "questions": qs,
    }
    path = f"/home/claude/saurabh-eduverse/data/neet-model-paper{n}.js"
    open(path, "w").write(f"/* NEET UG Model Paper {n} – original full test in NEET pattern (Saurabh Eduverse) */\nconst NEET_MODEL_PAPER_{n} = " + json.dumps(obj, ensure_ascii=False, indent=1) + ";\n")
    return path
