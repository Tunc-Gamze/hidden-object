// In-app privacy notice (Google Play requires it inside the app, even when no data is collected).
// Published in the Tunc-Gamze/tungame-privacy repo (GitHub Pages), shared by all TunHub games.
export const PRIVACY_POLICY_URL = 'https://tunc-gamze.github.io/tungame-privacy/sakli-kose/';

export function privacyDialogHtml() {
  const link = PRIVACY_POLICY_URL
    ? `<p><a href="${PRIVACY_POLICY_URL}" target="_blank" rel="noopener">Gizlilik politikasının tamamı</a></p>`
    : '';
  return `<dialog id="privacy-dialog" aria-labelledby="privacy-title"><div class="completion-content privacy-content">
<p class="eyebrow">GİZLİLİK</p><h2 id="privacy-title">Verilerin sende kalır</h2>
<p>Saklı Köşe hiçbir kişisel veri toplamaz, paylaşmaz veya satmaz. Hesap, reklam, analitik ya da internet bağlantısı yoktur.</p>
<p>Oyun ilerlemen, en iyi skorların ve ses tercihin yalnızca bu cihazda saklanır. Uygulamayı silmek veya verilerini temizlemek bu kaydı kaldırır.</p>
<p lang="en"><small>Saklı Köşe collects no personal data. Progress, best scores and the sound setting are stored only on this device.</small></p>
${link}<button type="button" class="primary-button privacy-close">Tamam</button></div></dialog>`;
}

export function attachPrivacy(root) {
  const dialog = root.querySelector('#privacy-dialog');
  root.querySelector('.privacy-link')?.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('.privacy-close').addEventListener('click', () => dialog.close());
}
