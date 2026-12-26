# How to build a full MyPath chapter
Work as three people in turn: a careful book reader, a syllabus planner, and a child psychologist. The words are for a child; the facts are for the exam.
1. **Read** every page given, figures too (scanned pages as pictures). List each section, activity, "What if", "Pause and Ponder" and exercise question. NCERT leads; a guide book only adds. Where they differ, follow NCERT and tell Saurabh Sir. Never copy sentences.
2. **Plan** 4 to 6 parts of 3 to 4 topics, each 10 to 15 minutes, in book order. Every NCERT heading must have a topic.
3. **Write** `tools/chapters/<class>-<subject>-<chapter>.txt` (copy the pattern of `9-3-1.txt`). Per topic: 1 to 3 short plain paragraphs, `L:` a likeness, `H:` something at home or in India, `T:`/`A:` a think question and answer, `M:` guide-book extra, `F:` formula, `R:` one line to remember, then 2 to 4 questions `?level question|right|wrong|wrong|wrong|why`. The first question is the quick check. Levels: 0 recall, 1 use it, 2 new situation. Each wrong option is a real mistake children make, and is about as long as the right one.
4. **Do something** in every part: a lab in `mypath/learn/lab.js` (guess, watch, explain), an existing simulation, or a 3D model. Add one safe mission at home per part.
   **Look real:** living things are drawn with `mypath/learn/real.js` (`RealLife.open(box, scene, options)`), never as flat shapes. Add a new scene to `SC` in that file, reuse `flesh()`, `blob()`, `tube()`, `rim()` and `many()`, and keep a simple SVG drawing for devices without 3D. After changing `real.js`, raise its `?v=` in `lab.js`.
5. **Child rules**: one idea on a screen, minimum text, no marks, ranks, timers or labels, a wrong guess is "Now you know", stop at any time, continue from the same part.
6. **Build**: `python3 tools/mypath_chapter.py`, then `node tools/stamp.mjs`, and raise the version in `sw.js`.
   If `lab.js` changed, raise its `?v=` number in `mypath/learn/index.html` (the stamp tool does not do it).
7. **Check** on a phone-sized screen: all parts, all labs, practice, film, worksheet at most 2 pages, no errors. Recalculate every number. Read every answer again against the book.
8. **Publish** only when Saurabh Sir says yes. Say what still needs a teacher's review.
