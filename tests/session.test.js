import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GameSession, formatTime } from '../src/game/session.js';
import { readingRoom } from '../src/levels/reading-room.js';

test('found targets cannot be counted twice; invalid targets do not count', () => {
  const game = new GameSession(readingRoom, () => 0);
  assert.equal(game.find('key'), true);
  assert.equal(game.find('key'), false);
  assert.equal(game.find('missing'), false);
  assert.equal(game.remaining, 7);
  assert.equal(game.mistakes, 0);
});

test('completion freezes elapsed time and rejects further input', () => {
  let now = 100;
  const game = new GameSession(readingRoom, () => now);
  game.miss();
  game.miss();
  now = 65100;
  readingRoom.objects.forEach(object => game.find(object.id));
  assert.equal(game.complete, true);
  assert.equal(game.remaining, 0);
  now = 99100;
  game.miss();
  assert.equal(game.mistakes, 2);
  assert.equal(game.elapsedMs, 65000);
  assert.equal(formatTime(game.elapsedMs), '01:05');
});

test('replay clears finds, errors, completion and elapsed time', () => {
  let now = 0;
  const game = new GameSession(readingRoom, () => now);
  game.miss();
  readingRoom.objects.forEach(object => game.find(object.id));
  assert.equal(game.complete, true); // A completion at zero is still completed.
  now = 100000;
  game.restart();
  assert.equal(game.complete, false);
  assert.equal(game.found.size, 0);
  assert.equal(game.mistakes, 0);
  assert.equal(game.remaining, 8);
  assert.equal(game.elapsedMs, 0);
  now += 1500;
  assert.equal(game.elapsedMs, 1500);
  assert.equal(game.find('key'), true);
});

test('level has eight unique, in-bounds targets with separated mobile hit areas', () => {
  assert.equal(readingRoom.objects.length, 8);
  assert.equal(new Set(readingRoom.objects.map(object => object.id)).size, 8);
  for (const width of [279, 294, 334, 366, 720, 1080]) {
    const height = width * readingRoom.scene.height / readingRoom.scene.width;
    const boxes = readingRoom.objects.map(object => {
      assert.ok(object.width > 0 && object.height > 0);
      const w = Math.max(44, width * object.hit.width);
      const h = Math.max(44, height * object.hit.height);
      const x = object.x * width - w / 2;
      const y = object.y * height - h / 2;
      assert.ok(x >= 0 && y >= 0 && x + w <= width && y + h <= height);
      return { x, y, w, h, id: object.id };
    });
    boxes.forEach((a, i) => boxes.slice(i + 1).forEach(b => {
      const overlap = a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
      assert.equal(overlap, false, `${width}px: ${a.id} overlaps ${b.id}`);
    }));
  }
});

test('hints select only unfound targets, cost 50 and never find the target', () => {
  const game = new GameSession(readingRoom, () => 0);
  game.find('key');
  assert.equal(game.useHint(() => 0).id, 'glasses');
  assert.equal(game.found.size, 1);
  assert.equal(game.usedHints, 1);
  assert.equal(game.remainingHints, 2);
  assert.equal(game.score, 950);
  game.useHint(() => .99);
  game.useHint(() => .5);
  assert.equal(game.useHint(), null);
  assert.equal(game.score, 850);
  assert.equal(game.usedHints, 3);
});

test('score applies penalties and one completion bonus; time has no effect', () => {
  let now = 0;
  const game = new GameSession(readingRoom, () => now);
  assert.equal(game.score, 1000);
  game.miss();
  game.useHint(() => 0);
  assert.equal(game.score, 930);
  now = 999999;
  readingRoom.objects.forEach(object => game.find(object.id));
  assert.equal(game.score, 1430);
  assert.equal(game.find('key'), false);
  assert.equal(game.miss(), false);
  assert.equal(game.useHint(), null);
  assert.equal(game.score, 1430);
  game.restart();
  assert.equal(game.score, 1000);
  assert.equal(game.usedHints, 0);
  assert.equal(game.remainingHints, 3);
});

test('score clamps to zero at each penalty and can earn completion bonus afterward', () => {
  const game = new GameSession(readingRoom, () => 0);
  for (let i = 0; i < 60; i++) game.miss();
  game.useHint();
  assert.equal(game.score, 0);
  readingRoom.objects.forEach(object => game.find(object.id));
  assert.equal(game.score, 500);
});

test('level overrides change rules without changing the engine', () => {
  const level = { ...readingRoom, availableHints: 1, score: { initial: 90, hintPenalty: 5, mistakePenalty: 10, completionBonus: 30 } };
  const game = new GameSession(level, () => 0);
  game.useHint();
  game.miss();
  assert.equal(game.score, 75);
  assert.equal(game.remainingHints, 0);
  readingRoom.objects.forEach(object => game.find(object.id));
  assert.equal(game.score, 105);
  assert.equal(new GameSession({...readingRoom, availableHints: 0}).useHint(), null);
});

test('time formatting supports zero and durations over an hour', () => {
  assert.equal(formatTime(0), '00:00');
  assert.equal(formatTime(59999), '00:59');
  assert.equal(formatTime(3600000), '60:00');
});
