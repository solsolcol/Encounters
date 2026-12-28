# how far his standing runs ahead of a film's clock, the same at every film's beginning
import sys
p=sys.argv[1]+'masters/v33.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read()
a="        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; F1.looks = null; F1.starts = null; noHands(); packOn(null, false); },"
assert s.count(a)==1
b="""        /* (24 Dec 2026, DESK B, found by the recorder: `rOff`, how far ahead of the film's clock somebody stands in his rest (standF, turnF), was whatever the film BEFORE had left on him, and a walk made before a film's first stand settled into that moment of his rest:
           ending A's second road was not the same film first in a sitting and after another. He stands 1.7 s ahead of her in every film but the opening, where his first stand, at the desk, is at the film's own moment; so every film begins with that, and his first walk ends in the
           very moment he then stands in) */
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; F1.looks = null; F1.starts = null; for (const P of people) P.rOff = P === cast.zavier && name !== 'open' ? 1.7 : 0; noHands(); packOn(null, false); },"""
s=s.replace(a,b); open(p,'w',encoding='utf-8').write(s); print('his lead, the same at every beginning')
