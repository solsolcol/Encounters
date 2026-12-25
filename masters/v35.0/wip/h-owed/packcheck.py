# packcheck.py · every sound pack of the LIVE site against what the project says it must hold: names missing, names too many, a sound of another length
import re,json,pathlib,subprocess,base64,concurrent.futures as cf
d=pathlib.Path('/home/user/Encounters'); D=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/live'); src=(d/'src/main.js').read_text(); chapters={p.stem:p.read_text() for p in sorted((d/'src/chapters').rglob('*.js'))}
ns={}; b=(d/'build.py').read_text(); i=b.index("def _brace_span"); 
a0=b.index("# ------------------------------------------------------------ the sound packs"); a1=b.index("_missing = [n for n in SOUNDS if not (opus_dir")
exec("import re,pathlib\nd=pathlib.Path('/home/user/Encounters')\n",ns); ns.update(src=src,chapters=chapters); exec(b[a0:a1],ns); PACK=dict(ns['PACK_OF']); PACK['']=ns['SHARED_SOUNDS']
SITE='https://masterz-encounters-game.netlify.app/'; page=subprocess.run(['curl','-sS','-m','60','--compressed',SITE],capture_output=True,text=True).stdout; gj=re.findall(r'assets/game\.[0-9a-f]+\.js',page)[0]; g=subprocess.run(['curl','-sS','-m','90','--compressed',SITE+gj],capture_output=True,text=True).stdout
print('live:',gj,'| finale',re.findall(r'assets/e5c5\.[0-9a-f]+\.js',page)[:1],'|',re.findall(r'BUILD\w*\s*[=:]\s*["\']?(\d{3})',page+g)[:2] or re.findall(r'build (\d{3})',page+g)[:2]); names=set(re.findall(r'assets/((?:opuspack|audiopack)[_a-z0-9]*\.[0-9a-f]+\.bin)',g))
for x in re.findall(r'["\'`]([A-Za-z0-9+/]{2000,}={0,2})["\'`]',g):
    try: names|=set(re.findall(r'assets/((?:opuspack|audiopack)[_a-z0-9]*\.[0-9a-f]+\.bin)',base64.b64decode(x).decode()))
    except Exception: pass
def head(f):
    n=65536
    while 1:
        b=subprocess.run(['curl','-sS','-m','60','-r','0-%d'%n,'https://masterz-encounters-game.netlify.app/assets/'+f],capture_output=True).stdout; L=int.from_bytes(b[4:8],'little')
        if b[:4]!=b'MZP1': return f,None
        if len(b)>=8+L: return f,json.loads(b[8:8+L])
        n=L+16
tot=0
with cf.ThreadPoolExecutor(8) as ex:
    for f,J in sorted(ex.map(head,sorted(names))):
        m=re.match(r'(opus|audio)pack_?([a-z0-9]*)\.',f); k=m[2]; folder,ext=(('audio-opus','.ogg') if m[1]=='opus' else ('audio','.mp3')); want=PACK.get(k)
        if J is None or want is None: print(f,'NOT READ',k); continue
        miss=[n for n in want if n not in J]; more=[n for n in J if n not in want]; other=[n for n in want if n in J and J[n][1]!=(d/'assets'/folder/(n+ext)).stat().st_size]; tot+=1
        if miss or more or other: print(f,'holds',len(J),'of',len(want),'| MISSING',len(miss),miss[:60],'| not wanted',more[:8],'| other bytes',other[:20])
print(tot,'packs read of',len(names))
