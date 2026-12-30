// העזרה האפויה: גאומטריה מפורטת, אבן ושיש מצילום, ואור עקיף שחושב מראש.
// מקור המרקמים: Poly Haven ו־ambientCG (CC0). הקבצים נוצרו בכלי הבנייה, ונטענים אחרי שהמודל כבר מוצג.
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { NOISE } from './look.js';
import * as ZH from './zahav.js';
import { coarse } from './lod.js';
const AV = '5a7f938d', D = 'data/afui/';
// בגרסה בלי אינטרנט הקבצים ארוזים כטקסט
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
// ואם קובץ בינרי נחסם בדרך (סינון או סביבת תצוגה), נטען אותו קובץ כטקסט. why: סיבת התקלה, להצגה בהגדרות
export const why = { t: '' };
// קובץ בינרי שעבר בדרך כטקסט מגיע משובש אף שההורדה הצליחה. בודקים אורך, חתימות, ופענוח של תמונה אחת
const head = b => { const l = new DataView(b.buffer, b.byteOffset).getUint32(0, true); if (l > b.length || b[4] !== 123) throw new Error('header'); return [l, JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + l)))]; };
async function whole(b) { const [l, h] = head(b), E = Object.values(h), at = o => 4 + l + o; if (Math.max(...E.map(e => at(e[0] + e[1]))) !== b.length) throw new Error('length'); let s = null; for (const [o, n] of E) { const p = at(o); if (b[p] === 82 && b[p + 1] === 73 && b[p + 2] === 70 && b[p + 3] === 70) { const z = new DataView(b.buffer, b.byteOffset + p).getUint32(4, true) + 8; if (Math.abs(z - n) > 1) throw new Error('riff'); if (!s || n < s[1]) s = [p, n]; } } if (s) (await bitmap(new Blob([b.subarray(s[0], s[0] + s[1])], { type: 'image/webp' }), {})).close(); return b; }
// פענוח תמונה: הדרך הרגילה, ואם נכשלה, דרך תגית תמונה
async function bitmap(b, o) { try { return await createImageBitmap(b, o); } catch (e) { const u = URL.createObjectURL(b); try { const i = new Image(); i.src = u; await i.decode(); return await createImageBitmap(i, o); } catch { throw e; } finally { URL.revokeObjectURL(u); } } }
const bytes = async n => { const txt = async () => { const r = await fetch(D + n + '.json?v=' + AV); if (!r.ok) throw new Error(n + ' ' + r.status); return b64(await r.json()); }; if (window.OFFLINE) return b64(await (await fetch(D + n + '.json')).json()); try { const r = await fetch(D + n + '?v=' + AV); if (!r.ok) throw new Error(n + ' ' + r.status); return await whole(new Uint8Array(await r.arrayBuffer())); } catch (e) { console.warn('afui', n, e.message); try { return await whole(await txt()); } catch (x) { why.t = `${n}: ${e.message}; ${x.message}`; throw x; } } };
// cell אמות לתא; tri מיזוג שלושה כיוונים; y0 תחילת הנדבכים; r הוספה לחספוס; k עוצמת הבליטות; n קובץ הבליטות
const SET = {
  sid: { cell: 11, tri: 1, k: .8 }, shayish: { cell: 7, tri: 1, k: 0, n: '' }, chitzoni: { cell: 7, tri: 1, k: .55, n: 'even' }, even: { cell: 7, tri: 1, k: .8 },
  gazit: { cell: 16, k: 1 }, gas: { cell: 24, k: .9, c: 'gazit' }, rahav: { cell: 30, k: .6, c: 'ritzpa' }, gag: { cell: 20, k: .5, c: 'gazit' }, yam: { cell: 24, y0: 25, k: .7 }, ritzpa: { cell: 16, k: .9 } };
// ניקיון: כל חומר נמשך אל גוון בהיר ונקי, והצילום נותן רק את המרקם. [גוון, עוצמת המרקם]
const PURE = { sid: ['.90, .875, .82', .38], shayish: ['.90, .885, .85', .6], chitzoni: ['.86, .81, .71', .5], even: ['.78, .71, .59', .55], gazit: ['.765, .72, .625', .62], ritzpa: ['.80, .765, .69', .55], gas: ['.70, .65, .55', .6], rahav: ['.735, .685, .575', .5], gag: ['.72, .67, .56', .4], yam: ['', .62] };
// כיווני השמש שנאפו: אזימוט וגובה
const SUN = [[90, 14], [122, 40], [180, 60], [238, 40], [270, 14]].map(([a, h]) => { a *= Math.PI / 180; h *= Math.PI / 180; return new THREE.Vector3(Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h)); });
const NZ = { value: NOISE }, SU = { value: new THREE.Color() }, MN = { value: .13 };
// כשהגגות מוסרים, החדרים שתחתיהם מוארים
export const open = v => { MN.value = v ? .8 : .13; };
// שני אזורים: העזרה, והר הבית שסביבה. לכל אחד גאומטריה ומפות אור משלו
const REG = ['azara', 'har'].map(k => ({ k, U: { afL: { value: null }, afB2: { value: null }, afSun: SU, afMin: MN, tNz: NZ }, O: null, B1: null, rt: null }));
// מיזוג: פעם אחת לכל מצב שמש מצרפים את כל המפות האפויות למפה אחת. בזמן התצוגה קוראים רק אותה
const Q = { afO: { value: null }, afB1: { value: null }, afB2: { value: null }, afW1: { value: new THREE.Vector3() }, afW2: { value: new THREE.Vector2() } };
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: Q, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'varying vec2 v; uniform sampler2D afO, afB1, afB2; uniform vec3 afW1; uniform vec2 afW2; void main() { vec3 b1 = pow(texture2D(afB1, v).rgb, vec3(2.2)), b2 = pow(texture2D(afB2, v).rgb, vec3(2.2)); gl_FragColor = vec4(sqrt(texture2D(afO, v).rgb), sqrt(dot(b1, afW1) + dot(b2.rg, afW2))); }' })), qs = new THREE.Scene(), qc = new THREE.Camera(); quad.frustumCulled = false; qs.add(quad); let R = null;
function fuse() { if (!R || cur && !cur.on) return; const o = R.getRenderTarget(), a = R.shadowMap.needsUpdate; R.shadowMap.needsUpdate = false; for (const g of REG) { if (!g.O) continue; const S = g.O.image.width; if (!g.rt) { g.rt = new THREE.WebGLRenderTarget(S, S, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); g.U.afL.value = g.rt.texture; } Q.afO.value = g.O; Q.afB1.value = g.B1; Q.afB2.value = g.U.afB2.value; R.setRenderTarget(g.rt); R.render(qs, qc); } R.setRenderTarget(o); R.shadowMap.needsUpdate = a; }
export function sunAt(dir, color, k) { const w = SUN.map(s => Math.exp(-(1 - Math.min(1, s.dot(dir))) * 9)), t = w.reduce((a, b) => a + b, 1e-6), f = Math.min(1, Math.max(0, dir.y * 9)); Q.afW1.value.set(w[0], w[1], w[2]).multiplyScalar(f / t); Q.afW2.value.set(w[3], w[4]).multiplyScalar(f / t); SU.value.copy(color).multiplyScalar(k); fuse(); }
// קובץ ארוז: אורך הכותרת, כותרת, ואחריה הקבצים זה אחר זה
async function unpack(n) { const b = await bytes(n), l = new DataView(b.buffer, b.byteOffset).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + l))); return k => b.subarray(4 + l + h[k][0], 4 + l + h[k][0] + h[k][1]); }
let matsF = null;
async function tex(data, o, max) {
  const b = new Blob([data], { type: 'image/webp' }); let im = await bitmap(b, { imageOrientation: o.flip ? 'flipY' : 'none', colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  if (max && im.width > max) im = await createImageBitmap(im, { resizeWidth: max, resizeHeight: max, resizeQuality: 'high' });
  const t = new THREE.Texture(im); t.flipY = false; if (o.srgb) t.colorSpace = THREE.SRGBColorSpace; if (o.rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = o.an || 1; t.needsUpdate = true; return t;
}
const g = x => (+x).toFixed(4);
function material(name, T, lite, reg) {
  const q = SET[name], U = reg.U, m = lite ? new THREE.MeshLambertMaterial({ color: 0xffffff }) : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .7 }); m.name = 'af-' + name; m.userData.cell = q.cell; const nm = !lite && q.k ? 1 : 0, tri = q.tri && !lite;
  m.onBeforeCompile = h => {
    Object.assign(h.uniforms, U, { afC: { value: T.c }, afN: { value: T.n } });
    h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 uv1; varying vec2 vL; varying vec3 vWp, vWn;').replace('#include <project_vertex>', '#include <project_vertex>\n vL = uv1; vWp = (modelMatrix * vec4(transformed, 1.)).xyz; vWn = mat3(modelMatrix) * normal;');
    const smp = (t, u) => `texture2D(${t}, ${u})`;
    h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vL; varying vec3 vWp, vWn; uniform sampler2D afC, afN, afL, afB2, tNz; uniform vec3 afSun; uniform float afMin; vec3 afD; float afR, afAo;`)
      .replace('#include <map_fragment>', `
      { vec3 wn = normalize(vWn), an = abs(wn), p = vWp${q.y0 ? ` - vec3(0., ${g(q.y0)}, 0.)` : ''}; vec2 ux = p.zy / ${g(q.cell)}, uy = p.xz / ${g(q.cell)}, uz = p.xy / ${g(q.cell)}; vec3 c, n = vec3(.5, .5, .7); float afK = ${PURE[name][1]}; afD = vec3(0.);
        ${tri ? `vec3 w = pow(an, vec3(7.)); w /= w.x + w.y + w.z; ux += .37; uz += .71; c = vec3(0.); n = vec3(0.); vec2 xa = dFdx(ux), xb = dFdy(ux), ya = dFdx(uy), yb = dFdy(uy), za = dFdx(uz), zb = dFdy(uz); w = max(w - .015, 0.); w /= w.x + w.y + w.z; vec3 q;
        if (w.x > 0.) { c += textureGrad(afC, ux, xa, xb).rgb * w.x; ${nm ? 'q = textureGrad(afN, ux, xa, xb).rgb; n += q * w.x; afD += vec3(0., q.y - .5, q.x - .5) * w.x;' : ''} }
        if (w.y > 0.) { c += textureGrad(afC, uy, ya, yb).rgb * w.y; ${nm ? 'q = textureGrad(afN, uy, ya, yb).rgb; n += q * w.y; afD += vec3(q.x - .5, 0., q.y - .5) * w.y;' : ''} }
        if (w.z > 0.) { c += textureGrad(afC, uz, za, zb).rgb * w.z; ${nm ? 'q = textureGrad(afN, uz, za, zb).rgb; n += q * w.z; afD += vec3(q.xy - .5, 0.) * w.z;' : ''} } ${nm ? `afD *= ${g(q.k * 2)};` : ''}`
        : `vec2 u; vec3 t1, t2; if (an.y > an.x && an.y > an.z) { u = uy; t1 = vec3(1., 0., 0.); t2 = vec3(0., 0., 1.); } else if (an.x > an.z) { u = ux; t1 = vec3(0., 0., 1.); t2 = vec3(0., 1., 0.); } else { u = uz; t1 = vec3(1., 0., 0.); t2 = vec3(0., 1., 0.); }
        c = ${smp('afC', 'u')}.rgb; ${nm ? `n = ${smp('afN', 'u')}.rgb; afD = (t1 * (n.x - .5) + t2 * (n.y - .5)) * ${g(q.k * 2)};` : ''}`}
        afR = ${nm ? 'n.z' : { sid: '.86', shayish: '.36', chitzoni: '.52', even: '.65', gazit: '.86', yam: '.26', ritzpa: '.44', gas: '.9', rahav: '.8', gag: '.92' }[name]};
        ${lite ? '' : 'vec2 hu = vWp.xz * .011 + vWp.y * vec2(.017, .009); float big = texture2D(tNz, hu).r; c *= .86 + .28 * big;'}
        ${lite ? 'afAo = min(1., texture2D(afL, vL).g * 1.5);' : 'afAo = texture2D(afB2, vL).b; afAo *= afAo;'} float gr = smoothstep(.15, .95, afAo${lite ? '' : ' + (texture2D(tNz, vWp.xz * .09 + vWp.y * .11).g - .5) * .3'}); c *= mix(vec3(.80, .74, .65), vec3(1.), gr);
        ${name === 'sid' && lite ? `if (vWp.y > 24.3) { float nz = texture2D(tNz, vWp.xz * .045).r; float s = smoothstep(8.5, 3.5, length(vWp.xz - vec2(156.5, 75.)) + (nz - .5) * 6.); c *= 1. - .8 * s; afK = mix(afK, 1., s * .7); }` : ''}
        ${name === 'sid' && !lite ? `{ float nz = texture2D(tNz, vWp.xz * .045 + vWp.y * .06).r, f = texture2D(tNz, vWp.xz * .2 + vWp.y * .23).g; float d1 = length((vWp - vec3(156.5, 24.8, 75.)) * vec3(1., 1.1, 1.)), d2 = min(length(vWp - vec3(138.5, 24.8, 84.)), length(vWp - vec3(144., 24.8, 66.5))); float s = max(smoothstep(8.5, 3.5, d1 + (nz - .5) * 6.), smoothstep(4.2, 1.6, d2 + (nz - .5) * 5.)) * smoothstep(23.2, 24.6, vWp.y + nz * .5); s = max(s, smoothstep(7.5, 3.4, length(vWp.xz - vec2(148., 76.5)) + (nz - .5) * 5.) * .55 * smoothstep(24.3, 24.6, vWp.y)); c = mix(c, vec3(.10, .09, .085), s * .7); afK = mix(afK, 1., s * .7); afR = mix(afR, .95, s);
          float dr = smoothstep(.5, .85, texture2D(tNz, vec2((vWp.x + vWp.z) * .09, vWp.y * .012)).r) * (1. - an.y); c *= 1. - .13 * dr;
          float path = an.y * smoothstep(5.5, 1., abs(vWp.x - 149. + (nz - .5) * 5.)) * step(90., vWp.z);  }` : ''}
        ${name === 'ritzpa' && !lite ? `{ float nz = texture2D(tNz, vWp.xz * .05).r, d = length(vWp.xz - vec2(124.5, 101.)) + (nz - .5) * 7.; float w = smoothstep(6.8, 5.2, d); c *= mix(vec3(1.), vec3(.60, .61, .62), w); afR = mix(afR, .07, w); afD *= 1. - .75 * w; afR += (texture2D(tNz, vWp.xz * .13).g - .5) * .16; }` : ''}
        ${PURE[name][0] ? `c = mix(vec3(${PURE[name][0]}), c, afK);` : 'float wv = clamp((c.r - c.b) * -6. + .1, 0., 1.); c = mix(mix(vec3(.86, .85, .81), vec3(.50, .63, .68), wv), c, afK);'}
        diffuseColor.rgb *= c; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(afR, .04, 1.);')
      .replace('#include <normal_fragment_maps>', nm ? 'normal = normalize(normal + (viewMatrix * vec4(afD, 0.)).xyz * faceDirection);' : '')
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
      { vec4 lm = texture2D(afL, vL); lm *= lm; vec3 sk = pow(lm.rgb * 1.3, vec3(.62)) * ${lite ? "vec3(1.5, 1.52, 1.6)" : "1.38"}; sk = max(sk, vec3(afMin)); float b = lm.a * .6; irradiance = irradiance * sk + afSun * b * vec3(1.10, .985, .80); ${lite ? '' : 'iblIrradiance *= sk; float so = clamp(dot(sk, vec3(.33)) * 1.1 + b * .5, 0., 1.); radiance *= so;'} }`);
  };
  m.customProgramCacheKey = () => 'af' + name + (lite ? 'l' : ''); return m;
}
const cache = {}; let cur = null, zf = null, Z = []; const EV = { envMap: null, envMapIntensity: 1 };
// ההשתקפות במתכות מתעדכנת עם השמש
export function env(map, k, house) { EV.envMap = map; EV.envMapIntensity = k; for (const c of Object.values(cache)) for (const n of ['zzahav', 'znechoshet']) for (const m of [c[n], house(c[n])]) if (m) { const first = !m.envMap; m.envMap = map; m.envMapIntensity = k; if (first) m.needsUpdate = true; } }
// דלת הנפתחת בסצנה: לובשת את המראה הפעיל
let dg = null; export function skin(m) { const on = cur && cur.on, c = on && cache[cur.lite ? 'l' : 'h']; m.userData.src ||= [m.geometry, m.material]; if (c) { m.geometry = dg ||= ZH.doorG(); m.material = c.zzahav; } else [m.geometry, m.material] = m.userData.src; delete m.userData.m0; }
// פריטים כבדים: מקרוב התבליט המלא, ומרחוק צורה פשוטה
export function tick(p, zoom) { if (!cur || !cur.on) return false; let ch = false; for (const z of Z) { if (!z.heavy) continue; const on = (p.distanceTo(z.c) - z.r) * zoom < z.d * (z.on ? 1.08 : 1); if (on === z.on && z.m.geometry === (on ? z.near : z.far)) continue; if (!on && !z.far) { z.far = z.mk ? z.mk() : coarse(z.near, z.d * .003); z.far.boundsTree ||= new MeshBVH(z.far); z.far.computeBoundingSphere(); z.far.computeBoundingBox(); } z.on = on; z.m.geometry = on ? z.near : z.far; ch = true; } return ch; }
async function mats(lite) {
  const key = lite ? 'l' : 'h'; if (cache[key]) return cache[key]; matsF ||= unpack('mats.bin').catch(e => { matsF = null; throw e; }); const f = await matsF, names = Object.keys(SET), C = {}, N = {}, max = lite ? 1024 : 0, files = [...new Set(names.map(n => SET[n].c || n))];
  await Promise.all(files.map(async n => { C[n] = await tex(f(n + '_c'), { srgb: 1, rep: 1, flip: 1, an: lite ? 1 : 8 }, max); if (!lite && !['shayish', 'chitzoni'].includes(n)) N[n] = await tex(f(n + '_n'), { rep: 1, flip: 1, an: 4 }); }));
  zf ||= unpack('zahav.bin').catch(e => { zf = null; throw e; }); const z = await zf, zt = { m: await tex(z('m'), { rep: 1, an: 4 }, max), w: await tex(z('w'), { srgb: 1, rep: 1, an: lite ? 2 : 8 }, max), wn: lite ? null : await tex(z('wn'), { rep: 1, an: 4 }), p: await tex(z('p'), { srgb: 1, rep: 1, flip: 1, an: lite ? 2 : 8 }), pn: lite ? null : await tex(z('pn'), { rep: 1, flip: 1, an: 4 }), f: lite ? null : await tex(z('f'), { rep: 1, an: 8 }), s: await tex(z('s'), { srgb: 1, rep: 1, an: lite ? 4 : 16 }, max) }; for (const k of ['p', 'pn']) if (zt[k]) { zt[k].wrapS = THREE.MirroredRepeatWrapping; zt[k].wrapT = THREE.ClampToEdgeWrapping; }
  const M = {}; for (const n of ['zahav', 'nechoshet', 'erez', 'etz', 'bad', 'luach']) M['z' + n] = ZH.material(n, zt, lite, EV); for (const g of REG) for (const n of names) M[g.k + n] = material(n, { c: C[SET[n].c || n], n: N[SET[n].n ?? SET[n].c ?? n] || null }, lite, g); return cache[key] = M;
}
function wear(K, m, M) { const t = M[m.userData.af]; if (t) { delete m.userData.m0; m.material = m.userData.house ? K.houseOf(t) : t; } }
// החלפת רמה תוך כדי עבודה: אותה גאומטריה ואותו אור, עם בליטות או בלעדיהן
export async function level(T, lite) { if (!cur || !cur.on || cur.lite === lite) return false; cur.lite = lite; const M = await mats(lite); if (cur.lite !== lite) return false; for (const m of cur.list) wear(T.kit, m, M); return true; }
export async function load(T, lite) {
  const K = T.kit;
  R = T.R; const M = await mats(lite), list = [], L = K.scene.children;
  for (const g of REG) {
  const f = await unpack(g.k + '.bin'), [O1, B1, B2] = await Promise.all([['or', 1], ['b1', 0], ['b2', 0]].map(([n, s]) => tex(f(n), { srgb: s }, lite ? 1024 : 0))); g.O = O1; g.B1 = B1; g.U.afB2.value = B2; fuse();
  const B = await new Response(new Blob([f('geo')]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), hl = new Uint32Array(B, 0, 1)[0], H = JSON.parse(new TextDecoder().decode(new Uint8Array(B, 4, hl))), o = 4 + hl;
  for (const h of H) { if (h.t === 'erez') continue;
    const m = (K.byId[h.id] || []).find(m => !m.isInstancedMesh && L.indexOf(m.parent) === h.ly && (m.userData.m0 || m.material).name === h.m && !m.userData.af); if (!m) { console.warn('af', h.id, h.m); continue; }
    const G = new THREE.BufferGeometry(), q = new Uint16Array(B, o + h.p, h.n * 4), p = new Float32Array(h.n * 3); for (let i = 0; i < h.n; i++) for (let a = 0; a < 3; a++) p[i * 3 + a] = h.lo[a] + q[i * 4 + a] / 65535 * h.d[a];
    const uv = new THREE.BufferAttribute(new Uint16Array(B, o + h.u, h.n * 2), 2, true); G.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Int8Array(B, o + h.q, h.n * 4), 4), 3, 0, true)); G.setAttribute('uv', uv); G.setAttribute('uv1', uv); G.setIndex(new THREE.BufferAttribute((h.w === 2 ? new Uint16Array(B, o + h.i, h.c) : new Uint32Array(B, o + h.i, h.c)).slice(), 1)); G.boundsTree = new MeshBVH(G); G.computeBoundingBox(); G.computeBoundingSphere();
    m.userData.old = [m.geometry, m.userData.m0 || m.material, G]; m.geometry = G; m.userData.af = g.k + h.t; delete m.userData.m0; wear(K, m, M); list.push(m);
    await 0;
  } }
  const zb = await zf, H = JSON.parse(new TextDecoder().decode(zb('h'))), ab = new Uint8Array(await new Response(new Blob([zb('ao')]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const t0 = performance.now(); Z = await ZH.forge(T, k => H[k] && ab.slice(H[k][0], H[k][0] + H[k][1])); T.forgeMs = performance.now() - t0; for (const z of Z) { const m = z.m; z.d = /kodesh/.test(m.userData.id) ? 28 : lite ? 60 : Math.max(100, z.r * 1.2); m.userData.old = [z.m.geometry, m.userData.m0 || m.material, z.near]; m.geometry = z.near; m.userData.af = 'z' + z.t; delete m.userData.m0; wear(K, m, M); list.push(m); }
  fuse();
  cur = { lite, list, on: true }; return M;
}
// בחירה בין המראה הקודם למראה החדש
let want = false, busy = null;
export async function use(T, on, lite) {
  want = on; if (!cur) { if (!on) return false; busy ||= load(T, lite).finally(() => busy = null); await busy; } if (!cur) return false;
  cur.lite = lite; const M = await mats(lite); if (cur.on === want) return true; cur.on = want; if (want) fuse();
  for (const m of cur.list) { delete m.userData.m0; if (want) { if (m.userData.id !== 'menora') m.geometry = m.userData.old[2]; m.userData.af = m.userData.t; wear(T.kit, m, M); } else { m.userData.t = m.userData.af; delete m.userData.af; if (m.userData.id !== 'menora') m.geometry = m.userData.old[0]; m.material = m.userData.old[1]; } }
  return true;
}
