# decl5.py <chapter> <file> : lays that chapter's declaration in a part of it or in its made file (the same words in both)
import sys
ch,f=sys.argv[1:3]; s=open(f,encoding='utf-8').read()
LIB='laid over the takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm its own take\'s'
W={
'e3c4':("      talk: 'Talk_with_Hands_Open', talkWeight: 0.85, look: 1, armFix: { sh: 6, arm: 7 } });\n    solids.push(hidBox(0.5, 1.6, 0.5, TOWN.x - TX, 0.8, TOWN.z, worldT));\n",
"""    /* v35.0 (R238 to R242): THE TOWKAY STANDS AND TURNS AS PEOPLE DO, """+LIB+""". He went from foot to foot by a sixth of a phone's picture as he spoke, and came round to the shelf all at once */
    if (ctx.lib) ctx.lib.people(THREE, { who: { towkay: { P: () => tLive.owner, not: ['play'], rock: true, seed: 31, leg: 0.5 } } });
"""),
'e3c3':("    const staff  = mkRig('staffman', { x: STAFF.x, z: STAFF.z, ry: Math.PI / 2, height: 1.73, idle: 'Idle_9', look: 0.6, armFix: { sh: 6, arm: 7 } });\n",
"""    /* v35.0 (R238 to R242): THE OWNER, HIS STAFF MAN, THE MAN WHO PASSES AND THE MEDIUM STAND, WALK AND TURN AS PEOPLE DO, """+LIB+""". The owner swung round on the spot in one picture of thirty as he left his counter, and he and the medium went from foot to foot while they spoke */
    if (ctx.lib) { const OWN = { not: ['play'], rock: true }; ctx.lib.people(THREE, { who: {
      owner: { ...OWN, P: () => owner, seed: 29, leg: 0.5 }, staff: { ...OWN, P: () => staff, seed: 43, leg: 0.5 }, passer: { ...OWN, P: () => passer, seed: 59 }, medium: { ...OWN, P: () => medium, seed: 71, leg: 0.4 } } }); }
"""),
'ch5':("    let maMixer = null;\n",
"""    /* v35.0 (R238 to R242): THE TANG-KI AND MA STAND, WALK AND TURN AS PEOPLE DO, """+LIB+""". He set off, stopped and came round in one picture, eight times in the four endings and the opening */
    if (ctx.lib) { const him = { group: tangki, get mixer() { return tangMixer; }, get ready() { return !!tangMixer; } }, her1 = { group: ma, get mixer() { return maMixer; }, get ready() { return !!maMixer; } };
      ctx.lib.people(THREE, { who: { tangki: { P: () => him, not: ['play'], rock: true, seed: 31, leg: 0.5 }, mother: { P: () => her1, not: ['play'], rock: true, seed: 53, leg: 0.6 } } }); }
"""),
'ch3':("    auntie.rotation.y = Math.PI / 2 - 0.25;\n    world.add(auntie);\n",
"""    /* v35.0 (R238 to R242): THE AUNTIE STANDS AND TURNS AS PEOPLE DO, """+LIB+""". She was swung round on the spot in one picture as the last ending begins, and went from foot to foot as she spoke */
    if (ctx.lib) { const her3 = { group: auntie, get mixer() { return auntMixer; }, get ready() { return !!auntMixer; } };
      ctx.lib.people(THREE, { who: { auntie: { P: () => her3, not: ['play'], rock: true, seed: 47, leg: 0.6, slow: 1.2 } } }); }
"""),
'ch2':("    let mumMixer = null, mumHead = null, mumTalk = 0;\n",
"""    /* v35.0 (R238 to R242): MA WALKS, STOPS AND TURNS AS PEOPLE DO, """+LIB+""" */
    if (ctx.lib) { const her2 = { group: mother, get mixer() { return mumMixer; }, get ready() { return !!mumMixer; } };
      ctx.lib.people(THREE, { who: { mother: { P: () => her2, not: ['play'], rock: true, seed: 53, leg: 0.6 } } }); }
""")}
a,b=W[ch]; assert s.count(a)==1,(ch,f,s.count(a)); open(f,'w',encoding='utf-8').write(s.replace(a,a+b)); print(ch,'declared')
