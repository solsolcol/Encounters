p='wire/farm.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("    if not pick: sys.exit('no such harness: '","    net = not names or 'all' in names or 'net' in names\n    if not pick and not net: sys.exit('no such harness: '")
rep("    return out      # (through runtests.mjs:","""    if net:      # (how every chapter moves, sounds and reads, held against what is kept of it: tools/net; the chapters in lots of about a machine's few minutes, read off its own list; one still being made is left out)
        S = R / 'tools/net/stamps.json'; S = json.loads(S.read_text(encoding='utf-8')) if S.exists() else {}; m = re.search(r'const LOT = (\\[\\[.*?\\]\\])', (R / 'tools/net/net.mjs').read_text(encoding='utf-8')) if (R / 'tools/net/net.mjs').exists() else None
        if not m: say('tools/net/net.mjs names no lots: no chapter is held against what is kept of it')
        out += [('net ' + ' '.join(g), 'node tools/net/net.mjs check ' + ' '.join(g) + ' --moments', 30) for g in ([k for k in L_ if not (S.get(k) or {}).get('open')] for L_ in (json.loads(m[1].replace("'", '"')) if m else [])) if g]
    return out      # (through runtests.mjs:""")
rep("""    keep = [j for j in J if not (j[0].startswith('walk ') and j[0][5:] not in own) and j[0].split()[0] not in ('fixture', 'hud')]""","""    keep = [j for j in J if not (j[0].startswith('walk ') and j[0][5:] not in own) and not (j[0].startswith('net ') and not set(j[0].split()[1:]) & set(own)) and j[0].split()[0] not in ('fixture', 'hud')]""")
rep("(the other chapters\\' walks, the engine\\'s test","(the other chapters\\' walks and their nets, the engine\\'s test")
open(p,'w',encoding='utf-8').write(s)
p='wire/plan.mjs'; s=open(p,encoding='utf-8').read()
rep("still = new Set(S.map(j => j.name).filter(n => /^walk /.test(n) && !K.includes(n.slice(5))));","still = new Set(S.map(j => j.name).filter(n => /^(walk|net) /.test(n) && !n.split(' ').slice(1).some(k => K.includes(k))));")
rep("${still.size} walks are as they were`","${still.size} walks and nets are as they were`")
open(p,'w',encoding='utf-8').write(s)
p='wire/card.py'; s=open(p,encoding='utf-8').read()
rep("git sparse-checkout set --no-cone /tools/farm/ /build.py /runtests.mjs /walktest.mjs /hudtest.mjs &&","git sparse-checkout set --no-cone /tools/farm/ /tools/net/net.mjs /tools/net/stamps.json /build.py /runtests.mjs /walktest.mjs /hudtest.mjs &&")
open(p,'w',encoding='utf-8').write(s); print('ok')
