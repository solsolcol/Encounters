# THE HELL NOTE'S PICTURE READ BACK ONCE, AS THE PAGE OPENS, AND KEPT (every chapter). python3 -I note.py <tree/>
import sys
R = sys.argv[1]; p = R + 'src/main.js'; s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s; assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("""function noiseInto(ctx, s, amt, alpha = 1) {
  const img = ctx.getImageData(0, 0, s, s), d = img.data;
""", """function noiseInto(ctx, s, amt, alpha = 1, img = ctx.getImageData(0, 0, s, s)) {
  const d = img.data;
""")
rep("""// --- hell note paper: pale yellow with red print bands
function makeHellNote() {
  const s = 256, [c, ctx] = cnv(s);
""", """// --- hell note paper: pale yellow with red print bands
/* (v35.0, 25 Dec 2026: the wait before a chapter) ITS PICTURE WITHOUT THE GRAIN IS READ BACK ONCE, AS THE PAGE OPENS, AND KEPT. A canvas lives on the graphics chip; asked for its points the page stands still until the chip has done all that was queued before (pictures sent, programs made, the last chapter's frames), and every chapter
   makes this note in the first lines of its build: up to nine tenths of build() where the chip is busy. Read here, before the world's own drawing begins, there is nothing to wait for; every later note is these points with a grain of its own, the same numbers as ever. (tools/probes/readback.mjs times every reading back) */
let noteBase = null;
function hellNoteBase() {
  if (noteBase) return noteBase;
  const s = 256, [, ctx] = cnv(s);
""")
rep("""  ctx.strokeRect(s * 0.03, s * 0.03, s * 0.94, s * 0.94);
  noiseInto(ctx, s, 26);
  const t = new THREE.CanvasTexture(c);
""", """  ctx.strokeRect(s * 0.03, s * 0.03, s * 0.94, s * 0.94);
  return noteBase = ctx.getImageData(0, 0, s, s);
}
hellNoteBase();
function makeHellNote() {
  const s = 256, [c, ctx] = cnv(s);
  noiseInto(ctx, s, 26, 1, new ImageData(new Uint8ClampedArray(hellNoteBase().data), s, s));
  const t = new THREE.CanvasTexture(c);
""")
open(p, 'w', encoding='utf-8').write(s); print('src/main.js: the note')
