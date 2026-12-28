KEY = 'e5c1'
W = 'b_world.js'
Y = 'c_yfilm2.js'
E = [
# laid after E5-MOVE's second round (whose difference was cut over the line as it was): ending C on a phone, the figure in the glass eleven centimetres aside: the one lit window across touched its head
(Y, "[F2HX - 1.95, -1.95]]", "[F2HX - 1.84, -1.95]]"),
# (25 Dec 2026, a blind judge of the wide page: "his feet hang in the air, well above the balcony floor ... as small as the potted plant"; on a phone, where the call in his hand covers its legs, it was right): there it stands over the phone in his hand too, nearer, and below the thighs there is nothing of it
(Y, "    const F2SHAPE = { A: [[F2HX - 0.36, -0.5], ", "    /* (a wide page's third number: how much larger it is there, and below its thighs nothing of it is seen: with its feet in the picture it hung over the balcony's edge, as small as the plant there. In A and B it stands over the phone in his hand; in C, where his own place in the glass would be there, beside the plant) */\n    const F2SHAPE = { A: [[F2HX - 1.42, -0.5, 1.3], "),
(Y, " B: [[F2HX - 0.6, -0.5], [F2HX - 2.02, -1.92]], C: [[F2HX - 0.65, -1.0], ", " B: [[F2HX - 2.15, -0.5, 1.3], [F2HX - 2.02, -1.92]], C: [[F2HX + 0.25, -1.0, 1.4], "),
(W, "uC: { value: new THREE.Vector2(0.42, 1.0) } },", "uC: { value: new THREE.Vector2(0.42, 1.0) }, uL: { value: 0 } },"),
(W, "uniform vec2 uC; varying vec4 vR;',", "uniform vec2 uC; uniform float uL; varying vec4 vR;',"),
(W, "float f = 1.0 - clamp(s.a, 0.0, 1.0), l = dot(", "float f = (1.0 - clamp(s.a, 0.0, 1.0)) * mix(1.0, smoothstep(-0.98, -0.40, q.y), uL), l = dot("),
(W, "          if (S) { S.position.set(NGLASS.at[0], 0, NGLASS.at[1]);", "          const sz = NGLASS.at[2] || 1; m.uniforms.uL.value = NGLASS.at[2] ? 1 : 0;\n          if (S) { S.scale.setScalar(sz); S.position.set(NGLASS.at[0], 0, NGLASS.at[1]);"),
(W, "_ngU.set(NGLASS.at[0], 1.05, NGLASS.at[1]).applyMatrix4(V.matrixWorldInverse);", "_ngU.set(NGLASS.at[0], 1.05 * sz, NGLASS.at[1]).applyMatrix4(V.matrixWorldInverse);"),
(W, "0.5 * NGLASS.r[0] * P[0] / d, 0.5 * NGLASS.r[1] * P[5] / d); }", "0.5 * sz * NGLASS.r[0] * P[0] / d, 0.5 * sz * NGLASS.r[1] * P[5] / d); }"),
]
