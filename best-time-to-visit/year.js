// the land inside the ring of months. Everything is drawn for one day of the year, d runs from 0 (1 January) to 365
export const RD = 201, R1 = 203, R2 = 240, cl = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v) };
const S = 430, TAU = Math.PI * 2;
async function bits(url) { const r = await fetch(url); if (!r.ok) throw Error(url + ' ' + r.status); const b = await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const x = c.getContext('2d', { willReadFrequently: true, alpha: false }); x.drawImage(b, 0, 0); const d = x.getImageData(0, 0, b.width, b.height).data, o = new Uint8Array(b.width * b.height); for (let i = 0; i < o.length; i++) o[i] = d[i * 4]; return { d: o, w: b.width, h: b.height } }
// heights, packed as what is missing at every finer level
async function heights(url, L, s) {
  const { d, w: n } = await bits(url), c = n >> L; let r = new Float32Array(c * c); for (let y = 0; y < c; y++) for (let x = 0; x < c; x++) r[y * c + x] = (d[y * n + x] * 256 + d[(n + y) * n + x]) / 8;
  const dq = (v, t) => { v -= 128; const a = Math.abs(v); return Math.sign(v) * (a + .04 * a * a) * t };
  for (let l = L - 1; l >= 0; l--) { const m = n >> (l + 1), M = m * 2, st = s * (l === 1 ? .6 : 1), o = new Float32Array(M * M);
    for (let y = 0; y < m; y++) { const R = y * m, O = 2 * y * M; for (let x = 0; x < m; x++) { const p0 = r[R + (x ? x - 1 : 0)], p1 = r[R + x], p2 = r[R + Math.min(m - 1, x + 1)], p3 = r[R + Math.min(m - 1, x + 2)]; o[O + 2 * x] = p1; o[O + 2 * x + 1] = (-p0 + 9 * p1 + 9 * p2 - p3) / 16 + dq(d[y * n + m + x], st) } }
    for (let y = 0; y < m; y++) { const a = 2 * (y ? y - 1 : 0) * M, b = 2 * y * M, e = 2 * Math.min(m - 1, y + 1) * M, f = 2 * Math.min(m - 1, y + 2) * M, O = (2 * y + 1) * M; for (let x = 0; x < M; x++) o[O + x] = (-o[a + x] + 9 * o[b + x] + 9 * o[e + x] - o[f + x]) / 16 + dq(d[(m + y) * n + (x & 1 ? m : 0) + (x >> 1)], st) }
    r = o }
  return { h: r, n } }
const HEAD = `#version 300 es
precision highp float; precision highp sampler3D;
uniform mat4 M; uniform vec2 T; uniform float Q, Z, base, day; const float S = 430.;
`;
const LV = HEAD + `uniform sampler2D H; in vec2 p; out vec2 u, w; out float r;
void main(){ vec2 q = T + p * ${(RD + 1.5).toFixed(1)} * Q; w = q; u = vec2(q.x / S + .5, .5 - q.y / S); float h = texture(H, u).r; r = length(p); gl_Position = M * vec4(q - T, (h - base) * Z, 1.); }`;
const LF = HEAD + `uniform sampler2D H, K; uniform sampler3D L; uniform float wet, bloom, gold, only; in vec2 u, w; in float r; out vec4 o;
float k2(vec2 a, vec2 s){ vec2 t = vec2(1536., 1536.), v = clamp(u, vec2(.0007 / s), 1. - .0007 / s); return texture(K, (a + v * s * .5) / vec2(1., 1.5)).r; }
float rnd(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noi(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(rnd(i), rnd(i + vec2(1, 0)), f.x), mix(rnd(i + vec2(0, 1)), rnd(i + 1.), f.x), f.y); }
float at(float a, float b){ return smoothstep(a, b, day); }
float win(float a, float b, float s){ return smoothstep(a - s, a + s, day) * (1. - smoothstep(b - s, b + s, day)); }
void main(){
  if (r > ${(RD / (RD + 1.5)).toFixed(4)}) discard;
  vec2 e = vec2(1. / 1536., 0.); float h = texture(H, u).r, m = h * 1000.;
  vec3 n = normalize(vec3((texture(H, u - e).r - texture(H, u + e).r), (texture(H, u + e.yx).r - texture(H, u - e.yx).r), .56 / max(Z, .1) * 1.15));
  float con = k2(vec2(0., 0.), vec2(1.)), lea = k2(vec2(.5, 0.), vec2(1.)), wat = k2(vec2(0., .5), vec2(1.)), hor = k2(vec2(.5, .5), vec2(1.)) * 1.2;
  float ice = k2(vec2(0., 1.), vec2(.5)), ins = k2(vec2(.25, 1.), vec2(.5)), sky = k2(vec2(.5, 1.), vec2(.5)), fie = k2(vec2(.75, 1.), vec2(.5)), town = k2(vec2(0., 1.25), vec2(.5)), bare = k2(vec2(.25, 1.25), vec2(.5)); if (only > .5 && ins < .5) discard;
  float n1 = noi(w * 1.1), n2 = noi(w * 3.3 + 7.), n3 = noi(w * .35 + 3.), nn = n1 * .5 + n2 * .5;
  // grass and fields: green after the snow, golden grain in July, tired in autumn
  float up = 78. + m * .034, down = 292. - m * .021, jit = (nn - .5) * 14.;
  float gr = smoothstep(up - 14., up + 16., day + jit), old = smoothstep(down - 26., down + 22., day + jit), hig = smoothstep(1500., 2300., m);
  vec3 dead = mix(vec3(.62, .64, .44), vec3(.66, .57, .40), hig), fresh = vec3(.60, .75, .36), full = mix(vec3(.52, .67, .35), vec3(.58, .67, .38), hig), aut = mix(vec3(.60, .67, .38), vec3(.78, .62, .34), hig);
  vec3 grass = mix(dead, mix(mix(fresh, full, smoothstep(up + 20., up + 70., day)), aut, old), max(gr, 0.)); grass = mix(grass, dead, smoothstep(320., 350., day));
  vec3 crop = mix(mix(vec3(.62, .54, .41), vec3(.56, .73, .36), at(85., 118.)), vec3(.90, .77, .38), win(178., 214., 12.)); crop = mix(crop, vec3(.70, .67, .44), at(214., 245.)); crop = mix(crop, vec3(.61, .60, .43), at(285., 325.)); crop = mix(crop, vec3(.97, .86, .22), win(112., 134., 8.) * step(.66, n2));
  vec3 c = mix(grass, crop, fie * smoothstep(.25, .6, n1 + .2) * .85);
  // leaves
  float lo = 109. + m * .021, tu = 294. - m * .013, fa = 312. - m * .010, lj = day + (n2 - .5) * 16.;
  vec3 beech = mix(vec3(.50, .43, .37), mix(vec3(.60, .76, .33), vec3(.29, .49, .26), smoothstep(lo + 6., lo + 45., day)), smoothstep(lo - 9., lo + 7., lj));
  beech = mix(beech, mix(vec3(.93, .63, .14), vec3(.80, .38, .12), n1), smoothstep(tu - 14., tu + 6., lj)); beech = mix(beech, vec3(.50, .41, .35), smoothstep(fa - 4., fa + 16., lj));
  float inner = smoothstep(18., -18., w.y + 26. - w.x * .10), lar = smoothstep(1150., 1600., m) * mix(.10, .78, inner), lt = 305. - m * .0105; vec3 fir = vec3(.19, .36, .27) * (1. + .12 * (n2 - .5));
  vec3 larch = mix(vec3(.45, .40, .33), vec3(.42, .60, .27), smoothstep(98. + m * .022, 122. + m * .022, day)); larch = mix(larch, vec3(.96, .70, .13), smoothstep(lt - 16., lt + 3., lj)); larch = mix(larch, vec3(.52, .43, .33), smoothstep(lt + 16., lt + 34., lj));
  vec3 con3 = mix(fir, larch, smoothstep(.15, .85, lar + (n2 - .5) * .8)); con3 = mix(con3, con3 * vec3(1.25, 1.15, .7), gold * win(278., 312., 8.) * lar);
  float leaf_ = win(lo, fa + 6., 10.), tr = clamp((con + lea * mix(.55, 1., leaf_)) * 1.35, 0., 1.); vec3 wood = (con3 * con + beech * lea) / max(con + lea, .02); c = mix(c, wood, tr);
  // blossom around the villages
  float sou = 11. * smoothstep(-42., -58., w.y) * smoothstep(10., 30., w.x), bl = win(79. + m * .032 - sou, 105. + m * .029 - sou, 5.) * mix(smoothstep(.55, .8, noi(w * 2.1 + 31.)), smoothstep(.46, .58, noi(w * .62 + 31.) * .7 + n1 * .3), bloom) * (1. - smoothstep(850., 1250., m)) * (1. - tr) * mix(smoothstep(.0, .25, fie + town * 2.), 1. - wat, bloom) * ins; c = mix(c, mix(vec3(1., .86, .91), vec3(1., .70, .90), bloom), bl * (.4 + .6 * bloom));
  // rock, towns, ice
  c = mix(c, vec3(.60, .58, .56), max(smoothstep(2350., 2750., m + (nn - .5) * 400.), bare * .8) * (1. - tr)); c = mix(c, vec3(.80, .74, .70), town * .75); c = mix(c, vec3(.80, .87, .92), ice);
  // snow
  float ln = texture(L, vec3(u.x, u.y, (day + 2.5) / 365.)).r * 4080., asp = n.y * 170. + n.x * -40., sn = smoothstep(-150., 210., m - ln + asp + (nn - .5) * 330.);
  vec3 sc = vec3(.965, .98, 1.); float ts = sn * mix(1., .58, tr); c = mix(c, mix(sc, vec3(.60, .70, .74), tr * .75), ts);
  // light: low sun with long blue shadows in winter, high and warm in summer
  float su = .5 - .5 * cos((day + 10.) / 365. * 6.2832), el = mix(.30, .95, su); vec3 l = normalize(vec3(-.66, -.62 * .55, mix(.62, 1.05, su))); float lit = 1. - smoothstep(el - .1, el + .16, hor), nd = max(dot(n, l), 0.);
  vec3 warm = mix(vec3(1.04, 1., .97), vec3(1.07, 1.02, .92), su), shade = mix(vec3(.60, .68, .84), vec3(.60, .66, .74), su); float a = nd * mix(.25, 1., lit);
  vec3 q = c * (shade * (.50 + .34 * sky) + warm * a * .86);
  // lakes
  float cold = smoothstep(1500., 1750., m) * (1. - win(118., 340., 9.)); vec3 lake = mix(vec3(.17, .40, .56), vec3(.16, .56, .66), su); lake = mix(lake, mix(vec3(.16, .38, .62), vec3(.10, .80, .84), win(178., 248., 14.)), wet); lake = mix(lake, vec3(.90, .94, .97), cold); lake += .05 * (n3 - .5);
  float wa = smoothstep(.35, .65, wat); q = mix(q, lake, wa);
  // the neighbours stay pale, the border is a fine line
  float g = dot(q, vec3(.3, .55, .15)), out_ = 1. - smoothstep(.36, .5, ins); q = mix(q, mix(vec3(g), q, .55) * .42 + .56, out_); q = mix(q, mix(vec3(1.), vec3(.12, .22, .42), max(ts, .25)), (1. - smoothstep(.0, .05 + fwidth(ins) * .7, abs(ins - .49))) * .8);
  float rk = r * ${(RD + 1.5).toFixed(1)}; vec2 d2 = normalize(w - T + 1e-4); q *= mix(vec3(1.), vec3(.62, .68, .80), smoothstep(${RD - 11}., ${RD + 1}., rk + 5. * dot(d2, normalize(vec2(-.72, .7)))));
  o = vec4(q, 1.); }`;
const RV = HEAD + `in vec4 p; out vec2 v; out vec3 g; flat out float top; void main(){ v = vec2(p.w, length(p.xy)); g = p.xyz; top = 0.; gl_Position = M * vec4(p.xy * Q, p.z * Q, 1.); }`;
const RF = HEAD + `uniform sampler2D C, W; uniform vec3 ink, hue; uniform float some, aa; in vec2 v; in vec3 g; out vec4 o; const float TA = 6.2831853;
vec3 season(float d){ vec3 a = vec3(.80, .89, .98), b = vec3(.76, .90, .62), c = vec3(1., .88, .47), e = vec3(.97, .72, .44); float t = mod((d + 20.) / 365. * 4., 4.); float f = smoothstep(.74, 1., fract(t)); int i = int(floor(t)); vec3 s[4] = vec3[4](a, b, c, e); return mix(s[i], s[(i + 1) % 4], f); }
void main(){ float an = v.x, r = v.y, top = step(${(R1 + .4).toFixed(1)}, r) * step(r, ${(R2 - .2).toFixed(1)}) * step(5.9, g.z); vec3 face = vec3(.995, .995, .985);
  float d = an * 365.; vec2 lv = texture(W, vec2((d + .0) / 365., .5)).rg; vec3 se = season(d); vec3 on = mix(se, mix(mix(face, hue, lv.g * .30), hue, lv.r), some);
  vec3 c = on; float t = texture(C, vec2(an, (r - ${R1}.) / ${R2 - R1}.)).r; vec3 dark = ink; c = mix(c, dark, t);
  float half_ = min(abs(an - day / 365.), 1. - abs(an - day / 365.)) * TA * r; float red = 1. - smoothstep(1.5 - aa, 1.5 + aa, half_); c = mix(c, vec3(.89, .12, .14), red * step(.5, top));
  if (top < .5) c = mix(vec3(.90, .90, .89), vec3(.62, .65, .69), smoothstep(5.9, -6., g.z)) * (.86 + .14 * dot(normalize(g.xy), normalize(vec2(-.7, -.7))));
  else c *= 1. - .05 * smoothstep(${R2 - 4}., ${R2}., r);
  o = vec4(c, 1.); }`;
const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3]; return o };
export class Year {
  constructor(c) { this.c = c; const g = this.g = c.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!g) throw Error('no 3D'); this.day = 0; this.cam = { tilt: 50, az: 0, zoom: 1, x: 0, y: 0 }; this.hue = [1, 1, 1]; this.some = 0; this.fx = { wet: 0, bloom: 0, gold: 0 };
    const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o }, prog = (v, f) => { const p = g.createProgram(), a = sh(g.VERTEX_SHADER, v), b = sh(g.FRAGMENT_SHADER, f); g.attachShader(p, a); g.attachShader(p, b); g.bindAttribLocation(p, 0, 'p'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getShaderInfoLog(a) + g.getShaderInfoLog(b) + g.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < n; i++) { const k = g.getActiveUniform(p, i).name; u[k] = g.getUniformLocation(p, k) } return { p, u } };
    this.land = prog(LV, LF); this.ring = prog(RV, RF); this.wish(null) }
  tex(i, w, h, f, F, T, d, o = {}) { const g = this.g, t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage2D(g.TEXTURE_2D, 0, f, w, h, 0, F, T, d); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, o.mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, o.rep ? g.REPEAT : g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); if (o.mip) { g.generateMipmap(g.TEXTURE_2D); const x = g.getExtension('EXT_texture_filter_anisotropic'); if (x) g.texParameterf(g.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8) } return t }
  // phones start with files of half the size and get the fine ones when somebody comes closer
  async ground(at, s) { const g = this.g, [H, K] = await Promise.all([heights(`${at}h${s}.webp`, s ? 3 : 4, 5), fetch(`${at}kind${s}.avif`).then(r => { if (!r.ok) throw Error(r.status); return r.blob() }).then(b => createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }))]); this.coarse = !!s; for (const t of this.tg || []) g.deleteTexture(t); this.H = H; const n = H.n, km = new Float32Array(n * n); for (let i = 0; i < km.length; i++) km[i] = H.h[i] / 1000;
    const a0 = this.tex(0, n, n, g.R16F, g.RED, g.FLOAT, km), t = g.createTexture(); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.R8, g.RED, g.UNSIGNED_BYTE, K); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); this.tg = [a0, t] }
  async load(at, small) { const g = this.g, [L] = await Promise.all([fetch(at + 'line.bin').then(r => r.arrayBuffer()), this.ground(at, small ? '-s' : '')]); const q = g.createTexture(); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_3D, q); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage3D(g.TEXTURE_3D, 0, g.R8, 22, 22, 73, 0, g.RED, g.UNSIGNED_BYTE, new Uint8Array(L)); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_R, g.REPEAT]]) g.texParameteri(g.TEXTURE_3D, a, b);
    // a round net of points
    const G = small ? 460 : 700, P = [], I = [], id = new Int32Array((G + 1) * (G + 1)).fill(-1); let k = 0; for (let y = 0; y <= G; y++) for (let x = 0; x <= G; x++) { const a = x / G * 2 - 1, b = y / G * 2 - 1; if (a * a + b * b < 1.02) { id[y * (G + 1) + x] = k++; P.push(a, b) } } for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const a = id[y * (G + 1) + x], b = id[y * (G + 1) + x + 1], c = id[(y + 1) * (G + 1) + x], d = id[(y + 1) * (G + 1) + x + 1]; if (a >= 0 && b >= 0 && c >= 0 && d >= 0) I.push(a, b, c, b, d, c) }
    this.vl = this.vao(new Float32Array(P), 2, new Uint32Array(I)); this.nl = I.length;
    const A = [], J = [], prof = [[R1 - 2.5, -6], [R1, 6], [R1, 6.01], [R2, 6.01], [R2, 6], [R2 + 2.5, -7]], n2 = 360; for (let i = 0; i <= n2; i++) { const a = i / n2 * TAU; for (const [r, z] of prof) A.push(Math.sin(a) * r, Math.cos(a) * r, z, i / n2) } for (let i = 0; i < n2; i++) for (let j = 0; j < 5; j++) { const a = i * 6 + j, b = a + 6; J.push(a, a + 1, b, a + 1, b + 1, b) } this.vr = this.vao(new Float32Array(A), 4, new Uint32Array(J)); this.nr = J.length }
  vao(P, k, I) { const g = this.g, v = g.createVertexArray(); g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, P, g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, k, g.FLOAT, false, 0, 0); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, I, g.STATIC_DRAW); g.bindVertexArray(null); return v }
  // the names of the months, unrolled. The lower half stands on its head so that it can be read from below
  months(names, font, small) { const W = small ? 4096 : 8192, H = small ? 72 : 144, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H; x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; const D = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; let s = 0; const px = H * .60; x.font = font.replace('PX', px + 'px'); try { x.letterSpacing = '.01em' } catch (e) { }
    for (let m = 0; m < 12; m++) { const a = s / 365 * W, b = (s + D[m]) / 365 * W; x.globalAlpha = 1; x.fillRect(a - W / 5200, 0, W / 2600, H); x.globalAlpha = .55; for (let k = 5; k < D[m] - 2; k += 5) { x.fillRect(a + (b - a) * k / D[m] - W / 14000, H * .0, W / 7000, H * .12) } x.globalAlpha = 1; x.save(); x.translate((a + b) / 2, H * .47); const low = m >= 3 && m < 9; if (!low) x.scale(1, -1); else x.scale(-1, 1); const w = x.measureText(names[m]).width, f = Math.min(1, (b - a) * .86 / w) * 1.0; x.scale(f, 1); x.fillText(names[m], 0, H * (low ? -.02 : .0)); x.restore(); s += D[m] }
    const d = x.getImageData(0, 0, W, H).data, o = new Uint8Array(W * H); for (let i = 0; i < o.length; i++) o[i] = d[i * 4]; if (this.tm) this.g.deleteTexture(this.tm); this.tm = this.tex(3, W, H, this.g.R8, this.g.RED, this.g.UNSIGNED_BYTE, o, { mip: 1, rep: 1 }) }
  wish(w) { const g = this.g, o = new Uint8Array(1460 * 2), put = (L, k) => { for (const [a, b] of L) for (let i = a * 4; i <= (b < a ? b + 365 : b) * 4 + 3; i++) o[(i % 1460) * 2 + k] = 255 }; if (w) { put(w.good, 0); put(w.maybe, 1) } if (this.tw) g.deleteTexture(this.tw); this.tw = this.tex(4, 1460, 1, g.RG8, g.RG, g.UNSIGNED_BYTE, o, { rep: 1 }) }
  size(w, h, r) { this.w = w; this.h = h; const c = this.c, W = Math.round(w * r), H = Math.round(h * r); if (c.width !== W || c.height !== H) { c.width = W; c.height = H } }
  // the ring always lies in the same box, whatever the window is. box = [left, top, width, height] in points of the page
  matrix() { const { tilt, az } = this.cam, t = tilt * Math.PI / 180, a = az * Math.PI / 180, D = 1150, f = 1 / Math.tan(12.5 * Math.PI / 180), near = 300, far = 2400, ca = Math.cos(a), sa = Math.sin(a), st = Math.sin(t), ct = Math.cos(t);
    // right, up, back
    const r = [ca, sa, 0], u = [-sa * st, ca * st, ct], b = [sa * ct, -ca * ct, st]; const V = new Float32Array([r[0], u[0], b[0], 0, r[1], u[1], b[1], 0, r[2], u[2], b[2], 0, 0, 0, -D, 1]), P = new Float32Array([f, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]); let M = mul(P, V);
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9; const st0 = this.boxTilt * Math.PI / 180, s0 = Math.sin(st0), c0 = Math.cos(st0); for (let i = 0; i < 72; i++) for (const z of [6, -7]) { const an = i / 72 * TAU, X = Math.sin(an) * (R2 + 2.5), Y = Math.cos(an) * (R2 + 2.5), yy = Y * s0 + z * c0, zz = -Y * c0 + z * s0 - D, q = f / -zz; x0 = Math.min(x0, X * q); x1 = Math.max(x1, X * q); y0 = Math.min(y0, yy * q); y1 = Math.max(y1, yy * q) }
    const [bx, by, bw, bh] = this.box, W = x1 - x0, Hh = y1 - y0, s = Math.min(bw / W, bh / Hh), cx = bx + bw / 2, cy = by + bh / 2, sx = 2 * s / this.w, sy = 2 * s / this.h, ox = cx / this.w * 2 - 1 - (x0 + x1) / 2 * sx, oy = 1 - cy / this.h * 2 - (y0 + y1) / 2 * sy; this.pt = s; this.rat = W / Hh; M = mul(new Float32Array([sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, 1, 0, ox, oy, 0, 1]), M); const z = this.cam.zoom; this.M = mul(M, new Float32Array([z, 0, 0, 0, 0, z, 0, 0, 0, 0, z, 0, 0, 0, 0, 1])); this.Mr = M;
    this.Z = mix(3.1, 1.7, ss(1, 5, z)); this.base = z > 1.02 ? this.mean() * ss(1, 1.8, z) : 0 }
  mean() { const { x, y, zoom } = this.cam, q = 60 / zoom; let s = 0; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) s += this.hgt(x + i * q, y + j * q); return s / 25 * .9 }
  hgt(x, y) { if (!this.H) return 0; const n = this.H.n, i = cl((x / S + .5) * n - .5, 0, n - 1.01), j = cl((.5 - y / S) * n - .5, 0, n - 1.01), a = i | 0, b = j | 0, f = i - a, g = j - b, h = this.H.h; return ((h[b * n + a] * (1 - f) + h[b * n + a + 1] * f) * (1 - g) + (h[(b + 1) * n + a] * (1 - f) + h[(b + 1) * n + a + 1] * f) * g) / 1000 }
  proj(M, x, y, z) { const w = M[3] * x + M[7] * y + M[11] * z + M[15]; return [((M[0] * x + M[4] * y + M[8] * z + M[12]) / w * .5 + .5) * this.w, (.5 - (M[1] * x + M[5] * y + M[9] * z + M[13]) / w * .5) * this.h] }
  scr(x, y, up = 0) { const { cam } = this, a = x - cam.x, b = y - cam.y; if (Math.hypot(a, b) * cam.zoom > RD - 4) return null; return this.proj(this.M, a, b, (this.hgt(x, y) + up - this.base) * this.Z) }
  onRing(day, r = (R1 + R2) / 2) { const a = day / 365 * TAU; return this.proj(this.Mr, Math.sin(a) * r, Math.cos(a) * r, 6) }
  // from a point on the page to the flat ground of the ring: [distance from the middle in km, day]
  pick(px, py) { const M = this.Mr, X = px / this.w * 2 - 1, Y = 1 - py / this.h * 2, a = M[0] - X * M[3], b = M[4] - X * M[7], c = -(M[8] - X * M[11]) * 6 - (M[12] - X * M[15]), d = M[1] - Y * M[3], e = M[5] - Y * M[7], f = -(M[9] - Y * M[11]) * 6 - (M[13] - Y * M[15]), k = a * e - b * d, x = (c * e - b * f) / k, y = (a * f - c * d) / k; return { r: Math.hypot(x, y), day: ((Math.atan2(x, y) / TAU + 1) % 1) * 365, x, y } }
  draw() { const g = this.g, { cam } = this; g.viewport(0, 0, this.c.width, this.c.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.DEPTH_TEST);
    let { p, u } = this.land; g.useProgram(p); g.uniformMatrix4fv(u.M, false, this.M); g.uniform2f(u.T, cam.x, cam.y); g.uniform1f(u.Q, 1 / cam.zoom); g.uniform1f(u.Z, this.Z); g.uniform1f(u.base, this.base); g.uniform1f(u.day, this.day); g.uniform1i(u.H, 0); g.uniform1i(u.K, 1); g.uniform1i(u.L, 2); for (const k in this.fx) if (u[k]) g.uniform1f(u[k], this.fx[k]); g.bindVertexArray(this.vl); g.drawElements(g.TRIANGLES, this.nl, g.UNSIGNED_INT, 0);
    if (this.fx.only) return g.bindVertexArray(null); ({ p, u } = this.ring); g.useProgram(p); g.uniformMatrix4fv(u.M, false, this.Mr); g.uniform1f(u.Q, 1); g.uniform1f(u.day, this.day); g.uniform1i(u.C, 3); g.uniform1i(u.W, 4); g.uniform3f(u.ink, .075, .13, .25); g.uniform3fv(u.hue, this.hue); g.uniform1f(u.some, this.some); g.uniform1f(u.aa, .5); g.bindVertexArray(this.vr); g.drawElements(g.TRIANGLES, this.nr, g.UNSIGNED_INT, 0); g.bindVertexArray(null) }
}
