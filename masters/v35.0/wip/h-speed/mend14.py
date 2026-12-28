import sys
R=sys.argv[1]; p='masters/v33.0/parts/b_world.js'
s=open(R+p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:120],s.count(a)); s=s.replace(a,b)
# the glass keeps its own turn in the order; what asks for its picture goes first
rep("      glass.onBeforeRender = draw; glass.encFirst = -3;      // (v34.0, H-SPEED: before every other solid thing, so its picture is made before the frame is begun, never in the middle of it: a phone's card would put the half-drawn frame away and fetch it back)\n",
    "      glass.onBeforeRender = () => {}; askFirst(glass, draw);      // (its own hook stays, empty: whatever has one is left out of the soft focus's depth)\n")
i=s.index("      /* (v34.0, H-SPEED) the road itself is see-through and among the last things drawn"); j=s.index("m.add(ask); }\n",i)+len("m.add(ask); }\n")
s=s[:i]+"      m.onBeforeRender = () => {}; askFirst(m, (r, sc, cam) => { if (draw(r, sc, cam)) { cityPx(r, r.getRenderTarget()); worldTick(cam, r); } }); }      // (all that the street under the road set for its own eye, put back by the same tick that set it for the picture's)\n"+s[j:]
rep("m.visible = true; if (WET.mesh) WET.mesh.visible = wv; MIR.busy = false; const vp = camera.viewport; if (vp !== undefined) renderer.state.viewport(vp); } };",
    "m.visible = true; if (WET.mesh) WET.mesh.visible = wv; MIR.busy = false; const vp = camera.viewport; if (vp !== undefined) renderer.state.viewport(vp); } return true; };")
rep("    const MIR = { busy: false, n: 0, list: [], warmed: false, whole: false, part: null, sz: new THREE.Vector2(),",
    """    /* (24 Dec 2026, H-SPEED) A PICTURE INSIDE THE PICTURE IS MADE BEFORE THE FRAME IS BEGUN. A glass drew its picture when its own turn came, with half the room already on the page; the wet road, see-through, with nearly all of it. A phone's card draws in tiles: turned to another
       picture half way it puts the whole half-made frame away, four samples a point, and fetches it back after. So a thing of no size, hung on the glass or the road and drawn before every solid thing (encFirst, tools/patchthree.mjs), asks for the picture; the glass keeps its own place in the order */
    const ASK55 = { g: null, m: null };
    function askFirst(host, fn) {
      if (!ASK55.g) { ASK55.g = new THREE.BufferGeometry(); ASK55.g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)); owned.push(ASK55.g); ASK55.m = B({ color: 0x000000, fog: false }); }
      const q = new THREE.Mesh(ASK55.g, ASK55.m); q.name = 'asks for the picture in it, before the frame'; q.frustumCulled = false; q.castShadow = q.receiveShadow = false; q.encFirst = -3; q.onBeforeRender = (r, sc, cam) => { if (!MIR.busy) fn(r, sc, cam); }; host.add(q); return q;
    }
    const MIR = { busy: false, n: 0, list: [], warmed: false, whole: false, part: null, sz: new THREE.Vector2(),""")
open(R+p,'w',encoding='utf-8').write(s); print('b_world.js: the pictures asked for first')
