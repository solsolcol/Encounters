import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('c_ymorning.js',[("        journeyF(P, t >= later && W.out ? W.out[n] : W.in[n], t); });\n      morningPour(k, T, t);","        journeyF(P, t >= later && W.out ? W.out[n] : W.in[n], t); });\n      morningLooks(k, T, t);\n      morningPour(k, T, t);")])
edit('c_yhome.js',[("    function villageF(k, T, t) {","""    /* AT HIS DOOR, AND IN HIS ROOM (28 Dec 2026, DIR: a lens that sees them all saw faces that looked at nobody). A, the fever: the boy looks at the ground before his own feet the whole of his aunt's line; at "Come in. Ryan," his face comes up, for as long as it takes to be asked; she looks at him she has come to, and once round at the boy as she says it. The last time at the same
       door he stands straight AND LOOKS AT HIM, and holds it: the first time in the chapter he has looked anybody in the eyes (MAIN's decision over five readers: "they leave looking as they came: did it work?") */
    const himHead = () => headNow('zavier') || [yaw.position.x, yaw.position.y, yaw.position.z];
    function morningLooks(k, T, t) {
      const H = himHead();
      if (k === 'A') { const down = [296.44, 0.2, -2.1];
        if (t < T.altar) { lookIn('ryan', down, t, T.morning - 2, T.zv54A7 + 0.35, 0.7, 0.1, 0.9); lookIn('ryan', H, t, T.zv54A7 + 0.45, T.zv54A7 + 2.0, 0.9, 0.8, 0.7); lookIn('ryan', H, t, T.ry54A3 - 0.7, T.altar + 1, 0.85);
          lookIn('lily', H, t, T.morning - 2, T.ly54A2 + 2.3, 0.85, 0.1, 0.7); lookIn('lily', 'ryan', t, T.ly54A2 + 2.35, T.ly54A2 + 4.3, 0.95, 0.6, 0.8); lookIn('lily', H, t, T.ly54A2 + 4.4, T.zv54A7 + 1.7, 0.85); lookIn('lily', H, t, T.ry54A3 - 0.2, T.altar + 1, 0.85); }
        if (t >= T.later) { lookIn('ryan', H, t, T.later - 2, T.ly54A3 + 1.75, 0.95, 0.1, 0.9); lookIn('lily', H, t, T.later - 2, T.ly54A3 + 1.2, 0.9, 0.1, 0.6); lookIn('lily', 'ryan', t, T.ly54A3 + 1.25, T.ly54A3 + 2.4, 0.95, 0.5, 0.6); } }
      looksLay();
    }
    function villageF(k, T, t) {""")])
edit('z_shots.js',[
 ("        { t: T.ly54A2 - 0.2, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.5], cut: 'chest', focus: 'lily', rack: [[2.7, 'ryan'], [5.2, 'lily']], why: 'her worry before, his fever behind it' },",
  "        { t: T.ly54A2 - 0.2, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.5], cut: 'chest', focus: 'lily', rack: [[2.7, 'ryan'], [4.9, 'lily'], [T.zv54A7 - T.ly54A2 + 0.65, 'ryan']], why: 'ONE PICTURE, from his own door, over the whole of it: her worry before, his fever behind it, his eyes on the ground; and at \"Come in. Ryan,\" his face comes up' },"),
 ("        { t: T.zv54A7 - 0.2, wide: [[297.0, 1.5, 0.8], [297.2, 1.5, 0.9]], at: [[296.22, 1.3, -2.9], [296.4, 1.3, -2.2]], fov: [46, 34], to: { at: [[297.2, 1.28, -1.9], [296.85, 1.3, -1.9]] }, starts: 1.2, ends: 4.4,",
  "        { t: T.zv54A7 + 1.6, wide: [[297.0, 1.5, 0.8], [297.2, 1.5, 0.9]], at: [[296.22, 1.3, -2.9], [296.4, 1.3, -2.2]], fov: [46, 34], to: { at: [[297.2, 1.28, -1.9], [296.85, 1.3, -1.9]] }, starts: 0.1, ends: 2.7,"),
])
