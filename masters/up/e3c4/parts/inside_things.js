  /* THE GOLDEN MILE'S INSIDE AS IT WAS (made by masters/up/e3c3/street/inside.py `out`; 30 Dec 2026, Chad's R323: "better to replace them with real models that are better", R339: "You really need to push the graphics to a higher level"): the shop corridor and the amulet shop's own room, from photographs taken there before it closed, their light followed once. Every wall, front, column and lift stands where the
     old one stood; the old ones stay behind them, laid aside, and are drawn again only if the file never lands. H: { mallG, shopG, shell: the old room's floor, ceiling, walls, lamps and frame }; what others modelled: [file, x, y, z, turn, size, light from above, from below] */
  function insideAsItWas(ctx, THREE, H) {
    const P = ctx.props, KEY = 'ph_gmin', GAIN = 1.3, TOP = 2.4; if (!P || !P.place) return null;
    const THINGS = [[["ph_fruitbk", -8.95, 0.0, 4.42, 3.142, {"w": 1.5}, [0.404, 0.384, 0.343], [0.17, 0.161, 0.144]],
      ["ph_noodles", -6.85, 0.0, 4.5, 3.002, {"w": 0.85}, [0.339, 0.31, 0.267], [0.142, 0.13, 0.112]],
      ["ph_noodles", -6.86, 0.24, 4.5, 3.281, {"w": 0.85}, [0.339, 0.31, 0.267], [0.142, 0.13, 0.112]],
      ["ph_bluetray", -6.55, 0.0, 0.62, 0.07, {"w": 0.58}, [0.38, 0.35, 0.308], [0.16, 0.147, 0.129]],
      ["ph_bluetray", -6.55, 0.2, 0.62, -0.105, {"w": 0.58}, [0.38, 0.35, 0.308], [0.16, 0.147, 0.129]],
      ["ph_luggage", 10.35, 0.0, 0.62, 0.436, {"h": 1.02}, [0.317, 0.293, 0.267], [0.133, 0.123, 0.112]],
      ["ph_luggage", -13.3, 0.0, 4.45, 3.491, {"h": 0.92}, [0.279, 0.268, 0.253], [0.117, 0.113, 0.106]],
      ["ph_palmpot", 5.95, 0.0, 0.5, 0.0, {"h": 1.35}, [0.396, 0.377, 0.343], [0.166, 0.158, 0.144]],
      ["ph_palmpot", -5.05, 0.0, 4.48, 2.1, {"h": 1.25}, [0.415, 0.37, 0.313], [0.174, 0.155, 0.131]],
      ["ph_plchair", 12.95, 0.0, 0.72, 0.349, {"h": 0.82}, [0.314, 0.293, 0.267], [0.132, 0.123, 0.112]],
      ["ph_wheelbin", 13.2, 0.0, 4.4, 1.571, {"h": 1.05}, [0.238, 0.219, 0.196], [0.1, 0.092, 0.082]],
      ["ph_monobloc", -2.19, 0.0, 4.48, -1.571, {"h": 0.82}, [0.404, 0.354, 0.302], [0.17, 0.149, 0.127]],
      ["ph_monobloc", -3.31, 0.0, 4.48, 1.571, {"h": 0.82}, [0.412, 0.365, 0.311], [0.173, 0.153, 0.131]],
      ["ph_palmpot", -1.58, 0.0, 4.58, 0.7, {"h": 1.05}, [0.414, 0.359, 0.304], [0.174, 0.151, 0.128]]]];
    const stays = (o) => { if (o.userData.stay || /^(place:|dress:|props:)/.test(o.name)) return true; let k = false; o.traverse(q => { if (q.isSkinnedMesh || q.userData.stay) k = true; }); return k; };
    const lit = { who: 0.62, sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', boxes: [[[-14.05, 0, -0.05], [14.05, 3.6, 5.05], [0, 1.5, 2.5]], [[-4.55, -0.05, -7.05], [4.55, 2.9, 0], [0, 1.45, -3.2]]] };
    return P.place(H.mallG, KEY, { ...lit, light: [KEY + 'a'], shade: KEY + 's', top: TOP, lamp: 1, with: () => [...H.shell, ...H.mallG.children.filter(o => !stays(o))], then: () => {
      for (const T of THINGS) { const q = P.dress(H.mallG, [[T[0], T[1], T[2], T[3], T[4], { ...T[5], soft: false }]]); if (q) q.then(L => { for (const m of (L || []).flat()) if (m) { m.userData.stay = 1; P.stood(m, { sun: [0, 1, 0], gain: GAIN, power: 0.0001, env: KEY + 'env', up: T[6].map(v => v * GAIN), low: T[7].map(v => v * GAIN), vis: 0 }); } }); }
    } });
  }
