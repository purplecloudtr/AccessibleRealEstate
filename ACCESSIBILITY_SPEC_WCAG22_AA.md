# ACCESSIBILITY_SPEC_WCAG22_AA.md

## 1. Hedef

Asgari dijital erişilebilirlik hedefi: **WCAG 2.2 Level AA**.

WCAG uyumu tek başına “blind-first” kullanılabilirlik garantisi değildir. Bu nedenle bu dosyadaki teknik gereksinimler `BLIND_FIRST_UX_SPEC.md` ile birlikte uygulanır.

## 2. Temel ilkeler

- Perceivable
- Operable
- Understandable
- Robust

## 3. Semantik yapı

- Her sayfada tek, anlamlı `main`.
- Tekrarlanan navigasyonu atlamak için skip link.
- Landmark'lar doğru etiketlenmeli.
- Başlık hiyerarşisi mantıklı olmalı; seviye atlama gerekçesiz yapılmamalı.
- Liste olan içerikler gerçek liste markup'ı kullanmalı.
- Tablo yalnız tabular veri için kullanılmalı.
- Form label'ları programatik olarak input ile ilişkili olmalı.

## 4. Klavye

Tüm işlevler yalnız klavye ile yapılabilmeli.

- Tab sırası DOM mantığıyla uyumlu.
- Pozitif `tabindex` kullanma.
- Focus kaybolmamalı.
- Modal açılınca focus modal içine taşınmalı.
- Modal kapanınca focus tetikleyen kontrole dönmeli.
- Escape beklenen yerlerde çalışmalı.
- Drag işlemlerine buton/menü alternatifi sağlanmalı.
- Hover-only bilgi olmamalı.

## 5. Focus

WCAG 2.2 AA gereği:
- Focus visible olmalı.
- Sticky header/footer veya overlay focus'u gizlememeli.
- Focus indicator yüksek görünürlüğe sahip olmalı.

Projede seçilmiş daha güçlü hedef:
- Mümkün olan bileşenlerde Focus Appearance AAA ruhuna yakın belirgin focus kullan.

## 6. Renk ve kontrast

- Normal metin: en az 4.5:1.
- Büyük metin: en az 3:1.
- UI component/non-text contrast: en az 3:1 gereken yerlerde sağlanmalı.
- Renk tek başına hata, durum veya kategori göstermemeli.
- “Erişilebilir / eksik” durumunda ikon + metin + gerekirse renk kullanılmalı.

## 7. Zoom ve reflow

- 200% text zoom'da içerik kaybı olmamalı.
- 400% zoom/reflow senaryoları test edilmeli.
- Yatay scroll yalnız gerçekten iki boyutlu içerik gibi istisnalarda.
- Sabit piksel yükseklikler nedeniyle metin kırpılmamalı.

## 8. Hedef boyutu

WCAG 2.2 AA 2.5.8 dikkate alınmalı.
Etkileşim hedefleri en az 24×24 CSS px veya yeterli spacing sağlamalı.
Proje tasarım hedefi mümkün olduğunda 44×44 veya daha büyük dokunmatik hedeflerdir.

## 9. Görseller

- Anlam taşıyan her görsele bağlama uygun alt metin.
- Dekoratif görsel `alt=""`.
- Emlak fotoğrafı alt metni sadece “salon fotoğrafı” dememeli; konut aramasında yararlı bilgiyi aktarmalı.
- AI alt text otomatik yayınlanmamalı; ilan veren onaylayabilmeli/düzeltebilmeli.
- Görselde ölçüm kesin değilse ölçü uydurulmamalı.

## 10. Formlar

- Görünür label.
- Placeholder label yerine geçmez.
- Gerekli alan programatik ve görsel belirtilmeli.
- Hatalar hem özet hem alan seviyesinde verilmeli.
- Hata focus yönetimi yapılmalı.
- Hata metni düzeltme yolunu söylemeli.
- Kullanıcı girdisi hatada kaybolmamalı.
- Çok adımlı ilan formunda progress bilgisi screen reader'a anlaşılır sunulmalı.

## 11. Status mesajları

Dinamik durumlar gerektiğinde uygun live region/status semantics kullanmalı:
- “17 ilan bulundu.”
- “Favorilere eklendi.”
- “Filtre uygulandı.”
- “Fotoğraf yükleme tamamlandı.”
- “İlan taslak olarak kaydedildi.”

Focus gereksiz yere her status mesajına taşınmamalı.

## 12. Dialog / Menu / Combobox

Özel bileşenler WAI-ARIA APG örüntülerine uygun olmalı.

Özellikle:
- autocomplete şehir/ilçe
- tarih seçici
- filtre drawer/dialog
- modal
- dropdown
- tab
- accordion

için klavye davranışları test edilmeli.

## 13. Haritalar

Harita erişilebilirlik açısından ek görsel araçtır.

Harita üzerinden yapılan her kritik iş için eşdeğer alternatif:
- adres/metin arama,
- sonuç listesi,
- rota metni,
- konum özeti

sunulmalı.

Pin seçmek ilan oluşturmanın tek yolu olamaz.

## 14. Carousel

Mümkünse ilan fotoğraflarında karmaşık auto-rotating carousel yerine basit gallery tercih et.

Carousel kullanılacaksa:
- otomatik hareket kapatılabilir/durdurulabilir,
- önceki/sonraki butonları erişilebilir adlara sahip,
- mevcut görsel konumu bildirilir,
- swipe dışı kontrol vardır.

## 15. Hareket

- `prefers-reduced-motion` destekle.
- Gereksiz parallax/auto animation kullanma.
- Animasyon bilgi edinmenin tek yolu olmasın.

## 16. Authentication

- Password manager kullanımını engelleme.
- Paste engelleme.
- Gereksiz bilişsel test zorunluluğu getirme.
- CAPTCHA gerekiyorsa erişilebilir alternatif.
- OTP alanlarında anlaşılır label ve hata.

## 17. Dil ve metin

- Sayfa dili tanımlanmalı.
- Dil değişen parçalarda gerektiğinde `lang`.
- Link metni bağlamda anlaşılır olmalı.
- “Buraya tıklayın” gibi anlamsız linklerden kaçın.
- Form talimatları kısa, açık ve sade.

## 18. Mobil

Responsive görünümde tüm erişilebilirlik fonksiyonları korunmalı.
Touch target, zoom, orientation ve reflow test edilmeli.

## 19. Otomatik overlay yasağı

“Accessibility overlay” veya tek JavaScript eklentisini WCAG uyumu yerine koyma.

## 20. Yayın kapısı

Bir release:
- otomatik a11y testleri,
- klavye smoke test,
- NVDA senaryoları,
- kritik form manuel testi

geçmeden production'a alınmamalı.
