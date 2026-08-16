# SECURITY_PRIVACY_LEGAL.md

> Bu belge ürün ve yazılım tasarımı için risk kontrol listesidir; hukuki mütalaa değildir. Türkiye'de public launch öncesinde e-ticaret/internet hukuku, taşınmaz ticareti ve KVKK konusunda avukat incelemesi yapılmalıdır.

## 1. EİDS — Faz 1 için release blocker

Türkiye'de elektronik taşınmaz ilan platformlarında kimlik ve ilan verme yetkisinin doğrulanmasına ilişkin EİDS yükümlülükleri vardır.

Production yayını için:
- EİDS entegrasyon süreci tamamlanmalı.
- İlan veren kimlik/yetki doğrulamasından geçmeli.
- Bireysel ilanlarda ilgili mevzuatın izin verdiği kişi ilişkileri uygulanmalı.
- Emlak işletmesinin gerekli yetki belgesi/yetkilendirmesi doğrulanmalı.
- “EİDS doğrulandı” rozeti yalnız gerçek başarılı sonuçla gösterilmeli.

**Mock EİDS ile public launch yapılmamalı.**

## 2. Platform rolü

Başlangıçta ürünün rolü:
> ilanların yayınlandığı ve kullanıcıların iletişim kurduğu dijital platform

olarak net tanımlanmalıdır.

Platform kendi adına:
- alıcı/kiracı bulma,
- pazarlık,
- taşınmaz gösterme,
- sözleşmeye aracılık,
- komisyon/simsarlık

hizmetine geçerse taşınmaz ticareti yetki belgesi ve ek yükümlülükler bakımından ayrı hukuk incelemesi gerekir.

## 3. KVKK veri minimizasyonu

Gerekli olmayan veriyi toplama.

Özellikle:
- TCKN
- tapu belgesi
- kira sözleşmesi
- tam ev adresi
- telefon
- özel mesaj
- erişilebilirlik ihtiyacı
- sağlık/engellilik verisi

yüksek riskli kabul edilmeli.

## 4. Sağlık/engellilik bilgisi

KVKK'da sağlık verileri özel nitelikli kişisel veri kategorisindedir.

Bu nedenle ürün tasarımı kullanıcıdan:
> “Engeliniz nedir?”

diye sormak yerine:
> “Hangi konut özelliklerini arıyorsunuz?”

yaklaşımını kullanmalı.

Örneğin “basamaksız giriş” tercihi, mümkün olduğunda tanı bilgisinden ayrı tutulmalı.

Kullanıcının seçimi fiilen sağlık durumunu açıkça ortaya çıkarıyorsa:
- hukuki işleme şartı,
- aydınlatma,
- saklama süresi,
- erişim kontrolü,
- güvenlik tedbirleri

özel olarak değerlendirilmelidir.

## 5. Tam adres

Public ilanda daire kapı numarası/çok hassas konum varsayılan olarak gösterilmemeli.

Public:
- il
- ilçe
- mahalle
- yaklaşık harita alanı

Private/controlled:
- bina/tam adres
- görüşme sonrası konum paylaşımı

modeli düşünülmeli.

## 6. İletişim bilgisi

Telefon/e-posta public scrape edilebilir şekilde göstermek zorunlu olmamalı.
In-app messaging tercih edilmeli.

## 7. Görsel metadata

Kullanıcı fotoğraflarından:
- GPS EXIF
- cihaz seri/metadata

gereksiz bilgiler public dosyadan temizlenmeli.

## 8. Hesap güvenliği

- güvenli password hashing
- 2FA opsiyonu
- session rotation
- suspicious login notification
- rate limiting
- brute force koruması
- CSRF/XSS/SQLi önlemleri
- security headers

## 9. Yetkilendirme

Authorization server side uygulanmalı.

Örnek:
- ilan sahibi yalnız kendi ilanını düzenler
- emlak çalışanı yalnız yetkili organization scope'unda
- moderator sınırlı araç
- admin kritik işlem audit log

## 10. Yüklemeler

- MIME + magic-byte kontrolü
- boyut sınırı
- dosya adı normalize
- malware taraması
- image re-encode
- private staging
- moderation

## 11. Log

Log'a yazılmaması gerekenler:
- API key
- password
- full token
- gereksiz TCKN
- full payment data
- private message body (gereksizse)

## 12. Çerezler ve analitik

Analytics/cookie seçimi KVKK ve ilgili elektronik ileti/çerez yükümlülükleriyle uyumlu olmalı.
Zorunlu olmayan izleme varsayılan kabul edilmiş sayılmamalı.

## 13. Veri silme ve saklama

- hesap silme akışı
- ilan arşivleme
- retention schedule
- legal hold istisnası
- KVKK başvuru kanalı

tanımlanmalı.

## 14. Yurt dışına veri aktarımı

Yurt dışındaki:
- hosting
- analytics
- e-posta
- AI
- object storage

servisleri kullanılmadan önce KVKK m.9 kapsamındaki güncel aktarım mekanizması değerlendirilmelidir.

## 15. Ayrımcılık

Taşınmaz satış/kiralama ilanlarında korunan temellere dayalı ayrımcı içerik için:
- içerik politikası
- otomatik risk flag
- moderasyon
- şikâyet
- yaptırım

bulunmalı.

“Engelli kiracı istemiyorum” gibi ifadeler platform politikasıyla yasaklanmalı.

## 16. Roommate Faz 2

Bkz. `PHASE2_ROOMMATE_MODULE.md`.

Kritik:
- alt kira/kullanım hakkı
- kiraya verenin yazılı rızası
- ayrımcılık
- kişisel güvenlik
- tam adres gizliliği
- EİDS kapsamının hukuken sınıflandırılması

public launch öncesi avukat tarafından doğrulanmalı.

## 17. Faz 1 — “Ev Arıyorum” hukuki ve mahremiyet yaklaşımı

Resmî EİDS açıklamaları, sistemin belirli bir taşınmazı elektronik platformda pazarlayan kişinin kimliğini ve o taşınmazı pazarlama yetkisini doğruladığını belirtmektedir.

Bu nedenle belirli bir taşınmazı pazarlamayan “Ev Arıyorum” talebinin taşınmaz bazlı yetki doğrulamasıyla aynı teknik akışa girmemesi **mantıksal bir çıkarımdır**; bu konuda özel bir resmî istisna metni bulunduğu varsayılmamalı ve public launch öncesi hukuk/EİDS teyidi alınmalıdır.

Buna karşılık arayan kişiye gönderilen gerçek satılık/kiralık taşınmaz ilanı, yürürlükteki ilan/yetki doğrulama gereksinimlerini karşılamalıdır.

### Mahremiyet
HousingDemand public içeriği mümkün olduğunca konut tercihleriyle sınırlı tutulmalı.

Engellilik/sağlık tanısı public alan olmamalı.
Erişilebilirlik tercihleri, kişiyi sağlık durumu bakımından açıkça tanımlayabilecek hale geliyorsa özel nitelikli kişisel veri risk değerlendirmesi yapılmalıdır.

### Otomatik eşleştirme
Eşleştirme:
- konut ve kullanıcı tarafından seçilmiş ihtiyaç kriterlerine dayanmalı,
- korunan özellikleri negatif filtre yapmamalı,
- açıklanabilir olmalı,
- kullanıcı tarafından kapatılabilmeli.

### Bildirim
In-app match bildirimi ürün işlevinin parçası olarak tasarlanmalıdır.

E-posta/SMS/push kanalında:
- kullanıcı bildirim tercihi açıkça alınmalı,
- tanıtım/pazarlama içeriği ile işlem/hizmet bildirimi ayrılmalı,
- ticari elektronik ileti mevzuatı ve İYS yükümlülükleri hukuk incelemesine tabi tutulmalı,
- “bildirim” içine promosyon sıkıştırılmamalı.

### Ayrımcılık
HousingDemand veya owner matching sistemi:
- engellilik
- sağlık durumu
- cinsiyet
- medeni hâl
- etnik köken
- din/inanç
- yaş ve diğer korunan temeller

üzerinden hukuka aykırı dışlama mekanizması üretmemelidir.
