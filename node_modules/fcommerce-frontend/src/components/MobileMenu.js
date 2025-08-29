'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiHome, 
  FiSearch, 
  FiHeart, 
  FiShoppingBag, 
  FiUser,
  FiX,
  FiChevronDown,
  FiChevronRight
} from 'react-icons/fi'
import { useResponsive } from '../lib/responsive'

const MobileMenu = ({ isOpen, onClose }) => {
  const { isBreakpointOrBelow } = useResponsive()
  const [activeTab, setActiveTab] = useState('home')
  const [expandedCategories, setExpandedCategories] = useState({})
  const [isMounted, setIsMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Don't render until mounted to prevent hydration issues
  if (!isMounted) {
    return null
  }



  // Relevant Shohanis Reflection categories with Asian Beauty focus
  const categories = {
    skincare: {
      name: 'Skincare',
      icon: '🧴',
      subcategories: [
        'Korean Skincare (10-Step Routine)',
        'Japanese Beauty (J-Beauty)',
        'Luxury Western Skincare',
        'Anti-Aging & Anti-Wrinkle',
        'Brightening & Whitening',
        'Acne & Blemish Control',
        'Sensitive Skin Solutions',
        'Men\'s Skincare Collection'
      ]
    },
    beauty: {
      name: 'Beauty',
      icon: '💄',
      subcategories: [
        'Korean Makeup (K-Beauty)',
        'Japanese Cosmetics',
        'Luxury Fragrances',
        'Hair Care & Styling',
        'Nail Art & Polish',
        'Beauty Tools & Brushes',
        'Gift Sets & Collections',
        'Men\'s Grooming Essentials'
      ]
    },
    fashion: {
      name: 'Fashion',
      icon: '👗',
      subcategories: [
        'Korean Street Fashion',
        'Japanese Minimalist Style',
        'Luxury Handbags & Wallets',
        'Fine Jewelry & Watches',
        'Contemporary Clothing',
        'Accessories & Scarves',
        'Activewear & Loungewear',
        'Traditional & Modern Fusion'
      ]
    },
    lifestyle: {
      name: 'Lifestyle',
      icon: '🌟',
      subcategories: [
        'Korean Wellness & Health',
        'Japanese Home & Living',
        'Traditional Medicine',
        'Fitness & Sports',
        'Books & Literature',
        'Gifts & Occasions',
        'Travel & Adventure',
        'Pet Care & Luxury'
      ]
    }
  }

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }))
  }

  // Bottom navigation tabs for small mobile devices
  const bottomNavTabs = [
    { id: 'home', label: 'Home', icon: FiHome, path: '/' },
    { id: 'search', label: 'Search', icon: FiSearch, path: '/search' },
    { id: 'wishlist', label: 'Wishlist', icon: FiHeart, path: '/wishlist' },
    { id: 'cart', label: 'Cart', icon: FiShoppingBag, path: '/cart' },
    { id: 'profile', label: 'Profile', icon: FiUser, path: '/profile' }
  ]

  // For very small devices (360p), show bottom navigation AND slide-out menu
  if (isBreakpointOrBelow('sm')) {
    return (
      <>
        {/* Bottom Navigation Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
          <div className="flex items-center justify-around px-2 py-2">
            {bottomNavTabs.map((tab) => {
              const IconComponent = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'text-rose-600 bg-rose-50' 
                      : 'text-gray-600 hover:text-rose-500 hover:bg-gray-50'
                  }`}
                >
                  <IconComponent className={`w-5 h-5 mb-1 ${isActive ? 'scale-110' : ''}`} />
                  <span className={`text-xs font-medium ${isActive ? 'text-rose-600' : 'text-gray-600'}`}>
                    {tab.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Content area with bottom padding for navigation */}
        <div className="pb-20" />

        {/* Slide-out Menu for Small Devices */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 lg:hidden"
              onClick={onClose}
            >
              {/* Backdrop */}
              <div className="absolute inset-0 bg-black bg-opacity-50" />
              
              {/* Menu Panel - Smaller width for small devices */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute right-0 top-0 h-full w-72 max-w-[90vw] bg-white shadow-2xl flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-100 flex-shrink-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-pink-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-lg font-bold">S</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">Shohanis Reflection</h3>
                      <p className="text-xs text-gray-500">Asian Beauty & Lifestyle</p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <FiX className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                {/* Search Bar */}
                <div className="p-4 border-b border-gray-100 flex-shrink-0">
                  <div className="relative">
                    <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto min-h-0">
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-3 text-sm">Categories</h4>
                    <div className="space-y-2">
                      {Object.entries(categories).map(([key, category]) => (
                        <div key={key} className="border border-gray-100 rounded-lg overflow-hidden">
                          <button
                            onClick={() => toggleCategory(key)}
                            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">{category.icon}</span>
                              <span className="font-medium text-gray-900 text-sm">{category.name}</span>
                            </div>
                            {expandedCategories[key] ? (
                              <FiChevronDown className="w-4 h-4 text-gray-400" />
                            ) : (
                              <FiChevronRight className="w-4 h-4 text-gray-400" />
                            )}
                          </button>
                          
                          <AnimatePresence>
                            {expandedCategories[key] && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="bg-gray-50"
                              >
                                <div className="p-3 pt-0">
                                  <div className="grid grid-cols-1 gap-1">
                                    {category.subcategories.map((sub) => (
                                      <button
                                        key={sub}
                                        className="text-left p-1.5 text-xs text-gray-600 hover:text-rose-600 hover:bg-white rounded-md transition-colors"
                                      >
                                        {sub}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="p-4 border-t border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3 text-sm">Quick Actions</h4>
                    <div className="space-y-2">
                      <button className="w-full flex items-center space-x-2 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                        <FiHeart className="w-4 h-4 text-rose-500" />
                        <span className="text-gray-700 text-sm">My Wishlist</span>
                      </button>
                      <button className="w-full flex items-center space-x-2 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                        <FiShoppingBag className="w-4 h-4 text-blue-500" />
                        <span className="text-gray-700 text-sm">Shopping Cart</span>
                      </button>
                      <button className="w-full flex items-center space-x-2 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                        <FiUser className="w-4 h-4 text-green-500" />
                        <span className="text-gray-700 text-sm">My Account</span>
                      </button>
                    </div>
                  </div>

                  {/* Footer with Copyright */}
                  <div className="p-4 border-t border-gray-100 bg-gray-50">
                    <div className="text-center space-y-2">
                      <p className="text-xs text-gray-500 mb-1">Shohanis Reflection</p>
                      <p className="text-xs text-gray-400">Premium Asian Beauty & Lifestyle</p>
                      
                      {/* Copyright and Made with Love */}
                      <div className="pt-3 border-t border-gray-200">
                        <p className="text-xs text-gray-500 mb-2">
                          © 2025 Shohanis Reflection. All rights reserved.
                        </p>
                        <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                          <span>Made with</span>
                          <FiHeart className="w-3 h-3 text-red-400 fill-current" />
                          <span>in <span className="text-rose-600 font-medium">Asib</span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom Spacer for Navigation */}
                  <div className="h-20 bg-gray-50" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    )
  }

  // For larger mobile devices (480p+), show slide-out menu
  return (
    <>
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
            onClick={onClose}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black bg-opacity-50" />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100 flex-shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center">
                    <span className="text-white text-xl font-bold">S</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Shohanis Reflection</h3>
                    <p className="text-sm text-gray-500">Asian Beauty & Lifestyle</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <FiX className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Search Bar */}
              <div className="p-6 border-b border-gray-100 flex-shrink-0">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search K-Beauty & J-Beauty products..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Scrollable Content Area */}
              <div className="flex-1 overflow-y-auto min-h-0">
                <div className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Categories</h4>
                  <div className="space-y-2">
                    {Object.entries(categories).map(([key, category]) => (
                      <div key={key} className="border border-gray-100 rounded-xl overflow-hidden">
                        <button
                          onClick={() => toggleCategory(key)}
                          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{category.icon}</span>
                            <span className="font-medium text-gray-900">{category.name}</span>
                          </div>
                          {expandedCategories[key] ? (
                            <FiChevronDown className="w-5 h-5 text-gray-400" />
                          ) : (
                            <FiChevronRight className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        
                        <AnimatePresence>
                          {expandedCategories[key] && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="bg-gray-50"
                            >
                              <div className="p-4 pt-0">
                                <div className="grid grid-cols-1 gap-2">
                                  {category.subcategories.map((sub) => (
                                    <button
                                      key={sub}
                                      className="text-left p-2 text-sm text-gray-600 hover:text-rose-600 hover:bg-white rounded-lg transition-colors"
                                    >
                                      {sub}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="p-6 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 mb-4">Quick Actions</h4>
                  <div className="space-y-3">
                    <button className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                      <FiHeart className="w-5 h-5 text-rose-500" />
                      <span className="text-gray-700">My Wishlist</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                      <FiShoppingBag className="w-5 h-5 text-blue-500" />
                      <span className="text-gray-700">Shopping Cart</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                      <FiUser className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">My Account</span>
                    </button>
                  </div>
                </div>

                {/* Footer with Copyright */}
                <div className="p-6 border-t border-gray-100 bg-gray-50">
                  <div className="text-center space-y-3">
                    <p className="text-sm text-gray-500 mb-2">Shohanis Reflection</p>
                    <p className="text-xs text-gray-400">Premium Asian Beauty & Lifestyle</p>
                    
                    {/* Copyright and Made with Love */}
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-sm text-gray-500 mb-2">
                        © 2025 Shohanis Reflection. All rights reserved.
                      </p>
                      <div className="flex items-center justify-center gap-1 text-sm text-gray-500">
                        <span>Made with</span>
                        <FiHeart className="w-4 h-4 text-red-400 fill-current" />
                        <span>in <span className="text-rose-600 font-medium">Asib</span></span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Bottom Spacer for Navigation */}
                <div className="h-20 bg-gray-50" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default MobileMenu
