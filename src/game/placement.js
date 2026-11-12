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

// A random resting point on the room's authored surfaces: the object's bottom sits on the surface.
function surfacePoint(object, level, random) {
  const surfaces = level.surfaces;
  const weights = surfaces.map(s => s.x2 - s.x1 + .04);
  let pick = random() * weights.reduce((a, b) => a + b, 0);
  const surface = surfaces.find((_, i) => (pick -= weights[i]) < 0) ?? surfaces[surfaces.length - 1];
  const x = surface.x1 + random() * (surface.x2 - surface.x1);
  const bottom = surface.y1 + random() * (surface.y2 - surface.y1);
  const tilt = level.maxTilt ?? 0;
  return { x, y: bottom - object.height * .45, rotation: (object.rotation || 0) + (random() * 2 - 1) * tilt };
}

const SURFACE_CANDIDATES = 40;

/** Resolves a catalog into independent run objects; never mutates level data. */
export function createPlacement(level, previous = [], random = Math.random) {
  const old = new Map(previous.map(object => [object.id, object]));
  const free = level.surfaces?.length > 0;
  const makeCandidates = () => level.objects.map(object => {
    if (free) return Array.from({ length: SURFACE_CANDIDATES }, () => ({ ...object, ...surfacePoint(object, level, random) }));
    const positions = object.possiblePositions?.length ? object.possiblePositions : [{ x: object.x, y: object.y }];
    return shuffle(positions, random).map(position => ({ ...object, x: position.x, y: position.y }));
  });
  const changed = object => !old.has(object.id) || object.x !== old.get(object.id).x || object.y !== old.get(object.id).y;
  const budget = Math.min(100000, Math.max(0, Math.floor(level.placement?.maxAttempts ?? 10000)));

  // Free placement retries with fresh random points; authored positions first try to move
  // every object, then permit unchanged positions.
  const rounds = free ? [true, true, true, true, true, true] : [true, false];
  for (const requireChange of rounds) {
    const candidates = makeCandidates();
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

  // Designer-authored baseline is a finite, validated fallback.
  const fallback = [];
  for (const object of level.objects) {
    const baseline = { ...object };
    if (!fits(baseline, fallback, level)) throw new Error(`No safe placement for level ${level.id}`);
    fallback.push(baseline);
  }
  return fallback;
}

/**
 * Look-alike props that are not on the checklist. Purely visual: tapping one counts as a miss.
 * They never cover a target's centre, so every target stays visible and tappable.
 */
export function createDecoys(level, objects, random = Math.random) {
  const count = Math.min(level.decoyCount ?? 0, level.decoyPool?.length ?? 0);
  if (!count || !level.surfaces?.length || !objects.length) return [];
  const { width, height } = objects[0];
  const sprites = shuffle(level.decoyPool, random).slice(0, count);
  const clear = (point, others, factor) => others.every(other =>
    Math.abs(point.x - other.x) > width * factor || Math.abs(point.y - other.y) > height * factor);
  const decoys = [];
  for (const sprite of sprites) {
    for (let attempt = 0; attempt < 60; attempt++) {
      const point = surfacePoint({ width, height, rotation: 0 }, level, random);
      if (point.x < width / 2 || point.x > 1 - width / 2 || point.y < height / 2 || point.y > 1 - height / 2) continue;
      if (!clear(point, objects, .62) || !clear(point, decoys, .5)) continue;
      decoys.push({ id: `decoy-${decoys.length}`, sprite, width, height, ...point });
      break;
    }
  }
  return decoys;
}
