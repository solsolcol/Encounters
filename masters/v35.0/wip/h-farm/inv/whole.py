import pathlib, ast
R=pathlib.Path('/home/user/Encounters'); p=R/'tools/farm/farm.py'; s=p.read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
rep("""def files(id_, name=None):
""", """def whole(id_, a, run):
    \"\"\"every word of an ask's jobs, out of their own files (what a wait reads are the notes: the last 32,000 letters)\"\"\"
    d = HOME / id_
    for i, j in enumerate(a['jobs'], 1):
        x = next((x for x in api(f'actions/runs/{run}/artifacts?per_page=100')['artifacts'] if x['name'] == (j.get('art') or f'{a["id"]}-{i:02d}')), None)
        if x: z = zipfile.ZipFile(io.BytesIO(api(f'actions/artifacts/{x["id"]}/zip', raw=True))); 'words.txt' in z.namelist() and (d / (re.sub(r'[^\\w.-]', '_', j['name']) + '.txt')).write_bytes(z.read('words.txt'))

def files(id_, name=None):
""")
rep("""        if f and f.exists(): say(f.read_text()); sys.exit(0)
        [say(f'== {j["name"]}: {words_of(rest[0], j)["verdict"]}\\n'""", """        if f and f.exists(): say(f.read_text()); sys.exit(0)
        J = [(j, words_of(rest[0], j)) for j in jobs_of(run, a=a) if j['status'] == 'completed' and j['ask'] in (None, a['id'])]; whole(rest[0], a, run)
        [say(f'== {j["name"]}: {words_of(rest[0], j)["verdict"]}\\n'""")
ast.parse(s); q=p.with_name('farm.py.new'); q.write_text(s,encoding='utf-8'); q.replace(p)
p=R/'docs/FARM.md'; s=p.read_text(encoding='utf-8')
rep("""- **On GitHub's machines memory runs out first**:""", """- **GitHub cuts a note at 4,096 letters**, and an ask's words come home as notes: a wait reads their last 32,000 letters, `farm.py words <ask> [<name>]` all of them, out of the job's own files (kept three days). Until 25 Dec 2026, 03:15, long words had come home in pieces without a sign of it.
- **On GitHub's machines memory runs out first**:""")
p.write_text(s,encoding='utf-8'); print('laid')
