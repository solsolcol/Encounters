  /* THE ENTRANCE HALL OF THE GOLDEN MILE (made by masters/up/e3c3/street/inside.py with HALL=1; 1 Jan 2027, Chad's R399: "it suddenly cuts from walking outside the building, to being inside the building ... make it more seamless and show him walk the indoors a little more"): ten metres from the glass doors on Beach Road to the corridor, an eating shop and the coach tickets open on it, the lit posters
     of where the coaches go. It stands beside the corridor it opens into, and, for the opening film, once more behind the doors of the street's own building: the same hall, walked into there and out of here */
  function hallAsItWas(ctx, THREE, H) {
    const P = ctx.props, KEY = 'ph_gmhall', GAIN = 1.0, TOP = 2.4, FILM = 1.25; if (!P || !P.place) return null;
    const THINGS = [["ph_monobloc", 6.49, 0.0, 11.95, 1.536, {"h": 0.82}, [0.845, 0.853, 0.831], [0.355, 0.358, 0.349]],
      ["ph_monobloc", 6.49, 0.0, 12.62, 1.606, {"h": 0.82}, [0.995, 1.03, 1.023], [0.418, 0.433, 0.43]],
      ["ph_monobloc", 6.49, 0.0, 13.28, 1.571, {"h": 0.82}, [1.203, 1.272, 1.283], [0.505, 0.534, 0.539]],
      ["ph_luggage", 9.55, 0.0, 10.55, -1.222, {"h": 1.02}, [0.686, 0.662, 0.633], [0.288, 0.278, 0.266]],
      ["ph_luggage", 9.57, 0.0, 11.0, -1.745, {"h": 0.84}, [0.695, 0.684, 0.662], [0.292, 0.287, 0.278]],
      ["ph_palmpot", 6.49, 0.0, 14.15, 0.0, {"h": 1.35}, [1.814, 1.97, 2.064], [0.762, 0.828, 0.867]],
      ["ph_palmpot", 9.51, 0.0, 14.15, 2.1, {"h": 1.3}, [1.668, 1.809, 1.89], [0.7, 0.76, 0.794]],
      ["ph_palmpot", 9.51, 0.0, 5.55, 1.0, {"h": 1.2}, [0.506, 0.469, 0.425], [0.213, 0.197, 0.178]]];
    const B = [[6.1, -0.05, 4.95], [9.9, 3.6, 15.05], [8, 1.5, 10]];
    return P.place(H.mallG, KEY, { paints: { gtile: [1.50, 1.65, 1.90], rooms: [1.35, 1.30, 1.80] }      /* (held against his own, paint by paint, in his films and four ways round while one walks: tools/place/paintfit.sh, 2 Jan 2027) */, who: 0.62, film: FILM, shine: 5 /* (16, the corridor's, gave the whole bright street back in this floor: a white sheet from the doors to the lens, 1 Jan 2027) */, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', boxes: [B, B], light: [KEY + 'a'], shade: KEY + 's', top: TOP, lamp: 1, then: () => {
      for (const T of THINGS) { const q = P.dress(H.mallG, [[T[0], T[1], T[2], T[3], T[4], { ...T[5], soft: false }]]); if (q) q.then(L => { for (const m of (L || []).flat()) if (m) { m.userData.stay = 1; P.stood(m, { film: FILM, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', up: T[6].map(v => v * GAIN), low: T[7].map(v => v * GAIN), vis: 0 }); } }); }
    } });
  }
