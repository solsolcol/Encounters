# v30.0 · masters/v30.0/people/wristfix.py: a reference picture's WRISTS straightened by geometry, ONLY THE HANDS' OWN PIXELS
# touched (helper CAST, 4 Dec 2026). Darren's pictures came back with every hand bent 6 to 15 degrees in toward the body at
# the wrist (tools/probes/apose.py `wrist_inplane_deg`, the bar within 5). Each hand stands alone on the white beside the
# leg, so it is bent at the wrist by its measured angle and laid back on the white.
#
# THE FIRST VERSION OF THIS (darren-a2w.png) WAS WRONG, AND WHY: it turned everything inside a DISC round each hand (1.9
# hand-lengths across), and the discs took in both hips: the trousers' sides were dragged out into jagged points with white
# smears at the waist, Meshy modelled them as two flaps over the thighs, and I reported the flaps as Meshy's invention
# without looking at the hips of my own picture (the coordinator found it; Chad: "Redo from clean picture", R12). It counted
# the pixels changed outside the discs (0), which said nothing about what the discs held.
# THIS VERSION: the region that may change is the HAND'S OWN PIXELS: the hand segmented from the white round it (the
# connected dark pixels from the middle knuckle, past a cut across the forearm just above the wrist crease), together with
# where the bent hand lands, grown by 3 pixels into the white; nothing else. The bend is spread over the wrist (the angle
# eases from 0 at the cut to the full bend a third of the hand down), so the skin's outline runs on with no step. The script
# then counts, over the WHOLE picture, every pixel that differs from the source: outside the hands' region it must be 0, and
# inside the body's own box (the shoulders to the feet, between the arms: the shirt, the waist, the hips, the trousers) 0.
#   <venv with mediapipe and cv2>/bin/python -I masters/v30.0/people/wristfix.py <models dir> <in.png> <out.png> [--check DIR]
import sys, os, math
import numpy as np, cv2
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
from PIL import Image

def sang2(a, b):
    return math.degrees(math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]))

def main():
    a = sys.argv[1:]; check = None
    if '--check' in a: i = a.index('--check'); check = a[i + 1]; del a[i:i + 2]; os.makedirs(check, exist_ok=True)
    mdir, src, dst = a
    BO = mpt.BaseOptions
    pose = vision.PoseLandmarker.create_from_options(vision.PoseLandmarkerOptions(
        base_options=BO(model_asset_path=os.path.join(mdir, 'pose_landmarker_heavy.task')), running_mode=vision.RunningMode.IMAGE, num_poses=1))
    hands = vision.HandLandmarker.create_from_options(vision.HandLandmarkerOptions(
        base_options=BO(model_asset_path=os.path.join(mdir, 'hand_landmarker.task')), running_mode=vision.RunningMode.IMAGE, num_hands=1,
        min_hand_detection_confidence=0.2, min_hand_presence_confidence=0.2))
    src8 = np.asarray(Image.open(src).convert('RGB')); H, W = src8.shape[:2]; arr = src8.astype(np.float32)
    pr = pose.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(src8)))
    P = [(l.x * W, l.y * H) for l in pr.pose_landmarks[0]]
    mid = ((P[11][0] + P[12][0]) / 2, (P[11][1] + P[12][1]) / 2)
    dark = (255 - src8.astype(np.int16)).max(-1)                 # how far a pixel is from white, its darkest channel
    ink = (dark > 14).astype(np.uint8)
    out = arr.copy(); region = np.zeros((H, W), bool); report = []
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    for side, (el, wr) in (('right', (14, 16)), ('left', (13, 15))):
        E_, Wr = np.array(P[el]), np.array(P[wr]); fl = np.linalg.norm(Wr - E_)
        c = Wr + (Wr - E_) / fl * fl * 0.45; half = max(fl * 0.95, 60)
        x0, y0 = int(max(0, c[0] - half)), int(max(0, c[1] - half)); x1, y1 = int(min(W, c[0] + half)), int(min(H, c[1] + half))
        crop = np.ascontiguousarray(src8[y0:y1, x0:x1]); ch, cw = crop.shape[:2]; sp = max(ch, cw)
        sq = np.full((sp, sp, 3), 255, np.uint8); sq[:ch, :cw] = crop
        hr = hands.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=sq))
        L = np.array([(l.x * sp + x0, l.y * sp + y0) for l in hr.hand_landmarks[0]])
        s = sang2(Wr - E_, L[9] - L[0]); outward = np.sign(Wr[0] - mid[0]) or 1.0
        bend = s * (1 if outward < 0 else -1)                    # apose.py's wrist_inplane_deg
        turn = -bend * (1 if outward < 0 else -1)                 # the picture's own signed degrees to turn the hand by
        fdir = (Wr - E_) / fl
        hl = float(np.linalg.norm(L[12] - L[0])) * 1.25
        cut = L[0] - fdir * hl * 0.10                              # across the forearm, just above the wrist crease
        piv = cut
        along = (xx - cut[0]) * fdir[0] + (yy - cut[1]) * fdir[1]  # past the cut, along the forearm
        beyond = along > 0
        # the hand's own pixels: the dark pixels past the cut joined to the middle knuckle
        n, lab = cv2.connectedComponents((ink & beyond).astype(np.uint8), connectivity=8)
        k = lab[int(round(L[9][1])), int(round(L[9][0]))]
        assert k > 0, side + ': the middle knuckle is not on a dark pixel'
        hand = lab == k
        hb = np.argwhere(hand); assert hb[:, 1].min() > 0 and hb[:, 1].max() < W - 1, side + ': the hand runs off the picture'
        # the bend, eased over the wrist: 0 at the cut, the whole of it a third of the hand down
        ramp = hl * 0.33
        tt = np.clip(along / ramp, 0, 1); tt = tt * tt * (3 - 2 * tt)
        th = np.radians(turn) * tt; ct, st = np.cos(th), np.sin(th)
        dx, dy = xx - piv[0], yy - piv[1]
        sx = (piv[0] + ct * dx + st * dy).astype(np.float32); sy = (piv[1] - st * dx + ct * dy).astype(np.float32)
        warped = cv2.remap(arr, sx, sy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        landed = cv2.remap(hand.astype(np.float32), sx, sy, cv2.INTER_LINEAR) > 0.02
        reg = (hand | landed) & beyond
        reg = cv2.dilate(reg.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool) & beyond
        # the region grown into the white must never reach anything that is not this hand or white
        other = ink.astype(bool) & ~hand & reg
        assert not other.any(), side + ': the hand\'s region touches %d dark pixels that are not the hand' % other.sum()
        out[reg] = warped[reg]; region |= reg
        report.append('%s: bend %.1f -> turned %.1f deg, eased over the wrist; hand %d pixels, region %d pixels' % (side, bend, turn, hand.sum(), reg.sum()))
        if check:
            v = src8.copy(); v[hand] = (0.5 * v[hand] + [127, 0, 127]).astype(np.uint8); v[reg & ~hand] = (0.5 * v[reg & ~hand] + [0, 127, 127]).astype(np.uint8)
            ys_, xs_ = np.where(reg); Image.fromarray(v[max(0, ys_.min() - 60):ys_.max() + 60, max(0, xs_.min() - 60):xs_.max() + 60]).save(os.path.join(check, 'region-%s.png' % side))
    o8 = np.clip(np.rint(out), 0, 255).astype(np.uint8)
    diff = (o8 != src8).any(-1)
    # the body's own box: between the inner edges of the two arms' hands, from the shoulders down
    bx0 = int(min(P[23][0], P[24][0], P[11][0], P[12][0]) - 0.25 * abs(P[11][0] - P[12][0]))
    bx1 = int(max(P[23][0], P[24][0], P[11][0], P[12][0]) + 0.25 * abs(P[11][0] - P[12][0]))
    by0 = int(min(P[11][1], P[12][1]))
    body = np.zeros_like(diff); body[by0:, bx0:bx1] = True
    for r in report: print(r)
    print('pixels changed in all: %d; outside the hands\' region: %d; inside the body\'s box (x %d..%d, y %d..): %d'
          % (diff.sum(), (diff & ~region).sum(), bx0, bx1, by0, (diff & body).sum()))
    assert (diff & ~region).sum() == 0 and (diff & body).sum() == 0, 'a pixel outside the hands changed'
    Image.fromarray(o8).save(dst)

if __name__ == '__main__':
    main()
