"""The lessons AURA knows by heart.

Each lesson is one ``topic(...)`` call. Its id is also the name of its 3D scene in web/scenes-*.js, and step n of the
lesson is shown with step n of the scene. To add a lesson: draw a scene, write a topic() here, run ``python build.py``.
"""
from __future__ import annotations

from dataclasses import dataclass, field

LANGS = ("en", "hi", "hing")          # English, Hindi, Hinglish (Hindi in English letters)


@dataclass(frozen=True)
class Step:
    name: tuple[str, str]             # English, Hindi
    say: tuple[str, str, str]         # English, Hindi, Hinglish: shown and spoken
    more: tuple[str, ...] = ()        # everyday questions this step shows best; the AI answers them beside it
    names: tuple[str, ...] = ()       # other names of this step: asking for one of them starts the lesson here


@dataclass(frozen=True)
class Answer:
    ask: tuple[str, ...]              # ways a student asks this
    step: int                         # the step of the diagram to show with the answer
    say: tuple[str, str, str]


@dataclass(frozen=True)
class Topic:
    id: str
    title: tuple[str, str]
    level: str                        # where it is in NCERT
    names: tuple[str, ...]            # what students call it, in English, Hindi and Hinglish
    also: tuple[str, ...]             # parts and ideas that belong to this lesson
    steps: tuple[Step, ...]
    ask: tuple[str, ...]              # extra whole questions that should open the lesson
    answers: tuple[Answer, ...] = ()
    labels: dict = field(default_factory=dict)     # only where a label differs from labels.LABELS


TOPICS: dict[str, Topic] = {}


def topic(id: str, title, level: str, names: str, also: str, steps, ask: str = "", answers=(), labels=None, more=None, names_of=None) -> None:
    """Adds a lesson. names, also, ask and the questions of an answer are written with | between them.
    more holds everyday questions by step number, like {0: "q|q", 2: "q"}.
    names_of holds other names of a step in the same way, like {4: "redox reaction"}."""
    def cut(text: str) -> tuple[str, ...]:
        return tuple(x.strip() for x in text.split("|") if x.strip())
    if id in TOPICS:
        raise ValueError(f"two lessons are called {id}")
    TOPICS[id] = Topic(id, tuple(title), level, cut(names), cut(also), tuple(Step((a, b), (c, d, e), cut((more or {}).get(i, "")), cut((names_of or {}).get(i, ""))) for i, (a, b, c, d, e) in enumerate(steps)),
                       cut(ask), tuple(Answer(cut(q), s, (c, d, e)) for q, s, c, d, e in answers), dict(labels or {}))


from . import acids, body, bonds, forces, life, light, matter, motion  # noqa: E402,F401  (each file adds its lessons when it is imported)
