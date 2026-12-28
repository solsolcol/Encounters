# p13.py: e4c4: an ending takes a held take up where play left it and is, three seconds on, the very film it always was
R='/tmp/claude-0/s/917798009212/scratchpad/ag/move/tree/masters/v27.0/parts/'; f='c_ufilm.js'; s=open(R+f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
rep("       holdOn: play's hold begun where the film left the take, going the way it went; leftAt: how far into that swing play is as an ending begins (seconds, added to the film's clock) */",
    "       holdOn: play's hold begun where the film left the take, going the way it went; leftAt: how far into that swing play is as an ending begins (seconds); goOn: that much added to the film's clock and given back over its first three seconds, so from there on every ending is the one film it is */")
rep("    const leftAt = (P, name, secs) => (P && P.ready && P.cur === name && P.win && P.win[name] ? P.clock % secs : 0);\n",
    "    const leftAt = (P, name, secs) => (P && P.ready && P.cur === name && P.win && P.win[name] ? P.clock % secs : 0);\n    const goOn = (t, left) => t + left * (1 - smo(c01(t / 3)));\n")
rep("pingOf(t + FM.onA, 8.2, 1.5, 3.2)","pingOf(goOn(t, FM.onA), 8.2, 1.5, 3.2)",3)
rep("pingOf(t + FM.onO, 2.6, 1.6, 2.4)","pingOf(goOn(t, FM.onO), 2.6, 1.6, 2.4)")
open(R+f,'w',encoding='utf-8').write(s); print('laid')
