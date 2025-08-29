# ========================================
# FCommerce Development Environment
# ========================================
# This script starts the complete development environment for Windows

param(
    [switch]$Force,
    [switch]$Help
)

if ($Help) {
    Write-Host "Usage: .\dev.ps1 [-Force] [-Help]" -ForegroundColor Cyan
    Write-Host "  -Force: Skip port checks and force start" -ForegroundColor Yellow
    Write-Host "  -Help: Show this help message" -ForegroundColor Yellow
    exit 0
}

Write-Host "🚀 Starting FCommerce Development Environment..." -ForegroundColor Green

# Check if Docker is running
try {
    docker info | Out-Null
} catch {
    Write-Host "❌ Docker is not running. Please start Docker Desktop and try again." -ForegroundColor Red
    exit 1
}

# Check if docker-compose is available
try {
    docker-compose --version | Out-Null
} catch {
    Write-Host "❌ docker-compose is not installed. Please install it and try again." -ForegroundColor Red
    exit 1
}

# Function to check if ports are available
function Test-Port {
    param($Port, $Service)
    
    try {
        $connection = Test-NetConnection -ComputerName localhost -Port $Port -WarningAction SilentlyContinue
        if ($connection.TcpTestSucceeded) {
            Write-Host "⚠️  Port $Port is already in use. $Service might not start properly." -ForegroundColor Yellow
            return $false
        }
    } catch {
        # Port is available
    }
    return $true
}

# Check critical ports if not forced
if (-not $Force) {
    Write-Host "🔍 Checking port availability..." -ForegroundColor Cyan
    Test-Port -Port 8081 -Service "Frontend (Next.js)" | Out-Null
    Test-Port -Port 8000 -Service "Backend (Laravel)" | Out-Null
    Test-Port -Port 3306 -Service "Database (MySQL)" | Out-Null
    Test-Port -Port 6379 -Service "Cache (Redis)" | Out-Null
}

# Stop any existing containers
Write-Host "🛑 Stopping existing containers..." -ForegroundColor Yellow
docker-compose down --remove-orphans

# Build and start development environment
Write-Host "🔨 Building and starting services..." -ForegroundColor Cyan
docker-compose --profile development up -d --build

# Wait for services to be ready
Write-Host "⏳ Waiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Check service status
Write-Host "📊 Service Status:" -ForegroundColor Cyan
docker-compose ps

# Show access URLs
Write-Host ""
Write-Host "🎉 Development Environment is Ready!" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Green
Write-Host "🌐 Frontend:     http://localhost:8081" -ForegroundColor White
Write-Host "🔧 Backend API:  http://localhost:8000" -ForegroundColor White
Write-Host "🗄️  Database:     localhost:3306" -ForegroundColor White
Write-Host "⚡ Redis Cache:  localhost:6379" -ForegroundColor White
Write-Host "📧 MailHog:      http://localhost:8025" -ForegroundColor White
Write-Host "🗃️  Adminer:      http://localhost:8080" -ForegroundColor White
Write-Host ""

# Show useful commands
Write-Host "📝 Useful Commands:" -ForegroundColor Cyan
Write-Host "  docker-compose logs -f [service]  # View logs" -ForegroundColor White
Write-Host "  docker-compose down               # Stop services" -ForegroundColor White
Write-Host "  docker-compose restart [service]  # Restart service" -ForegroundColor White
Write-Host ""

# Health check
Write-Host "🏥 Health Check:" -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8081" -TimeoutSec 5 -ErrorAction SilentlyContinue
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Frontend: Running" -ForegroundColor Green
    } else {
        Write-Host "❌ Frontend: Not responding properly" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Frontend: Not responding" -ForegroundColor Red
}

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8000" -TimeoutSec 5 -ErrorAction SilentlyContinue
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Backend: Running" -ForegroundColor Green
    } else {
        Write-Host "❌ Backend: Not responding properly" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Backend: Not responding" -ForegroundColor Red
}

Write-Host ""
Write-Host "🚀 Happy coding! 🎯" -ForegroundColor Green
