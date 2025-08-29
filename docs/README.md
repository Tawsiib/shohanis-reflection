# FCommerce - Development Documentation

Detailed development guide and setup instructions for the FCommerce e-commerce platform.

## 🏗️ Architecture Overview

This is a **monorepo** built with Turbo, containing:

- **Frontend**: Next.js 14 application in `apps/web/`
- **Backend**: Laravel 10 API in `services/api/`
- **Shared**: TypeScript types and utilities in `packages/`
- **Infrastructure**: Docker and deployment configurations

## 📋 Prerequisites

- Node.js 18+
- PHP 8.1+
- MySQL 8.0+
- Docker & Docker Compose
- Composer

## 🚀 Development Setup

### 1. Install Dependencies

```bash
# Root dependencies (Turbo, etc.)
npm install

# Frontend dependencies
cd apps/web
npm install

# Backend dependencies
cd services/api
composer install
```

### 2. Environment Configuration

```bash
# Backend environment
cd services/api
cp .env.example .env
php artisan key:generate
```

### 3. Database Setup

```bash
cd services/api
php artisan migrate
php artisan db:seed
```

### 4. Start Development Environment

```bash
# Using Docker (recommended)
cd infrastructure/docker
./dev.sh        # Linux/Mac
./dev.ps1       # Windows PowerShell

# Or manual start
cd apps/web && npm run dev      # Frontend: http://localhost:3000
cd services/api && php artisan serve  # Backend: http://localhost:8000
```

## 🔧 Development Workflow

### Frontend Development
- **Location**: `apps/web/`
- **Dev Server**: `npm run dev`
- **Build**: `npm run build`
- **Styling**: Tailwind CSS (no Bootstrap)

### Backend Development
- **Location**: `services/api/`
- **Dev Server**: `php artisan serve`
- **Testing**: `php artisan test`
- **API Routes**: `routes/web.php`

### Shared Development
- **Types**: `packages/types/`
- **Utilities**: `packages/utils/`

## 📚 Additional Documentation

- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - Complete project architecture
- **[API_TEST.md](./API_TEST.md)** - API testing and examples
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup walkthrough
- **[SERVER_STATUS.md](./SERVER_STATUS.md)** - Server monitoring and status

## 🐳 Docker Development

The project includes Docker configurations for consistent development environments:

- **Frontend**: Next.js with hot reload
- **Backend**: Laravel with PHP-FPM
- **Database**: MySQL 8.0
- **Web Server**: Nginx
- **Cache**: Redis (optional)

## 🧪 Testing

```bash
# Frontend tests
cd apps/web
npm test

# Backend tests
cd services/api
php artisan test
```

## 📦 Production Build

```bash
# Frontend build
cd apps/web
npm run build

# Backend optimization
cd services/api
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## 🤝 Contributing

1. Follow the monorepo structure
2. Use Turbo for build optimization
3. Maintain consistent coding standards
4. Update relevant documentation
5. Test thoroughly before submitting

---

**For quick project overview, see the [root README.md](../README.md).**
