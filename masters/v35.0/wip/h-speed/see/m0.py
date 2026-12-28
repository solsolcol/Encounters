# m0.py <tree>/ : three's own copy of the picture chooses its place before it binds it (H-SPEED, 25 Dec 2026; found by H-LIGHT)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:130],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/patchthree.mjs',[("""  { what: 'a material\\'s envMapIntensity multiplies the scene\\'s environmentIntensity',
""","""  /* v35.0 (25 Dec 2026, H-SPEED; found by H-LIGHT: "copyTexSubImage2D: no texture bound to target" all through endings B and C in the lab). three does nothing when a place already holds the picture it is asked to bind, not even choose that place: so a picture copied twice with nothing drawn between
     (the finishing pass's, on a frame that draws no world) was copied into whatever place had been chosen last: into nothing, or into another picture. The place is chosen first */
  { what: 'the picture is copied into the place it was meant for',
    orig: '\\t\\t\\ttextures.setTexture2D( texture, 0 );\\n\\n\\t\\t\\t_gl.copyTexSubImage2D( _gl.TEXTURE_2D, level, 0, 0, x, y, width, height );\\n',
    ours: '\\t\\t\\tstate.activeTexture( _gl.TEXTURE0 ); textures.setTexture2D( texture, 0 );      // encounters v35.0 (tools/patchthree.mjs)\\n\\n\\t\\t\\t_gl.copyTexSubImage2D( _gl.TEXTURE_2D, level, 0, 0, x, y, width, height );\\n' },
  { what: 'a material\\'s envMapIntensity multiplies the scene\\'s environmentIntensity',
""")])
edit('fixturetest.mjs',[("""/* v35.0 (25 Dec 2026, H-SPEED; R157, R239) · WHAT IS HIDDEN IS NOT GONE THROUGH""","""/* v35.0 (25 Dec 2026, H-SPEED; found by H-LIGHT) · A PICTURE COPIED TWICE WITH NOTHING DRAWN BETWEEN LANDS BOTH TIMES (tools/patchthree.mjs): three forgets to choose the place when the place already holds it, and the copy went wherever the last one chosen was */
K.copyTwice = await p.evaluate(() => { const E = window.__enc, T = E.stage.three, R = E.renderer, gl = R.getContext(), t = new T.FramebufferTexture(8, 8), was = R.getRenderTarget(); try { R.setRenderTarget(null); R.copyFramebufferToTexture(t); while (gl.getError()) { /* what was there before */ }
  R.state.bindTexture(gl.TEXTURE_2D, R.properties.get(t).__webglTexture, gl.TEXTURE0); R.state.activeTexture(gl.TEXTURE0 + 3); gl.bindTexture(gl.TEXTURE_2D, null); R.copyFramebufferToTexture(t); return gl.getError() === gl.NO_ERROR; } finally { R.setRenderTarget(was); t.dispose(); R.resetState(); } }).catch(e => String(e && e.message || e)); if (K.copyTwice !== true) console.log('a picture copied twice:', K.copyTwice);
/* v35.0 (25 Dec 2026, H-SPEED; R157, R239) · WHAT IS HIDDEN IS NOT GONE THROUGH""")])
