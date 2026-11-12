// All positions are normalized to the scene: 0 = left/top, 1 = right/bottom.
// Visual size and hit area are independent; the UI also enforces 44px targets.
// x/y retain the validated baseline. possiblePositions are normalized (0–1), not percentages.
export const readingRoom = {
  id: 'reading-room',
  label: 'ODA 01',
  name: 'Bir öğleden sonra',
  subtitle: 'Okuma odası',
  difficulty: 'Rahat',
  availableHints: 3,
  timeLimitSeconds: null, // Optional metadata for a future timed mode; not enforced yet.
  score: {}, // Optional overrides; defaults live in game/config.js.
  placement: { minSceneWidth: 336, gap: .5, maxAttempts: 10000 },
  scene: { image: '/assets/reading-room.svg', width: 1200, height: 800, description: 'Güneş alan, kitaplık, yeşil koltuk ve çalışma masası bulunan sıcak bir okuma odası.' },
  objects: [
    { id: 'key', possiblePositions: [{ x: .778, y: .803 }, { x: .72, y: .53 }, { x: .30, y: .66 }, { x: .65, y: .38 }], name: 'Anahtar', sprite: 'key', x: .778, y: .803, width: .052, height: .05, hit: { width: .075, height: .075 }, difficulty: 'hard', rotation: -22 },
    { id: 'glasses', possiblePositions: [{ x: .294, y: .562 }, { x: .53, y: .51 }, { x: .81, y: .38 }, { x: .89, y: .53 }], name: 'Gözlük', sprite: 'glasses', x: .294, y: .562, width: .072, height: .038, hit: { width: .085, height: .065 }, difficulty: 'hard', rotation: -9 },
    { id: 'book', possiblePositions: [{ x: .557, y: .788 }, { x: .30, y: .66 }, { x: .72, y: .53 }, { x: .83, y: .70 }], name: 'Kitap', sprite: 'book', x: .557, y: .788, width: .075, height: .087, hit: { width: .085, height: .1 }, difficulty: 'easy', rotation: 12 },
    { id: 'cup', possiblePositions: [{ x: .541, y: .503 }, { x: .89, y: .51 }, { x: .65, y: .38 }, { x: .83, y: .70 }], name: 'Kupa', sprite: 'cup', x: .541, y: .503, width: .052, height: .065, hit: { width: .07, height: .085 }, difficulty: 'easy', rotation: 0 },
    { id: 'clock', possiblePositions: [{ x: .773, y: .23 }, { x: .16, y: .278 }, { x: .81, y: .38 }, { x: .72, y: .50 }], name: 'Saat', sprite: 'clock', x: .773, y: .23, width: .065, height: .09, hit: { width: .08, height: .105 }, difficulty: 'easy', rotation: 0 },
    { id: 'feather', possiblePositions: [{ x: .19, y: .802 }, { x: .294, y: .562 }, { x: .557, y: .788 }, { x: .89, y: .532 }], name: 'Tüy', sprite: 'feather', x: .19, y: .802, width: .067, height: .08, hit: { width: .085, height: .095 }, difficulty: 'hard', rotation: 28 },
    { id: 'scissors', possiblePositions: [{ x: .886, y: .532 }, { x: .778, y: .803 }, { x: .72, y: .53 }, { x: .30, y: .66 }], name: 'Makas', sprite: 'scissors', x: .886, y: .532, width: .054, height: .067, hit: { width: .075, height: .08 }, difficulty: 'hard', rotation: 65 },
    { id: 'star', possiblePositions: [{ x: .159, y: .278 }, { x: .773, y: .23 }, { x: .294, y: .562 }, { x: .19, y: .802 }], name: 'Yıldız', sprite: 'star', x: .159, y: .278, width: .047, height: .063, hit: { width: .07, height: .085 }, difficulty: 'easy', rotation: -12 },
  ],
};

// Bilingual labels are data, shared by checklist, accessibility and found feedback.
const names = { key:['Key','Anahtar'], glasses:['Glasses','Gözlük'], book:['Book','Kitap'], cup:['Cup','Kupa'], clock:['Alarm Clock','Çalar Saat'], feather:['Feather','Tüy'], scissors:['Scissors','Makas'], star:['Star Ornament','Yıldız Süsü'] };
for (const object of readingRoom.objects) {
  [object.englishName, object.turkishName] = names[object.id];
  object.name = object.turkishName;
  object.category = 'study';
  // Introductory targets are deliberately more legible than later room targets.
  object.width = .116;
  object.height = .14;
}
readingRoom.theme = 'cozy-study';
readingRoom.targetPool = readingRoom.objects.map(object => object.id);
readingRoom.targetCount = readingRoom.objects.length;
readingRoom.clutterAmount = 18;
readingRoom.objectScaleRange = [.116,.116];
readingRoom.spawnZones = readingRoom.objects.flatMap(object => object.possiblePositions);
