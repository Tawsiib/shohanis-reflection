#!/bin/bash

# ========================================
# FCommerce Production Environment
# ========================================
# This script starts the production environment

set -e

echo "🚀 Starting FCommerce Production Environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose is not installed. Please install it and try again."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Please create one from .env.example"
    exit 1
fi

# Check if SSL certificates exist for production
if [ ! -d "infrastructure/docker/nginx/ssl" ]; then
    echo "⚠️  SSL certificates not found. Creating self-signed certificates..."
    mkdir -p infrastructure/docker/nginx/ssl
    
    # Generate self-signed certificate (for development/testing only)
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout infrastructure/docker/nginx/ssl/nginx.key \
        -out infrastructure/docker/nginx/ssl/nginx.crt \
        -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"
    
    echo "✅ Self-signed certificates created."
fi

# Stop any existing containers
echo "🛑 Stopping existing containers..."
docker-compose down --remove-orphans

# Build and start production environment
echo "🔨 Building and starting production services..."
docker-compose --profile production up -d --build

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 15

# Check service status
echo "📊 Service Status:"
docker-compose ps

# Show access URLs
echo ""
echo "🎉 Production Environment is Ready!"
echo "====================================="
echo "🌐 Frontend:     http://localhost:3000"
echo "🔧 Backend API:  http://localhost:8000"
echo "🌍 Nginx Proxy:  http://localhost:80"
echo "🔒 HTTPS:        https://localhost:443"
echo "🗄️  Database:     localhost:3306"
echo "⚡ Redis Cache:  localhost:6379"
echo ""

# Show useful commands
echo "📝 Useful Commands:"
echo "  docker-compose logs -f [service]  # View logs"
echo "  docker-compose down               # Stop services"
echo "  docker-compose restart [service]  # Restart service"
echo ""

# Health check
echo "🏥 Health Check:"
if curl -s -k https://localhost:443 > /dev/null; then
    echo "✅ HTTPS: Running"
elif curl -s http://localhost:80 > /dev/null; then
    echo "✅ HTTP: Running"
else
    echo "❌ Web Server: Not responding"
fi

if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend: Running"
else
    echo "❌ Frontend: Not responding"
fi

if curl -s http://localhost:8000 > /dev/null; then
    echo "✅ Backend: Running"
else
    echo "❌ Backend: Not responding"
fi

echo ""
echo "🚀 Production environment is running! 🎯"
echo "⚠️  Remember to:"
echo "  - Set proper environment variables"
echo "  - Use real SSL certificates in production"
echo "  - Configure proper database credentials"
echo "  - Set up monitoring and logging"
