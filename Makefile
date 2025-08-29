# ========================================
# FCommerce Development Makefile
# ========================================
# Easy commands for development tasks

.PHONY: help install dev prod down logs clean test lint build docker-build docker-up docker-down

# Default target
help:
	@echo "🚀 FCommerce Development Commands"
	@echo "=================================="
	@echo ""
	@echo "📦 Setup & Installation:"
	@echo "  make install          # Install all dependencies"
	@echo "  make setup            # Initial project setup"
	@echo ""
	@echo "🐳 Docker Commands:"
	@echo "  make dev              # Start development environment"
	@echo "  make prod             # Start production environment"
	@echo "  make down             # Stop all services"
	@echo "  make logs             # View service logs"
	@echo "  make restart          # Restart all services"
	@echo ""
	@echo "🔧 Development:"
	@echo "  make build            # Build all packages"
	@echo "  make test             # Run all tests"
	@echo "  make lint             # Run linting"
	@echo "  make clean            # Clean build artifacts"
	@echo ""
	@echo "📊 Monitoring:"
	@echo "  make status           # Show service status"
	@echo "  make health           # Health check"
	@echo ""

# ========================================
# Setup & Installation
# ========================================
install:
	@echo "📦 Installing dependencies..."
	npm install
	cd apps/web && npm install
	cd services/api && composer install
	@echo "✅ Dependencies installed!"

setup: install
	@echo "🔧 Setting up project..."
	@if [ ! -f .env ]; then \
		echo "⚠️  .env file not found. Please create one from .env.example"; \
		exit 1; \
	fi
	@echo "✅ Project setup complete!"

# ========================================
# Docker Commands
# ========================================
dev:
	@echo "🚀 Starting development environment..."
	@if [ -f "scripts/dev.sh" ]; then \
		chmod +x scripts/dev.sh && ./scripts/dev.sh; \
	else \
		docker-compose --profile development up -d --build; \
	fi

prod:
	@echo "🚀 Starting production environment..."
	@if [ -f "scripts/prod.sh" ]; then \
		chmod +x scripts/prod.sh && ./scripts/prod.sh; \
	else \
		docker-compose --profile production up -d --build; \
	fi

down:
	@echo "🛑 Stopping all services..."
	docker-compose down --remove-orphans

logs:
	@echo "📋 Service logs..."
	docker-compose logs -f

restart: down dev

# ========================================
# Development Commands
# ========================================
build:
	@echo "🔨 Building packages..."
	turbo run build

test:
	@echo "🧪 Running tests..."
	turbo run test

lint:
	@echo "🔍 Running linting..."
	turbo run lint

lint-fix:
	@echo "🔧 Fixing linting issues..."
	turbo run lint:fix

clean:
	@echo "🧹 Cleaning build artifacts..."
	turbo run clean
	docker system prune -f

# ========================================
# Monitoring & Status
# ========================================
status:
	@echo "📊 Service Status:"
	docker-compose ps

health:
	@echo "🏥 Health Check:"
	@echo "Frontend:"
	@curl -s -o /dev/null -w "  Status: %{http_code}\n" http://localhost:3000 || echo "  Status: Not responding"
	@echo "Backend:"
	@curl -s -o /dev/null -w "  Status: %{http_code}\n" http://localhost:8000 || echo "  Status: Not responding"

# ========================================
# Database Commands
# ========================================
db-migrate:
	@echo "🗄️  Running database migrations..."
	docker-compose exec backend php artisan migrate

db-seed:
	@echo "🌱 Seeding database..."
	docker-compose exec backend php artisan db:seed

db-reset:
	@echo "🔄 Resetting database..."
	docker-compose exec backend php artisan migrate:fresh --seed

# ========================================
# Utility Commands
# ========================================
shell:
	@echo "🐚 Opening shell..."
	docker-compose exec backend bash

frontend-shell:
	@echo "🐚 Opening frontend shell..."
	docker-compose exec frontend sh

logs-frontend:
	@echo "📋 Frontend logs..."
	docker-compose logs -f frontend

logs-backend:
	@echo "📋 Backend logs..."
	docker-compose logs -f backend

# ========================================
# Production Commands
# ========================================
deploy:
	@echo "🚀 Deploying to production..."
	make prod
	make db-migrate
	@echo "✅ Deployment complete!"

backup:
	@echo "💾 Creating database backup..."
	docker-compose exec mysql mysqldump -u fcommerce_user -p fcommerce_db > backup_$(date +%Y%m%d_%H%M%S).sql
	@echo "✅ Backup created!"
