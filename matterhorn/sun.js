// Where the sun stands, and when it reaches the Matterhorn. SKY is the skyline seen from the summit, one number for every degree, worked out from the land heights of swisstopo
const R = Math.PI / 180, LAT = 45.976, LON = 7.659;
// day of the year (1 January = 1) and hours in world time give height above the flat horizon and direction, in degrees. The air bends the light and lifts a low sun, more so for a high top
export function sun(day, ut) { const g = 2 * Math.PI / 365.2425 * (day - 1 + (ut - 12) / 24), dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g), eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g)), H = (ut * 15 + LON + eq / 4 - 180) * R, la = LAT * R, z = Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(H), x = -Math.cos(dec) * Math.sin(H), y = Math.cos(la) * Math.sin(dec) - Math.sin(la) * Math.cos(dec) * Math.cos(H); let e = Math.asin(z) / R; if (e > -4) { const q = Math.max(e, -.6); e += .85 * 1.02 / 60 / Math.tan((q + 10.3 / (q + 5.11)) * R) } return [e, (Math.atan2(x, y) / R + 360) % 360] }
const ring = (S, a) => { const i = Math.floor(a) % 360, f = a - Math.floor(a); return (S[i] * (1 - f) + S[(i + 1) % 360] * f) / 10 };
export const seen = (S, day, ut) => { const [e, a] = sun(day, ut); return e + .2 > ring(S, a) };
// first and last minute with sun, in hours of world time
export function edge(S, day) { let a = null, b = null; for (let m = 150; m < 1260; m++) if (seen(S, day, m / 60)) { if (a === null) a = m; b = m } return a === null ? null : [a / 60, b / 60] }
// hours to add to world time in Switzerland on a day such as 2027-06-15
export const zone = iso => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', hour: 'numeric', hourCycle: 'h23' }).format(new Date(iso + 'T12:00Z')); return +p - 12 };
export const nth = iso => Math.round((Date.parse(iso + 'T00:00Z') - Date.UTC(+iso.slice(0, 4), 0, 0)) / 864e5);
// how much of the mountain is in the sun, seen from one place, in percent. L is a table of 24 days and 103 times
export function part(L, day, ut) { const m = ((day - 8) / 365 * 24 + 24) % 24, a = Math.floor(m), f = m - a, t = (ut - 3) * 6; if (t < 0 || t > 102) return 0; const i = Math.min(101, Math.floor(t)), g = t - i, r = q => { const z = L[q % 24]; return z[i] * (1 - g) + z[i + 1] * g }; return r(a) * (1 - f) + r(a + 1) * f }
