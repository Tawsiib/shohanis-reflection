'use client'

import { motion } from 'framer-motion'
import { FiStar, FiMessageSquare, FiCheckCircle } from 'react-icons/fi'

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Fashion Designer",
      avatar: "👩‍🎨",
      rating: 5,
      content: "Shohanis Reflection has transformed my wardrobe! The quality and attention to detail in every piece is exceptional. I love how each item tells a story of craftsmanship.",
      verified: true,
      location: "New York, NY"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Tech Entrepreneur",
      avatar: "👨‍💼",
      rating: 5,
      content: "As someone who values both style and substance, Shohanis Reflection delivers on both fronts. The premium materials and innovative designs are exactly what I was looking for.",
      verified: true,
      location: "San Francisco, CA"
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Marketing Director",
      avatar: "👩‍💻",
      rating: 5,
      content: "The customer service is outstanding, and the products exceed expectations. I've recommended Shohanis Reflection to all my friends and colleagues.",
      verified: true,
      location: "Miami, FL"
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Creative Director",
      avatar: "👨‍🎭",
      rating: 5,
      content: "Every purchase feels like an investment in quality. The attention to detail and premium finishes make Shohanis Reflection stand out from the competition.",
      verified: true,
      location: "Los Angeles, CA"
    }
  ]

  const stats = [
    { number: "98%", label: "Customer Satisfaction" },
    { number: "50K+", label: "Happy Customers" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "24/7", label: "Support Available" }
  ]

  return (
    <section id="testimonials" className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-emerald-50 to-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-purple-50 to-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-sm font-semibold rounded-2xl mb-8 shadow-lg">
            <FiStar className="w-4 h-4 text-yellow-400" />
            <span>Customer Stories</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
            What Our Customers
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 mt-3">Say About Us</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover why thousands of customers choose Shohanis Reflection for their premium lifestyle needs. 
            Real stories from real people who love our products.
          </p>
        </motion.div>

        {/* Stats Section */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="group cursor-pointer">
              <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-6 left-6 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-12 left-12 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-18 left-18 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute top-6 right-6 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-12 right-12 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-18 right-18 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute bottom-6 left-6 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-12 left-12 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-18 left-18 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute bottom-6 right-6 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-12 right-12 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-18 right-18 w-2 h-2 bg-gray-300 rounded-full"></div>
                </div>

                {/* Quote Icon */}
                <div className="relative z-10 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl flex items-center justify-center shadow-lg">
                    <FiMessageSquare className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="text-gray-700 text-lg leading-relaxed mb-8 relative z-10">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                        {testimonial.verified && (
                          <FiCheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{testimonial.role}</p>
                      <p className="text-gray-500 text-xs">{testimonial.location}</p>
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-700 rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-white">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Join Our Happy Customers?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Experience the quality and service that thousands of satisfied customers rave about. 
              Start your journey with Shohanis Reflection today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group inline-flex items-center px-10 py-5 bg-white text-gray-900 font-bold text-lg rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Start Shopping
                <FiStar className="ml-3 w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              </button>
              <button className="group inline-flex items-center px-10 py-5 border-2 border-white text-white font-bold text-lg rounded-2xl hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Read More Reviews
                <FiMessageSquare className="ml-3 w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
