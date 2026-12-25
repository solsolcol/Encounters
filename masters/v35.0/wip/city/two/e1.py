# e1.py : the vehicles' edits in b_world.js and b_worldx_life.js (unique strings only)
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tree/masters/v33.0/parts/'
def ed(f,pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: raise SystemExit(f'{f}: {n} times: {a[:110]}')
        s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s); print(f,len(pairs),'edits')
ed('b_world.js',[
 # the traffic: each vehicle dressed as its model lands (its wheels, its glass, its driver: b_worldy_near.js)
 ("done: (m) => m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.setRGB(R.tint[0], R.tint[1], R.tint[2]); }) });",
  "near: true, done: (m) => carDress(R, m) });      // (near: the bus's and the tuk-tuks' own bodies always, with their lighter lists: their far files' paint is torn along its seams, which a passing one showed)"),
 ("      mats.push(mH, mT, mB);\n", "      mats.push(mH, mT, mB); streetTraffic.beam = mB;\n"),
 ("      in the wet road (WET.cars)", "      in the wet road (WET.cars)") if False else
 ("in front of the lens, over the stopped taxi, as the shot cuts to the desk (build 129's first cut had it cross at the\n       shot's start, over the taxi turning in). Their glass is painted dark, as the taxi's: nobody is seen inside them */",
  "in front of the lens, over the stopped taxi, as the shot cuts to the desk (build 129's first cut had it cross at the\n       shot's start, over the taxi turning in). Near the lens their painted glass is looked through, and each has its driver (carDress, b_worldy_near.js) */"),
 ("      for (const R of TRAF55) { if (!R.g.visible) continue;\n        const k = face(R.dir, 0, R.g.position.x, R.g.position.z);",
  "      for (const R of TRAF55) { if (!R.g.visible) continue; carNear(R, E);\n        const k = face(R.dir, 0, R.g.position.x, R.g.position.z);"),
 ("        R.mh.opacity = 0.06 + 0.94 * Math.pow(Math.max(0, k), 0.7); R.mt.opacity = 0.75 * (0.2 + 0.8 * Math.pow(Math.max(0, -k), 0.5)); }",
  "        R.mh.opacity = (0.06 + 0.94 * Math.pow(Math.max(0, k), 0.7)) * carLamp(R, 'head'); R.mt.opacity = 0.75 * (0.2 + 0.8 * Math.pow(Math.max(0, -k), 0.5)) * carLamp(R, 'tail'); }"),
 ("        const zl = LANE55[R.lane] + (R.dz || 0);\n", "        const zl = LANE55[R.lane] + (R.dz || 0); R.spin = R.jam ? c01((1 - J.k) * 2.5) : 1;                // (its wheels run, or stand in the jam)\n"),
 ("          WET.cars.push({ x: tx, y: GY_ROAD + R.lamp + 0.1, z: zl + sd, w: 0.36, c: 0xff3020, k: 0.5, f: [-R.dir, 0], own: true }); }\n      }\n    }",
  "          WET.cars.push({ x: tx, y: GY_ROAD + R.lamp + 0.1, z: zl + sd, w: 0.36, c: 0xff3020, k: 0.5, f: [-R.dir, 0], own: true }); }\n      }\n      carShade();\n    }"),
 ("place('kerbTuk' + i, 'w55tuk', LOB.x + px, GY_ROAD, zNear + 0.6, Math.PI + a, { parent: gLs, h: 1.85 });", "place('kerbTuk' + i, 'w55tuk', LOB.x + px, GY_ROAD, zNear + 0.6, Math.PI + a, { parent: gLs, h: 1.85, near: true });"),
 # who is out by night only
 ("        if (!X.ready || PPL55.t == null) { X.on = false; X.g.visible = false; continue; }", "        if (!X.ready || PPL55.t == null || (X.night && dayW)) { X.on = false; X.g.visible = false; continue; }      // (`night`: gone home by the morning)"),
 ("ROOM55.k.value = on ? M.room : upW ? ROOM55.up : 1;", "nearDay(on); ROOM55.k.value = on ? M.room : upW ? ROOM55.up : 1;"),
])
ed('b_worldx_life.js',[
 ("      add('deve', -5, F + 0.6, Math.PI - 0.8, I, forest, grey); add('devc', -92.6,", "      add('deve', -5, F + 0.6, Math.PI - 0.8, I, forest, grey); R[R.length - 1].night = true;      // (she is looking for a taxi near midnight: by the endings' mornings she is home, and hers was the head that sat on every car's roof as it went by)\n      add('devc', -92.6,"),
])
