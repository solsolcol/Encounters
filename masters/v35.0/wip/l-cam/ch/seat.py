# seat.py <a folder with src/>: THE SEAM'S ONE MEND, laid on whatever the engine is now: whoever sits in a chair or on a sofa has their eyes inside its solid block; what holds the eyes hides nothing from a lens in front of them
import sys
R = sys.argv[1].rstrip('/') + '/'
def ed(f, a, b):
    s = open(R + f, encoding='utf-8').read(); assert s.count(a) == 1, (f, s.count(a)); open(R + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('src/films/over.mjs', "if (K.solid && K.solid(V)) return false; }", "if (K.solid && K.solid(V, E)) return false; }")
ed('src/main.js', "  solid: v => BLOCKERS.some(b => b.containsPoint(v)), cue:", "  solid: (v, e) => BLOCKERS.some(b => b.containsPoint(v) && !(e && b.containsPoint(e))),      // (a chair or a sofa is solid from the floor to a metre and more, and whoever sits in it has their eyes INSIDE that block: what holds the eyes hides nothing from a lens before them)\n  cue:")
