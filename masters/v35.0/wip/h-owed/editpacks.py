import subprocess,os
K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/'; f='build.py'
s=subprocess.run(['git','-C','/home/user/Encounters','show','HEAD:'+f],capture_output=True,text=True,check=True).stdout; t=s
def rep(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:100]); t=t.replace(a,b)
rep("""    if KEPT.get(key) == now and out.exists(): return out.stat().st_size
""","""    PACKED.append((out, names, folder, ext))
    if out.exists() and KEPT.get(key) == [now, print_of(out)]: return out.stat().st_size      # (kept: the very file that was written with these sounds, by its own size, moment and number; never the memory alone, which a copy of the project had written for a pack of ITS own: below)
""")
rep("""    KEPT[key] = now
    return out.stat().st_size
""","""    KEPT[key] = [now, print_of(out)]
    return out.stat().st_size


# WHAT A PACK HOLDS IS READ BACK FROM THE PACK ITSELF, and one that does not hold what it should stops the build. (24 Dec 2026: the finale's 28 newest sounds, every footstep and every breath between the lines, were in no pack on the live site from
# build 186 on, with every check green: a copy of the project made with hard links shared this build's memory of what it had packed, but not the packs)
PACKED = []
def packs_hold():
    for out, names, folder, ext in PACKED:
        with open(out, 'rb') as f: h = f.read(8); ix = json.loads(f.read(int.from_bytes(h[4:8], 'little'))) if h[:4] == b'MZP1' else {}
        bad = sorted(set(names) ^ set(ix)) + [n for n in names if n in ix and ix[n][1] != (folder / f'{n}{ext}').stat().st_size]
        assert not bad, f'{out.name} does not hold what it should ({len(bad)}): {", ".join(bad[:40])}'
""")
rep("""    print(f'    {_k}: {len(PACK_OF[_k])} sounds ({_m} KB mp3 / {_o} KB opus)')
""","""    print(f'    {_k}: {len(PACK_OF[_k])} sounds ({_m} KB mp3 / {_o} KB opus)')
packs_hold()
""")
rep("""KEPT_AT.parent.mkdir(parents=True, exist_ok=True); KEPT_AT.write_text(json.dumps(KEPT))
""","""KEPT_AT.parent.mkdir(parents=True, exist_ok=True); _kept = KEPT_AT.with_suffix('.new'); _kept.write_text(json.dumps(KEPT)); os.replace(_kept, KEPT_AT)      # (a file of its own: written INTO the old one it changed the memory of every copy of the project that shares it by a hard link)
""")
for d,x in (('a',s),('b',t)):
    p=K+'pk/'+d+'/'+f; os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf-8').write(x)
