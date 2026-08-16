# AI_FEATURES_SPEC.md

## 1. Amaç

AI erişilebilirlik bilgisini zenginleştirir; gerçeğin kaynağı gibi davranmaz.

## 2. Fotoğraf analizi

AI şu tür öneriler yapabilir:
- “Girişte 3 basamak görünüyor.”
- “Rampa görünmüyor.”
- “Asansör kapısı görülüyor.”
- “Görüntülü diyafon olabilecek ekranlı cihaz görünüyor.”

Kesin olmayan ifade:
- `tespit edildi`
yerine gerekirse
- `görselde olası ...`
- `doğrulama gerekli`

## 3. Ölçüm

Referans ölçek yoksa AI cm/metre/eğim değeri üretmemeli.

Kullanıcı ölçüm girecekse “nasıl ölçülür” rehberi ver.

## 4. Alt text

AI fotoğraf için taslak:
- oda/alan
- fiziksel düzen
- erişilebilirlik açısından önemli görünür unsurlar

üretebilir.

İlan veren:
- onaylar
- düzeltir
- yeniden üretir

## 5. Rota metni

Harita/geospatial veriden rota anlatımı üretilebilir.
Rota:
- kısa adımlar,
- yön,
- mesafe,
- landmark,
- basamak/rampa

içermeli.

Kaynağı ve doğrulama statüsü tutulmalı.

## 6. Moderasyon

AI:
- dolandırıcılık dili,
- ayrımcı ifade,
- kişisel veri paylaşımı,
- erişilebilirlik alanlarında çelişki

için flag üretebilir.

Final yaptırım yüksek riskli durumda insan moderatör ile doğrulanmalı.

## 7. Yasak çıkarımlar

AI kullanıcı veya fotoğraftaki kişi hakkında:
- engellilik,
- sağlık,
- etnik köken,
- din,
- cinsel yönelim,
- gelir,
- suç geçmişi

gibi hassas çıkarımlar üretmemeli.

## 8. Sağlayıcı bağımsızlığı

Interface örneği:
- `describePropertyImage()`
- `extractAccessibilityCandidates()`
- `draftAltText()`
- `draftRouteNarrative()`
- `moderateListingText()`

Domain kodu sağlayıcı adına bağlanmamalı.

## 9. Privacy

AI'ya gönderilen veri minimize edilmeli.
Gereksiz:
- gerçek isim
- telefon
- tam adres
- kimlik
- özel mesaj

prompt'a eklenmemeli.

## 10. Kullanıcıya şeffaflık

AI ile üretilen erişilebilirlik bilgi taslağı açıkça etiketlenmeli.
“AI analiz etti” ≠ “profesyonel olarak doğrulandı”.

## 11. Housing Demand eşleştirmesinde AI

İlk sürümün çekirdek matching motoru deterministik ve açıklanabilir olmalı.
LLM eşleşmenin zorunlu parçası yapılmamalı.

AI isteğe bağlı:
- serbest metin “nasıl bir ev arıyorum” açıklamasından yapılandırılmış kriter taslağı çıkarabilir,
- eşleşme gerekçesini sade dille özetleyebilir.

Ancak kullanıcı onayı olmadan:
- serbest metinden engellilik/sağlık tanısı çıkarmamalı,
- korunan özellik üretmemeli,
- hard requirement değiştirmemeli.
