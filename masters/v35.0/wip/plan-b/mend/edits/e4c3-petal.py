KEY = 'e4c3'
Z = 'c_zfx.js'
E = [
# (after e4c3-hand) the palm's lines, half as strong: they stood on it as if inked
(Z, "      const O = { line: 1, tone: [1.10, 1.015, 0.985] };\n", "      const O = { line: 0.5, tone: [1.10, 1.015, 0.985] };\n"),
# a soft shade under the petal, so that it lies on the palm
(Z, "world.add(im); MYARMS.petal = im; }\n",
"""world.add(im); MYARMS.petal = im;
        /* (v35.0: AND IT LIES ON HIS PALM: with nothing under it it hung there. The soft shade every person of this chapter stands on, cut to a petal's size) */
        const sm = blobMat.clone(); sm.opacity = 0.62; sm.polygonOffsetUnits = -36000; mats.push(sm); const sh = MYARMS.shade = new THREE.Mesh(blobGeo, sm); sh.frustumCulled = false; sh.renderOrder = 2; sh.matrixAutoUpdate = false; im.add(sh); }      // (the petal's own child: shown, hidden and taken away with it; laid 3 mm toward the eye, or the mound of the thumb cut it along an edge)
"""),
(Z, "      MYARMS.petal.setMatrixAt(0, _ohM); MYARMS.petal.instanceMatrix.needsUpdate = true; MYARMS.petal.visible = true;\n",
"""      MYARMS.petal.setMatrixAt(0, _ohM); MYARMS.petal.instanceMatrix.needsUpdate = true; MYARMS.petal.visible = true;
      { const sh = MYARMS.shade, s = OPENHAND.petal; _ohP.addScaledVector(_ohN, -0.95 * OPENHAND.lift); _ohP.x += (-lx - fx) * 0.0021; _ohP.z += (-lz - fz) * 0.0021;
        sh.matrix.makeBasis(_ohA, _ohN, _ohY.negate()).scale(_ohS.set(s * 1.12, 1, s * 0.86)).setPosition(_ohP); sh.matrixWorldNeedsUpdate = true; }
"""),
]
