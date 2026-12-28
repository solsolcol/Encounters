import re
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
p=T+'tools/assemble.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)

# ---- its own page
rep("""    python3 -I tools/assemble.py --same [key ...]               is every chapter what its parts make? (no key: all that have parts; nothing written; 1 when one is not)
""","""    python3 -I tools/assemble.py --same [--brief] [key ...]     IS EVERY CHAPTER THE VERY FILE ITS PARTS MAKE? In every build (tools/build.mjs), so a chapter's file can never be edited beside its parts, nor its parts changed and
                                                                the file forgotten: 1 when one is not, with which of the two was changed, where, and the command that mends it. Nothing is written
""")
rep("""    git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched       every chapter whose folder (parts, script, chapter.json, pinned, its old assembler) holds one of the paths, assembled and written
                                                                (what a machine does after a patch of parts: the farm, the rented card)
""","""    git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched       AFTER ANY PATCH IS LAID (the farm and the rented card do it by themselves): every chapter whose folder (parts, script, chapter.json, pinned,
                                                                its old assembler) holds one of the paths, assembled and written; and one whose FILE alone is among them (a patch made against src/chapters/ch5.js) has that
                                                                change carried into its parts (tools/chapterparts.py take)
""")
rep("""    script          the words: { file, by, from, tables, at, key_re, num, ... } (read_script and lines_block below)
""","""    script          the words: { file, by, from, tables, at, key_re, num, ... } (read_script and lines_block below)
    ahead           { why, file }: its parts hold work that is not in the game yet. `file` is the sha1 the chapter's file stands at until then: --same holds the file to it, so it is not edited by hand meanwhile either
""")
rep("""A TITLE'S LETTERS""","""A TITLE'S LETTERS""",0) if False else None

# ---- a faster look for other chapters' sounds: the same answer (every quoted word of the text once, not every sound looked for in the text)
rep("""    if not os.path.isdir(audio): return
    theirs = sorted(s[:-4] for s in os.listdir(audio) if s.endswith('.mp3') and s[:-4] not in own and not s.startswith(C['own_fx']) and ("'%s'" % s[:-4]) in text)
""","""    if not os.path.isdir(audio): return
    quoted = set(re.findall(r"'(?=([\\w-]+)')", text))      # (every quoted word once: 1,500 sounds looked for one at a time in the whole text took four seconds a chapter)
    theirs = sorted(s[:-4] for s in os.listdir(audio) if s.endswith('.mp3') and s[:-4] not in own and not s.startswith(C['own_fx']) and (s[:-4] in quoted if re.fullmatch(r'[\\w-]+', s[:-4]) else ("'%s'" % s[:-4]) in text))
""")

# ---- the assembly: the text alone, and where each line comes from
rep("""def assemble(C, folder=None, skip=()):
    folder = folder""","""def assemble(C, folder=None, skip=(), tests=True, trace=None):
    \"\"\"the chapter's text, its parts' paths, its lines. `tests` False: the text alone (is the file what its parts make?). `trace`, a list: where each line of the text comes from: (its part, the line in it, from 0), or (None, what wrote it)\"\"\"
    folder = folder""")
rep("""    parts, copied, lined, aired, out = part_names(C, folder, skip), [], 0, 0, []
    raw = C['join'] == 'bytes'
    for name in parts:
        body = open(os.path.join(folder, name), 'rb').read().decode('utf-8'); mark = []
        if raw and not re.search(r'(?m)^//@@', body): out.append(body); continue
        for ln in body.split('\\n'):
            if ln == '//@@LINES': mark.extend(lines_block(S, pace, speakers, rows)); lined += 1; continue
            if ln == '//@@AIR': mark.extend(air_block(S, air)); aired += 1; continue
""","""    parts, copied, lined, aired, out, whence = part_names(C, folder, skip), [], 0, 0, [], []
    raw = C['join'] == 'bytes'
    for name in parts:
        body = open(os.path.join(folder, name), 'rb').read().decode('utf-8'); mark, frm = [], []
        if raw and body and not body.endswith('\\n') and name != parts[-1]: die('%s: %s does not end with a line of its own: the next part would stand on its last line' % (C['key'], name))
        if raw and not re.search(r'(?m)^//@@', body): out.append(body); whence.extend((name, i) for i in range(body.count('\\n') + (not body.endswith('\\n') and body != ''))); continue
        for at, ln in enumerate(body.split('\\n')):
            while len(frm) < len(mark): frm.append(frm_was)
            frm_was = (name, at)
            if ln == '//@@LINES': mark.extend(lines_block(S, pace, speakers, rows)); lined += 1; frm_was = (None, "the lines' tables, written from %s" % rel(S['path'])); continue
            if ln == '//@@AIR': mark.extend(air_block(S, air)); aired += 1; frm_was = (None, 'the breaths, written from %s' % S['breaths']); continue
""")
open(p,'w',encoding='utf-8').write(s); print('first edits in')
