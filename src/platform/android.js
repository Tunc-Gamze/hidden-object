// Android app shell integration (Capacitor). Loaded only inside the native app;
// the browser version never requests this file or /vendor/.
import { registerPlugin } from '/vendor/capacitor-core.js';

const App = registerPlugin('App');

/**
 * onBackground(): called when the app leaves the foreground (home, lock screen, call, app switch).
 * onBack(): handles the system back button / gesture; returns 'exit' when the app should close.
 */
export function attachAndroid({ onBackground, onBack }) {
  App.addListener('pause', onBackground);
  App.addListener('appStateChange', ({ isActive }) => { if (!isActive) onBackground(); });
  App.addListener('backButton', () => { if (onBack() === 'exit') App.exitApp(); });
}
