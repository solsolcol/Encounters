#!/usr/bin/env python3
"""Episode 5 chapter 2 (e5c2.js), assembled: masters/v30.0/assemble.py (from masters/v29.0/assemble.py)

The chapter is written as parts (masters/v30.0/parts/*.js, joined in NAME ORDER) and its words as one script
(masters/v30.0/script/lines.json). The output is src/chapters/e5/e5c2.js, which is never edited by hand. Run it from
the repo root:

    python3 -I masters/v30.0/assemble.py              (add --check to assemble and test without writing)
    python3 -I masters/v30.0/assemble.py --out FILE   (write somewhere else: a scratch copy to try)

FROM CP1.4 ON, src/chapters/e5/e5c2.js IS WRITTEN BY THE COORDINATOR ONLY (tools/asmhead.sh, at each integration, from
HEAD's committed parts): a piece assembles into its own scratch with --out, builds with ENC_CHAPTER_FROM, and commits
only its own parts (docs/V30.0-E5C2-BUILD.md 2 and 6).

WHERE A PART LANDS (name order), and whose it is (docs/V30.0-E5C2-BUILD.md 6). WORDS began every one of them as a
working stub (the tracker's M1); each is handed on as its piece starts, and nobody edits another piece's part:
    a_head.js     the file's top: the looks, the lines' tables (the //@@LINES marker), tl(), the chapter's data     WORDS (its
                  data: the decision, the words, the orders' words), then PLAY (the data's play numbers)
    b_world.js    opens build(ctx): the machinery copied from chapter 1, then the places (stand-in shells)         WORLD
    c_cast.js     Grandmaster Pho's laws (copied), the cast (Pho in Thailand, Darren), where each phase puts them   PLAY (CAST's
                  bodies land in it by key)
    c_play.js     the story's phases, its orders, the tug of war, the things he presses, the decision              PLAY
    c_yfilm.js    the films' machinery (copied: holds, fits, tilts) and the films' pictures                         FILMS
    d_play.js     the frame, the stage handed to the engine; closes build()                                        PLAY
    y_endings.js  the four endings' clocks and cues                                                               FILMS
    z_tail.js     the films' clocks and cues (the opening, the call, the teaching), the registration              FILMS
(a piece that needs a part of its own adds it in its own name, c_yfilm2.js, y_end2.js: joined in name order.)

TWO MARKERS, each a whole line of a part:

    //@@LINES
        replaced by the SECS, LINES, SAID, CHANTS (none in this chapter), VOICED and WHO tables, written from lines.json: every line's length (its
        MEASURED `secs` where the row carries one, else PROVISIONAL: its words / the file's pace, 2.3 a second), its
        speaker, its place and its words. The words have ONE copy, lines.json.
    //@@COPY a-b :: <how line a begins>
        replaced by lines a..b (1-based, inclusive) of src/chapters/e5/e5c1.js as pinned below (chapters are COPIED,
        not bundled: v6.11). e5c1.js is itself generated: it carries episode 4's people machinery and Grandmaster Pho's
        laws as chapter 1 mended them, and chapter 1's films' machinery. A part copies only by this marker: never a
        function reached across files.

Then EDITS, each an exact string that must occur exactly once in the assembled text (v14.1: unique strings, never
line ranges).

IT REFUSES TO WRITE when: the copied chapter has changed under a pinned range (its sha1); a marker's range is bad or its
first line does not begin as the marker says; an edit does not match exactly once; the script is not sound (a key
twice or not of this chapter's shape, an unknown speaker or place, an empty line, an abbreviated title, a word only a
monk may say, his name written "Pho" in a line with no `say` giving "Puu", a chant without its captions); a card line
and its choice's `say` differ; the assembled file names, in quotes, a sound that is not this chapter's (build.py would
read that as the chapter asking for it, and the sound would leave its own chapter's pack for the shared one: v27.0);
or the assembled file fails `node --check` or any of the build's static scans (tools/probes/usebefore.mjs,
undefscan.mjs, dupfuncs.mjs): a chapter file in src/chapters is in everyone's build the moment it exists.
"""
import hashlib, json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
KEY = 'e5c2'
OUT = os.path.join(ROOT, 'src/chapters/e5/e5c2.js')
PARTS_DIR = os.path.join(HERE, 'parts')
SCRIPT = os.path.join(HERE, 'script', 'lines.json')
AUDIO = os.path.join(ROOT, 'assets', 'audio')
OWN_FX = 'u52'                                       # this chapter's effects, beds and music are named u52... (the build tracker's 3)
NUM = '52'                                           # its voice lines: <speaker>52<id>
KEY_RE = re.compile(r'^(ph|zv|dr|am)52[A-Za-z0-9]+$')  # ph52 Grandmaster Pho, zv52 Master Zavier, dr52 Darren, am52 the amulet's maker
# (a sound of another chapter this one cues on purpose, declared: none yet. Plan 11's `u5murmur3`, his own trance murmur of
#  episode 4 chapter 5, is to be REUSED under Grandmaster Pho's (declared, v17.4); SOUND decides how: a copy under this
#  chapter's own name keeps chapter 5's pack its own (v7.1), and is the way chapter 1 took for its vision's sounds)
REUSED_SOUNDS = set()

# (v30.0, 7 Dec 2026, R91) copied from a FROZEN copy (pinned/), its bytes exactly the chapter's at the sha1 below, as v29.1
# did for chapters 1 and 2: the chapter before may change (its lesson card did) without moving a copied line under this one
# the chapter a //@@COPY marker copies from, pinned
COPY_FROM = {
    'COPY': ('masters/v30.0/pinned/e5c1.js', 'f4b285de092498dbfc2404dcdc905e5294918aa3'),   # episode 5 chapter 1 as at 6 Dec 2026 (v29.1's tree and R50's F1: its world hook's test, lines 4942-4943, outside every range copied here)
}

# (old, new): each `old` must occur exactly once in the assembled text
EDITS = [
    # (25 Dec 2026, the older chapters' wait) A BODY'S OWN PLACE TURNED ROUND ONCE, NOT ONCE A POINT, where a person's skin is read to seat him and to lay his hands: the very same matrix, so the very same numbers
    (r"""          const ys = [], feet = [];
          for (const q of skins) {""", r"""          const ys = [], feet = []; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();      // (25 Dec 2026: his own place turned round once, not once a point: the same each time)
          for (const q of skins) {"""),
    (r"""else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld); P.group.worldToLocal(_pv); ys.push(_pv.y);""", r"""else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld).applyMatrix4(gInv); ys.push(_pv.y);"""),
    (r"""      const under = [], feet = { Left: [], Right: [] };
""", r"""      const under = [], feet = { Left: [], Right: [] }; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
"""),
    (r"""< 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);
          if (w.U >= 0.5)""", r"""< 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);
          if (w.U >= 0.5)"""),
    (r"""LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity;
""", r"""LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
"""),
    (r"""          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);
          { const k = vk(""", r"""          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);
          { const k = vk("""),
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
     """        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS52[key] && TWINS52[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3"""),
    ("""        const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1;""",
     """        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;"""),
    ("""sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        mine++;""", """sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;"""),
    # (the people machinery copied from chapter 1) a body drawn without mipmaps: this chapter's own (p52...), chapter 1's,
    # and its stand-ins' as their own chapters drew them (p5 of episode 4 chapter 5, p4 of chapter 4)
    ("const NOMIP = /^p(51|5|4)/;", "const NOMIP = /^p(52|51|5|4)/;"),
    # (the films' machinery copied from chapter 1) its console's name, and this chapter's own looks: Grandmaster Pho's look D
    # unlit at the level each look asks (chapter 5's R33 measure: night 0.55, the evening 0.7, dusk 0.8, day 1)
    ("console.warn('e5c1 film: the hold of shot", "console.warn('e5c2 film: the hold of shot"),
    ("console.error('e5c1: a film\\'s camera keys run backwards", "console.error('e5c2: a film\\'s camera keys run backwards"),
    ("const PHO_LEVEL1 = { BLUE: 0.8, LAMP: 0.7, HOME: 0.55, NIGHT: 0.55, DAWN: 1 };",
     "const PHO_LEVEL1 = { CAFE: 0.7, STREET: 0.6, THAI: 0.6, LANE: 0.55, FIRST: 0.85 };"),
    ("kit.daylight(PRESETS[name] || LAMP, secs); } }", "kit.daylight(PRESETS[name] || CAFE, secs); } }"),
    # (build 5) the head damp's bones named by the person where its rig names them otherwise (Darren's Meshy rig: Spine, the
    # one under his neck, then neck and Head; a Mixamo rig's Spine2, Neck, Head as before, unchanged for everyone else)
    ("for (const nm of ['Spine2', 'Neck', 'Head']) { const re = new RegExp('^(mixamorig:?)?' + nm + '$');",
     "for (const nm of (P.o.hdBones || ['Spine2', 'Neck', 'Head'])) { const re = new RegExp('^(mixamorig:?)?' + nm + '$');"),
    # (v34.0, 24 Dec 2026: Darren's face on the expression engine, c_zface.js; the finale's own three edits of the same copied machinery) a fuller body's pieces keep their movements' names and what
    # the file says of the head; a face large enough to be read is always the full body's (R167); and which cut a film stands in, so that eyes are there already after one
    ("const mesh = new THREE.SkinnedMesh(sm.geometry, mat);",
     "const mesh = new THREE.SkinnedMesh(sm.geometry, mat); if (sm.morphTargetDictionary) { mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }"),
    ("showLevel(P, P.force != null ? P.force : levelFor(P.lvNow < 0 ? 3 : P.lvNow, d, P.lv[0] ? 0 : 1)); }",
     "showLevel(P, P.force != null ? P.force : faceFull(P, d) ? 0 : levelFor(P.lvNow < 0 ? 3 : P.lvNow, d, P.lv[0] ? 0 : 1)); }"),
    ("let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;\n      const nar = isNarrow(), A = f1Shape(K[i], nar), B = f1Shape(K[i + 1], nar);",
     "let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;\n      { let s = i; while (s > 0 && !K[s].cut) s--; F1.seg = s; }\n      const nar = isNarrow(), A = f1Shape(K[i], nar), B = f1Shape(K[i + 1], nar);"),
]

AT = ['open', 'close', 'turn', 'safe', 'tug', 'call', 'teach', 'sit', 'ask', 'endA', 'endB', 'endC', 'endD', 'card']   # (build 13: close, turn and ask, the new beats' places)
ABBREV = re.compile(r'\bL\.?P\b\.?')                  # chaptertest's own test (v21.8): a title's letters
SCANS = ['tools/probes/usebefore.mjs', 'tools/probes/undefscan.mjs', 'tools/probes/dupfuncs.mjs']


def die(msg):
    sys.exit('assemble: ' + msg)


def words_of(text):
    return len(text.split())


def read_script():
    S = json.load(open(SCRIPT, encoding='utf-8'))
    pace, speakers, rows = float(S['pace']), S['speakers'], S['lines']
    seen = {}
    for r in rows:
        k = r.get('key', '')
        if not KEY_RE.match(k): die('lines.json: a key that is not this chapter\'s shape: %r' % k)
        if not k.startswith(r.get('who', '?') + NUM): die('lines.json: %s is not keyed by its speaker %r' % (k, r.get('who')))
        if k in seen: die('lines.json: the key %s is there twice' % k)
        seen[k] = r
        if r.get('who') not in speakers: die('lines.json: %s names an unknown speaker %r' % (k, r.get('who')))
        if r.get('at') not in AT: die('lines.json: %s is at %r, which is not a place of this chapter (%s)' % (k, r.get('at'), ', '.join(AT)))
        t = r.get('text', '')
        if not isinstance(t, str) or not t.strip() or '???' in t: die('lines.json: %s has no words' % k)
        if not str(r.get('where', '')).strip(): die('lines.json: %s does not say where it plays' % k)
        for said in (t, r.get('say', '')):
            if ABBREV.search(said): die('lines.json: %s abbreviates a title (%r): a voice says it in full (v21.8)' % (k, ABBREV.search(said).group(0)))
            if re.search(r'anumodan', said, re.I): die('lines.json: %s says anumodana: only a monk says it (v24.25)' % k)
        if re.search(r'\bPho\b', t) and 'Puu' not in r.get('say', ''):
            die('lines.json: %s says his name: give the voice "Puu" in `say` (it is written Pho and said Puu)' % k)
        if 'secs' in r and not (isinstance(r['secs'], (int, float)) and r['secs'] > 0): die('lines.json: %s has a length that is not one' % k)
        if 'pace' in r and not (isinstance(r['pace'], (int, float)) and r['pace'] > 0): die('lines.json: %s has a pace that is not one' % k)
        if 'draft' in r: die('lines.json: %s carries a draft mark: this chapter has none' % k)
        if r.get('chant'):
            C = r.get('captions')
            if not (isinstance(C, list) and C and all(isinstance(c, list) and len(c) == 2 and all(isinstance(x, str) and x.strip() for x in c) for c in C)):
                die('lines.json: the chant %s has no captions ([the Pali as chanted, its meaning], each a caption: v21.31)' % k)
            if not str(r.get('source', '')).strip(): die('lines.json: the chant %s does not say where its words are from' % k)
        elif 'captions' in r: die('lines.json: %s has captions but is not a chant' % k)
    for r in rows:
        s = r.get('same')
        if s and s not in seen: die('lines.json: %s is the same as %r, which is no line' % (r['key'], s))
    return pace, speakers, rows


def lines_block(pace, speakers, rows):
    """the SECS, LINES, SAID, CHANTS, VOICED and WHO tables, as the lines of the chapter file"""
    secs = lambda r: (round(float(r['secs']), 2) if 'secs' in r else round(words_of(r['text']) / float(r.get('pace', pace)), 2))
    measured = sum(1 for r in rows if 'secs' in r)
    q = lambda s: "'" + s + "'"
    out = []
    out.append('  /* LINES BEGIN: written by masters/v30.0/assemble.py from masters/v30.0/script/lines.json (edit that file and')
    out.append('     assemble again: never this block). EVERY LINE THE CHAPTER SPEAKS: its length, its speaker, its place, its words. */')
    out.append('  /* every line\'s length. PROVISIONAL unless its row in lines.json carries a measured `secs`: a provisional length is')
    out.append('     the line\'s words / %s a second (a chant\'s at its own pace), and is REPLACED by the take\'s measured length when the' % ('%g' % pace))
    out.append('     line is voiced (the queue books its window by it and every film\'s times are built from it, so a measured take moves')
    out.append('     what follows it: v5.15). The names are QUOTED on purpose: build.py gives a sound to a chapter\'s own pack only when the')
    out.append('     chapter names it in quotes (v21.1). */')
    out.append('  const SECS = {      // %d of %d MEASURED from their takes; the other %d PROVISIONAL (words / %s s)' % (measured, len(rows), len(rows) - measured, '%g' % pace))
    for who in speakers:
        mine = [r for r in rows if r['who'] == who]
        if not mine: continue
        out.append('    /* %s */' % speakers[who]['name'])
        line = '   '
        for r in mine:
            item = ' %s: %s,' % (q(r['key']), ('%.2f' % secs(r)).rstrip('0').rstrip('.'))
            if len(line) + len(item) > 116: out.append(line); line = '   '
            line += item
        out.append(line)
    out[-1] = out[-1].rstrip(',')
    out.append('  };')
    out.append('  /* every line\'s words: key: [who, where in the chapter, the words exactly as said] */')
    out.append('  const LINES = {')
    for i, r in enumerate(rows):
        tail = '' if i == len(rows) - 1 else ','
        out.append('    %s: [%s, %s, %s]%s' % (q(r['key']), q(r['who']), q(r['at']), json.dumps(r['text'], ensure_ascii=False), tail))
    out.append('  };')
    out.append('  /* which lines each place says, in the script\'s order (a film\'s builder reads its lines from here) */')
    out.append('  const SAID = {')
    used = [a for a in AT if any(r['at'] == a for r in rows)]
    for i, a in enumerate(used):
        keys = [q(r['key']) for r in rows if r['at'] == a]
        out.append('    %s: [%s]%s' % (a, ', '.join(keys), '' if i == len(used) - 1 else ','))
    out.append('  };')
    out.append('  /* THE CHANTS\' CAPTIONS (the plan\'s 11.6; v21.31): each chant\'s lines as [the Pali as chanted, its meaning], in order.')
    out.append('     Timed on the take\'s breaths from the line\'s own start once it is voiced (kit.captions, the thirtieth seam) */')
    out.append('  const CHANTS = {')
    ch = [r for r in rows if r.get('chant')]
    for i, r in enumerate(ch):
        out.append('    %s: [' % q(r['key']))
        for j, (p, m) in enumerate(r['captions']):
            out.append('      [%s, %s]%s' % (json.dumps(p, ensure_ascii=False), json.dumps(m, ensure_ascii=False), '' if j == len(r['captions']) - 1 else ','))
        out.append('    ]%s' % ('' if i == len(ch) - 1 else ','))
    out.append('  };')
    out.append('  /* the lines whose takes have landed and been measured (their rows carry `secs`): a line not in it has no take yet,')
    out.append('     and the play shows its words at once rather than wait for a sound that will not come (c_play.js sayLine) */')
    vo = [q(r['key']) for r in rows if 'secs' in r]
    out.append('  const VOICED = new Set([%s]);' % ', '.join(vo))
    out.append('  /* who speaks, as a caption names them (a line whose take has not landed is shown, not lost) */')
    out.append('  const WHO = { %s };' % ', '.join('%s: %s' % (w, json.dumps(speakers[w]['name'].split(',')[0].split(' (')[0], ensure_ascii=False)) for w in speakers))
    out.append('  /* LINES END */')
    return out


def assemble(skip):
    pace, speakers, rows = read_script()
    srcs = {}

    def source(kind):
        if kind not in srcs:
            rel, pin = COPY_FROM[kind]
            text = open(os.path.join(ROOT, rel), encoding='utf-8').read()
            got = hashlib.sha1(text.encode('utf-8')).hexdigest()
            if pin is None: die('//@@%s is used but %s is not pinned: pin its sha1 (%s) in COPY_FROM first' % (kind, rel, got))
            if got != pin: die('%s has changed (sha1 %s, pinned %s): check every //@@%s range against it, then re-pin' % (rel, got, pin, kind))
            srcs[kind] = (rel, text.split('\n'))
        return srcs[kind]

    parts = sorted(f for f in os.listdir(PARTS_DIR) if f.endswith('.js') and f not in skip)
    out, lined = [], 0
    for name in parts:
        for ln in open(os.path.join(PARTS_DIR, name), encoding='utf-8').read().split('\n'):
            if ln == '//@@LINES':
                out.extend(lines_block(pace, speakers, rows)); lined += 1; continue
            m = re.match(r'^//@@(COPY) (\d+)-(\d+) :: (.+)$', ln)
            if not m:
                if ln.startswith('//@@'): die('%s: a marker that is not understood: %s' % (name, ln))
                out.append(ln); continue
            kind, a, b, head = m.group(1), int(m.group(2)), int(m.group(3)), m.group(4)
            rel, lines = source(kind)
            if not (1 <= a <= b <= len(lines)): die('%s: bad range %d-%d' % (name, a, b))
            if not lines[a - 1].lstrip().startswith(head):
                die('%s: line %d of %s begins %r, not %r' % (name, a, rel, lines[a - 1].lstrip()[:60], head))
            out.extend(lines[a - 1:b])
        if out and out[-1] == '': out.pop()            # a part's own last newline
    if lined != 1: die('the //@@LINES marker must stand exactly once in the parts (found %d)' % lined)
    text = '\n'.join(out) + '\n'
    for old, new in EDITS:
        n = text.count(old)
        if n != 1: die('an edit matches %d times, not once: %r' % (n, old[:80]))
        text = text.replace(old, new)

    # the card lines and the choices' own `say` are one sentence in two places (the sheet edits the chapter's; the voice
    # says the script's): held together here
    for r in rows:
        if r['at'] != 'card': continue
        want = "say: '%s'" % r['text'].replace("'", '’')
        if text.count(want) != 1: die('the card line %s and its choice\'s `say` differ: the chapter must carry %s' % (r['key'], want))

    # a quoted name that is some OTHER chapter's sound: build.py would count this chapter as asking for it (v27.0)
    # (27 Nov 2026: a line's phone copy, `phone` in the script, is the chapter's own sound too: Pho on the speaker)
    own = {r['key'] for r in rows} | {r['phone'] for r in rows if r.get('phone')} | REUSED_SOUNDS
    # (4 Dec 2026: this chapter's phone copies are listed in masters/v30.0/voices/phone.json, each a line's key + 'tel',
    #  Pho, Darren and the maker heard through a phone's speaker: the chapter's own sounds as much as the lines themselves)
    PHONE = os.path.join(HERE, 'voices', 'phone.json')
    if os.path.isfile(PHONE): own |= {k + 'tel' for k in json.load(open(PHONE, encoding='utf-8'))}
    if os.path.isdir(AUDIO):
        theirs = sorted(s[:-4] for s in os.listdir(AUDIO) if s.endswith('.mp3') and s[:-4] not in own and not s.startswith(OWN_FX)
                        and ("'%s'" % s[:-4]) in text)
        if theirs: die('the chapter names, in quotes, sounds that are not its own (rename, or declare the reuse and take them off this list): ' + ', '.join(theirs))
    return text, parts, rows


def node_check(text):
    """node --check and the build's own static scans, on the assembled text, before it is written"""
    d = tempfile.mkdtemp(prefix=KEY + '-')
    tmp = os.path.join(d, KEY + '.js')
    try:
        open(tmp, 'w', encoding='utf-8').write(text)
        try: r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
        except FileNotFoundError: die('node is not on the path: the assembled file cannot be checked, so it is not written')
        if r.returncode != 0: die('the assembled file fails node --check, and is not written:\n' + (r.stderr or r.stdout).replace(tmp, KEY + '.js'))
        for scan in SCANS:
            r = subprocess.run(['node', os.path.join(ROOT, scan), tmp], capture_output=True, text=True, cwd=ROOT)
            if r.returncode != 0: die('the assembled file fails %s, and is not written:\n%s' % (scan, ((r.stdout or '') + (r.stderr or '')).replace(tmp, KEY + '.js')[-4000:]))
    finally:
        try: os.unlink(tmp)
        except OSError: pass
        os.rmdir(d)


def main():
    args = sys.argv[1:]
    skip = set()
    while '--without' in args:
        i = args.index('--without'); skip.add(args[i + 1]); del args[i:i + 2]
    out = OUT
    if '--out' in args:
        i = args.index('--out'); out = os.path.abspath(args[i + 1]); del args[i:i + 2]
    text, parts, rows = assemble(skip)
    node_check(text)
    by = {}
    for r in rows: by[r['who']] = by.get(r['who'], 0) + 1
    say = '%d parts, %d lines of code, %d spoken lines (%s; %d measured, %d chants), sha1 %s' % (
        len(parts), text.count('\n'), len(rows), ', '.join('%s %d' % kv for kv in by.items()),
        sum(1 for r in rows if 'secs' in r), sum(1 for r in rows if r.get('chant')), hashlib.sha1(text.encode('utf-8')).hexdigest()[:12])
    if '--check' in args:
        print('ok: ' + say + ' (not written)'); return
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(text)
    os.replace(tmp, out)
    print('wrote %s: %s' % (os.path.relpath(out, ROOT), say))


if __name__ == '__main__':
    main()
