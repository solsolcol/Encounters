B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/above/parts/'
def rep(f,pairs):
    s=open(B+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(B+f,'w',encoding='utf-8').write(s)
rep('a_head.js',[("      'w55mstand', 'w55carup', 'w55suvup',","      'w55mstand', 'w55carup', 'w55suvup', 'w55cartup', 'w55motoup',")])
rep('b_world.js',[("  const WORLD_REUSE = {\n","  const WORLD_REUSE = {\n    w54rainfar: 'e5c4 (v32.0): the rain tree\\'s far body (6,280 triangles), its crown among the low roofs seen from a hotel room, never nearer than 40 m',\n")])
rep('b_worldu_above.js',[
("      for (const px of ABOVE55.bikesAt || [16.2, 17.45, 18.7, 28.6, 29.5, 33.4, -59.0, -60.1, -61.0, -84.6, -85.6, -96.2]) bikes.push({ x: LOB.x + px, y: GY_DRIVE, z: ST.drive[1] - 1.1, ry: 0.12 * (wlh(px) - 0.5) });\n",
 "      for (const [px, a] of [[-152.6, 0.35], [-151.7, 0.28], [-150.6, 0.42], [-127.0, 0.3], [-126.0, 0.38], [-93.0, 0.33], [-92.1, 0.24], [-60.0, 0.4], [-59.0, 0.31], [16.2, -0.4], [17.45, -0.36], [18.7, -0.42], [20.0, -0.38], [28.6, -0.42], [29.5, -0.35], [33.4, -0.46]]) bikes.push({ x: LOB.x + px, y: GY_DRIVE, z: z0, ry: a, s: 0.84 });      // (the street's own places)\n"),
("bikes.push({ x: sx1 + 0.9 + k * 0.72, y, z: z0 + 1.7, ry: 0.1 * (wlh(k * 3.1) - 0.5) }); }","bikes.push({ x: sx1 + 0.9 + k * 0.72, y, z: z0 + 1.7, ry: 0.1 * (wlh(k * 3.1) - 0.5), s: 0.84 }); }")])
print('ok')
