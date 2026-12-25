# third part of the "as delivered" way: the eye's edges off its own paint; the painted lash band goes down with the lid; no strips in a narrow lid; doubled skin stays doubled
R='/root/fcast/enc/tools/face/'
def rep(f,a,b,n=1):
    s=open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:90]); open(R+f,'w',encoding='utf-8').write(s.replace(a,b))
rep('facerig.py',"def eyeEdge(E):\n    import os\n","""def eyeEdge(E):
    import os
    if os.environ.get('KEEPREST', '0') != '0' and TEXIM is not None:      # (F-CAST, as delivered: read once, on the paint as it is; eyelines.py says how and why)
        if 'asis' not in E:
            import eyelines, lidatlas as LA_; from PIL import Image as _I4
            T_ = np.asarray(_I4.open(os.environ['LASHTEX']).convert('RGB'), np.float32) / 255; r_ = (E['x0'] - 0.003, E['x1'] + 0.003, E['cy'] - 0.009, E['cy'] + 0.011); K_ = 20000.0
            im_, _ = LA_.flat(dict(pos=A['pos'], uv=A['uv'], ix=ix, front=front(A['pos']) & (headw_of(A) > 0.35), rect=r_), T_, int((r_[1] - r_[0]) * K_), int((r_[3] - r_[2]) * K_)); ir_ = float(np.mean([np.hypot(*(LM[k, :2] - LM[E['iris'], :2])) for k in E['irisR']]))
            xs_, R_, B_, xa_, xb_, bd_, say_ = eyelines.edges(im_, r_, dict(U=E['U'], L=E['L'], x0=E['x0'], x1=E['x1'], xi=LM[E['iris'], 0], yi=LM[E['iris'], 1], ir=ir_)); print(say_); E['asis'] = (xs_, R_, xa_, xb_); E['B'] = (xs_, B_); E['band'] = (xs_, bd_); E['up_by'] = float(np.mean(R_ - (np.interp(xs_, *E['U']) - 0.0011)))
        E['cloud'] = 1; return E['asis']
""")
rep('facerig.py',"dict((k, float(v)) for k, v in (q.split('=') for q in os.environ.get('EYEOPT', '').split(',') if q))","""(lambda o_: o_ if not KEEP0 or 'fat' not in o_ else dict(o_, fat=max(o_['fat'] - float(np.mean([E['up_by'] for E in EYES])), 0.0012)))(dict((k, float(v)) for k, v in (q.split('=') for q in os.environ.get('EYEOPT', '').split(',') if q)))""")
rep('facerig.py',"EYESHAPE = os.environ.get('EYESHAPE', '0') != '0'\nif EYESHAPE:","EYESHAPE = os.environ.get('EYESHAPE', '0') != '0'; KEEP0 = os.environ.get('KEEPREST', '0') != '0'\nif EYESHAPE:")
rep('facerig.py',"if 'fold=2' in os.environ.get('EYEOPT', ''):","if 'fold=2' in os.environ.get('EYEOPT', '') or 'two=1' in os.environ.get('EYEOPT', ''):")
rep('facerig.py',"dz = np.where(w > 0.02, np.clip(at(Hs, x, y) - un0_ - zw, 0, 0.0060), 0.0)","dz = np.where(w > 0.02, np.clip(at(Hs, x, y) - un0_ - zw, -0.0025 if KEEP0 else 0, 0.0060), 0.0)")
rep('facerig.py',"bx=E['B'][0], by=E['B'][1]) for E in ES])\n    # (R148, R149","bx=E['B'][0], by=E['B'][1], band=E.get('band')) for E in ES])\n    # (R148, R149")
rep('lidatlas.py',"    low = np.stack([median_filter(base[..., c]","""    if T2 is None and any(E.get('band') is not None for E in EY):      # (F-CAST, a face kept as delivered: the lash line painted along the open lid's edge stays where it is at rest, and is the lid's own shade: laid down with it as it closes, by the same rows as a shade painted on purpose. The clean sheet is this one with that band taken for the skin just over it)
        base0 = base.copy(); med = np.stack([median_filter(base[..., c], size=(max(3, int(0.0009 * ky) | 1), max(3, int(0.0015 * kx) | 1))) for c in range(3)], 2)
        for E in EY:
            bx_, bd_ = E['band']; xa, xb = float(E['xa']), float(E['xb']); xc = np.clip(xs, xa, xb); own = (xs > xa - 0.0004) & (xs < xb + 0.0004); R_ = np.interp(xc, E['ex'], E['ey']); hb = np.interp(xc, bx_, bd_) + 0.0002; cols = np.arange(W)
            ts_ = np.median(np.stack([med[np.clip(((Y1 - (R_ + hb + d)) * ky).astype(int), 0, H - 1), cols] for d in (0.0004, 0.0007, 0.0010, 0.0013)], 0), 0); ts_ = gaussian_filter1d(ts_, 0.0012 * kx, axis=0, mode='nearest'); h_ = Yg - R_[None]; w_ = (smo((h_ + 0.0003) / 0.0004) * (1 - smo((h_ - hb[None]) / 0.0004)) * own[None])[..., None]; base = base * (1 - w_) + np.maximum(ts_[None], base) * w_
        T2 = 'band'
    low = np.stack([median_filter(base[..., c]""")
rep('lidatlas.py',"        base2, _ = flat(D, T2, W, H)\n","        base2 = base0 if isinstance(T2, str) else flat(D, T2, W, H)[0]\n")
rep('lidatlas.py',"        top = np.minimum(top, gaussian_filter1d(top, 0.0015 * kx, mode='nearest'))","        if E.get('band') is not None: top = grey_closing(top, size=max(3, int(0.0034 * kx) | 1))      # (F-CAST: on a narrow eye a few columns read a fold's line as a brow and were left out: dark upright strips in the shut lid)\n        top = np.minimum(top, gaussian_filter1d(top, 0.0015 * kx, mode='nearest'))")
# two skins one behind the other (an eye bag over the lower lid's own skin): the foremost alone is given the eye's shape, the hidden one stays behind it
rep('eyeform.py',"bkr=0, bkl=0, own=0)","bkr=0, bkl=0, own=0, two=0)")
rep('eyeform.py',"        moved |= near & (np.abs(Z - Z0) > 1e-6)","""        if O['two']:                                           # (F-CAST, 24 Dec 2026, Ravi: his eye bags are a second skin hanging over the first; smoothed by place both came to one height and flickered through each other)
            sk_ = near & ~inside; hid = np.clip(smoothed(P, ix, sk_, fr, 0, top=True) - Z0, 0, 0.020); h_ = sk_ & (hid > 0.00030); Pn = np.column_stack([P[:, :2], Z]); front_ = sk_ & ~h_
            if h_.any() and front_.sum() > 50: tn_ = smoothed(Pn, ix, front_, fr, 0, top=True); Z = np.where(h_ & (tn_ > -8), np.minimum(Z, tn_ - 0.0004 - 0.16 * hid), Z)
        moved |= near & (np.abs(Z - Z0) > 1e-6)""")
# the plan: the shelf over an eye is laid back only as far as the check asks; doubled skin; lashes enough to be seen as the lid comes down
rep('faceplan.py',"""L = dict(T['lashes']);
if ASIS: L.update(LASH=round(L['LASH'] * 0.72, 3), LASHN=1.7, LASHW=1.1, LASHA=0.50, LASHLINE=1.0, LASHLA=0.45)""","""L = dict(T['lashes']);
if ASIS: V['EYEOPT'] += ',two=1' + (',fcap=0.0021' if laid else '')
if ASIS: L.update(LASH=round(L['LASH'] * 0.85, 3), LASHN=2.1, LASHW=1.3, LASHA=0.55, LASHLINE=1.2, LASHLA=0.5)""")
print('patched 3')
