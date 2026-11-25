# Google Play'de yayınlama adımları — Saklı Köşe

Kurallar 11 Kasım 2026'da Google'ın resmi yardım sayfalarından kontrol edildi. Play Console arayüzü ve kurallar değişebilir; her adımda ekrandaki yönergeleri esas alın.

Plan: 4 oyunun hepsi hazır olunca tek bir geliştirici hesabı açılacak, hepsi aynı hesaptan yayınlanacak. Bu yüzden 4 oyunda aynı paket ön ekini (`com.tungame.<oyunadı>`) kullanın. Geliştirici adı: **TunHub**.

## Verilen kararlar (25.11.2026)

| Konu | Karar | Sonucu |
| --- | --- | --- |
| Paket adı | `com.tungame.saklikose` | İlk yüklemeden sonra **asla** değiştirilemez |
| Gelir modeli | Ücretsiz, reklamsız, satın alma yok | Play Console'da "Ücretsiz" seçilir; sonradan ücretliye çevrilemez (uygulama içi satın alma ileride eklenebilir) |
| Hedef kitle | 13 yaş ve üzeri | Families politikası uygulanmaz. Mağaza görselleri ve metinleri çocuklara yönelik görünmemeli |
| Gizlilik politikası | https://tunc-gamze.github.io/tungame-privacy/sakli-kose/ | 4 oyunun ortak reposu Tunc-Gamze/tungame-privacy (GitHub Pages) |
| İletişim e-postası | Diğer TunHub oyunlarıyla aynı adres | Gizlilik sayfasında yazılı |

## 0. Hesap açmadan önce (hazırlık)

- [ ] Gerçek telefonda test: `docs/ANDROID_YAYIN.md` içindeki komutlarla debug APK kurun (`adb install app-debug.apk`) ve test tablosunu telefonda tekrarlayın.
- [ ] Upload key oluşturun ve iki ayrı yere yedekleyin (`docs/ANDROID_YAYIN.md` → Upload key).
- [ ] Gizlilik sayfasının yayında olduğunu kontrol edin: https://tunc-gamze.github.io/tungame-privacy/sakli-kose/ (Google, veri toplamayan uygulamalarda da politikayı hem mağaza sayfasında hem uygulama içinde istiyor; uygulama içindeki bağlantı bu adrese ayarlı).

## 1. Geliştirici hesabı

1. https://play.google.com/console adresinden kayıt olun (18 yaş ve üzeri olmalı).
2. Hesap türü: **Kişisel** veya **Kuruluş**.
   - Kişisel hesapta, 13 Kasım 2023'ten sonra açılan hesaplar için üretime geçmeden önce **kapalı test şartı** var (aşağıda, adım 5).
   - Kuruluş hesabında bu test şartı yok, ama şirket doğrulaması gerekiyor (ör. D-U-N-S numarası; güncel şartı kayıt ekranında görürsünüz).
3. **25 ABD doları** tek seferlik kayıt ücreti. Kredi veya banka kartı gerekiyor, ön ödemeli kart kabul edilmiyor.
4. Kimlik doğrulama: yasal adınıza kayıtlı resmi kimlik ve kart istenebilir.
5. Kişisel hesaplarda, uygulama yayınlamadan önce **Play Console mobil uygulamasıyla bir Android cihaza erişiminizi doğrulamanız** gerekiyor.
6. Google Play'deki uygulamalar Android geliştirici doğrulamasına (Android developer verification, 30 Eylül 2026'dan beri bazı ülkelerde aktif) büyük ölçüde otomatik kaydediliyor. Play Console'da bu konuda bir uyarı görürseniz yönergeyi izleyin.

## 2. Uygulama oluşturma

Play Console → **Uygulama oluştur**:
- Uygulama adı: `Saklı Köşe: İngilizce Kelime`
- Varsayılan dil: Türkçe (tr-TR)
- Uygulama mı oyun mu: **Oyun**
- Ücretsiz mi ücretli mi: **Ücretsiz** (karar verildi; sonradan ücretliye çevrilemez)
- Beyanları onaylayın.

## 3. Mağaza kaydı ve Uygulama içeriği

**Ana mağaza girişi** (Büyüme → Mağaza varlığı):
- Kısa ve uzun açıklama: `docs/store/magaza-metinleri.md` (TR + EN; İngilizceyi "Çeviri ekle" ile ekleyin)
- Uygulama ikonu: `docs/store/icon-512.png`
- Öne çıkan görsel: `docs/store/feature-graphic-1024x500.png`
- Telefon ekran görüntüleri: `docs/store/screenshots/` (1080×1920)
- Kategori: Oyun → **Eğitici**. Etiketler: `docs/store/magaza-metinleri.md`. İletişim e-postası: diğer TunHub oyunlarıyla aynı adres.

**Uygulama içeriği** (Politika → Uygulama içeriği): `docs/store/data-safety-ve-iarc.md` dosyasındaki cevaplar.
- Gizlilik politikası URL'si: https://tunc-gamze.github.io/tungame-privacy/sakli-kose/ (hedef kitle bölümü bu girilmeden açılmıyor)
- Uygulama erişimi: kısıtlama yok
- Reklamlar: hayır
- İçerik derecelendirmesi: IARC anketi
- Hedef kitle: **13–15, 16–17, 18 ve üzeri** (karar verildi). "Uygulama çocukların ilgisini çekebilir mi?" sorusunu dürüstçe cevaplayın; ayrıntı `docs/store/data-safety-ve-iarc.md`
- Veri güvenliği: veri toplanmıyor

## 4. Dahili test (internal testing)

Amaç: Play'den gerçek indirme, imza ve kurulum akışını hızlıca doğrulamak. Bu aşamada inceleme beklemesi yok veya çok kısa.

1. Test → **Dahili test** → Yeni sürüm oluştur.
2. İlk yüklemede **Play App Signing**'i kabul edin (varsayılan, Google tarafından yönetilen anahtar).
3. `android/app/build/outputs/bundle/release/app-release.aab` dosyasını yükleyin. Bu dosya **upload key ile imzalanmış** olmalı: önce `key.properties` hazır olmalı, sonra `./gradlew bundleRelease`. R8 mapping dosyası AAB'nin içinde, Play bunu otomatik alır.
4. Test kullanıcıları için en fazla 100 e-posta içeren bir liste oluşturun, katılım bağlantısını paylaşın.
5. Play'den kurup test tablosunu tekrar edin. **Ön lansman raporu**nu (Pre-launch report) kontrol edin.

## 5. Kapalı test (kişisel hesaplar için zorunlu)

13 Kasım 2023'ten sonra açılan kişisel hesaplarda üretime erişim için:
- **En az 12 test kullanıcısı**, kapalı teste **kesintisiz en az 14 gün** katılmış olmalı. 14 günden önce ayrılan kullanıcılar sayılmaz.
- Süre dolunca Panel → **Üretime erişim başvurusu**. Uygulama ve test hakkında birkaç soru sorulur. İnceleme genellikle 7 gün veya daha kısa sürer.

Adımlar:
1. Test → **Kapalı test** → kanal (ör. "Alpha") → test kullanıcıları (e-posta listesi veya Google Grubu).
2. Dahili testteki sürümü kapalı teste aktarın veya yeni AAB yükleyin (versionCode +1). Kapalı test sürümleri Google incelemesinden geçer.
3. Testçilere katılım bağlantısını gönderin. Herkesin "Test kullanıcısı ol" deyip uygulamayı Play'den kurduğundan emin olun.
4. 14 gün boyunca geri bildirim toplayın ve düzeltmeleri yeni sürüm olarak yükleyin. Başvuruda "testte ne değişti" sorulduğu için not alın.

İpucu (4 oyun için): 12'den fazla (ör. 15–20) güvenilir testçiden oluşan bir Google Grubu kurun ve aynı grubu 4 oyunun kapalı testine ekleyin. Testleri aynı anda yürütürseniz bekleme süresi tek bir 14 gün olur.

## 6. Üretim (production) yayını

1. Üretim erişimi onaylandıktan sonra: Test ve yayınla → **Üretim** → Yeni sürüm.
2. Kapalı testteki sürümü yükseltin veya yeni AAB yükleyin. Sürüm notlarını yazın (TR + EN).
3. Ülkeler / bölgeler seçin.
4. İsteğe bağlı: **kademeli dağıtım** (ör. %20 → %50 → %100). Bir sorun çıkarsa durdurabilirsiniz.
5. İncelemeye gönderin. Yeni uygulamalarda inceleme birkaç gün sürebilir.

## Her güncellemede

- `android/app/build.gradle` → `versionCode` +1, `versionName` güncelle (ör. 1.0.1).
- `npm test && npm run cap:sync && cd android && ./gradlew bundleRelease`
- targetSdk şartını takip edin: Google her yıl (genelde Ağustos sonu) bir sonraki API seviyesini zorunlu kılıyor.
- Uygulamaya veri toplayan bir şey (reklam, analitik, çevrimiçi özellik) eklenirse veri güvenliği formunu ve gizlilik politikasını güncelleyin. İnternet gerekiyorsa INTERNET iznini geri ekleyin.
