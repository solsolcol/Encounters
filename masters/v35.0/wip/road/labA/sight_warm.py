# sight_warm.py <a tree's root> : the world and his hands drawn once under the curtain into the targets the open sight draws them into (src/main.js, warmWorld)
import sys
p = sys.argv[1].rstrip('/') + '/src/main.js'; t = open(p, encoding='utf-8').read()
a = """      renderer.setRenderTarget(fx.state.spirit); scene.background = null;
      try { warmGeometry(renderer, scene, vc, true); } finally { scene.background = bg; renderer.setRenderTarget(prev); }
"""
if t.count(a) != 1: sys.exit('sight_warm: %d times' % t.count(a))
b = a + """      /* v35.0 (28 Dec 2026, R157: "do not cause sudden stutter, pauses or performance drops"; tools/probes/glstate.mjs): AND THE WORLD ITSELF, AND HIS HANDS, ONCE INTO THE TARGETS THE OPEN SIGHT DRAWS THEM INTO. Their programs for those targets were made above, but a phone whose browser draws through Vulkan builds what it needs for a program
         in a target on the frame that first draws it there: with the sight opened in episode 5 chapter 4's film at the fence, thirty-one things at once. Into one pixel, whatever is hidden shown, like every drawing here */
      try { renderer.setRenderTarget(fx.state.world); warmGeometry(renderer, scene, camera, true, true); renderer.setRenderTarget(fx.state.hands); warmGeometry(renderer, vmScene, vmCam, true); } finally { renderer.setRenderTarget(prev); }
"""
open(p, 'w', encoding='utf-8').write(t.replace(a, b)); print('sight warm laid')
