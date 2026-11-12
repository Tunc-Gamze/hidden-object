import { rulesFor } from './config.js';
import { createPlacement, createDecoys } from './placement.js';

/** Pure game state. No DOM, scene rendering, or level-specific rules. */
export class GameSession {
  constructor(level, now = () => performance.now(), random = Math.random) {
    this.level = level;
    this.now = now;
    this.random = random;
    this.rules = rulesFor(level);
    this.ids = new Set(level.objects.map(object => object.id));
    if (!this.ids.size || this.ids.size !== level.objects.length) throw new Error('Level needs unique object ids.');
    this.restart();
  }

  restart({ reroll = true } = {}) {
    if (reroll || !this.objects) {
      this.objects = createPlacement(this.level, this.objects, this.random);
      this.decoys = createDecoys(this.level, this.objects, this.random);
    }
    this.found = new Set();
    this.mistakes = 0;
    this.usedHints = 0;
    this.score = this.rules.score.initial;
    this.startedAt = this.now();
    this.finishedAt = null;
    this.state = 'Playing';
    this.pausedAt = null;
    this.pausedMs = 0;
  }

  get complete() { return this.state === 'Completed'; }
  get playing() { return this.state === 'Playing'; }
  get remaining() { return this.ids.size - this.found.size; }
  get remainingHints() { return this.rules.availableHints - this.usedHints; }
  get elapsedMs() { return Math.max(0, (this.finishedAt ?? this.pausedAt ?? this.now()) - this.startedAt - this.pausedMs); }

  pause() {
    if (!this.playing) return false;
    this.pausedAt = this.now();
    this.state = 'Paused';
    return true;
  }

  resume() {
    if (this.state !== 'Paused') return false;
    this.pausedMs += this.now() - this.pausedAt;
    this.pausedAt = null;
    this.state = 'Playing';
    return true;
  }

  find(id) {
    if (!this.playing || !this.ids.has(id) || this.found.has(id)) return false;
    this.found.add(id);
    if (this.remaining === 0) {
      this.finishedAt = this.now();
      this.state = 'Completed';
      this.score += this.rules.score.completionBonus;
    }
    return true;
  }

  miss() {
    if (!this.playing) return false;
    this.mistakes += 1;
    this.score = Math.max(0, this.score - this.rules.score.mistakePenalty);
    return true;
  }

  useHint(random = Math.random) {
    if (!this.playing || this.remainingHints === 0) return null;
    const candidates = this.objects.filter(object => !this.found.has(object.id));
    const selected = candidates[Math.min(candidates.length - 1, Math.max(0, Math.floor(random() * candidates.length)))];
    this.usedHints += 1;
    this.score = Math.max(0, this.score - this.rules.score.hintPenalty);
    return selected;
  }
}

export function formatTime(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}
