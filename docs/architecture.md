# EduOps – Sistem Mimarisi

## 1. Genel Mimari (Mikroservis)

```mermaid
graph TB
    subgraph "Clients"
        WEB[🌐 Next.js Web App]
        MOB[📱 React Native Mobile]
        API_EXT[🔌 External API Clients]
    end

    subgraph "Edge Layer"
        CDN[☁️ CloudFront CDN]
        WAF[🛡️ WAF / DDoS Protection]
    end

    subgraph "API Layer"
        GW[🚪 API Gateway<br/>NestJS + Rate Limiting]
    end

    subgraph "Microservices"
        AUTH[🔐 Auth Service<br/>JWT + OAuth + MFA]
        CONTENT[📚 Content Service<br/>Kurs & Materyal Yönetimi]
        AI[🤖 AI Service<br/>İçerik Üretimi & Analiz]
        SCHED[📅 Scheduling Service<br/>Ders Planlama]
        ANALYTICS[📊 Analytics Service<br/>Öğrenci Başarı Analizi]
        FINANCE[💰 Finance Service<br/>Ödeme & Abonelik]
        NOTIF[📨 Notification Service<br/>E-posta, SMS, Push]
        REPORT[📄 Report Service<br/>Raporlama & Export]
    end

    subgraph "Data Layer"
        PG[(🐘 PostgreSQL<br/>Ana Veritabanı)]
        REDIS[(⚡ Redis<br/>Cache & Sessions)]
        S3[(📦 S3<br/>Dosya Depolama)]
        ES[(🔍 Elasticsearch<br/>Arama & Loglama)]
    end

    subgraph "Message Queue"
        RABBIT[🐰 RabbitMQ<br/>Event Bus]
    end

    subgraph "AI Infrastructure"
        OPENAI[OpenAI API]
        WHISPER[Whisper<br/>Transkripsiyon]
        OCR_ENG[Tesseract<br/>OCR Engine]
        FFMPEG[FFmpeg<br/>Video İşleme]
    end

    WEB --> CDN --> WAF --> GW
    MOB --> WAF
    API_EXT --> WAF

    GW --> AUTH
    GW --> CONTENT
    GW --> AI
    GW --> SCHED
    GW --> ANALYTICS
    GW --> FINANCE
    GW --> NOTIF
    GW --> REPORT

    AUTH --> PG
    AUTH --> REDIS
    CONTENT --> PG
    CONTENT --> S3
    AI --> PG
    AI --> S3
    SCHED --> PG
    SCHED --> REDIS
    ANALYTICS --> PG
    ANALYTICS --> ES
    FINANCE --> PG
    NOTIF --> PG
    NOTIF --> RABBIT
    REPORT --> PG
    REPORT --> ES

    AI --> OPENAI
    AI --> WHISPER
    AI --> OCR_ENG
    AI --> FFMPEG

    CONTENT --> RABBIT
    FINANCE --> RABBIT
    ANALYTICS --> RABBIT
```

---

## 2. Mikroservis Detayları

### 2.1 API Gateway
| Özellik | Detay |
|---------|-------|
| **Framework** | NestJS |
| **Port** | 3000 |
| **Sorumluluklar** | Routing, rate limiting, JWT doğrulama, request/response logging |
| **Rate Limit** | 100 req/min (normal), 1000 req/min (enterprise) |

### 2.2 Auth Service
| Özellik | Detay |
|---------|-------|
| **Port** | 3001 |
| **Auth** | JWT (access + refresh token), OAuth 2.0 (Google, Microsoft) |
| **MFA** | TOTP (Google Authenticator) + SMS |
| **Session** | Redis ile yönetim, 24 saat TTL |
| **RBAC** | Rol: SuperAdmin, Admin, Instructor, Student, Finance |

### 2.3 Content Service
| Özellik | Detay |
|---------|-------|
| **Port** | 3002 |
| **Sorumluluklar** | Kurs CRUD, materyal yönetimi, dosya upload, soru bankası |
| **Storage** | S3 uyumlu (AWS S3 / MinIO) |
| **Dosya Limiti** | Video: 2GB, PDF: 100MB, Görsel: 20MB |

### 2.4 AI Service
| Özellik | Detay |
|---------|-------|
| **Port** | 3003 |
| **Sorumluluklar** | Video transkript, özet, quiz üretimi, OCR, klip üretimi, SEO |
| **Queue** | RabbitMQ ile asenkron işlem |
| **AI Provider** | OpenAI GPT-4o (metin), Whisper (ses), Tesseract (OCR) |
| **Timeout** | İşlem bazlı: 30s - 10min |

### 2.5 Scheduling Service
| Özellik | Detay |
|---------|-------|
| **Port** | 3004 |
| **Sorumluluklar** | Ders planlama, çakışma tespiti, salon optimizasyonu, takvim sync |
| **Algoritma** | Constraint-based scheduling + greedy optimization |

### 2.6 Analytics Service
| Özellik | Detay |
|---------|-------|
| **Port** | 3005 |
| **Sorumluluklar** | Öğrenci performans, devam analizi, risk tahmini, ML model |
| **ML** | Riskli öğrenci tahmini (logistic regression), öğrenme öneri motoru |
| **Storage** | PostgreSQL + Elasticsearch (event tracking) |

### 2.7 Finance Service
| Özellik | Detay |
|---------|-------|
| **Port** | 3006 |
| **Sorumluluklar** | Ödeme, abonelik, fatura, gelir tahmini, tahsilat takibi |
| **Payment** | iyzico (TR), Stripe (global), havale/EFT |
| **Billing** | Recurring billing, taksit yönetimi |

### 2.8 Notification Service
| Özellik | Detay |
|---------|-------|
| **Port** | 3007 |
| **Sorumluluklar** | E-posta, SMS, push notification, in-app bildirim |
| **Providers** | SendGrid (e-posta), Twilio/Netgsm (SMS), Firebase (push) |
| **Queue** | RabbitMQ ile asenkron gönderim |

### 2.9 Report Service
| Özellik | Detay |
|---------|-------|
| **Port** | 3008 |
| **Sorumluluklar** | PDF rapor, CSV/Excel export, BI dashboard, API veri çekme |
| **Lib** | PDFKit (PDF), ExcelJS (Excel), Chart.js (grafik) |

---

## 3. Veri Akışı Diyagramı

```mermaid
sequenceDiagram
    participant U as Eğitmen
    participant GW as API Gateway
    participant CS as Content Service
    participant AI as AI Service
    participant MQ as RabbitMQ
    participant S3 as S3 Storage
    participant NS as Notification Service

    U->>GW: Video yükle (POST /content/upload)
    GW->>CS: Route to Content Service
    CS->>S3: Video'yu depola
    S3-->>CS: URL döndür
    CS->>MQ: "video.uploaded" event yayınla
    CS-->>GW: 202 Accepted + jobId
    GW-->>U: İşlem başlatıldı

    MQ->>AI: video.uploaded event al
    AI->>S3: Video'yu indir
    AI->>AI: Transkript çıkar (Whisper)
    AI->>AI: Özet üret (GPT-4o)
    AI->>AI: Quiz soruları üret (GPT-4o)
    AI->>AI: Klip segmentleri belirle
    AI->>S3: Üretilen içerikleri depola
    AI->>MQ: "ai.processing.completed" event

    MQ->>CS: İçerikleri kaydet
    MQ->>NS: Eğitmene bildirim gönder
    NS-->>U: "İçerik hazır!" bildirimi
```

---

## 4. Deployment Topolojisi

```mermaid
graph TB
    subgraph "Production - AWS"
        subgraph "Region: eu-west-1"
            subgraph "VPC"
                subgraph "Public Subnet"
                    ALB[Application Load Balancer]
                end
                subgraph "Private Subnet - Apps"
                    ECS1[ECS Fargate<br/>API Gateway x2]
                    ECS2[ECS Fargate<br/>Auth x2]
                    ECS3[ECS Fargate<br/>Content x2]
                    ECS4[ECS Fargate<br/>AI x3]
                    ECS5[ECS Fargate<br/>Others x2 each]
                end
                subgraph "Private Subnet - Data"
                    RDS[(RDS PostgreSQL<br/>Multi-AZ)]
                    EC[(ElastiCache<br/>Redis Cluster)]
                    MQ[(Amazon MQ<br/>RabbitMQ)]
                end
            end
            S3B[(S3 Bucket)]
            CF[CloudFront]
        end
    end

    CF --> ALB
    ALB --> ECS1
    ECS1 --> ECS2 & ECS3 & ECS4 & ECS5
    ECS2 & ECS3 & ECS4 & ECS5 --> RDS & EC & MQ
    ECS3 & ECS4 --> S3B
```

---

## 5. Teknoloji Stack Özeti

| Katman | Teknoloji | Versiyon | Gerekçe |
|--------|----------|---------|---------|
| **Frontend** | Next.js (React) | 15.x | App Router, SSR, ISR |
| **Mobile** | React Native | 0.76+ | Cross-platform, kod paylaşımı |
| **Backend** | NestJS (Node.js) | 11.x | Modüler, TypeScript, mikroservis desteği |
| **Database** | PostgreSQL | 16 | JSONB, full-text search, güvenilirlik |
| **Cache** | Redis | 7.x | Session, cache, pub/sub |
| **Queue** | RabbitMQ | 3.13 | Reliable messaging, DLQ desteği |
| **Search** | Elasticsearch | 8.x | Arama, log analizi, analitik |
| **Storage** | AWS S3 / MinIO | - | Dosya depolama, HLS video |
| **AI - LLM** | OpenAI GPT-4o | - | Metin üretimi, analiz |
| **AI - STT** | Whisper | large-v3 | Video transkripsiyon |
| **AI - OCR** | Tesseract | 5.x | Görsel metin tanıma |
| **Video** | FFmpeg | 6.x | Video işleme, klip kesme |
| **Auth** | Passport.js + JWT | - | Esnek auth stratejileri |
| **ORM** | TypeORM | 0.3.x | Entity-based, migration desteği |
| **Validation** | class-validator | - | DTO doğrulama |
| **API Docs** | Swagger/OpenAPI | 3.0 | Otomatik API dokümantasyonu |
| **Monitoring** | Prometheus + Grafana | - | Metrik toplama, dashboard |
| **Logging** | Winston + ELK | - | Yapılandırılmış loglama |
| **CI/CD** | GitHub Actions | - | Otomatik build, test, deploy |
| **Container** | Docker + ECS Fargate | - | Serverless container |
| **CDN** | CloudFront | - | Statik dosya ve video dağıtımı |
