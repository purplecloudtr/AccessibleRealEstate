# PROJECT_ARCHITECTURE.md

## 1. Mimari hedef

Bakımı kolay, standart web teknolojilerine dayalı, AI sağlayıcısına veya tek bir hosting firmasına kilitlenmeyen, erişilebilirlik ve Türkiye mevzuatı gereksinimlerini çekirdek mimaride destekleyen bir sistem.

## 2. Önerilen teknoloji yaklaşımı

Sürüm numaraları sabitlenmemeli; proje oluşturulurken güncel kararlı sürümler seçilmeli.

### Web uygulaması
- Next.js + React + TypeScript
- Server-first yaklaşım
- Native HTML-first component sistemi
- Tasarım tokenları + erişilebilir component katmanı
- CSS sistemi erişilebilirlik gereksinimlerini bozmamalı

### Veri
- PostgreSQL
- Konum sorguları için gerektiğinde PostGIS
- ORM katmanı: yaygın, standart TypeScript uyumlu bir ORM
- Schema migration zorunlu

### Dosyalar
- S3-compatible object storage
- Public/private bucket ayrımı
- Signed URL
- Upload sırasında malware/type/size kontrolleri
- EXIF/GPS temizleme

### Arama
Faz 1'de PostgreSQL tabanlı filtreleme ve full-text search yeterlidir.
Ölçek arttığında bağımsız arama motoruna geçiş için repository/service abstraction kullanılmalı.

### Harita
Harita sağlayıcısı adapter arkasında tutulmalı.
Harita hiçbir kritik kullanıcı akışının tek arayüzü olamaz.
Her harita sonucu aynı bilgiyi erişilebilir liste/metin olarak sunmalı.

### AI
AI sağlayıcı adapter'ı kullanılmalı:
- alt text drafting
- accessibility photo analysis
- route narration
- moderation assistance

İlk sağlayıcı Kimi olabilir ancak domain logic Kimi API'ye bağımlı yazılmamalı.

### Deployment
Container-friendly yapı tercih edilmeli.
Hosting/veritabanı lokasyonu seçimi KVKK ve yurt dışına veri aktarımı değerlendirmesinden sonra yapılmalı.

## 3. Uygulama katmanları

```text
UI / Pages
  ↓
Application Services
  ↓
Domain Rules
  ↓
Repositories / Integrations
  ├─ PostgreSQL
  ├─ EİDS Adapter
  ├─ Map/Geocoding Adapter
  ├─ AI Adapter
  ├─ Object Storage
  └─ Notification Adapter
```

## 4. Alan modülleri

### Identity & Accounts
- kullanıcı kayıt/giriş
- rol yönetimi
- 2FA opsiyonu
- oturum yönetimi
- hesap silme/veri talepleri

### Listing Authorization
- ilan veren tipi
- EİDS doğrulama durumu
- emlak işletmesi yetki bilgisi
- doğrulama audit trail

### Listings
- satılık/kiralık
- fiyat
- temel konut özellikleri
- yayın durumu
- ilan süresi
- moderasyon

### Accessibility
- fiziksel erişilebilirlik özellikleri
- doğrulama/evidence
- ihtiyaç profili eşleşmesi
- erişilebilirlik özeti

### Location & Mobility
- genel konum
- toplu taşıma
- bina kapısına metin rota
- yakın çevre
- tam adres gizlilik politikası

### Media
- fotoğraf/video
- alt metin
- AI açıklama taslağı
- kullanıcı onayı
- erişilebilir medya sırası

### Search
- standart emlak filtreleri
- erişilebilirlik filtreleri
- kayıtlı aramalar
- sıralama

### Messaging
- platform içi mesajlaşma
- kişisel iletişim bilgisini varsayılan olarak gizleme
- abuse/report/block

### Moderation
- ilan şikâyeti
- kullanıcı şikâyeti
- yanıltıcı erişilebilirlik beyanı
- dolandırıcılık risk sinyali

### Admin
- moderasyon kuyruğu
- audit log
- doğrulama durumları
- raporlar
- feature flags

## 5. Faz 1 sayfa haritası

- `/`
- `/about-accessibility`
- `/search`
- `/listing/[id]`
- `/publish`
- `/publish/accessibility`
- `/favorites`
- `/saved-searches`
- `/messages`
- `/account`
- `/account/privacy`
- `/report`
- `/help/accessibility`
- `/legal/privacy`
- `/legal/terms`
- `/legal/cookies`
- `/admin/*`

## 6. Ana sayfa bilgi mimarisi

1. Skip link
2. Header/navigation
3. Hero + ana arama
4. **“Bu site neden farklı?” erişilebilirlik misyon alanı**
5. Hızlı erişilebilirlik filtreleri
6. Öne çıkan ilanlar
7. “Evin erişilebilirliğini ayrıntılı gör” açıklaması
8. Güven/doğrulama bölümü
9. Yardım
10. Footer

### Önerilen ana mesaj

> **Evi değil, yaşamı erişilebilir arayın.**
>
> Bu platform, herkesin kullanabileceği bir emlak sitesi olarak tasarlanmıştır; ancak önceliğimiz engelli bireylerin konut ararken ihtiyaç duyduğu bilgileri görünür ve filtrelenebilir hale getirmektir. Bu nedenle standart emlak ilanlarından farklı olarak bina girişi, asansör, kapı genişliği, görsel ve sesli uyarılar, erişilebilir rota ve benzeri ayrıntıları da gösterir.

Bu bilgi erişilebilir olmalı fakat kullanıcıyı arama işleminden alıkoyan zorunlu modal şeklinde gösterilmemeli.

## 7. Faz 2 sınırı

Roommate modülü çekirdek listing tablosuna rastgele alan eklenerek yapılmamalı.
Ayrı domain modülü ve ayrı hukuki yayın akışı tasarlanmalı.
Bkz. `PHASE2_ROOMMATE_MODULE.md`.

## 8. Faz 1 — Housing Demand & Two-Sided Matching

Yeni domain modülleri:

### Housing Demand
Ev arayan kişinin talep kaydı.
- transaction intent: rent / buy
- location
- budget
- property requirements
- accessibility feature requirements
- preferred features
- move-in/timeframe
- active/paused/expired
- contact permission

### Matching
`HousingDemand` ↔ `Listing` arasında deterministik ve açıklanabilir eşleştirme.

Öncelik sırası:
1. hard constraints
2. accessibility hard requirements
3. budget/location/property type
4. preferences
5. verified/unknown accessibility data penalty

### Match Delivery
- in-app notification varsayılan kanal
- e-posta/push/SMS ayrı kullanıcı tercihlerine bağlı
- rate limiting
- digest seçeneği
- “bu eşleşme neden oluştu?” açıklaması
- tek tıkla bildirim kapatma

### Owner-to-Seeker Contact
Ev sahibi, arayan kişinin public telefon/e-postasını görmez.
İlk temas:
- `Share my verified listing`
- kısa platform içi mesaj
- arayan kişinin kabul/red/blok kontrolleri

Faz 1 sayfa haritasına ekle:
- `/wanted`
- `/wanted/new`
- `/wanted/[id]`
- `/wanted/mine`
- `/matches`
