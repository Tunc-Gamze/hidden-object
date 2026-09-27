// Validate against the smallest supported scene, including 44px touch targets.
// All returned positions remain normalized; pixels are used only for collision checks.
export function placementBounds(object, level) {
  const width = level.placement?.minSceneWidth ?? 279;
  const height = width * level.scene.height / level.scene.width;
  const angle = (object.rotation || 0) * Math.PI / 180;
  const visualWidth = Math.abs(object.width * width * Math.cos(angle)) + Math.abs(object.height * height * Math.sin(angle));
  const visualHeight = Math.abs(object.width * width * Math.sin(angle)) + Math.abs(object.height * height * Math.cos(angle));
  return { x: object.x * width, y: object.y * height,
    width: Math.max(44, object.hit.width * width, visualWidth),
    height: Math.max(44, object.hit.height * height, visualHeight) };
}

export function fits(object, placed, level) {
  const bounds = placementBounds(object, level);
  const width = level.placement?.minSceneWidth ?? 279;
  const height = width * level.scene.height / level.scene.width;
  if (![object.x, object.y].every(Number.isFinite) || bounds.x < bounds.width / 2 || bounds.y < bounds.height / 2 || bounds.x + bounds.width / 2 > width || bounds.y + bounds.height / 2 > height) return false;
  const gap = level.placement?.gap ?? .5;
  return placed.every(other => {
    const b = placementBounds(other, level);
    return Math.abs(bounds.x - b.x) >= (bounds.width + b.width) / 2 + gap || Math.abs(bounds.y - b.y) >= (bounds.height + b.height) / 2 + gap;
  });
}

function shuffle(items, random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Resolves a catalog into independent run objects; never mutates level data. */
export function createPlacement(level, previous = [], random = Math.random) {
  const old = new Map(previous.map(object => [object.id, object]));
  const candidates = level.objects.map(object => {
    const positions = object.possiblePositions?.length ? object.possiblePositions : [{ x: object.x, y: object.y }];
    return shuffle(positions, random).map(position => ({ ...object, x: position.x, y: position.y }));
  });
  const changed = object => !old.has(object.id) || object.x !== old.get(object.id).x || object.y !== old.get(object.id).y;
  const budget = Math.min(100000, Math.max(0, Math.floor(level.placement?.maxAttempts ?? 10000)));

  // First try to move every object. If constrained, permit unchanged positions.
  for (const requireChange of [true, false]) {
    let attempts = 0;
    const chosen = [];
    function search(index) {
      if (index === candidates.length) return [...chosen];
      for (const object of candidates[index]) {
        if (++attempts > budget) return null;
        if (requireChange && !changed(object) || !fits(object, chosen, level)) continue;
        chosen.push(object);
        const result = search(index + 1);
        if (result) return result;
        chosen.pop();
      }
      return null;
    }
    const result = search(0);
    if (result) return result;
  }

  // Designer-authored baseline is a finite, validated fallback, never random XY.
  const fallback = [];
  for (const object of level.objects) {
    const baseline = { ...object };
    if (!fits(baseline, fallback, level)) throw new Error(`No safe placement for level ${level.id}`);
    fallback.push(baseline);
  }
  return fallback;
}
