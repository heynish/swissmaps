// the front page: town, day and ticket decide which mountains come first, in the picture and in the list
import { box, me, trip, label, known } from './towns.js?my7e6dd7'; import { chf, dur, hm, now, plus, week, day, open, wintry, temp } from './say.js?my7e6dd7'; import { load, sky, icon, WORD, sunText } from './sky.js?my7e6dd7';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], de = document.documentElement.lang === 'de', Q = JSON.parse($('#q').textContent), KEYS = Object.keys(Q), LI = {}, UP = {}, list = $('#list'), W = WORD[de ? 'de' : 'en'];
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v) } catch { return null } };
known(Object.fromEntries(KEYS.map(k => [k, Q[k].zh]))); for (const e of $$('#list>li')) LI[e.dataset.k] = e; for (const e of $$('.berg')) UP[e.dataset.k] = e;
const wann = $('#wann'), abo = $('#abo'), N = now(), S = wintry(N.iso) ? 'w' : 'g'; if (S !== document.body.dataset.s) $$('#list img').forEach(i => { i.src = i.src.replace(/-s[wg]\.webp/, `-s${S}.webp`) });
// after one o'clock in the afternoon most people plan the next day
const word = i => i === 0 ? de ? 'Heute' : 'Today' : i === 1 ? de ? 'Morgen' : 'Tomorrow' : `${week(plus(N.iso, i), de)}, ${day(plus(N.iso, i), de)}`;
wann.innerHTML = [...Array(8)].map((_, i) => `<option value="${i}">${word(i)}</option>`).join(''); wann.value = N.m > 780 ? 1 : 0; abo.value = keep('top-pass') || 0;
const fare = (k, iso, p) => { const r = Q[k].t.find(r => iso >= r[0] && iso <= r[1]) || Q[k].t.at(-1); return r[2 + p] ?? r[2] };
// one mountain on the chosen day: can you go up, how far, how much, which weather
function state(k, iso, d, p) {
  const a = Q[k], o = open(a, iso), t = trip(k), w = sky(a.w, iso), go = !!(o && o.open) && !(d === 0 && N.m > o.last), c = fare(k, go || !o || !o.next ? iso : o.next, p);
  const say = !o ? '' : go ? de ? `offen bis ${hm(o.down, 1)}` : `open until ${hm(o.down)}` : o.open ? de ? 'keine Bahn mehr' : 'no more rides up' : o.next && !a.off ? de ? `offen ab ${day(o.next, 1)}` : `opens ${day(o.next)}` : de ? 'geschlossen' : 'closed';
  return { go, t, w, c, say, h: a.h };
}
function draw() {
  const d = +wann.value, iso = plus(N.iso, d), p = +abo.value, n = label(me.town), st = {}, only = $('#offen').checked, sun = $('#sonne').checked, by = +$('#fo').value;
  for (const k of KEYS) {
    const s = st[k] = state(k, iso, d, p), e = LI[k], u = UP[k], w = s.w; e.querySelector('.n').textContent = n; e.querySelector('.z dd').textContent = s.t === null ? de ? 'nicht bis 13 Uhr' : 'not before 1 pm' : dur(s.t); e.querySelector('.c dd').textContent = chf(s.c, de);
    e.querySelector('.tag').textContent = d < 2 ? word(d) : week(iso, de); e.querySelector('.o dd').textContent = s.say; e.classList.toggle('zu', !s.go);
    e.querySelector('.w dd').innerHTML = w ? `${icon(w.face)}<span>${temp(w.t)}<small>${w.wet > 1.5 || w.white > 1.5 ? W[w.face] : sunText(w, de)}</small></span>` : `<span class="nix">${de ? 'keine Vorhersage' : 'no forecast'}</span>`;
    u.classList.toggle('zu', !s.go); u.querySelector('.wx').innerHTML = w ? icon(w.face) : ''; u.querySelector('.zeit').textContent = s.go ? s.t === null ? '' : dur(s.t) : de ? 'geschlossen' : 'closed'; u.setAttribute('aria-label', `${Q[k].n}, ${Q[k].h} m, ${s.say}`);
  }
  const far = k => st[k].t ?? 9999, V = [far, k => st[k].c, k => -st[k].h, k => -(st[k].w ? st[k].w.sun - st[k].w.wet - st[k].w.white : -9)][by], O = [...KEYS].sort((a, b) => st[b].go - st[a].go || V(a) - V(b) || far(a) - far(b)), show = O.filter(k => (!only || st[k].go) && (!sun || st[k].w && st[k].w.sun >= 3));
  for (const k of KEYS) LI[k].hidden = !show.includes(k); list.append(...O.map(k => LI[k]));
  const chain = show.slice(0, 12); KEYS.forEach(k => { const i = chain.indexOf(k), u = UP[k]; u.hidden = i < 0; if (i >= 0) u.style.setProperty('--i', i) }); const kette = $('#kette'); kette.style.setProperty('--n', Math.max(1, chain.length)); kette.style.setProperty('--z', 4000 / Math.max(2400, ...chain.map(k => Q[k].h)));
  const a = show.filter(k => st[k].go).length, one = a === 1, on = d === 0 ? de ? 'heute' : 'today' : d === 1 ? de ? 'morgen' : 'tomorrow' : de ? `am ${week(iso, 1)}` : `on ${week(iso)}`;
  $('#count').textContent = de ? `${a} ${one ? 'Berg ist' : 'Berge sind'} ${on} offen` : `${a} ${one ? 'mountain is' : 'mountains are'} open ${on}`; $('#leer').hidden = show.length > 0; window.shown = show;
}
$('#want').addEventListener('submit', e => e.preventDefault()); for (const e of [wann, $('#offen'), $('#sonne'), $('#fo')]) e.onchange = draw; abo.onchange = () => { keep('top-pass', abo.value); draw() };
draw(); box(draw); load(document.body.dataset.live).then(() => { draw(); window.loaded = 1 }).catch(e => { console.warn(e); window.loaded = 1 }); requestAnimationFrame(() => $('#kette').classList.add('da'));
