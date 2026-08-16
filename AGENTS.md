# AGENTS.md — Kimi Code İçin Değiştirilemez Proje Talimatları

## 1. En yüksek öncelikli kural

Bu proje **blind-first ve disability-inclusive bir emlak platformudur**.

`ACCESSIBILITY_SPEC_WCAG22_AA.md` ve `BLIND_FIRST_UX_SPEC.md` içindeki gereksinimler isteğe bağlı değildir.

Bir özellik:
- görsel olarak güzel,
- teknik olarak çalışan,
- performanslı

olsa bile erişilebilirlik kabul kriterlerini geçmiyorsa **tamamlanmış sayılmaz**.

Erişilebilirlik işlevlerini kodu basitleştirmek, süre kazanmak veya görsel tasarımı korumak amacıyla kaldırma, gizleme, devre dışı bırakma veya zayıflatma.

## 2. Kodlama öncesi davranış

Yeni bir özellik talebi geldiğinde:

1. İlgili şartname dosyalarını oku.
2. Mevcut kodu ve testleri incele.
3. Değişikliğin erişilebilirlik, güvenlik, KVKK, EİDS ve veri modeli etkisini açıkla.
4. Kısa uygulama planı oluştur.
5. Kullanıcı açıkça kodlamayı onaylamadan büyük mimari değişiklik yapma.
6. Uygulamadan sonra testleri çalıştır.
7. Test sonuçlarını ve değiştirilen dosyaları raporla.

## 3. HTML ve erişilebilirlik

- Native HTML önce gelir.
- `button` gereken yerde `div`/`span` click handler kullanma.
- `a` gereken yerde sahte buton oluşturma.
- Semantik landmark yapısı kullan: `header`, `nav`, `main`, `aside`, `footer`.
- Başlık seviyelerini görsel büyüklüğe göre değil belge hiyerarşisine göre kullan.
- ARIA yalnızca native HTML yetersiz olduğunda kullanılmalı.
- ARIA rolü verilen özel widget'lar WAI-ARIA APG klavye davranışını uygulamalı.
- Fare gerektiren tek yol bırakma.
- Harita, drag-drop, carousel veya görsel seçim hiçbir kritik görevin tek yolu olamaz.

## 4. Blind-first kuralı

Kör bir kullanıcı ekranı görmeden ve fare kullanmadan şu temel akışı tamamlayabilmelidir:

1. Ana sayfayı anlamak
2. Satılık/kiralık seçmek
3. Şehir/ilçe seçmek
4. Erişilebilirlik filtrelerini uygulamak
5. Sonuç sayısını öğrenmek
6. İlanlar arasında gezinmek
7. Bir ilanın fiyatını, konumunu ve erişilebilirlik özelliklerini öğrenmek
8. Fotoğrafların anlamlı açıklamalarını okumak
9. Toplu taşıma/kapı rotasını metin olarak öğrenmek
10. Favoriye eklemek
11. İlan sahibine güvenli mesaj göndermek

Bu akış NVDA + klavye ile kullanılamıyorsa sürüm yayınlanamaz.

## 5. Fiziksel erişilebilirlik verisi

“Asansör var” gibi yüzeysel tek alan yeterli değildir.

Özellikler mümkün olduğunca ölçülebilir ve gözlenebilir olmalıdır:
- basamaksız giriş,
- basamak sayısı,
- rampa,
- rampa eğimi (ölçülmüşse),
- asansör kabin ölçüleri,
- kapı net geçiş genişlikleri,
- eşik yükseklikleri,
- dönüş alanı,
- tutunma barları,
- erişilebilir duş,
- video diyafon,
- görsel zil/uyarı,
- sesli asansör kat anonsu,
- Braille/kabartma düğmeler,
- görsel kat göstergesi,
- aydınlatma,
- erişilebilir park yeri,
- bina girişinden daireye engelsiz rota.

Kullanıcının engel türünü teşhis etmeye çalışma. Ev özelliklerini topla; kullanıcının seçtiği ihtiyaçlara göre eşleşme yap.

## 6. “Uygun / uygun değil” iddiası

Bir ilanı mutlak şekilde “engelliler için uygundur” diye etiketleme.

Bunun yerine:
- `Özellik eşleşmesi`
- `Bu ihtiyaç için karşılanan kriterler`
- `Eksik veya doğrulanmamış kriterler`

göster.

Her erişilebilirlik verisine doğrulama durumu ekle:
- İlan veren beyanı
- Fotoğraf destekli AI önerisi
- Belge/ölçüm ile desteklendi
- Moderatör tarafından incelendi
- Doğrulanmadı

## 7. AI kullanım sınırı

AI:
- fotoğrafta rampa/asansör/kapı gibi unsurları önerebilir,
- alt metin taslağı üretebilir,
- rotayı metne dönüştürebilir,
- şüpheli ilanları moderasyona işaretleyebilir.

AI hiçbir zaman:
- fotoğraftan kişinin engelli olup olmadığını tahmin etmemeli,
- kesin ölçüm yoksa rampa eğimi/kapı genişliği gibi değerleri uydurmamalı,
- “bu ev şu engel grubu için kesin güvenlidir” hükmü vermemeli.

## 8. Hukuk ve doğrulama

Türkiye'deki satılık/kiralık taşınmaz ilanlarının yayın akışı EİDS gereksinimlerini hesaba katmalıdır.

Production ortamında:
- kimlik/yetki doğrulanmadan yayına geçme,
- mock EİDS cevabını gerçek doğrulama gibi kabul etme,
- gerçek TCKN veya EİDS kimlik verilerini gereksiz yere saklama.

Platform kendi adına emlak aracılığı/simsarlık hizmeti vermeye başlayacaksa kodlamadan önce hukuki kapsam yeniden değerlendirilmeli.

## 9. KVKK

Veri minimizasyonu uygula.

Kullanıcının erişilebilirlik tercihlerinden sağlık/engellilik durumunu gereksiz yere çıkarsama veya herkese açık profil alanı haline getirme.

Tam adres, telefon, kimlik verisi, mesajlar ve özel erişilebilirlik tercihleri ayrı hassasiyet sınıflarında ele alınmalı.

## 10. Güvenlik

- API anahtarlarını client bundle içine koyma.
- `.env` dosyalarını Git'e commit etme.
- Kullanıcı yüklemelerinde dosya türü/boyut kontrolü yap.
- Görsellerden gereksiz EXIF/GPS metadata'sını temizle.
- Rate limit uygula.
- Yetkilendirmeyi yalnız frontend görünürlüğüne bırakma; server-side kontrol et.
- Admin işlemlerini audit log'a kaydet.

## 11. Tasarım

Blind-first olmak görsel tasarımın kötü olması anlamına gelmez.

Site:
- modern,
- sade,
- güven veren,
- premium emlak ürünü hissi veren,
- responsive,
- yüksek okunabilirlikli

olmalıdır.

Renk tek başına anlam taşımamalı. Animasyonlar azaltılmış hareket tercihini dikkate almalı.

## 12. Test kapısı

Her önemli özellik için:
- unit/integration test,
- erişilebilirlik otomatik testi,
- klavye testi,
- ekran okuyucu manuel senaryosu

tanımla.

Release öncesi otomatik araç sonucu tek başına yeterli kabul edilmez.

## 13. Faz 1 — Ev Arıyorum / Housing Demand

Bu özellik Faz 1 kapsamındadır.

Ev arayan kullanıcı, belirli bir taşınmazı pazarlamadan kendi arama kriterlerini yayınlayabilir. Bu kayıt `PropertyListing` değildir; ayrı bir `HousingDemand` domain nesnesidir.

Kurallar:
- Kullanıcıdan engellilik tanısı isteme. “Hangi ev özelliklerine ihtiyacınız var?” şeklinde özellik bazlı gereksinim topla.
- Hard requirement ile preference ayrımı yap.
- Ev arayanın telefon/e-posta/tam kimliği public gösterilmemeli.
- Ev sahibi doğrudan kişisel iletişim bilgisine erişmek yerine platform içi “uygun evimi paylaş” akışını kullanmalı.
- Paylaşılan taşınmaz ilanı production'da gerçek EİDS/yetki doğrulamasını geçmiş olmalı.
- Eşleşme motoru korunan özellikleri veya sağlık/engellilik çıkarımlarını skorlamamalı.
- Kullanıcı eşleşme bildirimlerini durdurabilmeli; ilanı pause/delete/expire edebilmeli.
- Otomatik eşleşme sonucu “bu kişi engellidir” gibi açıklama üretme.
- Eşleşmenin nedenini konut özellikleri üzerinden açıkla.
