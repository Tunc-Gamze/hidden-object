// Where objects may rest, in scene pixels (rooms 2–12: 1200×960, reading room: 1200×800).
// [x1, x2, y]       a ledge/shelf/table edge: an object's bottom sits on y.
// [x1, x2, y1, y2]  an area (rug, floor, table top): the bottom lands anywhere between y1 and y2.
// Positions are sampled at random along these, so placements differ every run.
export const roomSurfaces = {
  'reading-room': [
    [108, 276, 262], [384, 672, 350], [744, 1008, 206], [744, 1008, 318], [744, 1008, 402],
    [552, 720, 398], [804, 1140, 444], [228, 444, 510], [936, 1056, 566],
    [240, 1020, 620, 735], [36, 204, 690, 770],
  ],
  kitchen: [ // wizard
    [72, 250, 245], [72, 250, 506], [350, 750, 296], [672, 796, 227], [935, 1095, 305],
    [380, 810, 505, 560], [997, 1123, 615], [689, 829, 768], [96, 223, 752],
    [260, 640, 760, 880], [40, 1160, 885, 935],
  ],
  greenhouse: [ // alchemy
    [75, 238, 242], [520, 726, 220], [290, 520, 312], [928, 1126, 331], [70, 240, 486], [75, 240, 612],
    [380, 830, 505, 565], [995, 1150, 618], [98, 233, 773], [685, 823, 764],
    [330, 600, 775, 870], [40, 1160, 885, 935],
  ],
  atelier: [ // victorian
    [340, 815, 246], [75, 240, 273], [945, 1130, 323], [330, 470, 500], [700, 870, 575],
    [76, 250, 536], [975, 1140, 616], [93, 252, 814], [380, 880, 770, 900], [40, 1160, 885, 935],
  ],
  attic: [ // spaceship
    [60, 260, 222], [320, 570, 301], [690, 850, 197], [946, 1150, 329], [70, 248, 384], [82, 240, 488],
    [370, 555, 540], [694, 862, 507], [998, 1130, 619], [693, 827, 764], [93, 230, 775],
    [300, 545, 808], [40, 1160, 885, 935],
  ],
  archive: [ // collector
    [64, 250, 242], [646, 842, 224], [315, 545, 310], [954, 1110, 315], [62, 278, 367], [75, 270, 507],
    [380, 830, 505, 575], [996, 1133, 616], [90, 231, 785], [666, 827, 785],
    [330, 600, 780, 880], [40, 1160, 885, 935],
  ],
  'pirate-cabin': [
    [74, 246, 230], [664, 826, 212], [344, 536, 298], [954, 1116, 316], [950, 1110, 415], [92, 218, 478],
    [380, 830, 505, 575], [996, 1133, 616], [90, 231, 785], [666, 827, 785],
    [330, 600, 780, 880], [40, 1160, 885, 935],
  ],
  'winter-lodge': [
    [74, 246, 220], [300, 620, 266], [630, 970, 234], [954, 1126, 338], [75, 255, 505],
    [380, 830, 505, 575], [986, 1143, 617], [666, 816, 768], [96, 223, 752],
    [260, 640, 760, 880], [40, 1160, 885, 935],
  ],
  'pharaoh-tomb': [
    [64, 250, 242], [646, 842, 224], [334, 546, 298], [954, 1116, 316], [62, 278, 367], [75, 270, 507],
    [440, 740, 462], [986, 1143, 558], [90, 231, 785], [666, 827, 785],
    [305, 595, 768], [345, 555, 808], [40, 1160, 885, 935],
  ],
  'sunken-ship': [
    [70, 230, 205], [960, 1100, 293], [975, 1145, 587], [615, 785, 158],
    [380, 880, 360], [370, 890, 460], [360, 900, 560], [70, 240, 515],
    [90, 231, 776], [675, 795, 688], [330, 600, 780, 880], [40, 1160, 885, 935],
  ],
  'toy-workshop': [
    [64, 256, 210], [334, 546, 288], [954, 1136, 320], [630, 860, 212], [62, 278, 367], [75, 270, 507],
    [380, 830, 505, 575], [996, 1133, 616], [80, 230, 778], [666, 816, 768],
    [300, 640, 780, 890], [40, 1160, 885, 935],
  ],
  observatory: [
    [74, 246, 230], [344, 536, 298], [654, 826, 212], [954, 1110, 315], [62, 278, 367], [75, 270, 507],
    [380, 830, 505, 575], [996, 1133, 616], [90, 231, 785], [666, 827, 785],
    [330, 600, 780, 880], [40, 1160, 885, 935],
  ],
};

// Per-level difficulty, in level order. decoys: look-alike props that are not on the list.
// tilt: max random rotation (deg). blend: 0–1, how much objects fade into the room.
// silhouette: checklist shows outlines instead of coloured pictures.
// revealTurkish: from room 4 on, the list shows only the English word; the Turkish meaning
// appears when the object is found, so the player has to read the English word.
export const difficultyCurve = [
  { decoys: 0, tilt: 10, blend: 0 },
  { decoys: 3, tilt: 12, blend: .05 },
  { decoys: 4, tilt: 15, blend: .1 },
  { decoys: 5, tilt: 18, blend: .15, revealTurkish: true },
  { decoys: 6, tilt: 20, blend: .2, revealTurkish: true },
  { decoys: 7, tilt: 22, blend: .25, revealTurkish: true },
  { decoys: 8, tilt: 25, blend: .3, revealTurkish: true },
  { decoys: 9, tilt: 28, blend: .35, revealTurkish: true },
  { decoys: 10, tilt: 30, blend: .4, revealTurkish: true },
  { decoys: 11, tilt: 32, blend: .45, silhouette: true, revealTurkish: true },
  { decoys: 12, tilt: 35, blend: .5, silhouette: true, revealTurkish: true },
  { decoys: 14, tilt: 40, blend: .55, silhouette: true, revealTurkish: true },
];
