/* AURA 3D lessons inside the AURA app (saurbheduverse.in/aura/). install.py adds one line to app.js that calls
   AuraBrain.aura(question, app) for every question. It returns true when a lesson took the question. */
(function () {
'use strict';
const A = window.AuraBrain, holo = document.getElementById('holo'), hv = document.getElementById('hv');
A.version = (document.currentScript.src.split('?v=')[1] || '');
/* a page built before the physics or chemistry lessons has no tags for their scenes: fetch what is missing */
for (const f of ['scenes-force.js', 'scenes-light.js', 'scenes-chem.js']) if (!document.querySelector(`script[src*="${f}"]`)) { const s = document.createElement('script'); s.src = A.base + f + (A.version ? '?v=' + A.version : ''); document.head.append(s); }
/* on a phone the lesson ends where the app's bottom panel starts, and that panel grows and shrinks with its caption */
const panel = document.getElementById('board'); let fitting = 0;
const fit = () => { if (!panel.classList.contains('open')) { const top = panel.getBoundingClientRect().top; if (top > innerHeight * .4) document.body.style.setProperty('--ab-bottom', Math.round(innerHeight - top + 6) + 'px'); } };
const off = () => { clearInterval(fitting); document.body.classList.remove('brain-on'); A.close(); };
/* the app hides #holo when it moves on to something else: stop the lesson with it */
new MutationObserver(() => { if (holo.hidden) off(); }).observe(holo, { attributes: true, attributeFilter: ['hidden'] });
/* load the matcher after the page has settled, and three.js after that, so the first diagram opens quickly */
const soon = window.requestIdleCallback || (f => setTimeout(f, 1200)), saver = (navigator.connection || {}).saveData;
const start = () => soon(() => A.load().then(() => { if (!saver) soon(() => { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = A.three; document.head.append(l); }); }).catch(() => {}));
document.readyState === 'complete' ? start() : addEventListener('load', start);

/* the whole lesson in words on the smartboard, for reading and for revision */
const write = (body, L, i, t, answer) => {
  const add = (tag, s) => { const e = document.createElement(tag); e.textContent = s; body.append(e); };
  if (answer) add('p', answer);
  L.steps.forEach((s, j) => { add('h4', `${j + 1}. ${s.name[t]}`); add('p', s.say[i]); });
};
/* app: {lang, say, hush, speaking, save, open(title), board(title, question), ai(facts)} */
A.aura = (text, app) => {
  if (!A.ready()) { A.load().catch(() => {}); return false; }
  if (!holo.hidden && document.body.classList.contains('brain-on') && A.command(text)) return true;
  const m = A.match(text); if (!m.topic) return false;
  const gu = app.lang === 'gu', L = A.lesson(m.topic), ask = gu || m.kind === 'ask', lang = gu ? 'en' : A.LANG[app.lang] == null ? A.language(text) : app.lang;
  if (gu) m.kind = 'ask';
  const t = lang === 'hi' ? 1 : 0; app.open(L.title[t]); document.body.classList.add('brain-on'); clearInterval(fitting); fitting = setInterval(fit, 250); fit();
  const P = A.open(hv, m, { lang, asked: ask, speak: app.say, hush: app.hush, speaking: app.speaking });
  if (ask) app.ai(A.facts(m)); else { write(app.board(L.title[t], text), L, A.LANG[lang], t, m.kind === 'answer' ? P.words : '');  app.save('user', text); app.save('assistant', m.kind === 'lesson' ? `I taught the 3D lesson "${L.title[0]}": ${L.steps.map(s => s.say[0]).join(' ')}` : P.words); }
  return true;
};
})();
