  /* THE GOLDEN MILE'S INSIDE AS IT WAS (made by masters/up/e3c3/street/inside.py `out`; 30 Dec 2026, Chad's R323: "better to replace them with real models that are better", R339: "You really need to push the graphics to a higher level"): the shop corridor and the amulet shop's own room, from photographs taken there before it closed, their light followed once. Every wall, front, column and lift stands where the
     old one stood; the old ones stay behind them, laid aside, and are drawn again only if the file never lands. H: { mallG, shopG, shell: the old room's floor, ceiling, walls, lamps and frame }; what others modelled: [file, x, y, z, turn, size, light from above, from below] */
  function insideAsItWas(ctx, THREE, H) {
    const P = ctx.props, KEY = 'ph_gmin', GAIN = 1.0, TOP = 2.4, FILM = 1.25; if (!P || !P.place) return null;
    const THINGS = [["ph_fruitbk", -8.95, 0.0, 4.42, 3.142, {"w": 1.5}, [0.402, 0.381, 0.341], [0.169, 0.16, 0.143]],
      ["ph_noodles", -6.85, 0.0, 4.5, 3.002, {"w": 0.85}, [0.336, 0.308, 0.265], [0.141, 0.129, 0.111]],
      ["ph_noodles", -6.86, 0.24, 4.5, 3.281, {"w": 0.85}, [0.336, 0.308, 0.266], [0.141, 0.129, 0.112]],
      ["ph_bluetray", -6.55, 0.0, 0.62, 0.07, {"w": 0.58}, [0.378, 0.348, 0.307], [0.159, 0.146, 0.129]],
      ["ph_bluetray", -6.55, 0.2, 0.62, -0.105, {"w": 0.58}, [0.378, 0.348, 0.307], [0.159, 0.146, 0.129]],
      ["ph_luggage", 9.45, 0.0, 0.62, 0.436, {"h": 1.02}, [0.314, 0.291, 0.265], [0.132, 0.122, 0.111]],
      ["ph_luggage", -13.3, 0.0, 4.45, 3.491, {"h": 0.92}, [0.275, 0.265, 0.251], [0.116, 0.111, 0.105]],
      ["ph_palmpot", 5.95, 0.0, 0.5, 0.0, {"h": 1.35}, [0.393, 0.374, 0.341], [0.165, 0.157, 0.143]],
      ["ph_palmpot", -5.05, 0.0, 4.48, 2.1, {"h": 1.25}, [0.413, 0.368, 0.311], [0.173, 0.154, 0.131]],
      ["ph_plchair", 12.95, 0.0, 0.72, 0.349, {"h": 0.82}, [0.311, 0.29, 0.265], [0.131, 0.122, 0.111]],
      ["ph_wheelbin", 13.2, 0.0, 4.4, 1.571, {"h": 1.05}, [0.236, 0.217, 0.195], [0.099, 0.091, 0.082]],
      ["ph_monobloc", -2.19, 0.0, 4.48, -1.571, {"h": 0.82}, [0.405, 0.354, 0.302], [0.17, 0.149, 0.127]],
      ["ph_monobloc", -3.31, 0.0, 4.48, 1.571, {"h": 0.82}, [0.416, 0.367, 0.314], [0.175, 0.154, 0.132]],
      ["ph_palmpot", -1.58, 0.0, 4.58, 0.7, {"h": 1.05}, [0.413, 0.357, 0.303], [0.173, 0.15, 0.127]]];
    const stays = (o) => { if (o.userData.stay || !o.visible || (o.material && o.material.visible === false) || /^(place:|dress:|props:)/.test(o.name)) return true; let k = false; o.traverse(q => { if (q.isSkinnedMesh || q.userData.stay) k = true; }); return k; };
    const lit = { who: 0.62, film: FILM, shine: 16, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', boxes: [[[-14.05, 0, -0.05], [14.05, 3.6, 5.05], [0, 1.5, 2.5]], [[-4.55, -0.05, -7.05], [4.55, 2.9, 0], [0, 1.45, -3.2]]] };
    return P.place(H.mallG, KEY, { ...lit, light: [KEY + 'a'], shade: KEY + 's', top: TOP, lamp: 1, with: () => [...H.shell, ...H.mallG.children.filter(o => !stays(o))], then: () => {
      for (const T of THINGS) { const q = P.dress(H.mallG, [[T[0], T[1], T[2], T[3], T[4], { ...T[5], soft: false }]]); if (q) q.then(L => { for (const m of (L || []).flat()) if (m) { m.userData.stay = 1; P.stood(m, { film: FILM, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', up: T[6].map(v => v * GAIN), low: T[7].map(v => v * GAIN), vis: 0 }); } }); }
    } });
  }
  /* THE ENTRANCE HALL OF THE GOLDEN MILE (made by masters/up/e3c3/street/inside.py with HALL=1) */
  function hallAsItWas() { return null; }

