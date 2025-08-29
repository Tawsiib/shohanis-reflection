'use client'

import { motion } from 'framer-motion'
import { FiShield, FiTruck, FiRefreshCw, FiHeadphones, FiGift, FiAward, FiZap, FiHeart } from 'react-icons/fi'

const FeaturesSection = () => {
  const features = [
    {
      icon: FiShield,
      title: "Secure Shopping",
      description: "Bank-level security with SSL encryption and secure payment gateways",
      color: "from-blue-600 to-blue-700",
      bgColor: "bg-blue-50",
      details: [
        "SSL Certificate Protection",
        "PCI DSS Compliant",
        "Fraud Protection",
        "Secure Checkout"
      ]
    },
    {
      icon: FiTruck,
      title: "Fast & Free Shipping",
      description: "Free shipping on orders over $50 with express delivery options",
      color: "from-green-600 to-green-700",
      bgColor: "bg-green-50",
      details: [
        "Free Shipping Over $50",
        "2-3 Day Express",
        "Real-time Tracking",
        "Worldwide Delivery"
      ]
    },
    {
      icon: FiRefreshCw,
      title: "Easy Returns",
      description: "30-day money-back guarantee with hassle-free returns",
      color: "from-purple-600 to-purple-700",
      bgColor: "bg-purple-50",
      details: [
        "30-Day Returns",
        "Free Return Shipping",
        "No Questions Asked",
        "Quick Refunds"
      ]
    },
    {
      icon: FiHeadphones,
      title: "24/7 Support",
      description: "Round-the-clock customer support via chat, phone, and email",
      color: "from-orange-600 to-orange-700",
      bgColor: "bg-orange-50",
      details: [
        "Live Chat Support",
        "Phone Support",
        "Email Support",
        "Knowledge Base"
      ]
    },
    {
      icon: FiGift,
      title: "Loyalty Rewards",
      description: "Earn points on every purchase and unlock exclusive benefits",
      color: "from-pink-600 to-pink-700",
      bgColor: "bg-pink-50",
      details: [
        "Points on Purchase",
        "Exclusive Discounts",
        "Birthday Rewards",
        "VIP Access"
      ]
    },
    {
      icon: FiAward,
      title: "Premium Quality",
      description: "Curated selection of high-quality products from trusted brands",
      color: "from-indigo-600 to-indigo-700",
      bgColor: "bg-indigo-50",
      details: [
        "Quality Assured",
        "Brand Verified",
        "Premium Materials",
        "Expert Curation"
      ]
    }
  ]

  const highlights = [
    {
      icon: FiZap,
      title: "Lightning Fast",
      description: "Instant order processing and same-day shipping"
    },
    {
      icon: FiHeart,
      title: "Customer First",
      description: "Every decision made with our customers in mind"
    }
  ]

  return (
    <section id="features" className="py-16 sm:py-20 bg-white relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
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
            <FiZap className="w-4 h-4 text-yellow-400" />
            <span>Why Choose Us</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
            Premium Features
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 mt-3">That Set Us Apart</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover the premium features and services that make Shohanis Reflection the preferred choice 
            for discerning customers who demand excellence in every aspect of their shopping experience.
          </p>
        </motion.div>

        {/* Features Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className={`${feature.bgColor} rounded-3xl p-8 h-full transition-all duration-500 group-hover:shadow-2xl border border-transparent group-hover:border-gray-200 relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-4 left-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-8 left-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-12 left-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-16 left-16 w-1 h-1 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute top-4 right-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-8 right-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-12 right-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-16 right-16 w-1 h-1 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-12 left-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-16 left-16 w-1 h-1 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute bottom-4 right-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-8 right-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-12 right-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-16 right-16 w-1 h-1 bg-gray-300 rounded-full"></div>
                </div>

                {/* Icon */}
                <div className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-xl relative z-10`}>
                  <feature.icon className="w-10 h-10 text-white" />
                </div>

                {/* Content */}
                <div className="text-center relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {/* Feature Details */}
                  <ul className="space-y-2 text-left">
                    {feature.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlights Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-20"
        >
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-10 text-white shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                  <highlight.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-center mb-4">{highlight.title}</h3>
                <p className="text-gray-300 text-center text-lg leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center"
        >
          <div className="bg-gray-50 rounded-3xl p-12 border border-gray-200">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Experience Premium Shopping Today
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Join thousands of satisfied customers who have discovered the difference that premium features 
              and exceptional service make in their shopping experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-bold text-lg rounded-2xl hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Explore Features
                <FiZap className="ml-3 w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              </button>
              <button className="group inline-flex items-center px-10 py-5 border-2 border-gray-300 text-gray-700 font-bold text-lg rounded-2xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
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

export default FeaturesSection
