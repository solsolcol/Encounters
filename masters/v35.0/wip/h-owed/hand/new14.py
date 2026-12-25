# new14.py · writes hand/14-double-tap.patch (and the parcel 14+15+16) from the tree as it stands
import difflib
K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/'; R='/home/user/Encounters/'
s=open(R+'src/main.js',encoding='utf-8').read(); t=s
def rep(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:90]); t=t.replace(a,b)
rep("""  const kind = el.dataset.kind, key = el.dataset.key;
  ptr = { kind, key, x: e.clientX, y: e.clientY, moved: false, hadHeld: !!inv.held };
  if (!inv.held && slotGet(kind, key)) invInfoPaint(slotGet(kind, key));
  inv.sel = { kind, key };
}
function invPointerMove(e) {
""","""  const kind = el.dataset.kind, key = el.dataset.key;
  ptr = { kind, key, x: e.clientX, y: e.clientY, moved: false, hadHeld: !!inv.held, el, finger: e.pointerType !== 'mouse' };
  invRun++;                                        // (rows still running on from the last push stop under the finger)
  if (!inv.held && slotGet(kind, key)) invInfoPaint(slotGet(kind, key));
  inv.sel = { kind, key };
  /* held still a quarter of a second where the rows scroll, the thing is in his hand, wherever the finger goes next */
  const p = ptr;
  if (p.finger && !inv.held && slotGet(kind, key)) setTimeout(() => {
    if (ptr !== p || p.moved || p.pan || inv.held || !inv.open || !invScroller(p.el)) return;
    p.hold = true; invLift(kind, key); invPointerMove({ clientX: p.lx ?? p.x, clientY: p.ly ?? p.y });
  }, 250);
}
/* THE ROWS UNDER A FINGER (v34.0, 24 Dec 2026). A finger's drag of a thing in the bag died at its second move, on every
   phone page: the rows stand in a box that may scroll, the browser took the drag for a scroll, and the thing hung in the
   air, lifted, until the next tap. So a box that holds a thing keeps its finger (shell.html, touch-action), and where the
   rows really have more than they show it is told here which was meant, by the finger's first 12 px: more up or down than
   sideways, the rows go with it and nothing is lifted; anything else, or a press held still a quarter of a second, lifts
   the thing. Where there is nothing to scroll every drag lifts, as it always meant to */
function invScroller(el) { for (let b = el && el.parentElement; b && b !== invEl(); b = b.parentElement) if (b.scrollHeight > b.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(b).overflowY)) return b; return null; }
let invRun = 0;
function invRunOn(q) {                             // let go in the middle of a push, the rows run on a little
  let t = performance.now(), v = t - q.at < 90 ? Math.max(-3, Math.min(3, q.v)) : 0; if (Math.abs(v) < 0.15) return;
  const run = ++invRun, go = () => { if (run !== invRun || !inv.open) return; const now = performance.now(), d = Math.min(50, now - t); t = now; q.box.scrollTop += v * d; v *= Math.exp(-d / 220); if (Math.abs(v) > 0.02) requestAnimationFrame(go); };
  requestAnimationFrame(go);
}
function invPointerMove(e) {
  if (ptr) {
    ptr.lx = e.clientX; ptr.ly = e.clientY; const q = ptr.pan, now = performance.now();
    if (q) { q.box.scrollTop = q.top + q.y - e.clientY; if (now > q.at) { q.v = 0.5 * q.v + 0.5 * (q.ly - e.clientY) / (now - q.at); q.at = now; q.ly = e.clientY; } return; }
    if (ptr.finger && !ptr.moved && !ptr.hold && slotGet(ptr.kind, ptr.key)) {
      const box = ptr.box === undefined ? (ptr.box = invScroller(ptr.el)) : ptr.box, dx = Math.abs(e.clientX - ptr.x), dy = Math.abs(e.clientY - ptr.y);
      if (box && Math.hypot(dx, dy) < 12) return;  // not told yet which it is
      if (box && dy > dx) { ptr.pan = { box, top: box.scrollTop, y: e.clientY, ly: e.clientY, at: now, v: 0 }; return; }
    }
  }
""")
rep("""  const p = ptr; ptr = null;
  if (p.moved) {                                   // dragged: drop where released""","""  const p = ptr; ptr = null;
  if (p.pan) { tapTwice = performance.now(); invRunOn(p.pan); return; }   // the rows were pushed: nothing is lifted, nothing dropped, and the click that may follow is nobody's
  if (p.moved) {                                   // dragged: drop where released""")
rep("""if (p.moved && inv.held && !p.hadHeld) invCancel(); });""","""if ((p.moved || p.hold) && inv.held && !p.hadHeld) invCancel(); });""")
rep("""invEl()?.addEventListener('click', e => {
  // v14.6:""", """invEl()?.addEventListener('click', e => {
  if (performance.now() - tapTwice < 300) return;   // (the click that ends a double tap falls on whatever has come under the finger: it is nobody's)
  // v14.6:""")
rep("""invEl()?.addEventListener('dblclick', e => {
""", """invEl()?.addEventListener('dblclick', e => {
  if (performance.now() - tapTwice < 300) return;   // (the pair of presses has done it already)
""")
rep("""// double tap on a phone, where dblclick is unreliable
let lastTap = 0, lastTapKey = '';
invEl()?.addEventListener('pointerup', e => {
  const el = e.target.closest?.('.slot'); if (!el) return;
  const k = el.dataset.kind + el.dataset.key, now = performance.now();
  if (k === lastTapKey && now - lastTap < 330) { invQuickMove(el.dataset.kind, el.dataset.key); lastTap = 0; }
  else { lastTap = now; lastTapKey = k; }
});
""", """/* double tap on a phone, where dblclick is unreliable.
   (v34.0, 24 Dec 2026, found by the exam's real finger) THE SECOND TAP IS KNOWN BY ITS PLACE, not by the box it lands on:
   the first tap opens the thing's description, and that pushes the whole window up under the finger: by 70 px on a page
   of 390 x 844, 61 at 412 x 915, 35 at 768 x 1024 and on a 1080p screen, where a box is 54 or 64. So "double-tap to equip"
   laid the amulet in the box BELOW it instead of putting it on. Two taps within the time, and within half a box of each
   other or on the one box, are one double tap on what the FIRST one PRESSED (`ptr`, still standing here: the window's own
   pointerup comes after this one. A mouse is let go over whatever has come under it by then) */
let lastTap = 0, lastTapOn = null, tapTwice = -1e9;
invEl()?.addEventListener('pointerup', e => {
  const now = performance.now(), q = lastTapOn, on = ptr;
  if (q && !(on && on.pan) && now - lastTap < (e.pointerType === 'mouse' ? 500 : 330)
      && (Math.hypot(e.clientX - q.x, e.clientY - q.y) < 28 || (on && on.kind === q.kind && on.key === q.key))) {
    lastTapOn = null; tapTwice = now; ptr = null; inv.sel = { kind: q.kind, key: q.key };
    invQuickMove(q.kind, q.key);
    if (inv.held) invCancel();                      // (a thing that goes nowhere by a double tap is put back, as it was)
    return;
  }
  const tap = on && !on.pan && Math.hypot(e.clientX - on.x, e.clientY - on.y) <= 28;   // (the end of a drag, or of a push of the rows, is no tap)
  lastTap = now; lastTapOn = tap ? { kind: on.kind, key: on.key, x: e.clientX, y: e.clientY } : null;
});
""")
d=''.join(difflib.unified_diff(s.splitlines(True),t.splitlines(True),'a/src/main.js','b/src/main.js'))
h=open(R+'shell.html',encoding='utf-8').read(); a="""  transition:border-color .14s,background .14s,transform .1s}
.slot:hover,.slot:focus-visible{"""
assert h.count(a)==1
g=h.replace(a,"""  transition:border-color .14s,background .14s,transform .1s}
/* (v34.0, 24 Dec 2026, found by the exam's real finger) A FINGER ON A THING IS THE BAG'S OWN: it carries the thing, or pushes the rows where they have more than they show (main.js invPointerMove tells which was meant). Left to the browser, a drag was
   taken for a scroll at its second move, on every phone page, and the thing hung in the air until the next tap. A finger on an empty box, or between the boxes, is the browser's as it was */
.slot[data-item]{touch-action:none}
.slot:hover,.slot:focus-visible{""")
d+=''.join(difflib.unified_diff(h.splitlines(True),g.splitlines(True),'a/shell.html','b/shell.html'))
open(K+'hand/14-double-tap.patch','w',encoding='utf-8').write(d)
open(K+'hand/main14.js','w',encoding='utf-8').write(t)
P=lambda f: open(K+f,encoding='utf-8').read()
open(K+'hand/14-15-16-parcel.patch','w',encoding='utf-8').write(d+P('hand/15-first-confirm.patch')+P('hand/16-late-not-never.patch'))
open(K+'exam/exam-and-all.patch','w',encoding='utf-8').write(P('exam/exam-tools.patch')+P('hand/14-15-16-parcel.patch'))
print('written')
