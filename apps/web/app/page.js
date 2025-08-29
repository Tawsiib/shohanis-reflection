'use client'

import { useState, useEffect } from 'react'
import Header from '../src/components/Header'
import ResponsiveHero from '../src/components/ResponsiveHero'
import Hero from '../src/components/Hero'
import Categories from '../src/components/Categories'
import FeaturedProducts from '../src/components/FeaturedProducts'
import AboutSection from '../src/components/AboutSection'
import TestimonialsSection from '../src/components/TestimonialsSection'
import FeaturesSection from '../src/components/FeaturesSection'
import ProductShowcaseSection from '../src/components/ProductShowcaseSection'
import StatsSection from '../src/components/StatsSection'
import BlogSection from '../src/components/BlogSection'
import NewsletterSection from '../src/components/NewsletterSection'
import ContactSection from '../src/components/ContactSection'
import Footer from '../src/components/Footer'
import MobileMenu from '../src/components/MobileMenu'

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [currentBreakpoint, setCurrentBreakpoint] = useState('md') // Default to md to prevent hydration mismatch
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return // Don't run until mounted to prevent hydration mismatch
    
    const handleResize = () => {
      const width = window.innerWidth
      
      if (width >= 1920) setCurrentBreakpoint('2xl')
      else if (width >= 1440) setCurrentBreakpoint('xl')
      else if (width >= 1080) setCurrentBreakpoint('lg')
      else if (width >= 720) setCurrentBreakpoint('md')
      else if (width >= 480) setCurrentBreakpoint('sm')
      else setCurrentBreakpoint('xs')
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    
    return () => window.removeEventListener('resize', handleResize)
  }, [isMounted])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        currentBreakpoint={currentBreakpoint}
        isMobileMenuOpen={isMobileMenuOpen}
      />
      
      <MobileMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      
      <main>
        <ResponsiveHero currentBreakpoint={currentBreakpoint} />
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <Hero />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <Categories />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <FeaturedProducts />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <AboutSection />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <TestimonialsSection />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <FeaturesSection />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <ProductShowcaseSection />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <StatsSection />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <BlogSection />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <NewsletterSection />
        </div>
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <ContactSection />
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
