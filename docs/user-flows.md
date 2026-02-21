# EduOps – Kullanıcı Akış Diyagramları

## 1. Genel Platform Akışı

```mermaid
flowchart TD
    A[Landing Page] --> B{Kayıtlı mı?}
    B -->|Hayır| C[Kayıt Ol]
    B -->|Evet| D[Giriş Yap]
    C --> E[Kurum Tipi Seç]
    E --> F[Plan Seç]
    F --> G[Ödeme]
    G --> H[Onboarding Wizard]
    D --> I{Rol?}
    I -->|Admin| J[Admin Dashboard]
    I -->|Eğitmen| K[Eğitmen Dashboard]
    I -->|Öğrenci| L[Öğrenci Dashboard]
    I -->|Finans| M[Finans Dashboard]
    H --> J
```

---

## 2. Admin Akışları

### Kurum Kurulumu
```mermaid
flowchart TD
    A[Admin Dashboard] --> B[Kurum Ayarları]
    B --> C[Kurum Bilgileri]
    B --> D[Şube Yönetimi]
    B --> E[Rol & İzin Yönetimi]
    B --> F[Entegrasyon Ayarları]
    
    E --> G[Yeni Rol Oluştur]
    E --> H[İzin Matrisi Düzenle]
    
    D --> I[Şube Ekle]
    D --> J[Şube Kapasitesi Ayarla]
```

### Kullanıcı Yönetimi
```mermaid
flowchart TD
    A[Admin Dashboard] --> B[Kullanıcılar]
    B --> C[Toplu İçe Aktarma - CSV]
    B --> D[Tekil Kullanıcı Ekle]
    B --> E[Kullanıcı Listesi]
    
    D --> F[Rol Ata]
    F --> G[Departman/Sınıf Ata]
    G --> H[Davet E-postası Gönder]
    
    C --> I[CSV Yükle]
    I --> J[Eşleştirme Doğrula]
    J --> K[Toplu Oluştur]
    K --> H
    
    E --> L[Filtrele & Ara]
    E --> M[Detay Görüntüle]
    E --> N[Düzenle / Deaktif Et]
```

---

## 3. Eğitmen Akışları

### İçerik Oluşturma (AI Destekli)
```mermaid
flowchart TD
    A[Eğitmen Dashboard] --> B[İçerik Yönetimi]
    B --> C{İçerik Tipi?}
    
    C -->|Video| D[Video Yükle]
    D --> E[AI Transkript]
    E --> F[Otomatik Özet]
    E --> G[1dk Klip Üret]
    E --> H[Quiz Üret]
    
    C -->|PDF| I[PDF Yükle]
    I --> J[AI Ders Özeti]
    I --> H
    
    C -->|Kitap Fotoğrafı| K[Fotoğraf Yükle]
    K --> L[OCR İşlemi]
    L --> M[Video Script Üret]
    L --> N[Sosyal Medya Postu]
    L --> O[Akademik Referans]
    L --> H
    
    C -->|Manuel| P[Metin Editörü]
    P --> Q[Kaydet & Yayınla]
    
    F --> R[İnceleme & Düzenleme]
    G --> R
    H --> R
    M --> R
    R --> Q
```

### Ders Planlama
```mermaid
flowchart TD
    A[Eğitmen Dashboard] --> B[Ders Takvimi]
    B --> C[Yeni Ders Planla]
    C --> D[Tarih & Saat Seç]
    D --> E{Çakışma var mı?}
    E -->|Evet| F[Alternatif Öner]
    F --> D
    E -->|Hayır| G[Sınıf/Salon Seç]
    G --> H{Kapasite uygun mu?}
    H -->|Hayır| I[Alternatif Salon Öner]
    I --> G
    H -->|Evet| J[Materyalleri Bağla]
    J --> K[Öğrencilere Bildirim]
    K --> L[Takvime Ekle]
```

---

## 4. Öğrenci Akışları

### Öğrenme Yolculuğu
```mermaid
flowchart TD
    A[Öğrenci Dashboard] --> B[Derslerim]
    B --> C[Ders Seç]
    C --> D[Video İzle]
    C --> E[Materyalleri İndir]
    C --> F[Quiz Çöz]
    
    F --> G{Başarılı mı?}
    G -->|Evet| H[İlerleme Güncelle]
    G -->|Hayır| I[AI Önerisi: Tekrar Konuları]
    I --> D
    
    H --> J{Kurs Tamamlandı mı?}
    J -->|Evet| K[Sertifika Üret]
    J -->|Hayır| L[Sonraki Modül]
    
    A --> M[İlerleme Paneli]
    M --> N[Konu Bazlı Performans]
    M --> O[Devam Durumu]
    M --> P[Önerilen İçerikler]
```

### Riskli Öğrenci Erken Uyarı
```mermaid
flowchart TD
    A[AI Analiz Motoru] --> B{Risk Skoru > 70?}
    B -->|Evet| C[Eğitmene Bildirim]
    B -->|Hayır| D[İzlemeye Devam]
    
    C --> E[Öğrenciye Kişisel Mesaj]
    C --> F[Ek Materyal Öner]
    C --> G[Birebir Görüşme Planla]
    
    E --> H[Öğrenci Aksiyonu Takip]
    H --> I{İyileşme var mı?}
    I -->|Evet| D
    I -->|Hayır| J[Escalation: Admin Bildir]
```

---

## 5. Finans Akışları

### Ödeme & Abonelik
```mermaid
flowchart TD
    A[Finans Dashboard] --> B[Abonelik Yönetimi]
    B --> C[Plan Oluştur]
    C --> D[Fiyat & Süre Belirle]
    D --> E[Ödeme Yöntemi Ekle]
    E --> F[Yayınla]
    
    A --> G[Tahsilat Takibi]
    G --> H[Bekleyen Ödemeler]
    G --> I[Geciken Ödemeler]
    I --> J[Otomatik Hatırlatma Gönder]
    I --> K[Gecikme Analizi Raporu]
    
    A --> L[Gelir Raporları]
    L --> M[Aylık Gelir Özeti]
    L --> N[Gelir Tahmini 3ay]
    L --> O[Plan Bazlı Analiz]
    L --> P[Export: CSV / PDF]
```

### Çoklu Ödeme Akışı
```mermaid
flowchart TD
    A[Öğrenci Ödeme] --> B{Ödeme Yöntemi?}
    B -->|Kredi Kartı| C[iyzico / Stripe]
    B -->|Havale/EFT| D[Banka Entegrasyonu]
    B -->|Taksit| E[Taksit Planı Oluştur]
    
    C --> F[Ödeme Onayı]
    D --> G[Dekont Yükle]
    G --> H[Manuel Onay]
    E --> I[Otomatik Çekim Planla]
    
    F --> J[Fatura Oluştur]
    H --> J
    I --> J
    J --> K[E-posta ile Gönder]
```

---

## 6. AI İçerik Hızlandırıcı Detay Akışı

```mermaid
flowchart TD
    A[İçerik Yükle] --> B{Dosya Tipi?}
    
    B -->|Video MP4/WebM| C[Transkripsiyon]
    C --> D[Dil Tespiti]
    D --> E[Segment Analizi]
    E --> F[Özet Üret]
    E --> G[Anahtar Kavramlar Çıkar]
    E --> H[1dk Klip Öner]
    
    B -->|PDF| I[Metin Çıkarma]
    I --> J[Yapı Analizi - Bölüm/Başlık]
    J --> F
    J --> G
    
    B -->|Görsel - Kitap Fotoğrafı| K[OCR]
    K --> L[Metin Temizleme]
    L --> F
    L --> G
    
    G --> M[Otomatik Etiketleme]
    G --> N[Quiz Soruları Üret]
    G --> O[Zorluk Seviyesi Analizi]
    
    F --> P[Sosyal Medya İçerik Paketi]
    P --> Q[Instagram Post]
    P --> R[Twitter Thread]
    P --> S[LinkedIn Özet]
    
    F --> T[SEO Kurs Açıklaması]
    
    N --> U[Soru Bankasına Ekle]
    
    style A fill:#4CAF50,color:#fff
    style F fill:#2196F3,color:#fff
    style N fill:#FF9800,color:#fff
    style P fill:#9C27B0,color:#fff
```
