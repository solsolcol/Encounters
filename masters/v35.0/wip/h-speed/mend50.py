# FOR WHOEVER LIFTS EPISODE 5 CHAPTER 2: 192 MB of a phone's graphics memory is held twice there (48 in e5c1, 34 in e4c3, 21 in e4c5, none in the finale). Written on build 219, NEVER BUILT NOR PROVED; it saves no milliseconds, so MAIN left it (25 Dec 2026)
# mend50.py <folder>/ : ONE PICTURE, ONCE ON THE CHIP, cut again on build 219: the gate where a model's pictures are asked for now (picOff) and at the page's own way, one table for both
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/main.js',[
("const OPT = { bandCull: true,","const OPT = { onePicture: true, bandCull: true,"),
("hits: 0, hitWhere: [], copies: 0 };\n/* (where an upload was asked of a freed picture","hits: 0, hitWhere: [], copies: 0, bySize: new Map(), two: new WeakSet(), twice: 0, shared: 0 };\n/* (where an upload was asked of a freed picture"),
("""if (picsDecode) window.createImageBitmap = function (img, ...rest) {
  const p = picsDecode(img, ...rest);
  if (!picsChapter() || !(img instanceof Blob) || rest.length > 1) return p;
  const opts = rest.length ? Object.assign({}, rest[0]) : undefined;
  return p.then(bmp => { try { PICS.rec.set(bmp, { blob: img, opts }); } catch {} return bmp; });
};
""","""/* (a picture decoded by the page, and how it was kept beside it) */
const picsKeep = (img, rest) => { const opts = rest.length ? Object.assign({}, rest[0]) : undefined; return picsDecode(img, ...rest).then(bmp => { try { PICS.rec.set(bmp, { blob: img, opts }); } catch {} return bmp; }); };
if (picsDecode) window.createImageBitmap = function (img, ...rest) {
  if (!picsChapter() || !(img instanceof Blob) || rest.length > 1) return picsDecode(img, ...rest);
  return OPT.onePicture ? picsOnce(img.size, img.type, rest[0], () => img.arrayBuffer(), () => picsKeep(img, rest)) : picsKeep(img, rest);
};
/* v35.0 (25 Dec 2026, H-SPEED) · ONE PICTURE, ONCE ON THE CHIP. Two files that carry the same picture (the café's plants, two palms of one kind, Grandmaster Pho's near body and his fuller one) each had it decoded, and each its own
   copy in the graphics memory: 192 MB held twice in episode 5 chapter 2, 155 in its chapter 1, 128 in episode 4 chapter 5 (tools/gpu/q/twice.js). Now a picture whose bytes are the same, one for one, as those of one already asked for is
   not decoded again: its texture is given the first one's Source (picsParsed), and three keeps one copy on the chip for every texture of one Source drawn the same way (it counts them, and lets the copy go with the last). Only pictures of one
   size and kind are ever compared. Both ways a picture comes in go by this one table: a model's own from its place in the file (picOff), the rest from the page's call above.
   NOBODY CAN WAIT IN A CIRCLE: what the table holds is a plain decode, which waits for nobody; who is given an earlier one's picture waits for that decode and is not in the table itself. So two files read together, each holding the first copy of
   a picture the other wants, both land.
   NOTHING IS HELD LONGER: a picture landed is known by a weak reference to its record (which lives as long as the picture or its Source), and until then by its place in the file being read.
   NOTHING IS LET GO TOO SOON: a picture given to a file that is not yet read whole is `out`, and picsFree leaves it. One let go since is decoded once more and is the first Source's picture again. `?opt=onePicture:0` draws each from its own */
const picsRead = async (f) => { const a = await f(); return a instanceof ArrayBuffer ? new Uint8Array(a) : a; };
async function picsOnce(n, type, opts, bytes, fresh) {
  const k = n + ' ' + type + ' ' + JSON.stringify(opts || 0); let L = PICS.bySize.get(k), own = null; if (!L) PICS.bySize.set(k, L = []);
  const ask = (e, r0) => e.p = fresh().then(b => { const r = r0 || PICS.rec.get(b); e.p = e.bytes = null; if (r) { PICS.rec.set(b, r); r.now = new WeakRef(b); e.rec = new WeakRef(r); } return b; }, x => { e.p = e.bytes = null; throw x; });
  const give = (b) => { const r = PICS.rec.get(b); if (r) r.out = (r.out || 0) + 1; return b; };
  try {
    for (let i = 0; i < L.length; i++) {                        // (the list as it grows: one asked for in the same instant is met here too)
      const e = L[i]; let r = null; if (!e.p && !(e.rec && e.rec.deref())) continue;                    // (gone, with the model that wore it)
      if (!own) own = await picsRead(bytes);
      const f = e.bytes || ((r = e.rec && e.rec.deref()) ? () => r.blob.arrayBuffer() : null); if (!f) continue;
      const a = await picsRead(f); let j = 0; while (j < own.length && a[j] === own[j]) j++; if (j < own.length) continue;
      for (;;) {
        if (e.p) { const b = await e.p; if (b.width > 0) { PICS.twice++; return give(b); } }
        r = e.rec && e.rec.deref(); if (!r) break;
        const S = r.src && r.src.deref(), b = S && PICS.rec.get(S.data) === r ? S.data : r.now.deref(); if (b && b.width > 0) { PICS.twice++; return give(b); }
        if (S && PICS.again.has(S)) await PICS.again.get(S); else ask(e, r);                            // (let go since: the one being decoded again this moment, or decoded once more here)
      }
    }
  } catch { /* (could not be read or decoded: decoded as ever) */ }
  const e = { bytes, p: null, rec: null }; L.push(e); return give(await ask(e));
}
/* (another texture of the same picture, another file's, drawn the same way, keeps the chip's copy: this one may be given back at once, nothing decoded for it) */
const picsStays = (t) => { if (!PICS.two.has(t.source)) return false; const key = renderer.properties.get(t).__cacheKey; if (key === undefined) return false; for (const o of t.source.__picsLive || []) if (o !== t && renderer.properties.get(o).__cacheKey === key) return true; return false; };
"""),
("""  if (!picsChapter() || !gltf || !gltf.scene) return;
  gltf.scene.traverse(o =>""","""  if (!picsChapter() || !gltf || !gltf.scene) return;
  const took = new Set(), came = new Set();
  gltf.scene.traverse(o =>"""),
("""!PICS.rec.has(t.image)) continue;
    let S = PICS.parsed.get(t.source);""","""!PICS.rec.has(t.image)) continue;
    if (OPT.onePicture && !took.has(t)) { took.add(t); const rec = PICS.rec.get(t.image); let S1 = rec.src && rec.src.deref();
      if (!came.has(t.source)) { came.add(t.source); if (rec.out > 0) rec.out--; }
      if (S1 && PICS.freed.has(S1) && !PICS.again.has(S1) && PICS.rec.get(S1.data) === rec && t.image.width > 0) { PICS.redoing = true; try { S1.data = t.image; } finally { PICS.redoing = false; } PICS.freed.delete(S1); }      // (let go since, and decoded once more for this file: its Source has a picture again, let go again after the next warm)
      if (!S1 || S1.data !== t.image) rec.src = new WeakRef(t.source); else if (S1 !== t.source) { t.source = S1; PICS.two.add(S1); PICS.shared++; } }      // (the same picture as another file's: that one's Source)
    let S = PICS.parsed.get(t.source);"""),
("""  return picrCheck().then(() => { if (!PICR.off) return page(); const keep = picsChapter(), u = data.slice(at, at + n);
    return picrWorkerDecode([null, opts], { u, t: type, k: keep }).then(d => { if (keep && d.k) { try { PICS.rec.set(d.b, { blob: d.k, opts: Object.assign({}, opts) }); } catch {} } return d.b; }, () => page()); });
""","""  return picrCheck().then(() => { if (!PICR.off) return page(); const keep = picsChapter();
    const fresh = () => { const u = data.slice(at, at + n); return picrWorkerDecode([null, opts], { u, t: type, k: keep }).then(d => { if (keep && d.k) { try { PICS.rec.set(d.b, { blob: d.k, opts: Object.assign({}, opts) }); } catch {} } return d.b; },
      () => keep ? picsKeep(new Blob([new Uint8Array(data, at, n)], { type }), [opts]) : page()); };      // (never by the table again: it holds this very decode)
    return keep && OPT.onePicture ? picsOnce(n, type, opts, () => new Uint8Array(data, at, n), fresh) : fresh(); });
"""),
("""      if (!PICS.freed.has(this.source)) return disposeOf.call(this);
""","""      if (!PICS.freed.has(this.source) || picsStays(this)) return disposeOf.call(this);
"""),
("""  for (const src of PICS.freed) delete src.__picsRec;
  PICS.freed.clear();
""","""  for (const src of PICS.freed) delete src.__picsRec;
  PICS.freed.clear(); PICS.bySize.clear();
"""),
("""!(img.width > 0) || !PICS.rec.has(img)) continue;
    /* (every texture of it:""","""!(img.width > 0) || !PICS.rec.has(img) || PICS.rec.get(img).out > 0) continue;
    /* (every texture of it:"""),
("if (t.image && typeof t.image.close === 'function') { try { t.image.close(); } catch {} }","if (t.image && typeof t.image.close === 'function' && !PICS.two.has(t.source)) { try { t.image.close(); } catch {} }"),
("copies: PICS.copies, asked: PICS.hits, where: PICS.hitWhere.slice() }),","copies: PICS.copies, asked: PICS.hits, where: PICS.hitWhere.slice(), twice: PICS.twice, shared: PICS.shared }),"),
])
