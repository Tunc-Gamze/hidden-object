import { sprite } from './sprites.js';

export function createScene(container, level, onFind, onMiss) {
  container.style.aspectRatio = `${level.scene.width} / ${level.scene.height}`;
  const background = document.createElement('img');
  background.className = 'room-art';
  background.src = level.scene.image;
  background.alt = level.scene.description;
  background.draggable = false;
  container.append(background);
  // Later rooms fade objects slightly into the room (same look for targets and decoys).
  const blend = level.blend ?? 0;
  container.style.setProperty('--art-opacity', String(1 - .35 * blend));
  container.style.setProperty('--art-saturate', String(1 - .6 * blend));
  const buttons = new Map();
  let decoyArt = [];

  function renderDecoys(decoys = []) {
    decoyArt.forEach(element => element.remove());
    decoyArt = decoys.map(decoy => {
      const art = document.createElement('div');
      art.className = 'object-art';
      art.style.cssText = `left:${decoy.x * 100}%;top:${decoy.y * 100}%;width:${decoy.width * 100}%;height:${decoy.height * 100}%;--rotation:${decoy.rotation || 0}deg`;
      art.innerHTML = sprite(decoy.sprite);
      return art;
    });
    // Decoys sit under the targets so a target is never hidden by one.
    background.after(...decoyArt);
  }

  function renderObjects(objects) {
    for (const { art, target } of buttons.values()) { art.remove(); target.remove(); }
    buttons.clear();
    for (const object of objects) {
      const art = document.createElement('div');
      art.className = 'object-art';
      art.style.cssText = `left:${object.x * 100}%;top:${object.y * 100}%;width:${object.width * 100}%;height:${object.height * 100}%;--rotation:${object.rotation || 0}deg`;
      art.innerHTML = sprite(object.sprite);
      const target = document.createElement('button');
      target.className = 'object-target';
      target.type = 'button';
      target.dataset.objectId = object.id;
      target.setAttribute('aria-label', object.name);
      target.style.cssText = `left:${object.x * 100}%;top:${object.y * 100}%;width:${object.hit.width * 100}%;height:${object.hit.height * 100}%`;
      target.addEventListener('click', event => {
        event.stopPropagation();
        if (onFind(object.id)) {
          target.classList.add('is-found');
          target.setAttribute('aria-label', `${object.name}, bulundu`);
          target.setAttribute('aria-disabled', 'true');
          target.tabIndex = -1;
          art.classList.add('is-found');
          feedback(container, object.x * 100, object.y * 100, true);
        }
      });
      container.append(art, target);
      buttons.set(object.id, { art, target });
    }
  }
  renderDecoys(level.decoys);
  renderObjects(level.objects);

  container.addEventListener('click', event => {
    const bounds = container.getBoundingClientRect();
    if (onMiss()) feedback(container, (event.clientX - bounds.left) / bounds.width * 100, (event.clientY - bounds.top) / bounds.height * 100, false);
  });

  return {
    ready: background.decode(),
    hint(object) {
      container.querySelectorAll('.hint-ring').forEach(element => element.remove());
      const ring = document.createElement('span');
      ring.className = 'hint-ring';
      ring.setAttribute('aria-hidden', 'true');
      ring.style.cssText = `left:${object.x * 100}%;top:${object.y * 100}%;width:${object.hit.width * 100}%;height:${object.hit.height * 100}%`;
      container.append(ring);
      setTimeout(() => ring.remove(), 2100);
    },
    reset(objects = level.objects, decoys = level.decoys) {
      container.querySelectorAll('.feedback,.hint-ring').forEach(element => element.remove());
      renderDecoys(decoys);
      renderObjects(objects);
    },
  };
}

function feedback(container, x, y, success) {
  const element = document.createElement('span');
  element.className = `feedback ${success ? 'success' : 'miss'}`;
  element.style.left = `${x}%`;
  element.style.top = `${y}%`;
  element.textContent = success ? '✓' : '×';
  element.setAttribute('aria-hidden', 'true');
  container.append(element);
  setTimeout(() => element.remove(), 850);
}
