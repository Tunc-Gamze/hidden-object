import { levels } from './levels/index.js';
import { GameSession } from './game/session.js';
import { ProgressStore } from './game/progress.js';
import { SoundPlayer } from './audio/sound.js';
import { speak, stopSpeech } from './audio/speech.js';
import { createScene } from './ui/scene.js';
import { createGameView } from './ui/game-view.js';
import { showLevelSelect } from './ui/level-select.js';
import { development } from '/runtime-config.js';

const root = document.querySelector('#app');
const progress = new ProgressStore(levels);
const sound = new SoundPlayer(progress.data.sound);
const query = new URLSearchParams(location.search);
const designMode = development && query.get('design') === '1';
let active = null;

function leaveLevel() {
  if (!active) return;
  active.alive = false;
  clearInterval(active.timer);
  clearTimeout(active.completionTimer);
  active.view?.destroy();
  active = null;
}

function selectLevels() {
  leaveLevel();
  showLevelSelect(root, levels, progress, startLevel, () => {
    toggleSound();
    selectLevels();
  }, say);
  window.scrollTo(0, 0);
}

// Tapping a word always pronounces it; automatic pronunciation follows the sound setting.
function say(word) { void speak(word); }

function toggleSound() {
  progress.setSound(!progress.data.sound);
  sound.setEnabled(progress.data.sound);
  sound.play('ui');
  active?.view.sound(progress.data.sound);
  active?.view.storage(progress.available);
}

async function startLevel(id) {
  const index = levels.findIndex(level => level.id === id);
  if (index < 0 || !designMode && !progress.unlocked(id)) return;
  leaveLevel();
  if (!designMode) sound.play('ui');
  const level = levels[index];
  const run = { alive: true, ready: false };
  active = run;
  try {
    const session = new GameSession(level);
    run.session = session;
    const restart = () => {
      if (!run.ready || !run.alive) return;
      clearTimeout(run.completionTimer);
      session.restart();
      scene.reset(session.objects, session.decoys);
      view.scene.inert = false;
      view.update(session);
      sound.play('ui');
    };
    const view = createGameView(root, level, restart, () => {
      if (designMode || !run.ready) return;
      const object = session.useHint();
      if (!object) return;
      scene.hint(object);
      view.update(session);
      view.announceHint(session);
      sound.play('ui');
    }, {
      select: selectLevels, pause: () => pauseGame(), resume: run.resume = () => {
        if (!session.resume()) return;
        view.resume();
        view.scene.inert = false;
        view.update(session);
        sound.play('ui');
      }, next: () => {
        if (session.complete && index + 1 < levels.length) startLevel(levels[index + 1].id);
      }, toggleSound, say,
    });
    run.view = view;
    view.sound(progress.data.sound);
    view.storage(progress.available);
    const scene = createScene(view.scene, { ...level, objects: session.objects, decoys: session.decoys }, objectId => {
      if (!run.ready || designMode || !session.find(objectId)) return false;
      view.update(session, objectId);
      sound.play('found');
      const word = level.objects.find(object => object.id === objectId)?.englishName;
      if (progress.data.sound) setTimeout(() => { if (run.alive) say(word); }, 280);
      if (session.complete) {
        view.scene.inert = true;
        progress.complete(id, { score: session.score, elapsedMs: session.elapsedMs });
        view.storage(progress.available);
        sound.play('complete');
        run.completionTimer = setTimeout(() => {
          if (run.alive) view.complete(session, { isLast: index === levels.length - 1 });
        }, 650);
      }
      return true;
    }, () => {
      if (!run.ready || designMode || !session.miss()) return false;
      view.update(session);
      sound.play('wrong');
      return true;
    });
    window.scrollTo(0, 0);
    await scene.ready;
    if (!run.alive) return;
    if (designMode) {
      const { attachLevelDesigner } = await import('./dev/level-designer.js');
      if (!run.alive) return;
      attachLevelDesigner(view.scene);
    }
    session.restart({ reroll: false });
    run.ready = true;
    view.setReady(designMode);
    view.update(session);
    if (!designMode) {
      run.timer = setInterval(() => { if (session.playing) view.tick(session); }, 250);
      if (document.hidden) pauseGame();
    }
  } catch (error) {
    if (!run.alive) return;
    if (run.view) run.view.setError();
    else {
      root.innerHTML = '<main><h1>Oda hazırlanamadı</h1><p>Level verisini kontrol edin veya odalara dönün.</p><button type="button" class="primary-button">Odalara dön</button></main>';
      root.querySelector('button').addEventListener('click', selectLevels);
    }
    console.error('Level could not be loaded:', error);
  }
}

function pauseGame() {
  if (designMode || !active?.ready || !active.session.pause()) return;
  active.view.scene.inert = true;
  active.view.scene.querySelectorAll('.hint-ring,.feedback').forEach(element => element.remove());
  active.view.update(active.session);
  active.view.pause();
}

// Leaving the app/tab pauses the run and silences audio. Returning never auto-resumes.
function goToBackground() {
  pauseGame();
  sound.suspend();
  stopSpeech();
}

// System back: dialogs close first, a running level pauses, the room list exits the app.
function handleBack() {
  const open = selector => root.querySelector(selector)?.open;
  for (const id of ['#privacy-dialog', '#word-book']) if (open(id)) { root.querySelector(id).close(); return; }
  if (!active) return 'exit';
  if (open('#pause-dialog')) { active.resume?.(); return; }
  if (open('#completion') || !active.ready || !active.session?.playing) { selectLevels(); return; }
  pauseGame();
}

document.addEventListener('visibilitychange', () => { if (document.hidden) goToBackground(); });
window.addEventListener('pagehide', goToBackground);
if (globalThis.androidBridge || globalThis.Capacitor?.isNativePlatform?.()) {
  import('./platform/android.js')
    .then(({ attachAndroid }) => attachAndroid({ onBackground: goToBackground, onBack: handleBack }))
    .catch(error => console.error('Android integration unavailable:', error));
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && active?.session.playing) { event.preventDefault(); pauseGame(); }
});

if (designMode) startLevel(levels.find(level => level.id === query.get('level'))?.id || levels[0].id);
else selectLevels();
