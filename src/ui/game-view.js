import { sprite } from './sprites.js';
import { formatTime } from '../game/session.js';

const searchIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>';

export function createGameView(root, level, onRestart, onHint, actions = {}) {
  root.innerHTML = `
    <header class="site-header"><a class="brand" href="/" aria-label="Saklı Köşe, başa dön"><span class="brand-icon">${searchIcon}</span>Saklı Köşe<span class="brand-dot">.</span></a><span class="edition">KÜÇÜK BİR KEŞİF MOLASI</span><span class="demo-badge">Oynanabilir demo</span></header>
    <main>
      <section class="level-heading" aria-labelledby="level-title"><div><p class="eyebrow">${level.label ?? level.id} <span> / </span> ${level.subtitle.toLocaleUpperCase('tr')}</p><h1 id="level-title">${level.name}</h1><p class="description">Her eşyanın bir yeri, her köşenin bir sırrı var.</p></div><div class="stats"><div class="stat"><span class="stat-label">KALAN NESNE</span><strong><span id="remaining">${level.objects.length}</span><span class="stat-total"> / ${level.objects.length}</span></strong></div><span class="stat-divider"></span><div class="stat"><span class="stat-label">GEÇEN SÜRE</span><strong id="timer">00:00</strong></div><span class="stat-divider"></span><div class="stat"><span class="stat-label">SKOR</span><strong id="score">—</strong></div></div></section>
      <section class="play-area" aria-label="Oyun alanı"><div class="scene" id="scene" aria-label="Odadaki nesneleri bul" aria-busy="true" inert></div><div class="scene-caption"><span><i class="live-dot"></i> <span id="scene-status">Oda hazırlanıyor…</span></span><span class="difficulty">${level.difficulty} tempo <span>✦</span></span></div></section>
      <section class="checklist" aria-labelledby="checklist-title"><div class="checklist-heading"><h2 id="checklist-title">Küçük keşifler <span id="found-count">0 / ${level.objects.length}</span></h2><button class="hint-button" type="button" disabled>İpucu</button></div><ul class="object-list${level.silhouette ? ' silhouette' : ''}">${level.objects.map(object => `<li data-list-id="${object.id}"><span class="item-art">${sprite(object.sprite)}</span><span class="item-name">${object.name}</span><span class="item-check" aria-hidden="true">✓</span></li>`).join('')}</ul><div class="progress-track" role="progressbar" aria-label="Bulunan nesneler" aria-valuemin="0" aria-valuemax="${level.objects.length}" aria-valuenow="0"><div id="progress-fill"></div></div></section>
      <p class="footnote">Acele etme. Biraz dikkat, biraz merak yeter.</p>
      <p class="sr-only" id="announcement" aria-live="polite" aria-atomic="true"></p>
    </main>
    <footer><span>SAKLI KÖŞE</span><span>Bir oda. ${level.objects.length} küçük keşif.</span></footer>
    <dialog id="completion" aria-labelledby="completion-title"><div class="completion-content"><span class="completion-symbol" aria-hidden="true">✦</span><p class="eyebrow">HER ŞEY YERİNİ BULDU</p><h2 id="completion-title">Seviye Tamamlandı</h2><p>Bu odanın bütün küçük sırlarını keşfettin.</p><dl class="results"><div><dt>Bulunan nesne</dt><dd id="result-found"></dd></div><div><dt>Yanlış tıklama</dt><dd id="result-mistakes"></dd></div><div><dt>Tamamlama süresi</dt><dd id="result-time"></dd></div><div><dt>Kullanılan ipucu</dt><dd id="result-hints"></dd></div><div class="total-score"><dt>Toplam skor</dt><dd id="result-score"></dd></div></dl><button class="replay" type="button">Tekrar Oyna <span aria-hidden="true">↻</span></button></div></dialog>`;

  const find = selector => root.querySelector(selector);
  const dialog = find('#completion');
  find('.demo-badge').textContent = 'V1 · 12 oda';
  find('main').insertAdjacentHTML('afterbegin', `<nav class="game-nav" aria-label="Oyun menüsü"><button type="button" class="level-menu">← Odalar</button><button type="button" class="pause-button" disabled>Duraklat Ⅱ</button></nav><p class="storage-note" role="status" hidden></p>`);
  dialog.querySelector('.completion-content').insertAdjacentHTML('beforeend', `<button type="button" class="next-level primary-button">Sonraki Level →</button><button type="button" class="select-level secondary-button">Level Seçimi</button><p class="journey-complete" hidden>On iki odanın bütün sırlarını keşfettin. Tebrikler!</p>`);
  root.insertAdjacentHTML('beforeend', `<dialog id="pause-dialog" aria-labelledby="pause-title"><div class="completion-content"><p class="eyebrow">KÜÇÜK BİR MOLA</p><h2 id="pause-title">Oyun Duraklatıldı</h2><p>Süre durdu. Hazır olduğunda devam et.</p><div class="pause-actions"><button type="button" class="resume primary-button">Devam Et</button><button type="button" class="restart secondary-button">Yeniden Başlat</button><button type="button" class="pause-select secondary-button">Level Seçimi</button><button type="button" class="sound-toggle secondary-button" aria-pressed="false">Ses</button></div></div></dialog>`);
  const pauseDialog = find('#pause-dialog');
  find('.play-area').insertAdjacentHTML('beforeend', '<div class="found-toast" role="status" aria-live="polite" hidden></div>');
  let toastTimer;
  for (const object of level.objects) {
    const label = find(`[data-list-id="${object.id}"] .item-name`);
    label.textContent = object.englishName;
    const translation = document.createElement('small');
    translation.textContent = object.turkishName;
    label.append(translation);
  }
  find('.level-menu').addEventListener('click', () => actions.select?.());
  find('.pause-button').addEventListener('click', () => actions.pause?.());
  find('.resume').addEventListener('click', () => actions.resume?.());
  find('.restart').addEventListener('click', () => { pauseDialog.close(); onRestart(); });
  find('.pause-select').addEventListener('click', () => actions.select?.());
  find('.select-level').addEventListener('click', () => actions.select?.());
  find('.next-level').addEventListener('click', () => actions.next?.());
  find('.sound-toggle').addEventListener('click', () => actions.toggleSound?.());
  pauseDialog.addEventListener('cancel', event => { event.preventDefault(); actions.resume?.(); });
  let ready = false;
  let designMode = false;
  find('.hint-button').addEventListener('click', onHint);
  find('.replay').addEventListener('click', () => {
    dialog.close();
    onRestart();
    find('.object-target').focus({ preventScroll: true });
  });
  dialog.addEventListener('cancel', event => event.preventDefault());

  return {
    scene: find('#scene'),
    setReady(isDesignMode = false) {
      ready = true;
      designMode = isDesignMode;
      find('#scene').inert = false;
      find('#scene').setAttribute('aria-busy', 'false');
      find('#scene-status').textContent = `Odaya göz gezdir, ${level.objects.length} nesneyi keşfet.`;
      find('.pause-button').disabled = isDesignMode;
    },
    setError() { find('#scene-status').textContent = 'Oda yüklenemedi. Odalar menüsünden tekrar deneyin.'; },
    tick(session) { find('#timer').textContent = formatTime(session.elapsedMs); },
    update(session, foundId) {
      if (foundId) {
        const object = level.objects.find(object => object.id === foundId);
        clearTimeout(toastTimer);
        find('.found-toast').textContent = `✓ ${object.englishName} — ${object.turkishName}`;
        find('.found-toast').hidden = false;
        toastTimer = setTimeout(() => { find('.found-toast').hidden = true; }, 2400);
      } else if (session.found.size === 0) {
        clearTimeout(toastTimer);
        find('.found-toast').hidden = true;
      }
      find('#remaining').textContent = session.remaining;
      find('#score').textContent = session.score;
      find('.hint-button').textContent = `İpucu (${session.remainingHints})`;
      find('.hint-button').disabled = !ready || designMode || !session.playing || session.remainingHints === 0;
      find('.pause-button').disabled = !ready || designMode || !session.playing;
      find('.hint-button').title = `Bir nesnenin yerini vurgular. −${session.rules.score.hintPenalty} puan`;
      find('#found-count').textContent = `${session.found.size} / ${level.objects.length}`;
      find('#progress-fill').style.width = `${session.found.size / level.objects.length * 100}%`;
      find('.progress-track').setAttribute('aria-valuenow', session.found.size);
      for (const item of find('.object-list').children) {
        const found = session.found.has(item.dataset.listId);
        item.classList.toggle('is-found', found);
        const name = level.objects.find(object => object.id === item.dataset.listId).name;
        item.setAttribute('aria-label', `${name}${found ? ', bulundu' : ', aranıyor'}`);
      }
      find('#announcement').textContent = foundId ? `${level.objects.find(object => object.id === foundId).name} bulundu. ${session.remaining} nesne kaldı.` : '';
      this.tick(session);
    },
    complete(session, { isLast = false } = {}) {
      find('#result-found').textContent = `${session.found.size} / ${level.objects.length}`;
      find('#result-mistakes').textContent = session.mistakes;
      find('#result-time').textContent = formatTime(session.elapsedMs);
      find('#result-hints').textContent = session.usedHints;
      find('#result-score').textContent = session.score;
      find('.next-level').hidden = isLast;
      find('.journey-complete').hidden = !isLast;
      dialog.showModal();
    },
    announceHint(session) {
      find('#announcement').textContent = `Bir nesnenin konumu vurgulandı. ${session.remainingHints} ipucu kaldı. Skor: ${session.score}.`;
    },
    pause() { if (!pauseDialog.open) pauseDialog.showModal(); },
    resume() { pauseDialog.close(); },
    sound(enabled) {
      find('.sound-toggle').textContent = `Ses: ${enabled ? 'Açık' : 'Kapalı'}`;
      find('.sound-toggle').setAttribute('aria-pressed', String(enabled));
    },
    storage(available) {
      find('.storage-note').hidden = available;
      find('.storage-note').textContent = 'Tarayıcı kaydı kullanılamıyor. İlerleme yalnızca bu oturumda korunur.';
    },
    destroy() { clearTimeout(toastTimer); dialog.close(); pauseDialog.close(); },
  };
}
