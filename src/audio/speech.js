// English pronunciation for the word list. Uses the device's own text-to-speech engine:
// the native Android plugin inside the app, the Web Speech API in browsers. Fully offline,
// nothing is recorded or sent anywhere.
let native = null;

/** Called by the Android shell with the registered native Speech plugin. */
export function setSpeechEngine(plugin) { native = plugin; }

export function speechAvailable() {
  return Boolean(native || globalThis.speechSynthesis && globalThis.SpeechSynthesisUtterance);
}

/** Speaks an English word. Resolves false when the device has no English voice. */
export async function speak(text) {
  if (!text) return false;
  try {
    if (native) {
      const { spoken } = await native.speak({ text });
      return spoken !== false;
    }
    const synth = globalThis.speechSynthesis;
    if (!synth || !globalThis.SpeechSynthesisUtterance) return false;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = .85;
    const voice = synth.getVoices().find(v => v.lang?.toLowerCase().startsWith('en'));
    if (voice) utterance.voice = voice;
    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeech() {
  try {
    if (native) void native.stop().catch(() => {});
    else globalThis.speechSynthesis?.cancel();
  } catch { /* optional */ }
}
