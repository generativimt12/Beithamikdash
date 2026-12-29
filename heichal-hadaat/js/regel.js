// הליכה ברגל בכל המודל: הקרקע והקירות נמדדים מן הגאומטריה עצמה, ולכן כל מקום שאפשר לעמוד בו פתוח להליכה.
const UP = 1.7, DROP = 2.8, EYE = 3.25, CELL = 32, SKIP = new Set(['eitzim', 'parochet', 'nerot', 'esh', 'keves', 'ayil', 'ez', 'par', 'kohanim', 'leviim', 'olim', 'kohengadolfig', 'kleishir']), SKIPM = new Set(['glow', 'ember', 'water', 'veil']);
export function walker({ THREE, pick, vis, layers }) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z), ray = new THREE.Raycaster(), one = new THREE.Mesh(), m4 = new THREE.Matrix4(), b3 = new THREE.Box3(), hits = [], seg = new THREE.Box3(), tmp = V(), end = V(); ray.firstHitOnly = true; one.matrixAutoUpdate = false;
  let S = null, C = null; const key = (i, j) => i * 4096 + j;
  function build() { S = []; C = new Map(); for (const m of pick) { let l = m; while (l && l.parent && !Object.values(layers).includes(l)) l = l.parent; if (l === layers.people || SKIP.has(m.userData.id) || SKIPM.has(m.userData.m0?.name || m.material.name)) continue; const g = m.geometry; g.boundingBox || g.computeBoundingBox(); if (!m.isInstancedMesh) { S.push([m, g.boundingBox]); continue; }
      const z = g.boundingBox.getSize(tmp); if (Math.max(z.x, z.y, z.z) < .4) continue; for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, m4); b3.copy(g.boundingBox).applyMatrix4(m4); const e = [m, i, b3.clone()]; for (let a = Math.floor(b3.min.x / CELL); a <= Math.floor(b3.max.x / CELL); a++) for (let b = Math.floor(b3.min.z / CELL); b <= Math.floor(b3.max.z / CELL); b++) { const k = key(a, b); (C.get(k) || C.set(k, []).get(k)).push(e); } } } }
  // הפגיעה הקרובה בקרן קצרה. מחזיר [מרחק, נורמל, מזהה]
  function cast(o, d, far) { if (!S) build(); ray.set(o, d); ray.near = 0; ray.far = far; end.copy(o).addScaledVector(d, far); seg.makeEmpty().expandByPoint(o).expandByPoint(end); let best = null; const take = (m, mx) => { for (const h of hits) if (!best || h.distance < best.d) { const n = h.face.normal.clone(); if (mx) n.transformDirection(mx); best = { d: h.distance, n, id: m.userData.id, p: h.point.clone() }; } hits.length = 0; };
    for (const [m, b] of S) if (b.intersectsBox(seg) && vis(m)) { m.raycast(ray, hits); take(m); }
    const seen = new Set(); for (let a = Math.floor(seg.min.x / CELL); a <= Math.floor(seg.max.x / CELL); a++) for (let c = Math.floor(seg.min.z / CELL); c <= Math.floor(seg.max.z / CELL); c++) for (const e of C.get(key(a, c)) || []) { if (seen.has(e) || !e[2].intersectsBox(seg) || !vis(e[0])) continue; seen.add(e); one.geometry = e[0].geometry; one.material = e[0].material; e[0].getMatrixAt(e[1], one.matrixWorld); one.raycast(ray, hits); take(e[0], one.matrixWorld); }
    return best; }
  const DN = V(0, -1, 0), O = V(), D = V();
  const ground = (x, y, z, up = UP, far = 90) => { const h = cast(O.set(x, y + up, z), DN, up + far); return h ? { y: h.p.y, id: h.id, n: h.n.y } : null; };
  // בהר ובמקדש מטפסים מדרגה רגילה בלבד. ברחובות העיר התלולים מותר יותר
  const lim = (x, z) => x > -63 && x < 437 && z > -105 && z < 395 ? 1.35 : 2.5;
  const wall = (x, y, z, dx, dz, far) => { D.set(dx, 0, dz); for (const h of [lim(x, z) + .5, 3.2]) { const r = cast(O.set(x, y + h, z), D, far); if (r && Math.abs(r.n.y) < .75) return r; } return null; };
  // צעד אחד: בודק קיר, מדרגה ומורד, ומחליק לאורך הקיר
  function step(p, dx, dz) { const go = (dx, dz) => { const l = Math.hypot(dx, dz); if (l < 1e-5) return false; if (wall(p.x, p.y, p.z, dx / l, dz / l, l + .8)) return false; const g = ground(p.x + dx, p.y, p.z + dz, lim(p.x, p.z) + .4, DROP); if (!g || g.y - p.y > lim(p.x, p.z)) return false; p.x += dx; p.z += dz; p.g = g.y; p.id = g.id; return true; }; return go(dx, dz) || go(dx, 0) || go(0, dz); }
  return { ground, step, cast, EYE, reset() { S = null; } };
}
