# the three small things (MAIN, 25 Dec 2026), made in the tree this is run in
import re,sys
def rep(p,a,b,n=1):
    s=open(p,encoding='utf-8').read(); assert s.count(a)==n,(p,s.count(a),a[:70]); open(p,'w',encoding='utf-8').write(s.replace(a,b))
# (a) the question's window whole behind the words
rep('shell.html',"#decide.scene .panel{background:rgba(6,7,10,.96);","#decide.scene .panel{background:rgb(6,7,10);")
rep('shell.html',"""   word now, her face on the picture above it; a soft shadow above its top edge, which lays nothing out, lets the dark meet the
   picture with no hard line) */""","""   word now, her face on the picture above it; a soft shadow above its top edge, which lays nothing out, lets the dark meet the
   picture with no hard line. 25 Dec 2026: whole, .96 until then: her hands and legs still showed faintly under B, C and D) */""")
# (b) the bag's rack offered once it is in the picture
rep('masters/v33.0/parts/c_play.js',"      { id: 'rack', pos: SPOT.rack, radius: 2.2, prompt: W.hotBag,","""      /* (25 Dec 2026: 2.2 m until then, which reached him at his own door with the wardrobe between: one press and the bag was down, a thud, nothing seen. Now past the wardrobe, the rack in sight) */
      { id: 'rack', pos: SPOT.rack, radius: 1.6, prompt: W.hotBag,""")
# (b2) its mark leads him round the wardrobe
rep('masters/v33.0/parts/c_play.js',"        if (!play.found.has('b')) { o = W.objBag; wp = SPOT.rack; }\n","        if (!play.found.has('b')) { o = W.objBag; room.bagAt = bagStage(); wp = room.bagAt === 1 ? BAGWAY : SPOT.rack; }\n")
rep('masters/v33.0/parts/c_play.js',"    function roomBegin(found) {\n","""    /* (25 Dec 2026) THE BAG'S MARK LEADS HIM ROUND THE WARDROBE. His door opens straight at the wardrobe's end, and the rack stands behind it: a mark on the rack pointed him, through the wardrobe, into the nook beside the door, and who
       followed it stood there. Until he is past the wardrobe the mark stands where his entry opens into the room, half a metre clear of its front; then on the rack, in sight by then */
    const BAGWAY = { x: ROOMS.r914.X(2.3), y: 1.3, z: ROOMS.r914.Z(2.92) }, bagStage = () => (Math.abs(myX() - ROOMS.r914.X(0)) < (room.bagAt === 2 ? 1.2 : 1.55) ? 1 : 2);
    function bagTick() {
      if (phase !== 'room' || !room.bagAt || play.busy || play.found.has('b') || !kit) return;
      const k = bagStage(); if (k !== room.bagAt) { room.bagAt = k; kit.waypoint(k === 1 ? BAGWAY : SPOT.rack); }
    }
    function roomBegin(found) {
      room.bagAt = 0;
""")
rep('masters/v33.0/parts/c_play.js',"strainTick(wdt); bangTick();","strainTick(wdt); bagTick(); bangTick();")
rep('masters/v33.0/parts/c_play.js',"enabled: () => phase === 'room' && !play.busy && !play.found.has('b'), onInteract() { return putBag(); } },","enabled: () => phase === 'room' && !play.busy && !play.found.has('b') && bagStage() === 2, onInteract() { return putBag(); } },      // (and no mark of it through the wardrobe before that)")
# (c) in her room his first look has her in it
rep('masters/v33.0/parts/c_cast.js',"      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.05; }\n    }\n","""      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry + (p === 'hers' ? lookShe(st) : 0); pitch.rotation.x = -0.05; }
    }
    /* (25 Dec 2026) HIS FIRST LOOK IN HER ROOM HAS HER IN IT, after the knock's film and after a Continue alike. A phone held upright sees 18 degrees to each side of straight ahead and she stands 26
       to his right: its first picture was a dark wardrobe and an empty room. The look is turned toward her by what this page lacks, until she stands no further out than a little over half way to its
       edge; a page wide enough for her as it is (a desktop's, a phone on its side) is not turned at all */
    function lookShe(st) {
      const a = Math.atan2(-(st.cheryl.x - st.at.x), -(st.cheryl.z - st.at.z)) - st.at.ry, d = Math.atan2(Math.sin(a), Math.cos(a)), reach = Math.atan(0.56 * Math.tan(camera.fov * Math.PI / 360) * camera.aspect);
      return Math.sign(d) * Math.max(0, Math.abs(d) - reach);
    }
""")
print('mended')
