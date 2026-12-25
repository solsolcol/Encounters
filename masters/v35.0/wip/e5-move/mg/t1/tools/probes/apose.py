# tools/probes/apose.py: a reference picture's A pose MEASURED, never passed by eye (R51/R52, 1 Dec 2026: "Why are the
# wrists bent? Why do u keep passing things that are obviously wrong"). Reads one picture or several, finds the body
# (MediaPipe's pose landmarker, heavy) and each hand (its hand landmarker, run on a crop round the wrist so a small hand
# in a full-body picture is found), and prints for each side:
#   arm      the arm's angle out from the body's side in the picture (shoulder to wrist), and the elbow's bend
#   wrist    the hand's line against the forearm's line: in the picture (in-plane, + = hand turned up/out from the
#            forearm's line) and in 3D (the landmarkers' own metres; total bend at the wrist)
#   palm     where the palm faces: its normal's share toward the floor, toward the camera, toward the body's middle
#   fingers  each finger's bend (MCP + PIP + DIP, degrees from straight), the fan between neighbours, the thumb's angle
#            from the index finger
#   width    the hand's width across its knuckles (index to little-finger knuckle) against its length (wrist to the
#            middle knuckle) in the picture: a hand seen edge-on, palm to the floor from the front, reads narrow
# Usage: <venv with mediapipe>/bin/python -I tools/probes/apose.py <models dir> <picture> [<picture> ...] [--crops DIR]
#        [--jitter N]
# --jitter N (14 Dec 2026, e5c4's Ryan): A READING AT ITS BAR IS READ MORE THAN ONCE. The hand is found on a crop round
# the BODY's wrist point, and a hand seen edge-on is 60 px wide: the same pixels read a finger's kink 10 once and 11 the
# next, because another part of the picture had moved the body's points by a pixel and the crop with them. With N (odd, 3
# or 5) the hand is read on N x N crops, each moved a few pixels (up to 4 % of the forearm) and on two sizes, and every
# in-picture number of the hand is given as the MEDIAN of those readings with their lowest and highest (`*_med`,
# `*_range`). The single reading is printed as before; a pass is judged on the median, and a range that straddles a bar
# says the picture stands AT the bar, never clear of it.
# The models (hand_landmarker.task, pose_landmarker_heavy.task) are MediaPipe's own, fetched from
# storage.googleapis.com/mediapipe-models/ into a scratch folder. A picture that is a real person's photograph stays
# on the machine (CLAUDE.md, THE REPOSITORY IS PUBLIC): this tool only reads it.
import sys, os, math, json
import numpy as np
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
from PIL import Image

def ang(a, b):
    a = np.asarray(a, float); b = np.asarray(b, float)
    na = np.linalg.norm(a); nb = np.linalg.norm(b)
    if na < 1e-9 or nb < 1e-9: return float('nan')
    return math.degrees(math.acos(max(-1.0, min(1.0, float(np.dot(a, b) / (na * nb))))))

def sang2(a, b):  # signed angle from a to b in the picture (y down), degrees
    return math.degrees(math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]))

def main():
    args = sys.argv[1:]
    crops = None; jit = 0
    if '--crops' in args:
        i = args.index('--crops'); crops = args[i + 1]; del args[i:i + 2]; os.makedirs(crops, exist_ok=True)
    if '--jitter' in args:
        i = args.index('--jitter'); jit = int(args[i + 1]); del args[i:i + 2]
    mdir, pics = args[0], args[1:]
    BO = mpt.BaseOptions
    pose = vision.PoseLandmarker.create_from_options(vision.PoseLandmarkerOptions(
        base_options=BO(model_asset_path=os.path.join(mdir, 'pose_landmarker_heavy.task')),
        running_mode=vision.RunningMode.IMAGE, num_poses=1))
    hands = vision.HandLandmarker.create_from_options(vision.HandLandmarkerOptions(
        base_options=BO(model_asset_path=os.path.join(mdir, 'hand_landmarker.task')),
        running_mode=vision.RunningMode.IMAGE, num_hands=1,
        min_hand_detection_confidence=0.2, min_hand_presence_confidence=0.2))
    out = {}
    for pic in pics:
        im = Image.open(pic).convert('RGB'); W, H = im.size
        arr = np.asarray(im)
        pr = pose.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(arr)))
        if not pr.pose_landmarks:
            print(pic, 'NO BODY FOUND'); continue
        P = [(l.x * W, l.y * H) for l in pr.pose_landmarks[0]]
        PW = [(l.x, l.y, l.z) for l in pr.pose_world_landmarks[0]]
        mid = ((P[11][0] + P[12][0]) / 2, (P[11][1] + P[12][1]) / 2)
        res = {}
        # the person's RIGHT side is on the picture's left for a body facing the lens
        for side, (sh, el, wr) in (('right', (12, 14, 16)), ('left', (11, 13, 15))):
            r = {}
            S_, E_, Wr = np.array(P[sh]), np.array(P[el]), np.array(P[wr])
            down = np.array([0.0, 1.0])
            r['arm_out_deg'] = round(ang(Wr - S_, down), 1)
            r['elbow_bend2d_deg'] = round(180 - ang(S_ - E_, Wr - E_), 1)
            r['elbow_bend3d_deg'] = round(180 - ang(np.subtract(PW[sh], PW[el]), np.subtract(PW[wr], PW[el])), 1)
            # the hand: a crop round the wrist, reaching past it along the forearm
            fl = np.linalg.norm(Wr - E_)
            c = Wr + (Wr - E_) / max(fl, 1) * fl * 0.45
            half = max(fl * 0.95, 60)
            x0, y0 = int(max(0, c[0] - half)), int(max(0, c[1] - half))
            x1, y1 = int(min(W, c[0] + half)), int(min(H, c[1] + half))
            crop = np.ascontiguousarray(arr[y0:y1, x0:x1])
            # pad to a square on white so the detector sees the hand whole at a good scale
            ch, cw = crop.shape[:2]; side_px = max(ch, cw)
            sq = np.full((side_px, side_px, 3), 255, np.uint8); sq[:ch, :cw] = crop
            hr = hands.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=sq))
            if crops:
                # the crop with the landmarks the numbers come from drawn on it (3x), so a reading can be checked against
                # the hand it was read from (an edge-on hand can fool the landmarker; this shows where)
                from PIL import ImageDraw
                big = Image.fromarray(sq).resize((side_px * 3, side_px * 3), Image.LANCZOS); dr = ImageDraw.Draw(big)
                if hr.hand_landmarks:
                    pts = [(l.x * side_px * 3, l.y * side_px * 3) for l in hr.hand_landmarks[0]]
                    for a, b in ((0,1),(1,2),(2,3),(3,4),(0,5),(5,6),(6,7),(7,8),(5,9),(9,10),(10,11),(11,12),(9,13),(13,14),(14,15),(15,16),(13,17),(0,17),(17,18),(18,19),(19,20)):
                        dr.line([pts[a], pts[b]], fill=(255, 0, 0), width=2)
                    for i, q in enumerate(pts):
                        dr.ellipse([q[0] - 4, q[1] - 4, q[0] + 4, q[1] + 4], fill=(0, 160, 255) if i in (4, 8, 12, 16, 20) else (255, 200, 0))
                big.save(os.path.join(crops, f'{os.path.basename(pic)}.{side}.png'))
            if not hr.hand_landmarks:
                r['hand'] = 'NOT FOUND'; res[side] = r; continue
            L = np.array([(l.x * side_px + x0, l.y * side_px + y0) for l in hr.hand_landmarks[0]])
            LW = np.array([(l.x, l.y, l.z) for l in hr.hand_world_landmarks[0]])
            r['handedness'] = hr.handedness[0][0].category_name
            fore2 = Wr - E_
            hand2 = L[9] - L[0]
            s = sang2(fore2, hand2)
            # + = the hand turned toward the body's outside (away from the body's middle), - = toward the middle
            outward = np.sign((Wr - np.array(mid))[0]) or 1.0
            r['wrist_inplane_deg'] = round(s * (1 if outward < 0 else -1), 1)
            fore3 = np.subtract(PW[wr], PW[el])
            r['wrist_3d_deg'] = round(ang(fore3, LW[9] - LW[0]), 1)
            # the palm's normal from the hand's own metres: (index knuckle - wrist) x (little knuckle - wrist), turned
            # to the palm side by the hand it is (a right hand's palm normal is the other cross product's way)
            n = np.cross(LW[5] - LW[0], LW[17] - LW[0])
            if r['handedness'] == 'Left': n = -n  # MediaPipe names handedness as seen in a mirror (selfie view)
            n = n / (np.linalg.norm(n) or 1)
            r['palm_to_floor'] = round(float(n[1]), 2)        # +1 = facing straight down
            r['palm_to_camera'] = round(float(-n[2]), 2)      # +1 = facing the lens
            r['palm_to_middle'] = round(float(n[0] * (1 if outward < 0 else -1)), 2)  # +1 = facing the body's middle
            fing = {}
            for nm, ids in (('index', (5, 6, 7, 8)), ('middle', (9, 10, 11, 12)), ('ring', (13, 14, 15, 16)), ('little', (17, 18, 19, 20))):
                a, b, c2, d = (LW[i] for i in ids)
                mcp = ang(LW[ids[0]] - LW[0], b - a)
                pip = ang(b - a, c2 - b); dip = ang(c2 - b, d - c2)
                fing[nm] = [round(mcp, 0), round(pip, 0), round(dip, 0)]
            r['finger_bends_mcp_pip_dip'] = fing
            dirs = {nm: LW[t] - LW[m] for nm, (m, t) in (('index', (5, 8)), ('middle', (9, 12)), ('ring', (13, 16)), ('little', (17, 20)))}
            r['fan_deg'] = [round(ang(dirs['index'], dirs['middle']), 0), round(ang(dirs['middle'], dirs['ring']), 0), round(ang(dirs['ring'], dirs['little']), 0)]
            r['thumb_from_index_deg'] = round(ang(LW[4] - LW[1], dirs['index']), 0)
            r['width_over_length_2d'] = round(float(np.linalg.norm(L[5] - L[17]) / (np.linalg.norm(L[9] - L[0]) or 1)), 2)
            # IN THE PICTURE: with the palm to the floor and the camera in front, a finger's curl turns it in the picture's
            # own plane (it bends about the hand's width, which points at the lens), so a curl shows here, where the 3D
            # estimate of an edge-on hand folds its points together and reads noise (his own photograph: 22-25 degrees)
            axis = L[9] - L[0]
            line = {}; kink = {}
            for nm, (m, pp, t) in (('index', (5, 6, 8)), ('middle', (9, 10, 12)), ('ring', (13, 14, 16)), ('little', (17, 18, 20))):
                line[nm] = round(ang(axis, L[t] - L[m]), 0)
                kink[nm] = round(ang(L[pp] - L[m], L[t] - L[pp]), 0) if np.linalg.norm(L[pp] - L[m]) > 3 and np.linalg.norm(L[t] - L[pp]) > 3 else None
            r['finger_from_hand_line_2d'] = line
            r['finger_kink_2d'] = kink
            if jit > 1:
                # the same hand read on jit x jit moved crops and two sizes: the in-picture numbers as medians with ranges
                KK = {nm: [] for nm in ('index', 'middle', 'ring', 'little')}; WW = []; WL = []; found = 0; tried = 0
                offs = np.linspace(-fl * 0.04, fl * 0.04, jit)
                for sc in (0.95, 1.08):
                    for ox in offs:
                        for oy in offs:
                            tried += 1
                            hj = max(fl * 0.95, 60) * sc
                            jx0, jy0 = int(max(0, c[0] + ox - hj)), int(max(0, c[1] + oy - hj))
                            jx1, jy1 = int(min(W, c[0] + ox + hj)), int(min(H, c[1] + oy + hj))
                            cj = np.ascontiguousarray(arr[jy0:jy1, jx0:jx1]); jh, jw = cj.shape[:2]; js = max(jh, jw)
                            sj = np.full((js, js, 3), 255, np.uint8); sj[:jh, :jw] = cj
                            hj_ = hands.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=sj))
                            if not hj_.hand_landmarks: continue
                            found += 1
                            Lj = np.array([(l.x * js + jx0, l.y * js + jy0) for l in hj_.hand_landmarks[0]])
                            for nm, (m, pp, t) in (('index', (5, 6, 8)), ('middle', (9, 10, 12)), ('ring', (13, 14, 16)), ('little', (17, 18, 20))):
                                if np.linalg.norm(Lj[pp] - Lj[m]) > 3 and np.linalg.norm(Lj[t] - Lj[pp]) > 3:
                                    KK[nm].append(ang(Lj[pp] - Lj[m], Lj[t] - Lj[pp]))
                            WW.append(sang2(fore2, Lj[9] - Lj[0]) * (1 if outward < 0 else -1))
                            WL.append(float(np.linalg.norm(Lj[5] - Lj[17]) / (np.linalg.norm(Lj[9] - Lj[0]) or 1)))
                r['jitter_found'] = [found, tried]
                r['finger_kink_2d_med'] = {nm: (round(float(np.median(v)), 1) if v else None) for nm, v in KK.items()}
                r['finger_kink_2d_range'] = {nm: ([round(float(min(v)), 1), round(float(max(v)), 1)] if v else None) for nm, v in KK.items()}
                if WW:
                    r['wrist_inplane_med'] = round(float(np.median(WW)), 1); r['wrist_inplane_range'] = [round(float(min(WW)), 1), round(float(max(WW)), 1)]
                    r['width_over_length_med'] = round(float(np.median(WL)), 2); r['width_over_length_range'] = [round(float(min(WL)), 2), round(float(max(WL)), 2)]
            r['thumb_from_hand_line_2d'] = round(ang(axis, L[4] - L[2]), 0)
            r['hand_px'] = [int(L[:, 0].min()), int(L[:, 1].min()), int(L[:, 0].max()), int(L[:, 1].max())]
            # THE HAND'S SIZE (R53, 1 Dec 2026: "why are her hands so small"): its length from the wrist (the body's
            # landmark) to the farthest point of the hand's own silhouette along the forearm's line, against the forearm
            # (elbow to wrist) and against the body's height (the silhouette's top to its foot). A real adult's hand is
            # about 0.108 of the height (17.2 cm of 160, 18.9 of 175) and about 0.70 to 0.75 of the forearm
            dirv = (Wr - E_) / (np.linalg.norm(Wr - E_) or 1)
            g = arr.astype(np.int16)
            ink = (g.min(axis=2) < 225) & ((g.max(axis=2) - g.min(axis=2)) > 12) | (g.max(axis=2) < 200)
            ys, xs = np.nonzero(ink[y0:y1, x0:x1]); xs = xs + x0; ys = ys + y0
            along = (xs - Wr[0]) * dirv[0] + (ys - Wr[1]) * dirv[1]
            across = np.abs(-(xs - Wr[0]) * dirv[1] + (ys - Wr[1]) * dirv[0])
            keep = (along > 0) & (across < fl * 0.35)
            tip = float(along[keep].max()) if keep.any() else float('nan')
            col = ink.any(axis=1); rows = np.nonzero(col)[0]
            height = float(rows.max() - rows.min()) if rows.size else float('nan')
            r['hand_len_px'] = round(tip, 1)
            r['hand_over_forearm'] = round(tip / fl, 3)
            r['hand_over_height'] = round(tip / height, 4)
            res[side] = r
        out[pic] = res
        print('==', os.path.basename(pic), f'{W}x{H}')
        for side in ('right', 'left'):
            print('  ', side, json.dumps(res.get(side)))
    return out

if __name__ == '__main__':
    main()
