# v30.0 · masters/v30.0/people/wristfix.py: a reference picture's WRIST straightened in place, by geometry, no picture
# service (helper CAST, 4 Dec 2026). Darren's pictures (people/PROMPTS.txt) came back with every hand bent 6 to 15 degrees
# in toward the body at the wrist (tools/probes/apose.py `wrist_inplane_deg`, the bar within 5); his one allowed second
# picture, an edit asking the hands out, bent them further in. Each hand stands alone on the white beside the leg, so the
# hand is turned about its own wrist (the hand landmarker's point 0) by the measured bend, and laid back on the white:
# everything past a cut across the forearm a little above the wrist turns, the cut feathered over a band so the skin's
# outline runs on unbroken (at the band the hand moves a few pixels at most). Nothing else in the picture changes: every
# pixel outside a disc round each hand is the picture's own (checked by the script: it prints the count of changed pixels
# outside the discs, which must be 0).
#   <venv with mediapipe>/bin/python -I masters/v30.0/people/wristfix.py <models dir> <in.png> <out.png> [--target deg]
import sys, os, math
import numpy as np
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
from PIL import Image

def sang2(a, b):
    return math.degrees(math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]))

def main():
    a = sys.argv[1:]
    target = 0.0
    if '--target' in a:
        i = a.index('--target'); target = float(a[i + 1]); del a[i:i + 2]
    mdir, src, dst = a
    BO = mpt.BaseOptions
    pose = vision.PoseLandmarker.create_from_options(vision.PoseLandmarkerOptions(
        base_options=BO(model_asset_path=os.path.join(mdir, 'pose_landmarker_heavy.task')), running_mode=vision.RunningMode.IMAGE, num_poses=1))
    hands = vision.HandLandmarker.create_from_options(vision.HandLandmarkerOptions(
        base_options=BO(model_asset_path=os.path.join(mdir, 'hand_landmarker.task')), running_mode=vision.RunningMode.IMAGE, num_hands=1,
        min_hand_detection_confidence=0.2, min_hand_presence_confidence=0.2))
    im = Image.open(src).convert('RGB'); W, H = im.size; arr = np.asarray(im).astype(np.float32)
    pr = pose.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(arr.astype(np.uint8))))
    P = [(l.x * W, l.y * H) for l in pr.pose_landmarks[0]]
    mid = ((P[11][0] + P[12][0]) / 2, (P[11][1] + P[12][1]) / 2)
    out = arr.copy(); discs = []
    for side, (el, wr) in (('right', (14, 16)), ('left', (13, 15))):
        E_, Wr = np.array(P[el]), np.array(P[wr]); fl = np.linalg.norm(Wr - E_)
        c = Wr + (Wr - E_) / fl * fl * 0.45; half = max(fl * 0.95, 60)
        x0, y0 = int(max(0, c[0] - half)), int(max(0, c[1] - half)); x1, y1 = int(min(W, c[0] + half)), int(min(H, c[1] + half))
        crop = np.ascontiguousarray(arr[y0:y1, x0:x1].astype(np.uint8)); ch, cw = crop.shape[:2]; sp = max(ch, cw)
        sq = np.full((sp, sp, 3), 255, np.uint8); sq[:ch, :cw] = crop
        hr = hands.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=sq))
        L = np.array([(l.x * sp + x0, l.y * sp + y0) for l in hr.hand_landmarks[0]])
        s = sang2(Wr - E_, L[9] - L[0]); outward = np.sign(Wr[0] - mid[0]) or 1.0
        bend = s * (1 if outward < 0 else -1)                   # apose.py's wrist_inplane_deg
        turn = (target - bend) * (1 if outward < 0 else -1)      # the picture's own signed degrees to turn the hand by
        piv = L[0]; fdir = (Wr - E_) / fl
        hl = float(np.linalg.norm(L[12] - L[0])) * 1.25
        cut = piv - fdir * hl * 0.12                              # the cut across the forearm, a little above the wrist
        feather = hl * 0.22
        R = hl * 1.9                                              # the disc round the hand that may change
        th = math.radians(turn); ct, st = math.cos(th), math.sin(th)
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        dx, dy = xx - piv[0], yy - piv[1]
        inside = (dx * dx + dy * dy) < R * R
        # backward map: an output pixel takes the source pixel turned by -th about the pivot (y down: sang2's sense)
        sx = piv[0] + ct * dx + st * dy; sy = piv[1] - st * dx + ct * dy
        sxi = np.clip(sx, 0, W - 1.001); syi = np.clip(sy, 0, H - 1.001)
        xa, ya = np.floor(sxi).astype(int), np.floor(syi).astype(int); fx, fy = sxi - xa, syi - ya
        def at(yv, xv): return arr[yv, xv]
        rot = (at(ya, xa) * ((1 - fx) * (1 - fy))[..., None] + at(ya, xa + 1) * (fx * (1 - fy))[..., None]
               + at(ya + 1, xa) * ((1 - fx) * fy)[..., None] + at(ya + 1, xa + 1) * (fx * fy)[..., None])
        d = (xx - cut[0]) * fdir[0] + (yy - cut[1]) * fdir[1]     # past the cut, along the forearm
        w = np.clip(d / feather, 0, 1); w = w * w * (3 - 2 * w); w[~inside] = 0
        out = out * (1 - w[..., None]) + rot * w[..., None]
        discs.append(inside)
        print(side, 'bend %.1f -> turned %.1f deg about the wrist (%.0f, %.0f); hand %.0f px' % (bend, turn, piv[0], piv[1], hl))
    o8 = np.clip(np.rint(out), 0, 255).astype(np.uint8)
    outside = ~(discs[0] | discs[1])
    print('changed pixels outside the two discs:', int((o8[outside] != arr[outside].astype(np.uint8)).any(axis=1).sum()))
    Image.fromarray(o8).save(dst)

if __name__ == '__main__':
    main()
