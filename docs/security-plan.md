# EduOps – Güvenlik ve Uyumluluk Planı

Bu doküman, EduOps platformunun KVKK/GDPR uyum matrisini, rol bazlı erişim kontrolü (RBAC) planını ve veri güvenliği mimarisini açıklar.

## 1. KVKK ve GDPR Uyum Stratejisi

### 1.1 Veri Anonimleştirme ve Saklama Stratejisi (Data Retention)
- **Silinme Talebi (Right to be Forgotten):** Kullanıcı `data_deletion_requested` bayrağını işaretlediğinde, hesap 30 gün boyunca soft-delete durumunda (`is_active: false`) tutulur. 30 gün sonunda PII (Personally Identifiable Information - Ad, Soyad, E-posta, Telefon) verileri anonimleştirilir (`user_12345@deleted.eduops`). Kullanıcının istatistiksel katkıları (quiz ortalamaları, anonim yorumlar) sistemde anonim olarak kalır.
- **Logların Saklanması:** Audit loglar güvenlik ve yasal zorunluluk gereği 2 yıl boyunca (veya kurumun tercih ettiği bölge yasasına göre) saklanır, ardından AWS Glacier veya S3 infrequent access tier'da arşivlenir.

### 1.2 Explicit Consent (Açık Rıza)
- Kayıt aşamasında KVKK aydınlatma metni `organizations.kvkk_consent_text` alanından dinamik olarak çekilir ve kullanıcıya sunulur.
- Kullanıcının açık rızası `users.kvkk_consent` (boolean) ve `users.kvkk_consent_date` (timestamp) alanlarında tutulur. Explicit IP adresi de Audit Log üzerinden doğrulanabilir şekilde kaydedilir.

## 2. Kimlik Doğrulama (Authentication) ve Oturum Yönetimi

### 2.1 Güvenlik Özellikleri
- **JWT (JSON Web Token):**
  - Kısa ömürlü Access Token (15 dk)
  - Uzun ömürlü ve HTTPOnly, Secure cookie içerisinde saklanan Refresh Token (7 gün).
- **MFA (Multi-Factor Authentication):**
  - Tüm Admin ve Finans rolleri için zorunludur.
  - TOTP (Time-based One-Time Password - Google/Microsoft Auth) ve SMS entegrasyonu ile sağlanır.
- **Şifre Politikası:**
  - Minimum 12 karakter.
  - En az 1 büyük harf, 1 küçük harf, 1 rakam, 1 özel karakter.
  - Bcrypt 12 rounds ile hashlenerek saklanır (`password_hash`).

## 3. Rol Bazlı Erişim Kontrolü (RBAC) Matrisi

Sistem 5 temel rol üzerinden çalışır. İzinler hiyerarşik değildir, tamamen özellik bazlı (`claims`) denetlenir.

| İzin Türü | Admin | Finans | Eğitmen | Öğrenci |
|-----------|-------|--------|---------|---------|
| Rol Atama / Kullanıcı Yönetimi | ✅ Tam Yetki | ❌ | ❌ | ❌ |
| Kurum Ayarları Değiştirme | ✅ Tam Yetki | ❌ | ❌ | ❌ |
| Muhasebe / Taksit Görme | ✅ Sadece Okuma | ✅ Tam Yetki | ❌ | ❌ |
| Kurs/Modül/Ders Ekleme | ✅ Tam Yetki | ❌ | ✅ Tam Yetki | ❌ |
| AI İşi Başlatma (Kredi Harcama) | ✅ Tam Yetki | ❌ | ✅ Limitli (Kredisince)| ❌ |
| Sınav Sonucu ve Analitik Görme| ✅ Tam Yetki | ❌ | ✅ Kendi Dersinde | ❌ |
| Sınava Girme / Derse Katılma | ✅ Test Amaçlı | ❌ | ✅ Test Amaçlı | ✅ Tam Yetki |

### 3.1 Multi-Tenancy (Çoklu Kiracı) Güvenliği
- Tüm tablolar `organization_id` içerir.
- Gelen her API çağrısında JWT içindeki `org_id` claimi ile veritabanı sorgularının (Örn: `WHERE organization_id = $1`) eşleşmesi Middleware/Guard seviyesinde (NestJS Interceptor) istisnasız kontrol edilir.

## 4. Uygulama Güvenliği (AppSec)

### 4.1 Ağ ve Enfrastrüktür
- **API Gateway Rate Limiting:** DDOS ve brute force saldırılarını önlemek için public endpointlerde IP bazlı throttling. (Örn: `/auth/login` max 5 request / dakika).
- **CORS:** Yalnızca belirlenen Origin listesinden (Web App ve Mobile App) gelen isteklere yanıt verilir. API tamamen dışarı kapatılır (veya gerekirse sadece yetkili public keylere açılır).
- **TLS 1.3:** Tüm iletişim encrypt edilir. İç ağ (Microservices arası) iletişimde Service Mesh veya mTLS (Mutual TLS) kullanılır.

### 4.2 Veri Şifreleme (Encryption)
- **Data at Rest:** AWS RDS (PostgreSQL) ve S3 bucketlar üzerinde AES-256 ile donanım metin/disk şifrelemesi varsayılan açıktır.
- **Hassas Veriler PII:** Veritabanındaki `phone`, `mfa_secret` gibi ekstra hassas sütunlar uygulama seviyesinde `crypto` modülü ile şifrelenip veritabanına öyle yazılabilir (Application-Level Encryption).

## 5. Audit Logging (Denetim İzi)

Tüm CRUD işlemleri asenkron olarak RabbitMQ üzerinden `Report/Audit Service`'ine aktarılır.
Veritabanındaki `audit_logs` tablosuna şu minvalde kayıtlar atılır:
- Kim? (`user_id`, `ip_address`, `user_agent`)
- Ne yaptı? (`action`: `lesson.deleted`, `user.salary_created` vb.)
- Ne zaman? (`timestamp`)
- Etkilenen kayıt? (`old_values`, `new_values` JSONB formatında)

Bu tablo veritabanı seviyesinde `Append-Only` (Sadece Ekleme) olarak dizayn edilir, sistem yöneticileri dahil kimse log silemez (Immutability).
