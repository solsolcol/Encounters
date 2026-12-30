/* mum.mjs · MA, MADE NEW (30 Dec 2026, Chad's R356: "The mother model needs to be replaced with a better one, i have never been satisfied with this mother model"). A mother of forty-three, Singaporean, in the clothes she wears at home, made end to end for this part (masters/v35.0/people/PROMPTS.txt, "THE MOTHER"; mum.sh): one woman in chapter 2 (she comes to his door in
   the night) and chapter 5 (the morning the tang-ki comes). The chapters keep everything they do with her: the same group, the same marks and moments (R307). What was there stays, and is loaded where these files are not (the single file) or do not come: one mother is fetched, never two.
     ctx.lib.mum.ready                                 her files are in this build
     ctx.lib.mum.make(THREE, { host, tall })  ->       { model, mixer, acts, head, play(word, fade), update(dt, look), face, close(on) }: her body stands in `host` on its feet, so tall; `face`: who plain.mjs lays the moving face on (the whole of her), `close(true)`: the whole of her, however far, while it is played
   play(word): 'idle' or 'talk' is how she stands. Walking is nobody's word: she walks when her group goes over the floor, as fast as it goes and the way it goes (out of his room backwards, her face to him), a step as long as the ground it covers, so no foot slides
   update(dt, look): in place of the mixer's own; `look` 0 to 1: her face to whoever the picture is seen from, within a neck's reach, a third of it in the neck. What is laid comes off before the next picture's take
   Close by the whole of her is drawn, further off her lighter body: the same bones, the same paint */
const TAKES = { idle: 'Idle_3', talk: 'Talk_Calm', walk: 'Walk_Own' }, PACE = 0.79, NEAR = 2.6, YAW = 0.75, PIT = 0.34;
export function mumOf({ GLTFLoader, bytes, has, rescue, camera, low }) {
  const one = async (k) => { const B = await bytes(k); return new Promise((res, rej) => new GLTFLoader().parse(B, '', (g) => { rescue(g, B); res(g); }, rej)); };
  return { get ready() { return has('e1mum'); },
    async make(THREE, { host, tall = 1.56, shadows = null, alive = () => true }) {
      const F = await one('e1mum'); if (!alive()) return null;
      const model = F.scene, mixer = new THREE.AnimationMixer(model), acts = {}, bones = {}, far = [], near = [], v = new THREE.Vector3(), w = new THREE.Vector3(), h = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), AX = new THREE.Vector3(), q = new THREE.Quaternion(), p = new THREE.Quaternion(), pi = new THREE.Quaternion(), t = new THREE.Quaternion();
      const c01 = (x) => Math.max(0, Math.min(1, x)), smo = (x) => { x = c01(x); return x * x * (3 - 2 * x); }, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), hold = (x, m) => Math.max(-m, Math.min(m, x));
      const dress = (o) => { o.frustumCulled = false; o.castShadow = !low; o.receiveShadow = false; for (const m of [].concat(o.material)) { m.roughness = 0.94; m.metalness = 0; m.roughnessMap = m.metalnessMap = null; if (m.map) { m.map.anisotropy = 4; m.map.generateMipmaps = true; m.map.minFilter = THREE.LinearMipmapLinearFilter; m.map.needsUpdate = true; } } };
      model.traverse(o => { if (o.isBone) bones[o.name] = o; if (o.isSkinnedMesh) { far.push(o); dress(o); } });
      const head = bones.Head, neck = bones.neck, front = bones.headfront; for (const [n, name] of Object.entries(TAKES)) { const c = F.animations.find(a => a.name === name); if (!c) throw new Error('mum: no take ' + name); acts[n] = mixer.clipAction(c); }
      /* the mark before her face, how far it stands over her head's joint while she looks straight ahead */
      model.updateMatrixWorld(true); head.getWorldPosition(h); front.getWorldPosition(w); w.sub(h); const level = Math.atan2(w.y, Math.hypot(w.x, w.z));
      /* on her feet, and as tall as the part is: by her own skin as she stands, never by a box */
      for (const n of ['idle', 'talk', 'walk']) { acts[n].play(); acts[n].setEffectiveWeight(n === 'idle' ? 1 : 0); } acts.walk.setEffectiveTimeScale(0); mixer.update(0.001); model.updateMatrixWorld(true);
      let lo = 1e9, hi = -1e9; for (const o of far) { const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i += 2) { o.getVertexPosition(i, v); v.applyMatrix4(o.matrixWorld); if (v.y < lo) lo = v.y; if (v.y > hi) hi = v.y; } }
      const k = tall / Math.max(0.2, hi - lo); model.scale.multiplyScalar(k); model.position.y -= lo * k; host.add(model); if (shadows) shadows();
      let isNear = false, kept = false; const show = () => { if (!near.length) return; model.getWorldPosition(w); camera.getWorldPosition(v); const m = Math.hypot(w.x - v.x, w.z - v.z), n = kept || (isNear ? m < NEAR + 0.35 : m < NEAR); if (n === isNear) return; isNear = n; for (const o of near) o.visible = n; for (const o of far) o.visible = !n; };
      let talk = 0, wantTalk = 0, fade = 0.34, going = 0, speed = 0, phase = 0, lx = 0, ly = 0; const at = new THREE.Vector3(NaN), laid = [neck, head].map(b => ({ b, q: new THREE.Quaternion(), on: false })), WALK = acts.walk.getClip().duration;
      const X = { model, mixer, acts, head, get near() { return isNear; }, close(on) { if (kept !== !!on) { kept = !!on; show(); } },
        face: { group: host, head, get ready() { return near.length > 0; }, model: { traverse(f) { for (const o of near) f(o); model.traverse(o => { if (o.isBone) f(o); }); }, add(m) { far[0].parent.add(m); } } }, get told() { return { talk, going, speed, look: [lx, ly], near: X.near }; },
        play(word, f = 0.34) { wantTalk = word === 'talk' ? 1 : 0; fade = Math.max(0.05, f); },
        update(dt, look = 1) {
          for (const s of laid) if (s.on) { s.b.quaternion.copy(s.q); s.on = false; }
          /* how fast she goes over the floor, and whether forward or back; set down somewhere else (a cut, a seek) is no walk */
          host.updateWorldMatrix(true, false); host.getWorldPosition(v); host.getWorldQuaternion(q); const dx = v.x - at.x, dz = v.z - at.z, d = Math.hypot(dx, dz), is = dt > 0 && d >= 0 && d < Math.max(0.12, dt * 3.2); at.copy(v); w.set(0, 0, 1).applyQuaternion(q); const way = dx * w.x + dz * w.z < 0 ? -1 : 1;
          if (dt > 0) { speed += ((is ? d / dt : 0) - speed) * Math.min(1, dt * 10); going += (smo((speed - 0.05) / 0.35) - going) * Math.min(1, dt * 8); } if (is) phase += way * d / (PACE * k); const u = wantTalk - talk; talk += Math.sign(u) * Math.min(Math.abs(u), dt / fade);
          acts.walk.time = ((phase % WALK) + WALK) % WALK; const s = smo(talk); acts.walk.setEffectiveWeight(going); acts.talk.setEffectiveWeight((1 - going) * s); acts.idle.setEffectiveWeight((1 - going) * (1 - s)); mixer.update(dt);
          /* her face to him */
          model.updateWorldMatrix(true, true); head.getWorldPosition(h); front.getWorldPosition(w).sub(h); const yaw = Math.atan2(w.x, w.z), pit = Math.atan2(w.y, Math.hypot(w.x, w.z)) - level; camera.getWorldPosition(v); const ex = v.x - h.x, ez = v.z - h.z, flat = Math.hypot(ex, ez), a = wrap(Math.atan2(ex, ez) - yaw);
          const wy = Math.abs(a) > YAW + 0.9 ? 0 : hold(a, YAW), wx = flat < 0.05 ? 0 : hold(Math.atan2(v.y - (h.y + 0.09), flat) - 0.1, PIT) - pit * 0.8, e = Math.min(1, dt * 3.5); ly += (wy * look - ly) * e; lx += (wx * look - lx) * e;
          if (Math.abs(lx) + Math.abs(ly) > 1e-4) { AX.set(Math.cos(yaw), 0, -Math.sin(yaw)); for (const [i, share] of [[0, 0.35], [1, 0.65]]) { const o = laid[i], b = o.b; if (!b) continue; o.q.copy(b.quaternion); o.on = true; t.setFromAxisAngle(UP, ly * share).multiply(p.setFromAxisAngle(AX, -lx * share)); b.parent.getWorldQuaternion(p); pi.copy(p).invert(); b.quaternion.copy(pi.multiply(t).multiply(p).multiply(o.q)); b.updateWorldMatrix(false, true); } }
          show(); } };
      /* the whole of her, on the same bones: for whoever stands close */
      if (has('e1mumn')) one('e1mumn').then((N) => { if (!alive()) return; const got = []; N.scene.traverse(o => { if (o.isSkinnedMesh) got.push(o); }); for (const o of got) { const S = o.skeleton, b = S.bones.map(x => bones[x.name]); if (b.some(x => !x)) { console.warn('mum: a bone of her near body is not on the other'); return; } o.position.copy(far[0].position); o.quaternion.copy(far[0].quaternion); o.scale.copy(far[0].scale); o.bind(new THREE.Skeleton(b, S.boneInverses), o.bindMatrix); dress(o); o.visible = false; far[0].parent.add(o); near.push(o); } }).catch((e) => console.warn('mum: her near body did not come', e));
      return X; } }; }
