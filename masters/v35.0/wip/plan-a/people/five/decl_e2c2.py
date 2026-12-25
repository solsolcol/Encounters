import sys
f=sys.argv[1]; s=open(f,encoding='utf-8').read(); a="    const encik = mkRig('encik2', { x: ENC.x, z: ENC.z, ry: ENC.ry, height: 1.72, idle: 'Idle_9' });\n"; assert s.count(a)==1
b="""    /* v35.0 (R238 to R242): THE SERGEANT STANDS, TURNS AND WALKS AS A MAN DOES, laid over his takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm his own take's. He came round by fifty degrees in one picture as he set off for the stairs, and his talking take leapt each time it began again */
    if (ctx.lib) ctx.lib.people(THREE, { who: { encik: { P: () => encik, not: ['play'], rock: true, knee: true, seed: 23 } } });
"""
open(f,'w',encoding='utf-8').write(s.replace(a,a+b)); print('declared')
