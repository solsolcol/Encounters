#!/usr/bin/env python3
"""tools/assemble.py · ONE ASSEMBLER FOR EVERY CHAPTER (v35.0, 24 Dec 2026, R238 to R242; docs/V35.0-STANDARD.md 2.3, move M11)

    python3 -I tools/assemble.py --chapter e5c4                 its parts into src/chapters/e5/e5c4.js
                                 [--check]                      assembled and tested, not written
                                 [--out FILE]                   written somewhere else: a scratch copy to try
                                 [--parts DIR]                  from a private copy of the parts (ENC_PARTS does the same: several at work at once)
                                 [--without NAME.js] ...        leaving a part out
                                 [--over]                       over a file that was changed by hand (without it such a change stops the writing: it is not in the parts, and would be lost)
                                 [--with-ahead]                 what its parts hold set aside (`ahead`, below) goes into the game with the rest, today: the one way it can
    python3 -I tools/assemble.py --hold e5c2                    such a chapter's file and parts were both changed by hand, on lines that are set aside, and both are right: their sums are written down
    python3 -I tools/assemble.py --same [--brief] [key ...]     IS EVERY CHAPTER THE VERY FILE ITS PARTS MAKE? In every build (tools/build.mjs), so a chapter's file can never be edited beside its parts, nor its parts changed and
                                                                the file forgotten: 1 when one is not, with which of the two was changed, where, and the command that mends it. Nothing is written
    git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched       AFTER ANY PATCH IS LAID (the farm and the rented card do it by themselves): every chapter whose folder (parts, script, chapter.json, pinned,
                                                                its old assembler) holds one of the paths, assembled and written; and one whose FILE alone is among them (a patch made against src/chapters/ch5.js) has that
                                                                change carried into its parts (tools/chapterparts.py same)
    python3 -I tools/assemble.py --own e5c4                     its old assembler's constants written into its chapter.json, each edit with its reason; from then on that file is
                                                                the one place they are changed, and masters/v32.0/assemble.py is a record

WHERE A CHAPTER IS TOLD: a `chapter.json` beside its parts: masters/<version>/chapter.json for the nine that were always made of parts (e4c2 to e5c5), masters/up/<key>/chapter.json for the
sixteen that were written by hand in one file and were cut into parts by tools/chapterparts.py on 24 Dec 2026. What it may say:

    key, out        the chapter, and the file it makes
    old             masters/v32.0/assemble.py: the constants (edits, copies, places, sounds) are READ from there each time, so nothing stands in two places. `--own` ends that
    parts           the folder of parts, beside this file ("parts" when absent); joined in name order, or in `order` when that is given (then a file not in it stops the assembly)
    join            "lines": each part's own last newline is taken off and one put back (v26.0 on); "kept": kept, so a blank line stands between two parts (v25.0);
                    "bytes": one after another exactly as they lie (a chapter cut by chapterparts.py)
    copy            { "COPY": [file, sha1, say] }: where a marker of that name copies from, pinned; `say` true: the marker says how its first line begins
    edits           [{ why, old, new }]: each `old` stands exactly once in the assembled text
    script          the words: { file, by, from, tables, at, key_re, num, ... } (read_script and lines_block below)
    ahead           { why, file, made }: its parts hold work that is SET ASIDE, not in the game yet. NOTHING IS DONE DIFFERENTLY FOR IT: a change is laid in its parts and put together by --touched or --chapter as any chapter's is; here that carries the
                    change ALONE into its file (git's own three-way merge: what the parts made before it, what they make now, the file as it is live), and what is set aside stays out, whatever is asked, --over too; a change that touches the very lines set
                    aside is refused and shown. (A change made in the file goes the other way: chapterparts.py take.) `file` and `made` are the sha1 of the file and of what the parts make, written by both; --same refuses a build where either was changed
                    without the other, or where the work itself is in. The day it goes in: --chapter KEY --with-ahead, which takes `ahead` out
    own_fx, reused_sounds, signed, assets_named, scans, swallow     the tests an assembled chapter must pass before it is written

MARKERS, each a whole line of a part:
    //@@COPY a-b :: <how line a begins>     lines a to b of the pinned file (COPY3, COPY4 ... another pinned file)
    //@@LINES                               the SECS, LINES, SAID, CHANTS, POOLS, VOICED and WHO tables, from the script
    //@@CUE place                           that place's voiced lines (and its breaths) as literal cues, in a film's own source (v10.2: the engine warms what a film's source names)
    //@@AIR                                 the breaths' table

IT REFUSES TO WRITE when a pinned file has changed, a range is bad or does not begin as its marker says, an edit does not stand exactly once, the script is not sound, a card line and its choice's
`say` differ, a sound of another chapter is named, a copied line calls a helper with other inputs, an asset is named that build.py does not have, or node and the build's own scans refuse the file.
PROVED (24 Dec 2026): all twenty-five chapters to the byte: tools/chapterparts.py --prove
"""
import ast, collections, hashlib, importlib.util, io, json, os, re, shutil, subprocess, sys, tempfile, time, tokenize

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ABBREV = re.compile(r'\bL\.?P\b\.?')                  # chaptertest's own test (v21.8): a title's letters
POOL_RE = re.compile(r'^[A-Za-z][A-Za-z0-9_]*$')      # a game line's pool: the state of the game that draws it


def die(msg):
    sys.exit('assemble: ' + msg)


def sha(b):
    return hashlib.sha1(b if isinstance(b, bytes) else b.encode('utf-8')).hexdigest()


def rel(p):
    return os.path.relpath(p, ROOT)


# ---------------------------------------------------------------- where a chapter is told

def bring(done=[]):
    """a checkout that keeps only some of the project's folders (the rented machine's: src, assets, tools, the finale's) has every chapter's parts brought into it, the first time they are asked for: words, a few megabytes, nothing heavier"""
    if done: return
    done.append(1); g = lambda *a: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True)
    if g('config', '--bool', 'core.sparseCheckout').stdout.strip() != 'true': return
    F = [l.split(' ', 1) for l in g('ls-files', '-t', '--', 'masters').stdout.split('\n') if l]; homes, need = [f[:-len('chapter.json')] for _, f in F if re.fullmatch(r'masters/(up/)?[^/]+/chapter\.json', f)], set()
    for t, f in F:      # ("S": known to git, left out of this checkout)
        h = next((h for h in homes if t == 'S' and f.endswith(('.js', '.json', '.py')) and f.startswith(h)), None); m = h and re.match(r'(parts|pinned|script)/|(sound/breath)/MADE\.json$', f[len(h):])
        if h and h.startswith('masters/up/'): need.add('masters/up')
        elif m: need.add(h + (m[1] or m[2]))
        elif h and f[len(h):] in ('chapter.json', 'assemble.py') and g('config', '--bool', 'core.sparseCheckoutCone').stdout.strip() == 'false': need.add(f)      # (a checkout by whole folders has the files that stand straight in them with the folders)
    if not need: return
    for i in range(5):
        r = g('sparse-checkout', 'add', *sorted(need))
        if not r.returncode: print('(this checkout had left out the parts of the chapters: brought in, %d folders)' % len(need)); return
        time.sleep(2)
    print('(this checkout leaves out the parts of the chapters, and they could not be brought in: %s)' % r.stderr.strip()[:300])


def configs():
    """every chapter.json there is: { key: its path }"""
    bring(); out, base = {}, os.path.join(ROOT, 'masters')
    for d in sorted(os.listdir(base)):
        f = os.path.join(base, d, 'chapter.json')
        if os.path.isfile(f): out.setdefault(json.load(open(f, encoding='utf-8'))['key'], f)
    up = os.path.join(base, 'up')
    for d in sorted(os.listdir(up)) if os.path.isdir(up) else []:
        f = os.path.join(up, d, 'chapter.json')
        if os.path.isfile(f):
            k = json.load(open(f, encoding='utf-8'))['key']
            if k in out: die('%s is told twice: %s and %s' % (k, rel(out[k]), rel(f)))
            out[k] = f
    return out


def old_module(path):
    spec = importlib.util.spec_from_file_location('old_assembler', os.path.join(ROOT, path)); m = importlib.util.module_from_spec(spec)
    keep = sys.dont_write_bytecode; sys.dont_write_bytecode = True
    try: spec.loader.exec_module(m)
    finally: sys.dont_write_bytecode = keep
    return m


def from_old(C):
    """an old assembler's constants, as this one names them"""
    m = old_module(C['old']); D = {'edits': [{'old': a, 'new': b} for a, b in m.EDITS]}
    if hasattr(m, 'SRC1'): D.update(copy={'COPY': [rel(m.SRC1), m.E4C1_SHA1, False]}, order=list(m.PARTS), join='kept')
    elif hasattr(m, 'SRC2'): D.update(copy={'COPY': [rel(m.SRC2), getattr(m, 'E4C2_SHA1', None) or m.E4C3_SHA1, True]}, join='lines')
    else:
        D.update(copy={k: [v[0], v[1], True] for k, v in m.COPY_FROM.items()}, join='lines', own_fx=m.OWN_FX, at=m.AT, scans=list(getattr(m, 'SCANS', [])), node=True)
        if hasattr(m, 'KEY_RE'): D['key_re'] = m.KEY_RE.pattern
        if hasattr(m, 'NUM'): D['num'] = m.NUM
        if hasattr(m, 'REUSED_SOUNDS'): D['reused_sounds'] = sorted(m.REUSED_SOUNDS)
        if hasattr(m, 'signatures'): D['signed'] = dict(m.SIGNED)
        if hasattr(m, 'assets_used'): D['assets_named'] = True
        if hasattr(m, 'BREATHS'): D['breaths'] = rel(m.BREATHS)
    return D


def config(key):
    where = configs()
    if key not in where: die('no chapter.json tells of %r (there are: %s)' % (key, ', '.join(sorted(where))))
    f = where[key]; C = json.load(open(f, encoding='utf-8')); C['here'] = os.path.dirname(f); C['told'] = f
    if C.get('old'):
        if 'edits' in C or 'copy' in C: die('%s: `edits` and `copy` stand in %s until --own takes them over: told in both, one list would be lost' % (rel(f), C['old']))
        D = from_old(C); S = C.get('script')
        for k, v in D.items():
            if k in ('at', 'key_re', 'num', 'breaths') and S is not None: S.setdefault(k, v)
            else: C.setdefault(k, v)
    C.setdefault('join', 'lines'); C.setdefault('edits', []); C.setdefault('copy', {})
    return C


# ---------------------------------------------------------------- the words

def words_of(text):
    return len(text.split())


def read_script(S):
    F = json.load(open(S['path'], encoding='utf-8')); pace, speakers, rows = float(F['pace']), F['speakers'], F['lines']
    key_re, at, seen, pools = re.compile(S['key_re']) if S.get('key_re') else re.compile(r'^[a-z]+%s[A-Za-z0-9]+$' % S.get('num', r'\d+')), S['at'], {}, S.get('pools') or {}
    for r in rows:
        k = r.get('key', '')
        if not key_re.match(k): die('lines.json: a key that is not this chapter\'s shape: %r' % k)
        if S.get('num') and not k.startswith(r.get('who', '?') + S['num']): die('lines.json: %s is not keyed by its speaker %r' % (k, r.get('who')))
        if k in seen: die('lines.json: the key %s is there twice' % k)
        seen[k] = r
        if r.get('who') not in speakers: die('lines.json: %s names an unknown speaker %r' % (k, r.get('who')))
        if r.get('at') not in at: die('lines.json: %s is at %r, which is not a place of this chapter (%s)' % (k, r.get('at'), ', '.join(at)))
        t = r.get('text', '')
        if not isinstance(t, str) or not t.strip() or '???' in t: die('lines.json: %s has no words' % k)
        if not str(r.get('where', '')).strip(): die('lines.json: %s does not say where it plays' % k)
        for said in (t, r.get('say', '')):
            if ABBREV.search(said): die('lines.json: %s abbreviates a title (%r): a voice says it in full (v21.8)' % (k, ABBREV.search(said).group(0)))
            if re.search(r'anumodan', said, re.I): die('lines.json: %s says anumodana: only a monk says it (v24.25)' % k)
        if re.search(r'\bPho\b', t) and 'Puu' not in r.get('say', ''): die('lines.json: %s says his name: give the voice "Puu" in `say` (it is written Pho and said Puu)' % k)
        for f in ('secs', 'pace'):
            if f in r and not (isinstance(r[f], (int, float)) and r[f] > 0): die('lines.json: %s has a %s that is not one' % (k, f))
        if 'draft' in r: die('lines.json: %s carries a draft mark' % k)
        # (a line of a game names the pool, the state of the game, that draws it; `pools`: { place: '*' any name, or the one name it may give })
        if r.get('at') in pools:
            if pools[r['at']] == '*' and not POOL_RE.match(str(r.get('pool', ''))): die('lines.json: %s is a line of the game with no pool (the state that draws it)' % k)
            if pools[r['at']] != '*' and 'pool' in r and r['pool'] != pools[r['at']]: die('lines.json: %s is in a pool not its own' % k)
        elif 'pool' in r: die('lines.json: %s has a pool but is not a line of a game' % k)
        if r.get('chant'):
            C = r.get('captions')
            # (each [the Pali as chanted, its meaning], and a third value where voices/chantcaps.py has timed it on its breaths)
            if not (isinstance(C, list) and C and all(isinstance(c, list) and len(c) in (2, 3) and all(isinstance(x, str) and x.strip() for x in c[:2]) and (len(c) == 2 or isinstance(c[2], (int, float))) for c in C)):
                die('lines.json: the chant %s has no captions ([the Pali as chanted, its meaning], each a caption: v21.31)' % k)
            if not str(r.get('source', '')).strip(): die('lines.json: the chant %s does not say where its words are from' % k)
        elif 'captions' in r: die('lines.json: %s has captions but is not a chant' % k)
    for r in rows:
        s = r.get('same')
        if s and s not in seen and not (S.get('same_as') and re.match(S['same_as'], s)): die('lines.json: %s is the same as %r, which is no line' % (r['key'], s))
    return pace, speakers, rows


# the notes over the tables, as the generated files carry them (a chapter whose file says them otherwise gives its own in script.notes)
NOTES = {
    'secs': ["     the line's words / %s a second (a chant's at its own pace), and is REPLACED by the take's measured length when the",
             "     line is voiced (the queue books its window by it and every film's times are built from it, so a measured take moves",
             "     what follows it: v5.15). The names are QUOTED on purpose: build.py gives a sound to a chapter's own pack only when the",
             "     chapter names it in quotes (v21.1). */"],
    'lines': ["  /* every line's words: key: [who, where in the chapter, the words exactly as said] */"],
    'who': ["  /* who speaks, as a caption names them (a line whose take has not landed is shown, not lost) */"],
}


def lines_block(S, pace, speakers, rows):
    """the SECS, LINES, SAID, CHANTS, POOLS, VOICED and WHO tables, as the lines of the chapter file (`tables`: which of them)"""
    T, N, q = S.get('tables') or ['SECS', 'LINES', 'SAID', 'CHANTS', 'VOICED', 'WHO'], dict(NOTES, **(S.get('notes') or {})), lambda s: "'" + s + "'"
    own_pace = S.get('own_pace', True)      # (a row's own `pace`, a chant's: v29.0 on)
    secs = lambda r: (round(float(r['secs']), 2) if 'secs' in r else round(words_of(r['text']) / float(r.get('pace', pace) if own_pace else pace), 2))
    measured, out = sum(1 for r in rows if 'secs' in r), []
    out.append('  /* LINES BEGIN: written by %s from %s (edit that file and' % (S['by'], S['from']))
    out.append('     assemble again: never this block). EVERY LINE THE CHAPTER SPEAKS: its length, its speaker, its place, its words. */')
    out.append("  /* every line's length. PROVISIONAL unless its row in lines.json carries a measured `secs`: a provisional length is")
    out.extend(x % ('%g' % pace) if '%s' in x else x for x in N['secs'])
    out.append('  const SECS = {      // %d of %d MEASURED from their takes; the other %d PROVISIONAL (words / %s s)' % (measured, len(rows), len(rows) - measured, '%g' % pace))
    for who in speakers:
        mine = [r for r in rows if r['who'] == who]
        if not mine: continue
        out.append('    /* %s */' % speakers[who]['name']); line = '   '
        for r in mine:
            item = ' %s: %s,' % (q(r['key']), ('%.2f' % secs(r)).rstrip('0').rstrip('.'))
            if len(line) + len(item) > 116: out.append(line); line = '   '
            line += item
        out.append(line)
    out[-1] = out[-1].rstrip(','); out.append('  };')
    out.extend(N['lines']); out.append('  const LINES = {')
    for i, r in enumerate(rows): out.append('    %s: [%s, %s, %s]%s' % (q(r['key']), q(r['who']), q(r['at']), json.dumps(r['text'], ensure_ascii=False), '' if i == len(rows) - 1 else ','))
    out.append('  };')
    out.append("  /* which lines each place says, in the script's order (a film's builder reads its lines from here) */"); out.append('  const SAID = {')
    used = [a for a in S['at'] if any(r['at'] == a for r in rows)]
    for i, a in enumerate(used): out.append('    %s: [%s]%s' % (a, ', '.join(q(r['key']) for r in rows if r['at'] == a), '' if i == len(used) - 1 else ','))
    out.append('  };')
    if 'POOLS' in T:
        out.append("  /* THE GAME'S POOLS (the plan's 9.3.8b; his R35): the lines each state of the way back and of the fight draws from, in")
        out.append("     the script's order (c_zvoice.js draws one, never the same twice inside its pool's length) */"); out.append('  const POOLS = {'); pools = []
        for r in rows:
            if 'pool' in r and r['pool'] not in pools: pools.append(r['pool'])
        for i, pl in enumerate(pools): out.append('    %s: [%s]%s' % (pl, ', '.join(q(r['key']) for r in rows if r.get('pool') == pl), '' if i == len(pools) - 1 else ','))
        out.append('  };')
    if 'CHANTS' in T:
        out.append("  /* THE CHANTS' CAPTIONS (the plan's 11.6; v21.31): each chant's lines as [the Pali as chanted, its meaning], in order.")
        out.append("     Timed on the take's breaths from the line's own start once it is voiced (kit.captions, the thirtieth seam) */"); out.append('  const CHANTS = {')
        ch = [r for r in rows if r.get('chant')]
        for i, r in enumerate(ch):
            out.append('    %s: [' % q(r['key']))
            # (a third value, where present, is the second in the take where that line of the chant begins, measured on its breaths; without it the lines share the take by their length)
            for j, c in enumerate(r['captions']): out.append('      [%s, %s%s]%s' % (json.dumps(c[0], ensure_ascii=False), json.dumps(c[1], ensure_ascii=False), (', %g' % c[2]) if len(c) > 2 else '', '' if j == len(r['captions']) - 1 else ','))
            out.append('    ]%s' % ('' if i == len(ch) - 1 else ','))
        out.append('  };')
    if 'VOICED' in T:
        out.append('  /* the lines whose takes have landed and been measured (their rows carry `secs`): a line not in it has no take yet,')
        out.append('     and the play shows its words at once rather than wait for a sound that will not come (c_play.js sayLine) */')
        out.append('  const VOICED = new Set([%s]);' % ', '.join(q(r['key']) for r in rows if 'secs' in r))
    out.extend(N['who'])
    out.append('  const WHO = { %s };' % ', '.join('%s: %s' % (w, json.dumps(speakers[w]['name'].split(',')[0].split(' (')[0], ensure_ascii=False)) for w in speakers))
    out.append('  /* LINES END */')
    return out


def read_breaths(C, S, rows):
    """(v34.0, R198) their breaths: every row a place of a film, a sound of this chapter's own that is made, and an anchor said by name. `script.breaths` its file; the lengths, sound/breath/MADE.json"""
    P = json.load(open(os.path.join(ROOT, S['breaths']), encoding='utf-8'))['places']; M = json.load(open(os.path.join(C['here'], 'sound', 'breath', 'MADE.json'), encoding='utf-8')); keys = {r['key'] for r in rows}
    for b in P:
        if b['film'] not in S['at'] and b['film'] not in (S.get('films') or []): die('breaths.json: no such film: %s' % b['film'])
        if b['who'] not in S['breathers'] or b['how'] not in ('catch', 'out', 'in', 'nose', 'pant', 'noseout'): die('breaths.json: %s' % b)
        if b['snd'] not in M: die('breaths.json: %s is not made (sound/breath/make.py)' % b['snd'])
        if b.get('end') and b['at'] not in keys: die('breaths.json: %s has no end: it is no line' % b['at'])
        b['len'] = M[b['snd']]['secs']
    return P


def breath_cues(P, film):
    """(a film's breaths as LITERAL cues, as its lines are: the engine warms what a film's own source names)"""
    return ["        if (T.%s != null) sfx(T.%s%s %s %s, '%s', %s);" % (b['at'], b['at'], ' + SECS.%s' % b['at'] if b.get('end') else '', '-' if b['dt'] < 0 else '+', ('%.2f' % abs(b['dt'])).rstrip('0').rstrip('.'), b['snd'], b['vol']) for b in P if b['film'] == film]


def air_block(S, P):
    """(the same rows for their lips and for the loops' rests: [who, mark, from its line's end, seconds after it, how long, how])"""
    out, films = ["    /* THEIR BREATHS (R198: %s, written here by assemble.py): film: [who, the mark, 1 from its line's end, seconds after it, how long, what the lips do] */" % S['breaths'], '    const %s = {' % S.get('air', 'AIR')], []
    for b in P:
        if b['film'] not in films: films.append(b['film'])
    for f in films: out.append('      %s: [%s],' % (re.sub(r'^end', '', f), ', '.join("['%s', '%s', %d, %g, %g, '%s']" % (b['who'], b['at'], 1 if b.get('end') else 0, b['dt'], b['len'], b['how']) for b in P if b['film'] == f)))
    return out + ['    };']


# ---------------------------------------------------------------- the tests of the assembled text

def signatures(C, text, copied):
    """(15 Dec 2026, e5c4 CP5.5) A COPIED LINE CALLS A HELPER BY ITS NAME: where the file it came from and this chapter both define that name with OTHER INPUTS, the copy calls this chapter's with the other's arguments and
    nothing static can see it. Each such name stops the assembly, unless its calls were turned round by an edit and it is named in `signed` with that reason"""
    def defs(t):
        D = {}
        for m in re.finditer(r'function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)', t): D.setdefault(m.group(1), set()).add(m.group(2).strip())
        for m in re.finditer(r'(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\(([^)]*)\)\s*=>', t): D.setdefault(m.group(1), set()).add(m.group(2).strip())
        return D
    mine, bad, of = defs(text), [], {}
    for name, lines, a, b in copied:
        seg = '\n'.join(lines[a - 1:b])
        for e in C['edits']:
            if e['old'] in seg: seg = seg.replace(e['old'], e['new'])
        theirs = of.get(name) or of.setdefault(name, defs('\n'.join(lines)))
        for n in sorted(set(m.group(1) for m in re.finditer(r'(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(', seg))):
            # (a name both define with NO list of inputs in common: a small local helper of either shares one with the other's, and a one-letter name is never a chapter's own helper)
            if len(n) > 1 and n in theirs and n in mine and not (theirs[n] & mine[n]) and n not in C['signed']:
                bad.append("%s (lines %d-%d of %s): its %s, this chapter's %s" % (n, a, b, name, sorted(theirs[n]), sorted(mine[n])))
    if bad: die('copied lines call a helper this chapter defines with other inputs (copy it under a name of its own and point the calls at it, or turn the calls round by an edit and name it in `signed`):\n  ' + '\n  '.join(sorted(set(bad))))


def assets_used(text):
    """(15 Dec 2026: the chapter only WAITS for a key the build lacks, have() is false and nothing is said, so two builds went without a picture and no check saw it.) Every key the chapter names in a call that loads a model or
    a picture must be a row of build.py's asset table and a key the chapter declares"""
    rows = set(re.findall(r"^\s{4}'([a-z0-9_]+)':\s*\('assets/", open(os.path.join(ROOT, 'build.py'), encoding='utf-8').read(), re.M)); used = set()
    for rx in (r"\bplace\('[^']*',\s*'([a-z][a-z0-9_]*)'", r"\bstand\('([a-z][a-z0-9_]*)'", r"\bloadImageTexture\('([a-z][a-z0-9_]*)'", r"\bvillagePic\('([a-z][a-z0-9_]*)'", r"\bhave\('([a-z][a-z0-9_]*)'\)"): used |= set(re.findall(rx, text))
    missing = sorted(k for k in used if k not in rows)
    if missing: die("the chapter loads keys build.py has no row for (put them in keys.py's table, people/keys.json or props/keys.json, and run keys.py --write): " + ', '.join(missing))
    m = re.search(r"\n    assets: \[(.*?)\n    \],", text, re.S); declared = set(re.findall(r"'([a-z][a-z0-9_]*)'", m.group(1))) if m else set()
    for name in ('WORLD_REUSE', 'WORLD_STANDINS', 'WORLD_REUSE_OLD'):
        i = text.find('const %s = {' % name)
        if i >= 0: declared |= set(re.findall(r"^\s+([a-z][a-z0-9_]*):", text[i:text.find('\n  };', i)], re.M))
    undeclared = sorted(k for k in used if k not in declared)
    if undeclared: die("the chapter loads keys it never declares, so they are never drawn (add each to its assets, or to WORLD_REUSE with its reason): " + ', '.join(undeclared))


def sounds_own(C, S, text, rows):
    """a quoted name that is some OTHER chapter's sound: build.py would count this chapter as asking for it, and the sound would leave its own chapter's pack for the shared one (v27.0)"""
    audio, phone = os.path.join(ROOT, 'assets', 'audio'), os.path.join(C['here'], 'voices', 'phone.json')
    own = {r['key'] for r in rows} | {r['phone'] for r in rows if r.get('phone')} | set(C.get('reused_sounds') or [])
    if os.path.isfile(phone): own |= {k + 'tel' for k in json.load(open(phone, encoding='utf-8'))}      # (a line's phone copy: its key + 'tel')
    if not os.path.isdir(audio): return
    quoted = set(re.findall(r"'(?=([\w-]+)')", text))      # (every quoted word once: 1,500 sounds looked for one at a time in the whole text took four seconds a chapter)
    theirs = sorted(s[:-4] for s in os.listdir(audio) if s.endswith('.mp3') and s[:-4] not in own and not s.startswith(C['own_fx']) and (s[:-4] in quoted if re.fullmatch(r'[\w-]+', s[:-4]) else ("'%s'" % s[:-4]) in text))
    if theirs: die('the chapter names, in quotes, sounds that are not its own (rename, or declare the reuse and take them off this list): ' + ', '.join(theirs))


def node_check(C, text, parts):
    """node --check and the build's own static scans, on the assembled text, before it is written"""
    d = tempfile.mkdtemp(prefix=C['key'] + '-'); tmp = os.path.join(d, C['key'] + '.js')
    try:
        with open(tmp, 'wb') as f: f.write(text.encode('utf-8'))
        run = lambda cmd: subprocess.run(cmd, capture_output=True, text=True, cwd=ROOT)
        try: r = run(['node', '--check', tmp])
        except FileNotFoundError: die('node is not on the path: the assembled file cannot be checked, so it is not written')
        if r.returncode != 0: die('the assembled file fails node --check, and is not written:\n' + (r.stderr or r.stdout).replace(tmp, C['key'] + '.js'))
        for scan in C.get('scans') or []:
            r = run(['node', os.path.join(ROOT, scan), tmp])
            if r.returncode != 0: die('the assembled file fails %s, and is not written:\n%s' % (scan, ((r.stdout or '') + (r.stderr or '')).replace(tmp, C['key'] + '.js')[-4000:]))
        # (R159) no code swallowed by a comment laid in the middle of its line: caught here, the moment it is written, and again by the build
        r = run(['node', os.path.join(ROOT, 'tools/swallowscan.mjs')] + parts) if C.get('swallow') else None
        if r is not None and r.returncode: die('code swallowed by a comment:\n' + r.stdout)
    finally:
        try: os.unlink(tmp)
        except OSError: pass
        os.rmdir(d)


# ---------------------------------------------------------------- the assembly

def part_names(C, folder, skip=()):
    if not os.path.isdir(folder): die('%s has no parts yet: %s%s' % (C['key'], rel(folder), ' (cut them: python3 -I tools/chapterparts.py split %s)' % C['key'] if C.get('cuts') else ''))
    there = sorted(f for f in os.listdir(folder) if f.endswith('.js'))
    if C.get('order'):
        gone, more = [f for f in C['order'] if f not in there], [f for f in there if f not in C['order']]
        if gone or more: die('%s: `order` and the folder of parts differ: %s' % (rel(C['told']), '; '.join(([('not there: ' + ', '.join(gone))] if gone else []) + ([('not in the order: ' + ', '.join(more))] if more else []))))
        there = list(C['order'])
    return [f for f in there if f not in skip]


def assemble(C, folder=None, skip=(), tests=True, trace=None):
    """the chapter's text, its parts' paths, its lines. `tests` False: the text alone (is the file what its parts make?). `trace`, a list: where each line of the text comes from: (its part, the line in it, from 0), or (None, what wrote it)"""
    folder = folder or os.environ.get('ENC_PARTS') or os.path.join(C['here'], C.get('parts', 'parts')); S, rows, pace, speakers, srcs = C.get('script'), [], 0, {}, {}
    if S is not None: S['path'] = os.path.join(C['here'], S.get('file', 'script/lines.json')); pace, speakers, rows = read_script(S)
    air = read_breaths(C, S, rows) if S and S.get('breaths') else None

    def source(kind):
        if kind not in srcs:
            if kind not in C['copy']: die('//@@%s is used but `copy` names no file for it' % kind)
            name, pin, says = (list(C['copy'][kind]) + [True])[:3]
            text = open(os.path.join(ROOT, name), encoding='utf-8').read(); got = sha(text)
            if pin is None: die('//@@%s is used but %s is not pinned: pin its sha1 (%s) first' % (kind, name, got))
            if got != pin: die('%s has changed (sha1 %s, pinned %s): check every //@@%s range against it, then re-pin' % (name, got, pin, kind))
            srcs[kind] = (name, text.split('\n'), says)
        return srcs[kind]

    parts, copied, lined, aired, out, whence = part_names(C, folder, skip), [], 0, 0, [], []
    raw = C['join'] == 'bytes'
    for name in parts:
        body = open(os.path.join(folder, name), 'rb').read().decode('utf-8'); mark, frm = [], []
        if raw and body and not body.endswith('\n') and name != parts[-1]: die('%s: %s does not end with a line of its own: the next part would stand on its last line' % (C['key'], name))
        if raw and not re.search(r'(?m)^//@@', body): out.append(body); whence.extend((name, i) for i in range(body.count('\n') + (not body.endswith('\n') and body != ''))); continue
        for at, ln in enumerate(body.split('\n')):
            while len(frm) < len(mark): frm.append(frm_was)
            frm_was = (name, at)
            if ln == '//@@LINES': mark.extend(lines_block(S, pace, speakers, rows)); lined += 1; frm_was = (None, "the lines' tables, written from %s" % rel(S['path'])); continue
            if ln == '//@@AIR': mark.extend(air_block(S, air)); aired += 1; frm_was = (None, 'the breaths, written from %s' % S['breaths']); continue
            c = re.match(r'^//@@CUE (\w+)$', ln)
            if c:
                # (15 Dec 2026: a film's voiced lines as LITERAL cues in the film's own source, at each line's own start: the engine warms what a film cues by reading the film's source; v10.2)
                if c.group(1) not in S['at'] and c.group(1) not in (S.get('films') or []): die('%s: //@@CUE names no place: %s' % (name, c.group(1)))
                mark.extend("        if (T.%s != null) sfx(T.%s, '%s', 1);" % (r['key'], r['key'], r['key']) for r in rows if r['at'] == c.group(1) and 'secs' in r)
                mark.extend(breath_cues(air, c.group(1)) if air else []); frm_was = (None, "the lines' cues of %s, written from %s" % (c.group(1), rel(S['path']))); continue
            m = re.match(r'^//@@(COPY\d*) (\d+)-(\d+)(?: :: (.+))?\s*$', ln.strip() if C['join'] == 'kept' else ln)      # (v25.0's markers may stand indented)
            if not m:
                if ln.startswith('//@@'): die('%s: a marker that is not understood: %s' % (name, ln))
                mark.append(ln); continue
            kind, a, b, head = m.group(1), int(m.group(2)), int(m.group(3)), m.group(4); src, lines, says = source(kind)
            if not (1 <= a <= b <= len(lines)): die('%s: bad range %d-%d' % (name, a, b))
            if says and not head: die('%s: the marker does not say how line %d of %s begins' % (name, a, src))
            if head and not lines[a - 1].lstrip().startswith(head): die('%s: line %d of %s begins %r, not %r' % (name, a, src, lines[a - 1].lstrip()[:60], head))
            mark.extend(lines[a - 1:b]); copied.append((src, lines, a, b)); frm_was = (None, 'lines %d to %d of %s, copied by %s' % (a, b, src, name))
        while len(frm) < len(mark): frm.append(frm_was)
        if raw: out.append('\n'.join(mark)); whence.extend(frm[:-1] if mark[-1] == '' else frm); continue
        out.extend(mark); whence.extend(frm)
        if C['join'] == 'lines' and out and out[-1] == '': out.pop(); whence.pop()            # a part's own last newline
    if S and lined != 1: die('the //@@LINES marker must stand exactly once in the parts (found %d)' % lined)
    if air is not None and aired != 1: die('the //@@AIR marker must stand exactly once in the parts (found %d)' % aired)
    text = ''.join(out) if raw else '\n'.join(out)
    if C['join'] == 'lines' or (C['join'] == 'kept' and not text.endswith('\n')): text += '\n'
    for e in C['edits']:
        n = text.count(e['old'])
        if n != 1: die('an edit matches %d times, not once: %r' % (n, e['old'][:80]))
        if trace is not None: a = text.count('\n', 0, text.index(e['old'])); whence[a:a + e['old'].count('\n') + 1] = [(None, 'an edit of this chapter\'s own list, which begins %r' % e['new'].strip()[:50])] * (e['new'].count('\n') + 1)
        text = text.replace(e['old'], e['new'])
    if trace is not None: trace[:] = whence[:text.count('\n') + (not text.endswith('\n'))]
    if not tests: return text, [os.path.join(folder, p) for p in parts], rows
    if C.get('signed') is not None: signatures(C, text, copied)
    if C.get('assets_named'): assets_used(text)
    # the card lines and the choices' own `say` are one sentence in two places (the sheet edits the chapter's; the voice says the script's): held together here
    for r in rows:
        if r['at'] != 'card': continue
        want = "say: '%s'" % r['text'].replace("'", '’')
        if text.count(want) != 1: die("the card line %s and its choice's `say` differ: the chapter must carry %s" % (r['key'], want))
    if S and C.get('own_fx'): sounds_own(C, S, text, rows)
    return text, [os.path.join(folder, p) for p in parts], rows


def summary(C, text, parts, rows):
    by = {}
    for r in rows: by[r['who']] = by.get(r['who'], 0) + 1
    say = '%d parts, %d lines of code' % (len(parts), text.count('\n'))
    if rows: say += ', %d spoken lines (%s; %d measured, %d chants)' % (len(rows), ', '.join('%s %d' % kv for kv in by.items()), sum(1 for r in rows if 'secs' in r), sum(1 for r in rows if r.get('chant')))
    return say + ', sha1 ' + sha(text)[:12]


# ---------------------------------------------------------------- an old assembler's constants, taken over

def reasons(path):
    """the comments that stand over each edit of an old assembler's EDITS, in the edits' order: its reason"""
    src = open(path, encoding='utf-8').read(); tree = ast.parse(src); node = next(n.value for n in tree.body if isinstance(n, ast.Assign) and getattr(n.targets[0], 'id', '') == 'EDITS')
    com = [(t.start[0], t.string.lstrip('#').strip()) for t in tokenize.generate_tokens(io.StringIO(src).readline) if t.type == tokenize.COMMENT]; out, prev = [], node.lineno
    for e in node.elts:
        out.append(' '.join(s for n, s in com if prev <= n <= e.lineno and s)); prev = e.end_lineno + 1
    return out


def own(key):
    f = configs().get(key) or die('no chapter.json tells of %r' % key); J = json.load(open(f, encoding='utf-8'))
    if not J.get('old'): die('%s is its own already' % rel(f))
    before = assemble(config(key))[0]; D = from_old(J); why = reasons(os.path.join(ROOT, J['old']))
    if len(why) != len(D['edits']): die('the reasons (%d) and the edits (%d) of %s do not pair' % (len(why), len(D['edits']), J['old']))
    D['edits'] = [dict(([('why', w)] if w else []) + [('old', e['old']), ('new', e['new'])]) for w, e in zip(why, D['edits'])]; was = J.pop('old'); J['record'] = was; S = J.get('script')
    for k, v in D.items():
        if k in ('at', 'key_re', 'num', 'breaths') and S is not None: S.setdefault(k, v)
        else: J.setdefault(k, v)
    tmp = f + '.tmp'; open(tmp, 'w', encoding='utf-8').write(json.dumps(J, ensure_ascii=False, indent=1) + '\n'); keep = open(f, 'rb').read(); os.replace(tmp, f)
    if assemble(config(key))[0] != before:
        open(tmp, 'wb').write(keep); os.replace(tmp, f); die('taken over, %s came out another file: put back as it was' % key)
    print('%s holds its own constants now (%d edits, %d with their reason); %s is a record: never run again' % (rel(f), len(D['edits']), sum(1 for w in why if w), was))


def blob(b):
    """a file's name in git's own store: so an earlier version of a chapter is known by its bytes"""
    return sha(b'blob %d\0' % len(b) + b)


def versions(out):
    """every version git knows of a file, the newest first (None: git cannot say here)"""
    r = subprocess.run(['git', 'log', '--format=', '--raw', '--no-abbrev', '--no-renames', '-n', '400', '--', out], cwd=ROOT, capture_output=True, text=True)
    return [l.split()[3] for l in r.stdout.split('\n') if l.startswith(':')] if r.returncode == 0 else None


def changed(C, made, there):
    """which of the two was changed: 'parts' (the file is as it was last put together here, or as it was committed), 'file' (its parts still make a version of it that stood before), 'both', or '' where git cannot say"""
    if sha(there) == wrote(C['out']): return 'parts'
    V = versions(C['out'])
    return '' if not V else 'file' if blob(made) in V else 'parts' if blob(there) == V[0] else 'both'


def why_not(C, made, there, trace):
    """a chapter whose file is not what its parts make: where the two part, which was changed, and what mends it"""
    a, b = made.decode('utf-8').split('\n'), there.decode('utf-8', 'replace').split('\n'); i = next((i for i, (x, y) in enumerate(zip(a, b)) if x != y), min(len(a), len(b)))
    from_, k = trace[min(i, len(trace) - 1)] if trace else (None, 'nothing'), C['key']
    take, put = 'python3 -I tools/chapterparts.py same %s' % k, 'python3 -I tools/assemble.py --chapter %s' % k
    say = ['%s IS NOT WHAT ITS PARTS MAKE: they part at line %d of it (%s)' % (C['out'], i + 1, '%s, line %d' % (from_[0], from_[1] + 1) if from_[0] else from_[1]),
           '    the file:  ' + (b[i].strip()[:150] if i < len(b) else '(it has ended)'), '    its parts: ' + (a[i].strip()[:150] if i < len(a) else '(they have ended)') + (' (only the blanks differ)' if i < min(len(a), len(b)) and a[i].split() == b[i].split() else '')]
    say.append({'file': '    THE FILE WAS CHANGED BY HAND, its parts were not. Carry the change into them: ' + take,
                'parts': '    ITS PARTS WERE CHANGED and the file was not put together since: ' + put,
                'both': '    BOTH WERE CHANGED. If the file was changed by hand, this lays that change on the parts as they are now: %s ; if it is only an older putting together of them: %s --over' % (take, put),
                '': '    if its parts were changed: %s ; if the file was changed by hand: %s' % (put, take)}[changed(C, made, there)])
    return '\n'.join(say)


def same(keys, brief=False):
    bad, good, where = [], 0, configs()
    for k in keys:
        if k not in where: die('no chapter.json tells of %r' % k)
    for k in keys or sorted(where):
        C = config(k); folder = os.path.join(C['here'], C.get('parts', 'parts')); f = os.path.join(ROOT, C['out']); H = C.get('ahead')
        if not os.path.isfile(f): bad.append('%-6s %s is not there' % (k, C['out'])); continue
        there, trace = open(f, 'rb').read(), []
        try: made = assemble(C, folder, tests=False, trace=trace)[0].encode('utf-8')      # (the folder said: ENC_PARTS is one chapter's private copy, never what is committed)
        except SystemExit as e: bad.append('%-6s CANNOT BE PUT TOGETHER: %s' % (k, str(e).replace('assemble: ', '', 1))); continue
        if made == there and not H: good += 1; brief or print('%-6s the same, to the byte  %s' % (k, C['out'])); continue
        if H and sha(there) == H['file'] and sha(made) == H.get('made', sha(made)): good += 1; brief or print('%-6s held at %s, as it is live; its parts are ahead of it: %s' % (k, H['file'][:12], H['why'])); continue
        if H and sha(there) == H['file']: bad.append('%-6s ITS PARTS WERE CHANGED, and the change is not in the game (they hold work that is set aside besides: %s). This lays the change alone on its file: python3 -I tools/assemble.py --chapter %s' % (k, H['why'], k)); continue
        if made == there: bad.append('%-6s WHAT IS SET ASIDE IS IN %s NOW (%s). If it is not meant to be: git checkout -- %s ; if today is the day: python3 -I tools/assemble.py --chapter %s --with-ahead' % (k, C['out'], H['why'], C['out'], k)); continue
        if H: bad.append('%-6s %s WAS CHANGED while its parts are ahead of it (%s). This lays the change on them too, and holds the file at what it is now: python3 -I tools/chapterparts.py same %s' % (k, C['out'], H['why'], k)); continue
        bad.append('%-6s %s' % (k, why_not(C, made, there, trace)))
    if not keys:
        told = {config(k)['out'] for k in where}
        for d, _, fs in sorted(os.walk(os.path.join(ROOT, 'src/chapters'))):
            for n in sorted(fs):
                o = rel(os.path.join(d, n))
                if n.endswith('.js') and n != 'chtest.js' and o not in told: bad.append('%-6s no chapter.json tells of %s: every chapter is made of parts (masters/up/README.md); only the fixture, chtest.js, is one file' % (n[:-3], o))
    print('\n'.join(bad + ['%d chapters, each the very file its parts make' % good if not bad else '%d of %d chapters REFUSED' % (len(bad), good + len(bad))])); return 1 if bad else 0


def touched(paths):
    """the chapters whose folder holds one of these paths, in the chapters' order; and those whose file alone is among them"""
    out, alone = [], []
    for k, f in sorted(configs().items()):
        home = rel(os.path.dirname(f)) + '/'; J = json.load(open(f, encoding='utf-8')); parts = os.path.join(os.path.dirname(f), J.get('parts', 'parts')); has = os.path.isdir(parts); seams = os.path.join(parts, 'a_twins.js')
        worn = open(seams, encoding='utf-8').read() if os.path.isfile(seams) and any(p.endswith('.glb') for p in paths) else ''        # (a body's new file alone changes the table of its seams too: build 216's walk said nothing here, 25 Dec 2026)
        if has and (any(p.startswith(home) and re.match(r'(parts|script|pinned|sound/breath)/|chapter\.json$|assemble\.py$', p[len(home):]) for p in paths) or (worn and any(p.endswith('.glb') and re.search(r'\b%s\b' % re.escape(os.path.basename(p)[:-4]), worn) for p in paths))): out.append(k)
        elif has and J['out'] in paths: alone.append(k)
    return out, alone


def memory(name):
    """a file of this working copy's own, in git's folder (never committed); None where there is no git"""
    r = subprocess.run(['git', 'rev-parse', '--git-dir'], cwd=ROOT, capture_output=True, text=True)
    return os.path.join(ROOT, r.stdout.strip(), name) if r.returncode == 0 else None


def wrote(out, b=None):
    """what was last put together here, by its sha1: a file that is still that is ours to write over"""
    f = memory('enc-assembled.json')
    if not f: return ''
    try: M = json.load(open(f, encoding='utf-8'))
    except (OSError, ValueError): M = {}
    if b is None: return M.get(out, '')
    M[out] = sha(b); open(f + '.tmp', 'w', encoding='utf-8').write(json.dumps(M)); os.replace(f + '.tmp', f)
    d = memory('enc-same'); os.makedirs(d, exist_ok=True); open(os.path.join(d, os.path.basename(out) + '.tmp'), 'wb').write(b if isinstance(b, bytes) else b.encode('utf-8')); os.replace(os.path.join(d, os.path.basename(out) + '.tmp'), os.path.join(d, os.path.basename(out)))


def same_last(out):
    """THE VERY TEXT THE FILE AND ITS PARTS LAST BOTH WERE, in this working copy (Chad's R427, 1 Jan 2027: "Why did you keep overwriting things you are not supposed to?"): what either side is held against to know which of them has changed since; else the last commit's"""
    f = memory('enc-same'); f = f and os.path.join(f, os.path.basename(out))
    if f and os.path.isfile(f):
        b = open(f, 'rb').read()
        if sha(b) == wrote(out): return b
    r = subprocess.run(['git', 'show', 'HEAD:' + out], cwd=ROOT, capture_output=True); return r.stdout if r.returncode == 0 else None


def by_hand(C, text, out):
    """what stands in the chapter's file and never came from its parts would go now with not a word: it stops here instead"""
    if not os.path.isfile(out): return
    there, made = open(out, 'rb').read(), text.encode('utf-8'); side = changed(C, made, there) if there != made else ''
    if side in ('', 'parts'): return
    B = subprocess.run(['git', 'show', 'HEAD:' + C['out']], cwd=ROOT, capture_output=True).stdout if side == 'both' else made
    F, P, B = (collections.Counter(x.decode('utf-8', 'replace').split('\n')) for x in (there, made, B))
    put, gone = [l for l in F if l.strip() and F[l] > max(P[l], B[l]) and not SEAM_ROW.match(l)], [l for l in B if l.strip() and F[l] < min(P[l], B[l]) and not SEAM_ROW.match(l)]
    if put or gone: die('%s holds what neither its parts nor the last commit has (%s): it was changed by hand, or is an older putting together. Nothing is written over it. Changed by hand: python3 -I tools/chapterparts.py same %s lays the change on the parts. Only older: --over' % (C['out'],
                        ' and '.join((['%d lines put in (the first: %s)' % (len(put), put[0].strip()[:100])] if put else []) + (['%d taken out (the first: %s)' % (len(gone), gone[0].strip()[:100])] if gone else [])), C['key']))


def seams(C, text, part):
    """(the text, and how the part is to read: written with the chapter, or not at all) A CHAPTER'S TABLE OF SEAMS WRITES ITSELF (24 Dec 2026): its a_twins.js holds what the search for a seam's twins found in each body's file, so that no phone searches again at every loading; a body made again needs its row made again. Before anything is written tools/twins.mjs
    holds each file's sha1 against the one its row was made from, and makes the rows of those that differ with the chapter's own search: in the text, and in the part where the chapter is put together in its own place (commit both)"""
    if 'THE FILES IT WAS MADE FROM' not in text: return text, None
    with tempfile.TemporaryDirectory(prefix=C['key'] + '-') as d:
        tmp = os.path.join(d, C['key'] + '.js'); open(tmp, 'w', encoding='utf-8').write(text); own = os.path.join(d, 'a_twins.js'); was = open(part, encoding='utf-8').read() if part else ''
        if part: open(own, 'w', encoding='utf-8').write(was)
        r = subprocess.run(['node', os.path.join(ROOT, 'tools/twins.mjs'), C['key'], '--write', '--from', tmp, tmp] + ([own] if part else []), capture_output=True, text=True, cwd=ROOT)
        if r.returncode: die('the table of seams could not be made again, and nothing is written (tools/twins.mjs):\n' + (r.stdout + r.stderr)[-3000:])
        new, now = open(tmp, encoding='utf-8').read(), open(own, encoding='utf-8').read() if part else ''
    if new != text: print(r.stdout.strip() + (', in the part too' if part else ' (in the text alone)'))
    return new, now if now != was else None


SEAM_ROW = re.compile(r'\s*THE FILES IT WAS MADE FROM|\s+\w+: \{ (\d+: \[[^\]]*(\[[^\]]*\][^\]]*)*\](, )?)+ \},?$')      # (a line of that table: a machine's, nobody's change by hand)


def hold(C, **sums):
    """the sums a held chapter stands at, in its chapter.json: `file` the file's, `made` what its parts make; none at all takes `ahead` out"""
    J = json.load(open(C['told'], encoding='utf-8')); J['ahead'].update(sums) if sums else J.pop('ahead'); tmp = C['told'] + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(json.dumps(J, ensure_ascii=False, indent=1) + '\n'); os.replace(tmp, C['told'])


def stood(C):
    """the last commit at which a held chapter's file and its parts stood as its chapter.json says they do: (the file, what its parts made), put together beside by this very tool; None where git cannot say. (From there every change is carried, so patches laid one over another before a commit are carried whole, and so are parts committed alone)"""
    home = rel(C['here']) + '/'; g = lambda *a, **k: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, **k); tried = set()
    for c in g('log', '--format=%H', '-n', '60', '--', home, C['out'], text=True).stdout.split():
        F = {l.split('\t')[1]: l.split()[2] for l in g('ls-tree', '-r', c, home, C['out'], text=True).stdout.split('\n') if l}; F = {f: h for f, h in F.items() if f == C['out'] or re.match(r'(parts|script|pinned|sound/breath)/|chapter\.json$|assemble\.py$', f[len(home):])}
        if home + 'chapter.json' not in F or C['out'] not in F: return None
        if (k := tuple(sorted(F.items()))) in tried: continue
        tried.add(k); blob = lambda f: g('cat-file', 'blob', F[f]).stdout; H, file = json.loads(blob(home + 'chapter.json')).get('ahead'), blob(C['out'])
        if not H: return None                   # (nothing was set aside yet: what its parts have been ahead by since would go in with the change)
        if sha(file) != H['file']: continue
        with tempfile.TemporaryDirectory(prefix=C['key'] + '-') as d:
            for f in F: os.makedirs(os.path.dirname(os.path.join(d, f)), exist_ok=True); open(os.path.join(d, f), 'wb').write(blob(f))
            os.makedirs(os.path.join(d, 'tools')); shutil.copyfile(os.path.abspath(__file__), os.path.join(d, 'tools/assemble.py')); m = old_module(os.path.join(d, 'tools/assemble.py'))
            try: made = m.assemble(m.config(C['key']), os.path.join(d, home, C.get('parts', 'parts')), tests=False)[0].encode('utf-8')
            except SystemExit: continue
        if H.get('made') in (None, sha(made)): return file, made
    return None


def held(C, H, text, parts):
    """A CHAPTER WHOSE PARTS ARE AHEAD OF IT (25 Dec 2026: a list of sounds was changed in episode 5 chapter 2's parts, and --touched put Darren's moving face, begun and set aside, into the game with a NOTE for a word of warning): what was changed in its parts,
    and nothing else of them, is laid on its file"""
    f, k = os.path.join(ROOT, C['out']), C['key']; there, made = open(f, 'rb').read() if os.path.isfile(f) else b'', text.encode('utf-8')
    if sha(there) != H['file']: die('%s was changed while its parts are ahead of it (%s). This lays the change on them too, and holds the file at what it is now: python3 -I tools/chapterparts.py same %s\nNothing is written' % (C['out'], H['why'], k))
    if sha(made) == H.get('made'): print('%s: held at %s, as it is live: nothing of its parts was changed (set aside in them: %s)' % (k, H['file'][:12], H['why'])); return
    had = stood(C)
    if had is None: die('%s: git cannot say here what its parts made before this change, so it cannot be told from what is set aside in them (%s). Nothing is written' % (k, H['why']))
    with tempfile.TemporaryDirectory(prefix=k + '-') as d:
        three = [os.path.join(d, n) for n in ('the-file', 'before', 'its-parts')]
        for n, b in zip(three, (had[0], had[1], made)): open(n, 'wb').write(b)
        r = subprocess.run(['git', 'merge-file', '-p', '-q'] + three, capture_output=True); want = r.stdout
    if r.returncode:
        m = re.search(rb'(?ms)^<<<<<<< [^\n]*\n(.*?)^>>>>>>> ', want)
        die('%s: the change in its parts stands on lines that are set aside in them (%s), in %d places; which of them belong in the game now is a person\'s to say (over the line of ====: the game\'s; under it: the parts\'):\n%s\nLay the change in %s by hand as well, then say that both are right as they stand: python3 -I tools/assemble.py --hold %s . Nothing is written' % (k, H['why'], r.returncode, m[1].decode('utf-8', 'replace')[:900] if m else '', C['out'], k))
    if C.get('node', C['join'] == 'bytes') or C.get('scans'): node_check(C, want.decode('utf-8'), parts)
    a, b = (collections.Counter(x.split(b'\n')) for x in (there, want))
    if want != there: open(f + '.tmp', 'wb').write(want); os.replace(f + '.tmp', f)
    hold(C, file=sha(want), made=sha(made))
    print('%s: the change in its parts, alone, is laid on %s: %d lines in, %d out, sha1 %s. What is set aside stays out of the game (%s). Commit its parts, its file and %s together' % (k, C['out'], sum((b - a).values()), sum((a - b).values()), sha(want)[:12], H['why'], rel(C['told'])))


def hold_as_is(key):
    """a change laid by hand in a held chapter's file AND in its parts, because it stands on lines that are set aside: both are right, and their sums are written down"""
    C = config(key); H = C.get('ahead') or die('nothing is set aside in %s: it is what its parts make' % key); text, parts, _ = assemble(C); there = open(os.path.join(ROOT, C['out']), 'rb').read(); node_check(C, there.decode('utf-8'), parts)
    if text.encode('utf-8') == there: die('%s is what its parts make, what is set aside (%s) with it' % (C['out'], H['why']))
    hold(C, file=sha(there), made=sha(text)); print('%s: held at %s, its parts at %s, by hand. Commit its parts, its file and %s together' % (key, sha(there)[:12], sha(text)[:12], rel(C['told'])))


def write(C, folder=None, skip=(), out=None, check=False, over=False, ahead=False):
    text, parts, rows = assemble(C, folder, skip); mine = [p for p in parts if os.path.basename(p) == 'a_twins.js'] if out is None and not check else []
    text, table = seams(C, text, mine[0] if mine else None)
    if C.get('node', C['join'] == 'bytes') or C.get('scans'): node_check(C, text, parts)
    say = summary(C, text, parts, rows)
    if check: print('ok: ' + say + ' (not written)'); return
    H = C.get('ahead')
    if ahead and (out or not H): die('--with-ahead: %s' % ('a scratch copy (--out) is always all of its parts' if out else 'nothing is set aside in %s' % C['key']))
    if H and not out and not ahead:
        if skip or os.path.realpath(os.path.dirname(parts[0])) != os.path.realpath(os.path.join(C['here'], C.get('parts', 'parts'))): die('%s is held while its parts are ahead of it (%s): from other parts, or without one, only a scratch copy is made (--out)' % (C['key'], H['why']))
        held(C, H, text, parts)
        if table is not None: open(mine[0] + '.tmp', 'w', encoding='utf-8').write(table); os.replace(mine[0] + '.tmp', mine[0])      # (its rows go into its part as they do in every other chapter: 25 Dec 2026, the first held chapter with a table)
        return
    if ahead: print('%s: what was set aside goes into the game now: %s. `ahead` is out of %s' % (C['key'], H['why'], rel(C['told']))); hold(C); over = True
    own_file = not out; out = os.path.abspath(out) if out else os.path.join(ROOT, C['out']); os.makedirs(os.path.dirname(out), exist_ok=True); tmp = out + '.tmp'
    if own_file and not over: by_hand(C, text, out)
    if table is not None: open(mine[0] + '.tmp', 'w', encoding='utf-8').write(table); os.replace(mine[0] + '.tmp', mine[0])
    with open(tmp, 'wb') as f: f.write(text.encode('utf-8'))
    os.replace(tmp, out)
    if own_file: wrote(C['out'], text.encode('utf-8'))
    print('wrote %s: %s' % (rel(out) if out.startswith(ROOT + os.sep) else out, say))      # (written beside and laid over: a kept copy of the project may share the old one's bytes)
    # (v34.0, 24 Dec 2026, H-SPEED: a chapter with lighter lists of its own things, props/cuts.json: the lists of a thing made again are cut again here, by themselves; a fifth of a second when nothing has changed. A folder without the models or the tools is told so and left alone)
    if folder is None and out == os.path.join(ROOT, C['out']) and os.path.isfile(os.path.join(os.path.dirname(configs().get(C['key'], '/')), 'props/cuts.json')):
        r = subprocess.run(['node', 'tools/cutlists.mjs', C['key']], capture_output=True, text=True, cwd=ROOT)
        print(r.stdout.strip().split('\n')[-1] if r.returncode == 0 else 'the cut lists were not looked at: ' + ([l for l in (r.stderr or r.stdout).split('\n') if 'Error' in l] or ['?'])[0][:160])


def main():
    args = sys.argv[1:]

    def take(flag, many=False):
        got = []
        while flag in args:
            i = args.index(flag)
            if i + 1 >= len(args): die('%s says nothing' % flag)
            got.append(args[i + 1]); del args[i:i + 2]
            if not many: break
        return got if many else (got[0] if got else None)
    if '--own' in args: own(take('--own')); return
    if '--hold' in args: hold_as_is(take('--hold')); return
    if '--same' in args: args.remove('--same'); brief = '--brief' in args; args = [a for a in args if a != '--brief']; sys.exit(same(args, brief))
    over, ahead = '--over' in args, '--with-ahead' in args; args = [a for a in args if a not in ('--over', '--with-ahead')]
    if args == ['--touched']:
        put, alone = touched([l.strip().strip('"') for l in sys.stdin.read().split('\n') if l.strip()])
        for k in put: write(config(k), over=over)
        if alone: sys.path.insert(0, os.path.join(ROOT, 'tools')); sys.dont_write_bytecode = True; import chapterparts; [chapterparts.take(k) for k in alone]
        if not put and not alone: print('no chapter was put together: none of these files is a part of one, or a body whose seams one holds')
        return
    key, out, folder, skip = take('--chapter'), take('--out'), take('--parts'), take('--without', True); check = '--check' in args
    if check: args.remove('--check')
    if not key or args: die('say which chapter: --chapter <key> (and %r is not understood)' % args if args else 'say which chapter: --chapter <key>')
    write(config(key), folder and os.path.abspath(folder), skip, out, check, over, ahead)


if __name__ == '__main__':
    main()
