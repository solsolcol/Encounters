"""edit23.py: the five whose hands were in their pockets stand on their own stand in play too"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
C=E('c_cast.js')
C.rep("    function castOne(name) {\n      const R = ROLES[name].use, sk = {};","""    /* (28 Dec 2026: these five rested with both hands in their pockets, or in their dress: 10 to 15 cm inside the body, right from in front alone: from beside or behind an arm ran into the shirt and ended, a stranger wrote "stumps". They rest on a stand of their own, Stand_L, both hands hanging in sight: c_ygait.js, people/moves.sh. What was made right on their old rest, EASY54, stays on that take alone) */
    const TWO54 = ['desmond', 'benny', 'meiling', 'ravi', 'mala'];
    function castOne(name) {
      const R = ROLES[name].use, sk = {}, own = TWO54.includes(name) ? 'Stand_L' : R.rest;""",'castOne')
C.rep("const o = { y: 0, take: R.rest, talk: R.talk || null,","const o = { y: 0, take: own, talk: R.talk || null,",'take')
C.rep("P.name54 = name; P.takes54 = R;","P.name54 = name; P.takes54 = own === R.rest ? R : Object.assign({}, R, { rest: own });",'takes54')
C.done()
