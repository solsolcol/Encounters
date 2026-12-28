// place.cpp (v35.0, 28 Dec 2026; Chad's R307, R308) · WHAT STANDS WHERE, AND WHAT LIGHT CAN GET TO: for every point of a grid over one place of a chapter: how far the nearest surface is, how much of the place's key light
// (sun, moon) reaches it past roofs, walls and trees, how much open sky stands over it, and how open the air is around it. The engine's src/place reads it: the soft shade where things meet, the shade a roof throws, the dark under a table.
//   g++ -O3 -march=native -ffast-math -fopenmp place.cpp -o place;  ./place <in.bin> <out.bin>
// in.bin:  f32 lo[3], cell, u32 n[3], f32 key[3] (the way TO the light), f32 reach, u32 nTri, then nTri x (9 f32, f32 how solid it is: 1 a wall, 0.55 a leaf card)
// out.bin: n[0]*n[1]*n[2] x 4 u8, x fastest, then y, then z: nearest surface / reach, key, sky, open
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <omp.h>
using namespace std;
struct V { float x, y, z; V(float a = 0, float b = 0, float c = 0) : x(a), y(b), z(c) {} };
static inline V operator+(V a, V b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); } static inline V operator-(V a, V b) { return V(a.x - b.x, a.y - b.y, a.z - b.z); } static inline V operator*(V a, float k) { return V(a.x * k, a.y * k, a.z * k); }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; } static inline V cross(V a, V b) { return V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); } static inline V norm(V a) { float l = sqrtf(dot(a, a)); return l > 0 ? a * (1 / l) : a; }
struct Tri { V a, e1, e2; float op; }; struct Node { float lo[3], hi[3]; int l, r, first, count; };
static vector<Tri> T; static vector<Node> N; static vector<int> idx;
static int build(int s, int e) { Node n; for (int k = 0; k < 3; k++) { n.lo[k] = 1e30f; n.hi[k] = -1e30f; } float cl[3] = {1e30f, 1e30f, 1e30f}, ch[3] = {-1e30f, -1e30f, -1e30f};
  for (int i = s; i < e; i++) { const Tri &t = T[idx[i]]; V p[3] = {t.a, t.a + t.e1, t.a + t.e2}; float c[3] = {0, 0, 0}; for (int j = 0; j < 3; j++) { float q[3] = {p[j].x, p[j].y, p[j].z}; for (int k = 0; k < 3; k++) { n.lo[k] = min(n.lo[k], q[k]); n.hi[k] = max(n.hi[k], q[k]); c[k] += q[k] / 3; } } for (int k = 0; k < 3; k++) { cl[k] = min(cl[k], c[k]); ch[k] = max(ch[k], c[k]); } }
  n.l = n.r = -1; n.first = s; n.count = e - s; int me = N.size(); N.push_back(n); if (e - s <= 4) return me; int ax = 0; for (int k = 1; k < 3; k++) if (ch[k] - cl[k] > ch[ax] - cl[ax]) ax = k; if (ch[ax] - cl[ax] < 1e-9f) return me;
  float mid = (cl[ax] + ch[ax]) / 2; auto cen = [&](int i) { const Tri &t = T[i]; V c = t.a + (t.e1 + t.e2) * (1 / 3.f); return ax == 0 ? c.x : ax == 1 ? c.y : c.z; }; int m = partition(idx.begin() + s, idx.begin() + e, [&](int i) { return cen(i) < mid; }) - idx.begin();
  if (m - s < (e - s) / 8 || e - m < (e - s) / 8) { m = (s + e) / 2; nth_element(idx.begin() + s, idx.begin() + m, idx.begin() + e, [&](int a, int b) { return cen(a) < cen(b); }); }
  int l = build(s, m), r = build(m, e); N[me].l = l; N[me].r = r; N[me].count = 0; return me; }
static inline unsigned rnd(unsigned &s) { s ^= s << 13; s ^= s >> 17; s ^= s << 5; return s; } static inline float rf(unsigned &s) { return (rnd(s) >> 8) * (1.f / 16777216.f); }
// the first solid thing on the way: how far; `back`: it was met from behind (we stand inside something)
static bool ray(V o, V d, float tmax, unsigned &sd, float &th, bool &back) { float inv[3] = {1 / (fabsf(d.x) < 1e-9f ? 1e-9f : d.x), 1 / (fabsf(d.y) < 1e-9f ? 1e-9f : d.y), 1 / (fabsf(d.z) < 1e-9f ? 1e-9f : d.z)}, oo[3] = {o.x, o.y, o.z}; int st[256], sp = 0; st[sp++] = 0; th = tmax; bool h = false;
  while (sp) { const Node &n = N[st[--sp]]; float t0 = 0, t1 = th; for (int k = 0; k < 3; k++) { float a = (n.lo[k] - oo[k]) * inv[k], b = (n.hi[k] - oo[k]) * inv[k]; if (a > b) swap(a, b); t0 = max(t0, a); t1 = min(t1, b); } if (t0 > t1) continue;
    if (n.count) { for (int i = n.first; i < n.first + n.count; i++) { const Tri &t = T[idx[i]]; V p = cross(d, t.e2); float det = dot(t.e1, p); if (fabsf(det) < 1e-12f) continue; float iv = 1 / det; V s = o - t.a; float u = dot(s, p) * iv; if (u < 0 || u > 1) continue; V q = cross(s, t.e1); float v = dot(d, q) * iv; if (v < 0 || u + v > 1) continue; float tt = dot(t.e2, q) * iv; if (tt > 1e-4f && tt < th && (t.op >= 1 || rf(sd) < t.op)) { th = tt; h = true; back = det < 0 && t.op >= 1; } } }
    else { st[sp++] = n.l; st[sp++] = n.r; } } return h; }
static float triD2(V p, const Tri &t) { V ab = t.e1, ac = t.e2, ap = p - t.a; float d1 = dot(ab, ap), d2 = dot(ac, ap); if (d1 <= 0 && d2 <= 0) return dot(ap, ap); V bp = ap - ab; float d3 = dot(ab, bp), d4 = dot(ac, bp); if (d3 >= 0 && d4 <= d3) return dot(bp, bp);
  float vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) { V q = ap - ab * (d1 / (d1 - d3)); return dot(q, q); } V cp = ap - ac; float d5 = dot(ab, cp), d6 = dot(ac, cp); if (d6 >= 0 && d5 <= d6) return dot(cp, cp); float vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) { V q = ap - ac * (d2 / (d2 - d6)); return dot(q, q); }
  float va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { V q = bp - (ac - ab) * ((d4 - d3) / ((d4 - d3) + (d5 - d6))); return dot(q, q); } float dn = 1 / (va + vb + vc); V q = ap - ab * (vb * dn) - ac * (vc * dn); return dot(q, q); }
static float nearest(V p, float R) { float best = R * R; int st[256], sp = 0; st[sp++] = 0; float q[3] = {p.x, p.y, p.z}; auto bd = [&](const Node &n) { float s = 0; for (int k = 0; k < 3; k++) { float d = max(0.f, max(n.lo[k] - q[k], q[k] - n.hi[k])); s += d * d; } return s; };
  while (sp) { const Node &n = N[st[--sp]]; if (bd(n) >= best) continue; if (n.count) { for (int i = n.first; i < n.first + n.count; i++) { const Tri &t = T[idx[i]]; if (t.op < 1) continue; best = min(best, triD2(p, t)); } } else { float a = bd(N[n.l]), b = bd(N[n.r]); if (a < b) { st[sp++] = n.r; st[sp++] = n.l; } else { st[sp++] = n.l; st[sp++] = n.r; } } } return sqrtf(best); }
#ifndef PLACE_LIB
int main(int argc, char **argv) { FILE *f = fopen(argv[1], "rb"); float lo[3], cell, key[3], reach; unsigned n[3], nt; if (!f || fread(lo, 4, 3, f) != 3 || fread(&cell, 4, 1, f) != 1 || fread(n, 4, 3, f) != 3 || fread(key, 4, 3, f) != 3 || fread(&reach, 4, 1, f) != 1 || fread(&nt, 4, 1, f) != 1) return 1;
  T.reserve(nt); for (unsigned i = 0; i < nt; i++) { float q[10]; if (fread(q, 4, 10, f) != 10) return 1; Tri t; t.a = V(q[0], q[1], q[2]); t.e1 = V(q[3], q[4], q[5]) - t.a; t.e2 = V(q[6], q[7], q[8]) - t.a; t.op = q[9]; V c = cross(t.e1, t.e2); if (dot(c, c) < 1e-14f) continue; T.push_back(t); } fclose(f);
  idx.resize(T.size()); for (size_t i = 0; i < idx.size(); i++) idx[i] = i; N.reserve(T.size()); if (T.empty()) return 2; build(0, T.size()); V K = norm(V(key[0], key[1], key[2])), A = norm(fabsf(K.y) < .9f ? cross(K, V(0, 1, 0)) : cross(K, V(1, 0, 0))), B = cross(K, A);
  const int NX = n[0], NY = n[1], NZ = n[2]; const size_t M = (size_t)NX * NY * NZ; vector<unsigned char> D(M), in(M); vector<float> ky(M), sk(M), op(M); const int NK = 20, NS = 64;
#pragma omp parallel for schedule(dynamic, 1)
  for (int z = 0; z < NZ; z++) for (int y = 0; y < NY; y++) for (int x = 0; x < NX; x++) { size_t i = ((size_t)z * NY + y) * NX + x; V p(lo[0] + (x + .5f) * cell, lo[1] + (y + .5f) * cell, lo[2] + (z + .5f) * cell); unsigned sd = 2654435761u * (unsigned)(i + 1) | 1; for (int k = 0; k < 4; k++) rnd(sd);
    D[i] = (unsigned char)lrintf(255 * min(1.f, nearest(p, reach) / reach)); float th; bool bk; int vis = 0; for (int k = 0; k < NK; k++) { float r = 0.045f * sqrtf(rf(sd)), a = 6.2831853f * rf(sd); V d = norm(K + A * (r * cosf(a)) + B * (r * sinf(a))), o = p + (A * (rf(sd) - .5f) + B * (rf(sd) - .5f)) * cell; if (!ray(o, d, 160, sd, th, bk)) vis++; } ky[i] = vis / (float)NK;
    float up = 0, upW = 0, near = 0; int backs = 0; float ju = rf(sd), jv = rf(sd); for (int k = 0; k < NS; k++) { float u = fmodf(k * 0.754877666f + ju, 1), v = (k + jv) / NS, c = 1 - 2 * v, s = sqrtf(max(0.f, 1 - c * c)), a = 6.2831853f * u; V d(s * cosf(a), c, s * sinf(a)); bk = false; bool h = ray(p, d, 60, sd, th, bk); if (h && bk && th < 1.2f) backs++; if (c > 0) { upW += c; if (!h) up += c; } near += h ? min(1.f, th / 3.f) : 1.f; }
    sk[i] = up / upW; op[i] = near / NS; in[i] = backs > NS * 0.4f; }
  // (whoever stands inside a wall or a box knows nothing of the light: it takes what its nearest neighbours in the air have, so that nothing dark comes through a thin wall)
  for (int it = 0; it < 6; it++) { vector<unsigned char> was = in; vector<float> k2 = ky, s2 = sk, o2 = op; long left = 0;
#pragma omp parallel for reduction(+:left)
    for (int z = 0; z < NZ; z++) for (int y = 0; y < NY; y++) for (int x = 0; x < NX; x++) { size_t i = ((size_t)z * NY + y) * NX + x; if (!was[i]) continue; float w = 0, a = 0, b = 0, c = 0; for (int dz = -1; dz <= 1; dz++) for (int dy = -1; dy <= 1; dy++) for (int dx = -1; dx <= 1; dx++) { int X = x + dx, Y = y + dy, Z = z + dz; if (X < 0 || Y < 0 || Z < 0 || X >= NX || Y >= NY || Z >= NZ) continue; size_t j = ((size_t)Z * NY + Y) * NX + X; if (was[j]) continue; w++; a += k2[j]; b += s2[j]; c += o2[j]; } if (w > 0) { ky[i] = a / w; sk[i] = b / w; op[i] = c / w; in[i] = 0; } else left++; } if (!left) break; }
  // (the grain of so few rays taken out: one soft pass)
  auto soft = [&](vector<float> &v) { vector<float> t(M); for (int ax = 0; ax < 3; ax++) {
#pragma omp parallel for
      for (int z = 0; z < NZ; z++) for (int y = 0; y < NY; y++) for (int x = 0; x < NX; x++) { int c[3] = {x, y, z}, m[3] = {NX, NY, NZ}, a[3] = {x, y, z}, b[3] = {x, y, z}; a[ax] = max(0, c[ax] - 1); b[ax] = min(m[ax] - 1, c[ax] + 1); auto I = [&](int *q) { return ((size_t)q[2] * NY + q[1]) * NX + q[0]; }; t[I(c)] = 0.5f * v[I(c)] + 0.25f * (v[I(a)] + v[I(b)]); } v.swap(t); } }; soft(ky); soft(sk); soft(op);
  f = fopen(argv[2], "wb"); vector<unsigned char> O(M * 4); for (size_t i = 0; i < M; i++) { O[i * 4] = D[i]; O[i * 4 + 1] = lrintf(255 * ky[i]); O[i * 4 + 2] = lrintf(255 * sk[i]); O[i * 4 + 3] = lrintf(255 * op[i]); } fwrite(O.data(), 1, O.size(), f); fclose(f); double s[3] = {0, 0, 0}; for (size_t i = 0; i < M; i++) { s[0] += ky[i]; s[1] += sk[i]; s[2] += op[i]; } printf("%zu triangles, %d x %d x %d at %.3f m; mean key %.2f sky %.2f open %.2f\n", T.size(), NX, NY, NZ, cell, s[0] / M, s[1] / M, s[2] / M); return 0; }
#endif
