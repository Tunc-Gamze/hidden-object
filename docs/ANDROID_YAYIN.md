# Android sürümü: derleme, imzalama ve test

Saklı Köşe bir web oyunu (JS + SVG). Android uygulaması **Capacitor 8** ile WebView içinde çalışır. Oyun kodu `src/` altında; `android/` klasörü Capacitor'ın ürettiği yerel projedir.

| Ayar | Değer | Neden |
| --- | --- | --- |
| applicationId | `com.tungame.saklikose` | Yayından sonra değiştirilemez |
| versionCode / versionName | 1 / 1.0.0 | Her yüklemede versionCode artmalı (`android/app/build.gradle`) |
| compileSdk / targetSdk | 36 / 36 | Google Play 31 Ağustos 2026'dan beri yeni uygulama ve güncellemelerde API 36 (Android 16) istiyor |
| minSdk | 24 (Android 7.0) | Capacitor 8'in alt sınırı. Aktif Android cihazların neredeyse tamamını kapsar |
| Ekran yönü | Dikey (portrait) kilitli | Arayüz telefonda dikey düzene göre tasarlanmış (sahne + eşya listesi aynı ekranda) |
| İzinler | Yok | INTERNET izni `tools:node="remove"` ile kaldırıldı. Oyun tamamen çevrimdışı |
| Seslendirme (TTS) | Yerel `SpeechPlugin` | Kelimelerin İngilizce okunuşu için cihazın kendi metin okuma motoru kullanılır. Manifest'teki `<queries>` (TTS_SERVICE) izin değildir, Android 11+ cihazda bu motoru bulmak için gerekir. Cihazda İngilizce ses yoksa hoparlör sessiz kalır, oyun etkilenmez |
| R8 / kaynak küçültme | Açık (release) | APK 4,9 MB → 1,4 MB |
| Native kütüphane (.so) | Yok | 16 KB sayfa boyutu şartı (1 Şubat 2027) otomatik karşılanıyor |

## Komutlar

```bash
npm install
npm test                       # oyun mantığı testleri (12 oda)
npm run cap:sync               # www/ üretir (src/dev hariç) ve android/ içine kopyalar
cd android
./gradlew assembleDebug        # debug APK: app/build/outputs/apk/debug/app-debug.apk
./gradlew bundleRelease        # release AAB: app/build/outputs/bundle/release/app-release.aab
```

Android Studio ile: `npx cap open android`, ardından **Build → Generate Signed App Bundle**.

Oyun içeriği değişince önce `npm run cap:sync`, sonra derleme. Oda arka planları `npm run generate:rooms`, ikon ve splash kaynakları `node scripts/generate-brand-assets.mjs && npx capacitor-assets generate --android --assetPath resources` ile yeniden üretilir. Bu son adımdan sonra `android/app/src/main/res/mipmap-anydpi-v26/ic_launcher*.xml` içindeki `inset` satırlarını kaldırın. Araç bu satırları geri ekliyor ve ikon küçülüyor.

## Upload key (yükleme anahtarı): bir kez yapılır

Şifreleri siz belirleyin. Hiçbir yere yazmayın, sadece parola yöneticisine kaydedin. Hazır betik keystore'u oluşturur, şifreyi keytool'a sizin girmenizi ister ve repo **dışına** `key.properties` yazar:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\create-upload-key.ps1
```

Sonuç: `%USERPROFILE%\.android-keys\sakli-kose\sakli-kose-upload.jks` ve aynı klasörde `key.properties` (Birdsong'daki yapıyla aynı):

```properties
storeFile=C:/Users/<kullanıcı>/.android-keys/sakli-kose/sakli-kose-upload.jks
storePassword=<keystore şifresi>
keyAlias=upload
keyPassword=<aynı şifre>
```

**Durum (27.11.2026):** Upload key oluşturuldu. Sertifika: `CN=TunHub, OU=TunHub, O=TunHub, L=Kayseri, ST=Kayseri, C=TR`, 2054'e kadar geçerli.
SHA-256 parmak izi: `2A:21:97:1E:47:38:D9:35:DF:11:F3:0A:36:8C:2B:0B:E0:51:83:60:1D:AB:31:7B:45:87:A7:AC:E6:F8:42:C2`
(Play Console'a ilk AAB yüklendiğinde **Uygulama bütünlüğü → Uygulama imzalama** sayfasındaki "Yükleme anahtarı sertifikası" bu değerle aynı olmalı.)

Gradle bu dosyayı otomatik bulur. Başka bir yerde tutmak isterseniz `SAKLI_KOSE_KEY_PROPERTIES` ortam değişkenini veya `-PsakliKoseKeyProperties=<yol>` parametresini kullanın. Dosya yoksa release build **debug anahtarıyla** imzalanır ve uyarı verir. Bu çıktı yalnızca emülatör testi içindir, Play onu reddeder. `.gitignore` dosyası `*.jks`, `*.keystore`, `key.properties`, `*.aab` ve `*.apk` dosyalarını dışarıda tutar.

**Play App Signing:** Play Console, uygulamayı kullanıcılara Google'ın sakladığı *uygulama imzalama anahtarı* ile imzalar. Sizin anahtarınız sadece yüklemeyi doğrulayan *upload key* olur. Upload key kaybolursa veya çalınırsa Play Console destek üzerinden sıfırlatılabilir; anahtarı kendiniz tutsaydınız uygulamayı bir daha güncelleyemezdiniz. Yine de `upload-keystore.jks` dosyasını ve şifrelerini en az iki ayrı yere yedekleyin (ör. şifreli bir USB bellek ve parola yöneticisi). Diğer 3 oyun için ayrı keystore oluşturun.

## Emülatör test sonuçları (Pixel 6 AVD, Android 16 / API 36, 11.11.2026)

Hem debug APK hem de release AAB'den bundletool ile üretilen APK seti test edildi. Release build debuggable değildi; dokunuşlar `adb input tap` ile erişilebilirlik ağacından yapıldı.

| Senaryo | Debug | Release (AAB) | Not |
| --- | --- | --- | --- |
| İlk açılış (soğuk) | Geçti | Geçti | ~2–3,5 sn. Splash: krem zemin + ikon, durum çubuğu ve çentiğe taşma yok |
| Tam oyun turu (Level 1, 8/8) | Geçti | Geçti | Skor 1450 (1 ipucu) / 1500. Tamamlama ekranı doğru |
| Yanlış dokunuş | Geçti | — | −20 puan |
| İpucu | Geçti | — | −50 puan, hak 3 → 2 |
| Sonraki level | Geçti | Geçti | Level 2 açıldı |
| Geri tuşu: oyunda | Geçti | Geçti | Duraklatır, tekrar basınca devam eder. Duraklamada süre durur |
| Geri tuşu: oda listesinde | Geçti | Geçti | Uygulamadan çıkar |
| Geri tuşu: gizlilik penceresinde | Geçti | — | Sadece pencereyi kapatır |
| Ana ekrana alıp dönme | Geçti | Geçti | Otomatik duraklatır, otomatik devam etmez. Ses askıya alınır |
| Ekran kilidi | Geçti | Geçti | Duraklatır |
| Gelen arama (cevaplanınca) | — | Geçti | Arama ekranı öne gelince duraklatır |
| Gelen arama (sadece bildirim) | Geçti* | — | *Android 10+ aramayı bildirim kartı olarak gösterir. Uygulama ön planda kalır, oyun sürer. Süre skoru etkilemediği için sorun değil |
| Kapat/aç, kayıt korunuyor | Geçti | Geçti | force-stop sonrası ilerleme, en iyi skor ve ses ayarı korunuyor |
| Ses açık/kapalı | Geçti | — | Tercih kaydediliyor |
| logcat: crash / ANR | 0 | 0 | Yalnızca WebView'in zararsız ilk açılış önbellek mesajları ve Capacitor'ın debug köprü logları (release'de kapalı) |
| Birim testleri (`npm test`) | 22/22 | | 12 oda: rastgele yüzey yerleşimi çakışmasız, şaşırtıcı nesneler hedefleri örtmüyor |

### İngilizce öğrenme özellikleri (Huawei Mate 10 Lite, Android 8, debug, 13.11.2026)

| Senaryo | Sonuç | Not |
| --- | --- | --- |
| Kelimeye dokununca okunuş | Geçti | Google TTS'in cihazdaki çevrimdışı en-US sesi kullanıldı |
| Eşya bulununca otomatik okunuş + kelime kartı | Geçti | "Compass / Pusula" kartı, ses açıkken okunuyor |
| Oda 4+ Türkçe gizli, bulununca açılıyor | Geçti | Oda 6'da denendi |
| Oda sonu kelime özeti | Geçti | 12 kelime, dokununca okunuyor |
| Kelime Defteri | Geçti | 5 tamamlanmış oda, 48 / 120 kelime |
| Geri tuşu: Kelime Defteri açıkken | Geçti | Sadece pencereyi kapatıyor |
| logcat: crash / ANR | 0 | |
