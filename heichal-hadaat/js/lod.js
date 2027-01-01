// גרסה קלה לגוף מרחוק: קודקודים סמוכים מתאחדים. לכל אי של המרקם קודקוד משלו, אבל המקום משותף לכל האיים שבתא, ולכן אין קרעים בתפרים
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
export function coarse(g, cell) {
  const P = g.attributes.position, n = P.count, ix = g.index ? g.index.array : null, m = ix ? ix.length : n, at = i => ix ? ix[i] : i, par = new Int32Array(n); for (let i = 0; i < n; i++) par[i] = i;
  const find = a => { while (par[a] !== a) a = par[a] = par[par[a]]; return a; };
  if (ix) for (let i = 0; i < m; i += 3) { const a = find(at(i)), b = find(at(i + 1)), c = find(at(i + 2)); par[b] = a; par[find(c)] = a; }
  const N = g.attributes.normal, key = new Map(), of = new Int32Array(n), cell3 = new Map(), home = [], sum = [], cnt = [], rep = [];
  for (let i = 0; i < n; i++) { const o = N ? (N.getX(i) > 0 ? 1 : 0) + (N.getY(i) > 0 ? 2 : 0) + (N.getZ(i) > 0 ? 4 : 0) : 0, q = Math.round(P.getX(i) / cell) + ',' + Math.round(P.getY(i) / cell) + ',' + Math.round(P.getZ(i) / cell), k = (ix ? find(i) : o) + '|' + q; let s = cell3.get(q); if (s === undefined) { s = cnt.length; cell3.set(q, s); sum.push(0, 0, 0); cnt.push(0); } let c = key.get(k); if (c === undefined) { c = rep.length; key.set(k, c); rep.push(i); home.push(s); } of[i] = c; sum[s * 3] += P.getX(i); sum[s * 3 + 1] += P.getY(i); sum[s * 3 + 2] += P.getZ(i); cnt[s]++; }
  const out = [], seen = new Set(); for (let i = 0; i < m; i += 3) { const a = of[at(i)], b = of[at(i + 1)], c = of[at(i + 2)]; if (a === b || b === c || a === c) continue; const s = [a, b, c].sort((p, q) => p - q).join(); if (seen.has(s)) continue; seen.add(s); out.push(a, b, c); }
  const G = new THREE.BufferGeometry(), v = rep.length; for (const k in g.attributes) { const A = g.attributes[k], z = A.itemSize, T = A.array?.constructor || Float32Array, w = new T(v * z); for (let i = 0; i < v; i++) for (let e = 0; e < z; e++) w[i * z + e] = k === 'position' ? sum[home[i] * 3 + e] / cnt[home[i]] : (A.isInterleavedBufferAttribute ? A.data.array[A.data.stride * rep[i] + A.offset + e] : A.array[rep[i] * z + e]); G.setAttribute(k, new THREE.BufferAttribute(w, z, A.normalized)); }
  G.setIndex(out); G.computeBoundingSphere(); G.computeBoundingBox(); G.boundsTree = new MeshBVH(G); return G;
}
