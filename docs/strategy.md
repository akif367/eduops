# EduOps – Strateji Dokümanı

## 1. Pazar Analizi

### 1.1 Global EdTech Pazarı

| Metrik | Değer |
|--------|-------|
| Pazar büyüklüğü (2025) | ~$400 milyar |
| Beklenen büyüklük (2030) | ~$800 milyar |
| CAGR | %14-16 |
| En hızlı büyüyen segment | AI destekli öğrenme araçları |
| Dominant model | SaaS abonelik |

**Temel trendler:**
- AI destekli içerik üretimi ve kişiselleştirme
- Mikro-öğrenme ve modüler kurs yapıları
- Hibrit eğitim modellerine geçiş (online + yüz yüze)
- Operasyonel otomasyon talebi (sadece içerik değil, süreç)
- Veri odaklı karar alma ve öğrenme analitiği

### 1.2 Türkiye EdTech Pazarı

| Metrik | Değer |
|--------|-------|
| Pazar büyüklüğü (2025) | ~₺8-12 milyar |
| Üniversite sayısı | 208 (vakıf + devlet) |
| Özel kurs merkezi | 30.000+ |
| Online eğitim kullanıcısı | 15+ milyon |
| Yıllık büyüme | %20-25 |

**Türkiye'ye özel fırsatlar:**
- KVKK uyumlu yerli çözüm eksikliği
- Üniversitelerin dijital dönüşüm baskısı (YÖK zorunlulukları)
- Özel kurs merkezlerinin operasyonel verimsizliği
- Vakıf ve kamu kurumlarının dijitalleşme ihtiyacı
- Akademik içerik üretim hızının düşüklüğü

---

## 2. Rakip Analizi

### 2.1 Global Rakipler

| Platform | Güçlü Yanlar | Zayıf Yanlar | Fiyat (aylık) |
|----------|-------------|-------------|---------------|
| **Coursera for Business** | Marka, içerik havuzu, sertifikalar | Sadece LMS, operasyon yok, pahalı | $399/kullanıcı/yıl |
| **Udemy Business** | Geniş katalog, uygun fiyat | Kalite kontrolü zayıf, özelleştirme yok | $360/kullanıcı/yıl |
| **Teachable** | Kolay kullanım, ödeme entegrasyonu | Analitik zayıf, AI yok, tek eğitmen odaklı | $39-199 |
| **Thinkific** | Kurs oluşturma, toplu satış | Kurumsal özellik eksik, operasyon yok | $49-499 |
| **Canvas LMS** | Üniversite standardı, entegrasyonlar | Karmaşık, ağır, AI yok, pahalı lisans | $5-10/öğrenci/yıl |
| **Moodle** | Açık kaynak, esneklik | Kötü UX, hosting maliyeti, destek yok | Ücretsiz (hosting hariç) |

### 2.2 Türkiye Rakipleri

| Platform | Segmenti | Güçlü Yanlar | Zayıf Yanlar |
|----------|---------|-------------|-------------|
| **Vedubox** | Kurumsal eğitim | Türkçe, yerel destek | Sınırlı AI, eski UX |
| **Alms** | Üniversiteler | LMS standardı, YÖK uyum | İnovasyon yok, ağır |
| **Advancity** | Kurumsal | Türk pazarı bilgisi | Ölçek sorunu, eski mimari |
| **BTK Akademi** | Bireysel | Ücretsiz, geniş erişim | Ticari model yok, kısıtlı |

### 2.3 Rekabetçi Boşluk Analizi

```mermaid
quadrantChart
    title Rekabetçi Konumlandırma
    x-axis "Düşük Otomasyon" --> "Yüksek Otomasyon"
    y-axis "Düşük AI Entegrasyonu" --> "Yüksek AI Entegrasyonu"
    quadrant-1 "EduOps Hedef Konumu"
    quadrant-2 "AI Araçları"
    quadrant-3 "Geleneksel LMS"
    quadrant-4 "Operasyon Araçları"
    Coursera: [0.3, 0.4]
    Moodle: [0.2, 0.1]
    Canvas: [0.4, 0.2]
    Teachable: [0.35, 0.3]
    Vedubox: [0.3, 0.15]
    EduOps: [0.8, 0.85]
```

**Hiçbir rakip şunları aynı anda sunmuyor:**
1. ✅ AI destekli içerik üretimi (video → özet → quiz → sosyal medya)
2. ✅ Operasyonel otomasyon (ders planlama, çakışma tespiti)
3. ✅ Finans yönetimi (abonelik, tahsilat, gelir tahmini)
4. ✅ Akademik İçerik Üretim Motoru (OCR → script → post)
5. ✅ KVKK uyumlu Türkçe altyapı

---

## 3. Ürün Konumlandırma

### 3.1 Vizyon
> **"Eğitim kurumlarının dijital operasyon sistemi"**

EduOps klasik bir LMS değildir. İçerik dağıtımının ötesinde, eğitim kurumlarının **tüm dijital operasyonlarını** — içerik üretimi, ders planlaması, öğrenci takibi, finansal yönetim ve iletişim — tek bir platformda birleştirir.

### 3.2 Değer Önerisi Matrisi

| Segment | Temel Değer Önerisi |
|---------|---------------------|
| **Üniversiteler** | Akademik süreçleri dijitalleştir, YÖK uyumlu raporlama, fakülte-bölüm bazlı yönetim |
| **Özel kurs merkezleri** | Operasyonel verimliliği 3x artır, tahsilat otomasyonu, öğrenci memnuniyeti |
| **Online eğitim girişimleri** | İçerik üretim hızını 10x artır, AI ile ölçeklen, küresel pazara aç |
| **Bireysel eğitmenler** | Tek kişiyle kurum gibi çalış, tüm işlemleri otomatikleştir |
| **Vakıf/kamu kurumları** | KVKK uyumlu, audit-ready, bütçe dostu |

### 3.3 Farklılaştırma Piramidi

```
                    ┌─────────────────────┐
                    │  Akademik İçerik     │
                    │  Üretim Motoru       │  ← Benzersiz
                    │  (OCR→Script→Post)   │
                    ├─────────────────────┤
                    │  AI İçerik           │
                    │  Hızlandırıcı        │  ← Güçlü farklılaştırıcı
                    │  (Video→Quiz→Klip)   │
                    ├─────────────────────┤
                    │  Operasyon OS        │
                    │  (Planlama+Finans+   │  ← Temel farklılaştırıcı
                    │   İletişim+Analitik) │
                    ├─────────────────────┤
                    │  LMS Temelleri       │
                    │  (Kurs, İçerik,      │  ← Tablo bahsi (olmazsa olmaz)
                    │   Kullanıcı Yönetimi)│
                    └─────────────────────┘
```

---

## 4. Fiyatlandırma Modeli

### 4.1 Plan Yapısı

| Plan | Hedef | Fiyat (aylık) | Kullanıcı Limiti | AI Kredisi |
|------|-------|--------------|-------------------|------------|
| **Starter** | Bireysel eğitmenler | ₺499 | 100 öğrenci | 50 kredi/ay |
| **Growth** | Küçük kurs merkezleri | ₺1.999 | 500 öğrenci | 200 kredi/ay |
| **Professional** | Orta ölçekli kurumlar | ₺4.999 | 2.000 öğrenci | 500 kredi/ay |
| **Enterprise** | Üniversiteler, büyük kurumlar | Özel teklif | Sınırsız | Sınırsız |
| **Free Trial** | Herkes | 14 gün ücretsiz | 50 öğrenci | 20 kredi |

### 4.2 AI Kredi Sistemi

| İşlem | Kredi Maliyeti |
|-------|---------------|
| Video özeti çıkarma (10dk) | 5 kredi |
| Sosyal medya klibi üretme | 3 kredi |
| PDF'den ders özeti | 2 kredi |
| Otomatik quiz üretme (10 soru) | 2 kredi |
| Soru zorluk analizi | 1 kredi |
| Sertifika tasarımı | 1 kredi |
| SEO kurs açıklaması | 1 kredi |
| OCR + akademik referans çıkarma | 3 kredi |
| Riskli öğrenci tahmin raporu | 2 kredi |

### 4.3 Ek Gelir Akışları

1. **Ek AI kredi paketi**: 100 kredi = ₺199
2. **Özel entegrasyon hizmeti**: Proje bazlı teklif
3. **White-label lisansı**: Kurumların kendi markasıyla kullanımı
4. **Marketplace komisyonu**: Eğitmenlerin kurs satışından %10
5. **SMS paketi**: 1.000 SMS = ₺149

### 4.4 Gelir Projeksiyonu (İlk 3 Yıl)

| Yıl | Müşteri Sayısı | MRR | ARR |
|-----|---------------|-----|-----|
| Yıl 1 | 50 kurum | ₺150.000 | ₺1.800.000 |
| Yıl 2 | 200 kurum | ₺600.000 | ₺7.200.000 |
| Yıl 3 | 500 kurum | ₺1.500.000 | ₺18.000.000 |

---

## 5. Go-to-Market Stratejisi

### 5.1 Lansman Sırası

```mermaid
gantt
    title Go-to-Market Zaman Çizelgesi
    dateFormat YYYY-MM
    section MVP
        Çekirdek platform geliştirme    :2026-03, 4M
        Beta test (10 kurum)             :2026-07, 2M
    section Lansman
        Public launch                    :2026-09, 1M
        İlk 50 müşteri hedefi          :2026-09, 6M
    section Büyüme
        Enterprise satış başlangıcı     :2027-03, 6M
        Uluslararası genişleme          :2027-09, 6M
```

### 5.2 Müşteri Edinme Kanalları

| Kanal | Strateji | Hedef CAC |
|-------|---------|-----------|
| **İçerik pazarlama** | Blog, YouTube, webinar | ₺500 |
| **Eğitim fuarları** | Stand, demo, workshop | ₺2.000 |
| **Referans programı** | Mevcut müşteriden %20 indirim | ₺300 |
| **Doğrudan satış** | Enterprise segmenti için | ₺5.000 |
| **Üniversite ortaklıkları** | Pilot program, akademik indirim | ₺1.000 |

### 5.3 MVP Kapsamı (İlk Sürüm)

**Dahil:**
- ✅ Kullanıcı yönetimi (rol bazlı)
- ✅ AI İçerik Hızlandırıcı (video özet + quiz üretimi)
- ✅ Temel ders planlama
- ✅ Öğrenci dashboard
- ✅ Basit finans (ödeme takibi)
- ✅ Temel raporlama

**MVP Sonrası (v2):**
- Akademik İçerik Üretim Motoru (OCR desteği)
- Gelişmiş analitik ve tahmin modeli
- İletişim otomasyonu
- Marketplace
- Mobil uygulama (React Native)
