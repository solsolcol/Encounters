import re
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/edits/'
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:110]); s=s.replace(a,b)
    open(P+f,'w',encoding='utf-8').write(s)
# (2) e4c4: an ending keeps the whole bodies it is entered with
ed('e4c4-bodies.py',[
("Where Spirit Vision's wave has reached them they are the lighter ones as they were:\n         the negative is drawn from a body's own folds, and the full one's break it into patches */",
 "Where Spirit Vision's wave has reached them they are the lighter ones as they were:\n         the negative is drawn from a body's own folds, and the full one's break it into patches. An ending is entered from play, where he stands beside them, and kept their full bodies to its last picture: so it does still (FM.whole) */"),
("if (r > 0.01 && r > Math.hypot(P.group.position.x - _ffv.x, P.group.position.z - _ffv.z) - 0.35) P.force = 1; }",
 "if (FM.whole) P.force = P.lv[0] ? 0 : 1; else if (r > 0.01 && r > Math.hypot(P.group.position.x - _ffv.x, P.group.position.z - _ffv.z) - 0.35) P.force = 1; }"),
("        peopleLevels(); for (const [P, f] of keep) P.force = f; }\n\"\"\"),\n]",
 "        peopleLevels(); for (const [P, f] of keep) P.force = f; }\n\"\"\"),\n('c_ufilm.js', \"        FM.once = new Set(); FM.key = k;\\n\", \"        FM.once = new Set(); FM.key = k; FM.whole = true;\\n\"),\n('c_ufilm.js', \"    FILMS.trance = {\\n      begin(api) {\\n\", \"    FILMS.trance = {\\n      begin(api) {\\n        FM.whole = false;\\n\"),\n('c_ufilm.js', \"    FILMS.lost = {\\n      begin(api) {\\n\", \"    FILMS.lost = {\\n      begin(api) {\\n        FM.whole = false;\\n\"),\n('c_ufilm.js', \"    FILMS.open = {\\n      begin(api) {\\n\", \"    FILMS.open = {\\n      begin(api) {\\n        FM.whole = false;\\n\"),\n]"),
])
# (5) an anchor that is not there says so
PUT = lambda ch, who: "const put = (s, at, add) => { if (!s.includes(at)) console.warn('%s: %s has no place in this shader', at); return s.replace(at, add); };\n" % (ch, who)
for f, ch, who in (('e4c4-light.py','e4c4','her lamp\\\\\'s light'),('e4c4-walls.py','e4c4','the room\\\\\'s lamp light'),('e4c5-room.py','e4c5','the window\\\\\'s light on him')):
    s=open(P+f,encoding='utf-8').read(); n=0
    out=[]
    for line in s.split('\n'):
        m=re.match(r"^(\s*)sh\.vertexShader = sh\.vertexShader\.replace\((.*)\)\.replace\((.*)\);$",line)
        if m:
            out.append(m[1]+PUT(ch,who).rstrip('\n')); out.append(f"{m[1]}sh.vertexShader = put(put(sh.vertexShader, {m[2]}), {m[3]});"); n+=1; continue
        out.append(line)
    s='\n'.join(out); open(P+f,'w',encoding='utf-8').write(s); print(f,'vertex',n)
