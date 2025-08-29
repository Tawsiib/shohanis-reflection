# FCommerce Development Environment Startup Script (PowerShell)
# This script starts the development environment with Docker Compose

Write-Host "🚀 Starting FCommerce Development Environment..." -ForegroundColor Green

# Check if Docker is running
try {
    docker info | Out-Null
} catch {
    Write-Host "❌ Docker is not running. Please start Docker Desktop and try again." -ForegroundColor Red
    exit 1
}

# Check if Docker Compose is available
try {
    docker-compose --version | Out-Null
} catch {
    Write-Host "❌ Docker Compose is not available. Please install Docker Compose and try again." -ForegroundColor Red
    exit 1
}

# Navigate to the docker directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location "$scriptPath\.."

# Create necessary directories
Write-Host "📁 Creating necessary directories..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "storage\logs" | Out-Null
New-Item -ItemType Directory -Force -Path "storage\app\public" | Out-Null
New-Item -ItemType Directory -Force -Path "storage\framework\cache" | Out-Null
New-Item -ItemType Directory -Force -Path "storage\framework\sessions" | Out-Null
New-Item -ItemType Directory -Force -Path "storage\framework\views" | Out-Null
New-Item -ItemType Directory -Force -Path "logs\nginx" | Out-Null

# Set proper permissions (Windows equivalent)
Write-Host "🔐 Setting directory permissions..." -ForegroundColor Yellow
# Note: Windows handles permissions differently than Unix systems

# Pull latest images
Write-Host "📥 Pulling latest Docker images..." -ForegroundColor Yellow
docker-compose pull

# Build and start development services
Write-Host "🔨 Building and starting development services..." -ForegroundColor Yellow
docker-compose --profile development up --build -d

# Wait for services to be ready
Write-Host "⏳ Waiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Check service status
Write-Host "📊 Checking service status..." -ForegroundColor Yellow
docker-compose --profile development ps

# Show service URLs
Write-Host ""
Write-Host "🌐 Development Environment URLs:" -ForegroundColor Cyan
Write-Host "   Frontend:     http://localhost:3000" -ForegroundColor White
Write-Host "   Backend API:  http://localhost:8000" -ForegroundColor White
Write-Host "   Database:     localhost:3306" -ForegroundColor White
Write-Host "   Redis:        localhost:6379" -ForegroundColor White
Write-Host "   MailHog:      http://localhost:8025" -ForegroundColor White
Write-Host "   Adminer:      http://localhost:8080" -ForegroundColor White
Write-Host ""

# Show logs
Write-Host "📋 Showing service logs (Ctrl+C to stop)..." -ForegroundColor Yellow
docker-compose --profile development logs -f
