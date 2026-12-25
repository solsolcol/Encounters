# nine faults planted in a throwaway copy of the engine: each of the mended checks must still catch its own
import sys
T=sys.argv[1]
def ed(f,P):
    s=open(T+f,encoding='utf-8').read()
    for a,b in P:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s)
ed('src/main.js',[
 ("const lay = shove.tilt * Math.sin(","const lay = 0 * shove.tilt * Math.sin("),
 ("    r.delta = evCut(r.delta);\n    kitAward(aw.stat, r.delta, EV_PRICE);","    kitAward(aw.stat, r.delta, EV_PRICE);"),
 ("const wdt = tag.last ? Math.min(0.1, Math.max(0, (now - tag.last) / 1000)) : 0;\n  tag.last = now;\n  if (!tag.live)","const wdt = tag.last ? Math.max(0, (now - tag.last) / 1000) : 0;\n  tag.last = now;\n  if (!tag.live)"),
 ("  tag.last = 0;\n    return 0;\n  }\n  const now = performance.now();","  return 0;\n  }\n  const now = performance.now();"),
 ("cl.toggle('call', !!st.call);","if (st.call) cl.add('call');"),
 ("dt = Math.min(0.1, Math.max(0, (now - cutIn.last) / 1000)); cutIn.last = now;","dt = Math.max(0, (now - cutIn.last) / 1000); cutIn.last = now;"),
 ("p = ownAnim.kind === 'dip' ? -v : v; }","p = ownAnim.kind === 'dip' ? -v : v * 0.4; }"),
 ("    if (OPT.gradeLean) {\n      const sc0","    if (OPT.gradeLean) { U.highC.value.x += 0.05;\n      const sc0"),
 ("    el.classList.add('flare');\n    if (sceneEl)","    if (sceneEl)"),
])
ed('src/vision.js',[("U.uHandsOn.value = handsOn || V.noGate ? 1 : 0;","U.uHandsOn.value = 1;")])
