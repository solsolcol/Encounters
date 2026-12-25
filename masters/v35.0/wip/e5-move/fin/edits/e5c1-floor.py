KEY = 'e5c1'
W = 'b_world.js'
E = [
(W, "      glow(-1.2, -0.45, 0.2, 1.6, 0xe8f4ff, 0.45, null, 'street');\n",
"""      /* (v35.0: her living room is over the shop, and the top of this tube's glow, a card 1.6 m across, came up through her floor: from over her table a pale patch lay on the boards by the rattan chair, cut off along a dead straight line. Whoever looks from above her floor has the floor between: it is not drawn for him) */
      { const G0 = glow(-1.2, -0.45, 0.2, 1.6, 0xe8f4ff, 0.45, null, 'street'), e0 = new THREE.Vector3(); let o = G0.m.opacity; G0.q.onBeforeRender = (r, sc, cam, g, m) => { if (m.opacity > 0) o = m.opacity; m.opacity = cam.getWorldPosition(e0).y > -0.15 ? 0 : o; }; }
"""),
]
