#!/bin/bash

# FCommerce Development Environment Startup Script
# This script starts the development environment with Docker Compose

echo "🚀 Starting FCommerce Development Environment..."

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

# Pull latest images
echo "📥 Pulling latest Docker images..."
docker-compose pull

# Build and start development services
echo "🔨 Building and starting development services..."
docker-compose --profile development up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check service status
echo "📊 Checking service status..."
docker-compose --profile development ps

# Show service URLs
echo ""
echo "🌐 Development Environment URLs:"
echo "   Frontend:     http://localhost:3000"
echo "   Backend API:  http://localhost:8000"
echo "   Database:     localhost:3306"
echo "   Redis:        localhost:6379"
echo "   MailHog:      http://localhost:8025"
echo "   Adminer:      http://localhost:8080"
echo ""

# Show logs
echo "📋 Showing service logs (Ctrl+C to stop)..."
docker-compose --profile development logs -f
