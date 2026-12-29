// גרסת ההיכרות: המודל פתוח לכולם, ושאר חלקי האתר מציגים הודעה עם דרך לפנות. פועל רק כשבדף הראשי מסומן data-heker
// הערך של data-heker הוא רמת התצוגה הגבוהה ביותר שפתוחה, למשל t3
export const ON = document.documentElement.dataset.heker !== undefined, MAX = document.documentElement.dataset.heker || 't5';
const MAIL = '3220950@gmail.com', NM = [[/^(learn|shiurim|perek|shiur)/, 'בית המדרש'], [/^avoda|^live$/, 'התצוגה החיה של סדר העבודה'], [/^tours?$/, 'הסיורים המודרכים'], [/^(mischak|arnak|oleh)/, 'מדור המשחקים'], [/^today$/, 'מנהלת המקדש'], [/^(har|mechkar)/, 'מדור הר הבית והמחקר'], [/^(hayom|street)/, 'ירושלים של היום'], [/^mishkan/, 'המשכן במדבר'], [/^rishon/, 'בית ראשון'], [/^(shlishi|hagra)/, 'הבית השלישי'], [/^melamdim/, 'הערכה למלמדים'], [/^hagaha$/, 'כלי ההגהה'], [/^find$/, 'החיפוש בכל האתר'], [/^quality$/, 'התצוגה הגבוהה והמרבית'], [/^encyclopedia$/, 'האנציקלופדיה']];
const nameOf = k => (NM.find(q => q[0].test(k)) || [0, 'החלק הזה'])[1];
let d = null;
export function tell(k) {
  if (!d) { d = document.createElement('dialog'); d.id = 'shaar'; d.setAttribute('aria-labelledby', 'shaart'); document.body.append(d);
    d.addEventListener('click', async e => { if (e.target === d || e.target.closest('[data-shx]')) return d.close(); const c = e.target.closest('[data-shc]'); if (!c) return; try { await navigator.clipboard.writeText(MAIL); c.textContent = 'הכתובת הועתקה'; } catch { getSelection().selectAllChildren(d.querySelector('.hka a')); c.textContent = 'הכתובת מסומנת, אפשר להעתיק'; } }); }
  d.innerHTML = `<div class="hkb" aria-hidden="true"></div><div class="hki"><h2 id="shaart">${nameOf(k)}</h2><p class="hkl">בגרסה המלאה של היכל הדעת</p><p>המודל כאן פתוח לכולם: אפשר להלך בו, להיכנס אל ההיכל וללחוץ על כל פרט. לקבלת הכלי המלא, עם גישה לכל החלקים, אפשר לפנות אליי:</p><p class="hka"><a href="mailto:${MAIL}?subject=${encodeURIComponent('היכל הדעת: הגרסה המלאה')}" dir="ltr">${MAIL}</a></p><div class="hkr"><button class="hk1" data-shx autofocus>חזרה אל המודל</button><button class="hk2" data-shc>העתקת הכתובת</button></div></div>`;
  if (!d.open) d.showModal();
}
// true: החלק סגור, וההודעה הוצגה
export const shut = k => { if (!ON) return false; tell(k); return true; };
