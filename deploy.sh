#!/bin/bash

# EduOps Production Deployment Script
# Bu script temiz bir Ubuntu/Debian sunucusunda çalıştırılmak üzere hazırlanmıştır.

echo "🚀 EduOps Deployment Süreci Başlatılıyor..."

# 1. Docker ve Docker Compose Kontrolü
if ! command -v docker &> /dev/null; then
    echo "📦 Docker bulunamadı, kuruluyor..."
    curl -fsSL https://get.docker.com -o get-docker.sh
    sudo sh get-docker.sh
    sudo usermod -aG docker $USER
    rm get-docker.sh
    echo "✅ Docker kuruldu."
else
    echo "✅ Docker halihazırda yüklü."
fi

if ! command -v docker-compose &> /dev/null; then
    echo "📦 Docker Compose kuruluyor..."
    sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    echo "✅ Docker Compose Kuruldu."
fi

# 2. Ortam Değişkenleri (Environment Variables) Kontrolü
if [ ! -f .env ]; then
    echo "⚠️ .env dosyası bulunamadı! Örnek .env dosyası oluşturuluyor..."
    cat <<EOF > .env
# Database
DB_HOST=postgres
DB_PORT=5432
DB_USER=eduops_user
DB_PASSWORD=eduops_secure_pass_2026
DB_NAME=eduops

# RabbitMQ
RABBITMQ_USER=eduops_rmq
RABBITMQ_PASS=eduops_rmq_pass
RABBITMQ_URL=amqp://eduops_rmq:eduops_rmq_pass@rabbitmq:5672

# JWT
JWT_SECRET=super_secret_eduops_jwt_key_for_production
JWT_EXPIRES_IN=1d

# Frontend
NEXT_PUBLIC_API_URL=http://your-server-ip:3000/api/v1
EOF
    echo "ℹ️ Lütfen '.env' dosyasını sunucu IP'nize veya alan adınıza (Domain) göre düzenleyin: 'nano .env'"
    echo "⏸ Düzenlemeyi yaptıktan sonra scripti tekrar çalıştırın."
    exit 1
fi

# 3. Hizmetleri Ayağa Kaldırma
echo "⏳ Uygulama konteynerleri oluşturuluyor ve arka planda çalıştırılıyor..."
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml up -d

echo "🎉 Deployment Tamamlandı! Hizmetler şu anda kalkıyor."
echo "🌍 Frontend'e (Nginx/Next.js) sunucunuzun 80 portundan erişebilirsiniz:"
echo "👉 http://$(curl -s ifconfig.me)"
echo "📡 API Gateway adresiniz:"
echo "👉 http://$(curl -s ifconfig.me):3000/api/v1"
echo ""
echo "📝 Logları izlemek için: 'docker-compose -f docker-compose.prod.yml logs -f'"
