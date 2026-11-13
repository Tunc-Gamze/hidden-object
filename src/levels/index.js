import { readingRoom } from './reading-room.js';
import { collectionRooms } from './collection-rooms.js';
import { roomSurfaces, difficultyCurve } from './room-surfaces.js';

const ordered = [readingRoom, ...collectionRooms];

// Attach free-placement surfaces (normalized 0–1) and the difficulty curve to every level.
// Decoys are drawn from other rooms' objects so they never match this room's checklist.
export const levels = ordered.map((level, index) => {
  const { width, height } = level.scene;
  const surfaces = (roomSurfaces[level.id] ?? []).map(([x1, x2, y1, y2 = y1]) => ({ x1: x1 / width, x2: x2 / width, y1: y1 / height, y2: y2 / height }));
  const own = new Set(level.objects.map(object => object.sprite));
  const decoyPool = [...new Set(ordered.flatMap(other => other.objects.map(object => object.sprite)))].filter(sprite => !own.has(sprite));
  const { decoys = 0, tilt = 0, blend = 0, silhouette = false, revealTurkish = false } = difficultyCurve[index] ?? {};
  return Object.assign(level, { surfaces, decoyPool, decoyCount: decoys, maxTilt: tilt, blend, silhouette, revealTurkish });
});
export const initialLevel = levels[0];
