'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFilter, FiGrid, FiList, FiStar, FiHeart, FiShoppingCart, FiEye, FiTrendingUp } from 'react-icons/fi'

const ProductShowcaseSection = () => {
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [selectedCategories, setSelectedCategories] = useState([])

  const products = [
    {
      id: 1,
      name: "Premium Cotton T-Shirt",
      category: "Clothing",
      price: 89.99,
      originalPrice: 129.99,
      rating: 4.8,
      reviews: 156,
      image: "👕",
      badge: "Best Seller",
      badgeColor: "bg-red-500",
      isNew: false,
      isSale: true,
      discount: 31,
      colors: ["#000000", "#FFFFFF", "#1E40AF"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 2,
      name: "Designer Denim Jacket",
      category: "Clothing",
      price: 299.99,
      originalPrice: 399.99,
      rating: 4.9,
      reviews: 89,
      image: "🧥",
      badge: "New Arrival",
      badgeColor: "bg-green-500",
      isNew: true,
      isSale: true,
      discount: 25,
      colors: ["#1F2937", "#6B7280"],
      sizes: ["M", "L", "XL"]
    },
    {
      id: 3,
      name: "Premium Leather Bag",
      category: "Accessories",
      price: 599.99,
      originalPrice: 599.99,
      rating: 5.0,
      reviews: 234,
      image: "👜",
      badge: "Premium",
      badgeColor: "bg-purple-500",
      isNew: false,
      isSale: false,
      discount: 0,
      colors: ["#8B4513", "#000000"],
      sizes: ["One Size"]
    },
    {
      id: 4,
      name: "Smart Watch Pro",
      category: "Electronics",
      price: 799.99,
      originalPrice: 999.99,
      rating: 4.7,
      reviews: 312,
      image: "⌚",
      badge: "Limited Edition",
      badgeColor: "bg-yellow-500",
      isNew: false,
      isSale: true,
      discount: 20,
      colors: ["#000000", "#FFFFFF", "#DC2626"],
      sizes: ["42mm", "46mm"]
    },
    {
      id: 5,
      name: "Artisan Coffee Mug",
      category: "Home & Living",
      price: 49.99,
      originalPrice: 49.99,
      rating: 4.6,
      reviews: 78,
      image: "☕",
      badge: "Handcrafted",
      badgeColor: "bg-orange-500",
      isNew: false,
      isSale: false,
      discount: 0,
      colors: ["#F59E0B", "#10B981", "#EF4444"],
      sizes: ["350ml"]
    },
    {
      id: 6,
      name: "Yoga Mat Premium",
      category: "Fitness",
      price: 129.99,
      originalPrice: 179.99,
      rating: 4.8,
      reviews: 203,
      image: "🧘",
      badge: "Eco-Friendly",
      badgeColor: "bg-emerald-500",
      isNew: false,
      isSale: true,
      discount: 28,
      colors: ["#10B981", "#059669", "#047857"],
      sizes: ["Standard", "Extra Long"]
    }
  ]

  const categories = [
    "All Products",
    "Clothing",
    "Accessories", 
    "Electronics",
    "Home & Living",
    "Fitness",
    "Beauty",
    "Books"
  ]

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "newest", label: "Newest First" },
    { value: "popular", label: "Most Popular" }
  ]

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    return matchesCategory && matchesPrice
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'newest':
        return b.isNew - a.isNew
      case 'popular':
        return b.reviews - a.reviews
      default:
        return 0
    }
  })

  return (
    <section id="products" className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-emerald-50 to-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-purple-50 to-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-sm font-semibold rounded-2xl mb-8 shadow-lg">
            <FiTrendingUp className="w-4 h-4 text-yellow-400" />
            <span>Premium Collection</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
            Discover Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 mt-3">Premium Collection</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Explore our carefully curated selection of premium products, each chosen for its exceptional quality, 
            innovative design, and outstanding value. Find your perfect match among our exclusive offerings.
          </p>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 lg:p-8 shadow-xl border border-gray-100 mb-12"
        >
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (category === "All Products") {
                      setSelectedCategories([])
                    } else {
                      setSelectedCategories(prev => 
                        prev.includes(category) 
                          ? prev.filter(c => c !== category)
                          : [...prev, category]
                      )
                    }
                  }}
                  className={`px-4 py-2 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                    (category === "All Products" && selectedCategories.length === 0) || 
                    selectedCategories.includes(category)
                      ? 'bg-gray-900 text-white shadow-lg' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-md hover:shadow-lg'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>

            {/* Sort and View Controls */}
            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 bg-gray-100 border border-gray-200 rounded-2xl text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-300"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <FiFilter className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>

              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-2xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    viewMode === 'grid' 
                      ? 'bg-white text-gray-900 shadow-md' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <FiGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    viewMode === 'list' 
                      ? 'bg-white text-gray-900 shadow-md' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <FiList className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-gray-700">Price Range:</span>
              <div className="flex-1">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
              <span className="text-sm font-semibold text-gray-700">
                ${priceRange[0]} - ${priceRange[1]}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Products Grid/List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={viewMode}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className={viewMode === 'grid' 
                              ? "grid grid-cols-1 sm:grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10"
              : "space-y-6"
            }
          >
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group cursor-pointer ${
                  viewMode === 'list' ? 'bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100' : ''
                }`}
              >
                {viewMode === 'grid' ? (
                  /* Grid View */
                  <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 relative">
                    {/* Product Image */}
                    <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 p-12 flex items-center justify-center">
                      <div className="text-8xl">{product.image}</div>
                      
                      {/* Badge */}
                      {product.badge && (
                        <div className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
                          {product.badge}
                        </div>
                      )}
                      
                      {/* Action Buttons */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                          <FiHeart className="w-5 h-5 text-gray-700" />
                        </button>
                        <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                          <FiEye className="w-5 h-5 text-gray-700" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Product Info */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          {product.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                          <span className="text-xs text-gray-500">({product.reviews})</span>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                      
                      {/* Price */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                        {product.isSale && (
                          <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                        )}
                        {product.discount > 0 && (
                          <span className="text-sm font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                            -{product.discount}%
                          </span>
                        )}
                      </div>
                      
                      {/* Colors and Sizes */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex gap-2">
                          {product.colors.slice(0, 3).map((color, idx) => (
                            <div
                              key={idx}
                              className="w-5 h-5 rounded-full border-2 border-gray-200 cursor-pointer hover:scale-110 transition-transform duration-200"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        <div className="flex gap-1">
                          {product.sizes.slice(0, 3).map((size, idx) => (
                            <span key={idx} className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                              {size}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* Add to Cart Button */}
                      <button className="w-full group inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold rounded-2xl hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                        <FiShoppingCart className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ) : (
                  /* List View */
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-0">
                    {/* Product Image */}
                    <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 p-8 flex items-center justify-center">
                      <div className="text-6xl">{product.image}</div>
                      
                      {/* Badge */}
                      {product.badge && (
                        <div className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
                          {product.badge}
                        </div>
                      )}
                    </div>
                    
                    {/* Product Info */}
                    <div className="lg:col-span-2 p-8 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                          {product.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                          <span className="text-xs text-gray-500">({product.reviews})</span>
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors">
                        {product.name}
                      </h3>
                      
                      {/* Price */}
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                        {product.isSale && (
                          <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                        )}
                        {product.discount > 0 && (
                          <span className="text-sm font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                            -{product.discount}%
                          </span>
                        )}
                      </div>
                      
                      {/* Colors and Sizes */}
                      <div className="flex items-center gap-6 mb-6">
                        <div>
                          <span className="text-sm font-semibold text-gray-700 mb-2 block">Colors:</span>
                          <div className="flex gap-2">
                            {product.colors.map((color, idx) => (
                              <div
                                key={idx}
                                className="w-6 h-6 rounded-full border-2 border-gray-200 cursor-pointer hover:scale-110 transition-transform duration-200"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-gray-700 mb-2 block">Sizes:</span>
                          <div className="flex gap-2">
                            {product.sizes.map((size, idx) => (
                              <span key={idx} className="text-sm font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded cursor-pointer hover:bg-gray-200 transition-colors">
                                {size}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center gap-4">
                        <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold rounded-2xl hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                          <FiShoppingCart className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                          Add to Cart
                        </button>
                        <button className="group inline-flex items-center px-6 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-2xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                          <FiHeart className="mr-2 w-5 h-5" />
                          Wishlist
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-white">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">
              Can&apos;t Find What You&apos;re Looking For?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Our team of experts is here to help you find the perfect product. 
              Contact us for personalized recommendations and exclusive access to new arrivals.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group inline-flex items-center px-10 py-5 bg-white text-gray-900 font-bold text-lg rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Contact Expert
                <FiTrendingUp className="ml-3 w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              </button>
              <button className="group inline-flex items-center px-10 py-5 border-2 border-white text-white font-bold text-lg rounded-2xl hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                View All Products
                <FiGrid className="ml-3 w-6 h-6" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProductShowcaseSection


