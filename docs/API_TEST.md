# API Test Guide

## 🚀 Testing Our FCommerce API

Both servers are now running:
- **Frontend**: http://localhost:3000 (Next.js)
- **Backend**: http://localhost:8000 (Laravel)

## 📋 Test Credentials

### Users Created
- **Admin**: admin@fcommerce.com / password123
- **User 1**: john@example.com / password123
- **User 2**: jane@example.com / password123

## 🌐 API Endpoints to Test

### 1. Test Categories API
```bash
curl http://localhost:8000/api/categories
```
**Expected**: List of 6 categories (Electronics, Fashion, Home & Garden, etc.)

### 2. Test Products API
```bash
curl http://localhost:8000/api/products
```
**Expected**: List of 7 products with details

### 3. Test User Registration
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### 4. Test User Login
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@fcommerce.com","password":"password123"}'
```

## 🎯 What to Test

### Frontend (http://localhost:3000)
1. **Homepage** - Should display all components
2. **Responsive Design** - Test on different screen sizes
3. **Navigation** - Header, mobile menu, footer
4. **Components** - Hero, categories, products, about section

### Backend (http://localhost:8000)
1. **API Endpoints** - All routes should return data
2. **Database** - Sample data should be visible
3. **Authentication** - Login/register should work
4. **CORS** - Frontend should be able to call backend

## 🔧 Quick Test Commands

### Test Categories
```bash
curl http://localhost:8000/api/categories | jq
```

### Test Products
```bash
curl http://localhost:8000/api/products | jq
```

### Test Database Connection
```bash
php artisan tinker
>>> App\Models\Category::count()
>>> App\Models\Product::count()
>>> App\Models\User::count()
```

## 📱 Mobile Testing

1. **Open DevTools** (F12)
2. **Toggle Device Toolbar** (Ctrl+Shift+M)
3. **Test different devices**:
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - Desktop (1024px+)

## 🎨 Expected Results

### Categories (6 items)
- Electronics 📱
- Fashion 👗
- Home & Garden 🏠
- Sports & Outdoors ⚽
- Books & Media 📚
- Health & Beauty 💄

### Products (7 items)
- Wireless Bluetooth Headphones 🎧
- Smart Fitness Watch ⌚
- Designer T-Shirt 👕
- Garden Tool Set 🌱
- Yoga Mat Premium 🧘
- Bestseller Novel 📖
- Organic Face Cream 🧴

## 🚨 Troubleshooting

### If Frontend Won't Load
1. Check if Next.js is running: `npm run dev`
2. Check port 3000 isn't in use
3. Clear `.next` folder and restart

### If Backend Won't Load
1. Check if Laravel is running: `php artisan serve`
2. Check port 8000 isn't in use
3. Verify database connection
4. Check `.env` configuration

### If API Returns Errors
1. Check database migrations: `php artisan migrate:status`
2. Check database seeders: `php artisan db:seed`
3. Check Laravel logs: `storage/logs/laravel.log`

## ✅ Success Criteria

- [ ] Frontend loads at http://localhost:3000
- [ ] Backend loads at http://localhost:8000
- [ ] Categories API returns 6 categories
- [ ] Products API returns 7 products
- [ ] Registration API works
- [ ] Login API works
- [ ] Frontend is responsive on all devices
- [ ] All components display correctly

---

**Ready to test! 🚀**
