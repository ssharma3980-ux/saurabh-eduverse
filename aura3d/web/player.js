/* AURA 3D lessons: plays a lesson. The diagram, the words, the voice and the step buttons move together. */
(function () {
'use strict';
const A = window.AuraBrain = window.AuraBrain || {};
const T = { en: { back: 'Previous step', next: 'Next step', play: 'Play', pause: 'Pause', step: 'Step', of: 'of', all: 'Play the whole lesson', turn: 'Drag to turn' }, hi: { back: 'पिछला चरण', next: 'अगला चरण', play: 'चलाएँ', pause: 'रोकें', step: 'चरण', of: 'में से', all: 'पूरा पाठ चलाएँ', turn: 'घुमाने के लिए खींचें' } };
const ICON = { back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', play: 'M8 5l11 7-11 7z', pause: 'M8 5v14M16 5v14' };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
let live = null;

/* host: an empty element with a size. m: what match() returned.
   opt: {lang, speak(text, done, lang), hush(), speaking(), asked: true when the AI is giving the words, onStep(i)} */
function open(host, m, opt) {
  close();
  opt = Object.assign({ lang: 'en', speak: (t, done) => done(), hush() {} }, opt);
  const L = A.lesson(m.topic), w = T[opt.lang === 'hi' ? 'hi' : 'en'], li = A.LANG[opt.lang] || 0, ti = opt.lang === 'hi' ? 1 : 0, n = L.steps.length;
  const box = el('section', 'ab'), stage = el('div', 'ab-stage'), say = el('div', 'ab-say'), bar = el('div', 'ab-bar'), head = el('h2', 'ab-title', L.title[ti]), dots = el('div', 'ab-dots'), name = el('h3', 'ab-name'), text = el('p', 'ab-text'), credit = el('small', 'ab-credit');
  const button = (k, f) => { const b = el('button', 'ab-' + k); b.type = 'button'; b.innerHTML = icon(k); b.setAttribute('aria-label', w[k]); b.onclick = f; return b; };
  box.setAttribute('aria-label', L.title[ti]); text.setAttribute('aria-live', 'polite'); if (opt.lang === 'hi') box.lang = 'hi';
  const P = { host, box, topic: m.topic, i: m.step, playing: false, one: m.kind !== 'lesson', turn: 0, dead: false, timer: 0 };
  live = P;
  const back = button('back', () => P.go(P.i - 1)), next = button('next', () => P.go(P.i + 1)), play = button('play', () => (P.playing ? P.pause() : P.play()));
  L.steps.forEach((s, i) => { const d = el('button', 'ab-dot'); d.type = 'button'; d.setAttribute('aria-label', `${w.step} ${i + 1}: ${s.name[ti]}`); d.onclick = () => P.go(i); dots.append(d); });
  say.append(name, text); bar.append(back, dots, play, next); box.append(head, stage, say, bar, credit); host.replaceChildren(box);

  const show = words => {
    const s = L.steps[P.i]; name.textContent = s.name[ti]; text.textContent = words || ''; say.scrollTop = 0; box.classList.toggle('ab-short', !words);
    [...dots.children].forEach((d, i) => { d.classList.toggle('on', i === P.i); d.classList.toggle('done', i < P.i); i === P.i ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current'); });
    back.disabled = P.i === 0; next.disabled = P.i === n - 1; A.step(P.i); opt.onStep && opt.onStep(P.i, words);
  };
  const state = on => { P.playing = on; play.innerHTML = icon(on ? 'pause' : 'play'); play.setAttribute('aria-label', on ? w.pause : P.one || P.i === n - 1 ? w.all : w.play); box.classList.toggle('ab-on', on); };
  /* says one text, then calls after(). A voice that is off or missing ends at once, so the words also get reading time. */
  const tell = (words, after) => {
    const my = ++P.turn, from = Date.now(), need = 1200 + words.length * 48; clearInterval(P.watch); state(true);
    let ended = false; const done = () => { if (ended) return; ended = true; clearInterval(P.watch); clearTimeout(P.timer); P.timer = setTimeout(() => { if (P.dead || P.turn !== my || !P.playing) return; after(); }, Math.max(700, need * .8 - (Date.now() - from))); };
    opt.speak(words, done, opt.lang);
    /* the app can stop the voice itself, when the student starts to talk: then the lesson waits too */
    if (opt.speaking) { let quiet = 0, heard = false; P.watch = setInterval(() => { if (opt.speaking()) { heard = true; quiet = 0; } else if (heard && ++quiet > 5 && !ended) { clearInterval(P.watch); P.turn++; state(false); } }, 300); }
  };
  P.play = () => { if (P.one || P.i === n - 1 && P.ended) { if (P.one) P.one = false; if (P.ended) P.i = 0; } P.ended = false; run(); };
  const run = () => { const words = L.steps[P.i].say[li]; show(words); tell(words, () => { if (P.one || P.i === n - 1) { P.ended = true; state(false); return; } P.i++; run(); }); };
  P.pause = () => { P.turn++; clearTimeout(P.timer); clearInterval(P.watch); opt.hush(); state(false); };
  P.go = i => { if (i < 0 || i >= n) return; const on = P.playing || opt.asked; opt.hush(); opt.asked = false; P.turn++; P.i = i; P.one = !on; P.ended = false; on || m.kind ? run() : show(L.steps[i].say[li]); };
  const words = m.kind === 'answer' ? L.answers[m.answer].say[li] : opt.asked ? '' : L.steps[P.i].say[li];
  const ready = A.mount(stage, m.topic, { step: P.i, label: A.label(m.topic, opt.lang) }).then(c => {
    if (!c || P.dead) return; const src = [...(c.sources || [])]; credit.textContent = src.length ? src.join(' · ') : ''; credit.hidden = !src.length;
  }, e => { if (!P.dead) { box.classList.add('ab-flat'); console.warn('AURA 3D', e); } });
  show(words); state(false);
  if (words) tell(words, () => { if (m.kind !== 'lesson') { P.ended = m.kind === 'step' && P.i === n - 1; state(false); return; } if (P.i === n - 1) { P.ended = true; state(false); return; } P.i++; run(); });
  P.ready = ready; P.words = words; return P;
}
function close() { const P = live; if (!P) return A.stop(); live = null; P.dead = true; P.turn++; clearTimeout(P.timer); clearInterval(P.watch); A.stop(); P.box.remove(); }
/* next, back, repeat and play by voice while a lesson is open; true when it was one of them */
function command(t) {
  if (!live) return false; const s = t.toLowerCase().replace(/[.!?।]+$/, '').trim(), is = r => r.test(s);
  if (is(/^(next|next step|aage|aage badho|आगे|आगे बढ़ो|अगला)$/)) { live.go(Math.min(live.i + 1, A.lesson(live.topic).steps.length - 1)); return true; }
  if (is(/^(back|previous|go back|peeche|पीछे|पिछला)$/)) { live.go(Math.max(0, live.i - 1)); return true; }
  if (is(/^(continue|play|play lesson|full lesson|poora lesson|पूरा पाठ|जारी रखो|chalao|चलाओ)$/)) { live.play(); return true; }
  return false;
}
Object.assign(A, { open, close, command, playing: () => live });
})();
