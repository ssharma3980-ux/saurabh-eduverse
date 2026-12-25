// Decode one atlas chunk away from the browser's event loop.
self.onmessage = async ({data: {text, bytes}}) => {
  try {
    const encoded = text.slice(text.indexOf('"')+1,text.lastIndexOf('"'));
    const binary = atob(encoded);
    const input = new Uint8Array(binary.length);
    for (let j=0;j<input.length;j++) input[j]=binary.charCodeAt(j);
    const stream = new Blob([input]).stream().pipeThrough(new DecompressionStream('gzip'));
    const result = await new Response(stream).arrayBuffer();
    if(result.byteLength !== bytes) throw Error("Incomplete model");
    self.postMessage(result,[result]);
  } catch { self.postMessage(null); }
};
