P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/edits/e5c1-glass.py'
s=open(P,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:150]); s=s.replace(a,b)
rep("""    const mShape = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false, side: THREE.DoubleSide }); mats.push(mShape);
""","""    const mShape = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false, side: THREE.DoubleSide }), mHole = new THREE.MeshBasicMaterial({ color: 0x000000, opacity: 0, blending: THREE.NoBlending, fog: false, side: THREE.DoubleSide }); mats.push(mShape, mHole);      // (mHole: in the glass it leaves nothing at all where it stands, and the glass shows black there)
""")
rep("""And where nobody""","""And where nobody""") if "And where nobody" in s else None
i=s.index("    /* AND THEN THE GLASS IS A MIRROR"); j=s.index("    const NGLASS = {",i)
s=s[:i]+"""    /* AND THEN THE GLASS IS A MIRROR, as any window is with no light behind it: of his own dark room next to nothing, its one small lamp, a table's edge; and where nobody should stand, a shape, black, whole, in what little light his phone throws behind him. The night outside stays the night and the windows that still burn stay as bright. It
       does not move, and nobody speaks of it. (He is not in it himself: v24.56; it stands aside from him, further back in the room, and holds nothing.) A true reflection, as his friend's lift has one (e5c3): the room drawn once more from behind the glass into a small picture, laid on the glass; only while `nightGlass(k)` is over nothing,
       only in the call at three */
"""+s[j:]
rep("const NGLASS = { k: 0, busy: false, mesh: null, cam: null, rt: null, shape: null, wall: null, glare: null, at: [HX - 0.72, -1.9] };","const NGLASS = { k: 0, busy: false, mesh: null, cam: null, rt: null, shape: null, at: [HX - 0.6, -0.5] };")
i=s.index("      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: true, blending: THREE.AdditiveBlending"); j=s.index("      mats.push(m); const q = NGLASS.mesh",i)
s=s[:i]+"""      const m = new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, fog: false, toneMapped: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
        uniforms: { tR: { value: rt.texture }, uM: { value: new THREE.Matrix4() }, uK: { value: 0 }, uP: { value: new THREE.Vector4(0.5, 0.5, 1, 1) }, uH: { value: new THREE.Vector3(0.040, 0.055, 0.080) }, uC: { value: new THREE.Vector2(0.42, 0.6) } },
        vertexShader: 'uniform mat4 uM; varying vec4 vR;\\\\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vR = uM * w; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['uniform sampler2D tR; uniform float uK; uniform vec4 uP; uniform vec3 uH; uniform vec2 uC; varying vec4 vR;',
          'void main() {',
          '  vec2 u = vR.xy / vR.w, q = (u - uP.xy) / uP.zw; vec4 s = texture2D(tR, u); float f = 1.0 - clamp(s.a, 0.0, 1.0), l = dot(s.rgb, vec3(0.2126, 0.7152, 0.0722));',
          '  vec3 c = (s.rgb * (uC.x * l / (l + uC.y)) + uH * exp(-dot(q, q))) * (1.0 - f);',      // (what is lit in the room, next to nothing of its grey walls; the phone's light about the shape)
          '#ifdef TONE_MAPPING',
          '  c = toneMapping(c);',
          '#endif',
          '  gl_FragColor = vec4(c * uK, 0.96 * f * uK);',
          '  #include <colorspace_fragment>',
          '}'].join('\\\\n') });
"""+s[j:]
i=s.index("      const wm = new THREE.MeshBasicMaterial({ map: poolTex, color: 0x9db8e6"); j=s.index("      q.onBeforeRender = (r, sc, cam) => {",i)
s=s[:i]+s[j:]
rep("two = 2 * Z, bg = sc.background, cv = cityG.visible;","two = 2 * Z, bg = sc.background, cv = cityG.visible, ca = r.getClearAlpha();")
rep("          if (S) { S.position.set(NGLASS.at[0], 0, NGLASS.at[1]); S.visible = true; S.updateMatrixWorld(true); }\n","""          if (S) { S.position.set(NGLASS.at[0], 0, NGLASS.at[1]); S.rotation.y = 0.8 * Math.atan2(_ngE.x - NGLASS.at[0], _ngE.z - NGLASS.at[1]); S.visible = true; S.updateMatrixWorld(true); }
          /* (the light about it: where it stands in this picture, two thirds of a metre round it and a metre up and down) */
          { const U = m.uniforms.uP.value; _ngU.set(NGLASS.at[0], 1.05, NGLASS.at[1]).applyMatrix4(V.matrixWorldInverse); const d = Math.max(0.3, -_ngU.z), P = cam.projectionMatrix.elements; U.set(0.5 + 0.5 * _ngU.x * P[0] / d, 0.5 + 0.5 * _ngU.y * P[5] / d, 0.5 * NGLASS.r[0] * P[0] / d, 0.5 * NGLASS.r[1] * P[5] / d); }
""")
i=s.index("          wl.position.set(NGLASS.at[0], 1.25, LIV.z0 + 0.02);"); j=s.index("          r.info.autoReset = false;",i)
s=s[:i]+s[j:]
rep("r.setRenderTarget(NGLASS.rt); r.clear(); r.render(sc, V);","r.setClearAlpha(1); r.setRenderTarget(NGLASS.rt); r.clear(); r.render(sc, V);")
rep("finally { r.setRenderTarget(prevT); for","finally { r.setRenderTarget(prevT); r.setClearAlpha(ca); for")
rep("if (S) S.visible = false; wl.visible = gl.visible = false; r.info.autoReset = ar;","if (S) S.visible = false; r.info.autoReset = ar;")
rep("shape: null, at: [HX - 0.6, -0.5] };","shape: null, at: [HX - 0.6, -0.5], r: [0.68, 1.05] };")
rep("const s = NGLASS.shape = new THREE.Mesh(g, mShape); s.name = 'the shape in the glass';","const s = NGLASS.shape = new THREE.Mesh(g, mHole); s.name = 'the shape in the glass';")
rep("with somebody standing in it behind him, and is let go as he\n       turns away for the thread.","with somebody standing in it, further back in his room, and is let go as he\n       turns away for the thread.")
rep("const F2GLASSK = 0.55, F2CITY = { A: 2.7, B: 2.2, C: 1.9, D: 0.4 }, F2SHAPE = { A: [F2HX - 0.32, -1.9], B: [F2HX - 0.72, -1.9], C: [F2HX - 1.95, -1.95], D: [F2HX - 0.72, -1.9] };",
    "const F2CITY = { A: 2.7, B: 2.2, C: 1.9, D: 0.4 };\n    /* (where the shape stands, on a wide page and on an upright one: in the way between his sofa and his table with nothing before it, whole to its feet; on a phone, whose foot the call covers, where his eyes pass over it: by the sofa's end, behind its back) */\n    const F2SHAPE = { A: [[F2HX - 0.36, -0.5], [F2HX - 1.05, -0.3]], B: [[F2HX - 0.6, -0.5], [F2HX - 2.02, -1.92]], C: [[F2HX - 0.65, -1.0], [F2HX - 1.95, -1.95]], D: [[F2HX - 0.6, -0.5], [F2HX - 0.6, -0.5]] };")
i=s.index("      WORLD.nightGlass(k === 'D' ? 0 : F2GLASSK * f2smo("); j=s.index("      return t >= Bm.ph51x5 + 1.75 ? 0.85 : u;",i)
s=s[:i]+"      WORLD.nightGlass(k === 'D' ? 0 : f2smo(f2win(t, t0 + 0.5 * (t1 - t0), t1 - 1.3)) * (1 - f2smo(f2win(t, Bm.walk0 + 0.1, Bm.walk0 + 0.9))), F2SHAPE[k][isNarrow() ? 1 : 0], () => [F2M.phone, f2FloorPhone, f2TablePhone]);      // (whole a second before he begins to turn for his bag)\n"+s[j:]
if "\nT = " not in s: s+="\n# a handle for the lab\nT = [(W, '    function nightGlass(k, at, hide) {', '    window.__NG = NGLASS;\\n    function nightGlass(k, at, hide) {')]\n"
open(P,'w',encoding='utf-8').write(s); print('ok')
