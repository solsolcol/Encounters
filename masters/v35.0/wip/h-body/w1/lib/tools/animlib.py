#!/usr/bin/env python3
"""tools/animlib.py (v33.0, R17 of the finale) - THE ANIMATION LIBRARY: every take every rigged body in the game already
wears, read from the shipped files themselves, so a motion is REUSED before one is ever generated.

Chad, 20 Dec 2026 (R16, R17 of docs/V33.0-E5C5-PLAN.md): "Why keep wasting credits generating new animations when you
could have just reused old ones"; "You were supposed to maintain an internal animations library so you can easily reuse
things."

It reads only each GLB's JSON chunk (no buffers are decoded: a sampler's input accessor carries its own max, so a take's
length is known without its keys), so the whole of assets/ is read in seconds. For every file with a skin and takes:
  the rig's family (meshy: Hips/Spine01/Spine02 ...; mixamo: mixamorig...; other), its joint count, finger bones or not,
  every take's name and length, the kind of motion its name says (sit, stand, walk, talk, react, other),
  and the chapters that name the file's key.
The judgement of a take (what it really does on a body, what was measured) is the hand-written layer:
docs/animlib-notes.json, keyed "<key>:<take>" (or "*:<take>" for a library take on every body), read beside it.

  python3 -I tools/animlib.py            # writes docs/ANIMATION-LIBRARY.md and docs/animlib.json
  python3 -I tools/animlib.py --find sit # prints every take whose name or note matches (a regular expression)
"""
import json, os, re, struct, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, 'assets')
NOTES = os.path.join(ROOT, 'docs', 'animlib-notes.json')

KINDS = [
    ('sit', re.compile(r'sit|seat|chair|stool|sofa|bench|kneel|cross.?leg|lying|lie_|_lie|sleep|doze|asleep|wheelchair|squat', re.I)),
    ('walk', re.compile(r'walk|run|jog|stride|step_?to|climb|march|sprint|stumble', re.I)),
    ('talk', re.compile(r'talk|chat|answer|speak|listen|gesture|explain|argu|phone|agree|nod|shrug|wave|point', re.I)),
    ('react', re.compile(r'hit|fall|death|die|dodge|react|scared|fear|flinch|recoil|cry|tremble|shake|stand_?up|catching|get_?up|knock|push', re.I)),
    ('stand', re.compile(r'idle|stand|rest|wait|pose|relax|breath', re.I)),
]

def kind_of(name):
    for k, rx in KINDS:
        if rx.search(name):
            return k
    return 'other'

def glb_json(path):
    with open(path, 'rb') as f:
        head = f.read(20)
        if len(head) < 20 or head[:4] != b'glTF':
            return None
        _, _, _, clen, ctype = struct.unpack('<4sIIII', head)
        if ctype != 0x4E4F534A:
            return None
        return json.loads(f.read(clen).decode('utf-8'))

def family(names):
    if any('mixamorig' in n for n in names):
        return 'mixamo'
    s = set(names)
    if 'Hips' in s and ('Spine01' in s or 'Spine02' in s):
        return 'meshy'
    return 'other'

def chapter_index():
    idx = {}
    for p in glob.glob(os.path.join(ROOT, 'src', 'chapters', '**', '*.js'), recursive=True):
        key = os.path.splitext(os.path.basename(p))[0]
        if key in ('chtest',):
            continue
        txt = open(p, encoding='utf-8', errors='replace').read()
        for tok in set(re.findall(r"['\"]([a-z0-9_]{3,40})['\"]", txt)):
            idx.setdefault(tok, set()).add(key)
    return idx

def build():
    notes = json.load(open(NOTES, encoding='utf-8')) if os.path.exists(NOTES) else {}
    chx = chapter_index()
    rows = []
    for path in sorted(glob.glob(os.path.join(ASSETS, '*.glb'))):
        try:
            j = glb_json(path)
        except Exception:
            continue
        if not j or not j.get('skins') or not j.get('animations'):
            continue
        key = os.path.splitext(os.path.basename(path))[0]
        nodes = j.get('nodes', [])
        joints = [nodes[i].get('name', '') for i in j['skins'][0].get('joints', []) if i < len(nodes)]
        fam = family(joints)
        fingers = any(re.search(r'index|thumb|middle|pinky|ring\d|finger', n, re.I) for n in joints)
        takes = []
        for a in j['animations']:
            dur = 0.0
            for s in a.get('samplers', []):
                acc = j['accessors'][s['input']]
                mx = acc.get('max')
                if mx:
                    dur = max(dur, float(mx[0]))
            name = a.get('name') or '(unnamed)'
            note = notes.get(key + ':' + name) or notes.get('*:' + name) or ''
            takes.append({'take': name, 'secs': round(dur, 2), 'kind': kind_of(name), 'note': note})
        rows.append({'key': key, 'file': 'assets/' + os.path.basename(path), 'bytes': os.path.getsize(path),
                     'rig': fam, 'joints': len(joints), 'fingers': fingers,
                     'chapters': sorted(chx.get(key, [])), 'takes': takes})
    return rows

def write(rows):
    with open(os.path.join(ROOT, 'docs', 'animlib.json'), 'w', encoding='utf-8') as f:
        json.dump(rows, f, ensure_ascii=False, indent=1)
    n = sum(len(r['takes']) for r in rows)
    by = {}
    for r in rows:
        for t in r['takes']:
            by.setdefault(t['kind'], []).append((r, t))
    out = []
    out.append('# The animation library')
    out.append('')
    out.append('GENERATED by `python3 -I tools/animlib.py` from the shipped files (assets/*.glb): never edited by hand. What a')
    out.append('take was MEASURED and JUDGED to do on a body is the hand-written layer, docs/animlib-notes.json, shown in the last')
    out.append('column. Chad, 20 Dec 2026 (R16, R17 of docs/V33.0-E5C5-PLAN.md): "Why keep wasting credits generating new')
    out.append('animations when you could have just reused old ones"; "You were supposed to maintain an internal animations library')
    out.append('so you can easily reuse things." READ THIS BEFORE ANY MOTION IS MADE: a take already here is reused first (laid on')
    out.append('another body by `node tools/retarget.mjs <take file> <target file> <out> <take> same`, rotations in world space,')
    out.append('the hips scaled by the two rigs\' measured hip heights), measured and photographed like any take; a new one is')
    out.append('generated only where nothing here fits. Run the tool again whenever a person or a take is added.')
    out.append('')
    out.append('**EVERY WALK PASSES `node tools/gaitsym.mjs <file> <take>` BEFORE IT IS CAST** (R207, 24 Dec 2026: "I dont know why cheryl walks as though she has a limp"): its left step against its right,')
    out.append('the knees as the feet land, the push, the time each foot is down. A left step unlike the right one is a limp, and no still picture shows it.')
    out.append('')
    out.append('%d rigged files, %d takes. Rig families: %s.' % (len(rows), n, ', '.join(
        '%s %d' % (fam, sum(1 for r in rows if r['rig'] == fam)) for fam in ('meshy', 'mixamo', 'other'))))
    out.append('')
    for kind in ('sit', 'stand', 'walk', 'talk', 'react', 'other'):
        items = by.get(kind, [])
        if not items:
            continue
        out.append('## %s (%d)' % ({'sit': 'Seated, kneeling, lying', 'stand': 'Standing and resting', 'walk': 'Walking and running',
                                    'talk': 'Talking, listening, gestures', 'react': 'Reactions', 'other': 'Everything else'}[kind], len(items)))
        out.append('')
        out.append('| take | body (file) | rig | secs | chapters | judged |')
        out.append('|---|---|---|---|---|---|')
        for r, t in sorted(items, key=lambda x: (x[1]['take'].lower(), x[0]['key'])):
            out.append('| %s | %s | %s%s | %.2f | %s | %s |' % (
                t['take'], r['key'], r['rig'], '' if r['fingers'] else ', no fingers', t['secs'],
                ' '.join(r['chapters']) or '-', t['note'].replace('|', '/') or ''))
        out.append('')
    left = (json.load(open(NOTES, encoding='utf-8')) if os.path.exists(NOTES) else {}).get('_not_taken') or {}
    if left:
        out += ['## Bought, measured and not taken (%d)' % len(left), '', 'No shipped file wears these; their files are in the masters. Read before buying a take again.', '', '| take | what it was measured to do |', '|---|---|'] + ['| %s | %s |' % (k, v.replace('|', '/')) for k, v in left.items()] + ['']
    with open(os.path.join(ROOT, 'docs', 'ANIMATION-LIBRARY.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(out) + '\n')
    return n

if __name__ == '__main__':
    rows = build()
    if len(sys.argv) > 2 and sys.argv[1] == '--find':
        rx = re.compile(sys.argv[2], re.I)
        for r in rows:
            for t in r['takes']:
                if rx.search(t['take']) or rx.search(t['note']):
                    print('%-34s %-14s %-6s %6.2f  %-22s %s' % (t['take'], r['key'], r['rig'], t['secs'], ','.join(r['chapters']), t['note'][:90]))
        sys.exit(0)
    n = write(rows)
    print('animlib: %d rigged files, %d takes -> docs/ANIMATION-LIBRARY.md, docs/animlib.json' % (len(rows), n))
