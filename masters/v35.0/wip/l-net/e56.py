import sys
R=sys.argv[1]
def edit(f,pairs):
    p=R+'/'+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(f,'ok')
edit('plant.mjs',[
 ("import { compare, shelf } from './net.mjs';","import { compare, shelf, told } from './net.mjs';"),
 ("  ['a film that breaks as it begins', 'film lost', 'lost: FILMS\\\\.lost,', 'lost: null,', 'error'] ]",
  "  ['a film that breaks as it begins', 'film lost', 'lost: FILMS\\\\.lost,', 'lost: null,', 'error'],\n  ['a frame that asks for a name nobody has', 'film lost', \"pose\\\\(P, 'kneelhold', pingOf\\\\(t, 2\\\\.5, 1\\\\.0, 6\\\\.0\\\\)\\\\);\", 'nobodyHasThis(P);', 'error'] ]"),
 ("const D = compare(C, rd(to)), hit = D.filter(is),","const D = compare(C, rd(to)), hit = kinds === 'error' && !/ITS OWN CODE BREAKS/.test(told(K, D).L[0] || '') ? [] : D.filter(is),"),
])
edit('README.md',[
 ("plants twenty faults, one at a time, and says which the net catches","plants twenty-one faults, one at a time, and says which the net catches"),
 ("A difference is told as film, second, who, how much:","**`ITS OWN CODE BREAKS`, the first line whenever the game threw an error it did not throw: read that first, the rest mostly comes of it** (a film whose frame throws stands at its end for twenty seconds and is told as sixty other things). A piece laid by line numbers alone (`patch` on a plain diff) on a chapter that has grown since does this in silence, and `node --check` passes it: lay with `git apply`, which refuses what does not fit, or `git merge-file`.\n\nA difference is told as film, second, who, how much:")])
