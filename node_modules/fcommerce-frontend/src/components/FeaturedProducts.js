'use client'

import { motion } from 'framer-motion'
import { FiHeart, FiStar, FiShoppingBag, FiEye, FiTrendingUp, FiClock, FiTag, FiShield, FiAward } from 'react-icons/fi'
import { useResponsive } from '../lib/responsive'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const FeaturedProducts = () => {
  const [mounted, setMounted] = useState(false)
  const { currentBreakpoint } = useResponsive()

  // Fix hydration error by ensuring component is mounted
  useEffect(() => {
    setMounted(true)
  }, [])

  // Enhanced responsive sizing for different breakpoints
  const getResponsiveSizing = () => {
    switch(currentBreakpoint) {
      case 'xs': return {
        titleSize: 'text-lg sm:text-xl',
        subtitleSize: 'text-xs',
        sectionPadding: 'py-6 sm:py-10',
        containerPadding: 'px-1 sm:px-2',
        gridCols: 'grid-cols-1',
        gap: 'gap-4 sm:gap-6',
        cardPadding: 'p-3 sm:p-4',
        badgeSize: 'text-xs',
        productNameSize: 'text-xs',
        priceSize: 'text-sm sm:text-base',
        buttonSize: 'text-xs px-3 py-1.5'
      }
      case 'sm': return {
        titleSize: 'text-xl sm:text-2xl',
        subtitleSize: 'text-xs sm:text-sm',
        sectionPadding: 'py-10 sm:py-14',
        containerPadding: 'px-2 sm:px-3',
        gridCols: 'grid-cols-1 sm:grid-cols-2',
        gap: 'gap-6 sm:gap-8',
        cardPadding: 'p-4 sm:p-5',
        badgeSize: 'text-xs',
        productNameSize: 'text-xs sm:text-sm',
        priceSize: 'text-sm sm:text-lg',
        buttonSize: 'text-sm px-4 py-2'
      }
      case 'md': return {
        titleSize: 'text-2xl sm:text-3xl sm:text-4xl',
        subtitleSize: 'text-sm sm:text-base',
        sectionPadding: 'py-14 sm:py-18',
        containerPadding: 'px-3 sm:px-4',
        gridCols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
        gap: 'gap-8 sm:gap-10',
        cardPadding: 'p-5 sm:p-6',
        badgeSize: 'text-xs sm:text-sm',
        productNameSize: 'text-sm sm:text-base',
        priceSize: 'text-base sm:text-lg',
        buttonSize: 'text-sm px-5 py-2.5'
      }
      case 'lg': return {
        titleSize: 'text-2xl sm:text-3xl xl:text-4xl',
        subtitleSize: 'text-sm sm:text-base',
        sectionPadding: 'py-18 sm:py-22',
        containerPadding: 'px-4 sm:px-6',
        gridCols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
        gap: 'gap-10 sm:gap-12',
        cardPadding: 'p-6 sm:p-7',
        badgeSize: 'text-xs lg:text-xs',
        productNameSize: 'text-sm lg:text-base',
        priceSize: 'text-base lg:text-lg',
        buttonSize: 'text-sm px-6 py-3'
      }
      case 'xl': return {
        titleSize: 'text-3xl xl:text-4xl 2xl:text-5xl',
        subtitleSize: 'text-base xl:text-lg',
        sectionPadding: 'py-22 sm:py-26',
        containerPadding: 'px-6 sm:px-8',
        gridCols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
        gap: 'gap-12 sm:gap-16',
        cardPadding: 'p-7 sm:p-8',
        badgeSize: 'text-xs xl:text-sm',
        productNameSize: 'text-base xl:text-lg',
        priceSize: 'text-lg xl:text-xl',
        buttonSize: 'text-sm px-7 py-3.5'
      }
      case '2xl': return {
        titleSize: 'text-4xl 2xl:text-5xl 3xl:text-6xl',
        subtitleSize: 'text-lg 2xl:text-xl',
        sectionPadding: 'py-26 sm:py-30',
        containerPadding: 'px-8 sm:px-12',
        gridCols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5',
        gap: 'gap-16 sm:gap-20',
        cardPadding: 'p-8 sm:p-10',
        badgeSize: 'text-sm 2xl:text-base',
        productNameSize: 'text-lg 2xl:text-xl',
        priceSize: 'text-xl 2xl:text-2xl',
        buttonSize: 'text-base px-8 py-4'
      }
      case '3xl': return {
        titleSize: 'text-5xl 3xl:text-6xl 4xl:text-7xl',
        subtitleSize: 'text-xl 3xl:text-2xl',
        sectionPadding: 'py-30 sm:py-34',
        containerPadding: 'px-12 sm:px-16',
        gridCols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6',
        gap: 'gap-20 sm:gap-24',
        cardPadding: 'p-10 sm:p-12',
        badgeSize: 'text-base 3xl:text-lg',
        productNameSize: 'text-xl 3xl:text-2xl',
        priceSize: 'text-2xl 3xl:text-3xl',
        buttonSize: 'text-lg px-9 py-4.5'
      }
      default: return {
        titleSize: 'text-2xl sm:text-3xl lg:text-4xl',
        subtitleSize: 'text-sm sm:text-base',
        sectionPadding: 'py-14 sm:py-18',
        containerPadding: 'px-3 sm:px-4',
        gridCols: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
        gap: 'gap-8 sm:gap-10',
        cardPadding: 'p-5 sm:p-6',
        badgeSize: 'text-xs sm:text-sm',
        productNameSize: 'text-sm sm:text-base',
        priceSize: 'text-base sm:text-lg',
        buttonSize: 'text-sm px-5 py-2.5'
      }
    }
  }

  const sizing = getResponsiveSizing()

  // Enhanced featured products with better brand information
  const products = [
    {
      id: 1,
      name: "COSRX Advanced Snail 96 Mucin Power Essence",
      category: "Skincare",
      price: 25.00,
      originalPrice: 32.00,
      rating: 4.8,
      reviews: 15420,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop&crop=center",
      badge: "K-Beauty Best Seller",
      badgeColor: "from-yellow-400 to-orange-500",
      isNew: false,
      isSale: true,
      discount: 22,
      brand: "COSRX",
      brandLogo: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=80&h=80&fit=crop&crop=center",
      description: "Korean snail mucin essence for hydration and skin repair. Contains 96% snail secretion filtrate for intense hydration.",
      stock: "In Stock",
      shipping: "Free Shipping",
      timeLeft: "2 days left",
      features: ["Cruelty-Free", "Vegan", "Hydrating", "Repairing"],
      ingredients: ["Snail Secretion Filtrate", "Sodium Hyaluronate", "Betaine", "Panthenol"],
      skinType: ["All Skin Types", "Sensitive", "Dry", "Combination"],
      size: "100ml",
      origin: "South Korea",
      certifications: ["EWG Verified", "Leaping Bunny", "Vegan Society"]
    },
    {
      id: 2,
      name: "Hada Labo Gokujyun Premium Lotion",
      category: "Skincare",
      price: 18.50,
      originalPrice: 18.50,
      rating: 4.9,
      reviews: 8920,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop&crop=center",
      badge: "J-Beauty Favorite",
      badgeColor: "from-purple-400 to-pink-500",
      isNew: false,
      isSale: false,
      discount: 0,
      brand: "Hada Labo",
      brandLogo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=80&h=80&fit=crop&crop=center",
      description: "Japanese hyaluronic acid lotion for deep hydration. Features 7 types of hyaluronic acid for multi-layer hydration.",
      stock: "In Stock",
      shipping: "Free Shipping",
      timeLeft: "1 day left",
      features: ["Deep Hydration", "Multi-Layer", "Lightweight", "Non-Sticky"],
      ingredients: ["Hyaluronic Acid", "Sodium Hyaluronate", "Glycerin", "Sorbitol"],
      skinType: ["All Skin Types", "Dry", "Dehydrated", "Mature"],
      size: "170ml",
      origin: "Japan",
      certifications: ["J-Beauty Certified", "Hypoallergenic", "Dermatologist Tested"]
    },
    {
      id: 3,
      name: "Innisfree Green Tea Seed Serum",
      category: "Skincare",
      price: 32.00,
      originalPrice: 38.00,
      rating: 4.7,
      reviews: 12340,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop&crop=center",
      badge: "Natural K-Beauty",
      badgeColor: "from-green-400 to-emerald-500",
      isNew: false,
      isSale: true,
      discount: 16,
      brand: "Innisfree",
      brandLogo: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=80&h=80&fit=crop&crop=center",
      description: "Korean green tea seed serum for antioxidant protection. Infused with Jeju green tea and green tea seed oil.",
      stock: "In Stock",
      shipping: "Free Shipping",
      timeLeft: "3 days left",
      features: ["Antioxidant", "Anti-Aging", "Brightening", "Natural"],
      ingredients: ["Green Tea Extract", "Green Tea Seed Oil", "Hyaluronic Acid", "Niacinamide"],
      skinType: ["All Skin Types", "Combination", "Oily", "Normal"],
      size: "80ml",
      origin: "South Korea",
      certifications: ["Natural Ingredients", "Jeju Certified", "Eco-Friendly"]
    },
    {
      id: 4,
      name: "Etude House Dear Darling Tint",
      category: "Beauty",
      price: 8.50,
      originalPrice: 12.00,
      rating: 4.6,
      reviews: 5670,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop&crop=center",
      badge: "K-Beauty Classic",
      badgeColor: "from-red-400 to-pink-500",
      isNew: false,
      isSale: true,
      discount: 29,
      brand: "Etude House",
      brandLogo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=80&h=80&fit=crop&crop=center",
      description: "Korean lip tint for natural, long-lasting color. Water-based formula that stains lips naturally.",
      stock: "In Stock",
      shipping: "Free Shipping",
      timeLeft: "5 days left",
      features: ["Long-Lasting", "Water-Based", "Natural Finish", "Buildable"],
      ingredients: ["Water", "Glycerin", "Butylene Glycol", "Pigments"],
      skinType: ["All Skin Types"],
      size: "8ml",
      origin: "South Korea",
      certifications: ["K-Beauty Certified", "Long-Lasting", "Natural Finish"]
    },
    {
      id: 5,
      name: "Shiseido Anessa Perfect UV Sunscreen",
      category: "Skincare",
      price: 42.00,
      originalPrice: 42.00,
      rating: 4.9,
      reviews: 8930,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop&crop=center",
      badge: "J-Beauty Sun Protection",
      badgeColor: "from-blue-400 to-indigo-500",
      isNew: false,
      isSale: false,
      discount: 0,
      brand: "Shiseido",
      brandLogo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=80&h=80&fit=crop&crop=center",
      description: "Japanese sunscreen with advanced UV protection. Features Aqua Booster technology for water-resistant protection.",
      stock: "In Stock",
      shipping: "Free Shipping",
      timeLeft: "1 day left",
      features: ["Water-Resistant", "SPF 50+", "PA++++", "Lightweight"],
      ingredients: ["Zinc Oxide", "Titanium Dioxide", "Octinoxate", "Octocrylene"],
      skinType: ["All Skin Types", "Sensitive", "Oily", "Combination"],
      size: "60ml",
      origin: "Japan",
      certifications: ["J-Beauty Certified", "SPF 50+", "PA++++", "Water-Resistant"]
    },
    {
      id: 6,
      name: "3CE Mood Recipe Lip Color",
      category: "Beauty",
      price: 22.00,
      originalPrice: 22.00,
      rating: 4.8,
      reviews: 4450,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop&crop=center",
      badge: "K-Beauty Trend",
      badgeColor: "from-purple-400 to-pink-500",
      isNew: false,
      isSale: false,
      discount: 0,
      brand: "3CE",
      brandLogo: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=80&h=80&fit=crop&crop=center",
      description: "Korean lip color with mood-enhancing shades. Creamy matte finish with long-lasting wear.",
      stock: "In Stock",
      shipping: "Free Shipping",
      timeLeft: "4 days left",
      features: ["Matte Finish", "Long-Lasting", "Creamy", "Trendy"],
      ingredients: ["Castor Oil", "Beeswax", "Carnauba Wax", "Pigments"],
      skinType: ["All Skin Types"],
      size: "3.5g",
      origin: "South Korea",
      certifications: ["K-Beauty Certified", "Matte Finish", "Long-Lasting"]
    }
  ]





  // Show different number of products based on breakpoint
  const productsToShow = {
    xs: 2,
    sm: 4,
    md: 4,
    lg: 6,
    xl: 6,
    '2xl': 6,
    '3xl': 6
  }

  const displayProducts = products.slice(0, productsToShow[currentBreakpoint] || 2)

  // Don't render until mounted to prevent hydration error
  if (!mounted) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 py-16 sm:py-20">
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
    <section className={`relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 ${sizing.sectionPadding}`}>
      {/* Enhanced Background Elements with responsive sizing */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-0 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] xl:w-[700px] xl:h-[700px] 2xl:w-[800px] 2xl:h-[800px] bg-gradient-to-br from-rose-50 to-pink-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50`}></div>
        <div className={`absolute bottom-0 left-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] xl:w-[700px] xl:h-[700px] 2xl:w-[800px] 2xl:h-[800px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full filter blur-3xl opacity-50`}></div>
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] xl:w-[600px] xl:h-[600px] 2xl:w-[700px] 2xl:h-[700px] bg-gradient-to-br from-purple-50 to-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-40`}></div>
      </div>

              <div className={`relative z-10 container-custom ${sizing.containerPadding}`}>
        {/* Enhanced Section Header with responsive sizing */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-12 lg:mb-16"
        >
          <div className={`inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white ${sizing.badgeSize} font-semibold rounded-2xl mb-6 sm:mb-8 shadow-lg`}>
            <FiTrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300" />
            <span>Featured Products</span>
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-pulse"></div>
          </div>

          <h2 className={`font-bold text-gray-900 mb-4 sm:mb-6 lg:mb-8 leading-tight ${sizing.titleSize}`}>
            Discover Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 mt-2">
              Asian Beauty Collection
            </span>
          </h2>
          <p className={`text-gray-600 max-w-4xl mx-auto leading-relaxed ${sizing.subtitleSize}`}>
            Explore our handpicked selection of premium Korean beauty (K-Beauty) and Japanese beauty (J-Beauty) products. 
            Each item is carefully selected to bring you authentic Asian beauty trends and effective skincare solutions.
          </p>
        </motion.div>

        {/* Enhanced Products Grid with responsive sizing */}
        <div className={`grid ${sizing.gridCols} ${sizing.gap}`}>
          {displayProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className={`bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden min-h-[400px] sm:min-h-[500px] lg:min-h-[550px] xl:min-h-[600px]`}>
                {/* Enhanced Product Image */}
                <div className="relative overflow-hidden rounded-t-3xl">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={256}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Enhanced Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Enhanced Badge */}
                  <div className="absolute top-4 left-4">
                    <div className={`px-3 py-1 bg-gradient-to-r ${product.badgeColor} text-white text-xs font-semibold rounded-full shadow-xl backdrop-blur-sm`}>
                      {product.badge}
                    </div>
                  </div>

                  {/* Sale Badge */}
                  {product.isSale && (
                    <div className="absolute top-4 right-4">
                      <div className="px-3 py-1 bg-red-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-lg">
                        -{product.discount}%
                      </div>
                    </div>
                  )}

                  {/* Stock Status */}
                  <div className={`absolute ${product.isSale ? 'top-16' : 'top-4'} right-4`}>
                    <div className="px-3 py-1 bg-green-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-lg">
                      {product.stock}
                    </div>
                  </div>

                  {/* Enhanced Action Buttons */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100">
                    <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl hover:bg-white transition-all duration-300 hover:scale-110">
                      <FiHeart className="w-5 h-5 text-rose-500" />
                    </button>
                    <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl hover:bg-white transition-all duration-300 hover:scale-110">
                      <FiEye className="w-5 h-5 text-blue-500" />
                    </button>
                    <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl hover:bg-white transition-all duration-300 hover:scale-110">
                      <FiShoppingBag className="w-5 h-5 text-green-500" />
                    </button>
                  </div>

                  {/* Shipping Info */}
                  <div className="absolute bottom-4 left-4">
                    <div className="px-3 py-1 bg-blue-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-lg">
                      {product.shipping}
                    </div>
                  </div>

                  {/* Origin Badge */}
                  <div className="absolute bottom-4 right-4">
                    <div className="px-3 py-1 bg-gray-800/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-lg">
                      {product.origin}
                    </div>
                  </div>
                </div>

                {/* Enhanced Product Info with responsive sizing */}
                <div className={sizing.cardPadding}>
                  {/* Brand & Category with Compact Brand Logo */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Image 
                        src={product.brandLogo} 
                        alt={product.brand}
                        width={56}
                        height={56}
                        className="w-14 h-14 rounded-lg object-cover border-2 border-gray-200"
                      />
                      <div>
                        <div className="text-sm text-rose-600 font-semibold bg-rose-50 px-3 py-1 rounded-full">
                          {product.category}
                        </div>
                        <div className="text-sm text-gray-600 font-medium mt-1">
                          {product.brand}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Name with responsive sizing */}
                  <h3 className={`font-bold text-gray-900 mb-3 leading-tight ${sizing.productNameSize} group-hover:text-rose-600 transition-colors duration-300`}>
                    {product.name}
                  </h3>

                  {/* Enhanced Description */}
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>

                  {/* NEW: Enhanced Product Features - Compact */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {product.features.slice(0, 3).map((feature, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-xs font-medium text-gray-600 rounded-lg border border-gray-200">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FiStar 
                            key={i} 
                            className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 font-medium">
                        {product.rating}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      ({product.reviews.toLocaleString()} reviews)
                    </span>
                  </div>

                  {/* Enhanced Price with responsive sizing */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className={`${sizing.priceSize} font-bold text-gray-900`}>
                        ${product.price.toLocaleString()}
                      </span>
                      {product.isSale && (
                        <span className={`${sizing.priceSize.replace('text-2xl', 'text-lg').replace('text-xl', 'text-base').replace('text-3xl', 'text-xl').replace('text-4xl', 'text-2xl').replace('text-5xl', 'text-3xl').replace('text-6xl', 'text-4xl')} text-gray-500 line-through`}>
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    
                    {/* Time Left */}
                    <div className="flex items-center gap-1 text-xs text-orange-600 font-medium">
                      <FiClock className="w-3 h-3" />
                      <span>{product.timeLeft}</span>
                    </div>
                  </div>

                  {/* NEW: Enhanced Product Details - Compact */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                    <div className="grid grid-cols-2 gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-2">
                        <FiTag className="w-3 h-3 text-gray-400" />
                        <span>Size: {product.size}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiShield className="w-3 h-3 text-gray-400" />
                        <span>Skin Type: {product.skinType[0]}</span>
                      </div>
                    </div>
                  </div>

                  {/* NEW: Certifications - Compact */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                      <FiAward className="w-3 h-3 text-amber-500" />
                      Certifications
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.certifications.slice(0, 2).map((cert, idx) => (
                        <span key={idx} className="px-2 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded-lg border border-amber-200">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Add to Cart Button with responsive sizing */}
                  <button className={`w-full group/btn inline-flex items-center justify-center gap-3 ${sizing.buttonSize} bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-xl hover:from-rose-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1`}>
                    <FiShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover/btn:scale-110 transition-transform duration-300" />
                    Add to Cart
                  </button>
                </div>

                {/* Enhanced Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced View All Products Button with responsive sizing */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12 sm:mt-16 lg:mt-20"
        >
          <button className={`group inline-flex items-center ${sizing.buttonSize} bg-gradient-to-r from-gray-900 to-gray-800 text-white font-bold rounded-2xl hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1`}>
            View All Asian Beauty Products
            <FiTrendingUp className="ml-3 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProducts
