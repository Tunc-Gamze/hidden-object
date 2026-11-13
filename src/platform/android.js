// Android app shell integration (Capacitor). Loaded only inside the native app;
// the browser version never requests this file or /vendor/.
import { registerPlugin } from '/vendor/capacitor-core.js';
import { setSpeechEngine } from '../audio/speech.js';

const App = registerPlugin('App');
// Native text-to-speech (android/.../SpeechPlugin.java): Android WebView has no Web Speech API.
setSpeechEngine(registerPlugin('Speech'));

/**
 * onBackground(): called when the app leaves the foreground (home, lock screen, call, app switch).
 * onBack(): handles the system back button / gesture; returns 'exit' when the app should close.
 */
export function attachAndroid({ onBackground, onBack }) {
  App.addListener('pause', onBackground);
  App.addListener('appStateChange', ({ isActive }) => { if (!isActive) onBackground(); });
  App.addListener('backButton', () => { if (onBack() === 'exit') App.exitApp(); });
}
