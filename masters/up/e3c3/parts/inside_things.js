  /* THE GOLDEN MILE'S INSIDE AS IT WAS (made by masters/up/e3c3/street/inside.py `out`; 30 Dec 2026, Chad's R323: "better to replace them with real models that are better", R339: "You really need to push the graphics to a higher level"): the shop corridor and the amulet shop's own room, from photographs taken there before it closed, their light followed once. Every wall, front, column and lift stands where the
     old one stood; the old ones stay behind them, laid aside, and are drawn again only if the file never lands. H: { mallG, shopG, shell: the old room's floor, ceiling, walls, lamps and frame }; what others modelled: [file, x, y, z, turn, size, light from above, from below] */
  function insideAsItWas(ctx, THREE, H) {
    const P = ctx.props, KEY = 'ph_gmin', GAIN = 1.0, TOP = 2.4, FILM = 1.25; if (!P || !P.place) return null;
    const THINGS = [["ph_fruitbk", -8.95, 0.0, 4.42, 3.142, {"w": 1.5}, [0.401, 0.381, 0.341], [0.168, 0.16, 0.143]],
      ["ph_noodles", -6.85, 0.0, 4.5, 3.002, {"w": 0.85}, [0.336, 0.308, 0.266], [0.141, 0.129, 0.112]],
      ["ph_noodles", -6.86, 0.24, 4.5, 3.281, {"w": 0.85}, [0.336, 0.308, 0.266], [0.141, 0.129, 0.112]],
      ["ph_bluetray", -6.55, 0.0, 0.62, 0.07, {"w": 0.58}, [0.376, 0.346, 0.305], [0.158, 0.145, 0.128]],
      ["ph_bluetray", -6.55, 0.2, 0.62, -0.105, {"w": 0.58}, [0.376, 0.346, 0.305], [0.158, 0.145, 0.128]],
      ["ph_luggage", 10.35, 0.0, 0.62, 0.436, {"h": 1.02}, [0.329, 0.301, 0.272], [0.138, 0.126, 0.114]],
      ["ph_luggage", -13.3, 0.0, 4.45, 3.491, {"h": 0.92}, [0.273, 0.263, 0.248], [0.114, 0.11, 0.104]],
      ["ph_palmpot", 5.95, 0.0, 0.5, 0.0, {"h": 1.35}, [0.404, 0.383, 0.347], [0.17, 0.161, 0.146]],
      ["ph_palmpot", -5.05, 0.0, 4.48, 2.1, {"h": 1.25}, [0.409, 0.362, 0.306], [0.172, 0.152, 0.129]],
      ["ph_plchair", 12.95, 0.0, 0.72, 0.349, {"h": 0.82}, [0.318, 0.294, 0.267], [0.133, 0.124, 0.112]],
      ["ph_wheelbin", 13.2, 0.0, 4.4, 1.571, {"h": 1.05}, [0.237, 0.218, 0.194], [0.1, 0.091, 0.081]],
      ["ph_monobloc", -2.19, 0.0, 4.48, -1.571, {"h": 0.82}, [0.395, 0.343, 0.292], [0.166, 0.144, 0.123]],
      ["ph_monobloc", -3.31, 0.0, 4.48, 1.571, {"h": 0.82}, [0.409, 0.359, 0.306], [0.172, 0.151, 0.129]],
      ["ph_palmpot", -1.58, 0.0, 4.58, 0.7, {"h": 1.05}, [0.402, 0.345, 0.292], [0.169, 0.145, 0.123]]];
    const stays = (o) => { if (o.userData.stay || !o.visible || (o.material && o.material.visible === false) || /^(place:|dress:|props:)/.test(o.name)) return true; let k = false; o.traverse(q => { if (q.isSkinnedMesh || q.userData.stay) k = true; }); return k; };
    const lit = { paints: { ceil2: [0.38, 0.31, 0.26], rib: [0.52, 0.49, 0.52], gtile: [1.60, 1.80, 2.10], rooms: [1.35, 1.30, 1.80] }      /* (held against his own, paint by paint, in his films and four ways round while one walks: tools/place/paintfit.sh, 2 Jan 2027) */, who: 0.62, film: FILM, shine: 16, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', boxes: [[[-14.05, 0, -0.05], [14.05, 3.6, 5.05], [0, 1.5, 2.5]], [[-4.55, -0.05, -7.05], [4.55, 2.9, 0], [0, 1.45, -3.2]]] };
    return P.place(H.mallG, KEY, { ...lit, light: [KEY + 'a'], shade: KEY + 's', top: TOP, lamp: 1, with: () => [...H.shell, ...H.mallG.children.filter(o => !stays(o))], then: () => {
      for (const T of THINGS) { const q = P.dress(H.mallG, [[T[0], T[1], T[2], T[3], T[4], { ...T[5], soft: false }]]); if (q) q.then(L => { for (const m of (L || []).flat()) if (m) { m.userData.stay = 1; P.stood(m, { film: FILM, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', up: T[6].map(v => v * GAIN), low: T[7].map(v => v * GAIN), vis: 0 }); } }); }
    } });
  }
