# lidsE.py <tree> · THE LID HALF WAY, a second look (25 Dec 2026, the reader's own words on build 238's pairs: "the lashes are one solid bar running past the inner corner like eyeliner, the lid ends there in a hard straight step, the far eye has a chalky white rim along its lower lid"). lids.mjs and its twin in the drawing tool, lidatlas.py, together
import sys; R = sys.argv[1].rstrip('/') + '/'
def ed(f, pairs):
    s = open(R + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:70]); s = s.replace(a, b)
    open(R + f + '.new', 'w', encoding='utf-8').write(s); import os; os.replace(R + f + '.new', R + f); print(f, len(pairs))
ed('src/faces/lids.mjs', [
 ("fcLidS = fcLidK * uLdS; fcShut", "fcLidS = fcLidK * uLdS * mix(smoothstep(0.0, 0.24, dtL.b), 1.0, smoothstep(0.55, 0.92, uLdB)); fcShut"),
 ("* smoothstep(0.0, 0.06, uLdB) * ptL.a * inL; ' + SHUTGLSL", "* smoothstep(0.0, 0.06, uLdB) * ptL.a * inL; diffuseColor.rgb *= 1.0 - 0.30 * uLdS * smoothstep(0.12, 0.45, uLdB) * (1.0 - smoothstep(0.82, 0.98, uLdB)) * exp(-max(dL, 0.0) / 0.0050) * step(0.0, dL) * step(vL, 1.06) * wcL * ptL.a * inL; ' + SHUTGLSL"),
 ("if (uLdS > 0.0) diffuseColor.a = min(1.0, diffuseColor.a * vLwA * 1.15); }'", "if (uLdS > 0.0) diffuseColor.a = min(1.0, diffuseColor.a * vLwA * 1.15) * mix(1.0, smoothstep(0.0, 0.16, dH.b), 3.2 * uLdB * (1.0 - uLdB)); }'"),
 ("   little rounder to the light (skin.mjs), its fold lies over it, and the corners close with it, from three tenths of the way down.", "   little rounder to the light (skin.mjs), its fold lies over it, and the corners close with it, from three tenths of the way down. HALF WAY (the same reader, the same morning: \"the lid ends there in a hard straight step\", \"a chalky white rim along its lower lid\", \"one solid bar running past the inner corner like eyeliner\"): the corner's\n   own shade runs out over the lid's last quarter by the nose, as it does on a person, and is gone when it is shut; what is still open of an eye lies in the shade of the lid coming down over it; and the hairs by the nose, which half way stand out over the corner, thin out there."),
] )
ed('tools/face/lidatlas.py', [
 ("* smo(b / 0.06) * pt[..., 3]; out = out * (1 - (sh * inl)[..., None])", "* smo(b / 0.06) * pt[..., 3]; out = out * (1 - (sh * inl)[..., None])\n    out = out * (1 - (0.30 * smo((b - 0.12) / 0.33) * (1 - smo((b - 0.82) / 0.16)) * np.exp(-np.maximum(d, 0) / 0.0050) * (d >= 0) * (v <= 1.06) * wc * pt[..., 3]))[..., None] ** (1 / 2.2)          # (what is still open of an eye lies in the shade of the lid coming down over it, 25 Dec 2026)"),
])
