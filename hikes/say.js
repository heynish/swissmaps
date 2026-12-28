// small helpers for words and numbers, used by the pages and by the 3D page itself
export const M = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'] };
export const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export const num = (v, de) => String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, de ? '’' : ',');
export const km = v => (v / 1000).toFixed(1);
// walking times as on the yellow signs, in steps of five minutes
export const dur = m => { m = Math.max(5, Math.round(m / 5) * 5); const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${String(r).padStart(2, '0')}` : ''}` : `${r} min` };
export const long = (m, de) => { m = Math.max(5, Math.round(m / 5) * 5); const h = Math.floor(m / 60), r = m % 60, A = de ? ['Stunde', 'Stunden', 'Minuten', ' und '] : ['hour', 'hours', 'minutes', ' and ']; return (h ? `${h} ${h > 1 ? A[1] : A[0]}` : '') + (h && r ? A[3] : '') + (r ? `${r} ${A[2]}` : '') };
// the official formula of the Swiss hiking association: minutes for a piece of way with this length and climb (metres)
const C = [14.271, 3.6991, 2.5922, -1.4384, .32105, .81542, -.090261, -.20757, .010192, .028588, -.00057466, -.0021842, 1.5176e-5, 8.6894e-5, -1.3584e-7, -1.4026e-6];
export const minutes = (len, dz) => { const s = dz / len * 10; let t = 0; if (s >= 4) t = 17 * s; else if (s <= -4) t = -9 * s; else for (let i = 0, q = 1; i < 16; i++, q *= s) t += C[i] * q; return t * len / 1000 };
export const total = q => q.min + q.back;
export const len = q => q.back ? q.km * 2 : q.km;
const part = (d, de) => { const m = Math.min(11, Math.floor(d / 30.42)), r = d / 30.42 - m; return (de ? ['Anfang', 'Mitte', 'Ende'] : ['early', 'the middle of', 'late'])[r < .34 ? 0 : r < .67 ? 1 : 2] + ' ' + M[de ? 'de' : 'en'][m] };
export const freeText = (q, de) => q.free[0] >= 340 ? (de ? 'Hier liegt fast nie Schnee. Du kannst das ganze Jahr wandern.' : 'Snow is rare here. You can walk this way all year.') : de ? `Von ${part(q.free[1], 1)} bis ${part(q.free[2], 1)} ist der Weg meistens frei von Schnee.` : `From ${part(q.free[1])} to ${part(q.free[2])} the path is usually free of snow.`;
export const month = q => { if (q.free[0] >= 340) return 5; const mid = (q.free[1] + q.free[0] / 2) / 30.42; return Math.min(11, Math.max(0, Math.round(mid - .5))) };   // the month shown first: the middle of the time without snow
