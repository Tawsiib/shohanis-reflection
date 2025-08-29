'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiSearch, 
  FiHeart, 
  FiShoppingBag, 
  FiUser, 
  FiMenu,
  FiX,
  FiChevronDown,
  FiChevronRight,
  FiStar,
  FiTrendingUp,
  FiGift,
  FiPackage,
  FiScissors,
  FiTag,
  FiBox
} from 'react-icons/fi'
import { useResponsive } from '../lib/responsive'
import AppPreloader from './AppPreloader'
import BrandLogo from './BrandLogo'

const Header = ({ onMobileMenuToggle, isMobileMenuOpen }) => {
  const { isBreakpointOrBelow } = useResponsive()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const [activeDropdown, setActiveDropdown] = useState(null)
  const [hoverTimeout, setHoverTimeout] = useState(null)

  const [isMounted, setIsMounted] = useState(false)
  const [isAppLoaded, setIsAppLoaded] = useState(false)
  const [isBackendReady, setIsBackendReady] = useState(false)

  // Comprehensive loading state management
  useEffect(() => {
    // Step 1: Client-side hydration
    setIsMounted(true)
    
    // Step 2: Simulate backend connection check
    const backendCheck = setTimeout(() => {
      setIsBackendReady(true)
    }, 1500)
    
    // Step 3: Complete app loading
    const appLoad = setTimeout(() => {
      setIsAppLoaded(true)
    }, 3000)
    
    return () => {
      clearTimeout(backendCheck)
      clearTimeout(appLoad)
    }
  }, [])

  // Always render the header - no conditional rendering to maintain hooks consistency
  // Preloader will be shown as an overlay when needed



  // Product categories for the category navigation bar
  const productCategories = [
    { name: 'All Products', icon: FiShoppingBag, href: '#' },
    { name: 'Skincare', icon: FiPackage, href: '#' },
    { name: 'Makeup', icon: FiGift, href: '#' },
    { name: 'Hair Care', icon: FiScissors, href: '#' },
    { name: 'Perfume', icon: FiGift, href: '#' },
    { name: 'Body Care', icon: FiStar, href: '#' },
    { name: 'Offers', icon: FiTag, href: '#' },
    { name: 'New Arrivals', icon: FiBox, href: '#', badge: 'NEW' }
  ]

  // Helper function to get featured products for each category
  const getFeaturedProducts = (categoryName) => {
    const products = {
      'Skincare': [
        { name: 'COSRX Snail Mucin Essence', price: '$24.99' },
        { name: 'Hada Labo Premium Lotion', price: '$19.99' },
        { name: 'Innisfree Green Tea Serum', price: '$29.99' }
      ],
      'Makeup': [
        { name: '3CE Mood Recipe Lip Color', price: '$18.99' },
        { name: 'Etude House Dear Darling Tint', price: '$12.99' },
        { name: 'Peripera Ink Velvet', price: '$15.99' }
      ],
      'Hair Care': [
        { name: 'Amore Pacific Treatment', price: '$45.99' },
        { name: 'Shiseido Hair Mask', price: '$32.99' },
        { name: 'Laneige Hair Serum', price: '$28.99' }
      ],
      'Perfume': [
        { name: 'Jo Malone Wood Sage', price: '$135.00' },
        { name: 'Diptyque Philosykos', price: '$165.00' },
        { name: 'Byredo Gypsy Water', price: '$185.00' }
      ],
      'Body Care': [
        { name: 'Aesop Body Wash', price: '$39.00' },
        { name: 'L\'Occitane Shea Butter', price: '$29.00' },
        { name: 'Kiehl\'s Body Lotion', price: '$35.00' }
      ],
      'Offers': [
        { name: 'Flash Sale Bundle', price: '$99.99' },
        { name: 'Limited Edition Set', price: '$149.99' },
        { name: 'Holiday Collection', price: '$199.99' }
      ],
      'New Arrivals': [
        { name: 'Spring Collection', price: '$89.99' },
        { name: 'Limited Edition', price: '$129.99' },
        { name: 'Trending Now', price: '$79.99' }
      ],

      'All Products': [
        { name: 'Best Sellers', price: 'From $19.99' },
        { name: 'New Arrivals', price: 'From $29.99' },
        { name: 'Trending Now', price: 'From $24.99' }
      ]
    }
    return products[categoryName] || products['All Products']
  }

  // Helper function to get quick links for each category
  const getQuickLinks = (categoryName) => {
    const links = {
      'Skincare': ['Cleansers', 'Toners', 'Serums', 'Moisturizers', 'Sunscreen', 'Masks'],
      'Makeup': ['Foundation', 'Lipstick', 'Eyeshadow', 'Mascara', 'Blush', 'Brushes'],
      'Hair Care': ['Shampoo', 'Conditioner', 'Hair Masks', 'Styling', 'Treatment', 'Tools'],
      'Perfume': ['Women', 'Men', 'Unisex', 'Gift Sets', 'Miniatures', 'Limited Edition'],
      'Body Care': ['Body Wash', 'Lotions', 'Scrubs', 'Oils', 'Hand Care', 'Foot Care'],
      'Offers': ['Daily Deals', 'Clearance', 'Bundles', 'Gift Cards', 'Loyalty Program', 'Referral'],
      'New Arrivals': ['This Week', 'This Month', 'Coming Soon', 'Pre-order', 'Exclusive', 'Collaborations'],

      'All Products': ['Categories', 'Brands', 'Price Range', 'Ratings', 'Reviews', 'Wishlist']
    }
    return links[categoryName] || links['All Products']
  }

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 20)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Handle hover enter with delay
  const handleMouseEnter = (category) => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
    
    // Immediately show dropdown on hover enter
    setActiveDropdown(category)
  }

  // Handle hover leave with delay
  const handleMouseLeave = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
    
    // Add delay before hiding to prevent flickering
    setHoverTimeout(setTimeout(() => {
      setActiveDropdown(null)
    }, 200)) // Reduced delay to 200ms for better responsiveness
  }



  const closeAllDropdowns = () => {
    setActiveDropdown(null)
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
  }



  // Always render the header - no conditional rendering to maintain hooks consistency
  // Preloader will be shown as an overlay when needed
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white'
    }`}>
      {/* Preloader Overlay - Always rendered but conditionally visible */}
      <AppPreloader 
        isVisible={!isMounted || !isBackendReady || !isAppLoaded}
        onComplete={() => setIsAppLoaded(true)}
      />
      
      {/* Header Content - Always rendered but conditionally visible */}
      <div className={`transition-all duration-500 ${
        (!isMounted || !isBackendReady || !isAppLoaded) ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}>
      {/* 1. Top Promotional Bar */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 sm:py-2.5 sm:py-3 px-3 sm:px-4 sm:px-6 xl:px-8">
        <div className="container-custom flex items-center justify-center">
          {/* Centered Promotional Content */}
          <div className="flex items-center gap-2 sm:gap-2.5 sm:gap-3 text-xs text-center">
            <span className="flex items-center gap-1.5 sm:gap-2 sm:gap-2.5">
              <span className="hidden sm:inline">✨</span>
              <span className="sm:hidden">✨</span>
              <span className="hidden sm:inline">Free shipping on orders over $50</span>
              <span className="sm:hidden">Free shipping over $50</span>
              <span className="hidden xl:inline">| Use code</span>
              <span className="bg-white/20 px-1.5 sm:px-2 sm:px-2.5 py-0.5 sm:py-1 sm:py-1 rounded-md font-semibold text-xs">BEAUTY15</span> 
              <span className="hidden xl:inline">for 15% off your first order</span>
              <span className="xl:hidden">15% off</span>
            </span>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Layout */}
      {isBreakpointOrBelow('sm') && (
        <>
          {/* Main Header - Mobile/Tablet */}
          <div className="flex items-center justify-between px-3 sm:px-4 sm:px-6 py-3 sm:py-4">
            {/* Beautiful Mobile Brand Logo */}
            <BrandLogo isMobile={true} />

            {/* Center - Spacer for balanced layout */}
            <div className="flex-1 mx-3 sm:mx-4" />

            {/* Right Side - Search & Menu Buttons */}
            <div className="flex items-center gap-2">
              {/* Search Button - Primary Search Functionality */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2.5 rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg sm:hidden text-white"
              >
                <FiSearch className="w-4 h-4" />
              </button>

              {/* Hamburger Menu Button */}
              <button
                onClick={onMobileMenuToggle}
                className="p-2 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <FiMenu className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Enhanced Search Bar - Full Width (Expanded) */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="px-3 sm:px-4 sm:px-6 pb-3"
              >
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search for products, brands, categories..."
                    className="w-full pl-10 pr-4 py-3 sm:py-3.5 bg-white border-2 border-rose-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-400 shadow-lg"
                    autoFocus
                  />
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Desktop Layout */}
      {!isBreakpointOrBelow('sm') && (
        <>
          {/* 2. Main Navigation Bar */}
      <div className={`border-b border-gray-100 bg-white/95 backdrop-blur-sm transition-all duration-300 ${
        isMobileMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}>
        <div className="container-custom px-2 sm:px-3 sm:px-4 xl:px-6 2xl:px-8">
          <div className="flex items-center justify-between h-20 sm:h-22 sm:h-24 xl:h-28">
            {/* Left - Logo */}
            <div className="flex-shrink-0">
              <BrandLogo isMobile={false} />
            </div>

            {/* Center - Search Bar - Simplified */}
            <div className="flex-1 max-w-lg sm:max-w-xl sm:max-w-2xl mx-4 sm:mx-6 sm:mx-8 xl:mx-12 2xl:mx-16">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for products, brands, categories..."
                  className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent shadow-sm text-sm"
                />
              </div>
            </div>

            {/* Right - User Actions */}
            <div className="flex items-center gap-4 sm:gap-6 sm:gap-8">
              {/* Wishlist */}
              <button className="flex items-center gap-2 sm:gap-3 text-gray-700 hover:text-rose-600 transition-colors group px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg hover:bg-rose-50">
                <div className="relative">
                  <FiHeart className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
                  <span className="absolute -top-1.5 sm:-top-2 -right-1.5 sm:-right-2 w-4 h-4 sm:w-5 sm:h-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    1
                  </span>
                </div>
                <span className="hidden xl:block text-sm sm:text-base font-medium">Wishlist</span>
              </button>

              {/* Account */}
              <button className="flex items-center gap-2 sm:gap-3 text-gray-700 hover:text-rose-600 transition-colors group px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg hover:bg-rose-50">
                <FiUser className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
                <span className="hidden xl:block text-sm sm:text-base font-medium">Account</span>
              </button>

              {/* Cart */}
              <button className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl hover:from-rose-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base font-semibold">
                <FiShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Cart</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={onMobileMenuToggle}
                className="sm:hidden p-2 text-gray-600 hover:text-rose-600 transition-colors"
              >
                <FiMenu className="w-6 h-6" />
            </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Category Navigation Bar with Enhanced Dropdowns */}
      <div className={`bg-white border-b border-gray-100 transition-all duration-300 ${
        isMobileMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}>
        <div className="container-custom px-2 sm:px-3 sm:px-4 xl:px-6 2xl:px-8">
          <nav className="flex items-center justify-between py-5 sm:py-6 sm:py-7">
            {/* Left - Categories with Enhanced Dropdowns */}
                         <div 
               className="flex items-center gap-3 sm:gap-4 sm:gap-5 xl:gap-6 2xl:gap-8 overflow-x-auto flex-1 relative" 
               style={{ 
                 scrollbarWidth: 'none', 
                 msOverflowStyle: 'none',
                 WebkitOverflowScrolling: 'touch',
                 overflow: 'visible'
               }}
             >
              {productCategories.map((category, index) => (
                <div 
                  key={index} 
                  className="relative group flex-shrink-0"
                  onMouseEnter={() => handleMouseEnter(category.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={category.href}
                    className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 sm:px-5 py-2.5 sm:py-3 sm:py-3.5 rounded-lg transition-all duration-300 whitespace-nowrap hover:shadow-md ${
                      category.highlight 
                        ? 'text-orange-600 font-semibold hover:bg-orange-50 hover:shadow-orange-100' 
                        : 'text-gray-700 hover:text-rose-600 hover:bg-rose-50 hover:shadow-rose-100'
                    }`}
                  >
                    {category.icon ? React.createElement(category.icon, { className: "w-4 h-4 sm:w-5 sm:h-5" }) : <span>•</span>}
                    <span className="text-sm sm:text-base font-medium">{category.name}</span>
                    {category.badge && (
                      <span className="px-2 sm:px-2.5 py-1 sm:py-1.5 bg-green-500 text-white text-xs sm:text-sm rounded-full font-bold">
                        {category.badge}
                      </span>
                    )}
                    <FiChevronDown className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:rotate-180" />
                  </a>

                  {/* Enhanced Dropdown Menu */}
                  <AnimatePresence>
                    {activeDropdown === category.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                                                 className="absolute top-full mt-2 w-80 sm:w-96 xl:w-[420px] bg-white rounded-xl shadow-2xl border border-gray-100 z-[90] overflow-hidden scrollbar-dropdown"
                         style={{
                           left: '50%',
                           transform: 'translateX(-50%)',
                           minWidth: '320px',
                           maxWidth: '90vw',
                           maxHeight: '80vh',
                           overflowY: 'auto',
                           zIndex: 90
                         }}
                        onMouseEnter={() => handleMouseEnter(category.name)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {/* Dropdown Header */}
                        <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 sm:p-5 border-b border-gray-100">
                          <div className="flex items-center gap-3 sm:gap-4">
                            {category.icon && React.createElement(category.icon, { className: "w-6 h-6 sm:w-7 sm:h-7 text-rose-600" })}
                            <div>
                              <h3 className="text-base sm:text-lg font-semibold text-gray-900">{category.name}</h3>
                              <p className="text-sm sm:text-base text-gray-600">Explore our collection</p>
                            </div>
                          </div>
                        </div>

                        {/* Dropdown Content */}
                        <div className="p-4 sm:p-5">
                          {/* Featured Products */}
                          <div className="mb-4 sm:mb-5">
                            <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3">Featured Products</h4>
                            <div className="space-y-2 sm:space-y-3">
                              {getFeaturedProducts(category.name).map((product, idx) => (
                                <a key={idx} href="#" className="flex items-center gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-rose-100 to-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <span className="text-rose-600 text-base sm:text-lg">✨</span>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm sm:text-base font-medium text-gray-900 truncate">{product.name}</p>
                                    <p className="text-xs sm:text-sm text-gray-600">{product.price}</p>
                                  </div>
                                  <FiChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>

                          {/* Quick Links */}
                          <div className="mb-4 sm:mb-5">
                            <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3">Quick Links</h4>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                              {getQuickLinks(category.name).map((link, idx) => (
                                <a key={idx} href="#" className="text-sm sm:text-base text-gray-600 hover:text-rose-600 transition-colors p-2 sm:p-2.5 rounded hover:bg-rose-50 truncate">
                                  {link}
                                </a>
                              ))}
                            </div>
                          </div>

                          {/* View All Button */}
                          <div className="pt-3 sm:pt-4 border-t border-gray-100">
                            <a 
                              href="#" 
                              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm sm:text-base font-medium py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all duration-300 text-center block hover:shadow-lg"
                            >
                              View All {category.name}
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right - Flash Sale */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <a
                href="#"
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs sm:text-sm rounded-md sm:rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl relative z-10"
              >
                <FiTrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>Flash Sale</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
        </>
      )}

      {/* Enhanced Mobile Menu Overlay */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/20 z-40 sm:hidden"
            onClick={closeAllDropdowns}
          />
        )}
      </AnimatePresence>
      </div> {/* Close the header content div */}
    </header>
  )
}

export default Header
