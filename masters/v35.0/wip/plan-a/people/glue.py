# glue.py <main.js in> <main.js out>: the hundred-and-twelfth seam (ctx.lib.people) laid into the engine by unique strings. Beside L-CAM's hundred-and-eleventh: none of its lines is touched
import sys
s=open(sys.argv[1],encoding='utf-8').read(); n=0
def rep(a,b):
    global s,n
    c=s.count(a)
    if c!=1: raise SystemExit('not once (%d): %s'%(c,a[:100]))
    s=s.replace(a,b); n+=1
if 'peopleLib' in s: raise SystemExit('it is laid already')
i=s.index("import { FACES } from './faces/index.mjs';"); j=s.index('\n',i)+1
s=s[:j]+"import { peopleLib } from './people/index.mjs';    // v35.0: WHAT THE FINALE'S BODIES DO, FOR ANYBODY (the hundred-and-twelfth seam)\n"+s[j:]; n+=1
rep("const CHCTX = {\n","""/* v35.0 · THE HUNDRED-AND-TWELFTH SEAM, `ctx.lib.people` (Chad's R238 to R242, 24 Dec 2026: "improve every single chapter with this chapter 's same level of quality ... body movements"; "be very careful not to break anything"; "you can add more things ... but not delete or remove anything"): THE FINALE'S BODIES FOR
   A CHAPTER WHOSE PEOPLE WERE MADE BEFORE THEM. A chapter names the two or three people a film is about (src/people/index.mjs: every word of it is written there), and what the finale's do is laid over them: a foot that is down stays down, a walk gathers its speed, a change of pose or place is gone into, seated hands lie on their own thighs.
   LAID JUST BEFORE THE PICTURE IS DRAWN AND TAKEN OFF RIGHT AFTER IT, to the last bit: no take, path, look, film, game, save or chapter's frame ever reads a laid body (the fixture: people*). A chapter that names nobody: one test of an empty list a frame */
const PEOPLE = peopleLib(THREE, { camera, stand: FACES.stand || null, film: () => state === 'cine', snd: (name, vol, rate, pan) => muted ? null : worldSfxKeep(snd(name, vol, rate, pan)) });
const peopleAt = () => state === 'cine' && cine ? { film: true, t: cine.t, id: cine.name || cine.inPlay || (cine.film ? 'intro' : 'end' + ('ABCDEFGH'[chosen] || '')) } : { film: false, t: performance.now() / 1000, id: state === 'play' ? 'play' : state };
const CHCTX = {
  lib: { people: (T, K) => PEOPLE.people(T, K) },      // v35.0 (seam 112)
""")
rep("  clock.update();\n  const dt = Math.min(clock.getDelta(), 0.05);","  if (PEOPLE.laid) PEOPLE.off();           // (seam 112: only after a picture that broke while it was drawn)\n  clock.update();\n  const dt = Math.min(clock.getDelta(), 0.05);")
rep("  visionFrame();\n  const gwOn = gwaveFrame();","  if (PEOPLE.any) PEOPLE.lay(peopleAt());    // v35.0 (seam 112): the people a chapter has named, as the finale's stand and walk, for this one picture\n  visionFrame();\n  const gwOn = gwaveFrame();")
rep("    vmScene.updateMatrixWorld();\n    smear.at = -1;","    vmScene.updateMatrixWorld();\n    if (PEOPLE.any) PEOPLE.covered();\n    smear.at = -1;")
L=[l for l in s.split('\n') if 'renderer.setScissorTest(false); stallLog.drawMs' in l and l.startswith('  } finally { ')]
if len(L)!=1: raise SystemExit('the end of the frame: %d'%len(L))
rep(L[0]+'\n', L[0]+'\n  if (PEOPLE.laid) PEOPLE.off();\n')
c=s.count('.build(CHCTX)'); 
if c<1: raise SystemExit('no build(CHCTX)')
import re
for m in sorted(set(re.findall(r'[A-Za-z_.]+\.build\(CHCTX\)',s))): s=s.replace(m,'(PEOPLE.clear(), '+m+')')
n+=1
i=s.index('window.__enc = {'); j=s.index('\n',i); s=s[:j+1]+"  people: () => PEOPLE.report(), peopleLay: (F) => { if (PEOPLE.any) PEOPLE.lay(F); }, peopleOff: () => PEOPLE.off(),   // v35.0 (seam 112): who is laid, their feet, their changes under way; and for a check that steps a film with nothing drawn (tools/filmcheck), the laying itself\n"+s[j+1:]; n+=1
open(sys.argv[2],'w',encoding='utf-8').write(s); print(n,'laid')
