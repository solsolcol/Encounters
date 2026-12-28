# ENDING A IS A WALK (MAIN, 28 Dec 2026, a stranger: "nine pictures of people standing"): they set off as Desmond says "Come, come.", he and the boy two seconds after them; "Brother. What was it?" and "Walk first." are said walking. No word's second moves
import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('y_endings.js',[
 ("['ry54A6', 0.5], ['zv54A12', 1.4], ['@later'], [1.2], ['ry54A7', 0.3], ['ly54A3', 1.0], ['zv54A13', 0.9], ['zv54A14', 1.0], ['@black']]);\n                T.end = T.black + 1.8; return T; })(),",
  "['ry54A6', 0.5], ['zv54A12', 1.4], ['@later'], [1.2], ['ry54A7', 0.3], ['ly54A3', 1.0], ['zv54A13', 0.9], ['zv54A14', 1.0], ['@black']]);\n                /* (28 Dec 2026, a stranger of nine pictures of it: \"people standing\": \"Just walk\" is what this ending is called. They set off as Desmond says \"Come, come.\" (`sets`), he and the boy two seconds after them (`walk`); the light of the road from the picture's own cut (`light`); every word where it was) */\n                T.sets = T.ds54A1 + 0.5; T.walk = T.ds54A1 + 2.47; T.light = T.ds54A1 - 0.12;\n                T.end = T.black + 1.8; return T; })(),"),
])
edit('c_yfilm.js',[
 ("      const rest = picEnd('A', T, true);\n      for (const K of rest.keys) if (K.t >= T.walk) keys.push(K);","      const rest = picEnd('A', T, true);\n      for (let i = keys.length - 1; i >= 0; i--) if (keys[i].t >= T.walk - 0.005) keys.splice(i, 1);      // (from here his eyes walk: picEnd's)\n      for (const K of rest.keys) if (K.t >= T.walk) keys.push(K);"),
 ("const tGo = T.zv54A3 + 0.35, TL = STATION.turn.line,","const tGo = T.sets != null ? T.sets : T.zv54A3 + 0.35, TL = STATION.turn.line,"),
 ("journeyF(cast[n], LW[n], t); homeLooks(t, tGo); homeBoy('A', T, t); morningOff(); }","journeyF(cast[n], LW[n], t); homeLooks(t, tGo, T); homeBoy('A', T, t); morningOff(); }"),
 ("function homeLooks(t, t0) { overShoulder(cast.lily, t, t0 + 4.3, 1.4, 1); overShoulder(cast.jason, t, t0 + 5.6, 1.1, 1, 3.4); }","function homeLooks(t, t0, T) { overShoulder(cast.lily, t, t0 + 4.3, 1.4, 1); if (T && T.js54A1 != null) { overShoulder(cast.jason, t, T.js54A1 - 0.35, 2.7, 1, 1.65); overShoulder(cast.jason, t, T.zv54A4 + 3.2, 1.1, 1, 3.4); } else overShoulder(cast.jason, t, t0 + 5.6, 1.1, 1, 3.4); }"),
 ("if (T.walk != null) looks.push([T.walk, 'ROAD']);","if (T.walk != null) looks.push([T.light != null ? T.light : T.walk, 'ROAD']);"),
])
