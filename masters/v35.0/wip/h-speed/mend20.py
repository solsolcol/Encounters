# mend20.py <folder>/ : ONE PICTURE, ONCE ON THE CHIP
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/main.js',[
("if (picsDecode) window.createImageBitmap = function (img, ...rest) {\n  const p = picsDecode(img, ...rest);\n  if (!picsChapter() || !(img instanceof Blob) || rest.length > 1) return p;\n  const opts = rest.length ? Object.assign({}, rest[0]) : undefined;\n  return p.then(bmp => { try { PICS.rec.set(bmp, { blob: img, opts }); } catch {} return bmp; });\n};\n",
"""if (picsDecode) window.createImageBitmap = function (img, ...rest) {
  if (!picsChapter() || !(img instanceof Blob) || rest.length > 1) return picsDecode(img, ...rest);
  const opts = rest.length ? Object.assign({}, rest[0]) : undefined;
  const fresh = () => picsDecode(img, ...rest).then(bmp => { try { PICS.rec.set(bmp, { blob: img, opts }); } catch {} return bmp; });
  return OPT.onePicture ? picsOnce(img, opts, fresh) : fresh();
};
/* v34.0 (24 Dec 2026, H-SPEED) · ONE PICTURE, ONCE ON THE CHIP. Two files that carry the same picture (Grandmaster Pho's near body and his fuller one: a sheet of 4,096 by 4,096 and three of 2,048; two palms of one kind) each had it decoded, and each its own copy in the graphics memory: 128 MB held
   twice in episode 4 chapter 5, 155 in episode 5 chapter 1 (tools/gpu/q/twice.js). Now a picture whose bytes are the same, one for one, as those of one already asked for is not decoded again: its texture is given the first one's Source, and three keeps one copy on the chip for every texture of one Source
   that is drawn the same way (it counts them, and lets it go with the last). Only the pictures of one size and kind are ever compared, and only while the first one's picture is still open: one let go since (above) is decoded as ever. `?opt=onePicture:0` draws each from its own */
async function picsOnce(blob, opts, fresh) {
  const k = blob.size + ' ' + blob.type + ' ' + JSON.stringify(opts || 0), L = PICS.bySize.get(k) || [], mine = { blob, p: null };
  if (!L.length) { L.push(mine); PICS.bySize.set(k, L); return (mine.p = fresh()); }
  try { const b = new Uint8Array(await blob.arrayBuffer());
    for (const e of L.slice()) { if (!e.p) continue; const a = new Uint8Array(await e.blob.arrayBuffer()); let i = 0; while (i < b.length && a[i] === b[i]) i++; if (i < b.length) continue;
      const bmp = await e.p; if (bmp.width > 0) { PICS.twice++; return bmp; } } } catch { /* (could not be compared: decoded as ever) */ }
  L.push(mine); return (mine.p = fresh());
}
"""),
("    let S = PICS.parsed.get(t.source); if (!S) PICS.parsed.set(t.source, S = new Set()); S.add(t); } });\n",
 "    if (OPT.onePicture) { const rec = PICS.rec.get(t.image); if (!rec.src || rec.src.data !== t.image) rec.src = t.source; else if (rec.src !== t.source) { t.source = rec.src; PICS.shared++; } }      // (the same picture as another file's: that one's Source)\n    let S = PICS.parsed.get(t.source); if (!S) PICS.parsed.set(t.source, S = new Set()); S.add(t); } });\n"),
("  for (const src of PICS.freed) delete src.__picsRec;\n  PICS.freed.clear();\n","  for (const src of PICS.freed) delete src.__picsRec;\n  PICS.freed.clear(); PICS.bySize.clear();\n"),
("hits: 0, hitWhere: [], copies: 0 };","hits: 0, hitWhere: [], copies: 0, bySize: new Map(), twice: 0, shared: 0 };"),
("const OPT = { ","const OPT = { onePicture: true, "),
])
