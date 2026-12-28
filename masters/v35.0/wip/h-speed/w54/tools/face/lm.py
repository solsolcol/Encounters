import sys, json, numpy as np, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
img = mp.Image.create_from_file(sys.argv[1])
o = vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), output_face_blendshapes=True, num_faces=1)
r = vision.FaceLandmarker.create_from_options(o).detect(img)
print('faces', len(r.face_landmarks))
L = [[p.x, p.y, p.z] for p in r.face_landmarks[0]]
json.dump(L, open(sys.argv[2], 'w'))
bs = sorted([(b.category_name, round(b.score, 3)) for b in r.face_blendshapes[0]], key=lambda q: -q[1])[:12]; print(bs)
import cv2
im = cv2.imread(sys.argv[1]); H, W = im.shape[:2]
sets = {'lipsIn': [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95], 'lipsOut': [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146],
        'eyeR': [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7], 'eyeL': [263, 466, 388, 387, 386, 385, 384, 398, 362, 382, 381, 380, 374, 373, 390, 249],
        'browR': [70, 63, 105, 66, 107, 55, 65, 52, 53, 46], 'browL': [300, 293, 334, 296, 336, 285, 295, 282, 283, 276], 'irisR': [468, 469, 470, 471, 472], 'irisL': [473, 474, 475, 476, 477]}
col = {'lipsIn': (0, 255, 255), 'lipsOut': (0, 128, 255), 'eyeR': (0, 255, 0), 'eyeL': (0, 255, 0), 'browR': (255, 0, 0), 'browL': (255, 0, 0), 'irisR': (255, 0, 255), 'irisL': (255, 0, 255)}
big = cv2.resize(im, (W * 2, H * 2), interpolation=cv2.INTER_CUBIC)
for k, ids in sets.items():
    for i in ids: cv2.circle(big, (int(L[i][0] * W * 2), int(L[i][1] * H * 2)), 3, col[k], -1)
cv2.imwrite(sys.argv[3], big[1050:2300, 600:2200])
for k in ('lipsIn', 'eyeR', 'eyeL'): print(k, [(round(L[i][0] * W, 1), round(L[i][1] * H, 1)) for i in sets[k]])
