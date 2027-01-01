  const SECS = {
    z3bus1: 2.33, ow3ring1: 3.13, z3call1: 3.77, ow3ring2: 6.97, z3call2: 3.29, z3pro3: 4.0, z3pro4: 6.84, z3pro5: 4.8, ow3hello: 5.96, z3look1: 6.27,
    z3look2: 4.65, z3look3: 5.93, z3look4: 3.71, ow3call: 2.43, ow3gift1: 9.69, ow3gift2: 3.47,
    ow3masters: 7.37, z3masters: 5.69,                                     // v21.11: the masters' gallery's introduction
    z3lersi: 8.41, z3shelf: 7.45,                                          // v22.5: the lersi masks; the shelves of images
    z3thanks: 4.21, ow3good: 2.85, mk3chant: 30.37, z3shift1: 3.47, z3shift2: 4.28, ow3eh: 2.93,
    sm3hold: 2.38, sm3cannot: 2.32, st3uncle: 2.35, cu3sadhu: 3.01, ow3let: 2.43, z3breath: 3.0,
    ow3know: 2.04, z3knew: 5.64, st3trance: 2.59, cu3unclean: 4.26, ow3medium: 5.56, z3night: 2.69,
    z3shrine: 4.7, as3sit: 3.63, dv3wife: 7.57, md3read1: 7.16, md3drink: 3.32, dv3father: 4.68,
    md3read2: 3.92, md3done: 1.52, as3next: 1.88, z3walk: 4.44, md3ghost: 10.92, md3gasp: 1.39, md3chant: 4.27,
    wf3thanks: 2.74, md3fu: 6.43, fa3thanks: 1.38, z3what: 3.16,   // v21.12: the thanks, the talisman, his answer (md3ghost re-said longer)
    z3roar: 4.28,                                                  // v21.30: in the roar film, as the lens circles the Hanuman
    as3back: 2.51, z3thank: 1.96, z3close: 8.44, z3next: 3.87,
    /* v21.30: the four endings told whole (masters/v21.30/make.sh) — re-said and new */
    z3A1: 6.61, md3A1: 4.91, z3A3: 7.47, md3A2: 2.04, as3A: 7.81, z3A2: 15.31, md3A3: 2.59, z3A4: 9.09, z3A5: 7.00,
    z3B1: 4.75, md3B1: 2.69, md3B2: 3.74, z3B3: 1.07, md3B3: 3.97, as3B: 1.57, z3B2: 5.41, z3B4: 6.27, z3B5: 8.75, z3B6: 6.11,
    z3C1: 3.87, md3C: 5.07, z3C2: 9.33, z3C3: 2.27, ow3C1: 6.35, z3C4: 4.36, ow3C2: 14.21, z3C5: 12.59, z3C6: 5.04,
    z3D1: 10.11, md3D: 2.17, md3D2: 9.64, md3D3: 2.12, z3D2: 6.35, z3D3: 11.81, z3D4: 13.64,
    z3A: 3.55, z3B: 3.71, z3C: 3.79, z3D: 3.55
  };

  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const smooth = k => k * k * (3 - 2 * k);

