# glue.py <main.js in> <main.js out>: the hundred-and-eleventh seam laid into the engine by unique strings (every one must be there once)
import sys
s=open(sys.argv[1],encoding='utf-8').read(); n=0
def rep(a,b):
    global s,n
    c=s.count(a)
    if c!=1: raise SystemExit('not once (%d): %s'%(c,a[:90]))
    s=s.replace(a,b); n+=1
rep("import { FACES } from './faces/index.mjs';      // v34.0: THE EXPRESSION ENGINE (the hundred-and-tenth seam)\n",
    "import { FACES } from './faces/index.mjs';      // v34.0: THE EXPRESSION ENGINE (the hundred-and-tenth seam)\nimport { filmLife } from './films/over.mjs';    // v35.0: A HAND ON EVERY FILM'S CAMERA (the hundred-and-eleventh seam)\n")
# the look of one film
rep("function gradeDeclOf(ch) { return ch && ch.render && ch.render.grade && typeof ch.render.grade === 'object' ? ch.render.grade : null; }",
    """function gradeDeclOf(ch) { return ch && ch.render && ch.render.grade && typeof ch.render.grade === 'object' ? ch.render.grade : ch && ch.filmLife && lifeFilm && !(vis.on || vis.r > 0) ? LIFE.lookOf(ch.filmLife, lifeFilm.name, lifeFilm.t) : null; }      // (never over Spirit Vision: that has its own white and its own red)
/* v35.0 · THE HUNDRED-AND-ELEVENTH SEAM, `filmLife` (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; R241: nothing in an older chapter is removed): THE LIFE THE FINALE'S
   CAMERA HAS, FOR A FILM WRITTEN WITHOUT IT. A chapter says, film by film, how much of an operator's hand there is on the lens, where it is held still, whose face the focus is on, and which of the film's looks it wears (src/films/over.mjs: every word of it is written there; the arithmetic is the finale's own, src/films/hand.mjs).
   The films keep every shot they have. The hand is laid on the lens after the whole frame has been worked out and only while its picture is drawn (lifeLay, in the frame loop), and taken off again to the last bit: no film, save, mark, minigame or chapter's frame ever sees it.
   A film's look rides the ninety-fourth seam: while the film plays, the chapter is as one that had declared it; it comes in from the picture as it stands (at once where the film begins on black) and goes out when the film is over, and play is never graded and pays nothing. A chapter with a look of its own (`render.grade`) keeps that.
   ABSENT, or a film not named: nothing is laid, looked for or drawn, bit for bit as before (the fixture: life*) */
const LIFE = filmLife(THREE, { scene, camera, focus: o => kitFocus(o, { secs: 0 }), head: who => (stage && typeof stage.filmHead === 'function' ? stage.filmHead(who) : null),
  solid: v => BLOCKERS.some(b => b.containsPoint(v)), cue: (who, how) => { if (stage && typeof stage.filmCut === 'function') try { stage.filmCut(who, how); } catch (err) { console.warn('filmCut', err); } } });
let lifeC = null, lifeT0 = 0, lifeFilm = null;      // (lifeFilm: the film that is playing. `cine` itself is declared far below, and a stage may ask for a look while it is being built)
function lifeLay() {
  const now = performance.now() / 1000, L = CH.filmLife;
  if (state === 'cine' && cine) {
    if (lifeC !== cine) { lifeC = cine; LIFE.begin(cine.name || '', LIFE.declOf(L, cine.name)); }
    return LIFE.lay({ t: cine.t, dur: cine.dur, event: evActive(), now, black: cine.dark });
  }
  if (state === 'play' && L.play && !tag.on) {      // (the breath alone, and only where a chapter asks for it: a mark and a tap are read from the lens as it is)
    if (lifeC !== 'play') { lifeC = 'play'; lifeT0 = now; const D = LIFE.declOf(L, 'play'); LIFE.begin('play', D ? { breath: D.breath } : null); }
    return LIFE.lay({ t: now - lifeT0, dur: Infinity, event: evActive(), now });
  }
  lifeC = null; return false;
}
/* a film's look coming (d) or going (null): grade.film 1 while it is on, 2 while it goes out */
function gradeFilm(d) {
  const was = gradeOf(grade.decl && grade.cur ? grade.cur : null, GRADE_NONE), within = !!d && grade.film === 1 && grade.filmOf === lifeFilm; if (d) grade.filmOf = lifeFilm;      // (within one film: its next place, at a cut)
  grade.src = d; grade.film = d ? 1 : 2;
  if (d) { grade.decl = gradeOf(d, GRADE_NONE); gradeBuild(); }
  grade.cur = was; grade.from = was; grade.to = d ? gradeOf(grade.decl, GRADE_NONE) : gradeOf(null, GRADE_NONE); grade.t = 0; grade.secs = 0.9; grade.last = performance.now();
  if (within || (d && lifeFilm && lifeFilm.dark && lifeFilm.t < 0.5)) { grade.cur = grade.to; grade.from = grade.to = null; grade.t = 1; }
}""")
rep("  const d = gradeDeclOf(CH);\n  if (d === grade.src) return;\n  grade.src = d;\n",
    """  const d = gradeDeclOf(CH);
  if (d === grade.src) { if (grade.film === 2 && !grade.to) { grade.film = 0; grade.decl = grade.cur = null; gradeFree(); focusFree(); } return; }      // (seam 111: a film's look has gone out)
  if (grade.src !== undefined && (d ? CH.filmLife && !(CH.render && CH.render.grade) : grade.film === 1)) { gradeFilm(d); return; }
  grade.film = 0;
  grade.src = d;
""")
rep("function focusWarm() {\n  if (!gradeDeclOf(CH)) return;\n",
    """function focusWarm() {
  if (CH.filmLife) { LIFE.warm(CH.filmLife); if (LIFE.asksLook(CH.filmLife)) gradeBuild(); }      // (seam 111: whoever a film may look at is read under the cover, and a film's look has its program made there)
  if (!gradeDeclOf(CH) && !(CH.filmLife && LIFE.asksFocus(CH.filmLife))) return;
""")
# the films' names
rep("  c.film = true;                 // a skip by gesture may re-lock the mouse (skipFilmOrScene): play follows\n  c.inPlay = key;\n",
    "  c.film = true;                 // a skip by gesture may re-lock the mouse (skipFilmOrScene): play follows\n  c.inPlay = key; c.name = key;  // (seam 111: `name`, what a film is called in `filmLife`)\n")
rep("  playCineFn(sceneFn, onDone);\n};\n", "  playCineFn(sceneFn, onDone);\n  cine.name = 'end' + 'ABCDEFGH'[i];      // (seam 111)\n};\n")
rep("        cine.film = true;          // v6.4: a skip by gesture may re-lock the mouse (skipFilmOrScene)\n", "        cine.film = true;          // v6.4: a skip by gesture may re-lock the mouse (skipFilmOrScene)\n        cine.name = 'intro';       // (seam 111)\n")
rep("      cine.film = true;                  // (a skip by gesture may re-lock the mouse, as an opening's)\n", "      cine.film = true;                  // (a skip by gesture may re-lock the mouse, as an opening's)\n      cine.name = 'closing';             // (seam 111)\n")
rep("  cineFadeEl.style.opacity = String(startFade);\n  document.exitPointerLock?.();\n}\n", "  cineFadeEl.style.opacity = String(startFade); c.dark = startFade >= 1;      // (seam 111: whether it begins on black)\n  document.exitPointerLock?.();\n}\n")
rep("  cine = c;\n  state = 'cine';\n","  cine = c; lifeFilm = c;\n  state = 'cine';\n")
rep("  if (!c) return;\n  cine = null;\n  cineDuck = null;                  // the room tone comes back up with the world\n","  if (!c) return;\n  cine = null; lifeFilm = null;\n  cineDuck = null;                  // the room tone comes back up with the world\n")
# the frame
rep("  if (shadowDirty > 0) { renderer.shadowMap.needsUpdate = true; shadowDirty--; }\n  cullInstances(camera, renderer.shadowMap.needsUpdate",
    "  if (shadowDirty > 0) { renderer.shadowMap.needsUpdate = true; shadowDirty--; }\n  if (CH.filmLife) lifeLay();                // v35.0 (seam 111): a hand on the lens, for this one picture\n  cullInstances(camera, renderer.shadowMap.needsUpdate")
L=[l for l in s.split('\n') if 'renderer.setScissorTest(false); stallLog.drawMs' in l and l.startswith('  } finally { ')]
if len(L)!=1: raise SystemExit('the end of the frame: %d'%len(L))
rep(L[0], L[0].replace('  } finally { ', '  } finally { if (LIFE.laid) LIFE.off(); ', 1))
rep("  mothOff();                        // v33.0 (seam 92): nor a moth at its lamp\n", "  mothOff();                        // v33.0 (seam 92): nor a moth at its lamp\n  if (lifeC) { lifeC = null; LIFE.forget(); }   // v35.0 (seam 111): nor a hand still on the lens\n")
i=s.index('window.__enc = {'); j=s.index('\n',i); s=s[:j+1]+"  life: () => LIFE.report(),       // v35.0 (seam 111): what is laid on the lens, its cuts, whom it looks at\n"+s[j+1:]; n+=1
open(sys.argv[2],'w',encoding='utf-8').write(s); print(n,'laid')
