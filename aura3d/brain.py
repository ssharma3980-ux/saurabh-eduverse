"""The question matcher: reads a question and says which 3D lesson answers it, or that none does.

It is a small text classifier made for spoken and typed school questions in English, Hindi and Hinglish:

1. the question becomes a sparse vector of hashed words, word pairs and three letter pieces (the pieces forgive spelling);
2. a linear softmax model, trained here with numpy, gives a probability to each lesson and to "none of them";
3. a word check stops the model from guessing: the question must hold a term of the lesson, or most of its words must be
   words the lesson uses;
4. inside the lesson, the closest stored question decides between a stored answer, one step, and the whole lesson.

``web/brain.js`` does steps 1 to 4 with the same arithmetic in the browser, so AURA answers at once without a server.
``tests/test_brain.py`` checks that the two give the same result.
"""
from __future__ import annotations

import base64
import json
import math
import unicodedata
from collections import Counter
from dataclasses import dataclass
from functools import lru_cache

import numpy as np

BUCKETS = 4096
NONE = "none"
WEIGHT = {"w": 1.0, "b": 0.7, "c": 0.45}
SURE, SURE_BLIND = 0.12, 0.45        # least probability for a lesson, with and without one of its own terms in the question
ASKING = frozenset("state difference different antar fark law laws niyam अंतर फ़र्क नियम लिखिए".split())      # words a stored question may have more than the student's
CLOSE = 0.60                 # least likeness to a stored question to give its stored answer

ENDINGS = ("ियों", "ियाँ", "ाओं", "ों", "ें", "े", "ा", "ी", "s")
WIDE = frozenset(("body", "sharir", "शरीर", "organs", "organ", "human"))      # said about nearly every lesson, so a weak sign of one

# Words that carry the question, not the subject.
STOP = frozenset("""
a an the is are was were be been do does did can could will would shall should may might must have has had i me my we us our you your he she it its they them their
this that these those there here what which who whom whose when where why how of in on at to for from by with about into and or if so as than then too very just also
please pls tell show explain describe define draw give make see watch know want need understand teach learn meaning definition note notes short long simple simply easy detail
details brief diagram diagrams picture image figure model animation animated video 3d three dimensional labelled labeled example examples function functions functioning working work works
structure parts part role job use uses process concept topic chapter lesson class cbse ncert science biology physics thing things something everything anything type types kind kinds name names
aura mam sir teacher hello hi hey ok okay let lets happens happen called human humans inside
kya hai hain hota hoti hote ho kaise kaisa kaisi kyon kyun kyo kab kahan kaun kaunsa kaunsi kitna kitne kitni ka ke ki ko se mein me main mai par pe aur ya to tak bhi hi ye yeh yah wo woh voh is us iska iske
iski uska uske uski ek mujhe hume hamen hum hamara hamare hamari ap aap tum batao bataiye bata btao samjhao samjhaiye samjha samjhana dikhao dikhaiye dikha do dijiye karo kare karen karta karti karte kar kaam
saath sath kise kehte kahte bolte beings being vs stages stage steps matlab chitra bare baare chahiye sakte sakta sakti raha rahi rahe wala wali wale naam prakar bhag bhaag insaan insan manav manushya
क्या है हैं होता होती होते हो कैसे कैसा कैसी क्यों कब कहाँ कहां कौन सा सी से कितना कितने कितनी का के की को में मे पर और या तो तक भी ही यह ये वह वो इस उस इसका इसके इसकी एक मुझे हमें हम हमारा हमारे हमारी आप तुम
बताओ बताइए बताएं समझाओ समझाइए समझाएं दिखाओ दिखाइए दो दीजिए करो करें करता करती करते कर कार्य काम मतलब चित्र बारे चाहिए परिभाषा उदाहरण प्रकार भाग नाम संरचना सहित मानव मनुष्य साथ किसे कहते अवस्थाएँ वर्णन कीजिए लिखिए
""".split())


def words(text: str) -> list[str]:
    """Lower case words, with everything that is not a letter, a vowel sign or a digit taken as a space."""
    text = unicodedata.normalize("NFC", text.lower()).replace("'s", " ").replace("’s", " ").replace("\u200d", "").replace("\u200c", "")
    return "".join(ch if unicodedata.category(ch)[0] in "LMN" else " " for ch in text).split()


def bucket(key: str) -> int:
    """FNV-1a over UTF-8, folded to a bucket."""
    h = 0x811C9DC5
    for byte in key.encode("utf-8"):
        h = ((h ^ byte) * 0x01000193) & 0xFFFFFFFF
    return (h ^ (h >> 16)) % BUCKETS


@lru_cache(maxsize=None)
def _word_features(word: str) -> tuple[tuple[int, float], ...]:
    padded = f"_{word}_"
    pieces = {padded[i:i + 3] for i in range(len(padded) - 2)}
    return ((bucket("w:" + word), WEIGHT["w"]), *((bucket("c:" + p), WEIGHT["c"]) for p in sorted(pieces)))


def features(text: str) -> dict[int, float]:
    """Bucket to weight. A bucket that is hit twice keeps its larger weight."""
    out: dict[int, float] = {}
    ws = words(text)
    pairs = ((bucket(f"b:{a} {b}"), WEIGHT["b"]) for a, b in zip(ws, ws[1:]))
    for i, v in [f for w in ws for f in _word_features(w)] + list(pairs):
        out[i] = max(out.get(i, 0.0), v)
    return out


def stem(word: str) -> str:
    """Drops a common ending, so that फेफड़ों meets फेफड़े and hearts meets heart."""
    for end in ENDINGS:
        if word.endswith(end) and len(word) - len(end) >= 3:
            return word[:-len(end)]
    return word


@lru_cache(maxsize=None)
def near(a: str, b: str) -> bool:
    """True for the same word with another ending, or one slip in a word of five letters or more."""
    if a == b:
        return True
    a, b = stem(a), stem(b)
    if a == b:
        return True
    if min(len(a), len(b)) < 5 or abs(len(a) - len(b)) > 1:
        return False
    if len(a) > len(b):
        a, b = b, a
    i = 0
    while i < len(a) and a[i] == b[i]:
        i += 1
    if len(a) < len(b):
        return a[i:] == b[i + 1:]
    return a[i + 1:] == b[i + 1:] or (a[i:i + 2] == b[i:i + 2][::-1] and a[i + 2:] == b[i + 2:])


@dataclass(frozen=True)
class Match:
    topic: str | None
    p: float = 0.0
    kind: str = NONE         # lesson: play it all; step: play from one step; answer: a stored answer; ask: show the step, let the AI answer
    step: int = 0
    answer: int = -1


class Brain:
    """The trained model with the lessons it can open."""

    def __init__(self, classes: list[str], idf: np.ndarray, weights: np.ndarray, bias: np.ndarray, lessons: dict):
        self.classes, self.idf, self.weights, self.bias, self.lessons = classes, idf, weights, bias, lessons
        self._names = {k: [words(n) for n in v["names"]] for k, v in lessons.items()}
        self._terms = {k: [words(n) for n in v["names"] + v["also"]] for k, v in lessons.items()}
        self._stored = {k: [(self.vector(q), j, [w for w in words(q) if w not in STOP and w not in ASKING]) for j, a in enumerate(v["answers"]) for q in a["ask"]] + [(self.vector(q), -1, []) for q in v["ask"]] for k, v in lessons.items()}
        self._exact = self._exactly()          # a question that is written in a lesson word for word always opens that lesson
        self._heads = {k: [[[w for w in words(n) if w not in STOP] for n in [*s["name"], *s.get("names", [])]] for s in v["steps"]] for k, v in lessons.items()}
        self._steps = {k: [Counter(words(" ".join(s["name"] * 2 + s["say"] + s["parts"] + s.get("more", [])))) for s in v["steps"]] for k, v in lessons.items()}

    def _exactly(self) -> dict[str, str]:
        out: dict[str, str] = {}
        for k, v in self.lessons.items():
            for q in [*v["names"], *v["ask"], *(q for a in v["answers"] for q in a["ask"]), *(q for s in v["steps"] for q in s.get("more", []))]:
                out.setdefault(" ".join(words(q)), k)
        return out

    def vector(self, text: str) -> dict[int, float]:
        v = {i: x * float(self.idf[i]) for i, x in features(text).items()}
        size = math.sqrt(sum(x * x for x in v.values())) or 1.0
        return {i: x / size for i, x in v.items()}

    def scores(self, text: str) -> np.ndarray:
        z = self.bias.astype(float).copy()
        for i, x in self.vector(text).items():
            z += x * self.weights[i]
        z -= z.max()
        e = np.exp(z)
        return e / e.sum()

    def ask(self, text: str) -> Match:
        ws = [w for w in words(text) if w not in STOP] or words(text)            # "how do we see" is all small words
        if not ws or len(ws) > 24:
            return Match(None)
        p, every, idf = self.scores(text), words(text), [float(self.idf[bucket("w:" + w)]) for w in ws]
        none = float(p[self.classes.index(NONE)])
        if (known := self._exact.get(" ".join(every))):
            return self._inside(known, float(p[self.classes.index(known)]), text, ws)
        found = Match(None, none)
        best = 0.0
        for i, topic in enumerate(self.classes):
            if topic == NONE or p[i] < SURE:
                continue
            sure, term = float(p[i]), max((0.5 if set(t) <= WIDE else len(t) for t in self._terms[topic] if all(any(near(w, x) for w in every) for x in t)), default=0)
            known = sum(x for w, x in zip(ws, idf) if any(near(w, s) for step in self._steps[topic] for s in step)) / sum(idf)
            if sure * (1.5 if term >= 1 else 1) <= none or not (term or sure >= 0.8 or (sure >= SURE_BLIND and known >= 0.6)):
                continue
            score = sure * (1 + 0.5 * min(term, 3))
            if score > best:
                best, found = score, self._inside(topic, sure, text, ws)
        return found

    def _inside(self, topic: str, p: float, text: str, ws: list[str]) -> Match:
        lesson, all_words = self.lessons[topic], words(text)
        named = {w for name in self._names[topic] for w in name}
        whole = any(name == [w for w in all_words if w in name] for name in self._names[topic])
        only_name = all(any(near(w, n) for n in named) for w in ws)
        v = self.vector(text)
        like, answer, about = max(((sum(x * q.get(i, 0.0) for i, x in v.items()), j, h) for q, j, h in self._stored[topic]), default=(0.0, -1, []), key=lambda t: t[0])
        # "what is force" only names the lesson, so it must not get the answer to "what is the unit of force"
        narrower = only_name and not all(any(near(w, h) for w in all_words) for h in about)
        if like >= CLOSE and answer >= 0 and not narrower:
            return Match(topic, p, "answer", lesson["answers"][answer]["step"], answer)
        for i, heads in enumerate(self._heads[topic]):                # the question is the name of one step, like "fertilisation"
            if i and any(len(h) == len(ws) and all(near(a, b) for a, b in zip(h, ws)) for h in heads):
                return Match(topic, p, "step", i)
        if like >= 0.8 or (only_name and whole):
            return Match(topic, p, "lesson")
        score = [sum(min(4, sum(n for s, n in step.items() if near(w, s))) * float(self.idf[bucket("w:" + w)]) for w in ws if w not in named or len(ws) == 1) for step in self._steps[topic]]
        step = int(np.argmax(score)) if max(score) > 0 else 0
        parts = {w for n in lesson["also"] for w in words(n)} | named
        if all(any(near(w, k) for k in parts) for w in ws):
            return Match(topic, p, "step" if step else "lesson", step)
        return Match(topic, p, "ask", step)

    # ---- saving ----
    def save(self) -> dict:
        def pack(a: np.ndarray, kind: str) -> dict:
            top = float(np.abs(a).max()) or 1.0
            return {"scale": top / 127, "data": base64.b64encode(np.round(a / top * 127).astype(kind).tobytes()).decode()}
        return {"buckets": BUCKETS, "classes": self.classes, "bias": [round(float(b), 5) for b in self.bias],
                "endings": list(ENDINGS), "stop": sorted(STOP), "wide": sorted(WIDE), "idf": pack(self.idf, "<i1"), "weights": pack(self.weights, "<i1")}

    @classmethod
    def load(cls, data: dict) -> "Brain":
        m = data["model"]
        def unpack(d: dict) -> np.ndarray:
            return np.frombuffer(base64.b64decode(d["data"]), "<i1").astype(float) * d["scale"]
        return cls(m["classes"], unpack(m["idf"]), unpack(m["weights"]).reshape(BUCKETS, -1), np.array(m["bias"]), data["lessons"])

    @classmethod
    def open(cls, path) -> "Brain":
        with open(path, encoding="utf-8") as f:
            return cls.load(json.load(f))


def train(rows: list[tuple[str, str]], classes: list[str], lessons: dict, *, rounds: int = 260, rate: float = 0.12, decay: float = 2e-6) -> Brain:
    """Softmax regression with Adam on the whole set at once. rows are (question, class)."""
    seen = Counter(i for q, _ in rows for i in features(q))
    n = len(rows)
    idf = np.array([math.log((1 + n) / (1 + seen.get(i, 0))) + 1 for i in range(BUCKETS)])
    idf /= idf.max()
    idf = np.maximum(np.round(idf * 127), 1) / 127                 # the same rounding the saved file has
    brain = Brain(classes, idf, np.zeros((BUCKETS, len(classes))), np.zeros(len(classes)), lessons)
    x = np.zeros((n, BUCKETS), np.float32)
    for r, (q, _) in enumerate(rows):
        for i, v in brain.vector(q).items():
            x[r, i] = v
    y = np.array([classes.index(c) for _, c in rows])
    share = np.bincount(y, minlength=len(classes)).astype(float)
    each = (1 / np.sqrt(share))[y].astype(np.float32)              # small lessons count more, but not fully
    each /= each.sum()
    target = np.full((n, len(classes)), 0.02 / len(classes), np.float32)
    target[np.arange(n), y] += 0.98
    w, b = np.zeros((BUCKETS, len(classes)), np.float32), np.zeros(len(classes), np.float32)
    state = [[np.zeros_like(w), np.zeros_like(w)], [np.zeros_like(b), np.zeros_like(b)]]
    for t in range(1, rounds + 1):
        z = x @ w + b
        z -= z.max(1, keepdims=True)
        p = np.exp(z)
        p /= p.sum(1, keepdims=True)
        miss = (p - target) * each[:, None]
        step = rate * min(1.0, 2 * (1 - t / (rounds + 1)))
        for value, grad, (m, v) in ((w, x.T @ miss + decay * w, state[0]), (b, miss.sum(0), state[1])):
            m += 0.1 * (grad - m)
            v += 0.001 * (grad * grad - v)
            value -= step * (m / (1 - 0.9 ** t)) / (np.sqrt(v / (1 - 0.999 ** t)) + 1e-8)
    brain.weights, brain.bias = w.astype(float), b.astype(float)
    return brain
