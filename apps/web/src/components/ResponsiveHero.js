'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FiArrowRight, FiPlay, FiStar, FiUsers, FiTrendingUp } from 'react-icons/fi'

const ResponsiveHero = ({ currentBreakpoint }) => {
  const [isMounted, setIsMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Use default breakpoint until mounted to prevent hydration mismatch
  const breakpoint = isMounted ? currentBreakpoint : 'md'

  // Responsive animations based on breakpoint
  const getAnimationVariants = () => {
    const baseVariants = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0 }
    }

    // Enhanced animations for larger screens
    if (['lg', 'xl', '2xl'].includes(breakpoint)) {
      return {
        ...baseVariants,
        visible: { 
          opacity: 1, 
          y: 0,
          scale: 1,
          rotate: 0
        }
      }
    }

    return baseVariants
  }

  // Responsive content based on breakpoint
  const getResponsiveContent = () => {
    switch (currentBreakpoint) {
      case 'xs': // 360p
        return {
          title: 'Premium Shopping Experience',
          subtitle: 'Discover luxury products',
          description: 'Shop the finest selection of premium products with exceptional quality and service.',
          ctaText: 'Shop Now',
          stats: [
            { label: 'Products', value: '1000+' },
            { label: 'Customers', value: '50K+' }
          ]
        }
      case 'sm': // 480p
        return {
          title: 'Premium Shopping Experience',
          subtitle: 'Discover luxury products',
          description: 'Shop the finest selection of premium products with exceptional quality and service.',
          ctaText: 'Shop Now',
          stats: [
            { label: 'Products', value: '1000+' },
            { label: 'Customers', value: '50K+' },
            { label: 'Rating', value: '4.9★' }
          ]
        }
      case 'md': // 720p
        return {
          title: 'Premium Shopping Experience',
          subtitle: 'Discover luxury products for your lifestyle',
          description: 'Shop the finest selection of premium products with exceptional quality, personalized service, and exclusive benefits.',
          ctaText: 'Start Shopping',
          stats: [
            { label: 'Products', value: '1000+' },
            { label: 'Customers', value: '50K+' },
            { label: 'Rating', value: '4.9★' },
            { label: 'Countries', value: '25+' }
          ]
        }
      case 'lg': // 1080p
        return {
          title: 'Premium Shopping Experience',
          subtitle: 'Discover luxury products for your lifestyle',
          description: 'Shop the finest selection of premium products with exceptional quality, personalized service, exclusive benefits, and worldwide shipping.',
          ctaText: 'Start Shopping',
          stats: [
            { label: 'Products', value: '1000+' },
            { label: 'Customers', value: '50K+' },
            { label: 'Rating', value: '4.9★' },
            { label: 'Countries', value: '25+' },
            { label: 'Support', value: '24/7' }
          ]
        }
      case 'xl': // 1440p
      case '2xl': // 1920p
        return {
          title: 'Premium Shopping Experience',
          subtitle: 'Discover luxury products for your lifestyle',
          description: 'Shop the finest selection of premium products with exceptional quality, personalized service, exclusive benefits, worldwide shipping, and premium customer support.',
          ctaText: 'Start Shopping',
          stats: [
            { label: 'Products', value: '1000+' },
            { label: 'Customers', value: '50K+' },
            { label: 'Rating', value: '4.9★' },
            { label: 'Countries', value: '25+' },
            { label: 'Support', value: '24/7' },
            { label: 'Returns', value: '30 Days' }
          ]
        }
      default:
        return {
          title: 'Premium Shopping Experience',
          subtitle: 'Discover luxury products',
          description: 'Shop the finest selection of premium products.',
          ctaText: 'Shop Now',
          stats: [
            { label: 'Products', value: '1000+' },
            { label: 'Customers', value: '50K+' }
          ]
        }
    }
  }

  const content = getResponsiveContent()
  const animationVariants = getAnimationVariants()

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden pt-32 sm:pt-36 sm:pt-40 xl:pt-44">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-l from-blue-400/20 to-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-gradient-to-t from-green-400/20 to-teal-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container-custom pt-32 sm:pt-36 lg:pt-40 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center min-h-[80vh]">
          
          {/* Left Column - Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={animationVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-white"
            >
              <FiStar className="w-4 h-4 text-yellow-400" />
              <span>Premium Quality</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl xs:text-5xl sm:text-6xl sm:text-7xl sm:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white leading-tight"
            >
              {content.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl xs:text-2xl sm:text-3xl sm:text-4xl sm:text-3xl xl:text-4xl text-gray-300 font-medium"
            >
              {content.subtitle}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-base xs:text-lg sm:text-xl sm:text-2xl sm:text-xl xl:text-2xl text-gray-400 leading-relaxed max-w-2xl"
            >
              {content.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col xs:flex-row gap-4"
            >
              <button className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold rounded-2xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                {content.ctaText}
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <button className="group inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium rounded-2xl hover:bg-white/20 transition-all duration-300">
                <FiPlay className="w-5 h-5" />
                Watch Demo
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 sm:grid-cols-5 xl:grid-cols-6 gap-6 pt-8"
            >
              {content.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl xs:text-3xl sm:text-4xl sm:text-5xl sm:text-4xl xl:text-5xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm xs:text-base sm:text-lg sm:text-xl sm:text-lg xl:text-xl text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="relative hidden sm:block"
          >
            {/* Main Visual */}
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-3xl backdrop-blur-sm border border-white/20 p-8">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-white">
                    <FiTrendingUp className="w-24 h-24 mx-auto mb-4 text-yellow-400" />
                    <h3 className="text-2xl font-bold mb-2">Growing Success</h3>
                    <p className="text-gray-300">Join thousands of satisfied customers</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center"
              >
                <FiUsers className="w-10 h-10 text-white" />
              </motion.div>
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-green-400 to-teal-500 rounded-2xl flex items-center justify-center"
              >
                <FiStar className="w-8 h-8 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default ResponsiveHero
