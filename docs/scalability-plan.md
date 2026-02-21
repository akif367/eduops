# EduOps – Ölçeklenebilirlik ve Optimizasyon Planı

## 1. Yük Testi Stratejisi
EduOps, yüksek eşzamanlılıklı (concurrent user) trafiğe dayanıklı olmalıdır. Dağıtılmış yapısı (mikroservisler), K6 ile düzenli olarak test edilecektir.

**Test Senaryoları (`deploy/load-testing/load-test.js`)**:
- **Login Spike (Sınav Dönemleri):** Binlerce öğrencinin 5 dk içinde eş zamanlı login olması. (Auth-Service ve PostgreSQL read-replica üzerinde yük).
- **Video İndirme/İzleme:** Median %50 stream üzerinden CloudFront (CDN) cache hit-miss oranı testleri.
- **AI Toplu İstek:** Eğitmenlerin aynı anda video script'leri ve 100+ quiz üretme isteklerinin RabbitMQ Queue üzerinde yığılması ve Worker (AI-Service) tüketim hızı.

## 2. Veri Büyüme (Data Sprawl) ve Optimizasyon

### 2.1 Veritabanı Partitioning Tabloları
PostgreSQL üzerinde en çok büyüyecek tablolar için zaman bazlı veya kurum bazlı partitioning (bölümleme) uygulanacaktır:
- `audit_logs`: Yıllık partitioning (`audit_logs_2026`, `audit_logs_2027`).
- `notifications`: Aylık partitioning.
- `ai_jobs`: Geriye dönük raporlar dışında sıcak veriye (hot data) ihtiyaç duyan kısmı günlüktür. 3 aydan eski job listeleri S3'e arşivlenir (Cold tier).

### 2.2 Redis Caching Stratejisi
- **Kullanıcı Session ve Rolleri:** Her API isteğinde RDBMS sorgusunu önlemek adına JWT içindeki kullanıcı ID'ye (ve kurum yetki matrisine) karşılık gelen yetki scope'u 24 saat Redis üzerinden servis edilir.
- **Eğitim Materyali Katalog Filtreleme:** Öğrencilerin anasayfası (popüler kurslar vs.) Redis'e 15 dakikada bir snapshot atılarak cache'lenir.

## 3. Yatay Ölçekleme (Horizontal Scaling)

### 3.1 Statless Mikroservis Mimarisi
Tüm Node.js uygulamaları (NextJS ve NestJS), durumsuz (stateless) çalışacak şekilde dizayn edilmiştir:
- Yük durumuna göre AWS ECS (Fargate) veya Kubernetes (EKS) Auto-Scaling Group ile `cpu > %70` durumunda otomatik yeni container spin-up (ayağa kalkma) edilir.
- Her mikroservisin önünde bir AWS Application Load Balancer yerleşir.

### 3.2 Asenkron Görev Tüketici (Worker) Dağılımı
AI Servisi (Özet, Quiz, Video Klip çıkarma) yüksek bellek ve CPU/GPU isteyebilecek potansiyele sahiptir. API Gateway'in tıkanmaması için, HTTP isteği anında işlenmez; `RabbitMQ`'ya bir `message` atılır ve anında 202 Accepted dönülür.
Arkada koşan (gerektiğinde sayıları 10'dan 100'e çıkan) AI Service worker'ları, işlemi tamamladığında Webhook veya Notification servisi üzerinden kullanıcıya bir Alert (In-app Push Notification) üretir.
