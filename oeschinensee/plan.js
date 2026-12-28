// What the lake, the sun and the gondola do on a day. Times are minutes of Swiss time
import { sun, zone, nth } from './sun.js?my7ruxoh';
let LIGHT, WARM, ICE; export const use = (l, w, i) => { LIGHT = l; WARM = w; ICE = i };
const m = t => { const [a, b] = t.split(':'); return +a * 60 + +b }, days = (a, b) => (Date.parse(b) - Date.parse(a)) / 864e5;
export const LAST = '2027-12-31';
// gondola Kandersteg to Oeschinensee, from the timetable on oeschinensee.ch. 0 means closed
export const LIFT = [['2026-12-05', '2027-03-07', '9:00', '17:00'], ['2027-03-08', '2027-04-23', 0], ['2027-04-24', '2027-09-19', '8:30', '18:00'], ['2027-09-20', '2027-11-07', '8:30', '17:00']];
export function lift(iso) { const r = LIFT.find(r => iso >= r[0] && iso <= r[1]); if (!r) return { unknown: true }; return r[2] ? { a: m(r[2]), b: m(r[3]) } : { shut: true, from: r[0], again: '2027-04-24' } }
// return ticket. The fares for summer 2027 are not out yet, those of 2026 stand in for them
export function fare(iso) { if (iso <= '2027-03-07') return { full: 33, half: 16.5 }; const d = iso.slice(5); return d >= '06-15' && d <= '09-21' ? { full: 40, half: 22.5, old: true } : { full: 36, half: 18.5, old: true } }
// how much of the lake is in the sun, in percent. 48 days of the year, every ten minutes from 4:00 to 20:00 world time
const row = (n, u) => { const q = ((n - 1) / 365.2425 * 48 + 48) % 48, a = Math.floor(q), f = q - a, t = (u - 4) * 6; if (t < 0 || t >= 96) return 0; const i = Math.floor(t), g = t - i, r = k => { const z = LIGHT.lake[k % 48]; return z[i] * (1 - g) + z[i + 1] * g }; return r(a) * (1 - f) + r(a + 1) * f };
export const share = (d, min) => row(d.n, min / 60 - d.z);
// when a place has sun. Short gaps behind a summit are left out
const ring = (S, a) => { const i = Math.floor(a) % 360, f = a - Math.floor(a); return (S[i] * (1 - f) + S[(i + 1) % 360] * f) / 10 };
function spans(ok, step = 1) { const o = []; for (let t = 240; t <= 1320; t += step) if (ok(t)) { const e = o[o.length - 1]; if (e && t - e[1] <= 25) e[1] = t; else o.push([t, t]) } return o.filter(e => e[1] - e[0] >= 10) }
const memo = {}, five = v => Math.round(v / 5) * 5;
export function day(iso) { if (memo[iso]) return memo[iso]; const n = nth(iso), z = zone(iso), d = { n, z, iso }, L = spans(t => share(d, t) >= 8, 2); let top = 0, best = 720; for (let t = 240; t < 1320; t += 10) { const v = share(d, t); if (v > top + .5) { top = v; best = t } } let up = null, dn = null; for (let t = 240; t < 1320; t += 2) if (sun(n, t / 60 - z)[0] > -.3) { up ??= t; dn = t } if (top < 8) best = five(dn - 62); return memo[iso] = { ...d, lake: L.length ? [five(L[0][0]), five(L[L.length - 1][1])] : null, top, best, up, dn } }
export function stand(k, iso) { const S = LIGHT.ring[k]; if (!S) return null; const id = k + iso; if (memo[id]) return memo[id]; const d = day(iso); return memo[id] = spans(t => { const [e, a] = sun(d.n, t / 60 - d.z); return e + .27 > ring(S, a) }).map(s => s.map(five)) }
// the days of a year without any sun at a place, or on the lake
export function dark(k) { let a = null, b = null, c = 0; for (let t = Date.UTC(2026, 6, 1); t < Date.UTC(2027, 5, 1); t += 864e5) { const iso = new Date(t).toISOString().slice(0, 10), no = k ? !stand(k, iso).length : !day(iso).lake; if (no) { a ??= iso; b = iso; c++ } } return a && { a, b, n: c } }
// the usual water temperature of the day, in whole degrees
export const water = iso => Math.max(1, Math.round(WARM[Math.min(365, nth(iso) - 1)]));
// in how many of the last ten winters there was ice over the whole lake on this day. Days between two clear pictures do not count
export function ice(iso) { const mo = +iso.slice(5, 7); if (mo > 5 && mo < 12) return { yes: 0, of: 10, part: 0 }; let yes = 0, of = 0; for (const y in ICE.ice) { const [open, shut, last, free] = ICE.ice[y], d = `${+y + (mo === 12 ? 0 : 1)}${iso.slice(4)}`; if (d >= shut && d <= last) { yes++; of++ } else if (open && d <= open || free && d >= free) of++ } return { yes, of, part: of ? yes / of : .5 } }
export const winters = () => Object.entries(ICE.ice).map(([y, [, a, b]]) => ({ y: +y, a: days(`${y}-12-01`, a), b: days(`${y}-12-01`, b), ai: a, bi: b })), photos = () => ICE.photo;
// --- for the picture. Values for the middle of each month, everything between flows
const flow = (T, iso) => { const q = (nth(iso) - 15.5) / 30.42, a = Math.floor(q), f = q - a, A = T[(a + 12) % 12], B = T[(a + 13) % 12]; return Array.isArray(A) ? A.map((v, i) => v * (1 - f) + B[i] * f) : A * (1 - f) + B * f };
const SNOW = [1150, 1050, 1300, 1700, 2150, 2600, 3300, 3400, 3200, 2600, 1950, 1350];
// the colour of the open water by month, taken from the satellite pictures, then made brighter and clearer
const DEEP = [[.002, .040, .085], [.002, .040, .085], [.003, .052, .098], [.006, .105, .155], [.010, .172, .215], [.018, .235, .240], [.012, .182, .214], [.013, .188, .210], [.006, .128, .166], [.006, .102, .150], [.002, .052, .104], [.002, .040, .085]];
// how brown the grass is
const DULL = [.95, .95, .95, .75, .25, 0, 0, 0, .12, .5, .85, .95];
export const dull = iso => flow(DULL, iso), snowline = iso => flow(SNOW, iso), deep = iso => flow(DEEP, iso), frozen = iso => ice(iso).part >= .5 ? 1 : 0;
