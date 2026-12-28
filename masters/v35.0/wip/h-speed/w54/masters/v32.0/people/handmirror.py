# v32.0 · masters/v32.0/people/handmirror.py: ONE HAND OF A REFERENCE PICTURE REPLACED BY THE MIRROR OF THE OTHER (14 Dec 2026).
# The lady in red's reference picture came back with her left hand inside every bar and her right ring finger kinked
# 10.6 degrees (the bar is 10, read 8.9 to 12.4 over 50 crops: tools/probes/apose.py). A finger cannot be straightened
# by geometry without repainting it, and a picture is not passed by eye (CLAUDE.md). So the good hand is used twice: its
# own pixels, mirrored across the body's middle, turned to the other forearm's own line and set on the other wrist.
# Only the two hands' own pixels are read and only the replaced hand's region is written; the script counts every
# changed pixel outside that region (must be 0).
#   <venv with mediapipe and cv2>/bin/python -I masters/v32.0/people/handmirror.py <models dir> <in.png> <out.png> <good: left|right>
import sys, os, math
import numpy as np, cv2
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
from PIL import Image

def main():
    mdir, src, dst, good = sys.argv[1:5]
    bad = 'right' if good == 'left' else 'left'
    BO = mpt.BaseOptions
    pose = vision.PoseLandmarker.create_from_options(vision.PoseLandmarkerOptions(
        base_options=BO(model_asset_path=os.path.join(mdir, 'pose_landmarker_heavy.task')), running_mode=vision.RunningMode.IMAGE, num_poses=1))
    hands = vision.HandLandmarker.create_from_options(vision.HandLandmarkerOptions(
        base_options=BO(model_asset_path=os.path.join(mdir, 'hand_landmarker.task')), running_mode=vision.RunningMode.IMAGE, num_hands=1,
        min_hand_detection_confidence=0.2, min_hand_presence_confidence=0.2))
    src8 = np.asarray(Image.open(src).convert('RGB')); H, W = src8.shape[:2]
    pr = pose.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(src8)))
    P = [(l.x * W, l.y * H) for l in pr.pose_landmarks[0]]
    ink = ((255 - src8.astype(np.int16)).max(-1) > 14).astype(np.uint8)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    IDX = {'right': (14, 16), 'left': (13, 15)}
    def hand_of(side):
        el, wr = IDX[side]; E_, Wr = np.array(P[el]), np.array(P[wr]); fl = np.linalg.norm(Wr - E_)
        c = Wr + (Wr - E_) / fl * fl * 0.45; half = max(fl * 0.95, 60)
        x0, y0 = int(max(0, c[0] - half)), int(max(0, c[1] - half)); x1, y1 = int(min(W, c[0] + half)), int(min(H, c[1] + half))
        crop = np.ascontiguousarray(src8[y0:y1, x0:x1]); ch, cw = crop.shape[:2]; sp = max(ch, cw)
        sq = np.full((sp, sp, 3), 255, np.uint8); sq[:ch, :cw] = crop
        hr = hands.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=sq))
        L = np.array([(l.x * sp + x0, l.y * sp + y0) for l in hr.hand_landmarks[0]])
        fdir = (Wr - E_) / fl; hl = float(np.linalg.norm(L[12] - L[0])) * 1.25
        cut = L[0] - fdir * hl * 0.10
        along = (xx - cut[0]) * fdir[0] + (yy - cut[1]) * fdir[1]; beyond = along > 0
        n, lab = cv2.connectedComponents((ink & beyond).astype(np.uint8), connectivity=8)
        k = lab[int(round(L[9][1])), int(round(L[9][0]))]; assert k > 0, side + ': the middle knuckle is not on a dark pixel'
        return dict(mask=(lab == k), cut=cut, fdir=fdir, beyond=beyond)
    G, Bd = hand_of(good), hand_of(bad)
    # the good hand's pixels mirrored about a vertical line, then turned and moved so its cut and its forearm's line are the bad hand's
    gm = np.array([-G['fdir'][0], G['fdir'][1]])                         # the good forearm's line, mirrored
    turn = math.atan2(gm[0] * Bd['fdir'][1] - gm[1] * Bd['fdir'][0], gm[0] * Bd['fdir'][0] + gm[1] * Bd['fdir'][1])
    ct, st = math.cos(turn), math.sin(turn)
    # inverse map: an output pixel q -> the source pixel in the good hand
    dx, dy = xx - Bd['cut'][0], yy - Bd['cut'][1]
    ux = ct * dx + st * dy; uy = -st * dx + ct * dy                       # turned back by -turn
    sx = (G['cut'][0] - ux).astype(np.float32); sy = (G['cut'][1] + uy).astype(np.float32)   # and mirrored back
    warped = cv2.remap(src8.astype(np.float32), sx, sy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(255, 255, 255))
    landed = cv2.remap(G['mask'].astype(np.float32), sx, sy, cv2.INTER_LINEAR) > 0.02
    reg = (Bd['mask'] | landed) & Bd['beyond']
    reg = cv2.dilate(reg.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool) & Bd['beyond']
    other = ink.astype(bool) & ~Bd['mask'] & reg
    assert not other.any(), 'the region touches %d dark pixels that are not the replaced hand' % other.sum()
    out = src8.astype(np.float32).copy()
    out[reg] = 255.0                                                       # the old hand off the white
    lm = cv2.dilate(landed.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool) & reg
    out[lm] = warped[lm]
    o8 = np.clip(np.rint(out), 0, 255).astype(np.uint8)
    diff = (o8 != src8).any(-1)
    print('%s hand replaced by the mirror of the %s: turned %.1f deg; %d pixels changed; outside its region: %d' % (bad, good, math.degrees(turn), diff.sum(), (diff & ~reg).sum()))
    assert (diff & ~reg).sum() == 0
    Image.fromarray(o8).save(dst)

if __name__ == '__main__':
    main()
