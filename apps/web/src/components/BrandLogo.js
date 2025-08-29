'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Beautiful Brand Logo Component - Complete Redesign
const BrandLogo = ({ isMobile = false }) => {
  const [isTaglineVisible, setIsTaglineVisible] = useState(false)
  
  const handleLogoInteraction = () => {
    setIsTaglineVisible(!isTaglineVisible)
  }
  
  return (
    <motion.div 
      className="flex flex-col items-start group cursor-pointer"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={handleLogoInteraction}
      onMouseEnter={() => setIsTaglineVisible(true)}
      onMouseLeave={() => setIsTaglineVisible(false)}
    >
      {/* Main Logo - Square Icon with Capital "S" + Brand Name */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Square Icon with Capital "S" - Smaller Size */}
        <div className={`
          ${isMobile ? 'w-8 h-8' : 'w-10 h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14'} 
          bg-gradient-to-br from-pink-500 to-purple-600 
          rounded-lg sm:rounded-xl flex items-center justify-center 
          shadow-lg hover:shadow-xl transition-all duration-300
        `}>
          <span className="text-white font-black text-lg sm:text-xl lg:text-2xl xl:text-3xl">
            S
          </span>
        </div>

        {/* Brand Name "Shohanis Reflection" with Premium Font & Hover Effects */}
        <div className="flex flex-col">
          <h1 
            className={`
              font-bold leading-tight px-2 py-1 rounded-lg cursor-pointer
              ${isMobile ? 'text-base sm:text-lg' : 'text-lg sm:text-xl lg:text-2xl xl:text-3xl'}
              transition-all duration-300 hover:scale-105
              font-serif
            `}
            style={{
              fontSize: `clamp(${isMobile ? '0.875rem' : '1rem'}, 3.5vw, ${isMobile ? '1.25rem' : '2rem'})`,
              lineHeight: '1.2',
              background: 'linear-gradient(135deg, #f43f5e 0%, #ec4899 50%, #8b5cf6 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1))',
              fontFamily: 'Georgia, "Times New Roman", serif'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #e11d48 0%, #db2777 50%, #7c3aed 100%)';
              e.target.style.backgroundClip = 'text';
              e.target.style.WebkitBackgroundClip = 'text';
              e.target.style.WebkitTextFillColor = 'transparent';
              e.target.style.filter = 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #f43f5e 0%, #ec4899 50%, #8b5cf6 100%)';
              e.target.style.backgroundClip = 'text';
              e.target.style.WebkitBackgroundClip = 'text';
              e.target.style.WebkitTextFillColor = 'transparent';
              e.target.style.filter = 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1))';
            }}
          >
            Shohanis Reflection
          </h1>

          {/* Tagline with Firework/Fallen Star Icons - Initially Hidden, Inside Brand Container */}
          <AnimatePresence>
            {isTaglineVisible && (
              <motion.div 
                key="tagline"
                className="flex items-center gap-1.5 sm:gap-2 mt-1"
                initial={{ opacity: 0, y: 5, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: 5, height: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {/* Firework/Fallen Star Icon Before */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, 0],
                    y: [0, -2, 0]
                  }}
                  transition={{ 
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-orange-500 text-xs sm:text-sm"
                >
                  ✨
                </motion.div>
                
                {/* Tagline Text */}
                <span className={`
                  font-medium tracking-wide text-xs sm:text-sm
                  bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent
                `}>
                  Premium Beauty & Skincare
                </span>
                
                {/* Firework/Fallen Star Icon After */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, -5, 0],
                    y: [0, 2, 0]
                  }}
                  transition={{ 
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                  className="text-orange-500 text-xs sm:text-sm"
                >
                  ✨
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

export default BrandLogo
