# Play Console "Uygulama içeriği" cevap önerileri — Saklı Köşe

Kod incelemesine göre: uygulamada ağ erişimi yok (INTERNET izni manifest'ten kaldırıldı), üçüncü taraf SDK yok (yalnızca Capacitor çekirdeği ve App eklentisi: ikisi de yerel, veri göndermez), reklam, analitik, hesap ve satın alma yok. Kayıt WebView `localStorage` ile cihazda tutuluyor. Kelime okunuşu için cihazın kendi metin okuma (TTS) motoru kullanılıyor: uygulama yalnızca oyundaki İngilizce kelimeyi motora veriyor, mikrofon kullanılmıyor, ses kaydı yok, uygulama dışına veri gönderilmiyor.

## Data Safety (Veri güvenliği) formu

| Soru | Önerilen cevap | Gerekçe |
| --- | --- | --- |
| Uygulamanız gerekli kullanıcı verisi türlerinden herhangi birini topluyor veya paylaşıyor mu? | **Hayır** | Ağ izni yok. Hiçbir veri cihazdan çıkmıyor. |
| (Hayır dendiği için) Şifreleme, silme talebi vb. bölümler | Gösterilmez / uygulanmaz | — |
| Not | Cihazda kalan ve geliştiriciye gönderilmeyen veriler Google'ın tanımına göre "toplama" sayılmaz. | Oyun ilerlemesi yalnızca yerelde. |

Uygulamaya ileride reklam, analitik (Firebase vb.), çökme raporlama veya çevrimiçi skor tablosu eklenirse bu form **yeniden doldurulmalı** ve gizlilik politikası güncellenmelidir.

## Diğer "Uygulama içeriği" beyanları

| Bölüm | Önerilen cevap |
| --- | --- |
| Gizlilik politikası | `gizlilik-politikasi.md` yayınlandıktan sonraki https adresi (zorunlu) |
| Uygulama erişimi | Tüm işlevler özel erişim gerektirmeden kullanılabilir |
| Reklamlar | Hayır, uygulama reklam içermiyor |
| İçerik derecelendirmesi | Aşağıdaki IARC notlarına göre |
| Hedef kitle ve içerik | Aşağıdaki öneriye bakın |
| Haber uygulaması | Hayır |
| Devlet uygulaması / Finans / Sağlık | Hayır |
| Veri güvenliği | Yukarıdaki tablo |

### Hedef kitle önerisi

Oyun her yaşa uygun. Yine de ilk sürüm için **"13–15, 16–17, 18 ve üzeri"** seçmenizi öneririm:
- 13 yaş altı grup seçilirse uygulama Families (Aileler) politikasına tabi olur. Saklı Köşe veri toplamadığı ve reklam içermediği için bu politikaya zaten büyük ölçüde uyar, ama inceleme daha sıkı ve uzun olur.
- Google, mağaza görsellerinde "çocuklara yönelik" izlenimi veren öğeler olup hedef kitlede çocuk yoksa uygulamayı reddedebiliyor. Bizim görsellerimiz sade oda çizimleri, risk düşük.
- Sonradan çocukları da hedef kitleye eklemek mümkün.
- **Güncelleme (13.11.2026):** Oyunun ana amacı İngilizce kelime öğretmek. İlkokul/ortaokul çağındaki çocuklar asıl hedefse 13 yaş altı grupları da seçmek doğru olur. O zaman Families politikası geçerli olur: reklam ve veri toplama olmadığı için uyum kolay, ama "Öğretmenlerin Onayladığı" (Teacher Approved) gibi ek programlar ve daha uzun inceleme süresi gündeme gelir. Bu bir iş kararı, yayından önce netleştirilmeli.

## İçerik derecelendirme (IARC) anketi notları

Kategori: **Oyun → Eğitici** (oyunun ana amacı İngilizce kelime öğretmek). Beklenen sonuç: PEGI 3 / ESRB Everyone / USK 0 / IARC 3+.

| Konu | Cevap | Not |
| --- | --- | --- |
| Şiddet (gerçekçi, çizgi film, fantastik) | Hayır | Hiçbir karakter, dövüş veya zarar yok. |
| Korku / ürkütücü içerik | Hayır | "Perili Viktorya odası" adı dışında korku öğesi yok: sakin, aydınlık bir salon. "Kristal kafatası" ve "tören maskesi" dekoratif koleksiyon eşyaları. İsterseniz temkinli olup "hafif fantastik öğeler" notu düşebilirsiniz. |
| Cinsellik / çıplaklık | Hayır | — |
| Küfür / kaba dil | Hayır | — |
| Uyuşturucu, alkol, tütün | Hayır | Simya laboratuvarındaki "iksir" fantastik bir eşya, alkol değil. |
| Kumar / simüle kumar | Hayır | — |
| Kullanıcılar arası etkileşim, sohbet, içerik paylaşımı | Hayır | Çevrimdışı, tek oyunculu. |
| Konum paylaşımı | Hayır | — |
| Dijital ürün satın alma | Hayır | Uygulama içi satın alma yok. |
| Reklam | Hayır | — |
| Web tarayıcı / sınırsız internet erişimi | Hayır | — |
