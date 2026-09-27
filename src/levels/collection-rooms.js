// Four generous shelf/worktop rows. Coordinates refer to visible supporting surfaces.
const columns = [.12, .37, .62, .87];
const surfaces = [.19, .43, .67, .91];
const catalog = [
  ['key', 'Anahtar', .66], ['glasses', 'Gözlük', .67], ['book', 'Kitap', .89],
  ['cup', 'Kupa', .87], ['clock', 'Saat', .94], ['feather', 'Tüy', .91],
  ['scissors', 'Makas', .90], ['star', 'Yıldız', .96], ['leaf', 'Yaprak', .90],
  ['bottle', 'Şişe', .90], ['compass', 'Pusula', .93], ['bell', 'Çan', .94],
];

function room({ id, name, subtitle, count, hints, difficulty, number, size, positionCount }) {
  const objects = catalog.slice(0, count).map(([id, name, bottom], index) => {
    const width = size;
    const height = size * 1.05;
    const renderedHeight = Math.min(width * 1200 * .84, height * 960);
    const slots = surfaces.flatMap(y => columns.map(x => ({ x, y: y - renderedHeight * (bottom - .5) / 960 })));
    // Spread each object's alternatives over distinct rows and columns.
    const possiblePositions = Array.from({ length: positionCount }, (_, offset) => slots[(index + offset * 5) % slots.length]);
    return { id, name, sprite: id, ...slots[index], possiblePositions, width, height, hit: { width: .09, height: .10 }, rotation: 0 };
  });
  return {
    id, name, subtitle, label: `ODA ${String(number).padStart(2, '0')}`, difficulty,
    availableHints: hints, timeLimitSeconds: null, score: {},
    placement: { minSceneWidth: 279, gap: 2, maxAttempts: 10000 },
    scene: { image: `/assets/${id}.svg`, width: 1200, height: 960, description: `${subtitle}: raflarda ve çalışma yüzeylerinde saklanmış eşyalar.` },
    objects,
  };
}

export const collectionRooms = [
  room({ id: 'kitchen', name: 'Sabah hazırlığı', subtitle: 'Kır mutfağı', number: 2, count: 9, hints: 3, difficulty: 'Kolay', size: .080, positionCount: 4 }),
  room({ id: 'greenhouse', name: 'Yaprakların arasında', subtitle: 'Kış bahçesi', number: 3, count: 10, hints: 3, difficulty: 'Orta', size: .078, positionCount: 6 }),
  room({ id: 'atelier', name: 'Yarım kalan işler', subtitle: 'Sanat atölyesi', number: 4, count: 11, hints: 2, difficulty: 'Dikkatli', size: .076, positionCount: 8 }),
  room({ id: 'attic', name: 'Tozlu hatıralar', subtitle: 'Tavan arası', number: 5, count: 12, hints: 2, difficulty: 'Zor', size: .074, positionCount: 10 }),
  room({ id: 'archive', name: 'Son küçük sır', subtitle: 'Merak dolabı', number: 6, count: 12, hints: 1, difficulty: 'Usta', size: .072, positionCount: 16 }),
];
