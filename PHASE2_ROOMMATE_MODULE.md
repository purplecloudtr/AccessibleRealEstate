# PHASE2_ROOMMATE_MODULE.md

## 1. Karar

**Evet, ev arkadaşı alanı ikinci fazda eklenebilir.**
Faz 1'e dahil edilmemesi doğru bir yaklaşım: önce emlak platformunun çekirdeği ve mevzuat entegrasyonları kararlı hale getirilir.

## 2. Neden ayrı modül?

“Ev arkadaşı arıyorum” ile “odamı alt kiraya veriyorum” aynı hukuki/ürün işlemi değildir.

Bu nedenle Faz 2'de en az iki tür:

### A. Ortak yaşam / ev arkadaşı arama
Kullanıcı mevcut hanesine birlikte yaşayacağı kişi arar.

### B. Oda / kullanım hakkı / alt kira
Kullanıcı belirli bir oda veya kullanım hakkını ücret karşılığında sunar.

Bu ayrım UI, veri modeli, şartlar ve doğrulamada açık olmalıdır.

## 3. TBK 322 için güvenlik kapısı

Konut/çatılı işyeri kiracısının kiralananı tamamen veya kısmen başkasına kiralaması ya da kullanım hakkı vermesi, kiraya verenin yazılı rızası açısından hukuki risk taşır.

Bu nedenle ilan veren `tenant` ise ve ilan fiilen oda/alt kira/kullanım hakkı sunuyorsa:

- “Kiraya verenin yazılı rızası var mı?” zorunlu alan
- `no` → publish yok
- `yes` → hukuken tasarlanmış doğrulama akışı
- belgenin gereksiz kişisel verileri maskelenebilmeli
- retention/minimization politikası
- moderasyon

Public launch öncesi bu akış avukatça onaylanmalı.

## 4. EİDS sınıflandırması

Oda/ev arkadaşı ilanının hangi senaryoda “taşınmaz pazarlama ilanı” olarak EİDS kapsamına gireceği, ürün türüne göre hukuken netleştirilmelidir.

**Kod, “roommate olduğu için EİDS gerekmez” varsayımı yapmamalıdır.**

Faz 2 release gate:
- hukuk görüşü
- gerekirse Ticaret Bakanlığı/EİDS entegrasyon teyidi

## 5. Ayrımcılık

Türkiye'de kamuya açık taşınmaz satış/kiralama süreçlerinde korunan temellere dayalı ayrımcılık yasakları vardır.

Platform:
- ayrımcı ilan metnini yasaklamalı,
- report/moderation sağlamalı,
- korunan özelliklere dayalı public exclusion filtrelerini dikkatle ele almalı.

Ortak konutta birlikte yaşanacak kişiye ilişkin mahremiyet/güvenlik tercihleri ile kamuya açık kira ayrımcılığı arasındaki hukuki sınır her alan için avukatça değerlendirilmelidir.

Özellikle:
- cinsiyet tercihi,
- yaş,
- engellilik,
- sağlık,
- din,
- medeni hal,
- etnik köken

gibi alanları geliştirici kendi varsayımıyla eklememeli.

## 6. Kullanıcı güvenliği

Roommate modülünde gerekli:
- minimum 18 yaş
- e-posta/telefon doğrulama
- mümkünse güçlü kimlik doğrulama hizmeti
- block
- report
- in-app messaging
- spam rate limit
- exact address public değil
- görüşme güvenliği rehberi
- scam warning
- suspicious behavior moderation

## 7. Public profil

Gereksiz veri toplama:
- tam doğum tarihi
- TCKN
- sağlık tanısı
- engellilik türü
- işyeri detayları
- günlük rutin konumu

zorunlu olmamalı.

## 8. Tercih modeli

Public “X kişiler yazmasın” formatı yerine:
- yaşam düzeni
- sigara politikası
- evcil hayvan
- çalışma/uyku saatleri
- evde ortak alan kullanımı
- kira/gider paylaşım yapısı

gibi davranışsal/lojistik uyum alanları tercih edilmeli.

Korunan özellik alanları legal review olmadan filtreye eklenmemeli.

## 9. Engelli kullanıcı güvenliği

Roommate ilanında fiziksel erişilebilirlik matrisi yeniden kullanılmalı.

Ek alanlar:
- ortak alan erişimi
- diğer ev sakinlerinin yardım beklentisi var mı/yok mu
- bakım hizmeti beklentisi olmadığına ilişkin açık sınır
- yardımcı hayvan politikası (hukuki inceleme ile)
- kişisel mahremiyet

## 10. Dolandırıcılık

- peşin ödeme uyarısı
- platform dışı ödeme talebi flag
- link/telefon spam detection
- yeni hesap limiti
- şikâyet geçmişi
- duplicate image/listing

## 11. Faz 2 veri modeli

### RoommateListing
- type: roommate_search / room_offer
- advertiser_role: owner / tenant / other_legal_role
- status
- household_id
- costs
- move_in
- duration
- legal_verification_status

### SubleaseAuthorization
- required
- status
- evidence reference
- reviewed_at
- retention

### HouseholdPreferences
Yalnız hukuken güvenli ve mahremiyet açısından gerekli alanlar.

## 12. Faz 2 release checklist

- hukuk incelemesi tamamlandı
- EİDS kapsamı belirlendi
- TBK 322 akışı onaylandı
- KVKK DPIA/risk assessment
- moderation policy
- safety flows
- abuse/report
- age gate
- terms/privacy update
- accessibility test
