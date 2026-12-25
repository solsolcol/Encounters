# THE PICTURES PUT ON THE CHIP AS THEY COME, and a program asked one question for four (25 Dec 2026, DESK B). python3 -I picahead.py <tree/>
import sys
R = sys.argv[1]; rd = lambda p: open(R + p, encoding='utf-8').read()
def wr(p, s): open(R + p, 'w', encoding='utf-8').write(s); print(p)
def rep(s, a, b): assert s.count(a) == 1, (s.count(a), a[:100]); return s.replace(a, b)
s = rd('src/main.js')
s = rep(s, "async function warmWorld(items) {\n", r"""/* v35.0 · THE PICTURES PUT ON THE CHIP AS THEY COME (25 Dec 2026; the wait before a chapter). Every picture of a world went to the graphics chip in one go, after the last of them had landed: a sixth of the wait, the page standing while the chip took them one by one, where before that the chip had stood with nothing to do
   while the page read and built. Now, while a world still lands under its cover, each look at the gate hands over a few of those already standing in it, never more than the chip takes without the page waiting long. Only a picture out of a file: what a chapter draws itself is drawn over again as it likes until the end.
   WHAT STANDS ON THE CHIP IN THE END IS WHAT WOULD HAVE STOOD THERE: as the world is warmed each one sent ahead is held against what it was as it went, by three's own list of what makes it another picture to the chip: one changed since goes again; one that no longer stands in the world is taken off again (it would never have gone).
   `?opt=picAhead:0` sends them all at the end */
const UPA = { sent: new Map(), n: 0, again: 0, off: 0 };
const upaKey = (t) => [t.wrapS, t.wrapT, t.wrapR || 0, t.magFilter, t.minFilter, t.anisotropy, t.internalFormat, t.format, t.type, t.generateMipmaps, t.premultiplyAlpha, t.flipY, t.unpackAlignment, t.colorSpace, t.mipmaps ? t.mipmaps.length : 0].join();
function upaEach(fn) {      // (every texture on every material in the world and in his hands, once each)
  const ms = new Set(), ts = new Set(), take = (m) => { if (!m || ms.has(m)) return; ms.add(m); for (const k in m) { const t = m[k]; if (t && t.isTexture && !ts.has(t)) { ts.add(t); fn(t); } } };
  for (const r of [scene, vmScene]) r.traverse(o => { if (o.material) { if (Array.isArray(o.material)) o.material.forEach(take); else take(o.material); } });
  return ts;
}
function upAhead() {
  if (!OPT.picAhead || typeof ImageBitmap !== 'function') return;
  const t0 = performance.now(), L = []; upaEach(t => { if (t.image instanceof ImageBitmap && t.image.width > 0 && t.version > 0 && !t.isRenderTargetTexture && renderer.properties.get(t).__version !== t.version) L.push(t); });
  for (const t of L) { try { renderer.initTexture(t); } catch { return; } UPA.sent.set(t, { v: t.version, image: t.image, key: upaKey(t) }); UPA.n++; if (performance.now() - t0 > 40) return; }
}
function upaSettle() {
  if (!UPA.sent.size) return;
  const here = upaEach(() => {});
  for (const [t, w] of UPA.sent) {
    if (!here.has(t)) { t.dispose(); UPA.off++; }
    else if (t.version === w.v && (t.image !== w.image || upaKey(t) !== w.key)) { t.needsUpdate = true; UPA.again++; }
  }
  UPA.sent.clear();
}
async function warmWorld(items) {
""")
s = rep(s, "  try { up(renderer, scene); up(renderer, vmScene); } catch {}\n", "  try { upaSettle(); up(renderer, scene); up(renderer, vmScene); } catch {}\n")
a = "      load.classList.remove('hide');\n    }\n    setTimeout(gate, 180);"
s = rep(s, a, "      load.classList.remove('hide');\n    }\n    if (!warming && loadPending > 0) upAhead();\n    setTimeout(gate, 180);")
s = rep(s, "const OPT = { readAside: true,", "const OPT = { picAhead: true, readAside: true,")
s = rep(s, "window.__enc = { readAside: ", "window.__enc = { picAhead: () => ({ n: UPA.n, again: UPA.again, off: UPA.off, held: UPA.sent.size }), readAside: ")
wr('src/main.js', s)
p = rd('tools/patchthree.mjs')
O = """\t\t\tconst programInfoLog = gl.getProgramInfoLog( program ) || '';\\n\t\t\tconst vertexShaderInfoLog = gl.getShaderInfoLog( glVertexShader ) || '';\\n\t\t\tconst fragmentShaderInfoLog = gl.getShaderInfoLog( glFragmentShader ) || '';\\n""".replace('\t', '\\t')
N = """\t\t\t/* encounters v35.0 (tools/patchthree.mjs): a program that linked is asked that one thing, and only one that did not is asked why */\\n\t\t\tconst encLinked = gl.getProgramParameter( program, gl.LINK_STATUS ) !== false;\\n\t\t\tconst programInfoLog = encLinked ? '' : gl.getProgramInfoLog( program ) || '';\\n\t\t\tconst vertexShaderInfoLog = encLinked ? '' : gl.getShaderInfoLog( glVertexShader ) || '';\\n\t\t\tconst fragmentShaderInfoLog = encLinked ? '' : gl.getShaderInfoLog( glFragmentShader ) || '';\\n""".replace('\t', '\\t')
row = "  { what: 'a program that linked is asked that, and nothing more',\n    orig: \"" + O + "\",\n    ours: \"" + N + "\" },\n  { what: '... and is not asked it twice',\n    orig: \"\\t\\t\\tif ( gl.getProgramParameter( program, gl.LINK_STATUS ) === false ) {\\n\",\n    ours: \"\\t\\t\\tif ( encLinked === false ) {      // encounters v35.0 (tools/patchthree.mjs)\\n\" },\n"
p = rep(p, "const PATCHES = [\n", "const PATCHES = [\n" + row)
p = rep(p, "   `npm run build` runs it before esbuild bundles three.", "   v35.0 (25 Dec 2026, DESK B) · A PROGRAM ASKED ONE QUESTION FOR FOUR. The first time a program draws, three asks the chip for its log, for the logs of its two halves, and whether it linked: four questions, and the page stands still for each answer, some two hundred programs a chapter, all of it under the loading\n     word. A program that linked has nothing to tell: it is asked that first, and that alone. One that did not is asked everything, and says it on the console as ever. (What goes unsaid: the remarks some drivers make of a program that did link.)\n\n   `npm run build` runs it before esbuild bundles three.")
wr('tools/patchthree.mjs', p)
