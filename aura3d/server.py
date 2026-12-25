"""Runs the lessons on your own computer: the page, and an answer service in Python.

    python server.py                     then open http://localhost:8000/aura3d/web/
    curl -d '{"question": "what is the heart"}' http://localhost:8000/api/ask

Questions with a stored answer need no AI and no internet. For the rest, set GEMINI_API_KEY in the environment and the
tutor prompt in prompts/tutor.md is sent with the checked facts of the lesson. The key is read from the environment only.
The live site runs on PHP hosting, so there the browser does the matching (web/brain.js) and api/aura.php calls the AI.
"""
from __future__ import annotations

import json
import os
import re
import sys
import urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from brain import Brain, Match

HERE = Path(__file__).resolve().parent
LANGS = {"en": 0, "hi": 1, "hing": 2}
HINDI = re.compile(r"\b(kya|hai|hain|kaise|kyon|kyun|kyu|ka|ki|ke|ko|mein|se|hota|hoti|hote|batao|bata|samjhao|samjha|dikhao|dikha|mujhe|karta|karti|aur|kaun|kahan|kitne|kitni)\b", re.I)


def language(text: str) -> str:
    return "hi" if re.search(r"[\u0900-\u097f]", text) else "hing" if HINDI.search(text) else "en"


class Tutor:
    def __init__(self, folder: Path = HERE):
        self.data = json.loads((folder / "web" / "brain.json").read_text(encoding="utf-8"))
        self.brain = Brain.load(self.data)
        self.prompt = (folder / "prompts" / "tutor.md").read_text(encoding="utf-8")

    def facts(self, m: Match) -> str:
        lesson = self.data["lessons"][m.topic]
        step = lesson["steps"][m.step]
        said = [s["say"][0] for s in lesson["steps"] + lesson["answers"]]
        values = {"title": lesson["title"][0], "level": lesson["level"], "step": m.step + 1, "name": step["name"][0], "parts": ", ".join(step["parts"][::2]), "facts": " ".join(said)}
        return re.sub(r"\{(\w+)\}", lambda k: str(values[k[1]]), self.data["facts"])

    def answer(self, question: str, lang: str | None = None) -> dict:
        lang = lang if lang in LANGS else language(question)
        m = self.brain.ask(question)
        out = {"topic": m.topic, "kind": m.kind, "step": m.step, "sure": round(m.p, 3), "lang": lang, "steps": [], "text": None}
        if m.topic:
            lesson = self.data["lessons"][m.topic]
            out["title"] = lesson["title"][lang == "hi"]
            if m.kind == "answer":
                out["text"] = lesson["answers"][m.answer]["say"][LANGS[lang]]
            elif m.kind in ("lesson", "step"):
                steps = lesson["steps"] if m.kind == "lesson" else [lesson["steps"][m.step]]
                out["steps"] = [{"name": s["name"][lang == "hi"], "say": s["say"][LANGS[lang]]} for s in steps]
                out["text"] = " ".join(s["say"] for s in out["steps"])
        if out["text"] is None:
            out["text"] = self.ai(question + ("\n\n" + self.facts(m) if m.topic else ""))
        return out

    def ai(self, message: str) -> str | None:
        key = os.environ.get("GEMINI_API_KEY")
        if not key:
            return None
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{os.environ.get('GEMINI_MODEL', 'gemini-flash-latest')}:generateContent"
        body = {"systemInstruction": {"parts": [{"text": self.prompt}]}, "contents": [{"role": "user", "parts": [{"text": message}]}]}
        ask = urllib.request.Request(url, json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": key})
        try:
            with urllib.request.urlopen(ask, timeout=40) as r:
                return "".join(p.get("text", "") for p in json.load(r)["candidates"][0]["content"]["parts"]).strip() or None
        except (OSError, KeyError, IndexError, ValueError) as e:
            print("AI:", type(e).__name__, file=sys.stderr)
            return None


class Handler(SimpleHTTPRequestHandler):
    tutor: Tutor

    def do_POST(self):
        if self.path != "/api/ask":
            return self.send_error(404)
        try:
            size = int(self.headers.get("Content-Length", 0))
            if not 0 < size <= 8000:
                raise ValueError
            data = json.loads(self.rfile.read(size))
            question = data["question"].strip()
            if not 0 < len(question) <= 1000:
                raise ValueError
        except (ValueError, KeyError, TypeError, AttributeError):
            return self.reply(400, {"error": 'Send {"question": "..."} with up to 1000 letters.'})
        self.reply(200, self.tutor.answer(question, data.get("lang")))

    def reply(self, code: int, data: dict) -> None:
        body = json.dumps(data, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def serve(port: int = 8000) -> ThreadingHTTPServer:
    Handler.tutor = Tutor()
    return ThreadingHTTPServer(("127.0.0.1", port), partial(Handler, directory=str(HERE.parent)))


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    print(f"Open http://localhost:{port}/aura3d/web/")
    try:
        serve(port).serve_forever()
    except KeyboardInterrupt:
        pass
