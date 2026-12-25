"""pip install pytest numpy; then: python -m pytest tests   (the comparison with the browser code also needs Node.js)"""
import json
import re
import shutil
import subprocess
import sys
import threading
import urllib.request
from functools import cache
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

import build  # noqa: E402
import install  # noqa: E402
import server  # noqa: E402
from brain import NONE  # noqa: E402
from topics import TOPICS  # noqa: E402
from topics.labels import LABELS  # noqa: E402

PARTS = json.loads((HERE.parent / "topics" / "parts.json").read_text(encoding="utf-8"))
FILE = json.loads((HERE.parent / "web" / "brain.json").read_text(encoding="utf-8"))


@cache
def tutor():
    return server.Tutor()


def asked(name):
    rows = [x.split("|") for x in (HERE / name).read_text(encoding="utf-8").splitlines() if "|" in x and not x.startswith("#")]
    return [(t.strip(), q.strip()) for t, q in rows]


@pytest.mark.parametrize("name,least", [("questions.txt", 0.95), ("questions_final.txt", 0.93), ("questions_physics.txt", 0.93), ("questions_physics2.txt", 0.9), ("questions_physics3.txt", 0.72), ("questions_chem.txt", 0.93), ("questions_chem2.txt", 0.88), ("questions_chem3.txt", 0.85)])
def test_opens_the_right_lesson(name, least):
    rows = asked(name)
    assert len(rows) > 50, name
    wrong = [(q, t, got) for t, q in rows if (got := tutor().brain.ask(q).topic or NONE) != t]
    assert len(wrong) <= (1 - least) * len(rows), wrong
    assert len([w for w in wrong if w[1] == NONE]) <= (0 if name in ("questions.txt", "questions_final.txt") else 1), "a lesson opened for a question it does not cover"


def test_every_stored_question_finds_its_own_answer():
    for t in TOPICS.values():
        for j, a in enumerate(t.answers):
            for q in a.ask:
                m = tutor().brain.ask(q)
                assert (m.topic, m.kind, m.answer) == (t.id, "answer", j), (q, m)
        for name in (n for n in t.names if len(n.split()) < 6):
            assert tutor().brain.ask(name).topic == t.id, name


def test_naming_a_lesson_plays_all_of_it():
    for q, t in {"what is the heart": "heart", "functioning of the heart": "heart", "what is the motion": "motion", "explain cell with diagram": "cell", "tissue kya hota hai": "tissue", "हृदय क्या है": "heart", "what is sexual process": "fertilisation"}.items():
        m = tutor().brain.ask(q)
        assert (m.topic, m.kind, m.step) == (t, "lesson", 0), q


def test_a_general_question_does_not_get_a_narrow_answer():
    for q, t in {"sabun kaise kaam karta hai": "soap", "rust kya hai": "rust", "what is force": "force", "what is pressure": "pressure", "acid kaise kaam karta hai": "acid", "गति क्या है": "motion"}.items():
        m = tutor().brain.ask(q)
        assert (m.topic, m.kind) == (t, "lesson"), q
    m = tutor().brain.ask("what is distillation")
    assert (m.topic, m.kind, m.step) == ("separation", "step", 2)


def test_naming_a_step_opens_that_step():
    for q, want in {"what is acceleration": ("speed", 2), "what is fertilisation": ("fertilisation", 1), "metaphase kya hai": ("mitosis", 1), "त्वरण क्या है": ("speed", 2), "what is mitochondria": ("cell", 2), "what is redox reaction": ("reactiontype", 4), "tyndall effect kya hai": ("solution", 2), "what is a micelle": ("soap", 1), "isomers": ("hydrocarbon", 2), "what is a triple bond": ("covalent", 1), "फुलरीन क्या है": ("carbon", 3)}.items():
        m = tutor().brain.ask(q)
        assert (m.topic, m.kind, m.step) == (want[0], "step", want[1]), q


def test_an_everyday_question_shows_the_right_step():
    for q, want in {"how does a bat fly in the dark": ("echo", 2), "how do ships find the depth of the sea": ("echo", 1), "why do we wear seat belts": ("newton", 0), "how does a transformer raise the voltage": ("generator", 3), "how does the sun warm us": ("heat", 2), "why does a pencil leave a mark on paper": ("carbon", 2), "geele kapde kaise sookhte hain": ("states", 2), "why does an iron nail turn brown in copper sulphate": ("reactiontype", 2)}.items():
        m = tutor().brain.ask(q)
        assert (m.topic, m.step) == want and m.kind in ("ask", "step"), q


@pytest.mark.parametrize("q", ["", "   ", "???", "the", "हैं", "a" * 5000, "word " * 400, "😀", "<script>alert(1)</script>", "\u0000", "' or 1=1"])
def test_odd_input_is_left_alone(q):
    assert tutor().brain.ask(q).topic is None


def test_lessons_fit_their_scenes():
    assert set(TOPICS) == set(PARTS)
    for t in TOPICS.values():
        assert len(t.steps) == len(PARTS[t.id]), t.id
        assert all(0 <= a.step < len(t.steps) for a in t.answers), t.id
        for ids in PARTS[t.id]:
            shown = [{**LABELS, **t.labels}[i] for i in ids]
            assert len({s[0] for s in shown}) == len(shown), (t.id, ids)
        for s in [*t.steps, *t.answers]:
            en, hi, hing = s.say
            assert re.search(r"[\u0900-\u097f]", hi) and not re.search(r"[\u0900-\u097f]", en + hing), s
            assert 40 < len(en) < 330 and en[-1] in ".!?" and hi[-1] in "।.!?", s


def test_brain_json_was_built_from_these_lessons():
    assert FILE["lessons"] == build.lessons()
    assert FILE["labels"] == {k: list(v) for k, v in LABELS.items()}
    assert FILE["facts"] == (HERE.parent / "prompts" / "facts.md").read_text(encoding="utf-8").strip()


@pytest.mark.skipif(not shutil.which("node"), reason="needs Node.js")
def test_browser_gives_the_same_result():
    subjects, whole = build.others()
    qs = [q for n in ("questions.txt", "questions_final.txt", "questions_physics.txt", "questions_physics2.txt", "questions_physics3.txt", "questions_chem.txt", "questions_chem2.txt", "questions_chem3.txt") for _, q in asked(n)] + [q for t in TOPICS.values() for q in [*t.names, *t.also, *t.ask, *(q for s in t.steps for q in s.more), *(q for a in t.answers for q in a.ask)]] + subjects + whole + ["", "😀 heart", "HEART?!", "aorta’s job"]
    out = json.loads(subprocess.run(["node", str(HERE / "match.js")], input=json.dumps(qs), capture_output=True, text=True, check=True, timeout=60).stdout)
    for q, js in zip(qs, out, strict=True):
        m = tutor().brain.ask(q)
        assert (m.topic, m.kind, m.step, m.answer) == (js["topic"], js["kind"], js["step"], js["answer"]), q
        assert abs(m.p - js["p"]) < 1e-6 and server.language(q) == js["lang"], q
        assert js["facts"] == (tutor().facts(m) if m.topic else None), q


def test_server(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    s = server.serve(0)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{s.server_port}"
    def post(data):
        r = urllib.request.Request(url + "/api/ask", data if isinstance(data, bytes) else json.dumps(data).encode())
        try:
            with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(r) as f:
                return f.status, json.load(f)
        except urllib.error.HTTPError as e:
            return e.code, None
    try:
        code, got = post({"question": "dil kaise kaam karta hai"})
        assert code == 200 and got["topic"] == "heart" and got["lang"] == "hing" and len(got["steps"]) == 4
        assert post({"question": "what is democracy"})[1]["text"] is None
        assert [post(x)[0] for x in (b"{", {}, {"question": ""}, {"question": 5}, {"question": "x" * 1001}, [])] == [400] * 6
    finally:
        s.shutdown()
        s.server_close()


def test_install_can_run_twice_and_stops_on_unknown_code():
    names = 'fe=(t,e,n)=>{Qt=null ee=()=>{Qt=null function Ve( function Dt(){document.body.classList.remove("holo-on") function It( async function cn(t,e){let{f: pe.end() async function Me(t,e={}){let n=t.trim()'
    app = install.patch_app(names + install.SPOT)
    assert app.count("AuraBrain") == 1 and install.patch_app(app) == app
    built = "x&&window.AuraBrain?.aura?.(q,{lang:o})"
    assert install.patch_app(built) == built
    page = install.patch_page('<script src="app.js?v=1"></script></body>', app)
    assert page.count("aura.js") == 1 and install.patch_page(page, app) == page
    with pytest.raises(SystemExit):
        install.patch_app("something else")
