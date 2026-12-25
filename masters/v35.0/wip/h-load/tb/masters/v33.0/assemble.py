#!/usr/bin/env python3
"""Episode 5 chapter 5 (e5c5.js), the season's finale, assembled: masters/v33.0/assemble.py (from masters/v32.0/assemble.py)

The chapter is written as parts (masters/v33.0/parts/*.js, joined in NAME ORDER) and its words as one script
(masters/v33.0/script/lines.json). The output is src/chapters/e5/e5c5.js, which is never edited by hand. Run it from
the repo root:

    python3 -I masters/v33.0/assemble.py              (add --check to assemble and test without writing)
    python3 -I masters/v33.0/assemble.py --out FILE   (write somewhere else: a scratch copy to try)

WHERE A PART LANDS (name order):
    a_head.js     the file's top: the looks, the lines' tables (the //@@LINES marker), tl(), the chapter's data
    a_sounds.js   the chapter's own sounds, named once
    b_world.js    opens build(ctx): the machinery copied from episode 5 chapter 1, then the hotel and its places
    c_cast.js     the people's machinery (copied), Cheryl, the clerk and the driver, where each phase puts them
    c_play.js     the story's phases, its orders, the night's moments, the things he presses, the decision
    c_yfilm.js    the films' machinery (copied: holds, fits, tilts) and the films' pictures
    d_play.js     the frame, the stage handed to the engine; closes build()
    y_endings.js  the four endings' clocks and cues
    z_tail.js     the films' clocks and cues (the arrival, the knock, the mirror), the registration

TWO MARKERS, each a whole line of a part:

    //@@LINES
        replaced by the SECS, LINES, SAID, CHANTS (none in this chapter), VOICED and WHO tables, written from lines.json: every line's length (its
        MEASURED `secs` where the row carries one, else PROVISIONAL: its words / the file's pace, 2.3 a second), its
        speaker, its place and its words. The words have ONE copy, lines.json.
    //@@COPY a-b :: <how line a begins>
        replaced by lines a..b (1-based, inclusive) of episode 5 chapter 1's file as pinned below (chapters are COPIED,
        not bundled: v6.11), from this chapter's OWN frozen copy of it (masters/v33.0/pinned/e5c1.js: a frozen copy is
        never shared). It carries episode 4's people machinery as chapter 1 mended it, and chapter 1's films'
        machinery. A part copies only by this marker: never a function reached across files.

Then EDITS, each an exact string that must occur exactly once in the assembled text (v14.1: unique strings, never
line ranges).

IT REFUSES TO WRITE when: the copied chapter has changed under a pinned range (its sha1); a marker's range is bad or its
first line does not begin as the marker says; an edit does not match exactly once; the script is not sound (a key
twice or not of this chapter's shape, an unknown speaker or place, an empty line, an abbreviated title, a word only a
monk may say, a chant without its captions); a card line and its choice's `say` differ; the assembled file names, in
quotes, a sound that is not this chapter's (build.py would read that as the chapter asking for it, and the sound would
leave its own chapter's pack for the shared one: v27.0); or the assembled file fails `node --check` or any of the
build's static scans (tools/probes/usebefore.mjs, undefscan.mjs, dupfuncs.mjs): a chapter file in src/chapters is in
everyone's build the moment it exists.
"""
import hashlib, json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
KEY = 'e5c5'
OUT = os.path.join(ROOT, 'src/chapters/e5/e5c5.js')
PARTS_DIR = os.environ.get('ENC_PARTS') or os.path.join(HERE, 'parts')   # (ENC_PARTS: a private copy of the parts, R159: several at work at once; with --out)
SCRIPT = os.path.join(HERE, 'script', 'lines.json')
BREATHS = os.path.join(HERE, 'script', 'breaths.json')   # (v34.0, R198: their breaths between the lines, one row a place; their lengths, sound/breath/MADE.json)
AUDIO = os.path.join(ROOT, 'assets', 'audio')
OWN_FX = 'u55'                                       # this chapter's effects, beds and music are named u55... (the build tracker's 3)
NUM = '55'                                           # its voice lines: <speaker>55<id>
KEY_RE = re.compile(r'^(zv|ch|ck|dr)55[A-Za-z0-9]+$')  # zv55 Master Zavier, ch55 Cheryl, ck55 the night clerk, dr55 the taxi driver
# (a sound of another chapter this one cues on purpose, declared: none. A sound it needs from another chapter is COPIED under
#  this chapter's own name, so the other chapter's pack stays its own: v7.1)
# (18 Dec 2026, M6: 'breath' is named as the breath KIND of the exchange's answers (kit.event({ kind: 'breath' })), not as a
#  sound; the shared sound of that name is already asked for by episode 1's five chapters, e4c3 and e4c4, so it stays in the
#  shared pack and nothing moves by this chapter naming it too)
# (24 Dec 2026: 'uiconfirm' and 'paper' are the ENGINE's own, asked for by main.js in every chapter and so in the shared pack whoever names them:
#  this chapter asks for them to be unpacked ahead, c_play.js warm)
REUSED_SOUNDS = {'breath', 'uiconfirm', 'paper'}

# (v30.0, 7 Dec 2026, R91) copied from a FROZEN copy (pinned/), its bytes exactly the chapter's at the sha1 below, as v29.1
# did for chapters 1 and 2: the chapter before may change (its lesson card did) without moving a copied line under this one
# the chapter a //@@COPY marker copies from, pinned
COPY_FROM = {
    'COPY': ('masters/v33.0/pinned/e5c1.js', 'f4b285de092498dbfc2404dcdc905e5294918aa3'),   # episode 5 chapter 1 as at 6 Dec 2026, this chapter's own frozen copy (the bytes of masters/v32.0/pinned/e5c1.js)
}

# (old, new): each `old` must occur exactly once in the assembled text
EDITS = [
    # (24 Dec 2026, R222 and R223) THE SEAMS' TWINS FOUND ONCE, WHEN A FILE IS MADE, NOT AT EVERY LOADING: a_twins.js says what and why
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
     """        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS55[key] && TWINS55[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3"""),
    ("""        const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1;""",
     """        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;"""),
    ("""sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        mine++;""", """sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;"""),
    # (R170, 24 Dec 2026) a fuller body's pieces are bound afresh to the lighter one's bones: their movements keep their names, and what the file says of the head (its lips' measures, whether its teeth are real)
    # goes with them, or the expression engine finds a head of shapes called 0, 1, 2
    ("const mesh = new THREE.SkinnedMesh(sm.geometry, mat);",
     "const mesh = new THREE.SkinnedMesh(sm.geometry, mat); if (sm.morphTargetDictionary) { mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }"),
    # (R167, 23 Dec 2026: "Are the eyeball and lashes fixes always on and consistent throughout the entire chapter and every cutscene?") a face large enough to be read is always the
    # full body's (c_zface.js faceFull, which says why): the lighter body has no blink and no lips
    ("showLevel(P, P.force != null ? P.force : levelFor(P.lvNow < 0 ? 3 : P.lvNow, d, P.lv[0] ? 0 : 1)); }",
     "showLevel(P, P.force != null ? P.force : faceFull(P, d) ? 0 : levelFor(P.lvNow < 0 ? 3 : P.lvNow, d, P.lv[0] ? 0 : 1)); }"),
    # (M7, build 63's films measured by tools/probes/filmpace.mjs LENS=1) THE LOOK BETWEEN TWO KEYS TURNED BY ITS ANGLE: the
    # copied tracker drew a straight line between the two keys' aim points, so a turn from something in front of him to
    # something beside or behind him swept that line past his own eye and the look whipped round at 375 to 426 degrees a
    # second for an instant (the opening's doors, ending B's hold); the look now turns from the one direction to the other by
    # its own angle (a slerp), at the shot's own ease, its distance between the two keys' (chapter 1's own films untouched)
    ("      else f1Aim(pe, lp3(f1v(A.at), f1v(B.at), u), lp(A.roll || 0, B.roll || 0, u));",
     "      else { const ea = f1v(A.eye), eb = f1v(B.eye), ta = f1v(A.at), tb = f1v(B.at), da = [ta[0] - ea[0], ta[1] - ea[1], ta[2] - ea[2]], db = [tb[0] - eb[0], tb[1] - eb[1], tb[2] - eb[2]];\n"
     "        const la = Math.hypot(da[0], da[1], da[2]) || 1, lb = Math.hypot(db[0], db[1], db[2]) || 1, ua = da.map(q => q / la), ub = db.map(q => q / lb);\n"
     "        const cs = Math.max(-1, Math.min(1, ua[0] * ub[0] + ua[1] * ub[1] + ua[2] * ub[2])), th = Math.acos(cs), L = la + (lb - la) * u;\n"
     "        let w0 = 1 - u, w1 = u; if (th > 1e-3) { const sn = Math.sin(th) || 1e-6; w0 = Math.sin((1 - u) * th) / sn; w1 = Math.sin(u * th) / sn; }\n"
     "        const dd = [ua[0] * w0 + ub[0] * w1, ua[1] * w0 + ub[1] * w1, ua[2] * w0 + ub[2] * w1], dl = Math.hypot(dd[0], dd[1], dd[2]) || 1;\n"
     "        f1Aim(pe, [pe[0] + dd[0] / dl * L, pe[1] + dd[1] / dl * L, pe[2] + dd[2] / dl * L], lp(A.roll || 0, B.roll || 0, u)); }"),
    # (the people machinery copied from chapter 1) a body drawn without mipmaps: this chapter's own (p55...), the stand-ins'
    # and the bodies it casts from other chapters as their own chapters drew them (p54, p53, p51; p5 of episode 4 chapter 5,
    # p4 of chapter 4)
    ("const NOMIP = /^p(51|5|4)/;", "const NOMIP = /^p(55|54|53|51|5|4)/;"),
    # (R85, 22 Dec 2026: a scene shot over a shoulder needs another place to stand on a phone's narrow picture, not another aim alone) a key's own eye for a phone, `eyeP`
    ("const f1Shape = (K, nar) => (K && nar && (K.atP || K.holdP) ? Object.assign({}, K, { at: K.atP || K.at, hold: K.holdP || K.hold }) : K);",
     "const f1Shape = (K, nar) => (K && nar && (K.atP || K.holdP || K.eyeP) ? Object.assign({}, K, { eye: K.eyeP || K.eye, at: K.atP || K.at, hold: K.holdP || K.hold }) : K);"),
    # (the films' machinery copied from chapter 1) its console's name, and this chapter's own looks (no Grandmaster Pho in
    # this chapter: his level table names its looks only so the copied code reads a number for each)
    ("console.warn('e5c1 film: the hold of shot", "console.warn('e5c5 film: the hold of shot"),
    ("console.error('e5c1: a film\\'s camera keys run backwards", "console.error('e5c5: a film\\'s camera keys run backwards"),
    ("const PHO_LEVEL1 = { BLUE: 0.8, LAMP: 0.7, HOME: 0.55, NIGHT: 0.55, DAWN: 1 };",
     "const PHO_LEVEL1 = { ROOM: 0.6, HALL: 0.6, LOBBY: 0.7, STREET: 0.6, TAXI: 0.6, MORNING: 1 };"),
    ("kit.daylight(PRESETS[name] || LAMP, secs); } }", "kit.daylight(PRESETS[name] || HALL, secs); } }"),
    # (chapter 2's build 5) the head damp's bones named by the person where its rig names them otherwise (a Meshy rig: Spine,
    # the one under its neck, then neck and Head; a Mixamo rig's Spine2, Neck, Head as before, unchanged for everyone else)
    ("for (const nm of ['Spine2', 'Neck', 'Head']) { const re = new RegExp('^(mixamorig:?)?' + nm + '$');",
     "for (const nm of (P.o.hdBones || ['Spine2', 'Neck', 'Head'])) { const re = new RegExp('^(mixamorig:?)?' + nm + '$');"),
    # (M7, the pace measure: ending C's eye jumped 0.6 m back and forth all through the exchange, tools/probes/filmpace.mjs)
    # THE SHOT SOLVER MEASURED FROM THE LAST DRAWN FRAME: it set the rig to a key's pose (yaw, pitch) and asked only the camera to
    # update, and three's updateMatrixWorld never updates an object's parents, so the hold was solved from the pose the last
    # frame drew, pull and all; on a shot needing a pull between nothing and its cap, each frame's answer undid the last's.
    # The whole rig is updated from the yaw down wherever the solver moves it (this chapter's copy only: chapter 1's own
    # films are as they shipped)
    ("      else f1Aim(f1v(K.eye), f1v(K.at), K.roll || 0);\n      camera.updateMatrixWorld(true);\n      const d = f1PullOf(K);",
     "      else f1Aim(f1v(K.eye), f1v(K.at), K.roll || 0);\n      yaw.updateMatrixWorld(true);\n      const d = f1PullOf(K);"),
    ("yaw.position.addScaledVector(_f1R.direction, dd); camera.updateMatrixWorld(true);",
     "yaw.position.addScaledVector(_f1R.direction, dd); yaw.updateMatrixWorld(true);"),
    ("      yaw.position.copy(_f1Sv.p); yaw.rotation.y = _f1Sv.ry; pitch.rotation.x = _f1Sv.rx; camera.rotation.z = _f1Sv.rz; f1Lens(_f1Sv.f);\n      camera.updateMatrixWorld(true);\n      return out;",
     "      yaw.position.copy(_f1Sv.p); yaw.rotation.y = _f1Sv.ry; pitch.rotation.x = _f1Sv.rx; camera.rotation.z = _f1Sv.rz; f1Lens(_f1Sv.f);\n      yaw.updateMatrixWorld(true);\n      return out;"),
    ("      const f = lp(sA.f, sB.f, w); if (f > camera.fov + 1e-3) f1Lens(f);\n      camera.updateMatrixWorld(true);\n    }",
     "      const f = lp(sA.f, sB.f, w); if (f > camera.fov + 1e-3) f1Lens(f);\n      yaw.updateMatrixWorld(true);\n    }"),
    # (M7) the two keys' solved offsets and the share between them, kept where a probe can read them (stage.dbg.hold)
    ("      const sA = f1Solve(A, nar), sB = B ? f1Solve(B, nar) : sA, w = B ? u : 0;",
     "      const sA = f1Solve(A, nar), sB = B ? f1Solve(B, nar) : sA, w = B ? u : 0; F1.hold = [sA.x, sA.y, sA.z, sB.x, sB.y, sB.z, w];"),
    # (v34.0, 25 Dec 2026) a body lands in two breaths on the title: the page is given back before its takes are set on the ground
    ("""Promise.all([parseOnce(key), parseOnce(o.cross.lap)]).then(([body, lap]) => { P.lapSrc = lap; return body; }) : parseOnce(key)).then(({ scene: src, animations }) => {""",
     """Promise.all([parseOnce(key), parseOnce(o.cross.lap)]).then(([body, lap]) => { P.lapSrc = lap; return body; }) : parseOnce(key)).then(async ({ scene: src, animations }) => {"""),
    ("""        if (P.hips && o.seat && o.seat.rise && skins[0] && skins[0].skeleton) riseCurve(P, o.seat.rise, skins);""",
     """        if (getState() === 'title') { await new Promise(r => setTimeout(r, 0)); if (!alive) return; }      /* (v34.0: on the title the page is given back here: set up and set on the ground in one breath, a body held a slow phone's page a quarter of a second. Anywhere else it is one breath, as ever) */
        if (P.hips && o.seat && o.seat.rise && skins[0] && skins[0].skeleton) riseCurve(P, o.seat.rise, skins);"""),
]

# (15 Dec 2026, CP5.5) A COPIED LINE CALLS A HELPER BY ITS NAME: where both chapters define that name with OTHER INPUTS, the
# copy calls this chapter's with chapter 1's arguments and nothing static can see it (build 69: his flat's tiles, "base is not
# iterable", and the chapter's world never built). Each such name stops the assembly, unless the copy's calls of it were
# turned round by EDITS (or copied under a name of their own) and it is named here with that reason
SIGNED = {}

AT = ['open', 'text', 'room', 'knock', 'knockB', 'hers', 'mirror', 'mirrorB', 'ask', 'link', 'thevada', 'quiet', 'endA', 'endB', 'endC', 'endD', 'card', 'close']   # (R33: `text` her first message in his room, `close` the season's dawn)   # (the tracker's 3; `link` the connection and `quiet` its end, the same in all four endings: the plan's 11)
POOL_RE = re.compile(r'^[A-Za-z][A-Za-z0-9_]*$')      # a game line's pool: the state of the game that draws it
ABBREV = re.compile(r'\bL\.?P\b\.?')                  # chaptertest's own test (v21.8): a title's letters
SCANS = ['tools/probes/usebefore.mjs', 'tools/probes/undefscan.mjs', 'tools/probes/dupfuncs.mjs', 'tools/clashscan.mjs']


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
        if r.get('at') in ('game', 'tree'):
            if not POOL_RE.match(str(r.get('pool', ''))): die('lines.json: %s is a line of the game with no pool (the state that draws it)' % k)
        # (v33.0, CP8.2: the Thevada's voice draws each answer from its own pool, POOLS.tv: y_endings.js tvTakes)
        elif r.get('at') == 'thevada':
            if 'pool' in r and r['pool'] != 'tv': die('lines.json: %s is the Thevada\'s voice in a pool not its own' % k)
        elif 'pool' in r: die('lines.json: %s has a pool but is not a line of the game' % k)
        if r.get('chant'):
            C = r.get('captions')
            # (each [the Pali as chanted, its meaning], and a third value where voices/chantcaps.py has timed it on its breaths)
            if not (isinstance(C, list) and C and all(isinstance(c, list) and len(c) in (2, 3) and all(isinstance(x, str) and x.strip() for x in c[:2])
                                                       and (len(c) == 2 or isinstance(c[2], (int, float))) for c in C)):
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
    out.append('  /* LINES BEGIN: written by masters/v33.0/assemble.py from masters/v33.0/script/lines.json (edit that file and')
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
    out.append('  /* THE GAME\'S POOLS (the plan\'s 9.3.8b; his R35): the lines each state of the way back and of the fight draws from, in')
    out.append('     the script\'s order (c_zvoice.js draws one, never the same twice inside its pool\'s length) */')
    out.append('  const POOLS = {')
    pools = []
    for r in rows:
        if 'pool' in r and r['pool'] not in pools: pools.append(r['pool'])
    for i, pl in enumerate(pools):
        keys = [q(r['key']) for r in rows if r.get('pool') == pl]
        out.append('    %s: [%s]%s' % (pl, ', '.join(keys), '' if i == len(pools) - 1 else ','))
    out.append('  };')
    out.append('  /* THE CHANTS\' CAPTIONS (the plan\'s 11.6; v21.31): each chant\'s lines as [the Pali as chanted, its meaning], in order.')
    out.append('     Timed on the take\'s breaths from the line\'s own start once it is voiced (kit.captions, the thirtieth seam) */')
    out.append('  const CHANTS = {')
    ch = [r for r in rows if r.get('chant')]
    for i, r in enumerate(ch):
        out.append('    %s: [' % q(r['key']))
        for j, c in enumerate(r['captions']):
            # (v31.0: a third value, where present, is the second in the take where that line of the chant begins, measured on its
            #  breaths by voices/chantcaps.py; without it the lines share the take by their length)
            out.append('      [%s, %s%s]%s' % (json.dumps(c[0], ensure_ascii=False), json.dumps(c[1], ensure_ascii=False), (', %g' % c[2]) if len(c) > 2 else '', '' if j == len(r['captions']) - 1 else ','))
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


def signatures(text, copied):
    """every helper a copied line calls (after EDITS) that the source it came from and the assembled chapter both define, with
    other inputs: SIGNED's reasons, or a stop"""
    def defs(t):
        D = {}
        for m in re.finditer(r'function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)', t): D.setdefault(m.group(1), set()).add(m.group(2).strip())
        for m in re.finditer(r'(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\(([^)]*)\)\s*=>', t): D.setdefault(m.group(1), set()).add(m.group(2).strip())
        return D
    mine = defs(text); bad = []
    for rel, lines, a, b in copied:
        seg = '\n'.join(lines[a - 1:b])
        for old, new in EDITS:
            if old in seg: seg = seg.replace(old, new)
        theirs = defs('\n'.join(lines))
        for n in sorted(set(m.group(1) for m in re.finditer(r'(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(', seg))):
            # (a name both define with NO list of inputs in common: a small local helper of either, `at` or `key` inside
            #  some function, shares one with the other's, and a one-letter name is never a chapter's own helper)
            if len(n) > 1 and n in theirs and n in mine and not (theirs[n] & mine[n]) and n not in SIGNED:
                bad.append('%s (lines %d-%d of %s): its %s, this chapter\'s %s' % (n, a, b, rel, sorted(theirs[n]), sorted(mine[n])))
    if bad: die('copied lines call a helper this chapter defines with other inputs (copy it under a name of its own and point the calls at it, or turn the calls round by EDITS and name it in SIGNED):\n  ' + '\n  '.join(sorted(set(bad))))


def read_breaths(rows):
    """(v34.0, R198) their breaths: every row a place of a film, a sound of this chapter's own that is made, and an anchor said by name"""
    P = json.load(open(BREATHS, encoding='utf-8'))['places']; M = json.load(open(os.path.join(HERE, 'sound', 'breath', 'MADE.json'), encoding='utf-8')); keys = {r['key'] for r in rows}
    for b in P:
        if b['film'] not in AT and b['film'] != 'glimpse': die('breaths.json: no such film: %s' % b['film'])
        if b['who'] not in ('cheryl', 'zavier') or b['how'] not in ('catch', 'out', 'in', 'nose', 'pant', 'noseout'): die('breaths.json: %s' % b)
        if b['snd'] not in M: die('breaths.json: %s is not made (sound/breath/make.py)' % b['snd'])
        if b.get('end') and b['at'] not in keys: die('breaths.json: %s has no end: it is no line' % b['at'])
        b['len'] = M[b['snd']]['secs']
    return P


def breath_cues(P, film):
    """(a film's breaths as LITERAL cues, as its lines are: the engine warms what a film's own source names)"""
    return ["        if (T.%s != null) sfx(T.%s%s %s %s, '%s', %s);" % (b['at'], b['at'], ' + SECS.%s' % b['at'] if b.get('end') else '', '-' if b['dt'] < 0 else '+', ('%.2f' % abs(b['dt'])).rstrip('0').rstrip('.'), b['snd'], b['vol']) for b in P if b['film'] == film]


def air_block(P):
    """(the same rows for their lips and for the loops' rests: [who, mark, from its line's end, seconds after it, how long, how])"""
    out = ['    /* THEIR BREATHS (R198: masters/v33.0/script/breaths.json, written here by assemble.py): film: [who, the mark, 1 from its line\'s end, seconds after it, how long, what the lips do] */', '    const AIR55 = {']; films = []
    for b in P:
        if b['film'] not in films: films.append(b['film'])
    for f in films: out.append('      %s: [%s],' % (re.sub(r'^end', '', f), ', '.join("['%s', '%s', %d, %g, %g, '%s']" % (b['who'], b['at'], 1 if b.get('end') else 0, b['dt'], b['len'], b['how']) for b in P if b['film'] == f)))
    return out + ['    };']


def assets_used(text):
    """(15 Dec 2026: the morning's view and the shelter's poster were added to build.py by hand between keys.py's markers, and
    the next `keys.py --write` wrote them away; the chapter only WAITS for a key the build lacks (have() is false, nothing is
    said), so two builds went without them and no check saw it.) Every key the chapter names in a call that loads a model or a
    picture must be a row of build.py's asset table: else a stop, naming them"""
    bp = open(os.path.join(ROOT, 'build.py'), encoding='utf-8').read()
    rows = set(re.findall(r"^\s{4}'([a-z0-9_]+)':\s*\('assets/", bp, re.M))
    used = set()
    for rx in (r"\bplace\('[^']*',\s*'([a-z][a-z0-9_]*)'", r"\bstand\('([a-z][a-z0-9_]*)'", r"\bloadImageTexture\('([a-z][a-z0-9_]*)'",
               r"\bvillagePic\('([a-z][a-z0-9_]*)'", r"\bhave\('([a-z][a-z0-9_]*)'\)"):
        used |= set(re.findall(rx, text))
    missing = sorted(k for k in used if k not in rows)
    if missing: die('the chapter loads keys build.py has no row for (put them in keys.py\'s table, people/keys.json or props/keys.json, and run keys.py --write): ' + ', '.join(missing))
    # (15 Dec 2026: the brass bowl of holy water on his altar, `w4bigbowl`, a row of build.py, was never DECLARED by the
    # chapter: have() asks the chapter's own list, so stand() only waited for it, and the morning's altar and its pour went
    # without their bowl from build 72 to 77 with no word. Every key loaded must also be in what the chapter declares: its
    # `assets` list, or the world's or the roles' reuse tables, which add theirs to it as the chapter is read)
    m = re.search(r"\n    assets: \[(.*?)\n    \],", text, re.S)
    declared = set(re.findall(r"'([a-z][a-z0-9_]*)'", m.group(1))) if m else set()
    for name in ('WORLD_REUSE', 'WORLD_STANDINS', 'WORLD_REUSE_OLD'):
        i = text.find('const %s = {' % name)
        if i < 0: continue
        j = text.find('\n  };', i)
        declared |= set(re.findall(r"^\s+([a-z][a-z0-9_]*):", text[i:j], re.M))
    undeclared = sorted(k for k in used if k not in declared)
    if undeclared: die('the chapter loads keys it never declares, so they are never drawn (add each to a_head.js\'s assets, or to WORLD_REUSE with its reason): ' + ', '.join(undeclared))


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
    out, lined, copied, air, aired = [], 0, [], read_breaths(rows), 0
    for name in parts:
        for ln in open(os.path.join(PARTS_DIR, name), encoding='utf-8').read().split('\n'):
            if ln == '//@@LINES':
                out.extend(lines_block(pace, speakers, rows)); lined += 1; continue
            if ln == '//@@AIR':
                out.extend(air_block(air)); aired += 1; continue
            mc = re.match(r'^//@@CUE (\w+)$', ln)
            if mc:
                # (15 Dec 2026: a film's voiced lines as LITERAL cues in the film's own source, at each line's own start: the engine
                #  warms what a film cues by reading the film's source, so a cue made in a helper stays silent; v10.2)
                at = mc.group(1)
                if at not in AT and at != 'glimpse': die('%s: //@@CUE names no place: %s' % (name, at))
                for r in rows:
                    if r['at'] == at and 'secs' in r:
                        out.append("        if (T.%s != null) sfx(T.%s, '%s', 1);" % (r['key'], r['key'], r['key']))
                out.extend(breath_cues(air, at)); continue
            m = re.match(r'^//@@(COPY) (\d+)-(\d+) :: (.+)$', ln)
            if not m:
                if ln.startswith('//@@'): die('%s: a marker that is not understood: %s' % (name, ln))
                out.append(ln); continue
            kind, a, b, head = m.group(1), int(m.group(2)), int(m.group(3)), m.group(4)
            rel, lines = source(kind)
            if not (1 <= a <= b <= len(lines)): die('%s: bad range %d-%d' % (name, a, b))
            if not lines[a - 1].lstrip().startswith(head):
                die('%s: line %d of %s begins %r, not %r' % (name, a, rel, lines[a - 1].lstrip()[:60], head))
            out.extend(lines[a - 1:b]); copied.append((rel, lines, a, b))
        if out and out[-1] == '': out.pop()            # a part's own last newline
    if lined != 1: die('the //@@LINES marker must stand exactly once in the parts (found %d)' % lined)
    if aired != 1: die('the //@@AIR marker must stand exactly once in the parts (found %d)' % aired)
    text = '\n'.join(out) + '\n'
    for old, new in EDITS:
        n = text.count(old)
        if n != 1: die('an edit matches %d times, not once: %r' % (n, old[:80]))
        text = text.replace(old, new)
    signatures(text, copied)
    assets_used(text)

    # the card lines and the choices' own `say` are one sentence in two places (the sheet edits the chapter's; the voice
    # says the script's): held together here
    for r in rows:
        if r['at'] != 'card': continue
        want = "say: '%s'" % r['text'].replace("'", '’')
        if text.count(want) != 1: die('the card line %s and its choice\'s `say` differ: the chapter must carry %s' % (r['key'], want))

    # a quoted name that is some OTHER chapter's sound: build.py would count this chapter as asking for it (v27.0)
    # (27 Nov 2026: a line's phone copy, `phone` in the script, is the chapter's own sound too: Pho on the speaker)
    own = {r['key'] for r in rows} | {r['phone'] for r in rows if r.get('phone')} | REUSED_SOUNDS
    # (4 Dec 2026: a chapter's phone copies are listed in its voices/phone.json, each a line's key + 'tel',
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


def seams(text, mine):
    """THE TABLE OF SEAMS WRITES ITSELF (24 Dec 2026). a_twins.js holds what the search for a seam's twins found in each body's file, so that no phone searches again; a body made again needs its row made again, and from build 199 to 207 nobody remembered.
    So it is done here, before anything is written: tools/twins.mjs holds each file's sha1 against the one its row was made from (a tenth of a second where nothing has changed) and makes the rows of those that differ, with the chapter's own search taken from this very text:
    in the text, and, when the chapter is put together in its own place, in the part as well, written with the chapter or not at all (commit both). tools/assemble.py does the same for any chapter with such a table"""
    if 'THE FILES IT WAS MADE FROM' not in text: return text, None
    with tempfile.TemporaryDirectory(prefix=KEY + '-') as d:
        tmp = os.path.join(d, KEY + '.js'); open(tmp, 'w', encoding='utf-8').write(text); own = os.path.join(d, 'a_twins.js'); was = open(os.path.join(PARTS_DIR, 'a_twins.js'), encoding='utf-8').read() if mine else ''
        if mine: open(own, 'w', encoding='utf-8').write(was)
        r = subprocess.run(['node', os.path.join(ROOT, 'tools/twins.mjs'), KEY, '--write', '--from', tmp, tmp] + ([own] if mine else []), capture_output=True, text=True, cwd=ROOT)
        if r.returncode: die('the table of seams could not be made again, and nothing is written (tools/twins.mjs):\n' + (r.stdout + r.stderr)[-3000:])
        new, now = open(tmp, encoding='utf-8').read(), open(own, encoding='utf-8').read() if mine else ''
    if new != text: print(r.stdout.strip() + (', in the part too' if mine else ' (in the text alone)'))
    return new, now if now != was else None


def main():
    args = sys.argv[1:]
    skip = set()
    while '--without' in args:
        i = args.index('--without'); skip.add(args[i + 1]); del args[i:i + 2]
    out = OUT
    if '--out' in args:
        i = args.index('--out'); out = os.path.abspath(args[i + 1]); del args[i:i + 2]
    text, parts, rows = assemble(skip)
    text, table = seams(text, out == OUT and '--check' not in args)
    node_check(text)
    # (R159, 23 Dec 2026) no code swallowed by a comment laid in the middle of its line: caught here, the moment it is written, and again by the build
    r = subprocess.run(['node', os.path.join(ROOT, 'tools/swallowscan.mjs')] + [os.path.join(PARTS_DIR, p) for p in parts], capture_output=True, text=True)
    if r.returncode: die('code swallowed by a comment:\n' + r.stdout)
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
    if table is not None: t = os.path.join(PARTS_DIR, 'a_twins.js'); open(t + '.tmp', 'w', encoding='utf-8').write(table); os.replace(t + '.tmp', t)
    os.replace(tmp, out)
    print('wrote %s: %s' % (os.path.relpath(out, ROOT), say))
    # (v34.0, 24 Dec 2026, H-SPEED: a body's file made again leaves its cut lists lying on another shape, and the build stops for it: they are cut again here, by themselves, only those whose shape has changed; half a second when none has. A folder without the models or the tools is told so and left alone)
    if out == OUT and not os.environ.get('ENC_PARTS'):
        r = subprocess.run(['node', 'tools/cutlists.mjs', KEY], capture_output=True, text=True, cwd=ROOT)
        print((r.stdout.strip().split('\n')[-1] if r.returncode == 0 else 'the cut lists were not looked at: ' + ([l for l in (r.stderr or r.stdout).split('\n') if 'Error' in l] or ['?'])[0][:160]))


if __name__ == '__main__':
    main()
