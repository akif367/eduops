# EduOps – Veritabanı Şeması (PostgreSQL)

## ER Diyagramı

```mermaid
erDiagram
    ORGANIZATIONS ||--o{ USERS : has
    ORGANIZATIONS ||--o{ BRANCHES : has
    ORGANIZATIONS ||--o{ SUBSCRIPTION_PLANS : subscribes
    
    USERS ||--o{ USER_ROLES : has
    USERS ||--o{ ENROLLMENTS : enrolls
    USERS ||--o{ COURSE_INSTRUCTORS : teaches
    USERS ||--o{ PAYMENTS : makes
    USERS ||--o{ AUDIT_LOGS : creates
    
    COURSES ||--o{ MODULES : contains
    COURSES ||--o{ ENROLLMENTS : has
    COURSES ||--o{ COURSE_INSTRUCTORS : taught_by
    
    MODULES ||--o{ LESSONS : contains
    MODULES ||--o{ QUIZZES : has
    
    LESSONS ||--o{ MATERIALS : has
    LESSONS ||--o{ AI_JOBS : processes
    
    QUIZZES ||--o{ QUESTIONS : contains
    QUESTIONS ||--o{ QUESTION_OPTIONS : has
    QUIZZES ||--o{ QUIZ_ATTEMPTS : attempted_by
    
    SCHEDULES ||--o{ SCHEDULE_SLOTS : has
    SCHEDULE_SLOTS }o--|| ROOMS : in
    SCHEDULE_SLOTS }o--|| USERS : instructor
    
    PAYMENTS }o--|| SUBSCRIPTION_PLANS : for
```

---

## Tablo Tanımları

### 1. Organizasyon & Kullanıcı

```sql
-- Kurumlar
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('university', 'course_center', 'online_platform', 'individual', 'foundation')),
    logo_url TEXT,
    settings JSONB DEFAULT '{}',
    kvkk_consent_text TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Şubeler
CREATE TABLE branches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    city VARCHAR(100),
    capacity INTEGER,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Kullanıcılar
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    avatar_url TEXT,
    locale VARCHAR(10) DEFAULT 'tr',
    timezone VARCHAR(50) DEFAULT 'Europe/Istanbul',
    mfa_enabled BOOLEAN DEFAULT false,
    mfa_secret VARCHAR(100),
    email_verified BOOLEAN DEFAULT false,
    last_login_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    -- KVKK uyum alanları
    kvkk_consent BOOLEAN DEFAULT false,
    kvkk_consent_date TIMESTAMPTZ,
    data_deletion_requested BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Roller
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) UNIQUE NOT NULL, -- super_admin, admin, instructor, student, finance
    description TEXT,
    permissions JSONB NOT NULL DEFAULT '[]'
);

-- Kullanıcı-Rol İlişkisi
CREATE TABLE user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    branch_id UUID REFERENCES branches(id) ON DELETE SET NULL,
    granted_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, role_id, organization_id)
);

-- Refresh Tokenlar
CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL,
    device_info JSONB,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2. Kurs & İçerik

```sql
-- Kurslar
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(200) UNIQUE NOT NULL,
    description TEXT,
    seo_description TEXT,
    thumbnail_url TEXT,
    category VARCHAR(100),
    tags TEXT[] DEFAULT '{}',
    level VARCHAR(20) CHECK (level IN ('beginner', 'intermediate', 'advanced', 'all')),
    language VARCHAR(10) DEFAULT 'tr',
    price DECIMAL(10,2),
    currency VARCHAR(3) DEFAULT 'TRY',
    is_published BOOLEAN DEFAULT false,
    is_free BOOLEAN DEFAULT false,
    certificate_template_id UUID,
    estimated_duration_minutes INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Modüller (Kurs bölümleri)
CREATE TABLE modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Dersler
CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    content_type VARCHAR(50) NOT NULL CHECK (content_type IN ('video', 'text', 'pdf', 'quiz', 'live', 'assignment')),
    content_body TEXT, -- rich text içerik
    video_url TEXT,
    video_duration_seconds INTEGER,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_free_preview BOOLEAN DEFAULT false,
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Materyaller (Ders ekleri)
CREATE TABLE materials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    file_type VARCHAR(50), -- pdf, docx, pptx, image, etc.
    file_size_bytes BIGINT,
    is_ai_generated BOOLEAN DEFAULT false,
    ai_job_id UUID,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Kurs Eğitmenleri
CREATE TABLE course_instructors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'instructor', -- instructor, assistant, reviewer
    UNIQUE(course_id, user_id)
);

-- Sertifika Şablonları
CREATE TABLE certificate_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    template_html TEXT NOT NULL,
    css TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3. Quiz & Soru Bankası

```sql
-- Quizler
CREATE TABLE quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID REFERENCES modules(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    time_limit_minutes INTEGER,
    passing_score DECIMAL(5,2) DEFAULT 60.00,
    max_attempts INTEGER DEFAULT 3,
    shuffle_questions BOOLEAN DEFAULT true,
    show_answers_after BOOLEAN DEFAULT true,
    is_ai_generated BOOLEAN DEFAULT false,
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Soru Bankası
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type VARCHAR(20) NOT NULL CHECK (question_type IN ('multiple_choice', 'true_false', 'short_answer', 'essay')),
    difficulty VARCHAR(10) CHECK (difficulty IN ('easy', 'medium', 'hard')),
    ai_difficulty_score DECIMAL(3,2), -- AI tarafından hesaplanan zorluk (0-1)
    points DECIMAL(5,2) DEFAULT 1.00,
    explanation TEXT, -- Doğru cevap açıklaması
    tags TEXT[] DEFAULT '{}',
    is_ai_generated BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Soru Seçenekleri
CREATE TABLE question_options (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    option_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0
);

-- Quiz Denemeleri
CREATE TABLE quiz_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score DECIMAL(5,2),
    total_points DECIMAL(5,2),
    percentage DECIMAL(5,2),
    passed BOOLEAN,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    answers JSONB DEFAULT '[]' -- [{question_id, selected_option_id, is_correct}]
);
```

### 4. Kayıt & İlerleme

```sql
-- Kurs Kayıtları
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused', 'cancelled')),
    progress_percent DECIMAL(5,2) DEFAULT 0,
    enrolled_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    certificate_url TEXT,
    UNIQUE(course_id, user_id)
);

-- Ders İlerleme Takibi
CREATE TABLE lesson_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enrollment_id UUID NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
    watch_time_seconds INTEGER DEFAULT 0,
    last_position_seconds INTEGER DEFAULT 0, -- video kaldığı yer
    completed_at TIMESTAMPTZ,
    UNIQUE(enrollment_id, lesson_id)
);

-- Devam Takibi
CREATE TABLE attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    schedule_slot_id UUID REFERENCES schedule_slots(id),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) CHECK (status IN ('present', 'absent', 'late', 'excused')),
    check_in_at TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 5. Ders Planlama

```sql
-- Salonlar / Derslikler
CREATE TABLE rooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    branch_id UUID NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    capacity INTEGER NOT NULL,
    equipment JSONB DEFAULT '[]', -- ["projector", "whiteboard", "computer"]
    is_active BOOLEAN DEFAULT true
);

-- Ders Programları
CREATE TABLE schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    semester VARCHAR(50), -- 2025-26 Güz
    start_date DATE,
    end_date DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ders Slotları
CREATE TABLE schedule_slots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    schedule_id UUID NOT NULL REFERENCES schedules(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id),
    instructor_id UUID NOT NULL REFERENCES users(id),
    room_id UUID REFERENCES rooms(id),
    day_of_week SMALLINT CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Pazartesi
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    recurrence VARCHAR(20) DEFAULT 'weekly', -- weekly, biweekly, once
    specific_date DATE, -- tek seferlik dersler için
    is_online BOOLEAN DEFAULT false,
    online_meeting_url TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Eğitmen Uygunluk
CREATE TABLE instructor_availability (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day_of_week SMALLINT CHECK (day_of_week BETWEEN 0 AND 6),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_available BOOLEAN DEFAULT true,
    semester VARCHAR(50)
);
```

### 6. Finans & Abonelik

```sql
-- Abonelik Planları
CREATE TABLE subscription_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    type VARCHAR(20) CHECK (type IN ('starter', 'growth', 'professional', 'enterprise')),
    price_monthly DECIMAL(10,2),
    price_yearly DECIMAL(10,2),
    currency VARCHAR(3) DEFAULT 'TRY',
    max_students INTEGER,
    max_courses INTEGER,
    ai_credits_monthly INTEGER,
    features JSONB DEFAULT '[]',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Organizasyon Abonelikleri
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES subscription_plans(id),
    status VARCHAR(20) CHECK (status IN ('active', 'past_due', 'cancelled', 'trial')),
    billing_cycle VARCHAR(10) CHECK (billing_cycle IN ('monthly', 'yearly')),
    current_period_start TIMESTAMPTZ,
    current_period_end TIMESTAMPTZ,
    trial_end TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ödemeler
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    user_id UUID REFERENCES users(id),
    subscription_id UUID REFERENCES subscriptions(id),
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'TRY',
    payment_method VARCHAR(30) CHECK (payment_method IN ('credit_card', 'bank_transfer', 'installment')),
    payment_gateway VARCHAR(20), -- iyzico, stripe, manual
    gateway_transaction_id VARCHAR(255),
    status VARCHAR(20) CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    description TEXT,
    invoice_url TEXT,
    paid_at TIMESTAMPTZ,
    due_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Taksit Planları
CREATE TABLE installment_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID NOT NULL REFERENCES payments(id),
    total_installments SMALLINT NOT NULL,
    installment_amount DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Taksit Detayları
CREATE TABLE installments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_id UUID NOT NULL REFERENCES installment_plans(id) ON DELETE CASCADE,
    installment_number SMALLINT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(20) CHECK (status IN ('pending', 'paid', 'overdue')),
    paid_at TIMESTAMPTZ,
    reminder_sent BOOLEAN DEFAULT false
);

-- AI Kredi Kullanımı
CREATE TABLE ai_credit_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    user_id UUID NOT NULL REFERENCES users(id),
    operation_type VARCHAR(50) NOT NULL,
    credits_used INTEGER NOT NULL,
    ai_job_id UUID,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 7. AI İşleri

```sql
-- AI İş Kuyruğu
CREATE TABLE ai_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    user_id UUID NOT NULL REFERENCES users(id),
    job_type VARCHAR(50) NOT NULL CHECK (job_type IN (
        'video_transcription', 'video_summary', 'video_clip',
        'pdf_summary', 'quiz_generation', 'question_difficulty',
        'certificate_design', 'content_tagging', 'seo_description',
        'ocr', 'video_script', 'social_media_post', 'academic_reference',
        'risk_prediction', 'learning_recommendation'
    )),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
    input_file_url TEXT,
    input_params JSONB DEFAULT '{}',
    output_data JSONB DEFAULT '{}',
    output_file_urls TEXT[] DEFAULT '{}',
    credits_used INTEGER,
    error_message TEXT,
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 8. Bildirimler & İletişim

```sql
-- Bildirimler
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    body TEXT,
    type VARCHAR(30) CHECK (type IN ('info', 'warning', 'success', 'action_required')),
    channel VARCHAR(20) CHECK (channel IN ('in_app', 'email', 'sms', 'push')),
    is_read BOOLEAN DEFAULT false,
    action_url TEXT,
    metadata JSONB DEFAULT '{}',
    sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- E-posta Şablonları
CREATE TABLE email_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    name VARCHAR(100) NOT NULL,
    subject VARCHAR(500) NOT NULL,
    body_html TEXT NOT NULL,
    variables JSONB DEFAULT '[]', -- ["student_name", "course_title"]
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 9. Güvenlik & Audit

```sql
-- Audit Logları
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL, -- user.login, course.create, payment.process
    entity_type VARCHAR(50), -- user, course, payment
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- İndeksler
CREATE INDEX idx_audit_logs_org ON audit_logs(organization_id, created_at DESC);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id, created_at DESC);
CREATE INDEX idx_audit_logs_action ON audit_logs(action, created_at DESC);
```

### 10. Analitik & Event Tracking

```sql
-- Öğrenci Analitik Özeti (materialized view benzeri)
CREATE TABLE student_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    course_id UUID NOT NULL REFERENCES courses(id),
    total_watch_time_minutes INTEGER DEFAULT 0,
    lessons_completed INTEGER DEFAULT 0,
    quizzes_taken INTEGER DEFAULT 0,
    average_quiz_score DECIMAL(5,2),
    attendance_rate DECIMAL(5,2),
    risk_score DECIMAL(3,2), -- 0 (düşük risk) - 1 (yüksek risk)
    last_activity_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, course_id)
);

-- Genel İndeksler
CREATE INDEX idx_users_org ON users(organization_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_courses_org ON courses(organization_id);
CREATE INDEX idx_enrollments_user ON enrollments(user_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);
CREATE INDEX idx_payments_org ON payments(organization_id, created_at DESC);
CREATE INDEX idx_payments_status ON payments(status, due_date);
CREATE INDEX idx_schedule_slots_instructor ON schedule_slots(instructor_id, day_of_week);
CREATE INDEX idx_ai_jobs_status ON ai_jobs(status, created_at);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read, sent_at DESC);
CREATE INDEX idx_lesson_progress_enrollment ON lesson_progress(enrollment_id);
```
