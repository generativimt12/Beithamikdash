// הדר: שם הדף בלשונית, קווי זהב שנמשכים כשמגיעים אליהם, אור שנע עם הסמן, ומעבר רך בין דפי הטקסט
const B = document.body, calm = matchMedia('(prefers-reduced-motion:reduce)'), fine = matchMedia('(pointer:fine)');
const H2 = '.hh h2,.band>h2,.two>*>h2,.hrw h2,.mfs h2,.feat h2,.hbar h2', NUM = '.meas dd,.sum b,.lst dd';
// ---------- שם הדף ----------
const BASE = 'היכל הדעת', shown = s => [...document.querySelectorAll(s)].find(e => e.offsetParent !== null && e.textContent.trim());
const name = () => { const v = B.dataset.view; if (B.classList.contains('playing')) return shown('#play .now small')?.textContent.split(',')[0]; if (v === 'home') return ''; if (v === 'model') return shown('#panel h1,#panel h2')?.textContent || 'המודל'; return shown(`#v-${v} h1`)?.textContent; };
let last = ''; function title() { const n = (name() || '').replace(/\s+/g, ' ').trim(), t = n && n !== BASE ? `${n} | ${BASE}` : `${BASE}: בית המקדש והר הבית`; if (t !== last) document.title = last = t; }
// ---------- תנועה ----------
let io = null; const seen = new WeakSet();
function count(e) { const n = e.firstChild; if (!n || n.nodeType !== 3 || !/^\s*\d{2,4}\s*$/.test(n.data)) return; const N = +n.data, t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 1100); n.data = Math.round(N * (1 - (1 - k) ** 3)); if (k < 1 && e.isConnected) requestAnimationFrame(f); else n.data = N; }; requestAnimationFrame(f); }
function scan() { if (!io) return; for (const e of document.querySelectorAll(H2 + ',' + NUM)) if (!seen.has(e)) { seen.add(e); io.observe(e); } }
// ---------- קיפול בטלפון: כותרת שנפתחת בלחיצה, ורשימה ארוכה שמתחילה בקצרה ----------
const mob = matchMedia('(max-width:820px)');
function unit(head, bodies, n) { if (!head || head.dataset.kp || !bodies.length) return; head.dataset.kp = 1; const b = document.createElement('button'); b.type = 'button'; b.className = 'kpb'; b.setAttribute('aria-expanded', 'false'); b.append(...head.childNodes); if (n) { const s = document.createElement('small'); s.textContent = n; b.append(s); } head.append(b); bodies.forEach(x => x.classList.add('kp')); b.onclick = () => { const o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); bodies.forEach(x => x.classList.toggle('kp', !o)); }; }
function groups(box, sel) { if (!box || box.querySelector('.kpb')) return; const H = [...box.querySelectorAll(':scope>' + sel)]; if (H.length < 3) return; for (const h of H) { const l = []; for (let e = h.nextElementSibling; e && !e.matches(sel); e = e.nextElementSibling) l.push(e); unit(h, l, l.length > 1 ? l.length : l[0]?.children.length); } }
function short(list, keep, words) { if (!list || list.dataset.kp || list.children.length < 9) return; list.dataset.kp = 1; const l = [...list.children], hide = l.filter((e, i) => !keep(e, i, l)); if (hide.length < 3) return; hide.forEach(e => e.classList.add('kp')); const b = document.createElement('button'); b.type = 'button'; b.className = 'btn alt kpm'; b.textContent = words(hide.length); b.onclick = () => { hide.forEach(e => e.classList.remove('kp')); b.remove(); }; list.after(b); }
function fold() { if (!mob.matches) return; const q = document.querySelector('#v-encyclopedia .search'); if (!q?.value.trim()) groups(document.querySelector('#encidx'), 'h3'); groups(document.querySelector('#igr'), 'h3'); for (const s of document.querySelectorAll('#l-seder .sdr')) unit(s.querySelector('h3'), [s.querySelector('.mas')], s.querySelector('.mas').children.length); short(document.querySelector('#sgl'), (e, i) => i < 6, n => `עוד ${n} סוגיות`); short(document.querySelector('#t-day .tl'), (e, i, l) => { const k = l.findIndex(x => x.classList.contains('now')), c = k < 0 ? 0 : k; return i >= c - 1 && i < c + 5; }, n => `כל סדר היום: עוד ${n} עבודות`); }
let due = 0; const later = () => { if (due) return; due = setTimeout(() => { due = 0; fold(); scan(); title(); }, 90); };
export function hadar() {
  if (!calm.matches && 'IntersectionObserver' in window) { document.documentElement.classList.add('tnua'); io = new IntersectionObserver(l => { for (const x of l) if (x.isIntersecting) { io.unobserve(x.target); x.target.classList.add('nir'); if (x.target.matches(NUM)) count(x.target); } }, { rootMargin: '0px 0px -8% 0px' }); }
  new MutationObserver(later).observe(document.querySelector('main'), { childList: true, subtree: true }); new MutationObserver(later).observe(B, { attributes: true, attributeFilter: ['data-view', 'class'] });
  const hd = document.querySelector('header'); addEventListener('hashchange', () => { later(); if (calm.matches) return; hd.classList.remove('or'); void hd.offsetWidth; hd.classList.add('or'); });
  // האור על התבליט הולך אחר הסמן
  if (fine.matches && !calm.matches) { let el = null, x = 0, q = 0; addEventListener('pointermove', e => { const h = e.target.closest?.('.head,.ohead,.hrh'); if (!h) return; el = h; x = e.clientX; q ||= requestAnimationFrame(() => { q = 0; const r = el.getBoundingClientRect(); el.style.setProperty('--gx', (130 - 160 * (x - r.left) / r.width).toFixed(1) + '%'); el.classList.add('zaz'); }); }, { passive: true }); }
  later();
}
// מעבר רך, רק בין דפים שאין בהם מודל
const FLAT = /^(today|encyclopedia|about|hagaha|learn|shiurim|oleh|mechkar|melamdim|har|arnak|mischakim)(-|$)/;
export const smooth = (go, ok) => { if (!ok || calm.matches || !document.startViewTransition || document.hidden || !FLAT.test(B.dataset.view) || !FLAT.test(location.hash.slice(1))) return go(); try { const t = document.startViewTransition(go); t.ready.catch(() => {}); t.finished.catch(() => {}); } catch { go(); } };
