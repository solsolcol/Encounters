KEY = 'e5c3'
Y = 'c_yfilm.js'
E = [
(Y, "    function picLift(T) {\n      const keys = [\n",
"""    /* A FACE STOOD WHERE A FILM STANDS IT (v35.0; docs/research/V34.0-LENS.md): the aim that puts `eyes` (a place in the world) `u` of the half-width across and `v` of the half-height up, for the lens a shot has on a phone and on a desktop ([phone, desktop] each) */
    const faceStand = (eye, eyes, f, u, v) => () => { const n = isNarrow() ? 0 : 1, th = Math.tan(f[n] * Math.PI / 360), dx = eyes[0] - eye[0], dz = eyes[2] - eye[2], ya = Math.atan2(-dx, -dz) + Math.atan(u[n] * th * camera.aspect), pt = Math.atan2(eyes[1] - eye[1], Math.hypot(dx, dz)) - Math.atan(v[n] * th);
      return [eye[0] - Math.sin(ya) * Math.cos(pt), eye[1] + Math.sin(pt), eye[2] - Math.cos(ya) * Math.cos(pt)]; };
    /* THE CAR'S SHUT DOORS GIVE BACK WHO STANDS BEFORE THEM (v35.0, R240 to R242). The ride down was 13.6 s of a bare steel door while Desmond, beside him, was heard and never seen. The doors are brushed steel, and brushed steel is a poor mirror: what stands before it is there, drawn
       out sideways across the grain, a shape with no face. So once they have shut, Desmond stands in them, faint, as he talks (Master Zavier does not: he is never seen, v24.56). A true reflection: the car drawn once more from behind the doors' own plane into a small picture (three's own
       mirror's way: its Reflector; the café's phone does the same), read through a soft sideways blur; drawn only while this film shows the doors, given back with the chapter */
    const STEEL = { z: FL5.z + COR.zl + COR.wall / 2 + 0.019, k: 0, busy: false, mesh: null, cam: null, rt: null };
    const _stE = new THREE.Vector3(), _stF = new THREE.Vector3(), _stU = new THREE.Vector3(), _stC = new THREE.Vector4(), _stQ = new THREE.Vector4(), _stN = new THREE.Plane(), _stB = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    { const rt = STEEL.rt = new THREE.WebGLRenderTarget(384, 384, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); rt.texture.colorSpace = THREE.LinearSRGBColorSpace; madeTex.push(rt);
      STEEL.cam = new THREE.PerspectiveCamera(60, 1, 0.05, 14);
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: true, uniforms: { tR: { value: rt.texture }, uM: { value: new THREE.Matrix4() }, uK: { value: 0 }, uS: { value: 0.03 }, uX: { value: FL5.x } },
        vertexShader: 'uniform mat4 uM; varying vec4 vR; varying vec2 vP;\\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vR = uM * w; vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['uniform sampler2D tR; uniform float uK, uS, uX; varying vec4 vR; varying vec2 vP;',
          'void main() {',
          '  vec2 u = vR.xy / vR.w; vec3 c = vec3(0.0); float n = 0.0;',
          '  for (int i = -7; i <= 7; i++) { float a = float(i) / 7.0, g = exp(-2.4 * a * a); c += g * textureLod(tR, u + vec2(a * uS, 0.0), 1.7).rgb; n += g; }',
          '  c /= n;',
          '#ifdef TONE_MAPPING',
          '  c = toneMapping(c);',
          '#endif',
          '  float x = abs(vP.x - uX), s = fract(sin(floor(vP.x * 620.0) * 12.9898) * 43758.5453);',
          '  gl_FragColor = vec4(c * (0.90 + 0.20 * s), uK * smoothstep(0.448, 0.430, x) * smoothstep(0.002, 0.010, x) * smoothstep(0.05, 0.5, vP.y));',
          '  #include <colorspace_fragment>',
          '}'].join('\\n') });
      mats.push(m); const q = STEEL.mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.08), m); q.position.set(FL5.x, 1.045, STEEL.z); q.frustumCulled = false; q.visible = false; q.renderOrder = 2; world.add(q);
      q.onBeforeRender = (r, sc, cam) => {
        if (!(STEEL.k > 0) || STEEL.busy || cam === STEEL.cam || !cam.isPerspectiveCamera) return;
        cam.getWorldPosition(_stE); if (_stE.z <= STEEL.z + 0.05) return; STEEL.busy = true;
        const V = STEEL.cam, prevT = r.getRenderTarget(), ar = r.info.autoReset, su = r.shadowMap.autoUpdate, sn = r.shadowMap.needsUpdate, mwa = sc.matrixWorldAutoUpdate, two = 2 * STEEL.z, D = cast.desmond && cast.desmond.group && cast.desmond.group.userData.__sc;
        cam.getWorldDirection(_stF); _stU.set(0, 1, 0).transformDirection(cam.matrixWorld);
        V.position.set(_stE.x, _stE.y, two - _stE.z); V.up.set(_stU.x, _stU.y, -_stU.z); V.lookAt(_stE.x + _stF.x, _stE.y + _stF.y, two - _stE.z - _stF.z); V.projectionMatrix.copy(cam.projectionMatrix); V.updateMatrixWorld(true);
        m.uniforms.uM.value.copy(_stB).multiply(V.projectionMatrix).multiply(V.matrixWorldInverse); m.uniforms.uK.value = STEEL.k; m.uniforms.uS.value = 0.055 / (3.9 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect);
        /* (nothing behind the doors is in it: the near plane laid along the doors, as three's Reflector lays it) */
        _stN.normal.set(0, 0, 1); _stN.constant = -(STEEL.z + 0.03); _stN.applyMatrix4(V.matrixWorldInverse); _stC.set(_stN.normal.x, _stN.normal.y, _stN.normal.z, _stN.constant);
        const e = V.projectionMatrix.elements; _stQ.set((Math.sign(_stC.x) + e[8]) / e[0], (Math.sign(_stC.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); _stC.multiplyScalar(2 / _stC.dot(_stQ)); e[2] = _stC.x; e[6] = _stC.y; e[10] = _stC.z + 1; e[14] = _stC.w;
        try {
          if (D && D.out && D.meshes && D.masks) D.meshes.forEach((w, i) => { w.layers.mask = D.masks[i]; });      // (he stands beside the lens, out of its picture, where the engine draws nobody: he is in this one)
          q.visible = false; r.info.autoReset = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; sc.matrixWorldAutoUpdate = false;
          r.setRenderTarget(STEEL.rt); r.clear(); r.render(sc, V);
        } catch (x) { console.warn('e5c3: the car\\'s doors', x); }
        finally { r.setRenderTarget(prevT); q.visible = true; r.info.autoReset = ar; r.shadowMap.autoUpdate = su; r.shadowMap.needsUpdate = sn; sc.matrixWorldAutoUpdate = mwa; if (D && D.out && D.meshes) D.meshes.forEach((w) => { w.layers.mask = 0; }); STEEL.busy = false; }
      }; }
    function steelAt(k) { STEEL.k = k; if (STEEL.mesh) STEEL.mesh.visible = k > 0.002; }

    function picLift(T) {
      /* (v35.0: Desmond is seen. While he is quiet the lens lifts from the shutting doors to the floor's number over them, his shape in the steel under it; on his own line, "Brother... what was that?", it is on his face, turned to him, and stays there through the answer, which lands on him; then he
         has turned back to the doors and the number falls, floor by floor, over the two of them) */
      const FACE = T.ds53l1 - 0.13, DZ = FL5.z + CAR.z0, EB = [FL5.x - 0.30, 1.56, DZ + 1.38], DB = { x: FL5.x + 0.36, z: DZ + 0.62 }, RB = faceTo(DB.x, DB.z, EB[0], EB[2]), HB = headAt('desmond', DB.x, DB.z, 0.01, 0.15, RB), EB2 = [EB[0] + 0.05, 1.55, EB[2] - 0.07];
      const EC = [FL5.x - 0.32, 1.60, DZ + 1.46];
      const keys = [
"""),
(Y, "        keyAt(T.down - 0.01, 'car5', [FP.car5.eye[0] + 0.05, FP.car5.eye[1], FP.car5.eye[2] + 0.05], [FP.car5.at[0] - 0.3, 1.6, FP.car5.at[2]], { fp: 64, fd: 54 }),\n",
"""        keyAt(1.2, 'car5', [FP.car5.eye[0] + 0.01, FP.car5.eye[1], FP.car5.eye[2] + 0.01], [FP.car5.at[0] - 0.34, 1.51, FP.car5.at[2]], { fp: 66, fd: 56 }),
        keyAt(FACE - 0.01, 'car5', [FP.car5.eye[0] + 0.03, FP.car5.eye[1], FP.car5.eye[2] + 0.03], [FL5.x - 0.117, 1.818, DZ - 0.03], { fp: 65, fd: 55, atP: [FL5.x + 0.047, 1.79, DZ - 0.01] }),
        /* (R17: from the chest up, no hand) */
        keyAt(FACE, 'carFace', EB, faceStand(EB, HB, [46, 36], [0.06, 0.17], [0.20, 0.24]), { cut: true, fp: 46, fd: 36 }),
        keyAt(T.down - 0.01, 'carFace', EB2, faceStand(EB2, HB, [44, 34], [0.05, 0.15], [0.20, 0.23]), { fp: 44, fd: 34 }),
"""),
(Y, "        keyAt(T.down, 'carDown', [FP.car5.eye[0], FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.48, 1.49, FL5.z + CAR.z0 + 0.73], { cut: true, fp: 66, fd: 52, hold: [[FL5.x + 0.48, 1.51, FL5.z + CAR.z0 + 0.73, 0.13]] }),\n"
    "        keyAt(T.lobby - 0.01, 'carDown', [FP.car5.eye[0] + 0.05, FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.48, 1.49, FL5.z + CAR.z0 + 0.73], { fp: 64, fd: 50, hold: [[FL5.x + 0.48, 1.51, FL5.z + CAR.z0 + 0.73, 0.13]] }),\n",
"""        /* (from behind his shoulder: the number counting down over the doors, his shape in them; a phone's narrow frame holds the number and the shape) */
        keyAt(T.down, 'carDown', EC, [FL5.x + 0.201, 1.767, DZ + 0.392], { cut: true, fp: 66, fd: 56, atP: [FL5.x - 0.032, 1.746, DZ + 0.304] }),
        keyAt(T.lobby - 0.01, 'carDown', [EC[0] + 0.03, EC[1], EC[2] - 0.05], [FL5.x + 0.19, 1.80, DZ + 0.392], { fp: 65, fd: 55, atP: [FL5.x - 0.03, 1.77, DZ + 0.304] }),
"""),
(Y, "        if (t < T.lobby) { standF(cast.desmond, FL5.x + 0.42, FL5.z + CAR.z0 + 0.65, Math.PI, t); hideF(cast.pim); WORLD.liftDoors(5, 1 - smo(c01(t / 1.2))); }\n",
"""        if (t >= FACE && t < T.down) { talkF(cast.desmond, DB.x, DB.z, RB, t, T, ['ds53l1'], { talk: null }); hideF(cast.pim); WORLD.liftDoors(5, 0); }
        else if (t < T.lobby) { standF(cast.desmond, FL5.x + 0.42, FL5.z + CAR.z0 + 0.65, Math.PI, t); hideF(cast.pim); WORLD.liftDoors(5, 1 - smo(c01(t / 1.2))); }
"""),
(Y, "        hideF(cast.lily);\n        const u = c01((t - T.down) / Math.max(0.5, T.lobby - T.down));\n",
    "        hideF(cast.lily); steelAt(t < T.lobby ? 0.46 * smo(c01((t - 1.15) / 0.9)) : 0);\n        const u = c01((t - T.down) / Math.max(0.5, T.lobby - T.down));\n"),
(Y, "        WORLD.tubesAll(5, 1); WORLD.fanAt(t); WORLD.clock('11:58');\n      });\n",
    "        WORLD.tubesAll(5, 1); WORLD.fanAt(t); WORLD.clock('11:58');\n      }, null, () => steelAt(0));\n"),
]
T = [(Y, "    function steelAt(k) {", "    window.__ST = STEEL;\n    function steelAt(k) {")]
