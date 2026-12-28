// the town: what the 3D engine and the page need to know about Zürich. Metres from the middle of the picture (LV95 2683450 / 1247200), height from the lake
export const TOWN = {
  z: 406, haze: 30000,
  old: [-70, 130, 330, 480],
  // kinds: x, y, 2 church, 4 large house, 0 house
  kinds: [],
  // spires in their real colour: x, y, height above the lake from where the roof is a spire, 1 green copper 2 red 3 dark
  spires: [[-172, -74, 40, 1], [135, 391, 52, 1], [-192, 83, 48, 3], [-310, 157, 26, 1]],
  // tower clocks that show the time of the walk: x, y, height, radius, distance of the wall from the middle, direction
  clocks: [[-192.2, 83, 44.6, 4.35, 5.3, -8], [-156.4, -63.5, 43.4, 2.9, 4.15, 3.5]],
  // the round tops of the two towers of the Grossmünster: x, y, height, then radius and height of every ring
  domes: [[25.1, -8.3, 61.3, [[3.1, 0], [3.2, 1.8], [2.7, 3.6], [1.6, 5.1], [.6, 5.9], [.25, 6.3], [0, 9]]], [14.8, -22.9, 61.3, [[3.1, 0], [3.2, 1.8], [2.7, 3.6], [1.6, 5.1], [.6, 5.9], [.25, 6.3], [0, 9]]]],
  // the Polybahn, bottom and top
  cable: [[42, 690, 9], [204, 724, 43]],
  hero: { x: -90, y: -120, z: 14, d: 620, el: 13, az: 165, up: .12 }, night: { x: -70, y: -60, z: 12, d: 420, el: 12, az: 20 },
  hills: [[-4030, -2180, 475, 'Uetliberg', 871], [35250, -40600, 2240, 'Glärnisch', 2914], [29100, -61250, 2460, 'Tödi', 3613]]
};
