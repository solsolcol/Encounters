# m3.py : the marks, the throws there and back, the shoulders' middle, the walks' true pace, his own steps into the lift
R='/root/e5n/tree/masters/v28.0/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:110]); F[f]=s.replace(a,b)
Y='parts/c_yfilm.js'; A='assemble.py'
rep(Y,"const CAR5 = { eye: [0.05, EYE, 2.55], pho: [0.04, 1.62],","const CAR5 = { eye: [0.05, EYE, 2.55], pho: [0.04, 1.75],")
rep(Y,"kohDoor: [-8.05, -4.88]","kohDoor: [-8.05, -4.99]")
# a curve through points with the speed at each
rep(Y,"""    const THROW5 = [[0, 0, 0.35], [0.75, 0.45, 0.95], [1.85, 1.70, 1.25], [2.2, 2.2, 1.2]];
    const throw5 = (u) => { let i = 0; while (i < 2 && u > THROW5[i + 1][0]) i++; const a = THROW5[i], b = THROW5[i + 1], h = b[0] - a[0], x = c01((u - a[0]) / h), y = 1 - x; return a[1] * y * y * (1 + 2 * x) + b[1] * x * x * (3 - 2 * x) + h * (a[2] * x * y * y - b[2] * x * x * y); };
    const fmCast5 = (d) => Math.min(2.9, 0.2 + 0.8 * (d <= 0 ? 0 : d < 0.5 ? d * d : d - 0.25));
""","""    /* (a curve through [time, the take's moment, its speed there]) */
    const fmCurve5 = (C, u) => { let i = 0; while (i < C.length - 2 && u > C[i + 1][0]) i++; const a = C[i], b = C[i + 1], h = b[0] - a[0], x = c01((u - a[0]) / h), y = 1 - x; return a[1] * y * y * (1 + 2 * x) + b[1] * x * x * (3 - 2 * x) + h * (a[2] * x * y * y - b[2] * x * x * y); };
    const CAST5 = [[0, 0.2, 0], [0.5, 0.45, 0.62], [1.7, 1.2, 0.62], [3.4, 2.9, 0.6]], fmCast5 = (d) => fmCurve5(CAST5, d);
    /* ONE OF THE RITE'S THROWS, `u` seconds after the bowl: his hand comes up from it over a second, is over his head for a moment, and comes down and
       forward over the next, the water leaving it 1.7 s in, and is at the bowl again as the next begins. (The end of the take, there and back: its beginning
       is a cheer's, thrown up at five and a half metres a second and shaken) */
    const throw5 = (u) => { const w = u < 0.05 ? u + 2.2 : u, lo = 2.2, hi = 1.43; return w < 1.15 ? lo + (hi - lo) * smo(c01((w - 0.05) / 1.1)) : hi + (lo - hi) * smo(c01((w - 1.25) / 1.0)); };
""")
rep(Y,"""          /* (v35.0: each throw is the take's own from its first moment, his hand down at the bowl, to its last: begun a quarter of a second into it and
             gone into in a quarter of a second, his hand went from his lap to over his head at eleven metres a second, five times. It rises a little slower
             than the take's, and is where it was as the water leaves it, 1.7 s into each) */
          const uf = tr - RT.dip + 0.15, wf = uf > 0 && tr < RT.bag;
          if (wf) { const cyc = uf % 2.2, wc = smo(c01(cyc / 0.3)) * (1 - smo(c01((cyc - 1.9) / 0.3))), r = restOf5('phoS', t);
            pose(P, 'Sit_Cheer_with_Left_Hand', throw5(cyc), false, r[0], 1 - wc, r[1]); }
""","""          /* (v35.0: begun a quarter of a second into the take and gone into in a quarter of a second, his hand went from his lap to over his head at
             eleven metres a second, five times: throw5) */
          const uf = tr - RT.dip + 0.4;
          if (uf > 0 && tr < RT.bag) { const r = restOf5('phoS', t); pose(P, 'Sit_Cheer_with_Left_Hand', throw5(tr < RT.dip ? 0 : (tr - RT.dip) % 2.2), false, r[0], 1 - smo(c01(uf / 0.4)), r[1]); }
""")
# the walks' true pace
rep(Y,"""    /* (v35.0) HOW LONG A TURN TAKES:""","""    /* (v35.0) WHAT EACH ONE'S WALK REALLY COVERS, metres a second at the take's own pace, by the toe that is down (the middle one of its speeds):
       read off the lower of the two feet all the way round it came out a sixth short, and every foot slid by that much under him */
    const FMPACE5 = { p5pho: 1.51, e4ton: 1.38, p5jun: 1.40, p5koh: 1.27 };
    /* (v35.0) HOW LONG A TURN TAKES:""")
rep(Y,"tw = t - t0, pace = (P.pace && P.pace.Walking) || 1.29;","tw = t - t0, pace = FMPACE5[P.key] || (P.pace && P.pace.Walking) || 1.29;")
# his own way into the lift: one walk, its steps in it
rep(Y,"""          { t: T.in + 0.4, turn: true, name: 'doors', eye: A.liftEye, at: [0.0, 1.45, 1.6], fp: 62, fd: 54 },
""","""          { t: T.in + 0.4, turn: true, flow: true, name: 'doors', eye: A.liftEye, at: [0.0, 1.45, 1.6], fp: 62, fd: 54 },
""")
rep(Y,"""          { t: T.in + 2.45, name: 'doors', eye: [-0.15, EYE, -0.35], at: [0.1, 1.45, 1.9], fp: 62, fd: 54 },
""","""          { t: T.in + 2.45, flow: true, name: 'doors', eye: [-0.15, EYE, -0.35], at: [0.1, 1.45, 1.9], fp: 62, fd: 54 },
""")
rep(Y,"""          { t: T.in + 3.3, name: 'doors', eye: [-0.15, EYE, 0.5], at: [0.3, 1.5, 1.9], fp: 62, fd: 54 },
""","""          { t: T.in + 3.3, flow: true, name: 'doors', eye: [-0.15, EYE, 0.5], at: [0.3, 1.5, 1.9], fp: 62, fd: 54 },
""")
rep(Y,"""        /* (R184) THE VIOLET'S PICTURE, AS BEFORE THE FIGHT""","""        /* (v35.0: his own steps after them into the lift) */
        if (t > T.in + 0.6 && t < T.in + 3.3) yaw.position.y += -0.016 * smo(c01((t - T.in - 0.6) / 0.4)) * Math.sin((t - T.in - 0.6) * Math.PI / 0.54) ** 2;
        /* (R184) THE VIOLET'S PICTURE, AS BEFORE THE FIGHT""")
# the shoulders' middle, between two takes
rep(A,"""    ("const NOMIP = /^p4/;", "const NOMIP = /^p5/;"),
]""","""    ("const NOMIP = /^p4/;", "const NOMIP = /^p5/;"),
    # (v35.0: between two takes a collar bone's middle is between theirs: the heavier one's was taken, and as a walk came in over a rest Ton's hand
    #  leapt 9 cm in the picture their weights crossed. The fight, Chad's message by message, keeps the heavier one's)
    ("    function shouldersLay(P) {\\n      const H = P.shd; if (!H) return;\\n", "    const _sdm = new THREE.Quaternion();\\n    function shouldersLay(P) {\\n      const H = P.shd; if (!H) return;\\n"),
    ("        _sdq.copy(R.M[best]).invert().premultiply(R.cl.quaternion);", "        _sdm.copy(R.M[best]); if (!(typeof FS5 !== 'undefined' && FS5.on)) { let sw = bw; for (const n in H.take) { const w = P.w[n] || 0; if (n === best || !(w > 0) || !R.M[n]) continue; sw += w; _sdm.slerp(R.M[n], w / sw); } }\\n        _sdq.copy(_sdm).invert().premultiply(R.cl.quaternion);"),
]""")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('m3 laid')
