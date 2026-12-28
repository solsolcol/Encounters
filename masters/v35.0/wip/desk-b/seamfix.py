# the table of seams: the part is written only as the chapter is, and its own rows are nobody's change by hand (L-NET met it: a patch cut before a new body came was refused, with the part already written)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:120]); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s)
TOOL_OLD="""        tmp = os.path.join(d, %s + '.js'); open(tmp, 'w', encoding='utf-8').write(text)
"""
edit('tools/assemble.py',[
("""    \"\"\"A CHAPTER'S TABLE OF SEAMS WRITES ITSELF (24 Dec 2026): its a_twins.js""","""    \"\"\"(the text, and how the part is to read: written with the chapter, or not at all) A CHAPTER'S TABLE OF SEAMS WRITES ITSELF (24 Dec 2026): its a_twins.js"""),
("""    if 'THE FILES IT WAS MADE FROM' not in text: return text
    with tempfile.TemporaryDirectory(prefix=C['key'] + '-') as d:
        tmp = os.path.join(d, C['key'] + '.js'); open(tmp, 'w', encoding='utf-8').write(text)
        r = subprocess.run(['node', os.path.join(ROOT, 'tools/twins.mjs'), C['key'], '--write', '--from', tmp, tmp] + ([part] if part else []), capture_output=True, text=True, cwd=ROOT)
""","""    if 'THE FILES IT WAS MADE FROM' not in text: return text, None
    with tempfile.TemporaryDirectory(prefix=C['key'] + '-') as d:
        tmp = os.path.join(d, C['key'] + '.js'); open(tmp, 'w', encoding='utf-8').write(text); own = os.path.join(d, 'a_twins.js'); was = open(part, encoding='utf-8').read() if part else ''
        if part: open(own, 'w', encoding='utf-8').write(was)
        r = subprocess.run(['node', os.path.join(ROOT, 'tools/twins.mjs'), C['key'], '--write', '--from', tmp, tmp] + ([own] if part else []), capture_output=True, text=True, cwd=ROOT)
"""),
("""        new = open(tmp, encoding='utf-8').read()
    if new != text: print(r.stdout.strip() + (', in the part too' if part else ' (in the text alone)'))
    return new
""","""        new, now = open(tmp, encoding='utf-8').read(), open(own, encoding='utf-8').read() if part else ''
    if new != text: print(r.stdout.strip() + (', in the part too' if part else ' (in the text alone)'))
    return new, now if now != was else None


SEAM_ROW = re.compile(r'\\s*THE FILES IT WAS MADE FROM|\\s+\\w+: \\{ (\\d+: \\[[^\\]]*(\\[[^\\]]*\\][^\\]]*)*\\](, )?)+ \\},?$')      # (a line of that table: a machine's, nobody's change by hand)
"""),
("""    text, parts, rows = assemble(C, folder, skip); mine = [p for p in parts if os.path.basename(p) == 'a_twins.js'] if out is None and not check else []
    text = seams(C, text, mine[0] if mine else None)
""","""    text, parts, rows = assemble(C, folder, skip); mine = [p for p in parts if os.path.basename(p) == 'a_twins.js'] if out is None and not check else []
    text, table = seams(C, text, mine[0] if mine else None)
"""),
("""    if own_file and not over: by_hand(C, text, out)
""","""    if own_file and not over: by_hand(C, text, out)
    if table is not None: open(mine[0] + '.tmp', 'w', encoding='utf-8').write(table); os.replace(mine[0] + '.tmp', mine[0])
"""),
("""    put, gone = [l for l in F if l.strip() and F[l] > max(P[l], B[l])], [l for l in B if l.strip() and F[l] < min(P[l], B[l])]
""","""    put, gone = [l for l in F if l.strip() and F[l] > max(P[l], B[l]) and not SEAM_ROW.match(l)], [l for l in B if l.strip() and F[l] < min(P[l], B[l]) and not SEAM_ROW.match(l)]
"""),
])
edit('masters/v33.0/assemble.py',[
("""    if 'THE FILES IT WAS MADE FROM' not in text: return text
    with tempfile.TemporaryDirectory(prefix=KEY + '-') as d:
        tmp = os.path.join(d, KEY + '.js'); open(tmp, 'w', encoding='utf-8').write(text)
        r = subprocess.run(['node', os.path.join(ROOT, 'tools/twins.mjs'), KEY, '--write', '--from', tmp, tmp] + ([os.path.join(PARTS_DIR, 'a_twins.js')] if mine else []), capture_output=True, text=True, cwd=ROOT)
""","""    if 'THE FILES IT WAS MADE FROM' not in text: return text, None
    with tempfile.TemporaryDirectory(prefix=KEY + '-') as d:
        tmp = os.path.join(d, KEY + '.js'); open(tmp, 'w', encoding='utf-8').write(text); own = os.path.join(d, 'a_twins.js'); was = open(os.path.join(PARTS_DIR, 'a_twins.js'), encoding='utf-8').read() if mine else ''
        if mine: open(own, 'w', encoding='utf-8').write(was)
        r = subprocess.run(['node', os.path.join(ROOT, 'tools/twins.mjs'), KEY, '--write', '--from', tmp, tmp] + ([own] if mine else []), capture_output=True, text=True, cwd=ROOT)
"""),
("""        new = open(tmp, encoding='utf-8').read()
    if new != text: print(r.stdout.strip() + (', in the part too' if mine else ' (in the text alone)'))
    return new
""","""        new, now = open(tmp, encoding='utf-8').read(), open(own, encoding='utf-8').read() if mine else ''
    if new != text: print(r.stdout.strip() + (', in the part too' if mine else ' (in the text alone)'))
    return new, now if now != was else None
"""),
("""    text = seams(text, out == OUT and '--check' not in args)
""","""    text, table = seams(text, out == OUT and '--check' not in args)
"""),
("""    in the text, and, when the chapter is put together in its own place, in the part as well (commit both).""","""    in the text, and, when the chapter is put together in its own place, in the part as well, written with the chapter or not at all (commit both)."""),
])
print('the table is written with its chapter')
