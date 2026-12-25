import shutil,os
K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/tree/'
def edit(f, pairs):
    p=K+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('edited',f)
edit('src/main.js',[
("""   AND ITS WORDS STAND WHOLE ON THEIR PAGE, wherever the thing is: a place in the world past the screen's edge is held inside it by the closed ring's own
   size, and the words under the mark stand aside by as much as their length needs (`x` the mark's place, `w` their width, `W` the page's: --qw) */
const QMARK_R = 38;
""","""   AND ITS WORDS STAND WHOLE ON THEIR PAGE, wherever the thing is: a place in the world past the screen's edge is held inside it by the ring's own size AS IT
   OPENS (30 px drawn 2.8 times over, and its edge; the closed ring's 38 was the first cut, and the falling mirror's mark stood in a phone's corner with half
   of its open ring off the page, seen in the whole nights of 24 Dec 2026), and the words under the mark stand aside by as much as their length needs (`x` the
   mark's place, `w` their width, `W` the page's: --qw) */
const QMARK_R = 86;
"""),
("""    const mx = Math.min(0.5, Math.max(0.06, QMARK_R / Math.max(1, innerWidth)));
    if (_qv.z < 1) { sx = Math.max(mx, Math.min(1 - mx, _qv.x * 0.5 + 0.5)); sy = Math.max(0.08, Math.min(0.9, -_qv.y * 0.5 + 0.5)); }
""","""    const mx = Math.min(0.5, Math.max(0.06, QMARK_R / Math.max(1, innerWidth))), my = Math.min(0.5, Math.max(0.08, QMARK_R / Math.max(1, innerHeight)));
    if (_qv.z < 1) { sx = Math.max(mx, Math.min(1 - mx, _qv.x * 0.5 + 0.5)); sy = Math.max(my, Math.min(1 - Math.max(0.1, my), -_qv.y * 0.5 + 0.5)); }
"""),
])
f='masters/v33.0/parts/c_yfilm.js'; os.makedirs(os.path.dirname(K+f),exist_ok=True); shutil.copy('/home/user/Encounters/'+f,K+f)
edit(f,[
("""    /* where the exchange's quick moments are marked: the mirror's hook on its struck side (his left as he faces it), and her
       door's handle (A, with the pipes) */
    const _hk = new THREE.Vector3();
    const hookAt = () => { const M = R6.mirror; M.g.updateMatrixWorld(true); M.g.localToWorld(_hk.set(-0.36, 0.5, 0.06)); return { x: _hk.x, y: _hk.y, z: _hk.z }; };
""","""    /* where the exchange's quick moments are marked: the middle of the falling mirror, and her door's handle (A, with the pipes). (It was the hook that gives, the mirror's upper corner: the lens goes slowly in on the glass as it drops, and that corner left the page
       at once, on a phone and a computer both. To keep it the lens would stand 0.8 m further back on a phone, half as far again, and on a phone turned sideways no distance does. The glass's middle is what the lens looks at, so the ring is whole on every page and on the
       thing he must catch; read where the glass IS, so it goes down with it) */
    const _hk = new THREE.Vector3(), hkOn = () => { const M = R6.mirror; M.g.updateMatrixWorld(true); return M.g.localToWorld(_hk.set(0, 0.05, 0.06)); };
    const hookAt = () => ({ get x() { return hkOn().x; }, get y() { return hkOn().y; }, get z() { return hkOn().z; } });
"""),
])
