// Imported only when the development server explicitly enables it AND ?design=1 is present.
export function attachLevelDesigner(scene) {
  const panel = document.createElement('aside');
  panel.className = 'designer-panel';
  panel.innerHTML = `<strong>Level tasarım modu</strong><p>Odaya dokun: koordinat seç. Bu modda oyun ve süre durur.</p><label>Koordinatlar <input readonly aria-label="Seçilen koordinatlar" placeholder="Önce sahnede bir nokta seçin"></label><button type="button" disabled>Koordinatı kopyala</button><a href="/">Oyuncu moduna dön</a><output aria-live="polite"></output>`;
  scene.closest('.play-area').before(panel);
  const input = panel.querySelector('input');
  const copy = panel.querySelector('button');
  const output = panel.querySelector('output');
  const marker = document.createElement('span');
  marker.className = 'design-marker';
  marker.hidden = true;
  scene.append(marker);
  scene.classList.add('design-mode');
  let coordinates = '';
  scene.addEventListener('click', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.detail === 0) return; // Keyboard activation has no pointer coordinates.
    const bounds = scene.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    input.value = `X: ${(x * 100).toFixed(2)}% · Y: ${(y * 100).toFixed(2)}%`;
    coordinates = `x: ${x.toFixed(4)}, y: ${y.toFixed(4)}`;
    marker.style.left = `${x * 100}%`;
    marker.style.top = `${y * 100}%`;
    marker.hidden = false;
    copy.disabled = false;
    output.textContent = coordinates;
  }, true);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(coordinates);
      output.textContent = 'Kopyalandı: ' + coordinates;
    } catch {
      input.value = coordinates;
      input.focus();
      input.select();
      output.textContent = 'Otomatik kopyalama kullanılamıyor. Seçili metni elle kopyalayın.';
    }
  });
}
