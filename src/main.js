import { initialLevel } from './levels/index.js';
import { GameSession } from './game/session.js';
import { createScene } from './ui/scene.js';
import { createGameView } from './ui/game-view.js';
import { development } from '/runtime-config.js';

const designMode = development && new URLSearchParams(location.search).get('design') === '1';

const session = new GameSession(initialLevel);
let completionTimeout;
const view = createGameView(document.querySelector('#app'), initialLevel, () => {
  clearTimeout(completionTimeout);
  session.restart();
  scene.reset(session.objects);
  view.scene.inert = false;
  view.update(session);
}, () => {
  const object = session.useHint();
  if (!object) return;
  scene.hint(object);
  view.update(session);
  view.announceHint(session);
});

const scene = createScene(view.scene, { ...initialLevel, objects: session.objects }, id => {
  if (!session.find(id)) return false;
  view.update(session, id);
  if (session.complete) {
    view.scene.inert = true;
    completionTimeout = setTimeout(() => view.complete(session), 650);
  }
  return true;
}, () => {
  if (!session.miss()) return false;
  view.update(session);
  return true;
});

try {
  await scene.ready;
  if (designMode) {
    const { attachLevelDesigner } = await import('./dev/level-designer.js');
    attachLevelDesigner(view.scene);
  }
  session.restart({ reroll: false }); // Loading time is not play time.
  view.setReady(designMode);
  view.update(session);
  if (!designMode) setInterval(() => { if (!session.complete) view.tick(session); }, 250);
} catch (error) {
  view.setError();
  console.error('Scene could not be loaded:', error);
}
