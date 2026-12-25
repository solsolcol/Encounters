import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 (" return ok(g); }, no); }; },\n",
  """ return ok(g); }, no); };
      /* TRY=people, TRY=camera, or both (filmcheck.mjs): what the finale's own two shared libraries would do to this chapter if it asked for them, in their plainest form, before a line of it is written: everybody given to ctx.lib.people, and an operator's hand, a breath, steps and soft beginnings under every film */
      const TR = window.__TRY || ''; if (/camera/.test(TR)) for (const k in window.__CHAPTERS__ || {}) { const c = window.__CHAPTERS__[k]; if (c && !c.filmLife) c.filmLife = { '*': { hand: 1, breath: 0.8, walk: 1, soft: 1 } }; } if (/people/.test(TR) && ctx.lib && ctx.lib.people) { const who = {}; for (let i = 0; i < 24; i++) who['n' + i] = { P: () => Y.tried[i] || null }; ctx.lib.people(ctx.THREE, { who }); } },
    /* somebody as that library takes them: the chapter's own person, or the highest thing over a found body that holds nobody else, with its mixer */
    raw(Q) { if (!Q.root) return Object.getPrototypeOf(Q); const n = (o) => { let k = 0; o.traverse(m => { if (m.isSkinnedMesh) k++; }); return k; }, k = n(Q.root); let g = Q.root; while (g.parent && g.parent !== K.scene && n(g.parent) === k) g = g.parent; return { key: Q.key, group: g, mixer: Q.mixer }; },
"""),
 ("name: '', dur: 0, hand, now: now0,", "name: '', dur: 0, hand, now: now0, tried: [],"),
 ("o[k] = Y.whole(o[k]); } return o; };", "o[k] = Y.whole(o[k]); } if (window.__TRY && !Y.tried.length) for (const k in o) Y.tried.push(Y.raw(o[k])); return o; };"),
])
edit('tools/filmcheck/filmcheck.mjs',[
 ("if (GAME) await (BARE1 ? p : ctx).addInitScript(playFn());\n", "if (GAME && process.env.TRY) await (BARE1 ? p : ctx).addInitScript('window.__TRY = ' + JSON.stringify(process.env.TRY) + ';'); if (GAME) await (BARE1 ? p : ctx).addInitScript(playFn());\n"),
 ("&& !PLANT && !process.env.CHFILE;", "&& !PLANT && !process.env.CHFILE && !process.env.TRY;"),
 ("   CHFILE=<an assembled chapter> reads one that is not built yet", "   TRY=people,camera (a chapter the game plays: episodes 1 to 4) measures it as if it asked for the finale's shared people, its shared camera, or both, in their plainest form: what is left is what its own lane has to mend; never a pass\n   CHFILE=<an assembled chapter> reads one that is not built yet"),
])
