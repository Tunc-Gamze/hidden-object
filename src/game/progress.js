export const SAVE_KEY = 'sakli-kose.progress.v1';

function browserStorage() {
  try { return globalThis.localStorage; } catch { return null; }
}

/** Small versioned save adapter. Storage failure never blocks play. */
export class ProgressStore {
  constructor(levels, storage = browserStorage()) {
    this.levels = levels;
    this.storage = storage;
    this.available = Boolean(storage);
    this.data = { version: 1, highestUnlocked: 1, completed: [], best: {}, sound: true };
    let saved;
    try {
      saved = storage?.getItem(SAVE_KEY);
    } catch {
      this.available = false;
      return;
    }
    try {
      const raw = JSON.parse(saved || 'null');
      if (raw?.version !== 1) return;
      this.data.sound = typeof raw.sound === 'boolean' ? raw.sound : true;
      const completed = new Set(Array.isArray(raw.completed) ? raw.completed : []);
      // Restore only a coherent sequence of known levels, never unlock past the last level.
      for (const level of levels) {
        if (!completed.has(level.id)) break;
        this.data.completed.push(level.id);
        const best = raw.best?.[level.id];
        if (best && Number.isFinite(best.score) && best.score >= 0 && Number.isFinite(best.elapsedMs) && best.elapsedMs >= 0) {
          this.data.best[level.id] = { score: best.score, elapsedMs: best.elapsedMs };
        }
      }
      this.data.highestUnlocked = Math.min(levels.length, this.data.completed.length + 1);
    } catch { /* Malformed saves start clean; preference/play remains usable. */ }
  }

  unlocked(id) {
    const index = this.levels.findIndex(level => level.id === id);
    return index >= 0 && index < this.data.highestUnlocked;
  }

  complete(id, result) {
    if (!this.unlocked(id) || !Number.isFinite(result.score) || result.score < 0 || !Number.isFinite(result.elapsedMs) || result.elapsedMs < 0) return false;
    if (!this.data.completed.includes(id)) this.data.completed.push(id);
    const index = this.levels.findIndex(level => level.id === id);
    this.data.highestUnlocked = Math.min(this.levels.length, Math.max(this.data.highestUnlocked, index + 2));
    const best = this.data.best[id];
    if (!best || result.score > best.score || result.score === best.score && result.elapsedMs < best.elapsedMs) {
      this.data.best[id] = { score: result.score, elapsedMs: result.elapsedMs };
    }
    this.persist();
    return true;
  }

  setSound(enabled) { this.data.sound = Boolean(enabled); this.persist(); }

  persist() {
    try {
      if (!this.storage) throw new Error('Unavailable');
      this.storage.setItem(SAVE_KEY, JSON.stringify(this.data));
      this.available = true;
    } catch { this.available = false; }
  }
}
