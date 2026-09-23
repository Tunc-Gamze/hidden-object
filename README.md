# Saklı Köşe

Tarayıcıda çalışan, mobil uyumlu Hidden Object oyununun ikinci aşama demosu. Bir SVG oda, sekiz bulunabilir nesne, ipucu ve skor sistemi içerir. Harici servis, font veya kütüphane kullanmaz.

## Çalıştırma

Node.js 20 veya üzeri gerekir. Proje klasöründe:

```powershell
npm run dev
```

Ardından **http://localhost:5173** adresini açın. Bağımlılık olmadığı için `npm install` gerekmez. PowerShell `npm.ps1` çalıştırmasını engellerse `npm.cmd run dev` veya `node scripts/serve.mjs --dev` kullanın. Sunucuyu durdurmak için `Ctrl+C`. Normal mod için `npm.cmd start` kullanın; bu modda tasarım aracı sunulmaz. Proje doğrudan ES modülleri kullandığından ayrı build adımı yoktur.

Aynı Wi-Fi üzerindeki telefondan `http://BILGISAYARIN_YEREL_IP_ADRESI:5173` adresini açabilirsiniz; bilgisayarın güvenlik duvarı yerel bağlantıya izin vermelidir. Sunucu yerel geliştirme içindir.

## Oynanış

Listelenen sekiz nesneyi odada bulun ve tıklayın/dokunun. Bulunan nesnenin üzerine yeşil onay animasyonu gelir, liste öğesi kısa animasyonla tamamlanır ve kalan sayı azalır. Aynı nesneye tekrar tıklamak hiçbir sayaç değiştirmez. Boş alana tıklama küçük, bakır renkli bir çarpı gösterir ve yanlış tıklama sayısını artırır.

Üç ipucu hakkı vardır. Her ipucu bulunmamış bir nesnenin bölgesini yaklaşık iki saniye vurgular; nesneyi otomatik bulmaz. Hak sıfırda veya oyun tamamlandığında ipucu butonu kapanır.

Skor 1000 ile başlar; yanlış tıklama −20, ipucu −50, tamamlanma +500 puandır. Her cezada skor sıfıra sınırlandırılır; tamamlanma bonusu yalnızca bir kez verilir. Süre skoru etkilemez. Varsayılanlar `src/game/config.js` dosyasındadır; seviye verisindeki `score` alanı bunları kısmen değiştirebilir.

Süre, oda görseli yüklendikten sonra başlar ve son nesnede durur. Sekme arka plandayken geçen süre dahildir. Tamamlanma ekranında bulunan nesne, yanlış tıklama, süre, kullanılan ipucu ve toplam skor gösterilir. Tekrar Oyna bütün oturum verilerini, ipuçlarını ve skoru sıfırlar.

## Yapı

```text
assets/reading-room.svg      Odanın ölçeklenebilir çizimi
src/levels/reading-room.js   Sahne, nesneler, koordinatlar, hit alanları ve zorluk
src/levels/index.js          Seviye kayıtları
src/game/session.js          DOM'dan bağımsız oyun oturumu ve süre hesabı
src/game/config.js           Merkezi ipucu ve skor varsayılanları
src/game/placement.js        Sınırlı arama ile çakışmasız oturum yerleşimi
src/dev/level-designer.js    Yalnızca geliştirme modunda koordinat aracı
src/ui/sprites.js            Nesne çizimleri (sahne ve listede ortak)
src/ui/scene.js              Nesne yerleşimi, tıklama, görsel geri bildirim
src/ui/game-view.js          Sayaçlar, liste ve tamamlanma ekranı
src/main.js                 Modüllerin bağlantısı ve yaşam döngüsü
src/styles.css              Responsive arayüz
scripts/serve.mjs            Bağımlılıksız yerel HTTP sunucusu
tests/session.test.js        Oyun kuralları ve mobil hedef geometrisi testleri
tests/placement.test.js      Yerleşim, tekrar oynama, fallback ve ipucu testleri
```

## Seviye verisi

Yeni oda için `src/levels/` altında aynı veri şemasına sahip bir dosya oluşturup `index.js` içine kaydetmek yeterlidir; motoru değiştirmek gerekmez. Bu sürüm yalnızca `initialLevel` seçimini oynatır, seviye seçim ekranı içermez.

- `id`, `name`, `subtitle`, `difficulty`: seviye kimliği ve görünür bilgileri.
- `scene`: görsel yolu, doğal en/boy oranı, erişilebilir açıklama.
- `objects`: benzersiz `id`, `name`, `sprite`, `difficulty`, `rotation`.
- `x`, `y`: nesnenin **merkezinin** sahne içindeki 0–1 arası konumu.
- `possiblePositions`: her nesne için tasarımcı tarafından seçilen geçerli konumlar; aynı 0–1 koordinat sistemi kullanılır. `x/y` doğrulanmış başlangıç/fallback yerleşimi olarak korunur.
- `width`, `height`: sahneye oranlı görsel boyutları.
- `hit.width`, `hit.height`: sahneye oranlı dokunma alanları; UI en az 44 × 44 CSS piksel uygular.
- `label`: arayüzdeki oda etiketi.
- `availableHints`: ipucu sayısı (varsayılan 3).
- `score`: isteğe bağlı `initial`, `mistakePenalty`, `hintPenalty`, `completionBonus` değerleri.
- `timeLimitSeconds`: isteğe bağlı süre sınırı metadata alanı; Level 1'de `null`. Bu aşamada geri sayım veya süre bitişi davranışı uygulanmaz.

Sahne doğal en/boy oranını korur; nesneler aynı koordinat düzlemini kullanır. Görseller esnemez veya kırpılmaz. Yeni odalarda en küçük ekran boyutunda hit alanlarının çakışmadığını kontrol edin. Yeni nesne çizimleri `sprites.js` içine eklenebilir; hedef listesi ve sahne aynı çizimi kullanır. İleride zoom/kaydırma, sahne ve hedefleri içeren ortak kapsayıcıya uygulanabilir.

## Kontrol

```powershell
npm test
```

Testler tekrar tıklamayı, yanlış sayacını, sürenin tamamlanmada durmasını, yeniden başlatmayı ve 320px telefon genişliğinden masaüstüne kadar hedef alanlarının sınırlarını/çakışmalarını kontrol eder. Tarayıcıda ayrıca dokunma, Tab/Enter ile kullanım ve ekran yönü değişimini kontrol edin.

## Level tasarım modu

`npm.cmd run dev` ile başlatın ve **http://localhost:5173/?design=1** adresini açın. Sahnenin herhangi bir noktasına, nesneler dahil, tıklayın. Araç yüzde X/Y ve level verisine yapıştırılacak `x: 0.5410, y: 0.5030` biçimini gösterir. Kopyala butonu bu 0–1 biçimini panoya aktarır. Pano erişimi yoksa alanı seçip elle kopyalayabilirsiniz. Tasarım modunda tıklamalar oyuna iletilmez ve süre ilerlemez; oyuncu moduna dönüş yeni oturum başlatır.

Normal URL'de araç görünmez veya yüklenmez. `npm.cmd start` ile çalıştırıldığında `?design=1` etkisizdir ve `/src/dev/` dosyaları HTTP 404 döner. `NODE_ENV=production` ayarı da geliştirme modunu kapatır. Bu Node sunucusu `runtime-config.js` dosyasını üretir; farklı statik hosting kullanılırsa bu modül `export const development = false;` olarak sağlanmalı ve `src/dev/` dağıtıma dahil edilmemelidir.

Kopyalama biçimi seçicisinde **Level verisi (0–1)** varsayılandır: `{ x: 0.4250, y: 0.6820 }` çıktısını doğrudan `possiblePositions` dizisine ekleyin. **Yüzde (0–100)** seçeneği `{ x: 42.50, y: 68.20 }` biçiminde tasarım notu üretir; bu yüzde değerlerini level verisine doğrudan yapıştırmayın.

## Rastgele yerleşim

Her başlangıçta ve Tekrar Oyna işleminde `GameSession.objects` bağımsız bir yerleşim alır; seviye tanımı değişmez. Sahne görseli, hitbox, başarı animasyonu ve ipucu aynı oturum nesnelerinin koordinatlarını kullanır. Tekrar oynamada önceki konumlar mümkün olduğunca elenir. Bir nesne için `possiblePositions` yoksa eski `x/y` tanımı desteklenir.

```js
possiblePositions: [
  { x: .778, y: .803 },
  { x: .72, y: .53 },
  { x: .30, y: .66 },
  { x: .65, y: .38 },
]
```

Yerleşim araması `placement.maxAttempts` ile sınırlıdır. Önce tüm nesnelerin konum değiştirdiği çözüm aranır; sonra aynı konumların da kullanılabildiği çözüm denenir. İkisi de başarısızsa çakışma kontrolünden geçen `x/y` başlangıç yerleşimi kullanılır. Başlangıç yerleşimi de geçersizse hatalı seviye açık bir hata üretir; üst üste hedefler oluşturulmaz. Yeni seviye tasarlarken güvenli bir başlangıç yerleşimi de sağlayın.

Çakışma kontrolü en küçük desteklenen sahne genişliğinde (`minSceneWidth: 279`, 320px telefon ekranı için) 44px dokunma alanlarını ve `gap` boşluğunu dikkate alır. Konumlar ekran boyutu değişince yeniden üretilmez. Gelecekte 20 nesneden 8 hedef seçimi, seviye kataloğundan bir oturum hedef kümesi seçilerek yerleşimden önce eklenebilir; katalog ve oturum nesneleri zaten ayrıdır. Bu sürüm sekiz nesnenin tamamını kullanır.

Yerleşim güncellemesi: **13 test geçti**. Sabit tohumla 200 ardışık yerleşimde her nesne değişti; 279–1080px sahne genişliklerinde çakışma görülmedi. Tarayıcıda üç tamamlama/yeniden oynama döngüsünde sekiz nesnenin konumu değişti, ipuçları yeni hedefe hizalandı ve önceki oyun durumu temizlendi.

## İkinci aşama doğrulaması

9 birim testi: önceki kurallar, ipucu seçimi/tüketimi, skor alt sınırı, tek seferlik bonus, yeniden oynama, seviye ayarları ve responsive hedef geometrisi. Tarayıcıda 3 ipucu + 1 yanlış tıklama ile 1330 toplam skor ve yeniden başlatma doğrulandı.

İlk sürümün yedeği `backups/stage-1.zip` dosyasındadır (Git dışında tutulur). Depoda başlangıçta commit bulunmuyordu. Bu aşama yeni level, hikâye, backend veya başka ileri özellik içermez.
