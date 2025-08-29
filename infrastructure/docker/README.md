# FCommerce Docker Environment

This directory contains the complete Docker setup for the FCommerce platform, supporting both development and production environments with full responsive design across all breakpoints (360p, 480p, 720p, 1080p, 1440p).

## 🏗️ Architecture Overview

```
FCommerce Docker Stack
├── Frontend (Next.js) - Port 3000
├── Backend API (Laravel) - Port 8000
├── MySQL Database - Port 3306
├── Redis Cache - Port 6379
├── Nginx Reverse Proxy - Port 80/443 (Production)
├── MailHog (Development) - Port 8025
└── Adminer (Development) - Port 8080
```

## 🚀 Quick Start

### Prerequisites
- Docker Desktop installed and running
- Docker Compose v2.0+
- At least 4GB RAM available for Docker
- Git Bash (for Windows users)

### Development Environment
```bash
# Navigate to docker directory
cd infrastructure/docker

# Start development environment
./scripts/dev.sh

# Or manually with Docker Compose
docker-compose --profile development up --build -d
```

### Production Environment
```bash
# Navigate to docker directory
cd infrastructure/docker

# Start production environment
./scripts/prod.sh

# Or manually with Docker Compose
docker-compose --profile production up --build -d
```

## 📱 Responsive Design System

The Docker environment is configured to support all modern responsive breakpoints:

| Breakpoint | Device Type | Container Width | Use Case |
|------------|-------------|-----------------|----------|
| 360p (xs) | Small Mobile | 360px | Small phones, smartwatches |
| 480p (sm) | Large Mobile | 480px | Large phones, small tablets |
| 720p (md) | Tablet | 720px | Tablets, small laptops |
| 1080p (lg) | Desktop | 1080px | Standard desktops, laptops |
| 1440p (xl) | Large Desktop | 1440px | Large monitors, 4K displays |
| 1920p (2xl) | Ultra-wide | 1920px | Ultra-wide monitors, TVs |

### Responsive Features
- **Mobile-First Design**: All components start with 360p layout
- **Progressive Enhancement**: Features and layouts enhance as screen size increases
- **Touch-Friendly**: Optimized for touch interactions on mobile devices
- **Performance Optimized**: Images and assets scale appropriately for each breakpoint

## 🔧 Service Configuration

### Frontend (Next.js)
- **Development**: Hot reload with volume mounting
- **Production**: Optimized build with Nginx serving
- **Responsive**: Built-in responsive design system
- **Port**: 3000

### Backend (Laravel)
- **PHP 8.2**: Latest stable PHP version
- **Extensions**: All required Laravel extensions
- **Redis**: Session and cache storage
- **Queue Workers**: Background job processing
- **Port**: 8000

### Database (MySQL 8.0)
- **Version**: Latest MySQL 8.0
- **Persistence**: Data stored in Docker volumes
- **Performance**: Optimized for e-commerce workloads
- **Port**: 3306

### Cache (Redis 7)
- **Version**: Latest Redis 7 Alpine
- **Use Cases**: Sessions, caching, queues
- **Performance**: In-memory storage for speed
- **Port**: 6379

### Reverse Proxy (Nginx)
- **SSL/TLS**: Automatic HTTPS with self-signed certs
- **Rate Limiting**: API protection and DDoS prevention
- **Gzip**: Compression for better performance
- **Security**: Security headers and access controls
- **Ports**: 80 (HTTP), 443 (HTTPS)

## 🛠️ Development Tools

### MailHog
- **Purpose**: Email testing and development
- **Port**: 8025 (Web UI), 1025 (SMTP)
- **Use Case**: Test email functionality without sending real emails

### Adminer
- **Purpose**: Database management interface
- **Port**: 8080
- **Features**: SQL queries, table management, data export

## 📊 Environment Profiles

### Development Profile
```bash
docker-compose --profile development up
```
**Services**: Frontend, Backend, MySQL, Redis, MailHog, Adminer

**Features**:
- Hot reload for frontend and backend
- Development debugging enabled
- Email testing with MailHog
- Database management with Adminer
- Volume mounting for live code changes

### Production Profile
```bash
docker-compose --profile production up
```
**Services**: Frontend-prod, Backend, MySQL, Redis, Nginx, Queue Workers, Scheduler

**Features**:
- Optimized production builds
- SSL/TLS encryption
- Load balancing and reverse proxy
- Background job processing
- Automated scheduling
- Performance monitoring

## 🔒 Security Features

### Rate Limiting
- **API**: 10 requests/second with burst allowance
- **Login**: 5 requests/minute for security
- **General**: 30 requests/second for static content

### Security Headers
- X-Frame-Options: SAMEORIGIN
- X-XSS-Protection: 1; mode=block
- X-Content-Type-Options: nosniff
- Referrer-Policy: no-referrer-when-downgrade
- Content-Security-Policy: Comprehensive CSP rules
- Strict-Transport-Security: HSTS for HTTPS

### Access Control
- Hidden sensitive files (.env, .htaccess)
- Protected storage directories
- Secure database connections
- Redis authentication

## 📈 Performance Optimization

### Frontend
- **Image Optimization**: Responsive images for all breakpoints
- **Code Splitting**: Automatic route-based code splitting
- **Caching**: Static asset caching with long TTL
- **Gzip**: Compression for all text-based assets

### Backend
- **OPcache**: PHP bytecode caching
- **Redis**: Session and cache storage
- **Queue Workers**: Asynchronous job processing
- **Database**: Optimized MySQL configuration

### Infrastructure
- **Nginx**: High-performance reverse proxy
- **Docker**: Containerized services for scalability
- **Volumes**: Persistent data storage
- **Networks**: Isolated service communication

## 🚦 Health Monitoring

### Health Checks
- **Frontend**: `/health` endpoint
- **Backend**: `/health` endpoint
- **Database**: Connection monitoring
- **Redis**: Cache availability

### Logging
- **Application Logs**: Laravel and Next.js logs
- **Access Logs**: Nginx request logging
- **Error Logs**: Error tracking and debugging
- **Performance Logs**: Response time monitoring

## 🔄 Maintenance

### Regular Tasks
```bash
# Update images
docker-compose pull

# Rebuild services
docker-compose --profile development up --build

# View logs
docker-compose logs -f [service-name]

# Access containers
docker-compose exec [service-name] bash

# Database backup
docker-compose exec mysql mysqldump -u root -p fcommerce_db > backup.sql
```

### Troubleshooting
```bash
# Check service status
docker-compose ps

# View service logs
docker-compose logs [service-name]

# Restart specific service
docker-compose restart [service-name]

# Clean up containers
docker-compose down
docker system prune -f
```

## 🌐 Network Configuration

### Port Mapping
| Service | Internal Port | External Port | Protocol |
|---------|---------------|---------------|----------|
| Frontend | 3000 | 3000 | HTTP |
| Backend | 8000 | 8000 | HTTP |
| MySQL | 3306 | 3306 | TCP |
| Redis | 6379 | 6379 | TCP |
| Nginx | 80, 443 | 80, 443 | HTTP/HTTPS |
| MailHog | 8025, 1025 | 8025, 1025 | HTTP/SMTP |
| Adminer | 8080 | 8080 | HTTP |

### Internal Communication
- **Frontend ↔ Backend**: HTTP API calls
- **Backend ↔ Database**: MySQL connections
- **Backend ↔ Redis**: Cache and session storage
- **Nginx ↔ Services**: Reverse proxy routing

## 📝 Environment Variables

### Frontend (.env)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Backend (.env)
```env
APP_ENV=local
APP_DEBUG=true
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=fcommerce_db
DB_USERNAME=fcommerce_user
DB_PASSWORD=fcommerce_password
REDIS_HOST=redis
REDIS_PORT=6379
```

## 🎯 Best Practices

### Development
1. **Use Development Profile**: Always use development profile for local development
2. **Volume Mounting**: Code changes are reflected immediately
3. **Hot Reload**: Frontend and backend support hot reloading
4. **Debug Mode**: Full error reporting and debugging enabled

### Production
1. **Use Production Profile**: Switch to production profile for deployment
2. **SSL/TLS**: Always use HTTPS in production
3. **Monitoring**: Enable health checks and logging
4. **Backup**: Regular database and file backups
5. **Updates**: Keep Docker images updated for security

### Responsive Design
1. **Mobile-First**: Start with 360p design and enhance upward
2. **Breakpoint Testing**: Test on all supported breakpoints
3. **Performance**: Optimize images and assets for each breakpoint
4. **Accessibility**: Ensure touch-friendly interfaces on mobile

## 🆘 Support

### Common Issues
- **Port Conflicts**: Ensure ports are not used by other services
- **Permission Errors**: Check Docker volume permissions
- **Memory Issues**: Increase Docker memory allocation
- **Network Issues**: Verify Docker network configuration

### Getting Help
1. Check service logs: `docker-compose logs [service-name]`
2. Verify service status: `docker-compose ps`
3. Check Docker resources: Docker Desktop resource usage
4. Review this documentation for configuration details

---

**Note**: This Docker environment is designed for development and testing. For production deployment, consider using a managed container service like AWS ECS, Google Cloud Run, or Azure Container Instances.
