    /* ============================================== THE CAST (CP7, §3.5)
       Every person is a real character model (v21.16): the first master is his own; everyone else wears a placeholder
       until Chad's model lands (docs/E4-MODELS.md). One routine places them all — e3c5's mkPerson, by its own laws:
       sized from POSED BONES in a STANDING take (v3.8/v4.7; a seated take's bones measure a seated body), grounded on
       the lowest of them, or SEATED BY THE SKIN: the underside of the hips and thighs in the sitting take, measured on
       the posed skin, set on the seat's top (v17.1 — a robe's drape between the knees is not where a man sits); culled by
       a sphere round the posed skin (v18.5); the head's look laid on after the mixer and put back before it runs again
       (v11.5); a seated talker's talking take ridden on the upper body only, so his crossed legs stay where they are
       (v21.1). A failed download leaves the place empty, never a block of a person. */
    /* (the seated three in the sala cast no shadow: under its roof they stand in its shade, and on a desktop their shadow
       pass was another 130k triangles in the yard's widest view — CP7 measured 381k against the 297,872 budget) */
    const people = [];
    const _pv = new THREE.Vector3(), _pq = new THREE.Quaternion(), _pe = new THREE.Euler(), _hp = new THREE.Vector3(), _cp = new THREE.Vector3();
    const _hq = new THREE.Quaternion(), _pq2 = new THREE.Quaternion(), _dq = new THREE.Quaternion(), _iq = new THREE.Quaternion(), _fv = new THREE.Vector3();
    const _qlk = new THREE.Quaternion();     // the look's turn at its weight (never blended INTO _dq: see below)
    const _spq = new THREE.Quaternion(), _qy = new THREE.Quaternion(), _ax = new THREE.Vector3(), _UPV = new THREE.Vector3(0, 1, 0);
    const _lvU = new THREE.Vector3(), _lvH = new THREE.Vector3(), _lvX = new THREE.Vector3();   // the head kept level (peopleTick)
    const ROLL_FREE = 0.087;                 // 5°: a head's own tilt left alone; past it, three quarters of the roll is taken out
    const UPPER_RE = /Spine|Neck|Head|Shoulder|Arm|Hand|neck/;
    const LOWER_RE = /Hips|UpLeg|Leg|Foot|Toe/;
    function upperOnly(clip) {
      const c = clip.clone();
      c.tracks = c.tracks.filter(tr => { const node = tr.name.split('.')[0]; return UPPER_RE.test(node) && !LOWER_RE.test(node); });
      c.name = clip.name + '_upper';
      return c;
    }
    function lowerOnly(clip) {
      const c = clip.clone();
      c.tracks = c.tracks.filter(tr => LOWER_RE.test(tr.name.split('.')[0]));
      c.name = clip.name + '_lower';
      return c;
    }
    /* the skin's seat: the vertices the hips and thighs carry (each vertex's heaviest bone), their lowest band's centre,
       in the group's frame — where a sitting body meets what it sits on */
    function seatContact(P) {
      P.group.updateMatrixWorld(true);
      let lo = Infinity; const pts = [];
      P.model.traverse(m => {
        if (!m.isSkinnedMesh) return;
        m.skeleton.update();
        const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, n = m.geometry.attributes.position.count;
        if (!si || !sw) return;
        const st = Math.max(1, Math.floor(n / 6000));
        for (let i = 0; i < n; i += st) {
          let bi = 0, bw = -1;
          for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; bi = si.getComponent(i, k); } }
          const b = m.skeleton.bones[bi]; if (!b || !/Hips|UpLeg/.test(b.name)) continue;
          m.getVertexPosition(i, _pv); _pv.applyMatrix4(m.matrixWorld); P.group.worldToLocal(_pv);
          pts.push(_pv.x, _pv.y, _pv.z); if (_pv.y < lo) lo = _pv.y;
        }
      });
      if (!pts.length) return null;
      let sx = 0, sz = 0, n = 0;
      for (let i = 0; i < pts.length; i += 3) if (pts[i + 1] < lo + 0.03) { sx += pts[i]; sz += pts[i + 2]; n++; }
      return new THREE.Vector3(sx / n, lo, sz / n);
    }
    /* the skin's lowest point, every vertex (a sitter's heels on the floor; a stander's soles), in the group's frame */
    function skinLow(P) {
      P.group.updateMatrixWorld(true);
      let lo = Infinity;
      P.model.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 4000));
        for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _pv); _pv.applyMatrix4(m.matrixWorld); P.group.worldToLocal(_pv); if (_pv.y < lo) lo = _pv.y; } });
      return lo;
    }
    /* A PERSON'S TAKES ARE LAYERS, their weights eased every frame from what he is doing — never three's own fades, which
       a weight set on the next frame silently cancels (setEffectiveWeight stops a fade): standing or sitting (each rest
       split into legs and body, so a seated talker's crossed legs stay crossed), walking, talking (the body only) and a
       one-off gesture (the pao). Standing up and sitting down blend the pose AND the body's offset onto the seat together,
       so a man rises off a bench rather than jumping out of it. */
    /* (v24.32) A WRIST THAT ROLLS PAST WHAT THE SKIN CAN FOLLOW (Chad: "when the wife gives the guava, one of her hands is
       twisted"). Pa Noi's giving gesture (Checkout_Gesture) is retargeted from the v24.0 stand-in (masters/v24.15/make.sh),
       and measured against her rest, its LEFT hand ROLLS up to 125° about its own bone — the forearm, with no twist bone in
       this rig, does not follow, and the skin wrings at the wrist (photographed). Its bend is 28°, her own takes' kind; her
       own takes roll it at most 92° (Talk_with_Hands_Open), her right hand in the same gesture 14°. So the roll of each key
       is cut to `keep` of itself and the bend kept: rest⁻¹·key = swing·twist, the twist about the bone's own axis (+y, to its
       fingers: measured, the child's offset), and key' = rest·swing·slerp(1, twist, keep). Once, on the shared clip (its
       userData marks it), from the original parse's rest — the file is never touched */
    /* (v35.0) A RESTING TAKE GOES ROUND WITHOUT A LEAP: its last picture is not its first (Pong's seat and the taxi uncle's: the head 2 cm aside in one
       picture, every 5.3 seconds, the lens on it with it), or somewhere in its middle two pieces of it were set together (Pong's seat at 2.67 s, and the taxi uncle's,
       which is the same take). The last half second of such a take goes over to its first picture, and over a join the way from four pictures before it to four after
       is gone in even steps; the file is never touched */
    const SEAMED = new WeakSet(), _smA = new THREE.Quaternion(), _smB = new THREE.Quaternion();
    function softSeam(clip, secs = 0.5) {
      if (!clip || SEAMED.has(clip) || !(clip.duration > secs * 3)) return; SEAMED.add(clip);
      const d = clip.duration, from = d - secs;
      const J = new Map(); let most = [];      // (where a join is: a picture that lies far off the middle of the two beside it, in any joint)
      for (const tr of clip.tracks) { const T = tr.times, v = tr.values; if (!/\.quaternion$/.test(tr.name) || T.length < 40) continue; for (let i = 1; i < T.length - 1; i++) { _smA.set(v[i * 4 - 4], v[i * 4 - 3], v[i * 4 - 2], v[i * 4 - 1]); _smB.set(v[i * 4 + 4], v[i * 4 + 5], v[i * 4 + 6], v[i * 4 + 7]); _smA.slerp(_smB, 0.5); _smB.set(v[i * 4], v[i * 4 + 1], v[i * 4 + 2], v[i * 4 + 3]); const e = _smA.angleTo(_smB); if (e > (J.get(i) || 0)) J.set(i, e); } }
      const E = [...J.values()].sort((a, b) => a - b), mid = E[E.length >> 1] || 0; for (const [i, e] of J) if (e > 0.012 && e > 6 * mid) most.push(i);
      for (const i of most) for (const tr of clip.tracks) { const q = /\.quaternion$/.test(tr.name), n = q ? 4 : /\.position$/.test(tr.name) ? 3 : 0, T = tr.times, v = tr.values, a = i - 4, b = i + 4; if (!n || T.length < 40 || a < 0 || b >= T.length) continue;
        for (let j = a + 1; j < b; j++) { const k = (j - a) / (b - a), o = j * n; if (q) { _smA.set(v[a * 4], v[a * 4 + 1], v[a * 4 + 2], v[a * 4 + 3]); _smB.set(v[b * 4], v[b * 4 + 1], v[b * 4 + 2], v[b * 4 + 3]); _smA.slerp(_smB, k); v[o] = _smA.x; v[o + 1] = _smA.y; v[o + 2] = _smA.z; v[o + 3] = _smA.w; } else for (let c = 0; c < 3; c++) v[o + c] = v[a * 3 + c] + (v[b * 3 + c] - v[a * 3 + c]) * k; } }
      for (const tr of clip.tracks) { const q = /\.quaternion$/.test(tr.name), n = q ? 4 : /\.position$/.test(tr.name) ? 3 : 0, T = tr.times, v = tr.values; if (!n || T.length < 4) continue;
        const kOf = (t) => { const u = Math.min(1, Math.max(0, (t - from) / secs)); return u * u * (3 - 2 * u); };
        for (let i = 0; i < T.length; i++) { if (T[i] <= from) continue; const k = kOf(T[i]), o = i * n;
          if (q) { _smA.set(v[o], v[o + 1], v[o + 2], v[o + 3]); _smB.set(v[0], v[1], v[2], v[3]); _smA.slerp(_smB, k); v[o] = _smA.x; v[o + 1] = _smA.y; v[o + 2] = _smA.z; v[o + 3] = _smA.w; }
          else for (let j = 0; j < 3; j++) v[o + j] += (v[j] - v[o + j]) * k; } }
    }
    const TWIST_FIX = { e4noi: [['Checkout_Gesture', 'LeftHand', 0.35]] };
    function softenTwist(clip, rest, bone, keep) {
      const done = clip.userData || (clip.userData = {});
      if (done['twist:' + bone]) return;
      let b = null; const re = new RegExp(bone + '(_\\d+)?$');
      rest.traverse(o => { if (!b && o.isBone && re.test(o.name)) b = o; });
      const tr = b && clip.tracks.find(t => t.name === b.name + '.quaternion'); if (!tr) return;
      const ri = b.quaternion.clone().invert(), q = new THREE.Quaternion(), tw = new THREE.Quaternion(), sw = new THREE.Quaternion(), tk = new THREE.Quaternion(), I = new THREE.Quaternion();
      const v = tr.values;
      for (let i = 0; i < v.length; i += 4) {
        q.set(v[i], v[i + 1], v[i + 2], v[i + 3]).premultiply(ri);
        tw.set(0, q.y, 0, q.w).normalize();
        sw.copy(q).multiply(tk.copy(tw).invert());
        tk.slerpQuaternions(I, tw, keep);                 // (into its own target: slerpQuaternions copies its first argument in)
        q.copy(b.quaternion).multiply(sw).multiply(tk);
        v[i] = q.x; v[i + 1] = q.y; v[i + 2] = q.z; v[i + 3] = q.w;
      }
      done['twist:' + bone] = true;
    }
    function mkPerson(key, o) {
      const parent = o.parent;
      const group = new THREE.Group(); group.position.set(o.x, o.y != null ? o.y : (o.ground ? o.ground(o.x, o.z) : 0), o.z); group.rotation.y = o.ry || 0; parent.add(group);
      if (o.hidden) group.visible = false;
      const P = { key, group, model: null, mixer: null, L: {}, head: null, headWrote: null, ready: false, o,
                  seated: o.posture === 'sit', sitW: o.posture === 'sit' ? 1 : 0, walkW: 0, oneW: 0, talkW: 0, talkUntil: 0,
                  one: null, walk: null, turnTo: null, lookW: 0, lookDir: new THREE.Vector3(0, 0, 1), faceLocal: null, look: o.look || 0, lookAt: null, lookFilm: false,
                  bow: o.bow || 0, bowNow: o.bow || 0, inner: null, standInner: new THREE.Vector3(), sitInner: new THREE.Vector3(), onReady: [], onFail: [] };
      const loads = [parseOnce(key)].concat(o.anims ? [parseOnce(o.anims)] : []);
      Promise.all(loads).then(([gltf, extra]) => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        const clips = gltf.animations.concat(extra ? extra.animations : []);
        for (const [cn, bn, keep] of TWIST_FIX[key] || []) { const c = clips.find(x => x.name === cn); if (c) softenTwist(c, gltf.scene, bn, keep); }
        if (o.sit) softSeam(clips.find(x => x.name === o.sit));
        g.traverse(m => { if (m.isMesh) { m.castShadow = !LOW && !o.noShadow; m.receiveShadow = false;
          if (o.noMip) for (const mm of [].concat(m.material)) { const t = mm && mm.map;
            if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } } } });
        g.traverse(b => { if (b.isBone && HEAD_RE.test(b.name) && !P.head) P.head = b; });
        g.traverse(b => { if (b.isBone && /Hips(_\d+)?$/.test(b.name) && !P.hips) P.hips = b; });
        g.traverse(b => { if (b.isBone && /Spine2(_\d+)?$/.test(b.name) && !P.spine) P.spine = b; });
        /* (v24.21) a DRIVER's arms (`grip`): the shoulder, the elbow and the wrist of each, which gripTick bends onto the
           wheel after the takes have posed him (a Mixamo hand bone is the wrist, v17.1; 'LeftArm' never matches
           'LeftForeArm') */
        if (o.grip) {
          P.arms = {};
          for (const sd of ['Left', 'Right']) {
            const f = (re) => { let r = null; g.traverse(b => { if (!r && b.isBone && re.test(b.name)) r = b; }); return r; };
            const up = f(new RegExp(sd + 'Arm(_\\d+)?$')), fore = f(new RegExp(sd + 'ForeArm(_\\d+)?$')), hand = f(new RegExp(sd + 'Hand(_\\d+)?$'));
            if (up && fore && hand) P.arms[sd] = { up, fore, hand, wUp: new THREE.Quaternion(), wFore: new THREE.Quaternion(), wrote: false };
          }
        }
        const mx = new THREE.AnimationMixer(g);
        const clip = (n) => clips.find(a => a.name === n);
        const acts = new Map();
        const act = (name, part) => {
          const c = clip(name); if (!c) return null;
          const k = name + '|' + (part || 'full');
          if (!acts.has(k)) acts.set(k, mx.clipAction(part === 'upper' ? upperOnly(c) : part === 'lower' ? lowerOnly(c) : c));
          return acts.get(k);
        };
        P.act = act;
        /* the size: a STANDING take's posed bones (a seated take measures a seated body); a rig with neither a standing
           take nor a standing bind pose is sized SITTING, floor to crown (chapter 3's crowd, 1.30) */
        const sizeC = o.sizeTake === '@bind' ? null : clip(o.seatedHeight ? o.sit : (o.sizeTake || o.stand || o.sit)) || clips[0];
        let lo = Infinity, hi = -Infinity;
        if (!sizeC) {
          g.updateMatrixWorld(true);
          g.traverse(b => { if (!b.isBone) return; b.getWorldPosition(_pv); lo = Math.min(lo, _pv.y); hi = Math.max(hi, _pv.y); });
        } else {
          const a = mx.clipAction(sizeC); a.reset().setEffectiveWeight(1).play();
          for (let k = 0; k < 6; k++) { mx.setTime(sizeC.duration * k / 6); g.updateMatrixWorld(true);
            g.traverse(b => { if (!b.isBone) return; b.getWorldPosition(_pv); lo = Math.min(lo, _pv.y); hi = Math.max(hi, _pv.y); }); }
          a.stop(); mx.uncacheAction(sizeC);
        }
        if (!(hi > lo)) { console.warn(key + ': no bones to size by'); return; }
        const crown = (() => { let c = false; g.traverse(b => { if (b.isBone && /HeadTop_End|head_end|headtop/i.test(b.name)) c = true; }); return c; })();
        const s = o.seatedHeight ? o.seatedHeight / (hi - lo) : o.height / ((hi - lo) / (crown ? 1 : 0.935));
        const inner = new THREE.Group(); inner.scale.setScalar(s); inner.add(g); group.add(inner);
        P.inner = inner; P.model = g; P.mixer = mx; P.scale = s;
        /* the layers */
        const L = P.L;
        if (o.stand) { L.standLo = act(o.stand, 'lower'); L.standUp = act(o.stand, 'upper'); }
        if (o.sit) { L.sitLo = act(o.sit, 'lower'); L.sitUp = act(o.sit, 'upper'); }
        L.walk = o.walk === false ? null : act(o.walk || 'Walking');
        /* (v24.5, Chad on Pong's head and neck — measured with his look let go: his answering take, the first master's
           retargeted onto this rig, tips his head up to 44° onto either shoulder and swings it 52° aside, a nod become a
           roll. `talkHead: false` rides the talk take's chest, arms and hands only and keeps the sitting take's own neck
           and head under it (cut to the talk take's length, so the gestures never hold still at a loop's end); the head
           is his look's, and a small nod carries the line) */
        if (o.talk && o.talkHead === false && o.sit && clip(o.talk) && clip(o.sit)) {
          const tc = clip(o.talk).clone(), HN = /Neck|Head/;
          tc.tracks = tc.tracks.filter(tr => !HN.test(tr.name.split('.')[0]))
            .concat(clip(o.sit).tracks.filter(tr => HN.test(tr.name.split('.')[0])).map(tr => tr.clone()));
          tc.name = o.talk + '_nohead';
          L.talk = mx.clipAction(upperOnly(tc));
        } else L.talk = o.talk ? act(o.talk, 'upper') : null;
        for (const k of ['standLo', 'standUp', 'sitLo', 'sitUp', 'walk', 'talk']) if (L[k]) L[k].reset().setEffectiveWeight(0).play();
        const pose = (sitW) => {                            // the rest alone, at this blend, for measuring
          for (const k of ['standLo', 'standUp']) if (L[k]) L[k].setEffectiveWeight(1 - sitW);
          for (const k of ['sitLo', 'sitUp']) if (L[k]) L[k].setEffectiveWeight(sitW);
          if (L.walk) L.walk.setEffectiveWeight(0); if (L.talk) L.talk.setEffectiveWeight(0);
          mx.update(0); g.updateMatrixWorld(true);
        };
        /* standing: the soles a hair over the floor (the stand take's lowest bone, measured in its own clock) */
        if (o.stand) {
          inner.position.set(0, 0, 0); pose(0);
          let sl = Infinity; const sa = clip(o.stand);
          /* (v24.5, L5-1: in the GROUP's frame — the world height, with the group already at its floor and `inner` scaled,
             was scaled by s again: every standing and walking person stood sunk, Joy and Lim 0.4 m into the sala's floor,
             the stall woman 0.84 m into the road's pad) */
          group.updateMatrixWorld(true);
          for (let k = 0; k < 4; k++) { mx.setTime(sa.duration * k / 4); g.updateMatrixWorld(true);
            g.traverse(b => { if (b.isBone && /Foot|Toe/.test(b.name)) { b.getWorldPosition(_pv); group.worldToLocal(_pv); sl = Math.min(sl, _pv.y); } }); }
          if (!isFinite(sl)) { group.updateMatrixWorld(true); sl = skinLow(P); }
          P.standInner.set(0, -sl + 0.005, 0);
          /* then the SKIN's own sole on the floor, at the take's first frame — a rig's lowest foot bone may be its toe base or
             its ankle, centimetres over the sole (the bones put the body near; the skin puts it exactly) */
          mx.setTime(0); inner.position.copy(P.standInner); P.standInner.y -= skinLow(P) - 0.004;
        }
        /* seated: the skin's seat set on the seat's top, at the group's origin; never through the floor under the seat; and
           on a bench, feet that would hang are let down onto the floor, the seat taking up to 5 cm of it (cloth gives) */
        if (o.sit) {
          inner.position.set(0, 0, 0); pose(1);
          const c = seatContact(P);
          if (c) P.sitInner.set(-c.x, (o.seatH || 0) - c.y, -c.z);
          if (o.seatFloor != null) {
            inner.position.copy(P.sitInner); const lw = skinLow(P);
            if (lw < o.seatFloor + 0.004) P.sitInner.y += o.seatFloor + 0.004 - lw;
            else if (o.feet && lw > o.seatFloor + 0.01) P.sitInner.y -= Math.min(lw - o.seatFloor - 0.01, 0.05);
          }
          inner.position.copy(P.sitInner);
          P.diag = { scale: +s.toFixed(4), seat: c && [+c.x.toFixed(3), +c.y.toFixed(3), +c.z.toFixed(3)], low: +(skinLow(P) + (o.y || 0)).toFixed(3) };
        }
        /* (a parked rest — her one still frame — and a slower breath are set after the measuring, which runs the clocks) */
        if (o.idleAt != null) for (const k of ['standLo', 'standUp', 'sitLo', 'sitUp']) if (L[k]) { L[k].time = o.idleAt; L[k].setEffectiveTimeScale(0); }
        if (o.restRate) for (const k of ['standLo', 'standUp', 'sitLo', 'sitUp']) if (L[k]) L[k].setEffectiveTimeScale(o.restRate);
        pose(P.sitW);
        inner.position.lerpVectors(P.standInner, P.sitInner, P.sitW);
        /* v24.5 (L5-3): a body CENTRED on its group — her take (Stand_and_Chat, parked) stands her hips 0.6 m off the group's
           origin, so every place that aimed at her spot (the storm's fourth flash, the doorway's sign, ending B's glance)
           aimed beside her, and at the door she stood against the wall beside the curtain, not in it */
        if (o.centre && P.hips && P.sitW < 0.5) {
          group.updateMatrixWorld(true); P.hips.getWorldPosition(_pv); group.worldToLocal(_pv);
          P.standInner.x -= _pv.x; P.standInner.z -= _pv.z;
          inner.position.lerpVectors(P.standInner, P.sitInner, P.sitW);
        }
        /* his face's direction, in the head bone's own frame, measured at the FILE's own rest — every layer at weight 0,
           so the mixer gives back the pose the file was bound in, head level and along the body's forward. A take's rest
           may hold the head anywhere (CP9, by photograph: Pong's cross-legged take holds his chin up and his head turned,
           and a face measured there looked past the lens by that turn whenever he was asked to look at it). The turn
           the take's own rest holds the head at is kept as a diagnostic (`diag.faceTurn`, degrees). */
        if (P.head) {
          for (const k of ['standLo', 'standUp', 'sitLo', 'sitUp', 'walk', 'talk']) if (L[k]) L[k].setEffectiveWeight(0);
          mx.update(0); group.updateMatrixWorld(true);
          P.head.getWorldQuaternion(_hq);
          group.getWorldQuaternion(_pq);
          P.faceLocal = new THREE.Vector3(0, 0, 1).applyQuaternion(_pq).applyQuaternion(_hq.invert()).normalize();
          P.upLocal = new THREE.Vector3(0, 1, 0).applyQuaternion(_pq).applyQuaternion(_hq).normalize();   // (_hq is the inverse here)
          pose(P.sitW); group.updateMatrixWorld(true);
          P.head.getWorldQuaternion(_hq);
          const fw = P.faceLocal.clone().applyQuaternion(_hq), bw = new THREE.Vector3(0, 0, 1).applyQuaternion(_pq);
          P.diag = Object.assign(P.diag || {}, { faceTurn: +THREE.MathUtils.radToDeg(fw.angleTo(bw)).toFixed(1) });
        }
        P.ready = true;
        /* the culling sphere round the posed skin, in world space, generous (v18.5's law) — a walker's is wider */
        group.updateMatrixWorld(true);
        const bb = new THREE.Box3();
        g.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 3000));
          for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _pv); _pv.applyMatrix4(m.matrixWorld); bb.expandByPoint(_pv); } });
        if (!bb.isEmpty()) {
          const sph = bb.getBoundingSphere(new THREE.Sphere()); sph.radius = Math.max(sph.radius * 1.5, 1.3);
          g.traverse(m => { if (!m.isSkinnedMesh) return; m.frustumCulled = true; const inv = m.matrixWorld.clone().invert(), k = m.matrixWorld.getMaxScaleOnAxis() || 1;
            m.boundingSphere = new THREE.Sphere(sph.center.clone().applyMatrix4(inv), sph.radius / k); });
        }
        owned.push({ dispose: () => mx.stopAllAction() });
        if (o.then) o.then(P);
        for (const f of P.onReady.splice(0)) f(P);
      }).catch(err => {
        console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err);
        /* (CP13: a beat that waits on a person never came when the download failed — the tray, the fourth sign) */
        P.failed = true; for (const f of P.onFail.splice(0)) f(P);
      });
      people.push(P);
      return P;
    }
    /* (v24.15) A STILL PERSON — a scan with no rig (Chad's old woman, the presence): stood on her group's floor, her
       footprint centred on its spot, scaled to `height` by her own box (a still mesh's box is its pose, which a skinned
       one's is not), and `head` an anchor where a rig's head bone would be, so herPoint reads her as it read the rig.
       Never in `people`: nothing in her moves, and peopleTick drives mixers and looks */
    function mkStill(key, o) {
      const group = new THREE.Group(); group.position.set(o.x, o.y || 0, o.z); group.rotation.y = o.ry || 0; o.parent.add(group);
      if (o.hidden) group.visible = false;
      const P = { key, group, model: null, head: null, ready: false, failed: false, o, onReady: [], onFail: [] };
      parseOnce(key).then(({ scene: sc }) => {
        if (!alive) return;
        const g = sc.clone(true);
        g.traverse(m => { if (!m.isMesh) return; m.castShadow = !LOW && !o.noShadow; m.receiveShadow = false;
          if (o.noMip) for (const mm of [].concat(m.material)) { const t = mm && mm.map;
            if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } } });
        g.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(g), s = o.height / Math.max(1e-3, bb.max.y - bb.min.y);
        g.scale.setScalar(s);
        g.position.set(-(bb.min.x + bb.max.x) / 2 * s, -bb.min.y * s, -(bb.min.z + bb.max.z) / 2 * s);
        group.add(g);
        const head = new THREE.Object3D(); head.position.set(0, o.height * 0.9, 0); group.add(head);
        P.model = g; P.head = head; P.scale = s; P.ready = true;
        if (o.then) o.then(P);
        for (const f of P.onReady.splice(0)) f(P);
      }).catch(err => {
        console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err);
        P.failed = true; for (const f of P.onFail.splice(0)) f(P);
      });
      return P;
    }
    const whenReady = (P, f) => { if (!P) return; if (P.ready) f(P); else P.onReady.push(f); };
    /* the same, with what to do if his model never comes (the v4.7 rule: a failed download costs a person, never the
       chapter) */
    const whenReadyOr = (P, f, fail) => { if (!P || P.failed) { fail(); return; } if (P.ready) { f(P); return; } P.onReady.push(f); P.onFail.push(fail); };
    /* he speaks: the talking take eased in over his rest for the line's length, on WALL time */
    function personTalk(P, secs) { if (P) P.talkUntil = wallNow() + secs; }
    /* a take played once over the rest (a gesture, the pao), on the body only unless asked; `hold` keeps its last frame */
    function personDo(P, name, o = {}) {
      whenReady(P, () => {
        const a = P.act(name, o.full ? null : 'upper'); if (!a) return;
        if (P.one && P.one.a !== a) P.one.a.setEffectiveWeight(0);
        a.reset().setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1); a.clampWhenFinished = true;
        a.setEffectiveTimeScale(o.rate || 1).setEffectiveWeight(0).play();
        P.one = { a, until: o.loop || o.hold ? Infinity : wallNow() + a.getClip().duration / (o.rate || 1) - 0.3 };
      });
    }
    function personRest(P) { if (P) P.one && (P.one.until = 0); }
    /* sitting down and getting up: the blend of pose and offset eases on the frame (sitW); a walk waits for the standing.
       `seat` ({x, z}, the parent's frame) sits him onto a seat from where he stands in front of it: the group moves onto
       the seat at once and the body is carried back to it with the blend (P.sitOff, the parent's frame, shrinking with
       1 − sitW), so he lowers himself backwards onto the bench rather than sinking into it where he stood. Getting up
       carries him forward again by the same step (`seatFwd`, 0.42 m when he began seated), and the group follows the
       body once he is up. */
    function personSit(P, on = true, seat) {
      if (!P) return;
      P.seated = !!on;
      if (on) {
        P.walk = null;
        if (seat && P.ready) {
          const g = P.group, ox = g.position.x - seat.x, oz = g.position.z - seat.z;
          P.sitOff = new THREE.Vector3(ox, 0, oz); P.seatFwd = Math.hypot(ox, oz);
          g.position.x = seat.x; g.position.z = seat.z;
          if (P.o.ground) g.position.y = P.o.ground(seat.x, seat.z);
          P.sitOffK = 1 - P.sitW;                               // what of the step the blend still has to carry
        }
      } else if (P.ready && P.sitOff && P.sitOffK >= 0) {
        P.sitOffK = -1;                                       // told to stand mid-sit: the same step, now carried forward
      } else if (P.ready && !P.sitOff && P.sitW > 0.002) {
        const f = P.seatFwd != null ? P.seatFwd : (P.o.seatFwd != null ? P.o.seatFwd : 0.42);
        const ry = P.group.rotation.y;
        P.sitOff = new THREE.Vector3(Math.sin(ry) * f, 0, Math.cos(ry) * f); P.sitOffK = -1;   // rising: grows with 1 − sitW
      }
    }
    /* the step, on the frame: the body's place relative to the group, in the group's own frame */
    const _so = new THREE.Vector3();
    function sitStep(P) {
      if (!P.sitOff) return;
      const g = P.group, rising = P.sitOffK < 0;
      const k = rising ? (1 - P.sitW) : (P.sitOffK > 0 ? (1 - P.sitW) / P.sitOffK : 0);
      _so.copy(P.sitOff).multiplyScalar(Math.min(1, k));
      const c = Math.cos(g.rotation.y), s = Math.sin(g.rotation.y);   // the parent's frame into the group's (a turn about y)
      P.inner.position.x += _so.x * c - _so.z * s; P.inner.position.z += _so.x * s + _so.z * c;
      if (!rising && P.sitW > 0.999) P.sitOff = null;
      if (rising && P.sitW < 0.001) sitRebase(P);
    }
    /* up: the group stands where the body does, and the offset is gone */
    function sitRebase(P) {
      if (!P.sitOff || P.sitOffK >= 0) return;
      const g = P.group; g.position.x += P.sitOff.x; g.position.z += P.sitOff.z;
      if (P.o.ground) g.position.y = P.o.ground(g.position.x, g.position.z);
      P.sitOff = null;
      P.inner.position.lerpVectors(P.standInner, P.sitInner, P.sitW);
    }
    /* a person moved to a mark (a cut, never seen moving) */
    function personPut(P, x, z, ry, y) { if (!P) return; P.walk = null; P.sitOff = null;
      P.group.position.set(x, y != null ? y : (P.o.ground ? P.o.ground(x, z) : P.group.position.y), z); if (ry != null) { P.group.rotation.y = ry; P.turnTo = null; } }
    /* a walk along points on the group's own floor (`o.ground` lifts him up steps): the walking take tied to the ground
       covered, the body turned to its heading on the way (a corner is walked, not snapped), the rest back at the end and
       the last heading eased. A seated man stands first. */
    function personWalk(P, pts, o = {}) {
      whenReady(P, () => {
        if (P.seated || P.sitW > 0.05) personSit(P, false);
        P.seated = false;
        P.walk = { pts: pts.slice(), i: 0, speed: o.speed || 1.1, ry: o.ry, then: o.then, wait: P.sitW > 0.05, tag: o.tag || '' };
      });
    }
    const angTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
    const ease = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-dt * rate));
    /* (v35.0) GONE OVER TO, NOT JUMPED AT. `ease` sets off at its greatest pace, a tenth of the way in its first picture: as each line began and ended the speaker's
       head was thrown 2 to 3 cm and his hands 5 or 6, and whoever was asked to turn went round at 290 degrees a second from the first picture. A weight goes on a
       spring that never passes its mark, from the pace it had; a turn gathers its pace and is never faster than 180 degrees a second */
    const glideW = (P, k, to, rate, dt) => { const G = P.glW || (P.glW = {}), g = G[k] || (G[k] = { v: 0, x: null }); if (g.x !== P[k]) g.v = 0; if (!(dt > 0)) return (g.x = P[k]);
      const w = 2 * rate, e = Math.exp(-w * dt), d = P[k] - to, q = (g.v + w * d) * dt; g.v = (g.v - w * q) * e; return (g.x = to + (d + q) * e); };
    /* (v35.0) A LOOK GOES FROM ONE THING TO THE NEXT. A film's look was laid whole on the picture it was asked for in (so that a seek lands on it): his head was thrown
       round by 10 to 42 degrees in one picture as he turned to speak to the lens. It is laid whole only where the lens itself has just gone somewhere else (a cut, a seek,
       a film's first picture) or where a film turns the head itself by its own clock (`lookK`); else his head goes there, eased at both ends, over the time its angle wants */
    const LENSW = { p: new THREE.Vector3(1e9, 0, 0), q: new THREE.Quaternion(), cut: true }, _lwp = new THREE.Vector3(), _lwq = new THREE.Quaternion(), _lkd = new THREE.Vector3(), _lka = new THREE.Quaternion(), _lkb = new THREE.Quaternion();
    function lensFar() { camera.getWorldPosition(_lwp); camera.getWorldQuaternion(_lwq); return _lwp.distanceTo(LENSW.p) > 0.35 || (getState() !== 'play' && _lwq.angleTo(LENSW.q) > 0.25); }
    function lensWent() { LENSW.cut = lensFar(); LENSW.p.copy(_lwp); LENSW.q.copy(_lwq); }
    function lookTo(P, x, y, z, dt) {
      _lkd.set(x, y, z); const G = P.lookGo || (P.lookGo = { on: false, u: 0, secs: 1, from: new THREE.Vector3(), to: new THREE.Vector3() });
      if (LENSW.cut || P.lookK != null || !(P.lookW > 0.03)) { G.on = false; G.to.copy(_lkd); P.lookDir.copy(_lkd); return; }
      if (G.to.lengthSq() > 0.5 && G.to.angleTo(_lkd) > Math.max(0.07, 3.2 * dt)) { G.from.copy(P.lookDir); G.on = true; G.u = 0; G.secs = 0.3 + 0.5 * P.lookDir.angleTo(_lkd); }
      G.to.copy(_lkd); if (!G.on) { P.lookDir.copy(_lkd); return; }
      G.u = Math.min(1, G.u + dt / G.secs); _lka.setFromUnitVectors(G.from, _lkd); P.lookDir.copy(G.from).applyQuaternion(_lkb.identity().slerp(_lka, G.u * G.u * (3 - 2 * G.u))); if (G.u >= 1) G.on = false;
    }
    const turnGlide = (P, dt) => { if (P.turnTo == null) { P.turnV = 0; return; }
      const d = angTo(P.group.rotation.y, P.turnTo); P.turnV = (P.turnV || 0) + (Math.max(-3.14, Math.min(3.14, d * 3.2)) - (P.turnV || 0)) * (1 - Math.exp(-dt * 9));
      const s = P.turnV * dt; P.group.rotation.y += s * d > 0 && Math.abs(s) > Math.abs(d) ? d : s; if (Math.abs(d) < 0.01 && Math.abs(P.turnV) < 0.1) { P.turnTo = null; P.turnV = 0; } };
    function walkTick(P, dt) {
      const W = P.walk; if (!W) return;
      if (W.wait) { if (P.sitW > 0.05) return; W.wait = false; sitRebase(P); }
      const g = P.group, tgt = W.pts[W.i];
      const dx = tgt[0] - g.position.x, dz = tgt[1] - g.position.z, d = Math.hypot(dx, dz);
      if (d < 0.04) {
        W.i++;
        if (W.i >= W.pts.length) { P.walk = null; if (W.ry != null) P.turnTo = W.ry; if (W.then) W.then(); }
        return;
      }
      const step = Math.min(d, W.speed * dt * Math.min(1, P.walkW * 1.6 + 0.15));
      g.position.x += dx / d * step; g.position.z += dz / d * step;
      if (P.o.ground) g.position.y = P.o.ground(g.position.x, g.position.z);
      g.rotation.y += angTo(g.rotation.y, Math.atan2(dx, dz)) * Math.min(1, dt * 6);
      if (P.L.walk) P.L.walk.setEffectiveTimeScale(W.speed / 1.3);
    }
    function peopleTick(now, wdt) {
      lensWent();
      const live = getState() === 'play';
      for (const P of people) {
        if (!P.ready) continue;
        let vis = P.group.visible; for (let q = P.group.parent; vis && q && q !== world; q = q.parent) vis = q.visible;
        if (!vis) continue;
        if (P.head && P.headWrote) P.head.quaternion.copy(P.headWrote);
        if (P.spine && P.spineWrote) P.spine.quaternion.copy(P.spineWrote);
        if (P.arms) for (const sd in P.arms) { const a = P.arms[sd]; if (a.wrote) { a.up.quaternion.copy(a.wUp); a.fore.quaternion.copy(a.wFore); } }
        if (P.drive && P.drive.on) P.drive.b.forEach((b, i) => b.quaternion.copy(P.drive.q[i]));
        walkTick(P, wdt);
        turnGlide(P, wdt);
        /* the layers' weights, eased */
        const L = P.L;
        P.sitW = glideW(P, 'sitW', P.seated && (L.sitLo || !L.standLo) ? 1 : 0, 2.4, wdt);
        if (Math.abs(P.sitW - (P.seated ? 1 : 0)) < 0.002) P.sitW = P.seated ? 1 : 0;
        P.walkW = glideW(P, 'walkW', (P.walk && !P.walk.wait) || P.filmWalk ? 1 : 0, 4.5, wdt);
        if (P.filmWalk && P.L.walk) P.L.walk.setEffectiveTimeScale(P.filmWalk / 1.3);   // a film walks him by its clock (CP9: fWalk)
        P.talkW = glideW(P, 'talkW', now < P.talkUntil ? (P.o.talkWeight || 1) : 0, 3.2, wdt);
        if (P.one && now > P.one.until) { P.oneW = glideW(P, 'oneW', 0, 3.0, wdt); if (P.oneW < 0.01) { P.one.a.setEffectiveWeight(0); P.one = null; P.oneW = 0; } }
        else if (P.one) P.oneW = glideW(P, 'oneW', 1, 4.0, wdt);
        const st = L.standLo ? 1 - P.sitW : 0, sw = L.standLo ? P.sitW : 1, wk = L.walk ? P.walkW : 0;
        const tk = L.talk ? P.talkW * (1 - P.oneW) * (1 - wk) : 0, up = (1 - 0.9 * tk) * (1 - P.oneW);
        if (L.standLo) { L.standLo.setEffectiveWeight(st * (1 - wk)); L.standUp.setEffectiveWeight(st * (1 - wk) * up); }
        if (L.sitLo) { L.sitLo.setEffectiveWeight(sw); L.sitUp.setEffectiveWeight(sw * up); }
        if (L.walk) L.walk.setEffectiveWeight(st * wk);
        if (L.talk) L.talk.setEffectiveWeight(tk);
        if (P.one) P.one.a.setEffectiveWeight(P.oneW);
        if (L.standLo && L.sitLo) { P.inner.position.lerpVectors(P.standInner, P.sitInner, P.sitW); sitStep(P); }
        P.mixer.update(wdt);
        if (P.drive) driveSit(P);
        if (P.head) {
          if (!P.headWrote) P.headWrote = new THREE.Quaternion();
          P.headWrote.copy(P.head.quaternion);
          if (P.spine) { if (!P.spineWrote) P.spineWrote = new THREE.Quaternion(); P.spineWrote.copy(P.spine.quaternion); }
          /* THE LOOK IS ABSOLUTE (v5.04's law, in full): the face is turned onto what he looks at from wherever the take
             has put it, never added to it — a talking take that leans him back with his chin up (the master's
             answering take) would otherwise carry the look over the client's head. His face's own direction is
             measured once at rest (`faceLocal`, the head bone's frame); each frame the head is turned, in the world,
             by the part of the arc from where the face points to the target that this look's weight asks for, the
             target held to a neck's reach of the BODY's forward (yaw ±0.85, pitch −0.35…+0.30). */
          const tgt = P.lookAt || ((P.look > 0 && (live || P.lookFilm)) ? camera : null);
          let want = 0;
          if (tgt && P.faceLocal) {
            P.head.updateWorldMatrix(true, false);
            P.head.getWorldPosition(_hp); (tgt.isObject3D ? tgt.getWorldPosition(_cp) : _cp.copy(tgt));
            P.group.getWorldQuaternion(_pq); _pe.setFromQuaternion(_pq, 'YXZ');
            const dx = _cp.x - _hp.x, dz = _cp.z - _hp.z, dy = _cp.y - _hp.y, hd = Math.hypot(dx, dz);
            const a = Math.atan2(dx, dz) - _pe.y, yawTo = Math.atan2(Math.sin(a), Math.cos(a));
            if (Math.abs(yawTo) < 1.7 && hd < 9) {
              want = P.lookAt ? 1 : P.look;
              const nk = P.neck || 0.85;
              const yy = _pe.y + THREE.MathUtils.clamp(yawTo, -nk, nk), pp = THREE.MathUtils.clamp(Math.atan2(dy, hd), -0.35, 0.3);
              lookTo(P, Math.sin(yy) * Math.cos(pp), Math.sin(pp), Math.cos(yy) * Math.cos(pp), wdt);
            }
          }
          { if (P.lookHold && want > 0 && LENSW.cut) P.lookW = 1; else P.lookW = glideW(P, 'lookW', want, P.lookHold ? 5 : 2.4, wdt); }
          P.lookHold = false;
          if (P.lookW > 0.002 && P.faceLocal) {
            P.head.updateWorldMatrix(true, false);
            P.head.getWorldQuaternion(_hq);
            _fv.copy(P.faceLocal).applyQuaternion(_hq);
            /* a wide turn is shared with the chest, as a person turns: past 26° the upper spine takes 55 % of the rest,
               about the world's up (CP9, by photograph: Pong, seated beside the client, turned his head alone 72° to
               answer him and it read as a man craning at the ceiling) */
            if (P.spine) {
              const dyw = angTo(Math.atan2(_fv.x, _fv.z), Math.atan2(P.lookDir.x, P.lookDir.z));
              const sh = Math.sign(dyw) * Math.max(0, Math.abs(dyw) - 0.45) * (P.drive ? 0.25 : 0.55) * Math.min(1, P.lookW);      // (v35.0: a driver's chest stays with his hands)
              if (Math.abs(sh) > 1e-4) {
                P.spine.updateWorldMatrix(true, false); P.spine.getWorldQuaternion(_spq);
                _dq.setFromAxisAngle(_UPV, sh); P.spine.parent.getWorldQuaternion(_pq2);
                P.spine.quaternion.copy(_pq2.invert().multiply(_dq.multiply(_spq)));
                P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(_hq);
                _fv.copy(P.faceLocal).applyQuaternion(_hq);
              }
            }
            /* a TURN about the world's up, then a NOD about the face's own horizontal — never the shortest arc between
               the two directions, whose roll tipped a head turned far to one side onto its shoulder with the chin up
               (CP9: Pong translating to the client looked at the ceiling over his head) */
            const fy = Math.atan2(_fv.x, _fv.z), fp = Math.asin(THREE.MathUtils.clamp(_fv.y, -1, 1));
            const ly = Math.atan2(P.lookDir.x, P.lookDir.z), lpch = Math.asin(THREE.MathUtils.clamp(P.lookDir.y, -1, 1));
            _qy.setFromAxisAngle(_UPV, angTo(fy, ly));
            _ax.set(-Math.cos(ly), 0, Math.sin(ly));
            _dq.setFromAxisAngle(_ax, lpch - fp).multiply(_qy);
            /* (CP11, measured: `_dq.slerpQuaternions(_iq, _dq, w)` COPIES _iq into _dq before it blends toward _dq, which is
               then the identity too — the turn was always nothing, and from CP7 no head in this chapter ever turned to
               look at anything; only the takes' own poses and the chest's share moved. The blend goes into its own.) */
            _qlk.copy(_iq).slerp(_dq, Math.min(1, P.lookW));
            P.head.parent.getWorldQuaternion(_pq2);
            P.head.quaternion.copy(_pq2.invert().multiply(_qlk.multiply(_hq)));
          }
          /* A HEAD STAYS LEVEL (v24.5, Chad: "Are you telling me you dont see any problems with how pong head and neck
             turns?" — measured: a talking take that sways the chest to one side carried Pong's head with it, up to 18° onto
             his shoulder, look or no look). A person's eyes keep near the horizontal whatever the chest does under them:
             the roll about the face's own line, against the BODY's up (a man riding a pickup leans with its cab), is left
             alone up to 5° and three quarters taken out past it; nothing is done while the face points near straight up or
             down, where level means nothing */
          if (P.upLocal && P.faceLocal) {
            P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(_hq);
            _fv.copy(P.faceLocal).applyQuaternion(_hq);
            P.group.getWorldQuaternion(_pq2); _lvU.set(0, 1, 0).applyQuaternion(_pq2);
            const fu = _fv.dot(_lvU), wl = THREE.MathUtils.clamp((0.85 - Math.abs(fu)) / 0.3, 0, 1);
            if (wl > 0) {
              _lvH.copy(P.upLocal).applyQuaternion(_hq); _lvH.addScaledVector(_fv, -_lvH.dot(_fv)).normalize();
              _lvU.addScaledVector(_fv, -fu).normalize();
              const ro = Math.atan2(_lvX.crossVectors(_lvU, _lvH).dot(_fv), _lvU.dot(_lvH)), ar = Math.abs(ro);
              if (ar > ROLL_FREE) {
                _dq.setFromAxisAngle(_fv, (Math.sign(ro) * (ROLL_FREE + (ar - ROLL_FREE) * 0.25) - ro) * wl);
                P.head.parent.getWorldQuaternion(_pq2);
                P.head.quaternion.copy(_pq2.invert().multiply(_dq.multiply(_hq)));
              }
            }
          }
          P.bowNow += ((P.bow || 0) - P.bowNow) * Math.min(1, wdt * 2.5);
          /* a man with no talking take of his own nods his way through his line (Ta Sombat) */
          const nod = (!L.talk || P.o.talkHead === false) && P.talkW > 0.02 ? 0.07 * Math.sin(now * 5.2) * P.talkW : 0;
          const pit = P.bowNow + nod;
          if (Math.abs(pit) > 1e-4) { _pe.set(pit, 0, 0, 'YXZ'); _pq.setFromEuler(_pe); P.head.quaternion.multiply(_pq); }
        }
        if (P.arms) gripTick(P);
        if (P.after) P.after(P, now, wdt);
      }
    }
    /* (v24.21) HANDS ON THE WHEEL (Chad, 30 Oct: "The taxi scene has no driver in front. Also the intro scene also has no
       driver in the moving truck"): a driver's two arms bent, every frame after his takes have posed him, so each wrist
       lands on its point on the rim (`P.grip.Left/Right`, objects riding the vehicle) — the elbow kept down and out
       (`pole`, in the body's own frame). Two bones, solved exactly: the shoulder turned so the elbow is where the arm's
       two lengths meet over the target, then the elbow turned onto the target. ABSOLUTE and undone before the mixer
       runs again (the v11.5 law: the mixer writes a bone only when its take's value changes, so a turn left in a bone
       would be bent again from itself) */
    const _ia = new THREE.Vector3(), _ib = new THREE.Vector3(), _ic = new THREE.Vector3(), _it = new THREE.Vector3(), _ie = new THREE.Vector3(),
          _ipo = new THREE.Vector3(), _iu = new THREE.Vector3(), _iv = new THREE.Vector3(), _ig = new THREE.Vector3(),
          _iqa = new THREE.Quaternion(), _iqb = new THREE.Quaternion(), _iqp = new THREE.Quaternion();
    function armTo(a, target, pole) {
      a.up.updateWorldMatrix(true, true);
      a.up.getWorldPosition(_ia); a.fore.getWorldPosition(_ib); a.hand.getWorldPosition(_ic);
      const la = _ia.distanceTo(_ib), lb = _ib.distanceTo(_ic);
      _it.copy(target).sub(_ia); let d = _it.length(); if (d < 1e-5 || la < 1e-5 || lb < 1e-5) return;
      _it.divideScalar(d); d = THREE.MathUtils.clamp(d, Math.abs(la - lb) + 1e-3, la + lb - 1e-3);
      _ipo.copy(pole).sub(_ia); _ipo.addScaledVector(_it, -_ipo.dot(_it)); if (_ipo.lengthSq() < 1e-10) return; _ipo.normalize();
      const ca = THREE.MathUtils.clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
      _ie.copy(_ia).addScaledVector(_it, la * ca).addScaledVector(_ipo, la * sa);
      _iu.copy(_ib).sub(_ia).normalize(); _iv.copy(_ie).sub(_ia).normalize();
      _iqa.setFromUnitVectors(_iu, _iv); a.up.getWorldQuaternion(_iqb); _iqa.multiply(_iqb);
      a.up.parent.getWorldQuaternion(_iqp); a.up.quaternion.copy(_iqa.premultiply(_iqp.invert()));
      a.up.updateWorldMatrix(false, true);
      a.fore.getWorldPosition(_ib); a.hand.getWorldPosition(_ic);
      _iu.copy(_ic).sub(_ib).normalize(); _iv.copy(target).sub(_ib).normalize();
      _iqa.setFromUnitVectors(_iu, _iv); a.fore.getWorldQuaternion(_iqb); _iqa.multiply(_iqb);
      a.fore.parent.getWorldQuaternion(_iqp); a.fore.quaternion.copy(_iqa.premultiply(_iqp.invert()));
      a.fore.updateWorldMatrix(false, true);
    }
    /* A DRIVER IN HIS SEAT (v35.0): his sitting take turns his chest a sixth of a circle aside and holds one shoulder back; a man driving sits square to the road, and reaches for the wheel from his shoulder blades. Laid on the take each frame, before his look and his arms: the chest turned square to the car (`turn`, how much of it: a little of the take's own
       sway stays), each collar bone laid forward (`fwd`, radians from straight aside: some six centimetres at the shoulder). ABSOLUTE and undone before the mixer runs again, as the arms are; no wrist and no hand touched */
    const DRIVE5 = { back: 0.18, up: 0.056, out: 0.338, turn: 0.9, fwd: 0.6 };
    function driveSit(P) {
      const D = P.drive, A = P.arms; if (!A || !A.Left || !A.Right) return;
      if (!D.b) { const f = (re) => { let o = null; P.group.traverse(b => { if (!o && b.isBone && re.test(b.name)) o = b; }); return o; }; D.b = [f(/Spine1(_\d+)?$/), f(/LeftShoulder(_\d+)?$/), f(/RightShoulder(_\d+)?$/)]; D.q = D.b.map(() => new THREE.Quaternion()); if (D.b.some(b => !b)) { console.warn('e4c1: a driver without his chest or his collar bones', P.o); P.drive = null; return; } }
      D.b.forEach((b, i) => D.q[i].copy(b.quaternion)); D.on = true;
      const turn = (b, ax, a) => { b.updateWorldMatrix(true, false); b.getWorldQuaternion(_iqa); b.parent.getWorldQuaternion(_iqb); b.quaternion.copy(_iqb.invert().multiply(_iqp.setFromAxisAngle(ax, a).multiply(_iqa))); };
      P.spine.getWorldQuaternion(_iqp); _iu.set(0, 1, 0).applyQuaternion(_iqp); _iv.set(1, 0, 0).applyQuaternion(_iqp); _ig.set(0, 0, 1).applyQuaternion(_iqp);      // (his chest's up, his left, his front)
      for (const [b, a, k] of [[D.b[1], A.Left, 1], [D.b[2], A.Right, -1]]) { a.up.getWorldPosition(_ia); b.getWorldPosition(_ib); _ia.sub(_ib); turn(b, _iu, k * (Math.atan2(_ia.dot(_ig), k * _ia.dot(_iv)) - DRIVE5.fwd)); }
      D.car.getWorldQuaternion(_iqp); _iu.set(0, 1, 0).applyQuaternion(_iqp); _iv.set(1, 0, 0).applyQuaternion(_iqp); _ig.set(0, 0, 1).applyQuaternion(_iqp);
      A.Left.up.getWorldPosition(_ia); A.Right.up.getWorldPosition(_ib); _ia.sub(_ib); turn(D.b[0], _iu, DRIVE5.turn * Math.atan(_ia.dot(_ig) / _ia.dot(_iv)));
    }
    function gripTick(P) {
      for (const sd in P.arms) {
        const a = P.arms[sd]; a.wUp.copy(a.up.quaternion); a.wFore.copy(a.fore.quaternion); a.wrote = true;
        const t = P.grip && P.grip[sd]; if (!t) continue;
        t.getWorldPosition(_ig);
        /* the elbow's side: down, out to his own side and a little back, in the body's frame (his left is +x in a Mixamo
           rig's own frame) */
        const pl = (P.o.grip.pole || [0.35, -0.6, -0.15]);
        a.up.getWorldPosition(_ib); P.group.getWorldQuaternion(_iqp);
        _ic.set(pl[0] * (sd === 'Left' ? 1 : -1), pl[1], pl[2]).applyQuaternion(_iqp).add(_ib);
        armTo(a, _ig, _ic);
      }
    }

    /* ---- THE FIRST MASTER (§3.5): on his cushion at the back of the receiving room, facing the client's mat. He rests
       cross-legged; he talks on his answering take ridden on the upper body; the pao (the blessing blown three times
       onto the crown) is his head bowed over the one in front of him (v24.5: his hands-to-mouth take, photographed,
       throws both arms up over his head and reads as a shout, so it is not used). He looks at the one in front of him
       (v5.03), and closes his eyes to chant (no look). */
    /* (v24.21) a wheel's two grips, at ten and two on its rim, as objects riding the vehicle — the wrists a few
       centimetres back from the rim toward the driver and a little down (a Mixamo hand bone is the wrist; the palm wraps
       the rim in front of it). PK_WHEEL is the Rivian's own wheel, found in its file: the rim's ring of vertices in
       front of the driver's seat, its top 12 cm further forward than its foot */
    const PK_WHEEL = { x: 0.385, y: 1.275, z: -0.66, r: 0.18, tilt: -0.37, at: -0.5 };      // (v35.0: `at`: how high on the rim, 1 its top: at eight and four, where a man's hands lie on a long road)
    function wheelGrip(parent, Wh) {
      const out = {};
      for (const [sd, sx] of [['Left', -1], ['Right', 1]]) {
        const o3 = new THREE.Object3D(), ux = sx * Wh.r * (Wh.at != null ? Math.sqrt(1 - Wh.at * Wh.at) : 0.87), uy = Wh.r * (Wh.at != null ? Wh.at : 0.5);
        o3.position.set(Wh.x + ux + sx * 0.02, Wh.y + uy * Math.cos(Wh.tilt) - 0.025, Wh.z + uy * Math.sin(Wh.tilt) + 0.06);
        o3.userData.rider = true; parent.add(o3); out[sd] = o3;
      }
      return out;
    }
    const CUSH_TOP = RMC.PLAT.top + 0.0925;               // the red cushion's top on the platform (buildRoom)
    const cast = {};
    /* ---- THE LAGGING SHADOW (§7.4): his own silhouette, flattened onto the back wall by the two candles on the table —
       one shadow a candle — and posed by what HE did 0.7 s ago (every bone's local turn written into a short history
       each frame, the shadow reading it back late). Unlit, dark, see-through; drawn exactly once a pixel however its
       body overlaps itself (each fragment's depth is the wall plane's, worked out from the pixel alone, so a second
       layer at the same pixel always fails the depth test), and gone in a lightning flash. */
    const SHADOW_LAG = 0.7, WALL_Z = RM.z0 + 0.04;
    const shadow = { list: [], hist: [], bones: null, srcBones: null, k: 0, lag: SHADOW_LAG };
    const _vp = new THREE.Vector4(), _nv = new THREE.Vector3(), _p0 = new THREE.Vector3(), _nm = new THREE.Matrix3();
    function shadowMat(light, wz) {
      const U = { uLight: { value: light.clone() }, uWallZ: { value: wz }, uProjK: { value: new THREE.Vector4() }, uProjZ: { value: new THREE.Vector2() },
                  uPlane: { value: new THREE.Vector4() }, uVP: { value: new THREE.Vector4(0, 0, 1, 1) } };
      /* LESS, never three's default LESS-OR-EQUAL: a second layer of the same body at the same pixel has the same depth and
         must fail (CP7: at LEQUAL every fold of his legs added another layer, and they drew as black scribbles) */
      const m = new THREE.MeshBasicMaterial({ color: 0x140a04, transparent: true, opacity: 0, depthWrite: true, depthFunc: THREE.LessDepth, fog: false });
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, U);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uLight;\nuniform float uWallZ;')
          .replace('#include <project_vertex>', [
            'vec4 wpS = modelMatrix * vec4(transformed, 1.0);',
            'float dzS = min(wpS.z - uLight.z, -0.45);',           // (a knee within a hand of the flame would stretch the whole wall)
            'vec3 pS = uLight + (wpS.xyz - uLight) * ((uWallZ - uLight.z) / dzS);',
            'pS.z = uWallZ;',
            'vec4 mvPosition = viewMatrix * vec4(pS, 1.0);',
            'gl_Position = projectionMatrix * mvPosition;'].join('\n'));
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uProjK; uniform vec2 uProjZ; uniform vec4 uPlane; uniform vec4 uVP;')
          .replace(/}\s*$/, [
            '  vec2 nd = (gl_FragCoord.xy - uVP.xy) / uVP.zw * 2.0 - 1.0;',
            '  vec3 rv = vec3((nd.x + uProjK.z) / uProjK.x, (nd.y + uProjK.w) / uProjK.y, -1.0);',
            '  float sd = uPlane.w / dot(uPlane.xyz, rv);',
            '  gl_FragDepth = clamp(0.5 * (-uProjZ.x + uProjZ.y / sd) + 0.5, 0.0, 1.0);',
            '}'].join('\n'));
      };
      m.userData.U = U;
      mats.push(m);
      return m;
    }
    /* the wall plane, in the lens's view space, and the projection's numbers — set on the frame it is drawn */
    function shadowUniforms(U, renderer, cam) {
      renderer.getCurrentViewport(_vp); U.uVP.value.copy(_vp);
      const e = cam.projectionMatrix.elements; U.uProjK.value.set(e[0], e[5], e[8], e[9]); U.uProjZ.value.set(e[10], e[14]);
      _nm.getNormalMatrix(cam.matrixWorldInverse); _nv.set(0, 0, 1).applyMatrix3(_nm).normalize();
      _p0.set(RX, 1, U.uWallZ.value).applyMatrix4(cam.matrixWorldInverse);
      U.uPlane.value.set(_nv.x, _nv.y, _nv.z, _nv.dot(_p0));
    }

    function buildCast() {
      const SL = CMP.SALA, BENCH = 0.445;                 // a sala bench's top above its floor
      /* the room: the master; Pong cross-legged on the second mat, turned to him; Pa Noi (the tray); her, by the curtained
         door, never looked at */
      cast.master = mkPerson('firstmaster', { parent: worldR, x: MASTER.x, z: MASTER.z, ry: 0, height: 1.68, sizeTake: 'Walking', walk: false,
        posture: 'sit', sit: 'Sit_Cross_Legged_on_Floor', talk: 'Sitting_Answering_Questions', seatH: CUSH_TOP, seatFloor: RMC.PLAT.top, look: 1, noMip: true,
        then: (P) => {
          /* the shadow's two silhouettes, in his own inner frame so a pose lands where his does */
          parseOnce('fmshadow').then((sg) => {
            if (!alive || !P.inner) return;
            const byName = new Map(); P.model.traverse(b => { if (b.isBone) byName.set(b.name, b); });
            room.candles.slice(0, 2).forEach((c, ci) => {
              const s2 = cloneSkinned(sg.scene);
              const L = new THREE.Vector3(c.x + RX, c.y + 0.03, c.z);
              const mat = shadowMat(L, WALL_Z + 0.002 * ci);      // the second a hair nearer, so where the two cross it darkens once more
              s2.traverse(m => { if (m.isMesh) { m.material = mat; m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; m.renderOrder = -1;
                m.onBeforeRender = (r, sc, cam) => shadowUniforms(mat.userData.U, r, cam); } });
              P.inner.add(s2);
              const bones = []; s2.traverse(b => { if (b.isBone) bones.push(b); });
              shadow.list.push({ root: s2, mat, bones });
            });
            shadow.srcBones = shadow.list[0].bones.map(b => byName.get(b.name) || null);
          }).catch(err => { console.warn('fmshadow failed to load', err); if (ctx.loadFail) ctx.loadFail('fmshadow', err); });
        } });
      /* (v24.5, Chad: "Are you telling me you dont see any problems with how pong head and neck turns?" — measured: sat
         square to the master, the client on his mat was 77° to his side, and every look at him was his chest turned 25°
         and his head 43.5° more on top, chin up, his hips still, held through whole lines: a man craning over his
         shoulder. He sits as an interpreter does, angled between the two he talks to — half way between the master and
         the client's eye — so a look at either is about 37°) */
      cast.pongR = mkPerson('e4pong', { parent: worldR, x: -0.95, z: -0.2, ry: (Math.atan2(0.95, -1.75) + Math.atan2(0.95, 0.2)) / 2, height: 1.7, sizeTake: 'Idle_4', walk: false,
        posture: 'sit', sit: 'Sit_Cross_Legged_on_Floor', talk: 'Sitting_Answering_Questions', talkHead: false, seatH: 0.012, seatFloor: 0.004, look: 0.8, noMip: true });
      cast.noiR = mkPerson('e4noi', { parent: worldR, x: 1.55, z: -1.0, ry: -2.2, height: 1.56, posture: 'stand', stand: 'Idle_4',
        talk: 'Talk_with_Hands_Open', hidden: true, noMip: true });
      /* (v24.15) the presence is Chad's old woman — a still scan (no rig), her head already bowed in it: stood on her spot
         by mkStill, dressed by herDress as the stand-in was */
      cast.her = mkStill('e4ghost', { parent: worldR, x: RMC.HER.door.x, z: RMC.HER.door.z, ry: -0.45, height: 1.5,
        noMip: true, noShadow: true, hidden: true, then: herDress });
      /* the yard: Pa Noi at the board; Pong, standing by his pickup at the gate (he leads him in to her, and on to the
         master's door). (v24.9, Chad's call: no queue — Khun Joy, Uncle Lim and Ta Sombat left the sala with it) */
      cast.noi = mkPerson('e4noi', { parent: worldC, x: CMP.BOARD.x + 0.62, z: CMP.BOARD.z + 0.42, ry: -0.46, height: 1.56, posture: 'stand', stand: 'Idle_4',
        talk: 'Talk_with_Hands_Open', look: 1, noMip: true, ground: groundAt });
      cast.pong = mkPerson('e4pong', { parent: worldC, x: 3.45, z: 11.6, ry: Math.PI, height: 1.7, sizeTake: 'Idle_4',
        posture: 'stand', stand: 'Idle_4', sit: 'Sit_Upright', talk: 'Talk_with_Right_Hand_Open', seatH: BENCH, seatFloor: 0, feet: true, look: 0.9, ground: groundAt, noMip: true });
      /* the pickup: Pong at the wheel (Thailand drives on the left: the driver sits on the right, +x, facing −z), riding
         the pickup's own frame — hidden until a film sits in the cabin */
      /* (v24.18) in the model's driver's seat: its pan lowest at y 0.81, 0.17 m ahead of the cab's middle, on the wheel's
         line x 0.385 (measured off the file along the seat's centre line) */
      /* (v24.21) he rides the PICKUP, not the cabin's root: the root is shown only for the shots from inside, so every shot
         of the moving pickup from outside had an empty driver's seat (Chad: "the intro scene also has no driver in the
         moving truck"). Shown whenever a film drives the pickup or sits in its cab (driverSync), hidden while it is parked
         for play — when the yard's own Pong is the one walking about */
      cast.pongCab = mkPerson('e4pong', { parent: yard.pickup, x: CAB_SEAT.x, z: CAB_SEAT.z, y: 0, ry: Math.PI, height: 1.7, sizeTake: 'Idle_4', walk: false,
        posture: 'sit', sit: 'Sit_Upright', talk: 'Talk_with_Right_Hand_Open', seatH: CAB_SEAT.top, noShadow: true, noMip: true, hidden: true,
        /* his eyes on the road: a point three metres ahead of the windscreen, riding the pickup (the chair take's upright
           stretch still lifts his chin; the absolute look holds his face level on the road) */
        grip: { pole: [0.35, -0.6, -0.15] },
        then: (P) => { const ahead = new THREE.Object3D(); ahead.position.set(CAB_SEAT.x, 1.6, -3.2); ahead.userData.rider = true; yard.pickup.add(ahead); P.lookAt = ahead; P.lookHome = ahead;
          /* (v35.0: his seat's back leans fourteen degrees and he sat upright a hand's length inside it, from where the rim lay beyond his arms' reach. Laid back with it and brought forward out of it, his hips at the height they had; what is left between his shoulders and the wheel is DRIVE5's) */
          P.group.rotation.x = DRIVE5.back; P.group.position.set(CAB_SEAT.x, DRIVE5.up, CAB_SEAT.z - DRIVE5.out); P.drive = { car: yard.pickup };
          P.grip = wheelGrip(yard.pickup, PK_WHEEL); driverSync(); } });
      cast.pongCab.group.userData.rider = true;
      /* (v24.21) THE TAXI UNCLE at the wheel (Chad, 30 Oct: "The taxi scene has no driver in front"): front right, as
         Singapore drives, on the taxi's own seat, his hands on the wheel, his eyes on the road. A PLACEHOLDER until Chad's
         model (docs/E4-MODELS.md, declared in `reuse`): chapter 3's amulet-shop owner, an older Chinese man, on his own
         upright seated take ('mixamo.com', the stretch of his chair sit that never folds — masters/v22.0/owners) */
      /* (placed by measuring his bones on the seat: the group 0.08 m ahead of the seat's centre puts his hips 0.12 m in
         front of its backrest, a seat height of 0.50 his crown 0.1 m under the roof, and the wheel 0.45 m from his
         shoulders) */
      cast.uncle = mkPerson('owner', { parent: worldT, x: TWHEEL.x, z: TSEAT.z - 0.08, y: 0, ry: Math.PI, height: 1.66, sizeTake: 'Idle_9', walk: false,
        /* (no seatFloor, as Pong in the cab — by measure: held on the taxi's floor, his chair take's soles lifted him
           0.29 m off the seat, hips at 0.96 and his shoulders over the seat's back; his feet go under the floor, where
           nothing in the car can see them) */
        posture: 'sit', sit: 'mixamo.com', seatH: 0.5, noShadow: true, noMip: true,
        grip: { pole: [0.35, -0.6, -0.15] },
        then: (P) => { const ahead = new THREE.Object3D(); ahead.position.set(TWHEEL.x, 1.3, -4.0); worldT.add(ahead); P.lookAt = ahead; P.lookHome = ahead;
          P.grip = wheelGrip(worldT, TWHEEL); } });
      /* (v24.37) THE MALL'S PEOPLE (Chad: "Why not show real people walking past the shop etc."): a woman passing as his
         shutter goes up, and she and a man crossing his look out from behind the counter while nothing sells, the man
         passing again as he opens it in the coda; the goldsmith's man across the corridor at his counter. Each a real model
         the game already has (declared in `reuse`), on its own walk, shown only while a shot holds them (mallPass). Not
         episode 2's recruits (Chad, of the first build's young man in his admin tee: "I dont want the admin green tshirt
         guy, he is overused" — he was barefoot, too), nor the customer or the towkay (photographed: one shirtless and
         barefoot, the other in a white suit that in this episode reads as a teacher's) */
      cast.mallA = mkPerson('sitwoman', { parent: worldS, x: 3.4, z: 4.15, ry: -Math.PI / 2, height: 1.56, anims: 'wifewalk', sizeTake: 'Walking', posture: 'stand', stand: 'Walking', look: 0, noShadow: true, hidden: true });
      cast.mallB = mkPerson('sitangry', { parent: worldS, x: 4.0, z: 6.9, ry: -Math.PI / 2, height: 1.7, anims: 'fatherwalk', sizeTake: 'Walking', posture: 'stand', stand: 'Walking', look: 0, noShadow: true, hidden: true });
      cast.goldman = mkPerson('staffman', { parent: worldS, x: -3.2, z: 9.95, ry: Math.PI, height: 1.66, sizeTake: 'Idle_9', posture: 'stand', stand: 'Idle_9', walk: false, look: 0, noShadow: true });
    }
    /* her look: the colour drained to the grey of an old photograph, faded by DITHERED alpha (alphaHash — the opaque
       pass, never the transparent one: v12.4) */
    function herDress(P) {
      P.model.traverse(m => {
        if (!m.isMesh) return;
        const mm = m.material = m.material.clone(); mats.push(mm);
        mm.alphaHash = true; mm.opacity = 0;
        mm.onBeforeCompile = (sh) => {
          sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>',
            '#include <map_fragment>\n{ float lu = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lu) * vec3(0.92, 0.95, 1.0), 0.82) * 0.82; }');
        };
      });
      her.P = P;
    }
    /* SHE IS SEEN ONLY AT THE EDGE OF SIGHT (§7.3): her fade is keyed to where she is ON THE SCREEN, not to an angle —
       full in the frame's outer quarter, gone inside its middle 30 % — the only rule that holds on a phone's narrow
       crop and a desktop's wide frame alike. Turning to her takes her away. */
    const her = { P: null, on: false, k: 0, spot: 'door', mats: null };
    const HER_SPOT = () => {
      const S2 = RMC.HER; if (her.spot === 'door') return S2.door;
      return (camera.aspect < 1 ? S2.phoneStep : S2.deskStep);
    };
    /* (v24.5, L5-3d: a spot on the master's teak platform — the phone's step, behind his left shoulder — stands her ON it;
       at the floor's height her shins were in the dais) */
    const onPlat = (p) => p.x > RMC.PLAT.x0 && p.x < RMC.PLAT.x1 && p.z > RMC.PLAT.z0 && p.z < RMC.PLAT.z1;
    function herPlace(G, p) { G.position.x = p.x; G.position.z = p.z; G.position.y = onPlat(p) ? RMC.PLAT.top : 0; }
    const herCtl = {
      show(on) { her.on = !!on; },
      at(spot) { her.spot = spot; const p = HER_SPOT(); if (cast.her) herPlace(cast.her.group, p); }
    };
    /* where she IS: a little under her head. Her take stands her body 0.6 m off her group's spot (v24.4, #352, measured
       in ending C: hips and head at x 2.57–2.61 against the spot's 1.98), so a fade that looked at the spot looked at the
       curtain beside her — on a phone she stayed in full when he turned to her, and the ending's shot framed the curtain
       and left her outside the picture */
    function herPoint(v) {
      const P = her.P; if (!P) return null;
      if (P.head) { P.head.getWorldPosition(v); v.y -= 0.15; } else { P.group.getWorldPosition(v); v.y += 1.15; }
      return v;
    }
    function herFrame(now, wdt) {
      const P = her.P; if (!P) return;
      const inR = worldOf(yaw.position.x) === 'R';
      let want = 0;
      if (her.on && inR) {
        if (her.spot !== 'door') herPlace(P.group, HER_SPOT());
        herPoint(_hp);
        camera.updateMatrixWorld(); _hp.project(camera);
        if (_hp.z < 1 && Math.abs(_hp.y) < 1.2) { const ax = Math.abs(_hp.x); want = THREE.MathUtils.smoothstep(ax, 0.3, 0.55) * (ax < 1.25 ? 1 : 0); }
      }
      her.k += (want - her.k) * Math.min(1, wdt * (want > her.k ? 2.2 : 6.0));
      P.group.visible = her.k > 0.05;                // (CP8: under this the dither left a few stray specks where she had been)
      if (P.group.visible) P.model.traverse(m => { if (m.isMesh) m.material.opacity = her.k * 0.72; });   // never quite solid: the dither always shows
    }
    /* the shadow, each frame: his pose written into the history, the late pose read back into both silhouettes, and how
       dark they are — the candles lit, darker in the power cut, gone in a flash */
    const _sq = [];
    function shadowFrame(now) {
      if (!shadow.list.length || !shadow.srcBones || worldOf(yaw.position.x) !== 'R') return;
      const src = shadow.srcBones, nb = src.length;
      const rec = { t: now, q: new Float32Array(nb * 4), hp: new THREE.Vector3() };
      for (let i = 0; i < nb; i++) { const b = src[i]; if (!b) continue; rec.q[i * 4] = b.quaternion.x; rec.q[i * 4 + 1] = b.quaternion.y; rec.q[i * 4 + 2] = b.quaternion.z; rec.q[i * 4 + 3] = b.quaternion.w; }
      const hip = src.find(b => b && /Hips$/.test(b.name)); if (hip) rec.hp.copy(hip.position);
      shadow.hist.push(rec);
      while (shadow.hist.length > 2 && shadow.hist[1].t < now - shadow.lag - 0.2) shadow.hist.shift();
      const want = now - shadow.lag;
      let r = shadow.hist[0]; for (const h of shadow.hist) { if (h.t <= want) r = h; else break; }
      for (const S2 of shadow.list) {
        for (let i = 0; i < nb; i++) { const b = S2.bones[i]; if (!b || !src[i]) continue; b.quaternion.set(r.q[i * 4], r.q[i * 4 + 1], r.q[i * 4 + 2], r.q[i * 4 + 3]); if (/Hips$/.test(b.name)) b.position.copy(r.hp); }
        if (cast.master && cast.master.model) S2.root.position.copy(cast.master.model.position);
      }
      const fl = kit && kit.flashNow ? kit.flashNow() : 0;
      const k = room.candleK * (0.34 + 0.32 * (1 - room.tubeK)) * (1 - Math.min(1, fl * 1.6));
      for (const S2 of shadow.list) { S2.mat.opacity = k; S2.root.visible = k > 0.005; }
    }
    buildCast();
    if (room.wash) room.wash.renderOrder = -2;          // the candles' wash under the lagging shadow (renderOrder −1), never over it

    /* ================================================================ THE SOI DOG (v24.13 — Chad's model)
       "Animated Dog, Shiba Inu" by quander (Sketchfab, CC-BY-4.0; tools/prepdog.mjs): two takes, `lie` (lying with its head
       up) and `stand` (a standing idle, panting), on a rig whose face is rigged — the neck, the head and the jaw are what
       this chapter moves. §4.1's dog, where a dog would be: lying in the dirt at the front of the sala's left half, under
       its eave (out of everyone's way, dry when the rain comes, and where the film's last look through the gate falls). O7
       is its plan line, "a dog lifting its head": asleep, chin down, it lifts its head as the pickup stops. In play it
       watches him (its head turned to him within a neck's reach), barks at the arrival — its mouth opened by the bark's
       own loudness, measured off w4dog (DOG_BARK) — and dozes when nobody is near. It never goes near the room's door. In
       ending C it is on its feet under the eave as he runs out, and barks after him. Its pose is laid on after its mixer
       and taken off before the mixer runs again (v11.5); a film or an ending drives it from its own clock (dogScene), so a
       seek and a skip land on the same dog; play drives it from the yard. */
    const DOG = { x: -2.05, z: 0.3, ry: 0.35, head: 0.55 };   // its spot, its turn (toward the gate), its head's height standing (m)
    /* the bark's loudness, 0–1, every 0.05 s from the sound's start (w4dog: five barks in its first 1.6 s, then quiet) */
    const DOG_BARK = [0, 0, 0, 0, 0.94, 1, 0.77, 0.08, 0, 0, 0.54, 0.73, 0.9, 0.33, 0, 0, 0, 0, 0, 0.45, 0.93, 0.56, 0, 0,
                      0.64, 0.82, 0.76, 0.17, 0, 0.69, 0.91, 0.71, 0.26, 0, 0];
    const dog = { group: null, inner: null, model: null, mixer: null, lie: null, stand: null, ready: false, b: {}, wrote: [],
                  standW: 0, up: 0, lookW: 0, barkT0: 0, cue: null, cueAt: 0, lieY: 0, standY: 0, lastNear: -1e9, scale: 0 };
    const DOG_DOWN = [0.65, 0.2, -0.4];                     // asleep, chin on its paws: the neck's base bowed, its middle, the head lifted back level (rad; chosen of five by photograph)
    const dogBark = (u) => { if (!(u >= 0)) return 0; const i = u / 0.05, a = Math.floor(i); if (a >= DOG_BARK.length - 1) return 0; return DOG_BARK[a] + (DOG_BARK[a + 1] - DOG_BARK[a]) * (i - a); };
    /* a film or an ending says what the dog does this frame, from its own clock: { stand, up, look, bark (s into w4dog) } */
    function dogScene(o) { dog.cue = o; dog.cueAt = wallNow(); }
    const _dq1 = new THREE.Quaternion(), _dq2 = new THREE.Quaternion(), _dq3 = new THREE.Quaternion();
    const _dv1 = new THREE.Vector3(), _dv2 = new THREE.Vector3(), _dax = new THREE.Vector3();
    /* a bone turned by `ang` about a WORLD axis, from wherever its take has put it */
    function dogTurn(b, axis, ang) {
      if (!b || Math.abs(ang) < 1e-5) return;
      b.updateWorldMatrix(true, false); b.getWorldQuaternion(_dq1); b.parent.getWorldQuaternion(_dq2);
      _dq3.setFromAxisAngle(axis, ang);
      b.quaternion.copy(_dq2.invert().multiply(_dq3.multiply(_dq1)));
    }
    function buildDog() {
      const group = new THREE.Group(); group.position.set(DOG.x, groundAt(DOG.x, DOG.z), DOG.z); group.rotation.y = DOG.ry; worldC.add(group);
      dog.group = group;
      /* a dog is walked round, not through: a column round the lying body */
      solids.push(hidBox(0.5, 1.4, 0.75, DOG.x + 0.02, 0.7, DOG.z + 0.05, worldC));
      /* its shadow, painted (no light: v15.1) — under the eave a lying dog's contact shadow is most of what sets it down */
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.9), new THREE.MeshBasicMaterial({ map: tex(makeGlow(THREE, cnv)), color: 0x000000,
        transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      mats.push(sh.material);
      sh.rotation.x = -Math.PI / 2; sh.position.set(0, 0.006, 0.04); group.add(sh);
      parseOnce('e4dog').then(gltf => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(m => { if (m.isMesh) { m.castShadow = !LOW; m.receiveShadow = false; } });
        const BONES = [['neckB', /^neck_base_jnt/], ['neckM', /^neck_mid_jnt/], ['head', /^head_jnt/], ['jaw', /^jaw_jnt/], ['nose', /^nose_jnt/]];
        g.traverse(b => { if (b.isBone) for (const [k, re] of BONES) if (!dog.b[k] && re.test(b.name)) dog.b[k] = b; });
        const clip = (n) => gltf.animations.find(a => a.name === n);
        if (!clip('lie') || !clip('stand') || !dog.b.head) { console.warn('e4dog: its takes or bones are missing'); return; }
        const inner = new THREE.Group(); inner.add(g); group.add(inner);
        const mx = new THREE.AnimationMixer(g), lie = mx.clipAction(clip('lie')), stand = mx.clipAction(clip('stand'));
        lie.play(); stand.play();
        const pose = (w) => { lie.setEffectiveWeight(1 - w); stand.setEffectiveWeight(w); mx.update(0); group.updateMatrixWorld(true); };
        /* sized by its head's height standing and grounded on its posed skin, each take on its own (v3.8: bones and skin,
           never a box) */
        const low = () => { let lo = Infinity; g.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 4000));
          for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _dv1); _dv1.applyMatrix4(m.matrixWorld); group.worldToLocal(_dv1); if (_dv1.y < lo) lo = _dv1.y; } }); return lo; };
        pose(1);
        const lo1 = low(); dog.b.head.getWorldPosition(_dv1); group.worldToLocal(_dv1);
        const s = DOG.head / Math.max(1e-6, _dv1.y - lo1);
        inner.scale.setScalar(s);
        pose(1); dog.standY = -low() + 0.004;
        pose(0); dog.lieY = -low() + 0.004;
        /* culled by a sphere round both takes' posed skin, generous (v18.5) */
        const bb = new THREE.Box3();
        for (const w of [0, 1]) {
          inner.position.y = w ? dog.standY : dog.lieY; pose(w);
          g.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 3000));
            for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _dv1); _dv1.applyMatrix4(m.matrixWorld); bb.expandByPoint(_dv1); } });
        }
        if (!bb.isEmpty()) {
          const sph = bb.getBoundingSphere(new THREE.Sphere()); sph.radius *= 1.4;
          g.traverse(m => { if (!m.isSkinnedMesh) return; m.frustumCulled = true; const inv = m.matrixWorld.clone().invert(), k = m.matrixWorld.getMaxScaleOnAxis() || 1;
            m.boundingSphere = new THREE.Sphere(sph.center.clone().applyMatrix4(inv), sph.radius / k); });
        }
        inner.position.y = dog.lieY; pose(0);
        Object.assign(dog, { inner, model: g, mixer: mx, lie, stand, scale: s, ready: true });
        dog.wrote = ['neckB', 'neckM', 'head', 'jaw'].filter(k => dog.b[k]).map(k => ({ b: dog.b[k], q: new THREE.Quaternion() }));
        owned.push({ dispose: () => mx.stopAllAction() });
      }).catch(err => { console.warn('e4dog failed to load', err); if (ctx.loadFail) ctx.loadFail('e4dog', err); });
    }
    buildDog();
    /* the dog, each frame — in films as in play, while the lens is in the compound */
    function dogTick(now, wdt) {
      if (!dog.ready || worldOf(yaw.position.x) !== 'C') return;
      for (const w of dog.wrote) w.b.quaternion.copy(w.q);              // what its mixer last wrote, before it runs again (v11.5)
      const cue = dog.cue && now - dog.cueAt < 0.3 ? dog.cue : null;
      let bark = 0;
      if (cue) {
        dog.standW = cue.stand || 0; dog.up = cue.up == null ? 1 : cue.up; dog.lookW = cue.look == null ? dog.up : cue.look;
        bark = cue.bark == null ? 0 : dogBark(cue.bark);
      } else {
        const d = Math.hypot(yaw.position.x - DOG.x, yaw.position.z - DOG.z);
        if (getState() === 'play' && d < 9) dog.lastNear = now;
        const barking = dog.barkT0 > 0 && now - dog.barkT0 < 4, awake = barking || now - dog.lastNear < 14;
        dog.standW = ease(dog.standW, 0, 2.0, wdt);
        dog.up = ease(dog.up, awake ? 1 : 0, awake ? 2.2 : 0.7, wdt);
        dog.lookW = ease(dog.lookW, awake && d < 11 ? 1 : 0, 1.8, wdt);
        if (barking) bark = dogBark(now - dog.barkT0);
      }
      dog.lie.setEffectiveWeight(1 - dog.standW); dog.stand.setEffectiveWeight(dog.standW);
      dog.inner.position.y = dog.lieY + (dog.standY - dog.lieY) * dog.standW;
      dog.mixer.update(wdt);
      for (const w of dog.wrote) w.q.copy(w.b.quaternion);
      /* asleep, chin down: the neck and the head bowed about the dog's own side-to-side axis (its +x); a bark lifts it */
      dog.group.getWorldQuaternion(_dq1); _dax.set(1, 0, 0).applyQuaternion(_dq1);
      const down = (1 - dog.up) * (1 - dog.standW);
      const DW = (cue && cue.dw) || DOG_DOWN;
      dogTurn(dog.b.neckB, _dax, DW[0] * down); dogTurn(dog.b.neckM, _dax, DW[1] * down); dogTurn(dog.b.head, _dax, DW[2] * down - 0.10 * bark);
      /* its eyes on him: the head turned about the world's up toward the lens, within a neck's reach of its body */
      if (dog.lookW > 0.01 && dog.b.nose) {
        dog.b.head.updateWorldMatrix(true, true);
        dog.b.head.getWorldPosition(_dv1); dog.b.nose.getWorldPosition(_dv2);
        const face = Math.atan2(_dv2.x - _dv1.x, _dv2.z - _dv1.z);
        camera.getWorldPosition(_dv2);
        const want = DOG.ry + THREE.MathUtils.clamp(angTo(DOG.ry, Math.atan2(_dv2.x - _dv1.x, _dv2.z - _dv1.z)), -1.0, 1.0);
        const turn = angTo(face, want) * Math.min(1, dog.lookW);
        _dax.set(0, 1, 0);
        dogTurn(dog.b.neckB, _dax, turn * 0.3); dogTurn(dog.b.neckM, _dax, turn * 0.3); dogTurn(dog.b.head, _dax, turn * 0.4);
      }
      /* the bark: its jaw opened by the sound's own loudness */
      if (bark > 0.001 && dog.b.jaw) { dog.group.getWorldQuaternion(_dq1); _dax.set(1, 0, 0).applyQuaternion(_dq1); dogTurn(dog.b.jaw, _dax, 0.5 * bark); }
    }

