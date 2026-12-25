K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/tree/'
def edit(f, pairs):
    p=K+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('edited',f)

edit('shell.html', [
("""@media (min-height:560px){
  #inv .invPanel.winCompact{height:min(calc(94 * var(--pvh)),540px)}
""","""@media (min-height:560px){
  #inv .invPanel.winCompact{height:min(calc(94 * var(--pvh)),560px)}      /* (540 cut the last line of the longest words, the Yant Hah Taew's, through the middle in a window 600 px tall) */
"""),
("""  .invPanel.winCompact .invInfo .ivZoom{width:30px;height:30px;right:4px;bottom:4px} .invPanel.winCompact .invInfo .ivZoom svg{width:17px;height:17px}
}
.invClose{background:none""","""  .invPanel.winCompact .invInfo .ivZoom{width:30px;height:30px;right:4px;bottom:4px} .invPanel.winCompact .invInfo .ivZoom svg{width:17px;height:17px}
}
/* (24 Dec 2026, the bag tapped item by item on a phone turned sideways) THERE a picked item's words stand 8 px nearer the slots above them, which is a whole line more of them in sight: the torch's two lines were cut through the second. And where the browser
   keeps its thickest bars (a page 304 px tall) the item's picture is drawn small enough to stand whole over the fold, its glass at the top, where it was half under it */
@media (max-height:559.98px){ .invPanel.winCompact .invInfo{margin-top:4px;padding-top:4px} }
@media (max-height:330px){
  .invPanel.winCompact .invInfo .ivPane{width:50px;height:50px}
  .invPanel.winCompact .invInfo .ivZoom{top:2px;bottom:auto}
}
.invClose{background:none"""),
])

edit('src/main.js', [
("""  /* (more than a line of it out of sight: a button drawn a few pixels low while it waits to come in is not "more") */
  const more = !layer.classList.contains('hide') && sc.clientHeight > 0 && sc.scrollHeight - sc.clientHeight - air > 20 && sc.scrollTop + sc.clientHeight < sc.scrollHeight - air - 8;
""","""  /* (more than a line of it out of sight: a button drawn a few pixels low while it waits to come in is not "more") */
  const open = !layer.classList.contains('hide') && sc.clientHeight > 0;
  /* (24 Dec 2026: A LINE OF WORDS HALF SEEN IS SOMETHING. Where a box scrolls by design (--winOwn: a picked item's words in the bag's short form, the choice's long words beside its cards) what is under its fold is words, and "more than a line" let the LAST
     line be cut through its letters with nothing to say so: 7 px of the torch's on a page turned sideways, 14 of the Yant Hah Taew's in an 800 x 600 window. There the words themselves are asked: letters that end more than 3 px under the fold are more) */
  const more = open && ((sc.scrollHeight - sc.clientHeight - air > 20 && sc.scrollTop + sc.clientHeight < sc.scrollHeight - air - 8) || (sc !== layer && winWordsCut(sc) > 3));
"""),
("""function winMoreSet(sc, panel) {
  if (!sc) return;
""","""/* (how far the lowest letters in a box that scrolls by design end under its fold; nothing for any other box) */
function winWordsCut(sc) {
  if (getComputedStyle(sc).getPropertyValue('--winOwn').trim() !== '1') return 0;
  let low = -Infinity; const w = document.createTreeWalker(sc, NodeFilter.SHOW_TEXT), r = document.createRange();
  for (let n; (n = w.nextNode());) { if (!n.data.trim()) continue; r.selectNodeContents(n); for (const q of r.getClientRects()) if (q.width > 0 && q.height > 0) low = Math.max(low, q.bottom); }      // (words not laid out have no boxes)
  return low - sc.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(sc).borderBottomWidth) || 0);
}
function winMoreSet(sc, panel) {
  if (!sc) return;
"""),
("""    pivot.userData.r = Math.max(Math.hypot(s2.x, s2.z) / 2, s2.y / 2, 0.1);
""","""    pivot.userData.r = Math.max(Math.hypot(s2.x, s2.z) / 2, s2.y / 2, 0.1);
    pivot.userData.low = ivLow(pivot);
"""),
("""/* one frame of one item into the offscreen canvas; false when it cannot */
function ivRender(id, W, H, yawA, pitchA, k) {
""","""/* (24 Dec 2026: THE WHOLE OF IT IN ITS SMALL PICTURE, THE FOOT TOO. These views look at a thing from a little above (IV_TILT), which hangs the near edge of a wide foot lower than half the thing's height, all that the radius above knows of: the Phra Ngan's foot stood
   cut by the foot of its picture in every window. Its own points, tilted and turned all the way round, say how far up and down it reaches as the lens sees it (a point's two ends of a turn are the most and the least it ever reads). A thing that was whole
   already keeps its place to the last bit (null); a cut one is looked at from the middle of that reach, and from no further off than the reach needs) */
const IV_TILT = 0.34;
function ivLow(pivot) {
  const T = Math.tan(THREE.MathUtils.degToRad(IV_FOV / 2)), c = Math.cos(IV_TILT), s = Math.sin(IV_TILT), v = new THREE.Vector3(); let up = 0, dn = 0;
  pivot.traverse(o => { const P = o.isMesh && o.geometry && o.geometry.attributes.position; if (!P) return;
    for (let i = 0, st = Math.max(1, Math.floor(P.count / 40000)); i < P.count; i += st) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); const q = Math.hypot(v.x, v.z);
      for (const e of [q, -q]) { const Y = v.y * c - e * s, Z = v.y * s + e * c; up = Math.max(up, Y + Z * T); dn = Math.max(dn, Z * T - Y); } } });
  const stands = pivot.userData.r / Math.sin(THREE.MathUtils.degToRad(IV_FOV / 2)) * 1.02 * T;
  return Math.max(up, dn) <= stands ? null : { y: (up - dn) / 2, d: (up + dn) / 2 / T };
}
/* one frame of one item into the offscreen canvas; false when it cannot. `whole`: the small views and the bigger one's opening place, whose tilt ivLow answers for (the splash of a new item looks at it nearly level, and stays as it was) */
function ivRender(id, W, H, yawA, pitchA, k, whole) {
"""),
("""  const d = Math.max(fitH, fitW) * 1.02 * k;
  iv.cam.position.set(0, 0, d); iv.cam.lookAt(0, 0, 0);
""","""  const L = whole ? pivot.userData.low : null, d = Math.max(fitH, fitW, L ? L.d : 0) * 1.02 * k, ly = L ? L.y : 0;
  iv.cam.position.set(0, ly, d); iv.cam.lookAt(0, ly, 0);
"""),
("""function ivBlit(cv, id, yawA, pitchA, k, renderPx) {
""","""function ivBlit(cv, id, yawA, pitchA, k, renderPx, whole) {
"""),
("""  if (ivRender(id, RW, RH, yawA, pitchA, k)) {
    g.clearRect(0, 0, W, H);""","""  if (ivRender(id, RW, RH, yawA, pitchA, k, whole)) {
    g.clearRect(0, 0, W, H);"""),
("""    if (cv) ivBlit(cv, z.id, z.yaw, z.pitch, z.k, 0);
""","""    if (cv) ivBlit(cv, z.id, z.yaw, z.pitch, z.k, 0, true);
"""),
("""    ivBlit(cv, cv.dataset.iv, spin, 0.34, 1, 256);
""","""    ivBlit(cv, cv.dataset.iv, spin, IV_TILT, 1, 256, true);
"""),
])

edit('tools/hud/wincheck.js', [
("""      sc.below = Math.round(belowOf(sc.el, foot));
      if (sc.below > 20 && !sc.cue && sc.el.scrollTop + sc.el.clientHeight < sc.el.scrollHeight - 8) faults.push(""","""      sc.below = Math.round(belowOf(sc.el, foot));
      /* (24 Dec 2026: A LINE CUT THROUGH ITS LETTERS IS OUT OF SIGHT TOO. In a box that scrolls by design (--winOwn) what lies under the fold is words, and up to 20 px of them could be cut with nothing said and nothing found: 7 px of the torch's line on a sideways page, 14 of the Yant Hah Taew's at 800 x 600, seen in
         pictures. There the letters themselves are read, and 4 px is a fault) */
      if (own(sc.el) && !sc.cue && sc.below <= 20 && lettersUnder(sc.el, foot) > 4) faults.push({ kind: 'nocue', what: 'a line of words cut at the foot of a box that does not say so', by: Math.round(lettersUnder(sc.el, foot)), where: sc.what, box: R({ l: q.left, t: q.top, r: q.right, b: q.bottom }) });
      if (sc.below > 20 && !sc.cue && sc.el.scrollTop + sc.el.clientHeight < sc.el.scrollHeight - 8) faults.push("""),
("""    for (const sc of scrolls) {
      if (sc.hidden || !sc.el) continue;
      const q = sc.el.getBoundingClientRect(), foot""","""    const own = (el) => getComputedStyle(el).getPropertyValue('--winOwn').trim() === '1';
    const lettersUnder = (el, foot) => { let low = -Infinity; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), r = document.createRange(); for (let n; (n = w.nextNode());) { if (!n.data.trim()) continue; r.selectNodeContents(n); for (const b of r.getClientRects()) if (b.width > 0 && b.height > 0) low = Math.max(low, b.bottom); } return low - foot; };
    for (const sc of scrolls) {
      if (sc.hidden || !sc.el) continue;
      const q = sc.el.getBoundingClientRect(), foot"""),
("""      const real = mine.some((b) => belowOf(b.el, b.foot) > 8);
""","""      const real = mine.some((b) => belowOf(b.el, b.foot) > 8 || (own(b.el) && lettersUnder(b.el, b.foot) > 2));
"""),
])
