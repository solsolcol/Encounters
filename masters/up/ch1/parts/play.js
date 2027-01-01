    /* ------------------------------------------------------ the frame ---
       Four separate calls rather than one, because the engine interleaves
       the ghost and the audio mix between them and the order is load-bearing:
       updatePile reads the state updateGhost may just have changed.        */
    function updateFire(t) {
      // during a cutscene the timeline owns the fire, so a scene can kill it
      // or knock it over without this fighting it every frame
      const fl = FIRE ? 0.79 * FIRE.level(t) : 0.75 + Math.sin(t * 11.3) * 0.14 + Math.sin(t * 27.7) * 0.09
                 + Math.random() * 0.08;      // (the fire as it is leaps at its own hours, about the same middle)
      FIRE_T.t = t;
      if (getState() !== 'cine') {
        fireLight.intensity = 14 * fl;
        ash.material.color.setHSL(0.045, 1, 0.35 + fl * 0.16);
      }
      jossTips.forEach((tp, i) => {
        if (DECKLIT) { tp.scale.setScalar(0.42); tp.material.color.setHSL(0.022, 1, 0.40 + Math.sin(t * 3 + i) * 0.12); } else      // (a real stick's tip: small, and red)
        tp.material.color.setHSL(0.04, 1, 0.42 + Math.sin(t * 3 + i) * 0.1);
      });
      const burns = fireLight.intensity / FULL; for (const U of [DECKLIT, BURNLIT]) if (U) { U.nk.value = U.fireFull * burns; if (U.glint) U.glint.p.value.w = 1.0 * burns; } if (BURNLIT) for (const m of BURNLIT.lit) m.color.copy(m.userData.full).multiplyScalar(0.12 + 0.88 * Math.min(1.1, burns));      // (the holes in the drum go out with what burns in it)
      for (const o of emberBed) o.visible = ash.visible;
    }

    /* Smoke and embers walk an array and re-upload a buffer, so the engine
       runs them at half rate on a phone and hands over the carried-over time
       — everything still drifts at the speed it always did.                */
    function updateSlow(sdt, t) {
      sdt *= slowMo;                              // v6.4: the prologue's slow motion
      const sp2 = smoke.geometry.attributes.position.array;
      for (let i = 0; i < SMOKE_N; i++) {
        sp2[i * 3 + 1] += sdt * (0.28 + (sSeed[i] % 1) * 0.3);
        sp2[i * 3] += Math.sin(t * 0.5 + sSeed[i]) * sdt * 0.12;
        if (sp2[i * 3 + 1] > 4.6) {
          sp2[i * 3 + 1] = 0.9;
          sp2[i * 3] = SHRINE.x - 0.2 + (Math.random() - 0.5) * 0.8;
          sp2[i * 3 + 2] = SHRINE.z + (Math.random() - 0.5) * 0.8;
        }
      }
      smoke.geometry.attributes.position.needsUpdate = true;

      const ep = embers.geometry.attributes.position.array;
      for (let i = 0; i < EM_N; i++) {
        ep[i * 3 + 1] += sdt * (0.7 + Math.random() * 0.5);
        ep[i * 3] += Math.sin(t * 1.7 + i) * sdt * 0.25;
        if (ep[i * 3 + 1] > 3.6) {
          ep[i * 3 + 1] = 0.8;
          ep[i * 3] = SHRINE.x - 0.2 + (Math.random() - 0.5) * 0.3;
          ep[i * 3 + 2] = SHRINE.z + (Math.random() - 0.5) * 0.3;
        }
      }
      embers.geometry.attributes.position.needsUpdate = true;
    }

    /* ---------------------------------------------------- cutscene state ---
       What a scene is allowed to borrow and must give back. The engine snaps
       the player, the ghost and the hands; this is the chapter's half.     */
    function snap() {
      return {
        drumPos: drum.position.clone(), drumRotZ: drum.rotation.z,
        ashVis: ash.visible, hero: heroNote.visible, storm: noteStorm,
        emberSize: embers.material.size, emberOp: embers.material.opacity
      };
    }
    function restore(s) {
      drum.position.copy(s.drumPos); drum.rotation.z = s.drumRotZ;
      ash.visible = s.ashVis;
      embers.material.size = s.emberSize; embers.material.opacity = s.emberOp;
      noteStorm = s.storm;
      heroNote.visible = s.hero;
      filmReset();                    // v6.4: the prologue's set goes back into the dark
    }

    // taken before a frame has run, so a restart gets the pristine values
    // however many times you go round
    const DRUM_REST = { pos: drum.position.clone(), rotZ: drum.rotation.z };
    function reset() {
      drum.position.copy(DRUM_REST.pos); drum.rotation.z = DRUM_REST.rotZ;
      ash.visible = true;
      heroNote.visible = true;
      noteStorm = 1;
      filmReset();
    }

    /* -------------------------------------------------------- collision ---
       The chapter knows its own walls. Concrete boxes at standing height are
       the deck's pillars, ceiling edge and back wall; the engine only needs
       the boxes.                                                            */
    function blockers() {
      const out = [];
      world.traverse(o => {
        if (o.isMesh && (o.material === matConcrete) && o.geometry.type === 'BoxGeometry') {
          o.updateWorldMatrix(true, false);
          const b = new THREE.Box3().setFromObject(o);
          b.expandByScalar(0.28);
          const h = b.max.y - b.min.y;
          if (b.min.y < 2.2 && h > 1.0) out.push(b);
        }
      });
      if (ctx.props && ctx.props.told.on) for (const [x, z, w, d] of [[-15.2, -5.2, 1.8, 1.8], [11.0, -5.6, 1.8, 1.8], [15.8, -13.4, 1.8, 1.8], [-10.6, -14.6, 1.8, 1.8], [-9.75, -9.52, 2.0, 0.6], [5.6, -9.52, 2.0, 0.6], [-12.6, -4.6, 0.7, 0.7], [13.4, -6.6, 0.7, 0.7]]) out.push(new THREE.Box3(new THREE.Vector3(x - w / 2, 0, z - d / 2), new THREE.Vector3(x + w / 2, 1.6, z + d / 2)));      // (v35.0, R316: the void deck's tables, letter boxes, bins)
      return out;
    }

    /* --------------------------------------------------------- teardown ---
       Advancing a chapter is dispose() then build(), never a page reload — a
       reload re-pays the GLB parse, the shader compile and the audio decode.
       So this has to give the GPU back everything build() took: geometries,
       materials and the textures hanging off them, which are NOT freed by
       removing the objects from the scene. Proven by leaktest, which builds
       and disposes fifty times and watches renderer.info.                  */
    function dispose() {
      alive = false;
      /* v6.15: the tree stands go FIRST. Their geometry and their sheets
         belong to the engine's shared kit, and the sweep below disposes
         every geometry, material and map it can reach — which would take
         the kit down with this chapter and leave every later one bare. */
      for (const g of treeStands) g.userData.disposeTrees?.();
      treeStands.length = 0;
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
        if (o.isSprite && o.material) mats.add(o.material);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) {
          m[k]?.dispose?.();
        }
        m.dispose();
      }
      // the procedural sources, which no mesh points at directly
      for (const t of [gTex.map, gTex.rough, grassTex.map, grassTex.rough,
                       cTex.map, cTex.rough, lacquerTex, noteTex, lampPoolTex,
                       smokeTex, emberTex]) t?.dispose?.();
      world.clear();
      S = null;
    }

    return (S = {
      world, noteTex, blockers: blockers(),
      /* v6.4: the film's actor is preloaded and the black holds for him
         too (capped by whenWorldReady, so a lost download costs the boy,
         never the chapter) */
      ready: () => hdbReady && boyReady,
      pile: {
        pos: PILE_POS, radius: INTERACT_R, group: pile,
        dist: pileDist, screen: pileScreen, inView: pileInView,
        hits: pointerHitsPile, interact: interactPile,
        glow: () => pileRing.material.opacity
      },
      // the props the scenes animate
      drum, ash, embers, heroNote, smoke, flying, jossTips, fireLight,
      get noteStorm() { return noteStorm; },
      set noteStorm(v) { noteStorm = v; },
      /* v6.4 — what the prologue drives: the pockets and their lights, the
         boy (posed by time), the props, the note, the slow motion */
      MEM, POCKET_Z, memRoot, proRoot, memLights, faceFill, boy, flyNote,
      leafGround, leafHand, bearGround, bearHand, noteGround, noteHand,
      leafShow: (mode) => { leafHand.visible = true; for (const c of leafHand.children) c.visible = c.name === mode; },   // v6.10: 'pinch' | 'palm'
      boyPose, boyLook, boyPalm, boyScale, boyHand: () => boyHand, boyHead: () => boyHead,
      boyActs: () => boyActs,
      get slowMo() { return slowMo; },
      set slowMo(v) { slowMo = v; },

      updateNotes, updatePile, updateFire, updateSlow,
      /* The drawn note is a placeholder. build() is synchronous and runs
         long before a download lands, so the world is made with the drawn
         one and the real art arrives here — every note, the pile, the hero
         note and (through the engine) the one in your hand, all at once.

         The brightening comes with the art, not before it: the print is
         saturated and dark, and at this light level it collapses into a
         tile unless the paper is lifted and given a little of its own
         glow. The drawn placeholder needs none of that. */
      setNoteTexture(tex) {
        if (!tex) return;
        for (const m of [noteMat, pileMat, heroNote.material]) {
          m.map = tex;
          m.color.setScalar(1.75);
          m.emissive.setScalar(0.20);
          m.emissiveMap = tex;
          m.needsUpdate = true;
        }
      },
      snap, restore, reset, dispose
    });
  }


