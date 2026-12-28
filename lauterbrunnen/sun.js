// where the sun stands and when it clears the mountains around a place
const R = Math.PI / 180;
export const nth = iso => Math.round((Date.parse(iso + 'T00:00Z') - Date.parse(iso.slice(0, 4) + '-01-01T00:00Z')) / 864e5);
const lastSunday = (y, m) => { const d = new Date(Date.UTC(y, m, 31)); return new Date(d - d.getUTCDay() * 864e5).toISOString().slice(0, 10) };
export const zone = iso => iso >= lastSunday(+iso.slice(0, 4), 2) && iso < lastSunday(+iso.slice(0, 4), 9) ? 2 : 1;
// height and direction of the sun over Lauterbrunnen in degrees. hour is the time on the clock
export function sun(iso, hour) { const day = nth(iso), g = 2 * Math.PI / 365 * (day + (hour - 12) / 24), dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g), eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g)), la = 46.59 * R, H = ((hour - zone(iso)) * 15 + 7.91 + eq / 4 - 180) * R, z = Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(H), x = -Math.cos(dec) * Math.sin(H), y = Math.cos(la) * Math.sin(dec) - Math.sin(la) * Math.cos(dec) * Math.cos(H); return [Math.asin(z) / R, (Math.atan2(x, y) / R + 360) % 360] }
// ring: for every degree of the compass how high the mountains stand, in tenths of a degree
export const lit = (ring, iso, hour) => { const [e, a] = sun(iso, hour), i = Math.floor(a), f = a - i; return e + .25 > (ring[i % 360] * (1 - f) + ring[(i + 1) % 360] * f) / 10 };
// [from, to] in minutes of the day. A short shadow of a single peak does not end the sunny time
export function times(ring, iso) { const L = []; let s = null; for (let m = 240; m <= 1320; m += 2) { const v = m < 1320 && lit(ring, iso, m / 60); if (v && s === null) s = m; if (!v && s !== null) { L.push([s, m]); s = null } } const J = []; for (const q of L) { const p = J.at(-1); if (p && q[0] - p[1] <= 14) p[1] = q[1]; else J.push(q) } return J.filter(q => q[1] - q[0] >= 8) }
export const total = L => L.reduce((a, q) => a + q[1] - q[0], 0);
