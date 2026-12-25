# tools/face/liplay.py · the lips of new or changed voice lines laid into a chapter's own table (masters/v33.0/parts/a_talk.js: LIP55), each read off its take by liptrack.py
#   python3 tools/face/liplay.py <a_talk.js> <model dir> [key ...]      keys: each line read again and written; `-key`: taken out
import sys, os, re, json, subprocess, tempfile
f, md, keys = sys.argv[1], sys.argv[2], sys.argv[3:]; s = open(f, encoding='utf-8').read(); add = [k for k in keys if not k.startswith('-')]
with tempfile.TemporaryDirectory() as d:
    o = os.path.join(d, 'l.json')
    if add: subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'liptrack.py'), md, o] + add, check=True)
    D = json.load(open(o)) if add else {}
m = re.search(r"  const LIP55 = \{\n(.*?)\n  \};", s, re.S); rows = dict(re.findall(r"^    (\w+): '([0-9a-f]*)',?$", m.group(1), re.M)); n = len(rows)
for k in keys:
    if k.startswith('-'): rows.pop(k[1:], None)
for k in add: rows[k] = D[k] if isinstance(D[k], str) else D[k]['hex']
s = s[:m.start(1)] + '\n'.join("    %s: '%s'," % (k, rows[k]) for k in sorted(rows)) + s[m.end(1):]; open(f, 'w', encoding='utf-8').write(s); print(n, '->', len(rows), 'lines;', ' '.join('%s %d' % (k, len(rows[k]) // 4) for k in add))
