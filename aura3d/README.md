# AURA 3D lessons

A student asks a question by voice or text. AURA opens the matching animated 3D diagram at once and explains it step by step, in English, Hindi or Hinglish.

78 lessons, 287 steps, 151 extra stored answers:

- **Body:** human body, heart, lungs, digestion, brain, nerve cell, kidneys, skeleton, muscles, eye, ear, blood
- **Cells and tissues:** animal cell, plant cell, mitosis, meiosis, animal tissues, plant tissues
- **Reproduction (NCERT level, organs and cells only):** sexual reproduction, growth of a baby, male system, female system, flower
- **Motion:** types of motion, speed and acceleration, circular motion, free fall
- **Forces and energy:** force, Newton's laws, friction, gravitation, pressure, buoyancy, work and energy, simple machines, projectile, pendulum
- **Sound, light and heat:** sound, echo, reflection, curved mirrors, refraction, lenses, prism and rainbow, heat transfer
- **Electricity, magnets and the atom:** circuit, Ohm's law, magnets, electromagnet, motor, generator, atom
- **Matter and mixtures:** states of matter, elements and compounds, separation, solutions, mole, gas laws
- **Reactions, acids and metals:** chemical reactions, types of reactions, speed of a reaction, flame, electrolysis, acids and bases, pH and titration, salt analysis, metals, rusting, getting metals from ores
- **Atoms and bonds:** periodic table, orbitals, ionic bond, covalent bond, shapes of molecules
- **Carbon:** forms of carbon, hydrocarbons and polymers, ethanol and ethanoic acid, soap

The physics lessons use the experiments and numbers of the site's own labs (Forcefield, Newton Games, 3D Motion and Forces, Raylight, Lumina Lighthouse, Echo Valley, Volt City, Magnet Quest, Voltagarh, Physics World), redrawn in this viewer. The chemistry lessons do the same with Chemistry Lab, Periodic Table 3D, Reaction Express, pH Rainbow Isles, Metal Mountain Mine, Carbon Citadel, Litmus Lab, Atom Lab Quest and Separation Island. Content stays within the NCERT books, and steps with acids, sodium or flames carry a safety line.

First-run scores on chemistry questions the matcher had never seen: 125 of 139, 64 of 85 and, after fixing those misses, 78 of 100 on a fresh set. Most misses open no lesson, so the AI answers them as before.

## How a question is answered

1. `brain.py` turns the question into numbers and picks the lesson, or "none".
2. A general question ("what is the heart") plays the lesson. A question with a stored answer shows the right step and speaks it.
3. Any other question about the lesson shows the right step, and the AI model answers with the checked facts of the lesson (`prompts/facts.md`).
4. "None" goes on to the rest of AURA, unchanged.

Python trains the matcher. The live site is PHP hosting, so `web/brain.js` repeats the same arithmetic in the browser. The tests compare the two on every stored question.

| File | What it is |
| --- | --- |
| `topics/` | The lessons: words, sample questions, answers, labels. `other.txt` holds questions to leave alone |
| `prompts/tutor.md` | The full teacher prompt, used by `server.py` |
| `prompts/facts.md` | The lesson notes sent with a question to the AI |
| `brain.py`, `build.py` | The matcher, and its training. Writes `web/brain.json` |
| `anatomy.py` | Makes `web/models/` from the anatomy atlas in `lab/bio/models` |
| `web/` | What the site serves: viewer, scenes, player, matcher, and a page to try it |
| `server.py` | Runs it on your computer, with `POST /api/ask` |
| `install.py` | Connects it to the AURA app |

## Use

```
pip install numpy pytest
python server.py            # http://localhost:8000/aura3d/web/
python build.py             # after any change in topics/ or prompts/facts.md
python -m pytest tests
```

For AI answers in `server.py`, set `GEMINI_API_KEY` in the environment. Never write a key in a file here.

## Add a lesson

1. Draw a scene in one of the `web/scenes-*.js` files.
2. Add a `topic(...)` with the same id in `topics/`, one text for each step of the scene, and any new labels in the lesson itself or in `topics/labels.py`.
3. `node tests/parts.js > topics/parts.json`, then `python build.py`, then the tests.

## Put it in AURA

Download `aura/index.html` and `aura/app.js` from the server, run `python install.py that-folder`, then upload both files and `web/` as `public_html/aura3d/web/`. Keep a copy of the two old files: putting them back undoes everything. AURA's source is not in this repository. Always start from a fresh download, because AURA may have been rebuilt since. Builds since 23 December 2026 already hold the call, so then only `index.html` changes.

## Credits

Organ shapes are simplified from BodyParts3D, © DBCLS, and the Human Reference Atlas, HuBMAP (Kristen Browne and Heidi Schlehlein), both CC BY 4.0. See `lab/bio/ATTRIBUTION.md`. The name is shown under each diagram that uses them. Cells, tissues, reproduction close-ups and all physics and chemistry scenes are drawn in code and are not to scale.
