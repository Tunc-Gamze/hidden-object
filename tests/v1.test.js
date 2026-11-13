import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { levels } from '../src/levels/index.js';
import { GameSession } from '../src/game/session.js';
import { ProgressStore, SAVE_KEY } from '../src/game/progress.js';
import { createPlacement, fits } from '../src/game/placement.js';
import { sprite } from '../src/ui/sprites.js';
import { SoundPlayer } from '../src/audio/sound.js';

function memoryStorage() {
  const data = new Map();
  return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
}
function seeded(seed) {
  return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
}

test('all twelve rooms have valid assets, solve safely and randomize through 100 replays', async () => {
  assert.equal(levels.length, 12);
  assert.equal(new Set(levels.map(level => level.id)).size, 12);
  for (const level of levels) {
    assert.match(await readFile(new URL(`..${level.scene.image}`, import.meta.url), 'utf8'), /<svg/);
    const random = seeded(482);
    let previous = [];
    for (let replay = 0; replay < 100; replay++) {
      const objects = createPlacement(level, previous, random);
      assert.equal(objects.length, level.objects.length);
      for (const [index, object] of objects.entries()) {
        assert.match(sprite(object.sprite), /<svg/);
        for (const minSceneWidth of [336, 366, 720, 1080]) {
          assert.ok(fits(object, objects.slice(0, index), { ...level, placement: { ...level.placement, minSceneWidth } }), `${level.id}: ${object.id} collision at ${minSceneWidth}`);
        }
      }
      if (previous.length) assert.ok(objects.filter((o, i) => o.x !== previous[i].x || o.y !== previous[i].y).length >= Math.ceil(objects.length / 2));
      previous = objects;
    }
    const session = new GameSession(level);
    for (const object of session.objects) {
      assert.equal(session.find(object.id), true);
      assert.equal(session.find(object.id), false);
    }
    assert.equal(session.state, 'Completed');
    assert.equal(session.score, 1500);
    assert.equal(session.remaining, 0);
    assert.equal(session.miss(), false);
    assert.equal(session.useHint(), null);
  }
});

test('pause freezes time and all input, resume excludes pause time and restart resets', () => {
  let now = 0;
  const game = new GameSession(levels[0], () => now);
  now = 2000;
  assert.equal(game.pause(), true);
  assert.equal(game.pause(), false);
  now = 99000;
  assert.equal(game.elapsedMs, 2000);
  assert.equal(game.find(game.objects[0].id), false);
  assert.equal(game.miss(), false);
  assert.equal(game.useHint(), null);
  assert.equal(game.score, 1000);
  assert.equal(game.resume(), true);
  assert.equal(game.resume(), false);
  now = 100000;
  assert.equal(game.elapsedMs, 3000);
  game.pause();
  now = 111000;
  game.resume();
  now = 112000;
  game.objects.forEach(o => game.find(o.id));
  assert.equal(game.elapsedMs, 4000);
  assert.equal(game.pause(), false);
  game.restart();
  assert.equal(game.state, 'Playing');
  assert.equal(game.elapsedMs, 0);
  assert.equal(game.score, 1000);
});

test('progress unlocks in order, survives reload, saves best result and never unlocks level 13', () => {
  const storage = memoryStorage();
  let progress = new ProgressStore(levels, storage);
  assert.equal(progress.data.highestUnlocked, 1);
  assert.equal(progress.unlocked(levels[1].id), false);
  assert.equal(progress.complete(levels[1].id, {score:1500,elapsedMs:1000}), false);
  for (const [index, level] of levels.entries()) {
    assert.ok(progress.unlocked(level.id));
    progress.complete(level.id, { score: 1400, elapsedMs: 10000 });
    progress.complete(level.id, { score: 1300, elapsedMs: 9000 });
    progress.complete(level.id, { score: 1400, elapsedMs: 8000 });
    progress = new ProgressStore(levels, storage);
    assert.deepEqual(progress.data.best[level.id], { score: 1400, elapsedMs: 8000 });
    assert.equal(progress.data.highestUnlocked, Math.min(12, index + 2));
  }
  progress.setSound(false);
  progress = new ProgressStore(levels, storage);
  assert.equal(progress.data.sound, false);
  assert.equal(progress.data.completed.length, 12);
  assert.equal(progress.unlocked('level-13'), false);
});

test('corrupt, unsupported or unavailable saves do not break play', () => {
  const storage = memoryStorage();
  for (const raw of ['{broken', '{"version":2}', '{"version":1,"highestUnlocked":99,"completed":["archive"],"best":null}']) {
    storage.setItem(SAVE_KEY, raw);
    const progress = new ProgressStore(levels, storage);
    assert.equal(progress.data.highestUnlocked, 1);
  }
  const blocked = new ProgressStore(levels, { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('quota'); } });
  assert.equal(blocked.available, false);
  assert.doesNotThrow(() => blocked.complete(levels[0].id, {score:1000,elapsedMs:100}));
  assert.equal(blocked.available, false);
  assert.ok(blocked.unlocked(levels[1].id));
});

test('audio is optional when Web Audio is unavailable', () => {
  const player = new SoundPlayer();
  for (const cue of ['found', 'wrong', 'complete', 'ui']) assert.doesNotThrow(() => player.play(cue));
  player.setEnabled(false);
  assert.doesNotThrow(() => player.play('found'));
  assert.doesNotThrow(() => player.suspend());
});

// Theme/data regressions: catch silent label omissions and accidental shared catalogs.
test('themed pools have bilingual names, mostly unique targets and progressive scale', () => {
  assert.equal(new Set(levels.map(level => level.theme)).size, 12);
  for (const [index, level] of levels.entries()) {
    assert.equal(level.targetCount, level.objects.length);
    assert.deepEqual(level.targetPool, level.objects.map(object => object.id));
    for (const object of level.objects) {
      assert.ok(object.englishName?.trim());
      assert.ok(object.turkishName?.trim());
      assert.equal(object.name, object.turkishName);
      assert.ok(object.category);
    }
    if (index) {
      assert.ok(level.clutterAmount > levels[index-1].clutterAmount);
      assert.ok(level.objectScaleRange[1] < levels[index-1].objectScaleRange[1]);
      const seen = new Set(levels.filter(other => other !== level).flatMap(other => other.targetPool));
      assert.ok(level.targetPool.filter(id => !seen.has(id)).length > level.targetCount / 2);
    }
  }
});

test('new room positions use authored support zones and retain old save identifiers', () => {
  assert.deepEqual(levels.map(level => level.id), ['reading-room','kitchen','greenhouse','atelier','attic','archive','pirate-cabin','winter-lodge','pharaoh-tomb','sunken-ship','toy-workshop','observatory']);
  for (const level of levels.slice(1)) {
    assert.ok(new Set(level.spawnZones.map(zone => zone.surface)).size >= 6);
    for (const object of level.objects) {
      for (const position of object.possiblePositions) {
        assert.ok(level.spawnZones.some(zone => zone.x === position.x && zone.y === position.y && zone.surface === position.zone));
      }
    }
  }
});

// Free placement: objects rest on authored surfaces, vary in height/spot and are joined by decoys.
test('free placement uses many spots, rests on surfaces and adds non-covering decoys', () => {
  for (const [index, level] of levels.entries()) {
    assert.ok(level.surfaces.length >= 8, `${level.id} surfaces`);
    const random = seeded(99 + index);
    const rows = new Set(), spots = new Set();
    for (let run = 0; run < 40; run++) {
      const session = new GameSession(level, () => 0, random);
      for (const object of session.objects) {
        rows.add(Math.round(object.y * 20));
        spots.add(`${Math.round(object.x * 20)},${Math.round(object.y * 20)}`);
        const bottom = object.y + object.height * .45;
        assert.ok(level.surfaces.some(s => object.x >= s.x1 - 1e-9 && object.x <= s.x2 + 1e-9 && bottom >= s.y1 - 1e-9 && bottom <= s.y2 + 1e-9), `${level.id}: ${object.id} off surface`);
      }
      assert.equal(session.decoys.length, level.decoyCount, `${level.id} decoys`);
      for (const decoy of session.decoys) {
        assert.ok(!level.objects.some(object => object.sprite === decoy.sprite), `${level.id}: decoy matches a target`);
        for (const object of session.objects) {
          assert.ok(Math.abs(decoy.x - object.x) > object.width * .6 || Math.abs(decoy.y - object.y) > object.height * .6, `${level.id}: decoy covers ${object.id}`);
        }
        assert.match(sprite(decoy.sprite), /<svg/);
      }
    }
    assert.ok(rows.size >= 8, `${level.id}: only ${rows.size} rows`);
    assert.ok(spots.size >= 50, `${level.id}: only ${spots.size} spots`);
  }
  // Difficulty ramps: more decoys and tilt later, silhouettes only in the last rooms.
  assert.equal(levels[0].decoyCount, 0);
  for (let i = 1; i < levels.length; i++) {
    assert.ok(levels[i].decoyCount >= levels[i - 1].decoyCount);
    assert.ok(levels[i].maxTilt >= levels[i - 1].maxTilt);
  }
  assert.deepEqual(levels.map(level => Boolean(level.silhouette)), levels.map((_, i) => i >= 9));
});

test('english learning: every target has a word pair, turkish hides from room 4, word book counts distinct words', async () => {
  const { learnedWords } = await import('../src/ui/level-select.js');
  for (const level of levels) for (const object of level.objects) {
    assert.match(object.englishName, /^[A-Z][A-Za-z' -]+$/, `${level.id}/${object.id}`);
    assert.ok(object.turkishName?.trim(), `${level.id}/${object.id}`);
  }
  assert.deepEqual(levels.map(level => Boolean(level.revealTurkish)), levels.map((_, i) => i >= 3));
  const progress = { data: { completed: [] } };
  assert.equal(learnedWords(levels, progress).learned, 0);
  assert.equal(learnedWords(levels, progress).total, 120);
  progress.data.completed = [levels[0].id];
  assert.equal(learnedWords(levels, progress).learned, levels[0].objects.length);
});
