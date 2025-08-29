'use client'

import { motion } from 'framer-motion'
import { FiStar, FiAward, FiUsers, FiGlobe, FiHeart, FiShield, FiTruck, FiCheckCircle } from 'react-icons/fi'
import { useResponsive } from '../lib/responsive'

const AboutSection = () => {
  const { currentBreakpoint, getSpacing, getTypography } = useResponsive()

  // About content optimized for each breakpoint
  const aboutContent = {
    xs: {
      title: "About Shohanis Reflection",
      subtitle: "Premium lifestyle brand",
      description: "We're dedicated to bringing you the finest skincare, beauty, fashion, and lifestyle products.",
      features: 2
    },
    sm: {
      title: "About Shohanis Reflection",
      subtitle: "Premium lifestyle brand",
      description: "We're dedicated to bringing you the finest skincare, beauty, fashion, and lifestyle products that enhance your daily routine.",
      features: 3
    },
    md: {
      title: "About Shohanis Reflection",
      subtitle: "Premium lifestyle brand",
      description: "We're dedicated to bringing you the finest skincare, beauty, fashion, and lifestyle products that enhance your daily routine and elevate your lifestyle.",
      features: 4
    },
    lg: {
      title: "About Shohanis Reflection",
      subtitle: "Premium lifestyle brand",
      description: "We're dedicated to bringing you the finest skincare, beauty, fashion, and lifestyle products that enhance your daily routine and elevate your lifestyle to new heights.",
      features: 4
    },
    xl: {
      title: "About Shohanis Reflection",
      subtitle: "Premium lifestyle brand",
      description: "We're dedicated to bringing you the finest skincare, beauty, fashion, and lifestyle products that enhance your daily routine and elevate your lifestyle to new heights of elegance and sophistication.",
      features: 4
    },
    '2xl': {
      title: "About Shohanis Reflection",
      subtitle: "Premium lifestyle brand",
      description: "We're dedicated to bringing you the finest skincare, beauty, fashion, and lifestyle products that enhance your daily routine and elevate your lifestyle to new heights of elegance and sophistication.",
      features: 4
    },
    '3xl': {
      title: "About Shohanis Reflection",
      subtitle: "Premium lifestyle brand",
      description: "We're dedicated to bringing you the finest skincare, beauty, fashion, and lifestyle products that enhance your daily routine and elevate your lifestyle to new heights of elegance and sophistication.",
      features: 4
    }
  }

  const content = aboutContent[currentBreakpoint] || aboutContent.xs

  // Features optimized for each breakpoint
  const features = [
    {
      icon: FiStar,
      title: "Premium Quality",
      description: "Every product meets our high standards of excellence",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50"
    },
    {
      icon: FiShield,
      title: "Authentic Products",
      description: "Genuine items from trusted brands and manufacturers",
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      icon: FiHeart,
      title: "Customer Love",
      description: "Dedicated to providing exceptional customer experience",
      color: "text-rose-500",
      bgColor: "bg-rose-50"
    },
    {
      icon: FiTruck,
      title: "Fast Delivery",
      description: "Quick and reliable shipping to your doorstep",
      color: "text-green-500",
      bgColor: "bg-green-50"
    }
  ].slice(0, content.features)

  // Stats optimized for each breakpoint
  const stats = [
    { number: "50K+", label: "Happy Customers", icon: FiUsers },
    { number: "150+", label: "Premium Products", icon: FiAward },
    { number: "25+", label: "Countries Served", icon: FiGlobe },
    { number: "4.9/5", label: "Customer Rating", icon: FiStar }
  ]

  return (
    <section className={`relative overflow-hidden bg-white ${getSpacing('section')}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-rose-50 to-pink-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

              <div className="relative z-10 container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-semibold rounded-2xl mb-8 shadow-lg"
            >
              <FiStar className="w-4 h-4 text-yellow-300" />
              <span>Our Story</span>
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className={`font-bold text-gray-900 mb-6 leading-tight ${getTypography('h2')}`}
            >
              {content.title}
            </motion.h2>

            {/* Subtitle */}
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className={`text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 mb-6 ${getTypography('h3')}`}
            >
              {content.subtitle}
            </motion.h3>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className={`text-gray-600 mb-8 leading-relaxed ${getTypography('body')}`}
            >
              {content.description}
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${getSpacing('gap')}`}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                >
                  <div className={`w-10 h-10 ${feature.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <feature.icon className={`w-5 h-5 ${feature.color}`} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{feature.title}</h4>
                    <p className="text-xs text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative"
            >
              <div className="w-full h-80 lg:h-96 bg-gradient-to-br from-rose-100 to-pink-100 rounded-3xl overflow-hidden shadow-2xl">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="text-8xl lg:text-9xl mb-6">🌟</div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                      Shohanis Reflection
                    </h3>
                    <p className="text-gray-600 text-lg">Premium Lifestyle</p>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl"
              >
                <span className="text-white text-2xl">✨</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center shadow-xl"
              >
                <span className="text-white text-xl">💎</span>
              </motion.div>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8 grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 text-center"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-rose-400 to-pink-500 rounded-xl mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 lg:p-12 text-white">
            <h3 className={`font-bold mb-6 ${getTypography('h3')}`}>
              Join Our Community
            </h3>
            <p className={`text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed ${getTypography('body')}`}>
              Be part of a community that values quality, beauty, and lifestyle excellence. 
              Get exclusive access to new products, special offers, and insider tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group inline-flex items-center px-8 py-4 bg-white text-gray-900 font-bold rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                <FiCheckCircle className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                Join Now
              </button>
              <button className="group inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Learn More
                <FiStar className="ml-3 w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
