# openworld.py: what the opening's cut asks of the place (tree2/ only, over the newest tip): HOTEL's window that really goes dark (window.diff, its parts), every other lamp of the front out while a film asks, the lamp of a floor somebody calls the lift to, its click; the lids' guard for a chapter that carries no film light
import re,os,subprocess
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; O=D+'tree2/'; P=O+'masters/v31.0/parts/'; PX=D+'w/px/'
rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s): open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
def one(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:160]); return s.replace(a,b)
w=open(D+'../hotel/OUT/window.diff',encoding='utf-8').read(); k=w.index('diff --git a/src/chapters'); open(D+'w/hw.patch','w',encoding='utf-8').write(w[:k])
r=subprocess.run(['patch','-s','-p1','--no-backup-if-mismatch','-i',D+'w/hw.patch'],capture_output=True,text=True,cwd=O); print("hotel's window",r.returncode,(r.stdout+r.stderr)[:200]); assert r.returncode==0
s=rd(P+'b_worlds_street.js')
s=one(s,"curtains508(px, py, zb);\n    }","curtains508(px, py, zb); darkPanes(X, px, py, zb);\n    }")
s=one(s,"    /* 508'S WINDOW WITH ITS LAMP OUT","""    /* EVERY OTHER WINDOW WITH ITS LAMP OUT (v35.0, z_shots.js: the opening asks the eye to find ONE lit window in the whole front, and to see it go out; "whose window goes dark?" was asked of a front with six of them alight, and of its neighbours' besides): the same panes out of the same pictures hung before the lit ones, with nothing
       burning behind them. Drawn only while a film asks: WORLD.light('others', 0) the hotel's own, WORLD.light('next', 0) the houses' either side */
    const DARK53 = { others: [], next: [] };
    function darkPanes(X, px, py, zb) {
      const hang = (which, key, k, c, quads) => { const m = facadeMat(key, { k }); m.vertexColors = true; faceHook(m, k, 'unlit'); const P = [], U = [], C = [], I = [], g = new THREE.BufferGeometry(); owned.push(g);
        for (const [x0, y0, x1, y1, z, u0, v0, u1, v1] of quads) { const n = P.length / 3; P.push(x0, y0, z, x1, y0, z, x1, y1, z, x0, y1, z); U.push(u0, v1, u1, v1, u1, v0, u0, v0); for (let i = 0; i < 4; i++) C.push(...c); I.push(n, n + 1, n + 2, n, n + 2, n + 3); }
        g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); const q = new THREE.Mesh(g, m); q.name = 'windows with their lamps out'; q.visible = false; gL.add(q); DARK53[which].push(q); };
      const F = face53().rows; hang('others', 'w53fhotel', 0.7, [0.15, 0.15, 0.19], [[0, 1], [1, 0], [2, 3], [3, 1], [4, 0]].map(([r, c]) => { const [a, b, L] = F[r], [u0, u1] = L[c]; return [px(u0), py(b), px(u1), py(a), zb + 0.012, u0 / 1360, a / 2048, u1 / 1360, b / 2048]; }));
      /* (the houses either side, as rowAt lays them: their picture's left edge, how wide, how tall) */
      for (const [key, x0, w] of [['w53frow3a', X - 21.1, 16.0], ['w53frow2a', X + 5.1, 13.5]]) { const [pw, ph] = PIC[key], h = w * ph / pw; hang('next', key, 0.66, [0.20, 0.20, 0.25], lit53()[key].map(([u0, v0, u1, v1]) => [x0 + u0 * w, h * (1 - v1), x0 + u1 * w, h * (1 - v0), LB.z1 + 0.02, u0, v0, u1, v1])); }
    }
    function lampsOut() { for (const n of ['others', 'next']) { const on = lookNameW !== 'DAWN' && lightK(n) < 0.5; for (const q of DARK53[n]) q.visible = on && q.material.visible; } }
    /* 508'S WINDOW WITH ITS LAMP OUT""")
s=one(s,"    function window508() { ","    function window508() { lampsOut(); "); wr(P+'b_worlds_street.js',s)
b=rd(P+'b_world.js')
b=one(b,"    function liftNum(text, dir = 0) {","    function liftNum(text, dir = 0, call = '') {")
b=one(b,"const key = text + '|' + dir; if (key === LIFTNUM.text) return;","const key = text + '|' + dir + call; if (key === LIFTNUM.text) return;")
b=one(b,"      liftRow(text, dir);  ","      liftRow(text, dir, call);  "); wr(P+'b_world.js',b)
h=rd(P+'b_worldh_hall.js')
h=one(h,"function liftRow(text, dir = 0) {","function liftRow(text, dir = 0, call = '') {")
h=one(h,"on = n === text; if (on) {","on = n === text || n === call; if (on) {")
h=one(h,"    /* the row of floors, one picture for every car, drawn again when the number changes (liftNum) */","    /* the row of floors, one picture for every car, drawn again when the number changes (liftNum); `call`: a floor whose lamp is lit because somebody there wants the lift */"); wr(P+'b_worldh_hall.js',h)
t=rd(P+'z_tail.js')
t=one(t,"    sfx(T.lift + 2.8, 'u53ding', 1);                                         // the third floor\n","    sfx(T.lift + 2.25, 'u53click', 0.7);                                     // (v35.0) and by itself the lamp of the fifth: somebody up there calls the lift (z_shots.js)\n    sfx(T.lift + 2.8, 'u53ding', 1);                                         // the third floor\n"); wr(P+'z_tail.js',t)
c=rd(P+'c_yfilm.js'); c=one(c,"WORLD.light('w508', null); WORLD.light('shrine', null);","WORLD.light('w508', null); WORLD.light('shrine', null); WORLD.light('others', null); WORLD.light('next', null);"); wr(P+'c_yfilm.js',c)
wr(O+'src/faces/lids.mjs',rd(PX+'src/faces/lids.mjs')); print('the place laid')
