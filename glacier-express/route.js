// The way of the train: which piece of track, where it is at which minute, and what the windows show there
export const RIDES = [['Zermatt', 'St. Moritz'], ['St. Moritz', 'Zermatt']];
const flip = a => a.slice().reverse();
// L is land.js after open(), or { lines, J } made by the build. S is side.json. At turn the train comes out of Chur the way it went in
export function route(L, S, k) { const m = L.lines.main, J = L.J, n = m.n, len = (n - 1) * 10, back = k === 1; let p = m.p, kind = m.kind, side = S.main, cam = side.cam, stops = J.stops, turn = J.turn;
  if (back) { const q = new Float32Array(p.length); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) q[i * 3 + j] = p[(n - 1 - i) * 3 + j]; p = q; kind = flip(kind); side = { l: side.r.map(flip), r: side.l.map(flip) }; cam = flip(cam); stops = flip(stops).map(s => [s[0], len - s[1]]); turn = len - turn }
  // the two seats: who sits on the left when the ride begins looks out on the right of the train behind Chur
  const c = Math.round(turn / 50), j = (a, b) => a.map((x, i) => x.slice(0, c).concat(b[i].slice(c))); return { k, back, p, n, len, kind, cam, stops, turn, seat: { l: j(side.l, side.r), r: j(side.r, side.l) }, main: s => back ? len - s : s } }
const cr = (a, b, c, d, f) => b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
export function pos(r, s) { const t = Math.max(0, Math.min(r.n - 1.001, s / 10)), i = t | 0, f = t - i, g = (k, j) => r.p[Math.max(0, Math.min(r.n - 1, k)) * 3 + j], c = j => cr(g(i - 1, j), g(i, j), g(i + 1, j), g(i + 2, j), f); return [c(0), c(1), c(2)] }
export const kindAt = (r, s) => r.kind[Math.max(0, Math.min(r.kind.length - 1, Math.round(s / 5)))];
// --- the train: a red engine in front and six cars with glass up to the roof. In Chur another engine takes the other end
export const CAR = 16.4, CARS = 6, LONG = CAR * (CARS + 1), MINE = 2;
export function cars(r, s) { const after = s > r.turn, S = after ? Math.max(s, r.turn + LONG + CAR) : s, o = []; for (let i = 0; i <= CARS; i++) o.push({ kind: i ? 'pano' : 'lok', at: S - CAR / 2 - i * CAR, no: i ? (after ? CARS + 1 - i : i) : 0, back: after }); return o }
export const mine = (r, s) => cars(r, s).find(c => c.no === MINE);
// place and direction of a car on the rails: m has the three directions forward, left and up
export function stand(r, c) { const x = Math.max(5.5, Math.min(r.len - 5.5, c.at)), a = pos(r, x + 5.4), b = pos(r, x - 5.4), f = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], l = Math.hypot(...f); f.forEach((v, i) => f[i] = v / l); const n = Math.hypot(f[0], f[1]), y = [-f[1] / n, f[0] / n, 0], u = [-f[2] * y[1], f[2] * y[0], f[0] * y[1] - f[1] * y[0]]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: (a[2] + b[2]) / 2, m: [...f, ...y, ...u] } }
// --- what a window shows: 0 tunnel, 1 trees and slopes, 2 wide view, 3 lake, 4 glacier
export function sight(r, w, i) { const q = r.seat[w]; if (r.kind[Math.min(r.kind.length - 1, i * 10)] === 8) return 0; return q[1][i] >= 8 ? 3 : q[2][i] >= 5 ? 4 : q[0][i] >= 35 ? 2 : 1 }
// a calmer row for the eye: every piece shows what is there most of 600 metres
export function row(r, w) { const n = r.seat.l[0].length, o = new Uint8Array(n); for (let i = 0; i < n; i++) o[i] = sight(r, w, i); const c = o.slice(); for (let i = 0; i < n; i++) { if (o[i] === 0) continue; const m = [0, 0, 0, 0, 0]; for (let j = Math.max(0, i - 6); j <= Math.min(n - 1, i + 6); j++) m[o[j]]++; m[0] = 0; m[3] *= 1.5; m[4] *= 1.5; c[i] = m.indexOf(Math.max(...m)) } return c }
// the timetable of one train as points [metres, minute it comes, minute it goes, name]. D is days.json, t one ride of it
export function clock(r, D, t) { const o = [], q = t[4]; let last = -1; for (let i = 0; i < q.length; i += 3) { const n = D.stops[q[i]], s = r.stops.find(v => v[0] === n); if (!s || s[1] <= last && o.length) continue; last = s[1]; o.push([s[1], q[i + 1], q[i + 2], n]) } if (o.length && o[0][0] < 400) o[0][0] = 0; const z = o[o.length - 1]; if (z && z[0] > r.len - 400) z[0] = r.len; return o }
export function minute(c, s) { if (s <= c[0][0]) return c[0][2]; for (let i = 1; i < c.length; i++) if (s <= c[i][0]) { const a = c[i - 1], b = c[i]; return a[2] + (b[1] - a[2]) * (s - a[0]) / (b[0] - a[0]) } return c[c.length - 1][1] }
// minutes with a wide view, a lake and a glacier for both seats between a and b, without the stops
export function count(r, c, a = c[0][0], b = c[c.length - 1][0]) { const o = { l: [0, 0, 0], r: [0, 0, 0], dark: 0, all: 0 }, n = r.seat.l[0].length; for (let i = Math.round(a / 50); i + 1 < n && i * 50 < b; i++) { const x = i * 50, m = minute(c, Math.min(r.len, x + 50)) - minute(c, x); let d = m; for (const q of c) if (q[0] > x && q[0] <= x + 50 && q[0] < c[c.length - 1][0]) d -= q[2] - q[1]; d = Math.max(0, d); o.all += d; if (r.kind[i * 10] === 8) o.dark += d; else for (const w of ['l', 'r']) { const q = r.seat[w]; if (q[0][i] >= 35) o[w][0] += d; if (q[1][i] >= 8) o[w][1] += d; if (q[2][i] >= 5) o[w][2] += d } } return o }
// --- days
export function trains(D, iso, k) { const n = Math.round((Date.parse(iso + 'T00:00Z') - Date.parse(D.first + 'T00:00Z')) / 864e5); if (!(n >= 0 && n < D.year.length)) return null; const c = D.year.charCodeAt(n), i = c < 91 ? c - 65 : c - 71; return D.kinds[i][k].map(j => D.rides[j]) }
export const hm = m => `${Math.floor(Math.round(m) / 60)}:${String(Math.round(m) % 60).padStart(2, '0')}`;
