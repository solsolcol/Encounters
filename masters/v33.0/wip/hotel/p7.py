S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/hotel/'
H=S+'parts/b_worldh_hotel.js'; s=open(H,encoding='utf-8').read()
def one(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
i=s.index("    /* THE COFFEE SHOP beside the lobby, shut for the night (it was one flat painting"); s=s[:i]+r'''    /* THE COFFEE SHOP beside the lobby, shut for the night. Its window was one flat painting whose tables read as a row of letters, hung in front of a room that is really there: the hotel's
       breakfast room (ending D's morning), its tables, its bentwood chairs, its counter and the dishes on it. The painting is gone and the room is seen, most of it dark: two lamps left on over
       the counter at the back, a little of their light on the boards and the nearest tables, and over the glass a faint picture of the street outside. Two drawings, dark in the morning's looks
       ('cafe', LOOKS_ON), no light added */
    function cafeNight() {
      const cx = (BR.x0 + BR.x1) / 2, zb = BR.z0, L = [], w = (k) => [k, k * 0.66, k * 0.33];
      for (const dx of [-1.15, 1.15]) { const x = cx + dx; L.push([x, LB.h - 0.012, zb + 0.75, 0.10, 0, 0, 0, 0, 0.10, 2.2, 1.7, 1.0], [x, LB.h - 0.016, zb + 0.75, 0.75, 0, 0, 0, 0, 0.6, ...w(0.20)], [x, 1.75, zb + 0.014, 1.15, 0, 0, 0, 1.55, 0, ...w(0.62)],
          [x, 0.918, zb + 0.42, 1.0, 0, 0, 0, 0, -0.3, ...w(0.55)], [x, 0.45, zb + 0.745, 1.0, 0, 0, 0, 0.42, 0, ...w(0.16)], [x, 0.008, zb + 1.7, 1.7, 0, 0, 0, 0, -1.3, ...w(0.22)]); }
      for (const [tx, tz] of BREAKFAST) { const k = 0.05 + 0.20 / (1 + Math.pow((tz - zb - 0.75) / 3.4, 2)); L.push([tx, 0.756, tz, 0.44, 0, 0, 0, 0, -0.44, ...w(k)]); }
      for (const [X, f] of [[BR.x0 + 0.014, 1], [BR.x1 - 0.014, -1]]) L.push([X, 1.7, zb + 1.6, 0, 0, -f * 1.9, 0, 1.6, 0, ...w(0.16)]);
      hvLight(gL, L, "the coffee shop's two lamps left on", 'cafe');
      const [gc, gx] = wCanvas(256, 160); gx.fillStyle = '#000'; gx.fillRect(0, 0, 256, 160); const sk = gx.createLinearGradient(0, 0, 0, 160); sk.addColorStop(0, 'rgba(70,58,52,0.55)'); sk.addColorStop(0.5, 'rgba(24,20,20,0.3)'); sk.addColorStop(1, 'rgba(0,0,0,0)'); gx.fillStyle = sk; gx.fillRect(0, 0, 256, 160);
      for (const [px, py, r, col] of [[34, 60, 30, '190,120,255'], [74, 96, 26, '255,214,150'], [120, 52, 22, '110,220,255'], [150, 100, 34, '255,196,120'], [196, 64, 26, '255,110,90'], [232, 94, 30, '190,255,220']]) { const k = gx.createRadialGradient(px, py, 1, px, py, r); k.addColorStop(0, 'rgba(' + col + ',0.5)'); k.addColorStop(1, 'rgba(' + col + ',0)'); gx.fillStyle = k; gx.fillRect(px - r * 0.6, py - r, r * 1.2, r * 2); }
      const mr = new THREE.MeshBasicMaterial({ map: flipped(gc), transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending }), pg = new THREE.PlaneGeometry(CAFEWIN.x1 - CAFEWIN.x0, CAFEWIN.y1 - CAFEWIN.y0); mats.push(mr); owned.push(pg);
      const gm = new THREE.Mesh(pg, mr); gm.name = "the street in the coffee shop's glass"; gm.position.set((CAFEWIN.x0 + CAFEWIN.x1) / 2, (CAFEWIN.y0 + CAFEWIN.y1) / 2, ST.porch + 0.004); gm.renderOrder = 2; gL.add(gm); pools.push({ q: gm, m: mr, o0: 0.2, look: 'cafe' }); }
'''
one("L = K.L; cafeRoom();\n","L = K.L; cafeNight();\n")
one("a real room behind it (cafeRoom);","the hotel's own breakfast room dark behind it (cafeNight);")
# the coffee shop's opening: its jambs, its frame and its glass are the room's own (BR); mine is the stone round it, the sill and the hood
one("          vquadX(K.clad, wa, zw, zf + 0.012, wy0, wy1, 1);","          if (sx > 0) { vquadX(K.clad, wa, zw, zf + 0.012, wy0, wy1, 1);")
one("[wb, wy0, zf + 0.012], [wa, wy0, zf + 0.012], true);\n          if (sx > 0) for (let k = 0; k < 3; k++) fq(K.win,","[wb, wy0, zf + 0.012], [wa, wy0, zf + 0.012], true);\n          for (let k = 0; k < 3; k++) fq(K.win,")
one("          for (const my of [wy0 + 0.04, wy1 - 0.62, wy1 - 0.04]) boxW(K.bronze, wm, my, zw + 0.045, wb - wa, 0.07, 0.08, 1 | 16 | 32);\n","          for (const my of [wy0 + 0.04, wy1 - 0.62, wy1 - 0.04]) boxW(K.bronze, wm, my, zw + 0.045, wb - wa, 0.07, 0.08, 1 | 16 | 32); }\n")
open(H,'w',encoding='utf-8').write(s)
B_=S+'parts/b_world.js'; b=open(B_,encoding='utf-8').read()
def two(a,c):
    global b
    assert b.count(a)==1,(b.count(a),a[:120]); b=b.replace(a,c)
two("      MORNING: Object.assign(ROOMLIGHTS(0, 0), { lobby: 0.5, street: 0.2 }),","      MORNING: Object.assign(ROOMLIGHTS(0, 0), { lobby: 0.5, street: 0.2, cafe: 0 }),")
two("DAWN: Object.assign(ROOMLIGHTS(0, 0), { lobby: 0.6, street: 0.45 })","DAWN: Object.assign(ROOMLIGHTS(0, 0), { lobby: 0.6, street: 0.45, cafe: 0 })")
two("(the coffee shop is shut: cafeRoom, b_worldh_hotel.js)","(the coffee shop is shut: cafeNight, b_worldh_hotel.js)")
two("    /* (build 17) the coffee shop's lit window beside the lobby: a warm room, its tables and chairs' dark shapes, a lamp or two,\n       the glass's frames */\n","")
k=b.index("the lit window the opening's street already shows in the stone left of the lobby's glass"); print(b[k-60:k+190].replace('\n','|'))
open(B_,'w',encoding='utf-8').write(b)
