import re, pathlib
p=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-farm/inv/places.py'); s=p.read_text(encoding='utf-8')
L=[l for l in s.split('\n') if l.startswith('FILM = re.compile(')]; assert len(L)==1
s=s.replace(L[0], r"""FILM = re.compile(r'(?<!--check )(?:(?<=^)|(?<=[\\s=;&|(]))(?:tools/gpu|farm-with)/(?:rec|recany|hsame)\\.mjs\\b')      # (what makes a moving film, or holds pictures against one another to the last digit: it needs the card. Stills are drawn on GitHub, whose files come home by themselves)""")
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep(" or FILM.search(own_scripts(o)):", ":")
i=s.index("def own_scripts(o):"); j=s.index("def weigh(jobs, k, before=0):"); assert 0<j-i<600, j-i; print('taken out:', s[i:j].strip()[:120]); s=s[:i]+s[j:]
rep("# ---- the ask itself\n", '''# ---- (the engine's test asks by itself where it would go)
rep(F, """and not o.get('quiet') and place(o) == 'github':""", """and not o.get('quiet') and not (CARD2.exists() and not json.loads(CARD2.read_text()).get('held')):""")
# ---- the ask itself
''')
rep("(rec, recany, hsame) go to the films' lane on the first rented machine,", "(tools/gpu/rec.mjs, recany.mjs, hsame.mjs) go to the films' lane on the first rented machine (a script of your own that films: --on card1),")
p.write_text(s,encoding='utf-8'); print('changed')
