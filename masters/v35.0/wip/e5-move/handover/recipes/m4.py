# m4.py : the spell a hair slower, his teacher's look at the cut, and the people's library
R='/root/e5n/tree/masters/v28.0/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:110]); F[f]=s.replace(a,b)
Y='parts/c_yfilm.js'; X='parts/b_xpeople.js'
rep(Y,"const CAST5 = [[0, 0.2, 0], [0.5, 0.45, 0.62], [1.7, 1.2, 0.62], [3.4, 2.9, 0.6]]","const CAST5 = [[0, 0.2, 0], [0.5, 0.44, 0.58], [1.8, 1.2, 0.58], [3.5, 2.9, 0.6]]")
rep(Y,"            lookNow(P, fmHead(cast.koh, [A.kohWin[0], 1.55, A.kohWin[1]]), 0.8, 0.7); }\n          else if (t > T.in + 0.25)","            lookNow(P, [A.kohWin[0], 1.55, A.kohWin[1]], 0.8, 0.7); }      // (v35.0: where Mr Koh stands from this cut on: asked of Mr Koh himself, who is put there after him, the cut's first picture had him looking where he had stood)\n          else if (t > T.in + 0.25)")
rep(X,"    const cast = {};\n","""    const cast = {};
    /* (v35.0) THE FINALE'S FEET AND NECKS FOR THE FOUR WHO WALK IN THIS CHAPTER'S FILMS (docs/SEAMS.md, seam 112): a foot that is down stays down, who turns or
       shifts takes steps, the head goes first and the hips last. Their ways, starts, stops, turns and paces are their own (fmWalk): only what is left is asked for.
       Never in play, and never in the Naga's film, which is Chad's to the picture */
    if (ctx.lib && ctx.lib.people) ctx.lib.people(THREE, { who: Object.fromEntries(['pho', 'ton', 'jun', 'koh'].map(n => [n, { P: () => cast[n], not: n === 'ton' ? ['play', 'together', 'bagtied'] : ['play', 'together'], pace: false, soft: false, ease: false, turns: 230 }])) });
""")
rep(Y,"pose(P, tk, tt, true, r[0], Math.max(1 - into, outOf), fmIn(P, r[0], r[1], r[2]));","pose(P, tk, tt, true, r[0], Math.max(1 - into, outOf), navFrame.f === FILMS5.together ? r[1] : fmIn(P, r[0], r[1], r[2]));      // (the Naga's film is as it was, to the picture)")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('m4 laid')
