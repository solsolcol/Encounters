D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/'
s=open(D+'w/m.out',encoding='utf-8').read()
i=s.index('<<<<<<<'); m=s.index('=======\n',i); j=s.index('>>>>>>>'); j=s.index('\n',j)+1
mine=s[s.index('\n',i)+1:m]
def one(a,b):
    global mine
    assert mine.count(a)==1,(mine.count(a),a[:70]); mine=mine.replace(a,b)
one("const LK = [], SEG = C.seg || (() => F1.seg);      // (`seg`: which shot stands now: another one is a cut)\n",
    "const LK = [], LAY = !GP && window.__enc && window.__enc.peopleLay, SEG = C.seg || (() => F1.seg);      // (`seg`: which shot stands now: another one is a cut. `LAY`: what a chapter has asked of ctx.lib.people is read as the picture has it, and taken off before the film goes on: seam 112; where the game itself plays the film it lays them itself)\n")
one("const one = (t) => { X.frame(t); const sg = SEG(),","const one = (t) => { X.frame(t); if (LAY) LAY({ film: true, id: { open: 'intro', opening: 'intro', endAhold: 'endA' }[NAME] || NAME, t });\n    const sg = SEG(),")
one("if (OPT.cars !== false) carsAt(t); }\n  };\n","if (OPT.cars !== false) carsAt(t); }\n    if (LAY) window.__enc.peopleOff();\n  };\n")
s=s[:i]+mine+s[j:]
a="  if (GP) return (async () => { for (let t; (t = await GP.step()) != null;) { if (!GP.drawn) continue; one(t); i++; } return rest(); })();\n"
assert s.count(a)==1
s=s.replace(a,"  if (GP) return (async () => { while (await GP.step((t) => { one(t); i++; })); return rest(); })();      // (each picture read in the very moment it would be drawn: whatever is laid on the lens or on a body for that picture alone is in it)\n")
assert '<<<<' not in s and '>>>>>>>' not in s
open(D+'tree/tools/filmcheck/page.js','w',encoding='utf-8').write(s)
p=D+'tree/tools/filmcheck/play.js'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("""     await step()                     one picture: the film's own second, or null when it is over. After it `drawn` says whether anybody saw it (under the full black nothing is drawn), `lens` where the camera stood as it was DRAWN ([x, y, z, fx, fy, fz, degrees, roll]: a hand laid on it, a shake and a breath are in it), `seg` which shot it is
""","""     await step(read)                 one picture; false when the film is over. read(t), t the film's own second, is called IN THE VERY MOMENT THE PICTURE WOULD BE DRAWN, with whatever the engine lays on the lens and on the bodies for that picture alone (an operator's hand, ctx.lib.people) and takes off after it; not at all for a picture
                                      nobody sees (under the full black). Then `lens` is where the camera stands ([x, y, z, fx, fy, fz, degrees, roll]) and `seg` which shot it is
""")
i=s.index("    async step() { Y.n++;"); j=s.index("    /* whether anything of somebody is drawn at all"); 
s=s[:i]+"""    async step(read) { Y.n++; if (!E().cine.active()) return false; if (pending()) await landed(); READ = read; BAD = null; L = null; go(1000 / FPS); READ = null; if (!L) Y.drawn = false; if (BAD) throw BAD; await tick(); return E().cine.active(); },
"""+s[j:]
rep("let K = null, L = null; const MIX","let K = null, L = null, READ = null, BAD = null; const MIX")
rep("""if (K && s === K.scene && c === K.camera && !L) { const m = c.matrixWorld.elements; L = [m[12], m[13], m[14], -m[8], -m[9], -m[10], c.fov, Math.atan2(m[1], m[5]) * 57.2958]; } };
""","""if (K && s === K.scene && c === K.camera && !L) { const m = c.matrixWorld.elements; L = [m[12], m[13], m[14], -m[8], -m[9], -m[10], c.fov, Math.atan2(m[1], m[5]) * 57.2958]; if (READ) picture(); } };
""")
rep("""  const say = (x) => { throw new Error(x); };
""","""  const say = (x) => { throw new Error(x); };
  /* the picture that is being drawn. A CUT, by the engine's own rule (src/films/over.mjs): the lens further on than it could have gone by itself in a thirtieth of a second; and what comes up out of the black is another shot */
  const picture = () => { if (!E().cine.active()) return; const f = document.getElementById('cineFade'), o = f ? +(f.style.opacity || 0) : 0; if (o >= 0.92) { Y.drawn = false; return; } const w = Y.lens, l = L, v = E().evState && E().evState(); Y.t = E().cine.t(); Y.wait = !!(v && v.done !== true); Y.zoom = 0;
    if (w && !Y.drawn) Y.seg++; else if (w) { const dp = Math.hypot(l[0] - w[0], l[1] - w[1], l[2] - w[2]), da = Math.acos(Math.max(-1, Math.min(1, l[3] * w[3] + l[4] * w[4] + l[5] * w[5]))) * 57.2958, df = Math.abs(l[6] - w[6]), g = 1 / FPS; if (dp > 0.12 + 9 * g || da > 4 + 200 * g || df > 2 + 60 * g) { Y.seg++; Y.cuts.push(+Y.t.toFixed(3)); if (dp < 0.06 && da < 2) Y.zoom = df; } }
    Y.drawn = true; Y.lens = l; try { READ(Y.t); } catch (e) { BAD = e; } };
""")
open(p,'w',encoding='utf-8').write(s); print('ok')
