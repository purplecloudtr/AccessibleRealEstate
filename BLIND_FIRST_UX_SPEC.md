# BLIND_FIRST_UX_SPEC.md

## 1. Blind-first ne demektir?

Site yalnız “screen reader ile teknik olarak okunabiliyor” seviyesinde kalmamalı.
Bilgi mimarisi, kör kullanıcının gereksiz içerikte kaybolmadan emlak kararı verebilmesine göre kurulmalı.

## 2. Ana sayfa

Screen reader ile sayfanın ilk dakikasında kullanıcı şu bilgileri öğrenebilmelidir:
- sitenin amacı,
- satılık/kiralık arama,
- erişilebilirlik filtrelerinin varlığı,
- ilanın erişilebilirlik detaylarının nasıl doğrulandığı.

Mission alanı ana içerikte görünür olmalı; zorunlu pop-up olmamalı.

## 3. Arama

Arama formu mümkün olduğunca tek mantıksal yapı:
- işlem türü
- konum
- fiyat
- oda
- temel filtreler
- “Erişilebilirlik ihtiyaçları” gelişmiş filtre

Filtreler değiştiğinde sonuç sayısı status mesajıyla duyurulmalı.

## 4. Sonuç listesi

Her ilan kartının accessible name/structure'ı tutarlı olmalı.

Screen reader kullanıcısı kartta şu sırayı duyabilmeli:
1. İlan başlığı
2. Fiyat
3. Konum
4. Oda/m2
5. Erişilebilirlik kısa özeti
6. Doğrulama durumu
7. Favori
8. Detaya git

“10 ikon + tooltip” ile bilgi verme.

## 5. Erişilebilirlik kısa özeti örneği

> Tekerlekli sandalye profili: 8 kriterden 6'sı karşılanıyor, 1'i karşılanmıyor, 1'i doğrulanmadı.
>
> Görme erişimi: sesli asansör anonsu var; Braille düğme var; bina girişinden daireye metin rota mevcut.
>
> İşitme erişimi: görüntülü diyafon var; görsel yangın alarmı doğrulanmadı.

## 6. İlan detay sayfası

Önerilen ana başlıklar:
- Temel bilgiler
- Fiyat ve masraflar
- Konum ve ulaşım
- Bina girişi
- Asansör ve ortak alanlar
- Evin içinde dolaşım
- Banyo/mutfak erişimi
- Görme erişimi
- İşitme erişimi
- Hareket/erişim
- Güvenlik ve acil durum
- Fotoğraflar ve açıklamaları
- Doğrulama kaynakları
- İlan sahibiyle iletişim

Her bölüm heading ile doğrudan gezilebilir.

## 7. Fotoğraf deneyimi

Her fotoğraf için:
- sıra numarası,
- oda/alan,
- açıklama,
- erişilebilirlik açısından dikkat çeken unsurlar,
- “AI taslağı / ilan sahibi onaylı” durumu

sunulabilir.

Alt text aşırı uzun olduğunda kısa `alt` + görünür ayrıntılı açıklama kullanılmalı.

## 8. Konum

Exact map pin erişilebilirliğin tek kaynağı olamaz.

Metin sun:
- mahalle,
- toplu taşıma durakları,
- tahmini yürüme mesafesi,
- bina girişinin hangi cephede olduğu,
- kapıya ulaşırken basamak/rampa,
- önemli dönüş noktaları.

## 9. Toplu taşımadan bina kapısına rota

Rota yapısı örneği:
1. Otobüsten X durağında inin.
2. Durağın çıkışından sağa dönün.
3. Yaklaşık 80 metre düz ilerleyin.
4. İlk kontrollü yaya geçidinden karşıya geçin.
5. Bina girişi sağ tarafta; kapıdan önce 2 basamak vardır.

AI tarafından üretilen rota kullanıcı/ilan veren tarafından doğrulanmamışsa açıkça belirtilmeli.

## 10. İlan verme

İlan veren erişilebilirlik formunu tek seferde yüzlerce soru olarak görmemeli.
Progressive disclosure kullan.

Örnek bölümler:
1. Konum ve bina
2. Bina girişine ulaşım
3. Giriş/rampa/basamak
4. Asansör
5. Daire kapısı ve iç dolaşım
6. Banyo/mutfak
7. Görsel/işitsel uyarılar
8. Güvenlik
9. Fotoğraf kanıtları
10. Önizleme

Her soruda “Nasıl ölçerim?” yardımı verilebilir.

## 11. Kullanıcının erişilebilirlik ihtiyacı

Kullanıcı “tekerlekli sandalye kullanıyorum” veya tanı paylaşmak zorunda bırakılmamalı.

Daha mahrem tasarım:
> “Hangi ev özelliklerini filtrelemek istersiniz?”

Örnek seçimler:
- Basamaksız giriş
- Geniş asansör
- Görüntülü diyafon
- Sesli asansör anonsu
- Görsel alarm
- Erişilebilir duş
- Düşük eşik

İsteğe bağlı hazır profiller yalnız kısayol görevi görmeli.

## 12. Saved search

Kullanıcı erişilebilirlik filtresi içeren aramayı kaydedebilir.
Profil varsayılan olarak public olmamalı.

## 13. Mesajlaşma

Kullanıcı telefon numarasını açmadan ilan sahibiyle iletişim kurabilmeli.
Mesaj durumları screen reader'a uygun olmalı.
Dosya/görsel gönderimi için erişilebilir isim ve açıklama şart.

## 14. Kullanılabilirlik testi

Kritik akış gerçek ekran okuyucuyla test edilmeli.
En az:
- NVDA + Chrome
- NVDA + Firefox

Faz 1 yayın öncesinde mümkünse kör kullanıcılarla görev bazlı test yapılmalı.
