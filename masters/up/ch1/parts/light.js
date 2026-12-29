  /* ---------------------------------------------------------- street lamps */
  /* One post, arm and head per lamp, all sharing three geometries and one
     emissive material.

     Only two of them carry a real light. Every extra dynamic light is paid for
     on every lit pixel in the scene, which is the one cost a phone genuinely
     cannot absorb — so the lamps further out fake their pool of light with a
     flat additive disc on the grass instead. At that distance the difference
     is invisible and it costs nothing.                                        */
  const lampPostGeo = new THREE.CylinderGeometry(0.09, 0.12, 5.6, 8);
  const lampArmGeo = new THREE.BoxGeometry(0.9, 0.1, 0.1);
  const lampHeadGeo = new THREE.SphereGeometry(0.26, 12, 8);
  const lampPoolGeo = new THREE.CircleGeometry(1, 24);
  const lampHeadMat = new THREE.MeshStandardMaterial({
    color: 0xffc98a, emissive: 0xffb367, emissiveIntensity: 3.4, roughness: 0.4 });
  const lampPoolTex = makeSoftDot('rgba(255,166,84,0.70)', 'rgba(255,128,40,0)');
  lampPoolTex.colorSpace = THREE.SRGBColorSpace;   // otherwise the sodium reads grey
  const lampPoolMat = new THREE.MeshBasicMaterial({
    map: lampPoolTex, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  function makeLamp(x, z, aimX, aimZ, light) {
    const dx = aimX - x, dz = aimZ - z, len = Math.hypot(dx, dz) || 1;
    const ux = dx / len, uz = dz / len;              // the way the arm reaches

    const post = new THREE.Mesh(lampPostGeo, matMetal);
    post.position.set(x, 2.8, z); post.castShadow = true;
    world.add(post);

    const arm = new THREE.Mesh(lampArmGeo, matMetal);
    arm.position.set(x + ux * 0.45, 5.55, z + uz * 0.45);
    arm.rotation.y = Math.atan2(-uz, ux);            // box is long on +X
    arm.castShadow = true;
    world.add(arm);

    const hx = x + ux * 0.9, hz = z + uz * 0.9;
    const head = new THREE.Mesh(lampHeadGeo, lampHeadMat);
    head.position.set(hx, 5.5, hz);
    world.add(head); if (ctx.props) { head.rotation.y = arm.rotation.y; ctx.props.swap(post, 'lamppost', { paint: { galv: 0x5d6264 } }); ctx.props.swap(head, 'lamphead', { paint: { galv: 0x5d6264, lens: lampHeadMat } }); }      // (v35.0, R316: a pole and a head, where a black tube carried a ball)

    if (!light) {                                    // the painted-on version
      const pool = new THREE.Mesh(lampPoolGeo, lampPoolMat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(x + ux * 2.6, 0.035, z + uz * 2.6);
      pool.scale.setScalar(3.9);
      world.add(pool);
      return null;
    }

    const sp = new THREE.SpotLight(0xffb367, light.power, 26, Math.PI / 4.4, 0.55, 1.4);
    sp.position.set(hx, 5.5, hz);
    sp.target.position.set(x + ux * 3.4, 0, z + uz * 3.4);
    if (light.shadow) {
      sp.castShadow = true;
      sp.shadow.mapSize.set(LOW ? 512 : 1024, LOW ? 512 : 1024);
      sp.shadow.bias = -0.002;
    }
    scene.add(sp, sp.target); owned.push(sp, sp.target);
    return sp;
  }

  // the entrance lamp keeps its shadow, the one behind the spawn point lights
  // the way in, and the three further out are painted
  makeLamp(8.0, 6.6, 5.5, 3.0, { power: 26, shadow: true });
  makeLamp(5.5, 20.5, 3.5, 18.2, { power: 17 });
  makeLamp(-11.5, 4.6, -9.2, 2.2, null);
  makeLamp(17.5, 12.5, 15.0, 10.2, null);
  makeLamp(-19.0, 16.5, -16.5, 14.0, null);

