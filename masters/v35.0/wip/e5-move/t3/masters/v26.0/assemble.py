#!/usr/bin/env python3
"""Episode 4 chapter 3 (e4c3.js), assembled: masters/v26.0/assemble.py

The chapter is written as parts (masters/v26.0/parts/*.js, joined in name order). Chapters are COPIED, not bundled
(v6.11), so where this chapter wants a helper exactly as chapter 2 has it (one parse per asset, many of one model, the
fit of a shot to a phone), a part carries a marker

    //@@COPY a-b :: <how line a begins>

and the marker is replaced by lines a..b (1-based, inclusive) of src/chapters/e4/e4c2.js as it stands in the version
pinned below. Then a short list of EDITS, each an exact string that must occur exactly once in the assembled text (the
v14.1 rule for targeted edits: unique strings, never line ranges). The output is src/chapters/e4/e4c3.js, which is
never edited by hand. Run it from the repo root:

    python3 -I masters/v26.0/assemble.py            (add --check to assemble without writing)

It refuses to write if chapter 2 has changed under the pinned line numbers (its sha1), if a marker's range is bad or
its first line does not begin as the marker says, or if any edit does not match exactly once.
"""
import hashlib, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
# (v29.1, R112) copied from a FROZEN copy of chapter 2 as pinned below (masters/v26.0/pinned/e4c2.js, its bytes exactly
# those of src/chapters/e4/e4c2.js at v25.5), so chapter 2 itself may change (Pong on the floor, the Phra Ngan, the shop's
# last answer) without moving a single copied line under this chapter
SRC2 = os.path.join(ROOT, 'masters/v26.0/pinned/e4c2.js')
OUT = os.path.join(ROOT, 'src/chapters/e4/e4c3.js')
PARTS_DIR = os.path.join(os.path.dirname(__file__), 'parts')
E4C2_SHA1 = '58d1018748593e5642c0ccc61c76584f57194a2c'      # chapter 2 as of v25.5 (the audit's build)

# (old, new): each `old` must occur exactly once in the assembled text
EDITS = [
    # (25 Dec 2026, the finale's own four edits) THE SEAMS' TWINS FOUND ONCE, WHEN A FILE IS MADE, NOT AT EVERY LOADING: a_twins.js says what and why
    ("""    const twinMends = {};
    function mendTwins(key, root) {
      let n = 0;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return;
        const g = m.geometry, pa""",
     """    const twinMends = {}, twinFound = {}; let twinLog = null;      // (twinFound: what the search had to find in this session, for tools/twins.mjs: nothing, while the table holds every file)
    const twinPrint = (m, ...L) => { let h = 2166136261; const on = (x) => { h = Math.imul(h ^ x, 16777619); }; for (const a of L) { const A = a.array, b = new Uint8Array(A.buffer, A.byteOffset, A.byteLength), N = b.length & ~3; if (A.byteOffset & 3) for (let i = 0; i < N; i += 4) on(b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24); else { const w = new Uint32Array(A.buffer, A.byteOffset, N >> 2); for (let i = 0; i < w.length; i++) h = Math.imul(h ^ w[i], 16777619); } for (let i = N; i < b.length; i++) on(b[i]); on(a.count); } const B = m.skeleton ? m.skeleton.bones : []; for (const o of B) on(B.indexOf(o && o.parent)); return h >>> 0; };
    function mendTwins(key, root) {
      let n = 0, mk = -1;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return; mk++;
        const g = m.geometry, pa"""),
    ("""        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3""",
     """        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS43[key] && TWINS43[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3"""),
    ("""        const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1;""",
     """        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;"""),
    ("""sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        mine++;""", """sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;"""),
    # camAt's copy is not taken; the fit helpers call this chapter's own. Nothing to edit yet.
]


def main():
    src = open(SRC2, encoding='utf-8').read()
    got = hashlib.sha1(src.encode('utf-8')).hexdigest()
    if got != E4C2_SHA1:
        sys.exit('e4c2.js has changed (sha1 %s, pinned %s): check every //@@COPY range against it, then re-pin' % (got, E4C2_SHA1))
    lines = src.split('\n')
    parts = sorted(f for f in os.listdir(PARTS_DIR) if f.endswith('.js'))
    out = []
    for name in parts:
        for ln in open(os.path.join(PARTS_DIR, name), encoding='utf-8').read().split('\n'):
            m = re.match(r'^//@@COPY (\d+)-(\d+) :: (.+)$', ln)
            if not m:
                if ln.startswith('//@@'): sys.exit('%s: a marker that is not understood: %s' % (name, ln))
                out.append(ln); continue
            a, b, head = int(m.group(1)), int(m.group(2)), m.group(3)
            if not (1 <= a <= b <= len(lines)): sys.exit('%s: bad range %d-%d' % (name, a, b))
            if not lines[a - 1].lstrip().startswith(head):
                sys.exit('%s: line %d of e4c2.js begins %r, not %r' % (name, a, lines[a - 1].lstrip()[:60], head))
            out.extend(lines[a - 1:b])
        if out and out[-1] == '': out.pop()            # a part's own last newline
    text = '\n'.join(out) + '\n'
    for old, new in EDITS:
        n = text.count(old)
        if n != 1: sys.exit('an edit matches %d times, not once: %r' % (n, old[:80]))
        text = text.replace(old, new)
    if '--check' in sys.argv:
        print('ok: %d parts, %d lines (not written)' % (len(parts), text.count('\n'))); return
    open(OUT, 'w', encoding='utf-8').write(text)
    print('wrote %s: %d parts, %d lines, sha1 %s' % (os.path.relpath(OUT, ROOT), len(parts), text.count('\n'), hashlib.sha1(text.encode('utf-8')).hexdigest()[:12]))


if __name__ == '__main__':
    main()
