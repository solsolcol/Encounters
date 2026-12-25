    /* ------------------------------------------------ the tonner, parked
       Chad's Kamaz (v11.2) stands behind the line where the detail came in
       on it. It is the film's first shot — the camera sits in its bed and
       looks out at the range — and it dresses the rear of the range for the
       whole chapter, so it earns the download twice. It is prepped with the
       cab at −z, so parked nose-out it needs no turn. */
    const truck = new THREE.Group(); truck.position.set(-14.2, 0, 9.4); world.add(truck);
    let truckReady = false;
    {
      const fb = box(2.4, 2.2, 6.2, 0, 1.3, 0, nfm({ color: 0x3a4032, roughness: 0.95 }), truck);
      loadGltf('kamaz').then(gltf => {
        if (!alive) return;
        const g = gltf.scene;
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; o.frustumCulled = true; } });
        truck.add(g); fb.visible = false; truckReady = true;
      }).catch(() => { truckReady = true; });
      /* v14.3: SIZED FROM THE MODEL, not from the primitive it replaced. The
         old box was `fb` plus 0.2 of pad, and `kamaz.glb` is 2.930 x 3.353 x
         7.083 with its origin NOT centred in z (local z -4.674..+2.408) — so
         at truck.position it occupies world x -15.665..-12.735, z
         4.726..11.808, and the blocker began 1.47 m BEHIND the truck's own
         front face. `collide()` samples one point at y = 1.0 and nothing
         else stops him, so the player could stand inside the cab and see
         out through the back-face-culled bodywork. `walktest` cannot see
         this: it asserts that places are REACHABLE, never that a reachable
         cell is outside a model. */
      boxes.push(new THREE.Box3(new THREE.Vector3(-15.75, 0, 4.60), new THREE.Vector3(-12.65, 3.40, 11.95)));
    }
    /* the kit on the ammo table: a rifle and a torch lying there, which is
       what the film ends on and what the first order asks him to pick up.
       Primitives, because the close-up is two seconds and the real rifle is
       the VIEWMODEL — a second copy of it on a table is a download for a
       prop nobody looks at twice. */
    const filmKit = new THREE.Group(); filmKit.position.set(AMMO.x, 0.83, AMMO.z);
    filmKit.visible = false;   // v12.2: the film shows it; play has it in his hands
    world.add(filmKit);
    {
      const dark = nfm({ color: 0x1c1f1a, roughness: 0.7, metalness: 0.25 });
      /* v14.3: THE RIFLE IS ON THE NEAR EDGE, not inside the crates.
         Photographed in the film's own 9.2 s ammo close-up — the shot that
         tells the player what to pick up — the butt end simply stopped dead
         at a wooden crate wall. Measured on the shipped build: v13.1 put the
         crate stack at the table's -x end (world x -8.53..-7.91, z
         8.34..8.70) and the rifle body runs x -8.21..-7.55 at z 8.555..8.645,
         so 0.30 m of it was enclosed, with the crate's lid above it. The
         table is 2.2 x 0.9 (z 8.15..9.05) and the band past z 8.73 is clear
         of both the crates and the two sets of magazines, so the rifle moves
         0.27 m toward the camera and lies beside the torch, which was
         already there. Nothing else on the table moves. */
      const KIT_Z = 0.27;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.06, 0.09), dark); body.position.set(-0.28, 0.03, KIT_Z); filmKit.add(body);
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.05), dark); mag.position.set(-0.30, -0.04, KIT_Z); filmKit.add(mag);
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.07), dark); stock.position.set(0.14, 0.03, KIT_Z); filmKit.add(stock);
      const tor = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.20, 10),
        nfm({ color: 0x24262a, roughness: 0.6, metalness: 0.3 }));
      tor.rotation.z = Math.PI / 2; tor.position.set(0.30, 0.03, 0.22); filmKit.add(tor);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.026, 10),
        nfm({ color: 0xffe6bc, emissive: 0xffc98a, emissiveIntensity: 1.1 }));
      lens.rotation.y = Math.PI / 2; lens.position.set(0.40, 0.03, 0.22); filmKit.add(lens);
    }

