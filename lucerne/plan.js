// the walk: which sights fit into the time you have, when you get there, what is open and what it costs
import { sunset } from './sun.js?my7kmxlk';
let W = {}; export const use = w => { W = w };
export const NOON = [15, 46, 74, 105, 135, 166, 196, 227, 258, 288, 319, 349];
const warm = m => m >= 4 && m <= 10;
// in and out are the places where the walk comes and goes, at is the sign in the picture, cam how one looks at it
export const S = {
  kkl: { in: 'kkl', stay: 10, dry: 1, at: [105, -455, 27], cam: [75, -430, 12, 380, 13, 205, .16] },
  rosengart: { in: 'rosengart', stay: 60, dry: 1, chf: 20, open: m => m <= 3 ? [720, 1020] : m <= 10 ? [600, 1080] : [660, 1020], at: [-287, -583, 24], cam: [-280, -575, 8, 230, 34, 205] },
  jesuit: { in: 'jesuit', stay: 10, dry: 1, open: () => [390, 1110], at: [-458, -492, 48], cam: [-455, -485, 16, 260, 17, 172] },
  bridge: { in: 'bridge', out: 'chapel', stay: 15, dry: 1, at: [-293, -398, 38], cam: [-286, -372, 8, 320, 19, 32] },
  squares: { in: 'kornmarkt', out: 'weinmarkt', stay: 20, at: [-440, -300, 26], cam: [-440, -290, 8, 260, 44, 335] },
  spreuer: { in: 'muhle', stay: 10, dry: 1, at: [-700, -322, 14], cam: [-705, -325, 4, 250, 26, 325] },
  musegg: { in: 'musegg', stay: 35, shut: 15, open: m => warm(m) ? [480, 1140] : null, at: [-610, -93, 50], cam: [-560, -110, 22, 235, 17, 205, .04] },
  lion: { in: 'lion', stay: 10, dry: 1, at: [-31, 397, 26], cam: [-34, 393, 13, 78, 13, 42, .04] },
  glacier: { in: 'glacier', stay: 60, dry: 1, chf: 24, open: m => warm(m) ? [600, 1080] : [600, 1020], at: [-46, 482, 40], cam: [-62, 462, 16, 230, 30, 338] },
  bourbaki: { in: 'bourbaki', stay: 45, dry: 1, chf: 15, open: m => warm(m) ? [600, 1080] : [600, 1020], at: [-6, 238, 36], cam: [-10, 232, 12, 230, 32, 20] },
  hof: { in: 'hof', stay: 15, dry: 1, at: [205, 88, 74], cam: [205, 82, 28, 330, 13, 38] },
  quay: { in: 'quay', stay: 15, at: [262, -40, 14], cam: [235, -75, 10, 420, 12, 238] },
  boat: { in: 'boats', stay: 150, dry: 1, chf: 33.5, from: 1, at: [-5, -372, 12], cam: [330, -300, 6, 330, 9, 122, .12] }
};
const ROW = ['kkl', 'jesuit', 'bridge', 'squares', 'spreuer', 'musegg', 'lion', 'glacier', 'bourbaki', 'hof', 'quay'], WANT = ['bridge', 'lion', 'squares', 'kkl', 'jesuit', 'quay', 'hof', 'musegg', 'spreuer', 'glacier', 'boat', 'bourbaki', 'rosengart'], WET = new Set(['squares', 'musegg', 'quay']);
// boats to Beckenried and back, minutes of the day, by month
const BOATS = m => { const h = m >= 6 && m <= 8 ? [9, 10, 11, 12, 13, 14, 15, 16, 17, 19] : m === 5 || m === 9 || m === 10 ? [10, 11, 12, 13, 14, 15] : [9, 14, 15, 16]; return h.map(x => x * 60 + 12) };
const kept = {}; export const way = (a, b) => kept[a + b] || (kept[a + b] = make(a, b)); const make = (a, b) => { const f = W[a + '>' + b], r = f || W[b + '>' + a]; if (!r) return { m: 0, up: 0, p: [] }; const p = []; let x = 0, y = 0; for (let i = 0; i < r[3].length; i += 2) { x += r[3][i]; y += r[3][i + 1]; p.push([x, y]) } return f ? { m: r[0], up: r[1], p } : { m: r[0], up: r[2], p: p.reverse() } };
const minutes = w => Math.max(1, Math.round(w.m / 75 + w.up / 10));
function go(L, o) {
  const out = []; let t = o.start, at = 'station', m = 0, chf = 0, ate = o.len < 330;
  for (const id of L) {
    const s = S[id], w = way(at, s.in); let q = t + minutes(w), stay = s.stay, shut = false, wait = 0; const h = s.open && s.open(o.month);
    if (id === 'boat') { const b = BOATS(o.month).find(x => x >= q); if (!b || b - q > 50) return null; wait = b - q }
    else if (s.open) { if (!h) { shut = true; stay = s.shut } else { if (q < h[0]) { if (h[0] - q > 20) return null; wait = h[0] - q } if (q + wait + Math.min(stay, 40) > h[1]) { if (s.shut) { shut = true; stay = s.shut; wait = 0 } else return null } } }
    out.push({ id, w, min: minutes(w), come: q, arr: q + wait, wait, stay, go: q + wait + stay, shut, h }); m += w.m; chf += s.chf || 0; t = q + wait + stay;
    if (s.out) m += way(s.in, s.out).m; at = s.out || s.in; if (!ate && t >= 690 && t < 870) { ate = true; out[out.length - 1].lunch = 60; t += 60 }
  }
  const w = way(at, 'station'), b = minutes(w); return { L: out, home: { w, min: b }, end: t + b, m: m + w.m, chf };
}
export function plan(o) {
  let best = null, have = []; const fits = r => r && r.end - o.start <= o.len + 5, tries = (h, id) => { const row = [...h.filter(x => ROW.includes(x)), ...(ROW.includes(id) ? [id] : [])].sort((a, b) => ROW.indexOf(a) - ROW.indexOf(b)), ends = [...h.filter(x => !ROW.includes(x)), ...(ROW.includes(id) ? [] : [id])], T = []; if (!ends.length) return [row]; if (ends.length === 1) T.push([ends[0], ...row], [...row, ends[0]]); else T.push([ends[0], ...row, ends[1]], [ends[1], ...row, ends[0]], [...ends, ...row], [...row, ...ends], [...row, ends[1], ends[0]]); return T };
  for (const id of WANT) { if (o.free && S[id].chf || o.rain && WET.has(id)) continue; const R = tries(have, id).map(L => go(L, o)).filter(fits).sort((a, b) => a.end - b.end); if (R[0]) { best = R[0]; have = best.L.map(x => x.id) } }
  best = best || { L: [], home: { w: way('station', 'station'), min: 0 }, end: o.start, m: 0, chf: 0 }; best.set = Math.round(sunset(NOON[o.month - 1]) * 60); best.dark = Math.max(best.end, best.set + 40); return best;
}
export const LENS = [120, 240, 360, 540], STARTS = [8, 9, 10, 11, 12, 13, 14, 15, 16].map(h => h * 60);
