// The places from which this page looks around. x, y = Swiss map metres, z = metres above the sea or up = metres above the ground, az = direction, tile = the finest ground around it
export const P = {
  south: { en: 'From the terrace to the glacier', de: 'Von der Terrasse zum Gletscher', x: 2641908.08, y: 1155272.7, z: 3573.42, rail: true, az: 146, pitch: -9, tel: 7.5, fov: 50, tile: 'sphinx' },
  north: { en: 'From the terrace to the lowlands', de: 'Von der Terrasse ins Mittelland', x: 2641893.8, y: 1155280.05, z: 3573.5, rail: true, az: 330, pitch: -9, tel: 5, fov: 54, tile: 'sphinx' },
  snow: { en: 'Standing on the snow', de: 'Auf dem Schnee', x: 2642110, y: 1155205, up: 1.8, az: 262, pitch: 9, tel: 7, fov: 58, tile: 'sphinx' },
  hut: { en: 'On the way to the hut', de: 'Auf dem Weg zur Hütte', x: 2643290, y: 1155850, up: 2, az: 230, pitch: 0, tel: 7, fov: 58, tile: 'hut' },
  air: { en: 'From the air', de: 'Aus der Luft', x: 2644700, y: 1151700, z: 4420, az: 322, pitch: -10, tel: 4, fov: 50, tile: 'joch' } };
// summits and places with the heights of the national map: name, x, y, height, 1 = a place without a height
export const PEAK = [['Jungfrau', 2640192, 1154077, 4158], ['Mönch', 2642837, 1156510, 4106], ['Eiger', 2643436, 1158638, 3967], ['Aletschhorn', 2642627, 1146132, 4194], ['Finsteraarhorn', 2652736, 1154237, 4274], ['Gross Fiescherhorn', 2647766, 1155750, 4049], ['Gross Wannenhorn', 2650555, 1149383, 3906], ['Dreieckhorn', 2644658, 1147569, 3811], ['Trugberg', 2644235, 1155198, 3932], ['Rottalhorn', 2640558, 1153548, 3971],
  ['Männlichen', 2638690, 1162950, 2342], ['Niesen', 2616363, 1166131, 2362], ['Schilthorn', 2630388, 1156298, 2970], ['Faulhorn', 2642883, 1169443, 2681], ['Kleine Scheidegg', 2640012, 1159401, 2061, 1], ['Wengen', 2636934, 1161705, 1275, 1], ['Interlaken', 2632574, 1170716, 566, 1]];
// for the picture from the air
export const HERE = { en: 'Jungfraujoch', de: 'Jungfraujoch', x: 2641908, y: 1155279, z: 3592 };
