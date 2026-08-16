# FUNCTIONAL_REQUIREMENTS.md

## FR-001 — Misyon bilgilendirmesi

Ana sayfada belirgin fakat engelleyici olmayan bir alan bulunmalı:

> **Evi değil, yaşamı erişilebilir arayın.**
>
> Bu platform herkes için tasarlanmıştır; önceliğimiz engelli bireylerin konut ararken ihtiyaç duyduğu bilgileri görünür, karşılaştırılabilir ve filtrelenebilir hale getirmektir. Bu nedenle standart emlak sitelerinden farklı olarak bina girişi, basamak/rampa, asansör, kapı genişliği, görsel ve sesli uyarılar, erişilebilir rota ve benzeri ayrıntıları da gösterir.

Kısa versiyon header/hero yakınında, ayrıntılı açıklama `/about-accessibility` sayfasında.

## FR-002 — Modern görsel tasarım

- Premium emlak ürünü hissi
- Büyük ve kaliteli emlak görselleri
- Sade kartlar
- güçlü tipografi
- net boşluk sistemi
- modern filtre UI
- responsive
- dark mode opsiyonel, erişilebilir kontrast korunarak

Görsel estetik hiçbir erişilebilirlik kuralını iptal edemez.

## FR-003 — Standart emlak araması

- Satılık / kiralık
- İl / ilçe / mahalle
- Fiyat min/max
- Oda
- m²
- bina yaşı
- kat
- ısıtma
- eşyalı
- otopark
- ilan veren tipi
- sıralama

## FR-004 — Erişilebilirlik filtreleri

Filtreler `PHYSICAL_ACCESSIBILITY_DATA_SPEC.md` ile uyumlu.

Hızlı filtre örnekleri:
- Basamaksız giriş
- Asansör
- Geniş asansör
- Erişilebilir banyo
- Görüntülü diyafon
- Görsel alarm
- Sesli asansör anonsu
- Braille/kabartma asansör düğmeleri
- Metin rota mevcut
- Erişilebilir park yeri

## FR-005 — İlan kartı erişilebilirlik özeti

Her kartta kısa “Erişilebilirlik” bölümü.
3-5 en önemli sinyal + “Tüm erişilebilirlik ayrıntılarını gör”.

## FR-006 — İlan detay erişilebilirlik paneli

Tüm özellikler kategori bazında.
Unknown alanlar gizlenmek yerine gerektiğinde “Doğrulanmadı” olarak gösterilmeli.

## FR-007 — Evidence

İlan veren erişilebilirlik beyanını fotoğraf/ölçüm ile destekleyebilmeli.
Kullanıcı evidence görsellerini erişilebilir açıklamayla inceleyebilmeli.

## FR-008 — EİDS yayın kapısı

Satılık/kiralık ilan production'da yayınlanmadan önce gerekli EİDS kimlik/yetki doğrulama akışı başarıyla tamamlanmalı.

Durumlar:
- draft
- pending_identity_verification
- pending_authorization_verification
- pending_moderation
- published
- rejected
- expired
- archived

## FR-009 — İlan veren tipleri

- owner
- spouse_or_eligible_relative
- authorized_real_estate_business

Hukuken desteklenmeyen ilan veren tipine production publish izni verilmemeli.

## FR-010 — Mesajlaşma

- platform içi
- spam koruması
- block/report
- telefon/e-posta public olmak zorunda değil
- abuse moderation

## FR-011 — Favori / kayıtlı arama

Erişilebilirlik filtreleri dahil kaydedilebilmeli.
Saved search içeriği public olmamalı.

## FR-012 — İlan verme yardım sistemi

Ölçüm alanlarında:
- “Nasıl ölçerim?”
- resimli/açıklamalı örnek
- ölçemiyorsanız “Bilmiyorum”

Kullanıcı bilinmeyen değeri tahmin etmeye zorlanmamalı.

## FR-013 — Harita + metin

Harita isteğe bağlı görsel araç.
Aynı lokasyon listesi ve rota metin olarak sunulmalı.

## FR-014 — Moderasyon

Şikâyet kategorileri:
- sahte ilan
- yanlış fiyat
- yetkisiz ilan
- yanıltıcı erişilebilirlik bilgisi
- ayrımcı içerik
- taciz
- dolandırıcılık
- uygunsuz görsel
- kişisel veri ihlali

## FR-015 — Erişilebilirlik düzeltme bildirimi

Bir kullanıcı ilandaki erişilebilirlik bilgisinin yanlış olduğunu bildirebilmeli.
Bu bildirim genel “şikâyet”ten ayrı, yapılandırılmış olabilir.

## FR-016 — Doğrulama rozeti

“EİDS doğrulandı” ile “erişilebilirlik bilgileri doğrulandı” birbirine karıştırılmamalı.

Ayrı rozetler:
- İlan yetkisi doğrulandı
- Erişilebilirlik verisi: ilan veren beyanı
- Erişilebilirlik verisi: kanıt destekli
- Erişilebilirlik verisi: incelendi

## FR-017 — Kullanıcı profili

Zorunlu engellilik/sağlık alanı bulunmamalı.

İsteğe bağlı:
- kaydedilmiş filtreler
- tercih edilen konut özellikleri

## FR-018 — Admin

- kullanıcı
- ilan
- EİDS durum
- erişilebilirlik evidence
- şikâyet
- audit log
- moderation queue
- feature flag

## FR-019 — Faz 2 hazırlığı

Navbar ve veri modelinde Faz 2'yi görünür kılmak zorunlu değil.
Ancak mimari `Roommate` domain modülünü sonradan eklemeyi engellememeli.

## FR-020 — Ev Arıyorum ilanı (Faz 1)

Ev arayan kullanıcı:
- kiralık / satılık
- şehir / ilçe / mahalle
- bütçe
- oda/m²
- taşınma zamanı
- standart konut özellikleri
- erişilebilirlik özellikleri

belirterek “Ev Arıyorum” ilanı oluşturabilmeli.

Bu ilan belirli bir taşınmazın satılık/kiralık pazarlama ilanı değildir ve ayrı içerik türü olarak etiketlenmelidir.

## FR-021 — Gereksinim türü

Her kriter:
- `must_have`
- `nice_to_have`
- `not_needed`

şeklinde sınıflandırılabilmeli.

Özellikle erişilebilirlikte kullanıcı “tanı” vermek yerine somut konut özelliği seçer.

## FR-022 — İki yönlü eşleştirme

Bir `HousingDemand` aktifken:
- mevcut ilanlarla ilk eşleşme hesaplanır,
- yeni bir `Listing` yayınlandığında ilgili aktif talepler yeniden değerlendirilir,
- talep güncellenirse ilgili ilanlar yeniden değerlendirilir.

## FR-023 — Eşleşme bildirimi

Eşleşme eşiği aşılırsa:
- ev arayana uygun ilan önerilir,
- ilan sahibine “Bu ilan, bir aktif Ev Arıyorum talebiyle eşleşiyor” bildirimi gönderilebilir.

İlan sahibine arayan kişinin engellilik/sağlık çıkarımı yapılmaz.
Bildirim gerekçesi örneği:
> Konum, bütçe, 2+1 oda, basamaksız giriş ve görüntülü diyafon kriterleri eşleşiyor.

## FR-024 — Ev sahibinin ilan paylaşması

Ev sahibi/ilan yetkilisi yalnız:
- yayında olan,
- gerekli ilan yetki doğrulamalarını geçmiş,
- kendisinin paylaşmaya yetkili olduğu

ilanı arayan kişiye gönderebilir.

## FR-025 — Gizlilik

Ev arayanın:
- telefon
- e-posta
- tam isim
- tam adres
- sağlık/engellilik tanısı

public olmak zorunda değildir.

Varsayılan ilk iletişim in-app olmalıdır.

## FR-026 — Spam ve kontrol

Ev arayan:
- kimlerin mesaj atabileceğini seçebilmeli,
- kullanıcı/işletme bloklayabilmeli,
- talebi pause/delete edebilmeli,
- eşleşme bildirimini kapatabilmeli.

İlan sahipleri için mesaj/paylaşım rate limit uygulanmalı.

## FR-027 — Talep süresi

Ev Arıyorum ilanları sonsuza kadar aktif kalmamalı.
Varsayılan süre yapılandırılabilir (ör. 30–60 gün); süre bitiminde kullanıcıdan yenileme istenmeli.

## FR-028 — Eşleşme açıklanabilirliği

Skor kullanıcıya tek “%95 uygun” sayısı olarak bırakılmamalı.
Göster:
- karşılanan zorunlu kriterler
- karşılanmayan kriterler
- bilinmeyen/doğrulanmamış kriterler
- tercih düzeyindeki eşleşmeler
