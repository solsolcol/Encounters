import json, hashlib, subprocess
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
p=T+'tools/chapterparts.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("""    was = A.versions(C['out']); mine = not (was and A.blob(have) in was)
    if mine and not sure:
""","""    was = A.versions(C['out'])
    if C.get('ahead') and not sure: A.die('%s: its parts are ahead of the file (%s): a change to it goes into the parts by hand as well, and the file\\'s new sha1 into `ahead` (%s)' % (key, C['ahead']['why'], A.rel(C['told'])))
    if not was and not sure: A.die('%s: git cannot say here whether its parts were changed too: if %s is the one that is right, take %s --sure' % (key, name, key))
    if was and A.blob(have) not in was and not sure:
""")
open(p,'w',encoding='utf-8').write(s)
b=subprocess.run(['git','show','HEAD:src/chapters/e5/e5c2.js'],cwd='/home/user/Encounters',capture_output=True).stdout; h=hashlib.sha1(b).hexdigest(); print(h)
p=T+'masters/v30.0/chapter.json'; t=open(p,encoding='utf-8').read(); J=json.loads(t); assert 'ahead' not in J
a=' "old": "masters/v30.0/assemble.py",\n'; assert t.count(a)==1
t=t.replace(a,a+' "ahead": {\n  "why": "Darren\'s moving face, begun and set aside on 24 Dec 2026 (R180, commit bcf2597a): not in the game yet",\n  "file": "%s"\n },\n'%h); json.loads(t); open(p,'w',encoding='utf-8').write(t); print(t[:420])
