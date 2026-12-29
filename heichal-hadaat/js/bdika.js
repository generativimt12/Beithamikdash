// מידות המודל: כל מידה נמדדת מן הגאומטריה עצמה (scene.js, measure) ומושווית למשנה ולרמב"ם. לצידה סרגל חופשי.
const K = 16, M = 'מידות ', B = 'בית הבחירה ';
// שם, מידת המקור באמות, אופן המדידה, מקור, מבט (מרחק), הערה
export const LIST = [
  ['הר הבית והחיל', [
    ['הר הבית, ממזרח למערב', 500, ['ray', ['choma'], [150, 12, 200], 'x'], M + 'ב, א; ' + B + 'ה, א'],
    ['הר הבית, מצפון לדרום', 500, ['ray', ['choma'], [300, 12, 200], 'z'], M + 'ב, א; ' + B + 'ה, א'],
    ['רוחב שער המזרח', 10, ['ray', ['shushan'], [441, 10, 67.5], 'z'], B + 'ה, ב'],
    ['גובה שער המזרח', 20, ['pair', ['shushan'], [441, 5, 67.5], [0, 1, 0], ['harhabayit'], [436, 5, 67.5], [0, -1, 0]], B + 'ה, ב'],
    ['גובה הסורג: עשרה טפחים', 10 / 6, ['size', 'soreg', 'y'], M + 'ב, ג; ' + B + 'ה, ג'],
    ['רוחב החיל במזרח', 10, ['from', ['maalotchel'], [348, .2, 40], [-1, 0, 0]], M + 'ב, ג'],
    ['מעלות מן החיל לעזרת הנשים', 12, ['steps', [340, 40], [-1, 0], 90, 12, ['maalotchel', 'chel', 'ezratnashim']], M + 'ב, ג; ' + B + 'ו, א', 'n']]],
  ['עזרת הנשים', [
    ['אורך, ממזרח למערב', 135, ['ray', ['chomanashim', 'chomaazara', 'nikanor'], [260, 24, 44], 'x'], M + 'ב, ה; ' + B + 'ה, ז'],
    ['רוחב, מצפון לדרום', 135, ['ray', ['chomanashim'], [240, 24, 60], 'z'], M + 'ב, ה; ' + B + 'ה, ז'],
    ['לשכת הנזירים', 40, ['pair', ['nezirim'], [295, 12, 80], [0, 0, 1], ['chomanashim'], [295, 12, 120], [0, 0, 1]], M + 'ב, ה; ' + B + 'ה, ז'],
    ['חמש עשרה המעלות', 15, ['steps', [215, 67.5], [-1, 0], 120, 17, ['maalot15', 'ezratnashim']], M + 'ב, ה; ' + B + 'ו, ב', 'n'],
    ['עליית המעלות', 7.5, ['rise', [220, 67.5], [203, 67.5], 0, 17, ['maalot15', 'ezratnashim']], B + 'ו, ב']]],
  ['העזרה', [
    ['אורך, ממזרח למערב', 187, ['ray', ['chomaazara'], [150, 40, 30], 'x'], M + 'ה, א; ' + B + 'ה, ד'],
    ['רוחב, מצפון לדרום', 135, ['ray', ['chomaazara'], [170, 40, 60], 'z'], M + 'ה, ב; ' + B + 'ה, ד'],
    ['רוחב שער ניקנור', 10, ['ray', ['nikanor'], [189, 22, 67.5], 'z'], B + 'ה, ה'],
    ['גובה שער ניקנור', 20, ['from', ['nikanor'], [189, 13.5, 67.5], [0, 1, 0]], B + 'ה, ה'],
    ['עזרת ישראל', 11, ['from', ['duchan'], [187, 14, 60], [-1, 0, 0]], M + 'ה, א; ' + B + 'ה, יב'],
    ['עזרת כהנים', 11, ['edge', 'yesod', 'max', 'duchan', 'max', 'x'], M + 'ה, א; ' + B + 'ה, יב'],
    ['העלייה מעזרת ישראל לעזרת כהנים', 2.5, ['rise', [180, 30], [170, 30], 0, 17, ['azara', 'duchan', 'ezratkohanim', 'ezratisrael']], M + 'ב, ו; ' + B + 'ו, ג'],
    ['בין האולם ולמזבח', 22, ['pair', ['otem'], [115, 16.4, 70], [-1, 0, 0], ['yesod'], [132.5, 16.4, 70], [1, 0, 0]], M + 'ה, א; ' + B + 'ה, יב'],
    ['אחורי בית הכפורת', 11, ['pair', ['chomaazara'], [5, 30, 67.5], [-1, 0, 0], ['kotlei'], [5, 30, 67.5], [1, 0, 0]], M + 'ה, א; ' + B + 'ה, יב'],
    ['מן הכבש לכותל הדרומי', 12.5, ['pair', ['kvesh'], [149, 16.02, 130], [0, 0, -1], ['chomaazara'], [149, 40, 130], [0, 0, 1]], B + 'ה, טו']]],
  ['המזבח', [
    ['אורך, ממזרח למערב', 32, ['size', 'yesod', 'x'], M + 'ג, א; ' + B + 'ב, ה'],
    ['רוחב, מצפון לדרום', 32, ['size', 'yesod', 'z'], M + 'ג, א; ' + B + 'ב, ה'],
    ['גובה היסוד: חמישה טפחים', 5 / 6, ['size', 'yesod', 'y'], B + 'ב, ז'],
    ['גובה הסובב: שלושים וחמישה טפחים', 35 / 6, ['rise', [130, 118], [134.2, 76.5], 0, 24, ['azara', 'beinulam', 'sovev']], B + 'ב, ז'],
    ['חוט הסיקרא: עשרים ותשעה טפחים', 29 / 6, ['base', 'chutsikra', K], B + 'ב, ח–ט'],
    ['גובה הכול: חמישים ושמונה טפחים', 58 / 6, ['top', 'karnot', K], B + 'ב, ו'],
    ['ריבוע הקרן', 1, ['ray', ['karnot'], [135.17, 25.2, 62.67], 'x'], B + 'ב, ח'],
    ['הכבש על הארץ, אורכו', 30, ['edge', 'yesod', 'max', 'kvesh', 'max', 'z'], B + 'ב, יג'],
    ['רוחב הכבש', 16, ['size', 'kvesh', 'x'], B + 'ב, יג']]],
  ['ההיכל מבחוץ', [
    ['אורך, ממזרח למערב', 100, ['size', 'otem', 'x'], M + 'ד, ו; ' + B + 'ד, ד'],
    ['רוחב האולם', 100, ['size', 'ulam', 'z'], M + 'ד, ו; ' + B + 'ד, ה'],
    ['רוחב ההיכל מאחוריו', 70, ['size', 'kotlei', 'z'], M + 'ד, ז'],
    ['גובה הבית', 100, ['top', 'kalehorev', K, .6], M + 'ד, ו; ' + B + 'ד, ג'],
    ['מעלות האולם', 12, ['steps', [132.6, 67.5], [-1, 0], 210, 24, ['maalotulam', 'azara', 'beinulam']], M + 'ג, ו; ' + B + 'ו, ד', 'n'],
    ['עליית מעלות האולם', 6, ['rise', [132.6, 67.5], [112, 67.5], 0, 24, ['maalotulam', 'azara', 'beinulam']], B + 'ו, ד'],
    ['רוחב פתח האולם', 20, ['ray', ['ulam'], [108, 40, 67.5], 'z'], M + 'ג, ז; ' + B + 'ד, ח'],
    ['גובה פתח האולם', 40, ['ray', ['ulam'], [108, 40, 67.5], 'y'], M + 'ג, ז; ' + B + 'ד, ח'],
    ['המלתרא העליונה', 30, ['size', 'maltraot', 'z'], M + 'ג, ז; ' + B + 'ד, ח']]],
  ['ההיכל מבפנים', [
    ['עומק האולם', 11, ['ray', ['ulam', 'hakodesh'], [100, 40, 49], 'x'], M + 'ד, ז; ' + B + 'ד, ד', 'c'],
    ['רוחב הקודש', 20, ['ray', ['hakodesh'], [70, 40, 67.5], 'z'], M + 'ד, ז; ' + B + 'ד, ה', 'c'],
    ['גובה הקודש', 40, ['from', ['tikra'], [73.5, 22, 67.5], [0, 1, 0]], M + 'ד, ו; ' + B + 'ד, ג', 'c'],
    ['אורך הקודש', 40, ['pair', ['hakodesh'], [80, 50, 67.5], [1, 0, 0], ['traksin'], [55, 22.08, 60], [-1, 0, 0]], M + 'ד, ז; ' + B + 'ד, ב', 'c'],
    ['אמה טרקסין', 1, ['size', 'traksin', 'x'], M + 'ד, ז; ' + B + 'ד, ב', 'c'],
    ['אורך קודש הקדשים', 20, ['pair', ['kodeshkodashim'], [40, 50, 60], [-1, 0, 0], ['parochet'], [40, 50, 66], [1, 0, 0]], M + 'ד, ז; ' + B + 'ד, ד', 'c'],
    ['רוחב שער ההיכל', 10, ['ray', ['hakodesh'], [92, 40, 67.5], 'z'], M + 'ד, א; ' + B + 'ד, ז', 'c'],
    ['העלייה', 40, ['size', 'aliya', 'y'], M + 'ד, ו; ' + B + 'ד, ג', 'c']]],
  ['הכלים', [
    ['גובה המנורה: שמונה עשר טפח', 3, ['size', 'menora', 'y'], B + 'ג, י', 'c'],
    ['אורך השולחן: שנים עשר טפח', 2, ['size', 'shulchan', 'x'], B + 'ג, יב', 'c'],
    ['רוחב השולחן: שישה טפחים', 1, ['size', 'shulchan', 'z'], B + 'ג, יב', 'c'],
    ['ריבוע מזבח הזהב', 1, ['size', 'mizbeachhazahav', 'x'], B + 'ג, יז', 'c']]]];
export function take(T, q) { const [k, a, b, c, d, e, f] = q, X = { x: 0, z: 2 };
  if (k === 'base' || k === 'top') { const B0 = T.bounds(a), y = k === 'base' ? B0.min.y : B0.max.y - (c || 0), p = [B0.max.x, b, B0.max.z]; return { a: p, b: [p[0], y, p[2]], v: y - b }; }
  if (k === 'pair') { const p = T.measure(['from', a, b, c]), r = T.measure(['from', d, e, f]); if (!p || !r) return null; const i = c.findIndex(Math.abs), s = [...p.b], t = [...p.b]; t[i] = r.b[i]; return { a: s, b: t, v: Math.abs(t[i] - s[i]) }; }
  if (k === 'edge') { const A = T.bounds(a), D = T.bounds(c), u = A[b][e], v = D[d][e], y = Math.max(A.max.y, D.max.y) + .3, w = e === 'x' ? (D.min.z + D.max.z) / 2 : (D.min.x + D.max.x) / 2, P = t => e === 'x' ? [t, y, w] : [w, y, t]; return { a: P(u), b: P(v), v: Math.abs(v - u) }; }
  return T.measure(q); }
export const say = v => { const t = v * 6, r = x => (+x.toFixed(2)).toLocaleString('he'); if (v < 2 && Math.abs(t - Math.round(t)) < .06 && Math.round(t) % 6) return Math.round(t) === 1 ? 'טפח' : `${Math.round(t)} טפחים`; const w = r(v); return w === '1' ? 'אמה' : w === '2' ? 'שתי אמות' : `${w} ${v <= 10 ? 'אמות' : 'אמה'}`; };
let T, C, on = false, first = null, cur = '', all = null; const $ = s => document.querySelector(s);
const run = () => all ||= LIST.map(([t, l]) => [t, l.map(m => { let r = null; try { r = take(T, m[2]); } catch {} return { m, r, ok: r && Math.abs(r.v - m[1]) <= .11 }; })]);
export const audit = t => { T = t; all = null; return run().flatMap(([, l]) => l.map(x => [x.m[0], x.m[1], x.r && +x.r.v.toFixed(3), !!x.ok])); };
const num = (m, v) => m[5] === 'n' || m[2][0] === 'steps' ? `${v} מעלות` : say(v);
export function panel() { document.body.classList.add('bdkon'); const R0 = run(), n = R0.flatMap(g => g[1]); $('#pin').innerHTML = `<div class="set bdk"><h2>מידות המודל</h2><p>כל מידה כאן נמדדת מן המודל עצמו, ולצידה המידה שבמקור. לחיצה מראה אותה במקומה.</p><button class="btn ${on ? 'gold' : 'alt'}" data-rul aria-pressed="${on}"><svg class="i" aria-hidden="true"><use href="#i-rul"/></svg>${on ? 'סיום המדידה' : 'סרגל חופשי'}</button><p id="rulo" role="status">${on ? 'לוחצים על שתי נקודות במודל.' : ''}</p><p class="msum"><b>${n.filter(x => x.ok).length}</b> מתוך ${n.length} מידות תואמות למקור</p>${R0.map(([t, l], i) => `<h3>${t}</h3><ul>${l.map((x, j) => `<li><button data-mid="${i}.${j}" aria-pressed="${cur === i + '.' + j}"><span>${x.m[0]}<small>${x.m[3]}</small></span><b class="${x.ok ? '' : 'off'}">${num(x.m, x.m[1])}${x.ok || !x.r ? '' : `<small>במודל: ${num(x.m, +x.r.v.toFixed(2))}</small>`}</b></button></li>`).join('')}</ul>`).join('')}<h3>אורך הכבש</h3><p>אורך הכבש שלושים ושתיים: שלושים על הארץ, אמה על היסוד ואמה על הסובב. כניסת היסוד וכניסת הסובב הן חמישה טפחים כל אחת, ולכן במודל שתי האמות העליונות הן באמות של חמישה, ובראש הכבש נשאר אוויר מועט עד המזבח.</p><h3>מה אינו מפורש</h3><p>במקורות אלו אין מידה לעובי חומות הר הבית והעזרה, לגובהן, למקום המדויק של שערי הצד ולגודל רוב הלשכות. שם המודל הוא שחזור, וזה כתוב בכל פריט. גם מרחקי העזרה מכותלי הר הבית אינם מפורשים, אלא רק הסדר: הדרום רחוק מכולם, אחריו המזרח, אחריו הצפון, והמערב קרוב מכולם.</p></div>`; }
function point(p) { if (first) { const d = p.map((v, i) => v - first[i]), l = Math.hypot(...d), h = Math.hypot(d[0], d[2]), y = Math.abs(d[1]); T.ruler(first, p, say(l)); $('#rulo') && ($('#rulo').innerHTML = `<b>${say(l)}</b>${y > .15 && h > .15 ? ` באלכסון. לאורך הקרקע ${say(h)}, ובגובה ${say(y)}` : ''}`); first = null; } else { first = p; T.ruler(p); $('#rulo') && ($('#rulo').textContent = 'ועכשיו הנקודה השנייה.'); } }
export function free(v = !on) { on = v; first = null; T.onpoint = on ? point : null; if (!on) T.ruler(null); document.body.classList.toggle('ruling', on); }
export function close() { if (!T) return; free(false); cur = ''; document.body.classList.remove('bdkon'); }
export function setup(t, c) { T = t; C = c; $('#pin').addEventListener('click', e => { const b = e.target.closest('.bdk button'); if (!b) return; if ('rul' in b.dataset) { free(); cur = ''; const y = $('#pin').scrollTop; panel(); $('#pin').scrollTop = y; return; } const [i, j] = b.dataset.mid.split('.').map(Number), { m, r } = run()[i][1][j]; if (!r) return; if (on) { free(false); } cur = b.dataset.mid; const y = $('#pin').scrollTop; panel(); $('#pin').scrollTop = y; C.cut(m[4] === 'c'); T.ruler(r.a, r.b, num(m, m[2][0] === 'steps' ? r.v : r.v)); const c = r.a.map((v, k) => (v + r.b[k]) / 2), d = Math.max(9, Math.hypot(...r.a.map((v, k) => v - r.b[k])) * 1.5), al = Math.abs(r.a[0] - r.b[0]) > Math.abs(r.a[2] - r.b[2]); const w = m[4] === 'c' ? [.12, .42, .95] : al ? [.2, .75, .85] : [.85, .75, .2]; T.flyTo(c.map((v, k) => v + w[k] * d), c, 1500); C.shown && C.shown(); }); }
