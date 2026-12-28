// where the camera stands. x and y of the point it looks at, how far away, direction of the compass, how steep it looks down, height above the ground, or above the sea when it is over 500
export const PLACE = {
  tal: [2636200, 1157600, 7600, 176, .24, 0], lauterbrunnen: [2635870, 1160080, 1750, 205, .24, 60], staubbach: [2635790, 1159945, 900, 288, .10, 120], muerren: [2634990, 1156760, 1650, 252, .36, 0], muerrenbach: [2635180, 1156092, 1250, 262, .12, 90],
  gimmelwald: [2634860, 1155260, 1250, 288, .40, 0], stechelberg: [2635450, 1156150, 2300, 200, .36, 960], truemmelbach: [2636420, 1157850, 1100, 140, .30, 930], wengen: [2636960, 1161420, 1900, 166, .28, 40] };
// the flight stops at these places
export const FLIGHT = ['lauterbrunnen', 'staubbach', 'truemmelbach', 'stechelberg', 'muerrenbach', 'gimmelwald', 'muerren', 'wengen'];
export const PEAKS = [['Jungfrau', 2640192, 1154077, 4158], ['Mönch', 2642835, 1156513, 4106], ['Eiger', 2643436, 1158638, 3967], ['Schilthorn', 2630360, 1156360, 2970], ['Breithorn', 2633652, 1147562, 3780], ['Grosshorn', 2636212, 1148509, 3754], ['Mittaghorn', 2637924, 1149779, 3890], ['Männlichen', 2638480, 1162950, 2342], ['Bietenhorn', 2633200, 1158030, 2756], ['Lauberhorn', 2639270, 1160260, 2472]];
// signs that stand close together lean away from each other
export const LEAN = { muerren: 1, gimmelwald: -1, staubbach: 1, muerrenbach: 1 };
// height of the lower edge of the snow in the middle of every month, and the hour that shows the valley best
export const SNOW = [1050, 1000, 1250, 1650, 2150, 2650, 3100, 3250, 3000, 2600, 1850, 1300];
