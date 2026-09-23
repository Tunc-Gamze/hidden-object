// All positions are normalized to the scene: 0 = left/top, 1 = right/bottom.
// Visual size and hit area are independent; the UI also enforces 44px targets.
export const readingRoom = {
  id: 'reading-room',
  label: 'ODA 01',
  name: 'Bir öğleden sonra',
  subtitle: 'Okuma odası',
  difficulty: 'Rahat',
  availableHints: 3,
  timeLimitSeconds: null, // Optional metadata for a future timed mode; not enforced yet.
  score: {}, // Optional overrides; defaults live in game/config.js.
  scene: { image: '/assets/reading-room.svg', width: 1200, height: 800, description: 'Güneş alan, kitaplık, yeşil koltuk ve çalışma masası bulunan sıcak bir okuma odası.' },
  objects: [
    { id: 'key', name: 'Anahtar', sprite: 'key', x: .778, y: .803, width: .052, height: .05, hit: { width: .075, height: .075 }, difficulty: 'hard', rotation: -22 },
    { id: 'glasses', name: 'Gözlük', sprite: 'glasses', x: .294, y: .562, width: .072, height: .038, hit: { width: .085, height: .065 }, difficulty: 'hard', rotation: -9 },
    { id: 'book', name: 'Kitap', sprite: 'book', x: .557, y: .788, width: .075, height: .087, hit: { width: .085, height: .1 }, difficulty: 'easy', rotation: 12 },
    { id: 'cup', name: 'Kupa', sprite: 'cup', x: .541, y: .503, width: .052, height: .065, hit: { width: .07, height: .085 }, difficulty: 'easy', rotation: 0 },
    { id: 'clock', name: 'Saat', sprite: 'clock', x: .773, y: .23, width: .065, height: .09, hit: { width: .08, height: .105 }, difficulty: 'easy', rotation: 0 },
    { id: 'feather', name: 'Tüy', sprite: 'feather', x: .19, y: .802, width: .067, height: .08, hit: { width: .085, height: .095 }, difficulty: 'hard', rotation: 28 },
    { id: 'scissors', name: 'Makas', sprite: 'scissors', x: .886, y: .532, width: .054, height: .067, hit: { width: .075, height: .08 }, difficulty: 'hard', rotation: 65 },
    { id: 'star', name: 'Yıldız', sprite: 'star', x: .159, y: .278, width: .047, height: .063, hit: { width: .07, height: .085 }, difficulty: 'easy', rotation: -12 },
  ],
};
