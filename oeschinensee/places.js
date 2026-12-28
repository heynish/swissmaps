// The places from which this page looks at the lake. x, y = Swiss map metres, up = metres above the ground there (or above the water), az = direction, tile = the finest ground around it
export const LAKE = 1580.6;
export const P = {
  air: { en: 'Above the lake', de: 'Über dem See', x: 2620100, y: 1150100, up: 560, az: 110, pitch: -7, fov: 50, tile: 'lake', sun: 'shore' },
  shore: { en: 'On the shore by the restaurant', de: 'Am Ufer beim Restaurant', x: 2621222, y: 1149622, up: 2.2, az: 104, pitch: 9, fov: 58, tile: 'shore' },
  boat: { en: 'In a rowing boat', de: 'Im Ruderboot', x: 2621700, y: 1149680, up: 1.4, az: 108, pitch: 10, fov: 60, tile: 'lake', water: true, sun: 'shore' },
  laeger: { en: 'On the way down from Läger', de: 'Auf dem Weg vom Läger zum See', x: 2621140, y: 1149980, up: 3.5, az: 112, pitch: 0, fov: 58, tile: 'laeger' },
  heuberg: { en: 'At the Heuberg viewpoint', de: 'Am Aussichtspunkt Heuberg', x: 2621663, y: 1150309, up: 3, az: 136, pitch: -7, tel: 8, fov: 60, tile: 'heuberg' },
  oberbaergli: { en: 'At the Oberbärgli hut', de: 'Auf dem Oberbärgli', x: 2622712, y: 1150722, up: 7, az: 214, pitch: -9, fov: 62, tile: 'oberbaergli' } };
// summits with their heights from the national map. The last one is the moving slope
export const PEAK = [['Blüemlisalphorn', 2625579, 1148661, 3660], ['Wyssi Frau', 2626451, 1148986, 3648], ['Doldenhorn', 2622756, 1146396, 3638], ['Oeschinenhorn', 2625225, 1148097, 3486], ['Fründenhorn', 2624489, 1147329, 3368], ['Blüemlisalp Rothorn', 2624945, 1149341, 3297], ['Wildi Frau', 2626218, 1150342, 3274], ['Balmhorn', 2619598, 1141519, 3690], ['Altels', 2618433, 1141982, 3630], ['Üssere Fisistock', 2620421, 1146954, 2947], ['Innere Fisistock', 2619356, 1146498, 2788], ['Dündenhorn', 2622322, 1152133, 2861], ['Bundstock', 2623836, 1151829, 2755], ['Zallershorn', 2620797, 1151649, 2744], ['Bire', 2619934, 1151093, 2503], ['Spitze Stei', 2621877, 1147413, 2916, 1]];
// for each walk a camera and the names along the way
const S = { top: ['Top station', 'Bergstation', 2619890, 1150080], see: ['Restaurant', 'Restaurant', 2621205, 1149655], lae: ['Läger', 'Läger', 2620966, 1150143], heu: ['Heuberg', 'Heuberg', 2621700, 1150400], obe: ['Oberbärgli', 'Oberbärgli', 2622780, 1150820], unt: ['Unterbärgli', 'Unterbärgli', 2622519, 1150483], val: ['Valley station', 'Talstation', 2618800, 1149655], hoh: ['Hohtürli', 'Hohtürli', 2625447, 1151143], hut: ['Blüemlisalp hut', 'Blüemlisalphütte', 2625557, 1151040] };
export const CAM = {
  direct: { x: 2619080, y: 1150040, z: 2140, az: 98, pitch: -15, fov: 50, stops: [S.top, S.see] },
  view: { x: 2619080, y: 1150040, z: 2140, az: 97, pitch: -15, fov: 50, stops: [S.top, S.lae, S.see] },
  panorama: { x: 2618780, y: 1149200, z: 2900, az: 75, pitch: -20, fov: 56, stops: [S.top, S.heu, S.obe, S.unt, S.see] },
  foot: { x: 2617480, y: 1149080, z: 2380, az: 79, pitch: -19, fov: 54, stops: [S.val, S.see] },
  hut: { x: 2618450, y: 1148650, z: 3150, az: 70, pitch: -16, fov: 60, stops: [S.top, S.heu, S.obe, S.hoh, S.hut] },
  stei: { x: 2621500, y: 1150950, z: 2350, az: 176, pitch: -4, tel: 6, fov: 52, stops: [] } };
