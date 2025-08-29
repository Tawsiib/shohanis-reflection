'use client'

import { motion } from 'framer-motion'
import { FiArrowRight, FiStar, FiTrendingUp, FiGift, FiClock, FiAward, FiShoppingBag, FiHeart, FiEye, FiShield, FiTruck, FiPercent, FiCheckCircle } from 'react-icons/fi'
import { useResponsive } from '../lib/responsive'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const Categories = () => {
  const [mounted, setMounted] = useState(false)
  const { currentBreakpoint, getSpacing, getTypography } = useResponsive()

  // Fix hydration error by ensuring component is mounted
  useEffect(() => {
    setMounted(true)
  }, [])

  // Enhanced categories with better brand information
  const categories = [
    {
      id: 'skincare',
      name: 'Skincare',
      icon: '🧴',
      description: 'Premium Korean & Japanese skincare, luxury Western brands, and innovative treatments',
      color: 'from-rose-400 to-pink-500',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      products: '200+ Products',
      trending: true,
      rating: '4.8',
      reviews: '1,200+ Reviews',
      discount: 'Save 20%',
      shipping: 'Free Shipping',
      featured: 'New Collection',
      featuredProducts: [
        { name: 'Korean Essence', price: '$39.99', rating: '4.5', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop&crop=center' },
        { name: 'Japanese Serum', price: '$49.99', rating: '4.7', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop&crop=center' },
        { name: 'Luxury Cream', price: '$59.99', rating: '4.6', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop&crop=center' },
      ],
      benefits: [
        'Premium Korean & Japanese ingredients',
        'Anti-aging and brightening effects',
        'Gentle on sensitive skin',
        'Long-lasting hydration',
      ],
      features: ['Cruelty-Free', 'Vegan', 'Organic', 'Dermatologist Tested'],
      popularBrands: [
        { name: 'COSRX', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center', featured: true },
        { name: 'Hada Labo', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=60&h=60&fit=crop&crop=center', featured: true },
        { name: 'Innisfree', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center', featured: false },
        { name: 'Shiseido', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=60&h=60&fit=crop&crop=center', featured: true }
      ]
    },
    {
      id: 'beauty',
      name: 'Beauty',
      icon: '💄',
      description: 'Asian beauty trends, luxury makeup, fragrances, and beauty tools',
      color: 'from-purple-400 to-indigo-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      products: '300+ Products',
      trending: false,
      rating: '4.6',
      reviews: '800+ Reviews',
      discount: 'Save 15%',
      shipping: 'Free Shipping',
      featured: 'Limited Edition',
      featuredProducts: [
        { name: 'Korean Foundation', price: '$29.99', rating: '4.8', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop&crop=center' },
        { name: 'Japanese Blush', price: '$19.99', rating: '4.5', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop&crop=center' },
        { name: 'Luxury Lipstick', price: '$34.99', rating: '4.7', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop&crop=center' },
      ],
      benefits: [
        'High-quality Asian makeup',
        'Natural and long-wearing formulas',
        'Versatile and easy to use',
        'Wide range of shades',
      ],
      features: ['Long-Lasting', 'Waterproof', 'Hypoallergenic', 'Fragrance-Free'],
      popularBrands: [
        { name: 'Etude House', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=60&h=60&fit=crop&crop=center', featured: true },
        { name: '3CE', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center', featured: true },
        { name: 'Canmake', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=60&h=60&fit=crop&crop=center', featured: false },
        { name: 'Peripera', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center', featured: true }
      ]
    },
    {
      id: 'fashion',
      name: 'Fashion',
      icon: '👗',
      description: 'Asian fashion trends, luxury accessories, and contemporary style',
      color: 'from-blue-400 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      products: '400+ Products',
      trending: true,
      rating: '4.9',
      reviews: '1,500+ Reviews',
      discount: 'Save 25%',
      shipping: 'Free Shipping',
      featured: 'Exclusive Collection',
      featuredProducts: [
        { name: 'Korean Dress', price: '$69.99', rating: '4.7', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop&crop=center' },
        { name: 'Japanese Kimono', price: '$59.99', rating: '4.8', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop&crop=center' },
        { name: 'Luxury Scarf', price: '$29.99', rating: '4.6', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop&crop=center' },
      ],
      benefits: [
        'Authentic Asian fashion',
        'High-end luxury accessories',
        'Contemporary and timeless designs',
        'Perfect for any occasion',
      ],
      features: ['Premium Materials', 'Handcrafted', 'Sustainable', 'Limited Edition'],
      popularBrands: [
        { name: 'Uniqlo', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center', featured: true },
        { name: 'Muji', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=60&h=60&fit=crop&crop=center', featured: true },
        { name: 'Comme des Garçons', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center', featured: false },
        { name: 'Issey Miyake', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=60&h=60&fit=crop&crop=center', featured: true }
      ]
    },
    {
      id: 'lifestyle',
      name: 'Lifestyle',
      icon: '🌟',
      description: 'Asian wellness, home decor, and lifestyle products',
      color: 'from-emerald-400 to-teal-500',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      products: '250+ Products',
      trending: false,
      rating: '4.7',
      reviews: '1,000+ Reviews',
      discount: 'Save 10%',
      shipping: 'Free Shipping',
      featured: 'Wellness Collection',
      featuredProducts: [
        { name: 'Korean Tea', price: '$19.99', rating: '4.6', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop&crop=center' },
        { name: 'Japanese Incense', price: '$24.99', rating: '4.8', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop&crop=center' },
        { name: 'Luxury Candles', price: '$39.99', rating: '4.7', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center' },
      ],
      benefits: [
        'Authentic Asian wellness',
        'High-quality home decor',
        'Relaxing and calming products',
        'Perfect for relaxation',
      ],
      features: ['Natural Ingredients', 'Eco-Friendly', 'Handmade', 'Traditional'],
      popularBrands: [
        { name: 'Muji', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=60&h=60&fit=crop&crop=center', featured: true },
        { name: 'Daiso', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center', featured: false },
        { name: 'Loft', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=60&h=60&fit=crop&crop=center', featured: true },
        { name: 'Tokyu Hands', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=60&h=60&fit=crop&crop=center', featured: false }
      ]
    }
  ]

  // Grid configuration for each breakpoint
  const gridConfig = {
    xs: 'grid-cols-1',
    sm: 'grid-cols-2',
    md: 'grid-cols-3',
    lg: 'grid-cols-4',
    xl: 'grid-cols-4',
    '2xl': 'grid-cols-4',
    '3xl': 'grid-cols-4'
  }

  const gridClass = mounted ? (gridConfig[currentBreakpoint] || gridConfig.xs) : gridConfig.xs

  // Don't render until mounted to prevent hydration error
  if (!mounted) {
    return (
      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <div className="container-custom">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded-lg w-48 mx-auto mb-4"></div>
              <div className="h-12 bg-gray-200 rounded-lg w-96 mx-auto mb-6"></div>
              <div className="h-6 bg-gray-200 rounded-lg w-80 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={`relative overflow-hidden bg-white ${getSpacing('section')}`}>
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-rose-50 to-pink-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

              <div className="relative z-10 container-custom">
        {/* Enhanced Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-semibold rounded-2xl mb-8 shadow-lg">
            <FiStar className="w-4 h-4 text-yellow-300" />
            <span>Shop by Category</span>
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>

          <h2 className={`font-bold text-gray-900 mb-6 leading-tight ${getTypography('h2')}`}>
            Discover Our Premium
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 mt-2">
              Asian Beauty & Lifestyle
            </span>
          </h2>
          <p className={`text-gray-600 max-w-3xl mx-auto leading-relaxed ${getTypography('body')}`}>
            Explore our carefully curated collections featuring the best of Korean beauty (K-Beauty), Japanese aesthetics (J-Beauty), 
            and luxury Western brands. Each category is designed to bring you authentic Asian beauty trends and premium lifestyle products.
          </p>
        </motion.div>

        {/* Enhanced Categories Grid with Compact Design */}
                    <div className={`grid ${gridClass} gap-4 sm:gap-6`}>
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className={`${category.bgColor} rounded-3xl p-6 lg:p-8 h-full transition-all duration-500 group-hover:shadow-2xl border ${category.borderColor} group-hover:border-transparent relative overflow-hidden flex flex-col min-h-[600px]`}>
                {/* Enhanced Background Pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-4 left-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-8 left-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-12 left-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute top-4 right-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-8 right-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-12 right-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-12 left-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute bottom-4 right-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-8 right-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-12 right-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                </div>

                {/* Category Header - Compact Design */}
                <div className="relative z-10 mb-6 flex-shrink-0">
                  <div className="flex items-start justify-between mb-6">
                    {/* Enhanced Category Icon - Compact Size */}
                    <div className={`w-20 h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 bg-gradient-to-r ${category.color} rounded-3xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                      <span className="text-4xl lg:text-5xl xl:text-6xl">{category.icon}</span>
                    </div>

                    {/* Category Badges - Compact */}
                    <div className="flex flex-col items-end gap-2 min-h-[70px] justify-start">
                      {category.trending ? (
                        <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-semibold rounded-full shadow-lg">
                          <FiTrendingUp className="w-3 h-3" />
                          <span>Trending</span>
                        </div>
                      ) : (
                        <div className="h-6"></div>
                      )}
                      <div className={`px-3 py-1 bg-gradient-to-r ${category.color} text-white text-xs font-semibold rounded-full shadow-lg`}>
                        {category.featured}
                      </div>
                    </div>
                  </div>

                  {/* Category Title and Description - Compact */}
                  <div className="mb-6 min-h-[70px]">
                    <h3 className={`font-bold text-gray-900 mb-3 ${getTypography('h3')}`}>
                      {category.name}
                    </h3>
                    <p className={`text-gray-600 leading-relaxed text-sm ${getTypography('body')}`}>
                      {category.description}
                    </p>
                  </div>

                  {/* Enhanced Category Stats - Compact */}
                  <div className="flex items-center justify-between mb-6 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 h-16">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <FiStar className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-semibold text-gray-700">{category.rating}</span>
                        <span className="text-xs text-gray-500">({category.reviews})</span>
                      </div>
                      <div className="flex items-center gap-1 text-green-600">
                        <FiGift className="w-4 h-4" />
                        <span className="text-sm font-semibold">{category.discount}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-blue-600">
                      <FiTruck className="w-4 h-4" />
                      <span className="text-xs font-semibold">{category.shipping}</span>
                    </div>
                  </div>
                </div>

                {/* NEW: Enhanced Popular Brands Section - Compact */}
                <div className="relative z-10 mb-6 flex-shrink-0">
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FiShield className="w-4 h-4 text-amber-500" />
                    Popular Brands
                  </h4>
                  <div className="grid grid-cols-2 gap-3 min-h-[80px]">
                    {category.popularBrands.map((brand, idx) => (
                      <div key={idx} className={`flex items-center gap-2 p-2 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200 hover:bg-white transition-all duration-300 ${brand.featured ? 'ring-1 ring-amber-400' : ''}`}>
                        <Image 
                          src={brand.logo} 
                          alt={brand.name}
                          width={48}
                          height={48}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-800 truncate">{brand.name}</p>
                          {brand.featured && (
                            <div className="flex items-center gap-1 mt-1">
                              <FiCheckCircle className="w-2 h-2 text-amber-500" />
                              <span className="text-xs text-amber-600 font-medium">Featured</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Featured Products Section - Compact */}
                <div className="relative z-10 mb-6 flex-shrink-0">
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FiAward className="w-4 h-4 text-amber-500" />
                    Featured Products
                  </h4>
                  <div className="grid grid-cols-1 gap-3 min-h-[120px]">
                    {category.featuredProducts.map((product, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-white/80 backdrop-blur-sm rounded-lg hover:bg-white transition-all duration-300 group-hover:shadow-lg">
                        <Image 
                          src={product.image} 
                          alt={product.name}
                          width={48}
                          height={48}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-800 truncate mb-1">{product.name}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-rose-600">{product.price}</span>
                            <div className="flex items-center gap-1">
                              <FiStar className="w-2 h-2 text-yellow-500 fill-current" />
                              <span className="text-xs text-gray-600">{product.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits Section - Compact */}
                <div className="relative z-10 mb-6 flex-shrink-0">
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FiStar className="w-4 h-4 text-amber-500" />
                    Key Benefits
                  </h4>
                  <div className="grid grid-cols-2 gap-2 min-h-[60px]">
                    {category.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 bg-white/60 backdrop-blur-sm rounded-lg">
                        <div className={`w-2 h-2 bg-gradient-to-r ${category.color} rounded-full`}></div>
                        <span className="text-xs text-gray-700 font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* NEW: Enhanced Features Section - Compact */}
                <div className="relative z-10 mb-6 flex-shrink-0">
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FiPercent className="w-4 h-4 text-amber-500" />
                    Features
                  </h4>
                  <div className="flex flex-wrap gap-2 min-h-[40px]">
                    {category.features.map((feature, idx) => (
                      <span key={idx} className="px-2 py-1 bg-white/60 backdrop-blur-sm rounded-lg text-xs font-medium text-gray-600 border border-gray-200">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Category Footer - Compact and Flex Grow */}
                <div className="relative z-10 mt-auto">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-500">
                      {category.products}
                    </span>
                    <div className="flex items-center gap-1 text-rose-600">
                      <FiClock className="w-4 h-4" />
                      <span className="text-xs font-semibold">Fast Delivery</span>
                    </div>
                  </div>

                  {/* Enhanced Action Buttons - Compact */}
                  <div className="flex items-center gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-xl hover:from-rose-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl group-hover:scale-105">
                      <span>Explore {category.name}</span>
                      <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                    
                    {/* Quick Action Buttons - Compact */}
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <button className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-md hover:bg-white transition-colors hover:scale-110">
                        <FiHeart className="w-4 h-4 text-rose-500" />
                      </button>
                      <button className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-md hover:bg-white transition-colors hover:scale-110">
                        <FiEye className="w-4 h-4 text-blue-500" />
                      </button>
                      <button className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-md hover:bg-white transition-colors hover:scale-110">
                        <FiShoppingBag className="w-4 h-4 text-green-500" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Enhanced Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Bottom CTA - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
            {/* Simple Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full"></div>
              <div className="absolute top-8 left-8 w-1 h-1 bg-white rounded-full"></div>
              <div className="absolute top-12 left-12 w-2 h-2 bg-white rounded-full"></div>
              
              <div className="absolute top-4 right-4 w-2 h-2 bg-white rounded-full"></div>
              <div className="absolute top-8 right-8 w-1 h-1 bg-white rounded-full"></div>
              <div className="absolute top-12 right-12 w-2 h-2 bg-white rounded-full"></div>
              
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-white rounded-full"></div>
              <div className="absolute bottom-8 left-8 w-1 h-1 bg-white rounded-full"></div>
              <div className="absolute bottom-12 left-12 w-2 h-2 bg-white rounded-full"></div>
              
              <div className="absolute bottom-4 right-4 w-2 h-2 bg-white rounded-full"></div>
              <div className="absolute bottom-8 right-8 w-1 h-1 bg-white rounded-full"></div>
              <div className="absolute bottom-12 right-12 w-2 h-2 bg-white rounded-full"></div>
            </div>
            
            <div className="relative z-10">
              <h3 className={`font-bold mb-6 ${getTypography('h3')}`}>
                New to Asian Beauty?
              </h3>
              <p className={`text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed ${getTypography('body')}`}>
                Our beauty experts are here to help you discover the perfect K-Beauty and J-Beauty products for your skin type. 
                Get personalized recommendations and learn about the latest Asian beauty trends.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-2xl hover:from-rose-600 hover:to-pink-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                  Get Beauty Consultation
                  <FiArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                <button className="group inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Learn About K-Beauty
                  <FiArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Categories
