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
let due = 0; const later = () => { if (due) return; due = setTimeout(() => { due = 0; scan(); title(); }, 90); };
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
