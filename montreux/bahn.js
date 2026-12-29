// the line of the cog railway: a place, a direction and a slope for every metre between Montreux and Rochers-de-Naye
const mix = (a, b, t) => a + (b - a) * t, cl = (v, a, b) => Math.max(a, Math.min(b, v));
export class Bahn {
  constructor(J) { const n = this.n = J.p.length / 3, P = this.P = new Float64Array(J.p.length); let a = [0, 0, 0]; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { a[j] += J.p[i * 3 + j]; P[i * 3 + j] = a[j] / 10 } this.d = J.step; this.len = (n - 1) * J.step; this.K = new Uint8Array(n); for (const [k, i, j] of J.k) this.K.fill({ 200: 1, 400: 2, 800: 3 }[k] || 0, i, j + 1); this.runs = J.k; this.stops = J.stops }
  // place on a smooth curve through the points
  at(s) { const t = cl(s / this.d, 0, this.n - 1.0001), i = t | 0, f = t - i, P = this.P, g = (k, j) => P[cl(k, 0, this.n - 1) * 3 + j], c = j => { const a = g(i - 1, j), b = g(i, j), e = g(i + 1, j), d = g(i + 2, j); return b + .5 * f * (e - a + f * (2 * a - 5 * b + 4 * e - d + f * (3 * (b - e) + d - a))) }; return [c(0), c(1), c(2)] }
  head(s, w = 4) { const a = this.at(Math.max(0, s - w)), b = this.at(Math.min(this.len, s + w)); return Math.atan2(b[0] - a[0], b[1] - a[1]) }
  rise(s, w = 6) { const a = this.at(Math.max(0, s - w)), b = this.at(Math.min(this.len, s + w)); return Math.atan2(b[2] - a[2], Math.hypot(b[0] - a[0], b[1] - a[1]) || 1) }
  kind(s) { return this.K[cl(Math.round(s / this.d), 0, this.n - 1)] }
  // the metre at which the train is this high above the sea
  metre(z) { let a = 0, b = this.n - 1; while (b - a > 1) { const m = (a + b) >> 1; this.P[m * 3 + 2] < z ? a = m : b = m } const u = this.P[a * 3 + 2], v = this.P[b * 3 + 2]; return (a + cl((z - u) / (v - u || 1), 0, 1)) * this.d }
  // how far the tunnel around this metre goes, or null
  tunnel(s) { const i = Math.round(s / this.d), r = this.runs.find(q => q[0] === 800 && i >= q[1] && i <= q[2]); return r ? [r[1] * this.d, r[2] * this.d] : null }
  frame(s) { const p = this.at(s), h = this.head(s); return { x: p[0], y: p[1], z: p[2], s: Math.sin(h), c: Math.cos(h), h } } }
// l metres to the right of the rail in the middle, u above it, w ahead
export const seit = (f, l, u, w = 0) => [f.x + f.c * l + f.s * w, f.y - f.s * l + f.c * w, f.z + u];
