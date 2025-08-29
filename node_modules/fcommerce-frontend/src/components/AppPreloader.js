'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// Beautiful Modern App Preloader Component
const AppPreloader = ({ isVisible, onComplete }) => {
  const [loadingStep, setLoadingStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const steps = [
      { name: 'Initializing', duration: 800 },
      { name: 'Loading Assets', duration: 1200 },
      { name: 'Connecting Backend', duration: 1000 },
      { name: 'Syncing Data', duration: 900 },
      { name: 'Ready', duration: 500 }
    ]

    let currentStep = 0
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setLoadingStep(currentStep)
        setProgress((currentStep / steps.length) * 1000)
        currentStep++
      } else {
        clearInterval(interval)
        setTimeout(() => {
          onComplete()
        }, 300)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [isVisible, onComplete])

  if (!isVisible) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center"
    >
      <div className="text-center">
        {/* Brand Logo with Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            {/* Square Icon with Capital "S" */}
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl"
            >
              <span className="text-white font-black text-4xl">S</span>
            </motion.div>
            
            {/* Brand Name */}
            <div className="text-left">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Shohanis Reflection
              </h1>
              <p className="text-lg text-gray-600 font-medium">
                Premium Beauty & Skincare
              </p>
            </div>
          </div>
        </motion.div>

        {/* Loading Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-6 h-6 border-2 border-pink-500 border-t-transparent rounded-full"
            />
            <span className="text-xl font-semibold text-gray-700">
              {loadingStep < 5 ? [
                'Initializing...',
                'Loading Assets...',
                'Connecting Backend...',
                'Syncing Data...',
                'Ready!'
              ][loadingStep] : 'Ready!'}
            </span>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-8"
        >
          <div className="w-80 h-3 bg-gray-200 rounded-full overflow-hidden mx-auto">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* Loading Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center justify-center gap-2"
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -10, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
              className="w-3 h-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full"
            />
          ))}
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          {/* Floating Stars */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                x: [0, 100, 0],
                y: [0, -50, 0],
                rotate: [0, 360],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{ 
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
              className="absolute text-2xl text-pink-400"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`
              }}
            >
              ✨
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default AppPreloader
