'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiUsers, FiShoppingBag, FiGlobe, FiAward, FiTrendingUp, FiStar, FiHeart, FiShield } from 'react-icons/fi'

const StatsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [counts, setCounts] = useState({
    customers: 0,
    products: 0,
    countries: 0,
    awards: 0,
    satisfaction: 0,
    reviews: 0,
    orders: 0,
    years: 0
  })

  const stats = useMemo(() => [
    {
      icon: FiUsers,
      number: 50000,
      suffix: "+",
      label: "Happy Customers",
      description: "Trusted by customers worldwide",
      color: "from-blue-600 to-blue-700",
      bgColor: "bg-blue-50"
    },
    {
      icon: FiShoppingBag,
      number: 10000,
      suffix: "+",
      label: "Premium Products",
      description: "Curated collection of excellence",
      color: "from-green-600 to-green-700",
      bgColor: "bg-green-50"
    },
    {
      icon: FiGlobe,
      number: 150,
      suffix: "+",
      label: "Countries Served",
      description: "Global reach and delivery",
      color: "from-purple-600 to-purple-700",
      bgColor: "bg-purple-50"
    },
    {
      icon: FiAward,
      number: 25,
      suffix: "+",
      label: "Industry Awards",
      description: "Recognition of excellence",
      color: "from-orange-600 to-orange-700",
      bgColor: "bg-orange-50"
    },
    {
      icon: FiStar,
      number: 98,
      suffix: "%",
      label: "Customer Satisfaction",
      description: "Exceeding expectations daily",
      color: "from-yellow-600 to-yellow-700",
      bgColor: "bg-yellow-50"
    },
    {
      icon: FiHeart,
      number: 25000,
      suffix: "+",
      label: "Positive Reviews",
      description: "Real feedback from customers",
      color: "from-pink-600 to-pink-700",
      bgColor: "bg-pink-50"
    },
    {
      icon: FiTrendingUp,
      number: 100000,
      suffix: "+",
      label: "Orders Delivered",
      description: "Successful deliveries worldwide",
      color: "from-indigo-600 to-indigo-700",
      bgColor: "bg-indigo-50"
    },
    {
      icon: FiShield,
      number: 15,
      suffix: "+",
      label: "Years of Excellence",
      description: "Building trust since 2009",
      color: "from-emerald-600 to-emerald-700",
      bgColor: "bg-emerald-50"
    }
  ], [])

  useEffect(() => {
    if (isInView) {
      const duration = 2000 // 2 seconds
      const steps = 60
      const stepDuration = duration / steps

      const timer = setInterval(() => {
        setCounts(prev => {
          const newCounts = {}
          let allComplete = true

          stats.forEach(stat => {
            const key = stat.label.toLowerCase().replace(/\s+/g, '').replace(/[^a-zA-Z]/g, '')
            const current = prev[key] || 0
            const target = stat.number
            const increment = target / steps

            if (current < target) {
              newCounts[key] = Math.min(current + increment, target)
              allComplete = false
            } else {
              newCounts[key] = target
            }
          })

          if (allComplete) {
            clearInterval(timer)
          }

          return { ...prev, ...newCounts }
        })
      }, stepDuration)

      return () => clearInterval(timer)
    }
  }, [isInView, stats])

  const getCountValue = (label) => {
    const key = label.toLowerCase().replace(/\s+/g, '').replace(/[^a-zA-Z]/g, '')
    return Math.floor(counts[key] || 0)
  }

  return (
    <section id="stats" className="py-16 sm:py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-emerald-500/5 to-teal-500/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
        
        {/* Geometric Patterns */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-white/20 rounded-full"></div>
        <div className="absolute top-32 left-32 w-1 h-1 bg-white/20 rounded-full"></div>
        <div className="absolute top-44 left-44 w-2 h-2 bg-white/20 rounded-full"></div>
        
        <div className="absolute top-20 right-20 w-1 h-1 bg-white/20 rounded-full"></div>
        <div className="absolute top-32 right-32 w-2 h-2 bg-white/20 rounded-full"></div>
        <div className="absolute top-44 right-44 w-1 h-1 bg-white/20 rounded-full"></div>
        
        <div className="absolute bottom-20 left-20 w-2 h-2 bg-white/20 rounded-full"></div>
        <div className="absolute bottom-32 left-32 w-1 h-1 bg-white/20 rounded-full"></div>
        <div className="absolute bottom-44 left-44 w-2 h-2 bg-white/20 rounded-full"></div>
        
        <div className="absolute bottom-20 right-20 w-1 h-1 bg-white/20 rounded-full"></div>
        <div className="absolute bottom-32 right-32 w-2 h-2 bg-white/20 rounded-full"></div>
        <div className="absolute bottom-44 right-44 w-1 h-1 bg-white/20 rounded-full"></div>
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
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold rounded-2xl mb-8 shadow-lg">
            <FiTrendingUp className="w-4 h-4 text-yellow-400" />
            <span>Our Achievements</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Numbers That
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-white mt-3">Tell Our Story</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Discover the impressive statistics that showcase our commitment to excellence, 
            customer satisfaction, and continuous growth in the premium lifestyle market.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 h-full transition-all duration-500 group-hover:shadow-2xl border border-white/20 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-4 left-4 w-2 h-2 bg-white/20 rounded-full"></div>
                  <div className="absolute top-8 left-8 w-1 h-1 bg-white/20 rounded-full"></div>
                  <div className="absolute top-12 left-12 w-2 h-2 bg-white/20 rounded-full"></div>
                  <div className="absolute top-16 left-16 w-1 h-1 bg-white/20 rounded-full"></div>
                  
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/20 rounded-full"></div>
                  <div className="absolute top-8 right-8 w-1 h-1 bg-white/20 rounded-full"></div>
                  <div className="absolute top-12 right-12 w-2 h-2 bg-white/20 rounded-full"></div>
                  <div className="absolute top-16 right-16 w-1 h-1 bg-white/20 rounded-full"></div>
                  
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-1 h-1 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-12 left-12 w-2 h-2 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-16 left-16 w-1 h-1 bg-white/20 rounded-full"></div>
                  
                  <div className="absolute bottom-4 right-4 w-2 h-2 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-8 right-8 w-1 h-1 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-12 right-12 w-2 h-2 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-16 right-16 w-1 h-1 bg-white/20 rounded-full"></div>
                </div>

                {/* Icon */}
                <div className={`w-20 h-20 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-xl relative z-10`}>
                  <stat.icon className="w-10 h-10 text-white" />
                </div>

                {/* Content */}
                <div className="text-center relative z-10">
                  <div className="text-4xl lg:text-5xl font-bold text-white mb-3 group-hover:text-gray-200 transition-colors">
                    {getCountValue(stat.label).toLocaleString()}{stat.suffix}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-200 transition-colors">
                    {stat.label}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {stat.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20"
        >
          <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 backdrop-blur-sm rounded-3xl p-8 border border-blue-500/30 text-center">
            <div className="text-3xl font-bold text-blue-300 mb-2">24/7</div>
            <div className="text-lg font-semibold text-white mb-2">Customer Support</div>
            <div className="text-blue-200 text-sm">Always here when you need us</div>
          </div>
          
          <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-3xl p-8 border border-green-500/30 text-center">
            <div className="text-3xl font-bold text-green-300 mb-2">100%</div>
            <div className="text-lg font-semibold text-white mb-2">Secure Shopping</div>
            <div className="text-green-200 text-sm">Bank-level security protection</div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-3xl p-8 border border-purple-500/30 text-center">
            <div className="text-3xl font-bold text-purple-300 mb-2">30 Days</div>
            <div className="text-lg font-semibold text-white mb-2">Money Back Guarantee</div>
            <div className="text-purple-200 text-sm">Risk-free shopping experience</div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Join Our Growing Community
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Be part of our success story. Experience the premium quality and exceptional service 
              that has earned us the trust of thousands of customers worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group inline-flex items-center px-10 py-5 bg-white text-gray-900 font-bold text-lg rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Start Shopping
                <FiTrendingUp className="ml-3 w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              </button>
              <button className="group inline-flex items-center px-10 py-5 border-2 border-white text-white font-bold text-lg rounded-2xl hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Learn More
                <FiAward className="ml-3 w-6 h-6" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default StatsSection


