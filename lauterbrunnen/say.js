// small helpers for words, numbers, days and opening times, used by the pages and by the scripts in the browser
export const M = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'] };
export const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export const num = (v, de) => { v = Math.round(v); return v < 1e4 && v < 1000 ? String(v) : String(v).replace(/\B(?=(\d{3})+$)/g, de ? '’' : ',') };
export const dur = m => { m = Math.max(5, Math.round(m / 5) * 5); const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${String(r).padStart(2, '0')}` : ''}` : `${r} min` };
export const long = (m, de) => { m = Math.max(5, Math.round(m / 5) * 5); const h = Math.floor(m / 60), r = m % 60, A = de ? ['Stunde', 'Stunden', 'Minuten', ' und '] : ['hour', 'hours', 'minutes', ' and ']; return (h ? `${h} ${h > 1 ? A[1] : A[0]}` : '') + (h && r ? A[3] : '') + (r ? `${r} ${A[2]}` : '') };
export const chf = (v, de) => v === 0 ? de ? 'gratis' : 'free' : 'CHF\u00a0' + (v % 1 ? v.toFixed(2) : v);
export const hm = (m, de) => `${Math.floor(m / 60)}${de ? '.' : ':'}${String(m % 60).padStart(2, '0')}`;
export const temp = t => `${t < 0 ? '−' : ''}${Math.abs(Math.round(t))}°`;
// days. The timetable starts on 13 December 2026
const DAY = 864e5, D0 = Date.UTC(2026, 11, 13), CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~';
export const plus = (iso, n) => new Date(Date.parse(iso) + n * DAY).toISOString().slice(0, 10);
export const day = (iso, de) => { const [, m, d] = iso.split('-').map(Number); return de ? `${d}. ${M.de[m - 1]}` : `${d} ${M.en[m - 1]}` };
export const week = (iso, de, l = 'long') => new Date(iso).toLocaleDateString(de ? 'de-CH' : 'en-GB', { weekday: l, timeZone: 'UTC' });
export const now = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(q => [q.type, q.value])); return { iso: `${p.year}-${p.month}-${p.day}`, m: +p.hour * 60 + +p.minute } };
export const wintry = iso => { const [, m, d] = iso.split('-').map(Number); return m < 5 || m === 12 || (m === 11 && d > 14) };
// is the mountain open on a day. null means the timetable does not reach that far
export function open(O, iso) { const i = Math.round((Date.parse(iso) - D0) / DAY), s = O.d; if (i < 0 || i >= s.length) return null; if (s[i] === '.') { let j = i; while (j < s.length && s[j] === '.') j++; return { open: false, next: j < s.length ? plus(iso, j - i) : null } } const [up, last, down, ride, gap] = O.v[CH.indexOf(s[i])]; return { open: true, up, last, down, ride, gap } }
// for every day of the year of the timetable: 1 open, 0 closed
export const year = O => [...O.d].map(c => c === '.' ? 0 : 1);
