KEY = 'e4c1'
E = [
('e4c1.js', "          pk.add(m); yard.pickupModel = m;\n",
"""          pk.add(m); yard.pickupModel = m;
          /* THE SKY IN THE GLASS ROOF (v35.0, R240). Chad's truck has a roof of dark glass from the sun visors to the back seats; its file gives it as a black shell with a thin clear pane 3 cm under it, so in every shot of Pong at the wheel (the opening, endings A, B and C) nearly half of a phone's picture was a pure
             black hole over a golden evening. His file is not touched: a pane of our own is laid 4 mm under that clear one, on its own curve (read off the file, point by point), and shows what such a glass shows from inside: the yard's own sky where the eye looks through it, the same photograph and the
             same tint as the dome's, taken down as tinted glass takes it, a little of the cab's light on it where it is seen aslant, and the black band baked round its edge, breaking into dots. Shown from inside alone (cabSync); no light is added */
          { const nx = 12, nz = 14, x0 = -0.565, x1 = 0.565, z0 = -0.375, z1 = 0.885, g = new THREE.PlaneGeometry(1, 1, nx, nz), p = g.attributes.position;
            for (let i = 0; i <= nz; i++) for (let j = 0; j <= nx; j++) { const x = x0 + (x1 - x0) * j / nx, z = z0 + (z1 - z0) * i / nz; p.setXYZ(i * (nx + 1) + j, x, Math.max(1.830, 1.8445 - 0.0173 * z - 0.030 * Math.abs(x)) - 0.004, z); }
            const rm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, toneMapped: false, uniforms: { tS: { value: null }, uT: { value: domeLive.tint }, uR: { value: new THREE.Vector4(x0, x1, z0, z1) } },
              vertexShader: 'varying vec3 vP; varying vec3 vD;\\nvoid main() { vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vD = w.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * w; }',
              fragmentShader: ['uniform sampler2D tS; uniform vec3 uT; uniform vec4 uR; varying vec3 vP; varying vec3 vD;',
                'void main() {',
                '  vec3 d = normalize(vD); float th = acos(clamp(d.y, -1.0, 1.0)) / ' + DOME_THETA.toFixed(6) + ';',
                '  vec3 sky = textureLod(tS, vec2(fract(atan(d.z, -d.x) / 6.2831853 + 1.0), clamp(th, 0.0, 1.0)), 1.0).rgb * uT;',
                '  float f = pow(1.0 - clamp(d.y, 0.0, 1.0), 4.0);',
                '  vec3 c = sky * vec3(0.40, 0.44, 0.47) * (1.0 - 0.55 * f) + vec3(0.040, 0.037, 0.034) * f;',
                '  vec2 q = min(vP.xz - uR.xz, uR.yw - vP.xz) - vec2(0.045, 0.035); float e = min(q.x, q.y);',      // (metres in from the black band's edge)
                '  vec2 h = fract(vP.xz * 90.0) - 0.5; float dot_ = smoothstep(0.0, 0.10, length(h) - 0.42 * clamp(1.0 - (e - 0.012) / 0.045, 0.0, 1.0));',
                '  c *= smoothstep(0.004, 0.014, e) * mix(1.0, 0.25 + 0.75 * dot_, step(e, 0.057));',
                '  gl_FragColor = vec4(c + vec3(0.0035), 1.0);',
                '  #include <colorspace_fragment>',
                '}'].join('\\n') });
            mats.push(rm); const rp = yard.roofPane = new THREE.Mesh(g, rm); rp.visible = false; rp.castShadow = rp.receiveShadow = false; rp.onBeforeRender = () => { rm.uniforms.tS.value = domeLive.mat && domeLive.mat.map; }; m.add(rp); }
"""),
('e4c1.js', "        for (const g of yard.pickupGlass || []) g.visible = !on;\n        for (const o of cab.drawn || []) o.visible = false; }\n",
"        for (const g of yard.pickupGlass || []) g.visible = !on; if (yard.roofPane) yard.roofPane.visible = on && !!(domeLive.mat && domeLive.mat.map);\n        for (const o of cab.drawn || []) o.visible = false; }\n"),
]
