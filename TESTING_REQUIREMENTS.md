# TESTING_REQUIREMENTS.md

## 1. Test piramidi

- unit
- integration
- API
- E2E
- accessibility automated
- accessibility manual
- security
- performance

## 2. Accessibility CI

Her PR'da kritik sayfalarda axe benzeri otomatik a11y kontrolü.

Otomatik test failure release blocker olmalı.

Ancak otomatik test “WCAG tamamen geçti” anlamına gelmez.

## 3. Klavye testleri

Kritik akışlar:
- header/navigation
- search
- filters
- result list
- listing gallery
- favorite
- publish wizard
- messaging
- dialogs
- autocomplete

yalnız klavye ile E2E smoke test.

## 4. NVDA manuel senaryoları

### Senaryo A — Ev arama
- satılık/kiralık
- şehir
- erişilebilirlik filtresi
- sonuç sayısı
- ilan detay
- favori

### Senaryo B — İlan erişilebilirlik verisi
- başlıklardan gezin
- asansör bilgisi bul
- video diyafon bilgisi bul
- doğrulama durumunu öğren
- fotoğraf açıklamalarını oku

### Senaryo C — İletişim
- mesaj yaz
- gönder
- status duyurusu
- blok/şikâyet

### Senaryo D — İlan verme
- form adımları
- validation errors
- fotoğraf alt açıklaması
- taslak kaydet

## 5. Browser/AT matrisi

Minimum:
- NVDA + Chrome
- NVDA + Firefox
- Keyboard only + Chrome
- Mobile screen reader smoke test

İmkân olduğunda:
- VoiceOver + Safari
- JAWS + Chrome/Edge

## 6. Gerçek kullanıcı testi

Public launch öncesi mümkünse kör kullanıcılarla görev bazlı test.

Ayrıca farklı engel gruplarından kullanıcılarla fiziksel erişilebilirlik bilgilerinin anlaşılabilirliği test edilmeli:
- wheelchair/mobility
- deaf/hard of hearing
- low vision
- dexterity/cognitive needs

## 7. Visual regression

Modern tasarım korunurken:
- focus ring kaybolması
- contrast gerilemesi
- zoom/reflow kırılması

gibi erişilebilirlik regressions izlenmeli.

## 8. Unit test: accessibility matching

Profil eşleşme motoru için:
- unknown değer
- critical fail
- min dimension
- no evidence
- contradictory evidence

testleri.

## 9. EİDS

Sandbox/test ortamı varsa entegrasyon testleri.
Production'da mock doğrulama kabul edilmez.

## 10. Security

- authz tests
- IDOR
- upload validation
- rate limit
- XSS content
- CSRF
- injection
- secret scanning

## 11. Performance

Screen reader erişimini bozabilecek ağır client JS ve hydration azaltılmalı.
Core user flows düşük bant genişliğinde test edilmeli.

## 12. Release checklist

Release ancak:
- build pass
- tests pass
- accessibility automated pass
- keyboard critical path pass
- NVDA critical path pass
- no high severity security issue
- legal integration gates satisfied

ise production.

## 13. Faz 1 — Housing Demand testleri

### Fonksiyon
- demand create/edit/pause/delete/expire
- hard vs preference
- new listing triggers matching
- updated demand recalculates matching
- EİDS/authorization invalid listing cannot be shared
- blocked user cannot contact
- rate limit

### Privacy
- public API response does not expose email/phone
- accessibility preferences do not expose diagnosis field
- private exact preferences authorization test

### Matching
- hard requirement failure never promoted as strong match
- unknown accessibility value is not treated as pass
- verified evidence ranking rule works
- reason/explanation deterministic
- protected attribute not part of score

### Accessibility
Screen reader user can:
1. create Ev Arıyorum ilanı,
2. mark “must have” accessibility features,
3. review matching summary,
4. receive/read match notification,
5. accept/reject listing share,
6. block/report sender

without mouse.
