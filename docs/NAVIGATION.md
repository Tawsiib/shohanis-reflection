# 🧭 FCommerce Documentation Navigation Guide

## 📚 **Quick Navigation**

### **🚀 Getting Started**
- **[README.md](../README.md)** - Project overview and quick start
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete setup instructions
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Detailed architecture guide

### **🔧 Development**
- **[API_TEST.md](API_TEST.md)** - API testing and validation
- **[SERVER_STATUS.md](SERVER_STATUS.md)** - Server monitoring and health checks
- **[infrastructure/docker/README.md](../infrastructure/docker/README.md)** - Docker environment setup

### **📱 Frontend Development**
- **[apps/web/README.md](../apps/web/README.md)** - Next.js frontend guide
- **[apps/web/src/lib/responsive.js](../apps/web/src/lib/responsive.js)** - Responsive design system
- **[apps/web/tailwind.config.js](../apps/web/tailwind.config.js)** - Tailwind CSS configuration

### **🔧 Backend Development**
- **[services/api/README.md](../services/api/README.md)** - Laravel backend guide
- **[services/api/routes/web.php](../services/api/routes/web.php)** - API routes
- **[services/api/app/Http/Controllers/](../services/api/app/Http/Controllers/)** - API controllers

## 🎯 **Common Tasks**

### **Start Development Environment**
```bash
cd infrastructure/docker
./scripts/dev.sh                    # Bash (macOS/Linux)
.\scripts\dev.ps1                   # PowerShell (Windows)
```

### **Frontend Development**
```bash
cd apps/web
npm run dev                         # Start development server
npm run build                       # Build for production
npm run lint                        # Run ESLint
```

### **Backend Development**
```bash
cd services/api
php artisan serve                   # Start Laravel server
php artisan migrate                 # Run database migrations
php artisan test                    # Run tests
```

### **Docker Management**
```bash
cd infrastructure/docker
docker-compose ps                   # Check service status
docker-compose logs -f [service]    # View service logs
docker-compose down                 # Stop all services
```

## 📁 **File Organization**

### **Root Level**
- `README.md` - Project overview and quick start
- `package.json` - Root package configuration
- `turbo.json` - Monorepo build configuration

### **Documentation (`docs/`)**
- `PROJECT_STRUCTURE.md` - Complete architecture documentation
- `SETUP_GUIDE.md` - Step-by-step setup guide
- `API_TEST.md` - API testing and examples
- `SERVER_STATUS.md` - Server monitoring guide
- `NAVIGATION.md` - This navigation guide

### **Frontend (`apps/web/`)**
- `app/` - Next.js App Router pages
- `src/components/` - React components
- `src/lib/` - Utility libraries (including responsive system)
- `tailwind.config.js` - Extended Tailwind configuration

### **Backend (`services/api/`)**
- `app/Http/Controllers/` - API controllers
- `app/Models/` - Eloquent models
- `routes/` - API route definitions
- `database/` - Migrations and seeders

### **Infrastructure (`infrastructure/`)**
- `docker/` - Complete Docker environment
- `docker/scripts/` - Startup automation scripts
- `docker/nginx/` - Nginx configurations

## 🔍 **Finding What You Need**

### **Looking for...**

**Setup Instructions?**
→ Start with [SETUP_GUIDE.md](SETUP_GUIDE.md)

**Architecture Details?**
→ Read [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

**API Testing?**
→ Check [API_TEST.md](API_TEST.md)

**Docker Setup?**
→ Go to [infrastructure/docker/README.md](../infrastructure/docker/README.md)

**Responsive Design?**
→ Look at [apps/web/src/lib/responsive.js](../apps/web/src/lib/responsive.js)

**Frontend Components?**
→ Browse [apps/web/src/components/](../apps/web/src/components/)

**Backend API?**
→ Check [services/api/app/Http/Controllers/](../services/api/app/Http/Controllers/)

## 📖 **Reading Order for New Developers**

1. **[README.md](../README.md)** - Get project overview
2. **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Set up your environment
3. **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Understand architecture
4. **[infrastructure/docker/README.md](../infrastructure/docker/README.md)** - Learn Docker setup
5. **[API_TEST.md](API_TEST.md)** - Test the backend
6. Start developing! 🚀

## 🆘 **Need Help?**

1. **Check this navigation guide first**
2. **Review the specific documentation for your task**
3. **Check the Docker logs if having environment issues**
4. **Verify your setup matches the guides**

---

**💡 Tip**: Bookmark this file for quick reference during development!
