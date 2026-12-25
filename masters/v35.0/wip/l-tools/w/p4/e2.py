T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
p=T+'tools/assemble.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("""                mark.extend(breath_cues(air, c.group(1)) if air else []); continue
""","""                mark.extend(breath_cues(air, c.group(1)) if air else []); frm_was = (None, "the lines' cues of %s, written from %s" % (c.group(1), rel(S['path']))); continue
""")
rep("""            mark.extend(lines[a - 1:b]); copied.append((src, lines, a, b))
        if raw: out.append('\\n'.join(mark)); continue
        out.extend(mark)
        if C['join'] == 'lines' and out and out[-1] == '': out.pop()            # a part's own last newline
""","""            mark.extend(lines[a - 1:b]); copied.append((src, lines, a, b)); frm_was = (None, 'lines %d to %d of %s, copied by %s' % (a, b, src, name))
        while len(frm) < len(mark): frm.append(frm_was)
        if raw: out.append('\\n'.join(mark)); whence.extend(frm[:-1] if mark[-1] == '' else frm); continue
        out.extend(mark); whence.extend(frm)
        if C['join'] == 'lines' and out and out[-1] == '': out.pop(); whence.pop()            # a part's own last newline
""")
rep("""        if n != 1: die('an edit matches %d times, not once: %r' % (n, e['old'][:80]))
        text = text.replace(e['old'], e['new'])
""","""        if n != 1: die('an edit matches %d times, not once: %r' % (n, e['old'][:80]))
        if trace is not None: a = text.count('\\n', 0, text.index(e['old'])); whence[a:a + e['old'].count('\\n') + 1] = [(None, 'an edit of this chapter\\'s own list, which begins %r' % e['new'].strip()[:50])] * (e['new'].count('\\n') + 1)
        text = text.replace(e['old'], e['new'])
    if trace is not None: trace[:] = whence[:text.count('\\n') + (not text.endswith('\\n'))]
    if not tests: return text, [os.path.join(folder, p) for p in parts], rows
""")
# ---- the check that stands in the build
rep('''def same(keys):
    bad = 0; where = configs()
    for k in keys or sorted(where):
        C = config(k); folder = os.path.join(C['here'], C.get('parts', 'parts'))
        if not os.path.isdir(folder):
            if keys: die('%s has no parts yet' % k)
            continue
        text = assemble(C)[0].encode('utf-8'); there = open(os.path.join(ROOT, C['out']), 'rb').read(); ok = text == there; bad += not ok
        print('%-6s %s  %s%s' % (k, 'the same, to the byte' if ok else 'IS NOT WHAT ITS PARTS MAKE', C['out'], '' if ok else ' (its parts: sha1 %s; the file: %s)' % (sha(text)[:12], sha(there)[:12])))
    return 1 if bad else 0
''','''def blob(b):
    """a file's name in git's own store: so an earlier version of a chapter is known by its bytes"""
    return sha(b'blob %d\\0' % len(b) + b)


def versions(out):
    """every version git knows of a file, the newest first (None: git cannot say here)"""
    r = subprocess.run(['git', 'log', '--format=', '--raw', '--no-abbrev', '--no-renames', '-n', '400', '--', out], cwd=ROOT, capture_output=True, text=True)
    return [l.split()[3] for l in r.stdout.split('\\n') if l.startswith(':')] if r.returncode == 0 else None


def changed(C, made, there):
    """which of the two was changed: 'file' (its parts still make a version of it that stood before), 'parts' (the file is as it was committed), 'both', or '' where git cannot say"""
    V = versions(C['out'])
    return '' if not V else 'file' if blob(made) in V else 'parts' if blob(there) == V[0] else 'both'


def why_not(C, made, there, trace):
    """a chapter whose file is not what its parts make: where the two part, which was changed, and what mends it"""
    a, b = made.decode('utf-8').split('\\n'), there.decode('utf-8', 'replace').split('\\n'); i = next((i for i, (x, y) in enumerate(zip(a, b)) if x != y), min(len(a), len(b)))
    from_, k = trace[min(i, len(trace) - 1)] if trace else (None, 'nothing'), C['key']
    take, put = 'python3 -I tools/chapterparts.py take %s' % k, 'python3 -I tools/assemble.py --chapter %s' % k
    say = ['%s IS NOT WHAT ITS PARTS MAKE: they part at line %d of it (%s)' % (C['out'], i + 1, '%s, line %d' % (from_[0], from_[1] + 1) if from_[0] else from_[1]),
           '    the file:  ' + (b[i].strip()[:150] if i < len(b) else '(it has ended)'), '    its parts: ' + (a[i].strip()[:150] if i < len(a) else '(they have ended)')]
    say.append({'file': '    THE FILE WAS CHANGED BY HAND, its parts were not. Carry the change into them: ' + take,
                'parts': '    ITS PARTS WERE CHANGED and the file was not put together since: ' + put,
                'both': '    BOTH WERE CHANGED. If the file is only an older putting together of its parts: %s ; if it was changed by hand, see what each holds: %s' % (put, take),
                '': '    if its parts were changed: %s ; if the file was changed by hand: %s' % (put, take)}[changed(C, made, there)])
    return '\\n'.join(say)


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
        if made == there: good += 1; note = '; what its parts were ahead by is in it now: take `ahead` out of %s' % rel(C['told']) if H else ''; brief and not note or print('%-6s the same, to the byte  %s%s' % (k, C['out'], note)); continue
        if H and sha(there) == H['file']: good += 1; brief or print('%-6s held at %s, as it is live; its parts are ahead of it: %s' % (k, H['file'][:12], H['why'])); continue
        if H: bad.append('%-6s %s stands at %s, and %s holds it at %s while its parts are ahead of it (%s): a change to it goes into both, and its new sha1 into `ahead`' % (k, C['out'], sha(there), rel(C['told']), H['file'], H['why'])); continue
        bad.append('%-6s %s' % (k, why_not(C, made, there, trace)))
    if not keys:
        told = {config(k)['out'] for k in where}
        for d, _, fs in sorted(os.walk(os.path.join(ROOT, 'src/chapters'))):
            for n in sorted(fs):
                o = rel(os.path.join(d, n))
                if n.endswith('.js') and n != 'chtest.js' and o not in told: bad.append('%-6s no chapter.json tells of %s: every chapter is made of parts (masters/up/README.md); only the fixture, chtest.js, is one file' % (n[:-3], o))
    print('\\n'.join(bad + ['%d chapters, each the very file its parts make' % good if not bad else '%d of %d chapters REFUSED' % (len(bad), good + len(bad))])); return 1 if bad else 0
''')
open(p,'w',encoding='utf-8').write(s); print('second edits in')
