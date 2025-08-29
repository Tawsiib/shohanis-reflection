# FCommerce Setup Guide

## 🚀 Project Overview

FCommerce is a modern, mobile-first e-commerce web application built with:
- **Frontend**: Next.js 14.2.5 (Latest) with Tailwind CSS
- **Backend**: Laravel 12.3.1 (Latest) with MySQL
- **Design**: Mobile-first responsive design for all breakpoints
- **Brand**: Shohanis Reflection

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### Required Software
- **Node.js** 18+ (Latest LTS recommended)
- **PHP** 8.1+ (Latest recommended)
- **MySQL** 8.0+ (via XAMPP or standalone)
- **Composer** (Latest version)
- **Git** (for version control)

### System Requirements
- **RAM**: Minimum 4GB, Recommended 8GB+
- **Storage**: At least 2GB free space
- **OS**: Windows 10/11, macOS, or Linux

## 🛠️ Installation Steps

### 1. Clone the Repository
```bash
git clone <repository-url>
cd FCommerce
```

### 2. Frontend Setup (Next.js)

#### Navigate to Frontend Directory
```bash
cd frontend
```

#### Install Dependencies
```bash
npm install
```

#### Start Development Server
```bash
npm run dev
```

The frontend will be available at: **http://localhost:3000**

### 3. Backend Setup (Laravel)

#### Navigate to Backend Directory
```bash
cd backend
```

#### Install Dependencies
```bash
composer install
```

#### Environment Configuration
The `.env` file is already configured with:
- Database: MySQL (`fcommerce_db`)
- App URL: `http://localhost:8000`
- Frontend URL: `http://localhost:3000`

#### Database Setup
1. Ensure MySQL is running
2. Create database (if not exists):
   ```bash
   C:\xampp\mysql\bin\mysql.exe -u root -e "CREATE DATABASE IF NOT EXISTS fcommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
   ```

#### Run Migrations
```bash
php artisan migrate
```

#### Start Laravel Server
```bash
php artisan serve
```

The backend will be available at: **http://localhost:8000**

## 🗄️ Database Structure

### Tables Created
- `users` - User authentication and profiles
- `categories` - Product categories
- `products` - Product information
- `orders` - Customer orders
- `order_items` - Individual order items
- `personal_access_tokens` - API authentication
- `permissions` - Role-based access control

## 🔧 Configuration Files

### Frontend Configuration
- `next.config.js` - Next.js configuration with API proxy
- `tailwind.config.js` - Tailwind CSS with custom theme
- `package.json` - Latest dependencies (no deprecated versions)

### Backend Configuration
- `.env` - Environment variables and database config
- `composer.json` - PHP dependencies with latest versions
- `config/` - Laravel configuration files

## 🚀 Available Scripts

### Frontend (Next.js)
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Backend (Laravel)
```bash
php artisan serve           # Start development server
php artisan migrate         # Run database migrations
php artisan migrate:reset   # Reset database
php artisan db:seed         # Run database seeders
php artisan route:list      # List all routes
```

## 🌐 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout (protected)
- `GET /api/user` - Get user profile (protected)

### Categories
- `GET /api/categories` - List all categories
- `GET /api/categories/{id}` - Get specific category

### Products
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get specific product
- `POST /api/products` - Create product (protected)
- `PUT /api/products/{id}` - Update product (protected)
- `DELETE /api/products/{id}` - Delete product (protected)

## 🎨 Frontend Features

### Components
- **Header** - Navigation with mobile menu
- **Hero** - Landing section with call-to-action
- **Categories** - Product category showcase
- **Featured Products** - Product grid with hover effects
- **About Section** - Company information
- **Footer** - Links and contact information
- **Mobile Menu** - Responsive mobile navigation

### Design Features
- **Mobile-First** - Responsive design for all devices
- **Modern UI** - Clean, professional interface
- **Animations** - Smooth transitions with Framer Motion
- **Custom Theme** - Branded color scheme
- **Typography** - Google Fonts (Inter + Poins)

## 🔒 Security Features

### Backend Security
- **Laravel Sanctum** - API authentication
- **Spatie Permission** - Role-based access control
- **CORS Configuration** - Cross-origin resource sharing
- **Input Validation** - Request validation and sanitization
- **SQL Injection Protection** - Eloquent ORM

### Frontend Security
- **HTTPS Ready** - Secure communication
- **Input Sanitization** - Form validation
- **XSS Protection** - React built-in protection

## 📱 Responsive Breakpoints

### Tailwind CSS Breakpoints
- `xs`: 475px (Mobile)
- `sm`: 640px (Small mobile)
- `md`: 768px (Tablet)
- `lg`: 1024px (Desktop)
- `xl`: 1280px (Large desktop)
- `2xl`: 1536px (Extra large)

## 🚀 Performance Features

### Frontend Optimization
- **Next.js 14** - App Router and optimizations
- **Image Optimization** - Next.js Image component
- **Code Splitting** - Automatic route-based splitting
- **Lazy Loading** - Component and image lazy loading

### Backend Optimization
- **Laravel 12** - Latest performance improvements
- **Database Indexing** - Optimized queries
- **Caching** - Redis/Memcached ready
- **Queue System** - Background job processing

## 🧪 Testing

### Frontend Testing
```bash
npm run test        # Run tests
npm run test:watch  # Watch mode
npm run test:coverage # Coverage report
```

### Backend Testing
```bash
php artisan test           # Run tests
php artisan test --coverage # Coverage report
```

## 📦 Deployment

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or any static hosting
3. Configure environment variables

### Backend Deployment
1. Set production environment variables
2. Run `composer install --optimize-autoloader --no-dev`
3. Deploy to Laravel Forge, DigitalOcean, or VPS
4. Configure web server (Apache/Nginx)

## 🔧 Troubleshooting

### Common Issues

#### Frontend Issues
- **Port 3000 in use**: Change port in `package.json` scripts
- **Build errors**: Clear `.next` folder and reinstall dependencies
- **Tailwind not working**: Ensure PostCSS is configured

#### Backend Issues
- **Database connection**: Check MySQL service and credentials
- **Migration errors**: Ensure database exists and user has permissions
- **Port 8000 in use**: Change port in `php artisan serve --port=8001`

### Performance Issues
- **Slow loading**: Check database indexes and queries
- **Memory issues**: Increase PHP memory limit in `php.ini`
- **Cache issues**: Clear Laravel cache with `php artisan cache:clear`

## 📚 Additional Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Laravel Documentation](https://laravel.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Community
- [Next.js GitHub](https://github.com/vercel/next.js)
- [Laravel GitHub](https://github.com/laravel/laravel)
- [Tailwind CSS GitHub](https://github.com/tailwindlabs/tailwindcss)

## 🎯 Next Steps

1. **Customize Content** - Update text, images, and branding
2. **Add Products** - Create product database and images
3. **Payment Integration** - Integrate Stripe or PayPal
4. **Email System** - Set up transactional emails
5. **Analytics** - Add Google Analytics or similar
6. **SEO Optimization** - Meta tags and structured data
7. **Testing** - Comprehensive testing across devices
8. **Deployment** - Deploy to production environment

## 📞 Support

For technical support or questions:
- **Email**: info@fcommerce.com
- **Documentation**: Check this guide and official docs
- **Issues**: Create GitHub issue for bugs

---

**Built with ❤️ by Shohanis Reflection**

*Last updated: August 2024*
