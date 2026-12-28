// the famous places of the climb from the foot to the top, the places to look from, and the fastest climbers
// [key in route.json, English, German, what is there (English, German), 1 = its name also stands in the picture of the whole wall]
export const WALL = [
  ['fuss', 'Foot of the wall', 'Wandfuss', 'The climb starts soon after midnight, in the dark. The way up to the Difficult Crack is still the easy part.', 'Kurz nach Mitternacht geht es im Dunkeln los. Bis zum Schwierigen Riss ist es noch der leichte Teil.', 1],
  ['riss', 'Difficult Crack', 'Schwieriger Riss', 'The first hard rock, with almost nothing to hold on to. Whoever struggles here should turn back.', 'Der erste schwere Fels, fast ohne Griffe. Wer hier schon Mühe hat, kehrt besser um.'],
  ['quer', 'Hinterstoisser Traverse', 'Hinterstoisser-Quergang', 'Forty metres sideways over smooth rock. In 1936 four men crossed it and took their rope with them. They could not get back, and all four died. Today ropes hang here.', 'Vierzig Meter seitwärts über glatten Fels. 1936 querten hier vier Männer und nahmen ihr Seil mit. Sie kamen nicht mehr zurück, alle vier starben. Heute hängen hier feste Seile.', 1],
  ['nest', 'Swallow’s Nest', 'Schwalbennest', 'A small ledge after the first quarter of the climb. Many climbers spend the night here.', 'Ein kleiner Absatz nach dem ersten Viertel der Kletterei. Viele verbringen hier die Nacht.'],
  ['schlauch', 'Ice Hose', 'Eisschlauch', 'A narrow gully of ice. It connects the first ice field with the second.', 'Eine enge Rinne aus Eis. Sie verbindet das erste Eisfeld mit dem zweiten.'],
  ['eis2', 'Second Ice Field', 'Zweites Eisfeld', 'A wide field of ice, about 50 degrees steep. The climb crosses it up and to the left.', 'Ein breites Eisfeld, etwa 50 Grad steil. Es geht schräg nach links hinauf.', 1],
  ['eisen', 'Flat Iron', 'Bügeleisen', 'A block of rock shaped like an iron. Stones that come loose in the White Spider fall down here.', 'Ein Felsblock in der Form eines Bügeleisens. Steine, die sich in der Spinne lösen, fallen hier herunter.'],
  ['tod', 'Death Bivouac', 'Todesbiwak', 'The best place on the wall to sleep, with room for four to six people. Max Sedlmayr and Karl Mehringer died here in 1935.', 'Der beste Schlafplatz in der Wand, für vier bis sechs Leute. Max Sedlmayr und Karl Mehringer starben hier 1935.', 1],
  ['rampe', 'Ramp', 'Rampe', 'A steep ramp of rock. It leads up to the left for about five rope lengths.', 'Eine steile Rampe aus Fels. Sie führt etwa fünf Seillängen nach links hinauf.', 1],
  ['kamin', 'Waterfall Chimney', 'Wasserfallkamin', 'Twenty metres of rock that lean out over you. When it is wet or full of ice, this is where many get into trouble.', 'Zwanzig Meter Fels, die über dich hinausragen. Bei Nässe oder Eis wird es hier heikel.'],
  ['gott', 'Traverse of the Gods', 'Götterquergang', 'A narrow band of loose rock that leads to the right. Below your feet are 400 metres of air.', 'Ein schmales, brüchiges Felsband nach rechts. Unter den Füssen sind 400 Meter Luft.', 1],
  ['spinne', 'White Spider', 'Weisse Spinne', 'An ice field with white arms like a spider. It is 45 to 50 degrees steep.', 'Ein Eisfeld mit weissen Armen wie eine Spinne. Es ist 45 bis 50 Grad steil.', 1],
  ['risse', 'Exit Cracks', 'Ausstiegsrisse', 'Narrow cracks lead out of the steep rock. In 1957 rescuers pulled Claudio Corti from here up to the ridge on a steel cable.', 'Enge Risse führen aus dem steilen Fels hinaus. 1957 zogen Retter Claudio Corti von hier an einem Stahlseil auf den Grat.', 1],
  ['gipfeleis', 'Summit Ice Field', 'Gipfeleisfeld', 'The steep rock is below you. Ice and snow lead up to the ridge.', 'Der steile Fels liegt unter dir. Über Eis und Schnee geht es zum Grat.'],
  ['gipfel', 'Summit', 'Gipfel', 'You stand at 3,967 metres. The way down goes over the west side.', 'Du stehst auf 3’967 Metern. Hinunter geht es über die Westseite.', 1]];
// where visitors can stand and look at the wall. x, y in the Swiss grid, up = metres above the ground, f = how wide the view is, t = what the eye looks at
export const LOOK = {
  gletscher: { x: 2641030, y: 1158400, up: 5, f: 56, t: [2642760, 1158800, 2990], en: 'From Eigergletscher station', de: 'Von der Station Eigergletscher' },
  trail: { x: 2642376, y: 1159495, up: 5, f: 74, t: [2642980, 1158800, 2990], en: 'From the Eiger Trail', de: 'Vom Eiger Trail' },
  scheidegg: { x: 2639960, y: 1159330, up: 6, f: 40, t: [2643060, 1158830, 3000], en: 'From Kleine Scheidegg', de: 'Von der Kleinen Scheidegg' },
  walk: { x: 2640560, y: 1158900, up: 4, f: 48, t: [2642800, 1158800, 3000], en: 'From the Jungfrau Eiger Walk', de: 'Vom Jungfrau Eiger Walk' },
  maennlichen: { x: 2638700, y: 1162300, up: 6, f: 32, t: [2642960, 1158800, 2920], en: 'From Männlichen', de: 'Vom Männlichen' },
  ferrata: { x: 2641789, y: 1158609, up: 3, f: 66, t: [2643000, 1158820, 3020], en: 'From the Rotstock', de: 'Vom Rotstock' } };
export const PEAK = [['Mönch', 2642837, 1156510, 4106], ['Jungfrau', 2640192, 1154077, 4158]];
// [name on the picture, all names, year, minutes, what was special (English, German), time in words when it is not exact]
export const RACE = [
  ['Steck', 'Ueli Steck', 2015, 142.83, 'alone, still the record', 'allein, bis heute Rekord', '2 h 22 min 50 s'],
  ['Arnold', 'Dani Arnold', 2011, 148, 'alone', 'allein', '2 h 28 min'],
  ['Bubendorfer', 'Thomas Bubendorfer', 1983, 290, 'alone', 'allein', '4 h 50 min'],
  ['Messner', 'Reinhold Messner, Peter Habeler', 1974, 600, 'two on one rope', 'zu zweit an einem Seil', '10 h'],
  ['Tiefenthaler', 'Laura Tiefenthaler', 2022, 900, 'alone', 'allein', '15 h'],
  ['Destivelle', 'Catherine Destivelle', 1992, 1020, 'alone, in winter', 'allein, im Winter', '17 h'],
  ['Waschak', 'Leo Forstenlechner, Erich Waschak', 1950, 1080, 'the first in a single day', 'die Ersten an einem Tag', '18 h'],
  ['Heckmair', 'Heckmair, Vörg, Kasparek, Harrer', 1938, 4400, 'the first ever', 'die Ersten überhaupt', '']];
