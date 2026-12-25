# cutC.py <tree> : THE FILM'S SOUNDS ARE WAITED FOR BESIDE THE WORLD, NOT BEFORE IT
from cutlib import *
s=get('src/main.js')
s=rep(s,"""    whenDecoded(introSamples(), () => whenWorldReady(() => {
      pre.intro = false;
""","""    /* (24 Dec 2026, the wait measured: the world used to be asked whether it was ready only once every one of the film's sounds was unpacked, or four seconds had gone; the finale has more of them than four seconds unpack, so its world
       stood ready and waited. The sounds are unpacked while the world is got ready, and waited for once, after it, just below) */
    whenWorldReady(() => {
      pre.intro = false;
""")
s=rep(s,"""        cine.film = true;          // v6.4: a skip by gesture may re-lock the mouse (skipFilmOrScene)
        cine.name = 'intro';       // (seam 111)
      });
    }, WORLD_CAP, true));
  });
}
""","""        cine.film = true;          // v6.4: a skip by gesture may re-lock the mouse (skipFilmOrScene)
        cine.name = 'intro';       // (seam 111)
      });
    }, WORLD_CAP, true);
  });
}
""")
put('src/main.js',s); print('C laid')
