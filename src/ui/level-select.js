import { formatTime } from '../game/session.js';
import { privacyDialogHtml, attachPrivacy } from './privacy.js';
import { wordChip } from './game-view.js';

/** Distinct English words; finishing a room adds its whole list to the word book. */
export function learnedWords(levels, progress) {
  const words = list => new Set(list.flatMap(level => level.objects.map(object => object.englishName.toLowerCase())));
  return { learned: words(levels.filter(level => progress.data.completed.includes(level.id))).size, total: words(levels).size };
}

function wordBookHtml(levels, progress) {
  const sections = levels.map((level, index) => progress.data.completed.includes(level.id)
    ? `<section><h3>${String(index + 1).padStart(2, '0')} · ${level.subtitle}</h3><div class="word-grid">${level.objects.map(object => wordChip(object)).join('')}</div></section>`
    : `<section class="locked-words"><h3>${String(index + 1).padStart(2, '0')} · ${level.subtitle}</h3><p>Bu odayı tamamlayınca ${level.objects.length} kelime eklenir.</p></section>`).join('');
  return `<dialog id="word-book" aria-labelledby="word-book-title"><div class="completion-content word-book-content"><p class="eyebrow">MY WORDS · KELİMELERİM</p><h2 id="word-book-title">Kelime Defteri</h2><p>Tamamladığın odalardaki eşyaların İngilizcesi burada. Dinlemek için bir kelimeye dokun.</p>${sections}<button type="button" class="primary-button close-word-book">Kapat</button></div></dialog>`;
}

export function showLevelSelect(root, levels, progress, onSelect, onSound, onSay) {
  const words = learnedWords(levels, progress);
  root.innerHTML = `<header class="site-header"><span class="brand">Saklı Köşe<span class="brand-dot">.</span></span><span class="edition">EŞYALARI BUL · İNGİLİZCESİNİ ÖĞREN</span><button class="sound-choice secondary-button" type="button" aria-pressed="${progress.data.sound}">Ses: ${progress.data.sound ? 'Açık' : 'Kapalı'}</button></header><main class="level-select"><p class="eyebrow">ON İKİ ODA · ${words.total} İNGİLİZCE KELİME</p><h1>Bul, dinle, öğren.</h1><p class="selection-intro">Listedeki İngilizce kelimeyi oku, eşyayı odada bul. Her bulduğun eşyanın İngilizcesini duyar, Türkçesini görürsün. İlerledikçe Türkçe karşılıklar gizlenir, kelimeyi hatırlaman gerekir.</p><div class="journey-row"><p class="journey-progress">${progress.data.completed.length} / ${levels.length} oda tamamlandı</p><button type="button" class="word-book-button secondary-button">Kelime Defteri · ${words.learned} / ${words.total}</button></div><p class="storage-note" role="status" ${progress.available ? 'hidden' : ''}>Tarayıcı kaydı kullanılamıyor. İlerleme yalnızca bu oturumda korunur.</p><div class="level-grid">${levels.map((level, index) => {
    const unlocked = progress.unlocked(level.id);
    const complete = progress.data.completed.includes(level.id);
    const best = progress.data.best[level.id];
    return `<button type="button" class="level-card ${complete ? 'finished' : ''}" data-level="${level.id}" ${unlocked ? '' : 'disabled'} aria-label="Level ${index + 1}: ${level.subtitle}${!unlocked ? ', kilitli' : complete ? ', tamamlandı, tekrar oyna' : ', oyna'}"><span class="level-preview"><img src="${level.scene.image}" alt=""/><span class="card-number">${String(index + 1).padStart(2, '0')}</span><span class="card-status">${complete ? '✓ Tamamlandı' : unlocked ? 'Keşfe hazır' : 'Kilitli'}</span></span><span class="card-body"><strong>${level.subtitle}</strong><span>${level.name}</span><span class="card-meta">${level.objects.length} kelime · ${level.availableHints} ipucu · ${level.difficulty}</span><span class="card-best">${best ? `En iyi: ${best.score} puan · ${formatTime(best.elapsedMs)}` : unlocked ? 'Keşfe başla →' : `Önce Level ${index} tamamla`}</span></span></button>`;
  }).join('')}</div><p class="footnote">Dokun, keşfet, biraz yavaşla.</p></main><footer><span>SAKLI KÖŞE · V1</span><button type="button" class="privacy-link">Gizlilik</button></footer>${privacyDialogHtml()}${wordBookHtml(levels, progress)}`;
  root.querySelectorAll('[data-level]').forEach(button => button.addEventListener('click', () => onSelect(button.dataset.level)));
  root.querySelector('.sound-choice').addEventListener('click', onSound);
  attachPrivacy(root);
  const book = root.querySelector('#word-book');
  root.querySelector('.word-book-button').addEventListener('click', () => book.showModal());
  book.querySelector('.close-word-book').addEventListener('click', () => book.close());
  book.addEventListener('click', event => {
    const word = event.target.closest('[data-say]');
    if (word) onSay?.(word.dataset.say);
  });
  root.querySelector('h1').tabIndex = -1;
  root.querySelector('h1').focus({ preventScroll: true });
}
