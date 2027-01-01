// הצלילים: קבצים מתיקיית audio/sfx (מקורות ורישיונות ב-audio/sfx/credits.json). כשקובץ חסר, הצליל מיוצר בקוד. קריינות: הקלטה מתיקיית audio אם קיימת, ואם לא – קול המכשיר.
let X = null, mixer = null, tapD = null, out, wet, amb = null, on = false;
const R = Math.random, now = () => X.currentTime;
function noise(sec, brown) { const b = X.createBuffer(1, X.sampleRate * sec, X.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = R() * 2 - 1; d[i] = brown ? (l = (l + .02 * w) / 1.02) * 3.5 : w; } return b; }
function init() { if (X) return X.resume(); X = new (window.AudioContext || window.webkitAudioContext)(); out = X.createGain(); const c = mixer = X.createDynamicsCompressor(); out.connect(c).connect(X.destination); out.gain.value = 0; const v = X.createConvolver(), L = X.sampleRate * 2.4, b = X.createBuffer(2, L, X.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < L; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / L, 3.2); } v.buffer = b; wet = X.createGain(); wet.gain.value = .5; wet.connect(v).connect(out); return X.resume(); }
const env = (v, a, h, r, t = now()) => { const g = X.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + a + h); g.gain.exponentialRampToValueAtTime(.0001, t + a + h + r); g.connect(out); g.connect(wet); return g; };
function src(buf, dest, t, loop, rate = 1) { const s = X.createBufferSource(); s.buffer = buf; s.loop = !!loop; s.playbackRate.value = rate; s.connect(dest); s.start(t); return s; }
const filt = (type, f, q, dest) => { const b = X.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(dest); return b; };
// חצוצרת כסף
function blow(f, t, len, v = .13) { const g = env(v, .05, len, .18, t), l = filt('lowpass', 900, .8, g); l.frequency.setValueAtTime(700, t); l.frequency.linearRampToValueAtTime(3400, t + .16); l.frequency.linearRampToValueAtTime(2300, t + len); for (const [m, a, dt] of [[1, .5, 0], [1.003, .35, 4], [2, .22, -3]]) { const o = X.createOscillator(), k = X.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * m * .965, t); o.frequency.exponentialRampToValueAtTime(f * m, t + .07); o.detune.value = dt; k.gain.value = a; o.connect(k).connect(l); o.start(t); o.stop(t + len + .4); } }
function string(f, t, v = .2) { const n = Math.round(X.sampleRate / f), len = Math.round(X.sampleRate * 2.2), b = X.createBuffer(1, len, X.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (R() * 2 - 1) * (i < n * .5 ? 1 : .4); for (let i = n; i < len; i++) d[i] = (d[i - n] + d[i - n + 1]) * .4982; const g = X.createGain(); g.gain.value = v; g.connect(out); g.connect(wet); src(b, filt('lowpass', 3600, .4, g), t); }
function metal(fs, t, v, dec) { fs.forEach((f, i) => { const g = env(v / (1 + i * .5), .002, 0, dec / (1 + i * .35), t), o = X.createOscillator(); o.type = i % 2 ? 'square' : 'sine'; o.frequency.value = f; o.connect(g); o.start(t); o.stop(t + dec + .1); }); }
export const FXS = {
  tekiah(t0 = 0) { const t = now() + t0; blow(440, t, 1.5); blow(659, t + .09, 1.35, .05); },
  teruah(t0 = 0) { const t = now() + t0; for (let i = 0; i < 9; i++) blow(440, t + i * .17, .07, .11); },
  tatat() { FXS.tekiah(0); FXS.teruah(2); FXS.tekiah(3.9); },
  shofar(t0 = 0, len = 3.2) { const t = now() + t0, g = env(.2, .12, len, .3, t), l = filt('bandpass', 620, .9, g); for (const [m, a] of [[1, .6], [1.5, .22], [2.02, .3], [3, .12]]) { const o = X.createOscillator(), k = X.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(262 * m, t); o.frequency.linearRampToValueAtTime(294 * m, t + .25); o.frequency.setValueAtTime(294 * m, t + len - .3); o.frequency.linearRampToValueAtTime(349 * m, t + len + .15); k.gain.value = a; o.connect(k).connect(l); o.start(t); o.stop(t + len + .5); } },
  shofarrh() { FXS.shofar(0, 3.6); blow(440, now(), .7, .07); blow(440, now() + .06, .7, .05); }, taanit() { FXS.tekiah(0); FXS.tekiah(1.3); FXS.shofar(0, 1); },
  // מענה הקהל: המולה של קולות נמוכים, בלי מילים
  am() { const t = now(); for (let i = 0; i < 14; i++) { const g = env(.018, .25 + R() * .3, 1 + R() * .5, .8, t + R() * .25), o = X.createOscillator(), f = 92 + R() * 74; o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * .93, t + 2); const m = filt('bandpass', 560, 2.4, g); m.frequency.setValueAtTime(420, t); m.frequency.linearRampToValueAtTime(700, t + .6); m.frequency.linearRampToValueAtTime(380, t + 1.8); o.connect(m); o.start(t); o.stop(t + 3.2); } },
  halil() { const t = now(); [440, 494, 523, 587, 523, 494, 440, 392, 440].forEach((f, i) => { const g = env(.07, .06, .3, .2, t + i * .42), o = X.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); o.start(t + i * .42); o.stop(t + i * .42 + .8); }); },
  knock() { for (const d of [0, .38, .76]) { const g = env(.5, .003, .01, .14, now() + d); src(noise(.2), filt('bandpass', 190, 3, g), now() + d); } },
  gate() { const t = now(), g = env(.5, .8, 3.2, 1.4, t); src(noise(3, true), filt('lowpass', 170, 1, g), t, true).stop(t + 6); for (let i = 0; i < 9; i++) { const q = t + .5 + i * .42 + R() * .2, k = env(.018, .06, .12, .2, q), o = X.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(150 + R() * 60, q); o.frequency.linearRampToValueAtTime(210 + R() * 90, q + .3); o.connect(filt('bandpass', 700, 5, k)); o.start(q); o.stop(q + .5); } const e = env(.6, .01, .05, .9, t + 4.6); src(noise(1, true), filt('lowpass', 120, 1, e), t + 4.6); },
  magrefa() { metal([311, 523, 788, 1130, 1621, 2210], now(), .22, 2.8); const g = env(.5, .002, .02, .3); src(noise(.4), filt('bandpass', 1400, 1, g), now()); setTimeout(() => on && metal([330, 560, 820], now(), .08, 1.2), 260); },
  tziltzal() { const g = env(.16, .003, .05, 1.9); src(noise(2), filt('highpass', 5200, .7, g), now()); metal([2093, 3137, 4310, 5480], now(), .05, 2.2); },
  water() { const t = now(), g = env(.12, .3, 1.8, .7, t), f = filt('bandpass', 1300, 1.4, g); f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(1900, t + 2.4); src(noise(3), f, t); },
  whoosh() { const t = now(), g = env(.35, .5, .3, 1.4, t), f = filt('lowpass', 300, 1, g); f.frequency.linearRampToValueAtTime(1100, t + .8); src(noise(3, true), f, t); },
  hiss() { const t = now(), g = env(.05, .5, 2.5, 2, t); src(noise(5), filt('highpass', 4200, .5, g), t); },
};
// ---------- הקלטות ודגימות ----------
const FILES = { tekiah: 'tekiah', teruah: 'teruah', tatat: 'tatat', shofar: 'shofar', magrefa: 'magrefa', tziltzal: 'tziltzal', gate: 'gate', knock: 'knock', water: 'water', splash: 'splash', whoosh: 'whoosh', hiss: 'hiss', halil: 'halil', am: 'am', aniya: 'aniya', tzon: 'tzon', shor: 'shor', keves1: 'keves1', keves2: 'keves2', keves3: 'keves3' },
  VOL = { tekiah: .62, tatat: .62, teruah: .6, shofar: .6, gate: .8, magrefa: .9, tziltzal: .8, knock: .9, water: .55, splash: .5, whoosh: .7, hiss: .75, halil: .6, am: .75, aniya: .8, tzon: .5, shor: .4, keves1: .3, keves2: .3, keves3: .3 };
const BUF = {}, WAIT = {}; let live = [];
// הצלילים הקצרים ארוזים בשני קבצים, כדי לחסוך עשרות בקשות
const PK = {}, bin = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }); let PI; const PV = 'e4212b90';
const pack = n => (PI ||= fetch('audio/sfx/pack.json?v=' + PV).then(r => r.json())).then(I => I[n] && (PK[I[n][0]] ||= bin('audio/sfx/pack-' + I[n][0] + '.mp3?v=' + PV)).then(b => b.slice(I[n][1], I[n][1] + I[n][2])));
const raw = n => window.OFFLINE ? new Promise((r, j) => { const s = document.createElement('script'); (window.__AU ||= {})[n] = b => { const t = atob(b), a = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); s.remove(); r(a.buffer); }; s.src = 'kvatzim/sfx/' + n + '.js'; s.onerror = j; document.head.append(s); }) : pack(n).then(b => b || bin('audio/sfx/' + n + '.mp3'));
const get = n => WAIT[n] ||= raw(n).then(a => X.decodeAudioData(a)).then(b => BUF[n] = b).catch(() => null);
const preload = () => Object.keys(FILES).reduce((p, n) => p.then(() => get(n)), Promise.resolve());
function shot(n, v = VOL[n] || .6, t0 = 0, pan = 0, r = 1) { const b = BUF[n]; if (!b) return false; const s = X.createBufferSource(), g = X.createGain(); s.buffer = b; s.playbackRate.value = r; g.gain.value = v; let e = s.connect(g); if (pan && X.createStereoPanner) { const p = X.createStereoPanner(); p.pan.value = pan; e = e.connect(p); } e.connect(out); s.start(now() + t0); live.push(g); s.onended = () => { live = live.filter(x => x !== g); }; return true; }
const SYN = { ...FXS };
for (const n of ['tekiah', 'teruah', 'tatat', 'shofar', 'magrefa', 'tziltzal', 'gate', 'knock', 'water', 'whoosh', 'hiss', 'halil', 'am']) FXS[n] = (t0 = 0, ...a) => { if (typeof t0 !== 'number') t0 = 0; if (!shot(n, undefined, t0)) { get(n); SYN[n](t0, ...a); } };
FXS.splash = () => shot('splash') || SYN.water(); FXS.aniya = () => shot('aniya') || SYN.am(); FXS.tzon = () => shot('tzon'); FXS.shor = () => shot('shor');
FXS.shofarrh = () => { FXS.shofar(0); FXS.tekiah(0); }; FXS.taanit = () => { FXS.tekiah(0); FXS.shofar(.1); };
// מוזיקה: רגועה, שמחה, או המון עונה הללויה
let mus = null, want = ''; const MLEN = {'music-sade': 51.84, 'music-layla': 57.12, 'music-har': 57.6, 'music-shuk': 39.68};
export function music(kind) { const k = !kind || !on ? '' : kind === true ? 'calm' : kind; if (k === want && (mus || !k)) return; want = k; if (mus) { const m = mus; mus = null; m.g.gain.setTargetAtTime(0, now(), .5); m.s.stop(now() + 2.5); } lyreSyn(false); if (!k) return; const f = k === 'hallel' ? 'hallel' : 'music-' + k, go = b => { if (want !== k || mus || !on) return; if (!b) return lyreSyn(true); const s = X.createBufferSource(), g = X.createGain(); s.buffer = b; s.loop = true; s.loopStart = .03; s.loopEnd = MLEN[f] ? Math.min(b.duration, MLEN[f] + .03) : b.duration - .03; g.gain.value = 0; g.gain.setTargetAtTime(k === 'hallel' ? .6 : k === 'fest' ? .42 : .5, now(), .7); s.connect(g).connect(out); s.start(now(), .03); mus = { s, g }; }; BUF[f] ? go(BUF[f]) : get(f).then(go); }
// ניגון גיבוי, מאולתר בקוד
let lyre = null; function lyreSyn(play) { clearInterval(lyre); lyre = null; if (!play || !on) return; const S = [146.8, 164.8, 174.6, 196, 220, 233.1, 261.6, 293.7, 329.6, 349.2, 392, 440]; let k = 5, n = 0, t = now() + .1; const go = () => { while (t < now() + 1.2) { const bar = n % 8; k = Math.max(3, Math.min(11, k + [-2, -1, -1, 0, 1, 1, 2][R() * 7 | 0])); if (bar === 7) k = [4, 7][R() * 2 | 0]; string(S[k], t, .17); if (bar % 4 === 0) { string(S[0], t, .2); string(S[4], t + .03, .1); } if (bar % 4 === 2) string(S[k - 2], t + .02, .08); if (R() < .3 && bar !== 7) string(S[Math.min(11, k + 1)], t + .21, .1); t += bar === 7 ? .84 : .42; n++; } }; go(); lyre = setInterval(go, 400); }
// רקע: רוח, קהל רחוק, אש המזבח. קולות צאן באים מצד לשכת הטלאים, רק ביום
function ambient() { if (amb) return; const g = X.createGain(); g.connect(out); const mk = v => { const k = X.createGain(); k.gain.value = v; k.connect(g); return k; }; amb = { wind: mk(0), crowd: mk(0), fire: mk(0), near: 0, day: 1, sheep: 0 };
  const loop = (n, k, alt) => get(n).then(b => { if (!b) return alt(k); const s = X.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .03; s.loopEnd = b.duration - .03; s.connect(k); s.start(now(), .03 + R() * (b.duration - 1)); });
  loop('amb-wind', amb.wind, k => src(noise(6, true), filt('lowpass', 260, .6, k), now(), true)); loop('amb-crowd', amb.crowd, k => src(noise(7), filt('bandpass', 520, 1.1, mk(0)), now(), true, .8)); loop('amb-fire', amb.fire, k => src(noise(5, true), filt('lowpass', 520, .5, k), now(), true)); amb.wind.gain.setTargetAtTime(.3, now(), 1.5);
  setInterval(() => { if (!on || scn || document.hidden || amb.day < .4 || R() > .3 || amb.sheep < .05) return; shot('keves' + (1 + (R() * 3 | 0)), .34 * amb.sheep * (.5 + R() * .5), 0, R() * 1.4 - .7, .9 + R() * .2); }, 4200); }
// אווירה של מקום אחר (משחקים): מחליפה את רקע המקדש. l = { שם: עוצמה }
let scn = null; const SCN = {}; function scene(l) { if (!X || !on) { scn = l; return; } scn = l; for (const n in SCN) if (!l?.[n]) SCN[n].g.gain.setTargetAtTime(0, now(), .6); for (const n in l || {}) { if (SCN[n]) { SCN[n].g.gain.setTargetAtTime(l[n], now(), .5); continue; } const g = X.createGain(); g.gain.value = 0; g.connect(out); SCN[n] = { g }; get(n).then(b => { if (!b) return; const s = X.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .04; s.loopEnd = b.duration - .04; s.connect(g); s.start(); g.gain.setTargetAtTime(scn?.[n] || 0, now(), .9); }); } if (l && amb) for (const k of ['wind', 'crowd', 'fire']) amb[k].gain.setTargetAtTime(0, now(), .4); }
export const sound = {
  scene,
  // צליל אחד עם עוצמה, צד וגובה, למשחקים
  hit(n, v = .7, pan = 0, r = 1) { if (!on || !X) return; if (!shot(n, v, 0, pan, r)) get(n).then(() => 0); }, ready(l) { return on && X ? Promise.all(l.map(get)) : Promise.resolve(); },
  get on() { return on; },
  // זרם הקול לסרטון
  tap() { if (!X) return null; if (!tapD) { tapD = X.createMediaStreamDestination(); mixer.connect(tapD); } return tapD.stream; },
  async set(v) { on = v; if (v) { await init(); ambient(); preload(); } if (X) out.gain.setTargetAtTime(v ? .9 : 0, now(), .12); if (!v) music(false); },
  warm(l) { if (on && X) l.forEach(n => /^v-/.test(n) && get(n)); },
  play(n) { if (on && X && /^v-/.test(n)) { if (!shot(n, .95)) get(n).then(() => shot(n, .95)); return; } if (on && X) try { FXS[n]?.(); } catch (e) { console.warn(e); } },
  // מרחק המצלמה מן המזבח ומעזרת הנשים קובע את עוצמת הרקע
  listen(p, day) { if (!on || !amb || scn) return; const t = now(), d = Math.hypot(p.x - 152, p.y - 25, p.z - 77), n = Math.max(0, 1 - d / 95) ** 2, s = Math.max(0, 1 - Math.hypot(p.x - 150, p.y - 18, p.z - 40) / 120) ** 2; amb.near = n; amb.day = day; amb.sheep = s; amb.fire.gain.setTargetAtTime(n * .85, t, .4); amb.wind.gain.setTargetAtTime(.16 + .3 * Math.min(1, Math.max(0, p.y - 20) / 160), t, .8); amb.crowd.gain.setTargetAtTime(day * .34 * Math.max(.08, 1 - Math.hypot(p.x - 260, p.y - 8, p.z - 80) / 260), t, .5); },
};

// ---------- קריינות ----------
const MALE = /asaf|avri|אסף|אברי|\bmale\b|גבר/i, S = window.speechSynthesis; let REC = {}, el = null, tok = 0; const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
fetch('audio/index.json').then(r => r.ok ? r.json() : {}).then(j => REC = j || {}).catch(() => {});
export const narrator = {
  on: store.get('narr') !== '0', rate: 1,
  voices() { return (S?.getVoices() || []).filter(v => /^(he|iw)/i.test(v.lang)); },
  // כברירת מחדל נבחר רק קול הידוע כקול גבר; קול אחר – לפי בחירת המשתמש
  voice() { const l = this.voices(), n = store.get('voice'); return l.find(v => v.name === n) || l.find(v => MALE.test(v.name)) || null; },
  choose(n) { store.set('voice', n); }, toggle(v) { this.on = v; store.set('narr', v ? '1' : '0'); if (!v) this.stop(); },
  // אורך ההקלטה בשניות, אם ידוע
  dur(id) { return this.on && REC[id]?.d ? REC[id].d / this.rate : 0; },
  has(id) { return !!REC[id] || !!this.voice(); },
  stop() { tok++; S?.cancel(); if (el) { el.pause(); el = null; } },
  pause(v) { if (el) { el.wait = v; v ? el.pause() : el.src && el.play().catch(() => {}); } else if (S) v ? S.pause() : S.resume(); },
  // מחזיר הבטחה שמסתיימת בסוף הקריאה
  say(id, text) { this.stop(); const my = tok; if (!this.on) return Promise.resolve(); return new Promise(res => { const end = () => my === tok && res(); if (REC[id]) { const a = el = new Audio(), u = 'audio/' + (REC[id].f || REC[id]); a.playbackRate = a.defaultPlaybackRate = this.rate; if (tapD && X) try { const n = X.createMediaElementSource(el); n.connect(X.destination); n.connect(tapD); } catch {} const free = () => { if (a.src.startsWith('blob:')) URL.revokeObjectURL(a.src); end(); }; a.onended = a.onerror = free;
    // יש סביבות שחוסמות ניגון ישיר של קובץ, ולכן מורידים אותו קודם ומנגנים מן הזיכרון
    const go = s => { if (my !== tok) { if (s.startsWith('blob:')) URL.revokeObjectURL(s); return; } a.src = s; if (!a.wait) a.play().catch(e => { if (e.name !== 'AbortError') { console.warn('narr', e.name); free(); } }); };
    if (window.OFFLINE) go(u); else fetch(u).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => go(URL.createObjectURL(REC[id].n ? b.slice(REC[id].o, REC[id].o + REC[id].n, 'audio/mpeg') : b))).catch(() => go(u)); return; } const v = this.voice(); if (!v) return res(); const u = new SpeechSynthesisUtterance(text.replace(/ה׳/g, 'השם').replace(/["״׳]/g, '')); u.voice = v; u.lang = v.lang; u.rate = .95 * this.rate; u.onend = u.onerror = end; setTimeout(() => my === tok && S.speak(u), 60); setTimeout(end, 4000 + text.length * 130); }); },
};
