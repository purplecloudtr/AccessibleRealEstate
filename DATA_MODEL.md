# DATA_MODEL.md

## 1. Temel tablolar

### User
- id
- email/phone normalized
- status
- created_at
- last_login_at
- privacy settings

### UserRole
- user_id
- role
- scope

Roller:
- seeker
- individual_lister
- real_estate_agent
- moderator
- admin

### Organization
- id
- type
- name
- verification status

### RealEstateBusinessProfile
- organization_id
- authorization_certificate_reference
- verification metadata

## 2. Property / Listing ayrımı

### Property
Fiziksel taşınmazın uzun ömürlü özellikleri:
- id
- generalized location
- building
- unit metadata
- accessibility profile

### Listing
Pazarlama olayını temsil eder:
- property_id
- transaction_type
- price
- lister
- authorization
- status
- publish/expire dates

Aynı property zaman içinde birden fazla listing'e sahip olabilir.

## 3. EİDS

### ListingAuthorization
- listing_id
- lister_type
- provider: EIDS
- verification_status
- verified_at
- external_reference (minimum necessary)
- expires_at
- audit metadata

Raw kimlik cevabını gereksiz yere saklama.

## 4. Accessibility

### AccessibilityFeatureDefinition
- key
- category
- data_type
- unit
- description
- criticality metadata

### PropertyAccessibilityValue
- property_id
- feature_definition_id
- value/status
- verification_level
- notes
- source
- updated_at

### AccessibilityEvidence
- id
- property_accessibility_value_id
- media_asset_id
- evidence_type
- reviewer_status

### AccessibilityProfileTemplate
Hazır filtre kısayolları.
Tıbbi tanı değildir.

### SavedAccessibilityPreference
- user_id
- selected feature requirements
- visibility = private
- optional

## 5. Location

### PropertyLocation
- city
- district
- neighborhood
- public approximate coordinates
- private exact coordinates/address
- disclosure policy

### TransitPoint
- type
- name
- distance
- accessibility notes

### AccessibleRouteNarrative
- start
- destination
- steps
- source
- verification status

## 6. Media

### MediaAsset
- id
- storage key
- type
- safe metadata
- alt_text
- long_description
- ai_generated
- human_reviewed

Original EXIF'in public sunumdan temizlenmesi.

## 7. Search

### SavedSearch
- user_id
- filters JSON/schema
- notification preferences

## 8. Messaging

### Conversation
### ConversationParticipant
### Message
### BlockRelation
### AbuseReport

Public profil yerine platform içi iletişim.

## 9. Moderation

### Report
### ModerationCase
### ModerationDecision
### AuditLog

## 10. Phase 2

Roommate tabloları ayrı tutulmalı:
- RoommateListing
- RoommateHousehold
- RoommatePreference
- SubleaseAuthorization
- RoommateSafetyVerification

Ayrıntı `PHASE2_ROOMMATE_MODULE.md`.

## 11. Faz 1 — Housing Demand ve Matching

### HousingDemand
- id
- user_id
- intent: rent / buy
- title
- generalized_location
- min_budget
- max_budget
- min_rooms
- min_area
- desired_move_date
- status: draft / active / paused / expired / closed
- expires_at
- contact_policy
- created_at
- updated_at

### HousingDemandRequirement
- demand_id
- feature_key
- requirement_level: must_have / nice_to_have / not_needed
- operator
- value
- unit
- privacy_classification

Erişilebilirlik gereksinimleri `AccessibilityFeatureDefinition` anahtarlarını yeniden kullanır.

### ListingDemandMatch
- id
- listing_id
- demand_id
- hard_constraints_passed
- score
- reasons_json
- blockers_json
- unknowns_json
- calculated_at
- state: candidate / notified / dismissed / contacted / closed

### MatchNotificationPreference
- user_id
- in_app
- email
- push
- sms
- digest_frequency
- owner_match_notifications
- seeker_match_notifications

### ListingShareRequest
- id
- listing_id
- demand_id
- sender_user_id
- recipient_user_id
- message
- status
- created_at

### Matching index strategy
Index:
- status
- intent
- location
- budget
- room/property type
- frequently queried accessibility feature keys

İlk sürümde PostgreSQL tabanlı event/job eşleştirmesi yeterlidir; ayrı vector database zorunlu değildir.
