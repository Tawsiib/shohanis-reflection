#!/bin/bash

# FCommerce Production Environment Startup Script
# This script starts the production environment with Docker Compose

echo "🚀 Starting FCommerce Production Environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose and try again."
    exit 1
fi

# Check if SSL certificates exist
if [ ! -f "nginx/ssl/cert.pem" ] || [ ! -f "nginx/ssl/key.pem" ]; then
    echo "⚠️  SSL certificates not found. Creating self-signed certificates..."
    mkdir -p nginx/ssl
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout nginx/ssl/key.pem \
        -out nginx/ssl/cert.pem \
        -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"
fi

# Navigate to the docker directory
cd "$(dirname "$0")/.."

# Create necessary directories
echo "📁 Creating necessary directories..."
mkdir -p storage/logs
mkdir -p storage/app/public
mkdir -p storage/framework/cache
mkdir -p storage/framework/sessions
mkdir -p storage/framework/views
mkdir -p logs/nginx

# Set proper permissions
echo "🔐 Setting proper permissions..."
chmod -R 775 storage/
chmod -R 775 logs/
chmod 600 nginx/ssl/*.pem

# Pull latest images
echo "📥 Pulling latest Docker images..."
docker-compose pull

# Build and start production services
echo "🔨 Building and starting production services..."
docker-compose --profile production up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 15

# Check service status
echo "📊 Checking service status..."
docker-compose --profile production ps

# Show service URLs
echo ""
echo "🌐 Production Environment URLs:"
echo "   Frontend:     https://localhost"
echo "   Backend API:  https://localhost/api"
echo "   Database:     localhost:3306"
echo "   Redis:        localhost:6379"
echo "   Health Check: https://localhost/health"
echo ""

# Run database migrations
echo "🗄️  Running database migrations..."
docker-compose --profile production exec backend php artisan migrate --force

# Clear and cache config
echo "⚡ Optimizing Laravel..."
docker-compose --profile production exec backend php artisan config:cache
docker-compose --profile production exec backend php artisan route:cache
docker-compose --profile production exec backend php artisan view:cache

# Show logs
echo "📋 Showing service logs (Ctrl+C to stop)..."
docker-compose --profile production logs -f
