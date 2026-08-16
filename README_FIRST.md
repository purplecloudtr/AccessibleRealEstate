# AccessibleRealEstate — Başlangıç Dosyası

Bu paket, Kimi Code ile geliştirilecek erişilebilir emlak platformunun **kod yazılmadan önce okunması gereken ana şartnamelerini** içerir.

## Projenin temel amacı

[SITE_NAME], Türkiye'de satılık ve kiralık taşınmaz arayan herkesin kullanabileceği; ancak tasarım önceliği engelli bireylerin gerçek ihtiyaçları olan bir emlak platformudur.

Platform iki ayrı erişilebilirlik katmanını birlikte ele alır:

1. **Dijital erişilebilirlik:** Web sitesi WCAG 2.2 AA seviyesini asgari hedef kabul eder ve kör kullanıcılar için blind-first UX yaklaşımı uygular.
2. **Taşınmaz erişilebilirliği:** İlanlarda yalnızca oda sayısı, fiyat ve konum değil; farklı engel gruplarının ihtiyaç duyabileceği fiziksel/işitsel/görsel özellikler de yapılandırılmış veriler olarak gösterilir ve filtrelenebilir.

## Fazlar

### Faz 1 — İlk yayın
- Satılık ilanlar
- Kiralık ilanlar
- Bireysel ilan verenler
- Yetki belgeli emlak işletmeleri
- EİDS kimlik/yetki doğrulama entegrasyonuna uygun yayın akışı
- WCAG 2.2 AA + blind-first UX
- Tüm kullanıcılar için modern ve şık tasarım
- Fiziksel erişilebilirlik özellik matrisi
- Fotoğraf/video açıklamaları
- Metin tabanlı konum ve rota alternatifi
- Favoriler, kayıtlı aramalar, güvenli mesajlaşma
- **Ev Arıyorum / Housing Demand ilanları:** ev arayan kullanıcılar ihtiyaçlarını yayınlayabilir
- **İki yönlü eşleştirme:** yeni veya mevcut ev ilanı arayan kişinin kriterleriyle eşleşirse ilgili taraflara kontrollü bildirim
- Moderasyon ve şikâyet sistemi

### Faz 2 — Yayından sonra
- Ev arkadaşı / ortak yaşam modülü
- Oda/alt kira ilanları için ayrı hukuki akış
- Gelişmiş doğrulama ve güvenlik özellikleri
- İsteğe bağlı erişilebilirlik ihtiyaç profili ile eşleşme
- Ek AI ve doğrulama özellikleri

## Dosya okuma sırası

Kimi Code önce şu dosyaları bu sırada okumalıdır:

1. `AGENTS.md`
2. `PROJECT_ARCHITECTURE.md`
3. `ACCESSIBILITY_SPEC_WCAG22_AA.md`
4. `BLIND_FIRST_UX_SPEC.md`
5. `PHYSICAL_ACCESSIBILITY_DATA_SPEC.md`
6. `FUNCTIONAL_REQUIREMENTS.md`
7. `DATA_MODEL.md`
8. `SECURITY_PRIVACY_LEGAL.md`
9. `AI_FEATURES_SPEC.md`
10. `TESTING_REQUIREMENTS.md`
11. `PHASE2_ROOMMATE_MODULE.md`

## Kodlamaya başlamadan önce

Kimi Code **ilk turda kod yazmamalıdır**. Önce tüm şartnameleri okuyup:

- eksik veya çelişkili gereksinimleri,
- teknik riskleri,
- EİDS entegrasyon bağımlılıklarını,
- KVKK açısından veri işleme risklerini,
- erişilebilirlik risklerini,
- önerilen geliştirme sırasını,
- veritabanı şemasını,
- ilk sürüm sayfa haritasını

raporlamalı ve kullanıcıdan onay istemelidir.

## Değiştirilemez ilke

> Erişilebilirlik bu projenin sonradan eklenen bir özelliği değildir. Ürünün temel işlevsel gereksinimidir. Hiçbir özellik, erişilebilirlik kabul kriterlerini karşılamadan “tamamlandı” sayılamaz.
