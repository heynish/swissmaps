// the walk: which sights fit into the time you have, when you get there, what is open on that day and what it costs
import { sunset } from './sun.js?my7mt5ew';
let W = {}; export const use = w => { W = w };
export const NOON = [15, 46, 74, 105, 135, 166, 196, 227, 258, 288, 319, 349];
// d is the day of the week, 0 Monday to 6 Sunday
const warm = m => m >= 3 && m <= 10, church = (m, d) => [d === 6 ? 720 : 600, warm(m) ? 1080 : 1020];
// in and out are the places where the walk comes and goes, at is the sign in the picture, cam how one looks at it, k the kind (colour), shut the minutes one stays outside when it is closed
export const S = {
  museum: { k: 'art', in: 'museum', stay: 75, least: 50, dry: 1, chf: 13, open: (m, d) => d === 0 ? null : [600, d === 3 ? 1140 : 1020], at: [-235, 955, 46], cam: [-225, 950, 16, 300, 24, 338] },
  bahnhof: { k: 'way', in: 'bahnhof', stay: 10, at: [-374, 462, 20], cam: [-374, 440, 8, 300, 21, 199, .04] },
  august: { k: 'way', in: 'august', stay: 10, at: [-285, 158, 24], cam: [-285, 156, 8, 170, 36, 78] },
  linden: { k: 'view', in: 'linden', stay: 15, at: [-172, 292, 40], cam: [-172, 280, 18, 250, 20, 262] },
  peter: { k: 'god', in: 'peter', stay: 10, shut: 5, dry: 1, open: (m, d) => d === 6 ? [540, 960] : d === 5 ? [540, 900] : [540, 1080], at: [-192, 83, 76], cam: [-192, 83, 36, 170, 7, 150, .03] },
  frau: { k: 'god', in: 'frau', stay: 25, shut: 5, dry: 1, chf: 5, open: church, at: [-157, -64, 82], cam: [-166, -62, 32, 152, 12, 262, .05] },
  quay: { k: 'view', in: 'buerkli', stay: 10, at: [-172, -470, 12], cam: [-165, -520, 10, 330, 13, 158, .12] },
  boat: { k: 'sea', in: 'pier', stay: 85, dry: 1, chf: 9.4, at: [-158, -560, 14], cam: [-130, -600, 6, 260, 10, 150, .12] },
  opera: { k: 'way', in: 'opera', stay: 10, at: [262, -598, 37], cam: [215, -600, 14, 260, 21, 138] },
  kunst: { k: 'art', in: 'kunst', stay: 90, least: 60, dry: 1, chf: 24, open: (m, d) => d === 0 ? null : [600, d === 3 ? 1200 : 1080], at: [413, 40, 30], cam: [408, 20, 14, 270, 30, 48] },
  gross: { k: 'god', in: 'gross', stay: 20, shut: 5, dry: 1, open: (m, d) => d === 1 ? null : church(m, d), at: [20, -16, 74], cam: [22, -16, 36, 215, 8, 52, .04] },
  nieder: { k: 'way', in: 'nieder', stay: 20, at: [25, 300, 26], cam: [30, 285, 10, 260, 40, 172] },
  eth: { k: 'view', in: 'eth', out: 'central', ride: 6, stay: 15, chf: 1.2, open: (m, d) => [d === 6 ? 540 : d === 5 ? 450 : 390, 1260], soft: 1, at: [262, 716, 62], cam: [232, 712, 40, 300, 18, 82] }
};
const ROW = ['bahnhof', 'august', 'linden', 'peter', 'frau', 'quay', 'boat', 'opera', 'kunst', 'gross', 'nieder', 'eth'], WANT = ['gross', 'linden', 'frau', 'nieder', 'peter', 'august', 'bahnhof', 'quay', 'eth', 'boat', 'opera', 'kunst', 'museum'], WET = new Set(['linden', 'quay', 'opera']);
// short lake cruises from Bürkliplatz, minutes of the day
const BOATS = (m, d) => m >= 4 && m <= 9 ? Array.from({ length: 18 }, (_, i) => 600 + i * 30) : d === 6 ? [660, 690, 750, 810, 840, 900, 960] : [660, 750, 840];
// down from the terrace one takes the Polybahn, that is not walking
const RIDE = { m: 30, up: 0, p: [[220, 721], [204, 724], [40, 690], [24, 700]] };
const kept = {}; export const way = (a, b) => kept[a + b] || (kept[a + b] = make(a, b)); const make = (a, b) => { if (a === 'eth' && b === 'central') return RIDE; const f = W[a + '>' + b], r = f || W[b + '>' + a]; if (!r) return { m: 0, up: 0, p: [] }; const p = []; let x = 0, y = 0; for (let i = 0; i < r[3].length; i += 2) { x += r[3][i]; y += r[3][i + 1]; p.push([x, y]) } return f ? { m: r[0], up: r[1], p } : { m: r[0], up: r[2], p: p.reverse() } };
const minutes = w => Math.max(1, Math.round(w.m / 75 + w.up / 10));
// noon is the earliest time for lunch, a later lunch can save the boat
function go(L, o, noon) {
  const out = []; let t = o.start, at = 'station', m = 0, chf = 0, ate = o.len < 330;
  for (const id of L) {
    const s = S[id], w = way(at, s.in); let q = t + minutes(w), stay = s.stay, shut = 0, wait = 0; const h = s.open && s.open(o.month, o.day);
    if (id === 'boat') { const b = BOATS(o.month, o.day).find(x => x >= q); if (!b || b - q > 60) return null; wait = b - q }
    else if (s.open && !s.soft) { if (!h) shut = 'day'; else if (h[0] - q > 20) shut = 'early'; else { if (q < h[0]) wait = h[0] - q; if (q + wait + Math.min(stay, s.least || 15) > h[1]) { shut = 'late'; wait = 0 } else stay = Math.min(stay, h[1] - q - wait) } if (shut) { if (!s.shut) return null; stay = s.shut } }
    else if (s.soft && (q + stay < h[0] || q + stay > h[1])) return null;
    const c = shut ? 0 : s.chf || 0; out.push({ id, w, min: minutes(w), come: q, arr: q + wait, wait, stay, go: q + wait + stay, shut, h, chf: c }); m += w.m; chf += c; t = q + wait + stay;
    if (s.out) { m += way(s.in, s.out).m; t += s.ride || 0 } at = s.out || s.in; if (!ate && t >= noon && t < 870) { ate = true; out[out.length - 1].lunch = 60; t += 60 }
  }
  const w = way(at, 'station'), b = minutes(w); return { L: out, home: { w, min: b }, end: t + b, m: m + w.m, chf, n: out.reduce((s, x) => s + (x.shut ? .4 : x.id === 'gross' || x.id === 'frau' ? 2 : 1), 0) };
}
export function plan(o) {
  let best = null, have = []; const fits = r => r && r.end - o.start <= o.len + 5, tries = (h, id) => { const row = [...h.filter(x => ROW.includes(x)), ...(ROW.includes(id) ? [id] : [])].sort((a, b) => ROW.indexOf(a) - ROW.indexOf(b)), end = [...h, id].includes('museum'), T = [row]; if (end) return [['museum', ...row], [...row, 'museum']]; T.push([...row].reverse()); return T };
  for (const id of WANT) { if (o.free && S[id].chf || o.rain && WET.has(id)) continue; const R = tries(have, id).flatMap(L => [go(L, o, 690), go(L, o, 750)]).filter(fits).sort((a, b) => b.n - a.n || a.end - b.end); if (R[0] && R[0].n > (best ? best.n : 0)) { best = R[0]; have = best.L.map(x => x.id) } }
  best = best || { L: [], home: { w: way('station', 'station'), min: 0 }, end: o.start, m: 0, chf: 0 }; best.set = Math.round(sunset(NOON[o.month - 1]) * 60); best.dark = Math.max(best.end, best.set + 40); return best;
}
export const LENS = [120, 240, 360, 540], STARTS = [8, 9, 10, 11, 12, 13, 14, 15, 16].map(h => h * 60);
