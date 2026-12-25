    /* v35.0 (R238 to R242): Ryan and Auntie Lily stand, walk and sit as the finale's people do, in the films alone: what is laid is laid over the takes and the paths above for the one picture and taken off again (src/people/index.mjs). Up in the tree Ryan is let be */
    if (ctx.lib) ctx.lib.people(THREE, { who: {
      ryan: { P: () => cast.ryan, not: ['play'], seat: true, seed: 11, leg: 0.6, carried: () => cast.ryan.group.position.y > 0.4 },
      lily: { P: () => cast.lily, not: ['play'], seat: true, seed: 23, leg: 0.75 } } });
