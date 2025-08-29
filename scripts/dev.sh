#!/bin/bash

# ========================================
# FCommerce Development Environment
# ========================================
# This script starts the complete development environment

set -e

echo "🚀 Starting FCommerce Development Environment..."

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

# Function to check if ports are available
check_port() {
    local port=$1
    local service=$2
    
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo "⚠️  Port $port is already in use. $service might not start properly."
        return 1
    fi
    return 0
}

# Check critical ports
echo "🔍 Checking port availability..."
check_port 8081 "Frontend (Next.js)"
check_port 8000 "Backend (Laravel)"
check_port 3306 "Database (MySQL)"
check_port 6379 "Cache (Redis)"

# Stop any existing containers
echo "🛑 Stopping existing containers..."
docker-compose down --remove-orphans

# Build and start development environment
echo "🔨 Building and starting services..."
docker-compose --profile development up -d --build

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check service status
echo "📊 Service Status:"
docker-compose ps

# Show access URLs
echo ""
echo "🎉 Development Environment is Ready!"
echo "======================================"
echo "🌐 Frontend:     http://localhost:8081"
echo "🔧 Backend API:  http://localhost:8000"
echo "🗄️  Database:     localhost:3306"
echo "⚡ Redis Cache:  localhost:6379"
echo "📧 MailHog:      http://localhost:8025"
echo "🗃️  Adminer:      http://localhost:8080"
echo ""
echo "📝 Useful Commands:"
echo "  docker-compose logs -f [service]  # View logs"
echo "  docker-compose down               # Stop services"
echo "  docker-compose restart [service]  # Restart service"
echo ""

# Check if services are healthy
echo "🏥 Health Check:"
if curl -s http://localhost:8081 > /dev/null; then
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
echo "�� Happy coding! 🎯"
