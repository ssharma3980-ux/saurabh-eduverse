/* Eduverse Craft — background world generation. */
importScripts('noise.js?v=1', 'blocks.js?v=1', 'gen.js?v=1');
var gen = null;
onmessage = function (e) {
  var m = e.data;
  if (!gen || gen.seed !== m.seedNum) gen = new EC_Gen(m.seedNum);
  var data = m.flat ? gen.flat(m.cx, m.cz) : gen.generate(m.cx, m.cz);
  postMessage({ key: m.key, cx: m.cx, cz: m.cz, data: data, gen: m.gen }, [data.buffer]);
};
