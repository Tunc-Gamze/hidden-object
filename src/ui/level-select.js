import { formatTime } from '../game/session.js';
import { privacyDialogHtml, attachPrivacy } from './privacy.js';

export function showLevelSelect(root, levels, progress, onSelect, onSound) {
  root.innerHTML = `<header class="site-header"><span class="brand">Saklı Köşe<span class="brand-dot">.</span></span><span class="edition">KÜÇÜK BİR KEŞİF MOLASI</span><button class="sound-choice secondary-button" type="button" aria-pressed="${progress.data.sound}">Ses: ${progress.data.sound ? 'Açık' : 'Kapalı'}</button></header><main class="level-select"><p class="eyebrow">ON İKİ ODA · SAYISIZ KÜÇÜK KEŞİF</p><h1>Bir kapı arala.</h1><p class="selection-intro">Listeye göz at, saklanan eşyaları bul. Her dönüşte yeni bir yerleşim seni bekliyor.</p><p class="journey-progress">${progress.data.completed.length} / ${levels.length} oda tamamlandı</p><p class="storage-note" role="status" ${progress.available ? 'hidden' : ''}>Tarayıcı kaydı kullanılamıyor. İlerleme yalnızca bu oturumda korunur.</p><div class="level-grid">${levels.map((level, index) => {
    const unlocked = progress.unlocked(level.id);
    const complete = progress.data.completed.includes(level.id);
    const best = progress.data.best[level.id];
    return `<button type="button" class="level-card ${complete ? 'finished' : ''}" data-level="${level.id}" ${unlocked ? '' : 'disabled'} aria-label="Level ${index + 1}: ${level.subtitle}${!unlocked ? ', kilitli' : complete ? ', tamamlandı, tekrar oyna' : ', oyna'}"><span class="level-preview"><img src="${level.scene.image}" alt=""/><span class="card-number">${String(index + 1).padStart(2, '0')}</span><span class="card-status">${complete ? '✓ Tamamlandı' : unlocked ? 'Keşfe hazır' : 'Kilitli'}</span></span><span class="card-body"><strong>${level.subtitle}</strong><span>${level.name}</span><span class="card-meta">${level.objects.length} nesne · ${level.availableHints} ipucu · ${level.difficulty}</span><span class="card-best">${best ? `En iyi: ${best.score} puan · ${formatTime(best.elapsedMs)}` : unlocked ? 'Keşfe başla →' : `Önce Level ${index} tamamla`}</span></span></button>`;
  }).join('')}</div><p class="footnote">Dokun, keşfet, biraz yavaşla.</p></main><footer><span>SAKLI KÖŞE · V1</span><button type="button" class="privacy-link">Gizlilik</button></footer>${privacyDialogHtml()}`;
  root.querySelectorAll('[data-level]').forEach(button => button.addEventListener('click', () => onSelect(button.dataset.level)));
  root.querySelector('.sound-choice').addEventListener('click', onSound);
  attachPrivacy(root);
  root.querySelector('h1').tabIndex = -1;
  root.querySelector('h1').focus({ preventScroll: true });
}
