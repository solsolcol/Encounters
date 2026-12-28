# the kit's own helpers handed on from chapter to chapter: named for the three chapters that never call them, as the finale's are (their motion checks were red on today's tip for these alone)
import sys,json
p=sys.argv[1]+'tools/filmcheck/words.json'; s=open(p,encoding='utf-8').read(); a=' { "ch": "e4c5", "words": "vec3 unl = diffuseColor.rgb * uLevel;",'
assert s.count(a)==1; new=''
for ch,look in (('e5c2',False),('e5c3',True),('e5c4',True)):
    new+=' { "ch": "%s", "words": "#include <map_fragment>", "in": "hueTurn", "why": "a helper of the kit the chapters hand on (episode 4 chapter 2\'s soda bottles): this chapter turns no picture\'s hue" },\n'%ch
    if look:
        for w in ('#include <map_fragment>','#include <tonemapping_fragment>'): new+=' { "ch": "%s", "words": "%s", "in": "lookD", "why": "Grandmaster Pho\'s own look, handed on with the kit: he is not in this chapter" },\n'%(ch,w)
s=s.replace(a,new+a); json.loads(s); open(p,'w',encoding='utf-8').write(s); print('seven rows for three chapters')
