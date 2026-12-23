# live.py: the changes I try in the open lab before they are written into the parts
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from lp import *
def ev(src,T=60): return put(LAB,'(()=>{ %s })()'%src,T)
def wetmax(on=True):
    return ev("""const w=scene.getObjectByName("the wet road's streaks"); if(!w) return 'no streaks'; const m=w.material; if(%s){ m.blending=THREE.CustomBlending; m.blendEquation=THREE.MaxEquation; m.blendSrc=THREE.OneFactor; m.blendDst=THREE.OneFactor; m.premultipliedAlpha=true; } else { m.blending=THREE.AdditiveBlending; m.premultipliedAlpha=false; } m.needsUpdate=true; return 'streaks '+(%s?'the brightest':'summed')+' '+w.count;"""%(('true','true') if on else ('false','false')))
def desk(on=True):
    return ev("""const renderer=window.__enc.renderer; const d=%s; if(!window.PR0) window.PR0=renderer.getPixelRatio(); renderer.setPixelRatio(d?1:window.PR0); renderer.setSize(d?1280:390,d?720:844,false); camera.aspect=d?1280/720:390/844; camera.updateProjectionMatrix(); return 'page '+renderer.domElement.width+'x'+renderer.domElement.height;"""%('true' if on else 'false'))
