"""One source, two builds.

HOSTED  -> dist/            what actually ships to Netlify: a small page, the
                            engine, the chapter file, and every heavy asset as
                            its own fingerprinted file the browser caches for
                            a year. Zipped ready to drag onto the Deploys page.

EMBEDDED -> hellnote.html   the whole game in a single file, bytes inlined —
                            for the claude.ai preview link (whose sandbox can't
                            fetch) and as the anywhere-fallback. wrap.py then
                            mirrors it into wrapped.html for the harnesses.

The engine never knows which build it is in: build.py either fills the
__ASSET_MAP_B64__ token with real URLs (hosted) or fills the EMBED tokens with
base64 bytes (embedded). assetBytes() in main.js is the seam.
"""
import pathlib, base64, hashlib, json, re, shutil, zipfile

VERSION = "33.0"
# (v30.0, build 42; Chad, 9 Dec 2026, R111: "And why does the version number not show the build number on the live
# site?") THE BUILD NUMBER, as the tracker of the chapter in work counts them (docs/V30.0-E5C2-BUILD.md: "Build 42"):
# shown beside the version on the title screen and on ?diag, so the build on a phone can be told at a glance and held
# against a report. BUMPED WITH EVERY BUILD THAT GOES LIVE, in the commit that makes it; a new chapter's run starts
# again at 1 with its own version above.
BUILD = "307"

d = pathlib.Path(__file__).resolve().parent
# (24 Dec 2026, R225 and R228) WHAT HAS NOT CHANGED IS NOT DONE AGAIN: the name each asset's bytes give it, and what went into each sound pack, are kept from one build to the next in node_modules/.cache/enc-files.json, each
# under the file's own place, size and moment of writing. ENC_FRESH=1, or that file thrown away, and everything is read again
import os
KEPT_AT = d / 'node_modules' / '.cache' / 'enc-files.json'
try: KEPT = {} if os.environ.get('ENC_FRESH') else json.loads(KEPT_AT.read_text())
except Exception: KEPT = {}
def print_of(p):
    st = os.stat(p); return [st.st_size, st.st_mtime_ns, st.st_ino]
def put(p, text):      # (a file of its own put in the old one's place, never written INTO it: a copy of the project made of hard links shares every file with its fellows, and what one of them wrote into this memory the others believed)
    new = p.with_name(p.name + '.new'); new.write_text(text); os.replace(new, p)
def md5_of(p):
    k = 'md5|' + str(p.relative_to(d)); now = print_of(p); was = KEPT.get(k)
    if not was or was[:3] != now: was = KEPT[k] = now + [hashlib.md5(p.read_bytes()).hexdigest()]
    return was[3]
shell = (d / 'shell.html').read_text()
# v30.0 (docs/HUD-LAYOUT-PLAN.md §7): THE STYLESHEET'S LENGTHS FOLLOW ONE SCALE. shell.html stays written in plain px and
# rem, the design at full size; here every length in its stylesheet is rewritten to follow two custom properties that are
# 1px and 1 everywhere, and the play HUD's own roots read them from the one scale main.js sets on a squeezed page
# (--hudK). At full size every computed value is the one written (tools/hud/samestyle.mjs proves it element by element);
# the rewrite refuses to run if undoing it does not give shell.html back to the byte. ENC_NO_UNITIZE=1 builds the page
# as written (the "before" that samestyle compares against).
import sys, os, collections
sys.path.insert(0, str(d / 'tools' / 'hud'))
import unitize as _unitize
# v33.0, build 127 (R30 of docs/V33.0-E5C5-PLAN.md): A RULE CUT IN TWO STOPS THE BUILD. The rails' rules were laid inside
# another rule's selector list on 14 Dec 2026 and a chapter's own button was drawn the size of the page in every film,
# menu and card for six days, every check green (tools/hud/cssscan.py; --prove plants each kind it refuses)
import cssscan as _cssscan
_cssscan.check(shell)
_udecls = []
if os.environ.get('ENC_NO_UNITIZE') != '1':
    _ust = collections.Counter()
    _unitize.LOG = _udecls          # (every declaration changed, kept for the phone's own check: dist/hud.html below)
    shell = _unitize.unitize_shell(shell, _ust)
    _unitize.LOG = None
    print('unitize: %d lengths in %d properties follow the one scale (HUD roots: %d)' % (sum(_ust.values()), len(_ust), len(_unitize.HUD_ROOTS)))
bundle = (d / 'bundle.js').read_text()
src = (d / 'src' / 'main.js').read_text()

# Every chapter in src/chapters/, discovered rather than listed: adding a
# chapter is dropping a file in that folder. They are small plain scripts
# and every one is shipped, because advancing a chapter must not cost a
# page load — the engine calls the next chapter's build() in place.
# v7.0: and in its subfolders — episode 2 lives in src/chapters/e2/ (one
# folder per episode, docs/EPISODES-PLAN.md §1); the KEY is still the file's
# stem, so e2/e2c1.js registers as e2c1 wherever it sits.
chap_dir = d / 'src' / 'chapters'
chapters = {p.stem: p.read_text() for p in sorted(chap_dir.rglob('*.js'))}
assert chapters, 'no chapters found in src/chapters/'
assert len(chapters) == len(list(chap_dir.rglob('*.js'))), 'two chapter files share a name'
# v28.0 (21 Nov 2026): A CHAPTER READ FROM A FILE ASSEMBLED APART. While a release builds, helpers go on editing a
# generated chapter's parts and assembling it in place, so the file in src/chapters can hold half-done work.
# ENC_CHAPTER_FROM="key=/abs/path.js[,key2=/abs/path2.js]" reads those chapters from the files named (a chapter
# assembled from committed parts, outside the tree) in place of src/chapters. Absent, nothing changes.
import os as _os
for _spec in filter(None, _os.environ.get('ENC_CHAPTER_FROM', '').split(',')):
    _k, _, _p = _spec.partition('=')
    assert _k in chapters and _p, f'ENC_CHAPTER_FROM: {_spec!r} names no chapter file'
    chapters[_k] = pathlib.Path(_p).read_text()
    print(f'  {_k}: read from {_p} (ENC_CHAPTER_FROM)')
# which episode a chapter belongs to, read off its DATA block (1 when silent)
# v35.0 (28 Dec 2026, src/place): a paint made in a chapter's code carries the name the chapter calls it by (tools/named.py); the finale is as it is, to the byte
import sys as _sys; _sys.path.insert(0, 'tools'); from named import named as _named
_looks = json.loads(pathlib.Path('src/place/looks.json').read_text(encoding='utf-8')) if pathlib.Path('src/place/looks.json').exists() else {}      # (only a chapter with a row there: another is as it was, to the byte)
chapters = {_k: (_named(_t) if _k in _looks and _k not in ('e5c5', 'chtest') else _t) for _k, _t in chapters.items()}

def chapter_episode(text):
    m = re.search(r"\bepisode:\s*(\d+)", text)
    return int(m.group(1)) if m else 1
BOOT = 'ch1'          # the chapter a bare URL starts on; must match main.js
assert BOOT in chapters, f'{BOOT}.js is missing — the engine falls back to it'
strings = (d / 'src' / 'strings.js').read_text()   # every UI word, loaded first

want_amulet = 'SHOW_AMULET = true' in src

# ------------------------------------------------------------ the sound packs
# Every generated sound rides as a JSON pack, {name: base64}. Until v4.2 there
# was exactly ONE, and that is the thing this section exists to undo: every
# player downloaded every chapter's sounds, so chapter 3's twenty-three landed
# on people who never leave chapter 1, and the first download grew with the
# game. It is now SPLIT — a shared pack plus one per chapter — and the split is
# COMPUTED, never declared, because adding a chapter must stay "drop a file in
# a folder" (the same law that shapes chapter_assets below).
#
# A sound belongs to a CHAPTER when exactly one chapter can ask for it and the
# engine never does. Everything else is SHARED. The bias is deliberate and it
# is not symmetric: a sound wrongly left in the shared pack costs a few KB,
# and a sound wrongly moved out of it is a cue that silently never plays —
# which is precisely the failure CLAUDE.md warns no screenshot can catch. So
# anything the analysis cannot positively attribute stays shared.
#
# Two things are read out of main.js rather than duplicated here:
#   * STING_SAMPLE, which maps a cue KIND to the sample behind it — a scene
#     says sfx(t, 'gong'), not 'gong.mp3', so the table is how a cue becomes
#     a file. The table itself is only a VOCABULARY: a row in it proves the
#     kind exists, not that anyone uses it, so it is excluded from the scan
#     for what the engine itself plays.
#   * packWarm([...]) lists, excluded for the same reason — they are decode
#     HINTS. Warming a name whose pack is not loaded is a no-op, so a stale
#     hint (the floor lists still name chapter 2's sounds) must not pin a
#     sound into the shared pack forever.
def _brace_span(text, pat):
    m = re.search(pat, text)
    assert m, f'{pat} not found in main.js'
    i = text.index('{', m.start())
    depth = 0
    for j in range(i, len(text)):
        if text[j] == '{':
            depth += 1
        elif text[j] == '}':
            depth -= 1
            if depth == 0:
                return m.start(), j + 1
    raise AssertionError(f'{pat}: unbalanced braces')


_ta, _tb = _brace_span(src, r"const STING_SAMPLE\s*=\s*\{")
KIND_SAMPLE = dict(re.findall(r"(\w+)\s*:\s*\[\s*'([a-z0-9_]+)'", src[_ta:_tb]))
_engine_src = re.sub(r"packWarm\(\[[^\]]*\]", "packWarm([", src[:_ta] + src[_tb:], flags=re.S)
# v14.16: and the four BUS tables are excluded for the same reason. JAMES_TAKES,
# TEEN_TAKES, CAST_TAKES and WHISPER_TAKES say which audio bus a line plays
# through WHEN it plays; they play nothing. Because they name every spoken line
# in the game, reading them as "the engine plays these" pinned all 273 lines to
# the SHARED pack — so every player downloaded every chapter's dialogue at boot
# (the shared pack had grown to 19.6 MB opus / 33.2 MB mp3 against the 3.9 MB
# v4.2 split it to). A line the engine really plays by name (the scares, the
# faint, the lost line) is named elsewhere in main.js and stays shared. Each
# table must be FOUND, so renaming one breaks the build instead of quietly
# moving every line back.
for _tbl in ('JAMES_TAKES', 'TEEN_TAKES', 'ADULT_TAKES', 'CAST_TAKES', 'WHISPER_TAKES'):   # v16.0: the man's
    _engine_src, _n = re.subn(r"const %s = new Set\(\[[^\]]*\]\)" % _tbl,
                              "const %s = new Set([])" % _tbl, _engine_src, flags=re.S)
    assert _n == 1, f'{_tbl} not found in main.js (build.py blanks it out of the engine scan)'

audio_dir = d / 'assets' / 'audio'          # the mp3s, exactly as they shipped
opus_dir = d / 'assets' / 'audio-opus'      # the same sounds, smaller
audio_dir.mkdir(parents=True, exist_ok=True)
SOUNDS = sorted(p.stem for p in audio_dir.glob('*.mp3'))
assert SOUNDS, 'no sounds found in assets/audio/'


# (24 Dec 2026, R225: every word standing in quotes, once, in place of a search of the whole text for each of 3,389 sounds in each of 26 chapters: 188,000 searches, 44 of the build's 83 seconds. The lookahead lets two
# words share a quote, as the searches did; ENC_PROVE=1 does it both ways and compares)
SOUNDS_SET = set(SOUNDS)
def _quoted(t):
    q = set(re.findall(r"'(?=([^'\n]+)')", t))
    if __import__('os').environ.get('ENC_PROVE') == '1': assert SOUNDS_SET & q == {s for s in SOUNDS if re.search(r"'%s'" % re.escape(s), t)}, 'the quick reading of the sounds differs from the slow one'
    return q


@__import__('functools').lru_cache(maxsize=None)
def chapter_sounds(key):
    """Every sound a chapter can ask for, read out of its own source."""
    t = chapters[key]
    names = set()
    for kind in re.findall(r"\bsfx\(\s*[^,)]+,\s*'([A-Za-z0-9_]+)'", t):
        if kind == 'step':                  # routed to the footstep rotation
            names |= {'step1', 'step2', 'step3', 'step4'}
        elif kind in KIND_SAMPLE:
            names.add(KIND_SAMPLE[kind])
    m = re.search(r"sayPrefix:\s*'(\w+)'", t)
    prefix = m.group(1) if m else 'v'
    names |= {prefix + k for k in re.findall(r"\bk:\s*'([A-D])'", t)}
    # and the catch-all: any sound named outright — ambience beds, the two
    # proximity lines, voiceLine, anything a later chapter invents.
    names |= SOUNDS_SET & _quoted(t)
    return names & set(SOUNDS)


_engine_sounds = SOUNDS_SET & _quoted(_engine_src)
_askers = {}
for _k in chapters:
    for _n in chapter_sounds(_k):
        _askers.setdefault(_n, set()).add(_k)
PACK_OF = {k: sorted(n for n in SOUNDS
                     if _askers.get(n) == {k} and n not in _engine_sounds)
           for k in chapters}
PACK_OF = {k: v for k, v in PACK_OF.items() if v}          # no empty packs
SHARED_SOUNDS = sorted(set(SOUNDS) - {n for v in PACK_OF.values() for n in v})

_owned = [n for v in PACK_OF.values() for n in v]
assert len(_owned) == len(set(_owned)), 'a sound was claimed by two chapters'
assert set(SHARED_SOUNDS) | set(_owned) == set(SOUNDS), 'a sound reached no pack'
# The two ways the split could go wrong, both fatal to the build rather than
# silent in the game. Neither can happen while the rule above holds — a sound
# is only moved out of the shared pack when exactly one chapter asks for it —
# but "provably true today" is how a rule rots, and the symptom of getting it
# wrong is a cue that plays nothing with no error anywhere.
for _k in chapters:
    _reach = set(SHARED_SOUNDS) | set(PACK_OF.get(_k, []))
    _lost = sorted(chapter_sounds(_k) - _reach)
    assert not _lost, f'{_k}: cues no pack it loads would carry: {", ".join(_lost)}'
_stranded = sorted(_engine_sounds - set(SHARED_SOUNDS))
assert not _stranded, ('the engine plays these but they left the shared pack: '
                       + ', '.join(_stranded))

_missing = [n for n in SOUNDS if not (opus_dir / f'{n}.ogg').exists()]
assert not _missing, f'no opus encode for: {", ".join(_missing)}'
_extra = [p.stem for p in opus_dir.glob('*.ogg') if p.stem not in set(SOUNDS)]
assert not _extra, f'opus encode with no mp3: {", ".join(_extra)}'


# (24 Dec 2026) THE TEXT FORM IS WRITTEN FOR THE SINGLE-FILE BUILD'S PACK ALONE (`text`): the others' had been written by every build and read by nobody since v15: 885 MB beside the assets and 3 of this file's 12 seconds; what is left
# of them is taken away here
def write_pack(stem, names, folder, ext, text=False):
    if text:
        body = {n: base64.b64encode((folder / f'{n}{ext}').read_bytes()).decode()
                for n in names}
        put(d / 'assets' / f'{stem}.json', json.dumps(body))
    else: (d / 'assets' / f'{stem}.json').unlink(missing_ok=True)
    return write_pack_bin(stem, names, folder, ext)


# v15: THE BINARY PACK, for the hosted build. The same sound files, byte for
# byte, laid end to end behind a small index — no base64 (a third larger, and
# decoded on the main thread for every sound the game prepares) and no JSON
# around it (a multi-megabyte string parsed on the main thread at boot, then
# held as JavaScript strings for the whole session). Netlify already
# brotli-compresses the JSON in transit, so this is not a smaller download;
# it is work and memory taken off the phone. Layout:
#   'MZP1' | uint32 LE index length | index JSON {name: [offset, length]} | bytes
# The single-file build keeps the JSON pack (it is base64 inside the HTML
# anyway), and the engine reads either.
# (24 Dec 2026, H-OWED's catch: FROM BUILD 187 TO 195 THE LIVE FINALE HAD NO FOOTSTEP AND NO BREATH. The memory of what was packed was one file shared by every copy of the project: an agent's build in its own copy wrote "packed" into it, and
# the next build here believed it and kept a pack 28 sounds short; the game asks for a sound that is not there and says nothing.) So the memory speaks of THIS pack only (its own size, moment and place are part of it), and every pack, kept or
# new, is read again at every build and must hold exactly the sounds it is for, each at its full length, or the build stops
def pack_holds(out, names, folder, ext):
    with open(out, 'rb') as f:
        assert f.read(4) == b'MZP1', f'{out.name} is no pack'
        idx = json.loads(f.read(int.from_bytes(f.read(4), 'little')))
    short = [n for n in names if n not in idx or idx[n][1] != os.stat(folder / f'{n}{ext}').st_size]; over = [n for n in idx if n not in set(names)]
    assert not short and not over, f'{out.name}: sounds missing or not as they are: {short[:12]}; sounds nobody asks for: {over[:12]}'
    return out.stat().st_size


def write_pack_bin(stem, names, folder, ext):
    out = d / 'assets' / f'{stem}.bin'; key = 'pack|' + stem      # (written again only when one of its sounds has changed, come or gone)
    now = hashlib.sha1(json.dumps([[n] + print_of(folder / f'{n}{ext}') for n in names]).encode()).hexdigest()
    if out.exists() and KEPT.get(key) == [now] + print_of(out): return pack_holds(out, names, folder, ext)
    blobs, index, off = [], {}, 0
    for n in names:
        b = (folder / f'{n}{ext}').read_bytes()
        index[n] = [off, len(b)]
        blobs.append(b)
        off += len(b)
    idx = json.dumps(index, separators=(',', ':')).encode()
    # a file of its own, put in the old one's place: written INTO the old one, it changed every kept build that shares the disk with it by a hard link (ENC_DISTLINK), under the old name
    new = out.with_suffix('.new'); new.write_bytes(b'MZP1' + len(idx).to_bytes(4, 'little') + idx + b''.join(blobs)); os.replace(new, out)
    KEPT[key] = [now] + print_of(out)
    return pack_holds(out, names, folder, ext)


# the embedded single-file build keeps ONE pack of every mp3: it is the
# offline fallback, it has no download to save, and mp3 is the encoding every
# browser can decode.
# v7.1: the single-file build carries EPISODE ONE ONLY (v7.0), and its one
# inlined pack follows the same rule: the shared sounds plus the packs of the
# chapters it carries. An episode-2 chapter's sounds are reached by URL in
# dist/ and never inlined — without this, every chapter of every episode
# would have grown hellnote.html by its whole soundtrack.
SOUNDS_SINGLE = sorted(set(SHARED_SOUNDS) | {n for _k, v in PACK_OF.items()
                                             if chapter_episode(chapters[_k]) == 1 for n in v})
_all_kb = write_pack('audiopack-all', SOUNDS_SINGLE, audio_dir, '.mp3', text=True) // 1024
_sh_mp3 = write_pack('audiopack', SHARED_SOUNDS, audio_dir, '.mp3') // 1024
_sh_opus = write_pack('opuspack', SHARED_SOUNDS, opus_dir, '.ogg') // 1024
print(f'  sound packs: {len(SOUNDS)} sounds, {len(SHARED_SOUNDS)} shared '
      f'({_sh_mp3} KB mp3 / {_sh_opus} KB opus)')
for _k in sorted(PACK_OF):
    _m = write_pack(f'audiopack_{_k}', PACK_OF[_k], audio_dir, '.mp3') // 1024
    _o = write_pack(f'opuspack_{_k}', PACK_OF[_k], opus_dir, '.ogg') // 1024
    print(f'    {_k}: {len(PACK_OF[_k])} sounds ({_m} KB mp3 / {_o} KB opus)')

# every heavy file the game can ask for: key -> (source file, wanted, preload)
# `preload` means "start it before the engine has even parsed" — true for the
# things the first frame needs, false for sound, which the engine pulls itself
# at low priority so it never competes with the models.
ASSETS = {
    'hands':  ('arms.glb', True, True),
    'ghost':  ('ghost.glb', True, True),
    'hdb':    ('hdb.glb', True, True),
    'logo':   ('assets/logo.webp', True, True),
    # the real hell-note art. Not preloaded: the chapter builds with the
    # drawn note straight away and swaps this in when it lands, so a
    # 330 KB image is never on the first frame's critical path.
    'hellnote': ('assets/hellnote.webp', True, False),
    'music':  ('assets/music.mp3', True, False),
    'voice':  ('assets/voice.mp3', True, False),
    'audiopack': ('assets/audiopack.bin', True, False),   # v15: binary when hosted (EMBED_SRC keeps the JSON inline)
    # two encodes of the same clip; the browser takes the first it can play.
    # VP9 is smaller and is what Chrome, Firefox and Edge get (and what the
    # test Chromium can decode at all — Playwright's build ships without the
    # proprietary codecs). H.264 is the Safari and iOS fallback.
    'titlevidwebm': ('assets/titlevid.webm', True, False),
    'titlevid': ('assets/titlevid.mp4', True, False),
    'amulet': ('amulet.glb', want_amulet, False),
    # v4.7: the bought and scanned location models, all Sketchfab (the
    # credits panel carries the attributions). Shrunk from 31 MB of source
    # to 4 by docs/V4.7-MODELS.md's pipeline; per-chapter, so only the
    # chapter that names one ever downloads it. Preloaded because each is
    # the furniture of the first shot of its chapter.
    'mother': ('assets/mother.glb', True, True),        # ch2
    'seat': ('assets/seat.glb', True, True),            # ch3
    'cars': ('assets/cars.glb', True, True),            # ch3
    'guangong': ('assets/guangong.glb', True, True),    # ch3
    'encik': ('assets/encik.glb', True, True),          # ch3
    # v4.8: three more of Chad's Sketchfab picks, same pipeline
    # v5.06: Chad's rigged Taoist master REPLACES the praying man as the
    # tang-ki in both chapters that show him. He arrives with no clips of
    # his own, so `tangkianim` carries two Mixamo takes retargeted onto
    # his skeleton offline — the v5.02 bake, pointed at a second rig.
    'tangki': ('assets/tangki.glb', True, True),        # ch3, ch5
    'tangkianim': ('assets/tangkianim.glb', True, False),  # ch3, ch5
    'boy': ('assets/boy.glb', True, True),              # ch3
    'shrine': ('assets/shrine.glb', True, True),        # ch3
    # v5.05: two ANIMATED sitters, each its own character and its own clip,
    # so the crowd is no longer thirty copies of one man. Not preloaded —
    # they are two faces in a crowd, not the first shot's furniture, and
    # the primitive figures hold their seats until they land.
    'sitclap': ('assets/sitclap.glb', True, False),     # ch3
    'sitangry': ('assets/sitangry.glb', True, False),   # ch3
    # v5.16: a whole standing character with his own idle, taking the
    # right-edge stander. Same reasoning as the two sitters, and not
    # preloaded for the same reason: the primitive holds the spot.
    'standman': ('assets/standman.glb', True, False),   # ch3
    # v5.20 — the women of chapter 3; v5.22 — two of the three deleted at
    # Chad's ask (gracy and the fearful woman, "unfixable"), kana moved to
    # the brazier, and his granny is the auntie. v5.29 — kana deleted in
    # turn, replaced at the brazier by the scolding granny below. Not
    # preloaded: each replaces a primitive already standing in the right
    # place, so a slow download costs a nicer face and never an empty spot.
    'granny':   ('assets/granny.glb', True, False),     # ch3, the auntie at the paper table
    # v5.29 — Chad's four Meshy characters (meshy.ai, CC0). Three more
    # SEATED kinds, so the tent's audience is six people rather than three;
    # and the scolding granny, who takes the brazier from kana and the shout
    # in scene B with her. Not preloaded, for the reason every crowd model
    # is not: a primitive is already sitting or standing in each spot.
    'sitman':   ('assets/sitman.glb', True, False),     # ch3, seated, clapping
    'sitwoman': ('assets/sitwoman.glb', True, False),   # ch3, seated, cross-legged
    'sitshout': ('assets/sitshout.glb', True, False),   # ch3, seated, hands to mouth
    'scold':    ('assets/scold.glb', True, False),      # ch3, the woman at the brazier
    # v5.29 — YOUNG Master Zav, the equipment panel's figure for episode 1.
    # The adult scan below stays: ZAV_FIGURE in main.js picks by chapter and
    # falls back to him, so episode 2's teenager is a table row, not a swap.
    'zavyoung': ('assets/zavyoung.glb', True, False),  # the panel, ch1-ch5
    'zavsoldier': ('assets/zavsoldier.glb', True, False),  # v14.12: the panel, episode 2 (Chad's soldier scan, tools/prepzavsoldier.mjs)
    # v6.4 — THE PROLOGUE, chapter 1's opening film. The young master again,
    # this time RIGGED with five Mixamo takes baked in (Chad's file, shrunk by
    # prepwoman + resampleclips: 17.4 MB -> 2.2 MB), the two things he picks
    # up before the note (Sketchfab, credited in the panel), and the money —
    # Chad's own photograph of a five-dollar note, on a folded paper prop.
    # The boy is PRELOADED: he is the first shot of the game. The rest arrive
    # over invisible proxies while the black holds.
    'young': ('assets/young.glb', True, True),         # ch1, the film's actor
    'teddy': ('assets/teddy.glb', True, False),        # ch1, the toy
    'leaf': ('assets/leaf.glb', True, False),          # ch1, the leaf
    'note5': ('assets/note5.webp', True, False),       # ch1, the money
    # v6.15: the four tree kinds (Chad's three models — the low-poly file holds
    # two). Not preloaded: a chapter stands up with no trees and plants them
    # when the bytes land, which is a skyline arriving late, never a chapter
    # that cannot start.
    'tree1': ('assets/tree1.glb', True, False),        # the big realistic one
    'tree2': ('assets/tree2.glb', True, False),        # the oak
    'tree3': ('assets/tree3.glb', True, False),        # low poly, the taller one
    'tree4': ('assets/tree4.glb', True, False),        # low poly, the round one
    # v5.24: Chad's sofa, the living room's, in chapters 4 and 5. Not
    # preloaded: the primitive it replaces is already sitting there, so a
    # slow download costs a nicer sofa and never an empty wall.
    'sofa':     ('assets/sofa.glb', True, False),      # ch4, ch5
    # v5.17: Chad's bedroom for chapter 2 — bed, wardrobe, study table,
    # chair and curtain. The bed and the curtain ARE the first shot of the
    # chapter (the film opens lying in one, looking past the other), so
    # those two are preloaded; the rest of the room can arrive over their
    # primitives while the film plays.
    'bed': ('assets/bed.glb', True, True),              # ch2
    'curtain': ('assets/curtain.glb', True, True),      # ch2
    'wardrobe': ('assets/wardrobe.glb', True, False),   # ch2
    'table': ('assets/table.glb', True, False),         # ch2
    'chair': ('assets/chair.glb', True, False),         # ch2
    # v5.02: four Mixamo clips RETARGETED onto the mother's skeleton offline
    # (idle, talk, walkstart, walkstop). Her model ships only a standing
    # idle, so every appearance of her stood still and slid. Not preloaded:
    # she is nobody's first frame, and the chapter plays correctly with her
    # posed until it lands. docs/V5.02-MOTHER-ANIM.md has the bake.
    'motheranim': ('assets/motheranim.glb', True, False),   # ch2, ch5
    # v35.0 (30 Dec 2026, Chad's R356: "The mother model needs to be replaced with a better one"): MA, MADE NEW (masters/v35.0/people/mum.sh; src/people/mum.mjs): her lighter body with her takes, and the whole of her for close by. The site's alone: the single file keeps the one that stood here
    'e1mum': ('assets/e1mum.glb', True, False),   # ch2, ch5
    'e1mumn': ('assets/e1mumn.glb', True, False),   # ch2, ch5: near
    'e1mumhf': ('assets/e1mumhf.glb', True, False),   # ch2, ch5: her moving face, laid on the whole of her (src/faces/plain.mjs)
    'ch2faces': ('assets/faces-ch2.json', True, False),   # her line in chapter 2 (masters/v34.0/faces/notes/ch2.txt)
    'ch5faces': ('assets/faces-ch5.json', True, False),   # her two in chapter 5
    # v5.08: Chad's Vietnamese altar (Sketchfab) — both tiers in the flat
    # (ch4, ch5), the upper tier alone in the bedroom (ch2); and Master Zav
    # himself, the 3D figure the equipment screen turns. Neither preloaded:
    # the altar stands in over its primitive shelf until it lands, and Zav
    # is fetched the first time the panel opens.
    'altar': ('assets/altar.glb', True, False),         # ch2, ch4, ch5
    'zav': ('assets/zav.glb', True, False),             # the equipment screen
    # v14.7: THE AMULET — Chad's LP Phiboon Rian (small), the item chapter 3's
    # auntie gives the boy. `phiboon` is his model (36.9 MB of source ->
    # 1.97 MB by tools/prepamulet.mjs), on her table and in every inventory
    # view and the Item Unlocked splash; `iconamulet` is his painted icon.
    # The model's key is NOT 'amulet': that name belongs to the cased amulet
    # parked in chapter 1 (SHOW_AMULET, amulet.glb at the root), kept exactly
    # as it is. Neither preloaded: the table copy stands in over a primitive
    # until it lands. EPISODE 1's, so not E2_ONLY — the single-file build
    # carries both.
    'phiboon':    ('assets/phiboon.glb', True, False),     # ch3's table + the item views
    'iconamulet': ('assets/iconamulet.jpg', True, False),  # the amulet's inventory icon
    # v14.13 — Chad's LP Tim Khun Paen (Lode Series), defined and ready but
    # given by no chapter yet. `timkp` is his model at FULL detail since v14.14
    # (72 MB of source -> 11.3 MB, every triangle, HD=1 tools/prepamulet.mjs 1 4096 2048); `icontimkp` his painted
    # icon (masters/v14.13, 1254 px PNG -> 384 px JPEG). Not E2_ONLY: where it
    # is introduced is his call, and the single-file build must be able to
    # show it if that is episode 1.
    'timkp':      ('assets/timkp.glb', True, False),
    # v14.14 — "ALL amulets must always show full quality": the Phiboon at
    # every one of its 957,344 triangles, meshopt-packed, 2048 maps (10 MB).
    # The item views draw it, and ch3's table swaps to it close up; `phiboon`
    # above stays as the table's distant level. timkp above is the same kind
    # of file since v14.14 (832,444 triangles, 4096 colour, 11 MB).
    'phiboonhd':  ('assets/phiboonhd.glb', True, False),
    'icontimkp':  ('assets/icontimkp.jpg', True, False),
    # v7.1: EPISODE 2's people — Chad's own soldiers (docs/E2-SOLDIER-MODELS.md),
    # prepped at ratio 0.10 on 2048 px sheets, the level his eye set. None
    # preloaded: every one stands in over a primitive until it lands, and a
    # bunk with a late sergeant is still a bunk. `ghostsoldier` is the
    # STAND-IN for the figure at the corridor's end (a separate key so the
    # model he has promised is a one-line swap), cut far harder because it
    # is seen for one frame twenty metres off.
    'fbosling':     ('assets/fbosling.glb', True, False),     # e2c1 the sergeant (rifle slung; v11.2: nine takes, sitting and sleeping among them)
    'fbonosling':   ('assets/fbonosling.glb', True, False),   # e2 a soldier without the sling (v11.2: the same nine takes)
    # v8.0: Chad's nine-animation admin tee REPLACES the four-animation one —
    # walking, running, talking, two sittings, a standing idle and the three
    # push-up takes, all authored on this rig, so nothing is retargeted onto
    # it any more (v7.6's tearing cannot come back).
    'admintee':     ('assets/admintee.glb', True, False),     # e2c1 the buddy (9 takes, his own)
    'bunkbed':      ('assets/bunkbed.glb', True, False),      # e2c1 v9.0: Chad's Sketchfab bunk, every bed in the room
    'botak':        ('assets/botak.glb', True, False),        # e2 the blue-tee recruit: ferry, jetty, parade square
    'sleeper':      ('assets/sleeper.glb', True, False),      # e2c1 a recruit asleep, a statue
    'sleepanim':    ('assets/sleepanim.glb', True, False),    # e2c1 the rig with the three sleeping takes
    'ghostsoldier': ('assets/ghostsoldier.glb', True, False), # e2c1 scene A, one frame, far off
    'encik2':       ('assets/encik2.glb', True, False),       # e2 the older recruit (Chad's model, five takes)
    'cafestaff':    ('assets/cafestaff.glb', True, False),    # e2c2 v10.1: Chad's cafe staff scan, behind the servery
    'foodwarmer':   ('assets/foodwarmer.glb', True, False),   # e2c2 v10.1: Chad's buffet warmers, food and plates on the counter
    'flashlight':   ('assets/flashlight.glb', True, False),   # e2c3 v11.1: Chad's Sketchfab flashlight, the torch viewmodel while it is on
    'kamaz':        ('assets/kamaz.glb', True, False),        # e2c3 v11.2: Chad's Sketchfab Kamaz 5330, the tonner of the film
    'icontorch':    ('assets/icontorch.jpg', True, False),    # v14.6: Chad's painted torch icon for the inventory (masters/v14.6, 1254 px PNG -> 384 px JPEG)
    'forest':       ('assets/forest.glb', True, False),       # e2c3 v11.2: Chad's Sketchfab forest with a road, the film's set (docs/V11.0-E2C3-PLAN.md §18)
    'ghostcyclist': ('assets/ghostcyclist.glb', True, False), # e2c4 v12.1: Chad's soldier on a bicycle — one baked mesh, NO rig and no clips, which IS the beat
    'rifle':        ('assets/rifle.glb', True, False),        # e2c4 v12.0: the rifle viewmodel (Sketchfab KRISS Vector, its own hands and four takes) — docs/E2-SOLDIER-MODELS.md §8
    'fboaim':       ('assets/fboaim.glb', True, False),       # e2c4 v12.2: Chad's static aiming soldier — every shooter on the firing line (docs/E2-SOLDIER-MODELS.md §107; tools/prepaim.mjs)
    'muzzle':       ('assets/muzzle.glb', True, False),       # e2c4 v13.1: Chad's Sketchfab muzzle flash — two cone fans, a star and a burst (tools/prepmuzzle.mjs)
    'ammocrate':    ('assets/ammocrate.glb', True, False),    # e2c4 v13.1: Chad's Sketchfab 5.56 ammunition crate, loose rounds on its lid (tools/prepammo.mjs)
    'ammomags':     ('assets/ammomags.glb', True, False),     # e2c4 v13.1: Chad's Sketchfab 5.56 pickup — two magazines, one open (tools/prepammo.mjs)
    'thaikit':      ('assets/thaikit.glb', True, False),      # e3c1 v16.6: Chad's two Tailandia packs, 42 temple pieces in one file (tools/prepthai.mjs)
    'wessred':      ('assets/wessred.glb', True, False),      # e3c1 v16.6: Chad's red Thao Wessuwan, the gate's east guardian (tools/prepwess.mjs)
    'wessgreen':    ('assets/wessgreen.glb', True, False),    # e3c1 v16.6: Chad's green Thao Wessuwan, the gate's west guardian
    'naga':         ('assets/naga.glb', True, False),         # e3c1 v16.6: Chad's naga, the sala's staircase balustrades (tools/prepwess.mjs, BEND)
    'temple':       ('assets/temple.glb', True, False),       # e3c1 v16.9: Chad's Lanna temple in the sala's place (masters/v16.8/temple/bake.mjs, then tools/preptemple.mjs)
    'slipper':      ('assets/slipper.glb', True, False),      # e3c1 v16.9: Chad's Sketchfab flip-flops — every pair at the wat, coloured per pair (tools/prepslipper.mjs)
    # (v18.7: 'khonmask' — v16.9's five Khon masks on the Ajarn's stand — left the
    #  game at Chad's word, replaced by his row of lersi masks on the wall; the
    #  file stays in assets/ and masters/, nothing loads it; its credit row went
    #  at v18.9)
    'lersimask':    ('assets/lersimask.glb', True, False),    # e3c1 v18.7: Chad's row of lersi masks, on the wall behind the Ajarn (tools/prepwess.mjs LONG=1, 0.2)
    'altarrow':     ('assets/altarrow.glb', True, False),     # e3c1 v18.7: Chad's row of altar statues, on the room's east wall (tools/prepwess.mjs LONG=1 NPX=2048, 0.2)
    'buddhahd':     ('assets/buddhahd.glb', True, False),     # e3 v18.8: Chad's Buddha (Phra Buddha Chinnarat), EVERY triangle and map — the near level of every Buddha in episode 3 (prepwess KEEPMR=1 NPX=2048 ERR=0.0001, ratio 1)
    'buddhalod':    ('assets/buddhalod.glb', True, False),    # e3 v18.8: its mid (smoothed 123k) and far (30k, same vertices) levels in one file (masters/v18.8/make.sh)
    'sangkathan':   ('assets/sangkathan.glb', True, False),   # e3c1 v18.8: Chad's sangkathan set, every merit set in the chapter (prepwess LONG=1 NPX=1024, 0.08)
    'filmoffice':   ('assets/filmoffice.glb', True, False),   # e3c1 v19.0: Chad's Mersus office, the film's office at night (tools/prepfilm.mjs office)
    'filmlaptop':   ('assets/filmlaptop.glb', True, False),   # e3c1 v19.0: Chad's laptop on the camera-business table (tools/prepfilm.mjs laptop)
    'actioncam':    ('assets/actioncam.glb', True, False),    # e3c1 v19.0: Chad's Xiaomi Yi 4K, the cameras on that table (tools/prepfilm.mjs actioncam)
    'planecabin':   ('assets/planecabin.glb', True, False),   # e3c1 v19.0: Chad's airplane interior, the film's window at dawn (tools/prepfilm.mjs plane)
    'customer':     ('assets/customer.glb', True, False),     # e3c1 v18.7: Chad's Sak Yant customer — Sit_Dodge, the stand, the walk (tools/prepmonk.mjs 0.3: weights diffused, normals shared)
    'sitwomantalk': ('assets/sitwomantalk.glb', True, False), # e3c1 v17.4: the stall auntie's talking take — the monk's Sitting_Answering_Questions retargeted onto sitwoman (masters/v17.4)
    'monk':         ('assets/monk.glb', True, False),         # e3c1 v16.8: Chad's monk, five takes, skin weights diffused (tools/prepmonk.mjs)
    'ajarn':        ('assets/ajarn.glb', True, False),        # e3c1 v18.7: Chad's Ajahn Krukai (was v16.8's Ajarn) — deflattened, Chair_Sit_Idle_M retargeted in from v16.8's file, prepmonk 0.3 (masters/v18.7)
    'firstmaster':  ('assets/firstmaster.glb', True, False),
    'e4sky':        ('assets/e4sky.jpg', True, False),        # e4c1 v24.0 CP1: the rice country's storm sky, a generated equirectangular panorama made into a dome texture (masters/v24.0/sky/makesky.mjs) — zenith down to 6 degrees under the horizon, row 1029 the horizon  # e4c1 v24.0: the first master — the ORIGINAL Sak Yant Ajarn (v16.8's scan) under his own key, his white cloth recoloured black at Chad's ask (tools/recolorcloth.mjs), prepmonk 0.3 + CHARTFIX (masters/v24.0/firstmaster). Krukai's `ajarn` is pinned and untouched.
    'fmshadow':     ('assets/fmshadow.glb', True, False),     # e4c1 v24.0 CP7: the first master's silhouette for his lagging shadow (tools/prepshadow.mjs 0.02: no UVs, normals, textures or clips — it plays his own)
    'e4noi':        ('assets/e4noi.glb', True, False),        # e4c1 v24.15: Pa Noi, Chad's own model (a Meshy scan on a Mixamo rig, 596k -> 89k triangles, tools/prepmonk.mjs CHARTFIX), her own takes and the giving and waving gestures retargeted in from the v24.0 stand-in's (masters/v24.15/make.sh)
    'e4pong':       ('assets/e4pong.glb', True, False),       # e4c1 v24.15: Pong, Chad's own model (598k -> 90k triangles), his own takes and an upright chair sit baked from his Chair_Sit_Idle_M (sitloop, Sit_Upright; masters/v24.15/make.sh)
    'e4stall':      ('assets/e4stall.glb', True, False),      # e4c1 v24.15: the woman at the roadside stall in ending C, Chad's own model (596k -> 72k triangles), her own takes; replaces the v24.0 stand-in `e4joy`
    'e4ghost':      ('assets/e4ghost.glb', True, False),      # e4c1 v24.15: the presence, Chad's own old woman — a still scan (no rig), 571k -> 69k triangles at 1.5 m (tools/prepstatic.mjs); replaces episode 1's `granny` in this chapter
    'e4dog':        ('assets/e4dog.glb', True, False),        # e4c1 v24.13: Chad's soi dog — "Animated Dog, Shiba Inu" by quander (Sketchfab, CC-BY-4.0), two takes (lie, stand), base colour only, meshopt (tools/prepdog.mjs, masters/v24.13/make.sh)
    'e4palm1':      ('assets/e4palm1.glb', True, False),      # e4c1 v24.14: Chad's palms — "Palm Trees" by ElectroNick (Sketchfab, CC-BY-4.0), its first palm baked to the one-metre contract, every triangle (tools/preptree.mjs, masters/v24.13/make.sh)
    'e4palm2':      ('assets/e4palm2.glb', True, False),      # e4c1 v24.14: the second palm, every triangle
    'e4palm1far':   ('assets/e4palm1far.glb', True, False),   # e4c1 v24.14: the first palm cut for the fields' distance (0.12, sheets 512/256)
    'e4palm2far':   ('assets/e4palm2far.glb', True, False),   # e4c1 v24.14: the second palm cut for distance (0.15)
    'e4banana':     ('assets/e4banana.glb', True, False),     # e4c1 v24.14: Chad's banana tree — "Banana Tree" by Garecra (Sketchfab, CC-BY-4.0), baked to the contract with its own leaf cut-offs (preptree KEEPCUT)
    'e4pickup':     ('assets/e4pickup.glb', True, False),     # e4c1 v24.16: Pong's pickup — "Rivian R1T (2022)" by geyges (Sketchfab, Free Standard), every map but base colour gone, joined by material, nose at -z on the drawn pickup's axles; v24.18: its own cabin kept with its translucent glass (INTERIOR) and the truck mirrored so the wheel is on the right (MIRROR), 394k -> 108k triangles (tools/preppickup.mjs, masters/v24.15/make.sh); v24.28: the truck as delivered, every triangle (394k) and every map on its own UV set with its clearcoat, sheen and specular — one level, since a distance cut on those maps showed its facets through the clear-coated paint (FULL)
    'e4nangkwak':   ('assets/e4nangkwak.glb', True, False),   # e4c1 v24.17: Chad's Nang Kwak, a bronze seated figure on her stepped base — the light cut (52,604 of 1,753,494 triangles, 1024 / 512 sheets) for the master's tray and his altar (tools/prepamulet.mjs THICK FACE=pos; masters/v24.15/make.sh)
    'e4takrut':     ('assets/e4takrut.glb', True, False),     # e4c1 v24.17: Chad's takrut — the light cut (29,472 of 147,376) for the tray
    'e4phayant':    ('assets/e4phayant.glb', True, False),    # e4c1 v24.17: Chad's pha yant, a cloth rolled with its yant showing — the light cut (30,864 of 617,280) for the tray (LYING)
    # v29.1 (R112, Chad, 3 Dec 2026: "change the nang kwak to phra ngan instead so that it is more fitting for a black ajahn"):
    # the black ajahn's piece is a Phra Ngan, a bulging-eyed Ngang with a skull in his lap, made his way (a reference picture
    # from real photographs, then Meshy image-to-3D at its best; masters/v29.1/make.sh, docs/research/V29.1-PHRANGAN.md);
    # the Nang Kwak's bag files (e4nangkwakhd, iconnangkwak) retired with it: nothing else drew them
    'e4phrangan':   ('assets/e4phrangan.glb', True, False),   # e4c1 v29.1: the Phra Ngan, Meshy's own remesh at 50,000 triangles, 1024 sheets, for the master's tray (e4c1) and Lersi Chin's shelf (e4c2)
    'e4phranganhd': ('assets/e4phranganhd.glb', True, False), # e4c1 v29.1: the Phra Ngan at FULL detail for the bag's views (all 300,000 triangles, colour 4096 — the amulet rule, v14.14); fetched only when he takes it
    'e4takruthd':   ('assets/e4takruthd.glb', True, False),   # e4c1 v24.17: the takrut at full detail for the bag's views
    'e4phayanthd':  ('assets/e4phayanthd.glb', True, False),  # e4c1 v24.17: the pha yant at full detail for the bag's views
    'iconphrangan': ('assets/iconphrangan.jpg', True, False),  # e4c1 v29.1: the Phra Ngan's icon, painted in the style of Chad's own (GPT Image, his torch and amulet icons as the style references and the Phra Ngan's reference picture as the object — masters/v29.1/icons)
    'icontakrut':   ('assets/icontakrut.jpg', True, False),    # e4c1 v24.18: the takrut's icon; v24.20: in Chad's icon style, the same way
    'iconphayant':  ('assets/iconphayant.jpg', True, False),   # e4c1 v24.18: the pha yant's icon; v24.20: in Chad's icon style, the same way
    'e4bamboo':     ('assets/e4bamboo.glb', True, False),     # e4c1 v24.19: the bamboo clump — generated (a GPT Image reference on white, Meshy image-to-3D and remesh), 37,374 triangles, base colour + metal-roughness + normal at 1024, one metre tall for the stand (tools/prepmeshy.mjs, masters/v24.19/make.sh)
    'e4takhian':    ('assets/e4takhian.glb', True, False),    # e4c1 v24.19: the takhian, a buttressed bole and a high narrow crown — generated (71,860 triangles; its birch-white bark toned grey-brown, TINTGREY), trunk on the origin
    'e4raintree':   ('assets/e4raintree.glb', True, False),   # e4c1 v24.19: the rain tree, a wide low umbrella — generated (34,787 triangles), trunk on the origin
    'e4mango':      ('assets/e4mango.glb', True, False),      # e4c1 v24.19: the mango, round and dense — generated (31,207 triangles), trunk on the origin
    'e4raintreehd': ('assets/e4raintreehd.glb', True, False), # e4c1 v24.27: the yard's own rain tree — Meshy's remesh of the same tree at 120k (112,118 triangles): its crown leaves, not the 30k's shards (Chad: "one of the trees have very blocky looking leaves"); the fields' keep e4raintree
    'e4mangohd':    ('assets/e4mangohd.glb', True, False),    # e4c1 v24.27: the yard's own mango, likewise (106,782 triangles); the fields' keep e4mango
    'e4buffalo':    ('assets/e4buffalo.glb', True, False),    # e4c1 v24.19: a water buffalo for the film's wide — generated (11,705 triangles, 2.7 m long)
    'e4sandalsa':   ('assets/e4sandalsa.glb', True, False),   # e4c1 v24.19: black rubber flip-flops at the room's steps — generated (8,105 triangles)
    'e4sandalsb':   ('assets/e4sandalsb.glb', True, False),   # e4c1 v24.19: brown plastic slides at the room's steps — generated (6,017 triangles)
    'e4rahu':       ('assets/e4rahu.glb', True, False),       # e4c1 v24.20: a Phra Rahu for the altar's middle tier — from photographs of REAL ones (Wat Si Sa Thong's black Rahu with the gold moon, an altar Rahu, an antique bronze) as the GPT Image reference's image references, then Meshy and its remesh, 41,565 triangles (masters/v24.20/make.sh)
    'e4sedan':      ('assets/e4sedan.glb', True, False),      # e4c1 v25.5 (v24.20's remade: Chad, "still very low res and looks bad"): the yard's silver sedan — the same reference picture on white, Hunyuan3D image-to-3D asked for 100,000 triangles (99,474; nothing thinned here), its paint read as paint and the invented roundel off its boot (masters/v25.5/make.sh), 4.4 m, nose at -z
    'e4truck':      ('assets/e4truck.glb', True, False),      # e4c1 v25.5: the yard's white double-cab pickup, red dust to its sills — remade the same way, 99,156 triangles, 1.85 m tall (4.89 m long)
    'e4suv':        ('assets/e4suv.glb', True, False),        # e4c1 v25.5: the yard's dark grey SUV — remade the same way, 99,698 triangles, 1.82 m tall (4.48 m long), the invented ring off its tailgate
    'e4sedanfar':   ('assets/e4sedanfar.glb', True, False),   # e4c1 v25.5: the taxi street's traffic — v24.20's sedan (Meshy and its remesh, 30,502 triangles, 4.4 m), its sheets at 1024 (512 the metal's): the yard's cars were remade and both sets at 2048 would be 150 MB of sheets
    'e4truckfar':   ('assets/e4truckfar.glb', True, False),   # e4c1 v25.5: the taxi street's traffic — v24.20's pickup, 29,838 triangles, 5.3 m, the same lighter sheets
    'e4suvfar':     ('assets/e4suvfar.glb', True, False),     # e4c1 v25.5: the taxi street's traffic — v24.20's SUV, 30,363 triangles, 4.8 m, the same lighter sheets
    'e4moto':       ('assets/e4moto.glb', True, False),       # e4c1 v24.20: the underbone motorbike under the house, its front basket — generated the same way, 19,529 triangles, 1.92 m, front at +z
    'e4seat':       ('assets/e4seat.glb', True, False),       # e4c1 v24.21: the taxi's two front seats — a reference picture of a car seat on white (GPT Image), checked, Meshy image-to-3D + remesh, 9,061 triangles at 1.08 m, facing −z (masters/v24.20/make.sh)
    # e4c1 v24.22: HIS SHOP'S STOCK (Chad: "have real amulets, look like a real shop. Have general amulets like somdej, khun
    # paen, takruts, mitmor, buddha statues, rian amulets, and more"): each from PHOTOGRAPHS of real pieces (dealers', the
    # Met's, Commons'), given to GPT Image as its image references for a reference on white, checked, then Meshy's
    # image-to-3D and its remesh (masters/v24.22/make.sh). Instanced across the counter, the cabinets and the altar; the
    # small pieces at 512 (a few centimetres across, photographed identical to their 1024 cuts at that size). Each file
    # carries a near and a far level (`<key>_near`, `<key>_far`: tools/planarfar.mjs for the cased pieces, lodpair for the
    # statues) and the shop draws the far one wherever a piece is small on the screen; the counts below are the near levels
    'e4somdej':     ('assets/e4somdej.glb', True, False),     # a Phra Somdej in its gold case: the arch, the Buddha, the three-tier base (1,752 triangles, 5.2 cm)
    'e4khunpaen':   ('assets/e4khunpaen.glb', True, False),   # a Phra Khun Paen, the five-sided tablet, in its gold case (2,305, 5.6 cm)
    'e4rian':       ('assets/e4rian.glb', True, False),       # a rian, a monk's copper coin in the sema shape with its loop (2,792, 5.0 cm)
    'e4pidta':      ('assets/e4pidta.glb', True, False),      # a Phra Pidta, the bronze monk with his hands over his face (2,072, 3.0 cm)
    'e4jatukham':   ('assets/e4jatukham.glb', True, False),   # a Jatukham Ramathep medallion, black and gold, in its round gold case (2,474, 6.4 cm)
    'e4kring':      ('assets/e4kring.glb', True, False),      # a Phra Kring, the small cast Buddha on his lotus base (4,002, 4.0 cm; three and four times that for the shelves' statues)
    'e4meedmor':    ('assets/e4meedmor.glb', True, False),    # a meed mor, the ritual knife with its carved bone handle (2,780, 17 cm)
    'e4bucha':      ('assets/e4bucha.glb', True, False),      # the shop altar's Buddha, a seated bronze in the earth-touching pose (12,455, 0.30 m, 1024 sheets)
    'e4takrutsm':   ('assets/e4takrutsm.glb', True, False),   # Chad's takrut once more, a light cut of his own scan for the stock (5,116 of 147,376 triangles; tools/prepamulet.mjs THICK)
    # e4c1 v24.36: the samnak's cabinets, the yin pieces — each from photographs of REAL ones (docs/research/V24.36-YIN-STOCK.md), a GPT Image reference on white checked against them, Meshy and its remesh, near and far in one file (masters/v24.36/make.sh)
    'e4kuman':      ('assets/e4kuman.glb', True, False),      # a Kuman Thong: the seated boy, palms joined, worn gilt over dark lacquer, a red base (8.5 cm)
    'e4ngang':      ('assets/e4ngang.glb', True, False),      # a Phra Ngang Ta Daeng: copper, red glass eyes, the bent ringed topknot, a triangle-cut base (8 cm)
    'e4tani':       ('assets/e4tani.glb', True, False),       # a Nang Tani: a painted figure in a green sabai and pha sin, bananas in her hands (8.5 cm)
    'e4phraioil':   ('assets/e4phraioil.glb', True, False),   # a nam man phrai phial: golden oil, a cord-bound takrut and a carved figure inside, saffron cloth over the cap (5 cm)
    'e4phraitab':   ('assets/e4phraitab.glb', True, False),   # a Mae Hong Phrai powder tablet: a woman cradling a baby in relief (4.5 cm)
    'e4praicase':   ('assets/e4praicase.glb', True, False),   # a Prai Tang Glom tablet: glossy black, in a bell-shaped clear case with a silver rim (4.5 cm)
    'e4tanitab':    ('assets/e4tanitab.glb', True, False),    # a Nang Tani powder tablet: pale green, a standing woman in relief (5.5 cm)
    'e4ghostjar':   ('assets/e4ghostjar.glb', True, False),   # e4c1 v24.39: Chad's "Thai ghost jar หม้อแม่นาค" by N0M4DXII (Sketchfab, CC BY-NC-SA 4.0), 16 cm, every triangle (12k), its metal kept to the band, levelled (masters/v24.39/make.sh), in the covered bowl's place on the master's low table
    'lersichin':    ('assets/lersichin.glb', True, False),    # e4c2 v25.0: Lersi Chin, Chad's own model (v24.38: his twelve takes; masters/v24.38/make.sh) — cast at last
    'e4khannam':    ('assets/e4khannam.glb', True, False),    # e4c2 v25.0: his holy-water bowl, embossed silver on a foot, 22 cm (4,128 triangles; the same recipe)
    'e4phan':       ('assets/e4phan.glb', True, False),       # e4c2 v25.0: the homage tray, a footed brass phan of marigolds and jasmine, 26 cm (6,901 triangles; the same recipe)
    'e4till':       ('assets/e4till.glb', True, False),       # e4c2 v25.2: his cash drawer, notes and coins, 42 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4bag':        ('assets/e4bag.glb', True, False),        # e4c2 v25.2: his grey canvas messenger bag, 25 cm tall — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4jacket':     ('assets/e4jacket.glb', True, False),     # e4c2 v25.2: his navy zip jacket folded, 33 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4water':      ('assets/e4water.glb', True, False),      # e4c2 v25.2: five small bottles of water, 16 cm tall — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4drinks':     ('assets/e4drinks.glb', True, False),     # e4c2 v25.2: a row of cans and water bottles, 47 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4wallet':     ('assets/e4wallet.glb', True, False),     # e4c2 v25.2: his worn brown leather wallet, 11 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4switch':     ('assets/e4switch.glb', True, False),     # e4c2 v25.2: the light switch by the door, two rockers and their neon, 8.6 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4shelf':      ('assets/e4shelf.glb', True, False),      # e4c2 v25.2: the small wall shelf by the door, 30 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4cloth':      ('assets/e4cloth.glb', True, False),      # e4c2 v25.2: Lersi Chin's folded cotton cloth, 26 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4yaam':       ('assets/e4yaam.glb', True, False),       # e4c2 v25.2: Lersi Chin's striped Thai shoulder bag, 60 cm with its strap — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4phone':      ('assets/e4phone.glb', True, False),      # e4c2 v25.5 (v25.2's remade: Chad, "The player's phone model looks pretty bad too" — Meshy had made a hollow case): his phone, its glass up and its top away from him, 15.8 cm — a new checked picture on white, then Hunyuan3D asked for 40,000 triangles so nothing is thinned here (masters/v25.5/make.sh)
    'e4calc':       ('assets/e4calc.glb', True, False),       # e4c2 v25.2: the calculator on his counter, 13 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4wreath':     ('assets/e4wreath.glb', True, False),     # e4c2 v25.2: the Grand Opening stand's dried flowers, 74 cm — a checked picture on white, then Meshy and its remesh (masters/v25.2/make.sh)
    'e4notebook':   ('assets/e4notebook.glb', True, False),   # e4c2 v25.5 (v25.2's remade: Chad, "can you remove that glitchy looking red ribbon? Just use a normal notebook" — the ribbon was a torn strip of the model's own geometry): his notebook on the counter, open, 46 cm across, no ribbon — a new checked picture on white, then Hunyuan3D asked for 40,000 triangles (masters/v25.5/make.sh)
    # >>> e4c3 keys: written by masters/v26.0/keys.py from its table (edit the table, not these rows) >>>
    # e4c3 v26.0 (episode 4 chapter 3, the Wai Kru): ITS PEOPLE, each made end to end for it (Chad, 11 Nov 2026: a
    # photorealistic reference on white in an A pose from GPT Image, then Meshy at its highest settings, its rig, its
    # takes). One skeleton and up to four skins a person, drawn by distance: the near body with the takes; `m` and
    # `f` the two far bodies (Meshy's own remesh, the rig laid on by tools/riglod.mjs); `h` the generator's full model
    # for the two he speaks to face to face. masters/v26.0/bodies.sh, people.sh; the tracker's section 5.
    'e4ton':        ('assets/e4ton.glb', True, False),     # Ton, who posted the thread: the group's shirt, white trousers
    'e4tonm':       ('assets/e4tonm.glb', True, False),
    'e4tonf':       ('assets/e4tonf.glb', True, False),
    'e4tonh':       ('assets/e4tonh.glb', True, False),
    'e4bench':      ('assets/e4bench.glb', True, False),     # the woman at Grandmaster Pho's bench: white lace, a long white skirt
    'e4benchm':     ('assets/e4benchm.glb', True, False),
    'e4benchf':     ('assets/e4benchf.glb', True, False),
    'e4benchh':     ('assets/e4benchh.glb', True, False),
    'e4hermita':    ('assets/e4hermita.glb', True, False),     # a hermit in a brown robe (and his full model, drawn close: v26.4)
    'e4hermitam':   ('assets/e4hermitam.glb', True, False),
    'e4hermitaf':   ('assets/e4hermitaf.glb', True, False),
    'e4hermitah':   ('assets/e4hermitah.glb', True, False),
    'e4hermitb':    ('assets/e4hermitb.glb', True, False),     # a hermit in a pale yellow shawl
    'e4hermitbm':   ('assets/e4hermitbm.glb', True, False),
    'e4hermitbf':   ('assets/e4hermitbf.glb', True, False),
    'e4hermitbh':   ('assets/e4hermitbh.glb', True, False),
    'e4red':        ('assets/e4red.glb', True, False),     # the master in red
    'e4redm':       ('assets/e4redm.glb', True, False),
    'e4redf':       ('assets/e4redf.glb', True, False),
    'e4redh':       ('assets/e4redh.glb', True, False),
    'e4white':      ('assets/e4white.glb', True, False),     # the second master in white
    'e4whitem':     ('assets/e4whitem.glb', True, False),
    'e4whitef':     ('assets/e4whitef.glb', True, False),
    'e4whiteh':     ('assets/e4whiteh.glb', True, False),
    'e4dancera':    ('assets/e4dancera.glb', True, False),     # a dancer, white and gold
    'e4danceram':   ('assets/e4danceram.glb', True, False),
    'e4danceraf':   ('assets/e4danceraf.glb', True, False),
    'e4dancerb':    ('assets/e4dancerb.glb', True, False),     # a dancer, white and gold
    'e4dancerbm':   ('assets/e4dancerbm.glb', True, False),
    'e4dancerbf':   ('assets/e4dancerbf.glb', True, False),
    'e4deva':       ('assets/e4deva.glb', True, False),     # the devotees, eight bodies in white
    'e4devam':      ('assets/e4devam.glb', True, False),
    'e4devaf':      ('assets/e4devaf.glb', True, False),
    'e4devah':      ('assets/e4devah.glb', True, False),
    'e4devb':       ('assets/e4devb.glb', True, False),
    'e4devbm':      ('assets/e4devbm.glb', True, False),
    'e4devbf':      ('assets/e4devbf.glb', True, False),
    'e4devc':       ('assets/e4devc.glb', True, False),
    'e4devcm':      ('assets/e4devcm.glb', True, False),
    'e4devcf':      ('assets/e4devcf.glb', True, False),
    'e4devch':      ('assets/e4devch.glb', True, False),
    'e4devd':       ('assets/e4devd.glb', True, False),
    'e4devdm':      ('assets/e4devdm.glb', True, False),
    'e4devdf':      ('assets/e4devdf.glb', True, False),
    'e4deve':       ('assets/e4deve.glb', True, False),
    'e4devem':      ('assets/e4devem.glb', True, False),
    'e4devef':      ('assets/e4devef.glb', True, False),
    'e4devf':       ('assets/e4devf.glb', True, False),
    'e4devfm':      ('assets/e4devfm.glb', True, False),
    'e4devff':      ('assets/e4devff.glb', True, False),
    'e4devfh':      ('assets/e4devfh.glb', True, False),
    'e4devg':       ('assets/e4devg.glb', True, False),
    'e4devgm':      ('assets/e4devgm.glb', True, False),
    'e4devgf':      ('assets/e4devgf.glb', True, False),
    'e4devh':       ('assets/e4devh.glb', True, False),
    'e4devhm':      ('assets/e4devhm.glb', True, False),
    'e4devhf':      ('assets/e4devhf.glb', True, False),
    'e4girl':       ('assets/e4girl.glb', True, False),     # the children of the festival (the plan's 4.1 and 3.7): a girl of seven
    'e4girlm':      ('assets/e4girlm.glb', True, False),
    'e4girlf':      ('assets/e4girlf.glb', True, False),
    'e4boy':        ('assets/e4boy.glb', True, False),     # and a boy of five
    'e4boym':       ('assets/e4boym.glb', True, False),
    'e4boyf':       ('assets/e4boyf.glb', True, False),
    'e4monkb':      ('assets/e4monkb.glb', True, False),     # the two monks made for the row under the east tent (Chad, 12 Nov 2026: "can we have different monks?"; his own monk keeps the middle chair): an older, heavy monk in deep maroon
    'e4monkbm':     ('assets/e4monkbm.glb', True, False),
    'e4monkbf':     ('assets/e4monkbf.glb', True, False),
    'e4monkc':      ('assets/e4monkc.glb', True, False),     # and a slim young monk in a dark red
    'e4monkcm':     ('assets/e4monkcm.glb', True, False),
    'e4monkcf':     ('assets/e4monkcf.glb', True, False),
    # e4c3: GRANDMASTER PHO, Chad's own model, cast for the first time (prepared over v24.38 to v24.56: masters/v24.56;
    # 168,029 triangles, 19 takes, his face and hands on a sheet of their own; his right armpit's loose flaps laid down
    # on the arm on 12 Nov 2026: tools/armflap.mjs, the tracker's 15.6); and his far skin, a permissive cut of the
    # same body to 22,000 triangles with no sheets of its own, bound to his bones and wearing his materials, drawn only
    # across the turf (tools/permcut.mjs NOTEX NOANIM TRIS=22000 ERR=0.03)
    'pho':          ('assets/pho.glb', True, False),     # Grandmaster Pho
    'phof':         ('assets/phof.glb', True, False),
    'phohf':        ('assets/phohf.glb', True, False),     # Grandmaster Pho's moving face (v35.0, 28 Dec 2026, R307): the one piece of pho.glb that holds his face, with its movements, laid on either of his bodies; masters/v35.0/people/pho.sh
    # e4c3: its things, each from a crop of Chad's own photograph of the real one (a checked picture on white, then
    # Meshy at the highest settings, its own remesh, tools/prepmeshy.mjs: masters/v26.0/props/TABLE.txt)
    'w3baisri':     ('assets/w3baisri.glb', True, False),     # the bai sri on its golden bowl (photograph 7): in his hands all chapter, and dozens on the tables
    'w3naga':       ('assets/w3naga.glb', True, False),     # a naga of folded banana leaf (photographs 4, 9)
    'w3wheel':      ('assets/w3wheel.glb', True, False),     # the great bai sri and its wheel of marigolds (photographs 4, 9, 10)
    'w3parasol':    ('assets/w3parasol.glb', True, False),     # the orange and gold parasol over it (photograph 4)
    'w3tower':      ('assets/w3tower.glb', True, False),     # a tower ringed with marigolds (photographs 8, 9)
    'w3candle':     ('assets/w3candle.glb', True, False),     # the tall yellow candle (photograph 3)
    'w3fan':        ('assets/w3fan.glb', True, False),     # the peacock-feather fan (photographs 2, 8): chapter 5's too
    'w3nagastaff':  ('assets/w3nagastaff.glb', True, False),     # the carved staff with a naga's head (photographs 2, 8): chapter 5's too
    'w3pewter':     ('assets/w3pewter.glb', True, False),     # a bai sri on a pewter bowl, the tables' second kind (photograph 12)
    'w3purple':     ('assets/w3purple.glb', True, False),     # purple flowers and fern in a golden pot (photograph 11)
    'w3fruit':      ('assets/w3fruit.glb', True, False),     # a rattan tray of fruit (photograph 9)
    'w3sweets':     ('assets/w3sweets.glb', True, False),     # a carved tray of sweets (photograph 9)
    'w3khantok':    ('assets/w3khantok.glb', True, False),     # a low rattan tray with a green coconut and water (photograph 2)
    'w3puff':       ('assets/w3puff.glb', True, False),     # one gathered puff of satin (the chief canopy's pole, photograph 1)
    'w3chair':      ('assets/w3chair.glb', True, False),     # the carved hardwood armchair (photographs 5, 6)
    'w3lowtable':   ('assets/w3lowtable.glb', True, False),     # the low dark table with a pale top (photograph 5)
    'w3bench':      ('assets/w3bench.glb', True, False),     # the slatted hardwood bench Grandmaster Pho sits on (photographs 1, 5, 6)
    'w3sofa':       ('assets/w3sofa.glb', True, False),     # a pale green sofa under the west tent (photograph 11)
    'w3petalsteel': ('assets/w3petalsteel.glb', True, False),     # a steel bowl of petals (photograph 11)
    'w3smallbaisri':('assets/w3smallbaisri.glb', True, False),     # a small bai sri of three cones (photograph 9)
    'w3candlemid':  ('assets/w3candlemid.glb', True, False),
    'w3candlesmall':('assets/w3candlesmall.glb', True, False),
    'w3kratip':     ('assets/w3kratip.glb', True, False),
    'w3chicken':    ('assets/w3chicken.glb', True, False),
    'w3coconut':    ('assets/w3coconut.glb', True, False),
    'w3soda':       ('assets/w3soda.glb', True, False),
    'w3water':      ('assets/w3water.glb', True, False),
    'w3matroll':    ('assets/w3matroll.glb', True, False),     # a rolled reed mat (ending A: the mats the new ones roll)
    'w3shirt':      ('assets/w3shirt.glb', True, False),     # a folded white T-shirt (the opening film: what he packs)
    'w3chrys':      ('assets/w3chrys.glb', True, False),     # white chrysanthemums in a silver pedestal bowl (photographs 4, 9, 10: Hunyuan3D, Meshy refused its picture twice)
    'w3roses':      ('assets/w3roses.glb', True, False),     # roses and daisies in a white bowl (photographs 9, 10: Hunyuan3D)
    'w3claypot':    ('assets/w3claypot.glb', True, False),     # the clay pot of sand on the gravel before the tables (photograph 10)
    'w3pchair':     ('assets/w3pchair.glb', True, False),     # a plastic chair (photographs 5, 6: white behind the bench, blue at its side: one white model, the blue a tint)
    'w3horns':      ('assets/w3horns.glb', True, False),     # a pair of horn loudspeakers for a pole (where the music and the chanting come from)
    'w3taper':      ('assets/w3taper.glb', True, False),     # the long yellow taper the woman at the offering tables lights the candles with (photograph 10)
    'w3glass':      ('assets/w3glass.glb', True, False),     # a glass of red soda with a straw (photograph 12: by the hermit's sofa)
    'w3tissue':     ('assets/w3tissue.glb', True, False),     # a roll of tissue (the low tables: photographs 2, 11)
    # e4c3: what stands at the hall (photographs 13 to 16; masters/v26.0/hall): each cut out of his photograph, a
    # checked picture on white, then Meshy
    'w3nagafount':  ('assets/w3nagafount.glb', True, False),     # the seven-headed golden naga fountain before the sign (photographs 13, 15, 16)
    'w3nagagreen':  ('assets/w3nagagreen.glb', True, False),     # the green naga on the west plinth (photographs 13, 16)
    'w3nagawhite':  ('assets/w3nagawhite.glb', True, False),     # the white-bellied three-headed naga on the east plinth (photographs 15, 16)
    'w3ganesha':    ('assets/w3ganesha.glb', True, False),     # the small golden reclining Ganesha at the fountain's end (photograph 13)
    'w3croton':     ('assets/w3croton.glb', True, False),     # a yellow-green bush (photographs 15, 16)
    'w3dracaena':   ('assets/w3dracaena.glb', True, False),     # the dracaena in its brown glazed jar (photographs 13, 15)
    'w3waterjar':   ('assets/w3waterjar.glb', True, False),     # the big water jar of floating plants (photograph 16)
    'w3walllamp':   ('assets/w3walllamp.glb', True, False),     # a carriage lamp on a corner post (photographs 13, 16)
    # e4c3: the ground's surfaces, each a picture made from his photograph of the real surface (masters/v26.0/tex/make.py;
    # the hall's sign is drawn: masters/v26.0/hall/sign.mjs)
    'w3t_turf':     ('assets/w3t_turf.jpg', True, False),
    'w3t_petalturf':('assets/w3t_petalturf.jpg', True, False),
    'w3t_earth':    ('assets/w3t_earth.jpg', True, False),
    'w3t_gravel':   ('assets/w3t_gravel.jpg', True, False),
    'w3t_redplank': ('assets/w3t_redplank.jpg', True, False),
    'w3t_tin':      ('assets/w3t_tin.jpg', True, False),
    'w3t_brick':    ('assets/w3t_brick.jpg', True, False),
    'w3t_skirt':    ('assets/w3t_skirt.jpg', True, False),
    'w3t_satin':    ('assets/w3t_satin.jpg', True, False),
    'w3t_mat':      ('assets/w3t_mat.jpg', True, False),
    'w3t_carpet':   ('assets/w3t_carpet.jpg', True, False),
    'w3t_bluemat':  ('assets/w3t_bluemat.jpg', True, False),
    'w3t_swag':     ('assets/w3t_swag.webp', True, False),
    'w3t_banner':   ('assets/w3t_banner.webp', True, False),
    'w3t_treeline': ('assets/w3t_treeline.webp', True, False),
    'w3t_redroof':  ('assets/w3t_redroof.jpg', True, False),
    'w3t_hallbrick':('assets/w3t_hallbrick.jpg', True, False),
    'w3t_steptile': ('assets/w3t_steptile.jpg', True, False),
    'w3t_lawn':     ('assets/w3t_lawn.jpg', True, False),
    'w3t_kalae':    ('assets/w3t_kalae.webp', True, False),
    'w3t_fretwork': ('assets/w3t_fretwork.webp', True, False),
    'w3t_sign':     ('assets/w3t_sign.webp', True, False),
    # e4c3 v26.1: the ground's edges filled and its sky (Chad, 12 Nov 2026: "i can find many empty spaces at the
    # peripheral background ... the skybox can be added and improved with much better detail, especially adding clouds,
    # sun, rays, etc. Add more trees, fill out empty spaces"): each a checked picture on white (masters/v26.1/env/refs),
    # then Meshy at its highest settings and its own remesh (masters/v26.0/props/TABLE.txt); the clouds and the render
    # are pictures made for it (GPT Image, a transparent ground for the clouds): masters/v26.1/make.sh
    'w3banana2':    ('assets/w3banana2.glb', True, False),     # a banana clump with its suckers, the second kind beside his own
    'w3frangipani': ('assets/w3frangipani.glb', True, False),     # a frangipani, the temple-ground tree
    'w3isanhouse':  ('assets/w3isanhouse.glb', True, False),     # a stilt house of the district, weathered teak and a rusted tin roof, out past the way in
    'w3tank':       ('assets/w3tank.glb', True, False),     # a stainless water tank on its stand
    'w3aircon':     ('assets/w3aircon.glb', True, False),     # an air conditioner's compressor on its brackets, its pipes up the wall
    'w3scooter':    ('assets/w3scooter.glb', True, False),     # an underbone motorbike with a front basket
    'w3t_render':   ('assets/w3t_render.jpg', True, False),
    'w3t_cloudbank':('assets/w3t_cloudbank.webp', True, False),
    'w3t_cloudtall':('assets/w3t_cloudtall.webp', True, False),
    'w3t_cloudflat':('assets/w3t_cloudflat.webp', True, False),
    'w3t_cloudthree':('assets/w3t_cloudthree.webp', True, False),
    'w3t_cirrus':   ('assets/w3t_cirrus.webp', True, False),
    # e4c3 v26.18: THE HALL'S INSIDE (Chad, 16 Nov 2026: the morning's meeting moved inside the main hall, its inside
    # "exactly the same as the photos"). Each thing from a crop of his own photograph of the real one (the thing
    # alone: no person, no face, no print), a checked picture on white, then Meshy at its highest and its remesh:
    # masters/v26.0/props (TABLE.txt, jobs-hallin.json). The cloth over Grandmaster Pho's crossed legs is made in
    # Blender on his own posed skin: masters/v26.18/pho.
    'w3pholap':     ('assets/w3pholap.glb', True, False),     # the white cloth over Grandmaster Pho's crossed legs (made: masters/v26.18/pho/lapcloth.py)
    'w3hseat':      ('assets/w3hseat.glb', True, False),     # the master's seat: a maroon mattress cushion under an ochre-tan cloth (the build sheet's D8)
    'w3hpillow':    ('assets/w3hpillow.glb', True, False),     # a maroon Thai triangle pillow behind the seat (D9)
    'w3hframe':     ('assets/w3hframe.glb', True, False),     # an ornate dark-and-gold picture frame, empty: a grey board where its picture goes (G1)
    'w3t_hpicpho':  ('assets/w3t_hpicpho.jpg', True, False),     # the framed photograph standing on the low table behind the master's seat (his photographs 4 and 6): Grandmaster Pho on his bench, taken in the game on a plain light backdrop (Chad, 16 Nov 2026: "The game's own people")
    'w3t_hpicmonk': ('assets/w3t_hpicmonk.jpg', True, False),     # the black-and-white photograph in the white frame at the second altar's west end (his photographs 5 and 10): the young monk of the Wai Kru, taken in the game, head and shoulders, made grey
    'w3hdrums':     ('assets/w3hdrums.glb', True, False),     # one column of stacked pressed-metal drums with a spear, mirror silver; the gold ones a tint (D4)
    'w3hgoldbaisri':('assets/w3hgoldbaisri.glb', True, False),     # the gold-foil bai sri in its silver pedestal bowl (D10)
    'w3hpeacock':   ('assets/w3hpeacock.glb', True, False),     # the peacock bai sri, of plain pale paper (D11)
    'w3hmat':       ('assets/w3hmat.glb', True, False),     # a white quilted satin floor mat (S3)
    'w3t_hmural':   ('assets/w3t_hmural.jpg', True, False),     # the hall's printed banner: the picture Chad sent (16 Nov 2026), in the colours of the hall's own print as his photographs 5 and 10 show them (masters/v26.18/backdrop)
    'w3hgreencol':  ('assets/w3hgreencol.glb', True, False),     # a tall green column of tiers of leaf crests, a bud on its top (D5)
    'w3hwheel':     ('assets/w3hwheel.glb', True, False),     # the brown-leaf Dhamma wheel with its naga, on stacked rings, at the dais's east end (D-row)
    'w3hbrownbaisri':('assets/w3hbrownbaisri.glb', True, False),     # a small bai sri of brown leaf on a gold bowl (D6; the row along the altar's front)
    'w3hbooktable': ('assets/w3hbooktable.glb', True, False),     # the low table with its stack of books at the master's right (D16)
    'w3hnagabronze':('assets/w3hnagabronze.glb', True, False),     # a dark bronze naga rearing on its stand (L7)
    'w3hlotusvase': ('assets/w3hlotusvase.glb', True, False),     # white lotuses of cloth in a cream-and-brown patterned vase (D6, L4)
    'w3hredtable':  ('assets/w3hredtable.glb', True, False),     # the low red table under the green Buddha's throne (L15)
    'w3hnagagold':  ('assets/w3hnagagold.glb', True, False),     # the gold naga heads at the altar's east end (L23)
    'w3hstripemat': ('assets/w3hstripemat.glb', True, False),     # a striped maroon cushion mat on the tile before the altar (G2)
    'w3hnagagroup': ('assets/w3hnagagroup.glb', True, False),     # the nagas by the west wall: five heads over pink lotus petals (W1)
    'w3hpedfan':    ('assets/w3hpedfan.glb', True, False),     # a fan on its tripod stand (W2; and the east wall's)
    'w3hsofa3':     ('assets/w3hsofa3.glb', True, False),     # the beige three-seat sofa of the west wall (W3); its armchair and the east wall's two are this one narrowed or tinted
    'w3hgreymats':  ('assets/w3hgreymats.glb', True, False),     # a stack of grey floor mats at the east wall (E2)
    'w3hmattresses':('assets/w3hmattresses.glb', True, False),     # folded mattresses on the bench at the south wall (S1)
    'w3hwhitebuddha':('assets/w3hwhitebuddha.glb', True, False),     # the great white Buddha of the dais, 1.97 m: his photographs 3 and 6 and the second reader's brief (docs/research/V26.18-HALL-IMAGES-VERDICTS.md), a checked picture, then Meshy (D1)
    'w3hlotus':     ('assets/w3hlotus.glb', True, False),     # the round gold lotus the white Buddha sits on: two rows of upturned petals, silver at their edges (D2)
    'w3t_hpleat':   ('assets/w3t_hpleat.jpg', True, False),     # the dais's skirt: gathered olive-gold satin in wide box pleats, from the cloth alone in his photograph 4 (masters/v26.18/skirt)
    'w3hemerald':   ('assets/w3hemerald.glb', True, False),     # the replica of the Emerald Buddha in its summer costume on its gold throne base, on the red table (L17): Chad, 16 Nov 2026, "Where are the other assets, models, props, like the emerald buddha statue?"; a checked picture, then Meshy
    'w3hgoldbuddha':('assets/w3hgoldbuddha.glb', True, False),     # the gold seated Buddha (maravijaya) with its gold cloth and its dark wooden stand, on the second altar (L9): a checked picture, then Meshy
    'w3hsomdej':    ('assets/w3hsomdej.glb', True, False),     # Somdej Toh's golden bucha (L11, named by Chad, 16 Nov 2026): gilded, the hands held together at the heart, no spectacles: from a real bucha of him (a cast of 2528) and his photograph 5; a checked picture, then Meshy
    'w3hwheel2':    ('assets/w3hwheel2.glb', True, False),     # the green ribbon wheel of eight spokes with its small gold standing Buddha, on the second altar (L12): a checked picture, then Meshy
    'w3hfan':       ('assets/w3hfan.glb', True, False),     # the orange talapat fan with its printed seated Buddha, on its pole in its low stand, on the dais: a checked picture, then Meshy
    'w3htabletstand':('assets/w3htabletstand.glb', True, False),     # the black tablet on its floor stand by the dais's west end, its back to the room (his photographs 4 and 6): a checked picture, then Meshy
    'w3hcanopy':    ('assets/w3hcanopy.glb', True, False),     # the round gold cloth canopy hung over the white Buddha, its bead fringe all round (D3)
    'w3hbroom':     ('assets/w3hbroom.glb', True, False),     # a soft grass broom, laid on the dais at the master's right (D-row)
    'w3hclock':     ('assets/w3hclock.glb', True, False),     # the round wall clock under the high frame (L21)
    'w3hclothsets': ('assets/w3hclothsets.glb', True, False),     # folded sets of white cloth in their wrappers, on the tile between the altars (G3)
    'w3hexhaust':   ('assets/w3hexhaust.glb', True, False),     # a cream exhaust fan in its square housing, high on the side walls (one a bay)
    'w3hhorn':      ('assets/w3hhorn.glb', True, False),     # a cream horn loudspeaker on the free post
    'w3hpabox':     ('assets/w3hpabox.glb', True, False),     # a black loudspeaker box on its bracket, on the first wall posts
    'w3hpapercone': ('assets/w3hpapercone.glb', True, False),     # a small cone of folded plain paper in a gold pedestal bowl: two on the red table at the Emerald Buddha's feet (L18), two on the white Buddha's ledge
    'w3hswan':      ('assets/w3hswan.glb', True, False),     # the white swan on the second altar (L6)
    'w3hconetower': ('assets/w3hconetower.glb', True, False),     # a dark-green cone tower of folded leaf on the second altar, two of them (L8)
    'w3hcushions':  ('assets/w3hcushions.glb', True, False),     # strapped bundles of cushions against the east wall (E1)
    'w3hwallfan':   ('assets/w3hwallfan.glb', True, False),     # a wall fan on its bracket, two on the free post
    # <<< e4c3 keys: the rows end <<<
    # >>> e4c4 keys: written by masters/v27.0/keys.py from its table (edit the table, not these rows) >>>
    # e4c4 v27.0 (episode 4 chapter 4, her flat): ITS PEOPLE AND ITS SPIRITS, each made end to end for it (a
    # photorealistic reference on white in an A pose from GPT Image, looked at; Meshy at its highest; its rig; its takes).
    # The near body with the takes, `m` the mid body, `h` the full model for the three the story turns on (v26.5); the
    # spirits near only. masters/v27.0/bodies.sh, people.sh; the tracker's section 5.
    'p4amma':       ('assets/p4amma.glb', True, False),     # Amma, about 72, in her wheelchair: a cotton sari, a shawl, grey hair in a bun
    'p4ammam':      ('assets/p4ammam.glb', True, False),
    'p4ammah':      ('assets/p4ammah.glb', True, False),
    'p4ravi':       ('assets/p4ravi.glb', True, False),     # Ravi, her son, about 48: a polo shirt
    'p4ravim':      ('assets/p4ravim.glb', True, False),
    'p4ravih':      ('assets/p4ravih.glb', True, False),
    'p4mala':       ('assets/p4mala.glb', True, False),     # Mala, her daughter, about 45: a salwar kameez
    'p4malam':      ('assets/p4malam.glb', True, False),
    'p4malah':      ('assets/p4malah.glb', True, False),
    'p44ravihf':    ('assets/p44ravihf.glb', True, False),     # Ravi's FULL body with a face that looks, blinks and feels (his moustache hides the line of his lips from the tools): p4ravihf.glb's face on p4ravih.glb's own body, point for point (tools/face/restwhole.mjs)
    'p44malahf':    ('assets/p44malahf.glb', True, False),     # Mala's FULL body with a face that moves (v35.0, 29 Dec 2026, R307): p4malah.glb itself, at rest the same to the point; tools/face/headone.sh
    'p44faces':     ('assets/faces-e4c4.json', True, False),     # every line's face in this chapter: the lips from its own words, a recorded performance under it (notes/e4c4.txt); masters/v34.0/faces/chapter.sh e4c4
    'p4oppress':    ('assets/p4oppress.glb', True, False),     # the spirit on her back (crimson in the vision): gaunt, crouched, clinging
    'p4wander':     ('assets/p4wander.glb', True, False),     # the wanderers (green in the vision): low and crawling, hungry, come for a share of merit
    'p4large':      ('assets/p4large.glb', True, False),     # the large wanderer, hunched and tall
    'p4appa':       ('assets/p4appa.glb', True, False),     # Appa, her late husband (pale blue in the vision): a white veshti and shirt, standing still
    # e4c4: the flat's things, each a checked picture on white, then Meshy at its highest and its own remesh,
    # tools/prepmeshy.mjs (masters/v27.0/props/TABLE.txt, prop.sh)
    'w4wheelchair': ('assets/w4wheelchair.glb', True, False),     # her folding steel wheelchair
    'w4prayershelf':('assets/w4prayershelf.glb', True, False),     # her prayer shelf on the living room wall
    'w4vilakku':    ('assets/w4vilakku.glb', True, False),     # the brass kuthu vilakku on her altar
    'w4waterbowl':  ('assets/w4waterbowl.glb', True, False),     # the small silver bowl of holy water: in his hand
    'w4bigbowl':    ('assets/w4bigbowl.glb', True, False),     # Grandmaster Pho's larger bowl, on the floor by her chair: where he dips again
    'w4sofa':       ('assets/w4sofa.glb', True, False),     # the wooden-framed three-seater, its cushion covers
    'w4cabinet':    ('assets/w4cabinet.glb', True, False),     # the glass-fronted display cabinet
    'w4dintable':   ('assets/w4dintable.glb', True, False),     # the dining table
    'w4dinechair':  ('assets/w4dinechair.glb', True, False),     # a dining chair
    'w4framesmall': ('assets/w4framesmall.glb', True, False),     # a small standing photograph frame
    'w4hugger':     ('assets/w4hugger.glb', True, False),     # the hugger ceiling fan
    'w4folder':     ('assets/w4folder.glb', True, False),     # the folder of her hospital letters
    'w4gate':       ('assets/w4gate.glb', True, False),     # the steel grille gate
    'w4frameport':  ('assets/w4frameport.glb', True, False),     # a portrait frame on the wall (Appa's)
    'w4armchair':   ('assets/w4armchair.glb', True, False),     # a wooden-framed armchair
    'w4tubelight':  ('assets/w4tubelight.glb', True, False),     # the fluorescent tube fitting
    'w4tvconsole':  ('assets/w4tvconsole.glb', True, False),     # the TV console and its TV
    'w4stool':      ('assets/w4stool.glb', True, False),     # a plastic stool
    'w4standfan':   ('assets/w4standfan.glb', True, False),     # a standing fan
    'w4shoerack':   ('assets/w4shoerack.glb', True, False),     # the shoe rack outside the gate
    'w4tulsi':      ('assets/w4tulsi.glb', True, False),     # a tulsi (holy basil) in its pot in the corridor
    'w4doorleaf':   ('assets/w4doorleaf.glb', True, False),     # every doorway's leaf (not w4door: that is episode 4 chapter 1's sound, and a key is global)
    'w4fridge':     ('assets/w4fridge.glb', True, False),     # the fridge
    'w4pilltray':   ('assets/w4pilltray.glb', True, False),     # her medicine tray
    'w4clock':      ('assets/w4clock.glb', True, False),     # the wall clock
    'w4phonetable': ('assets/w4phonetable.glb', True, False),     # the telephone table and its corded phone
    'w4bed':        ('assets/w4bed.glb', True, False),     # her bed with its rail
    'w4commode':    ('assets/w4commode.glb', True, False),     # the commode chair by her bed
    'w4poles':      ('assets/w4poles.glb', True, False),     # laundry on bamboo poles out of the kitchen window
    'w4thoranam':   ('assets/w4thoranam.glb', True, False),     # the thoranam of mango leaves over her door
    'w4altartray':  ('assets/w4altartray.glb', True, False),     # the altar's brass tray: the camphor plate, the bell, small lamps
    'w4coffee':     ('assets/w4coffee.glb', True, False),     # the coffee table
    'w4garland':    ('assets/w4garland.glb', True, False),     # a jasmine and marigold garland, hung on a picture
    # e4c4 (R36, 18 Nov: Chad, "the hdb blocks at the start look way too basic"): the estate's and the corridor's things,
    # each a checked picture on white (GPT Image 2.6 at high quality, ElevenLabs flow DvN9hpjTl7PGaYI7cIj8), then Meshy at its
    # highest and its own remesh (masters/v27.0/props/jobs-p5.json, TABLE.txt, prop.sh)
    'w4angsana':    ('assets/w4angsana.glb', True, False),     # an angsana, the estate's shade tree, along the road and the paths
    'w4foxpalm':    ('assets/w4foxpalm.glb', True, False),     # a foxtail palm in the gaps between the trees
    'w4streetlamp': ('assets/w4streetlamp.glb', True, False),     # the estate's street lamp: a grey pole, an LED head on its arm
    'w4bougain':    ('assets/w4bougain.glb', True, False),     # a neighbour's bougainvillea in its pot in the corridor
    'w4corrpots':   ('assets/w4corrpots.glb', True, False),     # a neighbour's three pots: money plant, aloe, pandan
    'w4bicycle':    ('assets/w4bicycle.glb', True, False),     # a neighbour's bicycle against the corridor wall
    'w4clothesrack':('assets/w4clothesrack.glb', True, False),     # a neighbour's folding clothes rack, a shirt, a towel, a sarong
    # e4c4: the pictures in her flat, each a picture laid in a frame (masters/v27.0/SOURCES.md): her altar's three, the
    # Wellcome Collection's own images at 1024 tall, whole (Public Domain Mark, credited in the panel); Appa's photograph,
    # rendered from his own full model (tools/portrait.mjs)
    'w4t_kali':     ('assets/w4t_kali.jpg', True, False),     # Kali trampling Shiva, chromolithograph by R. Varma (Wellcome V0045118)
    'w4t_ganesha':  ('assets/w4t_ganesha.jpg', True, False),     # Ganesha, chromolithograph (Wellcome V0044933)
    'w4t_murugan':  ('assets/w4t_murugan.jpg', True, False),     # Kartikeya (Murugan), gouache on mica (Wellcome V0046230)
    'w4t_appa':     ('assets/w4t_appa.jpg', True, False),     # Appa's photograph: the game's own Appa, head and shoulders
    'w4t_oldphoto': ('assets/w4t_oldphoto.jpg', True, False),     # her old photograph: a young woman in a yellow sari in trance at a temple festival, 1980s print (GPT Image 2.6, job 013ca386-de47-4e8f-9826-c6e888e14a0e)
    'w4t_oldphotofull':('assets/w4t_oldphotofull.jpg', True, False),     # the same picture whole at its master's own size (1168 x 880, the GPT Image output's bytes unchanged), drawn only when he looks at it (R50: kit.picture)
    # e4c4: the holy water's inventory picture, painted in the style of Chad's own (GPT Image 2.6 at high quality, job
    # 18b6a0ff-435b-4e06-8c03-1402bf0f66c2: his torch and amulet icons as the style references, the bowl's own reference on
    # white, masters/v27.0/props/refs/waterbowl-1024.jpg, as the object; the master at 1024, masters/v27.0/icons)
    'iconwater':    ('assets/iconwater.jpg', True, False),     # the holy water's icon (384 px, q88, from masters/v27.0/icons/iconwater-1k.jpg)
    # <<< e4c4 keys: the rows end <<<
    # >>> e4c5 keys: written by masters/v28.0/keys.py from its table (edit the table, not these rows) >>>
    # e4c5 v28.0 (episode 4 chapter 5, the house with nine Prai): MASTER ZAVIER (R5), made from Chad's photograph and
    # rigged; HIS PICK, the first of the four bodies made (R10). The near body with his walk, and `h` every triangle of him
    # for within 2.2 m and the films (v26.5). masters/v28.0/make.sh sections 1 and 4, people.sh
    'p5zavier':     ('assets/p5zavier.glb', True, False),     # Master Zavier: a grey shawl-collar cardigan over a black T-shirt, dark jeans, grey socks
    'p5zavierh':    ('assets/p5zavierh.glb', True, False),
    # e4c5: the Naga stick (R2), from Chad's photograph: a checked picture on white, then Meshy at its highest and its
    # own remesh (masters/v28.0/make.sh section 2, props/TABLE.txt, prop.sh)
    'w5nagastaff':  ('assets/w5nagastaff.glb', True, False),     # Grandmaster Pho's Naga stick, light brown, 1.40 m
    # e4c5: THE PARTY LIST'S PORTRAITS (R49, 23 Nov 2026: 'It should show the character potraits with the name'), painted by
    # GPT Image in a style like Final Fantasy's from the game's own renders of the two bodies (R59, his word: masters/v28.0/props/
    # PORTRAITS.md, the jobs and the prompts), with their own alpha (R54: 'no black background'), cropped by the head's outline
    # (masters/v28.0/props/portraits2.py --painted)
    'p5portpho':    ('assets/p5portpho.png', True, False),     # Grandmaster Pho's portrait on the party list's tile, painted (256 x 256, alpha)
    'p5portzav':    ('assets/p5portzav.png', True, False),     # Master Zavier's portrait on the party list's tile, painted (256 x 256, alpha)
    'p5togwide':    ('assets/p5togwide.jpg', True, False),     # R107/R118: the two of them fighting together, painted wide (GPT Image from R107's round picture), inside the wide slanted TOGETHER button (768 x 330)
    # e4c5: THE FIGHT'S ABILITY ICONS (R110, 24 Nov 2026: 'improve how the icons of the ability buttons look like. They look way
    # too basic. Maybe generate the icons so they look like diablo style ability icons'; then R116/R117: 'Actually diablo isnt a
    # good example, world of warcraft icons are better'), painted by GPT Image in that manner, each filling its round button
    # with the act's word low over it (the seventy-fourth seam's `art`; masters/v28.0/props/RECORD.md, R116 and R117)
    'p5icofire':    ('assets/p5icofire.jpg', True, False),     # Grandmaster Pho's FIRE: a fireball (512 x 512)
    'p5icoshock':   ('assets/p5icoshock.jpg', True, False),     # Grandmaster Pho's SHOCKWAVE: a ring of gold bursting across cracked ground (512 x 512)
    'p5icobag':     ('assets/p5icobag.jpg', True, False),     # Grandmaster Pho's BAG: a tied sack glowing gold, drawing pale spirit-smoke in (512 x 512)
    'p5icobind':    ('assets/p5icobind.jpg', True, False),     # Master Zavier's BIND: a violet bubble round a red-flame spirit (512 x 512)
    'p5icoshield':  ('assets/p5icoshield.jpg', True, False),     # Master Zavier's SHIELD: a violet dome of light over his grey-haired teacher (512 x 512)
    # e4c5: THE SPECIAL ATTACK'S PICTURES (R122, 25 Nov 2026, his pick of R121's ideas 1 and 6: 'Do idea 1, 2, 4, 6'): the two
    # bands that slash across the screen when TOGETHER is pressed (the seventy-eighth seam's cut-in), cut from the party list's
    # own paintings with their painted halos. (The painted gold NAGA title, p5nagatitle, was retired at R126, 'Tone down the font
    # design and look of the naga word': the word is drawn by the film in the game's title face; git and masters/v28.0/props/
    # RECORD.md keep the painting)
    'p5cutpho':     ('assets/p5cutpho.jpg', True, False),     # Grandmaster Pho's face in his gold halo, a band for the cut-in (1024 x 670)
    'p5cutzav':     ('assets/p5cutzav.jpg', True, False),     # Master Zavier's face in his violet glow, a band for the cut-in (1024 x 670)
    # e4c5: THE FIRE'S PICTURES (R94, 24 Nov 2026, his pick "Full upgrade": real fire, smoke and energy made in Blender as
    # moving pictures): three flipbooks SIMULATED in Blender (Mantaflow) and rendered in Cycles on the rented GPU box
    # (tools/fx/flipsim.py, tools/fx/flippack.py; masters/v28.0/fx/make.sh every number), each 8 x 8 frames whose channels
    # are data (R heat, G smoke shade, B glow, A smoke cover), read raw by the fight (c_fightstage.js FX5)
    'fx5fire':      ('assets/fx5fire.png', True, False),     # the fireball's head, a seamless loop of 64 frames (2048 x 2048)
    'fx5burst':     ('assets/fx5burst.png', True, False),     # the burst where a fireball lands, 64 frames once (2048 x 2048)
    'fx5smoke':     ('assets/fx5smoke.png', True, False),     # a puff of smoke, 64 frames once (1536 x 1536)
    # e4c5: GRANDMASTER PHO WITH FINGERS (R26, Chad's pick: 'Finger bones (Recommended)'): his own pho.glb with fifteen of the
    # library's finger bones (and their ends) grafted onto his right hand from its own geometry, so it closes round the Naga
    # stick; his file and chapters 3 and 4 untouched (tools/fingergraft.mjs, masters/v28.0/pho5)
    'p5pho':        ('assets/p5pho.glb', True, False),     # Grandmaster Pho, his right hand with finger bones (at rest exactly his own)
    # e4c5: MR KOH and JUN (M5a), made here end to end: the near body with their takes, `m` the mid body, `h` every
    # triangle for within 2.2 m (v26.5). masters/v28.0/people/RECORD.md, people.sh
    'p5koh':        ('assets/p5koh.glb', True, False),     # Mr Koh, the devotee, 1.68 m: a heavy man in a polo tee
    'p5kohm':       ('assets/p5kohm.glb', True, False),
    'p5kohh':       ('assets/p5kohh.glb', True, False),
    'p5jun':        ('assets/p5jun.glb', True, False),     # Jun, the second follower, 1.72 m
    'p5junm':       ('assets/p5junm.glb', True, False),
    'p5junh':       ('assets/p5junh.glb', True, False),
    # e4c5: THE HOME'S AND THE ROOM'S THINGS (M5b), each made once: a checked picture on white, Meshy at its highest and
    # its remesh, prepared in metres on its base's middle (masters/v28.0/props/RECORD.md: every id, size and fault;
    # the mends taken at no credits are the world's, masters/v28.0/parts/b_world.js)
    'w5rail':       ('assets/w5rail.glb', True, False),     # the walkway's balustrade, a 2 m section
    'w5walklight':  ('assets/w5walklight.glb', True, False),     # the walkway's ceiling light
    'w5grating':    ('assets/w5grating.glb', True, False),     # the drain's grating at the walkway's edge
    'w5liftpanel':  ('assets/w5liftpanel.glb', True, False),     # the lift car's panel of buttons
    'w5gate':       ('assets/w5gate.glb', True, False),     # his gate
    'w5gatepost':   ('assets/w5gatepost.glb', True, False),     # its posts
    'w5planter':    ('assets/w5planter.glb', True, False),     # the court's left planter
    'w5planter2':   ('assets/w5planter2.glb', True, False),     # and its right
    'w5walllamp':   ('assets/w5walllamp.glb', True, False),     # the court's wall lamps
    'w5slippers':   ('assets/w5slippers.glb', True, False),     # slippers by his door
    'w5frontdoor':  ('assets/w5frontdoor.glb', True, False),     # his front door
    'w5shoecab':    ('assets/w5shoecab.glb', True, False),     # the shoe cabinet inside it
    'w5curtain':    ('assets/w5curtain.glb', True, False),     # the curtains
    'w5sofa':       ('assets/w5sofa.glb', True, False),     # the sofa
    'w5lowtable':   ('assets/w5lowtable.glb', True, False),     # the low table
    'w5tvconsole':  ('assets/w5tvconsole.glb', True, False),     # the television's console
    'w5oldchair':   ('assets/w5oldchair.glb', True, False),     # the old armchair
    'w5tablelamp':  ('assets/w5tablelamp.glb', True, False),     # the table lamps
    'w5wallclock':  ('assets/w5wallclock.glb', True, False),     # the wall clock
    'w5dintable':   ('assets/w5dintable.glb', True, False),     # the dining table
    'w5dinchair':   ('assets/w5dinchair.glb', True, False),     # its chairs
    'w5pendant':    ('assets/w5pendant.glb', True, False),     # the pendant over it
    'w5sideboard':  ('assets/w5sideboard.glb', True, False),     # the sideboard
    'w5frame':      ('assets/w5frame.glb', True, False),     # the picture frames
    'w5bagopen':    ('assets/w5bagopen.glb', True, False),     # the black bag, open
    'w5bagtied':    ('assets/w5bagtied.glb', True, False),     # and tied
    'w5threadreel': ('assets/w5threadreel.glb', True, False),     # the reel of white thread
    'w5staffwrap':  ('assets/w5staffwrap.glb', True, False),     # the Naga stick wrapped
    'w5staffcloth': ('assets/w5staffcloth.glb', True, False),     # its cloth
    'w5duffel':     ('assets/w5duffel.glb', True, False),     # Jun's duffel bag
    'w5clothtable': ('assets/w5clothtable.glb', True, False),     # case three's low table under its white cloth
    'w5padcase':    ('assets/w5padcase.glb', True, False),     # the collector's padded case
    'w5cushion':    ('assets/w5cushion.glb', True, False),     # the floor cushions
    'w5altarshelf': ('assets/w5altarshelf.glb', True, False),     # the altar shelf, empty
    'w5ceilfan':    ('assets/w5ceilfan.glb', True, False),     # the ceiling fan
    # e4c5: CAST AT LAST by the shared cast (masters/v28.0/parts/c_cast.js, M9): the collector (people/RECORD.md 3b,
    # his rig mended here, way B: one level, his full body), the nine's three bodies (one for each kind: the plain rig of
    # 24), and the Naga of the fight's film (people/naga.sh: drawn as ruby light, cut and laid round the court)
    'p5collector':  ('assets/p5collector.glb', True, False),     # the collector, 1.77 m: his rig mended here (way B), his four takes
    'p5praicome':   ('assets/p5praicome.glb', True, False),     # the Prai that come, 1.60 m
    'p5praihide':   ('assets/p5praihide.glb', True, False),     # the Prai that hide, 1.42 m
    'p5praiheavy':  ('assets/p5praiheavy.glb', True, False),     # the third body of the nine, 1.90 m (the kind that slips)
    'p5naga':       ('assets/p5naga.glb', True, False),     # the Naga of the fight's film, 8.41 m long (static)
    # e4c5: THE COLLECTOR'S THREE PIECES (THINGS-2, 29245cb), each from real photographs of its kind first
    # (docs/research/V28.0-PIECES.md); which presence sits on which is the game's own picture
    'w5wuathanu':   ('assets/w5wuathanu.glb', True, False),     # a Wua Thanu, the cast humped bull (0.054 m): the angry presence
    'w5rakyom':     ('assets/w5rakyom.glb', True, False),     # a Rak Yom, two small figures in a bottle of oil (0.060 m): the hungry one
    'w5hunphayon':  ('assets/w5hunphayon.glb', True, False),     # a Hun Phayon, a bound black effigy (0.100 m): the one looking for energy
    # e4c5: THE ESTATE'S GROUND BELOW THE WALKWAY (R105, 24 Nov 2026: Chad, 'The outdoor environment below the corridor
    # can be improved further'), each made once: a checked picture on white, Meshy at its highest and its remesh
    # (masters/v28.0/props/RECORD.md, TABLE.txt, prop.sh); placed by masters/v28.0/parts/b_world.js buildEstate
    'w5playground': ('assets/w5playground.glb', True, False),     # the children's playground on its mat, 3.3 m to its roof
    'w5gardenlamp': ('assets/w5gardenlamp.glb', True, False),     # the garden lamps along its paths, 3.2 m, their globes lit
    'w5shrub':      ('assets/w5shrub.glb', True, False),     # the ixora in its beds, 1.1 m
    # <<< e4c5 keys: the rows end <<<
    # >>> e5c1 keys: written by masters/v29.0/keys.py from its table (edit the table, not these rows) >>>
    # e5c1 (people): people
    'p51grace':     ('assets/p51grace.glb', True, False),     # Grace, the near body (40,759 triangles, Meshy's own remesh at 40,000 on her 66-joint rig, every finger), with every take she wears: Idle_3, Walking, Listening_Gesture (Mala's), wsit, rise (Amma's), palmover, Sitting_Answering_Questions (the seated hermit's), gsofa, gcry (written for her); 1.60 m, feet at 0, facing +z (people/RECORD.md)
    'p51graceh':    ('assets/p51graceh.glb', True, False),     # Grace, her full body (every triangle the generator made), drawn within 2.2 m and in the films' close shots; no takes of its own: bound at run time to p51grace's bones by name (v26.5)
    'p51gracehf':   ('assets/p51gracehf.glb', True, False),     # Grace's FULL body with a face that moves (v35.0, 29 Dec 2026, R307): p51graceh.glb itself, point for point, with the moving face, a mouth and lids laid in it, at rest the same (tools/face/headone.sh, threads.mjs, restwhole.mjs)
    'p51marcus':    ('assets/p51marcus.glb', True, False),     # Marcus, the near body, THIRD THROW (R7: made again at Meshy WITHOUT GLASSES; 41,471 triangles, Meshy's own remesh at 40,000 on his 70-joint rig with every finger: four stray bones under the head hold no point most), with Idle_3, Listening_Gesture, Stand_and_Chat, Talk_with_Hands_Open, kneelhold, Chair_Sit_Idle_M, Sitting_Answering_Questions, Walking, mknock; 1.72 m, feet at 0, facing +z (people/RECORD.md §9)
    'p51marcush':   ('assets/p51marcush.glb', True, False),     # Marcus, his full body, THIRD THROW (313,333 triangles, every triangle, no glasses), within 2.2 m and in close shots; bound at run time to p51marcus's bones by name (people/RECORD.md §9)
    'p51marcushf':  ('assets/p51marcushf.glb', True, False),     # Marcus's FULL body with a face that moves (v35.0, 29 Dec 2026, R307): p51marcush.glb itself, point for point, with the moving face, a mouth and lids laid in it, at rest the same (tools/face/headone.sh, threads.mjs, restwhole.mjs)
    'p51faces':     ('assets/faces-e5c1.json', True, False),     # every line's face in this chapter: the lips from its own words, a recorded performance under it, what each speaker feels: Grandmaster Pho, Grace, Marcus (R307); masters/v34.0/faces/chapter.sh e5c1 (notes/e5c1.txt)
    # e5c1 (props): things
    'w51keepsake':  ('assets/w51keepsake.glb', True, False),     # the keepsake: a palm-sized packet of faded pale cream cloth tied with a reddish cord (in Grace's bag; on the white plate). Mended at no credits: the cloth repainted cream, the cord kept, split by its geometry (mend/keep-*.py)
    'w51bag':       ('assets/w51bag.glb', True, False),     # Grace's taupe leather shoulder bag, its zip open
    'w51bottle':    ('assets/w51bottle.glb', True, False),     # the small corked bottle of the water he held (Pho's gift; his altar). Mended at no credits: its body drawn as clear glass (an alpha-blended material of its own, mend/glass.mjs), the print painted out, the cork untouched
    'w51threadreel':('assets/w51threadreel.glb', True, False),     # the spool of white thread: chapter 5's w5threadreel with its loose end laid along the ground (mend/threadmend.mjs, no credits; the old file untouched)
    'w51lighter':   ('assets/w51lighter.glb', True, False),     # a plain red disposable lighter, 8.1 cm (the ritual set: one Meshy job cut apart by connected components, its own piece)
    'w51jug':       ('assets/w51jug.glb', True, False),     # a clear glass water jug with a handle, 20 cm tall (the ritual set's piece; drawn as clear glass: its own material named glass, alpha-blended; the game draws glass with depthWrite off). ORDER 1 of the room, pressed
    'w51plate':     ('assets/w51plate.glb', True, False),     # a small round white porcelain plate, 16 cm across (the ritual set's piece; Meshy's oval levelled and made round at no credits, mend/plate.mjs). The keepsake is laid on it
    'w51glass':     ('assets/w51glass.glb', True, False),     # a plain drinking glass, 9.5 cm (the ritual set's piece, its outer shell; drawn as clear glass, material named glass, depthWrite off in the game). FAULT: torn inner sheets show through as grey patches (RECORD.md)
    'w51ctable':    ('assets/w51ctable.glb', True, False),     # Grace's low teak coffee table with a lower shelf, 1.00 m
    'w51gsofa':     ('assets/w51gsofa.glb', True, False),     # Grace's dusty-blue two-seat sofa, 1.50 m
    'w51rattan':    ('assets/w51rattan.glb', True, False),     # Grace's rattan armchair with a cream cushion, 0.68 m wide
    'w51shelf':     ('assets/w51shelf.glb', True, False),     # Grace's timber bookshelf with books, a pothos, a succulent and a box, 0.80 m wide
    'w51laptop':    ('assets/w51laptop.glb', True, False),     # Grace's closed silver laptop, 0.32 m. FAULT: torn edges, dark blotched metal (RECORD.md); across the room only
    'w51takeaway':  ('assets/w51takeaway.glb', True, False),     # leftover takeaway: two paper boxes, chopsticks, a knotted bag, 0.22 m across
    'w51sofa':      ('assets/w51sofa.glb', True, False),     # his charcoal three-seat sofa, 2.10 m
    'w51dintable':  ('assets/w51dintable.glb', True, False),     # his oak dining table with black legs, 1.60 m
    'w51dinchair':  ('assets/w51dinchair.glb', True, False),     # his oak and grey fabric dining chair, 0.82 m tall
    'w51bed':       ('assets/w51bed.glb', True, False),     # his queen bed, grey upholstered, the duvet turned back, 1.70 m wide
    'w51altarcab':  ('assets/w51altarcab.glb', True, False),     # his altar cabinet, 0.90 m wide. FAULT: the back panel's top edge torn into slivers with a dark smear, the wood red mahogany (RECORD.md)
    'w51breakfast': ('assets/w51breakfast.glb', True, False),     # a takeaway breakfast: paper bag, two coffee cups, wrapped toast, 0.30 m across
    'w51pills':     ('assets/w51pills.glb', True, False),     # a blister strip of ten tablets, one pushed through, 0.10 m
    'w51keycard':   ('assets/w51keycard.glb', True, False),     # a grey access card on a ring with two brass keys, 0.15 m across (sized on its width with the keys)
    'w51phone':     ('assets/w51phone.glb', True, False),     # Grace's phone in a dusty-pink case, 0.15 m long
    'w51clock':     ('assets/w51clock.glb', True, False),     # his bedside digital alarm clock, 0.12 m wide, its display blank and black for the chapter's own painted 11:58 and 3:00; turned so the display faces +z (mend/finish.mjs TURN=180, no loss)
    'w51aircon':    ('assets/w51aircon.glb', True, False),     # the white wall-mounted split air-conditioner over his bed, 0.90 m wide
    'w51phobag':    ('assets/w51phobag.glb', True, False),     # Grandmaster Pho's plain off-white cotton shoulder bag with a flap, 0.32 m wide
    'w51incense':   ('assets/w51incense.glb', True, False),     # a small brass incense holder of ash with three red joss sticks, 0.24 m tall (Meshy made four; one taken out at no credits, mend/incense3.py)
    'w51kettle':    ('assets/w51kettle.glb', True, False),     # his electric kettle, brushed steel and black, 0.24 m (its metal factor set to 0.8 so the steel reads as steel, mend/finish.mjs)
    'w51jasmine':   ('assets/w51jasmine.glb', True, False),     # a small white porcelain vase of white jasmine for his altar, 0.22 m tall
    'w51fig':       ('assets/w51fig.glb', True, False),     # her fiddle-leaf fig in its cream ceramic pot, 1.50 m tall: the plant in her front room's corner (in place of w3dracaena there). Made new at Meshy his way (R13: THINGS-3; RECORD.md)
    'w51snake':     ('assets/w51snake.glb', True, False),     # a snake plant in a weathered terracotta pot, 0.60 m tall: the plant on her landing (in place of w4corrpots; no scale). Made new at Meshy his way (R13: THINGS-3; RECORD.md)
    'w51palm':      ('assets/w51palm.glb', True, False),     # an areca palm in a square charcoal planter, 1.20 m tall: the plant on his balcony (in place of w3dracaena there, so her flat and his do not share one plant). Made new at Meshy his way (R13: THINGS-3; RECORD.md)
    'w51altarcab2': ('assets/w51altarcab2.glb', True, False),     # his altar cabinet, made in code (R13; props/code/altarcab.py): dark walnut, its top flat at 1.00 m over its whole 0.90 x 0.61 (a low back ledge to 1.055), two drawers, two panelled doors, brass knobs; in place of w51altarcab (Meshy's, torn)
    'w51candle':    ('assets/w51candle.glb', True, False),     # a white taper candle in a small brass holder, 0.24 m to its wick's tip as w3candlesmall (the flame at +0.255 sits on it), made in code (props/code/candle.py); in place of w3candlesmall on her cloth and his altar
    'w51cushion':   ('assets/w51cushion.glb', True, False),     # a square floor cushion of faded indigo cotton with thin cream stripes, 0.50 x 0.50, 0.119 tall, made in code with cloth-pressure (props/code/cushion.py); in place of w5cushion (red: the spell's colour)
    'w51frame':     ('assets/w51frame.glb', True, False),     # his teacher's photograph frame: teak moulding with a brass slip, PORTRAIT 0.18 x 0.227, its easel behind (0.113 deep); the picture is its own material named 'picture' (UV 0..1, u right, v up) for the chapter's photograph; made in code (props/code/frame.py); in place of w4framesmall
    'w51lamp':      ('assets/w51lamp.glb', True, False),     # her table lamp: a celadon crackle-glaze base on a turned wooden foot, a brass neck, an oatmeal linen drum shade, 0.55 tall, 0.34 across; made in code (props/code/lamp.py); in place of w5tablelamp
    'w51fridge':    ('assets/w51fridge.glb', True, False),     # her two-door fridge, freezer on top, off-white, grip handles, two papers and four plain magnets, 0.76 x 0.79, 1.70 tall; made in code (props/code/fridge.py); in place of w4fridge
    'w51bchair':    ('assets/w51bchair.glb', True, False),     # his balcony armchair: charcoal aluminium frame, weathered grey teak slats, 0.57 x 0.57, 0.80 tall; made in code to a checked picture (props/code/balcchair.py); in place of w3pchair on his balcony only (the coffee shop's stacks keep w3pchair)
    'w51rack':      ('assets/w51rack.glb', True, False),     # his folding gull-wing drying rack, white steel, a sage towel and a pale blue pillowcase draped over its middle by Blender's cloth simulation, 1.35 x 0.74, about 0.97 tall; made in code (props/code/rack.py); in place of w4clothesrack
    'w51keydish':   ('assets/w51keydish.glb', True, False),     # the small stoneware bowl his keys go into (9.4, 21.0 s), speckled grey-blue glaze, a bare foot, 0.16 across, 0.045 tall, its inside floor at 0.012; made in code (props/code/keydish.py)
    'w51paperbag':  ('assets/w51paperbag.glb', True, False),     # the brown kraft paper bag of breakfast his teacher carries at dawn (9.9, 6-14 s), crumpled, its top rolled down twice (the grip, along x at y 0.21 to 0.234), 0.16 x 0.12, 0.234 tall; made at Meshy his way (30 Nov: the one made in code read as a plain block in the film)
    'w51wrapped':   ('assets/w51wrapped.glb', True, False),     # the keepsake wrapped in white cloth and bound with white thread (9.3, 32-44 s), 0.086 x 0.075, 0.032 tall (its long side along x), for the plate; made in code (props/code/wrapped.py)
    'w51sky':       ('assets/w51sky.jpg', True, False),     # the opening's sunset sky (R58): Poly Haven's Table Mountain 2 (Pure Sky), CC0, its upper half graded (masters/v29.0/sky/make.py), 4096 x 1024
    # <<< e5c1 keys: the rows end <<<
    # >>> e5c2 keys: written by masters/v30.0/keys.py from its table (edit the table, not these rows) >>>
    # e5c2 (people): people
    'p52darren':    ('assets/p52darren.glb', True, False),     # Darren, the near body (40,000 triangles, Meshy's own remesh laid on his 24-joint rig, NO finger bones), with Meshy's own takes on his own rig: Idle, Walking, Sit_Rest, Taken, Lie_Side, Sit_Up, Sitting_Answering_Questions, Sit_Lie_Bed, Phone_Conversation; 1.72 m, feet at 0, facing +z; P.ht = null (no code bends his hands); faults and each take's measures in people/RECORD.md
    'p52darrenhf':  ('assets/p52darrenhf.glb', True, False),     # Darren's FULL body with a face that moves (v35.0, 28 Dec 2026, R291): p52darrenh.glb itself, at rest the same man (his fringe painted as the hair it is, his nostrils dark, his shirt's neck whole), with the finale's 73 movements, real teeth and a tongue (masters/v31.0/people/heads.sh darren); no takes of its own: bound at run time to p52darren's bones by name; drawn whenever he is near enough to be read (c_zface.js)
    'p52darreneyes':('assets/p52darreneyes.webp', True, False),     # p52darren's sheet (2048, the same layout) with his irises and pupils painted out to his own whites, a faint red at the rims: swapped in for the half-conscious stretch (loadImageTexture(key, 'image/webp'); flipY false and sRGB, as the glTF's own sheet)
    'p52darrenheyes':('assets/p52darrenheyes.webp', True, False),     # p52darrenhf's sheet with the same eyes rolled up (the full body's own layout: never swapped onto the near body)
    'p52faces':     ('assets/faces-e5c2.json', True, False),     # what Darren's face does on every line of the chapter: his lips from his own words, and from what speaks through him, his brows and lids from his lines' notes, how he listens; masters/v34.0/faces/chapter.sh e5c2 (notes/e5c2.txt)
    # e5c2 (props): things
    'w52counter':   ('assets/w52counter.glb', True, False),     # the service counter, made in code: 2.46 x 0.70 x 1.05 (its quartz top; the body 2.40), oak battens on the customers face (+z), the staff side (-z) open shelves and a cupboard
    'w52till':      ('assets/w52till.glb', True, False),     # the till on the counter, made in code: a cash drawer 0.42 x 0.44 x 0.10, a touchscreen whose glass is its own material named screen (UV 0..1: the chapter lays the small glow on it), a card terminal; the drawer front and the screen face +z (the staff)
    'w52table':     ('assets/w52table.glb', True, False),     # a cafe table, made in code: a 0.70 square honed marble top on a black cast-iron pedestal, 0.75 high
    'w52bench':     ('assets/w52bench.glb', True, False),     # the bench seat along the wall, made in code: 1.80 x 0.52, its teal vinyl seat top at 0.45 (Darren lies on it), its back (-z) against the wall
    'w52shelf':     ('assets/w52shelf.glb', True, False),     # the owners shelf by the till, made in code: two oak boards 0.90 x 0.20 on black brackets (0.81 tall, base the lower brackets foot), books, a coffee-bean jar (its glass a material named glass), a tea tin, saucers, a box, a ledger, a mug of pens; the amulets dish on the lower board at (0.260, 0.201, 0.000) and a brass cup hook for its cord at (0.380, 0.140, 0.082), both in the game files metres; its back (-z) on the wall
    'w52menu':      ('assets/w52menu.glb', True, False),     # the menu board, made in code: a black felt letter board 0.62 x 0.80 in an oak frame, white letters (kopi, teh, latte, toast: generic words, prices, no brand); its back (-z) on the wall
    'w52clock':     ('assets/w52clock.glb', True, False),     # the wall clock, made in code: 0.30 across, walnut case, cream face; its hands are their own nodes hourHand and minuteHand, drawn pointing at 12, turning about z through (0, 0.150, 0.004): minute by -2*pi*m/60, hour by -2*pi*(h%12+m/60)/12; its back (-z) on the wall
    'w52sign':      ('assets/w52sign.glb', True, False),     # the door sign, made in code: a black board 0.26 x 0.095, CLOSED on its front (+z) and OPEN on its back, on a cord from a clear suction hook (0.20 tall in all)
    'w52kopi':      ('assets/w52kopi.glb', True, False),     # a cup of kopi on its own (it stands on w52saucer and can rattle there), made in code: thick white cup with a green band, 0.068 tall, kopi to 0.052; its body axis on the origin, the handle toward +x
    'w52cup':       ('assets/w52cup.glb', True, False),     # the same cup empty, made in code (its body axis on the origin, the handle toward +x)
    'w52saucer':    ('assets/w52saucer.glb', True, False),     # its saucer with a steel teaspoon, made in code: 0.135 across, 0.018 tall, the cup well at 0.0085; its body axis on the origin, the spoon toward +x
    'w52glass':     ('assets/w52glass.glb', True, False),     # the glass of water, made in code: a heavy tumbler 0.105 tall, water to 0.072; its materials glass and water are see-through (draw them with depthWrite off)
    'w52napkin':    ('assets/w52napkin.glb', True, False),     # a white paper napkin folded in four, made in code: 0.165 square, 3 mm thick (ending A wraps the amulet in it)
    'w52hook':      ('assets/w52hook.glb', True, False),     # the coat hook by the back door, made in code: an oak plate 0.16 x 0.05 with a brass double hook 0.07 proud; its back (-z) on the wall, its base the plates bottom edge
    'w52bin':       ('assets/w52bin.glb', True, False),     # the back lanes wheeled bin, made in code: a generic 240-litre dark green bin 0.58 x 0.74 x 1.07 with its lid, its wheels and handle at its back (-z); no crest or words
    'w52busstop':   ('assets/w52busstop.glb', True, False),     # the bus stop shelter, made in code: 4.30 x 1.80 x 2.80, grey posts, a blank fascia, a perforated back screen, a slatted seat with dividers, a route panel whose faces are a material named panel (UV 0..1, blank: no operator), open to the road at +z
    'w52chair':     ('assets/w52chair.glb', True, False),     # the cafe chair (Meshy his way, 4 Dec): a dark walnut bentwood bistro chair, 0.85 tall, seat 0.46; half the tables carry two upturned on them after closing
    'w52amulet':    ('assets/w52amulet.glb', True, False),     # Darrens Yin amulet (Phrai Krasip, docs/research/V30.0-YIN.md; Meshy his way): a carved bone ghost face, 0.105 tall with its cord loop. FAULT put to Chad: Meshy made the clear case solid (RECORD.md)
    'w52jacket':    ('assets/w52jacket.glb', True, False),     # Darrens navy zip jacket hanging from its own small brass hook (Meshy his way, 4 Dec), 0.70 tall
    'w52espresso':  ('assets/w52espresso.glb', True, False),     # the cafe's two-group espresso machine (Meshy his way, 4 Dec; read as brushed steel at prep, build 6): 0.76 x 0.50, on the counter facing the staff
    'w52grinder':   ('assets/w52grinder.glb', True, False),     # the cafe's coffee grinder cut from the espresso picture (Meshy his way; brushed steel), 0.60 tall, on the back bar
    'w52monstera':  ('assets/w52monstera.glb', True, False),     # a monstera in a terracotta pot cut from the plants picture (Meshy his way; its stray leaf dropped, build 6), 0.90 tall, by the glass
    'w52pothos':    ('assets/w52pothos.glb', True, False),     # a small pothos in a white pot cut from the plants picture (Meshy his way), 0.35 tall, on the back bar
    'w52rubber':    ('assets/w52rubber.glb', True, False),     # a rubber plant in a grey pot cut from the plants picture (Meshy his way), 0.70 tall, by the bench's head end
    'w52mrtlead':   ('assets/w52mrtlead.glb', True, False),     # an MRT train's end car with its cab (Meshy his way, R41), 15.06 x 3.90 x 2.29, its cab at -x; Meshy's remesh to 12,000 triangles, sheets 1024 (seen only across the road)
    'w52mrtmid':    ('assets/w52mrtmid.glb', True, False),     # an MRT train's middle car (Meshy his way, R41), 13.99 x 3.90 x 2.13, its gangway's bellows at +x; Meshy's remesh to 12,000 triangles, sheets 1024
    'w52signs':     ('assets/w52signs.webp', True, False),     # the street's signs as one picture (R49): the station's board (Aljunied, EW9, its Chinese and Tamil names), the hawker centre's board, thirty shop and stall boards in English and Chinese; drawn by masters/v30.0/props/signs/make.py, 2048 x 1024
    # <<< e5c2 keys: the rows end <<<
    # >>> e5c3 keys: written by masters/v31.0/keys.py from its table (edit the table, not these rows) >>>
    # e5c3 (people): people
    'p53desmond':   ('assets/p53desmond.glb', True, False),     # Desmond, the devotee: the near body (Meshy's own remesh at 40,000 laid on his 24-joint rig, NO finger bones), with Meshy's own takes on his own rig: Walking, Idle_3, Listening_Gesture, Stand_and_Chat, Talk_with_Hands_Open, Chair_Sit_Idle_M; 1.70 m, feet at 0, facing +z; P.ht = null (no code bends his hands); masters/v31.0/people/RECORD.md
    'p53pim':       ('assets/p53pim.glb', True, False),     # Pim, the night receptionist: the near body (Meshy's remesh at 40,000 on her 24-joint rig, NO finger bones), Meshy's own takes on her own rig: Walking, Idle_3, Stand_and_Chat, Talk_with_Right_Hand_Open; 1.58 m, feet at 0, facing +z; P.ht = null
    'p53pimhf':     ('assets/p53pimhf.glb', True, False),     # Pim's FULL body with a face that moves (v35.0, 28 Dec 2026, R291): p53pimh.glb itself, at rest the same person, with the finale's 73 movements, real teeth and a tongue (masters/v31.0/people/heads.sh pim); bound at run time to p53pim's bones by name; drawn whenever she is near enough to be read (c_zzface.js)
    'p53lily':      ('assets/p53lily.glb', True, False),     # Auntie Lily, a devotee in her sixties: the near body (Meshy's remesh at 40,000 on her 24-joint rig, NO finger bones), Meshy's own takes on her own rig: Walking, Idle_3, Stand_and_Chat, Talk_with_Right_Hand_Open, Sitting_Answering_Questions, Chair_Sit_Idle_M; 1.53 m, feet at 0, facing +z; P.ht = null
    'p53faces':     ('assets/faces-e5c3.json', True, False),     # every line's face in this chapter: the lips from its own words, what each speaker feels: Desmond, Auntie Lily, Pim, and Master Zavier for the pictures he is seen in (R291); masters/v34.0/faces/chapter.sh e5c3 (notes/e5c3.txt)
    # e5c3 (props): things
    'w53spirit':    ('assets/w53spirit.glb', True, False),     # the hotel's spirit house (san phra phum), Meshy from a picture made on two real hotel spirit houses' photographs (docs/research/V31.0-SPIRITHOUSE.md): 2.60 m tall, its platform at 1.19 m, its front +z; 100,000 triangles (Meshy's remesh), sheets 2048
    'w53trolley':   ('assets/w53trolley.glb', True, False),     # the housekeeping trolley left outside 506, Meshy: 1.32 x 1.05 x 0.41, its open shelves of towels and sheets on its -z side (stood with them toward the corridor); 40,000 triangles
    'w53plant':     ('assets/w53plant.glb', True, False),     # a dracaena of three canes in a blue-green glazed pot, Meshy: 1.45 m tall; the pair either side of the lobby's glass doors; 40,000 triangles
    'w53bag':       ('assets/w53bag.glb', True, False),     # a navy travel duffel, its zip half open on a grey T-shirt, Meshy: 0.55 long; his on his bed in 304 and Desmond's (tinted slate) on 508's floor; 20,000 triangles
    'w53bed':       ('assets/w53bed.glb', True, False),     # (R10) the rooms' single bed, Meshy from a checked picture (a worn dark-wood frame and headboard, white sheets, a red runner, one pillow): 2.02 x 0.91, its mattress top 0.435 m, its headboard at -z; 120,000 triangles
    # e5c3 (props): the town's pictures (R10: masters/v31.0/props/town/make.py)
    'w53fhotel':    ('assets/w53fhotel.webp', True, False),     # the hotel's five upper floors at night, one picture laid on its face (gpt-image, made his way: R10)
    'w53frow3a':    ('assets/w53frow3a.webp', True, False),     # four three-storey shophouses at night, their roller shutters down (the street's rows: R10)
    'w53frow3b':    ('assets/w53frow3b.webp', True, False),     # another three-storey row, its laundry and tank its own (R10)
    'w53frow2a':    ('assets/w53frow2a.webp', True, False),     # three two-storey shophouses, accordion gates and a shutter (R10)
    'w53frow2b':    ('assets/w53frow2b.webp', True, False),     # three two-storey shophouses, their old boards lettered in Thai: a grocery, a motorbike repairer, an old coffee shop (R10)
    'w53fmart':     ('assets/w53fmart.webp', True, False),     # the minimart across the road, open all night, its band lettered in Thai, no brand (R10)
    'w53ftown':     ('assets/w53ftown.webp', True, False),     # the town and the floodlit chedi on its hill from a third-floor window: the view through the rooms' windows (R10)
    'w53fsign':     ('assets/w53fsign.webp', True, False),     # the hotel's lit blade sign: Rung Rueang (a common word, no real hotel's mark) over HOTEL (R10)
    'w53ffascia':   ('assets/w53ffascia.webp', True, False),     # the hotel's name along its canopy over the door: in Thai and RUNG RUEANG HOTEL (R10)
    'w53fsky':      ('assets/w53fsky.webp', True, False),     # (R11) the chapter's night sky: the clouds over the town lit orange from below, faint stars overhead, laid on a dome round the lens
    # e5c3 (props): v35.0: the hotel stands up to the film's lens (docs/V35.0-E5C3.md)
    'w53signs':     ('assets/w53signs.webp', True, False),     # every printed thing on the hotel's walls and desk on one sheet: the notice, the calendar, the rates, the key numbers, the way out, the stickers on the glass; Thai drawn here (masters/v31.0/props/signs/signs.py)
    'w53petals':    ('assets/w53petals.glb', True, False),     # where a petal stands on the spirit house's marigolds: 8,400 points (masters/v31.0/props/petals)
    'w53alms':      ('assets/w53alms.glb', True, False),     # the monks on their walk for alms, far down the street in ending A's last picture: Chad's own monk (monkshop, met in episode 3) at the size he is seen from there, his walk alone (masters/v31.0/props/alms)
    'w53lt':        ('assets/w53lt.glb', True, False),     # the hotel's own light, traced off its walls, floors and lamps, each lamp apart: a room, a corridor, the lift's cars, the hall (masters/v31.0/light)
    # <<< e5c3 keys: the rows end <<<
    # >>> e5c4 keys: written by masters/v32.0/keys.py from its table (edit the table, not these rows) >>>
    # e5c4 (people): people
    'p54ryan':      ('assets/p54ryan.glb', True, False),     # Ryan, Auntie Lily's nephew, about 23 (NEW; the one who sees it): his NEAR body, Meshy's own remesh at 40,000 laid on his 24-joint rig (tools/riglod.mjs; NO finger bones), with Meshy's own takes on his own rig: Walking, Idle_4, Stand_and_Chat, Listening_Gesture, Chair_Sit_Idle_M; 1.73 m, feet at 0, facing +z; P.ht = null (no code bends his hands); Relax_Stand (15 Dec 2026): a relaxed stand by Meshy's text-to-motion (relaxstand) laid on the rig by Meshy (3 credits), the rest take in films and play; Relax_Open (15 Dec 2026): a second relaxed stand with a clear gap between each arm and the body (relaxopen, 10 credits once, 3 on each rig), because Relax_Stand's forearms went into the hips from the side; Running (16 Dec 2026, R81 and R86: the light jog behind him and the run in ending D): the run that came free with its own rig, Meshy's, played as it comes
    'p54jason':     ('assets/p54jason.glb', True, False),     # Jason, about 32, cheerful and a little loud (NEW; he wants to see something and sees nothing all night): his NEAR body, Meshy's remesh at 40,000 on his 24-joint rig, NO finger bones, with Meshy's own takes on his own rig: Walking, Long_Breathe_and_Look_Around, Talk_with_Hands_Open, Listening_Gesture; 1.69 m, feet at 0, facing +z; P.ht = null; Relax_Stand (15 Dec 2026): a relaxed stand by Meshy's text-to-motion (relaxstand) laid on the rig by Meshy (3 credits), the rest take in films and play; Relax_Open (15 Dec 2026): a second relaxed stand with a clear gap between each arm and the body (relaxopen, 10 credits once, 3 on each rig), because Relax_Stand's forearms went into the hips from the side; Running (16 Dec 2026, R81 and R86: the light jog behind him and the run in ending D): the run that came free with its own rig, Meshy's, played as it comes; Kneel_Stand (16 Dec 2026, R86's pictures: in ending D he called to Uncle Benny facing the empty road): Meshy's own Kneel_on_One_Knee_and_Stand (library 365) on his own rig, 3 credits: its rising played back to the knee, then held
    'p54benny':     ('assets/p54benny.glb', True, False),     # Uncle Benny, in his sixties, maroon polo, khaki shorts, rubber slippers (NEW, CP3.5, his R56: the stand-in walked barefoot): his NEAR body, Meshy's remesh at 40,000 on his own 24-joint rig, his takes Meshy's own; Relax_Stand (15 Dec 2026): a relaxed stand by Meshy's text-to-motion (relaxstand) laid on the rig by Meshy (3 credits), the rest take in films and play; Relax_Open (15 Dec 2026): a second relaxed stand with a clear gap between each arm and the body (relaxopen, 10 credits once, 3 on each rig), because Relax_Stand's forearms went into the hips from the side; Running (16 Dec 2026, R81 and R86: the light jog behind him and the run in ending D): the run that came free with its own rig, Meshy's, played as it comes; Fall_Down (16 Dec 2026, R86's pictures: in ending D he had vanished on the frame he fell): Meshy's own falling_down (library 366) on his own rig, 3 credits, played as it comes and held where it leaves him on the ground
    'p54rose':      ('assets/p54rose.glb', True, False),     # Auntie Rose, in her sixties, short dark curls, pink flowered blouse, black trousers, slip-on sandals (NEW, CP3.5, his R56: the stand-in was a young office woman): her NEAR body, the same way; Relax_Stand (15 Dec 2026): a relaxed stand by Meshy's text-to-motion (relaxstand) laid on the rig by Meshy (3 credits), the rest take in films and play; Relax_Open (15 Dec 2026): a second relaxed stand with a clear gap between each arm and the body (relaxopen, 10 credits once, 3 on each rig), because Relax_Stand's forearms went into the hips from the side; Running (16 Dec 2026, R81 and R86: the light jog behind him and the run in ending D): the run that came free with its own rig, Meshy's, played as it comes
    'p54meiling':   ('assets/p54meiling.glb', True, False),     # Mei Ling, in her thirties, hair tied back, olive T-shirt, jeans, white trainers (NEW, CP3.5): her NEAR body, the same way; Relax_Stand (15 Dec 2026): a relaxed stand by Meshy's text-to-motion (relaxstand) laid on the rig by Meshy (3 credits), the rest take in films and play; Relax_Open (15 Dec 2026): a second relaxed stand with a clear gap between each arm and the body (relaxopen, 10 credits once, 3 on each rig), because Relax_Stand's forearms went into the hips from the side; Running (16 Dec 2026, R81 and R86: the light jog behind him and the run in ending D): the run that came free with its own rig, Meshy's, played as it comes
    'p54lily':      ('assets/p54lily.glb', True, False),     # Auntie Lily of episode 5 chapter 3 (p53lily, her NEAR body and takes, unchanged there) with one take more for this chapter: Relax_Stand, a relaxed stand made by Meshy's text-to-motion (relaxstand, 10 credits once) and laid on her own rig by Meshy (3 credits): build 79's opening had her and the nine standing with their arms held out like mannequins. Her full body stays p53lilyh; Relax_Open (15 Dec 2026): a second relaxed stand with a clear gap between each arm and the body (relaxopen, 10 credits once, 3 on each rig), because Relax_Stand's forearms went into the hips from the side; Running (16 Dec 2026, R81 and R86): the run that came free with a NEW rig of the same model (its own expired at Meshy), moved onto these bones in world space by tools/rigmove.mjs and measured against Meshy's own on the body (tools/probes/rigmovecheck.mjs)
    'p54desmond':   ('assets/p54desmond.glb', True, False),     # Desmond of episode 5 chapter 3 (p53desmond, unchanged there) with the same Relax_Stand on his own rig (3 credits); his full body stays p53desmondh; Relax_Open (15 Dec 2026): a second relaxed stand with a clear gap between each arm and the body (relaxopen, 10 credits once, 3 on each rig), because Relax_Stand's forearms went into the hips from the side; Running (16 Dec 2026, R81 and R86): the run that came free with a NEW rig of the same model (its own expired at Meshy), moved onto these bones in world space by tools/rigmove.mjs and measured against Meshy's own on the body (tools/probes/rigmovecheck.mjs)
    'p54ravi':      ('assets/p54ravi.glb', True, False),     # Ravi of episode 4 chapter 4 (p4ravi, his NEAR body and takes, unchanged there) with one take more for this chapter: Running (16 Dec 2026, R81 and R86), the run that came free with a new rig of his own model (his rig of 17 Nov expired at Meshy; his original fetched from claude/model-sources, sha256 checked), moved onto his bones in world space by tools/rigmove.mjs; his full and middle bodies stay p4ravih and p4ravim, bound to these bones by name
    'p54mala':      ('assets/p54mala.glb', True, False),     # Mala of episode 4 chapter 4 (p4mala, unchanged there) with the same: Running, moved onto her bones from a new rig of her own model by tools/rigmove.mjs; her full and middle bodies stay p4malah and p4malam
    'p54ryanhf':    ('assets/p54ryanhf.glb', True, False),     # Ryan's FULL body with a face that moves (v35.0, 24 Dec 2026): p54ryanh.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh ryan); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p54jasonhf':   ('assets/p54jasonhf.glb', True, False),     # Jason's FULL body with a face that moves (v35.0, 24 Dec 2026): p54jasonh.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh jason); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p53lilyhf':    ('assets/p53lilyhf.glb', True, False),     # Auntie Lily (also of episode 5 chapter 3)'s FULL body with a face that moves (v35.0, 24 Dec 2026): p53lilyh.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh lily); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p53desmondhf': ('assets/p53desmondhf.glb', True, False),     # Desmond (also of episode 5 chapter 3)'s FULL body with a face that moves (v35.0, 24 Dec 2026): p53desmondh.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh desmond); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p54bennyhf':   ('assets/p54bennyhf.glb', True, False),     # Uncle Benny's FULL body with a face that moves (v35.0, 24 Dec 2026): p54bennyh.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh benny); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p54rosehf':    ('assets/p54rosehf.glb', True, False),     # Auntie Rose's FULL body with a face that moves (v35.0, 24 Dec 2026): p54roseh.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh rose); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p54meilinghf': ('assets/p54meilinghf.glb', True, False),     # Mei Ling's FULL body with a face that moves (v35.0, 24 Dec 2026): p54meilingh.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh meiling); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p4ravihf':     ('assets/p4ravihf.glb', True, False),     # Ravi (of episode 4 chapter 4)'s FULL body with a face that moves (v35.0, 24 Dec 2026): p4ravih.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh ravi); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p4malahf':     ('assets/p4malahf.glb', True, False),     # Mala (of episode 4 chapter 4)'s FULL body with a face that moves (v35.0, 24 Dec 2026): p4malah.glb itself, at rest the same person and the same sheet to the byte, with the finale's 73 movements, real teeth and a tongue (masters/v32.0/people/heads.sh mala); bound at run time to the near body's bones; drawn whenever near enough to be read, however many at once (c_zzface.js)
    'p54faces':     ('assets/faces-e5c4.json', True, False),     # every line's face: the lips from its own words, what each speaker feels; masters/v34.0/faces/chapter.sh e5c4 (notes/e5c4.txt)
    # e5c4 (people): the game's ghosts (R24 of the plan; masters/v32.0/people/ghosts.sh, PROMPTS-GHOSTS.txt, RECORD.md)
    'p54gpontianak':('assets/p54gpontianak.glb', True, False),     # the pontianak (NEW): Meshy's model, its remesh at 30,000 on its own 24-joint rig, no finger bones; Meshy's own takes: Walking, Running, Zombie_Scream, Charged_Spell_Cast, Left_Slash, Hit_Reaction, BeHit_FlyUp, and two written ones, Float (she flies arms out) and Claw
    'p54gredlady':  ('assets/p54gredlady.glb', True, False),     # the lady in red (NEW): Meshy's model at 30,000 on its own rig; Walking (her still stands are its frames), Zombie_Scream, Hit_Reaction, BeHit_FlyUp
    'p54gsoldier':  ('assets/p54gsoldier.glb', True, False),     # the headless soldier (NEW): Meshy's model at 30,000 on its own rig, HIS HEAD TAKEN OFF HERE by his skin (tools/behead.mjs); a plain 1940s field uniform, no mark of any army; Walking, Running, Shot_and_Fall_Backward, Hit_Reaction, and two written ones, March and Grab
    'p54gsoldierfar':('assets/p54gsoldierfar.glb', True, False),     # the same soldier from Meshy's remesh at 12,000 (9,498 with the head off), for a file of them at a distance; the same takes
    # e5c4 (props): the road's trees (CP5.1b; his R6): this chapter's own, each in three bodies
    'w54rainfar':   ('assets/w54rainfar.glb', True, False),     # the road's rain trees past about 45 m (and the hill's and the village's far ones): w54rainhd welded, its sheet's colours laid on its points, simplified to 6,280 triangles (tools/farbody.cjs; masters/v32.0/props/make.sh); unit height as the model is, no picture; never drawn near
    'w54angfar':    ('assets/w54angfar.glb', True, False),     # the road's angsanas past about 45 m: w54anghd the same way, 5,542 triangles; 11 m as the model is; never drawn near
    'w54rain':      ('assets/w54rain.glb', True, False),     # the road's RAIN TREE (NEW, 14 Dec 2026): a checked reference picture, then Meshy's image-to-3D and its remesh at 20,000 (masters/v32.0/props/PROMPTS.txt, make.sh): the wide low umbrella of this road's real trees; unit height (the road sizes each), the bole on the origin; drawn from about 16 to 45 m
    'w54rainhd':    ('assets/w54rainhd.glb', True, False),     # the same rain tree, Meshy's remesh at 60,000: drawn for the one he walks beside (within about 16 m)
    'w54ang':       ('assets/w54ang.glb', True, False),     # the road's ANGSANA (NEW, 14 Dec 2026), made the same way: a tall rounded dome, its branch tips drooping; Meshy's remesh at 20,000; 11 m as the model is, the bole on the origin
    'w54anghd':     ('assets/w54anghd.glb', True, False),     # the same angsana, Meshy's remesh at 60,000: drawn for the one he walks beside
    # e5c4 (props): the village's edge: its pictures
    'w54stalla':    ('assets/w54stalla.webp', True, False),     # the hawker centre's stalls, the row's first four: a picture made for it (masters/v32.0/props/PROMPTS.txt), its four boards' words drawn here (props/stallboards.py): NASI LEMAK, fishball noodle, economy rice, desserts; no real stall's name; 2240 x 960
    'w54stallb':    ('assets/w54stallb.webp', True, False),     # the row's other four stalls, the same way: mixed vegetable rice, wanton mee, NASI PADANG, coffee and tea; 2240 x 960
    'w54hawkname':  ('assets/w54hawkname.webp', True, False),     # the centre's own name on the board over its front, English over Chinese (drawn by props/stallboards.py: a real place keeps its real name, no authority's mark); 2208 x 240
    'w54poster':    ('assets/w54poster.webp', True, False),     # the bus shelter's advert, both faces: a family at a hawker centre, "Eat together. Talk more." (no brand, no crest: v9.3; a picture made for it, masters/v32.0/props/PROMPTS.txt)
    'w54view':      ('assets/w54view.webp', True, False),     # the view from his balcony the next morning: towers, trees, the expressway and the sea in morning sun (a picture made for it, masters/v32.0/props/PROMPTS.txt), its top fifth faded into the sky
    # e5c4 (props): the village's edge: the car park's cars
    'w54carfar':    ('assets/w54carfar.glb', True, False),     # a parked car in the car park's far row, never nearer than 17 m: episode 4 chapter 1's sedan (e4sedanfar, 30,502 triangles) welded, its sheet's colours on its points, 4,194 triangles (tools/farbody.cjs --smooth; props/make.sh)
    'w54suvfar':    ('assets/w54suvfar.glb', True, False),     # the same of episode 4 chapter 1's SUV (e4suvfar, 30,363 triangles): 4,186 triangles
    # e5c4 (props): the game's ghosts (R24 of the plan; masters/v32.0/people/ghosts.sh)
    'w54pocong':    ('assets/w54pocong.glb', True, False),     # the pocong (NEW): Meshy's model, its remesh at 24,000, 1.86 m with its tuft; NOT rigged: one bound column, moved whole by the game
    # e5c4 (props): the night's sky
    'w54sky':       ('assets/w54sky.webp', True, False),     # the chapter's night sky (CP5.4): a picture made for it (masters/v32.0/props/PROMPTS.txt: the night over the north-east coast, nothing but sky), toned for the game's night by props/sky.py (the glow at its foot a city's sodium haze); laid twice round a dome, the second time mirrored (b_zzsky.js); 2240 x 960
    # e5c4 (props): THE TREE (the tracker's M4)
    'w54tree':      ('assets/w54tree.glb', True, False),     # THE TREE (NEW): a very old fig, made for this chapter (a checked reference picture, then Meshy's image-to-3D and its remesh at 120,000: masters/v32.0/props/PROMPTS.txt, make.sh). Meshy made it from one side view, so it came 19.5 m wide and 5.8 m deep, a fan; mended here at no credits by tools/treecross.mjs: the model whole, and its own crown again turned 97 degrees about the trunk (212,368 triangles); 19 m tall, the bole on the origin, +x its long low limb
    'w54treefar':   ('assets/w54treefar.glb', True, False),     # THE TREE past 70 m: w54tree welded, its sheet's colours laid on its points, simplified to 13,795 triangles (tools/farbody.cjs; props/make.sh); never drawn near
    # e5c4 (props): the road's bank (his R108)
    'w54bush':      ('assets/w54bush.glb', True, False),     # the bank's own bush (NEW, 17 Dec 2026): a wild simpoh air, this island's roadside shrub; a checked reference picture, Meshy's image-to-3D and its remesh at 4,000, crossed with its own crown turned 90 degrees (tools/treecross.mjs: a generator given one side view makes a fan), 7,628 triangles, unit height (masters/v32.0/props/make.sh)
    # <<< e5c4 keys: the rows end <<<
    # >>> e5c5 keys: written by masters/v33.0/keys.py from its table (edit the table, not these rows) >>>
    # e5c5 (people): people
    'p55cheryl':    ('assets/p55cheryl.glb', True, False),     # Cheryl, his friend on the trip, about 30 (NEW): her NEAR body, Meshy's own remesh at 40,000 laid on her own rig (tools/riglod.mjs; NO finger bones), with Meshy's own takes on her own rig (people.sh: every candidate, to be measured, then the picked ones)
    'p55cherylh':   ('assets/p55cherylh.glb', True, False),     # Cheryl's FULL body: the generator's own model (every triangle, 300,000) on her rig, her paint mended (people/RECORD.md), drawn within 2.2 m and in close shots; bound at run time to the near body's bones by name (people.sh)
    'p55clerk':     ('assets/p55clerk.glb', True, False),     # the night clerk: e4devg's NEAR body (met twice as a face in a crowd: the Wai Kru, e4c3; the coffee shop's drinks stall, e5c2) in the hotel's uniform, his white polo navy with a gold collar and cuffs, his trousers charcoal, every fold kept (people/clerk.sh); drawn at every distance from this one file
    'p55zav':       ('assets/p55zav.glb', True, False),     # Zavier's NEAR body for the finale's films (R73): episode 4 chapter 5's own (p5zavier) with the takes the films use, the library's laid on his rig
    'p55zavh':      ('assets/p55zavh.glb', True, False),     # Zavier's FULL body (p5zavierh) in three pieces: the rest, his face with eleven shapes, his mouth and lashes (tools/face); bound to the near body's bones by name
    'p55zavn':      ('assets/p55zavn.glb', True, False),     # Zavier's near body for the films of older chapters (R291): p55zavh cut by a third of a millimetre, its movements packed (masters/v35.0/him/near.sh)
    'p55drv':       ('assets/p55drv.glb', True, False),     # the taxi's driver seated: episode 4 chapter 3's devotee H (e4devh) with the library's Sitting_Answering_Questions laid on his rig
    'p55sta':       ('assets/p55sta.glb', True, False),     # the takes alone (no body: tools/takesonly.mjs) laid on the Wai Kru crowd's e4deva for the Bangkok street (people/street.sh): standing, walking, talking, selling, sitting
    'p55stb':       ('assets/p55stb.glb', True, False),     # the takes alone (no body: tools/takesonly.mjs) laid on the Wai Kru crowd's e4devb for the Bangkok street (people/street.sh): standing, walking, talking, selling, sitting
    'p55stc':       ('assets/p55stc.glb', True, False),     # the takes alone (no body: tools/takesonly.mjs) laid on the Wai Kru crowd's e4devc for the Bangkok street (people/street.sh): standing, walking, talking, selling, sitting
    'p55std':       ('assets/p55std.glb', True, False),     # the takes alone (no body: tools/takesonly.mjs) laid on the Wai Kru crowd's e4devd for the Bangkok street (people/street.sh): standing, walking, talking, selling, sitting
    'p55ste':       ('assets/p55ste.glb', True, False),     # the takes alone (no body: tools/takesonly.mjs) laid on the Wai Kru crowd's e4deve for the Bangkok street (people/street.sh): standing, walking, talking, selling, sitting
    'p55stf':       ('assets/p55stf.glb', True, False),     # the takes alone (no body: tools/takesonly.mjs) laid on the Wai Kru crowd's e4devf for the Bangkok street (people/street.sh): standing, walking, talking, selling, sitting
    'p55stg':       ('assets/p55stg.glb', True, False),     # the takes alone (no body: tools/takesonly.mjs) laid on the Wai Kru crowd's e4devg for the Bangkok street (people/street.sh): standing, walking, talking, selling, sitting
    'p55faces':     ('assets/faces-e5c5.json', True, False),     # every line's face (R170): what each voice's lips do, what each speaker feels, hides and looks at, who listens and how; made by masters/v34.0/faces/engine/pack.mjs from the acting notes and the recordings, played by src/faces
    'p55cherylsk':  ('assets/p55cherylsk.webp', True, False),     # Cheryl's skin (R180): the lines his or her face has when its muscles work, as numbers (how the skin leans, how deep it lies), drawn from the head's own landmarks by masters/v34.0/faces/surface/skinsheet.py (people/skins.sh)
    'p55zavsk':     ('assets/p55zavsk.webp', True, False),     # Zavier's skin (R180): the lines his or her face has when its muscles work, as numbers (how the skin leans, how deep it lies), drawn from the head's own landmarks by masters/v34.0/faces/surface/skinsheet.py (people/skins.sh)
    'p55clerksk':   ('assets/p55clerksk.webp', True, False),     # the night clerk's skin (R180): the lines his or her face has when its muscles work, as numbers (how the skin leans, how deep it lies), drawn from the head's own landmarks by masters/v34.0/faces/surface/skinsheet.py (people/skins.sh)
    'p55sky':       ('assets/p55sky.glb', True, False),     # everybody's own soft shade: at each point of the six bodies how open the air over it is and which way (four small numbers a point, beside the shipped files, which stay byte for byte as they are), traced once by masters/v34.0/light/make.sh; laid on their geometry by b_worldz_people.js
    'p55hairs':     ('assets/p55hairs.glb', True, False),     # single loose hairs for Cheryl's head, on her body's own bones: grown from her own hair by tools/face/loose.py and packed by loosepack.mjs (people/loose.sh); drawn as ribbons that face the lens (b_worldz_people.js LOOSE)
    # e5c5 (props): the rooms' things, made his way (18 Dec 2026)
    'w55bed':       ('assets/w55bed.glb', True, False),     # the hotel's double bed (both rooms), Meshy 60,000
    'w55chair':     ('assets/w55chair.glb', True, False),     # the armchair by the window (both rooms), Meshy 40,000
    'w55case':      ('assets/w55case.glb', True, False),     # her suitcase on her rack (916), Meshy 20,000
    'w55bag':       ('assets/w55bag.glb', True, False),     # his backpack on his rack once put down (914), Meshy 20,000
    'w55worn':      ('assets/w55worn.glb', True, False),     # the same backpack WORN (R234): its own straps laid over his coat and bound to his bones by name (masters/v33.0/props/worn); it wears w55bag's paint, so no picture of its own
    'w55slip':      ('assets/w55slip.glb', True, False),     # the hotel slippers by each bed (glimpse 1), Meshy 12,000
    'w55mbag':      ('assets/w55mbag.glb', True, False),     # her make-up pouch on her dressing table (glimpse 3), Meshy 10,000
    'w55kettle':    ('assets/w55kettle.glb', True, False),     # the kettle on each room's tray, Meshy 10,000
    # e5c5 (props): the city through the windows (18 Dec 2026)
    'w55city9':     ('assets/w55city9.webp', True, False),     # the city from the ninth floor's windows, its viaduct (props/city.py)
    'w55city12':    ('assets/w55city12.webp', True, False),     # the city from the twelfth floor's windows, the river (props/city.py)
    # e5c5 (props): the hotel's signs (18 Dec 2026)
    'w55signs':     ('assets/w55signs.webp', True, False),     # the corridors' evacuation plans, the hose reel's front, the extinguisher's and the lift's fire signs, the do-not-disturb card: Thai and English drawn into one picture (props/signs.py)
    # e5c5 (props): the hotel's things, made his way (18 Dec 2026)
    'w55trolley':   ('assets/w55trolley.glb', True, False),     # the housekeeping cart parked in the ninth floor's corridor, Meshy 40,000 (props/PROMPTS.txt 10)
    'w55plant':     ('assets/w55plant.glb', True, False),     # the potted areca palm in the lobby and by the porch's doors, Meshy 50,000 (props/PROMPTS.txt 11)
    'w55painting':  ('assets/w55painting.webp', True, False),     # the lobby's Thai painting over the sofas: a canal at dawn in old Siam (props/painting.py)
    'w55sofa':      ('assets/w55sofa.glb', True, False),     # the lobby's two sofas: a 1990s three-seater in burgundy velvet on carved teak, Meshy 40,000 (props/PROMPTS.txt 16)
    'w55foodcart':  ('assets/w55foodcart.glb', True, False),     # the street's noodle carts closed for the night, Meshy 40,000 (props/PROMPTS.txt 15)
    'w55taxi':      ('assets/w55taxi.glb', True, False),     # the opening's taxi at the porch, a Bangkok metered taxi, Meshy 60,000 (props/PROMPTS.txt 14)
    # e5c5 (props): the street's shophouses, built in code (18 Dec 2026, R10)
    'w55shopfronts':('assets/w55shopfronts.webp', True, False),     # the lit shops' insides behind their glass (mini mart, pharmacy, noodle shop, guest house), cut from the street's reference picture (props/shopfronts.py)
    'w55shopsigns': ('assets/w55shopsigns.webp', True, False),     # the shops' fascia signs in Thai and English, generic (no brand), and the pharmacy's lit cross (props/shopsigns.py)
    'w55neon':      ('assets/w55neon.webp', True, False),     # sixteen hanging signs, light boxes and neon, Thai over English (props/neon.py)
    'w55plate':     ('assets/w55plate.webp', True, False),     # the taxi's number plate, black on yellow, an invented number (props/neon.py)
    # e5c5 (props): the taxi's cabin (22 Dec 2026, R69)
    'w55cab':       ('assets/w55cab.glb', True, False),     # the taxi's cabin (R69): a real car's inside ("Volvo S90 Recharge (Free)" by lazercar, CC BY 4.0), right-hand drive, a taxi's things added, eight lamps' light baked at every point (masters/v33.0/cab)
    # e5c5 (props): the street's own things, made his way (23 Dec 2026, R153)
    'w55tuk':       ('assets/w55tuk.glb', True, False),     # a Bangkok tuk-tuk (two levels: Meshy's remesh cut to 10,000, a far cut of the same points)
    'w55bus':       ('assets/w55bus.glb', True, False),     # an old city bus, cream over orange-red, no route, no operator (two levels: 8,040 and 2,715)
    'w55grill':     ('assets/w55grill.glb', True, False),     # a grill stall under its red and white umbrella (two levels)
    'w55fruit':     ('assets/w55fruit.glb', True, False),     # a fruit cart under its rainbow umbrella (two levels)
    'w55wires':     ('assets/w55wires.glb', True, False),     # the top four metres of a utility pole in its tangle of cables, a transformer and a junction box (two levels)
    'w55trash':     ('assets/w55trash.glb', True, False),     # rubbish put out at the kerb: black bags, bottles in clear bags, flat boxes, two crates (two levels)
    'w55mstand':    ('assets/w55mstand.glb', True, False),     # a motorbike taxi stand with nobody at it: a tarpaulin roof, a bench, three vests, two helmets, a blank board (two levels)
    'w55carup':     ('assets/w55carup.glb', True, False),     # a car's body for the road seen from a room: the game's own far sedan cut to 898 triangles, its paint as vertex colours (tools/farbody.cjs)
    'w55suvup':     ('assets/w55suvup.glb', True, False),     # the same of the game's far SUV, 893 triangles
    'w55cuts':      ('assets/w55cuts.glb', True, False),     # lighter levels of the street's and the lobby's models, and of the two full bodies for the soft focus's depth, as index lists over their own vertices (tools/cutlists.mjs)
    'w55road':      ('assets/w55road.webp', True, False),     # the road's words on one sheet: the green direction board, the crossings' blue street name plates, the hotel's blade sign: plain names of real Bangkok roads, no emblem (props/road.py)
    'w55shrine':    ('assets/w55shrine.glb', True, False),     # a Thai spirit house on its post for the foot of the wrapped tree on the far kerb, made his way (props/make.sh)
    'w55busstop':   ('assets/w55busstop.glb', True, False),     # e5c2's bus stop (v30.0) for this street's far kerb, its sheets at 1024 for 2048 (tools/texfit.mjs): never nearer than 20 m, it held 64 MB of a phone's graphics memory
    'w55bin':       ('assets/w55bin.glb', True, False),     # e5c2's wheeled bin (v30.0) for this street's kerbs, its sheets at the size it is seen at, 512 (tools/texfit.mjs): never nearer than 19 m
    'w55cartup':    ('assets/w55cartup.glb', True, False),     # the noodle cart seen from a room, 894 triangles (tools/farbody.cjs assets/w55foodcart.glb <out> 900 0.12 --smooth)
    'w55motoup':    ('assets/w55motoup.glb', True, False),     # the parked motorbike seen from a room, 1,482 triangles (tools/farbody.cjs assets/e4moto.glb <out> 1500 0.12 --smooth)
    # e5c5 (props): the breakfast table's own copies, their sheets at the size they are seen at (23 Dec 2026, R157; tools/texfit.mjs)
    'w55bistro':    ('assets/w55bistro.glb', True, False),     # e5c2's bentwood bistro chair (w52chair, v30.0), two at each breakfast table; its shine at 512
    'w55saucer':    ('assets/w55saucer.glb', True, False),     # e5c2's saucer and spoon (w52saucer, v30.0); its relief at 512, its shine at 256
    'w55kopi':      ('assets/w55kopi.glb', True, False),     # e5c2's cup of coffee (w52kopi, v30.0); its relief at 512, its shine at 256
    'w55handset':   ('assets/w55handset.glb', True, False),     # e4c2's phone, his own (e4phone, v25.5), face up on his table; its shine at 256
    # e5c5 (props): the two bedrooms' real light, traced (R69, R72; judged and turned on 23 Dec 2026)
    'w55ltr914':    ('assets/w55ltr914.glb', True, False),     # his room: what every lamp, the window and the door give at each point of the room, each apart, from six sides (masters/v33.0/light)
    'w55ltr916':    ('assets/w55ltr916.glb', True, False),     # her room: what every lamp, the window and the door give at each point of the room, each apart, from six sides (masters/v33.0/light)
    # e5c5 (props): the corridors' and the lobby's real light, each place in its own white (build 176)
    'w55ltc9':      ('assets/w55ltc9.glb', True, False),     # the ninth floor's corridor: every bay's pair of lamps, the downlights, each open door and the lift, each apart (build 176)
    'w55ltc12':     ('assets/w55ltc12.glb', True, False),     # the twelfth floor's corridor, the same
    'w55ltlobby':   ('assets/w55ltlobby.glb', True, False),     # the lobby: its cove, downlights, wall lamps, desk and what comes in through its glass, each apart
    # e5c5 (props): the light on people where the walls keep their own, and what each place gives back to whatever shines in it (24 Dec 2026, masters/v34.0/light)
    'w55ltp':       ('assets/w55ltp.glb', True, False),     # the lift's car, room 1203, the porch and the street before it: what falls on a person there from six sides, each lamp group apart, coarse
    'w55env':       ('assets/w55env.glb', True, False),     # eight places seen all round from their middle, true light, laid by as what a surface of four roughnesses gives back: stone, brass, eyes, lips, hair
    # e5c5 (props): the bridge into Season 2
    'w55season':    ('assets/w55season.webp', True, False),     # the season's twenty-five chapters, a picture and its depth each (bridge/season.py)
    # <<< e5c5 keys: the rows end <<<
    'e4buddha':     ('assets/e4buddha.glb', True, False),     # e4c1 v24.14: Chad's seated Buddha — "Yoga - Buddha" by T.Koeniger (Sketchfab, CC-BY-4.0), 0.32 m, 112k -> 50k triangles, base colour JPEG 2048 (tools/prepstatic.mjs), on the altar's top tier
    # e3c2 v19.6: the evening chant's crowd is Chad's congregation — his four
    # in white (two women, two men), Mixamo's Praying and Kneeling Idle applied
    # to each rig (tools/retarget.mjs --align --hips), then tools/prepmonk.mjs
    # at a crowd cut (0.018, 1024, no normal map) and a close cut (0.08, 2048)
    # for the four the scenes direct. docs/V19.6-CONGREGATION.md, masters/v19.6.
    # monkrow is Chad's monk at crowd detail (masters/v18.0/crowd).
    # v20.0: only woman 2 and man 2 — the two whose palms meet in prayer on
    # the take (Chad); woman 1 and man 1 held theirs palms-up to the face and
    # left the chapter (in git history; masters/v19.8/make.sh re-makes them).
    'cg_woman2':   ('assets/cg_woman2.glb', True, False),
    'cg_man2':     ('assets/cg_man2.glb', True, False),
    'cg_woman2hd': ('assets/cg_woman2hd.glb', True, False),   # the woman beside him, and Yai
    'cg_man2hd':   ('assets/cg_man2hd.glb', True, False),     # the man beside Yai, and the man in front
    'cg_man2cross': ('assets/cg_man2cross.glb', True, False), # e3c2 v21.16: the monk's Sit_Cross_Legged_on_Floor retargeted onto cg_man2hd, the clip alone (masters/v21.16) — his crossed legs in the film's flat, in place of the capsules (no block figures)
    'monkrow':      ('assets/monkrow.glb', True, False),
    'hanuman':      ('assets/hanuman.glb', True, False),      # e3c3 v21.0: Chad's Hanuman, the presence that roars at the medium (LONG=1 tools/prepwess.mjs 0.2: 591k -> 118k tris)
    'owner':        ('assets/owner.glb', True, False),        # e3c3 v21.32: the amulet shop's owner — CHAD'S model (Drive 'amulet shop owner.glb', a Meshy scan on a 28-joint Mixamo rig, 598k tris, nine takes of his own), the v16.8 Meshy recipe at a quarter (149k), Idle_9 retargeted in from admintee (mixamo --align — he carries no standing idle), and his seated take's upright stretch baked as 'mixamo.com', the name e3c3 seats him on (masters/v22.0/owners/make.sh). Replaces v21.0's stand-in (the encik scan)
    'ownerhf':      ('assets/ownerhf.glb', True, False),      # the owner's moving face (v35.0, 29 Dec 2026, R307): the piece of owner.glb his face stands in, with its movements, laid on his untouched model by src/faces/plain.mjs (e3c3, e3c4, e3c5); masters/v35.0/people/heads.sh
    'lersichinhf':  ('assets/lersichinhf.glb', True, False),  # Lersi Chin's moving face (31 Dec 2026, R170, R307, R377): the piece of lersichin.glb his face stands in, with its movements, laid on his untouched model by src/faces/plain.mjs (tools/face/farmhead.sh lersichin lersichin man 1.0 0 material0)
    'ponghf':       ('assets/ponghf.glb', True, False),       # Pong's, the same way (farmhead.sh pong e4pong man 1.0 0 BakedMaterial)
    'e4c3faces':    ('assets/faces-e4c3.json', True, False),  # Grandmaster Pho's thirty-nine lines there and Ton's eleven (masters/v34.0/faces/notes/e4c3.txt)
    'e4c5faces':    ('assets/faces-e4c5.json', True, False),  # Grandmaster Pho's hundred and eleven lines there, the collector's eighteen, Ton's ten
    'e4c1faces':    ('assets/faces-e4c1.json', True, False),  # what Pong's face does on each of his thirty-four lines there (masters/v34.0/faces/notes/e4c1.txt, chapter.sh e4c1)
    'e4c2faces':    ('assets/faces-e4c2.json', True, False),  # Lersi Chin's twenty-five lines and Pong's ten
    'e3c5faces':    ('assets/faces-e3c5.json', True, False),  # what his face does on each of his eleven lines there: his lips from his own words, the rest from masters/v34.0/faces/notes/e3c5.txt (chapter.sh e3c5)
    'e3c3faces':    ('assets/faces-e3c3.json', True, False),  # the owner's, the medium's and the monk's thirty-one lines there
    'e3c4faces':    ('assets/faces-e3c4.json', True, False),  # the owner's and the monk's lines there
    'timkplod':     ('assets/timkplod.glb', True, False),     # e3c3 v21.0: the LP Tim's LIGHT copy for its case on the owner's counter, beyond 1.4 m (the full timkp within) — masters/v21.0/timlod.mjs
    'staffman':     ('assets/staffman.glb', True, False),     # e3c3 v21.0: the shop's staff man — ep1's standing man with the same four takes (masters/v21.0/owner/make.sh); a stand-in
    'medium':       ('assets/medium.glb', True, False),       # e3c3 v21.0: Chad's black Taoist medium, ten takes on a Mixamo rig (CHARTFIX=1 tools/prepmonk.mjs 0.3: 594k -> 178k tris)
    'wifewalk':     ('assets/wifewalk.glb', True, False),     # e3c3 v21.0: the admin tee's Walking retargeted onto sitwoman, clip only (masters/v21.0/walk/make.sh)
    'fatherwalk':   ('assets/fatherwalk.glb', True, False),   # e3c3 v21.0: the same onto sitangry, clip only
    # e3c3 v21.8: the old masters on the amulet shop's wall are Chad's five photographs, each the source's own bytes,
    # unaltered (masters/v21.8/portraits/SOURCES.md has every page, file and sha1; credited in the panel)
    'mstr_somdejtoh':   ('assets/master_somdejtoh.png', True, False),
    'mstr_achanmun':    ('assets/master_achanmun.png', True, False),
    'mstr_lpthuad':     ('assets/master_lpthuad.png', True, False),
    'mstr_lptimpray':   ('assets/master_lptimpray.jpg', True, False),
    'mstr_lptimbench':  ('assets/master_lptimbench.jpg', True, False),
    'mstr_lpphiboon':   ('assets/master_lpphiboon.jpg', True, False),   # v21.10: LP Phiboon, the photograph Chad attached, byte for byte (credited bankhundej.blogspot.com)
    # e3c3 v21.11: the medium's shrine — Chad's row of six Taoist deities on the altar (every triangle near, a permissive
    # cut of the same vertices beyond 3 m: LONG=1 KEEPMR=1 tools/prepwess.mjs 1 then tools/lodpair.mjs LEVELS —
    # masters/v21.11/make.sh), and the two paintings on its walls, Wikimedia Commons, public domain, each the file's
    # own bytes (masters/v21.11/SOURCES.md has the pages and sha1s; credited in the panel)
    'taoistrow':        ('assets/taoistrow.glb', True, False),
    'ptg_zhenwu':       ('assets/painting_zhenwu.jpg', True, False),
    'ptg_jade':         ('assets/painting_jadeemperor.jpg', True, False),
    # e3c4 v22.0: the Yin shop — its paintings (CP5b: Chad asked for female ghosts and wrathful figures on its walls in
    # place of v22.0 CP4's wall of 24 generated portraits) and the young woman's own photograph (her frame with the
    # flowers), the keeper, the ghost at the edge of his sight, Chad's yin amulet and his yin amulet shelf, and the skulls
    'yinptg':           ('assets/yinptg.jpg', True, False),     # e3c4 v22.0 CP5b: the Yin shop's paintings — Phra Ngan (twice), Mae Nak, Nang Tani (masters/v22.0/cp5/paintings.sh)
    'yingirl':          ('assets/yingirl.jpg', True, False),
    'yinghost':         ('assets/yinghost.glb', True, False),    # e3c4 v22.0 CP5: the ghost at the edge of his sight — CHAD'S pick, "Horror Ghost Character - Blood Stained Spirit" (adhamasalah, Sketchfab, CC BY 4.0), a still scan 1.62 m tall at 0.3 (59k), masters/v22.0/yinmodels/make.sh
    'yinamulet':        ('assets/yinamulet.glb', True, False),   # e3c4 v22.0 CP5: CHAD'S yin amulet — the oval locket he holds, her portrait under its glass, a ghost's face on its back; an amulet, so FULL detail (593k, v14.14), colour 4096, normal and metal 2048
    'yinamuletlod':     ('assets/yinamuletlod.glb', True, False),# its far cut for the velvet box across the counter (29.7k, geometry only — it wears the near level's material, v21.8)
    'yinshelf':         ('assets/yinshelf.glb', True, False),    # e3c4 v22.0 CP5: CHAD'S yin amulet shelf — a dark wooden cabinet of yin stock (lockets, prai oil, kuman thong, skulls, takrut cases), 2.0 m, 119k, three along the left wall
    'yinshelflod':      ('assets/yinshelflod.glb', True, False), # its far cut (23.7k, geometry only)
    'yinskull':         ('assets/yinskull.glb', True, False),    # e3c4 v22.0 CP5c: a REAL scanned skull (Khronos "ScatteringSkull", CC0, Vladimir Petkovic), made bone from its own AO, 17k
    'yinkeeper':        ('assets/yinkeeper.glb', True, False),   # e3c4 v22.0: the Yin shop's keeper — CHAD'S model (Drive 'yin shop owner.glb', an older woman, a Meshy scan, six takes of her own), the v16.8 recipe at a quarter (150k), Idle_9 retargeted in (masters/v22.0/owners/make.sh); replaces the granny stand-in
    # e3c3 v21.8: Chad's amulet display tray, REAL 3D at every distance (Chad: "I wanted it as real 3d, not just
    # texture"): near, his scan cut to 6 % with its own maps (tools/permcut.mjs STRICT=1 NW=0.5, 47.5k); across the
    # room the same geometry with its seams taken away — its own front view projected onto it (tools/bakeboard.mjs,
    # tools/planartray.mjs) — at 6k and 1.6k. And his display shelf of images, EVERY triangle near (594k, colour 4096),
    # 178k and 40k across the room, three index lists over one vertex buffer (tools/lodpair.mjs LEVELS) —
    # masters/v21.8/display/make.sh is the recipe
    'traynear':         ('assets/traynear.glb', True, False),
    'trayfar':          ('assets/trayfar.glb', True, False),
    'amushelf':         ('assets/amushelf.glb', True, False),
    # e3c3 v21.8: the shop is seen across a room, so its heaviest scans carry a LIGHTER level (tools/permcut.mjs, the
    # simplifier in its permissive mode): the statue row's far level is geometry alone and wears the near level's
    # maps (NOTEX=1 UVW=4, 0.3 of 419k: 126k); the monk who leads the chant is his scan at 0.28 (50k, every take kept);
    # the display shelf carries its own far level (tools/lodpair.mjs MODE=permissive, 40k) beside the near
    'altarrowfar':      ('assets/altarrowfar.glb', True, False),
    'monkshop':         ('assets/monkshop.glb', True, False),
    # e3c4 v22.0 CP7: CHAD'S Hanuman amulet (Drive folder 1ZycGDfozDHZg12eIUWIfHYcovf-2RT1E, "the lersi amulet and hanuman
    # amulet, that the player will try to feel too") — the piece the Hanuman shop's owner sets on his stand. An amulet, so
    # EVERY triangle (595k, its 8192 colour at 4096 — the v14.14 rule, tools/prepamulet.mjs HD=1) within 1.4 m, and a
    # light far cut across the shop (29.8k, geometry only — it wears the near level's material, v21.8)
    'hanuamulet':       ('assets/hanuamulet.glb', True, False),
    'hanuamuletlod':    ('assets/hanuamuletlod.glb', True, False),
    # e3c4 v22.0 CP8: CHAD'S lersi amulet (the same folder) — the first piece on the tray in the Chinatown shophouse, every
    # triangle within arm's reach (the v14.14 rule) and a far cut; its face, cut from the far level at run time, is the
    # presence that forms behind him. The tray shop's towkay is a stand-in until Chad's model: the chapter-3 owner who
    # stood in at v21.0-v21.31 (git 4a11ff6^:assets/owner.glb), an old uncle with his own idle and talking takes
    'lersiamulet':      ('assets/lersiamulet.glb', True, False),
    'lersiamuletlod':   ('assets/lersiamuletlod.glb', True, False),
    'towkay':           ('assets/towkay.glb', True, False),
    # e3c5 v23.0 CP1: CHAD'S three kumanthong (Drive folder 1Jj5s0xuYuXUYw8Ep0ixe8GilmMhp7RAg) — the children on his
    # altar, seen in MACRO, so the v14.14 standard holds: ONE file each carrying two levels over the same vertices
    # (node `<key>_near`, node `<key>_far` — tools/prepkuman.mjs), colour 4096, normal and metal-roughness 2048.
    # The red one (kuman1): every triangle (597k) near, 120k far. The shy one (kuman3): every triangle (451k), 100k.
    # The little one (kuman2): a 7.0M-triangle scan fused into ONE piece (hair, garland and bells included), cut under
    # an error of 0.0003 of its extent — 0.07 mm on the 0.24 m figure, under a pixel at the closest macro — to 1.39M,
    # its strands kept whole; 141k far. Photographed at 0.3 / 0.9 / 2.1 m on a phone (masters/v23.0/kuman/shots)
    'kumanred':         ('assets/kumanred.glb', True, False),
    'kumanshy':         ('assets/kumanshy.glb', True, False),
    'kumanlittle':      ('assets/kumanlittle.glb', True, False),
}

# Hosted-only assets: shipped as a URL, never inlined as base64.
#
# The title video is the one asset the engine reaches by URL rather than by
# bytes, because a <video> can only be fed bytes through a blob: or data: URL
# and the strict CSP that shaped every other loader forbids both. The
# single-file build carries no URLs, so it simply has no title video — which
# is correct for decoration in an offline fallback, and keeps a megabyte of
# H.264 out of a file that is already 15 MB.
HOSTED_ONLY = {'titlevid', 'titlevidwebm', 'e1mum', 'e1mumn', 'e1mumhf', 'ch2faces', 'ch5faces'}      # (the new mother, R356: the single file, 15 MB as it is, keeps the one it has)

# v7.1: EPISODE 2's assets are hosted-only too. The single-file build carries
# episode 1 alone (v7.0, EPISODES-PLAN §9) and inlines everything it carries,
# so a soldier it can never show would be four megabytes of base64 for
# nothing — and there are seven of them. A key listed here has no embed token
# and is reached by URL in dist/, which is the only build that ships the
# chapter asking for it. The check below keeps the rule honest: an episode-1
# chapter may never claim one of these.
E2_ONLY = {'fbosling', 'fbonosling', 'admintee', 'botak', 'sleeper', 'sleepanim',
           'ghostsoldier', 'encik2', 'bunkbed', 'cafestaff', 'foodwarmer', 'flashlight',
           'kamaz', 'forest', 'rifle', 'ghostcyclist', 'fboaim',
           'muzzle', 'ammocrate', 'ammomags', 'icontorch', 'zavsoldier',
           'thaikit', 'wessred', 'wessgreen', 'naga', 'monk', 'ajarn', 'temple', 'slipper', 'lersimask', 'altarrow', 'customer', 'buddhahd', 'buddhalod', 'sangkathan', 'sitwomantalk', 'filmoffice', 'filmlaptop', 'actioncam', 'planecabin',
           'cg_woman2', 'cg_man2', 'cg_woman2hd', 'cg_man2hd', 'cg_man2cross', 'monkrow', 'hanuman', 'medium', 'owner', 'ownerhf', 'e3c3faces', 'e3c4faces', 'e3c5faces', 'lersichinhf', 'ponghf', 'e4c1faces', 'e4c2faces', 'e4c3faces', 'e4c5faces', 'staffman', 'timkplod', 'wifewalk', 'fatherwalk',
           'mstr_somdejtoh', 'mstr_achanmun', 'mstr_lpthuad', 'mstr_lptimpray', 'mstr_lptimbench', 'mstr_lpphiboon',
           'taoistrow', 'ptg_zhenwu', 'ptg_jade', 'yinptg', 'yingirl', 'yinghost', 'yinkeeper', 'yinamulet', 'yinamuletlod', 'yinshelf', 'yinshelflod', 'yinskull',
           'traynear', 'trayfar', 'amushelf', 'altarrowfar', 'monkshop', 'hanuamulet', 'hanuamuletlod',
           'lersiamulet', 'lersiamuletlod', 'towkay',
           'kumanred', 'kumanshy', 'kumanlittle',
           'firstmaster', 'e4sky', 'fmshadow', 'e4noi', 'e4pong', 'e4stall', 'e4ghost', 'e4dog', 'e4palm1', 'e4palm2', 'e4palm1far', 'e4palm2far', 'e4banana', 'e4buddha', 'e4pickup', 'e4nangkwak', 'e4takrut', 'e4phayant', 'e4phrangan', 'e4phranganhd', 'e4takruthd', 'e4phayanthd', 'iconphrangan', 'icontakrut', 'iconphayant',
           'e4bamboo', 'e4takhian', 'e4raintree', 'e4mango', 'e4raintreehd', 'e4mangohd', 'e4buffalo', 'e4sandalsa', 'e4sandalsb', 'e4rahu', 'e4sedan', 'e4truck', 'e4suv', 'e4sedanfar', 'e4truckfar', 'e4suvfar', 'e4moto', 'e4seat',
           'e4somdej', 'e4khunpaen', 'e4rian', 'e4pidta', 'e4jatukham', 'e4kring', 'e4meedmor', 'e4bucha', 'e4takrutsm',
           'e4kuman', 'e4ngang', 'e4tani', 'e4phraioil', 'e4phraitab', 'e4praicase', 'e4tanitab', 'e4ghostjar', 'lersichin', 'e4khannam', 'e4phan',
           'e4till', 'e4bag', 'e4jacket', 'e4water', 'e4drinks', 'e4wallet', 'e4switch', 'e4shelf', 'e4cloth', 'e4yaam', 'e4phone', 'e4calc', 'e4wreath', 'e4notebook',
           # >>> e4c3 keys (masters/v26.0/keys.py) >>>
           'e4ton', 'e4tonm', 'e4tonf', 'e4tonh', 'e4bench', 'e4benchm', 'e4benchf', 'e4benchh', 'e4hermita',
           'e4hermitam', 'e4hermitaf', 'e4hermitah', 'e4hermitb', 'e4hermitbm', 'e4hermitbf', 'e4hermitbh', 'e4red',
           'e4redm', 'e4redf', 'e4redh', 'e4white', 'e4whitem', 'e4whitef', 'e4whiteh', 'e4dancera', 'e4danceram',
           'e4danceraf', 'e4dancerb', 'e4dancerbm', 'e4dancerbf', 'e4deva', 'e4devam', 'e4devaf', 'e4devah',
           'e4devb', 'e4devbm', 'e4devbf', 'e4devc', 'e4devcm', 'e4devcf', 'e4devch', 'e4devd', 'e4devdm', 'e4devdf',
           'e4deve', 'e4devem', 'e4devef', 'e4devf', 'e4devfm', 'e4devff', 'e4devfh', 'e4devg', 'e4devgm', 'e4devgf',
           'e4devh', 'e4devhm', 'e4devhf', 'e4girl', 'e4girlm', 'e4girlf', 'e4boy', 'e4boym', 'e4boyf', 'e4monkb',
           'e4monkbm', 'e4monkbf', 'e4monkc', 'e4monkcm', 'e4monkcf', 'pho', 'phof', 'phohf', 'w3baisri', 'w3naga', 'w3wheel',
           'w3parasol', 'w3tower', 'w3candle', 'w3fan', 'w3nagastaff', 'w3pewter', 'w3purple', 'w3fruit', 'w3sweets',
           'w3khantok', 'w3puff', 'w3chair', 'w3lowtable', 'w3bench', 'w3sofa', 'w3petalsteel', 'w3smallbaisri',
           'w3candlemid', 'w3candlesmall', 'w3kratip', 'w3chicken', 'w3coconut', 'w3soda', 'w3water', 'w3matroll',
           'w3shirt', 'w3chrys', 'w3roses', 'w3claypot', 'w3pchair', 'w3horns', 'w3taper', 'w3glass', 'w3tissue',
           'w3nagafount', 'w3nagagreen', 'w3nagawhite', 'w3ganesha', 'w3croton', 'w3dracaena', 'w3waterjar',
           'w3walllamp', 'w3t_turf', 'w3t_petalturf', 'w3t_earth', 'w3t_gravel', 'w3t_redplank', 'w3t_tin',
           'w3t_brick', 'w3t_skirt', 'w3t_satin', 'w3t_mat', 'w3t_carpet', 'w3t_bluemat', 'w3t_swag', 'w3t_banner',
           'w3t_treeline', 'w3t_redroof', 'w3t_hallbrick', 'w3t_steptile', 'w3t_lawn', 'w3t_kalae', 'w3t_fretwork',
           'w3t_sign', 'w3banana2', 'w3frangipani', 'w3isanhouse', 'w3tank', 'w3aircon', 'w3scooter', 'w3t_render',
           'w3t_cloudbank', 'w3t_cloudtall', 'w3t_cloudflat', 'w3t_cloudthree', 'w3t_cirrus', 'w3pholap', 'w3hseat',
           'w3hpillow', 'w3hframe', 'w3t_hpicpho', 'w3t_hpicmonk', 'w3hdrums', 'w3hgoldbaisri', 'w3hpeacock',
           'w3hmat', 'w3t_hmural', 'w3hgreencol', 'w3hwheel', 'w3hbrownbaisri', 'w3hbooktable', 'w3hnagabronze',
           'w3hlotusvase', 'w3hredtable', 'w3hnagagold', 'w3hstripemat', 'w3hnagagroup', 'w3hpedfan', 'w3hsofa3',
           'w3hgreymats', 'w3hmattresses', 'w3hwhitebuddha', 'w3hlotus', 'w3t_hpleat', 'w3hemerald', 'w3hgoldbuddha',
           'w3hsomdej', 'w3hwheel2', 'w3hfan', 'w3htabletstand', 'w3hcanopy', 'w3hbroom', 'w3hclock', 'w3hclothsets',
           'w3hexhaust', 'w3hhorn', 'w3hpabox', 'w3hpapercone', 'w3hswan', 'w3hconetower', 'w3hcushions',
           'w3hwallfan',
           # <<< e4c3 keys <<<
           # >>> e4c4 keys (masters/v27.0/keys.py) >>>
           'p4amma', 'p4ammam', 'p4ammah', 'p4ravi', 'p4ravim', 'p4ravih', 'p4mala', 'p4malam', 'p4malah',
           'p44ravihf', 'p44malahf', 'p44faces', 'p4oppress', 'p4wander', 'p4large', 'p4appa', 'w4wheelchair',
           'w4prayershelf', 'w4vilakku', 'w4waterbowl', 'w4bigbowl', 'w4sofa', 'w4cabinet', 'w4dintable',
           'w4dinechair', 'w4framesmall', 'w4hugger', 'w4folder', 'w4gate', 'w4frameport', 'w4armchair',
           'w4tubelight', 'w4tvconsole', 'w4stool', 'w4standfan', 'w4shoerack', 'w4tulsi', 'w4doorleaf', 'w4fridge',
           'w4pilltray', 'w4clock', 'w4phonetable', 'w4bed', 'w4commode', 'w4poles', 'w4thoranam', 'w4altartray',
           'w4coffee', 'w4garland', 'w4angsana', 'w4foxpalm', 'w4streetlamp', 'w4bougain', 'w4corrpots', 'w4bicycle',
           'w4clothesrack', 'w4t_kali', 'w4t_ganesha', 'w4t_murugan', 'w4t_appa', 'w4t_oldphoto', 'w4t_oldphotofull',
           'iconwater',
           # <<< e4c4 keys <<<
           # >>> e4c5 keys (masters/v28.0/keys.py) >>>
           'p5zavier', 'p5zavierh', 'w5nagastaff', 'p5portpho', 'p5portzav', 'p5togwide', 'p5icofire', 'p5icoshock',
           'p5icobag', 'p5icobind', 'p5icoshield', 'p5cutpho', 'p5cutzav', 'fx5fire', 'fx5burst', 'fx5smoke',
           'p5pho', 'p5koh', 'p5kohm', 'p5kohh', 'p5jun', 'p5junm', 'p5junh', 'w5rail', 'w5walklight', 'w5grating',
           'w5liftpanel', 'w5gate', 'w5gatepost', 'w5planter', 'w5planter2', 'w5walllamp', 'w5slippers',
           'w5frontdoor', 'w5shoecab', 'w5curtain', 'w5sofa', 'w5lowtable', 'w5tvconsole', 'w5oldchair',
           'w5tablelamp', 'w5wallclock', 'w5dintable', 'w5dinchair', 'w5pendant', 'w5sideboard', 'w5frame',
           'w5bagopen', 'w5bagtied', 'w5threadreel', 'w5staffwrap', 'w5staffcloth', 'w5duffel', 'w5clothtable',
           'w5padcase', 'w5cushion', 'w5altarshelf', 'w5ceilfan', 'p5collector', 'p5praicome', 'p5praihide',
           'p5praiheavy', 'p5naga', 'w5wuathanu', 'w5rakyom', 'w5hunphayon', 'w5playground', 'w5gardenlamp',
           'w5shrub',
           # <<< e4c5 keys <<<
           # >>> e5c1 keys (masters/v29.0/keys.py) >>>
           'p51grace', 'p51graceh', 'p51gracehf', 'p51marcus', 'p51marcush', 'p51marcushf', 'p51faces',
           'w51keepsake', 'w51bag', 'w51bottle', 'w51threadreel', 'w51lighter', 'w51jug', 'w51plate', 'w51glass',
           'w51ctable', 'w51gsofa', 'w51rattan', 'w51shelf', 'w51laptop', 'w51takeaway', 'w51sofa', 'w51dintable',
           'w51dinchair', 'w51bed', 'w51altarcab', 'w51breakfast', 'w51pills', 'w51keycard', 'w51phone', 'w51clock',
           'w51aircon', 'w51phobag', 'w51incense', 'w51kettle', 'w51jasmine', 'w51fig', 'w51snake', 'w51palm',
           'w51altarcab2', 'w51candle', 'w51cushion', 'w51frame', 'w51lamp', 'w51fridge', 'w51bchair', 'w51rack',
           'w51keydish', 'w51paperbag', 'w51wrapped', 'w51sky',
           # <<< e5c1 keys <<<
           # >>> e5c2 keys (masters/v30.0/keys.py) >>>
           'p52darren', 'p52darrenhf', 'p52darreneyes', 'p52darrenheyes', 'p52faces', 'w52counter', 'w52till',
           'w52table', 'w52bench', 'w52shelf', 'w52menu', 'w52clock', 'w52sign', 'w52kopi', 'w52cup', 'w52saucer',
           'w52glass', 'w52napkin', 'w52hook', 'w52bin', 'w52busstop', 'w52chair', 'w52amulet', 'w52jacket',
           'w52espresso', 'w52grinder', 'w52monstera', 'w52pothos', 'w52rubber', 'w52mrtlead', 'w52mrtmid',
           'w52signs',
           # <<< e5c2 keys <<<
           # >>> e5c3 keys (masters/v31.0/keys.py) >>>
           'p53desmond', 'p53pim', 'p53pimhf', 'p53lily', 'p53faces', 'w53spirit', 'w53trolley', 'w53plant',
           'w53bag', 'w53bed', 'w53fhotel', 'w53frow3a', 'w53frow3b', 'w53frow2a', 'w53frow2b', 'w53fmart',
           'w53ftown', 'w53fsign', 'w53ffascia', 'w53fsky', 'w53signs', 'w53petals', 'w53alms', 'w53lt',
           # <<< e5c3 keys <<<
           # >>> e5c4 keys (masters/v32.0/keys.py) >>>
           'p54ryan', 'p54jason', 'p54benny', 'p54rose', 'p54meiling', 'p54lily', 'p54desmond', 'p54ravi', 'p54mala',
           'p54ryanhf', 'p54jasonhf', 'p53lilyhf', 'p53desmondhf', 'p54bennyhf', 'p54rosehf', 'p54meilinghf',
           'p4ravihf', 'p4malahf', 'p54faces', 'p54gpontianak', 'p54gredlady', 'p54gsoldier',
           'p54gsoldierfar', 'w54rainfar', 'w54angfar', 'w54rain', 'w54rainhd', 'w54ang', 'w54anghd', 'w54stalla',
           'w54stallb', 'w54hawkname', 'w54poster', 'w54view', 'w54carfar', 'w54suvfar', 'w54pocong', 'w54sky',
           'w54tree', 'w54treefar', 'w54bush',
           # <<< e5c4 keys <<<
           # >>> e5c5 keys (masters/v33.0/keys.py) >>>
           'p55cheryl', 'p55cherylh', 'p55clerk', 'p55zav', 'p55zavh', 'p55zavn', 'p55drv', 'p55sta', 'p55stb', 'p55stc',
           'p55std', 'p55ste', 'p55stf', 'p55stg', 'p55faces', 'p55cherylsk', 'p55zavsk', 'p55clerksk', 'p55sky',
           'p55hairs', 'w55bed', 'w55chair', 'w55case', 'w55bag', 'w55worn', 'w55slip', 'w55mbag', 'w55kettle',
           'w55city9', 'w55city12', 'w55signs', 'w55trolley', 'w55plant', 'w55painting', 'w55sofa', 'w55foodcart',
           'w55taxi', 'w55shopfronts', 'w55shopsigns', 'w55neon', 'w55plate', 'w55cab', 'w55tuk', 'w55bus',
           'w55grill', 'w55fruit', 'w55wires', 'w55trash', 'w55mstand', 'w55carup', 'w55suvup', 'w55cuts', 'w55road',
           'w55shrine', 'w55busstop', 'w55bin', 'w55cartup', 'w55motoup', 'w55bistro', 'w55saucer', 'w55kopi',
           'w55handset', 'w55ltr914', 'w55ltr916', 'w55ltc9', 'w55ltc12', 'w55ltlobby', 'w55ltp', 'w55env',
           'w55season',
           # <<< e5c5 keys <<<
           }   # v16.6: episode 3's too — the single-file build carries episode 1 alone (and v24.0: episode 4's)
HOSTED_ONLY |= E2_ONLY

# The split packs are hosted-only: there is no __..._B64__ token for them and
# there must not be, because how many there are depends on how many chapters
# exist. The embedded build carries the one full mp3 pack instead, which is
# why `audiopack` alone needs its embedded bytes to come from a DIFFERENT file
# than its hosted ones — shared-only when fetched, everything when inlined.
EMBED_SRC = {'audiopack': 'assets/audiopack-all.json'}
for _k in sorted(PACK_OF):
    ASSETS[f'audiopack_{_k}'] = (f'assets/audiopack_{_k}.bin', True, False)
    ASSETS[f'opuspack_{_k}'] = (f'assets/opuspack_{_k}.bin', True, False)
    HOSTED_ONLY |= {f'audiopack_{_k}', f'opuspack_{_k}'}
# v35.0: and each chapter's WORDS beside its sounds (what every take of it says, out of src/voicelines.js: tools/said.mjs, which says what is left out and stops here where a long line's breaks were never measured)
import subprocess as _sp
_wp = _sp.run(['node', 'tools/said.mjs', '--packs'], capture_output=True, text=True)
assert _wp.returncode == 0, _wp.stderr.strip()
for _k, _p in json.loads(_wp.stdout).items():
    _new = d / f'assets/wordpack_{_k}.new'; _new.write_text(json.dumps(_p, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'); _new.replace(d / f'assets/wordpack_{_k}.json')
    ASSETS[f'wordpack_{_k}'] = (f'assets/wordpack_{_k}.json', True, False); HOSTED_ONLY.add(f'wordpack_{_k}')
# v35.0 (28 Dec 2026, his R307, R308): THE PLACE'S OWN SHADE, worked out from a chapter's own walls (tools/place): one small file a chapter, found by its name; a chapter without one is drawn as before (src/place/index.mjs)
for _f in [*sorted((d / 'assets').glob('place_*.bin')), *sorted((d / 'assets').glob('skin_*.jpg')), *sorted((d / 'assets').glob('ph_*.*')), *sorted((d / 'assets').glob('sky_*.jpg')), *sorted((d / 'assets').glob('hand_*.jpg')), *sorted((d / 'assets').glob('shine_*.bin')), *sorted((d / 'assets').glob('fine_*.*')), *sorted((d / 'assets').glob('film_*.*')), *sorted((d / 'assets').glob('ao_*.bin'))]:
    ASSETS[_f.stem] = (f'assets/{_f.name}', True, False); HOSTED_ONLY.add(_f.stem)
# (Chad, R326: "Make sure they are credited properly": a model that is neither made here, nor Poly Haven's, nor named with its maker on the credits page, stops the build)
_cr = json.loads((d / 'src/props/credits.json').read_text(encoding='utf-8')); _known = set(_cr['own']) | set(_cr['polyhaven']) | {f for m in _cr['models'] for f in m['files']}; _bare = sorted(f.stem for f in (d / 'assets').glob('ph_*.glb') if f.stem not in _known)
# (1 Jan 2027, his R387 and R389: "Do you know the wheels dont move when the car is moving", "whats all these squares for") EVERY VEHICLE THE GAME DRIVES IS MEASURED SO THAT ITS WHEELS CAN TURN (tools/axles.mjs, src/props/wheels.json), AND EVERY THAI AND CHINESE LETTER OF EVERY SIGN IS CARRIED BY THE GAME ITSELF (tools/signfonts.py, src/signs/letters.mjs): a new one that is not stops the build
for _c9 in (['node', 'tools/axles.mjs', '--check'], [sys.executable, 'tools/signfonts.py', '--check']):
    _r9 = _sp.run(_c9, cwd=d, capture_output=True, text=True); assert _r9.returncode == 0, 'BUILD REFUSED: ' + (_r9.stdout + _r9.stderr).strip()[-400:]
assert not _bare, f'BUILD REFUSED: these models stand in no credit (src/props/credits.json): {", ".join(_bare)}'
assert all(m.get('title') and m.get('by') and m.get('url', '').startswith('https://') and m.get('licence') for m in _cr['models']), 'BUILD REFUSED: a credit lacks its title, maker, link or licence (src/props/credits.json)'
ASSETS['opuspack'] = ('assets/opuspack.bin', True, False)
HOSTED_ONLY.add('opuspack')
PACK_KEYS = {k for k in ASSETS if k.endswith('pack') or 'pack_' in k}
# v27.0: AN ASSET'S KEY IS NEVER A SOUND'S NAME. chapter_sounds() reads any sound named outright in a chapter's source as
# a sound that chapter asks for, so a model keyed like a sound makes every chapter that loads the model "ask" for the
# sound too: asked for by two chapters, the sound leaves its own chapter's pack for the SHARED one, every player's
# download at boot, with no error (episode 4 chapter 4's door model was keyed `w4door`, which is chapter 1's door sound).
# The two that have stood since episode 1 are named and left as they are; a new one stops the build.
_KEY_IS_SOUND = sorted(set(ASSETS) & set(SOUNDS))
assert set(_KEY_IS_SOUND) <= {'chair', 'curtain'}, ('an asset key is also a sound\'s name (rename the asset): '
                                                      + ', '.join(sorted(set(_KEY_IS_SOUND) - {'chair', 'curtain'})))

# What the ENGINE uses, whatever chapter is playing: the player's hands, the
# ghost, the logo, the music bed, the sound pack. Everything else belongs to
# whichever chapter names it in its own `assets:` list — and only the booting
# chapter's files are preloaded, so chapter 7's location never slows down
# chapter 1's first paint.
SHARED_ASSETS = {'hands', 'ghost', 'logo', 'music', 'audiopack',
                 'titlevid', 'titlevidwebm',
                 'zav'} | PACK_KEYS           # v5.08: the equipment screen's figure


def chapter_assets(key):
    """The asset keys a chapter file claims, read out of its own source."""
    m = re.search(r"assets:\s*\[([^\]]*)\]", chapters[key])
    assert m, f'{key}.js has no assets: [...] list'
    return [a for a in re.findall(r"'([a-z0-9_]+)'", m.group(1))]


_claimed = {a for k in chapters for a in chapter_assets(k)}
for _k in chapters:
    if chapter_episode(chapters[_k]) == 1:
        _bad = E2_ONLY & set(chapter_assets(_k))
        assert not _bad, f'{_k} (episode 1) claims hosted-only episode-2 assets: {sorted(_bad)}'
for key in ASSETS:
    if key in SHARED_ASSETS or key in _claimed or not ASSETS[key][1]:
        continue
    print(f'  note: asset {key!r} is shipped but no chapter claims it')

assert '/*BUNDLE*/' in shell, 'placeholder missing from shell.html'
for key in ASSETS:
    if key in HOSTED_ONLY:          # reached by URL, so it has no embed token
        continue
    assert f'__{key.upper()}_B64__' in bundle, f'__{key.upper()}_B64__ missing from bundle'
assert '__ASSET_MAP_B64__' in bundle, '__ASSET_MAP_B64__ missing from bundle'

# THE LIGHTER LISTS ARE CUT FROM OTHER MODELS' OWN TRIANGLES (assets/w55cuts.glb: tools/cutlists.mjs). A model made again no longer fits its lists, and the game then draws it whole and says nothing: the two leads' heads were made again in builds
# 173 to 175 and until 197 every soft-focus frame drew 144,000 triangles more. The file keeps the print of each shape it was cut from (its index's and its points' own stored bytes): one that is another shape now stops the build (24 Dec 2026, H-SPEED)
def _shape(p, name):
    b = pathlib.Path(p).read_bytes(); n = int.from_bytes(b[12:16], 'little'); j = json.loads(b[20:20 + n]); h = hashlib.sha1()
    q = next((j['meshes'][x['mesh']]['primitives'][0] for x in j['nodes'] if 'mesh' in x and x.get('name', '') == name), None)
    for i in (q['indices'], q['attributes']['POSITION']) if q else ():
        v = j['bufferViews'][j['accessors'][i]['bufferView']]; v = (v.get('extensions') or {}).get('EXT_meshopt_compression') or v; o = 28 + n + v.get('byteOffset', 0); h.update(b[o:o + v['byteLength']])
    return h.hexdigest()[:16]
def _lists_fresh(p):
    e, c = p.stem[1], p.stem[2:-4]; key = f'ch{c}' if e == '1' else f'e{e}c{c}'; b = p.read_bytes(); made = (json.loads(b[20:20 + int.from_bytes(b[12:16], 'little')])['scenes'][0].get('extras') or {}).get('made') or {}
    old = [f'{f} ({m})' for f, L in made.items() for m, h in L.items() if not pathlib.Path(f).exists() or _shape(f, m) != h]
    assert made and not old, f'{p}: ' + (f'its lists were cut from another {", ".join(old)} than the one here' if old else 'it does not say what its lists were cut from') + ', so those models would be drawn whole a second time in every soft-focus frame. Cut them again (seconds, no browser, only what has changed): node tools/cutlists.mjs ' + key
    # (and a model that goes by another name now: the finale's napkin, telephone and café chair were given names of their own on 23 Dec 2026, and nobody saw that their lists still said the old ones)
    ch = pathlib.Path(f'src/chapters/{key}.js' if e == '1' else f'src/chapters/e{e}/{key}.js').read_text(encoding='utf-8'); gone = [f for f in made if f"'{pathlib.Path(f).stem}'" not in ch]
    assert not gone, f'{p}: it holds lists for {", ".join(gone)}, which {key} does not load under that name: write its name of today in its props/cuts.json and cut the lists again'
for _p in sorted(pathlib.Path('assets').glob('w[0-9]*cuts.glb')): _lists_fresh(_p)      # (w55cuts: the finale's; an older chapter lifted to its level gets its own the same way: node tools/cutlists.mjs e5c4)

def swap(text, old, new, where):      # (24 Dec 2026, H-REVIEW: a word-for-word change that finds nothing does nothing and says nothing; here it stops the build, by name)
    assert old in text, f'{where}: {old[:80]!r} is not there to be replaced'
    return text.replace(old, new)

bundle = swap(bundle, '__VERSION__', VERSION, 'the engine')   # the number shown under Credits
bundle = swap(bundle, '__BUILD__', BUILD, 'the engine')        # and the build beside it (R111)

guard = lambda js: js.replace('</script', '<\\/script')   # an inline </script> ends the tag early

# ---------------------------------------------------------------- embedded
emb = swap(bundle, '__ASSET_MAP_B64__',
           base64.b64encode(b'{}').decode(), 'the engine')    # empty map = embedded mode
_tokens = lambda text, put: re.sub(r'__([A-Z0-9_]+?)_B64__', lambda m: put.get(m.group(1), m.group(0)), text)      # (every asset's token in one reading of the text, not a reading for each of 800)
_put = {}
for key, (name, wanted, _pre) in ASSETS.items():
    if key in HOSTED_ONLY:
        print(f'  embed {name}: hosted only, not inlined')
        continue
    name = EMBED_SRC.get(key, name)
    data = base64.b64encode((d / name).read_bytes()).decode() if wanted else ''
    _put[key.upper()] = data
    print(f'  embed {name}: {str(len(data) // 1024) + " KB" if wanted else "skipped"}')
emb = _tokens(emb, _put)
# v7.0: the single-file build carries EPISODE ONE ONLY (docs/EPISODES-PLAN.md
# §9, Chad's approval of the plan): it inlines everything it carries, so ten
# episodes would make it hundreds of megabytes and stop it opening on a
# phone. It stays the offline fallback and the strict-CSP test surface, and
# it stops growing. dist/ ships every chapter as before.
single_chapters = {k: t for k, t in chapters.items() if chapter_episode(t) == 1}
print(f'  single-file build carries episode 1 only: {", ".join(sorted(single_chapters))}')
all_chapters = '\n'.join(guard(t) for t in single_chapters.values())
single = swap(shell, '<script>/*BUNDLE*/</script>',
              '<script>\n' + guard(strings) + '\n' + all_chapters
              + '\n' + guard(emb) + '\n</script>', 'shell.html')
p = d / 'hellnote.html'
p.write_text(single)
print(f'wrote {p} {p.stat().st_size / 1024:.0f} KB')

# ------------------------------------------------------------------ hosted
dist = d / 'dist'
shutil.rmtree(dist, ignore_errors=True)
(dist / 'assets').mkdir(parents=True)

# every file except index.html goes under assets/ named by its content hash,
# so the URL changes exactly when the bytes do — that is what makes the
# year-long cache safe, and it leaves index.html as the ONE file a returning
# visitor ever has to revalidate
asset_map = {}
for key, (name, wanted, _pre) in ASSETS.items():
    if not wanted:
        continue
    tag = md5_of(d / name)[:10]
    out = f'assets/{key}.{tag}{pathlib.Path(name).suffix}'
    # v28.0: ENC_DISTLINK=1 hard-links the asset into dist instead of writing a second copy of its bytes (the same
    # bytes by construction: the name alone differs), for a build on a machine short of room. Unset, or where a link
    # cannot be made, the copy is written as it always was.
    if __import__('os').environ.get('ENC_DISTLINK') == '1':
        try: __import__('os').link(d / name, dist / out)
        except OSError: (dist / out).write_bytes((d / name).read_bytes())
    else:
        (dist / out).write_bytes((d / name).read_bytes())
    asset_map[key] = out

hosted = swap(bundle, '__ASSET_MAP_B64__',
              base64.b64encode(json.dumps(asset_map).encode()).decode(), 'the engine')
hosted = _tokens(hosted, {key.upper(): '' for key in ASSETS})      # no bytes ride along
_left = sorted(set(re.findall(r'__[A-Z0-9_]+?_B64__', hosted)))
assert not _left, f'the engine asks for assets that build.py does not have: {_left}'

# v15.2: THE FONTS, AT HOME (docs/V15.2-PLAN.md §2). Google answers the one
# stylesheet URL in shell.html with different font files per browser, so
# tools/fontsnap.mjs asked it as 86 browsers and kept its answer for the five
# classes that cover the common ones (asserting every member of a class was
# answered the same). Each class's stylesheet and files go under
# assets/fonts/, fingerprinted like everything else; the page picks its class
# with src/fontpick.js inlined, and a browser that function does not
# recognise gets Google's own link, exactly as before. `?fonts=google` forces
# Google's link (the pixel probe compares the two). The single-file build
# keeps Google's link untouched (csptest's strict policy names Google's hosts).
GF_LINK = re.search(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?[^"]+">', shell)
assert GF_LINK and shell.count(GF_LINK.group(0)) == 1, 'the Google Fonts link is not in shell.html exactly once'
gf_url = re.search(r'href="([^"]+)"', GF_LINK.group(0)).group(1).replace('&amp;', '&')
fonts_dir = d / 'assets' / 'fonts'
fman = json.loads((fonts_dir / 'manifest.json').read_text())
assert fman['source'] == gf_url, 'assets/fonts/ was taken for another Google Fonts URL: run tools/fontsnap.mjs'
(dist / 'assets' / 'fonts').mkdir()
font_out, font_css = {}, {}
def _font_file(m):
    name = m.group(1)
    if name not in font_out:
        body = (fonts_dir / name).read_bytes()
        assert hashlib.sha256(body).hexdigest() == fman['files'][name]['sha256'], f'{name} changed since the snapshot'
        stem, ext = name.rsplit('.', 1)
        font_out[name] = f'{stem}.{hashlib.md5(body).hexdigest()[:10]}.{ext}'
        (dist / 'assets' / 'fonts' / font_out[name]).write_bytes(body)
    return f'url({font_out[name]})'
for cls in sorted(fman['classes']):
    css = re.sub(r'url\(([A-Za-z0-9_-]+\.(?:woff2|woff|ttf))\)', _font_file, (fonts_dir / f'{cls}.css').read_text())
    assert 'url(' in css and 'gstatic' not in css and 'googleapis' not in css, f'{cls}.css still points at Google'
    out = f'assets/fonts/{cls}.{hashlib.md5(css.encode()).hexdigest()[:10]}.css'
    (dist / out).write_text(css)
    font_css[cls] = out
_pick = (d / 'src' / 'fontpick.js').read_text()
font_script = '<script>' + guard(
    '(function(){var G=' + json.dumps(gf_url) + ',C=' + json.dumps(font_css) + ',h=G;'
    'try{if(!/[?&]fonts=google(&|$)/.test(location.search)){var k=fontClass(navigator.userAgent);'
    'if(k&&C[k])h=C[k];}}catch(e){}'
    'try{document.write(\'<link rel="stylesheet" href="\'+h.replace(/&/g,"&amp;")+\'">\');}'
    'catch(e){var l=document.createElement("link");l.rel="stylesheet";l.href=h;document.head.appendChild(l);}\n'
    + _pick[_pick.index('function fontClass('):] + '})();') + '</script>'
print(f'  fonts: {len(font_css)} classes ({", ".join(sorted(font_css))}), {len(font_out)} files self-hosted; '
      f'any other browser keeps Google\'s link')

st_out = f'assets/strings.{hashlib.md5(strings.encode()).hexdigest()[:10]}.js'
(dist / st_out).write_text(strings)
# one hashed file per chapter, the boot chapter first so it parses first
ch_outs = []
# 30 Dec 2026 (Chad's R373, "pure technical optimization" of the wait): THE CHAPTERS GO OUT WITHOUT THEIR COMMENTS AND THEIR SPACES. Nine tenths of the page's own code are the chapters', every one of them is fetched and read before the title can be pressed, and two fifths of that were words to ourselves. esbuild leaves out what no browser runs (comments, line breaks);
# no name is changed, nothing is joined or dropped, and the chapter files here stay as they are. ENC_PLAIN=1: as written
if not os.environ.get('ENC_PLAIN'):
    import tempfile, subprocess as _sp
    with tempfile.TemporaryDirectory() as _t:
        # (31 Dec 2026: the text as it stands HERE, with everything this file has laid in it (the paints' names, a chapter read from elsewhere), never the file in src/chapters: for five hours the names were lost on the way, and with them every real wall, floor and wood laid by name, and nothing said so)
        for k, v in chapters.items(): (pathlib.Path(_t) / (k + '.whole.js')).write_text(v, encoding='utf-8')
        _r = _sp.run(['node_modules/.bin/esbuild', *[str(pathlib.Path(_t) / (k + '.whole.js')) for k in sorted(chapters)], '--minify-whitespace', '--charset=utf8', '--legal-comments=none', '--target=es2020', '--log-level=error', '--entry-names=[name].out', '--outdir=' + _t], cwd=d, capture_output=True, text=True)
        assert _r.returncode == 0, 'the chapters could not be read by esbuild:\n' + _r.stderr[:2000]
        _n0 = sum(len(v) for v in chapters.values()); _sent = {k: (pathlib.Path(_t) / (k + '.whole.out.js')).read_text(encoding='utf-8') for k in chapters}
        _r = _sp.run(['node', str(d / 'tools' / 'sentsame.mjs'), _t], cwd=d, capture_output=True, text=True); print('  ' + (_r.stdout.strip().splitlines() or ['the check of what is sent said nothing'])[-1]); assert _r.returncode == 0, 'what is sent of a chapter is not what was written:\n' + (_r.stdout + _r.stderr)[-2000:]
        # (and that every word of it MEANS the same, name by name, line by line: Chad's R381, "Every single line.")
        _r = _sp.run(['node', '--stack-size=8000', str(d / 'tools' / 'sentproof.mjs'), _t], cwd=d, capture_output=True, text=True); print('  ' + (_r.stdout.strip().splitlines() or ['the proof of what is sent said nothing'])[-1]); assert _r.returncode == 0, 'a line of a chapter does not mean the same as sent:\n' + (_r.stdout + _r.stderr)[-2000:]
        chapters = _sent
        print(f'  the chapters\' code: {_n0 / 1048576:.1f} million letters as written, {sum(len(v) for v in chapters.values()) / 1048576:.1f} as sent')
for key in sorted(chapters, key=lambda k: (k != BOOT, k)):
    text = chapters[key]
    out = f'assets/{key}.{hashlib.md5(text.encode()).hexdigest()[:10]}.js'
    (dist / out).write_text(text)
    ch_outs.append(out)
js_out = f'assets/game.{hashlib.md5(hosted.encode()).hexdigest()[:10]}.js'
(dist / js_out).write_text(hosted)

# A real document, unlike the wrapped preview: without the doctype the page
# renders in quirks mode. Preloads start the title logo (it IS the first
# paint, so it goes high) and the three world models downloading before the
# engine has even parsed; `as="fetch" crossorigin` matches the engine's own
# fetch() so the browser hands over the preloaded bytes instead of fetching
# twice — hostedtest asserts exactly one request per asset. Sounds are NOT
# preloaded: the engine pulls them itself at priority low.
#
# Only the SHARED assets and the BOOT chapter's own are preloaded. That is
# the whole point of a chapter naming its assets: chapter 7's location model
# must not be on chapter 1's critical path.
boot_assets = set(chapter_assets(BOOT))
preload_keys = [k for k, (_n, wanted, pre) in ASSETS.items()
                if wanted and pre and k != 'logo'
                and (k in SHARED_ASSETS or k in boot_assets)]
preloads = ['<link rel="preload" as="fetch" crossorigin fetchpriority="high" '
            f'href="{asset_map["logo"]}">']
preloads += [f'<link rel="preload" as="fetch" crossorigin href="{asset_map[k]}">'
             for k in preload_keys]
print(f'  preload for {BOOT}: logo + {", ".join(preload_keys)}'
      f'  (skipped: {", ".join(sorted(set(asset_map) - set(preload_keys) - {"logo"})) or "none"})')
(dist / 'index.html').write_text(
    '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width,initial-scale=1,'
    'maximum-scale=1,viewport-fit=cover">\n'
    '<meta name="color-scheme" content="light dark">\n'   # v26.18: the page's own dark theme listed (shell.html :root); was 'only light' (v15.2)
    + '\n'.join(preloads) + '\n</head>\n<body>\n'
    + swap(swap(shell, GF_LINK.group(0), font_script, 'shell.html'), '<script>/*BUNDLE*/</script>',
           f'<script defer src="{st_out}"></script>\n'
           + ''.join(f'<script defer src="{c}"></script>\n' for c in ch_outs)
           + f'<script defer src="{js_out}"></script>', 'shell.html')
    + '\n</body>\n</html>\n')

# v30.0 (docs/HUD-LAYOUT-PLAN.md §3 G): THE PHONE'S OWN CHECK, dist/hud.html. No lab here can run a real Samsung Internet
# or a real Safari, so the one question that depends on the browser's own engine is put to the browser itself, on the
# phone, by one tap: does every length the build rewrote (calc(46 * var(--u)) for 46px) compute to what was written?
# tools/hud/samedecl.js is the same test the lab runs (samedecl.mjs), inlined with the list of every rewritten
# declaration; the page says the answer in one plain line, with the page's real size (what the browser's own bars
# leave of the screen), which is what the HUD's scale is worked out from. Nothing of the game loads; it changes nothing.
if _udecls:
    _seen = set(); _rows = []
    for _sel, _prop, _plain, _new in _udecls:
        if (_prop, _plain) in _seen: continue
        _seen.add((_prop, _plain)); _rows.append({'sel': '', 'prop': _prop, 'plain': _plain, 'new': _new})
    _sd = (d / 'tools' / 'hud' / 'samedecl.js').read_text()
    (dist / 'hud.html').write_text(
        '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">\n'
        '<title>Screen check</title>\n'
        '<style>:root{--u:1px;--uk:1}html,body{margin:0;background:#07080B;color:#E8E2D4;font:16px/1.5 system-ui,sans-serif}'
        'main{padding:28px 20px;max-width:560px;margin:0 auto}h1{font-size:20px;margin:0 0 14px}'
        '#ans{font-size:19px;font-weight:600;margin:18px 0;padding:14px 16px;border-radius:10px;background:#12151c}'
        '#ans.ok{border:1px solid #58c48c;color:#bff0d6}#ans.bad{border:1px solid #ff6a55;color:#ffd0c8}'
        'dl{margin:0;font-size:14px;opacity:.86}dt{opacity:.62;margin-top:10px}dd{margin:0;word-break:break-word}'
        'p{font-size:14px;opacity:.8}a{color:#ffb367}</style>\n</head>\n<body>\n<main>\n'
        '<h1>Screen check</h1>\n'
        '<p>This checks that your browser reads the sizes in the game&rsquo;s screen layout exactly as they were designed. '
        'It takes a moment and changes nothing.</p>\n'
        '<div id="ans">Checking&hellip;</div>\n'
        '<dl><dt>Your page here</dt><dd id="pg"></dd><dt>Your screen</dt><dd id="sc"></dd>'
        '<dt>Text size setting</dt><dd id="tz"></dd><dt>Browser</dt><dd id="ua"></dd><dt>Code</dt><dd id="code"></dd></dl>\n'
        '<p>If the box above is not green, please send a screenshot of this whole page.</p>\n'
        '<p><a href="./">Back to the game</a></p>\n</main>\n'
        '<script>' + _sd + '</script>\n'
        '<script>var DECLS=' + json.dumps(_rows, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n'
        '(function(){function g(i){return document.getElementById(i)}\n'
        'var d=document.createElement("div");d.style.cssText="position:absolute;left:0;top:-9999px;visibility:hidden;font-size:100px;line-height:1;margin:0;padding:0;border:0";d.textContent="M";document.body.appendChild(d);var z=d.offsetHeight/100;d.remove();\n'
        'g("pg").textContent=innerWidth+" x "+innerHeight;\n'
        'g("sc").textContent=screen.width+" x "+screen.height+" (x"+(window.devicePixelRatio||1)+")";\n'
        'g("tz").textContent=Math.abs(z-1)<0.02?"normal":"x "+z.toFixed(2);\n'
        'g("ua").textContent=navigator.userAgent;\n'
        'var r;try{r=window.__sameDecl(DECLS)}catch(e){r={n:DECLS.length,bad:[{prop:"(the check itself failed)",plain:String(e&&e.message||e)}],err:1}}\n'
        'var a=g("ans"),n=r.n,b=r.bad.length;\n'
        'if(!b&&r.u==="1px"&&r.uk==="1"){a.className="ok";a.textContent="All good. Your browser reads all "+n+" sizes exactly as designed."}\n'
        'else{a.className="bad";a.textContent=b?("Your browser reads "+b+" of "+n+" sizes differently."):"Your browser did not take the layout\u2019s base size."}\n'
        'g("code").textContent="v' + VERSION + ' n"+n+" b"+b+" u"+r.u+" k"+r.uk+(b?" | "+r.bad.slice(0,6).map(function(x){return x.prop+":"+x.plain+" => "+x.b}).join(" ; "):"");\n'
        '})();</script>\n</body>\n</html>\n')
    print(f'  hud.html: the phone\'s own check of {len(_rows)} rewritten declarations')

# fingerprinted files may be cached forever; index.html rides Netlify's
# default etag revalidation so an update reaches players at once
(dist / '_headers').write_text(
    '/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n')

KEPT_AT.parent.mkdir(parents=True, exist_ok=True); put(KEPT_AT, json.dumps(KEPT))

zip_path = d / f'masterz-encounters-v{VERSION}.zip'
zip_path.unlink(missing_ok=True)
# v26.0: ENC_NOZIP=1 leaves the release zip unwritten (a build made only to be photographed or probed: deflating 700 MB
# is a minute of every such build, and the zip is deleted after it anyway). A RELEASE is always built without it.
import os as _os
NOZIP = _os.environ.get('ENC_NOZIP') == '1'
if not NOZIP:
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(dist.rglob('*')):
            if f.is_file():
                z.write(f, f.relative_to(dist))
total = sum(f.stat().st_size for f in dist.rglob('*') if f.is_file())
print(f'wrote dist/ ({total / 1024:.0f} KB in {sum(1 for f in dist.rglob("*") if f.is_file())} files) '
      + ('and NO zip (ENC_NOZIP=1)' if NOZIP else f'and {zip_path.name} ({zip_path.stat().st_size / 1024:.0f} KB)'))
