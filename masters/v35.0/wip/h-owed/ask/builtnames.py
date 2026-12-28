# every sound a chapter's code can ask for by a name it BUILDS ('zv53h' + n, `u54${x}`), and every one it names whole: is each in that chapter's own pack or the shared one?
import re,pathlib
d=pathlib.Path('/home/user/Encounters'); src=(d/'src/main.js').read_text(); chapters={p.stem:p.read_text() for p in sorted((d/'src/chapters').rglob('*.js'))}
b=(d/'build.py').read_text(); ns={}; a0=b.index("# ------------------------------------------------------------ the sound packs"); a1=b.index("_missing = [n for n in SOUNDS if not (opus_dir")
exec("import re,pathlib\nd=pathlib.Path('/home/user/Encounters')\n",ns); ns.update(src=src,chapters=chapters); exec(b[a0:a1],ns); PACK=ns['PACK_OF']; SH=set(ns['SHARED_SOUNDS']); S=ns['SOUNDS']
owner={n:k for k,v in PACK.items() for n in v}; K=ns['KIND_SAMPLE']; bad=0; seen=0
for k,t in chapters.items():
    own=set(PACK.get(k,[])); ask={}
    for m in re.finditer(r"'([a-z][a-z0-9_]{2,})'\s*\+|`([a-z][a-z0-9_]{2,})\$\{",t):
        p=m[1] or m[2]
        for n in S:
            if n.startswith(p) and n!=p: ask.setdefault(n,p)
    for n,p in ask.items():
        seen+=1
        if n not in own and n not in SH and len(p)>=4: bad+=1; print(k,'can build',n,'from',repr(p),'which is in the pack of',owner.get(n))
    for q in set(re.findall(r"'([a-z][a-z0-9_]{2,})'",t)):
        for n in {q,K.get(q)}:
            if n in owner and owner[n]!=k: bad+=1; print(k,'names',q,'->',n,'in the pack of',owner[n])
print(seen,'built names looked at in',len(chapters),'chapters;',bad,'in another chapter\'s pack alone')
eng=set(re.findall(r"'([a-z][a-z0-9_]{2,})'",src)); prefix=[(m[1] or m[2]) for m in re.finditer(r"'([a-z][a-z0-9_]{2,})'\s*\+|`([a-z][a-z0-9_]{2,})\$\{",src)]; print('the engine builds names from:',sorted({p for p in prefix if any(n.startswith(p) and n!=p for n in S)}))
