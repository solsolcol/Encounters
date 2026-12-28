# v32.0 · masters/v32.0/people/handfix.py: a reference picture's HANDS mended by geometry, ONLY THE HANDS' OWN PIXELS
# touched: each wrist straightened where it reads past the bar (masters/v30.0/people/wristfix.py's own way, copied) AND,
# new here, each hand brought to a real hand's size where it reads under it (14 Dec 2026, the game's ghosts: the
# soldier's hands came back 0.101 and 0.097 of his height; the bar from Chad's photograph is 0.105 to 0.12).
# The hand is segmented from the white round it past a cut across the forearm just above the wrist crease; the turn and
# the growth both ease from nothing at the cut to their whole a third of the hand down, so the skin's outline runs on
# with no step. Counted over the WHOLE picture afterwards: outside the hands' region 0 pixels may differ, and inside
# the body's own box 0.
#   <venv with mediapipe and cv2>/bin/python -I masters/v32.0/people/handfix.py <models dir> <in.png> <out.png>
#        [--scale <right>,<left>] [--bar 5] [--check DIR]
# --scale: how much larger each hand is drawn (1 leaves it); --bar: a wrist reading within this many degrees is left.
import sys, os, math
import numpy as np, cv2
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
from PIL import Image

def sang2(a, b):
    return math.degrees(math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]))

def main():
    a = sys.argv[1:]; check = None; SC = {'right': 1.0, 'left': 1.0}; BAR = 5.0
    if '--scale' in a: i = a.index('--scale'); r_, l_ = a[i + 1].split(','); SC = {'right': float(r_), 'left': float(l_)}; del a[i:i + 2]
    if '--bar' in a: i = a.index('--bar'); BAR = float(a[i + 1]); del a[i:i + 2]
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
        if abs(bend) <= BAR: turn = 0.0                           # a wrist inside the bar is left exactly as it is
        grow = SC[side]
        if turn == 0.0 and grow == 1.0: report.append('%s: bend %.1f, left as it is' % (side, bend)); continue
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
        gs = 1.0 + (grow - 1.0) * tt                              # the growth, eased as the turn is
        dx, dy = (xx - piv[0]) / gs, (yy - piv[1]) / gs
        sx = (piv[0] + ct * dx + st * dy).astype(np.float32); sy = (piv[1] - st * dx + ct * dy).astype(np.float32)
        warped = cv2.remap(arr, sx, sy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        landed = cv2.remap(hand.astype(np.float32), sx, sy, cv2.INTER_LINEAR) > 0.02
        reg = (hand | landed) & beyond
        reg = cv2.dilate(reg.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool) & beyond
        # the region grown into the white must never reach anything that is not this hand or white
        other = ink.astype(bool) & ~hand & reg
        assert not other.any(), side + ': the hand\'s region touches %d dark pixels that are not the hand' % other.sum()
        out[reg] = warped[reg]; region |= reg
        report.append('%s: bend %.1f -> turned %.1f deg, grown x%.3f, eased over the wrist; hand %d pixels, region %d pixels' % (side, bend, turn, grow, hand.sum(), reg.sum()))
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
