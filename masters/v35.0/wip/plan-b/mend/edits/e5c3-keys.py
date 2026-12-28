KEY = 'e5c3'
W = 'b_world.js'
E = [
# the board of keys: eight coloured slips stood in the air 3 cm before the board, on nothing
(W, "        if ((i + j) % 3 !== 1) rbox(mTags[(i + 2 * j) % 3], LB.x0 + 0.11, ky - 0.02, kz, 0.012, 0.1, 0.05, 0.004); }\n",
"""        if ((i + j) % 3 !== 1) rbox(mTags[(i + 2 * j) % 3], LB.x0 + 0.11, ky - 0.02, kz, 0.012, 0.1, 0.05, 0.004);
        /* (v35.0, R240 to R242: each tag stands where it stood, and now it hangs there: the hook screwed to the board (it began a centimetre before it) and turned up at its end, a ring over it, the key beside its tag, and the room's number on it; the hooks with nothing on them are rooms that are out, 304 among them) */
        latheX(mBrass, [[0.0095, 0], [0.0095, 0.0012], [0.0045, 0.0028]], LB.x0 + 0.0698, ky + 0.06, kz, 1, 14); bar(mBrass, [LB.x0 + 0.0698, ky + 0.06, kz], [LB.x0 + 0.081, ky + 0.06, kz], 0.004, 6); bar(mBrass, [LB.x0 + 0.099, ky + 0.0595, kz], [LB.x0 + 0.1055, ky + 0.072, kz], 0.0036, 6);
        if ((i + j) % 3 !== 1) { const tilt = ((i * 5 + j * 3) % 4 - 1.5) * 0.012, sd = (i + j) % 2 ? 1 : -1, xk = LB.x0 + 0.1015;
          geo(mSteel, new THREE.TorusGeometry(0.0165, 0.0014, 6, 20), _rm.compose(_rv.set(xk, ky + 0.0445, kz), _rq.setFromAxisAngle(_ry, Math.PI / 2), _rs));
          const kb = [xk - 0.001, ky + 0.024, kz + sd * 0.010], ke = [xk - 0.003, ky - 0.040, kz + sd * (0.036 + tilt)], at = (u, side) => [kb[0] + (ke[0] - kb[0]) * u, kb[1] + (ke[1] - kb[1]) * u + side * 0.30 * sd, kb[2] + (ke[2] - kb[2]) * u + side];
          latheX(mBrass, [[0.0115, 0], [0.0115, 0.002], [0.0045, 0.002], [0.0045, 0]], kb[0], kb[1] - 0.004, kb[2], 1, 18); bar(mBrass, at(0.16, 0), at(1, 0), 0.0021, 8); bar(mBrass, at(0.86, 0), at(0.86, sd * 0.0085), 0.0016, 5); bar(mBrass, at(0.96, 0), at(0.96, sd * 0.0075), 0.0016, 5);
          const u0 = i / 4, v0 = j / 3, y0 = ky - 0.062, y1 = ky + 0.022, xf = LB.x0 + 0.1166, z0 = kz + 0.019, z1 = kz - 0.019, Bt = batchOf(mTagNo), Q = [[y0, z0, 0, 0], [y0, z1, 1, 0], [y1, z1, 1, 1], [y0, z0, 0, 0], [y1, z1, 1, 1], [y1, z0, 0, 1]];
          for (const [yy, zz, uu, vv] of Q) { Bt.p.push(xf, yy, zz); Bt.n.push(1, 0, 0); Bt.u.push(u0 + uu / 4, v0 + vv / 3); } } }
"""),
(W, "      const mTags = [B({ color: 0x2a6ab0 }), B({ color: 0xb03a2a }), B({ color: 0x2a8a4a })];\n",
"""      const mTags = [B({ color: 0x2a6ab0 }), B({ color: 0xb03a2a }), B({ color: 0x2a8a4a })];
      const mTagNo = B({ transparent: true, depthWrite: false, map: tex(done(THREE, (() => { const [c, x] = wCanvas(256, 420); x.clearRect(0, 0, 256, 420); x.fillStyle = '#f6f2e8'; x.font = 'bold 47px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { x.save(); x.translate(i * 64 + 33, 420 - (j * 140 + 70)); x.rotate(-Math.PI / 2); x.fillText(String((j + 2) * 100 + i + 1), 0, 0); x.restore(); } return c; })(), false)) });
"""),
]
