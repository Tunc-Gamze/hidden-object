import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createPlacement, fits } from '../src/game/placement.js';
import { GameSession } from '../src/game/session.js';
import { readingRoom } from '../src/levels/reading-room.js';

function seeded(seed) {
  return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
}

test('200 replays change all eight targets, use authored positions and never overlap', () => {
  const snapshot = JSON.stringify(readingRoom);
  const random = seeded(42);
  let previous = [];
  for (let run = 0; run < 200; run++) {
    const objects = createPlacement(readingRoom, previous, random);
    objects.forEach((object, i) => {
      assert.ok(readingRoom.objects[i].possiblePositions.some(p => p.x === object.x && p.y === object.y));
      if (previous.length) assert.ok(object.x !== previous[i].x || object.y !== previous[i].y);
      for (const minSceneWidth of [279, 294, 366, 720, 1080]) {
        assert.ok(fits(object, objects.slice(0, i), { ...readingRoom, placement: { ...readingRoom.placement, minSceneWidth } }));
      }
    });
    previous = objects;
  }
  assert.equal(JSON.stringify(readingRoom), snapshot);
});

test('restart moves targets, resets state and hints return current coordinates', () => {
  let now = 0;
  const game = new GameSession(readingRoom, () => now, seeded(7));
  for (let run = 0; run < 5; run++) {
    const previous = game.objects;
    assert.equal(game.useHint(() => 0), game.objects[0]);
    game.miss();
    game.objects.forEach(object => game.find(object.id));
    now += 60000;
    game.restart();
    assert.equal(game.elapsedMs, 0);
    assert.equal(game.mistakes, 0);
    assert.equal(game.usedHints, 0);
    assert.equal(game.remainingHints, 3);
    assert.equal(game.score, 1000);
    assert.equal(game.found.size, 0);
    assert.equal(game.complete, false);
    assert.ok(game.objects.every((object, i) => object.x !== previous[i].x || object.y !== previous[i].y));
  }
});

test('bounded search falls back to safe baseline, impossible baseline fails explicitly', () => {
  const crowded = { ...readingRoom, objects: readingRoom.objects.map(object => ({ ...object, possiblePositions: [{ x: .5, y: .5 }] })) };
  const result = createPlacement(crowded, [], seeded(1));
  assert.deepEqual(result.map(({x,y}) => ({x,y})), readingRoom.objects.map(({x,y}) => ({x,y})));
  const limited = { ...readingRoom, placement: { ...readingRoom.placement, maxAttempts: 0 } };
  assert.deepEqual(createPlacement(limited).map(o=>o.x), readingRoom.objects.map(o=>o.x));
  assert.throws(() => createPlacement({...crowded, objects: crowded.objects.map(o=>({...o,x:.5,y:.5}))}), /No safe placement/);
});

test('legacy single-position data still plays and reroll:false retains placement', () => {
  const level = {...readingRoom,objects:readingRoom.objects.map(({possiblePositions,...object})=>object)};
  const objects = createPlacement(level, level.objects, seeded(3));
  assert.deepEqual(objects, level.objects);
  const game = new GameSession(readingRoom);
  const initial = game.objects;
  game.restart({reroll:false});
  assert.equal(game.objects, initial);
});
