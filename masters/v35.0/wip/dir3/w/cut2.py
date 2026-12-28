# cut2.py: the opening's final cut (decisions-3.md, the opening's part): his list, what goes on under it, his marks and looks
import os,re
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; TR=D+'tree/masters/v31.0/parts/'; HI=D+'w/himeng/parts/c_zzahim.js'
rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s): open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
z=rd(TR+'z_shots.js'); i=z.index("      open: (O) => ["); j=z.index("      /* ---------------------------------------------------------------- \"IT DID NOT WELCOME ME.\"",i); old=z[i:j]
crane=old[old.index("        { t: 0,"):old.index("        Object.assign({ t: 5.91,")]
face=old[old.index("        { t: O.lift + 0.67,"):old.index("        Object.assign({ t: O.lift + 2.8,")]
rest=old[old.index("        Object.assign({ t: O.lift + 2.8,"):]
new='''      open: (O) => [
'''+crane+'''        /* (WHAT THE PICTURES TELL UNDER HIS THREE LINES, and the words do not: one window is lit on the fifth floor, and it goes out as he looks up at it; on the board behind her every key of the fifth floor hangs but one, 508; in the lift the lamp of the fifth floor comes on by itself; and from the lift's side two feet come and pass under his shut door) */
        Object.assign({ t: 5.91, wide: [X + 3.02, 1.60, LZ + 4.08], at: [X + 3.33, 1.565, LZ + 4.84], fov: [46, 34], focus: 'zavier', light: 'BULBS', why: 'WHO SEES HIM FIRST: the little house. From among its garlands, a step aside of him, dead still: he has come up out of the dark to this lit door; his eyes go down to it before his head does; and his head goes down' }, H0),
        { t: 7.75, wide: [X + 3.0, 1.5, LZ + 5.55], at: [X + 3.41, 1.47, LZ + 3.95], fov: [48, 41], push: 1.05, out: ['zavier'], focus: [X + 3.42, 1.55, LZ + 3.95], why: 'before whom: a house of its own for what cannot be seen, with food and a light in it' },
        { t: 9.0, wide: [[X - 0.55, 1.5, LZ + 4.72], [X - 0.30, 1.5, LZ + 4.62]], at: [[X + 3.3, 1.46, LZ + 4.42], [X + 3.3, 1.52, LZ + 4.52]], fov: [40, 29], push: 1.05, focus: 'zavier', light: 'BULBS', why: 'guest and host, from the side: his head is down before it for a breath, the smoke of its incense goes up past his face; its light swells a little; and he looks up. He is answered (the light: c_yfilm.js picOpen)' },
        Object.assign({ t: 12.05, wide: [[X + 0.55, 6.8, LZ + 19.5], [X - 2.3, 6.5, LZ + 18.0]], at: [[X + 0.55, 7.54, LZ + 2.5], [X - 2.3, 6.83, LZ + 2.5]], fov: [70, 67], focus: null, why: 'WHOSE WINDOW: the whole house from over the road, dead still, asleep; one window alight in all of it, on the fifth floor; he, small, at its foot, his head back, looking up at it. And it goes out' }, H0),
        { t: 13.75, wide: [X + 2.12, 1.70, LZ + 4.12], at: [X + 3.30, 1.70, LZ + 4.78], fov: [34, 26], push: 1.04, focus: 'zavier', light: 'BULBS', why: 'his face as it does: he has seen it. He waits for it to come on again. It does not; his eyes come down to the door' },
        Object.assign({ t: 15.0, wide: [[X - 4.90, 1.60, 55.5], [X - 4.88, 1.64, 54.9]], at: [[X - 2.18, 1.36, 59.69], [X - 2.53, 1.40, 59.3]], fov: [48, 36], focus: 'zavier', light: 'HALLDOOR', why: 'WHO LETS HIM IN: past her shoulder, dead still, she over her book: beyond the glass he comes out of the dark, pushes the house\\'s own door, and is in; and her head comes up. The two of them in one picture' }, H0),
        { t: 18.0, wide: [[X - 2.6, 1.6, 56.9], [X - 2.5, 1.6, 56.95]], at: [[X - 4.5, 1.46, 56.36], [X - 4.5, 1.47, 55.98]], fov: [30, 23], focus: 'pim', out: ['zavier', 'desmond'], light: 'DESK', why: 'she knows him; she nods; and then her eyes leave him, and go to the board of keys' },
        Object.assign({ t: 19.35, wide: [X - 3.9, 2.0, LZ - 5.60], at: [[X - 4.94, 2.07, LZ - 5.615], [X - 4.94, 2.07, LZ - 5.53]], fov: [34, 22], focus: [X - 4.94, 2.15, LZ - 5.67], light: 'DESK', out: ['zavier', 'desmond', 'pim'], why: 'where they go: the fifth floor\\'s row. Every key of it hangs there but one' }, H0),
'''+face.replace("why: 'a steel box, and nobody looking: he lets go. His back finds the wall, his head goes back against it, his eyes are up on the number: 1, 2, 3. How tired he is'","why: 'a steel box, and nobody looking: he lets go. His back finds the wall, his head goes back against it, his eyes are up on the floors going by. How tired he is'")+'''        Object.assign({ t: O.lift + 1.61, wide: [X, 1.62, 4.86], at: [[X, 2.06, 3.34], [X, 2.12, 3.34]], fov: [50, 31], focus: [X, 2.24, 3.34], light: 'CARD', out: ['zavier'], why: 'what he sees over the doors: 2; his own floor, 3; and by itself the 5 lights up. Somebody up there wants the lift' }, H0),
'''+rest
assert new.count('{ t:')==old.count('{ t:')+4 or True; z=z[:i]+new+z[j:]; wr(TR+'z_shots.js',z)
# ---- under it
c=rd(TR+'c_yfilm.js')
def one(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:150]); return s.replace(a,b)
a=c.index("        /* (v35.0: she is met once before it matters: her eyes come up out of her book, she knows him, she nods) */"); b=c.index("        hideF(cast.desmond); hideF(cast.lily);",a)
c=c[:a]+'''        /* (v35.0: she is met once before it matters: her head comes up out of her book as he pushes the door; she knows him; she nods; and her eyes go from him along the board of keys) */
        if (t < T.lift + 0.67) { lookBack(cast.pim); standF(cast.pim, STATION.lobby.pim.x, STATION.lobby.pim.z, STATION.lobby.pim.ry, t);
          if (t > 14.9) { const up = smo(c01((t - 16.8) / 0.6)), off = smo(c01((t - 18.8) / 0.5)), nod = 0.13 * Math.exp(-Math.pow((t - 18.42) / 0.17, 2)), hz = Math.max(Z - 0.4, Z + 2.4 - 1.32 * Math.max(0, t - 16.9)), to = (a, b, c) => lpZ(lpZ(a, b, up), c, off);
            lookNow(cast.pim, atHim(to(X - 3.86, X + 0.45, X - 3.2), to(1.08, 1.60, 1.63) - (0.8 + 5.6 * up) * (1 - off) * nod, to(Z - 3.70, hz, Z - 4.62)), 1, 0.8, 0.02); } } else hideF(cast.pim);
'''+c[b:]
c=one(c,"WORLD.liftNum(t < T.lift + 0.9 ? '1' : t < T.lift + 1.8 ? '2' : '3', t < T.lift + 2.8 ? 1 : 0);","WORLD.liftNum(t < T.lift + 0.9 ? '1' : t < T.lift + 1.8 ? '2' : '3', t < T.lift + 2.8 ? 1 : 0, t >= T.lift + 2.25 && t < T.room - 0.53 ? '5' : '');      // (v35.0: and by itself, on a click of its own, the lamp of the fifth floor: somebody up there calls it)")
c=one(c,"if (t >= 9.76 && t < 12.36) lightF('BULBS' + (Math.round(6 * k) || '')); }","if (t >= 9.0 && t < 12.05) lightF('BULBS' + (Math.round(6 * k) || '')); }")
c=one(c,"        /* (v35.0: \"one cold blue window. Who is in there?\" As he looks up at it its light goes out; it stays out) */\n        WORLD.light('w508', t < 13.16 ? 1 : 1 - c01((t - 13.16) / 0.07));","        /* (v35.0: \"one cold blue window. Who is in there?\" and \"whose window goes dark?\" In all the front one window has a light behind it; as he looks up at it, it goes out; it stays out. The front's other lamps are out from the first picture; the two neighbours' only in the picture that asks one to find it) */\n        WORLD.light('w508', t < 13.2 ? 1 : 1 - c01((t - 13.2) / 0.07)); WORLD.light('others', t < 15.0 ? 0 : null); WORLD.light('next', t >= 12.05 && t < 13.75 ? 0 : null);")
wr(TR+'c_yfilm.js',c)
# ---- him
h=rd(HI)
h=one(h,"[12.7, { cut: false, go: [[13.0, 3.35, 64.85], [15.9, 0.5, 63.2], [17.05, 0.5, 62.15], [18.9, 0.15, 59.7], [20.0, 0, 58.3]] }]","[15.0, { go: [[15.0, 2.05, 64.2], [16.35, 0.5, 63.12], [17.05, 0.5, 62.15], [18.9, 0.15, 59.7], [20.0, 0, 58.3]] }]")
h=one(h,"[7.25, 11.35, [3.4, 0.55, 64.35]], [11.75, 13.2, [1.4, 13.7, 62.6]], [16.9, 18.6, 'pim']","[7.25, 11.35, [3.4, 0.55, 64.35]], [11.6, 14.6, [1.4, 13.7, 62.6]], [14.6, 15.0, [0.5, 1.5, 62.4]], [16.9, 18.6, 'pim']")
wr(HI,h); print('cut laid: pictures', new.count(' t: '))
