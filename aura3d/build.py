"""Trains the matcher on the lessons in topics/ and writes web/brain.json, the one file AURA needs.

    pip install numpy
    python build.py
"""
from __future__ import annotations

import json
import random
import re
from pathlib import Path

from brain import NONE, Brain, train
from topics import TOPICS
from topics.labels import LABELS

HERE = Path(__file__).parent
OUT = HERE / "web" / "brain.json"

# How students put a question around a subject. {} is the subject.
EN = ["{}", "what is {}", "what is the {}", "what are {}", "explain {}", "explain the {}", "can you explain me {}", "explain {} with diagram", "show me {}", "show {} in 3d", "tell me about {}", "how does {} work",
      "how do {} work", "functioning of {}", "function of {}", "structure of {}", "define {}", "teach me {}", "diagram of {}", "i want to learn about {}", "why is {} important", "what do you mean by {}", "{} kya hai", "{} kya hota hai", "{} samjhao",
      "{} ke baare mein batao", "{} ka diagram dikhao", "{} kaise kaam karta hai", "mujhe {} samjhao", "{} ka kaam kya hai"]
HI = ["{}", "{} क्या है", "{} क्या होता है", "{} समझाइए", "{} समझाओ", "{} के बारे में बताओ", "{} का चित्र दिखाओ", "{} कैसे काम करता है", "{} का कार्य क्या है", "मुझे {} समझाओ", "{} किसे कहते हैं", "{} का वर्णन कीजिए", "{} के प्रकार"]


def lessons() -> dict:
    """The lessons as plain data, the way brain.json keeps them. parts.json says which labels each step of a scene shows."""
    parts = json.loads((HERE / "topics" / "parts.json").read_text(encoding="utf-8"))
    out = {}
    for t in TOPICS.values():
        out[t.id] = {"title": list(t.title), "level": t.level, "names": list(t.names), "also": list(t.also), "ask": list(t.ask),
                     "steps": [{"name": list(s.name), "say": list(s.say), **({"more": list(s.more)} if s.more else {}), **({"names": list(s.names)} if s.names else {}), "parts": [x for p in ids for x in {**LABELS, **t.labels}[p]]}
                               for s, ids in zip(t.steps, parts[t.id], strict=True)],
                     "answers": [{"ask": list(a.ask), "step": a.step, "say": list(a.say)} for a in t.answers],
                     "labels": {k: list(v) for k, v in t.labels.items()}}
    return out


def others() -> tuple[list[str], list[str]]:
    subjects, whole, here = [], [], None
    for line in (HERE / "topics" / "other.txt").read_text(encoding="utf-8").splitlines():
        if line.startswith("# Subjects"):
            here = subjects
        elif line.startswith("# Whole"):
            here = whole
        elif line and not line.startswith("#"):
            here.extend(x.strip() for x in line.split("|") if x.strip())
    return subjects, whole


def patterns(subject: str) -> list[str]:
    return HI if any("\u0900" <= ch <= "\u097f" for ch in subject) else EN


def typo(text: str, rng: random.Random) -> str:
    """One slip of the finger: a letter left out, doubled or swapped."""
    spots = [i for i in range(1, len(text) - 2) if text[i - 1:i + 3].isalpha()]
    if not spots:
        return text
    i, how = rng.choice(spots), rng.randrange(3)
    return text[:i] + (text[i + 1:] if how == 0 else text[i] + text[i:] if how == 1 else text[i + 1] + text[i] + text[i + 2:])


def rows(rng: random.Random) -> list[tuple[str, str]]:
    out: list[tuple[str, str]] = []
    def put(subjects, label, take):
        for s in subjects:
            ps = patterns(s)
            out.extend((p.format(s), label) for p in [ps[0], *rng.sample(ps[1:], min(take, len(ps) - 1))])
    for t in TOPICS.values():
        put(t.names, t.id, 12)
        put(t.also, t.id, 7)
        out += [(rng.choice(patterns(s)).format(typo(s, rng)), t.id) for s in (*t.names, *t.also) if len(s) > 4 for _ in range(3)]
        for q in [*t.ask, *(q for s in t.steps for q in s.more), *(q for a in t.answers for q in a.ask)]:
            out += [(q, t.id)] * 4 + [(f"please {q}", t.id), (f"aura {q}", t.id)]
        out += [(x.strip(), t.id) for s in [*t.steps, *t.answers] for say in s.say for x in re.split(r"[.।?!:]", say) if len(x.split()) > 2]
    subjects, whole = others()
    put(subjects, NONE, 6)
    out += [(q, NONE) for q in whole for _ in range(4)]
    out += [(typo(q, rng), c) for q, c in rng.sample(out, len(out) // 5)]
    rng.shuffle(out)
    return out


def build(seed: int = 7) -> tuple[Brain, dict]:
    data = lessons()
    brain = train(rows(random.Random(seed)), [*data, NONE], data)
    file = {"note": "Made by build.py from topics/. Do not edit by hand.", "facts": (HERE / "prompts" / "facts.md").read_text(encoding="utf-8").strip(), "model": brain.save(), "lessons": data, "labels": {k: list(v) for k, v in LABELS.items()}}
    return Brain.load(file), file


if __name__ == "__main__":
    brain, file = build()
    OUT.write_text(json.dumps(file, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{len(file['lessons'])} lessons, {OUT.stat().st_size // 1024} KB in {OUT.relative_to(HERE)}")
