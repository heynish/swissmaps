// Prices, seasons and the light of a day. Prices for 2027 in Swiss francs, see data/facts.md
import { sun, zone, nth } from './sun.js?my7qa5v6';
export const FARE = { chur: [69, 118], moritz: [35, 60] };
// seat reservation of the Bernina Express: from 24 April to 3 October 2027 it costs more on the whole line
export const seat = (iso, k) => k % 2 ? 32 : iso >= '2027-04-24' && iso <= '2027-10-03' ? 44 : 40;
// card: '' none, half, child, pass (Swiss Travel Pass, GA, Eurail)
export const fare = (k, first, card) => { const f = FARE[k % 2 ? 'moritz' : 'chur'][first ? 1 : 0]; return card === 'pass' ? 0 : card ? f / 2 : f };
export const chf = v => v % 1 ? v.toFixed(2) : String(v);
export const snowline = mo => [900, 900, 1300, 1750, 2200, 2700, 9e3, 9e3, 9e3, 2900, 2100, 1200][mo - 1], ice = mo => mo <= 5 || mo === 12 ? 1 : 0, gold = iso => { const d = iso.slice(5); return d >= '10-01' && d <= '11-12' ? 1 : d > '09-20' && d < '10-01' ? .4 : 0 };
export function day(iso) { const n = nth(iso), z = zone(iso); let a = null, b = null; for (let m = 180; m < 1320; m++) if (sun(n, m / 60 - z)[0] > -.3) { if (a === null) a = m; b = m } return { n, z, up: a, down: b } }
export const light = (d, min) => sun(d.n, min / 60 - d.z);
// how many minutes of a ride are in the dark: earlier than half an hour before sunrise or later than half an hour after sunset
export const dark = (d, a, b) => Math.max(0, Math.min(b, d.up - 30) - a) + Math.max(0, b - Math.max(a, d.down + 30));
