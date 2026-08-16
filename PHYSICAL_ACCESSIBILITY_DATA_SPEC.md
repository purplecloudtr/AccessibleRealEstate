# PHYSICAL_ACCESSIBILITY_DATA_SPEC.md

## 1. Amaç

Emlak ilanında “engelliye uygun” gibi tek bir checkbox kullanılmayacaktır.

Bunun yerine, farklı ihtiyaçları etkileyen **objektif özellikler** ayrı ayrı toplanır.
Sistem daha sonra kullanıcı filtresine göre eşleşme özeti üretir.

## 2. Ortak veri yapısı

Her özellikte mümkün olduğunda şu metadata olmalı:

- `value`
- `unit`
- `status`: yes / no / unknown / not_applicable
- `verification_level`
- `evidence_ids`
- `updated_at`
- `source`
- `notes`

### verification_level
- self_declared
- ai_suggested
- evidence_supported
- moderator_reviewed
- professionally_measured

## 3. Hareket / tekerlekli sandalye

### Dış yaklaşım
- erişilebilir park yeri
- park yerinden kapıya basamaksız rota
- kaldırım/rampa
- rota üzerindeki minimum geçiş genişliği
- dik eğim/bozuk zemin bilgisi

### Bina girişi
- girişte basamak var mı
- basamak sayısı
- alternatif basamaksız giriş
- rampa var mı
- rampa eğimi ölçülmüş mü
- rampa korkulukları
- giriş kapısı net genişliği
- ağır kapı / otomatik kapı
- eşik yüksekliği

### Asansör
- asansör var mı
- girişten asansöre basamaksız rota
- kapı net genişliği
- kabin genişliği
- kabin derinliği
- kontrol düğmesi erişim yüksekliği
- kat seviyesinde kot farkı

### Daire
- daire kapısı net genişliği
- koridor minimum genişliği
- iç kapı net genişlikleri
- yüksek eşikler
- dönüş alanı
- balkon erişimi
- yatak odasına basamaksız erişim

### Banyo
- kapı genişliği
- duş tipi
- basamaksız duş
- tutunma barı
- klozet çevresi transfer alanı
- lavabo altı yaklaşım
- kaymaz zemin beyanı

### Mutfak
- tezgâh yüksekliği
- diz boşluğu
- erişilebilir saklama alanı
- ocak/evye yaklaşımı

## 4. Görme / az görme

- bina numarası kolay bulunabilir
- girişte taktil/Braille işaret
- asansörde Braille/kabartma düğme
- asansörde sesli kat anonsu
- kat/daire için dokunsal işaret
- merdiven basamaklarında kontrast işaret
- ortak alan aydınlatması
- sensörlü aydınlatmanın yeterli süresi
- koridorlarda engel/çıkıntı beyanı
- cam kapılarda kontrast işaret
- bina girişinden daireye metin rota
- kapı/diyafon düğmelerinin erişilebilir etiketleri

## 5. İşitme / işitme kaybı

- görüntülü diyafon
- kapı zili için görsel uyarı
- yangın alarmında görsel flaş
- ortak alanda görsel acil durum uyarısı
- asansörde görsel kat göstergesi
- asansör acil iletişiminde yalnız ses dışında alternatif
- bina yönetimiyle metin tabanlı iletişim seçeneği

## 6. El/kol hareket kısıtlılığı ve dexterity

- lever kapı kolu
- düşük kuvvetli kapı
- otomatik kapı
- musluk tipi
- anahtar/priz erişim yüksekliği
- pencere açma mekanizması
- interkom/diyafon kontrol erişimi

## 7. Bilişsel / nöroçeşitlilik açısından yararlı çevresel bilgiler

Tıbbi sonuç çıkarma; yalnız çevresel bilgiyi göster:
- bina/kat yönlendirmesi açık mı
- karmaşık çoklu giriş var mı
- asansör/daireye rota kaç dönüş içeriyor
- yoğun gürültü kaynaklarına yakınlık
- gece aydınlatması
- güvenlik görevlisi/kapıcı
- acil çıkış yönlendirmesi

## 8. Güvenlik

- duman alarmı
- yangın alarm türü
- gaz alarmı
- acil çıkış
- acil çıkışa basamaksız erişim
- jeneratör ile asansör desteği beyanı
- bina giriş güvenliği
- görüntülü diyafon
- ortak alan aydınlatması

## 9. Yakın çevre

- erişilebilir toplu taşıma durağı
- durak mesafesi
- hastane/sağlık merkezi
- market
- eczane
- park
- kaldırım koşulları kullanıcı/ilan veren notu

## 10. “Profil eşleşmesi”

Sistem örneğin “tekerlekli sandalye profili” için kuralları çalıştırabilir ancak sonuç şu formatta olmalı:

- Karşılanan kriter: N
- Karşılanmayan kriter: N
- Bilinmeyen: N
- Kritik engel: varsa açıkça

Örnek:
> Basamaksız giriş: Var — fotoğraf destekli
> Asansör kapısı: 78 cm — kullanıcı beyanı
> Minimum gereksinim tercihiniz: 80 cm
> Sonuç: Bu kriter eşleşmiyor.

Bu bir tıbbi veya profesyonel erişilebilirlik sertifikası değildir.

## 11. Fotoğraf/evidence

Kanıt istenebilecek kareler:
- bina dış giriş
- giriş basamak/rampa
- asansör kapısı açık
- asansör kabini
- daire kapısı
- koridor
- banyo
- duş
- interkom
- yangın alarmı

AI analizinin güven skoru kullanıcıya doğrudan “kesinlik” gibi sunulmamalı.

## 12. Resmî standart referansı

İlan verilerini tasarlarken Türkiye'deki erişilebilirlik mevzuatı, TS 9111 ve Aile ve Sosyal Hizmetler Bakanlığı erişilebilirlik izleme/denetleme materyalleri ayrıca uzman gözüyle eşleştirilmelidir.

Platformdaki alanlar resmî uygunluk belgesi yerine geçmez.
