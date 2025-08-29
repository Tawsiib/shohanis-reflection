'use client'

import { motion } from 'framer-motion'
import { FiCalendar, FiUser, FiArrowRight, FiClock, FiEye, FiHeart } from 'react-icons/fi'

const BlogSection = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Sustainable Fashion: What's Next in 2024",
      excerpt: "Discover the latest trends in sustainable fashion and how Shohanis Reflection is leading the way in eco-friendly luxury products.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      readTime: "5 min read",
      views: "2.4K",
      likes: "156",
      category: "Fashion",
      image: "🌱",
      featured: true
    },
    {
      id: 2,
      title: "10 Essential Items Every Wardrobe Needs This Season",
      excerpt: "From timeless classics to trending pieces, here's your complete guide to building a versatile and stylish wardrobe.",
      author: "Michael Chen",
      date: "March 12, 2024",
      readTime: "8 min read",
      views: "1.8K",
      likes: "89",
      category: "Style Guide",
      image: "👔"
    },
    {
      id: 3,
      title: "Behind the Scenes: How We Curate Premium Products",
      excerpt: "Take a peek behind the curtain and learn about our rigorous selection process for choosing only the finest products.",
      author: "Emma Rodriguez",
      date: "March 10, 2024",
      readTime: "6 min read",
      views: "1.2K",
      likes: "67",
      category: "Behind the Scenes",
      image: "🔍"
    },
    {
      id: 4,
      title: "Customer Spotlight: Stories That Inspire Us",
      excerpt: "Meet some of our amazing customers and discover how Shohanis Reflection has made a difference in their lives.",
      author: "David Thompson",
      date: "March 8, 2024",
      readTime: "4 min read",
      views: "956",
      likes: "43",
      category: "Customer Stories",
      image: "🌟"
    }
  ]

  const categories = [
    "All Posts",
    "Fashion",
    "Style Guide", 
    "Behind the Scenes",
    "Customer Stories",
    "Trends"
  ]

  return (
    <section id="blog" className="py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-purple-50 to-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-emerald-50 to-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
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
            <FiCalendar className="w-4 h-4 text-yellow-400" />
            <span>Latest Updates</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
            Latest News &
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 mt-3">Insights</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Stay updated with the latest trends, style tips, and behind-the-scenes stories from Shohanis Reflection. 
            Discover what&apos;s new in fashion and lifestyle.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                index === 0 
                  ? 'bg-gray-900 text-white shadow-lg' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Featured Image */}
              <div className="bg-gradient-to-br from-green-100 to-emerald-200 p-16 flex items-center justify-center">
                <div className="text-8xl">{blogPosts[0].image}</div>
              </div>
              
              {/* Featured Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-6">
                  <span>Featured</span>
                </div>
                
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                  {blogPosts[0].title}
                </h3>
                
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {blogPosts[0].excerpt}
                </p>
                
                {/* Meta Info */}
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-8">
                  <div className="flex items-center gap-2">
                    <FiUser className="w-4 h-4" />
                    <span>{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCalendar className="w-4 h-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiClock className="w-4 h-4" />
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                </div>
                
                {/* Stats */}
                <div className="flex items-center gap-6 mb-8">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <FiEye className="w-4 h-4" />
                    <span>{blogPosts[0].views} views</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <FiHeart className="w-4 h-4" />
                    <span>{blogPosts[0].likes} likes</span>
                  </div>
                </div>
                
                <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold rounded-2xl hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 self-start">
                  Read Full Article
                  <FiArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {blogPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-4 left-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-8 left-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-12 left-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute top-4 right-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-8 right-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute top-12 right-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-12 left-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                  
                  <div className="absolute bottom-4 right-4 w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-8 right-8 w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="absolute bottom-12 right-12 w-2 h-2 bg-gray-300 rounded-full"></div>
                </div>

                {/* Post Image */}
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-12 flex items-center justify-center relative z-10">
                  <div className="text-6xl">{post.image}</div>
                </div>
                
                {/* Post Content */}
                <div className="p-6 lg:p-8 relative z-10">
                  <div className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full mb-4">
                    {post.category}
                  </div>
                  
                  <h4 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors line-clamp-2">
                    {post.title}
                  </h4>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-6">
                    <div className="flex items-center gap-2">
                      <FiUser className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCalendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-6">
                    <div className="flex items-center gap-2">
                      <FiClock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <FiEye className="w-3 h-3" />
                        <span>{post.views}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiHeart className="w-3 h-3" />
                        <span>{post.likes}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="group inline-flex items-center text-gray-700 font-semibold hover:text-gray-900 transition-colors">
                    Read More
                    <FiArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-700 rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-white">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">
              Stay Updated with Our Latest Insights
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Get exclusive access to style tips, industry insights, and behind-the-scenes content 
              that will help you make informed decisions about your lifestyle choices.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group inline-flex items-center px-10 py-5 bg-white text-gray-900 font-bold text-lg rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                View All Posts
                <FiArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              <button className="group inline-flex items-center px-10 py-5 border-2 border-white text-white font-bold text-lg rounded-2xl hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Subscribe to Newsletter
                <FiCalendar className="ml-3 w-6 h-6" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BlogSection
