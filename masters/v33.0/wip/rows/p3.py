S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
p=S+'ag/rows/parts/b_world.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
# bars and lattices blended, not cut: far off, a bar thinner than a pixel is a faint veil, never a row of dots
rep("const mGrille = M({ map: flipped(wGrilles()), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6 });", "const mGrille = M({ map: flipped(wGrilles()), transparent: true, alphaTest: 0.02, depthWrite: false, forceSinglePass: true, side: THREE.DoubleSide, roughness: 0.6 });   // (R156: blended, not cut: a far grille was a row of dots)")
rep("const mGate = M({ map: wPic(wGate(), 0.64, 0.64), alphaTest: 0.5, side: THREE.DoubleSide,", "const mGate = M({ map: wPic(wGate(), 0.64, 0.64), transparent: true, alphaTest: 0.02, depthWrite: false, forceSinglePass: true, side: THREE.DoubleSide,")
rep("for (const m of [mRollGrey, mRollGold, mGate, mACBody, mACFront, mBracket, mSignDim, mGrille, ...AWNS]) wallHook(m, 1); wallHook(mWinDark, 2);", "for (const m of [mRollGrey, mRollGold, mACBody, mACFront, mBracket, mSignDim, ...AWNS]) wallHook(m, 1); wallHook(mWinDark, 2); for (const m of [mGrille, mGate]) wallHook(m, 3);")
rep("        if (!kind) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\\n diffuseColor.rgb = wlPaint(diffuseColor.rgb);');\n", "        if (!kind) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\\n diffuseColor.rgb = wlPaint(diffuseColor.rgb);');\n        if (kind === 3) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\\n diffuseColor.rgb /= max(diffuseColor.a, 0.12);');      // (a small level of the picture has averaged the bars with the empty black between them: the bar's own colour back)\n")
rep("    /* (kind 0: a paint, its weather and its light; 1: a thing on the front, its light alone; 2: dark glass in its frame, its light and what the glass gives back) */", "    /* (kind 0: a paint, its weather and its light; 1: a thing on the front, its light alone; 2: dark glass in its frame, its light and what the glass gives back; 3: bars and lattices, blended) */")
# the deal read again: no two lit shops of a kind near one another, no board twice in sight
rep("        if (!(d && 'awning' in d)) o.awning = R() < 0.42 ? (R() * AWNS.length) | 0 : null;\n", "        o.fixed = !!d; if (!(d && 'awning' in d)) o.awning = R() < 0.42 ? (R() * AWNS.length) | 0 : null;\n")
a="      /* (R156, 23 Dec 2026) NOT ONE KIND OF BUILDING FOR 400 M:"
rep(a, r'''      /* (R156) THE DEAL READ AGAIN: chance put two mini marts wall to wall and the same board four times in one look. No lit shop of a kind within nine houses of another, no board within six; what must
         change takes a shutter, a gate or a noodle shop by its own place */
      { const seen = [], near = (n, j, v) => seen.slice(-n).some(q => q[j] === v); for (const [a, , o] of units) { const h = wlh(a * 3.3 + zf);
          if (!o.fixed) { if ((o.kind === 'mart' || o.kind === 'pharm' || o.kind === 'lobby') && near(9, 0, o.kind) || o.kind === 'gold' && near(5, 0, 'gold') || o.kind === 'noodle' && near(2, 0, 'noodle')) {
              o.kind = near(2, 0, 'noodle') ? ['shut', 'gate', 'shut'][(h * 3) | 0] : ['shut', 'gate', 'noodle', 'noodle'][(h * 4) | 0]; o.lit = o.kind === 'noodle'; o.sign = o.lit ? 2 : h < 0.4 ? 5 : null; }
            const B = o.kind === 'noodle' ? [2, 13, 14] : o.kind === 'shut' ? [4, 5, 6, 7, 9, 10, 12, 15] : o.kind === 'gate' ? [5, 7, 10, 12, 15] : null;
            if (o.sign != null && B && (near(6, 1, o.sign) || !B.includes(o.sign))) { const c = B.filter(v => !near(6, 1, v)); o.sign = c.length ? c[((h * 997) | 0) % c.length] : null; } }
          seen.push([o.kind, o.sign]); } }
'''+a)
open(p,'w',encoding='utf-8').write(s); print('p3 in')
