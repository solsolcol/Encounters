#!/bin/bash
# mkdbg.sh : the engine with every stage of a body's laying writing down where the left ball and the left hip joint are (X.dbg), into distd
cd /root/pla; . env.sh; cp tree/src/people/index.mjs /root/pla/out/index.keep.mjs
python3 - <<'P'
p='/root/pla/tree/src/people/index.mjs'; s=open(p).read()
a="X.did = false; rushes(X, d, c); held(X, d, c); softly(X, d, c); turned(X, d, c); if"; assert s.count(a)==1
D="{ X.dbg = []; } const dbg = (w) => { X.group.updateMatrixWorld(true); const e = X.leg[0].toe.matrixWorld.elements, h = X.leg[0].up.matrixWorld.elements; X.dbg.push(w + ' ' + e[12].toFixed(3) + ' ' + e[14].toFixed(3) + ' h ' + h[12].toFixed(3) + ' ' + h[14].toFixed(3)); }; "
s=s.replace(a,D+"X.did = false; dbg('raw'); rushes(X, d, c); dbg('rush'); held(X, d, c); dbg('held'); softly(X, d, c); dbg('soft'); turned(X, d, c); dbg('turn'); if")
b="paced(X, d, c); if (X.o.ease"; assert s.count(b)==1; s=s.replace(b,"paced(X, d, c); dbg('paced'); if (X.o.ease")
b="lead(X, d, c); if (X.o.seat"; assert s.count(b)==1; s=s.replace(b,"dbg('ease'); lead(X, d, c); dbg('lead'); if (X.o.seat")
b="else stands(X, d, c, cam); if (X.k < 1"; assert s.count(b)==1; s=s.replace(b,"else { dbg('bfeet'); stands(X, d, c, cam); dbg('feet'); } if (X.k < 1")
b="told: (X) => X.group ? { arms"; assert s.count(b)==1; s=s.replace(b,"told: (X) => X.group ? { dbg: X.dbg, arms")
open(p,'w').write(s)
P
./mk.sh | tail -n 1; cp out/game.js out/game.dbg.js; cp out/index.keep.mjs tree/src/people/index.mjs; ./mk.sh | tail -n 1; cp out/game.js out/game.good.js; cp out/game.dbg.js out/game.js; python3 mkd.py; cp out/game.good.js out/game.js
