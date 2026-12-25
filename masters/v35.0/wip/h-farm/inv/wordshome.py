# GitHub cuts a note at 4,096 letters (seen on the first check done side by side: a red part was told as ok because its words had not come): the parts of a job are read from its own files, whole; a part that cannot be read is never ok; the notes carry the END of the words
import pathlib
R=pathlib.Path('/home/user/Encounters'); n=0
def edit(f, pairs):
    global n
    p=R/f; s=p.read_text(encoding='utf-8')
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:110]); s=s.replace(a,b); n+=1
    q=p.with_name(p.name+'.new'); q.write_text(s,encoding='utf-8'); return p,q
s=(R/'tools/farm/farm.py').read_text(encoding='utf-8'); i=s.index('def parts_of(id_, a, j, V):'); j=s.index('def ask(jobs, o):'); old=s[i:j]
new='''def parts_of(id_, a, j, V, run):
    """the parts of such a job, each as if it had been one: its whole words and its verdict, out of the job's own files (a note on GitHub is cut at 4,096 letters), and its line. A PART THAT CANNOT BE READ IS NEVER OK"""
    d = HOME / id_; out = []; z = None
    x = next((x for x in api(f'actions/runs/{run}/artifacts?per_page=100')['artifacts'] if x['name'] == f'{a["id"]}-01'), None)
    if x: z = zipfile.ZipFile(io.BytesIO(api(f'actions/artifacts/{x["id"]}/zip', raw=True)))
    N = set(z.namelist()) if z else set()
    for i, n in enumerate(a['parts'], 1):
        f = re.sub(r'[^\\w.-]', '_', n)
        if f'parts/{i}.end' in N:
            e, t = z.read(f'parts/{i}.end').decode().split(); w = z.read(f'parts/{i}.txt').decode(errors='replace') if f'parts/{i}.txt' in N else ''
            v = dict(verdict='ok' if e == '0' else f'RED: exit {e}', secs=int(t), all=V['all'], last='\\n'.join(w.rstrip().split('\\n')[-12:])[-2400:])
        else: w = V.get('last', ''); v = dict(V, verdict=V['verdict'] if V['verdict'] != 'ok' and not V['verdict'].startswith('RED') else 'NOT READ: its words did not come home')      # (not built, late, taken back: the same for every part)
        (d / (f + '.txt')).write_text(w); (d / (f + '.json')).write_text(json.dumps(v)); out.append((n, v))
    return out

'''
A=edit('tools/farm/farm.py',[(old,new),
 ("""for m, V in parts_of(id_, a, j, V) if a.get('parts')""","""for m, V in parts_of(id_, a, j, V, run) if a.get('parts')"""),
 ("""    done = max(done, whole if len(seen) == n else done); say(""","""    say("""),
 ("""each part keeps its own words and its own verdict (parts_of)""","""Each part keeps its own words and its own verdict (parts_of)""") if s.count("""each part keeps its own words and its own verdict (parts_of)""")==1 else ("""def together(jobs, o):""","""def together(jobs, o):""")])
B=edit('tools/farm/say.mjs',[
 ("""the verdict with its last words first, then all of them, 60,000 letters a note, the last 420,000 at the most. */""","""the verdict with its last words first, then the END of them: GitHub cuts a note at 4,096 letters and takes ten of a step, so eight notes of what came last (until 25 Dec 2026 they were laid out 60,000 letters a note, and all but the first four thousand of each was lost without a word). All of them, whole, lie in the job's files: words.txt. */"""),
 ("""const t = w.slice(-420000); for (let i = 0, k = 1; i < t.length && k <= 7; i += 60000, k++) note('words ' + k, t.slice(i, i + 60000)); if (m) note('machine', m.slice(-20000));""","""const L = []; { let q = w.trimEnd(); while (q && L.length < 8) { let k = Math.min(q.length, 4000); while (Buffer.byteLength(q.slice(-k)) > 4000) k = Math.floor(k * 0.96); L.unshift(q.slice(-k)); q = q.slice(0, -k); } } L.forEach((t, i) => note('words ' + (i + 1), t)); if (m) note('machine', m.slice(-3900));"""),
 (""".slice(-12).join('\\n').slice(-2400)""",""".slice(-12).join('\\n').slice(-2000)"""),
 ("""m.slice(-3000)""","""m.slice(-1500)""")])
import ast; ast.parse(A[1].read_text(encoding='utf-8')); import subprocess; r=subprocess.run(['node','--check','--input-type=module'],input=B[1].read_text(encoding='utf-8'),capture_output=True,text=True); print('say.mjs reads' if r.returncode==0 else r.stderr[:300])
if r.returncode==0:
    for p,q in (A,B): q.replace(p)
print(n,'edits')
