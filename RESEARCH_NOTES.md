# RESEARCH_NOTES.md

Bu paket hazırlanırken kontrol edilen ana kaynak grupları:

## Web erişilebilirliği
- W3C — Web Content Accessibility Guidelines (WCAG) 2.2
- W3C WAI — WCAG 2.2 Quick Reference
- W3C WAI — ARIA Authoring Practices Guide
- W3C WAI — Evaluating Web Accessibility
- W3C WAI — Involving Users in Evaluating Web Accessibility

Önemli sonuç:
- WCAG 2.2 AA teknik taban olarak kullanılmalı.
- Otomatik araçlar tek başına tam erişilebilirlik uygunluğu belirleyemez.
- Manuel test ve engelli kullanıcı değerlendirmesi gereklidir.

## Türkiye — taşınmaz ilanları
- T.C. Ticaret Bakanlığı — Elektronik İlan Doğrulama Sistemi (EİDS)
- T.C. Ticaret Bakanlığı — EİDS Yetki Doğrulama Uygulaması
- Taşınmaz Ticareti Hakkında Yönetmelik

Önemli sonuç:
- Elektronik ilan platformlarına kimlik/yetki doğrulama yükümlülükleri getirilmiştir.
- Production ilan yayın akışı EİDS gereksinimlerini tasarım başından içermelidir.

## Türkiye — KVKK
- Kişisel Verileri Koruma Kurumu — Özel Nitelikli Kişisel Veriler
- KVKK — Özel Nitelikli Kişisel Verilerin İşlenmesine İlişkin Rehber
- KVKK — Veri Güvenliğine İlişkin Yükümlülükler
- KVKK — Kullanıcı Güvenliğine İlişkin Teknik ve İdari Tedbirler
- KVKK — Yurt Dışına Aktarım Rehberi

Önemli sonuç:
- Sağlık verisi özel nitelikli kişisel veridir.
- Erişilebilirlik tercihi tasarımı veri minimizasyonu ile yapılmalıdır.
- Yurt dışı servisleri ayrı aktarım değerlendirmesi gerektirebilir.

## Türkiye — ayrımcılık
- Türkiye İnsan Hakları ve Eşitlik Kurumu — Konut Kiralamalarında Ayrımcılık Yasağına İlişkin açıklama ve kararlar
- 6701 sayılı Türkiye İnsan Hakları ve Eşitlik Kurumu Kanunu

Önemli sonuç:
- Kamuya açık taşınmaz satış/kiralama süreçlerinde ayrımcılık yasağı ürün/moderasyon tasarımına yansıtılmalıdır.

## Türkiye — alt kira
- 6098 sayılı Türk Borçlar Kanunu m.322

Önemli sonuç:
- Konut ve çatılı işyeri kiralarında kiracının alt kira/kullanım hakkı devrinde kiraya verenin yazılı rızası kritik hukuki şarttır.

## Türkiye — fiziksel erişilebilirlik
- Aile ve Sosyal Hizmetler Bakanlığı erişilebilirlik izleme/denetleme materyalleri
- TS 9111 ve ilgili standartlara dayanan resmî kontrol formları

Önemli sonuç:
- İlanın fiziksel erişilebilirlik alanları mümkün olduğunca objektif ve ölçülebilir olmalıdır.

## Uyarı
Mevzuat ve uygulama değişebilir. Public launch öncesi güncel hukuk kontrolü yapılmalıdır.
