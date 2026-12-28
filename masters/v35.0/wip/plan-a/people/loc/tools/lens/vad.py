# vad.py <video or address> <from s> <secs> <out.npy> <silero_vad.onnx> : where somebody is speaking (Silero's detector, its ONNX file, run bare), 32 ms a step
import sys, subprocess, numpy as np, onnxruntime as ort
src, a, dur, out = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
p = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', a, '-i', src, '-t', dur, '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout; x = np.frombuffer(p, np.int16).astype(np.float32) / 32768; x = x / max(0.05, np.percentile(np.abs(x), 99.5)) * 0.5
s = ort.InferenceSession(sys.argv[5], providers=['CPUExecutionProvider']); st = np.zeros((2, 1, 128), np.float32); ctx = np.zeros(64, np.float32); P = []; E = []
for i in range(0, len(x) - 512, 512): w = x[i:i + 512]; o = s.run(None, {'input': np.concatenate([ctx, w])[None], 'state': st, 'sr': np.array(16000, np.int64)}); P.append(float(o[0].ravel()[0])); st = o[1]; ctx = w[-64:]; E.append(float(np.sqrt((w * w).mean())))
np.save(out, np.array([P, E], np.float32)); print(out, len(P) * 0.032, 's', 'speech', round(float((np.array(P) > 0.5).mean()), 2))
