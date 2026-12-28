// the places around Interlaken. x, y in the Swiss grid (LV95), z = metres above the sea
export const FIELD = [2632150, 1170572], R0 = 26; // the middle of the landing meadow, and the ring around it
// where a flight can start: x, y, z = in the air, h = direction in degrees, way = what the pilot flies over before landing
const TOWN = [[2631350, 1170950], [2632750, 1171050], [2632900, 1170150]];
export const START = {
  beatenberg: { en: 'Beatenberg', de: 'Beatenberg', m: 1335, x: 2629420, y: 1172290, z: 1372, h: 146, way: TOWN },
  niederhorn: { en: 'Niederhorn', de: 'Niederhorn', m: 1934, x: 2625900, y: 1173130, z: 1985, h: 132, way: [[2627600, 1170700], [2629600, 1170200], ...TOWN] },
  platte: { en: 'Schynige Platte', de: 'Schynige Platte', m: 1967, x: 2635700, y: 1167050, z: 2010, h: 322, way: [[2634900, 1168900], [2634700, 1171300], ...TOWN.slice(1)] },
  harder: { en: 'Harder Kulm', de: 'Harder Kulm', m: 1322, x: 2631750, y: 1171560, z: 1420, h: 205, way: [[2631500, 1170900], ...TOWN.slice(1)] },
  hoehlen: { en: 'St. Beatus Caves', de: 'St. Beatus-Höhlen', x: 2626900, y: 1169700, z: 1390, h: 318, way: [[2628900, 1170300]] },
  see: { en: 'Burgseeli lake', de: 'Burgseeli', x: 2634650, y: 1171400, z: 900, h: 300 },
  unspunnen: { en: 'Unspunnen castle ruin', de: 'Burgruine Unspunnen', x: 2632350, y: 1169150, z: 820, h: 205 },
  heimweh: { en: 'Heimwehfluh', de: 'Heimwehfluh', x: 2631900, y: 1169900, z: 850, h: 218 },
  luetschine: { en: 'Lütschine river', de: 'Lütschine', x: 2634250, y: 1169250, z: 930, h: 20 } };
// names in the picture. big = also from far away. k: b mountain, s lake, o place
export const NAMES = [
  ['b', 'Eiger', 'Eiger', 2643436, 1158638, 3967, 3], ['b', 'Mönch', 'Mönch', 2642837, 1156510, 4106, 3], ['b', 'Jungfrau', 'Jungfrau', 2640176, 1154048, 4158, 3], ['b', 'Schynige Platte', 'Schynige Platte', 2636046, 1166768, 1967, 1], ['b', 'Harder Kulm', 'Harder Kulm', 2631604, 1171890, 1322, 1], ['b', 'Niederhorn', 'Niederhorn', 2625688, 1173302, 1934, 1], ['b', 'Morgenberghorn', 'Morgenberghorn', 2627184, 1163500, 2248, 1], ['b', 'Niesen', 'Niesen', 2616363, 1166131, 2362, 2], ['b', 'Augstmatthorn', 'Augstmatthorn', 2637445, 1176902, 2136, 1], ['b', 'Schreckhorn', 'Schreckhorn', 2651612, 1160102, 4078, 1],
  ['s', 'Lake Thun', 'Thunersee', 2626300, 1168900, 558, 4], ['s', 'Lake Brienz', 'Brienzersee', 2636900, 1172100, 564, 4], ['s', 'Burgseeli', 'Burgseeli', 2634180, 1171904, 612, 0],
  ['z', 'Landing meadow', 'Landewiese', ...FIELD, 568, 9], ['o', 'Interlaken West', 'Interlaken West', 2631572, 1170316, 570, 2], ['o', 'Interlaken Ost', 'Interlaken Ost', 2632976, 1171252, 570, 2], ['o', 'Unterseen', 'Unterseen', 2631250, 1170850, 572, 1], ['o', 'Matten', 'Matten', 2632500, 1169700, 575, 0], ['o', 'Wilderswil', 'Wilderswil', 2632720, 1168150, 590, 1], ['o', 'Bönigen', 'Bönigen', 2634886, 1170751, 570, 1], ['o', 'Ringgenberg', 'Ringgenberg', 2635056, 1172574, 615, 1], ['o', 'Unspunnen', 'Unspunnen', 2632094, 1168682, 640, 0], ['o', 'Heimwehfluh', 'Heimwehfluh', 2631468, 1169447, 680, 0], ['o', 'St. Beatus Caves', 'St. Beatus-Höhlen', 2626338, 1170367, 690, 0], ['o', 'Beatenberg', 'Beatenberg', 2627900, 1171700, 1130, 1], ['o', 'Iseltwald', 'Iseltwald', 2640076, 1173243, 570, 1], ['o', 'Giessbach Falls', 'Giessbachfälle', 2644751, 1176143, 700, 1], ['o', 'Brienz', 'Brienz', 2646300, 1178300, 570, 1], ['o', 'Neuhaus beach', 'Strandbad Neuhaus', 2628851, 1169787, 562, 0], ['o', 'Thun', 'Thun', 2614600, 1178700, 565, 1]];
