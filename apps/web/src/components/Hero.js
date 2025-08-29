'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FiArrowRight, FiStar, FiShield, FiTruck, FiHeart } from 'react-icons/fi'
import { useResponsive } from '../lib/responsive'
import Image from 'next/image'

const Hero = () => {
  const { currentBreakpoint } = useResponsive()
  const [isMounted, setIsMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Use default breakpoint until mounted to prevent hydration mismatch
  const breakpoint = isMounted ? currentBreakpoint : 'md'

  // Enhanced Hero content optimized for each breakpoint with real luxury messaging
  const heroContent = {
    xs: {
      title: "Luxury Skincare & Beauty",
      subtitle: "Discover premium products from La Mer, SK-II, Charlotte Tilbury & more",
      cta: "Shop Luxury",
      features: 2,
      titleSize: "text-lg sm:text-xl",
      subtitleSize: "text-xs",
      badgeSize: "text-xs",
      buttonSize: "text-xs px-4 py-2"
    },
    sm: {
      title: "Luxury Skincare & Beauty Collection",
      subtitle: "Discover premium products from La Mer, SK-II, Charlotte Tilbury, Dior & more",
      cta: "Explore Luxury",
      features: 3,
      titleSize: "text-xl sm:text-2xl",
      subtitleSize: "text-xs sm:text-sm",
      badgeSize: "text-xs",
      buttonSize: "text-sm px-5 py-2.5"
    },
    md: {
      title: "Luxury Skincare & Beauty Collection",
      subtitle: "Discover premium products from La Mer, SK-II, Charlotte Tilbury, Dior, Chanel & more luxury brands",
      cta: "Shop Luxury Collection",
      features: 4,
      titleSize: "text-2xl md:text-3xl lg:text-4xl",
      subtitleSize: "text-sm md:text-base",
      badgeSize: "text-xs md:text-sm",
      buttonSize: "text-sm px-6 py-3"
    },
    lg: {
      title: "Luxury Skincare & Beauty Collection",
      subtitle: "Discover premium products from La Mer, SK-II, Charlotte Tilbury, Dior, Chanel & more luxury brands",
      cta: "Shop Luxury Collection",
      features: 4,
      titleSize: "text-2xl sm:text-3xl xl:text-4xl",
      subtitleSize: "text-sm sm:text-base",
      badgeSize: "text-xs sm:text-xs",
      buttonSize: "text-sm px-6 py-3"
    },
    xl: {
      title: "Luxury Skincare & Beauty Collection",
      subtitle: "Discover premium products from La Mer, SK-II, Charlotte Tilbury, Dior, Chanel & more luxury brands",
      cta: "Shop Luxury Collection",
      features: 4,
      titleSize: "text-3xl xl:text-4xl 2xl:text-5xl",
      subtitleSize: "text-base xl:text-lg",
      badgeSize: "text-xs xl:text-sm",
      buttonSize: "text-sm px-7 py-3.5"
    },
    '2xl': {
      title: "Luxury Skincare & Beauty Collection",
      subtitle: "Discover premium products from La Mer, SK-II, Charlotte Tilbury, Dior, Chanel & more luxury brands",
      cta: "Shop Luxury Collection",
      features: 4,
      titleSize: "text-4xl 2xl:text-5xl 3xl:text-6xl",
      subtitleSize: "text-lg 2xl:text-xl",
      badgeSize: "text-sm 2xl:text-base",
      buttonSize: "text-base px-8 py-4"
    },
    '3xl': {
      title: "Luxury Skincare & Beauty Collection",
      subtitle: "Discover premium products from La Mer, SK-II, Charlotte Tilbury, Dior, Chanel & more luxury brands",
      cta: "Shop Luxury Collection",
      features: 4,
      titleSize: "text-5xl 3xl:text-6xl 4xl:text-7xl",
      subtitleSize: "text-xl 3xl:text-2xl",
      badgeSize: "text-base 3xl:text-lg",
      buttonSize: "text-lg px-9 py-4.5"
    }
  }

  const content = heroContent[breakpoint] || heroContent.xs

  // Enhanced features optimized for each breakpoint
  const features = [
    { icon: FiStar, label: "Luxury Brands", color: "text-yellow-500" },
    { icon: FiShield, label: "Authentic Products", color: "text-blue-500" },
    { icon: FiTruck, label: "Free Shipping", color: "text-green-500" },
    { icon: FiHeart, label: "Premium Service", color: "text-rose-500" }
  ].slice(0, content.features)

  // Enhanced Hero images optimized for each breakpoint with luxury products
  const heroImages = {
    xs: [
      { src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=320&h=240&fit=crop&crop=center", alt: "La Mer Luxury Skincare" }
    ],
    sm: [
      { src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=480&h=360&fit=crop&crop=center", alt: "La Mer Luxury Skincare" },
      { src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=480&h=360&fit=crop&crop=center", alt: "Dior Beauty Collection" }
    ],
    md: [
      { src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=768&h=576&fit=crop&crop=center", alt: "La Mer Luxury Skincare" },
      { src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=768&h=576&fit=crop&crop=center", alt: "Dior Beauty Collection" },
      { src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=768&h=576&fit=crop&crop=center", alt: "Hermès Luxury Fashion" }
    ],
    lg: [
      { src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1024&h=768&fit=crop&crop=center", alt: "La Mer Luxury Skincare" },
      { src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1024&h=768&fit=crop&crop=center", alt: "Dior Beauty Collection" },
      { src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1024&h=768&fit=crop&crop=center", alt: "Hermès Luxury Fashion" },
      { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1024&h=768&fit=crop&crop=center", alt: "Jo Malone Lifestyle" }
    ]
  }

  const images = heroImages[currentBreakpoint] || heroImages.xs

  // Responsive spacing and sizing
  const getResponsiveSpacing = () => {
    switch(currentBreakpoint) {
      case 'xs': return 'pt-32 pb-6 sm:pt-36 sm:pb-10'
      case 'sm': return 'pt-32 pb-10 sm:pt-36 sm:pb-14'
      case 'md': return 'pt-32 pb-14 sm:pt-36 sm:pb-18'
      case 'lg': return 'pt-32 pb-18 sm:pt-36 sm:pb-22'
      case 'xl': return 'pt-32 pb-22 sm:pt-36 sm:pb-26'
      case '2xl': return 'pt-32 pb-26 sm:pt-36 sm:pb-30'
      case '3xl': return 'pt-32 pb-30 sm:pt-36 sm:pb-34'
      default: return 'pt-32 pb-14 sm:pt-36 sm:pb-18'
    }
  }

  const getResponsiveGap = () => {
    switch(currentBreakpoint) {
      case 'xs': return 'gap-4 sm:gap-6'
      case 'sm': return 'gap-6 sm:gap-8'
      case 'md': return 'gap-8 sm:gap-10'
      case 'lg': return 'gap-10 sm:gap-12'
      case 'xl': return 'gap-12 sm:gap-16'
      case '2xl': return 'gap-16 sm:gap-20'
      case '3xl': return 'gap-20 sm:gap-24'
      default: return 'gap-8 sm:gap-10'
    }
  }

  const getResponsivePadding = () => {
    switch(currentBreakpoint) {
      case 'xs': return 'px-1 sm:px-2'
      case 'sm': return 'px-2 sm:px-3'
      case 'md': return 'px-3 sm:px-4'
      case 'lg': return 'px-4 sm:px-6'
      case 'xl': return 'px-6 sm:px-8'
      case '2xl': return 'px-8 sm:px-12'
      case '3xl': return 'px-12 sm:px-16'
      default: return 'px-3 sm:px-4'
    }
  }

  return (
    <section className={`relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50 ${getResponsiveSpacing()}`}>
      {/* Enhanced Background Elements with responsive sizing */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-0 left-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] xl:w-[700px] xl:h-[700px] 2xl:w-[800px] 2xl:h-[800px] bg-gradient-to-br from-rose-100 to-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50`}></div>
        <div className={`absolute bottom-0 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] xl:w-[700px] xl:h-[700px] 2xl:w-[800px] 2xl:h-[800px] bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50`}></div>
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] xl:w-[600px] xl:h-[600px] 2xl:w-[700px] 2xl:h-[700px] bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30`}></div>
      </div>

      <div className={`relative z-10 container-custom ${getResponsivePadding()}`}>
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${getResponsiveGap()} items-center`}>
          {/* Enhanced Content with responsive typography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center sm:text-left"
          >
            {/* Enhanced Badge with responsive sizing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white ${content.badgeSize} font-semibold rounded-full mb-4 sm:mb-6 md:mb-8 shadow-lg`}
            >
                              <FiStar className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              <span>Luxury Quality Guaranteed</span>
            </motion.div>

            {/* Enhanced Title with responsive sizing */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className={`font-bold text-gray-900 mb-4 sm:mb-6 md:mb-8 leading-tight ${content.titleSize}`}
            >
              {content.title}
            </motion.h1>

            {/* Enhanced Subtitle with responsive sizing */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className={`text-gray-600 mb-6 sm:mb-8 sm:mb-10 leading-relaxed ${content.subtitleSize}`}
            >
              {content.subtitle}
            </motion.p>

            {/* Enhanced CTA Buttons with responsive sizing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center sm:justify-start mb-6 sm:mb-8 sm:mb-10`}
            >
              <button className={`group inline-flex items-center ${content.buttonSize} bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-2xl hover:from-rose-600 hover:to-pink-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1`}>
                {content.cta}
                <FiArrowRight className="ml-3 w-4 h-4 sm:w-5 sm:h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className={`group inline-flex items-center ${content.buttonSize} border-2 border-gray-300 text-gray-700 font-bold rounded-2xl hover:border-rose-500 hover:text-rose-500 transition-all duration-300 shadow-lg hover:shadow-xl`}>
                View Collections
                                  <FiArrowRight className="ml-3 w-4 h-4 sm:w-5 sm:h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </motion.div>

            {/* Enhanced Features with responsive grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className={`grid grid-cols-${Math.min(content.features, 2)} sm:grid-cols-${content.features} gap-2 sm:gap-3 sm:gap-4`}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-3 p-2 sm:p-3 sm:p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <feature.icon className={`w-4 h-4 sm:w-5 sm:h-5 sm:w-6 sm:h-6 ${feature.color}`} />
                  <span className="text-xs sm:text-sm sm:text-base font-medium text-gray-700">{feature.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Enhanced Images with responsive sizing */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Enhanced Image Grid with responsive sizing */}
            <div className={`grid grid-cols-${Math.min(images.length, 2)} gap-2 sm:gap-3 sm:gap-4`}>
              {images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className={`relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 ${
                    index === 0 ? 'col-span-1' : 'col-span-1'
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={400}
                    height={300}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                  />
                  {/* Enhanced Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </div>

            {/* Enhanced Floating Elements with responsive sizing */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute -top-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 sm:w-24 sm:h-24 xl:w-28 xl:h-28 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl"
            >
              <span className="text-white text-lg sm:text-xl sm:text-2xl xl:text-3xl">🌟</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="absolute -bottom-4 -left-4 w-12 h-12 sm:w-16 sm:h-16 sm:w-20 sm:h-20 xl:w-24 xl:h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center shadow-xl"
            >
              <span className="text-white text-base sm:text-lg sm:text-xl xl:text-2xl">💎</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
