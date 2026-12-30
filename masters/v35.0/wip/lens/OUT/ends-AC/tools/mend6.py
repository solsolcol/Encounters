R='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/'
def one(p,a,b,n=1):
    s=open(R+p,encoding='utf-8').read(); assert s.count(a)==n,(p,a[:100],s.count(a)); open(R+p,'w',encoding='utf-8').write(s.replace(a,b))
V='b_zvillage.js'
one(V,"const setAt = (x, z, ry, top = mTop) => {","const setAt = (x, z, ry, top = mTop, hs = 0.482) => {      // (hs: a stool's height to its top)")
one(V,"[0.14, 0.482], [0.001, 0.482]], sx, 0, sz, 14);","[0.14, 0.482], [0.001, 0.482]], sx, hs - 0.482, sz, 14);")
one(V,"lathe(mSteel, [[0.13, 0], [0.13, 0.014], [0.04, 0.04], [0.03, 0.44]], sx, 0, sz, 8);","lathe(mSteel, [[0.13, 0], [0.13, 0.014], [0.04, 0.04], [0.03, hs - 0.042]], sx, 0, sz, 8);")
one(V,"      supper54v({ H });\n","""      /* (28 Dec 2026: THE SUPPER'S OWN TABLE, one more of them, out where the ten stand: DIR's places for the opening. The old couple sit at it, on stools of 44.5 cm: MOVE's takes lay their hands flat at that height. It is there in play as well, and solid: the footway goes by beside it) */
      setAt(-1.6, 98.2, 0, lit54v({ map: mTop.map, roughness: 0.4 }, 0.17, 0.50), 0.445); solidBox(1.24, 1.2, 1.76, -1.6, 0.6, 98.2);
      supper54v({ H });
""")
P='b_worldv_village.js'
one(P,"mOut = lit54v({ map: sheet, roughness: 0.34 }, 0.075, 0.46);","mOut = lit54v({ map: sheet, roughness: 0.34 }, 0.075, 0.46), mMid = lit54v({ map: sheet, roughness: 0.34 }, 0.125, 0.62);")
s=open(R+P,encoding='utf-8').read(); a=s.index("      /* THE TWO OUT ON THE FORECOURT, in the dark of it"); b=s.index("      /* wet arcs under a cloth:",a)
s=s[:a]+"""      /* THE SUPPER'S OWN TABLE, out where the ten stand (DIR's places): a kopi before Uncle Benny (its -z side) and one before Auntie Rose (its +z side), the plate they shared, one scraped clean on another, the packet of tissue; and at its far end, where Master Zavier stands as the film begins, his own, finished.
         Nothing on it higher than 7.3 cm: their hands move over it as they talk */
      dishes54v(mMid, mSh, tab(-1.6, 98.2, 0), Y, q).cup(0.20, -0.21, 5.2).cup(0.19, 0.22, 0.9).plate(0.45, 0.01, 0, true).spoon(0.45, 0.0, 2.2).plate(-0.13, -0.05).plate(-0.128, -0.046, 0.0128).spoon(-0.13, -0.05, 0.5, 0.034).pack(-0.12, 0.24, 0.35).tissue(0.04, 0.06).tissue(0.47, 0.05, 0.02).cup(-0.46, 0.02, 3.6).bowl(-0.36, -0.23).sticks(-0.36, -0.23, 0.7, 0.062);
      /* the two further out, in the dark: a cup nobody took back, a plate */
      dishes54v(mOut, mSh, tab(-7.2, H.z0 - 5.6, 0.3), Y, q).cup(-0.28, -0.12, 0.5).tissue(0.10, 0.10); dishes54v(mOut, mSh, tab(-12.4, H.z0 - 6.8, -0.2), Y, q).plate(0.24, 0.10).spoon(0.24, 0.10, 1.4);
"""+s[b:]; open(R+P,'w',encoding='utf-8').write(s); print('mended')
