// Original synthesized cues; no downloaded or copyrighted audio assets.
const cues = {
  found: [[659, 0, .1], [880, .08, .16]],
  wrong: [[196, 0, .09]],
  complete: [[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .25]],
  ui: [[440, 0, .055]],
};

export class SoundPlayer {
  constructor(enabled = true) { this.enabled = enabled; this.context = null; }
  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) { try { void this.context?.suspend().catch(() => {}); } catch {} }
  }
  /** Stops audio output while the app is in the background; the next cue resumes it. */
  suspend() {
    try { void this.context?.suspend().catch(() => {}); } catch {}
  }
  play(name) {
    if (!this.enabled || !cues[name]) return;
    try {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Audio) return;
      this.context ??= new Audio();
      const context = this.context;
      void context.resume().then(() => {
        if (!this.enabled) return;
        for (const [frequency, delay, duration] of cues[name]) {
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          const start = context.currentTime + delay;
          oscillator.type = name === 'wrong' ? 'sine' : 'triangle';
          oscillator.frequency.value = frequency;
          gain.gain.setValueAtTime(0, start);
          gain.gain.linearRampToValueAtTime(.045, start + .01);
          gain.gain.exponentialRampToValueAtTime(.001, start + duration);
          oscillator.connect(gain).connect(context.destination);
          oscillator.start(start);
          oscillator.stop(start + duration + .02);
          oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
        }
      }).catch(() => {});
    } catch { /* Audio is optional, including devices without Web Audio. */ }
  }
}
