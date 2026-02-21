# EduOps – API Endpoint Listesi

Bu doküman, EduOps platformunun RESTful API endpoint'lerini tanımlar. API-first yaklaşımı ile tasarlanmıştır ve tüm endpointler `/api/v1` ön eki ile başlar.

## 1. Auth Service (`/api/v1/auth`)

| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| POST | `/auth/login` | E-posta/şifre ile giriş (JWT döner) | Public |
| POST | `/auth/register` | Yeni kurum veya müşteri kaydı | Public |
| POST | `/auth/refresh` | Refresh token ile yeni access token alma | All |
| POST | `/auth/logout` | Oturum kapatma ve token iptali | All |
| POST | `/auth/mfa/setup` | TOTP MFA kurulumu (QR kod döner) | All |
| POST | `/auth/mfa/verify` | MFA kodu doğrulama | All |
| POST | `/auth/forgot-password` | Şifre sıfırlama e-postası gönderme | Public |
| POST | `/auth/reset-password` | Yeni şifre belirleme | Public |
| GET | `/auth/me` | Mevcut kullanıcı profil bilgilerini getirme | All |

## 2. Organization Service (`/api/v1/organizations`)

| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| GET | `/organizations/current` | Mevcut kurum bilgilerini getirme | Admin |
| PUT | `/organizations/current` | Kurum ayarlarını ve logoyu güncelleme | Admin |
| GET | `/organizations/branches` | Şube listesini getirme | Admin |
| POST | `/organizations/branches` | Yeni şube ekleme | Admin |
| POST | `/organizations/users/invite` | Yeni kullanıcı(lar) davet etme | Admin |
| GET | `/organizations/users` | Kurum kullanıcılarını listeleme | Admin, Instructor |
| PUT | `/organizations/users/{id}/role`| Kullanıcı rolünü güncelleme | Admin |

## 3. Content Service (`/api/v1/content`)

### Kurslar
| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| GET | `/courses` | Tüm kursları listeleme (filtreli) | All |
| POST | `/courses` | Yeni kurs oluşturma | Admin, Instructor |
| GET | `/courses/{id}` | Kurs detayını getirme | All |
| PUT | `/courses/{id}` | Kurs bilgilerini güncelleme | Admin, Instructor |

### Modüller ve Dersler
| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| GET | `/courses/{id}/modules` | Kurs modüllerini listeleme | All |
| POST | `/courses/{id}/modules` | Yeni modül ekleme | Instructor |
| POST | `/modules/{id}/lessons` | Yeni ders (video/text vb.) ekleme | Instructor |
| POST | `/lessons/{id}/materials` | Derse materyal ekleme (Dosya yükleme) | Instructor |

## 4. AI Service (`/api/v1/ai`)

*Not: AI işlemleri asenkron çalışır ve bir `job_id` döner.*

| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| POST | `/ai/jobs/video-process` | Video transkript, özet, klip çıkarma işlemi başlatma | Instructor |
| POST | `/ai/jobs/quiz-generate` | İçerikten quiz üretme işlemi başlatma | Instructor |
| POST | `/ai/jobs/ocr-process` | Fotoğraftan metin ve script çıkarma işlemi başlatma | Instructor |
| POST | `/ai/jobs/seo-generate` | Kurs açıklaması ve tag üretme | Instructor |
| GET | `/ai/jobs/{id}` | AI işleminin durumunu sorgulama `(pending, completed, failed)` | Instructor |
| GET | `/ai/credits` | Mevcut kurumun kalan AI kredisini sorgulama | Admin, Instructor |

## 5. Quiz & Assessment Service (`/api/v1/quizzes`)

| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| GET | `/modules/{id}/quizzes` | Modüle ait quizleri listeleme | All |
| POST | `/modules/{id}/quizzes` | Yeni quiz oluşturma (AI job sonucu veya manuel) | Instructor |
| POST | `/quizzes/{id}/questions` | Quize soru ekleme | Instructor |
| POST | `/quizzes/{id}/attempts` | Quiz çözümü başlatma | Student |
| PUT | `/quizzes/{id}/attempts/{attempt_id}`| Cevapları gönderme ve bitirme | Student |
| GET | `/quizzes/{id}/results` | Quiz sonuçlarını ve istatistiklerini getirme | Instructor |

## 6. Scheduling Service (`/api/v1/schedules`)

| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| GET | `/schedules` | Aktif ders programlarını listeleme | All |
| POST | `/schedules` | Yeni ders programı oluşturma | Admin |
| GET | `/schedules/{id}/slots` | Programa ait ders slotlarını getirme | All |
| POST | `/schedules/{id}/slots` | Yeni ders slotu ekleme (Çakışma kontrolü yapar) | Admin, Instructor |
| POST | `/schedules/check-conflict` | Eğitmen/Salon çakışma kontrolü simülasyonu | Admin, Instructor |
| PUT | `/instructors/availability` | Eğitmen uygunluk saatlerini ayarlama | Instructor |

## 7. Finance Service (`/api/v1/finance`)

| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| GET | `/finance/plans` | Kullanılabilir abonelik planlarını listeleme | Admin |
| POST | `/finance/subscriptions` | Kurum aboneliği başlatma/yenileme | Admin, Finance |
| GET | `/finance/payments` | Ödeme geçmişini listeleme | Admin, Finance |
| POST | `/finance/installments` | Öğrenci için elden taksit planı oluşturma | Finance |
| POST | `/finance/checkout` | Öğrenci kredi kartı ödeme başlatma (iyzico/Stripe token döner) | Student |
| GET | `/finance/reports/revenue` | Aylık gelir raporu ve tahmini | Finance |

## 8. Analytics & Report Service (`/api/v1/analytics`)

| Metot | Endpoint | Açıklama | Roller |
|-------|----------|----------|--------|
| GET | `/analytics/student/{id}` | Öğrenci detaylı performans raporu | Admin, Instructor |
| GET | `/analytics/course/{id}` | Kurs genel istatistikleri (tamamlama oranı vs.) | Admin, Instructor |
| GET | `/analytics/risk` | Riskli öğrenci listesi (AI tahmin modeli sonucu) | Admin, Instructor |
| POST | `/reports/export` | Veriyi CSV/Excel formatında export etme talebi | Admin, Finance |

## Ortak Standartlar

### 1. Sayfalama (Pagination)
Listeleme endpointleri her zaman sayfalama destekler.
`GET /api/v1/courses?page=1&limit=20&sort=-created_at`

### 2. Standart Response Formatı
Başarılı Yanıt:
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "total": 145
  }
}
```

Hatalı Yanıt:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "E-posta adresi geçersiz",
    "details": [...]
  }
}
```

### 3. Authentication
Tüm korumalı endpointler HTTP Header içinde Bearer Token bekler:
`Authorization: Bearer <jwt_access_token>`
