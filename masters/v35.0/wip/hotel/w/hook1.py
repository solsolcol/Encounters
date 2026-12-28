import sys
p='masters/v31.0/parts/b_world.js'; s=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:120]))
    s=s.replace(a,b)
# ---- the paints
r("const mCorWall = M({ map: wPic(wPaint('#d8cdb4', 53003, 140, 0.016), 2.0, 2.0)","const mCorWall = M({ map: wPic(wWall('#d8cdb4', 53003), 2.0, 2.0)")
r("const mCeil = M({ map: wPic(wTiles(512, 512, 2, 2, [226, 224, 216], '#a8a49a', 53005, 0.03, 2), 1.2, 1.2)","const mCeil = M({ map: wPic(wHung(53005), 1.2, 1.2)")
r("const mDoorWood = M({ map: wPic(wBoardsUp(53006, [118, 78, 48], 64), 1.0, 1.0)","const mDoorWood = M({ map: wPic(wVeneer(53006, [118, 78, 48], true), 1.0, 1.0)")
r("const mRoomWall = M({ map: wPic(wPaint('#d9bea2', 53009, 140, 0.016), 2.0, 2.0)","const mRoomWall = M({ map: wPic(wWall('#d9bea2', 53009), 2.0, 2.0)")
r("const mBedFrame = M({ map: wPic(wBoards(53010, [110, 72, 44], 28), 1.0, 1.0)","const mBedFrame = M({ map: wPic(wVeneer(53010, [110, 72, 44]), 1.0, 1.0)")
r("    const mACFace = M({ map: tex(done(THREE, wACFace(53013), false)), roughness: 0.5, emissive: 0x101010 });\n","")
r("const mLobbyWall = M({ map: wPic(wPaint('#e0d6c2', 53015, 140, 0.016), 2.0, 2.0)","const mLobbyWall = M({ map: wPic(wWall('#e0d6c2', 53015), 2.0, 2.0)")
r("const mCounterWood = M({ map: wPic(wBoards(53016, [96, 60, 36], 24), 1.2, 1.2)","const mCounterWood = M({ map: wPic(wVeneer(53016, [96, 60, 36], true), 1.2, 1.2)")
# ---- the doors the story opens, their inside
r("flush(G); leafAt(side, no, 0, 0, led); flush(piv);","flush(G); leafAt(side, no, 0, 0, led); leafInside(side, no); flush(piv);")
# ---- a floor's things
r("""        R.tubes.push({ mt, pools: [pf, pw1, pw2, pc], z: tz, k: 1 });
      }
      flush(G);
""","""        R.tubes.push({ mt, pools: [pf, pw1, pw2, pc], z: tz, k: 1 });
      }
      floorDress(F, X, Z, H);                                          // (b_worldr_rooms.js: what a real floor has on its walls and under its ceiling)
      flush(G);
""")
# ---- a room
r("""      rbox(mWhite, x1 - 0.13, 2.3, zt - 0.55, 0.24, 0.3, 0.8, 0.03);
      quadUV(mACFace, [x1 - 0.252, 2.17, zt - 0.2], [x1 - 0.252, 2.17, zt - 0.9], [x1 - 0.252, 2.43, zt - 0.9], [x1 - 0.252, 2.43, zt - 0.2]);
""","""      airUnit(x1, 2.3, zt - 0.55, -1, 0.8);                            // (v35.0: an indoor unit's long white shell: it had an outdoor one's round fan for a face)
""")
r("""        const panel = new THREE.Mesh(new THREE.PlaneGeometry(pw, 2.3, o.open ? 12 : 8, 1), mCurtain); owned.push(panel.geometry);
        const pa = panel.geometry.attributes.position;
        for (let i = 0; i < pa.count; i++) pa.setZ(i, o.open ? 0.04 * Math.sin(pa.getX(i) * 44) : 0.025 * Math.sin(pa.getX(i) * 22));      // its folds
        panel.geometry.computeVertexNormals();
        panel.rotation.y = Math.PI / 2; panel.position.set(0, -1.15, -s * pw / 2); g.add(panel);
        R.curtains.push({ g, s });
""","""        const cloth = curtainPanel(g, pw, !!o.open, s);                // (v35.0: pleated cloth of its own points, bent from the rail down: b_worldr_rooms.js)
        cloth.q.rotation.y = Math.PI / 2; cloth.q.position.set(0, -1.15, -s * pw / 2);
        R.curtains.push({ g, s, cloth });
""")
r("""      ROOMS[name] = R;
      return R;
    }
    /* the curtains lifted""","""      roomDress(name, R, X, Z, H); flush(G);                           // (b_worldr_rooms.js: what the lens inside the room sees round its door, over its beds and on its desk)
      ROOMS[name] = R;
      return R;
    }
    /* the curtains lifted""")
r("""      for (const C of R.curtains) { C.g.rotation.x = 0; C.g.rotation.z = -k * (0.55 + 0.08 * Math.sin(t * 9 + C.s)); C.g.rotation.y = C.s * k * 0.12; }""",
"""      for (const C of R.curtains) { C.g.rotation.set(0, C.s * k * 0.12, 0); curtainBend(C.cloth, k, t, C.s * 1.7); }      // (v35.0: each bent as cloth, its foot farthest and last; it had swung as a board does)""")
# ---- the hall
r("""      wallRun(mSteel, 'x', LB.z0 - 0.06, 0.12, LB.x0, LB.x1, 0, H, LO, { sides: 3, mat2: mLobbyWall });
      archX(LB.z0, 1, X - 0.45, X + 0.45, DOOR_H, mSteel);
""","""      /* (v35.0, his R291: it was brushed steel from wall to wall and floor to ceiling, behind everybody in all four endings; and the car's own side of it was cream paint. Steel is the lift's front alone, and its car) */
      wallRun(mLobbyWall, 'x', LB.z0 - 0.06, 0.12, LB.x0, LB.x1, 0, H, LO, { sides: 3, mat2: mSteel }); hallBack(LB, X, DOOR_H);
""")
r("""      lathe(mBrass, [[0.045, 0], [0.04, 0.02], [0.02, 0.05], [0.005, 0.06], [0.0, 0.065]], C.x1 - 0.1, C.top + 0.26, cz - 1.2, 16);
      rbox(B({ color: 0xd8d0bc }), cx - 0.15, C.top + 0.045, cz + 0.3, 0.3, 0.012, 0.42, 0.003);
""","""      hallCounter(LB, C, X, Z);                                        // (b_worldh_hall.js: its front in sheets of veneer, its ledge, the call bell and the register where they stood, and what a night clerk has besides)
""")
r("""      lathe(mLampShade, [[0.13, 0], [0.08, 0.16], [0.0, 0.16]], cx - 0.2, C.top + 0.33, cz - 1.6, 18);
      pool(cx - 0.1, C.top + 0.05, cz - 1.4, 1.4, 1.4, 0xffb060, 0.3, { parent: gL, look: 'desk' });
""","""      lampShade53(cx - 0.2, C.top + 0.33, cz - 1.6);                   // (v35.0: a shade of pleated cloth with a bulb in it: it was one flat colour)
      pool(cx - 0.1, C.top + 0.05, cz - 1.4, 1.4, 1.4, 0xffb060, 0.3, { parent: gL, look: 'desk' }).rlIn = 'lob';
""")
r("""      rbox(mCounterWood, LB.x0 + 0.15, 2.3, Z - 4.0, 0.3, 0.04, 0.8, 0.008);
      rbox(B({ color: 0x8a1a16 }), LB.x0 + 0.16, 2.27, Z - 4.0, 0.31, 0.06, 0.82, 0.004);
      for (const s of [-1, 1]) rbox(mCounterWood, LB.x0 + 0.08, 2.16, Z - 4.0 + s * 0.3, 0.14, 0.22, 0.03, 0.006);
""","""      hallDesk(LB, X, Z);                                              // (b_worldh_hall.js: the shelf under its cloth, the board with a row of keys for every floor, the clock's face, the house's papers)
""")
r("""      pool(LB.x0 + 0.01, 2.55, Z - 4.0, 1.2, 0.9, 0xffc080, 0.35, { parent: gL, ry: Math.PI / 2, rx: 0, look: 'shelf' });""","""      pool(LB.x0 + 0.01, 2.55, Z - 4.0, 1.2, 0.9, 0xffc080, 0.35, { parent: gL, ry: Math.PI / 2, rx: 0, look: 'shelf' }).rlIn = 'lob';""")
a=s.index("      rbox(mCounterWood, LB.x0 + 0.04, 1.7, Z - 5.3, 0.06, 0.6, 0.9, 0.006);\n"); b=s.index("      /* THE TELEVISION on the right-hand wall (its picture a drama's colours")
old=s[a:b]; assert old.count('\n')==15, old.count('\n'); assert 'mTagNo' in old and old.rstrip().endswith('} }')
s=s[:a]+s[b:]
r("""        pool(px, 0.006, pz, 2.4, 2.4, 0xfff0d8, 0.14, { parent: gL, look: 'lobby' });
        boxW(mDown, px, H - 0.004, pz, 0.14, 0.008, 0.14, 32); }
""","""        pool(px, 0.006, pz, 2.4, 2.4, 0xfff0d8, 0.14, { parent: gL, look: 'lobby' }).rlIn = 'lob'; }
      hallOver(LB, X, Z);                                              // (v35.0: these four and nine more, each a round lamp in its ring; the beam, the walls' feet: b_worldh_hall.js)
""")
r("""      const mDown = B({ color: 0xfff6e8 });
      for (const [px, pz]""","""      for (const [px, pz]""")
r("""      place('plantR', WK.plant, X + 1.75, 0, LB.z1 - 0.45, -1.9, { parent: gL, solid: [0.5, 0.5, 1.2] });
""","""      place('plantR', WK.plant, X + 1.75, 0, LB.z1 - 0.45, -1.9, { parent: gL, solid: [0.5, 0.5, 1.2] });
      place('plantLift', WK.plant, X + 1.78, 0, LB.z0 + 0.48, 2.5, { parent: gL, s: 0.92, solid: [0.5, 0.5, 1.2] });      // (v35.0: a third of the same beside the lift)
""")
r("""    function fanAt(t) { if (things.fan) things.fan.rotation.y = -t * 5.2; }""","""    function fanAt(t) { if (things.fan) things.fan.rotation.y = -t * 5.2; if (things.deskFan) things.deskFan.rotation.z = t * 23; }      // (v35.0: and the small one on her side of the counter)""")
# ---- the looks and the tick
r("""      if (things.r508Dark) things.r508Dark.visible = lightK('r508Light') < 0.5 && lightK('r508Box') > 0.5;""","""      if (things.r508Dark) things.r508Dark.visible = r508DarkOn();
      hallNight53(); window508();                                      // (v35.0: the hall after midnight, the one window on the fifth floor)""")
r("""      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
""","""      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
      if (things.r508Dark && at === '5') things.r508Dark.visible = r508DarkOn();
      streetTick(at); rlTick(at);                                      // (v35.0: the street as the hour and the lens have it; the hotel's real light: b_worlds_street.js, b_worldl_light.js)
""")
r("curtainsAt,\n                    clock: wallClockAt","curtainsAt, key: keyOn,\n                    clock: wallClockAt")
open(p,'w',encoding='utf-8').write(s); print('hooked')
