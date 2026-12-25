# read a Radiance .hdr (RGBE, new-style RLE) into a float32 array; write a tonemapped preview of its upper half
import sys, numpy as np
from PIL import Image
def read_hdr(path):
    f = open(path, 'rb'); data = f.read(); f.close()
    i = 0
    while True:
        j = data.index(b'\n', i); line = data[i:j]; i = j + 1
        if line.startswith(b'-Y') or line.startswith(b'+Y'): break
    parts = line.split(); H = int(parts[1]); W = int(parts[3])
    img = np.zeros((H, W, 4), np.uint8); p = i
    for y in range(H):
        if data[p] == 2 and data[p+1] == 2 and (data[p+2] << 8 | data[p+3]) == W:
            p += 4
            for c in range(4):
                x = 0
                while x < W:
                    n = data[p]; p += 1
                    if n > 128:
                        n -= 128; img[y, x:x+n, c] = data[p]; p += 1; x += n
                    else:
                        img[y, x:x+n, c] = np.frombuffer(data[p:p+n], np.uint8); p += n; x += n
        else:
            raise SystemExit('flat scanlines not handled')
    e = img[..., 3].astype(np.int32)
    f = np.where(e > 0, np.ldexp(1.0, e - 136), 0.0).astype(np.float32)
    return img[..., :3].astype(np.float32) * f[..., None]
if __name__ == '__main__':
    src, out, ev = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
    a = read_hdr(src); H = a.shape[0]
    a = a[: H // 2] * (2.0 ** ev)
    t = a / (1 + a)                    # Reinhard
    t = np.clip(t, 0, 1) ** (1 / 2.2)
    Image.fromarray((t * 255).astype(np.uint8)).save(out)
    print(out, a.shape, float(a.mean()))
