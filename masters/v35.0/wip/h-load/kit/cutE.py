# cutE.py <tree> : A MODEL'S FILE READ WHERE IT LIES, and its pictures unpacked by a worker: nothing of it copied on the page's own time
from cutlib import *
s=get('src/main.js')
s=rep(s,"""class GLTFLoaderMO extends GLTFLoader {
  constructor(m) { super(m); this.setMeshoptDecoder(MeshoptSmart); }
""","""/* v34.0 · A MODEL'S FILE READ WHERE IT LIES (24 Dec 2026, the wait before the finale's opening measured: 67 MB of models copied over again and again on the page's own time, 4 of its 51 seconds at a mid phone's speed). three cuts a file's whole body out as a
   copy, cuts each picture out of that copy, hands it to the browser as a Blob (another copy), fetches the Blob back and has it unpacked. On the hosted build:
     - the body is the file itself: its table of contents is read here and every place in it moved by where the body begins, so three reads the very same bytes with nothing copied;
     - a picture's bytes go straight to a worker, which unpacks them and hands the picture back whole: the same decoder, the same options, the same pixels, off the page. Only where the page's own check of the browser's pictures (THE PICTURES A BROWSER DIMS,
       below) found nothing to mend and the worker's answer to the same check was as true; anywhere else, and where a worker fails, each goes the way it always went.
   The single-file build reads its files as it always did. `?opt=glbWhole:0`, `?opt=picOff:0` */
const GLBW = new WeakMap();      // a file's table of contents, moved: the file
function glbWhole(data) {
  if (!HOSTED || !OPT.glbWhole || !(data instanceof ArrayBuffer) || data.byteLength < 28) return null;
  const dv = new DataView(data); if (dv.getUint32(0, true) !== 0x46546C67 || dv.getUint32(4, true) !== 2 || dv.getUint32(8, true) > data.byteLength) return null;
  const end = dv.getUint32(8, true); let at = 12, json = null, bin = -1;
  while (at + 8 <= end) { const n = dv.getUint32(at, true), t = dv.getUint32(at + 4, true); if (at + 8 + n > end) return null; if (t === 0x4E4F534A && !json) json = JSON.parse(new TextDecoder().decode(new Uint8Array(data, at + 8, n))); else if (t === 0x004E4942 && bin < 0) bin = at + 8; at += 8 + n; }
  if (!json || bin < 0 || !json.buffers || !json.buffers[0] || json.buffers[0].uri !== undefined) return null;
  for (const v of json.bufferViews || []) { if (v.buffer === 0) v.byteOffset = (v.byteOffset || 0) + bin; for (const k in v.extensions || {}) { const e = v.extensions[k]; if (e && e.buffer === 0) e.byteOffset = (e.byteOffset || 0) + bin; } }
  GLBW.set(json, data); return json;
}
const glbWholePlugin = (parser) => ({ name: 'MZ_whole', _markDefs() {
  const json = parser.json, data = GLBW.get(json); if (!data) return; parser.extensions.KHR_binary_glTF = { name: 'KHR_binary_glTF', body: data };
  if (!OPT.picOff) return; const own = parser.loadImageSource;
  parser.loadImageSource = function (i, loader) {
    const d = json.images[i], v = d && d.bufferView !== undefined ? json.bufferViews[d.bufferView] : null;
    if (!v || v.buffer !== 0 || v.extensions || this.sourceCache[i] !== undefined || !loader || loader.isImageBitmapLoader !== true) return own.call(this, i, loader);
    const p = picOff(data, v.byteOffset, v.byteLength, d.mimeType, Object.assign({}, loader.options, { colorSpaceConversion: 'none' })).then(b => { const t = new THREE.Texture(b); t.needsUpdate = true; if (d.extras && typeof d.extras === 'object') Object.assign(t.userData, d.extras); t.userData.mimeType = d.mimeType; return t; });
    p.catch(e => console.error("THREE.GLTFLoader: Couldn't load texture", String(e && e.message || e))); return this.sourceCache[i] = p; };
} });
class GLTFLoaderMO extends GLTFLoader {
  constructor(m) { super(m); this.setMeshoptDecoder(MeshoptSmart); if (HOSTED) this.register(glbWholePlugin); }
""")
s=rep(s,"      return super.parse(data, path, g => { try { picsParsed(g); } catch {} done(onLoad, g); }, e => done(onError, e, true));\n",
"      return super.parse(glbWhole(data) || data, path, g => { try { picsParsed(g); } catch {} done(onLoad, g); }, e => done(onError, e, true));\n")
# the decoding workers from the first moment
s=rep(s,"""if (HOSTED) {
  const t = () => meshoptWorkerTest();
  if (window.requestIdleCallback) requestIdleCallback(t, { timeout: 5000 }); else setTimeout(t, 1500);
}
""","""if (HOSTED) meshoptWorkerTest();      // (24 Dec 2026: at once. It waited for the page to be idle, and the first files, a second's work at a mid phone's speed, were unpacked by the page itself meanwhile; asked now, the workers start while the page builds, and their answer is the first thing it reads after)
""")
# a file with no material in it has nothing to rescue
s=rep(s,"""  let json = parser && parser.json, bin = null;
  if (json && json.materials && parser.associations) {
""","""  let json = parser && parser.json, bin = null;
  if (json && !json.materials) return;      // (24 Dec 2026: a file of plain numbers, no material in it: it went on to the copy below, whole, to find no picture there)
  if (json && json.materials && parser.associations) {
""")
# the worker takes bytes as well as a Blob
s=rep(s,"""const PICW_SRC = 'self.onmessage=function(e){var d=e.data;createImageBitmap.apply(self,d.a).then(function(b){' +
  'if(!d.dim){self.postMessage({i:d.i,b:b},[b]);return;}' +""","""const PICW_SRC = 'self.onmessage=function(e){var d=e.data;if(d.u)d.a[0]=new Blob([d.u],{type:d.t});createImageBitmap.apply(self,d.a).then(function(b){' +
  'if(!d.dim){self.postMessage({i:d.i,b:b,k:d.k?d.a[0]:null},[b]);return;}' +""")
s=rep(s,"function picrWorkerDecode(args) {\n","function picrWorkerDecode(args, raw = null) {      // (raw: { u: a picture's bytes, handed over whole, t: its kind, k: hand the Blob made of them back too })\n")
s=rep(s,"if (!p) return; PICR.wait.delete(d.i); if (d.b) p.res(d.b); else p.rej(new Error(d.e || 'decode failed')); };","if (!p) return; PICR.wait.delete(d.i); if (d.b) p.res(p.raw ? d : d.b); else p.rej(new Error(d.e || 'decode failed')); };")
s=rep(s,"""    const i = ++PICR.seq; PICR.wait.set(i, { res, rej });
    PICR.worker.postMessage({ i, a: args, dim: PICR.sim === 'dimall' });
""","""    const i = ++PICR.seq; PICR.wait.set(i, { res, rej, raw: !!raw });
    if (raw) PICR.worker.postMessage({ i, a: args, u: raw.u, t: raw.t, k: raw.k, dim: false }, [raw.u]); else
    PICR.worker.postMessage({ i, a: args, dim: PICR.sim === 'dimall' });
""")
s=rep(s,"      if (m0.max <= 8 && m0.mean <= 1.5) return;   // (as written, give or take a privacy browser's noise: the path it always took)\n","""      if (m0.max <= 8 && m0.mean <= 1.5) {   // (as written, give or take a privacy browser's noise: the path it always took)
        if (HOSTED && OPT.picOff && OPT.glbWhole && !PICR.sim) try { const m1 = PICR.m.off = picrMeasure(await read(picrIn(picrWorkerDecode([blob, OP]), 4000)), truth); PICR.off = m1.max <= m0.max && m1.mean <= m0.mean; } catch (e) { PICR.m.off = String(e && e.message || e); }      // (v34.0: and a worker's as true: a model's pictures are unpacked there, glbWhole above)
        return; }
""")
s=rep(s,"      if (PICR.route !== 'worker' && PICR.worker) { try { PICR.worker.terminate(); } catch {} PICR.worker = null; }\n","      if (PICR.route !== 'worker' && !PICR.off && PICR.worker) { try { PICR.worker.terminate(); } catch {} PICR.worker = null; }\n")
s=rep(s,"""function picsBump(t) { t.version++; t.source.needsUpdate = true; }
""","""/* (a model's picture from its place in the file: by the worker where that was proved, else, and where the worker fails, as a Blob the way every one went) */
function picOff(data, at, n, type, opts) {
  const page = () => window.createImageBitmap(new Blob([new Uint8Array(data, at, n)], { type }), opts);
  if (!OPT.picRoute) return page();
  return picrCheck().then(() => { if (!PICR.off) return page(); const keep = picsChapter(), u = data.slice(at, at + n);
    return picrWorkerDecode([null, opts], { u, t: type, k: keep }).then(d => { if (keep && d.k) { try { PICS.rec.set(d.b, { blob: d.k, opts: Object.assign({}, opts) }); } catch {} } return d.b; }, () => page()); });
}
function picsBump(t) { t.version++; t.source.needsUpdate = true; }
""")
s=opt(s,'glbWhole','picOff')
put('src/main.js',s); print('E laid')
