# EduOps – UX Prensipleri & Tasarım Sistemi

## 1. Temel UX Prensipleri

### 1.1 Rol Bazlı Sadelik
Her rol yalnızca kendi ihtiyaç duyduğu özellikleri görür. Admin paneli ile öğrenci arayüzü tamamen farklı deneyimlerdir.

**Uygulama:**
- Navigation menüsü role göre dinamik
- Dashboard widgetları role göre özelleştirilmiş
- Gereksiz seçenek ve bilgi kirliliğinden kaçınma

### 1.2 Progresif Açıklama (Progressive Disclosure)
Karmaşık özellikler katmanlı sunulur. Kullanıcı önce basit versiyonu görür, ihtiyaç duyduğunda detaya iner.

**Örnekler:**
- AI quiz üretimi: Önce "Hızlı Quiz Üret" butonu → detaylı ayarlar (zorluk, soru sayısı, format)
- Raporlama: Önce özet dashboard → detaylı filtre ve drill-down
- Finans: Önce toplam özet → taksit detayı → işlem geçmişi

### 1.3 AI Şeffaflığı
AI ürettiği içeriklerin güven kazanması için süreç şeffaf olmalı.

**Uygulama:**
- AI içerik üretiminde ilerleme göstergesi
- Üretilen içeriğin düzenlenebilir olması
- AI güven skoru göstergesi (ör. "Bu quiz %92 doğruluk ile üretildi")
- "AI tarafından üretildi" etiketi

### 1.4 Tutarlı Geri Bildirim
Her kullanıcı eylemi anlamlı geri bildirim almalı.

**Türler:**
- ✅ Başarı bildirimleri (toast)
- ⏳ Yükleme durumları (skeleton UI)
- ❌ Hata mesajları (açıklayıcı, çözüm önerili)
- ℹ️ Bilgilendirme (tooltip, popover)

### 1.5 Mobil Öncelikli Tasarım
Tüm arayüzler önce mobil için tasarlanır, sonra masaüstüne genişletilir.

---

## 2. Tasarım Sistemi

### 2.1 Renk Paleti

| Token | Renk | Kullanım |
|-------|------|---------|
| `--color-primary` | `#4F46E5` (Indigo 600) | Ana aksiyonlar, aktif durumlar |
| `--color-primary-light` | `#818CF8` (Indigo 400) | Hover durumları, vurgular |
| `--color-primary-dark` | `#3730A3` (Indigo 800) | Başlıklar, koyu vurgular |
| `--color-secondary` | `#0EA5E9` (Sky 500) | İkincil aksiyonlar, linkler |
| `--color-success` | `#10B981` (Emerald 500) | Başarı durumları |
| `--color-warning` | `#F59E0B` (Amber 500) | Uyarılar |
| `--color-error` | `#EF4444` (Red 500) | Hatalar |
| `--color-ai` | `#8B5CF6` (Violet 500) | AI özellik göstergesi |
| `--color-bg` | `#F8FAFC` (Slate 50) | Arka plan |
| `--color-surface` | `#FFFFFF` | Kart ve panel yüzeyleri |
| `--color-text` | `#1E293B` (Slate 800) | Ana metin |
| `--color-text-muted` | `#64748B` (Slate 500) | İkincil metin |

**Dark Mode:**

| Token | Renk |
|-------|------|
| `--color-bg-dark` | `#0F172A` (Slate 900) |
| `--color-surface-dark` | `#1E293B` (Slate 800) |
| `--color-text-dark` | `#F1F5F9` (Slate 100) |

### 2.2 Tipografi

| Düzey | Font | Boyut | Ağırlık | Kullanım |
|-------|------|-------|---------|---------|
| H1 | Inter | 32px / 2rem | 700 | Sayfa başlıkları |
| H2 | Inter | 24px / 1.5rem | 600 | Bölüm başlıkları |
| H3 | Inter | 20px / 1.25rem | 600 | Alt başlıklar |
| Body | Inter | 16px / 1rem | 400 | Ana metin |
| Small | Inter | 14px / 0.875rem | 400 | Yardımcı metin |
| Caption | Inter | 12px / 0.75rem | 400 | Etiketler, metadata |
| Code | JetBrains Mono | 14px / 0.875rem | 400 | Kod blokları |

### 2.3 Spacing Sistemi

| Token | Değer | Kullanım |
|-------|-------|---------|
| `--space-1` | 4px | İç kenar boşlukları (tight) |
| `--space-2` | 8px | İkon-metin arası |
| `--space-3` | 12px | Form elemanları arası |
| `--space-4` | 16px | Kart iç padding |
| `--space-6` | 24px | Bölümler arası |
| `--space-8` | 32px | Sayfa bölümleri arası |
| `--space-12` | 48px | Büyük ayrımlar |

### 2.4 Temel UI Bileşenleri

| Bileşen | Varyantlar | Açıklama |
|---------|-----------|----------|
| **Button** | Primary, Secondary, Ghost, Danger, AI | Aksiyonlar |
| **Input** | Text, Password, Search, Textarea | Form girişleri |
| **Select** | Single, Multi, Searchable | Seçim listeleri |
| **Card** | Default, Interactive, Stat, AI | İçerik kartları |
| **Table** | Sortable, Filterable, Paginated | Veri tabloları |
| **Modal** | Default, Confirm, Full-screen | Dialog pencereleri |
| **Toast** | Success, Error, Warning, Info | Bildirimler |
| **Badge** | Status, Count, AI | Durum göstergeleri |
| **Avatar** | Image, Initials, Group | Kullanıcı temsili |
| **Tabs** | Horizontal, Vertical | Sekme navigasyonu |
| **Sidebar** | Collapsed, Expanded | Yan menü |
| **Chart** | Line, Bar, Pie, Area, Heatmap | Grafikler |
| **FileUpload** | Drag&Drop, Click, Multi | Dosya yükleme |
| **Skeleton** | Text, Card, Table, Avatar | Yükleme durumu |
| **Empty State** | No data, No results, Error | Boş durum gösterimi |

### 2.5 AI Özel Bileşenleri

| Bileşen | Açıklama |
|---------|----------|
| **AI Progress Card** | AI işlem durumu (animasyonlu) |
| **AI Suggestion Chip** | AI önerisi baloncuğu |
| **AI Content Preview** | AI üretilen içerik önizlemesi |
| **AI Confidence Meter** | Güven skoru göstergesi |
| **AI Credit Counter** | Kalan kredi göstergesi |

---

## 3. Layout Yapısı

### 3.1 Ana Layout
```
┌──────────────────────────────────────────────────┐
│  Top Bar: Logo | Search | Notifications | Avatar │
├────────┬─────────────────────────────────────────┤
│        │                                         │
│  Side  │           Main Content                  │
│  Nav   │                                         │
│        │  ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│  ----  │  │ Stat    │ │ Stat    │ │ Stat    │   │
│  Menu  │  │ Card    │ │ Card    │ │ Card    │   │
│  Items │  └─────────┘ └─────────┘ └─────────┘   │
│        │                                         │
│        │  ┌──────────────────────────────────┐   │
│        │  │                                  │   │
│        │  │         Main Widget              │   │
│        │  │         (Chart / Table / Content) │   │
│        │  │                                  │   │
│        │  └──────────────────────────────────┘   │
│        │                                         │
│        │  ┌──────────────┐ ┌─────────────────┐   │
│        │  │ Secondary    │ │ Secondary       │   │
│        │  │ Widget       │ │ Widget          │   │
│        │  └──────────────┘ └─────────────────┘   │
└────────┴─────────────────────────────────────────┘
```

### 3.2 Responsive Breakpoints

| Breakpoint | Genişlik | Layout |
|-----------|---------|--------|
| Mobile | < 768px | Sidebar gizli, full-width content |
| Tablet | 768-1024px | Collapsed sidebar, 2 kolon grid |
| Desktop | 1024-1440px | Expanded sidebar, 3 kolon grid |
| Wide | > 1440px | Max-width container, geniş sidebar |

---

## 4. Rol Bazlı Dashboard Wireframe'leri

### 4.1 Admin Dashboard
```
┌──────────────────────────────────────────────────┐
│  🏢 EduOps Admin                    🔔 3  👤 AY  │
├────────┬─────────────────────────────────────────┤
│ 🏠 Ana │  Hoş geldiniz, Ayşe Yılmaz              │
│ 👥 Klnc│                                         │
│ 📚 İçrk│  ┌────────┐┌────────┐┌────────┐┌──────┐│
│ 📅 Plan│  │ 1.247  ││  83    ││  32    ││ 98%  ││
│ 📊 Rpor│  │Öğrenci ││Eğitmen ││Kurs    ││Uptime││
│ 💰 Fnns│  └────────┘└────────┘└────────┘└──────┘│
│ ⚙️ Ayar│                                         │
│        │  ┌─────────────────────────────────────┐│
│        │  │ 📈 Haftalık Aktivite Grafiği        ││
│        │  │     ▁▂▄▆█▇▅▃▂▄▆█▇▅▃▂▄▆             ││
│        │  └─────────────────────────────────────┘│
│        │  ┌────────────────┐┌────────────────────┐│
│        │  │ 🚨 Uyarılar    ││ 📋 Son Aktiviteler ││
│        │  │ • 5 riskli öğr ││ • Quiz tamamlandı  ││
│        │  │ • 3 geciken öd ││ • Yeni kurs eklendi ││
│        │  └────────────────┘└────────────────────┘│
└────────┴─────────────────────────────────────────┘
```

### 4.2 Eğitmen Dashboard
```
┌──────────────────────────────────────────────────┐
│  📚 EduOps Eğitmen                  🔔 5  👤 MK  │
├────────┬─────────────────────────────────────────┤
│ 🏠 Ana │  Hoş geldiniz, Mehmet Kaya              │
│ 📚 Drsl│                                         │
│ 🤖 AI  │  ┌────────┐┌────────┐┌────────┐┌──────┐│
│ 📝 Quiz│  │  312   ││   8    ││ 12🤖   ││ 87%  ││
│ 📊 Anlk│  │Öğrenci ││Kurs    ││AI Kredi││Quiz  ││
│ 📅 Tkvn│  └────────┘└────────┘└────────┘│Ort.  ││
│ 📁 Mtrl│                                └──────┘│
│        │  ┌─────────────────────────────────────┐│
│        │  │ 📅 Bu Haftanın Dersleri              ││
│        │  │ Pzt 09:00 Fizik 101 — Salon A201    ││
│        │  │ Sal 14:00 Fizik 102 — Online        ││
│        │  │ Çar 11:00 Lab — Lab B105            ││
│        │  └─────────────────────────────────────┘│
│        │  ┌─────────────────┐ ┌──────────────────┐│
│        │  │ 🤖 AI Hızlı     │ │ ⚠️ Riskli Öğrncl ││
│        │  │   Aksiyonlar    │ │  • Elif (Fiz101) ││
│        │  │ [Video→Özet]    │ │  • Can (Fiz102)  ││
│        │  │ [PDF→Quiz]      │ │  • Ece (Lab)     ││
│        │  │ [Fotoğraf→OCR]  │ │                  ││
│        │  └─────────────────┘ └──────────────────┘│
└────────┴─────────────────────────────────────────┘
```

### 4.3 Öğrenci Dashboard
```
┌──────────────────────────────────────────────────┐
│  🎓 EduOps                          🔔 2  👤 ED  │
├────────┬─────────────────────────────────────────┤
│ 🏠 Ana │  Merhaba Elif! 🎯 Bu hafta 3 ders var   │
│ 📚 Drsl│                                         │
│ 📝 Quiz│  ┌──────────────────────────────────────┐│
│ 📊 İlrl│  │ 📊 Genel İlerleme                   ││
│ 📜 Sert│  │ ████████████░░░░░░░ 67%              ││
│ 💬 Mesj│  └──────────────────────────────────────┘│
│        │                                         │
│        │  ┌──────────┐┌──────────┐┌──────────────┐│
│        │  │ Fizik101 ││ Fizik102 ││ Matematik    ││
│        │  │ ████ 80% ││ ██░░ 45% ││ ██████ 92%  ││
│        │  │ [Devam]  ││ [Devam]  ││ [Devam]      ││
│        │  └──────────┘└──────────┘└──────────────┘│
│        │                                         │
│        │  ┌────────────────┐┌────────────────────┐│
│        │  │ 🤖 AI Önerileri ││ 📋 Yaklaşan       ││
│        │  │ • Fizik102 için ││ • Quiz: 23.02     ││
│        │  │   ek çalışma   ││ • Ödev: 25.02     ││
│        │  │ • Dalga mekaniğ││ • Lab: 27.02      ││
│        │  │   tekrar et    ││                    ││
│        │  └────────────────┘└────────────────────┘│
└────────┴─────────────────────────────────────────┘
```

### 4.4 Finans Dashboard
```
┌──────────────────────────────────────────────────┐
│  💰 EduOps Finans                   🔔 1  👤 MB  │
├────────┬─────────────────────────────────────────┤
│ 🏠 Ana │  Finansal Özet — Şubat 2026             │
│ 💳 Ödml│                                         │
│ 📋 Abne│  ┌────────┐┌────────┐┌────────┐┌──────┐│
│ 📊 Glir│  │₺285K   ││₺42K    ││ 97%    ││ 12   ││
│ 📈 Thmn│  │Aylık   ││Geciken ││Tahsilat││Yeni  ││
│ 📄 Rapr│  │Gelir   ││Tutar   ││Oranı   ││Abonlk││
│ ⬇️ Expr│  └────────┘└────────┘└────────┘└──────┘│
│        │                                         │
│        │  ┌─────────────────────────────────────┐│
│        │  │ 📈 Aylık Gelir Trendi (12 ay)       ││
│        │  │    ▁▂▃▄▅▅▆▆▇▇█▉                    ││
│        │  └─────────────────────────────────────┘│
│        │  ┌────────────────┐┌────────────────────┐│
│        │  │ 🔮 Gelir Tahmini││ ⚠️ Geciken Ödmler ││
│        │  │ Mar: ₺310K     ││ • Ahmet B. ₺2.400 ││
│        │  │ Nis: ₺340K     ││ • Fatma H. ₺1.800 ││
│        │  │ May: ₺380K     ││ [Hatırlatma Göndr] ││
│        │  └────────────────┘└────────────────────┘│
└────────┴─────────────────────────────────────────┘
```
