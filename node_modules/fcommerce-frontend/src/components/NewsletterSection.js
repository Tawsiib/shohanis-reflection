'use client'

import { motion } from 'framer-motion'
import { FiMail, FiSend, FiGift, FiStar, FiCheckCircle } from 'react-icons/fi'

const NewsletterSection = () => {
  const benefits = [
    "Exclusive early access to new collections",
    "Member-only discounts and promotions",
    "Style tips and fashion insights",
    "Birthday rewards and special offers",
    "VIP access to limited edition items",
    "Personalized product recommendations"
  ]

  return (
    <section id="newsletter" className="py-16 lg:py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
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
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Enhanced Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-sm font-semibold mb-8"
            >
              <FiMail className="w-4 h-4 text-yellow-400" />
              <span>Stay Connected</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </motion.div>

            {/* Enhanced Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
            >
              Join Our
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-white mt-3">Premium Community</span>
            </motion.h2>

            {/* Enhanced Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-300 mb-10 leading-relaxed"
            >
              Be the first to know about exclusive collections, special offers, and insider access to 
              the latest trends. Join thousands of fashion-forward individuals who trust Shohanis Reflection.
            </motion.p>

            {/* Benefits List */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-y-4 mb-10"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <FiCheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-300 font-medium">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center justify-center lg:justify-start gap-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">25K+</div>
                <div className="text-sm text-gray-400">Subscribers</div>
              </div>
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">98%</div>
                <div className="text-sm text-gray-400">Satisfaction</div>
              </div>
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">24/7</div>
                <div className="text-sm text-gray-400">Support</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Newsletter Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Enhanced Form Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20 shadow-2xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-6 left-6 w-2 h-2 bg-white/20 rounded-full"></div>
                <div className="absolute top-12 left-12 w-1 h-1 bg-white/20 rounded-full"></div>
                <div className="absolute top-18 left-18 w-2 h-2 bg-white/20 rounded-full"></div>
                
                <div className="absolute top-6 right-6 w-2 h-2 bg-white/20 rounded-full"></div>
                <div className="absolute top-12 right-12 w-1 h-1 bg-white/20 rounded-full"></div>
                <div className="absolute top-18 right-18 w-2 h-2 bg-white/20 rounded-full"></div>
                
                <div className="absolute bottom-6 left-6 w-2 h-2 bg-white/20 rounded-full"></div>
                <div className="absolute bottom-12 left-12 w-1 h-1 bg-white/20 rounded-full"></div>
                <div className="absolute bottom-18 left-18 w-2 h-2 bg-white/20 rounded-full"></div>
                
                <div className="absolute bottom-6 right-6 w-2 h-2 bg-white/20 rounded-full"></div>
                <div className="absolute bottom-12 right-12 w-1 h-1 bg-white/20 rounded-full"></div>
                <div className="absolute bottom-18 right-18 w-2 h-2 bg-white/20 rounded-full"></div>
              </div>

              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-6 text-center">
                  Get Exclusive Access
                </h3>
                
                <p className="text-gray-300 text-center mb-8 leading-relaxed">
                  Subscribe now and receive a special welcome gift worth $50 on your first purchase!
                </p>

                {/* Newsletter Form */}
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="preferences"
                      className="w-5 h-5 text-yellow-400 bg-white/10 border-white/20 rounded focus:ring-yellow-400 focus:ring-2"
                    />
                    <label htmlFor="preferences" className="text-sm text-gray-300">
                      I want to receive personalized recommendations and exclusive offers
                    </label>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold text-lg rounded-2xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 shadow-xl hover:shadow-2xl"
                  >
                    <FiGift className="mr-3 w-6 h-6" />
                    Subscribe & Get $50 Gift
                    <FiSend className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.button>
                </form>

                {/* Trust Indicators */}
                <div className="mt-8 text-center">
                  <p className="text-sm text-gray-400 mb-4">Trusted by 50K+ subscribers worldwide</p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="flex items-center gap-1">
                      <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                      <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                      <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                      <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                      <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                    </div>
                    <span className="text-sm text-gray-400">4.9/5 rating</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <FiGift className="w-8 h-8 text-white" />
            </motion.div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <FiStar className="w-6 h-6 text-white" />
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
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Ready to Transform Your Style?
            </h3>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Join our premium community and discover a world of exclusive fashion, personalized recommendations, 
              and VIP access to the latest trends.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group inline-flex items-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Start Shopping
                <FiStar className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              </button>
              <button className="group inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-2xl hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Learn More
                <FiGift className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default NewsletterSection

